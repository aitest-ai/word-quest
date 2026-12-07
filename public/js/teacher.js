// 老師後台：看學生存在 D 槽的 Word 作品（預覽、下載 .docx、整班打包），管理班級名單與老師帳號
(function(){
const $=s=>document.querySelector(s);
function h(tag,attrs,...kids){const el=document.createElement(tag);for(const [k,v] of Object.entries(attrs||{})){if(v===null||v===undefined||v===false)continue;if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else el.setAttribute(k,v===true?'':v)}kids.flat(9).forEach(c=>{if(c===null||c===undefined||c===false)return;el.append(c.nodeType?c:document.createTextNode(String(c)))});return el}
const toast=(m,ms=2600)=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',ms)};
let tok=localStorage.getItem('wq-ttok'),ME=null,view='town',curCls=localStorage.getItem('wq-tcls')||'';
async function api(a,{method='GET',body,query='',raw=false}={}){const r=await fetch(`/api/t?a=${a}${query}`,{method,cache:'no-store',headers:{'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:body?JSON.stringify(body):undefined});
  if(raw){if(r.status===401){logout();throw new Error('請重新登入')}if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error||'讀取失敗')}return r}
  const j=await r.json().catch(()=>({}));if(r.status===401&&a!=='login'){logout();throw new Error(j.error||'請重新登入')}if(!r.ok)throw new Error(j.error||'連線失敗');return j}
function logout(){localStorage.removeItem('wq-ttok');tok=null;login()}
$('#lo').onclick=logout;
function login(){$('#lo').hidden=true;$('#who').textContent='';const u=h('input',{placeholder:'帳號',autocomplete:'username'}),p=h('input',{type:'password',placeholder:'密碼',autocomplete:'current-password'}),err=h('div',{class:'err'});
  const go=async()=>{err.textContent='';try{const r=await api('login',{method:'POST',body:{u:u.value,p:p.value}});tok=r.token;localStorage.setItem('wq-ttok',tok);start()}catch(e){err.textContent=e.message}};p.onkeydown=e=>{if(e.key==='Enter')go()};
  $('#root').innerHTML='';$('#root').append(h('div',{class:'card lg'},h('h2',{},'老師登入'),u,p,err,h('button',{class:'btn',onclick:go},'登入'),h('p',{class:'note'},'帳號由系統管理員建立。管理員帳號是 admin。')))}
async function start(){try{ME=await api('me')}catch(e){return}$('#who').textContent=`${ME.name}・${ME.school} ${ME.year} 學年度`;$('#lo').hidden=false;if(!ME.classes.includes(curCls))curCls=ME.classes[0]||'';draw()}
function draw(){const items=[['town','印刷工廠'],['works','學生作品'],['roster','班級名單']].concat(ME.role==='admin'?[['acc','老師帳號']]:[]).concat([['pw','我的密碼']]);
  const menu=h('div',{class:'menu'},items.map(([k,t])=>h('button',{class:view===k?'on':'',onclick:()=>{view=k;draw()}},t)));const main=h('div',{class:'main'});
  $('#root').innerHTML='';$('#root').append(h('div',{class:'tw'},menu,main));
  if(ME.adminDefault)main.append(h('div',{class:'card',style:'background:#fff4ce'},'管理員還在用初始密碼，請到「我的密碼」改掉。'));VIEWS[view](main)}
function clsPicker(onchange){if(!ME.classes.length)return h('div',{class:'card'},'目前沒有班級。請到「班級名單」匯入。');const s=h('select',{onchange:()=>{curCls=s.value;localStorage.setItem('wq-tcls',curCls);onchange()}},ME.classes.map(c=>h('option',{value:c},c)));s.value=curCls;return h('label',{style:'font-weight:700'},'班級 ',s)}
const fmtT=t=>t?new Date(t).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}):'';
const pad=n=>String(n).padStart(2,'0');
const winPath=(cls,s,rel)=>`D:\\${cls}\\${pad(s.seat)}${s.name}\\${rel.replace(/\//g,'\\')}`;
async function getDocx(cls,seat,id){const r=await api('file',{query:`&cls=${encodeURIComponent(cls)}&seat=${seat}&id=${id}&kind=docx`,raw:true});return r.blob()}
function saveBlob(b,name){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
function preview(cls,s,rel,f){const v=[cls,s.seat,f.id,encodeURIComponent(rel.split('/').pop()),encodeURIComponent(winPath(cls,s,rel))].join('|');window.open('index.html?view='+encodeURIComponent(v),'_blank')}

const VIEWS={};
let auto=null;
VIEWS.works=async main=>{clearInterval(auto);const box=h('div',{},'讀取中…'),filt=h('input',{placeholder:'檔名包含…（例如 我的好朋友）',style:'width:220px'}),cb=h('input',{type:'checkbox'});
  main.append(h('h2',{},'學生作品'),h('div',{class:'sum'},'學生在 Word 小作家按「另存新檔」存到「本機磁碟 (D:) → 班級 → 自己的資料夾」的檔案，都會出現在這裡。點「預覽」看內容，「下載」拿到真的 .docx，可以用 Word 打開。'),
    h('div',{class:'row'},clsPicker(()=>draw()),h('button',{class:'btn ghost small',onclick:()=>load()},'重新整理'),h('label',{},cb,' 每 20 秒自動更新'),h('span',{style:'flex:1'}),filt,h('button',{class:'btn small',onclick:()=>zipAll()},'整班打包下載 (.zip)')),box);
  if(!curCls){box.textContent='';return}
  let data=null;const open=new Set();
  cb.onchange=()=>{clearInterval(auto);if(cb.checked)auto=setInterval(()=>{if(document.contains(box))load();else clearInterval(auto)},20000)};
  filt.oninput=()=>render();
  async function load(){try{data=await api('works',{query:'&cls='+encodeURIComponent(curCls)});render()}catch(e){box.textContent=e.message}}
  function filesOf(s){const q=filt.value.trim();return Object.entries(s.drive.files||{}).filter(([rel])=>!q||rel.includes(q)).sort((a,b)=>b[1].at-a[1].at)}
  function render(){const st=data.students;const saved=st.filter(s=>filesOf(s).length).length;box.innerHTML='';
    box.append(h('div',{class:'sum'},`全班 ${st.length} 人，${saved} 人${filt.value.trim()?`有檔名包含「${filt.value.trim()}」的檔案`:'存過檔案'}。`));
    const tb=h('table',{},h('tr',{},h('th',{},'座號'),h('th',{},'姓名'),h('th',{},'檔案數'),h('th',{},'最新的檔案'),h('th',{},'存放位置'),h('th',{},'字數'),h('th',{},'頁數'),h('th',{},'最後儲存'),h('th',{},'')));
    st.forEach(s=>{const fs=filesOf(s);const top=fs[0];
      tb.append(h('tr',{},h('td',{},s.seat),h('td',{class:'nm'},s.name),h('td',{},fs.length?String(fs.length):h('span',{class:'tag no'},'還沒存')),h('td',{},top?top[0].split('/').pop():''),h('td',{class:'path'},top?winPath(curCls,s,top[0]):''),h('td',{},top?top[1].words:''),h('td',{},top?top[1].pages||'':''),h('td',{},top?fmtT(top[1].at):''),
        h('td',{},top?[h('button',{class:'btn ghost small',onclick:()=>preview(curCls,s,top[0],top[1])},'預覽'),' ',h('button',{class:'btn ghost small',onclick:async()=>{try{saveBlob(await getDocx(curCls,s.seat,top[1].id),`${pad(s.seat)}${s.name}_${top[0].split('/').pop()}`)}catch(e){toast(e.message)}}},'下載'),' ',fs.length>1?h('button',{class:'btn ghost small',onclick:()=>{open.has(s.seat)?open.delete(s.seat):open.add(s.seat);render()}},open.has(s.seat)?'收合':`全部 ${fs.length} 個`):null]:'')));
      if(open.has(s.seat))fs.forEach(([rel,f])=>tb.append(h('tr',{class:'sub'},h('td',{}),h('td',{}),h('td',{},`存了 ${f.saves} 次`),h('td',{},rel.split('/').pop()),h('td',{class:'path'},winPath(curCls,s,rel)),h('td',{},f.words),h('td',{},f.pages||''),h('td',{},fmtT(f.at)),h('td',{},h('button',{class:'btn ghost small',onclick:()=>preview(curCls,s,rel,f)},'預覽'),' ',h('button',{class:'btn ghost small',onclick:async()=>{try{saveBlob(await getDocx(curCls,s.seat,f.id),`${pad(s.seat)}${s.name}_${rel.split('/').pop()}`)}catch(e){toast(e.message)}}},'下載')))))});
    box.append(h('div',{class:'tbl'},tb))}
  async function zipAll(){if(!data)return;const zip=new JSZip();let n=0;const list=[];data.students.forEach(s=>filesOf(s).forEach(([rel,f])=>list.push([s,rel,f])));if(!list.length)return toast('沒有可以下載的檔案。');toast(`打包中… 共 ${list.length} 個檔案`,60000);
    for(const [s,rel,f] of list){try{const b=await getDocx(curCls,s.seat,f.id);zip.file(`${curCls}/${pad(s.seat)}${s.name}/${rel}`,b);n++}catch(e){}}
    const out=await zip.generateAsync({type:'blob'});saveBlob(out,`${curCls}_Word作品${filt.value.trim()?'_'+filt.value.trim():''}.zip`);toast(`已打包 ${n} 個檔案。`)}
  load()};

const SESS=[['s1','新人訓練：做招牌',5],['s2','保育宣傳單',5],['s3','活動海報',5],['s4','表格守則',4],['s5','桌遊遊戲盤',4],['s6','文章排版',4],['s7','流程圖解',4],['s8','手作卡片',5],['s9','家鄉報告（上）',4],['s10','家鄉報告（下）',3],['s11','我的小書',0]];
async function tapi(a,{method='GET',body,query=''}={}){const r=await fetch(`/api/town?a=${a}&cls=${encodeURIComponent(curCls)}${query}`,{method,cache:'no-store',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'連線失敗');return j}
VIEWS.town=async main=>{clearInterval(auto);const box=h('div',{},'讀取中…');
  main.append(h('h2',{},'我的印刷工廠'),h('div',{class:'sum'},'學生在 Word 按「交件」後，作品會放到小鎮裡自己工作室的櫥窗。這裡可以設定這週的委託、打開投影畫面、看每個人每次委託的成績，也可以調整分數或指定明星作品。'),
    h('div',{class:'row'},clsPicker(()=>draw()),h('button',{class:'btn small',onclick:()=>window.open('town.html?show=1&cls='+encodeURIComponent(curCls),'_blank')},'打開小鎮投影畫面'),h('button',{class:'btn ghost small',onclick:()=>load()},'重新整理')),box);
  if(!curCls){box.textContent='';return}
  let T=null;
  async function load(){try{T=await tapi('town');render()}catch(e){box.textContent=e.message}}
  function render(){box.innerHTML='';
    const cur=h('select',{onchange:async()=>{try{await tapi('setcur',{method:'POST',body:{sess:cur.value}});toast('已設定這週的單元');load()}catch(e){toast(e.message)}}},h('option',{value:''},'（還沒設定，學生會看到第 1 週）'),SESS.map(([k,n])=>h('option',{value:k},`${k.slice(1)}. ${n}`)));cur.value=T.cur||'';
    box.append(h('div',{class:'card'},h('div',{class:'row'},h('b',{},'這週上到：'),cur,h('span',{class:'note'},'學生只會看到這一週的單元：先過完練功關，才能接委託（委託有好幾個題目可以選）。小鎮裡的金色印章也算這一次。'))));
    const st=T.studios;const done=s=>st.filter(x=>x.works.some(w=>w.sess===s)).length;
    box.append(h('div',{class:'sum'},`全班 ${st.length} 人，${st.filter(x=>x.plot).length} 人已經蓋好工作室。${T.cur?`這週的委託已經有 ${done(T.cur)} 人交件。`:''}`+(T.star?`本週明星：${T.star.name}（${(SESS.find(x=>x[0]===T.star.sess)||['',''])[1]}）`:'')));
    const tb=h('table',{},h('tr',{},h('th',{},'座號'),h('th',{},'姓名'),h('th',{},'金幣'),SESS.map(([k,n])=>h('th',{title:n},k.slice(1)))));
    st.forEach(s=>{tb.append(h('tr',{},h('td',{},s.seat),h('td',{class:'nm'},s.name),h('td',{},s.coins),SESS.map(([k,,nd])=>{const w=s.works.find(x=>x.sess===k);const dn=((s.drills||{})[k]||[]).length;if(!w)return h('td',{style:'color:#a8a29e;font-size:12px'},nd&&dn?`練功 ${Math.min(dn,nd)}/${nd}`:'');
      return h('td',{style:'cursor:pointer;white-space:nowrap'+(w.star?';background:#fff4ce':''),title:'點一下調整',onclick:()=>adjust(s,w,k)},`${'★'.repeat(w.client)}${'☆'.repeat(3-w.client)}`,h('br'),h('small',{},`設計 ${w.design}・印章 ${w.stamps}`))})))});
    box.append(h('div',{class:'tbl'},tb),h('p',{class:'note'},'★ 是客戶滿意度（委託單完成幾項），設計是「設計檢查員」的分數，印章是同學匿名蓋的金色印章數。還沒交件的格子會顯示練功關過了幾關。黃色底是老師指定的明星作品。'))}
  function adjust(s,w,k){const c=prompt(`${s.name}・${(SESS.find(x=>x[0]===k)||['',''])[1]}\n客戶滿意度要改成幾顆星？（0～3）\n輸入 star 可以指定／取消為明星作品`,String(w.client));if(c===null)return;
    const body=c.trim().toLowerCase()==='star'?{seat:s.seat,sess:k,star:!w.star}:{seat:s.seat,sess:k,client:Math.max(0,Math.min(3,parseInt(c)||0))};
    tapi('adjust',{method:'POST',body}).then(()=>{toast('已更新');load()}).catch(e=>toast(e.message))}
  load()};

VIEWS.roster=async main=>{main.append(h('h2',{},'班級名單'));let r;try{r=await api('roster')}catch(e){main.append(e.message);return}
  const by={};r.entries.forEach(e=>{(by[e.cls]=by[e.cls]||[]).push(e)});
  main.append(h('div',{class:'card'},h('h3',{},'目前的班級'),Object.keys(by).length?Object.keys(by).sort().map(c=>h('div',{class:'row'},h('b',{},c),`${by[c].length} 人`,ME.role==='admin'?h('span',{class:'note'},'負責老師：'+((ME.teachers||[]).find(t=>t.id===ME.owners[c])||{name:'（管理員）'}).name):null,h('button',{class:'btn ghost small',onclick:async()=>{if(!confirm(`確定刪除 ${c} 的名單？（學生存的檔案會保留）`))return;await api('roster',{method:'POST',body:{cls:c,remove:1}});ME=await api('me');draw()}},'刪除'))):'還沒有班級。'));
  const cls=h('input',{placeholder:'班級名稱，例如 三年一班'}),ta=h('textarea',{placeholder:'每行一位學生：座號 姓名 學號\n例如：\n1 王小明 113001\n2 李小華 113002'}),file=h('input',{type:'file',accept:'application/pdf'}),prev=h('div'),err=h('div',{class:'err'});let parsed=[];
  const parse=()=>{parsed=parseRoster(ta.value);prev.innerHTML='';if(parsed.length)prev.append(h('div',{class:'sum'},`讀到 ${parsed.length} 位學生：`),h('div',{class:'tbl',style:'max-height:260px'},h('table',{},h('tr',{},h('th',{},'座號'),h('th',{},'姓名'),h('th',{},'學號')),parsed.map(s=>h('tr',{},h('td',{},s.seat),h('td',{},s.name),h('td',{},s.sid))))))};ta.oninput=parse;
  file.onchange=async()=>{const f=file.files[0];if(!f)return;err.textContent='讀取 PDF 中…';try{const t=await pdfText(f);ta.value=t;parse();err.textContent=parsed.length?'':'PDF 裡沒有找到「座號 姓名 學號」，可以直接把名單貼在下面的框框。';const m=t.match(/[一二三四五六]年[一二三四五六七八九十\d]+班/);if(m&&!cls.value)cls.value=m[0]}catch(e){err.textContent='PDF 讀不出來：'+e.message}};
  main.append(h('div',{class:'card'},h('h3',{},'匯入一個班（同名班級會整班取代）'),h('div',{class:'row'},cls,h('label',{},'學校班級名單 PDF：',file)),h('p',{class:'note'},'也可以把名單直接貼進下面的框框。學生登入時選自己的名字，密碼是 thes＋學號。學生在 D 槽的資料夾會叫「座號＋姓名」，例如 05王小明。'),ta,prev,err,
    h('button',{class:'btn',onclick:async()=>{err.textContent='';if(!cls.value.trim()){err.textContent='請填班級名稱';return}if(!parsed.length){err.textContent='還沒有讀到學生';return}try{const j=await api('roster',{method:'POST',body:{cls:cls.value.trim(),students:parsed}});toast(`已匯入 ${j.n} 位學生`);ME=await api('me');draw()}catch(e){err.textContent=e.message}}},'匯入')))};
function parseRoster(t){const out=[],seen=new Set();t.split(/\n/).forEach(line=>{const s=line.replace(/[，,\t|]/g,' ').trim();if(!s)return;let m=s.match(/^(\d{1,2})\s+([一-鿿‧·．・]{2,6})\s+([A-Za-z]?\d{4,10})/)||s.match(/([A-Za-z]?\d{5,10})\s+(\d{1,2})\s+([一-鿿‧·．・]{2,6})/);if(!m)return;const r=/^\d{1,2}$/.test(m[1])?{seat:+m[1],name:m[2],sid:m[3]}:{seat:+m[2],name:m[3],sid:m[1]};if(!seen.has(r.seat)){seen.add(r.seat);out.push(r)}});return out.sort((a,b)=>a.seat-b.seat)}
async function pdfText(f){const pdfjs=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');pdfjs.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';const doc=await pdfjs.getDocument({data:await f.arrayBuffer()}).promise;const lines=[];
  for(let p=1;p<=doc.numPages;p++){const c=await (await doc.getPage(p)).getTextContent(),rows={};c.items.forEach(it=>{const y=Math.round(it.transform[5]/3);(rows[y]=rows[y]||[]).push(it)});Object.keys(rows).sort((a,b)=>b-a).forEach(y=>lines.push(rows[y].sort((a,b)=>a.transform[4]-b.transform[4]).map(i=>i.str.trim()).filter(Boolean).join(' ')))}return lines.join('\n')}
VIEWS.acc=main=>{main.append(h('h2',{},'老師帳號'),h('p',{class:'note'},'由管理員建立老師帳號，再把班級指定給老師。老師登入後只看得到自己的班級。'));
  const id=h('input',{placeholder:'帳號（英文小寫）'}),nm=h('input',{placeholder:'顯示名稱，例如 王老師'}),pw=h('input',{placeholder:'初始密碼（至少 6 字）'}),err=h('div',{class:'err'});
  const call=async body=>{err.textContent='';try{await api('teacher',{method:'POST',body});ME=await api('me');draw();toast('已更新')}catch(e){err.textContent=e.message}};
  main.append(h('div',{class:'card'},h('h3',{},'新增老師'),h('div',{class:'row'},id,nm,pw,h('button',{class:'btn small',onclick:()=>call({op:'add',id:id.value,name:nm.value,pw:pw.value})},'新增')),err));
  main.append(h('div',{class:'card'},h('h3',{},'老師列表'),(ME.teachers||[]).length?h('table',{},h('tr',{},h('th',{},'帳號'),h('th',{},'名稱'),h('th',{},'負責班級'),h('th',{},'')),ME.teachers.map(t=>h('tr',{},h('td',{},t.id),h('td',{},t.name),h('td',{},Object.keys(ME.owners).filter(c=>ME.owners[c]===t.id).join('、')||'—'),h('td',{},h('button',{class:'btn ghost small',onclick:()=>{const p=prompt(`${t.name} 的新密碼（至少 6 字）`);if(p)call({op:'reset',id:t.id,pw:p})}},'重設密碼'),' ',h('button',{class:'btn ghost small',onclick:()=>{if(confirm(`刪除 ${t.name}？`))call({op:'del',id:t.id})}},'刪除'))))):'還沒有老師帳號。'));
  main.append(h('div',{class:'card'},h('h3',{},'班級指定'),ME.classes.map(c=>{const s=h('select',{onchange:()=>call({op:'assign',cls:c,id:s.value})},h('option',{value:''},'（管理員）'),(ME.teachers||[]).map(t=>h('option',{value:t.id},t.name)));s.value=ME.owners[c]||'';return h('div',{class:'row'},h('b',{style:'min-width:100px'},c),s)})))};
VIEWS.pw=main=>{const op=h('input',{type:'password',placeholder:'舊密碼'}),np=h('input',{type:'password',placeholder:'新密碼（至少 6 字）'}),err=h('div',{class:'err'});
  main.append(h('h2',{},'我的密碼'),h('div',{class:'card',style:'max-width:360px'},op,h('br'),np,err,h('button',{class:'btn',onclick:async()=>{try{await api('pw',{method:'POST',body:{op:op.value,np:np.value}});toast('密碼已更新');ME=await api('me');draw()}catch(e){err.textContent=e.message}}},'更新密碼')))};
if(tok)start();else login();
})();
