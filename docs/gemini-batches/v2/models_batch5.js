/**
 * W3D 圖庫 3D 模型 - Batch 5（食物 + 運動與玩具 Part 1，共 20 個）
 *
 * 1.  cupcake          | 杯子蛋糕     | 食物
 * 2.  watermelon       | 西瓜         | 食物
 * 3.  banana           | 香蕉         | 食物
 * 4.  strawberry       | 草莓         | 食物
 * 5.  donut            | 甜甜圈       | 食物
 * 6.  ice_cream        | 冰淇淋       | 食物
 * 7.  hamburger        | 漢堡         | 食物
 * 8.  bubble_tea       | 珍珠奶茶     | 食物
 * 9.  bento            | 便當         | 食物
 * 10. xiaolongbao      | 小籠包       | 食物
 * 11. pineapple        | 鳳梨         | 食物
 * 12. pizza            | 披薩         | 食物
 * 13. onigiri          | 飯糰         | 食物
 * 14. soccer_ball      | 足球         | 運動與玩具
 * 15. basketball       | 籃球         | 運動與玩具
 * 16. baseball_set     | 棒球和球棒   | 運動與玩具
 * 17. badminton_racket | 羽球拍       | 運動與玩具
 * 18. building_blocks  | 積木         | 運動與玩具
 * 19. spinning_top     | 陀螺         | 運動與玩具
 * 20. teddy_bear       | 泰迪熊       | 運動與玩具
 */

// 1. 杯子蛋糕
W3D.add('cupcake', '杯子蛋糕', '食物', T => {
  const g = new T.Group();
  const cup = mat(T, '#ff8599', { roughness: .62 });
  const rib = mat(T, '#f06880', { roughness: .65 });
  const cream1 = mat(T, '#fff5f8', { roughness: .42 });
  const cream2 = mat(T, '#ffc4d6', { roughness: .42 });
  const cherry = mat(T, '#d9162a', { roughness: .18 });
  // 皺褶蛋糕紙杯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .4, .58, 28), cup, [0, .29, 0]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, capsule(T, .035, .52, 10), rib, [Math.cos(a) * .47, .29, Math.sin(a) * .47], [Math.sin(a) * 14 * D, 0, -Math.cos(a) * 14 * D]));
  }
  // 蓬鬆旋轉鮮奶油（3 層）
  g.add(mk(T, new T.TorusGeometry(.44, .16, 16, 28), cream1, [0, .64, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.32, .14, 16, 26), cream2, [0, .86, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.24, .34, 20), cream1, [0, 1.1, 0]));
  // 亮面紅櫻桃與彎梗
  g.add(mk(T, new T.SphereGeometry(.14, 20, 16), cherry, [0, 1.34, 0]));
  g.add(mk(T, new T.SphereGeometry(.035, 10, 8), mat(T, '#ffffff', { roughness: .1 }), [-.045, 1.39, .1]));
  g.add(mk(T, tube(T, [[0, 1.44, 0], [.05, 1.6, 0], [.14, 1.66, 0]], .016, 12, 8, false), mat(T, '#4e342e', { roughness: .6 })));
  // 8 顆彩色糖針
  const cols = ['#ffca28', '#4fc3f7', '#66bb6a', '#ab47bc', '#ff7043', '#ffee58', '#ec407a', '#26c6da'];
  cols.forEach((c, i) => {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, capsule(T, .02, .06, 8), mat(T, c, { roughness: .3 }), [Math.cos(a) * .44, .74 + (i % 2) * .18, Math.sin(a) * .44], [25 * D, a, 45 * D]));
  });
  return g;
});

// 2. 西瓜
W3D.add('watermelon', '西瓜', '食物', T => {
  const g = new T.Group();
  const rind = mat(T, '#2e8540', { roughness: .42 });
  const stripe = mat(T, '#1b5e20', { roughness: .45 });
  const white = mat(T, '#eef8e8', { roughness: .55 });
  const flesh = mat(T, '#f24b4b', { roughness: .35 });
  const seed = mat(T, '#211d1c', { roughness: .22 });
  // 厚實半圓切片西瓜（立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .34, 32, 1, false, 0, Math.PI), rind, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.82, .82, .36, 32, 1, false, 0, Math.PI), white, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .38, 32, 1, false, 0, Math.PI), flesh, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  // 外皮深綠條紋（5 條）
  [-60, -30, 0, 30, 60].forEach(deg => {
    const a = deg * D;
    g.add(mk(T, rbox(T, .08, .05, .36, .01, 2), stripe, [Math.sin(a) * .91, .92 - Math.cos(a) * .91, 0], [0, 0, a]));
  });
  // 正反面 14 顆立體西瓜籽
  [[-.38, .64], [-.14, .48], [.14, .48], [.38, .64], [-.24, .78], [0, .72], [.24, .78]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), seed, [x, y, .195], [0, 0, 0], [.65, 1.35, .45]));
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), seed, [x, y, -.195], [0, 0, 0], [.65, 1.35, .45]));
  });
  return g;
});

// 3. 香蕉
W3D.add('banana', '香蕉', '食物', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffe140', { roughness: .38 });
  const ridge = mat(T, '#f2c724', { roughness: .4 });
  const green = mat(T, '#8bc34a', { roughness: .5 });
  const tip = mat(T, '#5d4037', { roughness: .7 });
  // 4 根一串飽滿彎曲香蕉（貼地 y=0）
  [-.33, -.11, .11, .33].forEach((dx, i) => {
    g.add(mk(T, tube(T, [
      [dx * .9, 1.28, -.16],
      [dx * 1.05, .8, .28],
      [dx * 1.12, .28, .22],
      [dx * 1.08, .12, -.12]
    ], .12, 22, 14, false), yellow));
    g.add(mk(T, tube(T, [
      [dx * .9, 1.28, -.06],
      [dx * 1.05, .8, .38],
      [dx * 1.12, .28, .32],
      [dx * 1.08, .12, -.02]
    ], .028, 18, 8, false), ridge));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), tip, [dx * 1.08, .1, -.16]));
    g.add(mk(T, capsule(T, .048, .14, 10), green, [dx * .85, 1.34, -.18], [-22 * D, 0, (1.5 - i) * 6 * D]));
  });
  // 頂部香蕉柄
  g.add(mk(T, rbox(T, .54, .14, .18, .05, 3), tip, [0, 1.44, -.22]));
  g.add(mk(T, capsule(T, .06, .16, 12), green, [0, 1.54, -.24], [-18 * D, 0, 0]));
  return g;
});

// 4. 草莓
W3D.add('strawberry', '草莓', '食物', T => {
  const g = new T.Group();
  const red = mat(T, '#e63232', { roughness: .3 });
  const seed = mat(T, '#ffe588', { roughness: .4 });
  const leaf = mat(T, '#46a84c', { roughness: .52 });
  const stem = mat(T, '#2e7d32', { roughness: .6 });
  // 圓潤水滴旋轉體草莓（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.14, .06], [.34, .28], [.52, .58], [.6, .88], [.54, 1.12], [.34, 1.26], [0, 1.3]
  ], 30), red));
  // 18 顆立體小黃籽
  for (let row = 0; row < 3; row++) {
    const n = row === 0 ? 4 : 7;
    const y = .3 + row * .32;
    const rad = row === 0 ? .34 : (row === 1 ? .52 : .58);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + row * .4;
      g.add(mk(T, new T.SphereGeometry(.036, 12, 10), seed, [Math.cos(a) * rad, y, Math.sin(a) * rad], [0, 0, 0], [.7, 1.2, .7]));
    }
  }
  // 7 片柔美微捲綠萼片與果蒂
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), leaf, [Math.cos(a) * .28, 1.26, Math.sin(a) * .28], [Math.sin(a) * 32 * D, -a, -Math.cos(a) * 32 * D], [1.3, .22, .65]));
  }
  g.add(mk(T, tube(T, [[0, 1.28, 0], [.03, 1.46, 0], [.1, 1.56, 0]], .045, 14, 10, false), stem));
  return g;
});

// 5. 甜甜圈
W3D.add('donut', '甜甜圈', '食物', T => {
  const g = new T.Group();
  const dough = mat(T, '#eab56c', { roughness: .58 });
  const icing = mat(T, '#ff7ca8', { roughness: .28 });
  // 圓潤甜甜圈直接穩立於 y=0（無多餘白盤）
  g.add(mk(T, new T.TorusGeometry(.52, .26, 22, 36), dough, [0, .78, 0]));
  g.add(mk(T, new T.TorusGeometry(.52, .268, 22, 36), icing, [0, .8, .03], [0, 0, 0], [1, 1, .86]));
  // 融化滴落的粉紅糖霜水滴（8 顆）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), icing, [Math.cos(a) * .72, .78 + Math.sin(a) * .72, .12], [0, 0, 0], [1, 1, .6]));
  }
  // 16 顆彩色立體糖針
  const cols = ['#ffeb3b', '#4fc3f7', '#ffffff', '#69f0ae', '#ff7043', '#ab47bc'];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = i % 2 === 0 ? .56 : .44;
    g.add(mk(T, capsule(T, .022, .08, 8), mat(T, cols[i % cols.length], { roughness: .28 }), [Math.cos(a) * rad, .8 + Math.sin(a) * rad, .275], [0, 0, a + 35 * D]));
  }
  return g;
});

// 6. 冰淇淋
W3D.add('ice_cream', '冰淇淋', '食物', T => {
  const g = new T.Group();
  const cone = mat(T, '#e3a354', { roughness: .58 });
  const rim = mat(T, '#c98538', { roughness: .6 });
  const s1 = mat(T, '#ff9eb5', { roughness: .42 });
  const s2 = mat(T, '#b8f5cd', { roughness: .42 });
  const choco = mat(T, '#5d3a24', { roughness: .35 });
  const cherry = mat(T, '#d9162a', { roughness: .18 });
  // 甜筒與小型冰杯架（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.28, 0], [.24, .18], [.12, .22], [0, .22]], 22), mat(T, '#90caf9', { roughness: .35 })));
  g.add(mk(T, new T.ConeGeometry(.42, 1.06, 26), cone, [0, .64, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.41, .042, 12, 26), rim, [0, 1.14, 0], [90 * D, 0, 0]));
  // 兩大球蓬鬆雙色冰淇淋 + 融化波浪下緣球
  g.add(mk(T, new T.SphereGeometry(.44, 26, 20), s1, [0, 1.4, 0]));
  g.add(mk(T, new T.SphereGeometry(.36, 24, 18), s2, [0, 1.86, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.125, 16, 12), s1, [Math.cos(a) * .38, 1.19, Math.sin(a) * .38]));
    g.add(mk(T, new T.SphereGeometry(.095, 14, 10), s2, [Math.cos(a) * .3, 1.66, Math.sin(a) * .3]));
  }
  // 巧克力餅乾捲心酥、櫻桃與彩米
  g.add(mk(T, capsule(T, .042, .48, 12), choco, [.26, 2.08, 0], [0, 0, -28 * D]));
  g.add(mk(T, new T.SphereGeometry(.125, 18, 14), cherry, [0, 2.26, 0]));
  g.add(mk(T, tube(T, [[0, 2.36, 0], [-.06, 2.5, 0]], .015, 10, 8, false), choco));
  return g;
});

// 7. 漢堡
W3D.add('hamburger', '漢堡', '食物', T => {
  const g = new T.Group();
  const bun = mat(T, '#eba64b', { roughness: .52 });
  const patty = mat(T, '#6e3b1e', { roughness: .75 });
  const cheese = mat(T, '#ffca28', { roughness: .35 });
  const lettuce = mat(T, '#62c45e', { roughness: .55 });
  const tomato = mat(T, '#e53935', { roughness: .28 });
  const sesame = mat(T, '#fff9e0', { roughness: .45 });
  // 圓潤下麵包（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.62, 0], [.74, .08], [.74, .22], [0, .24]], 28), bun));
  // 波浪生菜葉緣（10 片圓潤綠葉）
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .06, 24), lettuce, [0, .27, 0]));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 14, 10), lettuce, [Math.cos(a) * .72, .27 + (i % 2) * .04, Math.sin(a) * .72], [0, 0, 0], [1, .35, 1]));
  }
  // 厚實多汁漢堡排、圓角融化起司片與番茄片
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .22, 28), patty, [0, .42, 0]));
  g.add(mk(T, rbox(T, 1.26, .06, 1.26, .04, 3), cheese, [0, .56, 0], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.68, .68, .1, 26), tomato, [0, .64, 0]));
  // 飽滿圓頂上麵包與 12 顆白芝麻
  g.add(mk(T, new T.SphereGeometry(.76, 30, 20, 0, Math.PI * 2, 0, Math.PI * .52), bun, [0, .69, 0], [0, 0, 0], [1, .68, 1]));
  for (let i = 0; i < 12; i++) {
    const ring = i < 4 ? .22 : .46;
    const a = (i < 4 ? i / 4 : (i - 4) / 8) * Math.PI * 2;
    const y = i < 4 ? 1.18 : 1.08;
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), sesame, [Math.cos(a) * ring, y, Math.sin(a) * ring], [0, a, 0], [1.4, .45, .75]));
  }
  return g;
});

// 8. 珍珠奶茶
W3D.add('bubble_tea', '珍珠奶茶', '食物', T => {
  const g = new T.Group();
  const tea = mat(T, '#d9a673', { roughness: .32 });
  const cupG = mat(T, '#ffffff', { transparent: true, opacity: .35, roughness: .1, side: 2 });
  const pearl = mat(T, '#1f1612', { roughness: .2 });
  const lid = mat(T, '#fff59d', { roughness: .35 });
  const straw = mat(T, '#ff6b4a', { roughness: .35 });
  // 奶茶內杯與透明外杯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.5, .37, 1.24, 28), tea, [0, .63, 0]));
  g.add(mk(T, new T.CylinderGeometry(.53, .39, 1.3, 28, 1, true), cupG, [0, .65, 0]));
  // 底部滿滿兩層黑糖珍珠（16 顆）
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const row = i % 2;
    const rad = row === 0 ? .33 : .36;
    g.add(mk(T, new T.SphereGeometry(.088, 14, 12), pearl, [Math.cos(a) * rad, .12 + row * .14, Math.sin(a) * rad]));
  }
  // 封膜、圓頂透明杯蓋與杯緣
  g.add(mk(T, new T.CylinderGeometry(.56, .54, .07, 28), lid, [0, 1.31, 0]));
  g.add(mk(T, new T.TorusGeometry(.55, .035, 10, 28), mat(T, '#ffffff', { roughness: .2 }), [0, 1.34, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.51, 26, 16, 0, Math.PI * 2, 0, Math.PI * .5), cupG, [0, 1.34, 0], [0, 0, 0], [1, .62, 1]));
  // 粗珍奶吸管與可愛杯身笑臉
  g.add(mk(T, new T.CylinderGeometry(.078, .078, 1.0, 20), straw, [.12, 1.66, 0], [0, 0, -14 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), pearl, [s * .14, .78, .47]));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#ff9aa8', { roughness: .5 }), [s * .23, .7, .45], [0, 0, 0], [1.1, .65, .4]));
  });
  return g;
});

// 9. 便當
W3D.add('bento', '便當', '食物', T => {
  const g = new T.Group();
  const box = mat(T, '#cf322d', { roughness: .35 });
  const inside = mat(T, '#263238', { roughness: .42 });
  const rice = mat(T, '#ffffff', { roughness: .75 });
  // 圓角便當盒與隔間（貼地 y=0）
  g.add(mk(T, rbox(T, 1.6, .38, 1.16, .08, 4), box, [0, .19, 0]));
  g.add(mk(T, rbox(T, 1.46, .3, 1.02, .05, 3), inside, [0, .25, 0]));
  g.add(mk(T, rbox(T, .05, .28, 1.0, .01, 2), box, [.04, .25, 0]));
  // 左側飽滿白飯、黑芝麻與紅酸梅
  g.add(mk(T, rbox(T, .66, .24, .9, .08, 3), rice, [-.36, .32, 0]));
  g.add(mk(T, new T.SphereGeometry(.095, 16, 12), mat(T, '#e53935', { roughness: .4 }), [-.36, .46, 0]));
  [[-.48, .2], [-.24, -.2], [-.44, -.24], [-.22, .22]].forEach(([x, z]) => {
    g.add(mk(T, new T.SphereGeometry(.02, 8, 6), inside, [x, .445, z]));
  });
  // 右側豐富配菜：炸雞排、3 塊玉子燒、花椰菜、兩顆小番茄、章魚熱狗
  g.add(mk(T, rbox(T, .56, .2, .38, .07, 3), mat(T, '#d98236', { roughness: .65 }), [.42, .35, .22]));
  [-.36, -.22, -.08].forEach(z => {
    g.add(mk(T, rbox(T, .26, .18, .11, .03, 2), mat(T, '#ffd24d', { roughness: .48 }), [.25, .35, z]));
  });
  [[.56, .38, -.26, .11], [.62, .42, -.16, .09], [.5, .42, -.18, .09]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 12), mat(T, '#43a047', { roughness: .7 }), [x, y, z]));
  });
  g.add(mk(T, new T.SphereGeometry(.095, 16, 12), mat(T, '#ef5350', { roughness: .25 }), [.58, .36, .02]));
  // 一雙木筷與筷架
  g.add(mk(T, rbox(T, .14, .06, .22, .02, 2), mat(T, '#42a5f5', { roughness: .35 }), [.48, .03, .76]));
  [-.05, .05].forEach(dz => {
    g.add(mk(T, capsule(T, .02, 1.48, 10), mat(T, '#d7a86e', { roughness: .55 }), [0, .06, .76 + dz], [0, 0, 90 * D]));
  });
  return g;
});

// 10. 小籠包
W3D.add('xiaolongbao', '小籠包', '食物', T => {
  const g = new T.Group();
  const bamboo = mat(T, '#d9ab72', { roughness: .68 });
  const rim = mat(T, '#b5844a', { roughness: .7 });
  const paper = mat(T, '#fff9eb', { roughness: .8 });
  const bao = mat(T, '#fff6e3', { roughness: .52 });
  const pleat = mat(T, '#f0dfc0', { roughness: .55 });
  // 加高厚實竹蒸籠（貼地 y=0，不再扁平！）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .56, 30, 1, true), bamboo, [0, .28, 0], [0, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.CylinderGeometry(.9, .9, .18, 30), paper, [0, .14, 0]));
  [.06, .28, .54].forEach(y => {
    g.add(mk(T, new T.TorusGeometry(.92, .055, 12, 32), y === .28 ? rim : bamboo, [0, y, 0], [90 * D, 0, 0]));
  });
  // 5 顆飽滿立體小籠包（含頂部皺褶提結）
  [[0, 0], [.44, .04], [-.44, .04], [0, .44], [0, -.44]].forEach(([x, z]) => {
    g.add(mk(T, lathe(T, [
      [0, 0], [.25, 0], [.28, .14], [.22, .3], [.1, .42], [.06, .48], [0, .46]
    ], 22), bao, [x, .24, z]));
    g.add(mk(T, new T.TorusGeometry(.055, .022, 8, 16), pleat, [x, .68, z], [90 * D, 0, 0]));
  });
  // 蒸籠邊緣一雙木筷與小熱氣球
  [-.06, .06].forEach(dz => {
    g.add(mk(T, capsule(T, .022, 1.56, 10), mat(T, '#8d5b34', { roughness: .55 }), [0, .61, .78 + dz], [0, 0, 90 * D]));
  });
  [[0, .98, 0, .1], [.18, 1.18, .08, .08], [-.14, 1.32, -.06, .065]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 12), mat(T, '#ffffff', { transparent: true, opacity: .65, roughness: .8 }), [x, y, z]));
  });
  return g;
});

// 11. 鳳梨
W3D.add('pineapple', '鳳梨', '食物', T => {
  const g = new T.Group();
  const body = mat(T, '#ffb81c', { roughness: .48 });
  const eye = mat(T, '#d97b16', { roughness: .55 });
  const l1 = mat(T, '#43a047', { roughness: .52 });
  const l2 = mat(T, '#62c45e', { roughness: .52 });
  // 飽滿橢圓鳳梨身（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), body, [0, .68, 0], [0, 0, 0], [.95, 1.24, .95]));
  // 16 顆立體菱格鳳梨鱗目
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + row * .39;
      g.add(mk(T, new T.SphereGeometry(.085, 12, 10), eye, [Math.cos(a) * .48, .48 + row * .38, Math.sin(a) * .48]));
    }
  }
  // 12 片雙層劍形茂密冠芽葉
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const outer = i % 2 === 0;
    const tilt = outer ? 44 * D : 20 * D;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), outer ? l1 : l2, [Math.cos(a) * (outer ? .22 : .12), outer ? 1.48 : 1.62, Math.sin(a) * (outer ? .22 : .12)], [Math.sin(a) * tilt, -a, -Math.cos(a) * tilt], [.52, 2.2, .18]));
  }
  return g;
});

// 12. 披薩
W3D.add('pizza', '披薩', '食物', T => {
  const g = new T.Group();
  const crust = mat(T, '#df9648', { roughness: .62 });
  const cheese = mat(T, '#ffd038', { roughness: .38 });
  const sauce = mat(T, '#d93626', { roughness: .42 });
  const pep = mat(T, '#c92a2a', { roughness: .35 });
  const green = mat(T, '#46a84c', { roughness: .45 });
  const mush = mat(T, '#f5ebd6', { roughness: .6 });
  // 厚實立體披薩切片（微抬 24 度展現豐富配料與厚度，貼地 y=0）
  const p = new T.Group();
  p.position.set(0, .44, 0);
  p.rotation.x = 24 * D;
  const s = new T.Shape();
  s.moveTo(-.78, -.78); s.lineTo(.78, -.78); s.lineTo(0, .9); s.closePath();
  p.add(mk(T, new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }), crust, [0, 0, 0], [90 * D, 0, 0]));
  const s2 = new T.Shape();
  s2.moveTo(-.68, -.68); s2.lineTo(.68, -.68); s2.lineTo(0, .82); s2.closePath();
  p.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: false }), sauce, [0, .04, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), cheese, [0, .08, 0], [90 * D, 0, 0]));
  // 蓬鬆烤餅皮外緣
  p.add(mk(T, capsule(T, .15, 1.48, 18), crust, [0, .04, -.76], [0, 0, 90 * D]));
  // 6 片義式臘腸、青椒圈、蘑菇片與融化起司滴
  [[-.3, -.42], [.3, -.42], [0, -.12], [-.18, .22], [.18, .22], [0, .54]].forEach(([x, z]) => {
    p.add(mk(T, new T.CylinderGeometry(.13, .13, .045, 18), pep, [x, .11, z]));
  });
  [[-.02, -.48], [.26, -.08], [-.28, -.06], [.04, .34]].forEach(([x, z]) => {
    p.add(mk(T, new T.TorusGeometry(.085, .024, 8, 16), green, [x, .115, z], [90 * D, 0, 0]));
  });
  [[-.42, -.46], [.42, -.44], [0, .08]].forEach(([x, z]) => {
    p.add(mk(T, new T.SphereGeometry(.075, 14, 10), mush, [x, .115, z], [0, 0, 0], [1.2, .45, 1]));
  });
  g.add(p);
  return g;
});

// 13. 飯糰
W3D.add('onigiri', '飯糰', '食物', T => {
  const g = new T.Group();
  const rice = mat(T, '#fafaf8', { roughness: .75 });
  const nori = mat(T, '#1e2b22', { roughness: .65 });
  const salmon = mat(T, '#ff8666', { roughness: .48 });
  const dark = mat(T, '#1f1c1b', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤三角飯糰主體（貼地 y=0）
  const s = new T.Shape();
  s.moveTo(-.66, 0); s.quadraticCurveTo(-.78, .1, -.66, .3);
  s.lineTo(-.12, 1.18); s.quadraticCurveTo(0, 1.32, .12, 1.18);
  s.lineTo(.66, .3); s.quadraticCurveTo(.78, .1, .66, 0); s.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .44, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 4 }), rice, [0, .09, -.22]));
  // 下方海苔片
  g.add(mk(T, rbox(T, .66, .54, .65, .04, 3), nori, [0, .28, 0]));
  // 頂部鮭魚鬆與可愛微笑臉
  [[-.06, 1.36, 0], [.06, 1.34, .03], [0, 1.39, -.03]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), salmon, [x, y, z]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [s * .2, .8, .31]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .185, .82, .365]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 10), mat(T, '#ff9aa8', { roughness: .5 }), [s * .33, .69, .29], [0, 0, 0], [1.15, .65, .4]));
  });
  g.add(mk(T, tube(T, [[-.08, .72, .32], [0, .68, .34], [.08, .72, .32]], .016, 10, 8, false), dark));
  // 表面點綴黑芝麻
  [[-.34, .92], [.34, .92], [-.18, 1.08], [.18, 1.08], [-.44, .58], [.44, .58]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.024, 10, 8), dark, [x, y, .31]));
  });
  return g;
});

// 14. 足球
W3D.add('soccer_ball', '足球', '運動與玩具', T => {
  const g = new T.Group();
  const white = mat(T, '#fafafa', { roughness: .35 });
  const black = mat(T, '#212529', { roughness: .42 });
  // 圓滑足球本體（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.68, 32, 24), white, [0, .68, 0]));
  // 12 塊黑色正五邊形貼片 + 6 條白色拼接縫
  const dirs = [
    [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
    [.65, .65, .38], [-.65, .65, .38], [.65, -.65, .38], [-.65, -.65, .38],
    [.65, .65, -.38], [-.65, .65, -.38], [.65, -.65, -.38], [-.65, -.65, -.38]
  ];
  dirs.forEach(([dx, dy, dz]) => {
    const v = new T.Vector3(dx, dy, dz).normalize().multiplyScalar(.665);
    const m = mk(T, new T.CylinderGeometry(.2, .2, .06, 5), black, [v.x, .68 + v.y, v.z]);
    m.lookAt(v.x * 2, .68 + v.y * 2, v.z * 2);
    m.rotateX(90 * D);
    g.add(m);
  });
  for (let i = 0; i < 3; i++) {
    g.add(mk(T, new T.TorusGeometry(.682, .01, 8, 32), mat(T, '#cfd8dc', { roughness: .5 }), [0, .68, 0], [i === 1 ? 90 * D : 0, i === 2 ? 90 * D : 0, 0]));
  }
  return g;
});

// 15. 籃球
W3D.add('basketball', '籃球', '運動與玩具', T => {
  const g = new T.Group();
  const orange = mat(T, '#ef6c14', { roughness: .58 });
  const seam = mat(T, '#1e1c1a', { roughness: .5 });
  // 圓滑籃球直接立於 y=0（無多餘底座）
  g.add(mk(T, new T.SphereGeometry(.68, 32, 24), orange, [0, .68, 0]));
  // 經典籃球十字與雙側弧形縫線
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0]));
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0], [0, 90 * D, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.46, .022, 10, 30), seam, [s * .5, .68, 0], [0, 90 * D, 0]));
  });
  // 氣嘴孔與環繞紋理點
  g.add(mk(T, new T.CylinderGeometry(.032, .032, .02, 14), seam, [0, 1.355, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 22.5 * D;
    g.add(mk(T, new T.SphereGeometry(.024, 10, 8), mat(T, '#d85c08', { roughness: .6 }), [Math.cos(a) * .675, .68 + Math.sin(a) * .2, Math.sin(a) * .64]));
  }
  return g;
});

// 16. 棒球和球棒
W3D.add('baseball_set', '棒球和球棒', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#deb072', { roughness: .48 });
  const grip = mat(T, '#263238', { roughness: .75 });
  const ball = mat(T, '#fafafa', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .5 });
  // 無大圓盤底座！木質球棒自然斜躺在地上（貼地 y=0）
  const bat = new T.Group();
  bat.position.set(-.1, .16, -.12);
  bat.rotation.set(0, -18 * D, 84 * D);
  bat.add(mk(T, lathe(T, [
    [0, 0], [.095, 0], [.095, .06], [.058, .08], [.058, .66],
    [.13, 1.48], [.145, 1.82], [.11, 1.92], [0, 1.94]
  ], 26), wood, [0, -.95, 0]));
  bat.add(mk(T, new T.CylinderGeometry(.062, .062, .56, 20), grip, [0, -.58, 0]));
  [-.82, -.66, -.5, -.34].forEach(y => {
    bat.add(mk(T, new T.TorusGeometry(.064, .01, 8, 18), mat(T, '#455a64', { roughness: .7 }), [0, y, 0], [90 * D, 0, 0]));
  });
  g.add(bat);
  // 白色棒球與立體紅縫線（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.26, 26, 20), ball, [.36, .26, .34]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 10, 26), red, [.48, .26, .34], [0, 90 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 10, 26), red, [.24, .26, .34], [0, 90 * D, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, rbox(T, .04, .014, .014, .004, 2), red, [.48, .26 + Math.sin(a) * .21, .34 + Math.cos(a) * .21], [a, 0, 0]));
  }
  return g;
});

// 17. 羽球拍
W3D.add('badminton_racket', '羽球拍', '運動與玩具', T => {
  const g = new T.Group();
  const frame = mat(T, '#2484e5', { roughness: .32, metalness: .3 });
  const accent = mat(T, '#ffca28', { roughness: .35 });
  const grip = mat(T, '#263238', { roughness: .75 });
  const str = mat(T, '#eceff1', { roughness: .5 });
  const white = mat(T, '#ffffff', { roughness: .55 });
  // 無大圓盤底座！羽球拍直接平斜放於地面 y=0，一旁放著精緻羽毛球
  const r = new T.Group();
  r.position.set(-.14, .09, .08);
  r.rotation.set(82 * D, 0, -18 * D);
  r.add(mk(T, capsule(T, .062, .42, 16), grip, [0, -.72, 0]));
  r.add(mk(T, new T.CylinderGeometry(.07, .07, .05, 16), accent, [0, -.96, 0]));
  r.add(mk(T, capsule(T, .026, .66, 12), mat(T, '#cfd8dc', { metalness: .72, roughness: .22 }), [0, -.12, 0]));
  r.add(mk(T, new T.TorusGeometry(.44, .036, 12, 32), frame, [0, .68, 0], [0, 0, 0], [.82, 1.08, 1]));
  // 細緻拍網線（縱 5 條 + 橫 5 條）
  [-.24, -.12, 0, .12, .24].forEach(x => {
    r.add(mk(T, capsule(T, .006, .78 - Math.abs(x) * .8, 6), str, [x, .68, 0]));
  });
  [-.3, -.15, 0, .15, .3].forEach(y => {
    r.add(mk(T, capsule(T, .006, .64 - Math.abs(y) * .5, 6), str, [0, .68 + y, 0], [0, 0, 90 * D]));
  });
  g.add(r);
  // 羽毛球（軟木球頭 + 紅條紋 + 8 根立體羽毛，貼地 y=0）
  const sc = new T.Group();
  sc.position.set(.58, .12, .38);
  sc.rotation.z = -18 * D;
  sc.add(mk(T, new T.SphereGeometry(.11, 18, 14), white));
  sc.add(mk(T, new T.TorusGeometry(.108, .016, 8, 18), mat(T, '#e53935', { roughness: .4 }), [0, .06, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    sc.add(mk(T, capsule(T, .016, .32, 8), white, [Math.cos(a) * .13, .22, Math.sin(a) * .13], [Math.sin(a) * 26 * D, 0, -Math.cos(a) * 26 * D]));
  }
  sc.add(mk(T, new T.TorusGeometry(.19, .012, 8, 20), white, [0, .32, 0], [90 * D, 0, 0]));
  g.add(sc);
  return g;
});

// 18. 積木
W3D.add('building_blocks', '積木', '運動與玩具', T => {
  const g = new T.Group();
  const m = c => mat(T, c, { roughness: .45 });
  // 圓潤原木感彩色積木城堡（全部使用 rbox，貼地 y=0）
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#ef5350'), [-.58, .27, 0]));
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#42a5f5'), [0, .27, 0]));
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#66bb6a'), [.58, .27, 0]));
  // 積木上的凸起圓點裝飾
  [-.58, 0, .58].forEach((x, i) => {
    g.add(mk(T, new T.CylinderGeometry(.11, .11, .04, 18), m('#ffffff'), [x, .27, .275], [90 * D, 0, 0]));
  });
  // 中層橫樑、圓柱與拱門感
  g.add(mk(T, rbox(T, 1.2, .26, .48, .05, 3), m('#ffca28'), [-.26, .67, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .56, 22), m('#ab47bc'), [.58, .82, 0]));
  g.add(mk(T, rbox(T, .48, .48, .48, .05, 3), m('#ff7043'), [-.26, 1.04, 0]));
  g.add(mk(T, new T.ConeGeometry(.4, .5, 4), m('#26c6da'), [-.26, 1.53, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.28, .44, 22), m('#ec407a'), [.58, 1.32, 0]));
  // 前方散落的小積木與小木球（貼地 y=0）
  g.add(mk(T, rbox(T, .34, .34, .34, .05, 3), m('#ffee58'), [-.44, .17, .66], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .34, 20), m('#29b6f6'), [.28, .17, .68]));
  g.add(mk(T, new T.SphereGeometry(.14, 18, 14), m('#ff8a80'), [-.06, .14, .74]));
  return g;
});

// 19. 陀螺
W3D.add('spinning_top', '陀螺', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#ecc082', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const blue = mat(T, '#2484e5', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const green = mat(T, '#46a84c', { roughness: .35 });
  const metal = mat(T, '#dce4e8', { metalness: .8, roughness: .18 });
  // 圓滑旋轉體（lathe）台灣彩繪木陀螺（尖端立於 y=0）
  g.add(mk(T, new T.ConeGeometry(.085, .28, 22), metal, [0, .14, 0], [180 * D, 0, 0]));
  g.add(mk(T, lathe(T, [
    [.08, .22], [.22, .38], [.46, .62], [.66, .88], [.68, 1.02],
    [.56, 1.2], [.34, 1.3], [.1, 1.34]
  ], 32), wood));
  // 亮麗彩色漆紋環（5 環）
  g.add(mk(T, new T.TorusGeometry(.56, .035, 10, 30), green, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.67, .042, 12, 32), red, [0, .92, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.65, .038, 12, 32), yellow, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.56, .036, 12, 30), blue, [0, 1.17, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.36, .028, 10, 26), red, [0, 1.28, 0], [90 * D, 0, 0]));
  // 頂部圓潤握柄與球頭
  g.add(mk(T, capsule(T, .09, .28, 16), red, [0, 1.48, 0]));
  g.add(mk(T, new T.SphereGeometry(.125, 20, 16), yellow, [0, 1.68, 0]));
  // 6 顆彩點裝飾
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), mat(T, '#ffffff', { roughness: .3 }), [Math.cos(a) * .46, 1.24, Math.sin(a) * .46]));
  }
  return g;
});

// 20. 泰迪熊
W3D.add('teddy_bear', '泰迪熊', '運動與玩具', T => {
  const g = new T.Group();
  const fur = mat(T, '#bf7d4b', { roughness: .84 });
  const light = mat(T, '#f5d9b8', { roughness: .82 });
  const bow = mat(T, '#e53935', { roughness: .52 });
  const dark = mat(T, '#241913', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 柔軟坐姿身體與淺色肚皮（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.52, 28, 22), fur, [0, .54, -.04], [0, 0, 0], [1.02, 1.08, .94]));
  g.add(mk(T, new T.SphereGeometry(.34, 24, 18), light, [0, .52, .26], [0, 0, 0], [.92, 1.02, .68]));
  // 自然接合的胖胖手腳、腳底肉球
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .17, .3, 18), fur, [s * .35, .19, .32], [84 * D, s * 22 * D, 0]));
    g.add(mk(T, new T.SphereGeometry(.14, 18, 14), light, [s * .45, .19, .54], [0, 0, 0], [1, 1.08, .42]));
    g.add(mk(T, capsule(T, .135, .32, 16), fur, [s * .48, .82, .12], [36 * D, 0, -s * 32 * D]));
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), light, [s * .58, .66, .26]));
  });
  // 胸前立體紅領結
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), bow, [-.12, 1.02, .38], [0, 0, 14 * D], [1.2, .85, .55]));
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), bow, [.12, 1.02, .38], [0, 0, -14 * D], [1.2, .85, .55]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), bow, [0, 1.02, .41]));
  // 圓頭、圓耳、淺色吻部、有神大眼與微笑
  g.add(mk(T, new T.SphereGeometry(.43, 28, 22), fur, [0, 1.38, .04], [0, 0, 0], [1.06, .98, .98]));
  g.add(mk(T, new T.SphereGeometry(.18, 22, 16), light, [0, 1.3, .4], [0, 0, 0], [1.14, .9, .88]));
  g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [0, 1.36, .55], [0, 0, 0], [1.2, .85, .8]));
  g.add(mk(T, tube(T, [[-.08, 1.24, .54], [0, 1.21, .56], [.08, 1.24, .54]], .015, 10, 8, false), dark));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 20, 16), fur, [s * .35, 1.74, 0]));
    g.add(mk(T, new T.SphereGeometry(.09, 16, 12), light, [s * .35, 1.74, .09]));
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), dark, [s * .16, 1.44, .41]));
    g.add(mk(T, new T.SphereGeometry(.024, 12, 10), white, [s * .145, 1.465, .475]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), mat(T, '#ff9aa8', { roughness: .6 }), [s * .28, 1.32, .37], [0, 0, 0], [1.1, .65, .45]));
  });
  // 小圓尾
  g.add(mk(T, new T.SphereGeometry(.13, 16, 12), fur, [0, .32, -.52]));
  return g;
});
