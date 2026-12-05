/* Word 2021 模擬器 — 圖庫影像（插畫 100 張＋卡片框 12 張）與卡片範本 */
(function(){
const {$,$$,esc,CM}=W;const C=W.C,D=W.D,toast=(...a)=>W.toast(...a);
const BASE='word/gallery/';
const CATS=[
 ['school','校園生活',[['school_reading','看書'],['school_raise_hand','舉手發言'],['school_teacher','老師上課'],['school_playground','操場跑步'],['school_lunch','營養午餐'],['school_library','圖書館'],['school_computer','電腦課'],['school_cleaning','打掃教室'],['school_art','畫畫'],['school_music','吹直笛'],['school_sports_day','運動會'],['school_graduation','畢業']]],
 ['family','家庭生活',[['family_dinner','吃晚餐'],['family_park','公園散步'],['family_cooking','幫忙做菜'],['family_grandparents','爺爺奶奶'],['family_homework','寫功課'],['family_sleep','睡覺'],['family_pet','和小狗玩'],['family_brush_teeth','刷牙'],['family_shopping','逛超市'],['family_travel','出去玩']]],
 ['festival','節慶',[['festival_new_year','過年'],['festival_lantern','元宵節'],['festival_dragon_boat','划龍舟'],['festival_mid_autumn','中秋節'],['festival_birthday','生日'],['festival_christmas','聖誕節'],['festival_mothers_day','母親節'],['festival_fathers_day','父親節'],['festival_teachers_day','教師節'],['festival_halloween','萬聖節'],['festival_fireworks','煙火'],['festival_party','派對']]],
 ['nature','大自然與天氣',[['nature_sunny','晴天'],['nature_rainy','下雨天'],['nature_rainbow','彩虹'],['nature_snow','下雪'],['nature_mountain','高山'],['nature_beach','海邊'],['nature_river','小溪'],['nature_flowers','花田'],['nature_forest','大樹'],['nature_night_sky','星空'],['nature_four_seasons','四季'],['nature_volcano','火山']]],
 ['animal','動物',[['animal_cat','貓'],['animal_dog','狗'],['animal_rabbit','兔子'],['animal_bird','小鳥'],['animal_fish','小丑魚'],['animal_turtle','烏龜'],['animal_butterfly','蝴蝶'],['animal_frog','青蛙'],['animal_panda','熊貓'],['animal_formosan_bear','台灣黑熊'],['animal_blue_magpie','台灣藍鵲'],['animal_leopard_cat','石虎'],['animal_elephant','大象'],['animal_giraffe','長頸鹿'],['animal_lion','獅子'],['animal_penguin','企鵝'],['animal_dolphin','海豚'],['animal_owl','貓頭鷹']]],
 ['food','食物',[['food_bento','便當'],['food_bubble_tea','珍珠奶茶'],['food_xiaolongbao','小籠包'],['food_beef_noodles','牛肉麵'],['food_fruit_basket','水果籃'],['food_breakfast','蛋餅豆漿'],['food_cake','蛋糕'],['food_ice_cream','冰淇淋'],['food_pizza','披薩'],['food_hamburger','漢堡'],['food_vegetables','蔬菜'],['food_rice_ball','飯糰']]],
 ['place','地方與交通',[['place_school','學校'],['place_taipei101','台北 101'],['place_temple','廟'],['place_night_market','夜市'],['place_mrt','捷運'],['place_train_station','火車站'],['place_hospital','醫院'],['place_park','公園'],['place_zoo','動物園'],['place_library','圖書館'],['place_city','城市'],['place_farm','農場']]],
 ['job','職業',[['job_doctor','醫生'],['job_nurse','護理師'],['job_police','警察'],['job_firefighter','消防員'],['job_chef','廚師'],['job_farmer','農夫'],['job_mail_carrier','郵差'],['job_scientist','科學家'],['job_astronaut','太空人'],['job_artist','畫家'],['job_pilot','機師'],['job_engineer','工程師']]],
 ['frame','卡片框',[['frame_birthday','生日'],['frame_thank_you','感謝卡'],['frame_mothers_day','母親節'],['frame_christmas','聖誕節'],['frame_new_year','新年'],['frame_certificate','獎狀'],['frame_invitation','邀請卡'],['frame_nature','大自然'],['frame_ocean','海洋'],['frame_space','太空'],['frame_school','校園'],['frame_animals','動物']]]
];
W.GALLERY=CATS;
document.head.insertAdjacentHTML('beforeend',`<style>
.stockdlg{display:flex;gap:12px;height:420px}.stockdlg .cats{width:130px;flex:none;display:flex;flex-direction:column;gap:2px;overflow-y:auto}
.stockdlg .cats button{text-align:left;padding:7px 10px;border-left:3px solid transparent}.stockdlg .cats button:hover{background:#f3f2f1}.stockdlg .cats button.on{background:#edebe9;border-left-color:#185abd;font-weight:700}
.stockdlg .grid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px;align-content:start;padding:2px}
.stockdlg .card{border:2px solid #e1dfdd;background:#fff;padding:4px;text-align:center;font-size:12px;cursor:pointer;position:relative}.stockdlg .card:hover{border-color:#c7e0f4}.stockdlg .card.on{border-color:#185abd;background:#f0f6ff}
.stockdlg .card img{width:100%;aspect-ratio:1;object-fit:contain;display:block}.stockdlg .card.fr img{aspect-ratio:.707}
.stockdlg .card .ck{position:absolute;right:4px;top:4px;width:18px;height:18px;border-radius:50%;background:#185abd;color:#fff;font-size:12px;line-height:18px;display:none}.stockdlg .card.on .ck{display:block}
.stockdlg .search{margin-bottom:8px}
</style>`);
const all=()=>CATS.flatMap(([c,cn,L])=>L.map(([id,n])=>({id,n,c,cn})));
const loadSize=src=>new Promise(ok=>{const im=new Image();im.onload=()=>ok([im.naturalWidth,im.naturalHeight]);im.onerror=()=>ok([640,640]);im.src=src});
function insertFrame(id){const d=W.dims;const pg=W.pageOfY?W.pageOfY(W.caretPoint().y):0;const el=W.makePic(BASE+id+'.webp',d.pw,d.ph);el.dataset.wrap='behind';el.dataset.alt='卡片框';W.insertFloating(el,0,pg*(d.ph+(W.gap||18)));W.showTab('picfmt');toast('已放上卡片框（文字在後），可以直接在框裡打字。',3000)}
W.insertFrame=insertFrame;
function stockDlg(start){let cat=start||'all';const picked=new Set();
  W.dialog({title:'圖庫影像',width:780,okText:'插入',html:`<div class="search"><input type="text" id="stq" placeholder="搜尋圖片，例如：貓、生日、學校" style="width:100%;height:28px"></div><div class="stockdlg"><div class="cats"><button data-c="all">全部</button>${CATS.map(([c,cn])=>`<button data-c="${c}">${cn}</button>`).join('')}<button data-c="simple">簡單圖案</button></div><div class="grid" id="stg"></div></div><div style="color:#605e5c;font-size:12px;margin-top:6px">點一下選取（可以選很多張），按兩下直接插入。「卡片框」會鋪滿整頁放在文字後面。</div>`,
   init:d=>{const grid=$('#stg',d);const q=$('#stq',d);
    const draw=()=>{$$('.cats button',d).forEach(b=>b.classList.toggle('on',b.dataset.c===cat));const kw=q.value.trim();
      if(cat==='simple'&&!kw){grid.innerHTML=((W.CLIP&&W.CLIP.img)||[]).map(([n,s],i)=>`<div class="card" data-s="${i}"><svg viewBox="0 0 100 100" style="width:100%;aspect-ratio:1">${s}</svg>${esc(n)}<span class="ck">✓</span></div>`).join('')||'<div style="color:#888">沒有簡單圖案。</div>';return}
      let L=all();if(kw)L=L.filter(x=>x.n.includes(kw)||x.cn.includes(kw)||x.id.includes(kw.toLowerCase()));else if(cat!=='all')L=L.filter(x=>x.c===cat);
      grid.innerHTML=L.map(x=>`<div class="card${x.c==='frame'?' fr':''}${picked.has(x.id)?' on':''}" data-id="${x.id}" title="${esc(x.n)}"><img loading="lazy" src="${BASE}t/${x.id}.webp" alt="">${esc(x.n)}<span class="ck">✓</span></div>`).join('')||`<div style="color:#888;padding:20px">找不到「${esc(kw)}」的圖片。</div>`};
    $('.cats',d).onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;q.value='';draw();grid.scrollTop=0};q.oninput=draw;
    grid.onclick=e=>{const c=e.target.closest('.card');if(!c)return;const k=c.dataset.id||('s'+c.dataset.s);if(picked.has(k)){picked.delete(k);c.classList.remove('on')}else{picked.add(k);c.classList.add('on')}};
    grid.ondblclick=e=>{const c=e.target.closest('.card');if(!c)return;picked.clear();picked.add(c.dataset.id||('s'+c.dataset.s));d.querySelector('.ok').click()};draw();setTimeout(()=>q.focus(),50)},
   ok:async d=>{if(!picked.size){toast('請先點選一張圖片。');return false}const ids=[...picked];
    for(const k of ids){if(k.startsWith('frame_')){insertFrame(k);continue}
      if(k.startsWith('s')&&W.CLIP){const s=W.CLIP.img[+k.slice(1)][1];W.insertInline(W.makePic('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">${s}</svg>`),120,120));continue}
      const src=BASE+k+'.webp';const [w,h]=await loadSize(src);const max=ids.length>1?140:220;const sc=Math.min(max/w,max/h);const el=W.makePic(src,Math.round(w*sc),Math.round(h*sc));const it=all().find(x=>x.id===k);if(it)el.dataset.alt=it.n;el.querySelector('img').alt=it?it.n:'';W.insertInline(el)}
    W.showTab('picfmt');W.emit('stock-image',ids.length)}})}
W.stockDlg=stockDlg;
D.picture=a=>W.menu(a,[{h:'插入圖片來源'},{l:'此裝置(D)...',ic:'folder',run:()=>W.pickPicFile()},{l:'圖庫影像(S)...',ic:'picture',run:()=>stockDlg()},{l:'卡片框(F)...',ic:'picture',run:()=>stockDlg('frame')},{l:'線上圖片(O)...',ic:'weblayout',run:()=>toast('教室練習版不連網路找圖。可以改用「圖庫影像」，或從電腦挑圖片。')}]);
/* 卡片範本：開新文件時就有卡片框 */
const TPLS=[['frame_birthday','生日卡片（花邊）','<p class="ptitle" style="text-align:center;font-size:40pt;color:#e8467c">生日快樂</p><p style="text-align:center;font-size:16pt">親愛的＿＿＿：</p><p style="text-align:center;font-size:16pt">祝你生日快樂，天天開心！</p><p style="text-align:right;font-size:14pt">＿＿＿ 敬上</p>'],
 ['frame_thank_you','感謝卡','<p class="ptitle" style="text-align:center;font-size:40pt;color:#c0504d">謝謝你</p><p style="font-size:16pt">親愛的＿＿＿：</p><p style="font-size:16pt">謝謝你……</p><p style="text-align:right;font-size:14pt">＿＿＿ 敬上</p>'],
 ['frame_mothers_day','母親節卡片','<p class="ptitle" style="text-align:center;font-size:40pt;color:#d6336c">媽媽我愛您</p><p style="font-size:16pt">親愛的媽媽：</p><p style="font-size:16pt">母親節快樂！</p><p style="text-align:right;font-size:14pt">＿＿＿ 敬上</p>'],
 ['frame_christmas','聖誕卡片','<p class="ptitle" style="text-align:center;font-size:40pt;color:#c00000">聖誕快樂</p><p style="text-align:center;font-size:16pt">Merry Christmas!</p>'],
 ['frame_new_year','新年賀卡','<p class="ptitle" style="text-align:center;font-size:44pt;color:#c00000">新年快樂</p><p style="text-align:center;font-size:18pt">恭喜發財　萬事如意</p>'],
 ['frame_certificate','獎狀','<p class="ptitle" style="text-align:center;font-size:48pt;color:#bf8f00;margin-top:120pt">獎　狀</p><p style="font-size:18pt;line-height:2">＿＿＿ 同學在＿＿＿＿＿＿＿表現優異，特頒此狀，以資鼓勵。</p><p style="text-align:right;font-size:16pt">東新國小</p>'],
 ['frame_invitation','邀請卡','<p class="ptitle" style="text-align:center;font-size:40pt;color:#2f5597">邀請卡</p><p style="font-size:16pt">時間：</p><p style="font-size:16pt">地點：</p><p style="font-size:16pt">歡迎你一起來！</p>'],
 ['frame_space','太空海報','<p class="ptitle" style="text-align:center;font-size:40pt;color:#203864">我的太空探險</p><p style="font-size:16pt"><br></p>']];
if(W.TPL){TPLS.forEach(([f,n,b])=>W.TPL.push({n,th:`<img src="${BASE}t/${f}.webp" style="width:100%;height:100%;object-fit:contain">`,b,s:{size:'A4',orient:'portrait',mt:3.6,mb:3.6,ml:3.4,mr:3.4},k:()=>{const pw=Math.round(21*CM),ph=Math.round(29.7*CM);return `<div class="wobj pic" contenteditable="false" data-wrap="behind" data-alt="卡片框" style="left:0px;top:0px;width:${pw}px;height:${ph}px"><img src="${BASE}${f}.webp" alt="卡片框"></div>`}}))}
})();
