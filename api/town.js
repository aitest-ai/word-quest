// 「我的印刷工廠」小鎮 API：每位學生一個檔案（不會互相覆蓋），讀取時才彙整全班
import {getJson, putJson, getBuf, putBuf, list} from './_lib/store.js';
import {who, roster, accounts, myClasses} from './_lib/auth.js';
import {send, body, q} from './_lib/http.js';
import {PLOTS, plotById, SHOP, award, STAMP_COIN, DRILL_COIN, STAMPS_PER_SESSION, TIER_NAME} from './_lib/townmap.js';
export const config = {api: {bodyParser: {sizeLimit: '4.5mb'}}};

const sPath = (cls, seat) => `town/${cls}/s/${seat}.json`;
const vPath = (cls, seat) => `town/${cls}/v/${seat}.json`; // 這位學生蓋出去的印章
const iPath = (cls, seat, sess) => `town/${cls}/w/${seat}-${sess}.webp`;
const SESS = /^s(1[01]|[1-9])x?$/; // s1～s11（x 結尾是「該你上場囉」挑戰）
const blank = () => ({plot: null, plotAt: 0, spent: 0, look: {wall: '#f6d7a7', roof: '#d9534f', level: 1}, avatar: 'cat', deco: [], owned: [], works: {}});
const cache = new Map(); // 同一台伺服器暖機時重複利用
async function readCached(p, at) { const c = cache.get(p); if (c && c.at === at) return c.v; const v = await getJson(p); cache.set(p, {at, v}); return v; }
const clsOk = c => typeof c === 'string' && c.length > 0 && c.length < 30 && !/[\\/]/.test(c);

// 彙整全班：工作室、作品、印章、每人金幣
async function gather(cls) {
  const r = await roster(); const names = {}; r.entries.filter(e => e.cls === cls).forEach(e => names[e.seat] = e.name);
  const files = await list(`town/${cls}/`);
  const S = {}, V = {}, imgs = {};
  await Promise.all(files.map(async f => {
    const m = f.pathname.match(/^town\/[^/]+\/(s|v)\/(\d+)\.json$/);
    if (m) { const v = await readCached(f.pathname, f.at); if (v) (m[1] === 's' ? S : V)[m[2]] = v; return; }
    const w = f.pathname.match(/^town\/[^/]+\/w\/(\d+)-(s\d+x?)\.webp$/); if (w) imgs[w[1] + '-' + w[2]] = f.at;
  }));
  // 印章數：每位投票者每次課最多 3 個，不能蓋自己
  const stamps = {};
  for (const voter in V) { const vs = V[voter].stamps || {}; for (const sess in vs) (vs[sess] || []).slice(0, STAMPS_PER_SESSION).forEach(seat => { if (String(seat) === voter) return; const k = seat + '-' + sess; stamps[k] = (stamps[k] || 0) + 1; }); }
  // 地塊衝突：同一塊地，先登記的人拿到
  const taken = {};
  Object.keys(S).sort((a, b) => (S[a].plotAt || 0) - (S[b].plotAt || 0)).forEach(seat => { const p = S[seat].plot; if (p && !taken[p] && plotById(p)) taken[p] = seat; });
  const studios = Object.keys({...S, ...names}).filter(seat => names[seat]).map(seat => {
    const s = Object.assign(blank(), S[seat] || {}); const works = [];
    let got = 0;
    for (const sess in s.works) { const w = s.works[sess]; const st = stamps[seat + '-' + sess] || 0; got += st; works.push({sess, title: w.title || '', at: w.at, client: w.client, design: w.design, award: w.award || 0, stamps: st, img: !!imgs[seat + '-' + sess], ver: imgs[seat + '-' + sess] || 0, star: !!w.star, tips: w.tips || []}); }
    works.sort((a, b) => b.at - a.at);
    const dr = s.drills || {}; const drillN = Object.values(dr).reduce((a, v) => a + Math.min(8, (v || []).length), 0);
    const earned = works.reduce((a, w) => a + (w.award || 0), 0) + got * STAMP_COIN + drillN * DRILL_COIN + (s.bonus || 0);
    return {seat: +seat, name: names[seat], plot: taken[s.plot] === seat ? s.plot : null, look: s.look, avatar: s.avatar, deco: s.deco || [], owned: s.owned || [], works, drills: dr, coins: earned - (s.spent || 0), earned};
  }).sort((a, b) => a.seat - b.seat);
  return {studios, V, taken};
}
// 本週明星：最新一次課，客戶星數＋設計分＋印章最高（老師指定的優先）
function pickStar(studios) {
  let best = null;
  studios.forEach(s => s.works.forEach(w => { const sc = (w.star ? 1000 : 0) + w.client * 30 + w.design / 2 + w.stamps * 8 + w.at / 1e13; if (!best || sc > best.sc) best = {sc, seat: s.seat, name: s.name, sess: w.sess, title: w.title, ver: w.ver}; }));
  return best;
}

export default async function handler(req, res) {
  const Q = q(req), a = Q.a;
  try {
    if (a === 'map') return send(res, 200, {plots: PLOTS, shop: SHOP, tiers: TIER_NAME});
    const au = who(req); if (!au) return send(res, 401, {error: '請重新登入'});
    let cls, seat = null, teacher = false;
    if (au.r === 's') { cls = au.cls; seat = String(au.seat); }
    else if (au.r === 'a' || au.r === 't') {
      cls = Q.cls; if (!clsOk(cls)) return send(res, 400, {error: '請選班級'});
      const acc = await accounts(), mine = myClasses(acc, au); if (mine && !mine.has(cls)) return send(res, 403, {error: '這不是你的班級'});
      teacher = true;
    } else return send(res, 401, {error: '請重新登入'});

    if (a === 'town') {
      const {studios, V} = await gather(cls);
      const curS = (await getJson(`town/${cls}/cur.json`)) || {};
      const out = {cls, studios, star: pickStar(studios), now: Date.now(), stampsPer: STAMPS_PER_SESSION, cur: curS.sess || null};
      if (seat) { const me = studios.find(s => String(s.seat) === seat); out.me = {seat: +seat, name: au.name, coins: me ? me.coins : 0, drills: me ? me.drills : {}, stamps: (V[seat] && V[seat].stamps) || {}}; }
      return send(res, 200, out);
    }
    if (a === 'img') {
      const s2 = String(Q.seat || ''), sess = String(Q.sess || ''); if (!/^\d+$/.test(s2) || !SESS.test(sess)) return send(res, 400, {error: '參數不對'});
      const buf = await getBuf(iPath(cls, s2, sess)); if (!buf) return send(res, 404, {error: '沒有圖片'});
      res.statusCode = 200; res.setHeader('Content-Type', 'image/webp'); res.setHeader('Cache-Control', 'private, max-age=86400'); return res.end(buf);
    }
    if (req.method !== 'POST') return send(res, 404, {error: '沒有這個功能'});
    const b = await body(req);

    if (teacher) {
      if (a === 'setcur') { const sess = String(b.sess || ''); if (sess && !SESS.test(sess)) return send(res, 400, {error: '參數不對'}); await putJson(`town/${cls}/cur.json`, {sess, at: Date.now()}); return send(res, 200, {ok: true}); }
      if (a === 'adjust') { // 老師調整分數、指定明星作品、加減金幣
        const s2 = String(b.seat || ''); if (!/^\d+$/.test(s2)) return send(res, 400, {error: '參數不對'});
        const s = Object.assign(blank(), await getJson(sPath(cls, s2)));
        if (b.sess) { const w = s.works[b.sess]; if (!w) return send(res, 404, {error: '找不到作品'});
          if (b.client != null) w.client = Math.max(0, Math.min(3, b.client | 0)); if (b.design != null) w.design = Math.max(0, Math.min(100, b.design | 0));
          if (b.star != null) w.star = !!b.star; w.award = Math.max(w.award || 0, award(w.client, w.design)); }
        if (b.bonus != null) s.bonus = (s.bonus || 0) + (b.bonus | 0);
        if (b.resetPlot) { s.plot = null; s.plotAt = 0; }
        await putJson(sPath(cls, s2), s); return send(res, 200, {ok: true});
      }
      return send(res, 404, {error: '沒有這個功能'});
    }
    const SP = sPath(cls, seat); const me = Object.assign(blank(), await getJson(SP));
    const coinsNow = async () => { const {studios} = await gather(cls); const m = studios.find(x => String(x.seat) === seat); return m ? m.coins : 0; };

    if (a === 'claim') { // 選地或搬家
      const p = plotById(b.plot); if (!p) return send(res, 400, {error: '沒有這塊地'});
      if (me.plot === p.id) return send(res, 200, {ok: true});
      const {taken, studios} = await gather(cls); if (taken[p.id] && taken[p.id] !== seat) return send(res, 409, {error: '這塊地已經有人了，換一塊吧！'});
      const mine = studios.find(x => String(x.seat) === seat); const coins = mine ? mine.coins : 0;
      if (coins < p.price) return send(res, 400, {error: `金幣不夠喔！${TIER_NAME[p.tier]}要 ${p.price} 金幣，你現在有 ${coins} 金幣。`});
      me.spent = (me.spent || 0) + p.price; me.plot = p.id; me.plotAt = Date.now();
      await putJson(SP, me); return send(res, 200, {ok: true, coins: coins - p.price});
    }
    if (a === 'look') { // 免費換外觀和人物
      const hex = v => /^#[0-9a-f]{6}$/i.test(String(v || '')) ? v : null;
      if (b.wall) me.look.wall = hex(b.wall) || me.look.wall; if (b.roof) me.look.roof = hex(b.roof) || me.look.roof;
      if (b.avatar && /^[a-z0-9_]{1,30}$/.test(b.avatar)) me.avatar = b.avatar;
      if (b.decoSlot != null && me.deco[b.decoSlot] && b.decoModel && /^[a-z0-9_]{1,40}$/.test(b.decoModel)) me.deco[b.decoSlot] = b.decoModel;
      await putJson(SP, me); return send(res, 200, {ok: true});
    }
    if (a === 'buy') {
      const it = SHOP[b.item]; if (!it) return send(res, 400, {error: '沒有這個商品'});
      if (it.kind === 'level') { const want = b.item === 'level2' ? 2 : 3; if ((me.look.level || 1) >= want) return send(res, 400, {error: '已經擴建過了'}); if (want === 3 && (me.look.level || 1) < 2) return send(res, 400, {error: '要先擴建成兩層樓'}); }
      if (it.kind === 'deco') { if (me.deco.length >= 4) return send(res, 400, {error: '門口最多擺 4 個擺飾'}); if (!/^[a-z0-9_]{1,40}$/.test(String(b.model || ''))) return send(res, 400, {error: '請選一個擺飾'}); }
      if (['sign', 'flag', 'fence'].includes(it.kind) && me.owned.includes(b.item)) return send(res, 400, {error: '已經買過了'});
      const coins = await coinsNow(); if (coins < it.price) return send(res, 400, {error: `金幣不夠喔！要 ${it.price} 金幣，你現在有 ${coins} 金幣。`});
      me.spent = (me.spent || 0) + it.price;
      if (it.kind === 'level') me.look.level = b.item === 'level2' ? 2 : 3; else if (it.kind === 'deco') me.deco.push(b.model); else me.owned.push(b.item);
      await putJson(SP, me); return send(res, 200, {ok: true, coins: coins - it.price});
    }
    if (a === 'publish') { // 交件：作品圖片＋分數
      const sess = String(b.sess || ''); if (!SESS.test(sess)) return send(res, 400, {error: '不知道是哪一次的委託'});
      const img = Buffer.from(String(b.img || '').replace(/^data:image\/\w+;base64,/, ''), 'base64');
      if (img.length < 200 || img.length > 2_500_000) return send(res, 400, {error: '作品圖片不對，請再交一次'});
      const client = Math.max(0, Math.min(3, b.client | 0)), design = Math.max(0, Math.min(100, b.design | 0));
      const old = me.works[sess] || {};
      const aw = award(client, design);
      me.works[sess] = {title: String(b.title || '').slice(0, 40), at: Date.now(), client, design, award: Math.max(old.award || 0, aw), checks: Array.isArray(b.checks) ? b.checks.slice(0, 20).map(c => ({t: String(c.t || '').slice(0, 60), ok: !!c.ok})) : [], tips: Array.isArray(b.tips) ? b.tips.slice(0, 8).map(t => String(t).slice(0, 80)) : [], star: !!old.star, file: String(b.file || '').slice(0, 120)};
      await putBuf(iPath(cls, seat, sess), img, 'image/webp'); await putJson(SP, me);
      return send(res, 200, {ok: true, gained: Math.max(0, aw - (old.award || 0)), award: me.works[sess].award});
    }
    if (a === 'drill') { // 練功關過關（每關一次）
      const sess = String(b.sess || ''), id = String(b.id || ''); if (!SESS.test(sess) || !/^[a-z0-9]{1,10}$/.test(id)) return send(res, 400, {error: '參數不對'});
      me.drills = me.drills || {}; const arr = me.drills[sess] || []; let gained = 0;
      if (!arr.includes(id) && arr.length < 8) { arr.push(id); gained = DRILL_COIN; me.drills[sess] = arr; await putJson(SP, me); }
      return send(res, 200, {ok: true, drills: me.drills, gained});
    }
    if (a === 'stamp') { // 蓋或收回金色印章（匿名）
      const target = String(b.seat || ''), sess = String(b.sess || ''); if (!/^\d+$/.test(target) || !SESS.test(sess)) return send(res, 400, {error: '參數不對'});
      if (target === seat) return send(res, 400, {error: '不能蓋自己的作品喔！'});
      const VP = vPath(cls, seat); const v = (await getJson(VP)) || {stamps: {}}; v.stamps = v.stamps || {};
      const arr = v.stamps[sess] || []; const i = arr.indexOf(+target);
      if (i >= 0) arr.splice(i, 1); else { if (arr.length >= STAMPS_PER_SESSION) return send(res, 400, {error: `這次委託的金色印章已經用完了（每人 ${STAMPS_PER_SESSION} 個）。想換的話，先收回一個。`}); arr.push(+target); }
      v.stamps[sess] = arr; await putJson(VP, v); return send(res, 200, {ok: true, mine: arr});
    }
    send(res, 404, {error: '沒有這個功能'});
  } catch (e) { console.error(e); send(res, 500, {error: '伺服器忙碌，請再試一次'}); }
}
