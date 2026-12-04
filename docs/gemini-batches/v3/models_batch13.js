/**
 * W3D 圖庫 3D 模型 - Batch 13（運動與玩具 2 個 + 學校與文具 18 個，共 20 個）
 *
 * 1.  rc_car           | 遙控車     | 運動與玩具
 * 2.  toy_dinosaur     | 恐龍玩具   | 運動與玩具
 * 3.  scissors         | 剪刀       | 學校與文具
 * 4.  glue             | 膠水       | 學校與文具
 * 5.  crayon_box       | 蠟筆盒     | 學校與文具
 * 6.  markers          | 彩色筆     | 學校與文具
 * 7.  watercolor_set   | 水彩盤     | 學校與文具
 * 8.  palette          | 調色盤     | 學校與文具
 * 9.  easel            | 畫架       | 學校與文具
 * 10. magnifying_glass | 放大鏡     | 學校與文具
 * 11. calculator       | 計算機     | 學校與文具
 * 12. stamp            | 印章       | 學校與文具
 * 13. contact_book     | 聯絡簿     | 學校與文具
 * 14. pencil_case      | 鉛筆盒     | 學校與文具
 * 15. pencil_sharpener | 削鉛筆機   | 學校與文具
 * 16. stapler          | 釘書機     | 學校與文具
 * 17. pushpin          | 圖釘       | 學校與文具
 * 18. paperclip        | 迴紋針     | 學校與文具
 * 19. sticky_notes     | 便利貼     | 學校與文具
 * 20. certificate      | 獎狀       | 學校與文具
 */

// 1. 遙控車
W3D.add('rc_car', '遙控車', '運動與玩具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .32 });
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const tire = mat(T, '#212529', { roughness: .75 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const glass = mat(T, '#a8e6ff', { roughness: .1 });
  // 越野遙控車（貼地 y=0）
  g.add(mk(T, rbox(T, 1.04, .32, 1.68, .1, 4), red, [0, .42, 0]));
  g.add(mk(T, rbox(T, .84, .32, .88, .1, 4), yellow, [0, .7, -.08]));
  g.add(mk(T, rbox(T, .72, .22, .05, .02, 2), glass, [0, .72, .37], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, .88, .08, .22, .02, 2), red, [0, .92, -.74]));
  g.add(mk(T, capsule(T, .016, .68, 8), metal, [-.32, 1.12, -.52]));
  g.add(mk(T, new T.SphereGeometry(.04, 10, 8), yellow, [-.32, 1.48, -.52]));
  [[-.58, .54], [.58, .54], [-.58, -.54], [.58, -.54]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .22, 22), tire, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .24, 18), yellow, [x, .28, z], [0, 0, 90 * D]));
  });
  return g;
});

// 2. 恐龍玩具
W3D.add('toy_dinosaur', '恐龍玩具', '運動與玩具', T => {
  const g = new T.Group();
  const green = mat(T, '#58c443', { roughness: .35 });
  const belly = mat(T, '#fff2b2', { roughness: .38 });
  const spine = mat(T, '#ff7043', { roughness: .35 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 小巧玩具輪台底座 + 可愛暴龍塑膠玩具（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .14, .22, 14), green, [s * .24, .22, 0]));
    g.add(mk(T, rbox(T, .22, .1, .32, .04, 2), green, [s * .24, .05, .06]));
    g.add(mk(T, capsule(T, .065, .18, 10), green, [s * .28, .68, .26], [52 * D, 0, 0]));
  });
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), green, [0, .64, -.04], [18 * D, 0, 0], [.9, 1.15, 1.05]));
  g.add(mk(T, new T.SphereGeometry(.3, 20, 14), belly, [0, .62, .22], [0, 0, 0], [.85, 1.05, .65]));
  g.add(mk(T, tube(T, [[0, .44, -.34], [0, .34, -.76], [0, .42, -1.04]], .18, 18, 12, false), green));
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), green, [0, 1.18, .22], [0, 0, 0], [.95, .92, 1.25]));
  [.92, 1.16, 1.38].forEach((y, i) => {
    g.add(mk(T, new T.ConeGeometry(.07, .16, 12), spine, [0, y, -.26 + i * .1], [-45 * D, 0, 0]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.072, 14, 12), white, [s * .2, 1.26, .42]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), dark, [s * .22, 1.26, .46]));
  });
  return g;
});

// 3. 剪刀
W3D.add('scissors', '剪刀', '學校與文具', T => {
  const g = new T.Group();
  const blade = mat(T, '#dce4e8', { metalness: .82, roughness: .16 });
  const handle = mat(T, '#ef5350', { roughness: .35 });
  // 微張斜立靠起（貼地 y=0，握把朝下穩穩站立）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.22, .055, 12, 22), handle, [s * .24, .26, 0]));
    g.add(mk(T, capsule(T, .04, .34, 10), handle, [s * .14, .58, 0], [0, 0, s * 22 * D]));
    g.add(mk(T, rbox(T, .09, .86, .035, .01, 2), blade, [-s * .12, 1.18, s * .018], [0, 0, s * 18 * D]));
  });
  g.add(mk(T, new T.CylinderGeometry(.045, .045, .07, 16), mat(T, '#ffd24d', { metalness: .75 }), [0, .78, 0], [90 * D, 0, 0]));
  return g;
});

// 4. 膠水
W3D.add('glue', '膠水', '學校與文具', T => {
  const g = new T.Group();
  const bottle = mat(T, '#e3f2fd', { transparent: true, opacity: .78, roughness: .15 });
  const cap = mat(T, '#ff7043', { roughness: .35 });
  const label = mat(T, '#ffca28', { roughness: .42 });
  // 圓潤膠水瓶（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.38, 0], [.42, .12], [.4, .82], [.22, 1.06], [.22, 1.18], [0, 1.18]], 26), bottle));
  g.add(mk(T, new T.CylinderGeometry(.41, .41, .38, 26), label, [0, .5, 0]));
  g.add(mk(T, new T.CylinderGeometry(.24, .24, .18, 22), cap, [0, 1.24, 0]));
  g.add(mk(T, new T.SphereGeometry(.22, 20, 14, 0, Math.PI * 2, 0, Math.PI * .5), cap, [0, 1.32, 0]));
  return g;
});

// 5. 蠟筆盒
W3D.add('crayon_box', '蠟筆盒', '學校與文具', T => {
  const g = new T.Group();
  const box = mat(T, '#ffca28', { roughness: .38 });
  const cols = ['#ef5350', '#ff9800', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'];
  // 打開的彩色蠟筆盒（貼地 y=0）
  g.add(mk(T, rbox(T, 1.48, .74, .34, .05, 3), box, [0, .37, 0]));
  g.add(mk(T, rbox(T, 1.4, .24, .36, .03, 2), mat(T, '#e53935', { roughness: .4 }), [0, .32, 0]));
  cols.forEach((c, i) => {
    const x = -.5 + i * .2;
    const h = .86 + (i % 2) * .12;
    g.add(mk(T, new T.CylinderGeometry(.065, .065, h, 16), mat(T, c, { roughness: .45 }), [x, h / 2 + .24, 0]));
    g.add(mk(T, new T.ConeGeometry(.065, .18, 16), mat(T, c, { roughness: .45 }), [x, h + .33, 0]));
  });
  return g;
});

// 6. 彩色筆
W3D.add('markers', '彩色筆', '學校與文具', T => {
  const g = new T.Group();
  const holder = mat(T, '#eceff1', { roughness: .35 });
  const cols = ['#ef5350', '#ff9800', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0'];
  // 六支一組筆筒裝彩色筆（貼地 y=0）
  g.add(mk(T, rbox(T, 1.36, .48, .42, .06, 3), holder, [0, .24, 0]));
  cols.forEach((c, i) => {
    const x = -.5 + i * .2;
    g.add(mk(T, new T.CylinderGeometry(.075, .075, .86, 18), mat(T, '#ffffff', { roughness: .3 }), [x, .68, 0]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .28, 18), mat(T, c, { roughness: .32 }), [x, 1.18, 0]));
    g.add(mk(T, new T.CylinderGeometry(.082, .082, .08, 18), mat(T, c, { roughness: .32 }), [x, .52, 0]));
  });
  return g;
});

// 7. 水彩盤
W3D.add('watercolor_set', '水彩盤', '學校與文具', T => {
  const g = new T.Group();
  const tray = mat(T, '#ffffff', { roughness: .25 });
  const cols = ['#ef5350', '#ff9800', '#ffeb3b', '#66bb6a', '#42a5f5', '#ab47bc', '#8d6e63', '#212121'];
  // 微傾立起的 8 色水彩盤 + 水彩筆（貼地 y=0）
  const w = new T.Group();
  w.position.set(0, .44, 0);
  w.rotation.x = -38 * D;
  w.add(mk(T, rbox(T, 1.56, .12, .88, .04, 3), tray));
  cols.forEach((c, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    w.add(mk(T, new T.CylinderGeometry(.13, .13, .06, 18), mat(T, c, { roughness: .35 }), [-.51 + col * .34, .06, -.18 + row * .36]));
  });
  w.add(mk(T, capsule(T, .025, 1.18, 10), mat(T, '#c88a4b', { roughness: .5 }), [0, .1, .34], [0, 0, 90 * D]));
  g.add(w);
  return g;
});

// 8. 調色盤
W3D.add('palette', '調色盤', '學校與文具', T => {
  const g = new T.Group();
  const wood = mat(T, '#e6b87c', { roughness: .48 });
  const cols = ['#ef5350', '#ff9800', '#ffeb3b', '#4caf50', '#2196f3', '#ab47bc'];
  // 圓潤調色盤微傾立起（貼地 y=0）
  const p = new T.Group();
  p.position.set(0, .54, 0);
  p.rotation.x = -35 * D;
  p.add(mk(T, new T.CylinderGeometry(.76, .76, .08, 28), wood, [0, 0, 0], [0, 0, 0], [1.15, 1, .9]));
  p.add(mk(T, new T.CylinderGeometry(.12, .12, .1, 18), mat(T, '#37474f', { roughness: .5 }), [.48, 0, .24]));
  cols.forEach((c, i) => {
    const a = (i / 6) * Math.PI * 1.45 + 110 * D;
    p.add(mk(T, new T.SphereGeometry(.11, 14, 10), mat(T, c, { roughness: .22 }), [Math.cos(a) * .54, .05, Math.sin(a) * .46], [0, 0, 0], [1, .45, 1]));
  });
  g.add(p);
  return g;
});

// 9. 畫架
W3D.add('easel', '畫架', '學校與文具', T => {
  const g = new T.Group();
  const wood = mat(T, '#c88a4b', { roughness: .58 });
  const canvas = mat(T, '#ffffff', { roughness: .75 });
  // 三腳畫架與畫布（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .036, 1.88, 10), wood, [s * .38, .9, .18], [-10 * D, 0, -s * 12 * D]));
  });
  g.add(mk(T, capsule(T, .036, 1.88, 10), wood, [0, .9, -.42], [20 * D, 0, 0]));
  g.add(mk(T, rbox(T, 1.12, .08, .12, .02, 2), wood, [0, .68, .22], [-10 * D, 0, 0]));
  g.add(mk(T, rbox(T, 1.06, .92, .06, .02, 2), canvas, [0, 1.18, .14], [-10 * D, 0, 0]));
  // 畫布上的彩色風景小畫
  g.add(mk(T, new T.SphereGeometry(.14, 14, 10), mat(T, '#ffca28', { roughness: .4 }), [-.24, 1.42, .16], [0, 0, 0], [1, 1, .3]));
  g.add(mk(T, new T.ConeGeometry(.24, .36, 4), mat(T, '#43a047', { roughness: .5 }), [.14, 1.02, .18], [0, 45 * D, 0], [1, 1, .2]));
  return g;
});

// 10. 放大鏡
W3D.add('magnifying_glass', '放大鏡', '學校與文具', T => {
  const g = new T.Group();
  const frame = mat(T, '#263238', { roughness: .35 });
  const metal = mat(T, '#ffd24d', { metalness: .75, roughness: .22 });
  const glass = mat(T, '#b8ecff', { transparent: true, opacity: .55, roughness: .06, metalness: .2 });
  // 微傾立起面向鏡頭（貼地 y=0）
  const mg = new T.Group();
  mg.position.set(0, .86, 0);
  mg.rotation.set(-14 * D, 0, -18 * D);
  mg.add(mk(T, new T.TorusGeometry(.48, .055, 14, 30), frame, [0, .28, 0]));
  mg.add(mk(T, new T.CylinderGeometry(.45, .45, .06, 28), glass, [0, .28, 0], [90 * D, 0, 0]));
  mg.add(mk(T, capsule(T, .055, .18, 12), metal, [0, -.28, 0]));
  mg.add(mk(T, capsule(T, .072, .56, 14), mat(T, '#8d5b34', { roughness: .55 }), [0, -.64, 0]));
  g.add(mg);
  return g;
});

// 11. 計算機
W3D.add('calculator', '計算機', '學校與文具', T => {
  const g = new T.Group();
  const body = mat(T, '#37474f', { roughness: .38 });
  const screen = mat(T, '#c5e1a5', { roughness: .25 });
  const btn = mat(T, '#eceff1', { roughness: .35 });
  const orange = mat(T, '#ff7043', { roughness: .35 });
  // 微仰傾斜計算機（貼地 y=0）
  const c = new T.Group();
  c.position.set(0, .48, 0);
  c.rotation.x = -38 * D;
  c.add(mk(T, rbox(T, .96, 1.32, .14, .06, 3), body));
  c.add(mk(T, rbox(T, .76, .26, .04, .02, 2), screen, [0, .42, .07]));
  for (let r = 0; r < 3; r++) {
    for (let col = 0; col < 3; col++) {
      c.add(mk(T, rbox(T, .18, .16, .05, .02, 2), (r === 2 && col === 2) ? orange : btn, [-.24 + col * .24, .1 - r * .22, .075]));
    }
  }
  g.add(c);
  return g;
});

// 12. 印章
W3D.add('stamp', '印章', '學校與文具', T => {
  const g = new T.Group();
  const wood = mat(T, '#c88a4b', { roughness: .5 });
  const rubber = mat(T, '#e53935', { roughness: .6 });
  // 可愛木頭圓柄印章 + 印泥盒（貼地 y=0）
  g.add(mk(T, rbox(T, .66, .16, .66, .04, 3), wood, [0, .12, 0]));
  g.add(mk(T, rbox(T, .62, .05, .62, .02, 2), rubber, [0, .025, 0]));
  g.add(mk(T, lathe(T, [[0, .2], [.14, .2], [.1, .5], [.24, .76], [.24, .92], [0, .98]], 24), wood));
  return g;
});

// 13. 聯絡簿
W3D.add('contact_book', '聯絡簿', '學校與文具', T => {
  const g = new T.Group();
  const cover = mat(T, '#ffca28', { roughness: .42 });
  const page = mat(T, '#fffdf5', { roughness: .75 });
  const metal = mat(T, '#cfd8dc', { metalness: .75, roughness: .2 });
  // 微仰立起的螺旋線圈聯絡簿（貼地 y=0）
  const cb = new T.Group();
  cb.position.set(0, .58, 0);
  cb.rotation.x = -24 * D;
  cb.add(mk(T, rbox(T, .96, 1.24, .1, .03, 3), cover));
  cb.add(mk(T, rbox(T, .9, 1.18, .06, .02, 2), page, [.02, 0, -.01]));
  cb.add(mk(T, rbox(T, .54, .22, .03, .02, 2), page, [.04, .26, .055]));
  for (let i = -3; i <= 3; i++) {
    cb.add(mk(T, new T.TorusGeometry(.07, .016, 8, 16), metal, [-.48, i * .16, 0], [0, 90 * D, 0]));
  }
  g.add(cb);
  return g;
});

// 14. 鉛筆盒
W3D.add('pencil_case', '鉛筆盒', '學校與文具', T => {
  const g = new T.Group();
  const body = mat(T, '#42a5f5', { roughness: .35 });
  const lid = mat(T, '#1e88e5', { roughness: .35 });
  const metal = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // 圓角拉鍊筆袋（貼地 y=0）
  g.add(mk(T, rbox(T, 1.66, .46, .64, .14, 4), body, [0, .23, 0]));
  g.add(mk(T, rbox(T, 1.68, .12, .66, .05, 3), lid, [0, .42, 0]));
  g.add(mk(T, rbox(T, 1.48, .04, .05, .01, 2), metal, [0, .48, 0]));
  g.add(mk(T, capsule(T, .03, .12, 10), metal, [.74, .42, 0]));
  return g;
});

// 15. 削鉛筆機
W3D.add('pencil_sharpener', '削鉛筆機', '學校與文具', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .35 });
  const clear = mat(T, '#cfd8dc', { transparent: true, opacity: .65, roughness: .15 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  // 經典手搖削鉛筆機（貼地 y=0）
  g.add(mk(T, rbox(T, .78, .92, .84, .08, 4), red, [0, .46, 0]));
  g.add(mk(T, rbox(T, .68, .34, .74, .05, 3), clear, [0, .22, .04]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .14, 18), metal, [0, .64, .44], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .16, 14), mat(T, '#263238', { roughness: .5 }), [0, .64, .45], [90 * D, 0, 0]));
  // 後方手搖曲柄
  g.add(mk(T, capsule(T, .03, .28, 10), metal, [0, .64, -.54], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .03, .36, 10), metal, [.16, .64, -.66], [0, 0, 90 * D]));
  g.add(mk(T, capsule(T, .055, .18, 12), red, [.34, .64, -.74], [90 * D, 0, 0]));
  return g;
});

// 16. 釘書機
W3D.add('stapler', '釘書機', '學校與文具', T => {
  const g = new T.Group();
  const base = mat(T, '#263238', { roughness: .45 });
  const top = mat(T, '#2484e5', { roughness: .32 });
  const metal = mat(T, '#cfd8dc', { metalness: .78, roughness: .2 });
  // 圓角釘書機（貼地 y=0）
  g.add(mk(T, rbox(T, .38, .12, 1.46, .04, 3), base, [0, .06, 0]));
  g.add(mk(T, rbox(T, .28, .05, .24, .01, 2), metal, [0, .12, .52]));
  g.add(mk(T, rbox(T, .34, .18, 1.38, .06, 3), top, [0, .34, -.02], [12 * D, 0, 0]));
  g.add(mk(T, rbox(T, .26, .12, .36, .03, 2), metal, [0, .2, -.12], [12 * D, 0, 0]));
  return g;
});

// 17. 圖釘
W3D.add('pushpin', '圖釘', '學校與文具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .32 });
  const metal = mat(T, '#dce4e8', { metalness: .82, roughness: .18 });
  // 針尖向下立於地面 y=0（稍微斜插立起）
  const p = new T.Group();
  p.position.set(0, .42, 0);
  p.rotation.z = -14 * D;
  p.add(mk(T, new T.ConeGeometry(.05, .44, 16), metal, [0, -.22, 0], [180 * D, 0, 0]));
  p.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.34, .08], [.22, .14], [.22, .42], [.3, .48], [.3, .56], [0, .58]], 26), red));
  g.add(p);
  return g;
});

// 18. 迴紋針
W3D.add('paperclip', '迴紋針', '學校與文具', T => {
  const g = new T.Group();
  const metal = mat(T, '#dce4e8', { metalness: .82, roughness: .18 });
  // 加粗圓潤金屬迴紋針，微傾立起（貼地 y=0，一目了然！）
  const pc = new T.Group();
  pc.position.set(0, .72, 0);
  pc.rotation.x = -18 * D;
  pc.add(mk(T, tube(T, [
    [-.16, -.28, 0], [-.16, .34, 0], [0, .54, 0], [.16, .34, 0], [.16, -.44, 0],
    [0, -.64, 0], [-.24, -.44, 0], [-.24, .42, 0], [0, .66, 0], [.24, .42, 0], [.24, -.16, 0]
  ], .042, 42, 12, false), metal));
  g.add(pc);
  return g;
});

// 19. 便利貼
W3D.add('sticky_notes', '便利貼', '學校與文具', T => {
  const g = new T.Group();
  const y1 = mat(T, '#fff176', { roughness: .65 });
  const p1 = mat(T, '#ff8fab', { roughness: .65 });
  const b1 = mat(T, '#81d4fa', { roughness: .65 });
  // 厚實多層堆疊彩色便利貼（貼地 y=0），最上方翹起一角！
  g.add(mk(T, rbox(T, .96, .16, .96, .02, 2), b1, [0, .08, 0]));
  g.add(mk(T, rbox(T, .96, .16, .96, .02, 2), p1, [0, .24, 0], [0, 6 * D, 0]));
  g.add(mk(T, rbox(T, .96, .16, .96, .02, 2), y1, [0, .4, 0], [0, -4 * D, 0]));
  g.add(mk(T, rbox(T, .94, .03, .94, .01, 2), y1, [0, .52, .04], [10 * D, 0, 0]));
  return g;
});

// 20. 獎狀
W3D.add('certificate', '獎狀', '學校與文具', T => {
  const g = new T.Group();
  const paper = mat(T, '#fffdf5', { roughness: .6 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  const red = mat(T, '#e53935', { roughness: .45 });
  // 微仰立起的精美金框獎狀（貼地 y=0）
  const c = new T.Group();
  c.position.set(0, .58, 0);
  c.rotation.x = -16 * D;
  c.add(mk(T, rbox(T, 1.46, 1.06, .06, .02, 2), gold));
  c.add(mk(T, rbox(T, 1.32, .92, .07, .02, 2), paper));
  [-.24, -.08, .08].forEach(y => {
    c.add(mk(T, rbox(T, .84, .04, .08, .01, 2), mat(T, '#546e7a', { roughness: .5 }), [0, y + .16, 0]));
  });
  c.add(mk(T, new T.CylinderGeometry(.13, .13, .085, 20), red, [.42, -.24, 0], [90 * D, 0, 0]));
  c.add(mk(T, rbox(T, .08, .22, .08, .01, 2), red, [.38, -.38, 0], [0, 0, 14 * D]));
  c.add(mk(T, rbox(T, .08, .22, .08, .01, 2), red, [.46, -.38, 0], [0, 0, -14 * D]));
  g.add(c);
  return g;
});
