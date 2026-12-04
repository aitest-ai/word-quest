/**
 * W3D 圖庫 3D 模型 - Batch 8（台灣特色，共 20 個）
 *
 * 1.  taiwan_blue_magpie | 台灣藍鵲     | 台灣特色
 * 2.  sika_deer          | 梅花鹿       | 台灣特色
 * 3.  leopard_cat        | 石虎         | 台灣特色
 * 4.  formosan_salmon    | 櫻花鉤吻鮭   | 台灣特色
 * 5.  mikado_pheasant    | 帝雉         | 台灣特色
 * 6.  mazu_temple        | 媽祖廟       | 台灣特色
 * 7.  dragon_boat        | 龍舟         | 台灣特色
 * 8.  sky_lantern        | 天燈         | 台灣特色
 * 9.  pingxi_train       | 平溪小火車   | 台灣特色
 * 10. taipei101_fireworks| 101 煙火     | 台灣特色
 * 11. night_market_stall | 夜市攤車     | 台灣特色
 * 12. fried_chicken_cutlet| 雞排        | 台灣特色
 * 13. oyster_omelet      | 蚵仔煎       | 台灣特色
 * 14. gua_bao            | 刈包         | 台灣特色
 * 15. pineapple_cake     | 鳳梨酥       | 台灣特色
 * 16. mango_shaved_ice   | 芒果冰       | 台灣特色
 * 17. ba_wan             | 肉圓         | 台灣特色
 * 18. thsr_train         | 台灣高鐵     | 台灣特色
 * 19. youbike            | YouBike      | 台灣特色
 * 20. alishan_train      | 阿里山小火車 | 台灣特色
 */

// 1. 台灣藍鵲
W3D.add('taiwan_blue_magpie', '台灣藍鵲', '台灣特色', T => {
  const g = new T.Group();
  const blue = mat(T, '#1565c0', { roughness: .42 });
  const dark = mat(T, '#1a1c22', { roughness: .5 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const white = mat(T, '#ffffff', { roughness: .35 });
  const eyeY = mat(T, '#ffca28', { roughness: .18 });
  // 細爪與小樹枝棲木（貼地 y=0）
  g.add(mk(T, capsule(T, .055, .92, 12), mat(T, '#7a4d2a', { roughness: .75 }), [0, .055, .04], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .028, .22, 10), red, [s * .14, .2, .04]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), red, [s * .14, .09, .08]));
  });
  // 寶藍身體與黑頭頸
  g.add(mk(T, capsule(T, .28, .44, 18), blue, [0, .54, .04], [52 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.24, 22, 18), dark, [0, .86, .28]));
  // 標誌性紅喙、黃眼圈與黑瞳
  g.add(mk(T, new T.ConeGeometry(.075, .28, 16), red, [0, .84, .56], [96 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeY, [s * .14, .91, .42]));
    g.add(mk(T, new T.SphereGeometry(.038, 14, 10), dark, [s * .15, .91, .46]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), white, [s * .14, .925, .49]));
    // 雙翼帶白羽緣
    g.add(mk(T, new T.SphereGeometry(.24, 18, 14), blue, [s * .28, .56, .02], [28 * D, 0, -s * 14 * D], [.36, .92, 1.3]));
    g.add(mk(T, new T.SphereGeometry(.1, 14, 10), white, [s * .3, .44, -.18], [28 * D, 0, 0], [.3, .7, .8]));
  });
  // 招牌藍白相間超長尾羽
  g.add(mk(T, tube(T, [[0, .4, -.16], [0, .28, -.68], [0, .22, -1.24]], .06, 18, 10, false), blue));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 10), white, [0, .22, -1.26], [0, 0, 0], [.9, .5, 1.6]));
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .06, .42, -.16], [s * .14, .32, -.62], [s * .2, .28, -1.04]], .045, 16, 8, false), blue));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), white, [s * .2, .28, -1.06], [0, 0, 0], [.9, .45, 1.4]));
  });
  return g;
});

// 2. 梅花鹿
W3D.add('sika_deer', '梅花鹿', '台灣特色', T => {
  const g = new T.Group();
  const fur = mat(T, '#d68942', { roughness: .72 });
  const belly = mat(T, '#fff2dc', { roughness: .75 });
  const spot = mat(T, '#fffaf0', { roughness: .65 });
  const antler = mat(T, '#f0dfc2', { roughness: .45 });
  const dark = mat(T, '#241a14', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤身體與白梅花斑點
  g.add(mk(T, capsule(T, .34, .58, 20), fur, [0, .78, -.06], [90 * D, 0, 0], [.92, 1, .94]));
  g.add(mk(T, capsule(T, .24, .44, 16), belly, [0, .64, -.02], [90 * D, 0, 0], [.85, 1, .75]));
  [[.28, .88, .12], [-.28, .88, .12], [.3, .8, -.16], [-.3, .8, -.16], [.26, .92, -.3], [-.26, .92, -.3], [.14, 1.04, -.04], [-.14, 1.04, -.04]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.062, 12, 10), spot, [x, y, z], [0, 0, 0], [.55, 1, 1]));
  });
  // 四隻修長膠囊腿與小黑蹄
  [[-.2, .3], [.2, .3], [-.2, -.38], [.2, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .068, .54, 14), fur, [x, .38, z]));
    g.add(mk(T, new T.CylinderGeometry(.068, .076, .09, 16), dark, [x, .045, z]));
  });
  // 脖子、圓頭、小尖耳與分岐鹿角
  g.add(mk(T, capsule(T, .15, .44, 16), fur, [0, 1.18, .36], [22 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 24, 18), fur, [0, 1.48, .54], [0, 0, 0], [.96, .92, 1.18]));
  g.add(mk(T, new T.SphereGeometry(.14, 18, 14), belly, [0, 1.42, .78], [0, 0, 0], [1, .8, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), dark, [0, 1.46, .91]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .058, .18, 12), fur, [s * .26, 1.62, .48], [0, 0, -s * 54 * D], [1, 1, .45]));
    g.add(mk(T, tube(T, [[s * .1, 1.68, .52], [s * .22, 1.94, .48], [s * .3, 2.16, .46]], .032, 14, 8, false), antler));
    g.add(mk(T, tube(T, [[s * .18, 1.88, .5], [s * .14, 2.02, .62]], .024, 10, 8, false), antler));
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), white, [s * .16, 1.54, .7]));
    g.add(mk(T, new T.SphereGeometry(.044, 14, 12), dark, [s * .17, 1.54, .74]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), white, [s * .16, 1.56, .775]));
  });
  // 短白尾
  g.add(mk(T, new T.SphereGeometry(.1, 14, 10), spot, [0, .88, -.52], [0, 0, 0], [.8, 1.2, .9]));
  return g;
});

// 3. 石虎
W3D.add('leopard_cat', '石虎', '台灣特色', T => {
  const g = new T.Group();
  const fur = mat(T, '#d9a45b', { roughness: .75 });
  const spot = mat(T, '#4e342e', { roughness: .75 });
  const white = mat(T, '#ffffff', { roughness: .7 });
  const pink = mat(T, '#ff9aa8', { roughness: .55 });
  const dark = mat(T, '#241b16', { roughness: .12 });
  // 圓潤膠囊身體與身上銅錢斑點
  g.add(mk(T, capsule(T, .35, .56, 18), fur, [0, .6, -.05], [90 * D, 0, 0], [.96, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.28, 20, 16), white, [0, .54, .32], [0, 0, 0], [.9, .88, .75]));
  [[.3, .72, .1], [-.3, .72, .1], [.3, .66, -.22], [-.3, .66, -.22], [0, .88, -.16]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.075, 14, 10), spot, [x, y, z], [0, 0, 0], [.55, 1, 1]));
  });
  // 四肢膠囊腿與爪
  [[-.21, .28], [.21, .28], [-.21, -.36], [.21, -.36]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .095, .26, 14), fur, [x, .3, z]));
    g.add(mk(T, new T.SphereGeometry(.105, 16, 12), fur, [x, .08, z + .03], [0, 0, 0], [1, .75, 1.18]));
  });
  // 圓頭、耳後白斑與臉上兩條標誌性白色額紋！
  g.add(mk(T, new T.SphereGeometry(.38, 26, 20), fur, [0, 1.06, .48], [0, 0, 0], [1.06, .95, .96]));
  [-1, 1].forEach(s => {
    // 額頭兩條醒目白條紋（石虎特徵）
    g.add(mk(T, capsule(T, .028, .2, 10), white, [s * .09, 1.28, .74], [38 * D, 0, -s * 10 * D]));
    g.add(mk(T, new T.ConeGeometry(.14, .28, 16), spot, [s * .26, 1.42, .44], [6 * D, 0, -s * 16 * D], [1, 1, .65]));
    g.add(mk(T, new T.SphereGeometry(.06, 12, 10), white, [s * .26, 1.42, .38], [0, 0, 0], [1, .8, .5]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), white, [s * .16, 1.12, .79]));
    g.add(mk(T, new T.SphereGeometry(.055, 16, 12), dark, [s * .16, 1.12, .84]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .14, 1.145, .88]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), white, [s * .07, .99, .82]));
  });
  g.add(mk(T, new T.SphereGeometry(.045, 14, 10), pink, [0, 1.04, .87]));
  // 粗條紋長尾巴
  g.add(mk(T, tube(T, [[0, .68, -.52], [0, .86, -.82], [.06, 1.12, -.88]], .072, 18, 12, false), fur));
  [-.68, -.84].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(.074, .018, 8, 16), spot, [i * .03, .78 + i * .16, z]));
  });
  return g;
});

// 4. 櫻花鉤吻鮭
W3D.add('formosan_salmon', '櫻花鉤吻鮭', '台灣特色', T => {
  const g = new T.Group();
  const back = mat(T, '#3f6e58', { roughness: .35 });
  const side = mat(T, '#cfd8dc', { metalness: .35, roughness: .25 });
  const pink = mat(T, '#ff8a9e', { roughness: .35 });
  const spot = mat(T, '#2c4a3e', { roughness: .4 });
  const water = mat(T, '#9ce2ff', { roughness: .15 });
  // 溪水波浪小底座（貼地 y=0）
  [[-.42, .08, .28], [.42, .08, -.22], [0, .06, -.6]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), water, [x, y, z], [0, 0, 0], [1.4, .4, 1.1]));
  });
  // 流線鮭魚身（躍出水面姿勢）
  const f = new T.Group();
  f.position.set(0, .62, 0);
  f.rotation.x = -16 * D;
  f.add(mk(T, new T.SphereGeometry(.42, 26, 20), side, [0, 0, 0], [0, 0, 0], [.62, .82, 1.88]));
  f.add(mk(T, new T.SphereGeometry(.38, 24, 18), back, [0, .1, 0], [0, 0, 0], [.58, .66, 1.82]));
  // 標誌性粉紅婚煙線 + 8 顆黑橢圓斑點（Parrmarks）
  [-1, 1].forEach(s => {
    f.add(mk(T, capsule(T, .035, .92, 10), pink, [s * .23, -.02, 0], [90 * D, 0, 0]));
    [-.36, -.12, .12, .36].forEach(z => {
      f.add(mk(T, new T.SphereGeometry(.065, 14, 10), spot, [s * .23, .12, z], [0, 0, 0], [.3, 1.1, .65]));
    });
    f.add(mk(T, new T.SphereGeometry(.075, 16, 12), mat(T, '#ffffff', { roughness: .15 }), [s * .17, .06, .58]));
    f.add(mk(T, new T.SphereGeometry(.045, 14, 10), mat(T, '#1a1a1a', { roughness: .1 }), [s * .2, .06, .62]));
    // 胸鰭與腹鰭
    f.add(mk(T, new T.SphereGeometry(.18, 16, 12), side, [s * .26, -.16, .22], [18 * D, 0, -s * 35 * D], [.2, .65, 1.2]));
  });
  // 背鰭、脂鰭與分叉尾鰭
  f.add(mk(T, new T.SphereGeometry(.2, 16, 12), back, [0, .38, -.06], [-20 * D, 0, 0], [.18, .9, 1.15]));
  f.add(mk(T, new T.SphereGeometry(.09, 12, 10), pink, [0, .28, -.46], [-20 * D, 0, 0], [.18, .8, .9]));
  f.add(mk(T, new T.ConeGeometry(.24, .38, 16), back, [0, .14, -.94], [-68 * D, 0, 0], [.22, 1, 1]));
  f.add(mk(T, new T.ConeGeometry(.24, .38, 16), back, [0, -.14, -.94], [-112 * D, 0, 0], [.22, 1, 1]));
  g.add(f);
  return g;
});

// 5. 帝雉
W3D.add('mikado_pheasant', '帝雉', '台灣特色', T => {
  const g = new T.Group();
  const navy = mat(T, '#1c2c5b', { roughness: .35, metalness: .2 });
  const red = mat(T, '#e53935', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .4 });
  const beak = mat(T, '#d9a45b', { roughness: .4 });
  // 雙腳與小岩石底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.32, .42, .14, 10), mat(T, '#78909c', { roughness: .75 }), [0, .07, .06], [0, 0, 0], [1, 1, 1], { flatShading: true }));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .032, .26, 10), mat(T, '#5d4037', { roughness: .6 }), [s * .14, .24, .06]));
  });
  // 深藍紫金屬光澤身體與白色翼帶
  g.add(mk(T, capsule(T, .32, .48, 20), navy, [0, .58, .02], [58 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.22, 22, 16), navy, [0, .96, .28]));
  // 標誌性鮮紅眼周裸皮與白嘴
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.24, 18, 14), navy, [s * .28, .6, 0], [30 * D, 0, -s * 12 * D], [.35, .9, 1.3]));
    g.add(mk(T, rbox(T, .05, .04, .28, .01, 2), white, [s * .35, .58, -.02], [30 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.09, 16, 12), red, [s * .14, .98, .38], [0, 0, 0], [.5, .9, 1.1]));
    g.add(mk(T, new T.SphereGeometry(.04, 14, 10), mat(T, '#111', { roughness: .1 }), [s * .18, .99, .41]));
  });
  g.add(mk(T, new T.ConeGeometry(.065, .2, 14), beak, [0, .92, .54], [95 * D, 0, 0]));
  // 長條黑白橫紋華麗尾羽
  g.add(mk(T, tube(T, [[0, .46, -.22], [0, .36, -.78], [0, .28, -1.36]], .07, 18, 10, false), navy));
  [-.45, -.75, -1.05, -1.28].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(.065, .018, 8, 16), white, [0, .41 - i * .04, z]));
  });
  return g;
});

// 6. 媽祖廟
W3D.add('mazu_temple', '媽祖廟', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#cf2924', { roughness: .42 });
  const roof = mat(T, '#f59e0b', { roughness: .35 });
  const stone = mat(T, '#e5ded2', { roughness: .65 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const wood = mat(T, '#5d4037', { roughness: .6 });
  // 石階底座（貼地 y=0）
  g.add(mk(T, rbox(T, 2.0, .22, 1.62, .04, 3), stone, [0, .11, 0]));
  g.add(mk(T, rbox(T, .88, .12, .28, .02, 2), stone, [0, .06, .92]));
  // 主殿紅牆與兩根龍柱
  g.add(mk(T, rbox(T, 1.56, .96, 1.16, .04, 3), red, [0, .7, -.08]));
  [-.46, .46].forEach(x => {
    g.add(mk(T, capsule(T, .065, .86, 14), stone, [x, .68, .66]));
    g.add(mk(T, new T.TorusGeometry(.07, .018, 8, 14), gold, [x, .72, .66], [90 * D, 0, 0]));
  });
  // 朱紅大門、金門釘與門上「媽祖」匾額
  g.add(mk(T, rbox(T, .54, .66, .08, .02, 2), wood, [0, .55, .51]));
  g.add(mk(T, rbox(T, .62, .22, .06, .02, 2), mat(T, '#1b5e20', { roughness: .4 }), [0, 1.04, .52]));
  g.add(mk(T, rbox(T, .54, .14, .07, .01, 2), gold, [0, 1.04, .53]));
  // 雙層飛簷燕尾屋頂 + 雙龍搶珠屋脊
  g.add(mk(T, rbox(T, 2.1, .14, 1.52, .04, 3), roof, [0, 1.24, -.04]));
  g.add(mk(T, rbox(T, 1.68, .14, 1.08, .04, 3), roof, [0, 1.52, -.06]));
  g.add(mk(T, capsule(T, .055, 1.62, 12), red, [0, 1.64, -.06], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    // 翹起燕尾
    g.add(mk(T, tube(T, [[s * .76, 1.64, -.06], [s * .98, 1.76, -.06], [s * 1.12, 1.92, -.06]], .045, 12, 8, false), gold));
    // 兩側紅燈籠
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), mat(T, '#e53935', { emissive: '#b71c1c', emissiveIntensity: .4 }), [s * .78, .92, .66]));
  });
  g.add(mk(T, new T.SphereGeometry(.09, 14, 12), gold, [0, 1.78, -.06]));
  return g;
});

// 7. 龍舟
W3D.add('dragon_boat', '龍舟', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#d92b2b', { roughness: .35 });
  const green = mat(T, '#2e8540', { roughness: .38 });
  const gold = mat(T, '#ffd24d', { metalness: .6, roughness: .25 });
  const water = mat(T, '#9ce2ff', { roughness: .18 });
  // 小水花底座（貼地 y=0）
  [[-.36, .06, .6], [.36, .06, -.6], [0, .06, 0]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.26, 16, 12), water, [x, y, z], [0, 0, 0], [1.4, .32, 2.2]));
  });
  // 流線彩繪船身
  g.add(mk(T, capsule(T, .32, 1.88, 20), green, [0, .38, 0], [90 * D, 0, 0], [.92, 1, .75]));
  g.add(mk(T, rbox(T, .54, .12, 1.9, .04, 3), red, [0, .44, 0]));
  // 龍頭船首（朝 +z）與翹起龍尾
  g.add(mk(T, new T.SphereGeometry(.24, 20, 16), red, [0, .74, 1.16]));
  g.add(mk(T, rbox(T, .28, .12, .24, .04, 2), red, [0, .64, 1.34]));
  g.add(mk(T, new T.ConeGeometry(.05, .22, 12), gold, [-.12, 1.0, 1.12], [-18 * D, 0, 18 * D]));
  g.add(mk(T, new T.ConeGeometry(.05, .22, 12), gold, [.12, 1.0, 1.12], [-18 * D, 0, -18 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { roughness: .15 }), [s * .14, .8, 1.3]));
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), mat(T, '#111', { roughness: .1 }), [s * .15, .8, 1.34]));
  });
  g.add(mk(T, tube(T, [[0, .48, -1.04], [0, .78, -1.26], [0, 1.04, -1.22]], .07, 16, 10, false), green));
  // 船中大鼓與 6 支木槳
  g.add(mk(T, new T.CylinderGeometry(.18, .18, .22, 20), red, [0, .62, .56]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .23, 20), mat(T, '#fff8e1', { roughness: .6 }), [0, .62, .56]));
  [-.42, 0, .42].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, capsule(T, .02, .52, 8), mat(T, '#c88a4b', { roughness: .55 }), [s * .36, .34, z], [0, 0, -s * 42 * D]));
    });
  });
  return g;
});

// 8. 天燈
W3D.add('sky_lantern', '天燈', '台灣特色', T => {
  const g = new T.Group();
  const paper = mat(T, '#ff7043', { roughness: .65, emissive: '#ff5722', emissiveIntensity: .35 });
  const paper2 = mat(T, '#ffca28', { roughness: .65, emissive: '#ff9800', emissiveIntensity: .3 });
  const frame = mat(T, '#5d4037', { roughness: .7 });
  // Canvas 畫出「平安」祝福字
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ff7043'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#3e2723'; ctx.font = 'bold 90px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('平安', 128, 128);
  }
  const tex = new T.CanvasTexture(c);
  // 圓潤竹編底框支撐起天燈（貼地 y=0）
  g.add(mk(T, new T.TorusGeometry(.42, .03, 12, 24), frame, [0, .03, 0], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .016, .8, 8), frame, [0, .04, 0], [0, 0, 90 * D]));
  g.add(mk(T, capsule(T, .016, .8, 8), frame, [0, .04, 0], [90 * D, 0, 0]));
  // 內部發亮金紙火源
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .95 }), [0, .14, 0]));
  // 膨脹上寬下窄天燈燈體（4 面燈紙 + 頂蓋）
  g.add(mk(T, new T.CylinderGeometry(.68, .42, 1.18, 4), paper, [0, .66, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.69, .43, .36, 4), paper2, [0, 1.06, 0], [0, 45 * D, 0]));
  g.add(mk(T, rbox(T, .48, .54, .03, .02, 2), mat(T, '#ffffff', { map: tex, roughness: .6 }), [0, .68, .42], [-12 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.68, .28, 4), paper2, [0, 1.38, 0], [0, 45 * D, 0]));
  return g;
});

// 9. 平溪小火車
W3D.add('pingxi_train', '平溪小火車', '台灣特色', T => {
  const g = new T.Group();
  const blue = mat(T, '#1e88e5', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const white = mat(T, '#f8fafc', { roughness: .38 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  // 軌道（貼地 y=0）
  [-.44, .44].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.5, .01, 2), metal, [x, .03, 0])); });
  // 台鐵經典藍白黃彩繪柴油客車圓角車身
  g.add(mk(T, rbox(T, 1.14, .18, 2.28, .04, 3), dark, [0, .24, 0]));
  g.add(mk(T, rbox(T, 1.22, .96, 2.24, .1, 4), blue, [0, .8, 0]));
  g.add(mk(T, rbox(T, 1.24, .34, 2.26, .04, 3), white, [0, .96, 0]));
  g.add(mk(T, rbox(T, 1.25, .14, 2.27, .03, 3), yellow, [0, .52, 0]));
  // 前方雙窗、V 字黃警示條與雙頭燈
  [-.28, .28].forEach(x => {
    g.add(mk(T, rbox(T, .42, .36, .06, .02, 2), dark, [x, .98, 1.12]));
    g.add(mk(T, rbox(T, .34, .28, .07, .02, 2), glass, [x, .98, 1.13]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .06, 16), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [x * 1.4, .52, 1.14], [90 * D, 0, 0]));
  });
  // 車頂冷氣機與兩側車窗
  g.add(mk(T, rbox(T, .72, .14, 1.24, .05, 3), metal, [0, 1.34, 0]));
  [-.68, 0, .68].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .34, .44, .02, 2), glass, [s * .62, .96, z]));
    });
  });
  // 4 個車輪
  [[-.54, .68], [.54, .68], [-.54, -.68], [.54, -.68]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), dark, [x, .16, z], [0, 0, 90 * D]));
  });
  return g;
});

// 10. 101 煙火
W3D.add('taipei101_fireworks', '101 煙火', '台灣特色', T => {
  const g = new T.Group();
  const glass = mat(T, '#26a69a', { roughness: .2, metalness: .25 });
  const trim = mat(T, '#b2dfdb', { roughness: .35 });
  const base = mat(T, '#455a64', { roughness: .55 });
  // 縮放精緻版 101 塔身（貼地 y=0）
  g.add(mk(T, rbox(T, .96, .42, .96, .04, 3), base, [0, .21, 0]));
  for (let i = 0; i < 6; i++) {
    const y = .6 + i * .32;
    const s = 1 - i * .02;
    g.add(mk(T, new T.CylinderGeometry(.34 * s, .26 * s, .3, 4), glass, [0, y, 0], [0, 45 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.36 * s, .35 * s, .04, 4), trim, [0, y + .14, 0], [0, 45 * D, 0]));
  }
  g.add(mk(T, capsule(T, .024, .54, 10), mat(T, '#cfd8dc', { metalness: .7 }), [0, 2.58, 0]));
  // 環繞大樓綻放的彩色煙火放射星芒（金、紅、藍、紫）
  const fwCols = ['#ffeb3b', '#ff5252', '#40c4ff', '#ea80fc'];
  [[0, 2.86, 0, .52, 0], [-.78, 2.08, .22, .38, 1], [.78, 1.92, .22, .38, 2], [.62, 2.52, -.24, .34, 3]].forEach(([cx, cy, cz, rad, ci]) => {
    const fm = mat(T, fwCols[ci], { emissive: fwCols[ci], emissiveIntensity: .8, roughness: .2 });
    g.add(mk(T, new T.SphereGeometry(.07, 12, 10), fm, [cx, cy, cz]));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.add(mk(T, capsule(T, .016, rad, 8), fm, [cx + Math.cos(a) * rad * .55, cy + Math.sin(a) * rad * .55, cz], [0, 0, a - 90 * D]));
      g.add(mk(T, new T.SphereGeometry(.045, 10, 8), fm, [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, cz]));
    }
  });
  return g;
});

// 11. 夜市攤車
W3D.add('night_market_stall', '夜市攤車', '台灣特色', T => {
  const g = new T.Group();
  const metal = mat(T, '#cfd8dc', { metalness: .68, roughness: .25 });
  const red = mat(T, '#e53935', { roughness: .45 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  const wood = mat(T, '#d7a86e', { roughness: .58 });
  const tire = mat(T, '#212121', { roughness: .75 });
  // 攤車車輪（貼地 y=0）
  [[-.66, .34], [.66, .34], [-.66, -.34], [.66, -.34]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .08, 18), tire, [x, .14, z], [0, 0, 90 * D]));
  });
  // 不鏽鋼餐檯、紅白相間遮雨棚與 4 根立柱
  g.add(mk(T, rbox(T, 1.54, .68, .86, .04, 3), metal, [0, .58, 0]));
  g.add(mk(T, rbox(T, 1.62, .08, .94, .02, 2), wood, [0, .94, 0]));
  [[-.72, .38], [.72, .38], [-.72, -.38], [.72, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .026, .92, 10), metal, [x, 1.4, z]));
  });
  for (let i = -3; i <= 3; i++) {
    g.add(mk(T, rbox(T, .24, .08, 1.06, .02, 2), i % 2 === 0 ? red : white, [i * .24, 1.88, .04], [12 * D, 0, 0]));
  }
  // 招牌燈箱與暖色小燈泡、餐台上的炸物鍋與飲料罐
  g.add(mk(T, rbox(T, 1.18, .26, .08, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .65 }), [0, 2.04, .36]));
  [-.4, 0, .4].forEach(x => {
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#fff176', { emissive: '#ffeb3b', emissiveIntensity: .9 }), [x, 1.72, .48]));
  });
  g.add(mk(T, rbox(T, .54, .14, .44, .03, 2), metal, [-.32, 1.04, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 14, 10), mat(T, '#ffb300', { roughness: .5 }), [-.32, 1.12, 0], [0, 0, 0], [1.4, .6, 1.1]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .28, 16), red, [.42, 1.12, .12]));
  return g;
});

// 12. 雞排
W3D.add('fried_chicken_cutlet', '雞排', '台灣特色', T => {
  const g = new T.Group();
  const bag = mat(T, '#fff8e1', { roughness: .8 });
  const red = mat(T, '#e53935', { roughness: .5 });
  const crust = mat(T, '#e8962c', { roughness: .72 });
  const crisp = mat(T, '#f5b041', { roughness: .75 });
  // 經典紅白防油紙袋斜靠立起（貼地 y=0）
  const wrap = new T.Group();
  wrap.position.set(0, .58, 0);
  wrap.rotation.x = -18 * D;
  wrap.add(mk(T, rbox(T, .96, .84, .28, .04, 3), bag, [0, -.16, 0]));
  wrap.add(mk(T, rbox(T, .98, .12, .3, .02, 2), red, [0, -.14, 0]));
  // 大塊金黃香脆雞排（多球疊出酥脆外皮感）
  wrap.add(mk(T, rbox(T, .88, 1.02, .2, .09, 4), crust, [0, .38, 0]));
  [[-.26, .62], [.24, .58], [0, .74], [-.18, .28], [.22, .32], [0, .48]].forEach(([x, y]) => {
    wrap.add(mk(T, new T.SphereGeometry(.14, 14, 10), crisp, [x, y, .08], [0, 0, 0], [1.1, .9, .45]));
    wrap.add(mk(T, new T.SphereGeometry(.14, 14, 10), crisp, [x, y, -.08], [0, 0, 0], [1.1, .9, .45]));
  });
  // 胡椒鹽顆粒點綴
  [[-.12, .56], [.14, .44], [0, .68], [-.22, .4], [.2, .62]].forEach(([x, y]) => {
    wrap.add(mk(T, new T.SphereGeometry(.02, 8, 6), mat(T, '#3e2723', { roughness: .8 }), [x, y, .14]));
  });
  g.add(wrap);
  return g;
});

// 13. 蚵仔煎
W3D.add('oyster_omelet', '蚵仔煎', '台灣特色', T => {
  const g = new T.Group();
  const plate = mat(T, '#f5f5f5', { roughness: .22 });
  const egg = mat(T, '#ffd54f', { roughness: .42 });
  const starch = mat(T, '#fff5cc', { transparent: true, opacity: .82, roughness: .25 });
  const veg = mat(T, '#43a047', { roughness: .58 });
  const sauce = mat(T, '#e55934', { roughness: .2 });
  const oyster = mat(T, '#ece0d1', { roughness: .45 });
  // 圓瓷盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.76, 0], [.96, .1], [.94, .13], [.74, .06], [0, .06]], 30), plate));
  // 金黃煎蛋餅與半透明Ｑ彈太白粉漿
  g.add(mk(T, new T.CylinderGeometry(.68, .72, .12, 26), egg, [0, .14, 0]));
  g.add(mk(T, new T.SphereGeometry(.56, 22, 14), starch, [0, .2, 0], [0, 0, 0], [1.1, .28, 1.05]));
  // 翠綠小白菜葉與飽滿蚵仔（5 顆）
  [[-.3, .22, .18], [.28, .22, -.2], [-.18, .23, -.28], [.22, .23, .24]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 14, 10), veg, [x, y, z], [0, x * 2, 0], [1.3, .25, .8]));
  });
  [[-.22, .25, -.04], [.14, .25, .14], [0, .26, -.16], [.32, .24, .04], [-.08, .25, .28]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 14, 10), oyster, [x, y, z], [0, 0, 0], [1.2, .75, .9]));
  });
  // 淋上橘紅甜辣醬波浪線
  g.add(mk(T, tube(T, [[-.44, .32, -.12], [-.16, .34, .14], [.16, .34, -.14], [.44, .32, .12]], .055, 18, 10, false), sauce));
  return g;
});

// 14. 刈包
W3D.add('gua_bao', '刈包', '台灣特色', T => {
  const g = new T.Group();
  const bun = mat(T, '#fffdf7', { roughness: .75 });
  const pork = mat(T, '#8d421e', { roughness: .32 });
  const veg = mat(T, '#558b2f', { roughness: .6 });
  const peanut = mat(T, '#f0c05a', { roughness: .78 });
  const cilantro = mat(T, '#43a047', { roughness: .55 });
  // 台灣漢堡！對折圓潤白麵皮（貼地 y=0）
  g.add(mk(T, rbox(T, 1.16, .24, .88, .1, 4), bun, [0, .12, 0]));
  g.add(mk(T, rbox(T, 1.16, .24, .88, .1, 4), bun, [0, .68, -.06], [-22 * D, 0, 0]));
  g.add(mk(T, capsule(T, .14, .98, 14), bun, [0, .4, -.42], [0, 0, 90 * D]));
  // 夾心：厚切控肉（肥瘦雙層）、酸菜、花生粉與香菜
  g.add(mk(T, rbox(T, .88, .22, .64, .06, 3), pork, [0, .34, .08]));
  g.add(mk(T, rbox(T, .86, .08, .62, .03, 2), mat(T, '#f5d2b8', { roughness: .3 }), [0, .38, .1]));
  [[-.26, .48, .22], [0, .48, .26], [.26, .48, .22]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.12, 14, 10), veg, [x, y, z], [0, 0, 0], [1.2, .45, .8]));
  });
  g.add(mk(T, new T.SphereGeometry(.26, 16, 10), peanut, [0, .5, .18], [0, 0, 0], [1.4, .28, .7]));
  g.add(mk(T, new T.SphereGeometry(.1, 12, 10), cilantro, [.18, .54, .3], [0, 0, 0], [1.2, .3, .9]));
  return g;
});

// 15. 鳳梨酥
W3D.add('pineapple_cake', '鳳梨酥', '台灣特色', T => {
  const g = new T.Group();
  const crust = mat(T, '#e6b050', { roughness: .65 });
  const jam = mat(T, '#d97a16', { roughness: .35 });
  const plate = mat(T, '#fff9eb', { roughness: .22 });
  // 小瓷盤（貼地 y=0）
  g.add(mk(T, rbox(T, 1.48, .08, 1.18, .04, 3), plate, [0, .04, 0]));
  // 兩塊金黃酥香長方鳳梨酥（一塊完整、一塊斜靠切開露出鳳梨內餡！）
  g.add(mk(T, rbox(T, .72, .38, .48, .06, 3), crust, [-.22, .27, -.16], [0, 12 * D, 0]));
  const cut = new T.Group();
  cut.position.set(.24, .28, .22);
  cut.rotation.set(0, -18 * D, 0);
  cut.add(mk(T, rbox(T, .66, .38, .48, .06, 3), crust));
  cut.add(mk(T, rbox(T, .04, .24, .32, .02, 2), jam, [.33, 0, 0]));
  // 餅皮表面烤色紋路
  [-.14, 0, .14].forEach(z => {
    g.add(mk(T, rbox(T, .54, .02, .04, .01, 2), mat(T, '#c98a30', { roughness: .6 }), [-.22, .465, -.16 + z], [0, 12 * D, 0]));
  });
  g.add(cut);
  return g;
});

// 16. 芒果冰
W3D.add('mango_shaved_ice', '芒果冰', '台灣特色', T => {
  const g = new T.Group();
  const bowl = mat(T, '#ffffff', { roughness: .2 });
  const ice = mat(T, '#fff2b2', { roughness: .75 });
  const mango = mat(T, '#ffb300', { roughness: .32 });
  const cream = mat(T, '#fffdf5', { roughness: .4 });
  const mint = mat(T, '#43a047', { roughness: .5 });
  // 圓潤大冰碗（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.44, 0], [.48, .12], [.84, .48], [.88, .56], [.8, .56], [.44, .18], [0, .18]], 30), bowl));
  // 堆高綿密芒果雪花冰山
  g.add(mk(T, new T.ConeGeometry(.74, .82, 24), ice, [0, .78, 0]));
  g.add(mk(T, new T.SphereGeometry(.42, 22, 16), ice, [0, .92, 0]));
  // 10 塊金黃鮮切芒果丁環繞鋪滿
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = i % 2 === 0 ? .52 : .34;
    const y = i % 2 === 0 ? .64 : .94;
    g.add(mk(T, rbox(T, .22, .18, .22, .05, 2), mango, [Math.cos(a) * rad, y, Math.sin(a) * rad], [a, a * .5, 0]));
  }
  // 頂端香草冰淇淋球、煉乳淋醬與薄荷葉
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), cream, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.1, 14, 10), mint, [.14, 1.54, .06], [0, 0, -24 * D], [1.4, .25, .8]));
  // 湯匙插在碗邊
  g.add(mk(T, capsule(T, .035, .64, 10), mat(T, '#dce4e8', { metalness: .72, roughness: .22 }), [.54, .82, .22], [0, 0, -32 * D]));
  return g;
});

// 17. 肉圓
W3D.add('ba_wan', '肉圓', '台灣特色', T => {
  const g = new T.Group();
  const bowl = mat(T, '#e3f2fd', { roughness: .22 });
  const skin = mat(T, '#fff5df', { transparent: true, opacity: .78, roughness: .18 });
  const meat = mat(T, '#8d4a28', { roughness: .7 });
  const sauce = mat(T, '#d9483b', { roughness: .22 });
  const veg = mat(T, '#43a047', { roughness: .55 });
  // 青花瓷風格小碗（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.46, 0], [.52, .1], [.8, .38], [.84, .44], [.76, .44], [.46, .14], [0, .14]], 28), bowl));
  g.add(mk(T, new T.TorusGeometry(.8, .025, 10, 28), mat(T, '#1e88e5', { roughness: .25 }), [0, .43, 0], [90 * D, 0, 0]));
  // 飽滿Ｑ彈透明外皮與隱約可見的豬肉餡
  g.add(mk(T, new T.SphereGeometry(.38, 22, 16), meat, [0, .34, 0], [0, 0, 0], [1.1, .68, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), skin, [0, .38, 0], [0, 0, 0], [1.12, .68, 1.12]));
  // 淋上紅白米醬與翠綠香菜葉
  g.add(mk(T, new T.SphereGeometry(.32, 20, 14), sauce, [0, .62, .06], [0, 0, 0], [1.2, .35, 1.1]));
  g.add(mk(T, tube(T, [[-.32, .56, .2], [0, .68, .28], [.34, .54, .18]], .04, 14, 8, false), mat(T, '#fff8e1', { roughness: .25 })));
  [[-.14, .74, .08], [.12, .74, -.04]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 12, 10), veg, [x, y, z], [0, 0, 0], [1.3, .25, .8]));
  });
  return g;
});

// 18. 台灣高鐵
W3D.add('thsr_train', '台灣高鐵', '台灣特色', T => {
  const g = new T.Group();
  const white = mat(T, '#fafbfc', { roughness: .28 });
  const orange = mat(T, '#ff6d00', { roughness: .32 });
  const dark = mat(T, '#212529', { roughness: .42 });
  const glass = mat(T, '#2c3e50', { roughness: .1, metalness: .35 });
  const metal = mat(T, '#cfd8dc', { metalness: .65, roughness: .25 });
  // 精簡高鐵軌道（貼地 y=0）
  [-.44, .44].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.8, .01, 2), metal, [x, .03, 0])); });
  // 流線型 700T 子彈車頭與車身
  g.add(mk(T, rbox(T, 1.16, .16, 2.54, .04, 3), dark, [0, .18, -.08]));
  g.add(mk(T, rbox(T, 1.24, .92, 1.88, .18, 4), white, [0, .72, -.42]));
  // 鴨嘴形尖車鼻
  g.add(mk(T, new T.SphereGeometry(.6, 28, 20), white, [0, .62, .52], [0, 0, 0], [1.02, .8, 1.65]));
  // 招牌橘黑流線彩帶
  g.add(mk(T, rbox(T, 1.27, .14, 2.28, .04, 3), orange, [0, .54, -.16]));
  g.add(mk(T, rbox(T, 1.26, .06, 2.38, .02, 2), dark, [0, .44, -.12]));
  // 駕駛艙擋風玻璃與雙頭燈
  g.add(mk(T, new T.SphereGeometry(.38, 22, 16), glass, [0, .86, .84], [0, 0, 0], [1.18, .55, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.07, 14, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .7 }), [s * .34, .5, 1.26]));
  });
  // 兩側客艙小窗（每邊 4 扇）
  [-1.08, -.68, -.28, .12].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .24, .28, .03, 2), glass, [s * .62, .84, z]));
    });
  });
  return g;
});

// 19. YouBike
W3D.add('youbike', 'YouBike', '台灣特色', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .32 });
  const orange = mat(T, '#ff6d00', { roughness: .35 });
  const tire = mat(T, '#263238', { roughness: .75 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .22 });
  // 前後輪（貼地 y=0）
  [.74, -.74].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.38, .055, 14, 26), tire, [0, .44, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.TorusGeometry(.33, .018, 10, 22), metal, [0, .44, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .12, 16), metal, [0, .44, z], [0, 0, 90 * D]));
    for (let i = 0; i < 4; i++) {
      g.add(mk(T, new T.CylinderGeometry(.01, .01, .64, 8), metal, [0, .44, z], [i * 45 * D, 0, 0]));
    }
  });
  // 招牌黃橘雙色車架
  g.add(mk(T, capsule(T, .042, .76, 12), yellow, [0, .62, .16], [56 * D, 0, 0]));
  g.add(mk(T, capsule(T, .038, .66, 12), orange, [0, .68, -.28], [-16 * D, 0, 0]));
  g.add(mk(T, capsule(T, .038, .82, 12), yellow, [0, .82, .62], [-18 * D, 0, 0]));
  g.add(mk(T, capsule(T, .03, .66, 10), orange, [0, .44, -.42], [90 * D, 0, 0]));
  // 車把、前車籃與座墊
  g.add(mk(T, capsule(T, .028, .64, 12), metal, [0, 1.24, .5], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .038, .12, 10), tire, [s * .28, 1.24, .5], [0, 0, 90 * D]));
  });
  g.add(mk(T, rbox(T, .42, .26, .3, .05, 3), tire, [0, 1.0, .78]));
  g.add(mk(T, rbox(T, .22, .1, .34, .04, 3), orange, [0, 1.04, -.36]));
  return g;
});

// 20. 阿里山小火車
W3D.add('alishan_train', '阿里山小火車', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#d92b2b', { roughness: .35 });
  const cream = mat(T, '#fff3dc', { roughness: .42 });
  const black = mat(T, '#263238', { roughness: .5 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const glass = mat(T, '#a8e6ff', { roughness: .1 });
  // 小火車軌道（貼地 y=0）
  [-.42, .42].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.4, .01, 2), mat(T, '#cfd8dc', { metalness: .7 }), [x, .03, 0])); });
  // 經典紅底白線車身與圓弧駕駛室
  g.add(mk(T, rbox(T, 1.12, .2, 2.18, .04, 3), black, [0, .38, 0]));
  g.add(mk(T, rbox(T, 1.18, .88, 1.44, .1, 4), red, [0, .9, -.36]));
  g.add(mk(T, rbox(T, 1.2, .12, 1.46, .02, 2), cream, [0, .72, -.36]));
  g.add(mk(T, rbox(T, 1.26, .12, 1.54, .04, 3), black, [0, 1.38, -.36]));
  // 車頭引擎室與雙排圓頭燈
  g.add(mk(T, rbox(T, .92, .62, .72, .08, 3), red, [0, .78, .7]));
  g.add(mk(T, rbox(T, .94, .1, .74, .02, 2), cream, [0, .68, .7]));
  g.add(mk(T, new T.CylinderGeometry(.14, .14, .1, 18), gold, [0, .86, 1.07], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .12, 16), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [0, .86, 1.08], [90 * D, 0, 0]));
  // 車窗與煙囪
  g.add(mk(T, capsule(T, .08, .28, 14), black, [0, 1.22, .84]));
  [-.26, .26].forEach(x => {
    g.add(mk(T, rbox(T, .34, .28, .06, .02, 2), glass, [x, 1.14, .37]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .36, .46, .02, 2), glass, [s * .595, 1.04, -.36]));
  });
  // 六個紅色小火車輪
  [-.72, 0, .72].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.22, .22, .12, 20), red, [s * .54, .22, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.09, .09, .14, 16), gold, [s * .54, .22, z], [0, 0, 90 * D]));
    });
  });
  return g;
});
