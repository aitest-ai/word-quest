/**
 * W3D 圖庫 3D 模型 - Batch 2（動物 Part 2 + 交通工具，共 20 個）
 *
 * 1.  triceratops   | 三角龍     | 動物
 * 2.  brachiosaurus | 長頸龍     | 動物
 * 3.  pterosaur     | 翼龍       | 動物
 * 4.  frog          | 青蛙       | 動物
 * 5.  fox           | 狐狸       | 動物
 * 6.  school_bus    | 校車       | 交通工具
 * 7.  bicycle       | 腳踏車     | 交通工具
 * 8.  airplane      | 飛機       | 交通工具
 * 9.  helicopter    | 直升機     | 交通工具
 * 10. sailboat      | 帆船       | 交通工具
 * 11. submarine     | 潛水艇     | 交通工具
 * 12. locomotive    | 火車頭     | 交通工具
 * 13. fire_truck    | 消防車     | 交通工具
 * 14. ambulance     | 救護車     | 交通工具
 * 15. police_car    | 警車       | 交通工具
 * 16. scooter       | 機車       | 交通工具
 * 17. mrt_train     | 捷運列車   | 交通工具
 * 18. excavator     | 挖土機     | 交通工具
 * 19. garbage_truck | 垃圾車     | 交通工具
 * 20. taxi          | 計程車     | 交通工具
 */

// 1. 三角龍
W3D.add('triceratops', '三角龍', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#4eb854', { roughness: .52 });
  const frill = mat(T, '#379440', { roughness: .5 });
  const belly = mat(T, '#d2f0c7', { roughness: .58 });
  const horn = mat(T, '#fff8e0', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1a241a', { roughness: .1 });
  // 圓潤身體與淺色肚腹
  g.add(mk(T, capsule(T, .48, .76, 20), body, [0, .82, -.08], [90 * D, 0, 0], [.96, 1, .94]));
  g.add(mk(T, capsule(T, .36, .62, 16), belly, [0, .62, -.06], [90 * D, 0, 0], [.9, 1, .72]));
  // 粗壯漸細尾巴
  g.add(mk(T, tube(T, [[0, .78, -.64], [0, .72, -1.08], [0, .76, -1.48]], .22, 18, 12, false), body));
  g.add(mk(T, new T.ConeGeometry(.2, .42, 18), body, [0, .78, -1.62], [-85 * D, 0, 0]));
  // 四條圓柱膠囊腿與白趾甲
  [[-.32, .38], [.32, .38], [-.32, -.48], [.32, -.48]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .155, .3, 16), body, [x, .3, z]));
    [-.05, .05].forEach(dx => {
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), horn, [x + dx, .055, z + .14]));
    });
  });
  // 扇形圓潤頸盾與 7 顆圓鈍飾角
  g.add(mk(T, new T.CylinderGeometry(.68, .58, .12, 24), frill, [0, 1.24, .62], [72 * D, 0, 0]));
  for (let i = -3; i <= 3; i++) {
    const a = i * 24 * D;
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), horn, [Math.sin(a) * .66, 1.24 + Math.cos(a) * .64, .64]));
  }
  // 圓頭、吻部、三根彎角與眼睛
  g.add(mk(T, new T.SphereGeometry(.38, 24, 18), body, [0, 1.02, .98], [0, 0, 0], [1, .92, 1.25]));
  g.add(mk(T, new T.ConeGeometry(.075, .52, 16), horn, [-.22, 1.3, 1.44], [66 * D, 0, 12 * D]));
  g.add(mk(T, new T.ConeGeometry(.075, .52, 16), horn, [.22, 1.3, 1.44], [66 * D, 0, -12 * D]));
  g.add(mk(T, new T.ConeGeometry(.068, .28, 16), horn, [0, 1.2, 1.38], [26 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), eyeW, [s * .28, 1.14, 1.12]));
    g.add(mk(T, new T.SphereGeometry(.05, 16, 12), eyeB, [s * .31, 1.14, 1.16]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), eyeW, [s * .32, 1.165, 1.19]));
  });
  return g;
});

// 2. 長頸龍
W3D.add('brachiosaurus', '長頸龍', '動物', T => {
  const g = new T.Group();
  const teal = mat(T, '#26b0a2', { roughness: .5 });
  const spot = mat(T, '#127a70', { roughness: .52 });
  const belly = mat(T, '#bdf0ea', { roughness: .55 });
  const claw = mat(T, '#fff8e0', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#152422', { roughness: .1 });
  // 圓潤身體與長彎尾
  g.add(mk(T, new T.SphereGeometry(.66, 28, 22), teal, [0, 1.12, -.08], [0, 0, 0], [.92, .88, 1.32]));
  g.add(mk(T, new T.SphereGeometry(.5, 22, 16), belly, [0, .86, -.04], [0, 0, 0], [.88, .6, 1.16]));
  g.add(mk(T, tube(T, [[0, 1.0, -.76], [0, .74, -1.28], [0, .54, -1.78]], .24, 20, 14, false), teal));
  g.add(mk(T, new T.ConeGeometry(.2, .48, 18), teal, [0, .48, -1.96], [-72 * D, 0, 0]));
  // 前高後低四肢膠囊腿與趾甲
  [[-.34, .42, .62], [.34, .42, .62], [-.34, -.54, .48], [.34, -.54, .48]].forEach(([x, z, len]) => {
    g.add(mk(T, capsule(T, .155, len, 16), teal, [x, len / 2 + .155, z]));
    [-.05, .05].forEach(dx => {
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), claw, [x + dx, .055, z + .14]));
    });
  });
  // 優雅長彎脖與背脊斑點
  g.add(mk(T, tube(T, [[0, 1.38, .48], [0, 2.22, .92], [0, 2.98, 1.08]], .22, 24, 16, false), teal));
  [[.46, 1.28, .12], [-.46, 1.24, -.2], [.4, 1.36, -.36], [-.38, 1.38, .22], [0, 2.1, .72], [0, 2.52, .84]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.12, 16, 12), spot, [x, y, z]));
  });
  // 圓頭、高頂頭冠與笑眼
  g.add(mk(T, new T.SphereGeometry(.28, 24, 18), teal, [0, 3.06, 1.24], [0, 0, 0], [.92, .88, 1.28]));
  g.add(mk(T, new T.SphereGeometry(.17, 18, 14), belly, [0, 3.22, 1.18]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeW, [s * .2, 3.12, 1.4]));
    g.add(mk(T, new T.SphereGeometry(.042, 14, 12), eyeB, [s * .22, 3.12, 1.44]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), eyeW, [s * .23, 3.14, 1.47]));
  });
  return g;
});

// 3. 翼龍
W3D.add('pterosaur', '翼龍', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#9c4dc4', { roughness: .48 });
  const wing = mat(T, '#d699f2', { roughness: .45 });
  const beak = mat(T, '#ffb347', { roughness: .38 });
  const rock = mat(T, '#7a8e99', { roughness: .75 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1d1624', { roughness: .1 });
  // 小巧多面體岩石棲點（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.38, .54, .34, 8), rock, [0, .17, 0], [0, 0, 0], [1, 1, 1], { flatShading: true }));
  // 雙腿與爪
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .055, .2, 12), beak, [s * .16, .46, .02]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), beak, [s * .16, .36, .08], [0, 0, 0], [1, .6, 1.3]));
  });
  // 飽滿胸身與驕傲長冠頭
  g.add(mk(T, capsule(T, .28, .36, 18), body, [0, .92, .06], [28 * D, 0, 0], [1, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.22, 22, 16), mat(T, '#e6ccff', { roughness: .5 }), [0, .9, .24], [0, 0, 0], [.9, 1.05, .6]));
  g.add(mk(T, new T.SphereGeometry(.24, 24, 18), body, [0, 1.34, .24]));
  g.add(mk(T, new T.ConeGeometry(.14, .64, 16), body, [0, 1.54, -.14], [-68 * D, 0, 0], [.75, 1, 1]));
  g.add(mk(T, new T.ConeGeometry(.12, .74, 16), beak, [0, 1.28, .72], [94 * D, 0, 0], [.9, 1, .85]));
  // 寬大展翅雙翼（清晰翼骨 + 大片弧形翼膜 + 翼爪）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeW, [s * .16, 1.4, .38]));
    g.add(mk(T, new T.SphereGeometry(.04, 14, 12), eyeB, [s * .18, 1.4, .42]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), eyeW, [s * .185, 1.42, .45]));
    // 翼骨主幹
    g.add(mk(T, tube(T, [[s * .22, 1.08, .08], [s * .82, 1.36, .12], [s * 1.62, 1.18, -.06]], .055, 16, 10, false), body));
    // 翼爪
    g.add(mk(T, new T.ConeGeometry(.045, .16, 12), beak, [s * .84, 1.46, .2], [45 * D, 0, -s * 20 * D]));
    // 雙段大片立體翼膜（內翼 + 外翼）
    const sh = new T.Shape();
    sh.moveTo(0, 0); sh.lineTo(.64, .3); sh.lineTo(1.44, .1); sh.lineTo(.92, -.34); sh.lineTo(.36, -.22); sh.closePath();
    const wingGeo = new T.ExtrudeGeometry(sh, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 });
    g.add(mk(T, wingGeo, wing, [s * .2, 1.06, .04], [0, s < 0 ? 180 * D : 0, 0]));
  });
  return g;
});

// 4. 青蛙
W3D.add('frog', '青蛙', '動物', T => {
  const g = new T.Group();
  const green = mat(T, '#59c944', { roughness: .42 });
  const darkG = mat(T, '#399e2d', { roughness: .45 });
  const belly = mat(T, '#ebfab8', { roughness: .5 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#182216', { roughness: .1 });
  const blush = mat(T, '#ff8e9e', { roughness: .5 });
  // 飽滿青蛙身體直接坐於 y=0（移除醜綠盤）
  g.add(mk(T, new T.SphereGeometry(.58, 28, 22), green, [0, .44, -.04], [18 * D, 0, 0], [1.14, .82, 1.12]));
  g.add(mk(T, new T.SphereGeometry(.46, 24, 18), belly, [0, .38, .2], [0, 0, 0], [1.02, .72, .84]));
  // 微笑大嘴與背上斑點
  g.add(mk(T, tube(T, [[-.32, .48, .54], [0, .38, .64], [.32, .48, .54]], .022, 16, 8, false), darkG));
  [[0, .82, -.24], [-.22, .74, -.36], [.22, .74, -.36]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 14, 10), darkG, [x, y, z], [0, 0, 0], [1, .4, 1]));
  });
  // 折疊後腿、蹼足、前腳與大凸眼
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.28, 22, 16), green, [s * .52, .28, -.22], [0, 0, 0], [.76, .92, 1.24]));
    g.add(mk(T, capsule(T, .08, .26, 12), green, [s * .56, .08, -.02], [90 * D, s * 22 * D, 0], [1.2, 1, .65]));
    g.add(mk(T, capsule(T, .08, .28, 12), green, [s * .34, .22, .38], [-22 * D, 0, -s * 8 * D]));
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), green, [s * .36, .065, .48], [0, 0, 0], [1.15, .58, 1.25]));
    // 大圓眼
    g.add(mk(T, new T.SphereGeometry(.2, 22, 18), green, [s * .28, .88, .3]));
    g.add(mk(T, new T.SphereGeometry(.14, 20, 16), eyeW, [s * .28, .9, .42]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), eyeB, [s * .28, .9, .5]));
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), eyeW, [s * .25, .935, .565]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 10), blush, [s * .4, .62, .46], [0, 0, 0], [1.1, .65, .45]));
  });
  return g;
});

// 5. 狐狸
W3D.add('fox', '狐狸', '動物', T => {
  const g = new T.Group();
  const orange = mat(T, '#f06e2e', { roughness: .75 });
  const white = mat(T, '#fff9f0', { roughness: .78 });
  const dark = mat(T, '#2b201c', { roughness: .65 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤膠囊身體與蓬鬆白胸
  g.add(mk(T, capsule(T, .36, .58, 20), orange, [0, .64, -.06], [90 * D, 0, 0], [.95, 1, .94]));
  g.add(mk(T, new T.SphereGeometry(.32, 22, 16), white, [0, .62, .38], [0, 0, 0], [.94, 1.02, .78]));
  // 四隻深色膠囊細腿
  [[-.21, .3], [.21, .3], [-.21, -.4], [.21, -.4]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .085, .2, 14), orange, [x, .38, z]));
    g.add(mk(T, capsule(T, .078, .18, 14), dark, [x, .16, z]));
  });
  // 圓潤三角臉、白腮、黑鼻、大尖耳與有神眼
  g.add(mk(T, new T.SphereGeometry(.4, 26, 20), orange, [0, 1.12, .54], [0, 0, 0], [1.12, .92, 1.02]));
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), white, [0, 1.04, .92], [0, 0, 0], [1.05, .8, 1.18]));
  g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [0, 1.08, 1.14], [0, 0, 0], [1.15, .85, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14), white, [s * .24, 1.02, .72], [0, 0, 0], [1, .72, .85]));
    g.add(mk(T, new T.ConeGeometry(.17, .4, 18), orange, [s * .25, 1.52, .52], [4 * D, 0, -s * 16 * D], [1, 1, .65]));
    g.add(mk(T, new T.ConeGeometry(.095, .24, 14), dark, [s * .25, 1.6, .54], [4 * D, 0, -s * 16 * D], [.95, 1, .5]));
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), eyeW, [s * .17, 1.18, .86]));
    g.add(mk(T, new T.SphereGeometry(.052, 16, 12), dark, [s * .17, 1.18, .91]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), eyeW, [s * .15, 1.205, .95]));
  });
  // 蓬鬆流線大尾巴與白尾尖
  g.add(mk(T, new T.SphereGeometry(.28, 22, 18), orange, [0, .74, -.92], [22 * D, 0, 0], [.92, .88, 1.78]));
  g.add(mk(T, new T.ConeGeometry(.24, .46, 20), white, [0, .92, -1.42], [-68 * D, 0, 0]));
  return g;
});

// 6. 校車
W3D.add('school_bus', '校車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffb81c', { roughness: .38 });
  const roofC = mat(T, '#ffe082', { roughness: .42 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角主車身與車頭引擎蓋
  g.add(mk(T, rbox(T, 1.32, 1.04, 2.28, .12, 4), yellow, [0, .86, -.2]));
  g.add(mk(T, rbox(T, 1.16, .58, .76, .1, 4), yellow, [0, .63, 1.22]));
  g.add(mk(T, rbox(T, 1.36, .1, 2.26, .03, 3), dark, [0, .62, -.2]));
  g.add(mk(T, rbox(T, 1.14, .1, 2.08, .04, 3), roofC, [0, 1.4, -.2]));
  // 前後金屬保險桿與水箱罩
  g.add(mk(T, rbox(T, 1.34, .14, .14, .04, 3), metal, [0, .36, 1.62]));
  g.add(mk(T, rbox(T, 1.34, .14, .14, .04, 3), metal, [0, .36, -1.36]));
  g.add(mk(T, rbox(T, .72, .3, .06, .02, 3), dark, [0, .62, 1.6]));
  // 前擋風玻璃與外框、警示燈、後照鏡
  g.add(mk(T, rbox(T, 1.14, .44, .06, .02, 3), dark, [0, 1.12, .94]));
  g.add(mk(T, rbox(T, 1.06, .36, .07, .02, 3), glass, [0, 1.12, .95]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 16, 12), mat(T, '#ef5350', { emissive: '#e53935', emissiveIntensity: .6 }), [s * .42, 1.42, .88]));
    g.add(mk(T, new T.CylinderGeometry(.09, .09, .06, 20), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .45, .64, 1.6], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.07, .07, .06, 16), mat(T, '#ef5350', { emissive: '#d32f2f', emissiveIntensity: .4 }), [s * .46, .58, -1.34], [90 * D, 0, 0]));
    g.add(mk(T, rbox(T, .08, .18, .08, .02, 2), dark, [s * .72, 1.06, .92]));
  });
  // 兩側帶框車窗（每邊 4 扇）
  [-.88, -.36, .16, .66].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .42, .42, .02, 2), dark, [s * .66, 1.08, z]));
      g.add(mk(T, rbox(T, .06, .34, .34, .02, 2), glass, [s * .665, 1.08, z]));
    });
  });
  // 四個車輪（輪胎 + 金屬輪框 + 輪轂蓋，貼地 y=0）
  [[-.66, 1.08], [.66, 1.08], [-.66, -.82], [.66, -.82]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.32, .32, .2, 24), tire, [x, .32, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.17, .17, .22, 20), metal, [x, .32, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.07, .07, .24, 16), dark, [x, .32, z], [0, 0, 90 * D]));
  });
  return g;
});

// 7. 腳踏車
W3D.add('bicycle', '腳踏車', '交通工具', T => {
  const g = new T.Group();
  const frame = mat(T, '#ef5350', { roughness: .32, metalness: .2 });
  const tire = mat(T, '#263238', { roughness: .78 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .22 });
  const seat = mat(T, '#5c3d2e', { roughness: .6 });
  const basket = mat(T, '#d9a466', { roughness: .7 });
  // 前後輪（輪胎 + 金屬圈 + 輻條 + 輪軸，貼地 y=0）
  [.78, -.78].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.42, .06, 14, 28), tire, [0, .48, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.TorusGeometry(.37, .02, 10, 24), metal, [0, .48, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.065, .065, .14, 18), metal, [0, .48, z], [0, 0, 90 * D]));
    for (let i = 0; i < 6; i++) {
      g.add(mk(T, new T.CylinderGeometry(.01, .01, .72, 8), metal, [0, .48, z], [i * 30 * D, 0, 0]));
    }
  });
  // 圓管車架
  g.add(mk(T, capsule(T, .034, .82, 12), frame, [0, .8, .04], [78 * D, 0, 0]));
  g.add(mk(T, capsule(T, .034, .78, 12), frame, [0, .64, -.24], [-18 * D, 0, 0]));
  g.add(mk(T, capsule(T, .034, .78, 12), frame, [0, .6, .18], [46 * D, 0, 0]));
  g.add(mk(T, capsule(T, .03, .72, 12), frame, [0, .48, -.42], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .036, .82, 12), frame, [0, .86, .66], [-18 * D, 0, 0]));
  // 車把、握把、鈴鐺與前車頭燈
  g.add(mk(T, tube(T, [[-.34, 1.26, .48], [-.18, 1.3, .54], [.18, 1.3, .54], [.34, 1.26, .48]], .028, 18, 10, false), metal));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .042, .12, 12), seat, [s * .32, 1.26, .48], [0, s * 15 * D, 90 * D]));
  });
  g.add(mk(T, new T.SphereGeometry(.055, 16, 12), mat(T, '#ffca28', { metalness: .6, roughness: .25 }), [.16, 1.36, .54]));
  // 編織菜籃、座墊、齒輪盤與踏板
  g.add(mk(T, rbox(T, .42, .28, .3, .05, 3), basket, [0, 1.06, .84]));
  g.add(mk(T, rbox(T, .22, .1, .36, .04, 3), seat, [0, 1.1, -.38]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .05, 20), metal, [0, .46, -.12], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .12, .04, .09, .01, 2), tire, [.18, .36, -.12]));
  g.add(mk(T, rbox(T, .12, .04, .09, .01, 2), tire, [-.18, .56, -.12]));
  return g;
});

// 8. 飛機
W3D.add('airplane', '飛機', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#f7f9fc', { roughness: .32 });
  const blue = mat(T, '#1e88e5', { roughness: .35 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const glass = mat(T, '#2c3e50', { roughness: .1, metalness: .35 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 三組起落架（貼地 y=0）
  [[0, .92], [-.44, -.1], [.44, -.1]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .032, .28, 10), metal, [x, .26, z]));
    g.add(mk(T, new T.CylinderGeometry(.12, .12, .09, 20), tire, [x, .12, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .1, 16), metal, [x, .12, z], [0, 0, 90 * D]));
  });
  // 流線膠囊機身與機尾錐
  g.add(mk(T, capsule(T, .36, 1.68, 22), white, [0, .74, .12], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.34, .88, 24), white, [0, .74, -1.24], [-90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .74, .1, 1.9, .04, 3), blue, [0, .72, .06]));
  // 駕駛艙擋風玻璃與 10 扇乘客圓窗
  g.add(mk(T, rbox(T, .44, .18, .26, .06, 3), glass, [0, .86, 1.06], [22 * D, 0, 0]));
  [-.52, -.24, .04, .32, .6].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.062, .062, .06, 16), glass, [s * .355, .8, z], [0, 0, 90 * D]));
    });
  });
  // 圓角主翼、翼尖小翼與雙噴射引擎
  g.add(mk(T, rbox(T, 2.86, .09, .62, .04, 3), white, [0, .68, .08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .08, .3, .28, .03, 3), red, [s * 1.44, .8, .04], [0, 0, -s * 20 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .13, .46, 20), blue, [s * .76, .52, .18], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.14, .022, 10, 20), metal, [s * .76, .52, .41]));
  });
  // 垂直尾翼與水平尾翼
  g.add(mk(T, rbox(T, .09, .74, .48, .04, 3), red, [0, 1.18, -1.24], [-20 * D, 0, 0]));
  g.add(mk(T, rbox(T, 1.12, .07, .36, .03, 3), white, [0, .82, -1.28]));
  return g;
});

// 9. 直升機
W3D.add('helicopter', '直升機', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const glass = mat(T, '#9ee4ff', { roughness: .08, metalness: .2 });
  const dark = mat(T, '#263238', { roughness: .48 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  // 彎頭起落撬（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .48, .048, -.68], [s * .48, .048, .86], [s * .48, .18, 1.04]], .048, 18, 10, false), dark));
    g.add(mk(T, capsule(T, .035, .36, 10), metal, [s * .44, .24, .44], [0, 0, s * 18 * D]));
    g.add(mk(T, capsule(T, .035, .36, 10), metal, [s * .44, .24, -.22], [0, 0, s * 18 * D]));
  });
  // 圓潤水滴機艙、透明駕駛罩與彩帶
  g.add(mk(T, new T.SphereGeometry(.62, 28, 22), red, [0, .84, .14], [0, 0, 0], [.92, .88, 1.38]));
  g.add(mk(T, new T.SphereGeometry(.53, 24, 18), glass, [0, .92, .52], [0, 0, 0], [.94, .82, .94]));
  g.add(mk(T, rbox(T, 1.16, .14, .92, .05, 3), yellow, [0, .72, .08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .34, .34, .02, 2), glass, [s * .56, .92, -.02]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [s * .28, .66, .92]));
  });
  // 流線尾桁、垂直尾翼與尾旋翼
  g.add(mk(T, new T.CylinderGeometry(.1, .2, 1.48, 20), red, [0, .92, -1.16], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .09, .58, .3, .04, 3), yellow, [0, 1.1, -1.82], [-18 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .16, 16), metal, [.08, 1.12, -1.84], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .04, .54, .08, .02, 2), dark, [.14, 1.12, -1.84]));
  g.add(mk(T, rbox(T, .04, .08, .54, .02, 2), dark, [.14, 1.12, -1.84]));
  // 旋翼主軸與四片大槳葉
  g.add(mk(T, new T.CylinderGeometry(.1, .14, .34, 20), dark, [0, 1.52, .12]));
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), yellow, [0, 1.72, .12]));
  g.add(mk(T, rbox(T, 2.8, .04, .14, .02, 2), dark, [0, 1.7, .12]));
  g.add(mk(T, rbox(T, .14, .04, 2.8, .02, 2), dark, [0, 1.7, .12]));
  return g;
});

// 10. 帆船
W3D.add('sailboat', '帆船', '交通工具', T => {
  const g = new T.Group();
  const hull = mat(T, '#ffffff', { roughness: .35 });
  const blue = mat(T, '#1e88e5', { roughness: .38 });
  const wood = mat(T, '#b57845', { roughness: .6 });
  const sail = mat(T, '#fffdf2', { roughness: .75 });
  const coral = mat(T, '#ff7043', { roughness: .7 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  // 圓潤流線船身直接平穩立於 y=0（移除大藍盤）
  const sh = new T.Shape();
  sh.moveTo(0, 1.24); sh.quadraticCurveTo(.58, .56, .52, -.92);
  sh.lineTo(-.52, -.92); sh.quadraticCurveTo(-.58, .56, 0, 1.24);
  const hullGeo = new T.ExtrudeGeometry(sh, { depth: .44, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 });
  g.add(mk(T, hullGeo, hull, [0, .5, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }), blue, [0, .38, 0], [90 * D, 0, 0], [1.03, 1.02, 1]));
  g.add(mk(T, new T.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: false }), wood, [0, .55, 0], [90 * D, 0, 0], [.92, .94, 1]));
  // 圓角船艙、舷窗與船尾舵輪
  g.add(mk(T, rbox(T, .6, .34, .74, .08, 3), hull, [0, .72, -.34]));
  g.add(mk(T, rbox(T, .54, .06, .68, .02, 2), blue, [0, .9, -.34]));
  [-.48, -.18].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.085, .085, .06, 18), metal, [s * .3, .74, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.06, .06, .07, 16), mat(T, '#9ee4ff', { roughness: .1 }), [s * .305, .74, z], [0, 0, 90 * D]));
    });
  });
  // 桅杆、橫桁與金屬護欄
  g.add(mk(T, capsule(T, .042, 2.02, 14), wood, [0, 1.56, .16]));
  g.add(mk(T, capsule(T, .028, 1.08, 12), wood, [0, .96, -.4], [90 * D, 0, 0]));
  // 微鼓飽滿主帆與珊瑚紅前帆
  const s1 = new T.Shape();
  s1.moveTo(0, 0); s1.quadraticCurveTo(.58, .08, 1.06, 0); s1.quadraticCurveTo(.45, .86, 0, 1.54); s1.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s1, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 }), sail, [-.02, .98, .12], [0, 90 * D, 0]));
  const s2 = new T.Shape();
  s2.moveTo(0, 0); s2.lineTo(.84, 0); s2.quadraticCurveTo(.32, .68, 0, 1.3); s2.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 }), coral, [-.02, .92, 1.02], [0, -90 * D, 0]));
  // 救生圈與頂旗
  g.add(mk(T, new T.TorusGeometry(.11, .038, 10, 18), mat(T, '#ef5350', { roughness: .45 }), [.34, .74, -.52], [0, 90 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.09, .3, 12), mat(T, '#e53935', { roughness: .5 }), [0, 2.56, -.02], [-90 * D, 0, 0]));
  return g;
});

// 11. 潛水艇
W3D.add('submarine', '潛水艇', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const orange = mat(T, '#f57c00', { roughness: .38 });
  const glass = mat(T, '#9eeeff', { roughness: .08, metalness: .2 });
  const metal = mat(T, '#546e7a', { metalness: .68, roughness: .28 });
  // 小巧雙托架（貼地 y=0）
  [-.36, .36].forEach(z => {
    g.add(mk(T, rbox(T, .54, .18, .12, .03, 2), metal, [0, .09, z]));
  });
  // 流線膠囊艇身與尾錐
  g.add(mk(T, capsule(T, .48, 1.24, 24), yellow, [0, .64, .1], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.46, .74, 24), yellow, [0, .64, -.98], [-90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.485, .035, 12, 28), orange, [0, .64, .42]));
  g.add(mk(T, new T.TorusGeometry(.485, .035, 12, 28), orange, [0, .64, -.26]));
  // 前方大觀景圓窗與 6 扇金屬框舷窗
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), glass, [0, .66, .98]));
  g.add(mk(T, new T.TorusGeometry(.31, .04, 12, 24), orange, [0, .66, 1.02]));
  [-.26, .08, .42].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.125, .125, .07, 20), metal, [s * .46, .68, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.088, .088, .09, 18), glass, [s * .47, .68, z], [0, 0, 90 * D]));
    });
  });
  // 圓潤指揮塔、潛望鏡與頭燈
  g.add(mk(T, capsule(T, .24, .32, 18), orange, [0, 1.22, .12]));
  g.add(mk(T, tube(T, [[0, 1.46, .12], [0, 1.84, .12], [0, 1.88, .3]], .048, 16, 10, false), metal));
  g.add(mk(T, new T.CylinderGeometry(.065, .065, .08, 16), glass, [0, 1.88, .32], [90 * D, 0, 0]));
  // 尾翼與四葉金屬螺旋槳
  g.add(mk(T, rbox(T, .9, .08, .28, .03, 2), orange, [0, .64, -1.08]));
  g.add(mk(T, rbox(T, .08, .8, .28, .03, 2), orange, [0, .64, -1.08]));
  g.add(mk(T, new T.SphereGeometry(.1, 16, 12), metal, [0, .64, -1.36]));
  for (let i = 0; i < 4; i++) {
    g.add(mk(T, rbox(T, .26, .1, .04, .02, 2), mat(T, '#ffd54f', { metalness: .7, roughness: .25 }), [Math.cos(i * 90 * D) * .18, .64 + Math.sin(i * 90 * D) * .18, -1.38], [0, 0, i * 90 * D]));
  }
  return g;
});

// 12. 火車頭
W3D.add('locomotive', '火車頭', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#d93636', { roughness: .38 });
  const black = mat(T, '#263238', { roughness: .45 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .24 });
  // 圓角底盤與排障器
  g.add(mk(T, rbox(T, 1.14, .22, 2.38, .05, 3), red, [0, .42, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .48, 4), black, [0, .26, 1.34], [90 * D, 45 * D, 0], [1, 1, .55]));
  // 圓潤鍋爐、金色環飾與亮眼大頭燈
  g.add(mk(T, new T.CylinderGeometry(.44, .44, 1.48, 28), black, [0, .94, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.44, 24, 16, 0, Math.PI * 2, 0, Math.PI * .5), black, [0, .94, 1.08], [90 * D, 0, 0], [1, .35, 1]));
  [.06, .52, .98].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.445, .025, 10, 26), gold, [0, .94, z]));
  });
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), gold, [0, 1.12, 1.18], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .14, 18), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .7 }), [0, 1.12, 1.19], [90 * D, 0, 0]));
  // 喇叭煙囪、蒸氣圓頂與白煙球
  g.add(mk(T, lathe(T, [[.11, 0], [.13, .38], [.21, .56], [.19, .62], [.1, .62]], 24), black, [0, 1.3, .76]));
  g.add(mk(T, new T.TorusGeometry(.2, .025, 10, 22), gold, [0, 1.88, .76], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), gold, [0, 1.4, .2]));
  g.add(mk(T, new T.SphereGeometry(.16, 16, 12), mat(T, '#ffffff', { roughness: .85 }), [0, 2.08, .72]));
  g.add(mk(T, new T.SphereGeometry(.12, 14, 12), mat(T, '#ffffff', { roughness: .85 }), [.08, 2.26, .58]));
  // 圓角駕駛室、屋頂與雙側車窗
  g.add(mk(T, rbox(T, 1.16, 1.06, .88, .08, 3), red, [0, 1.04, -.74]));
  g.add(mk(T, rbox(T, 1.3, .12, 1.06, .04, 3), black, [0, 1.6, -.74]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .46, .5, .02, 2), gold, [s * .585, 1.18, -.74]));
    g.add(mk(T, rbox(T, .06, .38, .42, .02, 2), glass, [s * .59, 1.18, -.74]));
    g.add(mk(T, rbox(T, .05, .07, 1.64, .02, 2), metal, [s * .66, .28, -.08]));
  });
  // 六個車輪（貼地 y=0）
  [-.82, -.08, .66].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.28, .28, .14, 24), red, [s * .58, .28, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.TorusGeometry(.27, .028, 10, 24), metal, [s * .58, .28, z], [0, 90 * D, 0]));
      g.add(mk(T, new T.CylinderGeometry(.11, .11, .16, 18), gold, [s * .58, .28, z], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 13. 消防車
W3D.add('fire_truck', '消防車', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .35 });
  const white = mat(T, '#f8f9fa', { roughness: .42 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角主車身與白彩帶
  g.add(mk(T, rbox(T, 1.28, .98, 2.48, .12, 4), red, [0, .82, 0]));
  g.add(mk(T, rbox(T, 1.31, .14, 2.46, .03, 3), white, [0, .72, 0]));
  // 前擋風玻璃、金屬保險桿、頭燈、尾燈與捲門
  g.add(mk(T, rbox(T, 1.08, .44, .06, .02, 3), dark, [0, 1.06, 1.24]));
  g.add(mk(T, rbox(T, 1.0, .36, .07, .02, 3), glass, [0, 1.06, 1.25]));
  g.add(mk(T, rbox(T, 1.34, .16, .16, .04, 3), metal, [0, .38, 1.26]));
  g.add(mk(T, rbox(T, .64, .22, .06, .02, 2), metal, [0, .58, 1.25]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .14, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .45, .58, 1.25]));
    g.add(mk(T, rbox(T, .22, .12, .06, .02, 2), mat(T, '#ff5252', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .45, .56, -1.25]));
    g.add(mk(T, rbox(T, .05, .4, .5, .02, 2), dark, [s * .645, 1.04, .82]));
    g.add(mk(T, rbox(T, .06, .32, .42, .02, 2), glass, [s * .65, 1.04, .82]));
    g.add(mk(T, rbox(T, .06, .52, 1.24, .03, 2), metal, [s * .645, .78, -.42]));
    g.add(mk(T, rbox(T, .08, .16, .08, .02, 2), dark, [s * .7, 1.04, 1.12]));
  });
  // 車頂警示燈組
  g.add(mk(T, rbox(T, .72, .14, .22, .05, 3), mat(T, '#2979ff', { emissive: '#2979ff', emissiveIntensity: .6 }), [0, 1.36, .92]));
  // 車頂旋轉盤與精緻雲梯
  g.add(mk(T, new T.CylinderGeometry(.28, .32, .16, 20), metal, [0, 1.38, -.78]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .07, .09, 1.88, .02, 2), white, [s * .22, 1.66, -.12], [-18 * D, 0, 0]));
  });
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, capsule(T, .024, .4, 10), metal, [0, 1.42 + i * .1, -.84 + i * .29], [0, 0, 90 * D]));
  }
  // 四個車輪（貼地 y=0）
  [[-.65, .84], [.65, .84], [-.65, -.78], [.65, -.78]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 24), tire, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.16, .16, .22, 20), metal, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .24, 16), red, [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 14. 救護車
W3D.add('ambulance', '救護車', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#fafbfc', { roughness: .35 });
  const red = mat(T, '#e53935', { roughness: .38 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角醫療車廂與車頭
  g.add(mk(T, rbox(T, 1.26, 1.02, 1.68, .12, 4), white, [0, .84, -.32]));
  g.add(mk(T, rbox(T, 1.2, .78, .82, .12, 4), white, [0, .72, .86]));
  g.add(mk(T, rbox(T, 1.29, .12, 2.36, .03, 3), red, [0, .58, .02]));
  // 保險桿與前擋風玻璃
  g.add(mk(T, rbox(T, 1.26, .14, .14, .04, 3), dark, [0, .36, 1.28]));
  g.add(mk(T, rbox(T, 1.06, .4, .06, .02, 3), dark, [0, .96, 1.12], [-22 * D, 0, 0]));
  g.add(mk(T, rbox(T, .98, .32, .07, .02, 3), glass, [0, .96, 1.13], [-22 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .42, .56, 1.27]));
    g.add(mk(T, rbox(T, .05, .32, .44, .02, 2), glass, [s * .61, .92, .8]));
    g.add(mk(T, rbox(T, .06, .42, .14, .02, 2), red, [s * .64, .98, -.32]));
    g.add(mk(T, rbox(T, .06, .14, .42, .02, 2), red, [s * .64, .98, -.32]));
    g.add(mk(T, rbox(T, .08, .15, .07, .02, 2), dark, [s * .66, .92, 1.05]));
  });
  // 車頂紅十字與警示燈
  g.add(mk(T, rbox(T, .42, .05, .14, .02, 2), red, [0, 1.36, -.32]));
  g.add(mk(T, rbox(T, .14, .05, .42, .02, 2), red, [0, 1.36, -.32]));
  g.add(mk(T, rbox(T, .66, .14, .2, .05, 3), mat(T, '#e53935', { emissive: '#e53935', emissiveIntensity: .6 }), [0, 1.4, .38]));
  // 四個車輪（貼地 y=0）
  [[-.63, .78], [.63, .78], [-.63, -.72], [.63, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 24), tire, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .2, 20), metal, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .22, 16), dark, [x, .28, z], [0, 0, 90 * D]));
  });
  return g;
});

// 15. 警車
W3D.add('police_car', '警車', '交通工具', T => {
  const g = new T.Group();
  const black = mat(T, '#212529', { roughness: .35 });
  const white = mat(T, '#f8f9fa', { roughness: .35 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#1b1d20', { roughness: .75 });
  // 圓角黑白雙色轎車身與車頂
  g.add(mk(T, rbox(T, 1.24, .48, 2.26, .1, 4), black, [0, .5, 0]));
  g.add(mk(T, rbox(T, 1.27, .46, 1.02, .08, 3), white, [0, .51, -.02]));
  g.add(mk(T, rbox(T, 1.08, .44, 1.16, .1, 4), white, [0, .92, -.06]));
  // 保險桿與水箱罩
  g.add(mk(T, rbox(T, 1.28, .14, .14, .04, 3), metal, [0, .34, 1.12]));
  g.add(mk(T, rbox(T, .54, .18, .06, .02, 2), metal, [0, .52, 1.14]));
  // 擋風玻璃與兩側車窗、頭尾燈、後照鏡
  g.add(mk(T, rbox(T, .96, .34, .06, .02, 2), glass, [0, .92, .52], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, .96, .34, .06, .02, 2), glass, [0, .92, -.64], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .3, .92, .02, 2), glass, [s * .545, .92, -.06]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .43, .54, 1.13]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#ef5350', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .43, .54, -1.13]));
    g.add(mk(T, rbox(T, .08, .1, .08, .02, 2), black, [s * .64, .78, .38]));
    g.add(mk(T, new T.OctahedronGeometry(.08, 0), mat(T, '#ffd54f', { metalness: .7, roughness: .22 }), [s * .645, .52, .02], [0, 0, 0], [.25, 1, 1]));
  });
  // 車頂紅藍閃亮警燈
  g.add(mk(T, rbox(T, .34, .14, .18, .05, 3), mat(T, '#e53935', { emissive: '#e53935', emissiveIntensity: .65 }), [-.18, 1.2, -.04]));
  g.add(mk(T, rbox(T, .34, .14, .18, .05, 3), mat(T, '#2979ff', { emissive: '#2979ff', emissiveIntensity: .65 }), [.18, 1.2, -.04]));
  // 四個車輪（貼地 y=0）
  [[-.62, .72], [.62, .72], [-.62, -.72], [.62, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 24), tire, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 20), metal, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.055, .055, .22, 16), black, [x, .26, z], [0, 0, 90 * D]));
  });
  return g;
});

// 16. 機車
W3D.add('scooter', '機車', '交通工具', T => {
  const g = new T.Group();
  const mint = mat(T, '#26c6da', { roughness: .32 });
  const dark = mat(T, '#263238', { roughness: .55 });
  const metal = mat(T, '#dce4e8', { metalness: .72, roughness: .22 });
  const seat = mat(T, '#4e342e', { roughness: .65 });
  // 前後輪（貼地 y=0）
  [.68, -.68].forEach(z => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 24), dark, [0, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .2, 20), metal, [0, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .22, 16), dark, [0, .28, z], [0, 0, 90 * D]));
  });
  // 圓潤速克達車身、踏板、座墊與前擋泥板
  g.add(mk(T, rbox(T, .44, .12, .76, .04, 3), dark, [0, .32, .06]));
  g.add(mk(T, rbox(T, .52, .44, .84, .12, 4), mint, [0, .58, -.52]));
  g.add(mk(T, rbox(T, .44, .14, .76, .06, 3), seat, [0, .86, -.48]));
  g.add(mk(T, new T.TorusGeometry(.28, .06, 10, 18, Math.PI * .7), mint, [0, .32, .68], [0, 90 * D, 0]));
  // 前斜板、龍頭與圓大燈
  g.add(mk(T, rbox(T, .46, .74, .22, .08, 3), mint, [0, .74, .54], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .22, .26, .08, 3), mint, [0, 1.18, .44]));
  g.add(mk(T, new T.CylinderGeometry(.11, .11, .08, 20), metal, [0, 1.18, .56], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .09, 18), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [0, 1.18, .58], [90 * D, 0, 0]));
  // 雙把手、後照鏡、金屬扶手與排氣管
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .038, .18, 12), dark, [s * .36, 1.18, .44], [0, 0, 90 * D]));
    g.add(mk(T, capsule(T, .016, .2, 8), metal, [s * .26, 1.36, .44]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .04, 18), metal, [s * .28, 1.48, .44], [90 * D, 0, 0]));
  });
  g.add(mk(T, new T.TorusGeometry(.22, .03, 10, 18, Math.PI), metal, [0, .86, -.86], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .062, .52, 14), dark, [.3, .32, -.66], [82 * D, 0, 0]));
  g.add(mk(T, rbox(T, .26, .12, .06, .03, 2), mat(T, '#e53935', { emissive: '#d50000', emissiveIntensity: .4 }), [0, .68, -.94]));
  return g;
});

// 17. 捷運列車
W3D.add('mrt_train', '捷運列車', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#f5f8fb', { roughness: .32 });
  const blue = mat(T, '#0277bd', { roughness: .35 });
  const dark = mat(T, '#263238', { roughness: .48 });
  const glass = mat(T, '#7ce0ff', { roughness: .08, metalness: .2 });
  const metal = mat(T, '#cfd8dc', { metalness: .65, roughness: .25 });
  // 精簡低調軌道（貼地 y=0）
  [-.46, .46].forEach(x => {
    g.add(mk(T, rbox(T, .07, .08, 2.9, .02, 2), metal, [x, .04, 0]));
  });
  [-1.1, -.55, 0, .55, 1.1].forEach(z => {
    g.add(mk(T, rbox(T, 1.24, .05, .14, .01, 2), mat(T, '#78909c', { roughness: .6 }), [0, .025, z]));
  });
  // 車體底盤、圓角流線車廂與台北捷運藍帶
  g.add(mk(T, rbox(T, 1.18, .22, 2.74, .05, 3), dark, [0, .2, 0]));
  g.add(mk(T, rbox(T, 1.28, 1.08, 2.72, .16, 4), white, [0, .86, 0]));
  g.add(mk(T, rbox(T, 1.31, .2, 2.68, .04, 3), blue, [0, .54, 0]));
  // 車頭大黑框擋風玻璃、路線顯示與頭燈
  g.add(mk(T, rbox(T, 1.08, .54, .08, .06, 3), dark, [0, .98, 1.34]));
  g.add(mk(T, rbox(T, .96, .38, .09, .04, 3), glass, [0, .96, 1.35]));
  g.add(mk(T, rbox(T, .48, .08, .09, .02, 2), mat(T, '#ffca28', { emissive: '#ffb300', emissiveIntensity: .6 }), [0, 1.18, 1.35]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .11, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [s * .38, .48, 1.35]));
  });
  // 車頂圓角空調組
  g.add(mk(T, rbox(T, .76, .16, 1.64, .06, 3), metal, [0, 1.46, -.04]));
  // 兩側 4 扇帶框車窗
  [-.92, -.32, .28, .88].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .44, .44, .03, 2), dark, [s * .64, .98, z]));
      g.add(mk(T, rbox(T, .06, .36, .36, .03, 2), glass, [s * .645, .98, z]));
    });
  });
  return g;
});

// 18. 挖土機
W3D.add('excavator', '挖土機', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffb81c', { roughness: .38 });
  const dark = mat(T, '#263238', { roughness: .55 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#90a4ae', { metalness: .72, roughness: .25 });
  // 左右圓角履帶與滾輪（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .34, .34, 1.64, .14, 4), dark, [s * .52, .17, -.1]));
    [-.58, 0, .58].forEach(z => {
      g.add(mk(T, new T.CylinderGeometry(.11, .11, .36, 18), metal, [s * .52, .17, z - .1], [0, 0, 90 * D]));
    });
  });
  // 轉盤、圓角車身、排氣管與帶框駕駛艙
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .18, 24), dark, [0, .42, -.1]));
  g.add(mk(T, rbox(T, 1.18, .58, 1.4, .1, 4), yellow, [0, .8, -.22]));
  g.add(mk(T, rbox(T, .66, .74, .82, .08, 3), yellow, [-.22, 1.36, -.02]));
  g.add(mk(T, rbox(T, .54, .52, .84, .04, 3), glass, [-.22, 1.38, .02]));
  g.add(mk(T, rbox(T, .68, .52, .56, .04, 3), glass, [-.22, 1.38, .02]));
  g.add(mk(T, capsule(T, .045, .36, 12), dark, [.32, 1.24, -.72]));
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .12, 16), mat(T, '#ff6f00', { emissive: '#ff6f00', emissiveIntensity: .6 }), [-.22, 1.78, -.02]));
  // 兩段液壓挖臂、銀色油壓桿與圓弧鏟斗
  g.add(mk(T, rbox(T, .2, .24, 1.24, .05, 3), yellow, [.32, 1.32, .56], [-48 * D, 0, 0]));
  g.add(mk(T, capsule(T, .04, .68, 10), metal, [.32, 1.54, .42], [-48 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .24, 18), dark, [.32, 1.78, .96], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .16, .2, 1.06, .04, 3), yellow, [.32, 1.36, 1.34], [52 * D, 0, 0]));
  g.add(mk(T, rbox(T, .58, .42, .46, .08, 3), metal, [.32, .74, 1.54], [25 * D, 0, 0]));
  [-.18, -.06, .06, .18].forEach(dx => {
    g.add(mk(T, new T.ConeGeometry(.045, .18, 12), dark, [.32 + dx, .52, 1.36], [-70 * D, 0, 0]));
  });
  return g;
});

// 19. 垃圾車
W3D.add('garbage_truck', '垃圾車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#fdd835', { roughness: .38 });
  const green = mat(T, '#43a047', { roughness: .42 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 台灣經典黃色圓角車頭與壓縮車斗
  g.add(mk(T, rbox(T, 1.18, .92, .88, .12, 4), yellow, [0, .8, .88]));
  g.add(mk(T, rbox(T, 1.02, .42, .06, .02, 2), dark, [0, 1.02, 1.32]));
  g.add(mk(T, rbox(T, .94, .34, .07, .02, 2), glass, [0, 1.02, 1.33]));
  g.add(mk(T, rbox(T, 1.24, .14, .14, .04, 3), dark, [0, .38, 1.32]));
  g.add(mk(T, rbox(T, 1.24, 1.12, 1.56, .1, 4), yellow, [0, .9, -.36]));
  g.add(mk(T, rbox(T, 1.28, .26, 1.54, .04, 3), green, [0, .9, -.36]));
  // 後方傾斜壓縮斗與投入口
  g.add(mk(T, rbox(T, 1.18, .92, .52, .1, 3), yellow, [0, .84, -1.28], [14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .96, .34, .12, .03, 2), dark, [0, .58, -1.52]));
  // 警示燈、頭燈、側窗與後照鏡
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .16, 18), mat(T, '#ff6f00', { emissive: '#ff6f00', emissiveIntensity: .6 }), [0, 1.34, .92]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .4, .56, 1.33]));
    g.add(mk(T, rbox(T, .05, .36, .48, .02, 2), glass, [s * .6, 1.02, .88]));
    g.add(mk(T, rbox(T, .08, .16, .07, .02, 2), dark, [s * .66, 1.0, 1.18]));
  });
  // 四個車輪（貼地 y=0）
  [[-.63, .86], [.63, .86], [-.63, -.72], [.63, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 24), tire, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .22, 20), metal, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .24, 16), dark, [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 20. 計程車
W3D.add('taxi', '計程車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const dark = mat(T, '#212529', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#1c1e21', { roughness: .75 });
  // 圓角黃色轎車身與車頂
  g.add(mk(T, rbox(T, 1.24, .48, 2.22, .12, 4), yellow, [0, .5, 0]));
  g.add(mk(T, rbox(T, 1.06, .44, 1.14, .12, 4), yellow, [0, .92, -.06]));
  // 車頂發光 TAXI 燈箱
  g.add(mk(T, rbox(T, .48, .18, .22, .05, 3), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [0, 1.22, -.04]));
  g.add(mk(T, rbox(T, 1.28, .14, .14, .04, 3), dark, [0, .34, 1.1]));
  g.add(mk(T, rbox(T, .52, .16, .06, .02, 2), dark, [0, .52, 1.12]));
  // 前後擋風玻璃、側窗、頭尾燈與後照鏡
  g.add(mk(T, rbox(T, .94, .34, .06, .02, 2), glass, [0, .92, .5], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, .94, .34, .06, .02, 2), glass, [0, .92, -.62], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .3, .88, .02, 2), glass, [s * .535, .92, -.06]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff9c4', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .42, .54, 1.11]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#ef5350', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .42, .54, -1.11]));
    g.add(mk(T, rbox(T, .08, .1, .08, .02, 2), yellow, [s * .64, .78, .38]));
    g.add(mk(T, rbox(T, .04, .08, 1.2, .01, 2), dark, [s * .625, .48, 0]));
  });
  // 四個車輪（貼地 y=0）
  [[-.62, .7], [.62, .7], [-.62, -.7], [.62, -.7]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 24), tire, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 20), metal, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.055, .055, .22, 16), dark, [x, .26, z], [0, 0, 90 * D]));
  });
  return g;
});
