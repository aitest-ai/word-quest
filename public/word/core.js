/* Word 2021 模擬器 — 文件引擎：選取、格式套用、分頁、頁面、物件、表格、復原 */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const CM=37.7953;
const W=window.W={$,$$,CM,zoom:1,gap:18,npages:0,sel:null,lastEdit:null,selObj:null,log:[]};
const pages=$('#pages'),body=$('#body'),flayer=$('#flayer'),blayer=$('#blayer'),selbox=$('#selbox');
Object.assign(W,{pages,body,flayer,blayer,selbox});
W.SIZES={A4:[210,297,'A4','21 公分 x 29.7 公分'],B5:[182,257,'B5 (JIS)','18.2 公分 x 25.7 公分'],A5:[148,210,'A5','14.8 公分 x 21 公分'],Letter:[215.9,279.4,'Letter','21.59 公分 x 27.94 公分'],A3:[297,420,'A3','29.7 公分 x 42 公分']};
W.MARGINS={normal:['一般',2.54,2.54,3.18,3.18],narrow:['窄',1.27,1.27,1.27,1.27],moderate:['中等',2.54,2.54,1.91,1.91],wide:['寬',2.54,2.54,5.08,5.08],mirrored:['對稱',2.54,2.54,3.18,2.54]};
W.set={size:'A4',orient:'portrait',margin:'normal',mt:2.54,mb:2.54,ml:3.18,mr:3.18,hdr:'',ftr:'',wm:null,pcolor:'',pborder:null};
W.emit=function(type,detail){W.log.push({t:Date.now(),type,detail});if(W.log.length>500)W.log.shift();document.dispatchEvent(new CustomEvent('wordsim',{detail:{type,detail}}))};

/* ---------- 頁面尺寸 ---------- */
W.pageDims=function(){const s=W.set,z=W.SIZES[s.size]||W.SIZES.A4;let w=z[0]/10*CM,h=z[1]/10*CM;if(s.orient==='landscape')[w,h]=[h,w];return {pw:Math.round(w),ph:Math.round(h),mt:Math.round(s.mt*CM),mb:Math.round(s.mb*CM),ml:Math.round(s.ml*CM),mr:Math.round(s.mr*CM)}};
W.applyPage=function(){const d=W.pageDims();for(const k of ['pw','ph','mt','mb','ml','mr'])pages.style.setProperty('--'+k,d[k]+'px');W.dims=d;W.npages=0;W.paginate();W.renderRuler&&W.renderRuler()};

/* ---------- 紙張（頁首、頁尾、浮水印、框線） ---------- */
function pbStyle(b){if(!b)return '';if(b.art){return `border:${b.w||18}px solid transparent;border-image:url('${W.artBorder(b.art,b.color)}') 30 round;`}
  const st={solid:'solid',dashed:'dashed',dotted:'dotted',double:'double'}[b.style]||'solid';return `border:${b.style==='double'?Math.max(3,b.w*2):b.w}px ${st} ${b.color||'#000'};${b.shadow?'box-shadow:5px 5px 0 #888':''}`}
W.artBorder=function(k){const m={star:'<path d="M15 3l3.5 7.5 8 .9-6 5.4 1.7 8L15 20.8 7.8 24.8l1.7-8-6-5.4 8-.9z" fill="%23ffc000"/>',heart:'<path d="M15 26C6 19 3 15 3 10.5 3 7 5.5 4.5 8.8 4.5c2.6 0 4.6 1.6 6.2 4 1.6-2.4 3.6-4 6.2-4C24.5 4.5 27 7 27 10.5 27 15 24 19 15 26z" fill="%23e8467c"/>',dot:'<circle cx="15" cy="15" r="9" fill="%2370ad47"/>',flower:'<g fill="%23ed7d31"><circle cx="15" cy="7" r="5"/><circle cx="23" cy="15" r="5"/><circle cx="15" cy="23" r="5"/><circle cx="7" cy="15" r="5"/></g><circle cx="15" cy="15" r="4" fill="%23ffc000"/>',apple:'<path d="M15 9c-3-3-10-2-10 6 0 6 4 12 7 12 1.5 0 2-1 3-1s1.5 1 3 1c3 0 7-6 7-12 0-8-7-9-10-6z" fill="%23d13438"/><path d="M15 9c0-3 1-5 4-6" stroke="%23107c10" stroke-width="2" fill="none"/>'}[k]||'';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90"><defs><g id="u">${m.replace(/%23/g,'#')}</g></defs>${[0,30,60].map(x=>[0,30,60].map(y=>(x===30&&y===30)?'':`<use href="#u" x="${x}" y="${y}"/>`).join('')).join('')}</svg>`;return 'data:image/svg+xml,'+encodeURIComponent(svg)};
function fillHF(html,i,n){const pf=W.pgFmt||(x=>x);const st=(W.set.pgStart||1)-1;return (html||'').replace(/<span class="pgn"[^>]*>.*?<\/span>/g,`<span class="pgn" contenteditable="false">${pf(i+1+st)}</span>`).replace(/<span class="pgt"[^>]*>.*?<\/span>/g,`<span class="pgt" contenteditable="false">${n}</span>`)}
W.renderSheets=function(n){n=n||W.npages||1;W.npages=n;$$('.sheet',pages).forEach(e=>e.remove());const d=W.dims,s=W.set,step=d.ph+W.gap;const frag=document.createDocumentFragment();
  for(let i=0;i<n;i++){const e=document.createElement('div');e.className='sheet'+(document.body.classList.contains('gridl')?' grid':'');e.style.top=(i*step)+'px';if(s.pcolor)e.style.background=s.pcolor;
    let h='';if(s.pborder)h+=`<div class="pbd"></div>`;
    if(s.wm){const wm=s.wm;h+=`<div class="wm" style="color:${wm.color||'#c0c0c0'};opacity:${wm.semi===false?1:.55};font-size:${wm.size||96}px;font-family:${wm.font||'Microsoft JhengHei'}"><span style="transform:rotate(${wm.diag===false?0:-45}deg)">${esc(wm.text)}</span></div>`}
    const hk=W.hfKey?W.hfKey('hdr',i):'hdr',fk=W.hfKey?W.hfKey('ftr',i):'ftr';h+=`<div class="hdr" data-i="${i}">${fillHF(s[hk],i,n)}</div><div class="ftr" data-i="${i}">${fillHF(s[fk],i,n)}</div><div class="hftag" style="top:${d.mt-18}px">頁首</div><div class="hftag" style="bottom:${d.mb-18}px">頁尾</div>`;
    e.innerHTML=h;if(s.pborder)e.querySelector('.pbd').style.cssText=pbStyle(s.pborder);frag.appendChild(e)}
  pages.insertBefore(frag,pages.firstChild);if(W.hfEditing)W.enterHF(W.hfEditing.kind,W.hfEditing.i,true)};
const esc=W.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- 分頁 ---------- */
let pagTimer=0;
W.paginate=function(){cancelAnimationFrame(pagTimer);pagTimer=requestAnimationFrame(doPaginate)};
function doPaginate(){const d=W.dims;if(!d)return;const step=d.ph+W.gap,ct=d.mt,cb=d.ph-d.mb,avail=cb-ct;const kids=[...body.children];
  for(const k of kids){k.style.removeProperty('--push');if(k.classList.contains('pb'))k.style.removeProperty('--pbh')}
  if(document.body.classList.contains('web')){body.style.minHeight='';return}
  for(const k of kids){let top=k.offsetTop;const h=k.offsetHeight;const p=Math.max(0,Math.floor(top/step)),base=p*step;
    if(k.classList.contains('pb')){const nx=(p+1)*step+ct;k.style.setProperty('--pbh',Math.max(6,nx-top)+'px');continue}
    let target=-1;
    if(top<base+ct-1)target=base+ct;
    else if(top>=base+cb)target=(p+1)*step+ct;
    else if(top+h>base+cb+1&&h<=avail)target=(p+1)*step+ct;
    if(target>0){let push=target-top;k.style.setProperty('--push',push+'px');let t2=k.offsetTop;if(t2<target){push+=target-t2;k.style.setProperty('--push',push+'px')}}}
  let bottom=0;const last=kids[kids.length-1];if(last)bottom=last.offsetTop+Math.max(1,last.offsetHeight);
  for(const o of [...flayer.children,...blayer.children])bottom=Math.max(bottom,Math.min(o.offsetTop,o.offsetTop+o.offsetHeight-40));
  const n=Math.max(1,Math.floor((bottom-1)/step)+1);body.style.minHeight=(n*step-W.gap)+'px';pages.style.height=(n*step-W.gap)+'px';
  if(n!==W.npages)W.renderSheets(n);W.updateStatus&&W.updateStatus()}
W.pageOfY=y=>{const d=W.dims;return Math.max(0,Math.floor(y/(d.ph+W.gap)))};

/* ---------- 選取範圍 ---------- */
W.editableOf=function(n){if(!n)return null;const e=n.nodeType===3?n.parentNode:n;if(!e||!e.closest)return null;return e.closest('.stext,.hdr,.ftr')||(body.contains(e)?body:null)};
document.addEventListener('selectionchange',()=>{const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);const ed=W.editableOf(r.commonAncestorContainer);if(!ed)return;W.sel=r.cloneRange();W.lastEdit=ed;W.uiSoon&&W.uiSoon()});
W.restore=function(){let ed=W.lastEdit;if(!ed||!ed.isConnected)ed=body;if(document.activeElement!==ed)ed.focus({preventScroll:true});const s=getSelection();if(W.sel&&W.sel.startContainer.isConnected&&ed.contains(W.sel.startContainer)){s.removeAllRanges();s.addRange(W.sel)}else if(!s.rangeCount||!ed.contains(s.anchorNode)){const r=document.createRange();r.selectNodeContents(ed.lastElementChild||ed);r.collapse(false);s.removeAllRanges();s.addRange(r);W.sel=r.cloneRange()}return s};
W.setSel=function(r){const s=getSelection();s.removeAllRanges();s.addRange(r);W.sel=r.cloneRange()};
W.textNodes=function(r,skipObj=true){let sc=r.startContainer,so=r.startOffset,ec=r.endContainer,eo=r.endOffset;
  if(ec.nodeType===3&&eo>0&&eo<ec.length)ec.splitText(eo);
  if(sc.nodeType===3&&so>0&&so<sc.length){const n=sc.splitText(so);if(ec===sc){ec=n;eo=n.length}sc=n;so=0}
  r.setStart(sc,so);r.setEnd(ec,eo);let root=r.commonAncestorContainer;if(root.nodeType===3)root=root.parentNode;
  const ed=W.editableOf(root);const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const res=[];let n;
  while(n=tw.nextNode()){if(!n.length||!r.intersectsNode(n))continue;if(n===r.endContainer&&r.endOffset===0)continue;if(n===r.startContainer&&r.startOffset>=n.length)continue;if(skipObj&&ed===body&&n.parentNode.closest('.wobj,.toc'))continue;if(!n.nodeValue.replace(/​/g,'').length&&res.length)continue;res.push(n)}
  if(res.length){r.setStart(res[0],0);const l=res[res.length-1];r.setEnd(l,l.length)}return res};
W.styleText=function(fn){const s=W.restore();if(!s.rangeCount)return [];const r=s.getRangeAt(0);
  if(r.collapsed){const sp=document.createElement('span');sp.textContent='​';fn(sp);r.insertNode(sp);const nr=document.createRange();nr.setStart(sp.firstChild,1);nr.collapse(true);W.setSel(nr);return [sp]}
  const nodes=W.textNodes(r);const out=[];
  for(const t of nodes){const p=t.parentNode;let sp;if(p.nodeName==='SPAN'&&p.childNodes.length===1&&!p.className)sp=p;else{sp=document.createElement('span');p.insertBefore(sp,t);sp.appendChild(t)}fn(sp);out.push(sp)}
  if(out.length){const nr=document.createRange();nr.setStart(out[0].firstChild,0);const l=out[out.length-1].firstChild;nr.setEnd(l,l.length);W.setSel(nr)}return out};
W.syncSel=function(){const s=getSelection();if(s.rangeCount){const r=s.getRangeAt(0);const ed=W.editableOf(r.commonAncestorContainer);if(ed){W.sel=r.cloneRange();W.lastEdit=ed}}};
W.blocks=function(){W.syncSel();const ed=(W.lastEdit&&W.lastEdit.isConnected)?W.lastEdit:body;const r=W.sel;if(!r)return [];
  let list=$$('p,h1,h2,h3,h4,h5,h6,li,td,th',ed).filter(b=>r.intersectsNode(b)&&!b.querySelector('p,h1,h2,h3,h4,li,table')&&(ed!==body||!b.closest('.wobj,.toc')));
  if(!list.length){const n=r.startContainer;const e=(n.nodeType===3?n.parentNode:n);const b=e.closest&&e.closest('p,h1,h2,h3,h4,h5,h6,li,td,th');if(b&&ed.contains(b))list=[b];else if(ed!==body)list=[ed]}
  return list};
W.curEl=function(){W.syncSel();const r=W.sel;if(!r)return body;let n=r.startContainer;if(n.nodeType===3)return n.parentNode;if(n.childNodes[r.startOffset]&&n.childNodes[r.startOffset].nodeType===1&&!r.collapsed)return n.childNodes[r.startOffset];return n};
W.keepSel=function(fn){const r=W.sel;const t=r?[r.startContainer,r.startOffset,r.endContainer,r.endOffset]:null;const out=fn();if(t&&t[0].isConnected&&t[2].isConnected){try{const n=document.createRange();n.setStart(t[0],t[1]);n.setEnd(t[2],t[3]);W.setSel(n)}catch(e){}}return out};
W.retag=function(b,tag){if(b.tagName===tag)return b;const nb=document.createElement(tag);nb.style.cssText=b.style.cssText;b.before(nb);while(b.firstChild)nb.appendChild(b.firstChild);b.remove();return nb};
W.exec=function(cmd,val){W.restore();document.execCommand('styleWithCSS',false,true);const ok=document.execCommand(cmd,false,val);W.changed(cmd);return ok};
W.normalize=function(){if(!body.firstChild||!body.innerHTML.replace(/<br>|​/g,'').trim()){if(!body.querySelector('p,h1,h2,h3,ul,ol,table,.wobj,.pb'))body.innerHTML='<p><br></p>'}
  let wrap=null;for(const n of [...body.childNodes]){const inl=n.nodeType===3?n.nodeValue.trim()!=='':(n.nodeType===1&&/^(SPAN|B|I|U|STRONG|EM|FONT|A|SUB|SUP|S|STRIKE|BR|IMG|RUBY)$/.test(n.nodeName))||(n.nodeType===1&&n.classList.contains('wobj')&&n.dataset.wrap!=='front'&&n.dataset.wrap!=='behind');
    if(inl){if(!wrap){wrap=document.createElement('p');body.insertBefore(wrap,n)}wrap.appendChild(n)}else{if(n.nodeType===3&&!n.nodeValue.trim())n.remove();wrap=null}}
  for(const o of $$(':scope>.wobj',body)){if(o.dataset.wrap==='front'||o.dataset.wrap==='behind'){(o.dataset.wrap==='behind'?blayer:flayer).appendChild(o);continue}const nx=o.nextElementSibling;if(nx&&/^(P|H\d)$/.test(nx.tagName))nx.prepend(o);else{const p=document.createElement('p');o.before(p);p.appendChild(o)}}
  for(const p of $$(':scope>p,:scope>h1,:scope>h2,:scope>h3',body)){if(!p.firstChild)p.innerHTML='<br>'}
  for(const p of $$(':scope>p',body)){if(p.querySelector(':scope>ol,:scope>ul,:scope>table')){const s=getSelection();const a=s.anchorNode,o=s.anchorOffset;p.replaceWith(...p.childNodes);try{if(a&&a.isConnected){const r=document.createRange();r.setStart(a,o);r.collapse(true);W.setSel(r)}}catch(e){}}}
  for(const d of $$(':scope>div:not(.wobj):not(.pb):not(.cols):not(.toc)',body)){const p=document.createElement('p');p.innerHTML=d.innerHTML;p.style.cssText=d.style.cssText;d.replaceWith(p)}
  for(const f of $$('font',body)){const s=document.createElement('span');if(f.face)s.style.fontFamily=f.face;if(f.color)s.style.color=f.color;s.innerHTML=f.innerHTML;f.replaceWith(s)}
  for(const s of $$('span',body)){if(/xxx-large/.test(s.style.fontSize)&&W.pendingSize)s.style.fontSize=W.pendingSize+'pt'}};
W.cleanZW=function(){const a=getSelection().anchorNode;for(const s of $$('span',body)){if(s.textContent==='​'&&!s.contains(a)&&s.childElementCount===0)s.remove()}};

/* ---------- 復原／取消復原 ---------- */
const hist=[];let hi=-1,typT=0;
W.cleanHTML=h=>h.replace(/\s*--push:\s*[^;"]*;?/g,'').replace(/\s*--pbh:\s*[^;"]*;?/g,'').replace(/ style="\s*"/g,'').replace(/ class="(\s*)"/g,'');
function snap(){return JSON.stringify({b:W.cleanHTML(body.innerHTML),f:flayer.innerHTML,k:blayer.innerHTML,s:W.set})}
function caretOff(){const s=getSelection();if(!s.rangeCount||!body.contains(s.anchorNode))return -1;const r=document.createRange();r.setStart(body,0);try{r.setEnd(s.anchorNode,s.anchorOffset)}catch(e){return -1}return r.toString().length}
function setCaretOff(o){if(o<0)return;const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let n,c=0;while(n=tw.nextNode()){if(c+n.length>=o){const r=document.createRange();r.setStart(n,o-c);r.collapse(true);W.setSel(r);return}c+=n.length}}
W.commit=function(force){clearTimeout(typT);typT=0;const s=snap();if(hi>=0&&hist[hi].s===s&&!force)return;hist.splice(hi+1);hist.push({s,c:caretOff()});if(hist.length>200)hist.shift();hi=hist.length-1;W.dirty=true;W.autosave&&W.autosave()};
W.typing=function(){clearTimeout(typT);typT=setTimeout(()=>W.commit(),600)};
function restoreSnap(h){const o=JSON.parse(h.s);body.innerHTML=o.b;flayer.innerHTML=o.f;blayer.innerHTML=o.k;W.set=o.s;W.deselect();W.applyPage();body.focus({preventScroll:true});setCaretOff(h.c);W.uiSoon&&W.uiSoon()}
W.undo=function(){if(typT){W.commit()}if(hi>0){hi--;restoreSnap(hist[hi]);W.emit('undo')}};
W.redo=function(){if(hi<hist.length-1){hi++;restoreSnap(hist[hi]);W.emit('redo')}};
W.resetHistory=function(){hist.length=0;hi=-1;W.commit(true);W.dirty=false};
W.changed=function(what,detail){W.normalize();W.paginate();W.commit();W.emit(what||'change',detail);W.uiSoon&&W.uiSoon()};

/* ---------- 浮動與內嵌物件 ---------- */
const SHAPES=W.SHAPES={
 line:['線條','M0 0L100 100',1],arrowline:['箭號','M0 0L100 100',2],
 rect:['矩形','M0 0H100V100H0Z'],round:['圓角矩形','M15 0H85Q100 0 100 15V85Q100 100 85 100H15Q0 100 0 85V15Q0 0 15 0Z'],
 oval:['橢圓','M0 50A50 50 0 1 0 100 50A50 50 0 1 0 0 50Z'],tri:['等腰三角形','M50 0L100 100H0Z'],rtri:['直角三角形','M0 0L100 100H0Z'],
 para:['平行四邊形','M22 0H100L78 100H0Z'],trap:['梯形','M22 0H78L100 100H0Z'],diamond:['菱形','M50 0L100 50L50 100L0 50Z'],
 pent:['五邊形','M50 0L100 38L81 100H19L0 38Z'],hex:['六邊形','M25 0H75L100 50L75 100H25L0 50Z'],oct:['八邊形','M30 0H70L100 30V70L70 100H30L0 70V30Z'],
 heart:['愛心','M50 25C50 25 45 2 25 2C7 2 0 17 0 30C0 58 42 80 50 100C58 80 100 58 100 30C100 17 93 2 75 2C55 2 50 25 50 25Z'],
 bolt:['閃電','M38 0L72 30L57 37L90 72L42 50L56 43L12 16L28 11Z'],moon:['月亮','M75 2A50 50 0 1 0 75 98A42 50 0 1 1 75 2Z'],
 cloud:['雲朵','M25 88C6 88 0 66 15 58C5 40 25 25 38 32C42 12 70 10 76 28C92 22 100 40 92 52C104 64 95 88 78 88Z'],
 rarrow:['向右箭號','M0 28H60V5L100 50L60 95V72H0Z'],larrow:['向左箭號','M100 28H40V5L0 50L40 95V72H100Z'],uarrow:['向上箭號','M28 100V40H5L50 0L95 40H72V100Z'],darrow:['向下箭號','M28 0V60H5L50 100L95 60H72V0Z'],lrarrow:['左右雙向箭號','M0 50L25 12V33H75V12L100 50L75 88V67H25V88Z'],
 star4:['四角星形','M50 0L62 38L100 50L62 62L50 100L38 62L0 50L38 38Z'],star5:['五角星形','M50 0L61 36H98L68 58L79 94L50 72L21 94L32 58L2 36H39Z'],star6:['六角星形','M50 0L63 25H93L78 50L93 75H63L50 100L37 75H7L22 50L7 25H37Z'],
 burst:['爆炸','M50 0L58 28L85 10L72 38L100 45L75 58L92 85L62 72L55 100L45 75L18 92L30 65L0 55L25 42L8 15L38 28Z'],
 wedge:['矩形圖說文字','M0 0H100V70H45L20 100L28 70H0Z'],ocall:['橢圓形圖說文字','M50 0C78 0 100 15 100 35C100 55 78 70 50 70C45 70 40 70 35 69L15 98L22 65C8 60 0 48 0 35C0 15 22 0 50 0Z'],
 term:['流程圖: 結束點','M22 0H78A22 50 0 0 1 78 100H22A22 50 0 0 1 22 0Z'],
};
W.SHAPE_GROUPS=[['線條',['line','arrowline']],['矩形',['rect','round']],['基本圖案',['oval','tri','rtri','para','trap','diamond','pent','hex','oct','heart','bolt','moon','cloud']],['箭號圖案',['rarrow','larrow','uarrow','darrow','lrarrow']],['流程圖',['rect','diamond','term','para']],['星星及綵帶',['star4','star5','star6','burst']],['圖說文字',['wedge','ocall']]];
W.shapeSVG=function(k,fill,line,lw,size){const s=SHAPES[k];if(!s)return '';const isLine=s[2];const f=isLine?'none':fill;const mk=s[2]===2?'marker-end="url(#ah)"':'';
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" ${size?`width="${size}" height="${size}"`:''}>${s[2]===2?`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${line}"/></marker></defs>`:''}<path d="${s[1]}" fill="${f}" stroke="${line}" stroke-width="${lw}" vector-effect="non-scaling-stroke" stroke-linejoin="round" ${mk}/></svg>`};
W.drawShape=function(el){const d=el.dataset;const v=el.querySelector('svg');const svg=W.shapeSVG(d.kind,d.fill==='none'?'none':d.fill,d.line==='none'?'none':d.line,d.line==='none'?0:(+d.lw||1.33));if(v)v.outerHTML=svg;else el.insertAdjacentHTML('afterbegin',svg);
  const tx=el.querySelector('.stext');if(tx&&d.shadow==='1')el.querySelector('svg').style.filter='drop-shadow(3px 4px 3px rgba(0,0,0,.4))'};
W.makeShape=function(kind,w,h,opt={}){const el=document.createElement('div');el.className='wobj shape'+(opt.cls?' '+opt.cls:'');el.contentEditable='false';
  Object.assign(el.dataset,{kind,fill:opt.fill||'#4472c4',line:opt.line||'#2f528f',lw:opt.lw||'1.33',wrap:opt.wrap||'front'});el.style.width=w+'px';el.style.height=h+'px';
  if(!SHAPES[kind][2]){const t=document.createElement('div');t.className='stext';t.contentEditable='true';t.innerHTML=opt.text||'';if(opt.tstyle)t.style.cssText=opt.tstyle;el.appendChild(t)}
  W.drawShape(el);return el};
W.makePic=function(src,w,h){const el=document.createElement('div');el.className='wobj pic';el.contentEditable='false';el.dataset.wrap='inline';el.style.width=w+'px';el.style.height=h+'px';el.innerHTML=`<img src="${src}" alt="">`;return el};
W.relRect=function(el){const pr=pages.getBoundingClientRect(),r=el.getBoundingClientRect(),z=W.zoom;return {x:(r.left-pr.left)/z,y:(r.top-pr.top)/z,w:r.width/z,h:r.height/z}};
W.caretPoint=function(){const s=getSelection();let x=W.dims.ml,y=W.dims.mt;if(s.rangeCount&&body.contains(s.anchorNode)){const r=s.getRangeAt(0).cloneRange();r.collapse(true);let rc=r.getClientRects()[0];if(!rc){const e=(s.anchorNode.nodeType===3?s.anchorNode.parentNode:s.anchorNode);rc=e.getBoundingClientRect()}const pr=pages.getBoundingClientRect();x=(rc.left-pr.left)/W.zoom;y=(rc.top-pr.top)/W.zoom}return {x,y}};
W.insertFloating=function(el,x,y){el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px';(el.dataset.wrap==='behind'?blayer:flayer).appendChild(el);W.changed('insert-object',el.dataset.kind||'pic');W.selectObj(el)};
W.insertInline=function(el){if(W.lastEdit!==body){W.lastEdit=body;W.sel=null}const s=W.restore();let r=s.getRangeAt(0);if(r.startContainer===body){const b=body.children[Math.min(r.startOffset,body.children.length-1)]||body.firstElementChild;r=document.createRange();r.setStart(b.matches('p,h1,h2,h3')?b:(b.querySelector('p,td,li')||b),0);r.collapse(true)}r.deleteContents();r.insertNode(el);const nr=document.createRange();nr.setStartAfter(el);nr.collapse(true);W.setSel(nr);W.changed('insert-object',el.classList.contains('pic')?'pic':el.dataset.kind);W.selectObj(el)};
W.setWrap=function(el,mode){if(!el)return;const old=el.dataset.wrap;if(old===mode)return;const rr=W.relRect(el);const floating=m=>m==='front'||m==='behind';
  el.style.left='';el.style.top='';el.classList.remove('fr');
  if(floating(mode)){el.dataset.wrap=mode;(mode==='behind'?blayer:flayer).appendChild(el);el.style.left=Math.round(rr.x)+'px';el.style.top=Math.round(rr.y)+'px'}
  else{el.dataset.wrap=mode;if(floating(old)){const blk=W.blockAtY(rr.y);if(blk)blk.insertBefore(el,blk.firstChild);else{const p=document.createElement('p');p.appendChild(el);body.appendChild(p)}}}
  W.changed('wrap',mode);W.selectObj(el)};
W.blockAtY=function(y){let best=null;for(const b of body.children){if(b.classList.contains('pb'))continue;if(b.offsetTop<=y+4)best=b;else break}return best&&best.matches('p,h1,h2,h3')?best:(best&&best.querySelector('p,li,td'))||null};
W.selectObj=function(el){W.selObj=el;if(!el){selbox.style.display='none';W.uiSoon&&W.uiSoon();return}W.updateSelBox();W.uiSoon&&W.uiSoon();W.emit('select-object')};
W.deselect=function(){if(W.selObj){W.selObj=null;selbox.style.display='none';W.uiSoon&&W.uiSoon()}};
W.updateSelBox=function(){const el=W.selObj;if(!el||!el.isConnected){selbox.style.display='none';W.selObj=null;return}const r={x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight};
  const rr=W.relRect(el);const rot=parseFloat((el.style.transform.match(/rotate\((-?[\d.]+)deg/)||[])[1]||0);
  // 以未旋轉的尺寸畫框，再旋轉
  const cx=rr.x+rr.w/2,cy=rr.y+rr.h/2;Object.assign(selbox.style,{display:'block',left:(cx-r.w/2)+'px',top:(cy-r.h/2)+'px',width:r.w+'px',height:r.h+'px',transform:`rotate(${rot}deg)`})};
selbox.innerHTML=['nw','n','ne','e','se','s','sw','w'].map(k=>`<div class="h" data-h="${k}" style="cursor:${k}-resize;left:${k.includes('w')?0:k.includes('e')?100:50}%;top:${k.includes('n')?0:k.includes('s')?100:50}%"></div>`).join('')+`<div class="rot" title="旋轉"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M13 8a5 5 0 1 1-2-4" fill="none" stroke="#444" stroke-width="1.4"/><path d="M12 1v4H8" fill="none" stroke="#444" stroke-width="1.4"/></svg></div><button class="lopt" title="版面配置選項">${ic('lopt')}</button>`;
let drag=null;
selbox.addEventListener('pointerdown',e=>{const el=W.selObj;if(!el)return;const h=e.target.closest('.h'),ro=e.target.closest('.rot');if(e.target.closest('.lopt')){e.preventDefault();W.layoutMenu&&W.layoutMenu(e.target.closest('.lopt'));return}
  if(!h&&!ro)return;e.preventDefault();e.stopPropagation();selbox.setPointerCapture(e.pointerId);
  const rr=W.relRect(el);drag={mode:h?'resize':'rotate',h:h&&h.dataset.h,sx:e.clientX,sy:e.clientY,w:el.offsetWidth,h0:el.offsetHeight,l:parseFloat(el.style.left)||0,t:parseFloat(el.style.top)||0,cx:rr.x+rr.w/2,cy:rr.y+rr.h/2,ratio:el.offsetWidth/el.offsetHeight}});
selbox.addEventListener('pointermove',e=>{if(!drag)return;const el=W.selObj,z=W.zoom,dx=(e.clientX-drag.sx)/z,dy=(e.clientY-drag.sy)/z;
  if(drag.mode==='rotate'){const pr=pages.getBoundingClientRect();const mx=(e.clientX-pr.left)/z,my=(e.clientY-pr.top)/z;let a=Math.atan2(mx-drag.cx,-(my-drag.cy))*180/Math.PI;if(e.shiftKey)a=Math.round(a/15)*15;W.setRot(el,Math.round(a));W.updateSelBox();return}
  let w=drag.w,h=drag.h0,l=drag.l,t=drag.t;const k=drag.h;if(k.includes('e'))w=drag.w+dx;if(k.includes('w')){w=drag.w-dx;l=drag.l+dx}if(k.includes('s'))h=drag.h0+dy;if(k.includes('n')){h=drag.h0-dy;t=drag.t+dy}
  if(k.length===2&&(el.classList.contains('pic')||el.classList.contains('m3d')||e.shiftKey)){h=w/drag.ratio;if(k.includes('n'))t=drag.t+(drag.h0-h)}
  w=Math.max(8,w);h=Math.max(8,h);el.style.width=Math.round(w)+'px';el.style.height=Math.round(h)+'px';if(el.dataset.wrap==='front'||el.dataset.wrap==='behind'){el.style.left=Math.round(l)+'px';el.style.top=Math.round(t)+'px'}W.updateSelBox()});
selbox.addEventListener('pointerup',()=>{if(drag){drag=null;W.changed('resize-object')}});
W.setRot=function(el,a){let tf=el.style.transform.replace(/rotate\([^)]*\)/,'').trim();el.style.transform=(a?`rotate(${a}deg) `:'')+tf};
W.getRot=el=>parseFloat((el.style.transform.match(/rotate\((-?[\d.]+)deg/)||[])[1]||0);
let mv=null;
function objDown(e){const el=e.target.closest('.wobj');if(!el)return;const tx=e.target.closest('.stext');
  if(el.classList.contains('m3d')&&W.m3dPan&&W.m3dPanStart){W.m3dPanStart(e,el);return}
  if(W.selObj===el&&tx){return}// 已選取：點文字就是編輯
  if(tx&&e.detail>=2){W.selectObj(el);return}
  e.preventDefault();if(document.activeElement&&document.activeElement.blur&&document.activeElement!==body)document.activeElement.blur();W.selectObj(el);
  if(el.dataset.wrap==='front'||el.dataset.wrap==='behind'){mv={el,sx:e.clientX,sy:e.clientY,l:parseFloat(el.style.left)||0,t:parseFloat(el.style.top)||0,moved:false};window.addEventListener('pointermove',objMove);window.addEventListener('pointerup',objUp,{once:true})}}
function objMove(e){if(!mv)return;const dx=(e.clientX-mv.sx)/W.zoom,dy=(e.clientY-mv.sy)/W.zoom;if(Math.abs(dx)+Math.abs(dy)>2)mv.moved=true;mv.el.style.left=Math.round(mv.l+dx)+'px';mv.el.style.top=Math.round(mv.t+dy)+'px';W.updateSelBox()}
function objUp(){window.removeEventListener('pointermove',objMove);if(mv&&mv.moved)W.changed('move-object');mv=null}
pages.addEventListener('pointerdown',e=>{if(document.body.classList.contains('drawing')||document.body.classList.contains('erasing')||e.target.closest('#ink'))return;if(e.target.closest('.wobj'))return objDown(e);if(e.target.closest('#selbox'))return;if(W.selObj)W.deselect()},true);
W.removeObj=function(){const el=W.selObj;if(!el)return;W.deselect();el.remove();W.changed('delete-object')};

/* ---------- 表格 ---------- */
W.cellOf=n=>{if(!n)return null;const e=n.nodeType===3?n.parentNode:n;return e&&e.closest?e.closest('#body td,#body th'):null};
W.grid=function(t){const g=[];[...t.rows].forEach((tr,ri)=>{g[ri]=g[ri]||[];let ci=0;for(const c of tr.cells){while(g[ri][ci])ci++;for(let a=0;a<c.rowSpan;a++)for(let b=0;b<c.colSpan;b++)(g[ri+a]=g[ri+a]||[])[ci+b]=c;ci+=c.colSpan}});return g};
W.cellPos=function(g,c){for(let r=0;r<g.length;r++)for(let k=0;k<(g[r]||[]).length;k++)if(g[r][k]===c)return [r,k];return [0,0]};
W.makeTable=function(rows,cols){const w=(100/cols).toFixed(3);let h=`<table class="wt t-grid"><colgroup>${('<col style="width:'+w+'%">').repeat(cols)}</colgroup><tbody>`;for(let r=0;r<rows;r++)h+='<tr>'+'<td><br></td>'.repeat(cols)+'</tr>';return h+'</tbody></table>'};
W.ncols=t=>Math.max(...W.grid(t).map(r=>r.length));
W.fixCols=function(t){const n=W.ncols(t);let cg=t.querySelector('colgroup');if(!cg){cg=document.createElement('colgroup');t.prepend(cg)}let cs=[...cg.children];while(cs.length<n){const c=document.createElement('col');cg.appendChild(c);cs.push(c)}while(cs.length>n)cs.pop().remove();
  let tot=cs.reduce((a,c)=>a+(parseFloat(c.style.width)||0),0);if(cs.some(c=>!parseFloat(c.style.width))||tot<95||tot>105){cs.forEach(c=>c.style.width=(100/n).toFixed(3)+'%')}};
W.tableSel=[];
W.selCells=function(){W.tableSel=W.tableSel.filter(c=>c.isConnected);if(W.tableSel.length)return W.tableSel;const c=W.cellOf(W.sel&&W.sel.startContainer);return c&&c.isConnected&&c.closest('table')?[c]:[]};
W.clearCellSel=function(){$$('td.csel,th.csel',body).forEach(c=>c.classList.remove('csel'));W.tableSel=[]};
let cdrag=null,colRz=null;
body.addEventListener('pointerdown',e=>{const c=e.target.closest('td,th');
  if(c&&colRz){e.preventDefault();colRz.active=true;colRz.sx=e.clientX;body.setPointerCapture(e.pointerId);return}
  W.clearCellSel();if(c&&e.button===0)cdrag={a:c,t:c.closest('table')}});
body.addEventListener('pointermove',e=>{if(colRz&&colRz.active){const cs=[...colRz.t.querySelector('colgroup').children];const tw=colRz.t.offsetWidth;const d=(e.clientX-colRz.sx)/W.zoom/tw*100;const a=colRz.w0+d,b=colRz.w1-d;if(a>3&&b>3){cs[colRz.i].style.width=a+'%';cs[colRz.i+1].style.width=b+'%'}return}
  if(cdrag&&e.buttons===1){const c=e.target.closest&&e.target.closest('td,th');if(c&&c!==cdrag.a&&c.closest('table')===cdrag.t){const g=W.grid(cdrag.t);const [r1,c1]=W.cellPos(g,cdrag.a),[r2,c2]=W.cellPos(g,c);const set=new Set();for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)for(let k=Math.min(c1,c2);k<=Math.max(c1,c2);k++)g[r][k]&&set.add(g[r][k]);$$('td.csel',body).forEach(x=>x.classList.remove('csel'));W.tableSel=[...set];W.tableSel.forEach(x=>x.classList.add('csel'));getSelection().removeAllRanges();W.uiSoon&&W.uiSoon()}return}
  const c=e.target.closest&&e.target.closest('td,th');if(!c){if(colRz){colRz=null;body.style.cursor=''}return}const r=c.getBoundingClientRect();const t=c.closest('table');
  if(Math.abs(e.clientX-r.right)<4){const g=W.grid(t);const [,k]=W.cellPos(g,c);const i=k+c.colSpan-1;W.fixCols(t);const cs=[...t.querySelector('colgroup').children];if(i<cs.length-1){colRz={t,i,w0:parseFloat(cs[i].style.width),w1:parseFloat(cs[i+1].style.width)};body.style.cursor='col-resize';return}}
  if(colRz&&!colRz.active){colRz=null;body.style.cursor=''}});
body.addEventListener('pointerup',()=>{if(colRz&&colRz.active){colRz=null;body.style.cursor='';W.changed('col-resize')}cdrag=null});
W.tableOp=function(op,arg){const cells=W.selCells();const c=cells[0];if(!c)return W.toast('請先把游標放在表格裡。');const t=c.closest('table');const g=W.grid(t);const [r,k]=W.cellPos(g,c);const nc=W.ncols(t);
  const newRow=()=>{const tr=document.createElement('tr');for(let i=0;i<nc;i++)tr.insertAdjacentHTML('beforeend','<td><br></td>');return tr};
  if(op==='rowAbove')t.rows[r].before(newRow());
  else if(op==='rowBelow'){const rr=Math.max(...cells.map(x=>W.cellPos(g,x)[0]+x.rowSpan-1));t.rows[rr].after(newRow())}
  else if(op==='colLeft'||op==='colRight'){const ci=op==='colLeft'?k:k+c.colSpan-1;[...t.rows].forEach((tr,ri)=>{const cell=g[ri][ci];if(!cell)return;const [cr,cc]=W.cellPos(g,cell);if(cr!==ri&&cell.rowSpan>1)return;const td=document.createElement('td');td.innerHTML='<br>';if(op==='colLeft'){if(cc===ci)cell.before(td);else cell.colSpan++}else{if(cc+cell.colSpan-1===ci)cell.after(td);else cell.colSpan++}});const cg=t.querySelector('colgroup');if(cg){const col=document.createElement('col');cg.insertBefore(col,op==='colLeft'?cg.children[ci]:cg.children[ci+1]||null);[...cg.children].forEach(x=>x.style.width='')}W.fixCols(t)}
  else if(op==='delRow'){const rs=new Set(cells.map(x=>x.parentNode));rs.forEach(tr=>tr.remove());if(!t.rows.length)t.remove()}
  else if(op==='delCol'){const cols=new Set();cells.forEach(x=>{const [,cc]=W.cellPos(g,x);for(let i=0;i<x.colSpan;i++)cols.add(cc+i)});[...cols].sort((a,b)=>b-a).forEach(ci=>{const seen=new Set();g.forEach(row=>{const cell=row[ci];if(!cell||seen.has(cell))return;seen.add(cell);if(cell.colSpan>1)cell.colSpan--;else cell.remove()})});const cg=t.querySelector('colgroup');if(cg)cg.innerHTML='';[...t.rows].forEach(tr=>{if(!tr.cells.length)tr.remove()});if(!t.rows.length||!t.rows[0].cells.length)t.remove();else W.fixCols(t)}
  else if(op==='delTable')t.remove();
  else if(op==='merge'){if(cells.length<2)return W.toast('請先拖曳選取兩個以上的儲存格，再按「合併儲存格」。');const ps=cells.map(x=>{const [a,b]=W.cellPos(g,x);return [a,b,a+x.rowSpan-1,b+x.colSpan-1]});const r0=Math.min(...ps.map(p=>p[0])),c0=Math.min(...ps.map(p=>p[1])),r1=Math.max(...ps.map(p=>p[2])),c1=Math.max(...ps.map(p=>p[3]));
    for(let a=r0;a<=r1;a++)for(let b=c0;b<=c1;b++)if(!cells.includes(g[a][b]))return W.toast('選取的範圍要是方方正正的長方形才能合併喔。');
    const first=g[r0][c0];const txt=cells.filter(x=>x!==first).map(x=>x.innerHTML.replace(/^<br>$/,'')).filter(Boolean);if(txt.length)first.innerHTML=(first.innerHTML==='<br>'?'':first.innerHTML+'<br>')+txt.join('<br>');cells.forEach(x=>{if(x!==first)x.remove()});first.colSpan=c1-c0+1;first.rowSpan=r1-r0+1;[...t.rows].forEach(tr=>{if(!tr.cells.length)tr.remove()});W.clearCellSel()}
  else if(op==='split'){const n=arg||2;if(c.colSpan>1||c.rowSpan>1){const cs=c.colSpan,rs=c.rowSpan;c.colSpan=1;c.rowSpan=1;for(let a=0;a<rs;a++){const tr=t.rows[r+a];for(let b=(a?0:1);b<cs;b++){const td=document.createElement('td');td.innerHTML='<br>';const ref=[...tr.cells].find(x=>W.cellPos(g,x)[1]>k);tr.insertBefore(td,ref||null)}}}
    else{for(let i=1;i<n;i++)c.insertAdjacentHTML('afterend','<td><br></td>');const seen=new Set([c]);g.forEach((row,ri)=>{const cell=row[k];if(!cell||seen.has(cell))return;seen.add(cell);cell.colSpan+=n-1});const cg=t.querySelector('colgroup');if(cg){const col=cg.children[k];const w=parseFloat(col.style.width)||10;col.style.width=(w/n)+'%';for(let i=1;i<n;i++)col.insertAdjacentHTML('afterend',`<col style="width:${w/n}%">`)}}W.fixCols(t)}
  else if(op==='distCols'){const cg=t.querySelector('colgroup');W.fixCols(t);[...cg.children].forEach(x=>x.style.width=(100/nc).toFixed(3)+'%')}
  else if(op==='distRows'){const h=Math.max(...[...t.rows].map(x=>x.offsetHeight));[...t.rows].forEach(x=>x.style.height=(h/W.zoom/1.333).toFixed(1)+'pt')}
  else if(op==='align'){const [hz,vt]=arg;cells.forEach(x=>{x.style.textAlign=hz;x.style.verticalAlign=vt})}
  else if(op==='shade'){cells.forEach(x=>x.style.background=arg==='none'?'':arg)}
  else if(op==='selRow'){W.clearCellSel();W.tableSel=[...t.rows[r].cells];W.tableSel.forEach(x=>x.classList.add('csel'));getSelection().removeAllRanges();W.uiSoon();return}
  else if(op==='selCol'){W.clearCellSel();const s=new Set();g.forEach(row=>row[k]&&s.add(row[k]));W.tableSel=[...s];W.tableSel.forEach(x=>x.classList.add('csel'));getSelection().removeAllRanges();W.uiSoon();return}
  else if(op==='selTable'){W.clearCellSel();W.tableSel=$$('td,th',t);W.tableSel.forEach(x=>x.classList.add('csel'));getSelection().removeAllRanges();W.uiSoon();return}
  if(t.isConnected&&!W.tableSel.length&&!W.cellOf(getSelection().anchorNode)){const tc=(c.isConnected?c:t.querySelector('td,th'));if(tc){body.focus({preventScroll:true});const r=document.createRange();r.selectNodeContents(tc);r.collapse(false);W.setSel(r)}}
  W.changed('table-'+op)};

/* ---------- 尋找 ---------- */
W.findRanges=function(q,opt={}){if(!q)return [];const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);const map=[];let txt='',n;while(n=tw.nextNode()){if(n.parentNode.closest('.wobj'))continue;map.push([n,txt.length]);txt+=n.nodeValue}
  const hay=opt.case?txt:txt.toLowerCase(),nd=opt.case?q:q.toLowerCase();const out=[];let i=0;
  const loc=p=>{let lo=0,hi=map.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(map[m][1]<=p)lo=m;else hi=m-1}return [map[lo][0],p-map[lo][1]]};
  while((i=hay.indexOf(nd,i))>=0){const [a,ao]=loc(i);const [b,bo]=loc(i+nd.length-1);const r=document.createRange();r.setStart(a,ao);r.setEnd(b,bo+1);out.push(r);i+=nd.length}return out};
W.markFind=function(rs){try{if(window.CSS&&CSS.highlights){CSS.highlights.delete('wfind');if(rs&&rs.length)CSS.highlights.set('wfind',new Highlight(...rs))}}catch(e){}};

/* ---------- 字數 ---------- */
W.stats=function(){const t=(body.innerText||'').replace(/​/g,'');const cjk=(t.match(/[㐀-鿿豈-﫿　-〿！-｠￠-￦]/g)||[]).length;const rest=t.replace(/[㐀-鿿豈-﫿　-〿！-｠￠-￦]/g,' ');const words=(rest.match(/[^\s]+/g)||[]).length;
  const paras=$$('p,h1,h2,h3,li',body).filter(p=>p.textContent.replace(/​/g,'').trim()).length;return {words:cjk+words,cjk,latin:words,chars:t.replace(/\s/g,'').length,charsSp:t.replace(/\n/g,'').length,paras,pages:W.npages,lines:Math.max(1,Math.round((body.scrollHeight)/21))}};
})();
