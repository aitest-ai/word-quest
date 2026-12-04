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
const LIB=[];const W3D=window.W3D={add(id,name,cat,build){const m={id,name,cat,build};const i=LIB.findIndex(x=>x.id===id);if(i>=0)LIB[i]=m;else LIB.push(m)},lib:LIB};
const mat=(T,c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.04,flatShading:false},o));
/* 進階造型小工具：圓角方塊、旋轉體、管子、膠囊 */
function rbox(T,w,h,d,r=.06,seg=4){r=Math.max(.001,Math.min(r,w/2-.001,h/2-.001,d/2-.001));const x=w/2-r,y=h/2-r;const sh=new T.Shape();sh.moveTo(-x,-y-r);sh.lineTo(x,-y-r);sh.quadraticCurveTo(x+r,-y-r,x+r,-y);sh.lineTo(x+r,y);sh.quadraticCurveTo(x+r,y+r,x,y+r);sh.lineTo(-x,y+r);sh.quadraticCurveTo(-x-r,y+r,-x-r,y);sh.lineTo(-x-r,-y);sh.quadraticCurveTo(-x-r,-y-r,-x,-y-r);const g=new T.ExtrudeGeometry(sh,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r*.999,bevelSegments:seg,curveSegments:seg*2});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();return g}
function lathe(T,pts,seg=32){return new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),seg)}
function tube(T,pts,r=.05,seg=48,rs=10,closed=false){return new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed),seg,r,rs,closed)}
function capsule(T,r,len,seg=20){const h=len/2;const pts=[];for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;pts.push([Math.cos(a)*r,-h+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;pts.push([Math.cos(a)*r,h+Math.sin(a)*r])}pts[0][0]=0;pts[pts.length-1][0]=0;return lathe(T,pts,seg)}
function mk(T,g,c,p=[0,0,0],r=[0,0,0],s=[1,1,1],o){const m=new T.Mesh(g,typeof c==='object'&&c.isMaterial?c:mat(T,c,o));m.position.set(...p);m.rotation.set(...r);m.scale.set(...s);return m}
const D=Math.PI/180;W3D.mk=mk;W3D.mat=mat;W3D.D=D;Object.assign(W3D,{rbox,lathe,tube,capsule});
W3D.add('dino','恐龍','動物',T=>{const g=new T.Group(),G='#6cc04a',L='#a6e07a';
  g.add(mk(T,new T.SphereGeometry(1,18,14),G,[0,1.25,0],[0,0,0],[1.35,.9,.82]));g.add(mk(T,new T.SphereGeometry(1,16,12),L,[.25,1.05,0],[0,0,0],[1,.62,.7]));
  g.add(mk(T,new T.CylinderGeometry(.42,.55,1,12),G,[1.05,1.85,0],[0,0,-35*D]));g.add(mk(T,new T.SphereGeometry(.6,16,12),G,[1.45,2.35,0],[0,0,0],[1.1,.85,.85]));g.add(mk(T,new T.BoxGeometry(.6,.38,.55),G,[1.95,2.22,0]));
  [-1,1].forEach(z=>{g.add(mk(T,new T.SphereGeometry(.13,10,8),'#fff',[1.68,2.55,.3*z]));g.add(mk(T,new T.SphereGeometry(.07,8,6),'#222',[1.77,2.56,.36*z]));g.add(mk(T,new T.CylinderGeometry(.22,.28,.9,10),G,[.45,.42,.45*z]));g.add(mk(T,new T.CylinderGeometry(.22,.28,.9,10),G,[-.55,.42,.45*z]));g.add(mk(T,new T.SphereGeometry(.3,10,8),G,[.55,.05,.45*z],[0,0,0],[1.3,.5,1]));g.add(mk(T,new T.SphereGeometry(.3,10,8),G,[-.45,.05,.45*z],[0,0,0],[1.3,.5,1]));g.add(mk(T,new T.CylinderGeometry(.09,.11,.55,8),G,[1.05,1.3,.55*z],[0,0,55*D]))});
  g.add(mk(T,new T.ConeGeometry(.5,2,14),G,[-1.95,1.15,0],[0,0,100*D]));for(let i=0;i<6;i++){const x=-1.7+i*.55;g.add(mk(T,new T.ConeGeometry(.17,.42,4),'#ff9f43',[x,2.02-Math.abs(x+.2)*.28,0],[0,0,(x<0?18:-8)*D]))}return g});
W3D.add('penguin','企鵝','動物',T=>{const g=new T.Group(),K='#2b2d42';
  g.add(mk(T,new T.SphereGeometry(1,20,16),K,[0,1.25,0],[0,0,0],[.9,1.2,.85]));g.add(mk(T,new T.SphereGeometry(1,20,16),'#fafafa',[0,1.15,.38],[0,0,0],[.7,1,.5]));
  g.add(mk(T,new T.SphereGeometry(.62,20,16),K,[0,2.45,0]));g.add(mk(T,new T.SphereGeometry(.48,16,12),'#fafafa',[0,2.4,.22],[0,0,0],[1,.9,.75]));
  [-1,1].forEach(x=>{g.add(mk(T,new T.SphereGeometry(.12,10,8),'#fff',[.2*x,2.55,.55]));g.add(mk(T,new T.SphereGeometry(.07,8,6),'#111',[.2*x,2.56,.65]));g.add(mk(T,new T.SphereGeometry(.45,12,10),K,[.88*x,1.3,0],[0,0,-18*D*x],[.3,1,.6]));g.add(mk(T,new T.SphereGeometry(.3,12,8),'#ff9f1c',[.35*x,.07,.3],[0,0,0],[1,.35,1.5]));g.add(mk(T,new T.SphereGeometry(.13,10,8),'#ff8fab',[.35*x,2.35,.55],[0,0,0],[1,.6,.4]))});
  g.add(mk(T,new T.ConeGeometry(.13,.38,10),'#ff9f1c',[0,2.4,.72],[90*D,0,0]));return g});
W3D.add('globe','地球儀','學校與文具',T=>{const g=new T.Group();const cv=document.createElement('canvas');cv.width=512;cv.height=256;const x=cv.getContext('2d');x.fillStyle='#2f86d6';x.fillRect(0,0,512,256);let s=7;const r=()=>(s=(s*9301+49297)%233280)/233280;
  x.fillStyle='#5cb85c';[[90,80,60,45],[130,170,30,50],[260,70,70,40],[290,150,35,55],[400,90,55,40],[430,190,30,20]].forEach(([cx,cy,rx,ry])=>{for(let i=0;i<18;i++){x.beginPath();x.ellipse(cx+(r()-.5)*rx,cy+(r()-.5)*ry,rx*.35*(.5+r()),ry*.35*(.5+r()),r()*3,0,7);x.fill()}});x.fillStyle='#f4f8fb';x.fillRect(0,0,512,14);x.fillRect(0,242,512,14);
  const tex=new T.CanvasTexture(cv);const earth=new T.Group();earth.add(mk(T,new T.SphereGeometry(1,40,28),mat(T,'#fff',{map:tex,flatShading:false,roughness:.8})));earth.rotation.z=-23*D;earth.position.y=1.65;g.add(earth);
  const ring=mk(T,new T.TorusGeometry(1.14,.045,8,48,Math.PI*1.25),'#d4a017',[0,1.65,0],[0,0,-23*D-(Math.PI*.12)],[1,1,1],{metalness:.6});ring.rotation.y=Math.PI/2;g.add(ring);
  g.add(mk(T,new T.CylinderGeometry(.06,.08,.62,10),'#8d6e63',[0,.35,0]));g.add(mk(T,new T.CylinderGeometry(.55,.65,.15,24),'#6d4c41',[0,.07,0]));return g});
W3D.add('rocket','火箭','交通工具',T=>{const g=new T.Group();g.add(mk(T,new T.CylinderGeometry(.5,.55,2,24),'#f5f6fa',[0,1.6,0]));g.add(mk(T,new T.ConeGeometry(.5,.95,24),'#e74c3c',[0,3.07,0]));
  g.add(mk(T,new T.TorusGeometry(.22,.06,10,24),'#95a5a6',[0,2.05,.48],[0,0,0],[1,1,1],{metalness:.6}));g.add(mk(T,new T.CircleGeometry(.2,20),'#74b9ff',[0,2.05,.5]));g.add(mk(T,new T.CylinderGeometry(.56,.56,.12,24),'#e74c3c',[0,1.1,0]));
  for(let i=0;i<3;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.62,-.15);sh.lineTo(.58,-.95);sh.lineTo(0,-.6);sh.lineTo(0,0);const f=mk(T,new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}),'#e74c3c',[.42,0,-.04]);const p=new T.Group();p.add(f);p.rotation.y=i*120*D;p.position.y=1.2;g.add(p)}
  g.add(mk(T,new T.CylinderGeometry(.38,.3,.3,20),'#7f8c8d',[0,.5,0]));g.add(mk(T,new T.ConeGeometry(.32,.75,16),'#ff9f1c',[0,.05,0],[Math.PI,0,0],[1,1,1],{emissive:'#ff6b00',emissiveIntensity:.6}));return g});
W3D.add('car','汽車','交通工具',T=>{const g=new T.Group(),R='#e74c3c';g.add(mk(T,new T.BoxGeometry(2.4,.6,1.15),R,[0,.62,0]));g.add(mk(T,new T.BoxGeometry(1.3,.55,1.05),R,[-.15,1.18,0]));
  g.add(mk(T,new T.BoxGeometry(1.15,.42,1.08),'#74b9ff',[-.15,1.18,0]));g.add(mk(T,new T.BoxGeometry(.06,.4,.9),'#74b9ff',[.52,1.18,0],[0,0,-25*D]));
  [[.78,.55],[-.78,.55],[.78,-.55],[-.78,-.55]].forEach(([x,z])=>{g.add(mk(T,new T.CylinderGeometry(.34,.34,.26,20),'#2d3436',[x,.34,z],[90*D,0,0]));g.add(mk(T,new T.CylinderGeometry(.17,.17,.28,14),'#b2bec3',[x,.34,z],[90*D,0,0],[1,1,1],{metalness:.6}))});
  [-1,1].forEach(z=>{g.add(mk(T,new T.BoxGeometry(.06,.14,.22),'#ffeaa7',[1.21,.75,.38*z],[0,0,0],[1,1,1],{emissive:'#ffd32a',emissiveIntensity:.5}));g.add(mk(T,new T.BoxGeometry(.06,.12,.2),'#c0392b',[-1.21,.75,.38*z]))});return g});
W3D.add('balloon','熱氣球','交通工具',T=>{const g=new T.Group();const pts=[];for(let i=0;i<=16;i++){const t=i/16;const y=-1.2+t*2.6;const r=t<.75?Math.sin(t/.75*Math.PI/2)*1.1:1.1*Math.cos((t-.75)/.25*Math.PI/2);pts.push(new T.Vector2(Math.max(.16,t<.15?.18+t*3:r),y))}
  const cols=['#e74c3c','#ffd32a','#0984e3','#ffd32a'];for(let i=0;i<8;i++)g.add(mk(T,new T.LatheGeometry(pts,4,i*Math.PI/4,Math.PI/4),cols[i%4],[0,2.6,0],[0,0,0],[1,1,1],{side:2}));
  g.add(mk(T,new T.BoxGeometry(.55,.4,.55),'#a0522d',[0,.2,0]));[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([x,z])=>{const c=mk(T,new T.CylinderGeometry(.015,.015,1.05,4),'#5d4037',[.2*x,.88,.2*z]);c.rotation.set(-.1*z,0,.1*x);g.add(c)});return g});
W3D.add('house','小房子','建築與自然',T=>{const g=new T.Group();g.add(mk(T,new T.BoxGeometry(2,1.4,1.6),'#ffeaa7',[0,.7,0]));const sh=new T.Shape();sh.moveTo(-1,0);sh.lineTo(1,0);sh.lineTo(0,.95);sh.lineTo(-1,0);
  const roof=mk(T,new T.ExtrudeGeometry(sh,{depth:2.3,bevelEnabled:false}),'#d63031',[-1.15,1.4,0]);roof.rotation.y=90*D;roof.scale.set(1.08,1,1);g.add(roof);
  g.add(mk(T,new T.BoxGeometry(.45,.8,.06),'#8d5524',[.3,.4,.81]));g.add(mk(T,new T.SphereGeometry(.04,8,6),'#ffd32a',[.45,.42,.85]));[-.5].forEach(x=>{g.add(mk(T,new T.BoxGeometry(.45,.4,.06),'#74b9ff',[x,.85,.81]));g.add(mk(T,new T.BoxGeometry(.5,.06,.08),'#fff',[x,.85,.83]))});
  [-1,1].forEach(x=>g.add(mk(T,new T.BoxGeometry(.06,.45,.45),'#74b9ff',[1.01*x,.85,0])));g.add(mk(T,new T.BoxGeometry(.3,.6,.3),'#b2bec3',[.6,2.0,-.3]));g.add(mk(T,new T.BoxGeometry(2.6,.06,2.1),'#78e08f',[0,-.03,0]));return g});
W3D.add('tree','大樹','建築與自然',T=>{const g=new T.Group();g.add(mk(T,new T.CylinderGeometry(.18,.28,1.3,10),'#8d5524',[0,.65,0]));[[0,1.65,0,.85,'#2ecc71'],[.45,2.05,.2,.6,'#27ae60'],[-.4,2.1,-.15,.62,'#38d39f'],[0,2.55,0,.55,'#2ecc71']].forEach(([x,y,z,r,c])=>g.add(mk(T,new T.IcosahedronGeometry(r,0),c,[x,y,z])));
  [[.35,1.5,.6],[-.3,2.0,.5],[.2,2.6,.45]].forEach(p=>g.add(mk(T,new T.SphereGeometry(.09,8,6),'#e74c3c',p)));return g});
W3D.add('robot','機器人','運動與玩具',T=>{const g=new T.Group(),B='#74b9ff',Gr='#636e72';g.add(mk(T,new T.BoxGeometry(1.1,1.1,.75),B,[0,1.4,0]));g.add(mk(T,new T.BoxGeometry(.6,.45,.05),'#dfe6e9',[0,1.45,.39]));[[-.15,'#e17055'],[0,'#fdcb6e'],[.15,'#00b894']].forEach(([x,c])=>g.add(mk(T,new T.SphereGeometry(.06,8,6),c,[x,1.45,.43])));
  g.add(mk(T,new T.BoxGeometry(.85,.65,.65),'#dfe6e9',[0,2.3,0]));[-1,1].forEach(x=>{g.add(mk(T,new T.SphereGeometry(.1,12,10),'#00cec9',[.2*x,2.35,.33],[0,0,0],[1,1,1],{emissive:'#00cec9',emissiveIntensity:.6}));g.add(mk(T,new T.CylinderGeometry(.1,.1,.75,10),Gr,[.68*x,1.4,0],[0,0,10*D*x]));g.add(mk(T,new T.SphereGeometry(.14,10,8),B,[.75*x,.98,0]));g.add(mk(T,new T.BoxGeometry(.32,.75,.38),Gr,[.27*x,.42,0]));g.add(mk(T,new T.BoxGeometry(.38,.14,.5),B,[.27*x,.05,.05]))});
  g.add(mk(T,new T.BoxGeometry(.3,.06,.05),'#2d3436',[0,2.13,.33]));g.add(mk(T,new T.CylinderGeometry(.03,.03,.35,6),Gr,[0,2.8,0]));g.add(mk(T,new T.SphereGeometry(.09,10,8),'#d63031',[0,3.0,0]));return g});
W3D.add('apple','蘋果','食物',T=>{const g=new T.Group();g.add(mk(T,new T.SphereGeometry(1,28,20),'#e74c3c',[0,1,0],[0,0,0],[1,.92,1],{flatShading:false,roughness:.35}));g.add(mk(T,new T.SphereGeometry(.35,12,10),'#c0392b',[0,1.85,0],[0,0,0],[1,.4,1]));
  g.add(mk(T,new T.CylinderGeometry(.05,.07,.5,8),'#6d4c41',[.05,2.05,0],[0,0,-12*D]));g.add(mk(T,new T.SphereGeometry(.3,12,8),'#27ae60',[.3,2.05,0],[0,0,-35*D],[1,.25,.55]));return g});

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
