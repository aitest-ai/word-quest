/**
 * W3D 圖庫 3D 模型 - Batch 12（樂器 4 個 + 運動與玩具 16 個，共 20 個）
 *
 * 1.  violin           | 小提琴     | 樂器
 * 2.  ukulele          | 烏克麗麗   | 樂器
 * 3.  cymbals          | 鈸         | 樂器
 * 4.  harmonica        | 口琴       | 樂器
 * 5.  volleyball       | 排球       | 運動與玩具
 * 6.  tennis_racket    | 網球拍     | 運動與玩具
 * 7.  ping_pong_paddle | 桌球拍     | 運動與玩具
 * 8.  dodgeball        | 躲避球     | 運動與玩具
 * 9.  jump_rope        | 跳繩       | 運動與玩具
 * 10. skateboard       | 滑板       | 運動與玩具
 * 11. inline_skates    | 直排輪     | 運動與玩具
 * 12. ice_skates       | 溜冰鞋     | 運動與玩具
 * 13. hula_hoop        | 呼拉圈     | 運動與玩具
 * 14. diabolo          | 扯鈴       | 運動與玩具
 * 15. shuttlecock      | 毽子       | 運動與玩具
 * 16. marbles          | 彈珠       | 運動與玩具
 * 17. puzzle_piece     | 拼圖       | 運動與玩具
 * 18. toy_train        | 玩具火車   | 運動與玩具
 * 19. paper_airplane   | 紙飛機     | 運動與玩具
 * 20. paper_boat       | 紙船       | 運動與玩具
 */

// 1. 小提琴
W3D.add('violin', '小提琴', '樂器', T => {
  const g = new T.Group();
  const wood = mat(T, '#b5561e', { roughness: .28 });
  const dark = mat(T, '#2c1810', { roughness: .42 });
  const str = mat(T, '#eceff1', { metalness: .7, roughness: .2 });
  // 小木架與直立小提琴（貼地 y=0）
  g.add(mk(T, rbox(T, .54, .06, .38, .02, 2), mat(T, '#37474f', { metalness: .5 }), [0, .03, -.04]));
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .14, 26), wood, [0, .44, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .28, .14, 24), wood, [0, .86, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .12, .72, .06, .02, 2), dark, [0, 1.32, .04]));
  g.add(mk(T, new T.TorusGeometry(.08, .03, 10, 16), wood, [0, 1.74, .04]));
  g.add(mk(T, new T.SphereGeometry(.12, 14, 10), dark, [-.16, .26, .08], [0, 0, 0], [1.1, .6, .4]));
  [-.03, -.01, .01, .03].forEach(x => { g.add(mk(T, capsule(T, .004, 1.24, 6), str, [x, 1.06, .085])); });
  // 琴弓斜靠在一旁
  g.add(mk(T, capsule(T, .014, 1.56, 8), mat(T, '#8d5b34', { roughness: .5 }), [.44, .78, .12], [0, 0, 10 * D]));
  return g;
});

// 2. 烏克麗麗
W3D.add('ukulele', '烏克麗麗', '樂器', T => {
  const g = new T.Group();
  const body = mat(T, '#f4a24c', { roughness: .38 });
  const dark = mat(T, '#5d4037', { roughness: .55 });
  const str = mat(T, '#ffffff', { roughness: .3 });
  g.add(mk(T, rbox(T, .48, .06, .34, .02, 2), mat(T, '#455a64', { metalness: .5 }), [0, .03, -.04]));
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .16, 26), body, [0, .42, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .28, .16, 24), body, [0, .82, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .17, 20), dark, [0, .68, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .24, .06, .04, .01, 2), dark, [0, .4, .09]));
  g.add(mk(T, rbox(T, .13, .66, .06, .02, 2), dark, [0, 1.28, .03]));
  g.add(mk(T, rbox(T, .18, .24, .06, .02, 2), body, [0, 1.72, .03]));
  [-.03, -.01, .01, .03].forEach(x => { g.add(mk(T, capsule(T, .004, 1.18, 6), str, [x, 1.0, .08])); });
  return g;
});

// 3. 鈸
W3D.add('cymbals', '鈸', '樂器', T => {
  const g = new T.Group();
  const brass = mat(T, '#ffd24d', { metalness: .85, roughness: .18 });
  const stand = mat(T, '#cfd8dc', { metalness: .75, roughness: .22 });
  // 三腳架與雙鈸（貼地 y=0）
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    g.add(mk(T, capsule(T, .026, .58, 10), stand, [Math.cos(a) * .2, .22, Math.sin(a) * .2], [Math.sin(a) * 42 * D, 0, -Math.cos(a) * 42 * D]));
  }
  g.add(mk(T, capsule(T, .03, 1.24, 12), stand, [0, .74, 0]));
  g.add(mk(T, lathe(T, [[0, .14], [.14, .12], [.22, .06], [.62, 0]], 28), brass, [0, 1.3, 0], [10 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .025, 28), brass, [0, 1.18, 0], [10 * D, 0, 0]));
  return g;
});

// 4. 口琴
W3D.add('harmonica', '口琴', '樂器', T => {
  const g = new T.Group();
  const silver = mat(T, '#dce4e8', { metalness: .8, roughness: .18 });
  const red = mat(T, '#e53935', { roughness: .38 });
  const dark = mat(T, '#263238', { roughness: .5 });
  // 微傾斜靠立起，清楚看到正面吹孔（貼地 y=0）
  const h = new T.Group();
  h.position.set(0, .28, 0);
  h.rotation.set(-28 * D, 18 * D, 0);
  h.add(mk(T, rbox(T, 1.56, .18, .44, .04, 3), red));
  h.add(mk(T, rbox(T, 1.54, .08, .42, .03, 2), silver, [0, .11, 0]));
  h.add(mk(T, rbox(T, 1.54, .08, .42, .03, 2), silver, [0, -.11, 0]));
  for (let i = -4; i <= 4; i++) {
    h.add(mk(T, rbox(T, .1, .09, .04, .01, 2), dark, [i * .15, 0, .225]));
  }
  g.add(h);
  return g;
});

// ==================== 運動與玩具（16 個） ====================

// 5. 排球
W3D.add('volleyball', '排球', '運動與玩具', T => {
  const g = new T.Group();
  const blue = mat(T, '#1e88e5', { roughness: .38 });
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const white = mat(T, '#fafafa', { roughness: .4 });
  g.add(mk(T, new T.SphereGeometry(.66, 30, 22), white, [0, .66, 0]));
  [0, 120 * D, 240 * D].forEach((a, i) => {
    g.add(mk(T, new T.TorusGeometry(.64, .065, 12, 28, Math.PI), i % 2 ? yellow : blue, [0, .66, 0], [0, a, 24 * D]));
  });
  return g;
});

// 6. 網球拍
W3D.add('tennis_racket', '網球拍', '運動與玩具', T => {
  const g = new T.Group();
  const frame = mat(T, '#2e7d32', { roughness: .35 });
  const grip = mat(T, '#f5f5f5', { roughness: .7 });
  const str = mat(T, '#cfd8dc', { roughness: .5 });
  const ball = mat(T, '#cddc39', { roughness: .75 });
  // 平斜躺於地面，旁配螢光綠網球（貼地 y=0）
  const r = new T.Group();
  r.position.set(-.12, .09, .08);
  r.rotation.set(82 * D, 0, -18 * D);
  r.add(mk(T, capsule(T, .072, .44, 14), grip, [0, -.68, 0]));
  r.add(mk(T, capsule(T, .035, .36, 10), frame, [-.12, -.24, 0], [0, 0, -24 * D]));
  r.add(mk(T, capsule(T, .035, .36, 10), frame, [.12, -.24, 0], [0, 0, 24 * D]));
  r.add(mk(T, new T.TorusGeometry(.46, .048, 12, 30), frame, [0, .48, 0], [0, 0, 0], [.85, 1.08, 1]));
  [-.22, -.11, 0, .11, .22].forEach(x => { r.add(mk(T, capsule(T, .007, .76, 6), str, [x, .48, 0])); });
  [-.26, -.13, 0, .13, .26].forEach(y => { r.add(mk(T, capsule(T, .007, .62, 6), str, [0, .48 + y, 0], [0, 0, 90 * D])); });
  g.add(r);
  g.add(mk(T, new T.SphereGeometry(.18, 20, 16), ball, [.56, .18, .38]));
  g.add(mk(T, new T.TorusGeometry(.16, .014, 8, 20), mat(T, '#ffffff', { roughness: .6 }), [.56, .18, .38], [45 * D, 0, 0]));
  return g;
});

// 7. 桌球拍
W3D.add('ping_pong_paddle', '桌球拍', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#deb072', { roughness: .52 });
  const red = mat(T, '#e53935', { roughness: .6 });
  const black = mat(T, '#212529', { roughness: .6 });
  const ball = mat(T, '#ff9800', { roughness: .35 });
  // 微斜立起（貼地 y=0）
  const p = new T.Group();
  p.position.set(-.08, .64, 0);
  p.rotation.set(-18 * D, 12 * D, -18 * D);
  p.add(mk(T, new T.CylinderGeometry(.48, .48, .08, 28), wood, [0, .14, 0], [90 * D, 0, 0], [.92, 1, 1.02]));
  p.add(mk(T, new T.CylinderGeometry(.45, .45, .04, 26), red, [0, .14, .03], [90 * D, 0, 0], [.92, 1, 1.02]));
  p.add(mk(T, new T.CylinderGeometry(.45, .45, .04, 26), black, [0, .14, -.03], [90 * D, 0, 0], [.92, 1, 1.02]));
  p.add(mk(T, rbox(T, .16, .52, .11, .04, 3), wood, [0, -.44, 0]));
  g.add(p);
  g.add(mk(T, new T.SphereGeometry(.14, 18, 14), ball, [.46, .14, .32]));
  return g;
});

// 8. 躲避球
W3D.add('dodgeball', '躲避球', '運動與玩具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .48 });
  const stripe = mat(T, '#ffca28', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  g.add(mk(T, new T.SphereGeometry(.66, 30, 22), red, [0, .66, 0]));
  g.add(mk(T, new T.TorusGeometry(.655, .06, 12, 30), stripe, [0, .66, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.655, .03, 10, 30), white, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.655, .03, 10, 30), white, [0, .58, 0], [90 * D, 0, 0]));
  return g;
});

// 9. 跳繩
W3D.add('jump_rope', '跳繩', '運動與玩具', T => {
  const g = new T.Group();
  const handle1 = mat(T, '#ef5350', { roughness: .35 });
  const handle2 = mat(T, '#42a5f5', { roughness: .35 });
  const rope = mat(T, '#ffca28', { roughness: .45 });
  // 兩支圓潤握把與地面大圈繩索（貼地 y=0）
  [[-.44, handle1], [.44, handle2]].forEach(([x, m]) => {
    g.add(mk(T, capsule(T, .08, .44, 14), m, [x, .08, .42], [90 * D, 0, x * -.2]));
  });
  g.add(mk(T, tube(T, [[-.48, .08, .14], [-.76, .06, -.36], [0, .06, -.74], [.76, .06, -.36], [.48, .08, .14]], .036, 26, 10, false), rope));
  return g;
});

// 10. 滑板
W3D.add('skateboard', '滑板', '運動與玩具', T => {
  const g = new T.Group();
  const deck = mat(T, '#2484e5', { roughness: .42 });
  const grip = mat(T, '#263238', { roughness: .82 });
  const metal = mat(T, '#cfd8dc', { metalness: .78, roughness: .2 });
  const wheel = mat(T, '#ff7043', { roughness: .35 });
  // 4 個彩色滑板輪（貼地 y=0）
  [[-.26, .62], [.26, .62], [-.26, -.62], [.26, -.62]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.1, .1, .09, 18), wheel, [x, .1, z], [0, 0, 90 * D]));
  });
  [.62, -.62].forEach(z => {
    g.add(mk(T, capsule(T, .03, .54, 10), metal, [0, .1, z], [0, 0, 90 * D]));
    g.add(mk(T, rbox(T, .16, .1, .16, .02, 2), metal, [0, .18, z]));
  });
  // 雙翹滑板板身 + 彩色條紋
  g.add(mk(T, rbox(T, .56, .06, 1.56, .03, 3), deck, [0, .24, 0]));
  g.add(mk(T, rbox(T, .52, .02, 1.48, .02, 2), grip, [0, .275, 0]));
  g.add(mk(T, rbox(T, .56, .06, .34, .03, 2), deck, [0, .3, .92], [-20 * D, 0, 0]));
  g.add(mk(T, rbox(T, .56, .06, .34, .03, 2), deck, [0, .3, -.92], [20 * D, 0, 0]));
  return g;
});

// 11. 直排輪
W3D.add('inline_skates', '直排輪', '運動與玩具', T => {
  const g = new T.Group();
  const boot = mat(T, '#42a5f5', { roughness: .42 });
  const cuff = mat(T, '#ffffff', { roughness: .38 });
  const frame = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const wheel = mat(T, '#ffca28', { roughness: .35 });
  // 4 顆直排輪（貼地 y=0）
  [-.42, -.14, .14, .42].forEach(z => {
    g.add(mk(T, new T.CylinderGeometry(.12, .12, .08, 20), wheel, [0, .12, z], [0, 0, 90 * D]));
  });
  g.add(mk(T, rbox(T, .16, .1, 1.06, .02, 2), frame, [0, .22, 0]));
  g.add(mk(T, rbox(T, .42, .42, .94, .14, 4), boot, [0, .46, 0]));
  g.add(mk(T, rbox(T, .44, .48, .48, .12, 4), cuff, [0, .86, -.22]));
  [-.16, .16].forEach(z => {
    g.add(mk(T, rbox(T, .46, .08, .12, .03, 2), mat(T, '#263238', { roughness: .5 }), [0, .74, z]));
  });
  return g;
});

// 12. 溜冰鞋
W3D.add('ice_skates', '溜冰鞋', '運動與玩具', T => {
  const g = new T.Group();
  const boot = mat(T, '#ffffff', { roughness: .38 });
  const fur = mat(T, '#ffacc2', { roughness: .82 });
  const blade = mat(T, '#dce4e8', { metalness: .85, roughness: .15 });
  // 銀色冰刀（貼地 y=0）
  g.add(mk(T, rbox(T, .04, .06, 1.12, .01, 2), blade, [0, .03, .04]));
  [-.28, .28].forEach(z => { g.add(mk(T, capsule(T, .024, .16, 8), blade, [0, .12, z])); });
  g.add(mk(T, rbox(T, .38, .38, .88, .12, 4), boot, [0, .4, 0]));
  g.add(mk(T, rbox(T, .36, .48, .44, .1, 4), boot, [0, .82, -.2]));
  g.add(mk(T, new T.TorusGeometry(.21, .06, 12, 22), fur, [0, 1.08, -.2], [90 * D, 0, 0]));
  return g;
});

// 13. 呼拉圈
W3D.add('hula_hoop', '呼拉圈', '運動與玩具', T => {
  const g = new T.Group();
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a'];
  // 直立四色呼拉圈（貼地 y=0）
  const hh = new T.Group();
  hh.position.set(0, .78, 0);
  hh.rotation.y = 22 * D;
  for (let i = 0; i < 4; i++) {
    hh.add(mk(T, new T.TorusGeometry(.72, .065, 16, 24, Math.PI / 2), mat(T, cols[i], { roughness: .32 }), [0, 0, 0], [0, 0, i * 90 * D]));
  }
  g.add(hh);
  return g;
});

// 14. 扯鈴
W3D.add('diabolo', '扯鈴', '運動與玩具', T => {
  const g = new T.Group();
  const cup = mat(T, '#ef5350', { roughness: .32 });
  const rim = mat(T, '#ffca28', { roughness: .35 });
  const axle = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const wood = mat(T, '#deb072', { roughness: .55 });
  // 雙碗對稱扯鈴（貼地 y=0）+ 兩支木棍與棉線
  g.add(mk(T, new T.CylinderGeometry(.42, .12, .44, 26), cup, [-.26, .42, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.CylinderGeometry(.42, .12, .44, 26), cup, [.26, .42, 0], [0, 0, -90 * D]));
  [-.48, .48].forEach(x => { g.add(mk(T, new T.TorusGeometry(.42, .035, 10, 26), rim, [x, .42, 0], [0, 90 * D, 0])); });
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .24, 18), axle, [0, .42, 0], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .026, .88, 10), wood, [s * .68, .44, .34], [62 * D, 0, -s * 12 * D]));
  });
  g.add(mk(T, tube(T, [[-.62, .22, .68], [0, .34, 0], [.62, .22, .68]], .014, 18, 8, false), mat(T, '#ffffff', { roughness: .6 })));
  return g;
});

// 15. 毽子
W3D.add('shuttlecock', '毽子', '運動與玩具', T => {
  const g = new T.Group();
  const base = mat(T, '#263238', { roughness: .6 });
  const metal = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a'];
  // 橡膠底座與銅錢（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.26, .28, .12, 24), base, [0, .06, 0]));
  g.add(mk(T, new T.CylinderGeometry(.2, .2, .06, 22), metal, [0, .14, 0]));
  // 8 根彩色蓬鬆雞毛羽
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 14, 10), mat(T, cols[i % 4], { roughness: .6 }), [Math.cos(a) * .22, .56, Math.sin(a) * .22], [Math.sin(a) * 26 * D, -a, -Math.cos(a) * 26 * D], [.55, 2.2, .16]));
  }
  return g;
});

// 16. 彈珠
W3D.add('marbles', '彈珠', '運動與玩具', T => {
  const g = new T.Group();
  const cols = ['#29b6f6', '#ef5350', '#66bb6a', '#ffca28', '#ab47bc'];
  // 5 顆晶瑩剔透彩色玻璃彈珠（貼地 y=0）
  [[0, .28, 0, .28, 0], [-.44, .22, .28, .22, 1], [.44, .22, .24, .22, 2], [-.24, .2, -.4, .2, 3], [.32, .2, -.36, .2, 4]].forEach(([x, y, z, r, ci]) => {
    g.add(mk(T, new T.SphereGeometry(r, 24, 18), mat(T, cols[ci], { transparent: true, opacity: .82, roughness: .05, metalness: .15 }), [x, y, z]));
    g.add(mk(T, new T.SphereGeometry(r * .45, 14, 10), mat(T, '#ffffff', { roughness: .2 }), [x, y, z], [45 * D, 45 * D, 0], [1.4, .25, .6]));
  });
  return g;
});

// 17. 拼圖
W3D.add('puzzle_piece', '拼圖', '運動與玩具', T => {
  const g = new T.Group();
  const blue = mat(T, '#2484e5', { roughness: .38 });
  const green = mat(T, '#46a84c', { roughness: .38 });
  // 兩塊相互咬合斜立的彩色拼圖（貼地 y=0）
  const p = new T.Group();
  p.position.set(0, .58, 0);
  p.rotation.x = -18 * D;
  p.add(mk(T, rbox(T, .68, .68, .12, .03, 3), blue, [-.36, 0, 0]));
  p.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), blue, [-.36, .42, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), blue, [-.78, 0, 0], [90 * D, 0, 0]));
  p.add(mk(T, rbox(T, .68, .68, .12, .03, 3), green, [.36, 0, 0]));
  p.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), green, [.36, .42, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), green, [-.02, 0, 0], [90 * D, 0, 0]));
  g.add(p);
  return g;
});

// 18. 玩具火車
W3D.add('toy_train', '玩具火車', '運動與玩具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .4 });
  const blue = mat(T, '#2484e5', { roughness: .4 });
  const yellow = mat(T, '#ffca28', { roughness: .4 });
  const green = mat(T, '#66bb6a', { roughness: .4 });
  const wood = mat(T, '#deb072', { roughness: .52 });
  // 木質玩具火車頭（貼地 y=0）
  g.add(mk(T, rbox(T, .86, .16, 1.62, .04, 3), wood, [0, .24, 0]));
  g.add(mk(T, new T.CylinderGeometry(.3, .3, .82, 22), blue, [0, .58, .32], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .84, .68, .66, .06, 3), red, [0, .64, -.44]));
  g.add(mk(T, rbox(T, .92, .1, .74, .03, 2), yellow, [0, 1.02, -.44]));
  g.add(mk(T, new T.CylinderGeometry(.14, .1, .34, 18), yellow, [0, .96, .54]));
  [-.52, .04, .56].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.18, .18, .1, 20), green, [s * .45, .18, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.07, .07, .12, 14), yellow, [s * .45, .18, z], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 19. 紙飛機
W3D.add('paper_airplane', '紙飛機', '運動與玩具', T => {
  const g = new T.Group();
  const white = mat(T, '#ffffff', { roughness: .65, side: 2 });
  const shade = mat(T, '#e3f2fd', { roughness: .68, side: 2 });
  // 斜停在地面上（底部機腹觸地 y=0），從 +z 看超立體！
  const pa = new T.Group();
  pa.position.set(0, .38, 0);
  pa.rotation.set(-14 * D, 24 * D, 0);
  // 中央機身折翼
  const body = new T.Shape();
  body.moveTo(0, .94); body.lineTo(0, -.82); body.lineTo(-.34, -.82); body.closePath();
  pa.add(mk(T, new T.ExtrudeGeometry(body, { depth: .04, bevelEnabled: false }), shade, [-.02, 0, 0], [90 * D, 90 * D, 0]));
  // 左右大機翼
  [-1, 1].forEach(s => {
    const w = new T.Shape();
    w.moveTo(0, .94); w.lineTo(s * .84, -.82); w.lineTo(0, -.82); w.closePath();
    pa.add(mk(T, new T.ExtrudeGeometry(w, { depth: .035, bevelEnabled: false }), white, [0, 0, 0], [90 * D, s * 14 * D, 0]));
  });
  g.add(pa);
  return g;
});

// 20. 紙船
W3D.add('paper_boat', '紙船', '運動與玩具', T => {
  const g = new T.Group();
  const paper = mat(T, '#fffdf7', { roughness: .68 });
  const rim = mat(T, '#e3f2fd', { roughness: .7 });
  // 經典三角摺紙船（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .34, .34, 4), paper, [0, .17, 0], [0, 45 * D, 0], [1.6, 1, .9]));
  g.add(mk(T, new T.CylinderGeometry(.52, .3, .28, 4), rim, [0, .22, 0], [0, 45 * D, 0], [1.48, 1, .82]));
  g.add(mk(T, new T.ConeGeometry(.38, .66, 4), paper, [0, .56, 0], [0, 45 * D, 0], [.9, 1, 1.1]));
  return g;
});
