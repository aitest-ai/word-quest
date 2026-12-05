/* Word 2021 模擬器 — SVG 素材庫接上：插入圖示（可換色）、頁面框線花邊、圖案與頁面材質 */
(function(){
const {$,$$,esc}=W;const C=W.C,D=W.D,toast=(...a)=>W.toast(...a);const L=window.WLIB_DATA;if(!L)return;
const {B,G}=W.RB;
document.head.insertAdjacentHTML('beforeend',`<style>
.icodlg .grid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:6px;align-content:start;padding:2px}
.icodlg .card{border:2px solid #e1dfdd;background:#fff;padding:6px 2px 4px;text-align:center;font-size:11.5px;cursor:pointer;position:relative;color:#323130}.icodlg .card:hover{border-color:#c7e0f4}.icodlg .card.on{border-color:#185abd;background:#f0f6ff}
.icodlg .card svg{width:48px;height:48px;display:block;margin:0 auto 3px;color:#323130}.icodlg .card .ck{position:absolute;right:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#185abd;color:#fff;font-size:11px;line-height:16px;display:none}.icodlg .card.on .ck{display:block}
.texgrid{display:grid;grid-template-columns:repeat(4,38px);gap:4px;padding:4px 0}.texgrid button{width:38px;height:38px;border:1px solid #c8c6c4;background-size:38px 38px}.texgrid button:hover{outline:2px solid #f29436}
.bartpv{display:flex;gap:2px;height:30px;align-items:center;margin-left:8px}
</style>`);
const icoSVG=(it,color,size=400)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="${size}" height="${size}" style="color:${color}" color="${color}">${it.s.replace(/currentColor/g,color)}</svg>`;
const icoSrc=(it,color)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icoSVG(it,color));
const icoById=id=>L.icons.find(x=>x.id===id);
W.iconSrc=(id,color)=>{const it=icoById(id);return it?icoSrc(it,color):''};
/* ---------- 插入圖示 ---------- */
function iconDlg(){const cats=[...new Set(L.icons.map(x=>x.c))];let cat='all';const picked=new Set();
  W.dialog({title:'插入圖示',width:760,okText:'插入',html:`<div style="margin-bottom:8px"><input type="text" id="icq" placeholder="搜尋圖示，例如：貓、愛心、學校" style="width:100%;height:28px"></div><div class="stockdlg icodlg"><div class="cats"><button data-c="all">全部</button>${cats.map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="grid" id="icg"></div></div><div style="color:#605e5c;font-size:12px;margin-top:6px">點一下選取（可以選很多個），按兩下直接插入。插入後可以在「圖形格式 > 圖形填滿」換顏色。</div>`,
   init:d=>{const g=$('#icg',d),q=$('#icq',d);const draw=()=>{$$('.cats button',d).forEach(b=>b.classList.toggle('on',b.dataset.c===cat));const kw=q.value.trim();let it=L.icons;if(kw)it=it.filter(x=>x.n.includes(kw)||x.c.includes(kw)||x.id.includes(kw.toLowerCase()));else if(cat!=='all')it=it.filter(x=>x.c===cat);g.innerHTML=it.map(x=>`<div class="card${picked.has(x.id)?' on':''}" data-id="${x.id}"><svg viewBox="0 0 96 96">${x.s}</svg>${esc(x.n)}<span class="ck">✓</span></div>`).join('')||`<div style="color:#888;padding:20px">找不到「${esc(kw)}」的圖示。</div>`};
    $('.cats',d).onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;q.value='';draw();g.scrollTop=0};q.oninput=draw;
    g.onclick=e=>{const c=e.target.closest('.card');if(!c)return;const k=c.dataset.id;picked.has(k)?(picked.delete(k),c.classList.remove('on')):(picked.add(k),c.classList.add('on'))};
    g.ondblclick=e=>{const c=e.target.closest('.card');if(!c)return;picked.clear();picked.add(c.dataset.id);d.querySelector('.ok').click()};draw();setTimeout(()=>q.focus(),50)},
   ok:()=>{if(!picked.size){toast('請先點選一個圖示。');return false}const sz=picked.size>1?72:96;[...picked].forEach(id=>{const it=icoById(id);const el=W.makePic(icoSrc(it,'#000000'),sz,sz);el.classList.add('icon');el.dataset.icon=id;el.dataset.color='#000000';el.dataset.alt=it.n;el.querySelector('img').alt=it.n;W.insertInline(el)});W.showTab('icofmt');W.emit('insert-icon',picked.size)}})}
C.icons=iconDlg;W.iconDlg=iconDlg;
W.addCtxTab('icofmt','圖形格式',G('圖形樣式',B('icofill','圖形<br>填滿','colorL',1)+B('icostyle','快速<br>樣式','colorL',1))+G('協助工具',B('alttext','替代<br>文字','commentL'))+G('排列',B('wrap','文繞圖','wrapL',1)),()=>W.selObj&&W.selObj.classList.contains('icon'));
const needIco=()=>{const o=W.selObj;if(!o||!o.classList.contains('icon')){toast('請先點選一個圖示。');return null}return o};
function recolor(o,c){const src=W.iconSrc(o.dataset.icon,c);if(!src)return;o.dataset.color=c;o.querySelector('img').src=src;W.changed('icon-color',c)}
W.recolorIcon=recolor;
D.icofill=a=>W.pop(a,W.palette(c=>{const o=needIco();if(o&&c!=='none')recolor(o,c)},{}));C.icofill=()=>D.icofill($('[data-drop="icofill"]'));
D.icostyle=a=>W.menu(a,[['#000000','黑色'],['#4472C4','藍色'],['#ED7D31','橙色'],['#70AD47','綠色'],['#FFC000','金色'],['#C00000','紅色'],['#7030A0','紫色'],['#A5A5A5','灰色']].map(([c,n])=>({html:`<span style="display:inline-flex;align-items:center;gap:8px"><i style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${c}"></i>填滿 - ${n}</span>`,run:()=>{const o=needIco();if(o)recolor(o,c)}})));
/* ---------- 頁面框線花邊 ---------- */
const bById=id=>L.borders.find(x=>x.id===id);
W.artOptions=()=>`<optgroup label="基本"><option value="star">★ 星星</option><option value="heart">♥ 愛心</option><option value="dot">● 圓點</option><option value="flower">✿ 小花</option><option value="apple">● 蘋果</option></optgroup><optgroup label="更多花邊">${L.borders.map(b=>`<option value="${b.id}">${esc(b.n)}${b.mono?'（可換色）':''}</option>`).join('')}</optgroup>`;
const _art=W.artBorder;W.artBorder=function(k,color){const b=bById(k);if(!b)return _art(k);const col=b.mono?(color||'#000000'):'#000';const inner=b.s.replace(/currentColor/g,col);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" color="${col}">${[0,30,60].map(x=>[0,30,60].map(y=>(x===30&&y===30)?'':`<svg x="${x+2}" y="${y+2}" width="26" height="26" viewBox="0 0 24 24">${inner}</svg>`).join('')).join('')}</svg>`;return 'data:image/svg+xml,'+encodeURIComponent(svg)};
/* 框線對話方塊裡加上花邊預覽 */
document.addEventListener('change',e=>{if(e.target.id!=='bartv')return;let pv=document.getElementById('bartpv');if(!pv){pv=document.createElement('span');pv.id='bartpv';pv.className='bartpv';e.target.after(pv)}const k=e.target.value;const b=bById(k);pv.innerHTML=b?Array(5).fill(`<svg viewBox="0 0 24 24" width="24" height="24" style="color:${($('#bcol')||{}).value||'#000'}">${b.s}</svg>`).join(''):''});
/* ---------- 材質 ---------- */
const tById=id=>L.textures.find(x=>x.id===id);
const texURL=(t,px=64)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${px}" height="${px}">${t.s}</svg>`);
W.texPicker=kind=>`<div class="msep" style="margin:4px -8px"></div><div style="font-weight:700;color:#444;padding:2px 0">材質(T)</div><div class="texgrid">${L.textures.map(t=>`<button title="${esc(t.n)}" onclick="W.pickTex('${kind}','${t.id}')" style="background-image:url(&quot;${texURL(t,38)}&quot;)"></button>`).join('')}</div>`;
function applyTex(o){const sv=o.querySelector('svg');if(!sv)return;const old=sv.querySelector('defs.tex');if(old)old.remove();if(!o.dataset.tex){sv.querySelectorAll('[data-fill1]').forEach(s=>{s.setAttribute('fill',s.dataset.fill1);delete s.dataset.fill1});return}const t=tById(o.dataset.tex);if(!t)return;const id='t'+Math.random().toString(36).slice(2,8);const ns='http://www.w3.org/2000/svg';const defs=document.createElementNS(ns,'defs');defs.setAttribute('class','tex');defs.innerHTML=`<pattern id="${id}" patternUnits="userSpaceOnUse" width="48" height="48"><image href="${texURL(t,48)}" width="48" height="48"/></pattern>`;sv.prepend(defs);sv.querySelectorAll('path,rect,ellipse,polygon,circle').forEach(s=>{if(s.closest('defs'))return;const f=s.getAttribute('fill');if(f&&f!=='none'){if(!s.dataset.fill1)s.dataset.fill1=/^url/.test(f)?(s.dataset.fill0||'#4472c4'):f;s.setAttribute('fill',`url(#${id})`)}})}
function applyPageTex(){let st=document.getElementById('ptex');if(!st){st=document.createElement('style');st.id='ptex';document.head.appendChild(st)}const t=W.set.ptex&&tById(W.set.ptex);st.textContent=t?`#pages .sheet{background:url("${texURL(t,96)}") 0 0/96px 96px!important}`:''}
W.pickTex=(kind,id)=>{W.closePop();if(kind==='page'){W.set.ptex=id;W.set.pgrad=null;const pg=document.getElementById('pgrad');if(pg)pg.textContent='';applyPageTex();W.changed('page-texture',id);return}const o=W.selObj;if(!o||!o.classList.contains('shape'))return toast('請先點選一個圖案。');delete o.dataset.grad;o.dataset.tex=id;if(!o.dataset.fill||o.dataset.fill==='none')o.dataset.fill='#cccccc';W.drawShape(o);applyTex(o);W.changed('shape-texture',id)};
const _sfill=D.sfill;D.sfill=a=>{const p=_sfill(a);const pal=p&&(p.querySelector('.pal')||p);if(pal&&pal.insertAdjacentHTML){pal.insertAdjacentHTML('beforeend',W.texPicker('shape'))}
  pal&&pal.addEventListener('click',e=>{if(e.target.closest('.texgrid'))return;const sw=e.target.closest('[data-c],.sw,.mi');const o=W.selObj;if(sw&&o&&o.dataset.tex&&!e.target.closest('.texgrid')){delete o.dataset.tex;setTimeout(()=>{W.drawShape(o);W.changed('shape-texture-off')},0)}},true);return p};
document.addEventListener('wordsim',e=>{const t=e.detail.type;if(t==='page-color'&&W.set.ptex){W.set.ptex=null}if(t==='page-fill-effect'&&W.set.pgrad)W.set.ptex=null;if(['load','undo','redo','page-color','page-fill-effect'].includes(t))applyPageTex();if(['load','undo','redo'].includes(t))$$('.wobj.shape[data-tex]',W.pages).forEach(applyTex)});
const texObs=new MutationObserver(ms=>{const set=new Set();ms.forEach(m=>{const o=m.target.closest&&m.target.closest('.wobj.shape[data-tex]');if(o&&!(m.target.closest&&m.target.closest('defs')))set.add(o)});set.forEach(o=>{if(!o.querySelector('svg defs.tex'))applyTex(o)})});texObs.observe(W.pages,{childList:true,subtree:true});
})();
