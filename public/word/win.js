/* Windows 11 檔案對話方塊（另存新檔／開啟）＋「D 槽」檔案系統
   學生的資料夾：本機 > 本機磁碟 (D:) > 班級 > 座號姓名。C 槽（桌面、文件…）有還原保護，存了會不見。 */
(function(){
const {$,$$,esc}=W;
const css=`
.wdlg-mask{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.06)}
.wdlg{width:min(900px,96vw);height:min(600px,92vh);background:#f3f3f3;border:1px solid #9a9a9a;border-radius:8px;box-shadow:0 18px 50px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px "Segoe UI","Microsoft JhengHei UI","Microsoft JhengHei",sans-serif;color:#1b1b1b;overflow:hidden;user-select:none}
.wdlg button{font:inherit;background:none;border:0;color:inherit}
.wd-t{height:34px;display:flex;align-items:center;padding-left:12px;gap:8px;flex:none}
.wd-t .x{margin-left:auto;width:46px;height:34px;display:grid;place-items:center}.wd-t .x:hover{background:#c42b1c;color:#fff}
.wd-nav{height:44px;display:flex;align-items:center;gap:4px;padding:0 10px;flex:none}
.wd-nav .nb{width:30px;height:30px;border-radius:4px;display:grid;place-items:center}.wd-nav .nb:hover{background:#e0e0e0}.wd-nav .nb:disabled{opacity:.35;background:none}
.wd-addr{flex:1;height:30px;background:#fff;border:1px solid #d6d6d6;border-radius:4px;display:flex;align-items:center;gap:2px;padding:0 6px;min-width:0;overflow:hidden}
.wd-addr .seg{padding:2px 5px;border-radius:3px;white-space:nowrap}.wd-addr .seg:hover{background:#e5f3ff}
.wd-addr .sp{color:#777;padding:0 1px}
.wd-srch{width:220px;height:30px;background:#fff;border:1px solid #d6d6d6;border-radius:4px;display:flex;align-items:center;padding:0 8px;gap:6px}
.wd-srch input{border:0;outline:0;flex:1;min-width:0;font:inherit;background:none}
.wd-cmd{height:38px;display:flex;align-items:center;gap:6px;padding:0 12px;border-bottom:1px solid #e3e3e3;flex:none}
.wd-cmd button{height:30px;padding:0 10px;border-radius:4px;display:flex;align-items:center;gap:6px}.wd-cmd button:hover{background:#e0e0e0}
.wd-main{flex:1;display:flex;min-height:0;background:#fff}
.wd-side{width:200px;flex:none;overflow:auto;padding:6px 4px;background:#f9f9f9;border-right:1px solid #ececec}
.wd-side .it{height:28px;display:flex;align-items:center;gap:8px;padding:0 8px;border-radius:4px;white-space:nowrap}
.wd-side .it:hover{background:#ebebeb}.wd-side .it.on{background:#dce6f4}
.wd-side .it.l2{padding-left:30px}.wd-side .pin{margin-left:auto;opacity:.45}
.wd-side .sep{height:1px;background:#e3e3e3;margin:6px 8px}
.wd-list{flex:1;overflow:auto;min-width:0}
.wd-list table{width:100%;border-collapse:collapse;table-layout:fixed}
.wd-list th{font-weight:400;color:#5c5c5c;text-align:left;height:28px;padding:0 8px;border-bottom:1px solid #f0f0f0;position:sticky;top:0;background:#fff}
.wd-list td{height:28px;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wd-list tr.r:hover td{background:#e5f3ff}.wd-list tr.r.sel td{background:#cce8ff}
.wd-list td .nm{display:flex;align-items:center;gap:8px}
.wd-list .grp{padding:10px 12px 4px;color:#1b1b1b;font-weight:600}
.wd-list .empty{padding:30px;text-align:center;color:#777}
.wd-drives{display:flex;flex-wrap:wrap;gap:12px;padding:6px 12px}
.wd-drive{width:250px;display:flex;gap:10px;padding:8px;border-radius:4px;border:1px solid transparent}
.wd-drive:hover{background:#e5f3ff}.wd-drive.sel{background:#cce8ff;border-color:#99d1ff}
.wd-drive .bar{height:12px;background:#e6e6e6;border:1px solid #bcbcbc;margin:4px 0}.wd-drive .bar i{display:block;height:100%;background:#26a0da}
.wd-drive small{color:#6d6d6d}
.wd-bot{flex:none;padding:10px 14px 12px;border-top:1px solid #e3e3e3;background:#f3f3f3}
.wd-row{display:grid;grid-template-columns:110px 1fr;align-items:center;gap:6px;margin-bottom:6px}
.wd-row label{text-align:right;padding-right:4px}
.wd-row input,.wd-row select{height:28px;border:1px solid #c4c4c4;border-bottom-color:#8a8a8a;border-radius:4px;padding:0 8px;font:inherit;background:#fff;user-select:text}
.wd-row input:focus{outline:0;border-bottom:2px solid #0067c0}
.wd-meta{display:flex;gap:30px;padding-left:116px;color:#444;margin:2px 0 8px}
.wd-meta a{color:#0067c0}
.wd-act{display:flex;align-items:center;gap:8px}
.wd-act .hide{display:flex;align-items:center;gap:4px;color:#333}
.wd-act .sp{flex:1}
.wbtn11{min-width:80px;height:30px;border:1px solid #d0d0d0!important;border-radius:4px;background:#fbfbfb!important;padding:0 14px}
.wbtn11:hover{background:#f0f0f0!important}
.wbtn11.pri{background:#0067c0!important;color:#fff;border-color:#0067c0!important}.wbtn11.pri:hover{background:#1975c5!important}
.wd-edit{border:1px solid #0067c0;height:22px;font:inherit;padding:0 4px;width:200px;user-select:text}
.wmsg-mask{position:fixed;inset:0;z-index:450;display:flex;align-items:center;justify-content:center}
.wmsg{width:min(440px,92vw);background:#fff;border:1px solid #9a9a9a;border-radius:8px;box-shadow:0 14px 40px rgba(0,0,0,.35);font:13px "Segoe UI","Microsoft JhengHei UI",sans-serif;overflow:hidden}
.wmsg .mt{height:32px;display:flex;align-items:center;padding-left:12px;font-size:12px}
.wmsg .mb{display:flex;gap:14px;padding:12px 20px 18px;line-height:1.65;white-space:pre-line}
.wmsg .mf{background:#f3f3f3;padding:12px 16px;display:flex;justify-content:flex-end;gap:8px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- 小圖示 ---------- */
const I={
 folder:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M1.5 4.5a1 1 0 0 1 1-1h4l1.6 1.6H15.5a1 1 0 0 1 1 1v8.4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" fill="#ffc83d"/><path d="M1.5 7h15v7.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" fill="#ffd968"/></svg>',
 docx:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M5 1.5h7l3.5 3.5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-13.5a1 1 0 0 1 1-1z" fill="#fff" stroke="#8a8a8a"/><rect x="1" y="5" width="9" height="9" rx="1.5" fill="#185abd"/><text x="2.6" y="12.3" font-size="7" font-weight="700" fill="#fff" font-family="Segoe UI,sans-serif">W</text></svg>',
 desktop:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="2.5" width="15" height="10" rx="1" fill="#41a5ee"/><path d="M6 15.5h6M9 12.5v3" stroke="#555" stroke-width="1.3"/></svg>',
 down:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 2v10M5 8l4 4 4-4" stroke="#1e9e5a" stroke-width="1.8" fill="none"/><path d="M3 15.5h12" stroke="#1e9e5a" stroke-width="1.8"/></svg>',
 docs:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M4 1.5h7l3.5 3.5v11.5h-10.5z" fill="#fff" stroke="#5a8fd6"/><path d="M6 8h6M6 10.5h6M6 13h4" stroke="#5a8fd6"/></svg>',
 pics:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="3" width="15" height="12" rx="1.5" fill="#d9ecfb" stroke="#2b88d8"/><circle cx="12.5" cy="6.8" r="1.6" fill="#ffb900"/><path d="M2 14l5-5 4 4 2-2 3.5 3.5" fill="#4caf50"/></svg>',
 music:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M7 13V3.5l8-1.5v9.5" fill="none" stroke="#e66c37" stroke-width="1.6"/><circle cx="5" cy="13.5" r="2.4" fill="#e66c37"/><circle cx="13" cy="12" r="2.4" fill="#e66c37"/></svg>',
 video:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="4" width="11" height="10" rx="1.5" fill="#8a4fd6"/><path d="M12.5 7.5l4-2.5v8l-4-2.5z" fill="#8a4fd6"/></svg>',
 pc:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="2.5" width="15" height="10" rx="1" fill="#e8f1fb" stroke="#4a90d9"/><path d="M6 15.5h6M9 12.5v3" stroke="#555" stroke-width="1.3"/></svg>',
 drive:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="6" width="15" height="7" rx="1.5" fill="#dcdcdc" stroke="#7a7a7a"/><circle cx="13.5" cy="9.5" r="1" fill="#2ecc71"/></svg>',
 driveC:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="1.5" y="6" width="15" height="7" rx="1.5" fill="#dcdcdc" stroke="#7a7a7a"/><path d="M3 4l2-2h3l-2 2h3l-5 5 1.5-3H3z" fill="#0078d4"/></svg>',
 net:'<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" fill="none" stroke="#2b88d8" stroke-width="1.3"/><path d="M2 9h14M9 2c-3 3-3 11 0 14c3-3 3-11 0-14" fill="none" stroke="#2b88d8"/></svg>',
 home:'<svg width="18" height="18" viewBox="0 0 18 18"><path d="M2.5 8.5L9 3l6.5 5.5V15.5h-4.5v-4h-4v4H2.5z" fill="none" stroke="#555" stroke-width="1.3"/></svg>',
 back:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
 fwd:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
 up:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 12V2M3 6l4-4 4 4" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
 ref:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M12 7a5 5 0 1 1-1.5-3.5M11 1v3H8" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
 newf:'<svg width="16" height="16" viewBox="0 0 18 18"><path d="M1.5 4.5a1 1 0 0 1 1-1h4l1.6 1.6H15.5a1 1 0 0 1 1 1v8.4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" fill="#ffc83d"/><path d="M13 1v5M10.5 3.5h5" stroke="#107c10" stroke-width="1.6"/></svg>',
 info:'<svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#0067c0"/><rect x="14.5" y="13" width="3" height="10" fill="#fff"/><circle cx="16" cy="9" r="1.9" fill="#fff"/></svg>',
 warn:'<svg width="32" height="32" viewBox="0 0 32 32"><path d="M16 3l14 25H2z" fill="#ffb900"/><rect x="14.6" y="11" width="2.8" height="9" fill="#1b1b1b"/><circle cx="16" cy="23.5" r="1.7" fill="#1b1b1b"/></svg>',
 err:'<svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#c42b1c"/><path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="2.6"/></svg>',
 srch:'<svg width="14" height="14" viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="#555" stroke-width="1.3"/><path d="M10 10l4.5 4.5" stroke="#555" stroke-width="1.4"/></svg>',
 wicon:'<svg width="16" height="16" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#185abd"/><text x="3" y="12" font-size="10" font-weight="700" fill="#fff" font-family="Segoe UI,sans-serif">W</text></svg>'};
W.winIcons=I;

/* ---------- 檔案系統（本機版：存在瀏覽器；連上平台後換成伺服器版） ---------- */
const LK='wq.drive.local';
const lget=()=>{try{return JSON.parse(localStorage.getItem(LK)||'null')||{folders:[],files:{},data:{}}}catch(e){return {folders:[],files:{},data:{}}}};
const lset=v=>{try{localStorage.setItem(LK,JSON.stringify(v));return true}catch(e){return false}};
W.fs=W.fs||{user:{cls:'三年一班',seat:1,name:'王小明',local:true},
  async index(){const v=lget();return {folders:v.folders,files:v.files}},
  async mkdir(rel){const v=lget();const p=rel.split('/');for(let i=1;i<=p.length;i++){const f=p.slice(0,i).join('/');if(!v.folders.includes(f))v.folders.push(f)}lset(v)},
  async save(folder,name,pl){const v=lget();const full=/\.\w{3,4}$/.test(name)?name:name+'.docx';const rel=[folder,full].filter(Boolean).join('/');const old=v.files[rel]||{saves:0,first:Date.now()};v.files[rel]={id:rel,saves:old.saves+1,first:old.first,at:Date.now(),size:Math.round((pl.docx||'').length*.75),words:pl.words,pages:pl.pages};v.data[rel]=pl.snapObj;if(!lset(v))throw new Error('這台電腦的儲存空間不夠了');return {rel}},
  async open(rel){const v=lget();if(!v.data[rel])throw new Error('找不到這個檔案');return v.data[rel]}};
W.ownFolder=()=>String(W.fs.user.seat).padStart(2,'0')+W.fs.user.name;
W.homePath=()=>['本機','D:',W.fs.user.cls,W.ownFolder()];
const LABEL={'本機':'本機','C:':'本機磁碟 (C:)','D:':'本機磁碟 (D:)','桌面':'桌面','下載':'下載','文件':'文件','圖片':'圖片','音樂':'音樂','影片':'影片','網路':'網路'};
const QUICK=[['桌面','desktop'],['下載','down'],['文件','docs'],['圖片','pics'],['音樂','music'],['影片','video']];
W.winPathText=(p,file)=>{if(p[0]==='本機'&&p[1])return p[1]+'\\'+p.slice(2).concat(file?[file]:[]).join('\\');return 'C:\\Users\\學生\\'+p.join('\\')+(file?'\\'+file:'')};
const inHome=p=>{const h=W.homePath();return h.every((s,i)=>p[i]===s)};
const relOf=p=>p.slice(4).join('/');
const fmtT=t=>{const d=new Date(t);return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} ${d.getHours()<12?'上午':'下午'} ${(d.getHours()%12)||12}:${String(d.getMinutes()).padStart(2,'0')}`};
const fmtS=b=>b<1024?'1 KB':Math.ceil(b/1024).toLocaleString()+' KB';
/* 列出某個位置的內容 → {folders:[{name,at}],files:[{name,at,size,rel}],drives?,restricted} */
async function listAt(p,idx){
  if(p.length===1&&p[0]==='本機')return {drives:true};
  if(p[0]==='網路')return {folders:[],files:[],note:'找不到網路上的電腦。'};
  if(p[0]==='本機'&&p[1]==='C:'){if(p.length===2)return {folders:[{name:'PerfLogs'},{name:'Program Files'},{name:'Program Files (x86)'},{name:'Users'},{name:'Windows'}],files:[],lock:true};return {folders:[],files:[],lock:true,note:'你沒有權限開啟這個資料夾。'}}
  if(QUICK.some(q=>q[0]===p[0]))return {folders:[],files:[],cdrive:true};
  if(p[0]==='本機'&&p[1]==='D:'){const u=W.fs.user;if(p.length===2)return {folders:[{name:u.cls}],files:[]};if(p.length===3){if(p[2]!==u.cls)return {folders:[],files:[]};return {folders:[{name:W.ownFolder()}],files:[],note2:'這裡只看得到你自己的資料夾。'}}
    if(!inHome(p))return {folders:[],files:[]};const rel=relOf(p);const depth=rel?rel.split('/').length:0;
    const folders=idx.folders.filter(f=>{const s=f.split('/');return s.length===depth+1&&s.slice(0,depth).join('/')===rel}).map(f=>{const nm=f.split('/').pop();const at=Math.max(0,...Object.entries(idx.files).filter(([k])=>k.startsWith(f+'/')).map(([,v])=>v.at));return {name:nm,at}});
    const files=Object.entries(idx.files).filter(([k])=>{const s=k.split('/');return s.length===depth+1&&s.slice(0,depth).join('/')===rel}).map(([k,v])=>({name:k.split('/').pop(),at:v.at,size:v.size,rel:k}));return {folders,files}}
  return {folders:[],files:[]}}
W.winListAt=listAt;

/* ---------- 訊息方塊 ---------- */
W.winMsg=function(title,msg,icon='info',btns=[['確定',true]]){return new Promise(ok=>{const m=document.createElement('div');m.className='wmsg-mask';m.innerHTML=`<div class="wmsg"><div class="mt">${esc(title)}</div><div class="mb">${I[icon]||''}<div>${msg}</div></div><div class="mf">${btns.map((b,i)=>`<button class="wbtn11 ${i===0?'pri':''}" data-i="${i}">${esc(b[0])}</button>`).join('')}</div></div>`;document.body.appendChild(m);const f=m.querySelector('button');setTimeout(()=>f.focus(),20);
  m.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;m.remove();ok(btns[+b.dataset.i][1])});m.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();m.remove();ok(btns[btns.length-1][1])}})})};

/* ---------- 對話方塊 ---------- */
W.winDialog=function(opt={}){return new Promise(async resolve=>{
  const mode=opt.mode||'save';let idx=await W.fs.index().catch(e=>{W.toast(e.message);return {folders:[],files:{}}});
  let path=opt.start||['文件'];const hist=[path],fut=[];let sel=null,filter='';
  const mk=document.createElement('div');mk.className='wdlg-mask';const u=W.fs.user;
  mk.innerHTML=`<div class="wdlg" role="dialog" aria-label="${mode==='save'?'另存新檔':'開啟'}">
  <div class="wd-t">${I.wicon}<span>${mode==='save'?'另存新檔':'開啟'}</span><button class="x" title="關閉"><svg width="10" height="10"><path d="M0 0l10 10M10 0L0 10" stroke="currentColor"/></svg></button></div>
  <div class="wd-nav"><button class="nb" data-n="back" title="上一頁 (Alt+向左鍵)">${I.back}</button><button class="nb" data-n="fwd" title="下一頁 (Alt+向右鍵)">${I.fwd}</button><button class="nb" data-n="up" title="上移一層 (Alt+向上鍵)">${I.up}</button><div class="wd-addr"></div><button class="nb" data-n="ref" title="重新整理">${I.ref}</button><div class="wd-srch"><input placeholder="搜尋"><span>${I.srch}</span></div></div>
  <div class="wd-cmd"><button data-c="org">組合管理 <svg width="8" height="8"><path d="M1 2l3 3 3-3" stroke="#555" fill="none"/></svg></button><button data-c="newf">${I.newf}新增資料夾</button></div>
  <div class="wd-main"><div class="wd-side"></div><div class="wd-list"></div></div>
  <div class="wd-bot">${mode==='save'?`<div class="wd-row"><label>檔案名稱(N):</label><input class="fname" value="${esc(opt.name||'')}"></div><div class="wd-row"><label>存檔類型(T):</label><select class="ftype"><option value="docx">Word 文件 (*.docx)</option><option value="docm">Word 啟用巨集的文件 (*.docm)</option><option value="doc">Word 97-2003 文件 (*.doc)</option><option value="pdf">PDF (*.pdf)</option><option value="txt">純文字 (*.txt)</option></select></div><div class="wd-meta"><span>作者: ${esc(u.name)}</span><span>標籤: <a>新增標記</a></span><label><input type="checkbox"> 儲存縮圖</label></div>`:`<div class="wd-row"><label>檔案名稱(N):</label><div style="display:flex;gap:6px"><input class="fname" style="flex:1"><select style="width:190px"><option>所有 Word 文件 (*.docx;*.doc)</option></select></div></div>`}
  <div class="wd-act"><button class="hide">⌃ 隱藏資料夾</button><span class="sp"></span><button class="wbtn11">工具(L) ▾</button><button class="wbtn11 pri go">${mode==='save'?'儲存(S)':'開啟(O)'}</button><button class="wbtn11 cancel">取消</button></div></div></div>`;
  document.body.appendChild(mk);const dlg=mk.firstElementChild,list=dlg.querySelector('.wd-list'),side=dlg.querySelector('.wd-side'),addr=dlg.querySelector('.wd-addr'),fname=dlg.querySelector('.fname');
  const done=v=>{mk.remove();resolve(v)};
  function drawSide(){const on=k=>JSON.stringify(path)===JSON.stringify(k)?' on':'';side.innerHTML=`<div class="it${on(['常用'])}" data-p='["文件"]'>${I.home}常用</div><div class="sep"></div>`+QUICK.map(([k,ic])=>`<div class="it${on([k])}" data-p='${JSON.stringify([k])}'>${I[ic]}${k}<span class="pin">📌</span></div>`).join('').replace(/📌/g,'<svg width="12" height="12" viewBox="0 0 12 12"><path d="M7 1l4 4-2 1-2 2v2L6 9 3 12 2 11l3-3-1-1h2l2-2z" fill="#888"/></svg>')+`<div class="sep"></div><div class="it${on(['本機'])}" data-p='["本機"]'>${I.pc}本機</div><div class="it l2${on(['本機','C:'])}" data-p='["本機","C:"]'>${I.driveC}本機磁碟 (C:)</div><div class="it l2${path[1]==='D:'?' on':''}" data-p='["本機","D:"]'>${I.drive}本機磁碟 (D:)</div><div class="sep"></div><div class="it" data-p='["網路"]'>${I.net}網路</div>`}
  function drawAddr(){const segs=path.map((s,i)=>`<span class="sp">›</span><button class="seg" data-i="${i}">${esc(LABEL[s]||s)}</button>`).join('');const ic=path[0]==='本機'?(path[1]?I.drive:I.pc):(I[(QUICK.find(q=>q[0]===path[0])||[])[1]]||I.folder);addr.innerHTML=ic+segs;dlg.querySelector('.wd-srch input').placeholder='搜尋 '+(LABEL[path[path.length-1]]||path[path.length-1]);
    dlg.querySelector('[data-n=back]').disabled=hist.length<2;dlg.querySelector('[data-n=fwd]').disabled=!fut.length;dlg.querySelector('[data-n=up]').disabled=path.length<2&&path[0]==='本機'}
  async function drawList(){const L=await listAt(path,idx);sel=null;
    if(L.drives){list.innerHTML=`<div class="grp">裝置和磁碟機 (2)</div><div class="wd-drives"><div class="wd-drive" data-go='["本機","C:"]'>${I.driveC.replace(/18/g,'40')}<div style="flex:1"><div>本機磁碟 (C:)</div><div class="bar"><i style="width:62%"></i></div><small>237 GB 中的 89.6 GB 可用</small></div></div><div class="wd-drive" data-go='["本機","D:"]'>${I.drive.replace(/18/g,'40')}<div style="flex:1"><div>本機磁碟 (D:)</div><div class="bar"><i style="width:18%"></i></div><small>465 GB 中的 381 GB 可用</small></div></div></div>`;return}
    const q=filter.trim();const fo=L.folders.filter(f=>!q||f.name.includes(q)),fi=(mode==='open'||true?L.files:[]).filter(f=>!q||f.name.includes(q));
    let h=`<table><colgroup><col style="width:46%"><col style="width:24%"><col style="width:18%"><col style="width:12%"></colgroup><tr><th>名稱</th><th>修改日期</th><th>類型</th><th>大小</th></tr>`;
    h+=fo.map(f=>`<tr class="r" data-f="${esc(f.name)}"><td><span class="nm">${I.folder}${esc(f.name)}</span></td><td>${f.at?fmtT(f.at):''}</td><td>檔案資料夾</td><td></td></tr>`).join('');
    h+=fi.map(f=>`<tr class="r" data-file="${esc(f.name)}"><td><span class="nm">${I.docx}${esc(f.name)}</span></td><td>${fmtT(f.at)}</td><td>Microsoft Word 文件</td><td style="text-align:right">${fmtS(f.size||0)}</td></tr>`).join('');
    h+='</table>';if(!fo.length&&!fi.length)h+=`<div class="empty">${q?'找不到符合搜尋條件的項目。':(L.note||'此資料夾是空的。')}</div>`;else if(L.note2)h+=`<div class="empty" style="padding:14px">${L.note2}</div>`;list.innerHTML=h}
  async function go(p,push=true){if(push){hist.push(p);fut.length=0}path=p;filter='';dlg.querySelector('.wd-srch input').value='';drawSide();drawAddr();await drawList()}
  side.addEventListener('click',e=>{const it=e.target.closest('[data-p]');if(it)go(JSON.parse(it.dataset.p))});
  addr.addEventListener('click',e=>{const s=e.target.closest('.seg');if(s)go(path.slice(0,+s.dataset.i+1))});
  dlg.querySelector('.wd-nav').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b||b.disabled)return;const n=b.dataset.n;if(n==='back'&&hist.length>1){fut.push(hist.pop());go(hist[hist.length-1],false)}if(n==='fwd'&&fut.length){const p=fut.pop();hist.push(p);go(p,false)}if(n==='up')go(path.length>1?path.slice(0,-1):['本機']);if(n==='ref')refresh()});
  async function refresh(){idx=await W.fs.index().catch(()=>idx);drawList()}
  dlg.querySelector('.wd-srch input').addEventListener('input',e=>{filter=e.target.value;drawList()});
  list.addEventListener('click',e=>{const r=e.target.closest('tr.r,.wd-drive');$$('tr.r.sel,.wd-drive.sel',list).forEach(x=>x.classList.remove('sel'));if(!r)return;r.classList.add('sel');sel=r;if(r.dataset.file){fname.value=mode==='save'?r.dataset.file.replace(/\.docx$/i,''):r.dataset.file}});
  list.addEventListener('dblclick',e=>{const r=e.target.closest('tr.r,.wd-drive');if(!r)return;if(r.dataset.go)return go(JSON.parse(r.dataset.go));if(r.dataset.f){const L=path.concat([r.dataset.f]);if(path[0]==='本機'&&path[1]==='C:'&&path.length>=2)return W.winMsg('位置無法使用',`無法存取 ${esc(W.winPathText(L))}。\n存取被拒。`,'err');return go(L)}if(r.dataset.file){fname.value=mode==='save'?r.dataset.file.replace(/\.docx$/i,''):r.dataset.file;submit()}});
  dlg.querySelector('[data-c=newf]').onclick=newFolder;
  dlg.querySelector('[data-c=org]').onclick=e=>W.menu(e.currentTarget,[{l:'新增資料夾',run:newFolder},{l:'全選',dis:true},{l:'版面配置',dis:true}]);
  async function newFolder(){if(!inHome(path)){await W.winMsg('目的地資料夾存取被拒',path[1]==='D:'?`你需要權限才能執行此動作。\n請在你自己的資料夾「${esc(W.ownFolder())}」裡新增資料夾。`:'這個位置有還原保護，不能新增資料夾。\n請到「本機磁碟 (D:)」你自己的資料夾裡新增。','err');return}
    const tb=list.querySelector('table');const tr=document.createElement('tr');tr.className='r sel';tr.innerHTML=`<td colspan="4"><span class="nm">${I.folder}<input class="wd-edit" value="新增資料夾"></span></td>`;(tb.querySelector('tr.r')||tb.rows[0]).after(tr);list.querySelector('.empty')&&list.querySelector('.empty').remove();const inp=tr.querySelector('input');inp.focus();inp.select();let ended=false;
    const fin=async ok=>{if(ended)return;ended=true;const n=inp.value.trim();if(!ok||!n){drawList();return}if(/[\\/:*?"<>|]/.test(n)){await W.winMsg('重新命名','檔案名稱不可以包含下列任何字元:\n\\ / : * ? " < > |','warn');drawList();return}const rel=[relOf(path),n].filter(Boolean).join('/');try{await W.fs.mkdir(rel);idx=await W.fs.index();W.emit('mkdir',W.winPathText(path.concat([n])))}catch(e){W.toast(e.message)}drawList()};
    inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')fin(true);if(e.key==='Escape')fin(false)});inp.addEventListener('blur',()=>fin(true))}
  async function submit(){let n=(fname.value||'').trim();
    if(sel&&sel.dataset.f&&!n){sel.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));return}
    if(mode==='open'){const f=n;const L=await listAt(path,idx);const hit=(L.files||[]).find(x=>x.name===f||x.name===f+'.docx');if(!hit){await W.winMsg('開啟',`${esc(f||'(沒有檔名)')}\n找不到檔案。請確認檔案名稱是否正確，然後再試一次。`,'warn');return}done({rel:hit.rel,name:hit.name,path:path.slice()});return}
    if(!n){await W.winMsg('另存新檔','請輸入檔案名稱。','warn');fname.focus();return}
    if(/[\\/:*?"<>|]/.test(n)){await W.winMsg('Microsoft Word','檔案名稱不可以包含下列任何字元:\n\\ / : * ? " < > |','warn');fname.focus();return}
    const ty=dlg.querySelector('.ftype').value;if(ty!=='docx'){await W.winMsg('Microsoft Word','上課練習請存成「Word 文件 (*.docx)」，老師才收得到喔。','info');dlg.querySelector('.ftype').value='docx';return}
    n=n.replace(/\.docx$/i,'');
    if(QUICK.some(q=>q[0]===path[0])||path[1]==='C:'){W.emit('save-wrong-place',W.winPathText(path));await W.winMsg('Microsoft Word',`這台電腦有「還原保護」。\n存在「${esc(LABEL[path[path.length-1]]||path[path.length-1])}」的檔案，電腦重新開機就會不見喔！\n\n請點左邊的「本機磁碟 (D:)」，打開「${esc(u.cls)}」裡你自己的資料夾「${esc(W.ownFolder())}」再存。`,'warn');return}
    if(path[0]!=='本機'||path.length<2||!inHome(path)){W.emit('save-wrong-place',W.winPathText(path));await W.winMsg('Microsoft Word',`你沒有權限儲存到這個位置。\n\n請再往下打開你自己的資料夾「${esc(W.ownFolder())}」再存。`,'err');return}
    const rel=[relOf(path),n+'.docx'].filter(Boolean).join('/');
    if(idx.files[rel]){const yes=await W.winMsg('確認另存新檔',`${esc(n)}.docx 已經存在。\n要取代它嗎？`,'warn',[['是(Y)',true],['否(N)',false]]);if(!yes)return}
    done({folder:relOf(path),name:n,path:path.slice(),rel})}
  dlg.querySelector('.go').onclick=submit;dlg.querySelector('.cancel').onclick=()=>done(null);dlg.querySelector('.x').onclick=()=>done(null);
  dlg.querySelector('.hide').onclick=e=>{side.style.display=side.style.display==='none'?'':'none';e.currentTarget.textContent=side.style.display==='none'?'⌄ 瀏覽資料夾':'⌃ 隱藏資料夾'};
  mk.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'&&!document.querySelector('.wmsg-mask'))done(null);if(e.key==='Enter'&&!e.target.classList.contains('wd-edit')&&!document.querySelector('.wmsg-mask')){e.preventDefault();submit()}if(e.key==='Backspace'&&e.target.tagName!=='INPUT'){e.preventDefault();if(path.length>1)go(path.slice(0,-1))}if(e.altKey&&e.key==='ArrowUp'&&path.length>1)go(path.slice(0,-1))});
  await go(path,false);setTimeout(()=>{fname.focus();fname.select()},30);W.emit('win-dialog',mode)})};
})();
