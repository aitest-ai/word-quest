/**
 * W3D 圖庫 3D 模型 - Batch 6（運動與玩具 Part 2 + 節慶 + 生活用品，共 20 個）
 *
 * 1.  kite          | 風箏     | 運動與玩具
 * 2.  yoyo          | 溜溜球   | 運動與玩具
 * 3.  rubiks_cube   | 魔術方塊 | 運動與玩具
 * 4.  christmas_tree| 聖誕樹   | 節慶
 * 5.  gift_box      | 禮物盒   | 節慶
 * 6.  jack_o_lantern| 南瓜燈   | 節慶
 * 7.  red_lantern   | 紅燈籠   | 節慶
 * 8.  zongzi        | 粽子     | 節慶
 * 9.  mooncake      | 月餅     | 節慶
 * 10. birthday_cake | 生日蛋糕 | 節慶
 * 11. red_envelope  | 紅包袋   | 節慶
 * 12. umbrella      | 雨傘     | 生活用品
 * 13. teapot        | 茶壺     | 生活用品
 * 14. desk_lamp     | 檯燈     | 生活用品
 * 15. chair         | 椅子     | 生活用品
 * 16. desk          | 書桌     | 生活用品
 * 17. guitar        | 吉他     | 生活用品
 * 18. piano         | 鋼琴     | 生活用品
 * 19. camera        | 相機     | 生活用品
 * 20. mug           | 馬克杯   | 生活用品
 */

// 1. 風箏
W3D.add('kite', '風箏', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#8d5b34', { roughness: .6 });
  const str = mat(T, '#f5f5f5', { roughness: .6 });
  // 小巧木質線軸底座（貼地 y=0，無大綠盤）
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .05, 20), wood, [0, .025, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .24, 18), str, [0, .14, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .05, 20), wood, [0, .26, 0]));
  // 連接風箏的細線
  g.add(mk(T, tube(T, [[0, .28, 0], [.06, .62, .06], [0, 1.0, 0]], .018, 14, 8, false), str));
  // 經典四色菱形風箏面（圓潤分塊 + 邊框）
  const sh1 = new T.Shape(); sh1.moveTo(0, .72); sh1.lineTo(-.56, .16); sh1.lineTo(0, .16); sh1.closePath();
  const sh2 = new T.Shape(); sh2.moveTo(0, .72); sh2.lineTo(.56, .16); sh2.lineTo(0, .16); sh2.closePath();
  const sh3 = new T.Shape(); sh3.moveTo(0, -.78); sh3.lineTo(-.56, .16); sh3.lineTo(0, .16); sh3.closePath();
  const sh4 = new T.Shape(); sh4.moveTo(0, -.78); sh4.lineTo(.56, .16); sh4.lineTo(0, .16); sh4.closePath();
  const ext = { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 };
  g.add(mk(T, new T.ExtrudeGeometry(sh1, ext), mat(T, '#ef5350', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh2, ext), mat(T, '#ffca28', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh3, ext), mat(T, '#42a5f5', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh4, ext), mat(T, '#66bb6a', { roughness: .42 }), [0, 1.38, -.02]));
  // 十字竹骨架與中心結
  g.add(mk(T, capsule(T, .022, 1.46, 10), wood, [0, 1.35, .03]));
  g.add(mk(T, capsule(T, .022, 1.08, 10), wood, [0, 1.54, .03], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { roughness: .4 }), [0, 1.54, .04]));
  // 飄逸尾巴與 4 個雙瓣蝴蝶結
  g.add(mk(T, tube(T, [[0, .6, 0], [.24, .46, .06], [-.18, .28, -.04], [.22, .12, .04], [.06, .04, .02]], .018, 22, 8, false), str));
  [['#ef5350', .18, .48, .06], ['#ffca28', -.14, .3, -.04], ['#ab47bc', .18, .14, .04], ['#26c6da', .08, .05, .02]].forEach(([c, x, y, z]) => {
    const bm = mat(T, c, { roughness: .45 });
    g.add(mk(T, new T.ConeGeometry(.07, .12, 10), bm, [x - .07, y, z], [0, 0, -90 * D]));
    g.add(mk(T, new T.ConeGeometry(.07, .12, 10), bm, [x + .07, y, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.SphereGeometry(.035, 10, 8), bm, [x, y, z]));
  });
  return g;
});

// 2. 溜溜球
W3D.add('yoyo', '溜溜球', '運動與玩具', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .28 });
  const yellow = mat(T, '#ffca28', { roughness: .32 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .2 });
  // 圓滑旋轉體雙側球殼（直立於 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.56, .48, .22, 30), red, [0, .56, s * .22], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.53, .055, 12, 30), yellow, [0, .56, s * .28]));
    g.add(mk(T, new T.CylinderGeometry(.38, .38, .04, 26), yellow, [0, .56, s * .33], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.28, .022, 10, 24), white, [0, .56, s * .35]));
    g.add(mk(T, new T.OctahedronGeometry(.17, 0), red, [0, .56, s * .36], [0, 0, 0], [1, 1, .3]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 12), metal, [0, .56, s * .38]));
  });
  // 中央金屬軸心與繞線
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .26, 24), white, [0, .56, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .3, 18), metal, [0, .56, 0], [90 * D, 0, 0]));
  // 優雅捲線與手指套環
  g.add(mk(T, tube(T, [[0, .78, 0], [.26, 1.06, .04], [.06, 1.38, -.02], [.1, 1.54, 0]], .022, 20, 8, false), white));
  g.add(mk(T, new T.TorusGeometry(.12, .024, 10, 22), white, [.1, 1.66, 0]));
  return g;
});

// 3. 魔術方塊
W3D.add('rubiks_cube', '魔術方塊', '運動與玩具', T => {
  const g = new T.Group();
  const core = mat(T, '#1c1e22', { roughness: .55 });
  // 黑色核心只露出細縫（貼地 y=0）
  g.add(mk(T, rbox(T, 1.04, 1.04, 1.04, .06, 3), core, [0, .56, 0]));
  // 6 面完整 3×3 彩色圓角小方塊（共 54 塊彩色磚 + 1 核心 = 55 零件，完全解決全黑問題！）
  const faces = [
    ['#e63946', [0, 0, .535]],   // 前 紅
    ['#ff8c24', [0, 0, -.535]],  // 後 橘
    ['#2563eb', [.535, 0, 0]],   // 右 藍
    ['#22c55e', [-.535, 0, 0]],  // 左 綠
    ['#ffffff', [0, .535, 0]],   // 上 白
    ['#ffd43b', [0, -.535, 0]]   // 下 黃
  ];
  faces.forEach(([col, [nx, ny, nz]]) => {
    const m = mat(T, col, { roughness: .26 });
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        let px = 0, py = .56, pz = 0, w = .31, h = .31, d = .31;
        if (nz !== 0) { px = a * .345; py = .56 + b * .345; pz = nz; d = .06; }
        else if (nx !== 0) { px = nx; py = .56 + b * .345; pz = a * .345; w = .06; }
        else { px = a * .345; py = .56 + ny; pz = b * .345; h = .06; }
        g.add(mk(T, rbox(T, w, h, d, .025, 2), m, [px, py, pz]));
      }
    }
  });
  return g;
});

// 4. 聖誕樹
W3D.add('christmas_tree', '聖誕樹', '節慶', T => {
  const g = new T.Group();
  const trunk = mat(T, '#6d4c41', { roughness: .78 });
  const g1 = mat(T, '#2b7a3d', { roughness: .65 });
  const g2 = mat(T, '#39964a', { roughness: .65 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22, emissive: '#ffb300', emissiveIntensity: .35 });
  // 圓潤木盆與樹幹（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.32, .26, .28, 22), mat(T, '#c62828', { roughness: .45 }), [0, .14, 0]));
  g.add(mk(T, new T.CylinderGeometry(.18, .22, .34, 20), trunk, [0, .38, 0]));
  // 三層圓潤聖誕樹冠與雪白邊緣
  g.add(mk(T, new T.ConeGeometry(.96, .92, 26), g1, [0, .92, 0]));
  g.add(mk(T, new T.ConeGeometry(.76, .84, 26), g2, [0, 1.44, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .76, 24), g1, [0, 1.94, 0]));
  // 頂部閃耀大金星
  g.add(mk(T, new T.OctahedronGeometry(.22, 0), gold, [0, 2.44, 0]));
  // 12 顆亮面彩球 + 2 道金色綵帶環
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#ec407a'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const layer = i % 3;
    const r = layer === 0 ? .72 : (layer === 1 ? .52 : .32);
    const y = layer === 0 ? .78 : (layer === 1 ? 1.34 : 1.84);
    g.add(mk(T, new T.SphereGeometry(.088, 16, 12), mat(T, cols[i % 4], { metalness: .48, roughness: .22 }), [Math.cos(a) * r, y, Math.sin(a) * r]));
  }
  g.add(mk(T, new T.TorusGeometry(.64, .028, 10, 28), gold, [0, 1.0, 0], [80 * D, 12 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.44, .025, 10, 26), gold, [0, 1.54, 0], [100 * D, -12 * D, 0]));
  // 樹下 3 份圓角禮物盒（貼地 y=0）
  [[-.54, .14, .44, '#ef5350', '#ffca28'], [.48, .12, .48, '#42a5f5', '#ffffff'], [.04, .11, .62, '#ab47bc', '#ffd54f']].forEach(([x, y, z, bc, rc]) => {
    g.add(mk(T, rbox(T, y * 2.2, y * 2, y * 2.2, .03, 2), mat(T, bc, { roughness: .4 }), [x, y, z]));
    g.add(mk(T, rbox(T, y * 2.3, y * 2.08, .06, .01, 2), mat(T, rc, { roughness: .35 }), [x, y, z]));
  });
  return g;
});

// 5. 禮物盒
W3D.add('gift_box', '禮物盒', '節慶', T => {
  const g = new T.Group();
  const box = mat(T, '#ef5350', { roughness: .38 });
  const lid = mat(T, '#e53935', { roughness: .35 });
  const ribbon = mat(T, '#ffd24d', { roughness: .32, metalness: .25 });
  const knot = mat(T, '#ffb300', { roughness: .3, metalness: .3 });
  // 圓角方形盒身與盒蓋（貼地 y=0）
  g.add(mk(T, rbox(T, 1.12, .92, 1.12, .08, 4), box, [0, .46, 0]));
  g.add(mk(T, rbox(T, 1.24, .24, 1.24, .06, 4), lid, [0, 1.0, 0]));
  // 十字圓角緞帶
  g.add(mk(T, rbox(T, .22, .94, 1.16, .02, 2), ribbon, [0, .47, 0]));
  g.add(mk(T, rbox(T, 1.16, .94, .22, .02, 2), ribbon, [0, .47, 0]));
  g.add(mk(T, rbox(T, .24, .26, 1.28, .02, 2), ribbon, [0, 1.01, 0]));
  g.add(mk(T, rbox(T, 1.28, .26, .24, .02, 2), ribbon, [0, 1.01, 0]));
  // 蓬鬆四環立體大蝴蝶結 + 雙尾垂帶
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 45 * D;
    g.add(mk(T, new T.TorusGeometry(.21, .068, 14, 22), ribbon, [Math.cos(a) * .22, 1.28, Math.sin(a) * .22], [Math.sin(a) * 42 * D, a, 0]));
  }
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), knot, [0, 1.24, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[0, 1.22, .04], [s * .28, 1.16, .34], [s * .44, 1.12, .56]], .04, 14, 8, false), ribbon));
  });
  // 盒身圓點花紋（8 顆）
  [[-.34, .34], [.34, .34], [-.34, .66], [.34, .66]].forEach(([x, y]) => {
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .03, 16), mat(T, '#ffcdd2', { roughness: .4 }), [x, y, .565], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .03, 16), mat(T, '#ffcdd2', { roughness: .4 }), [.565, y, x], [0, 0, 90 * D]));
  });
  return g;
});

// 6. 南瓜燈
W3D.add('jack_o_lantern', '南瓜燈', '節慶', T => {
  const g = new T.Group();
  const o1 = mat(T, '#ff7315', { roughness: .4 });
  const o2 = mat(T, '#f56200', { roughness: .42 });
  const glow = mat(T, '#fff59d', { emissive: '#ffca28', emissiveIntensity: .9, roughness: .2 });
  const stem = mat(T, '#33691e', { roughness: .7 });
  const leaf = mat(T, '#558b2f', { roughness: .6 });
  // 8 瓣圓潤飽滿南瓜瓜身（貼地 y=0）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.56, 22, 18), i % 2 ? o1 : o2, [Math.cos(a) * .24, .56, Math.sin(a) * .24], [0, 0, 0], [.88, 1, .88]));
  }
  // 彎曲南瓜蒂、藤蔓與小綠葉
  g.add(mk(T, tube(T, [[0, 1.06, 0], [.02, 1.24, -.04], [.14, 1.38, -.08]], .085, 16, 12, false), stem));
  g.add(mk(T, tube(T, [[.06, 1.12, .06], [.26, 1.18, .18], [.38, 1.12, .1], [.32, 1.22, .02]], .022, 18, 8, false), leaf));
  g.add(mk(T, new T.SphereGeometry(.16, 16, 12), leaf, [-.22, 1.14, .08], [0, 0, 24 * D], [1.2, .25, .8]));
  // 發亮俏皮三角眼、小鼻與鋸齒大笑嘴（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.14, .22, 3), glow, [s * .28, .72, .7], [0, 0, 0], [1, 1, .35]));
  });
  g.add(mk(T, new T.ConeGeometry(.095, .15, 3), glow, [0, .54, .75], [0, 0, 0], [1, 1, .35]));
  g.add(mk(T, rbox(T, .62, .18, .1, .04, 3), glow, [0, .34, .7]));
  [-.16, .16].forEach(x => {
    g.add(mk(T, rbox(T, .1, .09, .12, .02, 2), o1, [x, .4, .71]));
  });
  g.add(mk(T, rbox(T, .1, .08, .12, .02, 2), o1, [0, .28, .71]));
  return g;
});

// 7. 紅燈籠
W3D.add('red_lantern', '紅燈籠', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#e01b24', { roughness: .32, emissive: '#b71c1c', emissiveIntensity: .38 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const wood = mat(T, '#543528', { roughness: .55 });
  const tassel = mat(T, '#ff1744', { roughness: .6 });
  // 中式圓角展示木架（貼地 y=0）
  g.add(mk(T, rbox(T, .86, .1, .52, .03, 3), wood, [0, .05, 0]));
  g.add(mk(T, capsule(T, .048, 1.84, 14), wood, [-.56, .98, 0]));
  g.add(mk(T, capsule(T, .044, .82, 14), wood, [-.18, 1.88, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 12), gold, [.24, 1.88, 0]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 12), gold, [-.56, 1.92, 0]));
  // 圓潤飽滿大紅燈籠與金色上下帽環
  g.add(mk(T, new T.SphereGeometry(.5, 28, 22), red, [.1, 1.18, 0], [0, 0, 0], [1.08, .88, 1.08]));
  g.add(mk(T, new T.CylinderGeometry(.25, .28, .12, 24), gold, [.1, 1.62, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .25, .12, 24), gold, [.1, .74, 0]));
  // 6 條金色立體燈籠筋
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, new T.TorusGeometry(.525, .016, 10, 28), gold, [.1, 1.18, 0], [0, i * 30 * D, 0], [1, .88, 1]));
  }
  // 吊繩、金珠與飽滿多束紅流蘇
  g.add(mk(T, capsule(T, .02, .2, 10), gold, [.1, 1.76, 0]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), gold, [.1, .64, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, capsule(T, .024, .32, 8), tassel, [.1 + Math.cos(a) * .045, .44, Math.sin(a) * .045]));
  }
  return g;
});

// 8. 粽子
W3D.add('zongzi', '粽子', '節慶', T => {
  const g = new T.Group();
  const leaf1 = mat(T, '#3a8c40', { roughness: .58 });
  const leaf2 = mat(T, '#4ea84f', { roughness: .58 });
  const leaf3 = mat(T, '#2b6e30', { roughness: .62 });
  const twine = mat(T, '#f5e0b8', { roughness: .75 });
  // 寫實立體三角錐（四面體感）主粽子，直接穩坐於 y=0（無大圓盤）
  const z1 = new T.Group();
  z1.position.set(-.12, 0, .06);
  z1.rotation.y = 18 * D;
  // 3 層疊包綠色竹葉角錐（圓角修邊）
  z1.add(mk(T, new T.ConeGeometry(.74, .96, 3), leaf1, [0, .48, 0]));
  z1.add(mk(T, new T.ConeGeometry(.76, .42, 3), leaf2, [0, .21, 0], [0, 5 * D, 0]));
  z1.add(mk(T, new T.ConeGeometry(.42, .56, 3), leaf3, [0, .7, 0], [0, -6 * D, 0]));
  // 3 條自然貼合的草繩綁帶 + 頂部蝴蝶繩結
  [0, 120 * D, 240 * D].forEach(ry => {
    z1.add(mk(T, tube(T, [[0, .96, 0], [Math.cos(ry) * .46, .34, Math.sin(ry) * .46], [0, .04, 0]], .026, 16, 8, false), twine));
  });
  z1.add(mk(T, new T.TorusGeometry(.42, .026, 10, 24), twine, [0, .38, 0], [90 * D, 0, 0]));
  z1.add(mk(T, new T.SphereGeometry(.055, 14, 10), twine, [0, .97, 0]));
  z1.add(mk(T, new T.TorusGeometry(.085, .02, 8, 16), twine, [-.07, 1.03, 0], [0, 0, 35 * D]));
  z1.add(mk(T, new T.TorusGeometry(.085, .02, 8, 16), twine, [.07, 1.03, 0], [0, 0, -35 * D]));
  g.add(z1);
  // 旁邊斜靠第二顆小粽子 + 展開的長竹葉尾
  const z2 = new T.Group();
  z2.position.set(.54, 0, -.12);
  z2.rotation.y = -28 * D;
  z2.add(mk(T, new T.ConeGeometry(.48, .66, 3), leaf2, [0, .33, 0]));
  z2.add(mk(T, new T.TorusGeometry(.28, .02, 8, 20), twine, [0, .26, 0], [90 * D, 0, 0]));
  z2.add(mk(T, new T.SphereGeometry(.04, 12, 8), twine, [0, .67, 0]));
  g.add(z2);
  g.add(mk(T, new T.SphereGeometry(.34, 16, 10), leaf3, [-.56, .04, .34], [0, 28 * D, 0], [1.4, .12, .5]));
  g.add(mk(T, new T.SphereGeometry(.28, 16, 10), leaf1, [.58, .04, .32], [0, -32 * D, 0], [1.3, .12, .45]));
  return g;
});

// 9. 月餅
W3D.add('mooncake', '月餅', '節慶', T => {
  const g = new T.Group();
  const crust = mat(T, '#cf7d34', { roughness: .42 });
  const top = mat(T, '#e69f4c', { roughness: .38 });
  const stamp = mat(T, '#f2bb6e', { roughness: .35 });
  const plate = mat(T, '#fff9eb', { roughness: .25 });
  // 精緻淺瓷盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.62, 0], [.86, .09], [.84, .12], [.6, .05], [0, .05]], 30), plate));
  // 飽滿月餅主體與 16 道花瓣壓邊
  g.add(mk(T, new T.CylinderGeometry(.6, .62, .46, 30), crust, [0, .28, 0]));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.add(mk(T, capsule(T, .085, .32, 12), top, [Math.cos(a) * .56, .28, Math.sin(a) * .56]));
  }
  // 餅面精緻雕花環與「月」字浮雕
  g.add(mk(T, new T.TorusGeometry(.44, .035, 10, 28), stamp, [0, .52, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.32, .022, 10, 26), stamp, [0, .525, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .28, .04, .28, .03, 2), stamp, [0, .525, 0], [0, 45 * D, 0]));
  g.add(mk(T, rbox(T, .16, .05, .16, .02, 2), crust, [0, .53, 0], [0, 45 * D, 0]));
  return g;
});

// 10. 生日蛋糕
W3D.add('birthday_cake', '生日蛋糕', '節慶', T => {
  const g = new T.Group();
  const plate = mat(T, '#f5f5f5', { roughness: .22 });
  const sponge = mat(T, '#fff4df', { roughness: .6 });
  const pink = mat(T, '#ff9eb5', { roughness: .38 });
  const white = mat(T, '#ffffff', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .25 });
  // 蛋糕盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.76, 0], [.96, .08], [.94, .1], [.74, .04], [0, .04]], 30), plate));
  // 雙層蛋糕體與淋面
  g.add(mk(T, new T.CylinderGeometry(.78, .78, .54, 30), sponge, [0, .32, 0]));
  g.add(mk(T, new T.CylinderGeometry(.8, .8, .12, 30), pink, [0, .58, 0]));
  g.add(mk(T, new T.CylinderGeometry(.54, .54, .44, 28), white, [0, .86, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .1, 28), pink, [0, 1.06, 0]));
  // 8 顆鮮奶油擠花球 + 8 顆新鮮草莓
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), white, [Math.cos(a) * .68, .66, Math.sin(a) * .68]));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), red, [Math.cos(a + .39) * .66, .68, Math.sin(a + .39) * .66], [0, 0, 0], [1, 1.25, 1]));
  }
  // 5 根彩色條紋蠟燭與發光火苗
  const cols = ['#42a5f5', '#ffca28', '#66bb6a', '#ab47bc', '#ff7043'];
  [[-.24, .06], [-.1, -.18], [0, .14], [.14, -.16], [.24, .08]].forEach(([x, z], i) => {
    g.add(mk(T, new T.CylinderGeometry(.038, .038, .36, 16), mat(T, cols[i], { roughness: .35 }), [x, 1.28, z]));
    g.add(mk(T, new T.SphereGeometry(.055, 12, 10), mat(T, '#ffeb3b', { emissive: '#ff9800', emissiveIntensity: .95 }), [x, 1.54, z], [0, 0, 0], [.8, 1.5, .8]));
  });
  return g;
});

// 11. 紅包袋
W3D.add('red_envelope', '紅包袋', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#d91620', { roughness: .42 });
  const darkR = mat(T, '#b01018', { roughness: .45 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // Canvas 畫出精緻金色「福」字菱形
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffd24d'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#b01018'; ctx.lineWidth = 10; ctx.strokeRect(16, 16, 224, 224);
    ctx.fillStyle = '#b01018'; ctx.font = 'bold 150px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('福', 128, 138);
  }
  const tex = new T.CanvasTexture(c);
  // 圓角紅包袋直接微傾立於 y=0（無大木塊，旁配 4 枚立體金幣）
  const env = new T.Group();
  env.position.set(0, .68, 0);
  env.rotation.x = -12 * D;
  env.add(mk(T, rbox(T, .92, 1.36, .12, .04, 3), red));
  env.add(mk(T, rbox(T, .94, .05, .14, .02, 2), gold, [0, .66, 0]));
  env.add(mk(T, rbox(T, .94, .05, .14, .02, 2), gold, [0, -.64, 0]));
  env.add(mk(T, new T.ConeGeometry(.44, .34, 4), darkR, [0, .48, .05], [180 * D, 45 * D, 0], [1.42, 1, .16]));
  env.add(mk(T, rbox(T, .44, .44, .04, .03, 2), mat(T, '#ffffff', { map: tex, roughness: .3 }), [0, -.04, .065], [0, 0, 45 * D]));
  env.add(mk(T, new T.CylinderGeometry(.08, .08, .04, 18), gold, [0, .3, .07], [90 * D, 0, 0]));
  g.add(env);
  // 4 枚閃亮立體金元寶/銅錢靠在紅包旁（貼地 y=0）
  [[-.64, .18, .18], [.64, .18, .18], [-.52, .04, .38], [.52, .04, .38]].forEach(([x, y, z], i) => {
    const flat = i >= 2;
    g.add(mk(T, new T.CylinderGeometry(.18, .18, .055, 22), gold, [x, y, z], [flat ? 0 : 90 * D, 0, 0]));
    g.add(mk(T, rbox(T, .08, .07, .07, .01, 2), darkR, [x, y, z]));
  });
  return g;
});

// 12. 雨傘
W3D.add('umbrella', '雨傘', '生活用品', T => {
  const g = new T.Group();
  const handle = mat(T, '#754c32', { roughness: .5 });
  const pole = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a', '#ab47bc', '#ff7043', '#26c6da', '#ec407a'];
  // J 型彎木握把直接貼地立於 y=0（移除多餘圓盤）
  g.add(mk(T, new T.TorusGeometry(.14, .046, 14, 24, Math.PI), handle, [.14, .186, 0], [0, 0, 180 * D]));
  g.add(mk(T, new T.SphereGeometry(.046, 14, 12), handle, [.28, .186, 0]));
  g.add(mk(T, capsule(T, .036, 1.72, 14), pole, [0, 1.04, 0]));
  // 彩虹八片立體傘面 + 8 根銀色傘骨珠
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.98, .48, 8, 1, false, a, Math.PI / 4), mat(T, cols[i], { roughness: .38, side: 2 }), [0, 1.66, 0]));
    g.add(mk(T, new T.SphereGeometry(.035, 12, 10), pole, [Math.cos(a) * .96, 1.42, Math.sin(a) * .96]));
  }
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .12, 16), handle, [0, 1.44, 0]));
  g.add(mk(T, new T.ConeGeometry(.05, .24, 16), handle, [0, 1.98, 0]));
  return g;
});

// 13. 茶壺
W3D.add('teapot', '茶壺', '生活用品', T => {
  const g = new T.Group();
  const ceramic = mat(T, '#26a69a', { roughness: .22 });
  const darkC = mat(T, '#00796b', { roughness: .25 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const tea = mat(T, '#8bc34a', { roughness: .2 });
  // 圓滑旋轉體（lathe）茶壺壺身（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.42, 0], [.46, .08], [.64, .34], [.68, .6], [.58, .88], [.38, 1.04], [.36, 1.08]
  ], 32), ceramic));
  g.add(mk(T, new T.TorusGeometry(.38, .032, 12, 28), gold, [0, 1.06, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.35, 24, 16, 0, Math.PI * 2, 0, Math.PI * .5), ceramic, [0, 1.06, 0], [0, 0, 0], [1, .6, 1]));
  g.add(mk(T, new T.SphereGeometry(.1, 18, 14), gold, [0, 1.3, 0]));
  // S 型優雅壺嘴與弧形壺把
  g.add(mk(T, tube(T, [[.56, .48, 0], [.88, .64, 0], [.98, .92, 0], [1.06, .98, 0]], .088, 22, 14, false), ceramic));
  g.add(mk(T, new T.TorusGeometry(.088, .018, 10, 20), gold, [1.06, .98, 0], [0, 90 * D, 0]));
  g.add(mk(T, tube(T, [[-.56, .84, 0], [-.96, .8, 0], [-.94, .44, 0], [-.58, .38, 0]], .065, 22, 12, false), ceramic));
  // 壺身前側金色花紋裝飾（朝 +z）
  g.add(mk(T, new T.OctahedronGeometry(.12, 0), gold, [0, .58, .68], [0, 0, 0], [1, 1, .3]));
  // 兩只配套小茶杯（帶茶湯與小托盤，貼地 y=0）
  [[.86, .58], [-.78, .6]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.24, .2, .04, 22), darkC, [x, .02, z]));
    g.add(mk(T, lathe(T, [[0, .04], [.14, .04], [.18, .28], [.16, .28], [.13, .08], [0, .08]], 22), ceramic, [x, 0, z]));
    g.add(mk(T, new T.CylinderGeometry(.155, .155, .04, 20), tea, [x, .24, z]));
  });
  return g;
});

// 14. 檯燈
W3D.add('desk_lamp', '檯燈', '生活用品', T => {
  const g = new T.Group();
  const blue = mat(T, '#3a95f0', { roughness: .32 });
  const darkB = mat(T, '#1565c0', { roughness: .38 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const dark = mat(T, '#2c3a47', { roughness: .42 });
  const bulb = mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .95, roughness: .15 });
  // 圓潤加重底座與電源按鈕（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.52, 0], [.5, .09], [.42, .14], [0, .14]], 28), blue, [0, 0, -.12]));
  g.add(mk(T, rbox(T, .14, .06, .14, .02, 2), mat(T, '#ef5350', { roughness: .35 }), [0, .15, .16]));
  // 雙節可調金屬折臂與圓球關節
  g.add(mk(T, new T.CylinderGeometry(.08, .09, .14, 18), dark, [0, .18, -.2]));
  g.add(mk(T, capsule(T, .04, .78, 12), metal, [0, .54, -.32], [-20 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.09, 18, 14), dark, [0, .94, -.46]));
  g.add(mk(T, capsule(T, .036, .74, 12), metal, [0, 1.24, -.16], [46 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.08, 16, 12), dark, [0, 1.54, .14]));
  // 圓潤燈罩、金邊與溫暖發光燈泡（朝 +z 下照）
  g.add(mk(T, new T.CylinderGeometry(.12, .16, .18, 20), darkB, [0, 1.56, .2], [28 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.4, .44, 28, 1, true), blue, [0, 1.38, .3], [28 * D, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.TorusGeometry(.4, .025, 10, 28), mat(T, '#ffd24d', { metalness: .7, roughness: .22 }), [0, 1.19, .4], [118 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.16, 20, 16), bulb, [0, 1.3, .34]));
  // 後方小段電線
  g.add(mk(T, tube(T, [[0, .06, -.6], [.24, .03, -.74], [.44, .03, -.66]], .02, 14, 8, false), dark));
  return g;
});

// 15. 椅子
W3D.add('chair', '椅子', '生活用品', T => {
  const g = new T.Group();
  const wood = mat(T, '#cf9052', { roughness: .55 });
  const darkW = mat(T, '#9c6432', { roughness: .58 });
  const cushion = mat(T, '#42a5f5', { roughness: .72 });
  // 四根圓柱椅腳與橫撐（貼地 y=0）
  [[-.36, .34], [.36, .34], [-.36, -.34], [.36, -.34]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .048, .68, 14), darkW, [x, .39, z]));
  });
  [-.36, .36].forEach(x => {
    g.add(mk(T, capsule(T, .03, .64, 10), darkW, [x, .24, 0], [90 * D, 0, 0]));
  });
  g.add(mk(T, capsule(T, .03, .68, 10), darkW, [0, .24, -.34], [0, 0, 90 * D]));
  // 圓角木椅座與蓬鬆藍色軟坐墊
  g.add(mk(T, rbox(T, .88, .1, .84, .04, 3), wood, [0, .78, 0]));
  g.add(mk(T, rbox(T, .78, .09, .74, .04, 4), cushion, [0, .86, .02]));
  // 椅背雙柱、頂部圓球飾與 3 根弧感橫條
  [-.36, .36].forEach(x => {
    g.add(mk(T, capsule(T, .048, .82, 14), darkW, [x, 1.22, -.34]));
    g.add(mk(T, new T.SphereGeometry(.062, 14, 12), wood, [x, 1.66, -.34]));
  });
  [1.06, 1.3, 1.54].forEach(y => {
    g.add(mk(T, rbox(T, .74, .12, .06, .025, 3), wood, [0, y, -.34]));
  });
  return g;
});

// 16. 書桌
W3D.add('desk', '書桌', '生活用品', T => {
  const g = new T.Group();
  const wood = mat(T, '#deb072', { roughness: .52 });
  const frame = mat(T, '#6e4a32', { roughness: .55 });
  const white = mat(T, '#fafafa', { roughness: .42 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  // 左側兩根圓角桌腳與橫檔（貼地 y=0）
  [[-.84, .44], [-.84, -.44]].forEach(([x, z]) => {
    g.add(mk(T, rbox(T, .1, 1.06, .1, .03, 3), frame, [x, .53, z]));
  });
  g.add(mk(T, rbox(T, .08, .08, .84, .02, 2), frame, [-.84, .22, 0]));
  // 右側圓角三層抽屜櫃與金色拉把
  g.add(mk(T, rbox(T, .58, 1.06, .96, .04, 3), wood, [.62, .53, 0]));
  [.24, .54, .84].forEach(y => {
    g.add(mk(T, rbox(T, .48, .24, .05, .02, 2), white, [.62, y, .49]));
    g.add(mk(T, capsule(T, .02, .14, 10), gold, [.62, y, .53], [0, 0, 90 * D]));
  });
  // 寬大圓角桌面
  g.add(mk(T, rbox(T, 1.96, .1, 1.08, .04, 3), wood, [0, 1.11, 0]));
  // 桌上小物：疊書、筆筒與兩支彩色鉛筆、小盆栽
  g.add(mk(T, rbox(T, .46, .09, .58, .02, 2), mat(T, '#2484e5', { roughness: .45 }), [-.56, 1.2, -.06]));
  g.add(mk(T, rbox(T, .42, .08, .54, .02, 2), mat(T, '#ef5350', { roughness: .45 }), [-.54, 1.28, -.08], [0, 12 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .09, .24, 20), mat(T, '#ffca28', { roughness: .4 }), [.56, 1.28, -.24]));
  g.add(mk(T, capsule(T, .018, .3, 8), mat(T, '#43a047', { roughness: .4 }), [.58, 1.4, -.24], [0, 0, -14 * D]));
  g.add(mk(T, capsule(T, .018, .28, 8), mat(T, '#ef5350', { roughness: .4 }), [.52, 1.38, -.22], [12 * D, 0, 12 * D]));
  g.add(mk(T, new T.CylinderGeometry(.1, .08, .14, 18), mat(T, '#e07a5f', { roughness: .55 }), [.08, 1.23, -.32]));
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), mat(T, '#5ec258', { roughness: .6 }), [.08, 1.36, -.32]));
  return g;
});

// 17. 吉他
W3D.add('guitar', '吉他', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#eba144', { roughness: .35 });
  const side = mat(T, '#c97b28', { roughness: .4 });
  const dark = mat(T, '#4e342e', { roughness: .52 });
  const neck = mat(T, '#8d5b34', { roughness: .55 });
  const gold = mat(T, '#ffd24d', { metalness: .75, roughness: .22 });
  const str = mat(T, '#eceff1', { metalness: .7, roughness: .2 });
  // 小巧金屬吉他架（貼地 y=0）
  g.add(mk(T, rbox(T, .54, .06, .42, .02, 2), mat(T, '#37474f', { metalness: .5, roughness: .35 }), [0, .03, -.04]));
  // 圓潤葫蘆形木吉他琴身
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .24, 30), body, [0, .54, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.36, .36, .24, 28), body, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.48, .025, 10, 28), side, [0, .54, .11]));
  // 響孔、金邊裝飾環與琴橋
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .25, 24), mat(T, '#211814', { roughness: .7 }), [0, .92, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.185, .016, 10, 24), gold, [0, .92, .125]));
  g.add(mk(T, rbox(T, .34, .08, .05, .02, 2), dark, [0, .52, .14]));
  // 琴頸、品絲與琴頭
  g.add(mk(T, rbox(T, .17, 1.0, .08, .02, 2), neck, [0, 1.76, .04]));
  g.add(mk(T, rbox(T, .24, .36, .08, .03, 3), dark, [0, 2.38, .04]));
  [1.42, 1.62, 1.82, 2.02].forEach(y => {
    g.add(mk(T, rbox(T, .16, .014, .02, .004, 2), gold, [0, y, .085]));
  });
  // 6 根細緻琴弦與 6 顆金色弦鈕
  [-.05, -.03, -.01, .01, .03, .05].forEach(x => {
    g.add(mk(T, capsule(T, .004, 1.74, 6), str, [x, 1.42, .12]));
  });
  [2.26, 2.38, 2.5].forEach(y => {
    [-1, 1].forEach(s => {
      g.add(mk(T, capsule(T, .022, .12, 8), gold, [s * .16, y, .04], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 18. 鋼琴
W3D.add('piano', '鋼琴', '生活用品', T => {
  const g = new T.Group();
  const black = mat(T, '#1e2228', { roughness: .22, metalness: .15 });
  const white = mat(T, '#ffffff', { roughness: .25 });
  const gold = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  // 亮面烤漆直立式鋼琴（貼地 y=0）
  g.add(mk(T, rbox(T, 1.68, 1.38, .54, .05, 3), black, [0, .69, -.18]));
  g.add(mk(T, rbox(T, 1.74, .08, .6, .03, 3), black, [0, 1.4, -.18]));
  // 鍵盤托架與圓柱前腳
  g.add(mk(T, rbox(T, 1.66, .18, .46, .04, 3), black, [0, .74, .28]));
  [-.72, .72].forEach(x => {
    g.add(mk(T, capsule(T, .05, .58, 14), black, [x, .34, .42]));
  });
  // 白鍵排與 8 顆立體黑鍵
  g.add(mk(T, rbox(T, 1.48, .08, .32, .02, 2), white, [0, .86, .32]));
  [-.62, -.48, -.24, -.1, .04, .28, .42, .56].forEach(x => {
    g.add(mk(T, rbox(T, .072, .09, .19, .015, 2), black, [x, .9, .24]));
  });
  // 譜架、樂譜與 3 支金色踏板
  g.add(mk(T, rbox(T, .74, .44, .04, .02, 2), white, [0, 1.18, .12], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .025, .05, .005, 2), black, [0, 1.24, .14], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .025, .05, .005, 2), black, [0, 1.12, .11], [-14 * D, 0, 0]));
  [-.16, 0, .16].forEach(x => {
    g.add(mk(T, rbox(T, .065, .04, .18, .015, 2), gold, [x, .08, .16]));
  });
  // 鋼琴旁可愛小琴凳（貼地 y=0）
  g.add(mk(T, rbox(T, .68, .1, .34, .04, 3), black, [0, .48, .92]));
  [[-.28, .8], [.28, .8], [-.28, 1.04], [.28, 1.04]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .032, .4, 10), black, [x, .23, z]));
  });
  return g;
});

// 19. 相機
W3D.add('camera', '相機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#2c3a47', { roughness: .52 });
  const silver = mat(T, '#dce4e8', { metalness: .72, roughness: .22 });
  const lens = mat(T, '#1c1e22', { roughness: .35, metalness: .35 });
  const glass = mat(T, '#5cd6ff', { roughness: .06, metalness: .65 });
  const red = mat(T, '#ef5350', { roughness: .32 });
  // 圓角復古相機機身與銀色頂蓋（貼地 y=0）
  g.add(mk(T, rbox(T, 1.5, .9, .56, .1, 4), body, [0, .45, 0]));
  g.add(mk(T, rbox(T, 1.52, .24, .58, .08, 4), silver, [0, .84, 0]));
  g.add(mk(T, rbox(T, .56, .22, .46, .07, 3), silver, [0, 1.04, -.02]));
  // 多層金屬環大鏡頭與藍反光鏡片（朝 +z）
  g.add(mk(T, new T.CylinderGeometry(.38, .4, .14, 30), silver, [0, .44, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.33, .35, .28, 30), lens, [0, .44, .48], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.335, .028, 10, 30), silver, [0, .44, .6]));
  g.add(mk(T, new T.CylinderGeometry(.25, .25, .06, 26), glass, [0, .44, .61], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { emissive: '#ffffff', emissiveIntensity: .5 }), [-.1, .52, .64], [0, 0, 0], [1, .65, .3]));
  // 紅色快門鈕、轉盤、閃光燈、觀景窗、握把與背帶環
  g.add(mk(T, new T.CylinderGeometry(.095, .095, .12, 20), red, [-.46, 1.0, .04]));
  g.add(mk(T, new T.CylinderGeometry(.08, .08, .08, 18), body, [.46, 1.0, -.04]));
  g.add(mk(T, rbox(T, .26, .14, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [.46, .84, .3]));
  g.add(mk(T, rbox(T, .22, .16, .06, .03, 2), body, [0, 1.04, .22]));
  g.add(mk(T, rbox(T, .28, .66, .18, .08, 3), mat(T, '#1c252c', { roughness: .75 }), [-.58, .38, .32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.055, .016, 8, 16), silver, [s * .78, .78, 0], [0, 90 * D, 0]));
  });
  return g;
});

// 20. 馬克杯
W3D.add('mug', '馬克杯', '生活用品', T => {
  const g = new T.Group();
  const cup = mat(T, '#ffca28', { roughness: .26 });
  const rim = mat(T, '#fff8e1', { roughness: .25 });
  const coffee = mat(T, '#6e452b', { roughness: .2 });
  const foam = mat(T, '#fff5e6', { roughness: .55 });
  const dark = mat(T, '#3e2723', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓滑旋轉體陶瓷馬克杯（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.44, 0], [.49, .08], [.52, .54], [.53, 1.04], [.49, 1.08], [.44, 1.04], [.42, .96]
  ], 32), cup));
  g.add(mk(T, new T.TorusGeometry(.495, .032, 12, 30), rim, [0, 1.06, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.45, .45, .06, 28), coffee, [0, .98, 0]));
  g.add(mk(T, new T.SphereGeometry(.18, 18, 12), foam, [0, 1.01, 0], [0, 0, 0], [1.1, .28, .9]));
  // 圓潤 C 型大杯耳
  g.add(mk(T, tube(T, [[.48, .86, 0], [.82, .84, 0], [.82, .3, 0], [.48, .28, 0]], .072, 22, 14, false), cup));
  // 正面可愛微笑臉（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [s * .18, .62, .51]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .165, .64, .565]));
    g.add(mk(T, new T.SphereGeometry(.068, 14, 10), mat(T, '#ff8a9e', { roughness: .5 }), [s * .29, .51, .48], [0, 0, 0], [1.15, .65, .45]));
  });
  g.add(mk(T, tube(T, [[-.09, .52, .52], [0, .47, .54], [.09, .52, .52]], .018, 10, 8, false), dark));
  // 裊裊上升的 4 團溫柔白煙
  [[0, 1.24, 0, .12], [.1, 1.44, .04, .1], [-.08, 1.62, -.04, .085], [.04, 1.78, .02, .065]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), mat(T, '#ffffff', { transparent: true, opacity: .72, roughness: .8 }), [x, y, z]));
  });
  return g;
});
