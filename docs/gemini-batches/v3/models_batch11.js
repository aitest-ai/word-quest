/**
 * W3D 圖庫 3D 模型 - Batch 11（天氣與自然 14 個 + 樂器 6 個，共 20 個）
 *
 * 1.  rain_cloud          | 雨滴雲     | 建築與自然
 * 2.  thunder_cloud       | 閃電雲     | 建築與自然
 * 3.  snowflake           | 雪花       | 建築與自然
 * 4.  tornado             | 龍捲風     | 建築與自然
 * 5.  volcano             | 火山       | 建築與自然
 * 6.  waterfall           | 瀑布       | 建築與自然
 * 7.  island              | 小島       | 建築與自然
 * 8.  maple_tree          | 楓樹       | 建築與自然
 * 9.  bamboo              | 竹子       | 建築與自然
 * 10. lotus               | 荷花       | 建築與自然
 * 11. rose                | 玫瑰花     | 建築與自然
 * 12. four_leaf_clover    | 四葉草     | 建築與自然
 * 13. acorn               | 橡實       | 建築與自然
 * 14. rock                | 石頭       | 建築與自然
 * 15. recorder            | 直笛       | 樂器
 * 16. tambourine          | 鈴鼓       | 樂器
 * 17. triangle_instrument | 三角鐵     | 樂器
 * 18. xylophone           | 木琴       | 樂器
 * 19. snare_drum          | 小鼓       | 樂器
 * 20. trumpet             | 喇叭       | 樂器
 */

// 1. 雨滴雲
W3D.add('rain_cloud', '雨滴雲', '建築與自然', T => {
  const g = new T.Group();
  const cloud = mat(T, '#b0bec5', { roughness: .75 });
  const dark = mat(T, '#90a4ae', { roughness: .78 });
  const rain = mat(T, '#42a5f5', { roughness: .18, metalness: .15 });
  // 底部 6 顆水滴立於地面 y=0 撐起整朵雨雲！
  [[-.44, .18, .12], [0, .14, .2], [.44, .18, .12], [-.22, .42, -.12], [.22, .42, -.12], [0, .48, .08]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), rain, [x, y, z]));
    g.add(mk(T, new T.ConeGeometry(.088, .18, 14), rain, [x, y + .11, z]));
  });
  [[0, 1.06, 0, .48, cloud], [-.46, .94, .02, .38, dark], [.46, .94, -.02, .38, dark], [-.22, 1.24, 0, .34, cloud], [.22, 1.2, 0, .32, cloud]].forEach(([x, y, z, r, m]) => {
    g.add(mk(T, new T.SphereGeometry(r, 22, 16), m, [x, y, z]));
  });
  return g;
});

// 2. 閃電雲
W3D.add('thunder_cloud', '閃電雲', '建築與自然', T => {
  const g = new T.Group();
  const cloud = mat(T, '#546e7a', { roughness: .78 });
  const dark = mat(T, '#37474f', { roughness: .8 });
  const bolt = mat(T, '#ffeb3b', { emissive: '#ffca28', emissiveIntensity: .85, roughness: .2 });
  // 黃色閃電折線尖端貼地 y=0
  g.add(mk(T, rbox(T, .18, .44, .1, .02, 2), bolt, [-.06, .74, .06], [0, 0, -24 * D]));
  g.add(mk(T, rbox(T, .28, .12, .1, .02, 2), bolt, [0, .54, .06]));
  g.add(mk(T, new T.ConeGeometry(.12, .54, 4), bolt, [.02, .27, .06], [180 * D, 45 * D, -14 * D]));
  [[0, 1.18, 0, .48, cloud], [-.46, 1.06, 0, .38, dark], [.46, 1.06, 0, .38, dark], [-.22, 1.36, 0, .34, cloud], [.22, 1.32, 0, .32, cloud]].forEach(([x, y, z, r, m]) => {
    g.add(mk(T, new T.SphereGeometry(r, 22, 16), m, [x, y, z]));
  });
  return g;
});

// 3. 雪花
W3D.add('snowflake', '雪花', '建築與自然', T => {
  const g = new T.Group();
  const ice = mat(T, '#e1f5fe', { roughness: .18, metalness: .15 });
  const blue = mat(T, '#81d4fa', { roughness: .2, metalness: .2 });
  // 直立雪花（底端貼地 y=0）
  const sf = new T.Group();
  sf.position.set(0, .88, 0);
  sf.add(mk(T, new T.CylinderGeometry(.14, .14, .12, 6), blue, [0, 0, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const arm = new T.Group();
    arm.rotation.z = a;
    arm.add(mk(T, capsule(T, .05, 1.48, 10), ice, [0, 0, 0]));
    arm.add(mk(T, capsule(T, .035, .28, 8), blue, [-.12, .52, 0], [0, 0, 45 * D]));
    arm.add(mk(T, capsule(T, .035, .28, 8), blue, [.12, .52, 0], [0, 0, -45 * D]));
    arm.add(mk(T, new T.OctahedronGeometry(.08, 0), ice, [0, .8, 0]));
    sf.add(arm);
  }
  g.add(sf);
  return g;
});

// 4. 龍捲風
W3D.add('tornado', '龍捲風', '建築與自然', T => {
  const g = new T.Group();
  const wind = mat(T, '#b0bec5', { roughness: .65 });
  const dark = mat(T, '#78909c', { roughness: .68 });
  // 多層偏心旋轉漏斗圓環（貼地 y=0）
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const r = .12 + Math.pow(t, 1.35) * .72;
    const ox = Math.sin(i * .9) * .08;
    const oz = Math.cos(i * .9) * .06;
    g.add(mk(T, new T.TorusGeometry(r, .095, 12, 24), i % 2 ? wind : dark, [ox, .1 + i * .18, oz], [90 * D, 0, 0]));
  }
  // 頂部烏雲蓋
  [[-.32, 1.88, 0, .34], [.32, 1.88, 0, .34], [0, 1.94, 0, .38]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 18, 14), dark, [x, y, z]));
  });
  return g;
});

// 5. 火山
W3D.add('volcano', '火山', '建築與自然', T => {
  const g = new T.Group();
  const rock = mat(T, '#5d4037', { roughness: .82, flatShading: true });
  const lava = mat(T, '#ff5722', { emissive: '#ff3d00', emissiveIntensity: .85, roughness: .25 });
  const smoke = mat(T, '#eceff1', { roughness: .85 });
  // 錐形火山體（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.38, 1.12, 1.36, 10), rock, [0, .68, 0]));
  g.add(mk(T, new T.CylinderGeometry(.32, .32, .08, 16), lava, [0, 1.34, 0]));
  // 3 條流下的岩漿
  [0, 110 * D, 230 * D].forEach(ry => {
    g.add(mk(T, tube(T, [[Math.cos(ry) * .32, 1.34, Math.sin(ry) * .32], [Math.cos(ry) * .62, .72, Math.sin(ry) * .62], [Math.cos(ry) * .94, .1, Math.sin(ry) * .94]], .065, 16, 8, false), lava));
  });
  // 噴發煙柱與火山灰球
  [[0, 1.62, 0, .2], [.14, 1.92, .08, .26], [-.12, 2.2, -.06, .3]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), smoke, [x, y, z]));
  });
  return g;
});

// 6. 瀑布
W3D.add('waterfall', '瀑布', '建築與自然', T => {
  const g = new T.Group();
  const rock = mat(T, '#607d8b', { roughness: .78, flatShading: true });
  const water = mat(T, '#4fc3f7', { roughness: .15 });
  const foam = mat(T, '#e1f5fe', { roughness: .3 });
  // 左右山壁與水潭（貼地 y=0）
  g.add(mk(T, rbox(T, 1.68, .18, 1.24, .06, 3), water, [0, .09, .1]));
  g.add(mk(T, rbox(T, .54, 1.48, .92, .06, 3), rock, [-.56, .74, -.18]));
  g.add(mk(T, rbox(T, .54, 1.36, .92, .06, 3), rock, [.56, .68, -.18]));
  // 傾瀉而下的瀑布水流與底部浪花球
  g.add(mk(T, rbox(T, .62, 1.36, .24, .05, 3), water, [0, .74, .06]));
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, new T.SphereGeometry(.14, 14, 10), foam, [-.3 + i * .12, .2, .26 + (i % 2) * .08]));
  }
  return g;
});

// 7. 小島
W3D.add('island', '小島', '建築與自然', T => {
  const g = new T.Group();
  const sea = mat(T, '#29b6f6', { roughness: .18 });
  const sand = mat(T, '#ffe082', { roughness: .82 });
  const trunk = mat(T, '#8d5b34', { roughness: .75 });
  const leaf = mat(T, '#43a047', { roughness: .52 });
  // 迷你海島（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.06, 1.12, .12, 26), sea, [0, .06, 0]));
  g.add(mk(T, new T.SphereGeometry(.76, 24, 16, 0, Math.PI * 2, 0, Math.PI * .5), sand, [0, .1, 0], [0, 0, 0], [1, .45, 1]));
  g.add(mk(T, tube(T, [[0, .38, 0], [.12, .86, 0], [.2, 1.28, 0]], .09, 16, 10, false), trunk));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), leaf, [.2 + Math.cos(a) * .3, 1.32, Math.sin(a) * .3], [Math.sin(a) * 28 * D, -a, -Math.cos(a) * 28 * D], [1.4, .2, .65]));
  }
  return g;
});

// 8. 楓樹
W3D.add('maple_tree', '楓樹', '建築與自然', T => {
  const g = new T.Group();
  const trunk = mat(T, '#6d4c41', { roughness: .78 });
  const r1 = mat(T, '#e53935', { roughness: .65 });
  const r2 = mat(T, '#ff7043', { roughness: .65 });
  const r3 = mat(T, '#ffa726', { roughness: .65 });
  // 樹幹與分枝（貼地 y=0）
  g.add(mk(T, lathe(T, [[.34, 0], [.22, .22], [.16, .88], [.18, 1.2]], 20), trunk));
  // 秋意紅橘黃蓬鬆楓葉樹冠
  [
    [0, 1.66, 0, .54, r1], [-.44, 1.44, .18, .4, r2], [.44, 1.44, .16, .4, r3],
    [0, 1.5, -.4, .42, r2], [-.28, 1.88, -.12, .36, r3], [.28, 1.86, .12, .36, r1]
  ].forEach(([x, y, z, rad, m]) => {
    g.add(mk(T, new T.SphereGeometry(rad, 20, 16), m, [x, y, z]));
  });
  // 地上幾片落葉
  [[-.42, .02, .44, r1], [.36, .02, .48, r2], [.12, .02, .58, r3]].forEach(([x, y, z, m]) => {
    g.add(mk(T, new T.SphereGeometry(.09, 12, 8), m, [x, y, z], [0, 0, 0], [1.2, .2, .9]));
  });
  return g;
});

// 9. 竹子
W3D.add('bamboo', '竹子', '建築與自然', T => {
  const g = new T.Group();
  const b1 = mat(T, '#5cb85c', { roughness: .42 });
  const b2 = mat(T, '#3d9938', { roughness: .45 });
  const leaf = mat(T, '#7ee068', { roughness: .48 });
  // 三根高低錯落竹竿（貼地 y=0）
  [[-.26, 1.9, .06], [.24, 1.6, -.08], [0, 2.2, .12]].forEach(([x, h, z]) => {
    const segs = 4;
    for (let i = 0; i < segs; i++) {
      const sh = h / segs;
      g.add(mk(T, new T.CylinderGeometry(.085, .09, sh - .02, 18), b1, [x, sh * i + sh / 2, z]));
      g.add(mk(T, new T.TorusGeometry(.092, .016, 8, 18), b2, [x, sh * (i + 1), z], [90 * D, 0, 0]));
    }
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.SphereGeometry(.14, 14, 10), leaf, [x + s * .22, h * .78, z], [0, 0, -s * 28 * D], [1.6, .22, .45]));
    });
  });
  return g;
});

// 10. 荷花
W3D.add('lotus', '荷花', '建築與自然', T => {
  const g = new T.Group();
  const pad = mat(T, '#43a047', { roughness: .52 });
  const p1 = mat(T, '#ff8fab', { roughness: .4 });
  const p2 = mat(T, '#ffc2d1', { roughness: .4 });
  const center = mat(T, '#ffd54f', { roughness: .5 });
  // 荷葉底墊（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.82, .82, .06, 26), pad, [0, .03, 0]));
  // 雙層綻放荷花花瓣（12 片）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), p1, [Math.cos(a) * .34, .24, Math.sin(a) * .34], [Math.sin(a) * 48 * D, -a, -Math.cos(a) * 48 * D], [.75, 1.5, .28]));
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + .3;
    g.add(mk(T, new T.SphereGeometry(.17, 16, 12), p2, [Math.cos(a) * .2, .34, Math.sin(a) * .2], [Math.sin(a) * 28 * D, -a, -Math.cos(a) * 28 * D], [.7, 1.45, .28]));
  }
  g.add(mk(T, new T.CylinderGeometry(.16, .12, .16, 18), center, [0, .28, 0]));
  return g;
});

// 11. 玫瑰花
W3D.add('rose', '玫瑰花', '建築與自然', T => {
  const g = new T.Group();
  const stem = mat(T, '#388e3c', { roughness: .52 });
  const leaf = mat(T, '#4caf50', { roughness: .52 });
  const red = mat(T, '#d92638', { roughness: .38 });
  const red2 = mat(T, '#ef5350', { roughness: .4 });
  // 迷你花瓶底座（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.26, 0], [.34, .32], [.18, .62], [.24, .72], [.16, .66], [0, .1]], 24), mat(T, '#e3f2fd', { roughness: .22 })));
  g.add(mk(T, capsule(T, .04, 1.0, 12), stem, [0, 1.06, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), leaf, [s * .22, 1.06, 0], [0, 0, -s * 28 * D], [1.3, .22, .7]));
  });
  // 螺旋重疊玫瑰花瓣
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), red, [0, 1.66, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 16, 12), i % 2 ? red2 : red, [Math.cos(a) * .16, 1.68, Math.sin(a) * .16], [Math.sin(a) * 24 * D, -a, -Math.cos(a) * 24 * D], [.85, 1.25, .35]));
  }
  return g;
});

// 12. 四葉草
W3D.add('four_leaf_clover', '四葉草', '建築與自然', T => {
  const g = new T.Group();
  const g1 = mat(T, '#43a047', { roughness: .48 });
  const g2 = mat(T, '#66bb6a', { roughness: .48 });
  // 微傾立起面向鏡頭（貼地 y=0）
  g.add(mk(T, tube(T, [[0, .02, .12], [0, .44, .06], [0, .92, 0]], .048, 16, 10, false), g1));
  const head = new T.Group();
  head.position.set(0, .94, .04);
  head.rotation.x = -38 * D;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 45 * D;
    head.add(mk(T, new T.SphereGeometry(.24, 18, 14), i % 2 ? g1 : g2, [Math.cos(a) * .28, Math.sin(a) * .28, 0], [0, 0, a], [1.15, 1.15, .3]));
  }
  g.add(head);
  return g;
});

// 13. 橡實
W3D.add('acorn', '橡實', '建築與自然', T => {
  const g = new T.Group();
  const nut = mat(T, '#c88a4b', { roughness: .38 });
  const cap = mat(T, '#6d4c41', { roughness: .75 });
  const bump = mat(T, '#543828', { roughness: .78 });
  // 圓潤橡實（微斜立於 y=0）
  const ac = new T.Group();
  ac.position.set(0, .62, 0);
  ac.rotation.z = -14 * D;
  ac.add(mk(T, lathe(T, [[0, -.58], [.16, -.44], [.44, -.12], [.48, .22], [0, .28]], 26), nut));
  ac.add(mk(T, new T.SphereGeometry(.52, 24, 18, 0, Math.PI * 2, 0, Math.PI * .52), cap, [0, .18, 0], [0, 0, 0], [1, .78, 1]));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ac.add(mk(T, new T.SphereGeometry(.065, 10, 8), bump, [Math.cos(a) * .42, .32, Math.sin(a) * .42]));
  }
  ac.add(mk(T, capsule(T, .055, .26, 12), cap, [0, .66, 0]));
  g.add(ac);
  return g;
});

// 14. 石頭
W3D.add('rock', '石頭', '建築與自然', T => {
  const g = new T.Group();
  const r1 = mat(T, '#8d99ae', { roughness: .82, flatShading: true });
  const r2 = mat(T, '#788490', { roughness: .82, flatShading: true });
  const moss = mat(T, '#66bb6a', { roughness: .75 });
  // 三顆大小錯落的景觀石頭（貼地 y=0）
  g.add(mk(T, new T.DodecahedronGeometry(.64, 1), r1, [0, .44, 0], [0, 0, 0], [1.15, .82, .95]));
  g.add(mk(T, new T.DodecahedronGeometry(.38, 1), r2, [.56, .26, .26], [12 * D, 24 * D, 0], [1.1, .75, .9]));
  g.add(mk(T, new T.DodecahedronGeometry(.28, 1), r2, [-.52, .2, .34], [0, -18 * D, 0], [1.1, .72, .9]));
  g.add(mk(T, new T.SphereGeometry(.26, 14, 10), moss, [-.16, .82, .12], [0, 0, 0], [1.2, .35, .9]));
  return g;
});

// ==================== 樂器（Part 1：6 個） ====================

// 15. 直笛
W3D.add('recorder', '直笛', '樂器', T => {
  const g = new T.Group();
  const body = mat(T, '#fff4dc', { roughness: .32 });
  const ring = mat(T, '#8d5b34', { roughness: .42 });
  const hole = mat(T, '#3e2723', { roughness: .5 });
  // 斜躺在地面上的高音直笛（貼地 y=0，一目了然）
  const r = new T.Group();
  r.position.set(0, .14, 0);
  r.rotation.set(0, 22 * D, 90 * D);
  r.add(mk(T, new T.CylinderGeometry(.11, .095, 1.88, 22), body));
  r.add(mk(T, new T.ConeGeometry(.1, .28, 18), body, [0, 1.06, 0]));
  r.add(mk(T, rbox(T, .08, .12, .05, .01, 2), hole, [0, .78, .1]));
  [.44, -.44].forEach(y => {
    r.add(mk(T, new T.TorusGeometry(.112, .022, 10, 20), ring, [0, y, 0], [90 * D, 0, 0]));
  });
  // 7 個音孔
  for (let i = 0; i < 7; i++) {
    r.add(mk(T, new T.CylinderGeometry(.026, .026, .03, 12), hole, [0, .28 - i * .12, .1], [90 * D, 0, 0]));
  }
  g.add(r);
  return g;
});

// 16. 鈴鼓
W3D.add('tambourine', '鈴鼓', '樂器', T => {
  const g = new T.Group();
  const wood = mat(T, '#d9934c', { roughness: .48 });
  const head = mat(T, '#fff9eb', { roughness: .65 });
  const metal = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  // 直立鈴鼓（貼地 y=0）
  const tb = new T.Group();
  tb.position.set(0, .68, 0);
  tb.rotation.x = -14 * D;
  tb.add(mk(T, new T.CylinderGeometry(.64, .64, .22, 30, 1, true), wood, [0, 0, 0], [90 * D, 0, 0], [1, 1, 1], { side: 2 }));
  tb.add(mk(T, new T.CylinderGeometry(.62, .62, .06, 28), head, [0, 0, .06], [90 * D, 0, 0]));
  tb.add(mk(T, new T.TorusGeometry(.64, .035, 12, 30), wood, [0, 0, .1]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    tb.add(mk(T, new T.CylinderGeometry(.095, .095, .025, 16), metal, [Math.cos(a) * .64, Math.sin(a) * .64, 0], [0, 0, a]));
  }
  g.add(tb);
  return g;
});

// 17. 三角鐵
W3D.add('triangle_instrument', '三角鐵', '樂器', T => {
  const g = new T.Group();
  const metal = mat(T, '#dce4e8', { metalness: .82, roughness: .18 });
  const handle = mat(T, '#ef5350', { roughness: .45 });
  // 小木座支撐著立體三角鐵與敲擊棒（貼地 y=0）
  g.add(mk(T, rbox(T, .84, .08, .44, .03, 3), mat(T, '#8d5b34', { roughness: .6 }), [0, .04, 0]));
  g.add(mk(T, capsule(T, .035, 1.32, 10), metal, [0, .74, -.06]));
  g.add(mk(T, capsule(T, .035, .42, 10), metal, [0, 1.4, .06], [90 * D, 0, 0]));
  // 三角鐵三邊
  g.add(mk(T, capsule(T, .035, .92, 12), metal, [-.26, .84, .18], [0, 0, -28 * D]));
  g.add(mk(T, capsule(T, .035, .92, 12), metal, [.26, .84, .18], [0, 0, 28 * D]));
  g.add(mk(T, capsule(T, .035, .86, 12), metal, [0, .42, .18], [0, 0, 90 * D]));
  // 敲擊金屬棒
  g.add(mk(T, capsule(T, .022, .68, 10), metal, [.46, .1, .16], [0, 0, 82 * D]));
  g.add(mk(T, capsule(T, .042, .18, 10), handle, [.76, .06, .16], [0, 0, 82 * D]));
  return g;
});

// 18. 木琴
W3D.add('xylophone', '木琴', '樂器', T => {
  const g = new T.Group();
  const wood = mat(T, '#c88a4b', { roughness: .55 });
  const cols = ['#ef5350', '#ff9800', '#ffeb3b', '#66bb6a', '#26c6da', '#42a5f5', '#ab47bc'];
  // 梯形木琴架（貼地 y=0）
  g.add(mk(T, rbox(T, 1.64, .18, .86, .04, 3), wood, [0, .09, 0]));
  // 7 片彩虹漸短琴鍵與兩支琴槌
  cols.forEach((c, i) => {
    const x = -.66 + i * .22;
    const len = .94 - i * .065;
    g.add(mk(T, rbox(T, .17, .07, len, .02, 2), mat(T, c, { roughness: .32 }), [x, .22, 0]));
  });
  [-.24, .24].forEach(x => {
    g.add(mk(T, capsule(T, .02, .72, 8), wood, [x, .28, .24], [82 * D, 0, x * .4]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), mat(T, '#ff7043', { roughness: .4 }), [x, .32, -.12]));
  });
  return g;
});

// 19. 小鼓
W3D.add('snare_drum', '小鼓', '樂器', T => {
  const g = new T.Group();
  const body = mat(T, '#e53935', { roughness: .35 });
  const head = mat(T, '#fffdf5', { roughness: .65 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const wood = mat(T, '#deb072', { roughness: .52 });
  // 鼓體、金屬上下框與 8 根拉桿（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.68, .68, .64, 30), body, [0, .36, 0]));
  g.add(mk(T, new T.CylinderGeometry(.66, .66, .66, 30), head, [0, .36, 0]));
  [.04, .68].forEach(y => {
    g.add(mk(T, new T.TorusGeometry(.69, .04, 12, 30), metal, [0, y, 0], [90 * D, 0, 0]));
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, capsule(T, .022, .62, 8), metal, [Math.cos(a) * .7, .36, Math.sin(a) * .7]));
  }
  // 兩支交叉木鼓棒在鼓面上
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .024, .92, 10), wood, [s * .14, .72, .12], [90 * D, 0, s * 28 * D]));
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), wood, [-s * .06, .72, -.3]));
  });
  return g;
});

// 20. 喇叭
W3D.add('trumpet', '喇叭', '樂器', T => {
  const g = new T.Group();
  const gold = mat(T, '#ffd24d', { metalness: .82, roughness: .18 });
  const silver = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  // 小號直立斜靠於地面（貼地 y=0）
  const t = new T.Group();
  t.position.set(0, .34, 0);
  t.rotation.set(0, 18 * D, 0);
  t.add(mk(T, capsule(T, .042, 1.12, 14), gold, [0, 0, 0], [90 * D, 0, 0]));
  t.add(mk(T, lathe(T, [[.042, 0], [.055, .24], [.14, .42], [.28, .54]], 24), gold, [0, 0, .42], [90 * D, 0, 0]));
  t.add(mk(T, capsule(T, .048, .18, 12), silver, [0, 0, -.64], [90 * D, 0, 0]));
  t.add(mk(T, new T.TorusGeometry(.16, .036, 12, 22), gold, [0, -.12, -.1], [0, 90 * D, 0]));
  [-.1, 0, .1].forEach(z => {
    t.add(mk(T, capsule(T, .032, .24, 12), gold, [0, .14, z]));
    t.add(mk(T, new T.CylinderGeometry(.04, .04, .04, 14), silver, [0, .28, z]));
  });
  g.add(t);
  return g;
});
