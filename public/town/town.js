/* 我的印刷工廠 — 全班 3D 小鎮
   每位學生一棟印刷工作室，櫥窗展示最新作品；可以逛街、看作品、蓋匿名金色印章、裝修和搬家。
   老師投影：town.html?show=1&cls=班級（用老師後台登入的帳號）。 */
(async function(){
const T=THREE,$=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs=new URLSearchParams(location.search),SHOW=qs.get('show')==='1',CLS=qs.get('cls')||'';
const tok=SHOW?localStorage.getItem('wq-ttok'):localStorage.getItem('wq-tok');
if(!tok){location.href=SHOW?'teacher.html':'index.html';return}
if(SHOW)document.body.classList.add('show');
async function api(a,{method='GET',body,query=''}={}){const r=await fetch(`/api/town?a=${a}${SHOW?'&cls='+encodeURIComponent(CLS):''}${query}`,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},body:body?JSON.stringify(body):undefined,cache:'no-store'});
  const j=await r.json().catch(()=>({}));if(r.status===401){if(!SHOW){localStorage.removeItem('wq-tok');location.href='index.html'}throw new Error(j.error||'請重新登入')}if(!r.ok)throw new Error(j.error||'連線失敗');return j}
let toastT=0;const toast=(m,ms=2600)=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',ms)};

let MAP,town;
try{MAP=await api('map');town=await api('town')}catch(e){$('#ltext').textContent=e.message;return}
const PLOT={};MAP.plots.forEach(p=>PLOT[p.id]=p);
const PF='word/pf/';const loadImg=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const [IMG_WOOD,IMG_NEON,IMG_BOARD]=await Promise.all(['sign_wood','sign_neon','board_star'].map(k=>loadImg(PF+k+'.webp')));
$('#hcls').textContent=town.cls+(SHOW?'・投影模式':'');

/* ---------- 場景 ---------- */
const anims=[];const cv=$('#cv');const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#bfe6ff');scene.fog=new T.Fog('#cfeaff',120,260);
const cam=new T.PerspectiveCamera(50,1,.5,600);
scene.add(new T.HemisphereLight(0xfff8ee,0x88a070,.8));
const sun=new T.DirectionalLight(0xfff1d6,1.15);sun.position.set(60,90,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:260});sun.shadow.bias=-.0008;scene.add(sun);
const lin=c=>new T.Color(c).convertSRGBToLinear();
const M=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.8,metalness:0},o));
const box=(w,h,d,c,x=0,y=0,z=0,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?M(c,o):c);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t}
// 地面、道路、廣場
const ground=new T.Mesh(new T.PlaneGeometry(320,320),M('#8fcf6a'));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;ground.userData.ground=true;scene.add(ground);
const ROAD_LEN=98;
[[1,0],[0,1],[-1,0],[0,-1]].forEach(([dx,dz])=>{const L=ROAD_LEN-14,cx=dx*(14+L/2),cz=dz*(14+L/2);const horiz=dx!==0;
  const road=box(horiz?L:8,.06,horiz?8:L,'#6b7280',cx,.03,cz);road.castShadow=false;road.userData.ground=true;scene.add(road);
  [-1,1].forEach(s=>{const sw=box(horiz?L:2.2,.12,horiz?2.2:L,'#e7e5e4',cx+(horiz?0:s*5.1),.06,cz+(horiz?s*5.1:0));sw.castShadow=false;sw.userData.ground=true;scene.add(sw)});
  for(let k=0;k<L;k+=6){const d=14+k+2;const m=box(horiz?2.6:.3,.07,horiz?.3:2.6,'#fafaf9',dx*d,.04,dz*d);m.castShadow=false;scene.add(m)}});
const plaza=new T.Mesh(new T.CircleGeometry(17,48),M('#efe3c8'));plaza.rotation.x=-Math.PI/2;plaza.position.y=.07;plaza.receiveShadow=true;plaza.userData.ground=true;scene.add(plaza);
const ring=new T.Mesh(new T.RingGeometry(16.2,17,48),M('#d6c3a0'));ring.rotation.x=-Math.PI/2;ring.position.y=.08;scene.add(ring);
// 噴水池
(()=>{const g=new T.Group();const b=new T.Mesh(new T.CylinderGeometry(4.2,4.5,.9,32),M('#cbd5e1'));b.position.y=.45;b.castShadow=b.receiveShadow=true;g.add(b);
  const w=new T.Mesh(new T.CylinderGeometry(3.8,3.8,.1,32),M('#60a5fa',{roughness:.15,metalness:.1}));w.position.y=.86;g.add(w);
  const p=new T.Mesh(new T.CylinderGeometry(.5,.7,2.2,16),M('#e2e8f0'));p.position.y=1.9;p.castShadow=true;g.add(p);
  const top=new T.Mesh(new T.CylinderGeometry(1.6,1.2,.35,24),M('#cbd5e1'));top.position.y=3.05;g.add(top);
  const jet=new T.Mesh(new T.SphereGeometry(.7,16,12),M('#93c5fd',{transparent:true,opacity:.75,roughness:.1}));jet.position.y=3.5;jet.scale.y=1.4;g.add(jet);g.userData.jet=jet;
  g.position.set(-7,0,-7);scene.add(g);anims.push(t=>{jet.scale.y=1.3+Math.sin(t*4)*.15})})();
// 本週明星看板
const board=new T.Group();(()=>{const post=(x)=>box(.5,7,.5,'#7c2d12',x,3.5,0);board.add(post(-4.2),post(4.2));board.add(box(9.4,7.4,.5,'#fdf6e3',0,8.6,0));
  const headTex=canvasTex(900,150,(x,w,h)=>{x.fillStyle='#b91c1c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='bold 88px Microsoft JhengHei,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('本週明星作品',w/2,h/2+4)});board.userData.pics=[];board.userData.caps=[];
  [1,-1].forEach(sg=>{const f=new T.Group();if(sg<0)f.rotation.y=Math.PI;const head=new T.Mesh(new T.PlaneGeometry(9,1.5),new T.MeshBasicMaterial({map:headTex}));head.position.set(0,11.55,.32);head.renderOrder=1;f.add(head);
    const pic=new T.Mesh(new T.PlaneGeometry(3.7,5.2),new T.MeshBasicMaterial({color:0xffffff}));pic.position.set(-1.95,7.6,.32);pic.renderOrder=1;f.add(pic);board.userData.pics.push(pic);
    const cap=new T.Mesh(new T.PlaneGeometry(3.6,4.8),new T.MeshBasicMaterial({map:canvasTex(420,560,()=>{}),transparent:true,depthWrite:false}));cap.position.set(2.05,7.6,.36);cap.renderOrder=2;f.add(cap);board.userData.caps.push(cap);board.add(f)});
  if(IMG_BOARD){const ft=canvasTex(1280,800,(x,w,h)=>x.drawImage(IMG_BOARD,0,0,w,h));[1,-1].forEach(sg=>{const fr=new T.Mesh(new T.PlaneGeometry(9.9,6.2),new T.MeshBasicMaterial({map:ft,transparent:true,depthWrite:false}));fr.position.set(0,7.6,.44*sg);fr.renderOrder=3;if(sg<0)fr.rotation.y=Math.PI;board.add(fr)})}
  board.position.set(7.5,0,7.5);board.rotation.y=-Math.PI*3/4;board.userData.isBoard=true;board.traverse(o=>o.userData.isBoard=true);scene.add(board)})();
// 小鎮入口拱門
(()=>{const g=new T.Group();g.add(box(.8,7,.8,'#b45309',-6,3.5,0),box(.8,7,.8,'#b45309',6,3.5,0),box(13.6,1.6,.9,'#ea580c',0,7.6,0));
  const s=new T.Mesh(new T.PlaneGeometry(12.6,1.3),new T.MeshBasicMaterial({map:canvasTex(1260,130,(x,w,h)=>{x.fillStyle='#fff7ed';x.fillRect(0,0,w,h);x.fillStyle='#9a3412';x.font='bold 84px Microsoft JhengHei,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('歡迎光臨　我的印刷工廠',w/2,h/2+4)})}));s.position.set(0,7.6,.46);g.add(s);
  g.position.set(ROAD_LEN-4,0,0);g.rotation.y=Math.PI/2;scene.add(g)})();
// 樹、路燈（固定亂數，每次長得一樣）
let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
function tree(x,z,s=1){const g=new T.Group();const tr=box(.5*s,2.2*s,.5*s,'#8b5a2b',0,1.1*s,0);g.add(tr);const c=['#4ade80','#22c55e','#65a30d'][Math.floor(rnd()*3)];
  [[0,2.9,0,1.6],[.7,2.4,.3,1.1],[-.6,2.5,-.3,1.2]].forEach(([a,b,cz,r])=>{const m=new T.Mesh(new T.IcosahedronGeometry(r*s,1),M(c,{flatShading:true}));m.position.set(a*s,b*s,cz*s);m.castShadow=true;g.add(m)});g.position.set(x,0,z);scene.add(g)}
const nearRoad=(x,z)=>Math.abs(x)<9||Math.abs(z)<9||Math.hypot(x,z)<22;
const nearPlot=(x,z)=>MAP.plots.some(p=>Math.abs(p.x-x)<6&&Math.abs(p.z-z)<6);
for(let i=0;i<260;i++){const x=(rnd()-.5)*260,z=(rnd()-.5)*260;if(nearRoad(x,z)||nearPlot(x,z))continue;tree(x,z,.8+rnd()*.7)}
for(let k=20;k<ROAD_LEN;k+=14)[[1,0],[0,1],[-1,0],[0,-1]].forEach(([dx,dz])=>{const g=new T.Group();g.add(box(.25,4.2,.25,'#334155',0,2.1,0));const l=new T.Mesh(new T.SphereGeometry(.45,12,10),M('#fef9c3',{emissive:lin('#fde68a'),emissiveIntensity:.6}));l.position.y=4.3;g.add(l);
  const side=(k/14)%2?1:-1;g.position.set(dx*k+(dz?side*6.4:0),0,dz*k+(dx?side*6.4:0));scene.add(g)});
[[-12,9],[9,-12],[12,-9],[-9,12]].forEach(([x,z])=>{const f=new T.Mesh(new T.CylinderGeometry(1.6,1.8,.6,20),M('#a16207'));f.position.set(x,.3,z);f.castShadow=f.receiveShadow=true;scene.add(f);for(let i=0;i<9;i++){const fl=new T.Mesh(new T.SphereGeometry(.28,8,6),M(['#f472b6','#facc15','#f87171','#a78bfa'][i%4]));const a=i/9*Math.PI*2;fl.position.set(x+Math.cos(a)*1.1,.75,z+Math.sin(a)*1.1);scene.add(fl)}});

/* ---------- 3D 模型（擺飾、人物） ---------- */
const libById=id=>W3D.lib.find(m=>m.id===id);
function model(id,h){const it=libById(id);if(!it)return null;let g;try{g=it.build(T)}catch(e){return null}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(m&&m.color&&!m.userData.lin){m.color.convertSRGBToLinear();m.userData.lin=1}})}});
  const bx=new T.Box3().setFromObject(g),sz=bx.getSize(new T.Vector3());const s=h/Math.max(sz.y,sz.x*.8,sz.z*.8,1e-3);g.scale.setScalar(s);const c=bx.getCenter(new T.Vector3());g.position.set(-c.x*s,-bx.min.y*s,-c.z*s);const w=new T.Group();w.add(g);return w}
const AVATARS=[['cat','小貓'],['dog','小狗'],['rabbit','兔子'],['panda','熊貓'],['penguin','企鵝'],['koala','無尾熊'],['fox','狐狸'],['tiger','老虎'],['formosan_black_bear','台灣黑熊'],['chick','小雞'],['teacher','老師'],['doctor','醫生'],['chef','廚師'],['scientist','科學家'],['firefighter','消防員'],['police_officer','警察'],['farmer','農夫'],['mail_carrier','郵差'],['athlete','運動員'],['nurse','護理師']].filter(([id])=>libById(id));
const DECO_CATS=['動物','建築與自然','運動與玩具','食物','節慶','台灣特色','海洋','交通工具','樂器','太空與科學','生活用品','學校與文具'];

/* ---------- 工作室 ---------- */
const plotObj={};const imgCache=new Map();
async function workTex(seat,sess,ver){const k=`${seat}-${sess}-${ver}`;if(imgCache.has(k))return imgCache.get(k);
  const p=fetch(`/api/town?a=img&seat=${seat}&sess=${sess}${SHOW?'&cls='+encodeURIComponent(CLS):''}`,{headers:{Authorization:'Bearer '+tok}}).then(r=>r.ok?r.blob():null).then(b=>b?URL.createObjectURL(b):null);imgCache.set(k,p);return p}
function texFromURL(url){return new Promise(ok=>new T.TextureLoader().load(url,t=>{t.encoding=T.sRGBEncoding;t.anisotropy=4;ok(t)},undefined,()=>ok(null)))}
function nameTex(name,neon){return canvasTex(768,190,(x,w,h)=>{const bg=neon?IMG_NEON:IMG_WOOD;if(bg)x.drawImage(bg,0,0,w,h);else{x.fillStyle=neon?'#1e1b4b':'#fffbeb';x.fillRect(0,0,w,h)}
  if(neon){x.shadowColor='#f0abfc';x.shadowBlur=22;x.fillStyle='#fdf4ff'}else x.fillStyle='#5b2a0e';
  const t=`${name}的印刷工作室`.slice(0,12);let fs=80;x.font=`bold ${fs}px Microsoft JhengHei,sans-serif`;while(x.measureText(t).width>w*.8&&fs>40){fs-=4;x.font=`bold ${fs}px Microsoft JhengHei,sans-serif`}
  x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+4)})}
function labelSprite(text,bg='#ffffff',fg='#7c2d12'){const t=canvasTex(512,128,(x,w,h)=>{x.font='bold 54px Microsoft JhengHei,sans-serif';const tw=Math.min(w-20,x.measureText(text).width+50);x.fillStyle=bg;const r=40;const X=(w-tw)/2;x.beginPath();x.moveTo(X+r,14);x.arcTo(X+tw,14,X+tw,h-14,r);x.arcTo(X+tw,h-14,X,h-14,r);x.arcTo(X,h-14,X,14,r);x.arcTo(X,14,X+tw,14,r);x.fill();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+3)});
  const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.set(6,1.5,1);s.renderOrder=10;return s}
function emptyPlot(p){const g=new T.Group();const tierC={gold:'#fde68a',mid:'#fed7aa',free:'#d6d3d1'}[p.tier];
  const pad=box(7.6,.12,6.8,'#c8a27a',0,.06,0);pad.userData.ground=true;g.add(pad);const edge=box(7.9,.08,7.1,tierC,0,.03,0);g.add(edge);
  const post=box(.18,1.6,.18,'#7c2d12',2.8,.8,2.6);g.add(post);const sg=new T.Mesh(new T.PlaneGeometry(2.2,1.1),new T.MeshBasicMaterial({map:canvasTex(220,110,(x,w,h)=>{x.fillStyle='#fffbeb';x.fillRect(0,0,w,h);x.strokeStyle='#92400e';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#7c2d12';x.textAlign='center';x.font='bold 30px Microsoft JhengHei,sans-serif';x.fillText('空地',w/2,40);x.font='24px Microsoft JhengHei,sans-serif';x.fillText(p.price?`${p.price} 金幣`:'免費',w/2,80)})}));sg.position.set(2.8,1.7,2.65);g.add(sg);const sb=sg.clone();sb.rotation.y=Math.PI;sb.position.z=2.55;g.add(sb);
  return g}
function gableRoof(w,d,h,c){const sh=new T.Shape();sh.moveTo(-w/2-.3,0);sh.lineTo(w/2+.3,0);sh.lineTo(0,h);sh.lineTo(-w/2-.3,0);const ge=new T.ExtrudeGeometry(sh,{depth:d+.6,bevelEnabled:false});ge.translate(0,0,-(d+.6)/2);const m=new T.Mesh(ge,M(c,{roughness:.6}));m.castShadow=true;return m}
async function studio(st,p){const g=new T.Group();const lv=st.look.level||1;const W_=lv>=3?7.4:6,D_=4.6,H=lv>=2?6.4:3.8,zc=-.9,front=zc+D_/2;
  const yard=box(7.6,.1,6.8,'#a3d977',0,.05,0);yard.userData.ground=true;g.add(yard);g.add(box(1.2,.12,2.2,'#e7e5e4',1.7,.08,front+1.1));
  g.add(box(W_,H,D_,st.look.wall,0,H/2,zc));g.add(box(W_+.2,.3,D_+.2,'#ffffff',0,.15,zc));
  const roof=gableRoof(W_,D_,lv>=3?1.6:2.1,st.look.roof);roof.position.set(0,H,zc);g.add(roof);
  if(lv>=3){const an=box(2.6,3.4,3.6,st.look.wall,-W_/2-1.2,1.7,zc+.3);g.add(an);const r2=gableRoof(2.6,3.6,1.2,st.look.roof);r2.position.set(-W_/2-1.2,3.4,zc+.3);g.add(r2);
    const pr=new T.Group();pr.add(box(2.2,1,1.4,'#64748b',0,.5,0),box(1.6,.3,1,'#e2e8f0',0,1.15,0));pr.position.set(1.6,H+.2,zc-.5);g.add(pr)}
  // 門、櫥窗、遮陽棚
  g.add(box(1.3,2.3,.15,'#7c4a1e',1.7,1.15,front+.06));g.add(box(.12,.12,.1,'#fde047',2.15,1.15,front+.16));
  g.add(box(2.3,2.9,.18,'#ffffff',-1,1.95,front+.07));const win=new T.Mesh(new T.PlaneGeometry(2,2.6),new T.MeshBasicMaterial({color:0xf5f5f4}));win.position.set(-1,1.95,front+.22);g.add(win);g.userData.win=win;
  const aw=new T.Mesh(new T.PlaneGeometry(W_-.2,1),M('#ffffff',{map:canvasTex(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':st.look.roof;x.fillRect(i*w/8,0,w/8,h)}}),side:T.DoubleSide}));aw.position.set(0,3.55,front+.45);aw.rotation.x=-Math.PI/5;g.add(aw);
  if(lv>=2){[-1.6,1.6].forEach(x=>{g.add(box(1.5,1.4,.15,'#ffffff',x,5,front+.06));const w2=new T.Mesh(new T.PlaneGeometry(1.25,1.15),M('#fef3c7',{emissive:lin('#fde68a'),emissiveIntensity:.35}));w2.position.set(x,5,front+.2);g.add(w2)})}
  const neon=(st.owned||[]).includes('sign2');const sign=new T.Mesh(new T.PlaneGeometry(W_-.6,1.3),neon?new T.MeshBasicMaterial({map:nameTex(st.name,true)}):M('#ffffff',{map:nameTex(st.name,false)}));if(lv>=2)sign.position.set(0,H-.8,front+.12);else sign.position.set(0,H+.55,front+.65);g.add(sign);
  g.add(box(.7,1.6,.7,'#9ca3af',W_/2-1,H+1.1,zc-1));g.userData.chim=new T.Vector3(W_/2-1,H+2,zc-1);
  if((st.owned||[]).includes('flag')){g.add(box(.1,2.6,.1,'#e5e7eb',-W_/2+.6,H+1.3,zc));const fl=new T.Mesh(new T.PlaneGeometry(1.4,.8,8,1),M('#ef4444',{side:T.DoubleSide}));fl.position.set(-W_/2+1.3,H+2.2,zc);g.add(fl);const base=fl.geometry.attributes.position.array.slice();anims.push(t=>{const a=fl.geometry.attributes.position;for(let i=0;i<a.count;i++){const x=base[i*3];a.array[i*3+2]=Math.sin(t*5+x*3)*.12*(x+.7)}a.needsUpdate=true})}
  if((st.owned||[]).includes('fence')){for(let i=-3.6;i<=3.6;i+=.6){if(i>1&&i<2.4)continue;g.add(box(.12,.7,.08,'#ffffff',i,.35,3.25))}g.add(box(2.6,.08,.08,'#ffffff',-2.3,.55,3.25),box(1.3,.08,.08,'#ffffff',3,.55,3.25));
    for(let i=0;i<10;i++){const f=new T.Mesh(new T.SphereGeometry(.18,8,6),M(['#f472b6','#facc15','#f87171','#a78bfa','#fb923c'][i%5]));f.position.set(-3.4+i*.5+(i>4?1.6:0),.35,2.9);g.add(f)}}
  const slots=[[-3.4,2.4],[3.4,2.4],[-3.4,.4],[3.4,.4]];(st.deco||[]).slice(0,4).forEach((id,i)=>{const m=model(id,1.4);if(m){m.position.set(slots[i][0],.1,slots[i][1]);m.rotation.y=(i%2?-1:1)*.4;g.add(m)}});
  const av=model(st.avatar||'cat',1.7)||model('cat',1.7);if(av){av.position.set(3,.1,front+1.2);av.rotation.y=-.3;g.add(av);g.userData.av=av}
  const lab=labelSprite(st.name);lab.position.set(0,H+(lv>=3?2.6:3.2),zc);g.add(lab);
  const latest=(st.works||[]).find(w=>w.img);if(latest){workTex(st.seat,latest.sess,latest.ver).then(u=>u&&texFromURL(u)).then(t=>{if(t){win.material=new T.MeshBasicMaterial({map:t})}})}
  return g}
async function placePlot(p){const old=plotObj[p.id];if(old)scene.remove(old.group);const st=town.studios.find(s=>s.plot===p.id);
  const g=st?await studio(st,p):emptyPlot(p);g.position.set(p.x,0,p.z);g.rotation.y=p.face;g.traverse(o=>{o.userData.plot=p.id});scene.add(g);plotObj[p.id]={group:g,seat:st?st.seat:null,sig:st?sigOf(st):'empty'}}
const sigOf=s=>JSON.stringify([s.look,s.deco,s.owned,s.avatar,s.name]);
await Promise.all(MAP.plots.map(placePlot));

/* ---------- 我的人物、鏡頭 ---------- */
const meSeat=town.me?town.me.seat:null;const mine=()=>town.studios.find(s=>s.seat===meSeat);
let me=null,meAv=null,target=null;const pos=new T.Vector3(ROAD_LEN-10,0,0);let heading=-Math.PI/2;
function buildMe(){if(meAv)scene.remove(meAv);const st=mine();meAv=model((st&&st.avatar)||'cat',1.8)||model('cat',1.8)||new T.Group();scene.add(meAv);const ring2=new T.Mesh(new T.RingGeometry(.9,1.15,32),new T.MeshBasicMaterial({color:0xea580c,transparent:true,opacity:.8}));ring2.rotation.x=-Math.PI/2;ring2.position.y=.12;meAv.add(ring2)}
if(!SHOW){buildMe();const st=mine();if(st&&st.plot){const p=PLOT[st.plot];pos.set(p.x+Math.sin(p.face)*6,0,p.z+Math.cos(p.face)*6)}}
let yaw=SHOW?.6:-Math.PI/2+.3,pitch=.55,dist=SHOW?110:26;const look=new T.Vector3();
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}addEventListener('resize',resize);resize();
const blocked=(x,z)=>{if(Math.hypot(x+7,z+7)<5)return true;for(const id in plotObj){const o=plotObj[id];if(!o.seat)continue;const p=PLOT[id];const lx=x-p.x,lz=z-p.z;const c=Math.cos(-p.face),s=Math.sin(-p.face);const rx=lx*c-lz*s,rz=lx*s+lz*c;if(Math.abs(rx)<3.4&&rz>-3.3&&rz<1.6)return true}return Math.abs(x)>150||Math.abs(z)>150};
const keys={};addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.key.toLowerCase()]=1});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
// 拖曳轉鏡頭、點擊
let drag=null;cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch,moved:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved=Math.max(drag.moved,Math.abs(dx)+Math.abs(dy));yaw=drag.yaw-dx*.006;pitch=Math.max(.15,Math.min(1.3,drag.pitch+dy*.004));autoTour=false}else hover(e)});
cv.addEventListener('pointerup',e=>{const d=drag;drag=null;if(d&&d.moved<6)click(e)});
cv.addEventListener('wheel',e=>{dist=Math.max(10,Math.min(SHOW?170:90,dist*(e.deltaY>0?1.1:.9)));e.preventDefault()},{passive:false});
const ray=new T.Raycaster(),mv=new T.Vector2();
function pick(e){const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,cam);return ray.intersectObjects(scene.children,true)}
let hoverId=null;function hover(e){const hits=pick(e);const h=hits.find(x=>x.object.userData.plot||x.object.userData.isBoard);const tip=$('#tip');
  if(h&&h.object.userData.plot){const p=PLOT[h.object.userData.plot];const st=town.studios.find(s=>s.plot===p.id);tip.textContent=st?`${st.name}的工作室（${p.street} ${p.no} 號）・點一下看作品`:(choosing?`${p.street} ${p.no} 號空地・${p.price?p.price+' 金幣':'免費'}・點一下搬到這裡`:`${p.street} ${p.no} 號空地（${MAP.tiers[p.tier]}）`);tip.style.display='block';tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY+14+'px';cv.style.cursor='pointer'}
  else if(h&&h.object.userData.isBoard){tip.textContent='本週明星作品・點一下欣賞';tip.style.display='block';tip.style.left=e.clientX+14+'px';tip.style.top=e.clientY+14+'px';cv.style.cursor='pointer'}
  else{tip.style.display='none';cv.style.cursor=''}}
function click(e){const hits=pick(e);const h=hits[0];if(!h)return;const ud=h.object.userData;
  if(ud.isBoard){showStar();return}
  if(ud.plot){const p=PLOT[ud.plot];const st=town.studios.find(s=>s.plot===p.id);
    if(choosing&&!st){claim(p);return}
    if(st){openStudio(st);if(!SHOW)target=new T.Vector3(p.x+Math.sin(p.face)*5.5,0,p.z+Math.cos(p.face)*5.5);return}
    if(!SHOW)toast(mine()&&mine().plot?'這是空地。想搬家的話，到「我的工作室」選「搬家」。':'按上面的「我的工作室」選一塊地蓋工作室吧！')}
  if(!SHOW&&(ud.ground||ud.plot)){target=h.point.clone();target.y=0}}
// 動畫
const clock=new T.Clock();let autoTour=SHOW;const fx=[];
function frame(){const dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
  if(!SHOW&&meAv){let vx=0,vz=0;const f=(keys['w']||keys['arrowup'])?1:(keys['s']||keys['arrowdown'])?-1:0,sd=(keys['d']||keys['arrowright'])?1:(keys['a']||keys['arrowleft'])?-1:0;
    if(f||sd){target=null;const fw=new T.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),rt=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const v=fw.multiplyScalar(f).add(rt.multiplyScalar(sd)).normalize();vx=v.x;vz=v.z}
    else if(target){const d=new T.Vector3().subVectors(target,pos);d.y=0;if(d.length()<.4)target=null;else{d.normalize();vx=d.x;vz=d.z}}
    const sp=14*dt;if(vx||vz){const nx=pos.x+vx*sp,nz=pos.z+vz*sp;if(!blocked(nx,nz)){pos.x=nx;pos.z=nz}else if(!blocked(nx,pos.z))pos.x=nx;else if(!blocked(pos.x,nz))pos.z=nz;else target=null;heading=Math.atan2(vx,vz)}
    meAv.position.copy(pos);meAv.position.y=(vx||vz)?Math.abs(Math.sin(t*12))*.18:0;meAv.rotation.y+=((heading-meAv.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*.2;look.lerp(new T.Vector3(pos.x,2,pos.z),.15)}
  else{if(autoTour)yaw+=dt*.05;look.lerp(new T.Vector3(0,0,0),.05)}
  cam.position.set(look.x+Math.sin(yaw)*Math.cos(pitch)*dist,look.y+Math.sin(pitch)*dist,look.z+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(look);
  anims.forEach(f=>f(t));for(let i=fx.length-1;i>=0;i--){if(fx[i](dt,t)===false)fx.splice(i,1)}
  for(const id in plotObj){const o=plotObj[id];if(o.group.userData.av)o.group.userData.av.position.y=.1+Math.abs(Math.sin(t*2+o.seat))*.05}
  R.render(scene,cam);drawMini();requestAnimationFrame(frame)}
requestAnimationFrame(frame);$('#loading').remove();

/* ---------- 剛印好的特效 ---------- */
function celebrate(plotId,who){const o=plotObj[plotId];if(!o)return;const g=o.group;const b=labelSprite('剛印好！','#ea580c','#ffffff');b.position.set(0,9,0);g.add(b);let life=0;
  const papers=[];for(let i=0;i<14;i++){const pm=new T.Mesh(new T.PlaneGeometry(.6,.8),new T.MeshBasicMaterial({color:['#ffffff','#fde68a','#bfdbfe','#fbcfe8'][i%4],side:T.DoubleSide}));const c=g.userData.chim||new T.Vector3(2,6,-1);pm.position.copy(c);pm.userData.v=new T.Vector3((Math.random()-.5)*3,4+Math.random()*3,(Math.random()-.5)*3);g.add(pm);papers.push(pm)}
  fx.push((dt)=>{life+=dt;b.position.y=9+Math.sin(life*4)*.3;papers.forEach(p=>{p.userData.v.y-=4*dt;p.position.addScaledVector(p.userData.v,dt);p.rotation.x+=dt*3;p.rotation.z+=dt*2;if(p.position.y<.2){p.position.y=.2;p.userData.v.set(0,0,0)}});
    if(life>45){g.remove(b);papers.forEach(p=>g.remove(p));return false}});
  if(SHOW){const tk=$('#ticker')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'ticker'}));const d=document.createElement('div');d.innerHTML=`<b>${esc(who)}</b> 剛交件了！`;tk.prepend(d);setTimeout(()=>d.remove(),20000)}}

/* ---------- 本週明星看板 ---------- */
async function updBoard(){const s=town.star;const capTex=canvasTex(420,560,(x,w,h)=>{x.fillStyle='#fffbeb';x.fillRect(0,0,w,h);x.fillStyle='#b45309';x.textAlign='center';x.font='bold 40px Microsoft JhengHei,sans-serif';x.fillText('明星設計師',w/2,90);x.fillStyle='#7c2d12';x.font='bold 64px Microsoft JhengHei,sans-serif';x.fillText(s?s.name:'等你來拿',w/2,200);x.font='34px Microsoft JhengHei,sans-serif';x.fillStyle='#57534e';x.fillText(s?(s.title||'').slice(0,10):'交件就有機會',w/2,290);
    x.fillStyle='#f59e0b';x.font='70px serif';x.fillText('★ ★ ★',w/2,420)});board.userData.caps.forEach(c=>{c.material.map=capTex;c.material.needsUpdate=true});
  if(s){const u=await workTex(s.seat,s.sess,s.ver);const t=u&&await texFromURL(u);if(t)board.userData.pics.forEach(p=>p.material=new T.MeshBasicMaterial({map:t}))}}
updBoard();
function showStar(){const s=town.star;if(!s){toast('還沒有人交件，第一個交件的人就有機會當明星！');return}const st=town.studios.find(x=>x.seat===s.seat);if(st)openStudio(st,s.sess);if(!SHOW)target=new T.Vector3(13,0,13);else{yaw=-Math.PI*3/4+Math.PI;dist=40;autoTour=false}}

/* ---------- 面板 ---------- */
const panel=$('#panel');const closePanel=()=>{panel.classList.add('hide');panel.innerHTML=''};
const starStr=n=>[0,1,2].map(i=>`<img class="stimg" src="${PF}star_${i<n?'full':'empty'}.webp" alt="${i<n?'★':'☆'}">`).join('');
const SESS_NAME=window.WQ_SESS||{};const sessName=s=>(SESS_NAME[s]||'委託 '+s.replace(/\D/g,''))+(s.endsWith('x')?'（挑戰）':'');
const curSess=()=>{if(town.cur)return town.cur;let best=null;town.studios.forEach(s=>s.works.forEach(w=>{if(!best||w.at>best.at)best=w}));return best?best.sess:null};
const myStamps=sess=>((town.me&&town.me.stamps[sess])||[]);
function updHud(){if(town.me){$('#hcoin').textContent=town.me.coins;const cs=curSess();$('#hstamp').textContent=cs?town.stampsPer-myStamps(cs).length:town.stampsPer}}updHud();
async function openStudio(st,focusSess){const isMe=st.seat===meSeat;const p=PLOT[st.plot];
  panel.innerHTML=`<div class="ph"><b>${esc(st.name)}的印刷工作室</b><span style="font-size:13px;color:#7c2d12">${p?esc(p.street+' '+p.no+' 號'):''}</span><button class="x">✕</button></div><div class="pb">${isMe?`<div class="row"><button class="btn" data-go="deco">裝修工作室</button><button class="btn" data-go="shop">商店</button><button class="btn sec" data-go="move">搬家</button></div>`:''}<h4>作品（${st.works.length}）</h4><div class="works">${st.works.length?'':'<div class="empty" style="grid-column:1/-1">還沒有交件的作品</div>'}${st.works.map(w=>{const mineOn=myStamps(w.sess).includes(st.seat);const left=town.stampsPer-myStamps(w.sess).length;
    return `<div class="work" data-sess="${w.sess}"><img alt="" data-img="${w.sess}">${''}<div class="t">${esc(w.title||sessName(w.sess))}</div><div class="meta"><span class="stars" title="客戶滿意度">${starStr(w.client)}</span><span>設計 ${w.design}</span></div><div class="meta"><span class="stc"><img src="${PF}stamp_gold.webp" alt="金色印章">× ${w.stamps}</span>${isMe||SHOW?'':`<button class="stampbtn ${mineOn?'on':''}" data-stamp="${w.sess}" ${!mineOn&&left<=0?'disabled':''}><img src="${PF}stamp_gold.webp" alt="">${mineOn?'已蓋印章':'蓋印章'}</button>`}</div>${isMe&&w.tips&&w.tips.length?`<div style="font-size:12px;color:#9a3412">設計小提醒：${w.tips.map(esc).join('；')}</div>`:''}</div>`}).join('')}</div></div>`;
  panel.classList.remove('hide');panel.querySelector('.x').onclick=closePanel;
  panel.querySelectorAll('[data-img]').forEach(async im=>{const w=st.works.find(x=>x.sess===im.dataset.img);if(!w||!w.img)return;const u=await workTex(st.seat,w.sess,w.ver);if(u){im.src=u;im.onclick=()=>zoom(u)}});
  panel.querySelectorAll('[data-stamp]').forEach(b=>b.onclick=async()=>{try{const r=await api('stamp',{method:'POST',body:{seat:st.seat,sess:b.dataset.stamp}});town.me.stamps[b.dataset.stamp]=r.mine;await refresh(true);const s2=town.studios.find(x=>x.seat===st.seat);if(s2)openStudio(s2);toast(r.mine.includes(st.seat)?'蓋上金色印章了！（匿名）':'收回印章了')}catch(e){toast(e.message)}});
  panel.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>({deco:openDeco,shop:openShop,move:startMove})[b.dataset.go]());
  if(focusSess){const el=panel.querySelector(`[data-sess="${focusSess}"]`);if(el)el.scrollIntoView({block:'center'})}}
function zoom(u){const z=document.createElement('div');z.id='zoom';z.innerHTML=`<img src="${u}">`;z.onclick=()=>z.remove();document.body.appendChild(z)}
const WALLS=['#f6d7a7','#fde68a','#fecaca','#bfdbfe','#bbf7d0','#e9d5ff','#ffffff','#fed7aa','#d6d3d1','#a7f3d0'];const ROOFS=['#d9534f','#2563eb','#16a34a','#9333ea','#ea580c','#334155','#db2777','#0d9488','#a16207','#4b5563'];
function openDeco(){const st=mine();panel.innerHTML=`<div class="ph"><b>裝修工作室</b><button class="x">✕</button></div><div class="pb"><h4>牆壁顏色（免費）</h4><div class="row">${WALLS.map(c=>`<span class="sw ${st.look.wall===c?'on':''}" data-wall="${c}" style="background:${c}"></span>`).join('')}</div><h4>屋頂顏色（免費）</h4><div class="row">${ROOFS.map(c=>`<span class="sw ${st.look.roof===c?'on':''}" data-roof="${c}" style="background:${c}"></span>`).join('')}</div><h4>我的人物（免費）</h4><div class="avs">${AVATARS.map(([id,n])=>`<button data-av="${id}" class="${st.avatar===id?'on':''}">${esc(n)}</button>`).join('')}</div>${st.deco.length?`<h4>門口擺飾（可以免費換成別的）</h4><div class="row">${st.deco.map((d,i)=>`<button class="btn sec" data-slot="${i}">${esc((libById(d)||{}).name||d)} → 換一個</button>`).join('')}</div>`:''}<div class="row" style="margin-top:14px"><button class="btn sec" data-back>← 回到工作室</button></div></div>`;
  panel.classList.remove('hide');panel.querySelector('.x').onclick=closePanel;panel.querySelector('[data-back]').onclick=()=>openStudio(mine());
  const set=async body=>{try{await api('look',{method:'POST',body});await refresh(true);if(body.avatar)buildMe();openDeco()}catch(e){toast(e.message)}};
  panel.querySelectorAll('[data-wall]').forEach(s=>s.onclick=()=>set({wall:s.dataset.wall}));panel.querySelectorAll('[data-roof]').forEach(s=>s.onclick=()=>set({roof:s.dataset.roof}));panel.querySelectorAll('[data-av]').forEach(s=>s.onclick=()=>set({avatar:s.dataset.av}));
  panel.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>pickModel(id=>set({decoSlot:+b.dataset.slot,decoModel:id})))}
function pickModel(cb){let cat=DECO_CATS[0];const draw=()=>{const list=W3D.lib.filter(m=>m.cat===cat);panel.querySelector('.pb').innerHTML=`<h4>選一個擺飾</h4><div class="row">${DECO_CATS.filter(c=>W3D.lib.some(m=>m.cat===c)).map(c=>`<button class="btn ${c===cat?'':'sec'}" data-cat="${c}" style="padding:4px 8px">${c}</button>`).join('')}</div><div class="models">${list.map(m=>`<button data-m="${m.id}">${esc(m.name)}</button>`).join('')}</div><div class="row" style="margin-top:10px"><button class="btn sec" data-back>取消</button></div>`;
    panel.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;draw()});panel.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>cb(b.dataset.m));panel.querySelector('[data-back]').onclick=()=>openStudio(mine())};draw()}
function openShop(){const st=mine();const coins=town.me.coins;const has=k=>(st.owned||[]).includes(k);const lv=st.look.level||1;
  const items=Object.entries(MAP.shop).map(([k,it])=>{let dis=coins<it.price,note='';if(it.kind==='level'){const want=k==='level2'?2:3;if(lv>=want){dis=true;note='已擴建'}else if(want===3&&lv<2){dis=true;note='要先擴建兩層樓'}}if(['sign','flag','fence'].includes(it.kind)&&has(k)){dis=true;note='已擁有'}if(it.kind==='deco'&&st.deco.length>=4){dis=true;note='最多 4 個'}
    return `<div class="shopit"><div class="nm">${esc(it.name)}${note?`<br><small style="color:#a8a29e">${note}</small>`:''}</div><b style="display:flex;align-items:center;gap:4px"><i class="ic-coin"></i>${it.price}</b><button data-buy="${k}" ${dis?'disabled':''}>買</button></div>`}).join('');
  panel.innerHTML=`<div class="ph"><b>商店</b><span>你有 <b>${coins}</b> 金幣</span><button class="x">✕</button></div><div class="pb"><div class="shop">${items}</div><p style="font-size:13px;color:#78716c">金幣怎麼賺？交件時客戶滿意就有金幣，設計得好、同學蓋金色印章也會加金幣。</p><div class="row"><button class="btn sec" data-back>← 回到工作室</button></div></div>`;
  panel.classList.remove('hide');panel.querySelector('.x').onclick=closePanel;panel.querySelector('[data-back]').onclick=()=>openStudio(mine());
  panel.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy;const go=async model=>{try{await api('buy',{method:'POST',body:{item:k,model}});await refresh(true);toast('買好了！');openShop()}catch(e){toast(e.message)}};if(MAP.shop[k].kind==='deco')pickModel(id=>go(id));else go()})}
let choosing=false;function startMove(first){choosing=true;closePanel();const bn=$('#banner')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'banner'}));bn.innerHTML=first?`<b>歡迎來到我的印刷工廠！</b><br>點一塊空地，蓋你自己的印刷工作室（一般地段免費）　<button class="btn sec" id="mvx">等一下再選</button>`:`<b>搬家模式</b>：點一塊空地搬過去（黃金地段 ${MAP.plots.find(p=>p.tier==='gold').price} 金幣、熱鬧地段 ${MAP.plots.find(p=>p.tier==='mid').price} 金幣、一般地段免費）　<button class="btn sec" id="mvx">取消</button>`;bn.style.display='block';
  $('#mvx').onclick=stopMove;dist=Math.max(dist,70);pitch=1}
function stopMove(){choosing=false;const bn=$('#banner');if(bn)bn.style.display='none';dist=26;pitch=.55}
async function claim(p){const coins=town.me.coins;if(p.price>coins){toast(`金幣不夠喔！這塊地要 ${p.price} 金幣，你有 ${coins} 金幣。`);return}
  if(!confirm(`要把工作室蓋在「${p.street} ${p.no} 號」嗎？${p.price?`會花 ${p.price} 金幣。`:'（免費）'}`))return;
  try{await api('claim',{method:'POST',body:{plot:p.id}});stopMove();await refresh(true);pos.set(p.x+Math.sin(p.face)*6,0,p.z+Math.cos(p.face)*6);toast('工作室蓋好了！');openStudio(mine())}catch(e){toast(e.message);refresh(true)}}

/* ---------- 小地圖 ---------- */
const mm=$('#mm'),mx=mm.getContext('2d');const MS=180/220;const w2m=(x,z)=>[90+x*MS,90+z*MS];
function drawMini(){mx.clearRect(0,0,180,180);mx.fillStyle='#bbf7d0';mx.fillRect(0,0,180,180);mx.fillStyle='#9ca3af';mx.fillRect(90-4*MS,90-ROAD_LEN*MS,8*MS,ROAD_LEN*2*MS);mx.fillRect(90-ROAD_LEN*MS,90-4*MS,ROAD_LEN*2*MS,8*MS);mx.fillStyle='#efe3c8';mx.beginPath();mx.arc(90,90,17*MS,0,7);mx.fill();
  MAP.plots.forEach(p=>{const st=town.studios.find(s=>s.plot===p.id);const [x,y]=w2m(p.x,p.z);mx.fillStyle=st?(st.seat===meSeat?'#ea580c':'#3b82f6'):(choosing?{gold:'#f59e0b',mid:'#fdba74',free:'#ffffff'}[p.tier]:'#d6d3d1');mx.fillRect(x-3,y-3,6,6)});
  if(meAv){const [x,y]=w2m(pos.x,pos.z);mx.fillStyle='#dc2626';mx.beginPath();mx.arc(x,y,4,0,7);mx.fill();mx.strokeStyle='#fff';mx.lineWidth=1.5;mx.stroke()}}
mm.onclick=e=>{if(SHOW)return;const r=mm.getBoundingClientRect();const x=(e.clientX-r.left-90)/MS,z=(e.clientY-r.top-90)/MS;if(!blocked(x,z))target=new T.Vector3(x,0,z);else toast('那裡有房子，點旁邊的路吧')};

/* ---------- 按鈕 ---------- */
$('#bhome').onclick=()=>{const st=mine();if(!st||!st.plot){startMove(true);return}const p=PLOT[st.plot];target=new T.Vector3(p.x+Math.sin(p.face)*5.5,0,p.z+Math.cos(p.face)*5.5);openStudio(st)};
$('#bstar').onclick=showStar;{const zb=$('#bzy');const upd=()=>zb.classList.toggle('off',!(window.ZY&&ZY.on()));upd();zb.onclick=()=>{window.ZY&&ZY.toggle();upd()}}$('#bword').onclick=()=>{location.href='index.html'};$('#bout').onclick=()=>{localStorage.removeItem('wq-tok');location.href='index.html'};

/* ---------- 即時更新 ---------- */
let busy=false;async function refresh(force){if(busy&&!force)return;busy=true;try{const old=town;town=await api('town');updHud();
  for(const p of MAP.plots){const st=town.studios.find(s=>s.plot===p.id);const o=plotObj[p.id];const sig=st?sigOf(st):'empty';
    const latest=st&&st.works.find(w=>w.img),oldSt=old.studios.find(s=>s.seat===(st&&st.seat)),oldLatest=oldSt&&oldSt.works.find(w=>w.img);
    if(!o||o.sig!==sig||(o.seat!==(st?st.seat:null))){await placePlot(p)}
    else if(latest&&(!oldLatest||oldLatest.ver!==latest.ver||oldLatest.sess!==latest.sess)){await placePlot(p)}
    if(latest&&oldSt&&(!oldLatest||latest.at>oldLatest.at))celebrate(p.id,st.name)}
  if(JSON.stringify(old.star)!==JSON.stringify(town.star))updBoard();
  if(!SHOW&&meAv&&mine()&&old.studios.find(s=>s.seat===meSeat)&&old.studios.find(s=>s.seat===meSeat).avatar!==mine().avatar)buildMe()}catch(e){}busy=false}
setInterval(refresh,SHOW?5000:9000);
if(!SHOW&&!(mine()&&mine().plot))setTimeout(()=>startMove(true),600);
window.__town={PLOT,view(y,p,d){yaw=y;pitch=p;dist=d},get town(){return town},refresh,openStudio,celebrate,get meAv(){return meAv},get pos(){return pos},scene};
})();
