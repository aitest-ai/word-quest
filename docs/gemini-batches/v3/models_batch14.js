/**
 * W3D 圖庫 3D 模型 - Batch 14（生活用品，共 20 個）
 *
 * 1.  refrigerator    | 冰箱       | 生活用品
 * 2.  television      | 電視       | 生活用品
 * 3.  sofa            | 沙發       | 生活用品
 * 4.  bed             | 床         | 生活用品
 * 5.  washing_machine | 洗衣機     | 生活用品
 * 6.  electric_fan    | 電風扇     | 生活用品
 * 7.  hair_dryer      | 吹風機     | 生活用品
 * 8.  toothbrush_set  | 牙刷牙膏   | 生活用品
 * 9.  towel           | 毛巾       | 生活用品
 * 10. alarm_clock     | 鬧鐘       | 生活用品
 * 11. smartphone      | 手機       | 生活用品
 * 12. headphones      | 耳機       | 生活用品
 * 13. suitcase        | 行李箱     | 生活用品
 * 14. key             | 鑰匙       | 生活用品
 * 15. glasses         | 眼鏡       | 生活用品
 * 16. hat             | 帽子       | 生活用品
 * 17. sneakers        | 運動鞋     | 生活用品
 * 18. rain_boots      | 雨鞋       | 生活用品
 * 19. wristwatch      | 手錶       | 生活用品
 * 20. lightbulb       | 燈泡       | 生活用品
 */

// 1. 冰箱
W3D.add('refrigerator', '冰箱', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#f0f7fa', { roughness: .25 });
  const silver = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  // 圓角雙門冰箱（貼地 y=0）
  g.add(mk(T, rbox(T, 1.04, 1.88, .88, .1, 4), body, [0, .94, 0]));
  g.add(mk(T, rbox(T, 1.06, .04, .9, .01, 2), silver, [0, 1.24, 0]));
  [1.48, .86].forEach(y => {
    g.add(mk(T, capsule(T, .03, .36, 10), silver, [-.38, y, .47]));
  });
  return g;
});

// 2. 電視
W3D.add('television', '電視', '生活用品', T => {
  const g = new T.Group();
  const dark = mat(T, '#263238', { roughness: .35 });
  const screen = mat(T, '#4fc3f7', { roughness: .1, emissive: '#0288d1', emissiveIntensity: .35 });
  const silver = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  [-.44, .44].forEach(x => {
    g.add(mk(T, capsule(T, .035, .28, 10), silver, [x, .12, 0], [0, 0, x * -.4]));
  });
  g.add(mk(T, rbox(T, 1.72, 1.06, .1, .05, 3), dark, [0, .74, 0]));
  g.add(mk(T, rbox(T, 1.58, .92, .04, .02, 2), screen, [0, .74, .04]));
  return g;
});

// 3. 沙發
W3D.add('sofa', '沙發', '生活用品', T => {
  const g = new T.Group();
  const fabric = mat(T, '#42a5f5', { roughness: .8 });
  const pillow = mat(T, '#ffca28', { roughness: .8 });
  const wood = mat(T, '#8d5b34', { roughness: .55 });
  [[-.76, .34], [.76, .34], [-.76, -.34], [.76, -.34]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .045, .14, 10), wood, [x, .09, z]));
  });
  g.add(mk(T, rbox(T, 1.72, .34, .88, .08, 4), fabric, [0, .32, 0]));
  g.add(mk(T, rbox(T, 1.72, .74, .26, .08, 4), fabric, [0, .64, -.32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .24, .54, .88, .08, 4), fabric, [s * .76, .48, 0]));
    g.add(mk(T, rbox(T, .32, .32, .14, .06, 3), pillow, [s * .48, .58, -.1], [0, -s * 18 * D, 0]));
  });
  return g;
});

// 4. 床
W3D.add('bed', '床', '生活用品', T => {
  const g = new T.Group();
  const wood = mat(T, '#b57845', { roughness: .55 });
  const sheet = mat(T, '#ffffff', { roughness: .78 });
  const quilt = mat(T, '#ff8fab', { roughness: .82 });
  // 4 根床腳與床架（貼地 y=0）
  [[-.64, .84], [.64, .84], [-.64, -.84], [.64, -.84]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .05, .24, 10), wood, [x, .14, z]));
  });
  g.add(mk(T, rbox(T, 1.44, .18, 1.88, .04, 3), wood, [0, .32, 0]));
  g.add(mk(T, rbox(T, 1.44, .76, .1, .04, 3), wood, [0, .66, -.89]));
  g.add(mk(T, rbox(T, 1.32, .22, 1.74, .06, 3), sheet, [0, .5, 0]));
  g.add(mk(T, rbox(T, 1.36, .24, 1.18, .07, 4), quilt, [0, .52, .3]));
  [-.34, .34].forEach(x => {
    g.add(mk(T, rbox(T, .48, .12, .32, .05, 3), sheet, [x, .66, -.64]));
  });
  return g;
});

// 5. 洗衣機
W3D.add('washing_machine', '洗衣機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#f8fafc', { roughness: .28 });
  const door = mat(T, '#cfd8dc', { metalness: .68, roughness: .22 });
  const glass = mat(T, '#81d4fa', { roughness: .1, metalness: .2 });
  g.add(mk(T, rbox(T, 1.12, 1.38, 1.02, .1, 4), body, [0, .69, 0]));
  g.add(mk(T, new T.TorusGeometry(.34, .055, 12, 28), door, [0, .64, .52]));
  g.add(mk(T, new T.CylinderGeometry(.3, .3, .06, 26), glass, [0, .64, .5], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.08, .08, .06, 16), door, [.36, 1.18, .52], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .34, .12, .04, .02, 2), mat(T, '#263238', { roughness: .3 }), [-.22, 1.18, .51]));
  return g;
});

// 6. 電風扇
W3D.add('electric_fan', '電風扇', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#f5f7fa', { roughness: .32 });
  const blade = mat(T, '#4fc3f7', { roughness: .28 });
  const cage = mat(T, '#cfd8dc', { metalness: .65, roughness: .25 });
  g.add(mk(T, lathe(T, [[0, 0], [.48, 0], [.44, .1], [0, .1]], 24), body));
  g.add(mk(T, capsule(T, .06, .74, 14), body, [0, .48, -.06]));
  g.add(mk(T, capsule(T, .14, .22, 16), body, [0, 1.14, -.06], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.52, .025, 10, 28), cage, [0, 1.14, .14]));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), blade, [Math.cos(a) * .22, 1.14 + Math.sin(a) * .22, .14], [0, 22 * D, a], [1.2, .55, .15]));
  }
  g.add(mk(T, new T.SphereGeometry(.1, 14, 12), body, [0, 1.14, .18]));
  return g;
});

// 7. 吹風機
W3D.add('hair_dryer', '吹風機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#ff8fab', { roughness: .28 });
  const dark = mat(T, '#37474f', { roughness: .42 });
  // 握把立於地面 y=0
  g.add(mk(T, capsule(T, .13, .62, 16), body, [0, .42, -.1], [14 * D, 0, 0]));
  g.add(mk(T, capsule(T, .22, .56, 20), body, [0, .92, .04], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.14, .18, .22, 20), dark, [0, .92, .48], [90 * D, 0, 0]));
  return g;
});

// 8. 牙刷牙膏
W3D.add('toothbrush_set', '牙刷牙膏', '生活用品', T => {
  const g = new T.Group();
  const cup = mat(T, '#81d4fa', { roughness: .28 });
  const brush = mat(T, '#42a5f5', { roughness: .32 });
  const paste = mat(T, '#ef5350', { roughness: .32 });
  const white = mat(T, '#ffffff', { roughness: .5 });
  // 漱口杯裡插著牙刷與牙膏（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.44, .76], [.4, .76], [.34, .06], [0, .06]], 24), cup));
  g.add(mk(T, capsule(T, .042, 1.16, 12), brush, [-.12, .74, .04], [0, 0, 10 * D]));
  g.add(mk(T, rbox(T, .08, .22, .12, .02, 2), white, [-.22, 1.24, .09], [0, 0, 10 * D]));
  g.add(mk(T, new T.CylinderGeometry(.14, .08, .72, 18), paste, [.14, .58, -.02], [0, 0, -10 * D]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .12, 16), white, [.21, .98, -.02], [0, 0, -10 * D]));
  return g;
});

// 9. 毛巾
W3D.add('towel', '毛巾', '生活用品', T => {
  const g = new T.Group();
  const t1 = mat(T, '#4fc3f7', { roughness: .85 });
  const t2 = mat(T, '#fff59d', { roughness: .85 });
  const bar = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  // 落地毛巾架掛著兩條蓬鬆摺疊毛巾（貼地 y=0）
  [-.56, .56].forEach(x => { g.add(mk(T, capsule(T, .035, 1.24, 10), bar, [x, .64, 0])); });
  g.add(mk(T, capsule(T, .035, 1.18, 10), bar, [0, 1.24, 0], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .44, .76, .16, .06, 3), t1, [-.26, .92, 0]));
  g.add(mk(T, rbox(T, .44, .76, .16, .06, 3), t2, [.26, .92, 0]));
  return g;
});

// 10. 鬧鐘
W3D.add('alarm_clock', '鬧鐘', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#26c6da', { roughness: .32 });
  const white = mat(T, '#ffffff', { roughness: .3 });
  const gold = mat(T, '#ffd24d', { metalness: .75, roughness: .2 });
  const dark = mat(T, '#263238', { roughness: .4 });
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .055, .16, 12), gold, [s * .36, .1, 0], [0, 0, -s * 24 * D]));
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14, 0, Math.PI * 2, 0, Math.PI * .52), gold, [s * .44, 1.32, 0], [0, 0, -s * 34 * D]));
  });
  g.add(mk(T, new T.CylinderGeometry(.62, .62, .32, 28), body, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.52, .52, .34, 28), white, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .05, .26, .03, .01, 2), dark, [-.06, .84, .18], [0, 0, 35 * D]));
  g.add(mk(T, rbox(T, .035, .36, .03, .01, 2), dark, [.08, .88, .19], [0, 0, -28 * D]));
  return g;
});

// 11. 手機
W3D.add('smartphone', '手機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#263238', { roughness: .3, metalness: .3 });
  const screen = mat(T, '#eaf6ff', { roughness: .1 });
  const p = new T.Group();
  p.position.set(0, .68, 0);
  p.rotation.x = -16 * D;
  p.add(mk(T, rbox(T, .72, 1.38, .08, .08, 4), body));
  p.add(mk(T, rbox(T, .62, 1.24, .03, .04, 3), screen, [0, 0, .035]));
  ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043'].forEach((c, i) => {
    p.add(mk(T, rbox(T, .14, .14, .03, .03, 2), mat(T, c, { roughness: .3 }), [-.18 + (i % 3) * .18, .28 - Math.floor(i / 3) * .22, .045]));
  });
  g.add(p);
  return g;
});

// 12. 耳機
W3D.add('headphones', '耳機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#ef5350', { roughness: .32 });
  const pad = mat(T, '#263238', { roughness: .75 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  // 耳罩立於地面 y=0
  g.add(mk(T, new T.TorusGeometry(.56, .075, 14, 28, Math.PI), body, [0, .74, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .035, .28, 10), metal, [s * .56, .62, 0]));
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .16, 22), body, [s * .56, .34, 0], [0, 0, 90 * D]));
    g.add(mk(T, new T.TorusGeometry(.24, .07, 12, 22), pad, [s * .46, .34, 0], [0, 90 * D, 0]));
  });
  return g;
});

// 13. 行李箱
W3D.add('suitcase', '行李箱', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#2484e5', { roughness: .35 });
  const trim = mat(T, '#ffca28', { roughness: .4 });
  const dark = mat(T, '#263238', { roughness: .6 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  [[-.34, .22], [.34, .22], [-.34, -.22], [.34, -.22]].forEach(([x, z]) => {
    g.add(mk(T, new T.SphereGeometry(.08, 14, 10), dark, [x, .08, z]));
  });
  g.add(mk(T, rbox(T, .96, 1.24, .58, .1, 4), body, [0, .76, 0]));
  [-.24, 0, .24].forEach(x => { g.add(mk(T, capsule(T, .025, .96, 8), trim, [x, .76, .29])); });
  [-.16, .16].forEach(x => { g.add(mk(T, capsule(T, .025, .48, 8), metal, [x, 1.6, -.1])); });
  g.add(mk(T, capsule(T, .035, .36, 10), dark, [0, 1.84, -.1], [0, 0, 90 * D]));
  return g;
});

// 14. 鑰匙
W3D.add('key', '鑰匙', '生活用品', T => {
  const g = new T.Group();
  const gold = mat(T, '#ffd24d', { metalness: .82, roughness: .18 });
  // 立起站立的大金鑰匙（貼地 y=0，一目了然）
  g.add(mk(T, new T.TorusGeometry(.36, .085, 14, 26), gold, [0, 1.38, 0]));
  g.add(mk(T, capsule(T, .065, .92, 14), gold, [0, .54, 0]));
  g.add(mk(T, rbox(T, .28, .12, .08, .02, 2), gold, [.16, .18, 0]));
  g.add(mk(T, rbox(T, .22, .12, .08, .02, 2), gold, [.13, .38, 0]));
  return g;
});

// 15. 眼鏡
W3D.add('glasses', '眼鏡', '生活用品', T => {
  const g = new T.Group();
  const frame = mat(T, '#263238', { roughness: .32 });
  const glass = mat(T, '#b8ecff', { transparent: true, opacity: .45, roughness: .06, metalness: .2 });
  // 打開平放在地面 y=0，鏡框微仰面向鏡頭
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.28, .042, 12, 24), frame, [s * .36, .32, .38]));
    g.add(mk(T, new T.CylinderGeometry(.25, .25, .03, 22), glass, [s * .36, .32, .38], [90 * D, 0, 0]));
    g.add(mk(T, capsule(T, .025, 1.04, 10), frame, [s * .64, .32, -.14], [90 * D, 0, 0]));
  });
  g.add(mk(T, rbox(T, .18, .045, .045, .01, 2), frame, [0, .34, .38]));
  return g;
});

// 16. 帽子
W3D.add('hat', '帽子', '生活用品', T => {
  const g = new T.Group();
  const cap = mat(T, '#ef5350', { roughness: .65 });
  const brim = mat(T, '#1e88e5', { roughness: .65 });
  const top = mat(T, '#ffca28', { roughness: .4 });
  // 棒球帽（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 18, 0, Math.PI * 2, 0, Math.PI * .52), cap, [0, .02, -.06]));
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .06, 24), brim, [0, .04, .36], [0, 0, 0], [1, 1, .82]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 10), top, [0, .58, -.06]));
  return g;
});

// 17. 運動鞋
W3D.add('sneakers', '運動鞋', '生活用品', T => {
  const g = new T.Group();
  const upper = mat(T, '#2484e5', { roughness: .65 });
  const sole = mat(T, '#ffffff', { roughness: .45 });
  const lace = mat(T, '#ffca28', { roughness: .5 });
  // 貼地 y=0
  g.add(mk(T, rbox(T, .54, .16, 1.24, .06, 3), sole, [0, .08, 0]));
  g.add(mk(T, rbox(T, .5, .36, 1.12, .14, 4), upper, [0, .32, -.02]));
  g.add(mk(T, rbox(T, .48, .32, .52, .1, 3), upper, [0, .56, -.3]));
  [.06, .2, .34].forEach(z => {
    g.add(mk(T, capsule(T, .024, .28, 8), lace, [0, .52 - z * .2, z], [0, 0, 90 * D]));
  });
  return g;
});

// 18. 雨鞋
W3D.add('rain_boots', '雨鞋', '生活用品', T => {
  const g = new T.Group();
  const boot = mat(T, '#ffca28', { roughness: .22 });
  const sole = mat(T, '#ef5350', { roughness: .5 });
  // 貼地 y=0
  g.add(mk(T, rbox(T, .5, .12, .94, .04, 3), sole, [0, .06, .12]));
  g.add(mk(T, rbox(T, .46, .34, .82, .14, 4), boot, [0, .28, .12]));
  g.add(mk(T, new T.CylinderGeometry(.25, .22, .88, 24), boot, [0, .68, -.12]));
  g.add(mk(T, new T.TorusGeometry(.25, .035, 10, 24), sole, [0, 1.12, -.12], [90 * D, 0, 0]));
  return g;
});

// 19. 手錶
W3D.add('wristwatch', '手錶', '生活用品', T => {
  const g = new T.Group();
  const strap = mat(T, '#1e88e5', { roughness: .5 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const face = mat(T, '#ffffff', { roughness: .25 });
  const dark = mat(T, '#263238', { roughness: .4 });
  // 立環手錶（貼地 y=0）
  g.add(mk(T, new T.TorusGeometry(.52, .12, 12, 26), strap, [0, .64, 0], [0, 90 * D, 0], [1, 1, .65]));
  g.add(mk(T, new T.CylinderGeometry(.36, .36, .14, 24), metal, [0, .64, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.29, .29, .16, 24), face, [0, .64, .34], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .03, .16, .02, .01, 2), dark, [-.04, .7, .43], [0, 0, 35 * D]));
  g.add(mk(T, rbox(T, .025, .22, .02, .01, 2), dark, [.05, .72, .43], [0, 0, -28 * D]));
  return g;
});

// 20. 燈泡
W3D.add('lightbulb', '燈泡', '生活用品', T => {
  const g = new T.Group();
  const glass = mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .85, roughness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .78, roughness: .2 });
  const tip = mat(T, '#263238', { roughness: .5 });
  // 燈頭朝下立於 y=0
  g.add(mk(T, new T.ConeGeometry(.16, .14, 18), tip, [0, .07, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.24, .22, .36, 22), metal, [0, .32, 0]));
  [.2, .32, .44].forEach(y => { g.add(mk(T, new T.TorusGeometry(.24, .022, 8, 22), metal, [0, y, 0], [90 * D, 0, 0])); });
  g.add(mk(T, new T.SphereGeometry(.52, 26, 20), glass, [0, 1.0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.24, .44, .34, 24), glass, [0, .64, 0]));
  return g;
});
