/**
 * W3D 圖庫 3D 模型 - Batch 9（海洋 + 人物，共 20 個）
 *
 * 1.  dolphin        | 海豚       | 海洋
 * 2.  sea_turtle     | 海龜       | 海洋
 * 3.  shark          | 鯊魚       | 海洋
 * 4.  starfish       | 海星       | 海洋
 * 5.  clownfish      | 小丑魚     | 海洋
 * 6.  jellyfish      | 水母       | 海洋
 * 7.  seahorse       | 海馬       | 海洋
 * 8.  seashell       | 貝殼       | 海洋
 * 9.  coral          | 珊瑚       | 海洋
 * 10. anglerfish     | 燈籠魚     | 海洋
 * 11. teacher        | 老師       | 人物
 * 12. doctor         | 醫生       | 人物
 * 13. nurse          | 護理師     | 人物
 * 14. police_officer | 警察       | 人物
 * 15. firefighter    | 消防員     | 人物
 * 16. chef           | 廚師       | 人物
 * 17. scientist      | 科學家     | 人物
 * 18. farmer         | 農夫       | 人物
 * 19. mail_carrier   | 郵差       | 人物
 * 20. athlete        | 運動員     | 人物
 */

// 1. 海豚
W3D.add('dolphin', '海豚', '海洋', T => {
  const g = new T.Group();
  const blue = mat(T, '#3ca0e8', { roughness: .28 });
  const belly = mat(T, '#eef8ff', { roughness: .32 });
  const water = mat(T, '#9ce2ff', { roughness: .15 });
  const dark = mat(T, '#16202e', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 跳躍海豚（底部小水花貼地 y=0）
  [[-.36, .08, .24], [.36, .08, -.2], [0, .06, .48]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), water, [x, y, z], [0, 0, 0], [1.3, .38, 1.1]));
  });
  const d = new T.Group();
  d.position.set(0, .74, 0);
  d.rotation.x = 18 * D;
  d.add(mk(T, tube(T, [[0, -.26, -.96], [0, .14, -.32], [0, .16, .34], [0, -.12, .86]], .3, 24, 18, false), blue));
  d.add(mk(T, new T.SphereGeometry(.28, 22, 16), belly, [0, -.04, .22], [0, 0, 0], [.9, .78, 1.8]));
  // 尖圓吻部與彎曲背鰭
  d.add(mk(T, capsule(T, .11, .34, 14), blue, [0, -.16, 1.04], [78 * D, 0, 0]));
  d.add(mk(T, new T.SphereGeometry(.22, 18, 14), blue, [0, .48, -.02], [-28 * D, 0, 0], [.22, 1.2, .75]));
  [-1, 1].forEach(s => {
    d.add(mk(T, new T.SphereGeometry(.22, 18, 14), blue, [s * .32, -.08, .22], [0, -s * 24 * D, -s * 26 * D], [1.1, .2, .65]));
    d.add(mk(T, new T.SphereGeometry(.22, 18, 14), blue, [s * .22, -.28, -1.04], [12 * D, s * 22 * D, 0], [1.1, .2, .65]));
    d.add(mk(T, new T.SphereGeometry(.058, 14, 12), white, [s * .22, .06, .74]));
    d.add(mk(T, new T.SphereGeometry(.038, 12, 10), dark, [s * .24, .06, .78]));
  });
  g.add(d);
  return g;
});

// 2. 海龜
W3D.add('sea_turtle', '海龜', '海洋', T => {
  const g = new T.Group();
  const shell = mat(T, '#247558', { roughness: .42 });
  const patch = mat(T, '#42a37a', { roughness: .45 });
  const skin = mat(T, '#62c48c', { roughness: .48 });
  const belly = mat(T, '#e6f5c8', { roughness: .52 });
  const dark = mat(T, '#18241c', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 流線海龜龜殼（前胸貼地微抬，游泳姿態立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.7, .64, .12, 26), belly, [0, .18, 0], [0, 0, 0], [1, 1, 1.26]));
  g.add(mk(T, new T.SphereGeometry(.72, 26, 18, 0, Math.PI * 2, 0, Math.PI * .52), shell, [0, .24, 0], [0, 0, 0], [1, .7, 1.26]));
  g.add(mk(T, new T.CylinderGeometry(.24, .28, .08, 6), patch, [0, .74, 0]));
  [[0, .44], [0, -.44], [.4, .22], [-.4, .22], [.4, -.22], [-.4, -.22]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.16, .2, .06, 6), patch, [x, .54, z], [z * .65, 0, -x * .8]));
  });
  // 大片流線划水前鰭與小後鰭
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.38, 18, 14), skin, [s * .84, .24, .34], [0, -s * 28 * D, -s * 12 * D], [1.45, .18, .65]));
    g.add(mk(T, new T.SphereGeometry(.22, 16, 12), skin, [s * .54, .16, -.74], [0, s * 28 * D, 0], [1.1, .16, .65]));
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), white, [s * .14, .46, 1.2]));
    g.add(mk(T, new T.SphereGeometry(.042, 14, 10), dark, [s * .15, .46, 1.24]));
  });
  // 圓頭與龜頸
  g.add(mk(T, capsule(T, .12, .26, 14), skin, [0, .3, .88], [72 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.24, 22, 16), skin, [0, .4, 1.08], [0, 0, 0], [.95, .85, 1.15]));
  return g;
});

// 3. 鯊魚
W3D.add('shark', '鯊魚', '海洋', T => {
  const g = new T.Group();
  const gray = mat(T, '#5b7c99', { roughness: .35 });
  const belly = mat(T, '#f0f5f9', { roughness: .4 });
  const dark = mat(T, '#182028', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤流線鯊魚（腹鰭貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.46, 26, 20), gray, [0, .54, .08], [0, 0, 0], [.92, .86, 1.95]));
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), belly, [0, .36, .12], [0, 0, 0], [.86, .58, 1.85]));
  // 尖背鰭、側胸鰭與彎月尾鰭
  g.add(mk(T, new T.SphereGeometry(.26, 18, 14), gray, [0, 1.02, .06], [-24 * D, 0, 0], [.18, 1.45, .85]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 18, 14), gray, [s * .48, .34, .22], [0, -s * 24 * D, -s * 24 * D], [1.3, .16, .65]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 12), white, [s * .28, .6, .68]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), dark, [s * .31, .6, .72]));
    // 鰓裂（3 條）
    [.36, .42, .48].forEach(z => {
      g.add(mk(T, capsule(T, .012, .16, 6), mat(T, '#37474f', { roughness: .5 }), [s * .38, .5, z]));
    });
  });
  // 上下尾鰭
  g.add(mk(T, new T.ConeGeometry(.24, .54, 16), gray, [0, .72, -1.04], [-58 * D, 0, 0], [.22, 1, 1]));
  g.add(mk(T, new T.ConeGeometry(.2, .42, 16), gray, [0, .36, -1.0], [-122 * D, 0, 0], [.22, 1, 1]));
  // 可愛小尖牙微笑（朝 +z）
  [-.14, -.07, 0, .07, .14].forEach(x => {
    g.add(mk(T, new T.ConeGeometry(.028, .08, 10), white, [x, .4, .92 - Math.abs(x) * .2], [180 * D, 0, 0]));
  });
  return g;
});

// 4. 海星
W3D.add('starfish', '海星', '海洋', T => {
  const g = new T.Group();
  const coral = mat(T, '#ff7342', { roughness: .52 });
  const bump = mat(T, '#ffb347', { roughness: .48 });
  const dark = mat(T, '#241a16', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 微傾立起讓可愛臉部朝 +z 綻放（貼地 y=0）
  const st = new T.Group();
  st.position.set(0, .74, 0);
  st.rotation.x = -18 * D;
  st.add(mk(T, new T.SphereGeometry(.38, 22, 18), coral, [0, 0, 0], [0, 0, 0], [1, 1, .56]));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 90 * D;
    st.add(mk(T, capsule(T, .16, .66, 16), coral, [Math.cos(a) * .46, Math.sin(a) * .46, 0], [0, 0, a - 90 * D], [1, 1, .65]));
    [.36, .58, .76].forEach((d, idx) => {
      st.add(mk(T, new T.SphereGeometry(.055 - idx * .01, 12, 10), bump, [Math.cos(a) * d, Math.sin(a) * d, .14 - idx * .02]));
    });
  }
  [-1, 1].forEach(s => {
    st.add(mk(T, new T.SphereGeometry(.075, 16, 12), white, [s * .14, .06, .19]));
    st.add(mk(T, new T.SphereGeometry(.048, 14, 10), dark, [s * .14, .06, .23]));
    st.add(mk(T, new T.SphereGeometry(.018, 10, 8), white, [s * .125, .08, .265]));
  });
  st.add(mk(T, tube(T, [[-.08, -.08, .2], [0, -.12, .22], [.08, -.08, .2]], .016, 10, 8, false), dark));
  g.add(st);
  return g;
});

// 5. 小丑魚
W3D.add('clownfish', '小丑魚', '海洋', T => {
  const g = new T.Group();
  const orange = mat(T, '#ff6d1f', { roughness: .35 });
  const white = mat(T, '#ffffff', { roughness: .35 });
  const black = mat(T, '#1f1d1b', { roughness: .4 });
  // 圓潤小丑魚（腹鰭貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.46, 26, 20), orange, [0, .54, .06], [0, 0, 0], [.76, .92, 1.38]));
  // 三道招牌白條紋（帶細黑邊）
  [.28, -.06, -.38].forEach((z, i) => {
    const r = i === 1 ? .44 : .36;
    g.add(mk(T, new T.TorusGeometry(r, .048, 12, 26), white, [0, .54, z], [0, 0, 0], [.76, .92, 1]));
    g.add(mk(T, new T.TorusGeometry(r + .01, .016, 8, 24), black, [0, .54, z + .035], [0, 0, 0], [.76, .92, 1]));
  });
  // 背鰭、尾鰭、側鰭與可愛大眼
  g.add(mk(T, new T.SphereGeometry(.22, 18, 14), orange, [0, .98, -.04], [-18 * D, 0, 0], [.18, .9, 1.2]));
  g.add(mk(T, new T.SphereGeometry(.28, 18, 14), orange, [0, .54, -.72], [0, 0, 0], [.2, 1.15, .85]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), orange, [s * .34, .42, .12], [0, -s * 24 * D, -s * 26 * D], [1.1, .2, .75]));
    g.add(mk(T, new T.SphereGeometry(.12, 12, 10), orange, [s * .12, .12, -.02], [0, 0, -s * 18 * D], [.25, 1, .9]));
    g.add(mk(T, new T.SphereGeometry(.082, 16, 12), white, [s * .24, .64, .46]));
    g.add(mk(T, new T.SphereGeometry(.052, 14, 10), black, [s * .26, .64, .52]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .24, .66, .56]));
  });
  return g;
});

// 6. 水母
W3D.add('jellyfish', '水母', '海洋', T => {
  const g = new T.Group();
  const cap = mat(T, '#ff85c0', { transparent: true, opacity: .82, roughness: .22 });
  const spot = mat(T, '#ffd6eb', { roughness: .35 });
  const tent = mat(T, '#ffadd6', { roughness: .35 });
  const dark = mat(T, '#241a20', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 半透明果凍傘蓋與裙邊（觸手貼地 y=0 撐起水母）
  g.add(mk(T, new T.SphereGeometry(.62, 28, 20, 0, Math.PI * 2, 0, Math.PI * .56), cap, [0, 1.06, 0], [0, 0, 0], [1, .86, 1]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 14, 12), cap, [Math.cos(a) * .54, .98, Math.sin(a) * .54], [0, 0, 0], [1, .6, 1]));
    // 8 條波浪垂落觸手（貼地 y=0）
    g.add(mk(T, tube(T, [
      [Math.cos(a) * .36, .98, Math.sin(a) * .36],
      [Math.cos(a) * .48, .54, Math.sin(a) * .48],
      [Math.cos(a) * .34, .06, Math.sin(a) * .34]
    ], .048, 16, 10, false), tent));
  }
  // 中央 2 條粗口腕 + 傘頂亮點 + 可愛微笑
  [[-.12, .12], [.12, -.12]].forEach(([x, z]) => {
    g.add(mk(T, tube(T, [[x, .98, z], [x * 1.6, .5, z * 1.6], [x, .05, z]], .075, 16, 10, false), cap));
  });
  [[.24, 1.38, .28, .08], [-.28, 1.32, .24, .065], [0, 1.48, -.22, .07]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 10), spot, [x, y, z]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), dark, [s * .18, 1.18, .54]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .165, 1.2, .595]));
  });
  return g;
});

// 7. 海馬
W3D.add('seahorse', '海馬', '海洋', T => {
  const g = new T.Group();
  const body = mat(T, '#ff9800', { roughness: .42 });
  const belly = mat(T, '#ffe082', { roughness: .48 });
  const fin = mat(T, '#ffca28', { roughness: .35 });
  const dark = mat(T, '#241a12', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // S 型捲曲海馬身體 + 螺旋尾巴（尾圈貼地 y=0）
  g.add(mk(T, tube(T, [
    [0, 1.36, .18], [0, 1.06, .04], [0, .74, .18], [0, .42, .02], [0, .14, -.16], [0, .12, .12], [0, .28, .22]
  ], .18, 28, 16, false), body));
  // 圓滾肚皮與 5 道腹環
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), belly, [0, .78, .22], [0, 0, 0], [.85, 1.3, .75]));
  [.96, .82, .68, .54].forEach((y, i) => {
    g.add(mk(T, new T.TorusGeometry(.22 - i * .015, .02, 8, 18), body, [0, y, .18], [90 * D, 0, 0]));
  });
  // 頭部、管狀小嘴、頭冠、背鰭與眼
  g.add(mk(T, new T.SphereGeometry(.26, 22, 18), body, [0, 1.46, .22]));
  g.add(mk(T, capsule(T, .075, .34, 14), body, [0, 1.4, .52], [86 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.075, .022, 10, 16), fin, [0, 1.4, .69]));
  for (let i = 0; i < 4; i++) {
    g.add(mk(T, new T.ConeGeometry(.06, .16, 12), fin, [0, 1.7 - i * .08, .12 - i * .12], [-25 * D - i * 16 * D, 0, 0]));
  }
  g.add(mk(T, new T.SphereGeometry(.18, 16, 12), fin, [0, .78, -.16], [0, 0, 0], [.18, 1.2, .85]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), white, [s * .18, 1.52, .34]));
    g.add(mk(T, new T.SphereGeometry(.042, 12, 10), dark, [s * .2, 1.52, .38]));
  });
  return g;
});

// 8. 貝殼
W3D.add('seashell', '貝殼', '海洋', T => {
  const g = new T.Group();
  const shell1 = mat(T, '#ffb3c6', { roughness: .35 });
  const shell2 = mat(T, '#ff8fab', { roughness: .38 });
  const pearl = mat(T, '#fff9fa', { roughness: .12, metalness: .25 });
  // 微張的立體扇貝殼（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.72, 26, 18), shell1, [0, .14, 0], [0, 0, 0], [1.12, .22, 1]));
  g.add(mk(T, new T.SphereGeometry(.72, 26, 18), shell1, [0, .58, -.46], [-56 * D, 0, 0], [1.12, .22, 1]));
  // 貝殼扇形肋條（7 條）
  for (let i = -3; i <= 3; i++) {
    const a = i * 18 * D;
    g.add(mk(T, capsule(T, .048, 1.0, 10), shell2, [Math.sin(a) * .3, .62, -.42 + Math.cos(a) * .04], [34 * D, a, 0]));
    g.add(mk(T, capsule(T, .042, .95, 10), shell2, [Math.sin(a) * .28, .12, .1], [90 * D, a, 0]));
  }
  // 中央發亮大珍珠
  g.add(mk(T, new T.SphereGeometry(.26, 26, 20), pearl, [0, .38, .08]));
  g.add(mk(T, new T.SphereGeometry(.06, 12, 10), mat(T, '#ffffff', { emissive: '#ffffff', emissiveIntensity: .4 }), [-.08, .48, .28]));
  return g;
});

// 9. 珊瑚
W3D.add('coral', '珊瑚', '海洋', T => {
  const g = new T.Group();
  const c1 = mat(T, '#ff6b6b', { roughness: .52 });
  const c2 = mat(T, '#ff8e72', { roughness: .52 });
  const c3 = mat(T, '#ffd166', { roughness: .48 });
  const rock = mat(T, '#8d99ae', { roughness: .8, flatShading: true });
  // 海底礁石基座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .72, .24, 9), rock, [0, .12, 0]));
  // 主幹與分岔鹿角珊瑚枝（圓潤球端）
  const branches = [
    [[0, .2, 0], [0, .76, 0], [-.28, 1.24, .1], [-.44, 1.58, .14]],
    [[0, .72, 0], [.32, 1.18, -.08], [.48, 1.52, -.12]],
    [[0, .54, 0], [0, .96, .34], [.08, 1.34, .48]],
    [[-.22, 1.12, .08], [-.06, 1.56, -.04]],
    [[.24, 1.06, -.06], [.18, 1.44, .22]]
  ];
  branches.forEach((pts, idx) => {
    const m = idx % 2 === 0 ? c1 : c2;
    g.add(mk(T, tube(T, pts, .09 - idx * .008, 18, 12, false), m));
    const end = pts[pts.length - 1];
    g.add(mk(T, new T.SphereGeometry(.1 - idx * .008, 16, 12), m, end));
  });
  // 旁邊黃色海綿小珊瑚管
  [[-.34, .34, .28, .38], [-.46, .28, .16, .28], [.36, .32, .24, .34]].forEach(([x, y, z, h]) => {
    g.add(mk(T, capsule(T, .085, h, 14), c3, [x, y, z]));
    g.add(mk(T, new T.TorusGeometry(.06, .022, 8, 16), mat(T, '#e09f1f', { roughness: .5 }), [x, y + h / 2 + .06, z], [90 * D, 0, 0]));
  });
  return g;
});

// 10. 燈籠魚
W3D.add('anglerfish', '燈籠魚', '海洋', T => {
  const g = new T.Group();
  const body = mat(T, '#3a4a8c', { roughness: .42 });
  const fin = mat(T, '#6278c9', { roughness: .45 });
  const glow = mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .95, roughness: .15 });
  const white = mat(T, '#ffffff', { roughness: .18 });
  const eyeB = mat(T, '#15192e', { roughness: .1 });
  // 圓滾滾深海魚身（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), body, [0, .58, 0], [0, 0, 0], [.96, .94, 1.15]));
  // 頭頂彎曲釣竿與發亮小燈籠！
  g.add(mk(T, tube(T, [[0, 1.02, .22], [0, 1.38, .48], [0, 1.24, .84], [0, 1.04, .92]], .03, 20, 10, false), fin));
  g.add(mk(T, new T.SphereGeometry(.13, 18, 14), glow, [0, .96, .92]));
  // 背鰭、尾鰭、側鰭、大眼與可愛小尖牙
  g.add(mk(T, new T.SphereGeometry(.2, 16, 12), fin, [0, 1.06, -.22], [-28 * D, 0, 0], [.2, .9, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.26, 18, 14), fin, [0, .58, -.78], [0, 0, 0], [.2, 1.1, .8]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), fin, [s * .54, .46, .06], [0, 0, -s * 24 * D], [1.1, .2, .7]));
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), white, [s * .32, .74, .44]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), eyeB, [s * .35, .74, .5]));
  });
  // 下顎與一排可愛尖牙
  g.add(mk(T, new T.TorusGeometry(.26, .055, 10, 20, Math.PI), body, [0, .42, .48], [90 * D, 0, 180 * D]));
  [-.16, -.08, 0, .08, .16].forEach(x => {
    g.add(mk(T, new T.ConeGeometry(.03, .1, 10), white, [x, .48, .66 - Math.abs(x) * .25]));
  });
  return g;
});

// ==================== 人物系列（頭身比約 1:3，四肢飽滿有份量，腳踩地面） ====================

// 11. 老師
W3D.add('teacher', '老師', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const hair = mat(T, '#3d2b22', { roughness: .75 });
  const shirt = mat(T, '#ffffff', { roughness: .65 });
  const vest = mat(T, '#2e7d32', { roughness: .72 });
  const pants = mat(T, '#37474f', { roughness: .72 });
  const shoe = mat(T, '#4e342e', { roughness: .5 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  // 雙鞋與雙腿（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), shoe, [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), pants, [s * .14, .36, 0]));
  });
  // 軀幹（襯衫 + 綠背心 + 紅領帶）
  g.add(mk(T, rbox(T, .54, .68, .32, .1, 4), vest, [0, .94, 0]));
  g.add(mk(T, rbox(T, .22, .34, .34, .04, 2), shirt, [0, 1.1, 0]));
  g.add(mk(T, new T.ConeGeometry(.055, .28, 10), mat(T, '#e53935', { roughness: .5 }), [0, 1.0, .18], [180 * D, 0, 0], [1, 1, .3]));
  // 雙臂（右手拿教鞭、左手抱課本）
  g.add(mk(T, capsule(T, .085, .42, 14), shirt, [-.36, .96, .04], [18 * D, 0, 14 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [-.42, .72, .12]));
  g.add(mk(T, rbox(T, .28, .36, .08, .02, 2), mat(T, '#1e88e5', { roughness: .45 }), [-.44, .76, .2], [0, 20 * D, 0]));
  g.add(mk(T, capsule(T, .085, .42, 14), shirt, [.38, 1.02, .12], [-42 * D, 0, -18 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [.46, 1.16, .28]));
  g.add(mk(T, capsule(T, .016, .58, 8), mat(T, '#d7a86e', { roughness: .5 }), [.48, 1.38, .44], [38 * D, 0, -12 * D]));
  // 頸部、頭（頭身比 ~1:3）、眼鏡與髮型
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.29, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.SphereGeometry(.31, 24, 18, 0, Math.PI * 2, 0, Math.PI * .58), hair, [0, 1.62, -.02], [-18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), dark, [s * .1, 1.6, .27]));
    g.add(mk(T, new T.TorusGeometry(.068, .012, 8, 18), mat(T, '#37474f', { metalness: .6 }), [s * .1, 1.6, .29]));
  });
  g.add(mk(T, rbox(T, .08, .016, .02, .005, 2), mat(T, '#37474f', { metalness: .6 }), [0, 1.61, .295]));
  return g;
});

// 12. 醫生
W3D.add('doctor', '醫生', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const coat = mat(T, '#ffffff', { roughness: .65 });
  const shirt = mat(T, '#4fc3f7', { roughness: .7 });
  const pants = mat(T, '#2c3a47', { roughness: .72 });
  const hair = mat(T, '#2c2420', { roughness: .75 });
  const metal = mat(T, '#cfd8dc', { metalness: .75, roughness: .2 });
  // 雙鞋與長褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), mat(T, '#212121', { roughness: .4 }), [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), pants, [s * .14, .36, 0]));
  });
  // 白袍軀幹與內搭藍衣
  g.add(mk(T, rbox(T, .56, .74, .34, .1, 4), coat, [0, .92, 0]));
  g.add(mk(T, rbox(T, .2, .36, .35, .03, 2), shirt, [0, 1.08, 0]));
  // 聽診器掛在脖子與胸前
  g.add(mk(T, tube(T, [[-.14, 1.32, .06], [-.16, 1.06, .18], [0, .92, .2], [.16, 1.06, .18], [.14, 1.32, .06]], .024, 18, 8, false), mat(T, '#263238', { roughness: .6 })));
  g.add(mk(T, new T.CylinderGeometry(.055, .055, .03, 16), metal, [0, .88, .2], [90 * D, 0, 0]));
  // 雙臂與小藥箱
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .085, .42, 14), coat, [s * .36, .96, 0], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [s * .42, .68, 0]));
  });
  // 頭、額鏡與頭髮
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.29, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.SphereGeometry(.31, 24, 18, 0, Math.PI * 2, 0, Math.PI * .56), hair, [0, 1.62, -.02], [-18 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.302, .018, 8, 24), mat(T, '#37474f', { roughness: .5 }), [0, 1.68, .02], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.075, .075, .03, 18), metal, [0, 1.72, .31], [90 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .27]));
  });
  return g;
});

// 13. 護理師
W3D.add('nurse', '護理師', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const pink = mat(T, '#ffacc2', { roughness: .68 });
  const white = mat(T, '#ffffff', { roughness: .65 });
  const hair = mat(T, '#5d4037', { roughness: .75 });
  const red = mat(T, '#e53935', { roughness: .4 });
  // 雙白鞋與雙腿（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .17, .11, .26, .05, 3), white, [s * .13, .055, .04]));
    g.add(mk(T, capsule(T, .085, .42, 14), white, [s * .13, .35, 0]));
  });
  // 粉紅護理服與口袋小筆
  g.add(mk(T, rbox(T, .5, .68, .3, .1, 4), pink, [0, .92, 0]));
  g.add(mk(T, rbox(T, .16, .16, .03, .02, 2), white, [.12, .94, .16]));
  // 雙臂與病歷夾
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .08, .4, 14), pink, [s * .34, .95, .04], [14 * D, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 12), skin, [s * .39, .7, .1]));
  });
  g.add(mk(T, rbox(T, .26, .34, .04, .02, 2), mat(T, '#42a5f5', { roughness: .4 }), [.4, .76, .22], [0, -18 * D, 0]));
  // 頭、髮髻與標誌性護理師帽（帶紅十字）
  g.add(mk(T, capsule(T, .075, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18, 0, Math.PI * 2, 0, Math.PI * .6), hair, [0, 1.62, -.02], [-20 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), hair, [0, 1.66, -.3]));
  g.add(mk(T, rbox(T, .34, .14, .12, .03, 2), white, [0, 1.9, .06], [10 * D, 0, 0]));
  g.add(mk(T, rbox(T, .09, .03, .03, .01, 2), red, [0, 1.9, .13]));
  g.add(mk(T, rbox(T, .03, .09, .03, .01, 2), red, [0, 1.9, .13]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .26]));
    g.add(mk(T, new T.SphereGeometry(.048, 12, 10), mat(T, '#ff8a9e', { roughness: .5 }), [s * .16, 1.5, .24], [0, 0, 0], [1.1, .65, .4]));
  });
  return g;
});

// 14. 警察
W3D.add('police_officer', '警察', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const navy = mat(T, '#1e3a8a', { roughness: .65 });
  const dark = mat(T, '#1c2536', { roughness: .68 });
  const gold = mat(T, '#ffd24d', { metalness: .75, roughness: .22 });
  // 雙鞋與警褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), mat(T, '#18181b', { roughness: .38 }), [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), dark, [s * .14, .36, 0]));
  });
  // 警察制服、腰帶與金警徽
  g.add(mk(T, rbox(T, .54, .68, .32, .1, 4), navy, [0, .94, 0]));
  g.add(mk(T, rbox(T, .56, .09, .34, .03, 2), mat(T, '#18181b', { roughness: .45 }), [0, .66, 0]));
  g.add(mk(T, rbox(T, .12, .1, .05, .02, 2), gold, [0, .66, .18]));
  g.add(mk(T, new T.OctahedronGeometry(.065, 0), gold, [.14, 1.06, .17], [0, 0, 0], [1, 1, .35]));
  // 雙臂（敬禮姿勢！）
  g.add(mk(T, capsule(T, .085, .42, 14), navy, [-.36, .96, 0], [0, 0, 14 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [-.42, .68, 0]));
  g.add(mk(T, capsule(T, .085, .38, 14), navy, [.36, 1.16, .08], [-45 * D, 0, -56 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [.26, 1.62, .24]));
  // 頭、大盤警帽與帽徽
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.CylinderGeometry(.32, .26, .16, 24), navy, [0, 1.84, 0]));
  g.add(mk(T, rbox(T, .34, .04, .18, .02, 2), mat(T, '#18181b', { roughness: .3 }), [0, 1.74, .22], [12 * D, 0, 0]));
  g.add(mk(T, new T.OctahedronGeometry(.06, 0), gold, [0, 1.84, .29], [0, 0, 0], [1, 1, .35]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .26]));
  });
  return g;
});

// 15. 消防員
W3D.add('firefighter', '消防員', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const suit = mat(T, '#d93626', { roughness: .55 });
  const stripe = mat(T, '#ffe066', { roughness: .35, emissive: '#ffca28', emissiveIntensity: .2 });
  const helm = mat(T, '#ffca28', { roughness: .28 });
  const boot = mat(T, '#212529', { roughness: .6 });
  // 防護靴與雙腿（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .2, .14, .3, .05, 3), boot, [s * .14, .07, .04]));
    g.add(mk(T, capsule(T, .1, .42, 14), suit, [s * .14, .38, 0]));
    g.add(mk(T, new T.TorusGeometry(.102, .02, 8, 18), stripe, [s * .14, .3, 0], [90 * D, 0, 0]));
  });
  // 消防衣與反光黃條
  g.add(mk(T, rbox(T, .56, .7, .34, .1, 4), suit, [0, .94, 0]));
  g.add(mk(T, rbox(T, .58, .09, .36, .02, 2), stripe, [0, .74, 0]));
  g.add(mk(T, rbox(T, .58, .09, .36, .02, 2), stripe, [0, 1.04, 0]));
  // 雙臂與消防水帶噴嘴
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .088, .42, 14), suit, [s * .37, .96, .04], [12 * D, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), boot, [s * .43, .68, .1]));
  });
  g.add(mk(T, capsule(T, .036, .34, 12), mat(T, '#90a4ae', { metalness: .72 }), [.44, .78, .28], [82 * D, 0, 0]));
  // 頭與消防頭盔 + 護目鏡
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18, 0, Math.PI * 2, 0, Math.PI * .55), helm, [0, 1.66, 0]));
  g.add(mk(T, new T.CylinderGeometry(.36, .38, .05, 24), helm, [0, 1.66, -.04]));
  g.add(mk(T, rbox(T, .14, .14, .05, .02, 2), suit, [0, 1.8, .28]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .26]));
  });
  return g;
});

// 16. 廚師
W3D.add('chef', '廚師', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const white = mat(T, '#ffffff', { roughness: .65 });
  const pants = mat(T, '#37474f', { roughness: .72 });
  const red = mat(T, '#ef5350', { roughness: .55 });
  const wood = mat(T, '#c88a4b', { roughness: .55 });
  // 雙鞋與長褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), mat(T, '#212121', { roughness: .4 }), [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), pants, [s * .14, .36, 0]));
  });
  // 白色雙排扣廚師服與紅領巾
  g.add(mk(T, rbox(T, .56, .68, .34, .1, 4), white, [0, .94, 0]));
  g.add(mk(T, new T.TorusGeometry(.16, .045, 10, 20), red, [0, 1.24, .02], [90 * D, 0, 0]));
  [.86, 1.0, 1.14].forEach(y => {
    [-.08, .08].forEach(x => {
      g.add(mk(T, new T.SphereGeometry(.024, 10, 8), pants, [x, y, .175]));
    });
  });
  // 雙臂與木湯匙
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .085, .42, 14), white, [s * .37, .96, .04], [14 * D, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [s * .43, .7, .1]));
  });
  g.add(mk(T, capsule(T, .018, .44, 8), wood, [.44, .92, .16], [12 * D, 0, -18 * D]));
  g.add(mk(T, new T.SphereGeometry(.075, 14, 10), wood, [.52, 1.14, .2], [0, 0, 0], [1, 1.2, .35]));
  // 頭、招牌八字鬍與高高的膨鬆廚師帽！
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.6, .26]));
    g.add(mk(T, capsule(T, .028, .08, 8), mat(T, '#5d4037', { roughness: .7 }), [s * .06, 1.5, .28], [0, 0, s * 68 * D]));
  });
  g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 22), white, [0, 1.84, 0]));
  g.add(mk(T, new T.SphereGeometry(.34, 22, 16), white, [0, 2.04, 0], [0, 0, 0], [1.05, .82, 1.05]));
  return g;
});

// 17. 科學家
W3D.add('scientist', '科學家', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const coat = mat(T, '#ffffff', { roughness: .65 });
  const pants = mat(T, '#455a64', { roughness: .72 });
  const hair = mat(T, '#cfd8dc', { roughness: .82 });
  const goggle = mat(T, '#4fc3f7', { roughness: .1, metalness: .25 });
  const liq = mat(T, '#00e676', { emissive: '#00c853', emissiveIntensity: .5 });
  // 雙鞋與長褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), mat(T, '#37474f', { roughness: .5 }), [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), pants, [s * .14, .36, 0]));
  });
  // 白實驗衣與紫領結
  g.add(mk(T, rbox(T, .54, .74, .32, .1, 4), coat, [0, .92, 0]));
  g.add(mk(T, new T.ConeGeometry(.07, .12, 10), mat(T, '#ab47bc', { roughness: .5 }), [-.07, 1.24, .16], [0, 0, -90 * D]));
  g.add(mk(T, new T.ConeGeometry(.07, .12, 10), mat(T, '#ab47bc', { roughness: .5 }), [.07, 1.24, .16], [0, 0, 90 * D]));
  // 雙臂與手中發亮綠色試管！
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .085, .42, 14), coat, [s * .36, .98, .06], [-24 * D, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [s * .42, .78, .2]));
  });
  g.add(mk(T, capsule(T, .042, .24, 12), liq, [.44, .92, .24]));
  // 頭、蓬鬆白髮與大護目鏡
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  [[-.22, 1.76, -.04], [.22, 1.76, -.04], [0, 1.84, -.08], [-.26, 1.6, -.08], [.26, 1.6, -.08]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 16, 12), hair, [x, y, z]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.085, .085, .06, 18), mat(T, '#263238', { roughness: .4 }), [s * .11, 1.6, .26], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.065, .065, .07, 16), goggle, [s * .11, 1.6, .27], [90 * D, 0, 0]));
  });
  return g;
});

// 18. 農夫
W3D.add('farmer', '農夫', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f0ba98', { roughness: .58 });
  const shirt = mat(T, '#ef5350', { roughness: .75 });
  const denim = mat(T, '#1e88e5', { roughness: .75 });
  const straw = mat(T, '#f5c768', { roughness: .68 });
  const boot = mat(T, '#5d4037', { roughness: .6 });
  // 雙雨靴與吊帶牛仔褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .19, .14, .29, .05, 3), boot, [s * .14, .07, .04]));
    g.add(mk(T, capsule(T, .098, .42, 14), denim, [s * .14, .37, 0]));
  });
  g.add(mk(T, rbox(T, .54, .68, .32, .1, 4), shirt, [0, .94, 0]));
  g.add(mk(T, rbox(T, .56, .4, .34, .06, 3), denim, [0, .78, 0]));
  [-.14, .14].forEach(x => {
    g.add(mk(T, rbox(T, .07, .34, .35, .02, 2), denim, [x, 1.1, 0]));
    g.add(mk(T, new T.SphereGeometry(.026, 10, 8), mat(T, '#ffd24d', { metalness: .7 }), [x, .98, .18]));
  });
  // 雙臂與一把大胡蘿蔔 / 鋤頭
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .085, .42, 14), shirt, [s * .36, .96, 0], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [s * .42, .68, 0]));
  });
  g.add(mk(T, capsule(T, .025, 1.34, 10), mat(T, '#8d5b34', { roughness: .65 }), [.48, .72, .08]));
  g.add(mk(T, rbox(T, .24, .08, .14, .02, 2), mat(T, '#90a4ae', { metalness: .7 }), [.48, 1.38, .14]));
  // 頭與寬邊大草帽！
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.CylinderGeometry(.52, .54, .04, 28), straw, [0, 1.76, 0]));
  g.add(mk(T, new T.CylinderGeometry(.26, .3, .22, 24), straw, [0, 1.88, 0]));
  g.add(mk(T, new T.TorusGeometry(.28, .025, 8, 22), mat(T, '#e53935', { roughness: .6 }), [0, 1.8, 0], [90 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .26]));
  });
  return g;
});

// 19. 郵差
W3D.add('mail_carrier', '郵差', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f7cbb2', { roughness: .55 });
  const green = mat(T, '#2e7d32', { roughness: .62 });
  const darkG = mat(T, '#1b5e20', { roughness: .65 });
  const bag = mat(T, '#43a047', { roughness: .7 });
  const letter = mat(T, '#ffffff', { roughness: .5 });
  // 雙鞋與綠長褲（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .28, .05, 3), mat(T, '#212121', { roughness: .4 }), [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .095, .44, 14), darkG, [s * .14, .36, 0]));
  });
  // 中華郵政經典綠色制服 + 側背郵差包 + 遞出信封
  g.add(mk(T, rbox(T, .54, .68, .32, .1, 4), green, [0, .94, 0]));
  g.add(mk(T, rbox(T, .16, .28, .34, .04, 3), bag, [-.3, .74, .06]));
  g.add(mk(T, rbox(T, .58, .06, .36, .02, 2), mat(T, '#263238', { roughness: .6 }), [0, .86, 0], [0, 0, 35 * D]));
  // 雙臂與信封
  g.add(mk(T, capsule(T, .085, .42, 14), green, [-.36, .96, 0], [0, 0, 14 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [-.42, .68, 0]));
  g.add(mk(T, capsule(T, .085, .42, 14), green, [.36, .98, .12], [-45 * D, 0, -14 * D]));
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), skin, [.42, .86, .34]));
  g.add(mk(T, rbox(T, .26, .18, .04, .01, 2), letter, [.42, .92, .44], [-25 * D, 0, 0]));
  g.add(mk(T, rbox(T, .06, .06, .05, .01, 2), mat(T, '#ef5350', { roughness: .4 }), [.49, .95, .45], [-25 * D, 0, 0]));
  // 頭與綠色郵差鴨舌帽
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.58, .02]));
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18, 0, Math.PI * 2, 0, Math.PI * .52), green, [0, 1.66, 0]));
  g.add(mk(T, rbox(T, .34, .04, .2, .02, 2), darkG, [0, 1.72, .22], [10 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.58, .26]));
  });
  return g;
});

// 20. 運動員
W3D.add('athlete', '運動員', '人物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f2be9e', { roughness: .55 });
  const jersey = mat(T, '#ff6d00', { roughness: .65 });
  const shorts = mat(T, '#1e3a8a', { roughness: .68 });
  const shoe = mat(T, '#ef5350', { roughness: .4 });
  const band = mat(T, '#ffffff', { roughness: .7 });
  const hair = mat(T, '#2c221e', { roughness: .75 });
  // 雙運動鞋與雙腿（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .12, .3, .05, 3), shoe, [s * .14, .06, .04]));
    g.add(mk(T, capsule(T, .09, .38, 14), skin, [s * .14, .34, 0]));
    g.add(mk(T, capsule(T, .11, .16, 12), shorts, [s * .14, .56, 0]));
  });
  // 運動背心、雙臂與護腕
  g.add(mk(T, rbox(T, .54, .64, .32, .1, 4), jersey, [0, .94, 0]));
  g.add(mk(T, rbox(T, .54, .18, .33, .04, 3), shorts, [0, .66, 0]));
  g.add(mk(T, rbox(T, .18, .1, .34, .02, 2), band, [0, 1.0, 0]));
  // 雙手高舉勝利姿勢！
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .08, .4, 14), skin, [s * .38, 1.24, 0], [0, 0, -s * 145 * D]));
    g.add(mk(T, new T.TorusGeometry(.082, .022, 8, 16), band, [s * .45, 1.38, 0], [90 * D, -s * 35 * D, 0]));
    g.add(mk(T, new T.SphereGeometry(.082, 14, 12), skin, [s * .5, 1.48, 0]));
  });
  // 頭、運動頭帶與有神眼睛
  g.add(mk(T, capsule(T, .08, .12, 12), skin, [0, 1.3, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 26, 20), skin, [0, 1.56, .02]));
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18, 0, Math.PI * 2, 0, Math.PI * .52), hair, [0, 1.62, -.02], [-18 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.285, .035, 10, 24), mat(T, '#ef5350', { roughness: .7 }), [0, 1.68, .02], [90 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [s * .1, 1.56, .26]));
  });
  return g;
});
