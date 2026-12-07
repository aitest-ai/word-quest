/* 注音字型：ㄅ注音芫荽（BpmfIansui，SIL OFL 1.1）。
   標上 class="zy" 的區塊會用注音字型顯示；破音字依下面的詞表換成正確讀音（字型內建 ss01–ss05）。
   讀音依教育部《重編國語辭典修訂本》，「一」「不」照辭典標本調。 */
(()=>{
const T={"兔子":[[1,"ss01"]],"帽子":[[1,"ss01"]],"房子":[[1,"ss01"]],"骰子":[[1,"ss01"]],"格子":[[1,"ss01"]],"盒子":[[1,"ss01"]],"孩子":[[1,"ss01"]],"句子":[[1,"ss01"]],"例子":[[1,"ss01"]],"樣子":[[1,"ss01"]],"桌子":[[1,"ss01"]],"椅子":[[1,"ss01"]],"鼻子":[[1,"ss01"]],"日子":[[1,"ss01"]],"著作":[[0,"ss01"]],"好處":[[1,"ss01"]],"出處":[[1,"ss01"]],"到處":[[1,"ss01"]],"社長":[[1,"ss01"]],"館長":[[1,"ss01"]],"校長":[[1,"ss01"]],"班長":[[1,"ss01"]],"長得":[[0,"ss01"],[1,"ss01"]],"成長":[[1,"ss01"]],"長腳":[[0,"ss01"]],"長大":[[0,"ss01"]],"長出":[[0,"ss01"]],"做得":[[1,"ss01"]],"計得":[[1,"ss01"]],"記得":[[1,"ss01"]],"覺得":[[1,"ss01"]],"變得":[[1,"ss01"]],"寫得":[[1,"ss01"]],"排得":[[1,"ss01"]],"印得":[[1,"ss01"]],"看得":[[1,"ss01"]],"弄得":[[1,"ss01"]],"放得":[[1,"ss01"]],"三行":[[1,"ss01"]],"兩行":[[1,"ss01"]],"一行":[[1,"ss01"]],"首行":[[1,"ss01"]],"行距":[[0,"ss01"]],"行高":[[0,"ss01"]],"每行":[[1,"ss01"]],"換行":[[1,"ss01"]],"行數":[[0,"ss01"]],"銀行":[[1,"ss01"]],"郵差":[[1,"ss01"]],"空格":[[0,"ss01"]],"空地":[[0,"ss01"]],"空白":[[0,"ss01"]],"空行":[[0,"ss01"],[1,"ss01"]],"空出":[[0,"ss01"]],"了解":[[0,"ss01"]],"擁有":[[0,"ss01"]],"更新":[[0,"ss01"]],"變更":[[1,"ss01"]],"更改":[[0,"ss01"]],"更換":[[0,"ss01"]],"目的":[[1,"ss02"]],"部分":[[1,"ss01"]],"重新":[[0,"ss01"]],"重複":[[0,"ss01"]],"重做":[[0,"ss01"]],"重來":[[0,"ss01"]],"重疊":[[0,"ss01"]],"樂器":[[0,"ss01"]],"音樂":[[1,"ss01"]],"會轉":[[1,"ss01"]],"轉動":[[0,"ss01"]],"旋轉":[[1,"ss01"]],"轉圈":[[0,"ss01"]],"便宜":[[0,"ss01"]],"種樹":[[0,"ss01"]],"種植":[[0,"ss01"]],"教你":[[0,"ss01"]],"教大家":[[0,"ss01"]],"數一數":[[0,"ss01"],[2,"ss01"]],"挑選":[[0,"ss01"]],"挑一":[[0,"ss01"]],"睡著":[[1,"ss03"]],"找著":[[1,"ss03"]],"著急":[[0,"ss03"]],"著火":[[0,"ss03"]],"顯著":[[1,"ss01"]],"相同":[[0,"ss01"]],"互相":[[1,"ss01"]],"相關":[[0,"ss01"]],"相信":[[0,"ss01"]],"相反":[[0,"ss01"]],"相似":[[0,"ss01"]],"媽媽":[[1,"ss01"]],"爸爸":[[1,"ss01"]],"寶寶":[[1,"ss01"]],"哥哥":[[1,"ss01"]],"弟弟":[[1,"ss01"]],"妹妹":[[1,"ss01"]],"奶奶":[[1,"ss01"]],"稿子":[[1,"ss01"]],"影子":[[1,"ss01"]],"杯子":[[1,"ss01"]],"筷子":[[1,"ss01"]],"袋子":[[1,"ss01"]],"箱子":[[1,"ss01"]],"裙子":[[1,"ss01"]],"褲子":[[1,"ss01"]],"鞋子":[[1,"ss01"]],"葉子":[[1,"ss01"]],"肚子":[[1,"ss01"]],"本子":[[1,"ss01"]],"位子":[[1,"ss01"]],"嗓子":[[1,"ss01"]]};
const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
const st=document.createElement('style');
st.textContent=`@font-face{font-family:"BpmfIansui";src:url("${base}fonts/bpmf-iansui.woff2") format("woff2");font-display:swap}
html.zy-on .zy,html.zy-on .zy *:not(svg):not(svg *){font-family:"BpmfIansui","Microsoft JhengHei","PingFang TC",sans-serif!important}
html.zy-on .zy{line-height:1.55}
.zs[data-ss="ss01"]{font-feature-settings:"ss01"}.zs[data-ss="ss02"]{font-feature-settings:"ss02"}.zs[data-ss="ss03"]{font-feature-settings:"ss03"}.zs[data-ss="ss04"]{font-feature-settings:"ss04"}.zs[data-ss="ss05"]{font-feature-settings:"ss05"}`;
document.head.appendChild(st);
const words=Object.keys(T).sort((a,b)=>b.length-a.length);
const re=words.length?new RegExp(words.join('|'),'g'):null;
function fixText(n){const s=n.nodeValue;if(!re||!s)return;re.lastIndex=0;if(!re.test(s))return;re.lastIndex=0;
  const fr=document.createDocumentFragment();let last=0,m;
  while((m=re.exec(s))){const w=m[0],set=new Map(T[w]);fr.append(s.slice(last,m.index));
    for(let i=0;i<w.length;i++){if(set.has(i)){const sp=document.createElement('span');sp.className='zs';sp.dataset.ss=set.get(i);sp.textContent=w[i];fr.append(sp)}else fr.append(w[i])}
    last=m.index+w.length}
  fr.append(s.slice(last));n.replaceWith(fr)}
function walk(root){if(!root)return;const it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('.zs,script,style,textarea,[contenteditable]'))return 2;return p.closest('.zy')?1:2}});
  const list=[];while(it.nextNode())list.push(it.currentNode);list.forEach(fixText)}
const on=()=>{try{return localStorage.getItem('wq-zy')!=='0'}catch(e){return true}};
function setOn(v){try{localStorage.setItem('wq-zy',v?'1':'0')}catch(e){}document.documentElement.classList.toggle('zy-on',v);document.dispatchEvent(new CustomEvent('zy-change',{detail:v}))}
document.documentElement.classList.toggle('zy-on',on());
let q=new Set(),t=0;
const mo=new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData')q.add(m.target.parentElement);else m.addedNodes.forEach(n=>q.add(n.nodeType===3?n.parentElement:n))});if(!t)t=requestAnimationFrame(()=>{t=0;const a=[...q];q.clear();a.forEach(e=>{if(e&&e.isConnected&&(e.closest&&e.closest('.zy')||e.querySelector&&e.querySelector('.zy')))walk(e)})})});
const start=()=>{walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
if(document.body)start();else addEventListener('DOMContentLoaded',start);
window.ZY={on,setOn,toggle:()=>setOn(!on()),walk};
})();
