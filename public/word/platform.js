/* Word 小作家 — 連上平台：學生登入（仿 Windows 11 登入畫面）、伺服器版 D 槽、老師預覽模式。
   沒有平台（例如單獨打開的練習版）時，就用瀏覽器裡的本機 D 槽。 */
(function(){
const {$,esc}=W;const qs=new URLSearchParams(location.search);
const css=`
#wlogin{position:fixed;inset:0;z-index:500;display:flex;align-items:center;justify-content:center;color:#fff;font-family:"Segoe UI","Microsoft JhengHei UI","Microsoft JhengHei",sans-serif;
  background:radial-gradient(120% 90% at 30% 110%,#0b3d91 0,#062456 40%,#020d24 75%),#020d24;overflow:hidden}
#wlogin::before{content:"";position:absolute;width:120vmax;height:120vmax;left:50%;top:58%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(64,156,255,.55),rgba(30,90,220,.25) 45%,transparent 70%);filter:blur(30px)}
#wlogin .bloom{position:absolute;left:50%;top:60%;width:95vmin;height:95vmin;transform:translate(-50%,-50%) rotate(-8deg);opacity:.5}
#wlogin .box{position:relative;width:min(360px,90vw);display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
#wlogin .av{width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font-size:62px;backdrop-filter:blur(8px)}
#wlogin h1{margin:6px 0 0;font-weight:600;font-size:28px}
#wlogin .sub{opacity:.85;font-size:14px;margin-bottom:6px}
#wlogin select,#wlogin input{width:100%;height:38px;border-radius:5px;border:1px solid rgba(255,255,255,.35);border-bottom:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.12);color:#fff;font:15px inherit;padding:0 12px;outline:0}
#wlogin select option{color:#000}
#wlogin .pw{display:flex;width:100%}
#wlogin .pw input{border-radius:5px 0 0 5px}
#wlogin .pw button{width:42px;border:0;border-radius:0 5px 5px 0;background:rgba(255,255,255,.28);color:#fff;font-size:18px}
#wlogin .pw button:hover{background:rgba(255,255,255,.4)}
#wlogin .err{min-height:20px;color:#ffd0d0;font-size:13px}
#wlogin .hint{font-size:12px;opacity:.75}
#wlogin .corner{position:absolute;right:22px;bottom:18px;display:flex;gap:16px;font-size:13px}
#wlogin .corner a{color:#fff;opacity:.8}
#wlogin .clock{position:absolute;left:28px;bottom:22px;text-align:left}
#wlogin .clock b{display:block;font-size:56px;font-weight:600;line-height:1}
#viewbar{position:fixed;left:0;right:0;top:0;height:40px;z-index:60;background:#fff4ce;border-bottom:1px solid #e9d9a0;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:13px}
#viewbar b{font-size:14px}#viewbar .sp{flex:1}
#viewbar button{height:28px;padding:0 12px;border:1px solid #c8c6c4;border-radius:4px;background:#fff}
#viewbar button.pri{background:#185abd;color:#fff;border-color:#185abd}
body.viewmode #titlebar{margin-top:40px}
body.viewmode #mission{display:none}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let tok=null;
async function api(a,{method='GET',body,query='',raw=false,t=false}={}){const r=await fetch(`/api/${t?'t':'s'}?a=${a}${query}`,{method,headers:{'Content-Type':'application/json',...((t?localStorage.getItem('wq-ttok'):tok)?{Authorization:'Bearer '+(t?localStorage.getItem('wq-ttok'):tok)}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store'});
  if(raw){if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error||'讀取失敗')}return r}
  const j=await r.json().catch(()=>({}));if(r.status===401&&a!=='login'&&!t){logout();throw new Error('請重新登入')}if(!r.ok)throw new Error(j.error||'連線失敗，請再試一次');return j}
async function snapFrom(resp){const buf=new Uint8Array(await resp.arrayBuffer());let txt;if(buf[0]===0x1f&&buf[1]===0x8b){const s=new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));txt=await new Response(s).text()}else txt=new TextDecoder().decode(buf);return JSON.parse(txt)}
const serverFS=me=>({user:{cls:me.cls,seat:me.seat,name:me.name},
  async index(){return api('drive')},
  async mkdir(rel){await api('mkdir',{method:'POST',body:{folder:rel}})},
  async save(folder,name,pl){return api('save',{method:'POST',body:{folder,name,docx:pl.docx,snap:pl.snap,words:pl.words,pages:pl.pages,title:pl.title}})},
  async open(rel){return snapFrom(await api('open',{query:'&path='+encodeURIComponent(rel),raw:true}))}});
function setAccount(){const u=W.fs.user;const a=$('#account');a.innerHTML=`<span>${esc(u.local?'練習帳號':u.name)}</span><span class="av">${esc((u.name||'學').slice(-1))}</span>`;a.style.cursor='default';a.title=u.local?'':`${u.cls} ${u.seat} 號 ${u.name}`}
$('#account').addEventListener('click',e=>{if(W.fs.user.local||!tok)return;W.menu($('#account'),[{h:`${W.fs.user.cls} ${W.fs.user.seat} 號 ${W.fs.user.name}`},{l:'登出',run:()=>{const go=()=>logout();if(W.dirty&&W.body.innerText.trim())W.ask('Microsoft Word','作品還沒存，確定要登出嗎？沒存的部分會不見。',[['登出',go],['取消',null]]);else go()}}])});
function logout(){localStorage.removeItem('wq-tok');tok=null;location.reload()}

/* ---------- 登入畫面 ---------- */
async function showLogin(){const L=document.createElement('div');L.id='wlogin';
  L.innerHTML=`<svg class="bloom" viewBox="-100 -100 200 200"><defs><radialGradient id="pg" cx="50%" cy="85%" r="80%"><stop offset="0" stop-color="#9fd4ff" stop-opacity=".95"/><stop offset=".55" stop-color="#2f7cf6" stop-opacity=".7"/><stop offset="1" stop-color="#0a2f8a" stop-opacity="0"/></radialGradient><filter id="pb"><feGaussianBlur stdDeviation="1.6"/></filter></defs><g filter="url(#pb)">${[0,40,80,120,160,200,240,280,320].map((a,i)=>`<path d="M0 0C-22 -30 -18 -72 0 -92C18 -72 22 -30 0 0Z" fill="url(#pg)" opacity="${.55+((i%3)*.12)}" transform="rotate(${a}) scale(${1-(i%2)*.12})"/>`).join('')}</g></svg>
  <div class="box"><div class="av"><svg width="80" height="80" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2" fill="#fff"/><path d="M3.5 21c.8-4.4 4.2-7 8.5-7s7.7 2.6 8.5 7z" fill="#fff"/></svg></div><h1>Word 小作家</h1><div class="sub">選你的班級和名字來登入這台電腦</div>
  <select id="lcls"><option value="">請選班級</option></select><select id="lstu"><option value="">先選班級</option></select>
  <div class="pw"><input id="lpw" value="thes" autocomplete="off" inputmode="latin" aria-label="密碼"><button id="lgo" title="登入">→</button></div><div class="hint">密碼是 thes 加上你的學號</div><div class="err" id="lerr"></div></div>
  <div class="clock"><b id="lclk"></b><span id="ldate"></span></div><div class="corner"><a href="teacher.html">老師後台</a></div>`;
  document.body.appendChild(L);
  const tick=()=>{const d=new Date();if(!$('#lclk')||!$('#ldate'))return;$('#lclk').textContent=`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;$('#ldate').textContent=d.toLocaleDateString('zh-TW',{month:'long',day:'numeric',weekday:'long'})};tick();setInterval(tick,15000);
  let classes=[];try{classes=(await api('roster')).classes}catch(e){$('#lerr').textContent=e.message}
  if(!classes.length&&!$('#lerr').textContent)$('#lerr').textContent='老師還沒有建立班級名單。';
  const cls=$('#lcls'),stu=$('#lstu'),pw=$('#lpw');classes.forEach(c=>cls.insertAdjacentHTML('beforeend',`<option>${esc(c.cls)}</option>`));
  const fill=()=>{const c=classes.find(x=>x.cls===cls.value);stu.innerHTML=`<option value="">${c?'請選名字':'先選班級'}</option>`+(c?c.students.map(s=>`<option value="${s.seat}">${s.seat} 號 ${esc(s.name)}</option>`).join(''):'')};
  cls.onchange=()=>{fill();$('#lerr').textContent=''};const last=localStorage.getItem('wq-lastcls');if(last&&classes.some(c=>c.cls===last)){cls.value=last;fill()}
  pw.onfocus=()=>{const v=pw.value;setTimeout(()=>pw.setSelectionRange(v.length,v.length),0)};
  const go=async()=>{$('#lerr').textContent='';if(!cls.value||!stu.value){$('#lerr').textContent='請先選班級和名字';return}$('#lgo').disabled=true;
    try{const r=await api('login',{method:'POST',body:{cls:cls.value,seat:stu.value,pw:pw.value}});tok=r.token;localStorage.setItem('wq-tok',tok);localStorage.setItem('wq-lastcls',cls.value);location.href='town.html'}catch(e){$('#lerr').textContent=e.message;$('#lgo').disabled=false}};
  $('#lgo').onclick=go;pw.onkeydown=e=>{if(e.key==='Enter')go()};L.addEventListener('keydown',e=>e.stopPropagation())}
async function enter(){const me=await api('me');W.fs=serverFS(me);setAccount();W.startSession();W.toast(`歡迎，${me.name}！作品要存到「本機磁碟 (D:)」→「${me.cls}」→「${W.ownFolder()}」。`,4500)}

/* ---------- 老師預覽模式：?view=班級|座號|檔案id|檔名 ---------- */
async function viewMode(){const [cls,seat,id,name,path]=qs.get('view').split('|');document.body.classList.add('viewmode');
  const bar=document.createElement('div');bar.id='viewbar';bar.innerHTML=`<b>老師預覽</b><span>${esc(seat)} 號・${esc(decodeURIComponent(path||name||''))}</span><span class="sp"></span><span style="color:#605e5c">這是學生存的檔案，在這裡改不會影響學生的作品</span><button class="pri" id="vdl">下載 .docx</button><button id="vclose">關閉</button>`;document.body.prepend(bar);
  W.fs.user={cls,seat:+seat,name:'老師預覽',local:true};setAccount();$('#account span').textContent='老師預覽';
  const q=`&cls=${encodeURIComponent(cls)}&seat=${seat}&id=${id}`;
  try{const snap=await snapFrom(await api('file',{query:q+'&kind=snap',raw:true,t:true}));W.loadDoc(snap,decodeURIComponent(name||'作品').replace(/\.docx$/i,''));W.dirty=false}catch(e){W.toast(e.message,5000)}
  $('#vdl').onclick=async()=>{try{const r=await api('file',{query:q+'&kind=docx',raw:true,t:true});const b=await r.blob();const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`${seat}號_${decodeURIComponent(name||'作品')}`.replace(/(\.docx)?$/,'.docx');a.click()}catch(e){W.toast(e.message)}};
  $('#vclose').onclick=()=>{window.close();setTimeout(()=>{location.href='teacher.html'},200)};W.save=W.saveDialog=async()=>W.toast('預覽模式不能存檔。')}

/* ---------- 開始 ---------- */
(async()=>{let online=false;try{const r=await fetch('/api/s?a=roster',{cache:'no-store'});online=r.ok&&(r.headers.get('content-type')||'').includes('json')}catch(e){}
  W.online=online;
  if(online&&qs.get('view'))return viewMode();
  if(!online){setAccount();W.startSession();return}
  tok=localStorage.getItem('wq-tok');if(tok){try{await enter();return}catch(e){tok=null;localStorage.removeItem('wq-tok')}}
  W.startSession();showLogin()})();
})();
