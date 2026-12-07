/* Word 2021 模擬器 — 檔案後台、鍵盤、輸入、任務示範、啟動 */
(function(){
const {$,$$,esc}=W;const body=W.body,pages=W.pages,toast=W.toast,C=W.C;
/* 小圖示填入 */
$('#qsave').innerHTML=ic('save');$('#qundo').innerHTML=ic('undo');$('#qredo').innerHTML=ic('redo');$('#qcust').innerHTML=ic('qat');$('#tmic').innerHTML=ic('search');$('#nsic').innerHTML=ic('search');
$('#wmin').innerHTML=ic('min');$('#wmax').innerHTML=ic('max');$('#wclose').innerHTML=ic('x');$('#st-a11y').innerHTML=`${ic('check')}協助工具: 一切準備就緒`;$('#st-focus').innerHTML=`${ic('focus')}專注`;
$('#v-read').innerHTML=ic('readmode');$('#v-print').innerHTML=ic('printlayout');$('#v-web').innerHTML=ic('weblayout');
$('#titlebar').addEventListener('mousedown',e=>{if(!e.target.closest('input'))e.preventDefault()});
$('#titlebar').addEventListener('click',e=>{const b=e.target.closest('[data-qat],.tb');if(!b)return;const q=b.dataset.qat;if(q==='save')W.save();else if(q==='undo')W.undo();else if(q==='redo')W.redo();else if(q==='custom')W.menu(b,[{h:'自訂快速存取工具列'},{l:'新增',run:()=>W.newDoc()},{l:'開啟',run:()=>W.openBackstage('open')},{l:'儲存',on:true},{l:'列印預覽和列印',run:()=>W.openBackstage('print')},{l:'復原',on:true},{l:'取消復原',on:true}]);else if(b.id==='wclose')W.closeDoc();else if(b.id==='wmin'||b.id==='wmax')toast('這是練習用的 Word，視窗大小請用瀏覽器調整。')});
$('#autosave').addEventListener('click',()=>toast('「自動儲存」要先把檔案存到 OneDrive。練習版請用 Ctrl+S 儲存。'));

/* ---------- 檔案：存到「D 槽」（W.fs：平台上存到伺服器，沒有平台時存在瀏覽器） ---------- */
const ck=()=>'wsim.cur.'+(W.fs.user.local?'local':W.fs.user.cls+'.'+W.fs.user.seat);
W.docName='文件1';W.fileName=null;W.filePath=null;let newCount=1;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function docSnap(){W.cleanZW();return {b:W.cleanHTML(body.innerHTML),f:W.flayer.innerHTML,k:W.blayer.innerHTML,s:W.set}}
W.docSnap=docSnap;
function loadDoc(d,name,rel,path){W.deselect();body.innerHTML=d.b||'<p><br></p>';W.flayer.innerHTML=d.f||'';W.blayer.innerHTML=d.k||'';W.set=Object.assign({size:'A4',orient:'portrait',margin:'normal',mt:2.54,mb:2.54,ml:3.18,mr:3.18,hdr:'',ftr:'',wm:null,pcolor:'',pborder:null},d.s||{});
  body.className=W.set.fmt||'fmt-default';W.docName=name;W.fileName=rel||null;W.filePath=path||null;W.applyPage();W.resetHistory();updTitle();$('#docscroll').scrollTop=0;body.focus();const r=document.createRange();r.setStart(body.firstElementChild||body,0);r.collapse(true);W.setSel(r);W.navRefresh&&W.navRefresh();W.emit('load',name)}
W.loadDoc=loadDoc;
function updTitle(){$('#doctitle').textContent=`${W.docName} - Word`;$('#doctitle').title=W.fileName&&W.filePath?W.winPathText(W.filePath,W.docName+'.docx'):''}
const b64=blob=>new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.readAsDataURL(blob)});
async function gzB64(str){if(window.CompressionStream){const s=new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'));return b64(await new Response(s).blob())}return b64(new Blob([str]))}
W.gzB64=gzB64;
const folderOf=rel=>rel.split('/').slice(0,-1).join('/');
W.saveTo=async function(folder,name,path){W.cleanZW();W.deselect();$('#st-lang').textContent='正在儲存…';
  try{const stats=W.stats();const snapObj=docSnap();const blob=await window.buildDocx({title:defaultName(),author:W.fs.user.name,words:stats.words});
    const r=await W.fs.save(folder,name,{docx:await b64(blob),snap:await gzB64(JSON.stringify(snapObj)),snapObj,words:stats.words,pages:W.npages,title:defaultName()});
    W.docName=name;W.fileName=r.rel;W.filePath=path;W.dirty=false;updTitle();const full=W.winPathText(path,name+'.docx');W.emit('save',{rel:r.rel,path:full});toast(`已儲存到 ${full}`,3000);W.checkMissions&&W.checkMissions();return true}
  finally{$('#st-lang').textContent='中文 (台灣)'}};
W.saveDialog=async function(start){const res=await W.winDialog({mode:'save',name:W.fileName?W.docName:defaultName(),start:start||W.filePath||['文件']});if(!res)return false;
  try{await W.saveTo(res.folder,res.name,res.path);closeBS();if(W._afterSave){const f=W._afterSave;W._afterSave=null;f()}return true}catch(e){await W.winMsg('Microsoft Word',esc(e.message),'err');return false}};
W.save=async function(){if(W.fileName&&W.filePath){try{await W.saveTo(folderOf(W.fileName),W.docName,W.filePath)}catch(e){W.winMsg('Microsoft Word',esc(e.message),'err')}return}W.openBackstage('saveas')};
W.openRel=async function(rel,path){const snap=await W.fs.open(rel);loadDoc(snap,rel.split('/').pop().replace(/\.docx$/i,''),rel,path||W.homePath().concat(folderOf(rel)?folderOf(rel).split('/'):[]))};
W.openDialog=async function(start){const res=await W.winDialog({mode:'open',start:start||['文件']});if(!res)return;const go=async()=>{try{await W.openRel(res.rel,res.path);closeBS();toast(`已開啟「${res.name}」。`)}catch(e){W.winMsg('Microsoft Word',esc(e.message),'err')}};if(W.dirty&&body.innerText.trim()&&W.fileName!==res.rel)askSave(go);else go()};
W.autosave=function(){clearTimeout(W.autosave.t);W.autosave.t=setTimeout(()=>ls.set(ck(),{doc:docSnap(),name:W.docName,file:W.fileName,path:W.filePath,n:newCount}),800)};
function blank(){loadDoc({b:'<p><br></p>'},'文件'+(++newCount))}
W.newDoc=function(tpl){const go=()=>{if(tpl){loadDoc({b:tpl.b,s:tpl.s,f:typeof tpl.f==='function'?tpl.f():tpl.f,k:typeof tpl.k==='function'?tpl.k():tpl.k},'文件'+(++newCount))}else blank();closeBS()};if(W.dirty&&body.innerText.trim())askSave(go);else go()};
function askSave(then){W.ask('Microsoft Word',`<div style="width:34px;height:34px;flex:none;border-radius:50%;background:#185abd;color:#fff;display:grid;place-items:center;font-weight:700">!</div><div>要將變更儲存到「${esc(W.docName)}」嗎？</div>`,[['儲存(S)',async()=>{if(W.fileName){await W.save();then()}else{W._afterSave=then;W.openBackstage('saveas')}}],['不要儲存(N)',then],['取消',null]])}
W.closeDoc=function(){if(W.dirty&&body.innerText.trim())askSave(()=>{blank();closeBS()});else{blank();closeBS();toast('已關閉文件，開了一份新的空白文件。')}};
W.startSession=function(){const cur=ls.get(ck());newCount=1;if(cur&&cur.doc){newCount=cur.n||1;loadDoc(cur.doc,cur.name||'文件1',cur.file,cur.path);W.dirty=false}else blank();updTitle();W.checkMissions&&W.checkMissions()};

/* ---------- 範本 ---------- */
const TPL=[
 {n:'空白文件',th:'',b:'<p><br></p>'},
 {n:'自我介紹',th:'<div style="text-align:center;font-weight:700;font-size:10px;margin-bottom:6px">我的自我介紹</div>名字：<br>喜歡的顏色：<br>我的興趣：<br>我的願望：',b:'<h1 style="text-align:center">我的自我介紹</h1><p>我的名字：</p><p>我喜歡的顏色：</p><p>我的興趣：</p><p>我最喜歡的食物：</p><p>我的願望：</p>'},
 {n:'班級公告',th:'<div style="text-align:center;font-weight:700;font-size:9px;border-bottom:1px solid #4472c4;margin-bottom:6px">三年○班 班級公告</div>1. 明天要帶<br>2. 星期五<br>3. 請家長',b:'<p class="ptitle" style="border-bottom:2px solid #4472c4">三年○班　班級公告</p><p><br></p><ol style="list-style-type:decimal"><li>明天要帶美勞用具。</li><li>星期五早上有晨間運動。</li><li>請家長在聯絡簿上簽名。</li></ol><p><br></p><p style="text-align:right">導師　敬上</p>'},
 {n:'生日卡片',th:'<div style="background:#fde7f0;height:100%;display:flex;align-items:center;justify-content:center;color:#e8467c;font-size:14px;font-weight:700">生日快樂</div>',b:'<p style="text-align:center;--mt0:120pt"><span style="font-size:48pt;color:#e8467c;font-family:\'Microsoft JhengHei\',sans-serif;font-weight:700">生日快樂</span></p><p style="text-align:center"><br></p><p style="text-align:center"><span style="font-size:16pt">祝你天天開心，心想事成！</span></p>',s:{pcolor:'#FDE9F1',pborder:{art:'heart',w:20}}},
 {n:'讀書心得',th:'<div style="text-align:center;font-weight:700;font-size:10px">讀書心得</div><div style="border:1px solid #000;height:22px;margin:4px 0"></div>心得：',b:'<h1 style="text-align:center">讀書心得</h1><table class="wt t-grid"><colgroup><col style="width:25%"><col style="width:75%"></colgroup><tbody><tr><td>書名</td><td><br></td></tr><tr><td>作者</td><td><br></td></tr><tr><td>閱讀日期</td><td><br></td></tr></tbody></table><p><br></p><h2>我最喜歡的一段</h2><p><br></p><h2>我的心得</h2><p><br></p>'},
 {n:'我的日記',th:'<div style="font-weight:700;font-size:10px">我的日記</div><div style="color:#888">　年　月　日　天氣：</div>',b:'<p class="ptitle" style="text-align:left">我的日記</p><p>　　年　　月　　日　星期　　　天氣：</p><p><br></p>'}];
W.TPL=TPL;function tplCard(t,i){return `<div class="tpl" data-tpl="${i}"><div class="th">${t.th}</div>${t.n}</div>`}

/* ---------- 檔案後台 ---------- */
const NAV=[['home','首頁','◠'],['new','新增',''],['open','開啟',''],['sep'],['info','資訊',''],['save','儲存檔案',''],['saveas','另存新檔',''],['print','列印',''],['share','共用',''],['export','匯出',''],['close','關閉',''],['sp'],['account','帳戶',''],['options','選項','']];
const bs=$('#backstage'),bn=$('#bsnav'),bb=$('#bsbody');
bn.innerHTML=`<button class="back" data-bs="back" title="返回">${'<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="none" stroke="#fff"/><path d="M11.5 5.5L7 10l4.5 4.5M7 10h7" stroke="#fff" fill="none" stroke-width="1.3"/></svg>'}</button>`+NAV.map(n=>n[0]==='sep'?'<div style="height:1px;background:rgba(255,255,255,.25);margin:6px 22px"></div>':n[0]==='sp'?'<div class="sp"></div>':`<button data-bs="${n[0]}">${n[1]}</button>`).join('');
W.openBackstage=function(page){W.closePop();bs.classList.add('on');showBS(page||'home');W.emit('backstage',page||'home')};
function closeBS(){bs.classList.remove('on');bb.innerHTML='';body.focus({preventScroll:true});W.restore()}
W.closeBS=closeBS;
bn.addEventListener('click',e=>{const b=e.target.closest('[data-bs]');if(!b)return;const k=b.dataset.bs;if(k==='back')return closeBS();if(k==='save'){if(W.fileName){W.save();closeBS()}else showBS('saveas');return}if(k==='close'){W.closeDoc();return}showBS(k)});
async function recentHTML(){let idx;try{idx=await W.fs.index()}catch(e){return `<div style="color:#a4262c;padding:14px 8px">${esc(e.message)}</div>`}const fs=Object.entries(idx.files).sort((a,b)=>b[1].at-a[1].at).slice(0,30);if(!fs.length)return '<div style="color:#605e5c;padding:14px 8px">還沒有儲存過的檔案。</div>';
  return `<div class="flist">${fs.map(([rel,f])=>{const p=W.homePath().concat(folderOf(rel)?folderOf(rel).split('/'):[]);return `<div class="fi" data-rel="${esc(rel)}">${ic('wordfile',22)}<div class="nm"><div>${esc(rel.split('/').pop().replace(/\.docx$/i,''))}</div><small>${esc(W.winPathText(p))}</small></div><small>${new Date(f.at).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></div>`}).join('')}</div>`}
function showBS(k){$$('[data-bs]',bn).forEach(b=>b.classList.toggle('on',b.dataset.bs===k));const hr=new Date().getHours();let h='';
  if(k==='home')h=`<h1>${hr<11?'早安':hr<18?'午安':'晚安'}</h1><h2>新增</h2><div class="tpls">${TPL.slice(0,4).map(tplCard).join('')}</div><h2 style="margin-top:30px">最近</h2><div id="bsrecent" style="color:#605e5c">讀取中…</div>`;
  else if(k==='new')h=`<h1>新增</h1><div class="tpls">${TPL.map(tplCard).join('')}</div>`;
  else if(k==='open')h=`<h1>開啟</h1><div class="bsrow" style="gap:30px"><div class="saloc"><button class="on" data-loc="recent">${ic('doc16',22)}最近</button><button data-loc="pc">${ic('printlayout',22)}此電腦</button><button data-loc="browse">${ic('folder',22)}瀏覽</button></div><div style="flex:1;min-width:300px" id="openright"><h2>最近的文件</h2><div id="bsrecent" style="color:#605e5c">讀取中…</div></div></div>`;
  else if(k==='info'){const s=W.stats();h=`<h1>資訊</h1><div style="font-size:20px;margin-bottom:6px">${esc(W.docName)}</div><div style="color:#605e5c;margin-bottom:24px">${W.fileName&&W.filePath?esc(W.winPathText(W.filePath,W.docName+'.docx')):'尚未儲存'}</div><div class="bsrow"><div style="max-width:420px"><h2>保護文件</h2><p style="color:#605e5c">控制其他人可以對這份文件做哪些變更。（練習版未開放）</p><h2>檢查文件</h2><p style="color:#605e5c">發佈前檢查文件中的隱藏內容與協助工具問題。</p></div><div><h2>內容</h2><div class="infobox"><span>頁數</span><span>${s.pages}</span><span>字數</span><span>${s.words}</span><span>段落數</span><span>${s.paras}</span><span>作者</span><span>三年級學生</span><span>上次修改</span><span>${new Date().toLocaleString('zh-TW')}</span></div></div></div>`}
  else if(k==='saveas'){const cur=W.filePath?`<div class="fi" data-go='${esc(JSON.stringify(W.filePath))}'>${ic('folder',22)}<div class="nm"><div>${esc(W.filePath[W.filePath.length-1])}</div><small>${esc(W.winPathText(W.filePath))}</small></div></div>`:'';h=`<h1>另存新檔</h1><div class="bsrow" style="gap:30px"><div class="saloc"><button data-loc="recent">${ic('doc16',22)}最近</button><button data-loc="onedrive">${ic('weblayout',22)}OneDrive</button><button class="on" data-loc="pc">${ic('printlayout',22)}此電腦</button><button data-loc="add">${ic('newwin',22)}新增位置</button><button data-loc="browse">${ic('folder',22)}瀏覽</button></div><div style="flex:1;min-width:320px"><h2>此電腦</h2>${cur?'<div style="color:#605e5c;margin:4px 0">目前的資料夾</div><div class="flist">'+cur+'</div><div style="color:#605e5c;margin:14px 0 4px">其他位置</div>':''}<div class="flist">${[['文件','文件'],['桌面','桌面'],['下載','下載']].map(([k,n])=>`<div class="fi" data-go='["${k}"]'>${ic('folder',22)}<div class="nm"><div>${n}</div><small>C:\\Users\\學生\\${n}</small></div></div>`).join('')}<div class="fi" data-go='["本機","D:"]'>${ic('folder',22)}<div class="nm"><div>本機磁碟 (D:)</div><small>D:\\</small></div></div></div><p style="color:#605e5c;font-size:12px;margin-top:16px">點一個位置，會打開 Windows 的「另存新檔」視窗。作業要存到「本機磁碟 (D:)」→「${esc(W.fs.user.cls)}」→ 你自己的資料夾「${esc(W.ownFolder())}」。</p></div></div>`}
  else if(k==='print')h=`<h1>列印</h1><div class="printwrap"><div class="printset"><div style="display:flex;gap:10px;align-items:center;margin-bottom:14px"><button class="wbtn blue" id="pgo" style="width:90px;height:80px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">${'<svg width="30" height="30" viewBox="0 0 32 32"><rect x="8.5" y="3.5" width="15" height="9" fill="#fff" stroke="#fff"/><rect x="3.5" y="12.5" width="25" height="11" rx="2" fill="none" stroke="#fff"/><rect x="8.5" y="19.5" width="15" height="9" fill="#185abd" stroke="#fff"/></svg>'}列印</button><label>份數: <input type="number" value="1" min="1" style="width:56px;height:26px"></label></div><h2>印表機</h2><div class="ps"><b>教室印表機</b><small>就緒</small></div><h2>設定</h2><div class="ps"><b>列印所有頁面</b><small>整份文件</small></div><div class="ps"><b>單面列印</b><small>只列印在頁面的一面</small></div><div class="ps"><b>${W.set.orient==='landscape'?'橫向':'直向'}</b></div><div class="ps"><b>${(W.SIZES[W.set.size]||W.SIZES.A4)[2]}</b><small>${(W.SIZES[W.set.size]||W.SIZES.A4)[3]}</small></div><div class="ps"><b>${(W.MARGINS[W.set.margin]||['自訂邊界'])[0]}${W.set.margin==='custom'?'':'邊界'}</b><small>左: ${W.set.ml} 公分　右: ${W.set.mr} 公分</small></div></div><div class="printprev"><div class="pv" id="pvbox"></div><div class="pvn"><button class="wbtn" id="pvprev">◀</button><span id="pvlbl"></span><button class="wbtn" id="pvnext">▶</button></div></div></div>`;
  else if(k==='share')h=`<h1>共用</h1><p style="color:#605e5c;font-size:14px">之後這裡會改成「交給老師」。現在請先用「另存新檔」把作品存好。</p>`;
  else if(k==='export')h=`<h1>匯出</h1><div class="flist" style="max-width:520px"><div class="fi">${ic('doc16',22)}<div class="nm">建立 PDF/XPS 文件</div></div><div class="fi">${ic('wordfile',22)}<div class="nm">變更檔案類型</div></div></div><p style="color:#605e5c;margin-top:16px">練習版不能把檔案下載到電腦，作品請用「另存新檔」保存。</p>`;
  else if(k==='account')h=`<h1>帳戶</h1><div class="bsrow"><div><h2>使用者資訊</h2><div style="display:flex;gap:12px;align-items:center"><span style="width:52px;height:52px;border-radius:50%;background:#185abd;color:#fff;display:grid;place-items:center;font-size:22px">${esc(W.fs.user.name.slice(-1))}</span><div><div style="font-size:15px">${esc(W.fs.user.name)}</div><div style="color:#605e5c">${esc(W.fs.user.cls)} ${W.fs.user.seat} 號</div></div></div><h2>Office 背景</h2><select disabled style="height:28px"><option>無背景</option></select><h2>Office 佈景主題</h2><select disabled style="height:28px"><option>彩色</option></select></div><div><h2>產品資訊</h2><p style="font-size:14px">Word 2021 練習版（模擬器）</p><p style="color:#605e5c">給國小三年級資訊課練習 Word 用，介面仿照 Word 2021。</p></div></div>`;
  else if(k==='options')h=`<h1>選項</h1><p style="color:#605e5c">Word 選項在練習版沒有開放。</p>`;
  bb.innerHTML=h;bindBS(k)}
function defaultName(){const t=(body.querySelector('h1,p.ptitle,p')||{}).textContent||'';const s=t.replace(/​/g,'').trim().slice(0,20);return s||W.docName}
let pvPage=0;
function bindBS(k){bb.onclick=e=>{const t=e.target.closest('[data-tpl]');if(t){W.newDoc(TPL[t.dataset.tpl].n==='空白文件'?null:TPL[t.dataset.tpl]);return}
    const fr=e.target.closest('[data-rel]');if(fr){const rel=fr.dataset.rel;const go=async()=>{try{await W.openRel(rel);closeBS();toast(`已開啟「${rel.split('/').pop()}」。`)}catch(x){W.winMsg('Microsoft Word',esc(x.message),'err')}};if(W.dirty&&body.innerText.trim()&&W.fileName!==rel)askSave(go);else go();return}
    const g=e.target.closest('[data-go]');if(g&&k==='saveas'){W.saveDialog(JSON.parse(g.dataset.go));return}
    const l=e.target.closest('[data-loc]');if(l){const v=l.dataset.loc;if(k==='saveas'){if(v==='browse')W.saveDialog(['文件']);else if(v==='pc')W.saveDialog(W.filePath||['文件']);else toast('教室電腦沒有登入 OneDrive，請存在「此電腦」。')}else if(k==='open'){if(v==='browse'||v==='pc')W.openDialog(v==='pc'?['本機']:['文件']);else showBS('open')}}};
  if(k==='home'||k==='open')recentHTML().then(h=>{const el=$('#bsrecent');if(el)el.outerHTML=h});
  if(k==='print'){pvPage=0;renderPV();$('#pvprev').onclick=()=>{pvPage=Math.max(0,pvPage-1);renderPV()};$('#pvnext').onclick=()=>{pvPage=Math.min(W.npages-1,pvPage+1);renderPV()};$('#pgo').onclick=()=>{toast('已送到教室印表機。（練習版不會真的印出來）',3000);W.emit('print')}}}
function renderPV(){const d=W.dims,box=$('#pvbox');const s=Math.min(420/d.pw,560/d.ph);box.style.width=d.pw*s+'px';box.style.height=d.ph*s+'px';W.deselect();const cl=pages.cloneNode(true);cl.removeAttribute('id');cl.style.cssText+=`;position:absolute;left:0;top:${-pvPage*(d.ph+W.gap)*s}px;margin:0;zoom:${s}`;$$('[contenteditable]',cl).forEach(e=>e.removeAttribute('contenteditable'));$$('#selbox,#drawrect,#ink',cl).forEach(e=>e.remove());$$('[id]',cl).forEach(e=>{if(e.id!=='body')e.removeAttribute('id')});box.innerHTML='';box.appendChild(cl);$('#pvlbl').textContent=`第 ${pvPage+1} 頁，共 ${W.npages} 頁`}
/* 從電腦開啟 */
const openIn=document.createElement('input');openIn.type='file';openIn.accept='.docx,.txt,.htm,.html';openIn.style.display='none';document.body.appendChild(openIn);
openIn.onchange=()=>{const f=openIn.files[0];openIn.value='';if(!f)return;const nm=f.name.replace(/\.[^.]+$/,'');const rd=new FileReader();
  if(/\.docx$/i.test(f.name)){rd.onload=()=>loadMammoth(()=>{window.mammoth.convertToHtml({arrayBuffer:rd.result}).then(r=>{const t=document.createElement('div');t.innerHTML=r.value;$$('script,style',t).forEach(x=>x.remove());$$('table',t).forEach(x=>{x.className='wt t-grid';W.fixCols(x)});$$('img',t).forEach(im=>{const w=Math.min(500,im.naturalWidth||300);const el=W.makePic(im.src,w,Math.round(w*.66));im.replaceWith(el)});loadDoc({b:t.innerHTML||'<p><br></p>'},nm,null);closeBS();setTimeout(()=>{$$('.wobj.pic img',body).forEach(im=>{const o=im.parentNode;if(im.naturalWidth){const w=Math.min(W.dims.pw-W.dims.ml-W.dims.mr,im.naturalWidth*.75);o.style.width=w+'px';o.style.height=w*im.naturalHeight/im.naturalWidth+'px'}});W.paginate()},300);toast(`已開啟「${f.name}」。部分複雜的格式可能會不一樣。`,3500)}).catch(()=>toast('這個 Word 檔打不開。'))});rd.readAsArrayBuffer(f)}
  else{rd.onload=()=>{let h=String(rd.result);if(/\.txt$/i.test(f.name))h=h.split(/\r?\n/).map(l=>`<p>${esc(l)||'<br>'}</p>`).join('');else{const t=document.createElement('div');t.innerHTML=h.replace(/<script[\s\S]*?<\/script>/gi,'');h=(t.querySelector('body')||t).innerHTML}loadDoc({b:h},nm,null);closeBS()};rd.readAsText(f)}};
function loadMammoth(cb){if(window.mammoth)return cb();toast('正在載入 Word 檔讀取工具…',2000);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js';s.onload=cb;s.onerror=()=>toast('讀取工具載入失敗，請確認網路。');document.head.appendChild(s)}

/* ---------- 鍵盤 ---------- */
const inStext=()=>document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.stext');
document.addEventListener('keydown',e=>{const k=e.key,ctrl=e.ctrlKey||e.metaKey;
  if(k==='Escape'){if($('#modal.on'))return;if(document.querySelector('.pop')){W.closePop();return}if(bs.classList.contains('on')){closeBS();return}if(document.body.classList.contains('painting')){W.endPaint();return}if(document.body.classList.contains('drawing')){document.body.classList.remove('drawing');toast('已取消繪製。',1200);W.run('drawsel');return}if(W.hfEditing){W.exitHF();return}if(W.view==='read'||W.view==='web'){W.setView('print');return}if(inStext()&&W.selObj){document.activeElement.blur();W.selectObj(W.selObj);return}if(W.selObj){W.deselect();return}$('#ctxmini').style.display='none';return}
  if($('#modal.on')||bs.classList.contains('on'))return;
  if(e.altKey&&(k==='q'||k==='Q')){e.preventDefault();$('#tellme input').focus();return}
  if(e.target.closest&&e.target.closest('#ribbon input,#tellme,#navpane input,#ctxmini input'))return;
  if(ctrl&&k==='F1'){e.preventDefault();W.run('ribcollapse');return}
  if(k==='F12'){e.preventDefault();ctrl?W.openDialog():W.saveDialog();return}
  if(ctrl&&!e.altKey){const kk=k.length===1?k.toLowerCase():k;const map={z:()=>W.undo(),y:()=>W.redo(),s:()=>W.save(),o:()=>W.openBackstage('open'),n:()=>W.newDoc(),p:()=>W.openBackstage('print'),f:()=>W.openNav('results'),h:()=>W.findDlg('r'),g:()=>W.findDlg('g'),k:()=>W.linkDlg(),e:()=>W.run('alignC'),l:()=>W.run('alignL'),r:()=>W.run('alignR'),j:()=>W.run(e.shiftKey?'alignD':'alignJ'),b:()=>W.run('bold'),i:()=>W.run('italic'),u:()=>W.run('underline'),']':()=>W.run('grow'),'[':()=>W.run('shrink'),d:()=>W.run('fontDlg'),Enter:()=>W.run('pagebreak'),'=':()=>W.run(e.shiftKey?'sup':'sub'),'+':()=>W.run('sup'),'>':()=>W.run('grow'),'<':()=>W.run('shrink'),'.':()=>W.run('grow'),',':()=>W.run('shrink'),'*':()=>W.run('marks'),'8':()=>e.shiftKey&&W.run('marks')};
    if(e.shiftKey&&(kk==='>'||kk==='.')){e.preventDefault();W.run('grow');return}if(e.shiftKey&&(kk==='<'||kk===',')){e.preventDefault();W.run('shrink');return}
    if(map[kk]&&!(kk===','||kk==='.')&&!(kk==='8'&&!e.shiftKey)){e.preventDefault();map[kk]();return}}
  if(ctrl&&e.altKey&&['1','2','3'].includes(k)){e.preventDefault();W.run('style:h'+k);return}
  if(W.selObj&&!inStext()&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.hdr,.ftr'))){
    if(k==='Delete'||k==='Backspace'){e.preventDefault();W.removeObj();return}
    const fl=W.selObj.dataset.wrap==='front'||W.selObj.dataset.wrap==='behind';const mv={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(mv&&fl){e.preventDefault();const st=e.ctrlKey?1:8;W.selObj.style.left=(parseFloat(W.selObj.style.left)+mv[0]*st)+'px';W.selObj.style.top=(parseFloat(W.selObj.style.top)+mv[1]*st)+'px';W.updateSelBox();W.typing();return}
    if(!ctrl&&k.length===1&&W.selObj.querySelector('.stext')){const t=W.selObj.querySelector('.stext');t.focus();const r=document.createRange();r.selectNodeContents(t);r.collapse(false);W.setSel(r);return}
    if(W.selObj.dataset.wrap==='inline'||W.selObj.dataset.wrap==='square'||W.selObj.dataset.wrap==='topbottom'){W.deselect()}}
  if(k==='Tab'&&document.activeElement===body){const c=W.cellOf(W.sel&&W.sel.startContainer);if(c){e.preventDefault();const t=c.closest('table');const cells=[...t.querySelectorAll('td,th')];let i=cells.indexOf(c)+(e.shiftKey?-1:1);if(i>=cells.length){W.tableOp('rowBelow');i=cells.length}const nc=t.querySelectorAll('td,th')[Math.max(0,i)];if(nc){const r=document.createRange();r.selectNodeContents(nc);W.setSel(r)}return}
    const li=W.curEl().closest&&W.curEl().closest('li');if(li){e.preventDefault();W.exec(e.shiftKey?'outdent':'indent');return}
    e.preventDefault();if(!e.shiftKey){document.execCommand('insertText',false,'\t');W.typing()}return}
});

/* ---------- 輸入、貼上、拖放 ---------- */
let navT=0,misT=0;
function afterInput(){W.paginate();W.typing();W.uiSoon();clearTimeout(navT);navT=setTimeout(()=>{W.navRefresh();W.checkMissions&&W.checkMissions()},400)}
body.addEventListener('beforeinput',e=>{if(e.inputType==='historyUndo'){e.preventDefault();W.undo()}if(e.inputType==='historyRedo'){e.preventDefault();W.redo()}});
body.addEventListener('input',e=>{if(!e.isComposing){const odd=[...body.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim()||n.nodeType===1&&/^(DIV|SPAN|FONT|B|I|U|BR)$/.test(n.nodeName)&&!n.classList.contains('pb')&&!n.classList.contains('cols')&&!n.classList.contains('toc')&&!n.classList.contains('wobj'))||!body.firstChild;if(odd){const s=getSelection();const a=s.anchorNode,o=s.anchorOffset;W.normalize();try{if(a&&a.isConnected){const r=document.createRange();r.setStart(a,o);r.collapse(true);W.setSel(r)}}catch(x){}}}afterInput()});
body.addEventListener('compositionend',afterInput);
pages.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('.stext')){W.typing();clearTimeout(misT);misT=setTimeout(()=>W.checkMissions&&W.checkMissions(),400)}});
body.addEventListener('paste',e=>{const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>i.type.startsWith('image/'));if(it){e.preventDefault();const f=it.getAsFile();W.readImage(f,(src,w,h)=>W.insertPicture(src,w,h));return}
  setTimeout(()=>{$$('style,script,meta,link,title,xml,o\\:p',body).forEach(x=>x.remove());$$('[class]',body).forEach(x=>{if(!x.closest('.wobj,.toc')&&!/^(wt|pb|cols|toc|dropcap|encl|ptitle|psub|pnospace|pquote|pemph|t-|band|fcol|nohdr|csel|tt|te|l\d|fmt)/.test(x.className))x.removeAttribute('class')});$$('table:not(.wt)',body).forEach(t=>{t.className='wt t-grid';t.removeAttribute('style');t.removeAttribute('width');W.fixCols(t)});$$('img',body).forEach(im=>{if(!im.closest('.wobj')){const el=W.makePic(im.src,Math.min(400,im.width||300),Math.min(300,im.height||200));im.replaceWith(el)}});W.changed('paste')},0)});
pages.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('Files'))e.preventDefault()});
pages.addEventListener('drop',e=>{const f=[...e.dataTransfer.files].find(f=>f.type.startsWith('image/'));if(!f)return;e.preventDefault();if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(e.clientX,e.clientY);if(r&&body.contains(r.startContainer)){body.focus();W.setSel(r)}}W.readImage(f,(src,w,h)=>W.insertPicture(src,w,h))});
document.addEventListener('wordsim',e=>{if(e.detail.type!=='select-object')W.updateSelBox();clearTimeout(misT);misT=setTimeout(()=>W.checkMissions&&W.checkMissions(),300)});
window.addEventListener('resize',()=>W.updateSelBox());
$('#docscroll').addEventListener('scroll',()=>{$('#ctxmini').style.display='none'});

/* ---------- 任務示範（課本到了再換成正式關卡） ---------- */
const isRed=el=>{const m=getComputedStyle(el).color.match(/\d+/g);return m&&+m[0]>150&&+m[1]<90&&+m[2]<90};
const MIS=[
 {t:'在第一行打出「我的好朋友」',ok:()=>body.innerText.includes('我的好朋友')},
 {t:'把這一行設成「標題 1」樣式',ok:()=>$$('h1',body).some(h=>h.textContent.includes('好朋友'))},
 {t:'把標題置中',ok:()=>$$('h1,h2,p',body).some(h=>h.textContent.includes('好朋友')&&getComputedStyle(h).textAlign==='center')},
 {t:'把標題的字改成紅色',ok:()=>{const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode())if(/好朋友/.test(n.nodeValue)&&isRed(n.parentNode))return true;return false}},
 {t:'插入一張圖片或一個圖案',ok:()=>!!pages.querySelector('#body .wobj,#flayer .wobj:not(.ink),#blayer .wobj')},
 {t:'存到 D 槽自己的資料夾，檔名「我的好朋友」',ok:()=>/(^|\/)我的好朋友\.docx$/.test(W.fileName||'')}];
const mel=$('#mission');let misMin=false;
function checkMissions(){const st=MIS.map(m=>{try{return m.ok()}catch(e){return false}});const n=st.filter(Boolean).length;
  mel.innerHTML=`<div class="mh">任務示範 <small>${n}/${MIS.length}</small><button title="${misMin?'展開':'收合'}" id="mismin">${misMin?'▾':'▴'}</button></div><ol>${MIS.map((m,i)=>`<li class="${st[i]?'ok':''}">${esc(m.t)}</li>`).join('')}</ol><div class="mf">${n===MIS.length?'全部完成，好厲害！':'這是示範關卡，等課本到了會換成正式任務，老師也能在後台看到完成情況。'}</div>`;mel.classList.toggle('min',misMin);$('#mismin').onclick=()=>{misMin=!misMin;checkMissions()};W.missionState=st}
W.checkMissions=checkMissions;

/* ---------- 給學習平台用的介面 ---------- */
window.WordSim={version:'0.1',html:()=>docSnap(),text:()=>body.innerText.replace(/​/g,''),stats:()=>W.stats(),settings:()=>JSON.parse(JSON.stringify(W.set)),objects:()=>$$('.wobj',pages).map(o=>({type:o.classList.contains('pic')?'picture':o.classList.contains('ink')?'ink':(o.classList.contains('tbox')?'textbox':o.classList.contains('wordart')?'wordart':'shape:'+o.dataset.kind),wrap:o.dataset.wrap,w:o.offsetWidth,h:o.offsetHeight})),
  blocks:()=>$$('p,h1,h2,h3,li,td',body).map(b=>({tag:b.tagName.toLowerCase(),cls:b.className,text:b.textContent.replace(/​/g,''),align:getComputedStyle(b).textAlign,indent:b.style.textIndent||'',lineHeight:b.style.lineHeight||''})),
  on:fn=>document.addEventListener('wordsim',e=>fn(e.detail)),log:()=>W.log.slice(),load:(snap,name)=>loadDoc(snap,name||'文件1'),missions:()=>W.missionState};

/* ---------- 啟動 ---------- */
W.applyPage();W.setZoom(1);W.showTab('home');
/* 開始：由 platform.js 決定（登入後或本機版）呼叫 W.startSession() */
updTitle();checkMissions();
})();
