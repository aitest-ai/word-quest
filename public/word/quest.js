/* 我的印刷工廠 — Word 裡的「委託單」：每次上課一位客戶的委託，自動檢查、設計檢查員、交件到小鎮 */
(function(){
const {$,$$,esc}=W;const body=W.body,pages=W.pages;const toast=(...a)=>W.toast(...a);const zask=(t,m,b)=>W.ask(t,`<div class="zy">${m}</div>`,b);
const G='word/pf/client_',PF='word/pf/';
const starImgs=n=>[0,1,2].map(i=>`<img class="qstar" src="${PF}star_${i<n?'full':'empty'}.webp" alt="${i<n?'★':'☆'}">`).join('');
/* ---------- 檢查小工具 ---------- */
const txt=()=>body.innerText.replace(/​/g,'');
const has=s=>txt().includes(s);
const pxOf=el=>parseFloat(getComputedStyle(el).fontSize)||16;
const textNodes=()=>{const out=[];const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(n.nodeValue.replace(/[\s​]/g,'')&&!n.parentNode.closest('.wobj,del.trk'))out.push(n)}return out};
const nodeWith=s=>textNodes().filter(n=>n.nodeValue.includes(s.slice(0,2)));
const blockOf=n=>n.parentNode.closest('#body>*,li,td')||n.parentNode;
const rgb=c=>(String(c).match(/\d+(\.\d+)?/g)||[0,0,0]).slice(0,3).map(Number);
const isColored=el=>{const [r,g,b]=rgb(getComputedStyle(el).color);return Math.max(r,g,b)-Math.min(r,g,b)>60};
const obj=sel=>$$(sel,pages).filter(o=>o.dataset.hidden!=='1');
const titleNode=s=>nodeWith(s).map(n=>n.parentNode).find(Boolean);
const tables=()=>$$('table',body);
const tSize=t=>({r:t.rows.length,c:Math.max(0,...[...t.rows].map(r=>[...r.cells].reduce((a,c)=>a+(c.colSpan||1),0)))});
const savedAs=n=>new RegExp('(^|/)'+n+'\\.docx$').test(W.fileName||'');
const logHas=t=>W.log.some(x=>x.type===t);
const fileName=n=>({t:`存到 D 槽自己的資料夾，檔名「${n}」`,ok:()=>savedAs(n),save:1});
const paras=()=>$$('#body>p',body).filter(p=>p.textContent.replace(/[\s​]/g,'').length>4);

/* ---------- 11 次委託 ---------- */
const Q=[
 {id:'s1',ch:'第一章',title:'新人訓練',client:'工廠老闆',img:'boss',story:'歡迎來到我的印刷工廠！先來認識我們最重要的機器：Word。照下面的步驟做一張招牌給我看看吧！',
  text:'我的印刷工廠\n今天開始，我是小小設計師！',
  checks:[{t:'打出「我的印刷工廠」',ok:()=>has('我的印刷工廠')},{t:'把「我的印刷工廠」換一種字型',ok:()=>{const n=titleNode('我的印刷工廠');return n&&!/PMingLiU|新細明體/i.test(getComputedStyle(n).fontFamily.split(',')[0])}},
   {t:'把它放大到 24 以上',ok:()=>{const n=titleNode('我的印刷工廠');return n&&pxOf(n)>=31.9}},{t:'把它加粗',ok:()=>{const n=titleNode('我的印刷工廠');return n&&+getComputedStyle(n).fontWeight>=600}},fileName('新人訓練')]},
 {id:'s2',ch:'第一章',title:'北極熊有話說',client:'熊熊阿姨',img:'bear_aunt',story:'我想做一張宣傳單，請大家一起保護北極熊。字要醒目、要有圖片，最好還有一個會轉的 3D 模型！',
  text:'北極熊有話說\nHi！我是北極熊媽媽。\n地球越來越熱，冰塊一直融化，\n我和寶寶越來越難找到食物。\n請大家隨手關燈、少用塑膠，\n一起愛護地球！',
  checks:[{t:'標題「北極熊有話說」放大，並改成彩色',ok:()=>{const n=titleNode('北極熊有話說');return n&&pxOf(n)>=29&&isColored(n)}},{t:'至少一句加上文字效果或螢光筆',ok:()=>textNodes().some(n=>{let e=n.parentNode;while(e&&e!==body){const cs=getComputedStyle(e);if(cs.textShadow!=='none'||(e.style.backgroundColor&&e.style.backgroundColor!=='transparent')||cs.webkitTextStrokeWidth!=='0px')return true;e=e.parentNode}return false})},
   {t:'把全部文字置中',ok:()=>{const ps=paras();return ps.length>1&&ps.filter(p=>getComputedStyle(p).textAlign==='center').length>=ps.length*.8}},{t:'插入一張圖片',ok:()=>obj('.wobj.pic').length>0},{t:'插入一個 3D 模型',ok:()=>obj('.wobj.m3d').length>0},fileName('北極熊有話說')]},
 {id:'s3',ch:'第二章',title:'走出戶外去爬山',client:'登山社社長',img:'hiking',story:'登山社要辦活動！請幫我做一張海報，標題要用文字藝術師，重點用項目符號列出來，背景也要漂亮。',
  text:'週末一起去爬山吧！\n集合時間：星期六早上八點\n集合地點：學校大門口\n要帶的東西：水壺、帽子、雨衣、點心\n爬山可以親近大自然，讓身體更健康！',
  checks:[{t:'用文字藝術師做標題「走出戶外去爬山」',ok:()=>obj('.wobj.wordart').some(o=>o.textContent.includes('爬山'))},{t:'加上頁面色彩、材質或頁面框線',ok:()=>!!(W.set.pcolor||W.set.pgrad||W.set.ptex||W.set.pborder)},{t:'把三行以上的重點改成項目符號',ok:()=>$$('ul li,ol li',body).filter(l=>l.textContent.trim()).length>=3},{t:'插入一個文字方塊',ok:()=>obj('.wobj.tbox').length>0},{t:'插入一張圖片或圖示',ok:()=>obj('.wobj.pic').length>0},fileName('走出戶外去爬山')]},
 {id:'s4',ch:'第三章',title:'資訊倫理上網守則',client:'圖書館阿姨',img:'librarian',story:'電腦教室要貼一張「上網守則」。請用表格整理，第一列放標題，再套一個好看的表格樣式。',
  text:'資訊倫理上網守則\n保護個資：不在網路上說出自己的姓名、住址和電話\n尊重別人：留言要有禮貌，不說傷人的話\n小心陌生人：不隨便和網友見面\n注意時間：每天上網不超過一小時\n尊重著作權：用別人的圖片要寫出處',
  checks:[{t:'插入一個至少 2 欄、5 列的表格',ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=2&&s.r>=5})},{t:'把守則放進表格裡（至少 4 格有字）',ok:()=>tables().some(t=>[...t.querySelectorAll('td,th')].filter(c=>c.textContent.trim().length>1).length>=4)},{t:'套用一個表格樣式',ok:()=>tables().some(t=>[...t.classList].some(c=>/^t-(?!light$)/.test(c)&&c!=='t-light')||logHas('table-style'))},{t:'在表格裡放一張圖片或圖示',ok:()=>tables().some(t=>t.querySelector('.wobj'))},{t:'標題「資訊倫理上網守則」放大',ok:()=>{const n=titleNode('上網守則');return n&&pxOf(n)>=24}},fileName('上網守則')]},
 {id:'s5',ch:'第四章',title:'好玩大富翁桌遊',client:'桌遊店老闆',img:'boardgame',story:'我的店要做一張新的大富翁遊戲盤！外圈是格子、中間合併成大格子放規則，記得加上顏色。',
  text:'大富翁遊戲規則\n1. 每人先拿 1000 元\n2. 擲骰子決定走幾步\n3. 走到空地可以買下來\n4. 走到別人的地要付過路費',
  checks:[{t:'插入一個至少 5×5 的表格',ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=5&&s.r>=5})},{t:'把中間的格子合併成一大格',ok:()=>tables().some(t=>t.querySelector('td[colspan],td[rowspan],th[colspan]'))},{t:'讓格子裡的字置中',ok:()=>tables().some(t=>[...t.querySelectorAll('td')].filter(c=>c.textContent.trim()&&getComputedStyle(c).textAlign==='center').length>=3)},{t:'幫格子加上網底顏色',ok:()=>tables().some(t=>[...t.querySelectorAll('td,th')].some(c=>c.style.backgroundColor&&c.style.backgroundColor!=='transparent'))},{t:'放一張圖片或圖示',ok:()=>obj('.wobj.pic').length>0},fileName('大富翁')]},
 {id:'s6',ch:'第五章',title:'我最喜歡的運動',client:'體育老師',img:'pe_teacher',story:'我想收集大家最喜歡的運動！請寫三段以上，段落要排整齊：開頭縮排、行距放寬，圖片要讓文字繞著排。',
  text:'我最喜歡的運動\n我最喜歡的運動是游泳。每到夏天，我就會和爸爸一起去游泳池。\n游泳可以讓身體變強壯，也可以消除暑氣，是很棒的運動。\n下次你也一起來游泳吧！',
  checks:[{t:'文章至少有三段',ok:()=>paras().length>=3},{t:'段落設定首行縮排',ok:()=>paras().some(p=>parseFloat(p.style.textIndent)>0||parseFloat(getComputedStyle(p).textIndent)>0)},{t:'行距改成 1.5 倍以上',ok:()=>paras().some(p=>{const lh=getComputedStyle(p).lineHeight;return lh!=='normal'&&parseFloat(lh)/pxOf(p)>=1.45})},{t:'插入一張圖片，文繞圖不是「與文字排列」',ok:()=>obj('.wobj.pic').some(o=>o.dataset.wrap&&o.dataset.wrap!=='inline')},{t:'用項目符號列出運動的好處',ok:()=>$$('ul li,ol li',body).length>=2},fileName('我最喜歡的運動')]},
 {id:'s7',ch:'第六章',title:'青蛙成長很 Smart',client:'生態館館長',img:'eco_curator',story:'生態館要做一張「青蛙的成長」說明牌。用 SmartArt 畫出卵、蝌蚪、長腳、青蛙的過程，換個顏色會更好看！',
  text:'青蛙的成長',
  checks:[{t:'插入一個 SmartArt 圖形',ok:()=>obj('.wobj.smart').length>0},{t:'SmartArt 裡至少有 4 個項目',ok:()=>obj('.wobj.smart').some(o=>{try{return JSON.parse(o.dataset.items||'[]').length>=4}catch(e){return false}})},{t:'變更 SmartArt 的色彩',ok:()=>obj('.wobj.smart').some(o=>o.dataset.color&&o.dataset.color!=='color')},{t:'換成流程圖或循環圖的版面配置',ok:()=>obj('.wobj.smart').some(o=>/process|cycle|timeline/.test(o.dataset.layout))},{t:'標題「青蛙的成長」放大',ok:()=>{const n=titleNode('青蛙的成長');return n&&pxOf(n)>=24}},fileName('青蛙的成長')]},
 {id:'s8',ch:'第七章',title:'動手 DIY 卡片',client:'隔壁班同學',img:'classmate',story:'下週是我好朋友的生日，可以幫我做一張卡片嗎？要有圖案、圖示，照片裁剪成可愛的形狀，再加一個卡片框！',
  text:'生日快樂\n祝你天天開心，心想事成！',
  checks:[{t:'插入一個圖案',ok:()=>obj('.wobj.shape').length>0},{t:'插入一個圖示',ok:()=>obj('.wobj.icon').length>0},{t:'把一張圖片裁剪過',ok:()=>obj('.wobj.pic[data-orig]').length>0||logHas('picture-edit')},{t:'調整物件的圖層（文字在前或文字在後）',ok:()=>$$('#flayer .wobj,#blayer .wobj',pages).length>0},{t:'加上卡片框或頁面框線',ok:()=>!!W.set.pborder||obj('.wobj.pic').some(o=>/frame_/.test(o.querySelector('img')&&o.querySelector('img').src))},fileName('生日卡片')]},
 {id:'s9',ch:'第八章',title:'我的家鄉空汙報告（上）',client:'環保局研究員',img:'eco_researcher',story:'我們想了解每個人家鄉的空氣好不好。請先做一份報告的封面，再用「標題 1」把報告分成幾個段落，最後寫上資料來源。',
  text:'空氣汙染從哪裡來？\n汽機車排放的廢氣、工廠的煙、燒香和燒金紙都會讓空氣變髒。\n怎麼保護自己？\n空氣不好的時候要戴口罩，少到戶外活動。\n資料來源：',
  checks:[{t:'插入一個封面頁',ok:()=>!!body.querySelector('.ptitle')||logHas('cover')},{t:'把封面的標題改成「我的家鄉空汙報告」',ok:()=>has('空汙報告')},{t:'至少兩個段落標題用「標題 1」',ok:()=>$$('h1',body).length>=2},{t:'寫上資料來源',ok:()=>/資料來源[:：]\s*\S{2,}/.test(txt())},{t:'插入一張圖片',ok:()=>obj('.wobj.pic').length>0},fileName('空汙報告')]},
 {id:'s10',ch:'第八章',title:'我的家鄉空汙報告（下）',client:'環保局研究員',img:'eco_researcher',story:'報告快完成了！請加上頁碼，用分頁符號讓每個段落從新的一頁開始，最後匯出成 PDF 給我。',
  text:'',
  checks:[{t:'打開上次存的「空汙報告」繼續做',ok:()=>/空汙報告/.test(W.fileName||W.docName||'')||has('空汙報告')},{t:'插入頁碼',ok:()=>/class="pgn"/.test((W.set.hdr||'')+(W.set.ftr||''))},{t:'插入分頁符號',ok:()=>$$('.pb',body).length>=1},{t:'報告至少有 2 頁',ok:()=>(W.npages||1)>=2},{t:'匯出成 PDF',ok:()=>logHas('export-pdf')},fileName('空汙報告')]},
 {id:'s11',ch:'期末',title:'我的小書',client:'工廠老闆',img:'boss',story:'年度展覽要開始了！這次你就是老闆，自己決定主題，做一本至少兩頁的小書。把這學期學到的本領都用上吧！',
  text:'',
  checks:[{t:'小書至少有 2 頁',ok:()=>(W.npages||1)>=2},{t:'有一個醒目的書名',ok:()=>textNodes().some(n=>pxOf(n.parentNode)>=29)},{t:'有圖片、圖示或 3D 模型',ok:()=>obj('.wobj.pic,.wobj.m3d').length>0},{t:'用到 3 種以上的本領（表格、SmartArt、文字藝術師、項目符號、圖案、頁面框線、頁碼…）',ok:()=>skillCount()>=3},{t:'加上頁碼',ok:()=>/class="pgn"/.test((W.set.hdr||'')+(W.set.ftr||''))},fileName('我的小書')]},
];
function skillCount(){let n=0;if(tables().length)n++;if(obj('.wobj.smart').length)n++;if(obj('.wobj.wordart').length)n++;if($$('ul li,ol li',body).length)n++;if(obj('.wobj.shape').length)n++;if(W.set.pborder||W.set.pcolor||W.set.ptex)n++;if(/pgn/.test((W.set.hdr||'')+(W.set.ftr||'')))n++;if(obj('.wobj.m3d').length)n++;if(obj('.wobj.icon').length)n++;if(obj('.wobj.chart').length)n++;if(obj('.wobj.tbox').length)n++;return n}
window.WQ_SESS=Object.fromEntries(Q.map(q=>[q.id,q.title]));W.QUESTS=Q;

/* ---------- 設計檢查員 ---------- */
const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
function designCheck(){const tips=[];let s=100;const tn=textNodes();const chars=tn.reduce((a,n)=>a+n.nodeValue.replace(/\s/g,'').length,0);
  if(chars<8&&!obj('.wobj').length)return {score:0,tips:['文件裡幾乎沒有內容，先把客戶要的東西放進去吧！']};
  const fonts=new Set(tn.map(n=>getComputedStyle(n.parentNode).fontFamily.split(',')[0].replace(/["']/g,'').trim()));if(fonts.size>3){s-=10;tips.push(`用了 ${fonts.size} 種字型，有點亂，挑 2～3 種就好`)}
  const small=tn.filter(n=>pxOf(n.parentNode)<13.3&&!n.parentNode.closest('td,.caption,.fnarea'));if(small.length){s-=10;tips.push('有些字太小（小於 10 號），客戶看不清楚喔')}
  const bg=W.set.pcolor?rgb(getComputedStyle(document.querySelector('.sheet')||document.body).backgroundColor):[255,255,255];const bl=lum(bg);
  const low=tn.filter(n=>{const L=lum(rgb(getComputedStyle(n.parentNode).color));const ra=(Math.max(L,bl)+.05)/(Math.min(L,bl)+.05);return ra<2.5});if(low.length){s-=15;tips.push('有些字的顏色太淡或和背景太像，看不清楚')}
  const colors=new Set(tn.map(n=>getComputedStyle(n.parentNode).color));if(colors.size>6){s-=8;tips.push('字的顏色太多了，選幾個搭配的顏色就好')}
  const d=W.dims;let out=0;$$('.wobj',pages).forEach(o=>{if(o.closest('#body'))return;const L=o.offsetLeft,Tp=o.offsetTop%(d.ph+(W.gap||18));if(L<-4||L+o.offsetWidth>d.pw+4||Tp+o.offsetHeight>d.ph+4)out++});if(out){s-=10;tips.push('有圖片或物件跑到紙張外面了，印出來會被切掉')}
  if(W.findIssues){const iss=W.findIssues().filter(x=>x.why!=='多餘的空格');if(iss.length){s-=Math.min(12,iss.length*4);tips.push(`可能有打錯的字（例如「${iss[0].bad}」），用「校閱 > 拼字及文法」檢查看看`)}}
  const first=tn[0];if(first&&tn.length>2){const fp=pxOf(first.parentNode),bp=pxOf(tn[Math.min(2,tn.length-1)].parentNode);if(fp<=bp&&!obj('.wobj.wordart').length){s-=6;tips.push('標題可以放大一點，讓人一眼就看到')}}
  const empt=[...body.children].reduce((a,b,i,arr)=>{if(b.tagName==='P'&&!b.textContent.replace(/[\s​]/g,'')&&!b.querySelector('.wobj')){a.cur++;a.max=Math.max(a.max,a.cur)}else a.cur=0;return a},{cur:0,max:0}).max;if(empt>=4){s-=5;tips.push('連續按太多次 Enter 了，可以用段落間距或分頁符號')}
  if(!tips.length)tips.push('排版很整齊，字也清楚，做得好！');return {score:Math.max(40,Math.min(100,s)),tips}}
W.designCheck=designCheck;

/* ---------- 委託單面板 ---------- */
const css=`#mission.quest{width:270px;border-radius:12px;border:0;box-shadow:0 8px 24px rgba(0,0,0,.18);font-family:"Microsoft JhengHei",sans-serif}
#mission.quest .qh{display:flex;align-items:center;gap:8px;padding:8px 10px;background:linear-gradient(135deg,#fed7aa,#fdba74);cursor:pointer}
#mission.quest .qh b{flex:1;font-size:14px;color:#7c2d12}#mission.quest .qh small{color:#9a3412}
#mission.quest .qh button{border:0;background:rgba(255,255,255,.7);border-radius:6px;width:24px;height:22px}#mission.quest .qdraft{margin:8px 12px 0;border:1px dashed #fdba74;border-radius:8px;background:#fffbf5}#mission.quest .qdraft summary{cursor:pointer;padding:6px 10px;color:#9a3412;font-weight:700}#mission.quest .qdraft>div{padding:2px 12px 10px;max-height:180px;overflow-y:auto;line-height:1.7;color:#44403c;user-select:none}
#mission.quest .qh .qzy{margin-right:4px;font-weight:700;color:#9a3412}#mission.quest .qh .qzy.off{opacity:.5;text-decoration:line-through}
#mission.quest .qc{display:flex;gap:8px;padding:10px;align-items:flex-start;background:#fffbf5}
#mission.quest .qc img{width:60px;height:60px;border-radius:50%;object-fit:cover;object-position:50% 20%;background:#fff;border:2px solid #fdba74;flex:none}
#mission.quest .qc .say{font-size:12.5px;line-height:1.5;color:#44403c;background:#fff;border:1px solid #fed7aa;border-radius:10px;padding:6px 8px;position:relative}
#mission.quest ol{margin:0;padding:6px 12px 6px 30px;max-height:240px;overflow:auto}
#mission.quest li{padding:3px 0;line-height:1.45;color:#44403c}#mission.quest li.ok{color:#15803d}#mission.quest li.ok::marker{content:"✔ "}
#mission.quest .qf{display:flex;gap:6px;padding:8px 10px;border-top:1px solid #f5f5f4;flex-wrap:wrap}
#mission.quest .qf button{border:0;border-radius:8px;padding:6px 10px;font-size:13px;background:#f5f5f4}
#mission.quest .qf button.pri{background:#ea580c;color:#fff;flex:1}
#mission.quest.min .qc,#mission.quest.min ol,#mission.quest.min .qf{display:none}
.qpick{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:380px;overflow:auto}
.qpick button{display:flex;gap:8px;align-items:center;text-align:left;border:2px solid #e7e5e4;border-radius:10px;background:#fff;padding:6px;font-size:13px}
.qpick button img{width:40px;height:40px;border-radius:50%;object-fit:cover}.qpick button.on{border-color:#ea580c;background:#fff7ed}.qpick button.cur{box-shadow:0 0 0 2px #fbbf24}
.qres{text-align:center}.qhero{display:flex;gap:12px;align-items:flex-end;padding:10px 12px 0;margin:-4px -4px 8px;border-radius:12px;background:url(word/pf/scene_delivery.webp) center/cover;position:relative;overflow:hidden}
.qhero::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.15),rgba(255,251,245,.92) 45%)}.qhero>*{position:relative}
.qhero img.full{height:200px;flex:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}.qside{flex:1;padding-bottom:12px}
.qres .stars{display:flex;justify-content:center;gap:4px}.qstar{width:40px;height:40px}.qres .bub{background:#fff7ed;border-radius:12px;padding:10px;margin:8px 0;font-size:15px}
.qres ul{text-align:left;font-size:13px;color:#57534e;margin:6px 0}.qres .coin{font-size:18px;color:#b45309;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px}.qres .coin img{width:28px;height:28px}
#qprint{position:fixed;inset:0;z-index:400;background:linear-gradient(rgba(30,20,10,.55),rgba(30,20,10,.55)),url(word/pf/scene_print_shop.webp) center/cover;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;font:18px "Microsoft JhengHei",sans-serif;gap:14px}
#qprint .pr{width:180px;height:110px;background:#64748b;border-radius:14px;position:relative;box-shadow:0 8px 20px rgba(0,0,0,.4)}
#qprint .pr::before{content:"";position:absolute;left:30px;right:30px;top:-40px;height:50px;background:#fff;border-radius:4px;animation:qin 1.2s infinite}
#qprint .pr::after{content:"";position:absolute;left:24px;right:24px;bottom:-56px;height:60px;background:#fff;border-radius:2px;animation:qout 1.2s infinite}
@keyframes qin{0%{transform:translateY(0)}100%{transform:translateY(30px)}}@keyframes qout{0%{transform:scaleY(0);transform-origin:top}100%{transform:scaleY(1);transform-origin:top}}
html.zy-on #mission.quest{zoom:1.3;max-height:calc((100vh - 230px) / 1.3);overflow-y:auto}html.zy-on #qtown{zoom:1.3;right:300px}html.zy-on #mission.quest .qf{position:sticky;bottom:0;background:#fff;z-index:1}html.zy-on #qprint>div:last-child{font-size:26px}html.zy-on .dlg .db .zy{zoom:1.28}html.zy-on .dlg .db>div[style*="max-width:420px"]{max-width:560px!important}
#qtown{position:absolute;right:296px;top:16px;z-index:30;border:0;border-radius:10px;padding:7px 12px;background:#ea580c;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.18);font:13px "Microsoft JhengHei",sans-serif;cursor:pointer}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const mel=$('#mission');mel.classList.add('quest','zy');
const ukey=()=>'wq.quest.'+((W.fs&&W.fs.user&&(W.fs.user.cls+'-'+W.fs.user.seat))||'local');
let cur=null,teacherCur=null,qmin=false,draftOpen=false;
const SHOW_PASTE=false; // 「貼上客戶的文字」按鈕：先關掉，讓學生自己打字
const getCur=()=>{try{const v=localStorage.getItem(ukey());if(v&&Q.some(q=>q.id===v))return v}catch(e){}return teacherCur||'s1'};
function setCur(id){cur=id;try{localStorage.setItem(ukey(),id)}catch(e){}render()}
const quest=()=>Q.find(q=>q.id===(cur||getCur()))||Q[0];
let lastSt=[];
function render(){const q=quest();const stt=q.checks.map(c=>{try{return !!c.ok()}catch(e){return false}});lastSt=stt;const n=stt.filter(Boolean).length;
  mel.innerHTML=`<div class="qh"><b>委託單・${esc(q.title)}</b><small>${n}/${q.checks.length}</small><button class="qzy ${window.ZY&&ZY.on()?'':'off'}" title="注音開關">ㄅ</button><button class="qmin" title="${qmin?'展開':'收合'}">${qmin?'▾':'▴'}</button></div><div class="qc"><img src="${G}${q.img}.webp" alt="${esc(q.client)}"><div class="say"><b>${esc(q.client)}：</b>${esc(q.story)}</div></div>${q.text?`<details class="qdraft"${draftOpen?' open':''}><summary>客戶給的稿子（請自己打進 Word）</summary><div>${q.text.split('\n').map(l=>esc(l)||'&nbsp;').join('<br>')}</div></details>`:''}<ol>${q.checks.map((c,i)=>`<li class="${stt[i]?'ok':''}">${esc(c.t)}</li>`).join('')}</ol><div class="qf">${SHOW_PASTE&&q.text?'<button data-q="text">貼上客戶的文字</button>':''}<button data-q="pick">換委託</button><button class="pri" data-q="send">交件</button></div>`;
  mel.classList.toggle('min',qmin);mel.querySelector('.qh').onclick=()=>{qmin=!qmin;render()};const dr=mel.querySelector('.qdraft');if(dr){dr.ontoggle=()=>{draftOpen=dr.open};dr.onclick=e=>e.stopPropagation()}const zb=mel.querySelector('.qzy');if(zb)zb.onclick=e=>{e.stopPropagation();if(window.ZY){ZY.toggle();render()}};
  mel.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();({text:pasteText,pick:pickQuest,send:submit})[b.dataset.q]()});W.missionState=stt}
W.checkMissions=render;
let rT=0;document.addEventListener('wordsim',()=>{clearTimeout(rT);rT=setTimeout(render,350)});
function pasteText(){const q=quest();if(!q.text)return;const go=()=>{const html=q.text.split('\n').map(l=>`<p>${esc(l)||'<br>'}</p>`).join('');if(!txt().replace(/\s/g,'')){body.innerHTML=html}else body.insertAdjacentHTML('beforeend',html);W.changed('quest-text',q.id);toast('客戶的文字貼好了，開始排版吧！')};
  if(txt().replace(/\s/g,'').length>10)zask('貼上客戶的文字','文件裡已經有字了，要把客戶的文字加在最後面嗎？',[['加在後面',go],['取消',null]]);else go()}
function pickQuest(){const c=quest().id;W.dialog({title:'選擇委託單',width:window.ZY&&ZY.on()?700:560,ok:null,cancel:'關閉',html:`<div class="zy"><div style="color:#605e5c;margin-bottom:8px">老師這週開的委託會有黃色外框。</div><div class="qpick">${Q.map(q=>`<button data-id="${q.id}" class="${q.id===c?'on':''} ${q.id===teacherCur?'cur':''}"><img src="${G}${q.img}.webp" alt=""><span><b>${esc(q.title)}</b><br><small style="color:#78716c">${esc(q.ch)}・${esc(q.client)}</small></span></button>`).join('')}</div></div>`,init:d=>{d.querySelector('.qpick').onclick=e=>{const b=e.target.closest('[data-id]');if(!b)return;setCur(b.dataset.id);d.close();toast(`換成「${quest().title}」的委託了`)}}})}

/* ---------- 交件 ---------- */
let h2c=null;const loadH2C=()=>h2c||(h2c=new Promise((ok,no)=>{if(window.html2canvas)return ok();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}));
async function pageImage(i=0,width=600,type='image/webp'){await loadH2C();W.deselect&&W.deselect();const z=W.zoom||1;if(z!==1)W.setZoom(1);await new Promise(r=>setTimeout(r,60));const d=W.dims,gap=W.gap||18;
  const hide=$$('#selbox,#mission,#qtown,.mergebar,#cmtlayer,#lnlayer,#ink');const old=hide.map(e=>e.style.visibility);hide.forEach(e=>e.style.visibility='hidden');
  try{const c=await window.html2canvas(pages,{x:0,y:i*(d.ph+gap),width:d.pw,height:d.ph,scale:width/d.pw,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:document.documentElement.clientWidth});return c.toDataURL(type,.82)}
  finally{hide.forEach((e,k)=>e.style.visibility=old[k]);if(z!==1)W.setZoom(z)}}
W.pageImage=pageImage;
const tok=()=>localStorage.getItem('wq-tok');
const SAY=[['嗯…好像還少了很多東西，可以再幫我加油一下嗎？'],['有做一些了，不過還有幾個地方要麻煩你補上喔！'],['做得不錯！還差一點點就完美了。'],['哇！跟我想的一模一樣，太謝謝你了！']];
async function submit(){const q=quest();
  if(!W.online||!tok()||(W.fs&&W.fs.user&&W.fs.user.local))return toast('這是練習版，登入「Word 小作家」平台後才能交件到印刷工廠。',4000);
  const sv=q.checks.find(c=>c.save);if(sv&&!sv.ok()){zask('交件前先存檔',`要先存到 D 槽自己的資料夾，檔名是「${sv.t.match(/「(.+)」$/)[1]}」。<br>存好之後再按一次「交件」。`,[['現在存檔',()=>W.save&&W.save()],['等一下',null]]);return}
  if(W.dirty){zask('交件前先存檔','作品有改過還沒存，要先存檔嗎？',[['存檔後交件',async()=>{await (W.save&&W.save());setTimeout(()=>{if(!W.dirty)submit()},800)}],['直接交件',()=>doSubmit(q)],['取消',null]]);return}
  doSubmit(q)}
async function doSubmit(q){render();const stt=lastSt.slice();const n=stt.filter(Boolean).length,total=q.checks.length;const client=n===total?3:n>=Math.ceil(total*2/3)?2:n>=Math.ceil(total/3)?1:0;const dc=designCheck();
  const ov=document.createElement('div');ov.id='qprint';ov.className='zy';ov.innerHTML='<div class="pr"></div><div style="margin-top:60px">印刷機正在印你的作品…</div>';document.body.appendChild(ov);
  try{const img=await pageImage(0,600);const r=await fetch('/api/town?a=publish',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok()},body:JSON.stringify({sess:q.id,title:q.title,img,client,design:dc.score,tips:dc.tips,checks:q.checks.map((c,i)=>({t:c.t,ok:stt[i]})),file:W.fileName||''})});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'交件失敗，請再試一次');ov.remove();W.emit('quest-submit',{id:q.id,client,design:dc.score});
    W.dialog({title:'交件完成！',width:window.ZY&&ZY.on()?560:440,okText:'去小鎮看看',cancel:'留在 Word',html:`<div class="qres zy"><div class="qhero"><img class="full" src="${G}${q.img}_full.webp" alt=""><div class="qside"><div class="stars">${starImgs(client)}</div><div class="bub"><b>${esc(q.client)}：</b>${esc(SAY[client][0])}</div></div></div>${n<total?`<div style="text-align:left;font-size:13px"><b>還沒完成的：</b><ul>${q.checks.filter((c,i)=>!stt[i]).map(c=>`<li>${esc(c.t)}</li>`).join('')}</ul></div>`:''}<div style="text-align:left;font-size:13px"><b>設計檢查員（${dc.score} 分）：</b><ul>${dc.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><div class="coin"><img src="${PF}coin.webp" alt="">${j.gained>0?`得到 ${j.gained} 金幣！`:'這次沒有比上次更高分，金幣不變。改好再交一次就能拿更多！'}</div><div style="font-size:12px;color:#78716c;margin-top:4px">你的作品已經放到小鎮工作室的櫥窗裡，同學可以來蓋金色印章。</div></div>`,ok:()=>{location.href='town.html'}})}
  catch(e){ov.remove();toast(e.message,4000)}}

/* ---------- 匯出 PDF（真的下載） ---------- */
let jsp=null;const loadPDF=()=>jsp||(jsp=new Promise((ok,no)=>{if(window.jspdf)return ok();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}));
W.exportPDF=async()=>{const ov=document.createElement('div');ov.id='qprint';ov.className='zy';ov.innerHTML='<div class="pr"></div><div style="margin-top:60px">正在做成 PDF…</div>';document.body.appendChild(ov);
  try{await loadPDF();const d=W.dims;const n=W.npages||1;const pdf=new window.jspdf.jsPDF({unit:'px',format:[d.pw,d.ph],orientation:d.pw>d.ph?'l':'p',hotfixes:['px_scaling']});
    for(let i=0;i<n;i++){const img=await pageImage(i,Math.round(d.pw*1.6),'image/jpeg');if(i)pdf.addPage([d.pw,d.ph],d.pw>d.ph?'l':'p');pdf.addImage(img,'JPEG',0,0,d.pw,d.ph)}
    pdf.save((W.docName||'文件')+'.pdf');W.emit('export-pdf',n);toast('PDF 做好了，已經下載。')}catch(e){toast('PDF 做不出來：'+e.message,4000)}finally{ov.remove()}};
document.addEventListener('click',e=>{const it=e.target.closest('.fi');if(it&&/建立 PDF\/XPS 文件/.test(it.textContent)){e.stopPropagation();W.exportPDF()}},true);

/* ---------- 回小鎮按鈕、老師這週的委託 ---------- */
const tb=document.createElement('button');tb.id='qtown';tb.className='zy';tb.textContent='回到印刷工廠小鎮';tb.onclick=()=>{const go=()=>{location.href='town.html'};if(W.dirty&&txt().trim())zask('離開 Word','作品還沒存，確定要回小鎮嗎？沒存的部分會不見。',[['先存檔',()=>W.save&&W.save()],['直接離開',go],['取消',null]]);else go()};
mel.parentNode.appendChild(tb);
async function loadTeacherCur(){if(!W.online||!tok())return;try{const r=await fetch('/api/town?a=town',{headers:{Authorization:'Bearer '+tok()}});const j=await r.json();if(j.cur){teacherCur=j.cur}}catch(e){}cur=getCur();render()}
const _ss=W.startSession;W.startSession=function(){_ss.apply(this,arguments);tb.style.display=W.online?'':'none';cur=getCur();render();loadTeacherCur()};
tb.style.display='none';
render();
})();
