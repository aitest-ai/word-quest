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

/* ---------- 11 個單元：練功關 + 委託 ---------- */
const T0=()=>W._practiceAt||0;
const since=(...types)=>W.log.some(x=>x.t>=T0()&&types.some(t=>x.type===t||(t.endsWith('-')&&x.type.startsWith(t))));
const firstText=()=>{const n=textNodes()[0];return n&&n.parentNode};
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const safeName=s=>String(s||'').replace(/[\\/:*?"<>|「」]/g,'').replace(/\s+/g,'').slice(0,20)||'我的作品';
const savedAs2=n=>new RegExp('(^|/)'+reEsc(n)+'\\.docx$').test(W.fileName||'');
const fileName2=n=>({t:`存到 D 槽自己的資料夾，檔名「${n}」`,ok:()=>savedAs2(n),save:1,name:n});
const pic=()=>obj('.wobj.pic').length>0;
const cellsWithText=n=>tables().some(t=>[...t.querySelectorAll('td,th')].filter(c=>c.textContent.trim().length>=1).length>=n);
const anyEffect=()=>textNodes().some(n=>{let e=n.parentNode;while(e&&e!==body){const cs=getComputedStyle(e);if(cs.textShadow!=='none'||(e.style.backgroundColor&&e.style.backgroundColor!=='transparent')||cs.webkitTextStrokeWidth!=='0px')return true;e=e.parentNode}return false});
const allCenter=()=>{const ps=paras();return ps.length>1&&ps.filter(p=>getComputedStyle(p).textAlign==='center').length>=ps.length*.8};
const pgn=()=>/class="pgn"/.test((W.set.hdr||'')+(W.set.ftr||''));
const P=(...ls)=>ls.map(l=>`<p>${l}</p>`).join('');
const U=[
 {id:'s1',ch:'第一章',name:'新人訓練：做招牌',kind:'招牌',client:'工廠老闆',img:'boss',
  intro:'歡迎來到印刷工廠！先學會打字、換字型、放大、加粗和存檔，就能幫客戶做招牌了。',
  setup:P('<br>'),
  drills:[
   {id:'type',t:'在紙上打出「我的印刷工廠」',steps:['用滑鼠點一下白色的紙','按 Shift 切換成中文輸入','打出「我的印刷工廠」'],ok:()=>has('我的印刷工廠')},
   {id:'font',t:'換一種字型',steps:['用滑鼠拖曳，選取剛剛打的字','到「常用」的「字型」下拉選單','挑一種喜歡的字型'],ok:()=>since('font-name')},
   {id:'size',t:'把字放大到 24 以上',steps:['選取文字','到「常用」的「字型大小」','選 24 或更大的數字'],ok:()=>textNodes().some(n=>pxOf(n.parentNode)>=31.9)},
   {id:'bold',t:'把字加粗',steps:['選取文字','按「常用」裡的 B（粗體）'],ok:()=>textNodes().some(n=>+getComputedStyle(n.parentNode).fontWeight>=600)},
   {id:'save',t:'存檔到 D 槽，檔名「練功」',steps:['按左上角的「檔案」','選「另存新檔」，再按「瀏覽」','找到「本機磁碟 (D:)」裡自己的資料夾','檔名打「練功」，按「存檔」'],ok:()=>savedAs2('練功')}],
  topics:[{key:'shop',title:'我的印刷工廠',story:'先幫我們自己的工廠做一塊招牌吧！',text:'我的印刷工廠\n今天開始，我是小小設計師！'},
   {key:'class',title:'我們這一班',story:'幫你的班級做一塊掛在教室門口的招牌。',text:'我們這一班\n三年○班，我們是最棒的一班！'},
   {key:'room',title:'我的房間',story:'做一塊掛在房門上的門牌，讓家人知道這是你的房間。',text:'我的房間\n進來之前請先敲門喔！'}],
  custom:'自己決定要做什麼招牌，例如社團、商店或你的祕密基地。',
  checks:T=>[{t:`打出招牌的名字「${T}」`,ok:()=>has(T)},{t:'把名字換一種字型',ok:()=>{const n=titleNode(T);return n&&!/PMingLiU|新細明體/i.test(getComputedStyle(n).fontFamily.split(',')[0])}},{t:'把名字放大到 24 以上',ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=31.9}},{t:'把名字加粗',ok:()=>{const n=titleNode(T);return n&&+getComputedStyle(n).fontWeight>=600}},{t:'下面再寫一句話介紹',ok:()=>textNodes().filter(n=>!n.nodeValue.includes(T.slice(0,2))).some(n=>n.nodeValue.trim().length>=4)}]},
 {id:'s2',ch:'第一章',name:'保育宣傳單',kind:'宣傳單',client:'熊熊阿姨',img:'bear_aunt',
  intro:'宣傳單要讓人一眼就看到！這週學改顏色、文字效果、置中、插入圖片和 3D 模型。',
  setup:P('北極熊有話說','地球越來越熱，冰塊一直融化。','請大家隨手關燈，一起愛護地球！'),
  drills:[
   {id:'color',t:'把字改成彩色',steps:['選取標題','按「常用」裡「字型色彩」（A 下面有顏色的按鈕）旁的箭頭','挑一個顏色'],ok:()=>textNodes().some(n=>isColored(n.parentNode))},
   {id:'effect',t:'加上文字效果或螢光筆',steps:['選取一句話','按「常用」的「文字效果與印刷樣式」（發光的 A），或「文字醒目提示色彩」（螢光筆）','挑一種效果'],ok:()=>since('text-effect','text-glow','text-shadow','text-outline','highlight')||anyEffect()},
   {id:'center',t:'把全部文字置中',steps:['按 Ctrl + A 選取全部','按「常用」裡的「置中」'],ok:allCenter},
   {id:'pic',t:'插入一張圖片',steps:['點一下要放圖片的地方','按「插入」的「圖片」','選「圖庫影像」，挑一張圖，按「插入」'],ok:pic},
   {id:'m3d',t:'插入一個 3D 模型',steps:['按「插入」的「3D 模型」','選「圖庫 3D 模型」','挑一個模型插入，拖曳中間的圓圈可以轉動它'],ok:()=>obj('.wobj.m3d').length>0}],
  topics:[{key:'bear',title:'北極熊有話說',story:'我想做一張宣傳單，請大家一起保護北極熊。字要醒目、要有圖片，最好還有一個會轉的 3D 模型！',text:'北極熊有話說\nHi！我是北極熊媽媽。\n地球越來越熱，冰塊一直融化，\n我和寶寶越來越難找到食物。\n請大家隨手關燈、少用塑膠，\n一起愛護地球！'},
   {key:'cat',title:'救救石虎',story:'石虎是台灣特有的小貓，數量越來越少了。請幫我做一張宣傳單，提醒大家保護牠們！',text:'救救石虎\n我是石虎，住在苗栗的山裡。\n開車經過山區時請放慢速度，\n不要放捕獸夾，\n讓我們可以平安長大！'},
   {key:'turtle',title:'海龜不想吃吸管',story:'海龜常常誤吃塑膠垃圾。請幫我做一張宣傳單，請大家少用一次性塑膠！',text:'海龜不想吃吸管\n海龜常常把塑膠袋當成水母吃下去。\n出門記得帶環保杯和環保袋，\n少用一根吸管，\n就能救一隻海龜！'}],
  custom:'自己決定要保護哪一種動物或地球的哪一部分，做一張宣傳單。',
  checks:T=>[{t:`標題「${T}」放大，並改成彩色`,ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=29&&isColored(n)}},{t:'至少一句加上文字效果或螢光筆',ok:anyEffect},{t:'把全部文字置中',ok:allCenter},{t:'插入一張圖片',ok:pic},{t:'插入一個 3D 模型',ok:()=>obj('.wobj.m3d').length>0}]},
 {id:'s3',ch:'第二章',name:'活動海報',kind:'海報',client:'登山社社長',img:'hiking',
  intro:'海報要吸引人來參加！這週學文字藝術師、頁面色彩、頁面框線、項目符號和文字方塊。',
  setup:P('週末一起去爬山','集合時間：星期六早上八點','集合地點：學校大門口','要帶的東西：水壺、帽子、點心'),
  drills:[
   {id:'wordart',t:'用文字藝術師做一個標題',steps:['按「插入」的「文字藝術師」','挑一種樣式','把裡面的字改成你的標題'],ok:()=>obj('.wobj.wordart').length>0},
   {id:'pcolor',t:'幫頁面換一個背景顏色',steps:['按「設計」','按右邊的「頁面色彩」','挑一個淡淡的顏色'],ok:()=>!!(W.set.pcolor||W.set.pgrad||W.set.ptex)},
   {id:'pborder',t:'加上頁面框線',steps:['按「設計」的「頁面框線」','選「方框」，或在「花邊」挑一種圖案','按「確定」'],ok:()=>!!W.set.pborder},
   {id:'list',t:'把三行重點改成項目符號',steps:['選取集合時間、集合地點、要帶的東西這三行','按「常用」的「項目符號」'],ok:()=>$$('ul li,ol li',body).filter(l=>l.textContent.trim()).length>=3},
   {id:'tbox',t:'插入一個文字方塊',steps:['按「插入」的「文字方塊」','選「繪製水平文字方塊」','在紙上拖曳出一個方框，在裡面打字'],ok:()=>obj('.wobj.tbox').length>0}],
  topics:[{key:'hike',title:'走出戶外去爬山',story:'登山社要辦活動！請幫我做一張海報，標題要用文字藝術師，重點用項目符號列出來，背景也要漂亮。',text:'週末一起去爬山吧！\n集合時間：星期六早上八點\n集合地點：學校大門口\n要帶的東西：水壺、帽子、雨衣、點心\n爬山可以親近大自然，讓身體更健康！'},
   {key:'sports',title:'校園運動會',client:'體育老師',img:'pe_teacher',story:'運動會快到了！請幫我做一張海報，讓全校都知道比賽時間和項目。',text:'校園運動會開跑囉！\n日期：四月十日星期五\n地點：學校操場\n比賽項目：大隊接力、拔河、趣味競賽\n大家一起為班級加油！'},
   {key:'fair',title:'三年級園遊會',client:'隔壁班同學',img:'classmate',story:'我們班要在園遊會擺攤！可以幫我們做一張海報，吸引大家來玩嗎？',text:'三年級園遊會\n時間：五月二日早上九點\n地點：學校中庭\n好吃的：烤香腸、珍珠奶茶、雞蛋糕\n好玩的：套圈圈、撈金魚\n歡迎大家一起來逛逛！'}],
  custom:'自己辦一個活動，例如讀書會、球賽或寵物秀，做一張海報邀請大家。',
  checks:T=>[{t:'用文字藝術師做海報的標題',ok:()=>obj('.wobj.wordart').some(o=>o.textContent.trim().length>=2)},{t:'加上頁面色彩、材質或頁面框線',ok:()=>!!(W.set.pcolor||W.set.pgrad||W.set.ptex||W.set.pborder)},{t:'把三行以上的重點改成項目符號',ok:()=>$$('ul li,ol li',body).filter(l=>l.textContent.trim()).length>=3},{t:'插入一個文字方塊',ok:()=>obj('.wobj.tbox').length>0},{t:'插入一張圖片或圖示',ok:()=>obj('.wobj.pic,.wobj.icon').length>0}]},
 {id:'s4',ch:'第三章',name:'表格守則',kind:'守則',client:'圖書館阿姨',img:'librarian',
  intro:'用表格把規則排整齊！這週學插入表格、在格子裡打字、套用表格樣式、在表格裡放圖示。',
  setup:P('班級好習慣'),
  drills:[
   {id:'table',t:'插入一個 2 欄、5 列的表格',steps:['在標題下面按 Enter，換到新的一行','按「插入」的「表格」','在格子上拖曳出 2×5（2 欄、5 列），點一下'],ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=2&&s.r>=5})},
   {id:'cells',t:'在表格裡打 4 格字',steps:['點一下表格的格子','打字，例如「準時」「上課鐘響就回座位」','按 Tab 可以跳到下一格'],ok:()=>cellsWithText(4)},
   {id:'tstyle',t:'套用一個表格樣式',steps:['點一下表格裡面','上面會出現「表格設計」，點它','在「表格樣式」挑一個'],ok:()=>tables().some(t=>[...t.classList].some(c=>/^t-(?!light$)/.test(c)))||since('table-style')},
   {id:'ticon',t:'在表格裡放一個圖示',steps:['點一下表格的某一格','按「插入」的「圖示」','挑一個圖示插入'],ok:()=>tables().some(t=>t.querySelector('.wobj'))}],
  topics:[{key:'ethics',title:'資訊倫理上網守則',story:'電腦教室要貼一張「上網守則」。請用表格整理，再套一個好看的表格樣式。',text:'資訊倫理上網守則\n保護個資：不在網路上說出自己的姓名、住址和電話\n尊重別人：留言要有禮貌，不說傷人的話\n小心陌生人：不隨便和網友見面\n注意時間：每天上網不超過一小時\n尊重著作權：用別人的圖片要寫出處'},
   {key:'class',title:'我們的教室公約',story:'新學期要訂教室公約！請用表格整理好，貼在教室後面。',text:'我們的教室公約\n準時：上課鐘響就回座位\n安靜：別人說話時注意聽\n整潔：離開座位前把桌面整理好\n友善：用好聽的話和同學說話\n愛惜：小心使用電腦和設備'},
   {key:'library',title:'圖書館借書規則',story:'圖書館要換新的借書規則海報，請用表格整理清楚。',text:'圖書館借書規則\n借書：每人一次可以借三本\n還書：兩個星期內要還\n愛護：不在書上畫畫或摺頁\n安靜：在圖書館說話要小聲\n排隊：借書還書請排隊'}],
  custom:'自己訂一份規則，例如家裡的規則、遊戲規則或社團規則，用表格整理。',
  checks:T=>[{t:'插入一個至少 2 欄、5 列的表格',ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=2&&s.r>=5})},{t:'把規則放進表格裡（至少 4 格有字）',ok:()=>tables().some(t=>[...t.querySelectorAll('td,th')].filter(c=>c.textContent.trim().length>1).length>=4)},{t:'套用一個表格樣式',ok:()=>tables().some(t=>[...t.classList].some(c=>/^t-(?!light$)/.test(c)))||logHas('table-style')},{t:'在表格裡放一張圖片或圖示',ok:()=>tables().some(t=>t.querySelector('.wobj'))},{t:`標題「${T}」放大`,ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=24}}]},
 {id:'s5',ch:'第四章',name:'桌遊遊戲盤',kind:'遊戲盤',client:'桌遊店老闆',img:'boardgame',
  intro:'表格也能變成遊戲盤！這週學合併儲存格、網底顏色和讓格子裡的字置中。',
  setup:P('我的遊戲盤'),
  drills:[
   {id:'t55',t:'插入一個 5×5 的表格',steps:['在標題下面按 Enter','按「插入」的「表格」','拖曳出 5×5，點一下'],ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=5&&s.r>=5})},
   {id:'merge',t:'把中間的格子合併成一大格',steps:['用滑鼠拖曳，選取中間的 3×3 格子','上面會出現「版面配置」，點它','按「合併儲存格」'],ok:()=>tables().some(t=>t.querySelector('td[colspan],td[rowspan],th[colspan]'))},
   {id:'shade',t:'幫格子加上網底顏色',steps:['選取外圈的幾個格子','按「表格設計」的「網底」','挑一個顏色'],ok:()=>tables().some(t=>[...t.querySelectorAll('td,th')].some(c=>c.style.backgroundColor&&c.style.backgroundColor!=='transparent'))},
   {id:'calign',t:'讓格子裡的字置中',steps:['在一個格子裡打「起點」','選取這個格子','按「版面配置」裡的「置中對齊」（正中間那顆）'],ok:()=>tables().some(t=>[...t.querySelectorAll('td')].some(c=>c.textContent.trim()&&getComputedStyle(c).textAlign==='center'))}],
  topics:[{key:'monopoly',title:'好玩大富翁桌遊',story:'我的店要做一張新的大富翁遊戲盤！外圈是格子、中間合併成大格子放規則，記得加上顏色。',text:'大富翁遊戲規則\n1. 每人先拿 1000 元\n2. 擲骰子決定走幾步\n3. 走到空地可以買下來\n4. 走到別人的地要付過路費'},
   {key:'taiwan',title:'台灣環島大冒險',story:'我想做一個認識台灣的桌遊！格子上可以寫縣市名稱，中間放規則。',text:'台灣環島大冒險規則\n1. 從台北出發\n2. 擲骰子決定走幾步\n3. 走到景點要說出一個當地美食\n4. 先繞台灣一圈回到台北的人獲勝'},
   {key:'treasure',title:'校園尋寶遊戲',story:'班上要玩校園尋寶遊戲，請幫我們做遊戲盤！',text:'校園尋寶遊戲規則\n1. 每人拿一張尋寶卡\n2. 擲骰子決定走幾步\n3. 走到問號格要回答一題\n4. 先集滿三個寶物的人獲勝'}],
  custom:'自己設計一個桌遊，想好遊戲名稱和規則，做成遊戲盤。',
  checks:T=>[{t:'插入一個至少 5×5 的表格',ok:()=>tables().some(t=>{const s=tSize(t);return s.c>=5&&s.r>=5})},{t:'把中間的格子合併成一大格',ok:()=>tables().some(t=>t.querySelector('td[colspan],td[rowspan],th[colspan]'))},{t:'讓格子裡的字置中',ok:()=>tables().some(t=>[...t.querySelectorAll('td')].filter(c=>c.textContent.trim()&&getComputedStyle(c).textAlign==='center').length>=3)},{t:'幫格子加上網底顏色',ok:()=>tables().some(t=>[...t.querySelectorAll('td,th')].some(c=>c.style.backgroundColor&&c.style.backgroundColor!=='transparent'))},{t:'放一張圖片或圖示',ok:()=>obj('.wobj.pic,.wobj.icon').length>0}]},
 {id:'s6',ch:'第五章',name:'文章排版',kind:'短文',client:'體育老師',img:'pe_teacher',
  intro:'文章要排得整齊好讀！這週學首行縮排、行距、段落間距和文繞圖。',
  setup:P('我最喜歡的運動','我最喜歡的運動是游泳。每到夏天，我就會和爸爸一起去游泳池。','游泳可以讓身體變強壯，也可以消除暑氣，是很棒的運動。','下次你也一起來游泳吧！'),
  drills:[
   {id:'indent',t:'讓段落開頭縮排',steps:['選取下面三段文字','按「常用」段落區右下角的小箭頭','「指定方式」選「第一行」，按「確定」'],ok:()=>paras().some(p=>parseFloat(getComputedStyle(p).textIndent)>0)},
   {id:'lh',t:'把行距改成 1.5 倍',steps:['選取三段文字','按「常用」的「行距與段落間距」','選 1.5'],ok:()=>paras().some(p=>{const lh=getComputedStyle(p).lineHeight;return lh!=='normal'&&parseFloat(lh)/pxOf(p)>=1.45})},
   {id:'space',t:'在段落後面加一點空間',steps:['選取三段文字','按「版面配置」','把「間距」的「後」調大，例如 12 點'],ok:()=>since('space-after','space-before','paragraph-spacing','spacing-spin')||paras().some(p=>parseFloat(getComputedStyle(p).marginBottom)>=8)},
   {id:'wrap',t:'插入圖片，讓文字繞著圖片排',steps:['按「插入」的「圖片」→「圖庫影像」插入一張圖','點圖片，按右上角的「版面配置選項」或「圖片格式」的「文繞圖」','選「矩形」'],ok:()=>obj('.wobj.pic').some(o=>o.dataset.wrap&&o.dataset.wrap!=='inline')}],
  topics:[{key:'sport',title:'我最喜歡的運動',story:'我想收集大家最喜歡的運動！請寫三段以上，段落要排整齊：開頭縮排、行距放寬，圖片要讓文字繞著排。',text:'我最喜歡的運動\n我最喜歡的運動是游泳。每到夏天，我就會和爸爸一起去游泳池。\n游泳可以讓身體變強壯，也可以消除暑氣，是很棒的運動。\n下次你也一起來游泳吧！'},
   {key:'food',title:'我最喜歡的食物',client:'工廠老闆',img:'boss',story:'工廠要出一本美食小冊子！寫三段介紹你最喜歡的食物，記得排整齊。',text:'我最喜歡的食物\n我最喜歡的食物是牛肉麵。湯頭香香的，牛肉軟軟的，一口接一口停不下來。\n每次去奶奶家，奶奶都會煮一大鍋給我們吃。\n你也來吃吃看吧！'},
   {key:'pet',title:'我的好朋友寵物',client:'熊熊阿姨',img:'bear_aunt',story:'我在收集大家和寵物的故事！寫三段介紹你的寵物，或你最想養的動物。',text:'我的好朋友寵物\n我家有一隻小狗叫做豆豆，牠的毛是咖啡色的，耳朵長長的。\n每天放學回家，豆豆都會搖著尾巴在門口等我。\n豆豆是我最好的朋友！'}],
  custom:'自己決定一個想介紹的主題，例如我的家人、我的興趣或我的夢想，寫三段短文。',
  checks:T=>[{t:'文章至少有三段',ok:()=>paras().length>=3},{t:'段落設定首行縮排',ok:()=>paras().some(p=>parseFloat(getComputedStyle(p).textIndent)>0)},{t:'行距改成 1.5 倍以上',ok:()=>paras().some(p=>{const lh=getComputedStyle(p).lineHeight;return lh!=='normal'&&parseFloat(lh)/pxOf(p)>=1.45})},{t:'插入一張圖片，文繞圖不是「與文字排列」',ok:()=>obj('.wobj.pic').some(o=>o.dataset.wrap&&o.dataset.wrap!=='inline')},{t:`標題「${T}」放大`,ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=24}}]},
 {id:'s7',ch:'第六章',name:'流程圖解',kind:'圖解說明',client:'生態館館長',img:'eco_curator',
  intro:'用 SmartArt 把過程畫成漂亮的圖！這週學插入 SmartArt、新增項目、變更色彩和版面配置。',
  setup:P('蝴蝶的一生'),
  drills:[
   {id:'smart',t:'插入一個 SmartArt 圖形',steps:['在標題下面按 Enter','按「插入」的「SmartArt」','挑一個圖形，按「確定」'],ok:()=>obj('.wobj.smart').length>0},
   {id:'items',t:'讓 SmartArt 有 4 個項目',steps:['點 SmartArt，在左邊的文字窗格打字','打完一個按 Enter 會多一個項目','打出：卵、幼蟲、蛹、成蟲'],ok:()=>obj('.wobj.smart').some(o=>{try{return JSON.parse(o.dataset.items||'[]').length>=4}catch(e){return false}})},
   {id:'scolor',t:'變更 SmartArt 的色彩',steps:['點 SmartArt','按「SmartArt 設計」的「變更色彩」','挑一組顏色'],ok:()=>obj('.wobj.smart').some(o=>o.dataset.color&&o.dataset.color!=='color')},
   {id:'slayout',t:'換成流程圖或循環圖',steps:['點 SmartArt','在「SmartArt 設計」的「版面配置」','挑一個有箭頭的流程圖或循環圖'],ok:()=>obj('.wobj.smart').some(o=>/process|cycle|timeline/.test(o.dataset.layout))}],
  topics:[{key:'frog',title:'青蛙的成長',story:'生態館要做一張「青蛙的成長」說明牌。用 SmartArt 畫出卵、蝌蚪、長腳、青蛙的過程，換個顏色會更好看！',text:'青蛙的成長\n卵、蝌蚪、長出後腳、長出前腳、青蛙'},
   {key:'plant',title:'種子長大了',story:'生態館的植物區需要一張說明牌，請畫出種子怎麼長成一棵植物。',text:'種子長大了\n種子、發芽、長葉子、開花、結果'},
   {key:'day',title:'我的一天',client:'隔壁班同學',img:'classmate',story:'我想知道你一天都在做什麼！用 SmartArt 畫出你一天的行程。',text:'我的一天\n起床、上學、上課、放學、寫功課、睡覺'}],
  custom:'自己決定要畫什麼過程，例如做一道菜的步驟或一年四季。',
  checks:T=>[{t:'插入一個 SmartArt 圖形',ok:()=>obj('.wobj.smart').length>0},{t:'SmartArt 裡至少有 4 個項目',ok:()=>obj('.wobj.smart').some(o=>{try{return JSON.parse(o.dataset.items||'[]').length>=4}catch(e){return false}})},{t:'變更 SmartArt 的色彩',ok:()=>obj('.wobj.smart').some(o=>o.dataset.color&&o.dataset.color!=='color')},{t:'換成流程圖或循環圖的版面配置',ok:()=>obj('.wobj.smart').some(o=>/process|cycle|timeline/.test(o.dataset.layout))},{t:`標題「${T}」放大`,ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=24}}]},
 {id:'s8',ch:'第七章',name:'手作卡片',kind:'卡片',client:'隔壁班同學',img:'classmate',
  intro:'自己動手做卡片！這週學插入圖案和圖示、裁剪圖片、調整圖層、加上頁面框線。',
  setup:()=>{WordSim.load({b:P('生日快樂','祝你天天開心，心想事成！')},'練功紙');try{const pc=W.makePic('word/gallery/animal_cat.webp',220,220);W.insertFloating(pc,330,260);W.setWrap(pc,'square');W.deselect&&W.deselect()}catch(e){}},
  drills:[
   {id:'shape',t:'插入一個圖案',steps:['按「插入」的「圖案」','挑一個圖案，例如愛心或星星','在紙上拖曳畫出來'],ok:()=>obj('.wobj.shape').length>0},
   {id:'icon',t:'插入一個圖示',steps:['按「插入」的「圖示」','挑一個圖示，按「插入」'],ok:()=>obj('.wobj.icon').length>0},
   {id:'crop',t:'把貓咪圖片裁剪一下',steps:['點一下貓咪圖片','按「圖片格式」的「裁剪」','拖曳圖片邊上的黑色粗線，再按一次「裁剪」'],ok:()=>obj('.wobj.pic[data-orig]').length>0||since('picture-edit')},
   {id:'layer',t:'把圖片設成「文字在後」或「文字在前」',steps:['點一下貓咪圖片','按「圖片格式」的「文繞圖」','選「文字在後」或「文字在前」'],ok:()=>since('wrap')&&obj('.wobj').some(o=>/^(front|behind)$/.test(o.dataset.wrap||''))},
   {id:'frame',t:'幫卡片加上頁面框線',steps:['按「設計」的「頁面框線」','在「花邊」挑一種圖案','按「確定」'],ok:()=>!!W.set.pborder}],
  topics:[{key:'bday',title:'生日卡片',story:'下週是我好朋友的生日，可以幫我做一張卡片嗎？要有圖案、圖示，照片裁剪過，再加一個卡片框！',text:'生日快樂\n祝你天天開心，心想事成！'},
   {key:'mom',title:'母親節卡片',story:'母親節快到了，我想送媽媽一張親手做的卡片，可以教我做嗎？',text:'母親節快樂\n媽媽，謝謝您每天照顧我，我愛您！'},
   {key:'teacher',title:'謝謝老師卡片',story:'我想做一張卡片謝謝老師，請幫我做得漂亮一點！',text:'老師謝謝您\n謝謝您每天認真教我們，辛苦了！'}],
  custom:'自己決定要送卡片給誰，例如家人、朋友或幫助過你的人。',
  checks:T=>[{t:'插入一個圖案',ok:()=>obj('.wobj.shape').length>0},{t:'插入一個圖示',ok:()=>obj('.wobj.icon').length>0},{t:'把一張圖片裁剪過',ok:()=>obj('.wobj.pic[data-orig]').length>0||logHas('picture-edit')},{t:'調整物件的圖層（文字在前或文字在後）',ok:()=>(logHas('wrap')||logHas('z-order')||logHas('z-top'))&&$$('#flayer .wobj,#blayer .wobj',pages).length>0},{t:'加上卡片框或頁面框線',ok:()=>!!W.set.pborder||obj('.wobj.pic').some(o=>/frame_/.test(o.querySelector('img')&&o.querySelector('img').src))}]},
 {id:'s9',ch:'第八章',name:'家鄉報告（上）',kind:'報告',client:'環保局研究員',img:'eco_researcher',
  intro:'報告要有封面和清楚的段落！這週學封面頁、「標題 1」樣式、插入圖片和寫資料來源。',
  setup:P('家鄉在哪裡','我住在台北市。','家鄉有什麼特別的','家鄉有很多公園和步道。'),
  drills:[
   {id:'cover',t:'插入一個封面頁',steps:['按「插入」的「封面頁」','挑一個封面','點封面上的字，改成「我的家鄉」'],ok:()=>!!body.querySelector('.ptitle')||since('cover')},
   {id:'h1',t:'把兩個小標題設成「標題 1」',steps:['點一下「家鄉在哪裡」這一行','按「常用」樣式裡的「標題 1」','「家鄉有什麼特別的」也照樣設定'],ok:()=>$$('h1',body).length>=2},
   {id:'rpic',t:'插入一張圖片',steps:['按「插入」的「圖片」→「圖庫影像」','挑一張和家鄉有關的圖，插入'],ok:pic},
   {id:'source',t:'在最後寫上資料來源',steps:['在文章最後面按 Enter','打「資料來源：」，後面寫你從哪裡找到資料，例如「學校圖書館的書」'],ok:()=>/資料來源[:：]\s*\S{2,}/.test(txt())}],
  topics:[{key:'air',title:'我的家鄉空汙報告',story:'我們想了解每個人家鄉的空氣好不好。請先做報告的封面，用「標題 1」把報告分段，最後寫上資料來源。',text:'空氣汙染從哪裡來？\n汽機車排放的廢氣、工廠的煙、燒香和燒金紙都會讓空氣變髒。\n怎麼保護自己？\n空氣不好的時候要戴口罩，少到戶外活動。\n資料來源：'},
   {key:'food',title:'我的家鄉美食報告',client:'工廠老闆',img:'boss',story:'工廠要出一本台灣美食報告！請介紹你家鄉的美食，記得要有封面和資料來源。',text:'家鄉有什麼好吃的？\n寫下一種家鄉的美食，說說它是用什麼做的。\n為什麼大家喜歡它？\n寫下它好吃的地方和你吃過的感覺。\n資料來源：'},
   {key:'spot',title:'我的家鄉景點報告',client:'登山社社長',img:'hiking',story:'登山社想認識各地的好地方！請介紹你家鄉的一個景點，做成一份報告。',text:'這個景點在哪裡？\n寫下景點的名字和它在哪裡。\n這裡有什麼好玩的？\n寫下可以在那裡做什麼、看到什麼。\n資料來源：'}],
  custom:'自己決定要介紹家鄉的什麼，例如家鄉的歷史、節慶或特產。',
  checks:T=>[{t:'插入一個封面頁',ok:()=>!!body.querySelector('.ptitle')||logHas('cover')},{t:`把封面的標題改成「${T}」`,ok:()=>has(T)},{t:'至少兩個段落標題用「標題 1」',ok:()=>$$('h1',body).length>=2},{t:'寫上資料來源',ok:()=>/資料來源[:：]\s*\S{2,}/.test(txt())},{t:'插入一張圖片',ok:pic}]},
 {id:'s10',ch:'第八章',name:'家鄉報告（下）',kind:'報告',client:'環保局研究員',img:'eco_researcher',follow:'s9',
  intro:'報告快完成了！這週學插入頁碼、分頁符號，再把報告匯出成 PDF。',
  setup:P('第一段','這是第一段的內容。','第二段','這是第二段的內容。'),
  drills:[
   {id:'pgnum',t:'插入頁碼',steps:['按「插入」的「頁碼」','選「頁面底端」','挑一種樣式，再按「關閉頁首及頁尾」'],ok:pgn},
   {id:'pbreak',t:'插入分頁符號',steps:['把游標點在「第二段」前面','按「插入」的「分頁符號」','「第二段」會跑到下一頁'],ok:()=>$$('.pb',body).length>=1},
   {id:'pdf',t:'把文件匯出成 PDF',steps:['按「檔案」','選「匯出」','按「建立 PDF/XPS 文件」'],ok:()=>since('export-pdf')}],
  topics:null,custom:null,
  checks:T=>[{t:`打開上次存的「${T}」繼續做`,ok:()=>savedAs2(T)||new RegExp(reEsc(T)).test(W.docName||'')},{t:'插入頁碼',ok:pgn},{t:'插入分頁符號',ok:()=>$$('.pb',body).length>=1},{t:'報告至少有 2 頁',ok:()=>(W.npages||1)>=2},{t:'匯出成 PDF',ok:()=>logHas('export-pdf')}]},
 {id:'s11',ch:'期末',name:'我的小書',kind:'小書',client:'工廠老闆',img:'boss',
  intro:'期末大作品！把這學期學到的本領都用上，做一本自己的小書。這週不用練功，直接接委託。',
  setup:null,drills:[],
  topics:[{key:'family',title:'我的家人',story:'年度展覽要開始了！做一本介紹你家人的小書，至少兩頁。',text:''},
   {key:'animal',title:'我最喜歡的動物',story:'年度展覽要開始了！做一本介紹你最喜歡的動物的小書，至少兩頁。',text:''},
   {key:'dream',title:'我的夢想',story:'年度展覽要開始了！做一本說說你的夢想的小書，至少兩頁。',text:''}],
  custom:'這次你就是老闆！自己決定小書的主題，做一本至少兩頁的小書。',
  checks:T=>[{t:'小書至少有 2 頁',ok:()=>(W.npages||1)>=2},{t:`有一個醒目的書名「${T}」`,ok:()=>{const n=titleNode(T);return n&&pxOf(n)>=29}},{t:'有圖片、圖示或 3D 模型',ok:()=>obj('.wobj.pic,.wobj.icon,.wobj.m3d').length>0},{t:'用到 3 種以上的本領（表格、SmartArt、文字藝術師、項目符號、圖案、頁面框線、頁碼…）',ok:()=>skillCount()>=3},{t:'加上頁碼',ok:pgn}]},
];
function skillCount(){let n=0;if(tables().length)n++;if(obj('.wobj.smart').length)n++;if(obj('.wobj.wordart').length)n++;if($$('ul li,ol li',body).length)n++;if(obj('.wobj.shape').length)n++;if(W.set.pborder||W.set.pcolor||W.set.ptex)n++;if(/pgn/.test((W.set.hdr||'')+(W.set.ftr||'')))n++;if(obj('.wobj.m3d').length)n++;if(obj('.wobj.icon').length)n++;if(obj('.wobj.chart').length)n++;if(obj('.wobj.tbox').length)n++;return n}
window.WQ_SESS=Object.fromEntries(U.map(u=>[u.id,u.name]));W.UNITS=U;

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
#mission.quest .qtabs{display:flex;gap:4px;padding:6px 8px 0;background:#fff7ed}#mission.quest .qtabs button{flex:1;border:0;border-radius:8px 8px 0 0;padding:6px 4px;background:#fde2c8;color:#9a3412;font-size:13px;cursor:pointer}#mission.quest .qtabs button.on{background:#fff;font-weight:700}#mission.quest .qtabs button.lock{color:#a8a29e}
#mission.quest .qintro{padding:8px 12px 2px;font-size:12.5px;color:#57534e;line-height:1.55}#mission.quest .qgo{padding:6px 12px;display:flex;flex-direction:column;gap:4px}#mission.quest .qgo small{color:#78716c}#mission.quest .qgo button,#mission.quest .qf button.pri{border:0;border-radius:8px;padding:8px 10px;background:#ea580c;color:#fff;font-size:13px;cursor:pointer}
#mission.quest .qdrills{list-style:none;margin:4px 0;padding:0 10px}#mission.quest .qdrills>li{border:1px solid #f5f5f4;border-radius:8px;margin:5px 0;padding:6px 8px;cursor:pointer;color:#44403c}#mission.quest .qdrills>li.op{border-color:#fdba74;background:#fffbf5}#mission.quest .qdrills>li.ok{color:#15803d;background:#f0fdf4;border-color:#bbf7d0}
#mission.quest .qdrills .dt{display:flex;gap:6px;align-items:center;font-weight:600;font-size:13px}#mission.quest .qdrills .dn{flex:none;width:20px;height:20px;border-radius:50%;background:#fed7aa;color:#9a3412;display:inline-flex;align-items:center;justify-content:center;font-size:11px}#mission.quest .qdrills li.ok .dn{background:#22c55e;color:#fff}
#mission.quest .qdrills ol{margin:6px 0 2px;padding-left:22px;max-height:none;font-size:12.5px}#mission.quest .qdrills ol li{padding:2px 0}
#mission.quest .qtopics{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 10px}#mission.quest .qtopics button{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid #fed7aa;border-radius:10px;background:#fff;padding:8px 4px;font-size:12.5px;cursor:pointer}#mission.quest .qtopics img{width:44px;height:44px;border-radius:50%;object-fit:cover}
.qplus{width:44px;height:44px;border-radius:50%;background:#fff7ed;border:2px dashed #fdba74;color:#ea580c;font-size:24px;display:inline-flex;align-items:center;justify-content:center;flex:none}
#mission.quest .qunit{padding:6px 10px;border-top:1px dashed #e7e5e4;font-size:12px;color:#78716c;display:flex;flex-wrap:wrap;gap:4px;align-items:center}#mission.quest .qunit select{flex:1;font-size:12px}
#mission.quest.min .qtabs,#mission.quest.min .qbody,#mission.quest.min .qunit{display:none}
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
const ukey=()=>((W.fs&&W.fs.user&&(W.fs.user.cls+'-'+W.fs.user.seat))||'local');
const LS={get:(k,d)=>{try{const v=localStorage.getItem('wq.'+k+'.'+ukey());return v?JSON.parse(v):d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('wq.'+k+'.'+ukey(),JSON.stringify(v))}catch(e){}}};
const SHOW_PASTE=false; // 「貼上客戶的文字」按鈕：先關掉，讓學生自己打字
const online=()=>!!(W.online&&tok()&&!(W.fs&&W.fs.user&&W.fs.user.local));
let teacherCur=null,localUnit=null,qmin=false,draftOpen=false,tab=null,openDrill=null;
const unit=()=>{const id=online()?(teacherCur||'s1').replace(/x$/,''):(localUnit||LS.get('unit','s1'));return U.find(u=>u.id===id)||U[0]};
const drillsDone=u=>(LS.get('drills',{})[u.id]||[]);
const allDrilled=u=>u.drills.every(d=>drillsDone(u).includes(d.id));
function topicList(u){if(u.follow){const f=U.find(x=>x.id===u.follow);return f.topics}return u.topics||[]}
function topicOf(u){const id=u.follow||u.id;const t=LS.get('topic',{})[id];return t||null}
function setTopic(u,t){const id=u.follow||u.id;const all=LS.get('topic',{});all[id]=t;LS.set('topic',all)}
function job(){const u=unit();const tp=topicOf(u);if(!tp)return null;const base=U.find(x=>x.id===(u.follow||u.id));const src=(base.topics||[]).find(x=>x.key===tp.key)||{};
  const T=safeName(tp.title);const story=u.follow?`報告快完成了！打開上次存的「${T}」，加上頁碼和分頁符號，最後匯出成 PDF。`:(src.story||base.custom||'');
  return {id:u.id,title:T,client:src.client||u.client,img:src.img||u.img,story,text:u.follow?'':(src.text||''),checks:[...u.checks(T),fileName2(T)],custom:!src.key}}
const inPractice=()=>W.docName==='練功紙';
let dq=Promise.resolve();const postDrill=(sess,id)=>{dq=dq.then(()=>fetch('/api/town?a=drill',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok()},body:JSON.stringify({sess,id})})).catch(()=>{});return dq};
let lastSt=[];
function markDrill(u,d){const all=LS.get('drills',{});const a=all[u.id]||[];if(a.includes(d.id))return;a.push(d.id);all[u.id]=a;LS.set('drills',all);
  toast(`過關！「${d.t}」${online()?' +3 金幣':''}`,2600);W.emit('drill-done',{sess:u.id,id:d.id});
  if(online())postDrill(u.id,d.id);
  if(allDrilled(u))setTimeout(()=>zask('練功全部過關！',`這週的本領都學會了，現在可以去接「${u.kind}」的委託囉！`,[['去接委託',()=>{tab='job';render()}],['再練一下',null]]),900)}
function startPractice(){const u=unit();const go=()=>{if(typeof u.setup==='function')u.setup();else WordSim.load({b:u.setup||'<p><br></p>'},'練功紙');W.dirty=false;W._practiceAt=Date.now();render();toast('拿到一張練功紙了，照著步驟做做看！')};
  if(W.dirty&&!inPractice()&&txt().trim())zask('拿練功紙','現在的文件還沒存，換成練功紙的話沒存的部分會不見。',[['先存檔',()=>W.save&&W.save()],['直接換',go],['取消',null]]);else go()}
function startJob(u,t){setTopic(u,t);tab='job';const go=()=>{WordSim.load({b:'<p><br></p>'},safeName(t.title));W.dirty=false;render();toast(`接下「${safeName(t.title)}」的委託了，開始做吧！`)};
  if(W.dirty&&!inPractice()&&txt().trim())zask('接新的委託','現在的文件還沒存，開新文件的話沒存的部分會不見。',[['先存檔',()=>W.save&&W.save()],['直接開新的',go],['取消',null]]);else go()}
function pickTopic(){const u=unit();if(u.follow)return;const list=topicList(u);const cur=topicOf(u);
  W.dialog({title:`選一個${u.kind}的題目`,width:window.ZY&&ZY.on()?720:580,ok:null,cancel:'關閉',html:`<div class="zy"><div style="color:#605e5c;margin-bottom:8px">每個題目要做的事都一樣，挑你最想做的主題。也可以自己想一個！</div><div class="qpick">${list.map(t=>`<button data-k="${t.key}" class="${cur&&cur.key===t.key?'on':''}"><img src="${G}${t.img||u.img}.webp" alt=""><span><b>${esc(t.title)}</b><br><small style="color:#78716c">${esc(t.client||u.client)}</small></span></button>`).join('')}<button data-k="__custom" class="${cur&&!cur.key?'on':''}"><span class="qplus">＋</span><span><b>自己想一個主題</b><br><small style="color:#78716c">${esc(u.custom||'')}</small></span></button></div></div>`,
   init:d=>{d.querySelector('.qpick').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;d.close();if(b.dataset.k==='__custom')return customTopic(u);const t=list.find(x=>x.key===b.dataset.k);startJob(u,{key:t.key,title:t.title})}}})}
function customTopic(u){W.dialog({title:'自己想一個主題',width:440,okText:'就是這個',html:`<div class="zy"><p style="margin:0 0 8px">${esc(u.custom||'')}</p><label>題目（也會是檔名）：<input id="qct" maxlength="14" style="width:100%;font-size:16px;padding:6px;margin-top:6px" placeholder="例如：救救小蜜蜂"></label></div>`,
   init:d=>setTimeout(()=>{const i=d.querySelector('#qct');i&&i.focus()},50),
   ok:d=>{const v=safeName(d.querySelector('#qct').value);if(v.length<2){toast('題目至少要兩個字喔！');return false}startJob(u,{key:null,title:v})}})}
function render(){const u=unit();
  // 練功偵測：只在練功紙上檢查
  if(inPractice()){const d0=drillsDone(u);u.drills.forEach(d=>{if(d0.includes(d.id))return;let ok=false;try{ok=!!d.ok()}catch(e){}if(ok)markDrill(u,d)})}
  const done=drillsDone(u);const nd=u.drills.filter(d=>done.includes(d.id)).length;const unlocked=allDrilled(u);
  if(!tab)tab=unlocked?'job':'drill';if(!unlocked)tab='drill';if(!u.drills.length)tab='job';
  const done2=drillsDone(u);const j=job();let stt=[];if(j&&tab==='job'&&!inPractice())stt=j.checks.map(c=>{try{return !!c.ok()}catch(e){return false}});lastSt=stt;
  const head=`<div class="qh"><b>${esc(u.ch)}・${esc(u.name)}</b>${tab==='job'&&j?`<small>${stt.filter(Boolean).length}/${j.checks.length}</small>`:''}<button class="qzy ${window.ZY&&ZY.on()?'':'off'}" title="注音開關">ㄅ</button><button class="qmin" title="${qmin?'展開':'收合'}">${qmin?'▾':'▴'}</button></div>`;
  const tabs=u.drills.length?`<div class="qtabs"><button data-tab="drill" class="${tab==='drill'?'on':''}">練功 ${nd}/${u.drills.length}</button><button data-tab="job" class="${tab==='job'?'on':''} ${unlocked?'':'lock'}">委託${unlocked?'':'（練完才能接）'}</button></div>`:'';
  let main='';
  if(tab==='drill'){const first=u.drills.find(d=>!done2.includes(d.id));const show=openDrill&&u.drills.find(d=>d.id===openDrill&&!done2.includes(d.id))||first;
    main=`<div class="qintro">${esc(u.intro)}</div>${inPractice()?'':`<div class="qgo"><button class="pri" data-q="practice">拿一張練功紙開始練</button><small>練功紙上做到了，系統會自動打勾。</small></div>`}
    <ul class="qdrills">${u.drills.map((d,i)=>{const ok=done2.includes(d.id),op=show&&show.id===d.id;return `<li class="${ok?'ok':''} ${op?'op':''}" data-d="${d.id}"><div class="dt"><span class="dn">${ok?'✔':i+1}</span>${esc(d.t)}</div>${op?`<ol>${d.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`:''}</li>`}).join('')}</ul>
    ${inPractice()?`<div class="qf"><button data-q="practice">重拿一張練功紙</button>${unlocked?'<button class="pri" data-tab="job">去接委託</button>':''}</div>`:''}`}
  else if(!j){main=`<div class="qintro">${esc(u.follow?'先選上次做的報告題目：':'這週的委託有好幾個題目，挑一個你最想做的，也可以自己想一個！')}</div><div class="qtopics">${(topicList(u)).map(t=>`<button data-k="${t.key}"><img src="${G}${t.img||u.img}.webp" alt=""><b>${esc(t.title)}</b></button>`).join('')}${u.follow?'':`<button data-k="__custom"><span class="qplus">＋</span><b>自己想一個</b></button>`}</div>`}
  else{main=`<div class="qc"><img src="${G}${j.img}.webp" alt="${esc(j.client)}"><div class="say"><b>${esc(j.client)}：</b>${esc(j.story)}</div></div>${j.text?`<details class="qdraft"${draftOpen?' open':''}><summary>客戶給的稿子（請自己打進 Word）</summary><div>${j.text.split('\n').map(l=>esc(l)||'&nbsp;').join('<br>')}</div></details>`:j.custom?'<div class="qintro">這是你自己想的題目，內容自己寫！</div>':''}
    ${inPractice()?'<div class="qintro">現在是練功紙。按「開始做委託」開一份新文件。</div>':''}<ol>${j.checks.map((c,i)=>`<li class="${stt[i]?'ok':''}">${esc(c.t)}</li>`).join('')}</ol>
    <div class="qf">${SHOW_PASTE&&j.text?'<button data-q="text">貼上客戶的文字</button>':''}${u.follow?'':'<button data-q="pick">換題目</button>'}${inPractice()?'<button class="pri" data-q="newjob">開始做委託</button>':'<button class="pri" data-q="send">交件</button>'}</div>`}
  const pick=(!online()&&!inPractice())?`<div class="qunit">練習版：<select>${U.map(x=>`<option value="${x.id}" ${x.id===u.id?'selected':''}>${esc(x.ch)}・${esc(x.name)}</option>`).join('')}</select><small>正式平台由老師開放單元</small></div>`:'';
  mel.innerHTML=head+tabs+`<div class="qbody">${main}</div>`+pick;
  mel.classList.toggle('min',qmin);mel.querySelector('.qh').onclick=()=>{qmin=!qmin;render()};
  const dr=mel.querySelector('.qdraft');if(dr){dr.ontoggle=()=>{draftOpen=dr.open};dr.onclick=e=>e.stopPropagation()}
  const zb=mel.querySelector('.qzy');if(zb)zb.onclick=e=>{e.stopPropagation();if(window.ZY){ZY.toggle();render()}};
  mel.querySelectorAll('[data-tab]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.tab==='job'&&!allDrilled(unit())){toast('先把練功關全部過關，才能接委託喔！');return}tab=b.dataset.tab;render()});
  mel.querySelectorAll('.qdrills>li[data-d]').forEach(li=>li.onclick=e=>{e.stopPropagation();openDrill=li.dataset.d;render()});
  mel.querySelectorAll('.qtopics [data-k]').forEach(b=>b.onclick=e=>{e.stopPropagation();const u=unit();if(b.dataset.k==='__custom')return customTopic(u);const t=topicList(u).find(x=>x.key===b.dataset.k);if(u.follow){setTopic(u,{key:t.key,title:t.title});render();toast(`請按「檔案」→「開啟」，打開 D 槽裡的「${safeName(t.title)}」`,4000)}else startJob(u,{key:t.key,title:t.title})});
  const sel=mel.querySelector('.qunit select');if(sel){sel.onclick=e=>e.stopPropagation();sel.onchange=()=>{localUnit=sel.value;LS.set('unit',sel.value);tab=null;openDrill=null;render()}}
  mel.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();({text:pasteText,pick:pickTopic,send:submit,practice:startPractice,newjob:()=>{const u=unit();const t=topicOf(u);if(t&&!u.follow)startJob(u,t);else WordSim.load({b:'<p><br></p>'},'文件'),render()}})[b.dataset.q]()});
  W.missionState=stt}
W.checkMissions=render;
let rT=0;document.addEventListener('wordsim',e=>{if(e.detail&&e.detail.type==='drill-done')return;clearTimeout(rT);rT=setTimeout(render,350)});
function pasteText(){const q=job();if(!q||!q.text)return;const go=()=>{const html=q.text.split('\n').map(l=>`<p>${esc(l)||'<br>'}</p>`).join('');if(!txt().replace(/\s/g,'')){body.innerHTML=html}else body.insertAdjacentHTML('beforeend',html);W.changed('quest-text',q.id);toast('客戶的文字貼好了，開始排版吧！')};
  if(txt().replace(/\s/g,'').length>10)zask('貼上客戶的文字','文件裡已經有字了，要把客戶的文字加在最後面嗎？',[['加在後面',go],['取消',null]]);else go()}

/* ---------- 交件 ---------- */
let h2c=null;const loadH2C=()=>h2c||(h2c=new Promise((ok,no)=>{if(window.html2canvas)return ok();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}));
async function pageImage(i=0,width=600,type='image/webp'){await loadH2C();W.deselect&&W.deselect();const z=W.zoom||1;if(z!==1)W.setZoom(1);await new Promise(r=>setTimeout(r,60));const d=W.dims,gap=W.gap||18;
  const hide=$$('#selbox,#mission,#qtown,.mergebar,#cmtlayer,#lnlayer,#ink');const old=hide.map(e=>e.style.visibility);hide.forEach(e=>e.style.visibility='hidden');
  try{const c=await window.html2canvas(pages,{x:0,y:i*(d.ph+gap),width:d.pw,height:d.ph,scale:width/d.pw,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:document.documentElement.clientWidth});return c.toDataURL(type,.82)}
  finally{hide.forEach((e,k)=>e.style.visibility=old[k]);if(z!==1)W.setZoom(z)}}
W.pageImage=pageImage;
const tok=()=>localStorage.getItem('wq-tok');
const SAY=[['嗯…好像還少了很多東西，可以再幫我加油一下嗎？'],['有做一些了，不過還有幾個地方要麻煩你補上喔！'],['做得不錯！還差一點點就完美了。'],['哇！跟我想的一模一樣，太謝謝你了！']];
async function submit(){const q=job();if(!q)return toast('先選一個委託的題目喔！');if(inPractice())return toast('這是練功紙，不能交件喔！先按「開始做委託」。');
  if(!W.online||!tok()||(W.fs&&W.fs.user&&W.fs.user.local))return toast('這是練習版，登入「Word 小作家」平台後才能交件到印刷工廠。',4000);
  const sv=q.checks.find(c=>c.save);if(sv&&!sv.ok()){zask('交件前先存檔',`要先存到 D 槽自己的資料夾，檔名是「${sv.name}」。<br>存好之後再按一次「交件」。`,[['現在存檔',()=>W.save&&W.save()],['等一下',null]]);return}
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
async function loadTeacherCur(){if(!online())return;try{const r=await fetch('/api/town?a=town',{headers:{Authorization:'Bearer '+tok()}});const j=await r.json();const was=teacherCur;teacherCur=j.cur||null;if(was!==teacherCur){tab=null;openDrill=null}
  const sd=(j.me&&j.me.drills)||{};const all=LS.get('drills',{});for(const k in sd)all[k]=[...new Set([...(all[k]||[]),...sd[k]])];LS.set('drills',all);
  for(const k in all){const add=(all[k]||[]).filter(id=>!(sd[k]||[]).includes(id));add.forEach(id=>postDrill(k,id))}}catch(e){}render()}
const _ss=W.startSession;W.startSession=function(){_ss.apply(this,arguments);tb.style.display=W.online?'':'none';tab=null;render();loadTeacherCur()};
setInterval(()=>{if(online()&&document.visibilityState==='visible')loadTeacherCur()},60000);
tb.style.display='none';
render();
})();
