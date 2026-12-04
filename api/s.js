// 學生端 API：登入，以及「D 槽」裡自己資料夾的檔案（列出、存檔、開檔、新增資料夾）
import crypto from 'node:crypto';
import {getJson, putJson, getBuf, putBuf} from './_lib/store.js';
import {sign, who, roster} from './_lib/auth.js';
import {send, body, q} from './_lib/http.js';
export const config = {api: {bodyParser: {sizeLimit: '4.5mb'}}};
const sortCls = (a, b) => a.localeCompare(b, 'zh-Hant', {numeric: true});
const tries = {};
const BAD = /[\\/:*?"<>|]/;
export const idxPath = (cls, seat) => `drive/${cls}/${seat}/index.json`;
export const fileId = rel => crypto.createHash('sha1').update(rel).digest('hex').slice(0, 20);
const cleanRel = s => String(s || '').split('/').map(x => x.trim()).filter(Boolean);
const blankIdx = () => ({folders: [], files: {}});

export default async function handler(req, res) {
  const Q = q(req), a = Q.a;
  try {
    if (a === 'roster') {
      const r = await roster(), by = {};
      r.entries.forEach(e => { (by[e.cls] = by[e.cls] || []).push({seat: e.seat, name: e.name}); });
      return send(res, 200, {classes: Object.keys(by).sort(sortCls).map(c => ({cls: c, students: by[c].sort((x, y) => x.seat - y.seat)}))});
    }
    if (a === 'login' && req.method === 'POST') {
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0];
      const t = tries[ip] || {n: 0, at: Date.now()}; if (Date.now() - t.at > 60000) { t.n = 0; t.at = Date.now(); } t.n++; tries[ip] = t;
      if (t.n > 40) return send(res, 429, {error: '試太多次了，等一分鐘再試'});
      const b = await body(req), r = await roster();
      const e = r.entries.find(x => x.cls === b.cls && String(x.seat) === String(b.seat));
      if (!e) return send(res, 400, {error: '請先選班級和名字'});
      const pw = String(b.pw || '').trim().toLowerCase().replace(/\s/g, '').replace(/^(thes)+/, ''), sid = String(e.sid || '').toLowerCase();
      if (!sid || pw !== sid) return send(res, 401, {error: '密碼不對喔！密碼是 thes 加上你的學號'});
      return send(res, 200, {token: sign({r: 's', cls: e.cls, seat: e.seat, name: e.name}, 24 * 7), name: e.name, cls: e.cls, seat: e.seat});
    }
    const me = who(req); if (!me || me.r !== 's') return send(res, 401, {error: '請重新登入'});
    const IP = idxPath(me.cls, me.seat);
    if (a === 'me') return send(res, 200, {name: me.name, cls: me.cls, seat: me.seat});
    if (a === 'drive') return send(res, 200, Object.assign(blankIdx(), await getJson(IP)));
    if (a === 'mkdir' && req.method === 'POST') {
      const b = await body(req), parts = cleanRel(b.folder);
      if (!parts.length || parts.length > 4 || parts.some(p => BAD.test(p) || p.length > 40)) return send(res, 400, {error: '資料夾名稱不能有 \\ / : * ? " < > | 這些符號'});
      const idx = Object.assign(blankIdx(), await getJson(IP));
      for (let i = 1; i <= parts.length; i++) { const f = parts.slice(0, i).join('/'); if (!idx.folders.includes(f)) idx.folders.push(f); }
      if (idx.folders.length > 60) return send(res, 400, {error: '資料夾太多了'});
      await putJson(IP, idx); return send(res, 200, {ok: true, idx});
    }
    if (a === 'save' && req.method === 'POST') {
      const b = await body(req), folder = cleanRel(b.folder), name = String(b.name || '').trim();
      if (!name || BAD.test(name) || name.length > 60) return send(res, 400, {error: '檔案名稱不能有 \\ / : * ? " < > | 這些符號'});
      if (folder.some(p => BAD.test(p))) return send(res, 400, {error: '資料夾不對'});
      const ext = /\.(docx|doc|txt|pdf)$/i.test(name) ? '' : '.docx', full = name + ext;
      const rel = [...folder, full].join('/'), id = fileId(rel);
      const docx = Buffer.from(String(b.docx || ''), 'base64'), snap = Buffer.from(String(b.snap || ''), 'base64');
      if (!docx.length || !snap.length) return send(res, 400, {error: '沒有檔案內容'});
      if (docx.length + snap.length > 4_300_000) return send(res, 413, {error: '檔案太大了（圖片太多或太大），刪掉幾張圖片再存一次'});
      const idx = Object.assign(blankIdx(), await getJson(IP));
      if (folder.length && !idx.folders.includes(folder.join('/'))) return send(res, 400, {error: '找不到這個資料夾'});
      if (!idx.files[rel] && Object.keys(idx.files).length >= 200) return send(res, 400, {error: '檔案太多了，請老師幫忙整理'});
      await putBuf(`drive/${me.cls}/${me.seat}/f/${id}.docx`, docx, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      await putBuf(`drive/${me.cls}/${me.seat}/f/${id}.snap`, snap, 'application/octet-stream');
      const old = idx.files[rel] || {saves: 0, first: Date.now()};
      idx.files[rel] = {id, saves: (old.saves || 0) + 1, first: old.first || Date.now(), at: Date.now(), size: docx.length, words: Math.max(0, Number(b.words) | 0), pages: Math.max(0, Number(b.pages) | 0), title: String(b.title || '').slice(0, 40)};
      await putJson(IP, idx);
      return send(res, 200, {ok: true, rel, file: idx.files[rel]});
    }
    if (a === 'open') {
      const rel = cleanRel(Q.path).join('/'), idx = Object.assign(blankIdx(), await getJson(IP)), f = idx.files[rel];
      if (!f) return send(res, 404, {error: '找不到這個檔案'});
      const buf = await getBuf(`drive/${me.cls}/${me.seat}/f/${f.id}.snap`); if (!buf) return send(res, 404, {error: '檔案內容不見了'});
      res.statusCode = 200; res.setHeader('Content-Type', 'application/octet-stream'); res.setHeader('Cache-Control', 'no-store'); return res.end(buf);
    }
    send(res, 404, {error: '沒有這個功能'});
  } catch (e) { console.error(e); send(res, 500, {error: '伺服器忙碌，請再試一次'}); }
}
