/* Word 2021 模擬器 — 3D 模型（插入 → 3D 模型）
   用 three.js 把模型畫成圖片放進文件；拖曳中間的 3D 旋轉鈕可以轉動，也能套用「3D 模型檢視」、移動瀏覽與縮放。
   內建的「圖庫 3D 模型」都是用 three.js 基本形狀組成的類 3D 模型。要加新模型：W3D.add(id, 名稱, 分類, THREE => Group)。 */
(function(){
const {$,$$,esc}=W;
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const LOADERS={glb:'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js',obj:'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/OBJLoader.js'};
const css=`
#selbox .r3d{display:none;position:absolute;left:50%;top:50%;width:36px;height:36px;margin:-18px 0 0 -18px;pointer-events:auto;cursor:grab;place-items:center;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 1px 4px rgba(0,0,0,.35)}
#selbox.is3d .r3d{display:grid}#selbox.is3d.pan .r3d{display:none}
#selbox .zm{display:none;position:absolute;right:-34px;top:50%;margin-top:-15px;width:26px;height:30px;pointer-events:auto;cursor:ns-resize;place-items:center;background:#fff;border:1px solid #8a8886;border-radius:3px}
#selbox.is3d.pan .zm{display:grid}
#selbox.is3d.pan{outline:2px dashed #2b7cd3;outline-offset:2px}
body.m3dpan .wobj.m3d{cursor:move}
.m3dgal{display:flex;gap:12px;height:430px}
.m3dgal .cats{width:150px;flex:none;display:flex;flex-direction:column;gap:2px;overflow-y:auto}
.m3dgal .cats button{text-align:left;padding:8px 10px;border-left:3px solid transparent}
.m3dgal .cats button.on{background:#edebe9;border-left-color:#185abd;font-weight:700}
.m3dgal .grid{flex:1;display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;overflow:auto;align-content:start;padding:2px}
.m3dgal .card{border:2px solid #e1dfdd;background:#fff;padding:6px;text-align:center;font-size:12px;cursor:default}
.m3dgal .card:hover{border-color:#a6c8f0}.m3dgal .card.on{border-color:#185abd;background:#f0f6ff}
.m3dgal .card .th{height:110px;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#fff,#eef2f7)}
.m3dgal .card img{max-width:110px;max-height:110px}
.wobj.m3d img{pointer-events:none}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- 載入 three.js ---------- */
const loadScript=src=>new Promise((ok,no)=>{if([...document.scripts].some(s=>s.src===src))return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('3D 工具載入失敗，請確認網路。'));document.head.appendChild(s)});
let threeP=null;const ensure=()=>threeP||(threeP=loadScript(THREE_URL).then(()=>window.THREE));

/* ---------- 模型庫 ---------- */
const W3D=window.W3D,LIB=W3D.lib;const {mat,rbox,lathe,tube,capsule,mk,D}=W3D;

/* ---------- 共用的畫圖器 ---------- */
let R=null,scene=null,cam=null,pivot=null;const cache=new Map();
async function setup(){const T=await ensure();if(R)return T;R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.physicallyCorrectLights=false;scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,.1,100);
  scene.add(new T.HemisphereLight(0xfffaf0,0x6f7f99,.75));const d=new T.DirectionalLight(0xfff4e0,1.15);d.position.set(3,6,5);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-2.2,right:2.2,top:2.2,bottom:-2.2,near:.5,far:20});d.shadow.radius=4;d.shadow.bias=-.0015;d.shadow.normalBias=.02;scene.add(d);const d2=new T.DirectionalLight(0xcfe0ff,.45);d2.position.set(-4,2,-3);scene.add(d2);const d3=new T.DirectionalLight(0xffffff,.35);d3.position.set(0,3,-6);scene.add(d3);pivot=new T.Group();scene.add(pivot);return T}
function normalize(T,obj,lib){const wrap=new T.Group();wrap.add(obj);const box=new T.Box3().setFromObject(obj);const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3());obj.position.sub(c);const rr=s.length()/2;const k=Math.min(2/Math.max(s.x,s.y,s.z,1e-6),1.3/Math.max(rr,1e-6));wrap.scale.setScalar(k);
  const seen=new Set();obj.traverse(m=>{if(!m.isMesh)return;m.castShadow=true;m.receiveShadow=true;const ms=Array.isArray(m.material)?m.material:[m.material];ms.forEach(x=>{if(!x||seen.has(x))return;seen.add(x);if(lib){if(x.color)x.color.convertSRGBToLinear();if(x.emissive)x.emissive.convertSRGBToLinear()}if(x.map)x.map.encoding=T.sRGBEncoding;x.needsUpdate=true})});
  const r=Math.max(s.x,s.z)*.75;const pl=new T.Mesh(new T.CircleGeometry(r,40),new T.ShadowMaterial({opacity:.18}));pl.rotation.x=-Math.PI/2;pl.position.y=-s.y/2+.002;pl.receiveShadow=true;pl.userData.ground=true;wrap.add(pl);return wrap}
const b64ab=d=>{const s=atob(d.split(',')[1]);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
async function getModel(o){const key=o.dataset.model==='upload'?'up:'+o.dataset.src.length+':'+o.dataset.src.slice(-40):o.dataset.model;if(cache.has(key))return cache.get(key);const T=await setup();let obj;
  if(o.dataset.model==='upload'){const src=o.dataset.src,ty=o.dataset.ftype;if(ty==='obj'){await loadScript(LOADERS.obj);obj=new T.OBJLoader().parse(atob(src.split(',')[1]));obj.traverse(m=>{if(m.isMesh&&(!m.material||m.material.type==='MeshPhongMaterial'))m.material=mat(T,'#b0b8c4',{flatShading:false})})}
    else{await loadScript(LOADERS.glb);obj=await new Promise((ok,no)=>new T.GLTFLoader().parse(b64ab(src),'',g=>ok(g.scene),e=>no(new Error('這個 3D 檔案打不開。'))))}}
  else{const m=LIB.find(x=>x.id===o.dataset.model);if(!m)throw new Error('找不到這個 3D 模型');obj=m.build(T)}
  const w=normalize(T,obj,o.dataset.model!=='upload');cache.set(key,w);return w}
async function snapshot(o,w,h){const T=await setup();const model=await getModel(o);const ds=o.dataset;w=Math.max(16,Math.round(w));h=Math.max(16,Math.round(h));const k=Math.min(2,1400/Math.max(w,h));R.setSize(w*k,h*k,false);
  pivot.clear?pivot.clear():pivot.children.slice().forEach(c=>pivot.remove(c));pivot.add(model);pivot.rotation.set((+ds.rx||0)*D,(+ds.ry||0)*D,0,'XYZ');model.position.set(+ds.px||0,+ds.py||0,0);
  const z=+ds.zoom||1;cam.aspect=w/h;cam.position.set(0,0,(w/h<1?4.4/(w/h):4.4)/z);cam.lookAt(0,0,0);cam.updateProjectionMatrix();R.render(scene,cam);return R.domElement.toDataURL('image/png')}
W3D.render=async function(o){const im=o.querySelector('img');const w=parseFloat(o.style.width)||o.offsetWidth,h=parseFloat(o.style.height)||o.offsetHeight;im.src=await snapshot(o,w,h)};
W3D._gen=0;W3D._tc=new Map();W3D.thumb=async function(model,rx,ry,size=110){const fake=document.createElement('div');Object.assign(fake.dataset,typeof model==='object'?model:{model,rx,ry,zoom:1});if(rx!=null)fake.dataset.rx=rx;if(ry!=null)fake.dataset.ry=ry;fake.dataset.px=0;fake.dataset.py=0;fake.dataset.zoom=1;return snapshot(fake,size,size)};

/* ---------- 插入 ---------- */
function newObj(ds){const el=document.createElement('div');el.className='wobj m3d';el.contentEditable='false';Object.assign(el.dataset,{wrap:'inline',rx:15,ry:-30,zoom:1,px:0,py:0},ds);el.style.width='190px';el.style.height='190px';el.innerHTML='<img alt="3D 模型">';return el}
W3D.insert=async function(ds){W.toast('正在準備 3D 模型…',1500);const el=newObj(ds);try{await W3D.render(el)}catch(e){W.toast(e.message,4000);return}W.insertInline(el);W.showTab('m3dfmt');W.emit('insert-3d',ds.model)};
const up=document.createElement('input');up.type='file';up.accept='.glb,.gltf,.obj';up.style.display='none';document.body.appendChild(up);
up.onchange=()=>{const f=up.files[0];up.value='';if(!f)return;if(f.size>3_000_000)return W.toast('這個 3D 檔案太大了（超過 3 MB），請換一個小一點的。',4000);const ty=/\.obj$/i.test(f.name)?'obj':'glb';if(/\.gltf$/i.test(f.name))return W.toast('請用 .glb 格式（把模型和材質包成一個檔案）。',4000);const rd=new FileReader();rd.onload=()=>W3D.insert({model:'upload',src:rd.result,ftype:ty,name:f.name});rd.readAsDataURL(f)};
W.D.model3d=a=>W.menu(a,[{h:'插入 3D 模型來源'},{l:'此裝置(D)...',ic:'folder',run:()=>up.click()},{l:'圖庫 3D 模型(S)...',ic:'model3d',run:()=>galleryDlg()}]);
W.D.m3dins=W.D.model3d;
function galleryDlg(){const cats=['全部',...new Set(LIB.map(m=>m.cat))];let cat='全部',sel=null;
  W.dialog({title:'圖庫 3D 模型',width:760,okText:'插入',html:`<div class="m3dgal"><div class="cats">${cats.map(c=>`<button data-c="${esc(c)}" class="${c==='全部'?'on':''}">${esc(c)}</button>`).join('')}</div><div class="grid"></div></div><div style="color:#605e5c;font-size:12px;margin-top:6px">這些是用 three.js 做的類 3D 模型。點一下選取，按兩下直接插入。</div>`,
   init:d=>{const grid=$('.grid',d);const show=async()=>{grid.innerHTML=LIB.filter(m=>cat==='全部'||m.cat===cat).map(m=>`<div class="card" data-m="${m.id}"><div class="th"><span style="color:#888">載入中…</span></div>${esc(m.name)}</div>`).join('');const gen=++W3D._gen;const q=[];let busy=false;const pump=async()=>{if(busy)return;busy=true;while(q.length&&gen===W3D._gen){const c=q.shift();if(!c.isConnected)continue;try{const id=c.dataset.m;const src=W3D._tc.get(id)||await W3D.thumb(id,15,-30,220);W3D._tc.set(id,src);const th=c.querySelector('.th');if(th)th.innerHTML=`<img src="${src}" alt="">`}catch(e){console.warn('thumb',e);const th=c.querySelector('.th');if(th)th.textContent=e.message}}busy=false};const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){io.unobserve(en.target);q.push(en.target)}});pump()},{root:grid,rootMargin:'200px'});$$('.card',grid).forEach(c=>{const src=W3D._tc.get(c.dataset.m);if(src)c.querySelector('.th').innerHTML=`<img src="${src}" alt="">`;else io.observe(c)})};
    $('.cats',d).onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$$('.cats button',d).forEach(x=>x.classList.toggle('on',x===b));show()};
    grid.onclick=e=>{const c=e.target.closest('.card');if(!c)return;sel=c.dataset.m;$$('.card',grid).forEach(x=>x.classList.toggle('on',x===c))};grid.ondblclick=e=>{const c=e.target.closest('.card');if(c){sel=c.dataset.m;d.querySelector('.ok').click()}};show()},
   ok:()=>{if(!sel){W.toast('請先點選一個 3D 模型。');return false}setTimeout(()=>W3D.insert({model:sel}),30)}})}
W3D.gallery=galleryDlg;

/* ---------- 選取框上的 3D 旋轉鈕、縮放鈕 ---------- */
const sb=W.selbox;sb.insertAdjacentHTML('beforeend',`<div class="r3d" title="拖曳來旋轉 3D 模型"><svg width="26" height="26" viewBox="0 0 26 26"><ellipse cx="13" cy="13" rx="10" ry="4.5" fill="none" stroke="#2b579a" stroke-width="1.6"/><ellipse cx="13" cy="13" rx="4.5" ry="10" fill="none" stroke="#2b579a" stroke-width="1.6"/><path d="M21 10.5l2.2 2.5-3.2.8M10.5 4.5L13 2.6l1.2 3.1" fill="none" stroke="#2b579a" stroke-width="1.6"/></svg></div><div class="zm" title="拖曳來放大縮小"><svg width="18" height="18" viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="#444" stroke-width="1.3"/><path d="M10 10l4.5 4.5M4.5 6.5h4M6.5 4.5v4" stroke="#444" stroke-width="1.3"/></svg></div>`);
const baseUpd=W.updateSelBox;W.updateSelBox=function(){baseUpd();const o=W.selObj;sb.classList.toggle('is3d',!!(o&&o.classList.contains('m3d')));sb.classList.toggle('pan',!!(o&&o.classList.contains('m3d')&&W.m3dPan))};
let busy=false,pend=false;function rerender(o){if(busy){pend=true;return}busy=true;W3D.render(o).catch(e=>W.toast(e.message)).finally(()=>{busy=false;if(pend){pend=false;rerender(o)}})}
let drag=null;
sb.addEventListener('pointerdown',e=>{const o=W.selObj;if(!o||!o.classList.contains('m3d'))return;const r=e.target.closest('.r3d'),z=e.target.closest('.zm');if(!r&&!z)return;e.preventDefault();e.stopPropagation();sb.setPointerCapture(e.pointerId);drag={k:r?'rot':'zoom',sx:e.clientX,sy:e.clientY,rx:+o.dataset.rx||0,ry:+o.dataset.ry||0,zoom:+o.dataset.zoom||1};if(r)r.style.cursor='grabbing'},true);
sb.addEventListener('pointermove',e=>{if(!drag)return;const o=W.selObj;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(drag.k==='rot'){o.dataset.ry=Math.round(drag.ry+dx*.6);o.dataset.rx=Math.round(Math.max(-90,Math.min(90,drag.rx+dy*.6)))}else o.dataset.zoom=Math.max(.35,Math.min(3.5,drag.zoom*Math.pow(1.01,-dy))).toFixed(2);rerender(o)},true);
sb.addEventListener('pointerup',()=>{if(drag){drag=null;sb.querySelector('.r3d').style.cursor='';W.changed('rotate-3d');refreshViews()}},true);
/* 移動瀏覽：拖曳模型本身來移動，滾輪放大縮小（core.js 的 objDown 會把事件交給這裡） */
let pan=null;
W.m3dPanStart=function(e,o){e.preventDefault();W.selectObj(o);pan={o,sx:e.clientX,sy:e.clientY,px:+o.dataset.px||0,py:+o.dataset.py||0,w:o.offsetWidth};const mv=ev=>{const k=2.6/pan.w/(+o.dataset.zoom||1);o.dataset.px=(pan.px+(ev.clientX-pan.sx)*k).toFixed(3);o.dataset.py=(pan.py-(ev.clientY-pan.sy)*k).toFixed(3);rerender(o)};window.addEventListener('pointermove',mv);window.addEventListener('pointerup',()=>{window.removeEventListener('pointermove',mv);pan=null;W.changed('pan-3d')},{once:true})};
W.pages.addEventListener('wheel',e=>{const o=e.target.closest&&e.target.closest('.wobj.m3d');if(!o||!W.m3dPan||W.selObj!==o)return;e.preventDefault();o.dataset.zoom=Math.max(.35,Math.min(3.5,(+o.dataset.zoom||1)*(e.deltaY<0?1.08:1/1.08))).toFixed(2);rerender(o);clearTimeout(W.m3dWT);W.m3dWT=setTimeout(()=>W.changed('zoom-3d'),400)},{passive:false});
/* 改變大小後重畫，畫面才不會變形 */
document.addEventListener('wordsim',e=>{const t=e.detail.type;const o=W.selObj;if(o&&o.classList.contains('m3d')&&(t==='resize-object'||t==='object-size'))rerender(o);if(t==='select-object')refreshViews();if(t!=='select-object'&&W.m3dPan&&!(o&&o.classList.contains('m3d'))){W.m3dPan=false;document.body.classList.remove('m3dpan');W.setBtn('m3dpan',false)}});

/* ---------- 「3D 模型」索引標籤的指令 ---------- */
const VIEWS=[['front','正面',0,0],['back','背面',0,180],['left','左側',0,-90],['right','右側',0,90],['top','上方',90,0],['bottom','下方',-90,0],['tl','左上前方',30,-40],['tr','右上前方',30,40],['br','右下前方',-25,35]];
W3D.VIEWS=VIEWS;
const need3d=()=>{const o=W.selObj;if(!o||!o.classList.contains('m3d')){W.toast('請先點選一個 3D 模型。');return null}return o};
W.C.m3dview=k=>{const o=need3d();if(!o)return;const v=VIEWS.find(x=>x[0]===k);o.dataset.rx=v[2];o.dataset.ry=v[3];o.dataset.px=0;o.dataset.py=0;rerender(o);W.changed('view-3d',v[1])};
W.C.m3dreset=()=>{const o=need3d();if(!o)return;Object.assign(o.dataset,{rx:15,ry:-30,zoom:1,px:0,py:0});rerender(o);W.changed('reset-3d')};
W.D.m3dreset=a=>W.menu(a,[{l:'重設 3D 模型(R)',ic:'rotate',run:W.C.m3dreset},{l:'重設 3D 模型與大小(S)',run:()=>{const o=need3d();if(!o)return;Object.assign(o.dataset,{rx:15,ry:-30,zoom:1,px:0,py:0});o.style.width=o.style.height='190px';W.updateSelBox();rerender(o);W.changed('reset-3d-size')}}]);
W.C.m3dpan=()=>{const o=need3d();if(!o)return;W.m3dPan=!W.m3dPan;document.body.classList.toggle('m3dpan',W.m3dPan);W.setBtn('m3dpan',W.m3dPan);W.updateSelBox();if(W.m3dPan)W.toast('拖曳模型可以移動畫面，拖曳右邊的放大鏡或用滾輪可以放大縮小。再按一次「移動瀏覽與縮放」結束。',4000)};
let lastViews='';async function refreshViews(){const o=W.selObj;const box=$('#m3dviews');if(!box||!o||!o.classList.contains('m3d'))return;const key=o.dataset.model+(o.dataset.src||'').length;if(key===lastViews)return;lastViews=key;
  for(const b of $$('[data-cmd^="m3dview:"]',box)){const v=VIEWS.find(x=>'m3dview:'+x[0]===b.dataset.cmd);try{const src=await W3D.thumb({model:o.dataset.model,src:o.dataset.src||'',ftype:o.dataset.ftype||''},v[2],v[3],96);const pv=b.querySelector('.pv');if(pv)pv.innerHTML=`<img src="${src}" style="width:44px;height:44px">`}catch(e){break}}}
})();
