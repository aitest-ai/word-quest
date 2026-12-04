/**
 * W3D 圖庫 3D 模型 - Batch 4（太空與科學 + 學校與文具，共 20 個）
 *
 * 1.  saturn     | 土星       | 太空與科學
 * 2.  sun        | 太陽       | 太空與科學
 * 3.  moon       | 月亮       | 太空與科學
 * 4.  astronaut  | 太空人     | 太空與科學
 * 5.  satellite  | 人造衛星   | 太空與科學
 * 6.  telescope  | 望遠鏡     | 太空與科學
 * 7.  microscope | 顯微鏡     | 太空與科學
 * 8.  beaker     | 燒杯       | 太空與科學
 * 9.  u_magnet   | U 型磁鐵   | 太空與科學
 * 10. book       | 書本       | 學校與文具
 * 11. pencil     | 鉛筆       | 學校與文具
 * 12. eraser     | 橡皮擦     | 學校與文具
 * 13. ruler      | 直尺       | 學校與文具
 * 14. backpack   | 書包       | 學校與文具
 * 15. blackboard | 黑板       | 學校與文具
 * 16. computer   | 電腦       | 學校與文具
 * 17. tablet     | 平板       | 學校與文具
 * 18. clock      | 時鐘       | 學校與文具
 * 19. trophy     | 獎盃       | 學校與文具
 * 20. medal      | 獎牌       | 學校與文具
 */

// 1. 土星
W3D.add('saturn', '土星', '太空與科學', T => {
  const g = new T.Group();
  const base = mat(T, '#2c3a47', { metalness: .55, roughness: .3 });
  const rod = mat(T, '#b0bec5', { metalness: .75, roughness: .22 });
  const planet = mat(T, '#f5c47c', { roughness: .48 });
  const b1 = mat(T, '#de984c', { roughness: .5 });
  const b2 = mat(T, '#ffe2b0', { roughness: .48 });
  const r1 = mat(T, '#ffe6bd', { roughness: .4 });
  const r2 = mat(T, '#d4b59e', { roughness: .45 });
  const r3 = mat(T, '#f5d09b', { roughness: .42 });
  // 低調小巧金屬底座（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.34, .06], [.14, .12], [.04, .12]], 24), base));
  g.add(mk(T, capsule(T, .032, .48, 12), rod, [0, .36, 0]));
  // 傾斜土星本體、5 層大氣條紋與多環系統
  const body = new T.Group();
  body.position.set(0, 1.12, 0);
  body.rotation.z = -24 * D;
  body.add(mk(T, new T.SphereGeometry(.56, 30, 22), planet));
  [
    [.32, .455, .03, b2], [.16, .535, .045, b1], [0, .555, .035, b2],
    [-.16, .535, .045, b1], [-.32, .455, .03, b2]
  ].forEach(([y, rad, t, m]) => {
    body.add(mk(T, new T.TorusGeometry(rad, t, 10, 32), m, [0, y, 0], [90 * D, 0, 0]));
  });
  // 多圈細緻土星環
  body.add(mk(T, new T.TorusGeometry(.78, .055, 10, 36), r2, [0, 0, 0], [90 * D, 0, 0], [1, 1, .16]));
  body.add(mk(T, new T.TorusGeometry(.9, .075, 10, 36), r1, [0, 0, 0], [90 * D, 0, 0], [1, 1, .14]));
  body.add(mk(T, new T.TorusGeometry(1.06, .05, 10, 36), r3, [0, 0, 0], [90 * D, 0, 0], [1, 1, .14]));
  body.add(mk(T, new T.TorusGeometry(1.16, .03, 10, 36), r1, [0, 0, 0], [90 * D, 0, 0], [1, 1, .12]));
  // 3 顆環繞小衛星與小星點
  [[1.18, .22, .32, .085, '#dce4e8'], [-.98, -.18, .42, .065, '#f5f5f5'], [.42, .56, -.74, .055, '#ffe0b2']].forEach(([x, y, z, r, c]) => {
    body.add(mk(T, new T.SphereGeometry(r, 16, 12), mat(T, c, { roughness: .4 }), [x, y, z]));
  });
  // 細軌道環裝飾
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    body.add(mk(T, new T.SphereGeometry(.016, 8, 6), r1, [Math.cos(a) * .98, 0, Math.sin(a) * .98]));
  }
  g.add(body);
  return g;
});

// 2. 太陽
W3D.add('sun', '太陽', '太空與科學', T => {
  const g = new T.Group();
  const base = mat(T, '#2c3a47', { metalness: .55, roughness: .3 });
  const rod = mat(T, '#b0bec5', { metalness: .75, roughness: .22 });
  const core = mat(T, '#ffd43b', { roughness: .32, emissive: '#ff9800', emissiveIntensity: .38 });
  const ray1 = mat(T, '#ff9800', { roughness: .35, emissive: '#ff6f00', emissiveIntensity: .35 });
  const ray2 = mat(T, '#ffca28', { roughness: .35, emissive: '#ffa000', emissiveIntensity: .35 });
  const eyeB = mat(T, '#3e2723', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 小巧低調底座（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.34, 0], [.32, .06], [.12, .12], [.04, .12]], 24), base));
  g.add(mk(T, capsule(T, .032, .44, 12), rod, [0, .34, 0]));
  // 圓滑發亮太陽球體
  g.add(mk(T, new T.SphereGeometry(.58, 28, 22), core, [0, 1.18, 0]));
  // 16 道長短交錯圓潤太陽光芒
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const isLong = i % 2 === 0;
    const dist = isLong ? .78 : .72;
    g.add(mk(T, new T.ConeGeometry(isLong ? .12 : .09, isLong ? .36 : .24, 16), isLong ? ray1 : ray2, [Math.cos(a) * dist, 1.18 + Math.sin(a) * dist, 0], [0, 0, a - 90 * D]));
  }
  // 溫暖笑臉（眼白、瞳孔、高光、腮紅、微笑）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.072, 18, 14), eyeB, [s * .19, 1.25, .52]));
    g.add(mk(T, new T.SphereGeometry(.024, 12, 10), white, [s * .17, 1.275, .58]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 12), mat(T, '#ff7043', { roughness: .5 }), [s * .32, 1.12, .48], [0, 0, 0], [1.1, .65, .45]));
  });
  g.add(mk(T, tube(T, [[-.12, 1.1, .56], [0, 1.04, .58], [.12, 1.1, .56]], .02, 12, 8, false), eyeB));
  return g;
});

// 3. 月亮
W3D.add('moon', '月亮', '太空與科學', T => {
  const g = new T.Group();
  const base = mat(T, '#263568', { roughness: .42, metalness: .3 });
  const rod = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const moon = mat(T, '#ffe570', { roughness: .38, emissive: '#fbc02d', emissiveIntensity: .28 });
  const crater = mat(T, '#f0c438', { roughness: .5 });
  const star = mat(T, '#fff59d', { roughness: .25, emissive: '#ffeb3b', emissiveIntensity: .65 });
  const cloud = mat(T, '#f0f4ff', { roughness: .75 });
  // 小巧底座與白雲點綴（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.38, 0], [.36, .06], [.14, .12], [.04, .12]], 24), base));
  g.add(mk(T, capsule(T, .03, .34, 12), rod, [0, .28, 0]));
  [[-.28, .16, .16, .14], [.28, .16, .16, .14], [0, .14, .22, .12]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), cloud, [x, y, z]));
  });
  // 圓潤彎月（ExtrudeGeometry 帶平滑倒角）
  const s = new T.Shape();
  s.absarc(0, 0, .68, 35 * D, 325 * D, false);
  s.absarc(.28, 0, .54, 310 * D, 50 * D, true);
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .26, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 4 }), moon, [0, 1.12, -.13], [0, 0, 12 * D]));
  // 月表小隕石坑（5 個）
  [[-.36, 1.38, .18, .08], [-.48, 1.1, .18, .065], [-.32, .82, .18, .075], [-.22, 1.54, .17, .05], [-.44, .92, -.18, .07]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.CylinderGeometry(r, r, .03, 18), crater, [x, y, z], [90 * D, 0, 0]));
  });
  // 6 顆懸掛閃亮小星星與細吊線
  [[.44, 1.34, .06, .1], [.62, .96, -.04, .08], [.28, 1.66, .04, .07], [-.58, 1.68, .06, .085], [.18, 1.14, .08, .09], [.48, .66, .04, .065]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.OctahedronGeometry(r, 0), star, [x, y, z]));
  });
  g.add(mk(T, capsule(T, .008, .28, 6), rod, [.18, 1.32, .08]));
  // 可愛睡眼微笑
  g.add(mk(T, tube(T, [[-.32, 1.24, .19], [-.24, 1.2, .195], [-.16, 1.24, .19]], .016, 10, 8, false), mat(T, '#5d4037', { roughness: .3 })));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ff9aa8', { roughness: .5 }), [-.24, 1.1, .185], [0, 0, 0], [1.1, .65, .4]));
  return g;
});

// 4. 太空人
W3D.add('astronaut', '太空人', '太空與科學', T => {
  const g = new T.Group();
  const suit = mat(T, '#f5f7fa', { roughness: .42 });
  const joint = mat(T, '#cfd8dc', { roughness: .52 });
  const blue = mat(T, '#2484e5', { roughness: .38 });
  const orange = mat(T, '#ff7043', { roughness: .4 });
  const visor = mat(T, '#152438', { metalness: .85, roughness: .08 });
  const metal = mat(T, '#b0bec5', { metalness: .72, roughness: .22 });
  // 雙靴、雙腿與膝關節環（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .24, .16, .34, .06, 3), joint, [s * .18, .08, .04]));
    g.add(mk(T, rbox(T, .25, .05, .36, .02, 2), mat(T, '#37474f', { roughness: .75 }), [s * .18, .025, .04]));
    g.add(mk(T, capsule(T, .11, .34, 16), suit, [s * .18, .4, 0]));
    g.add(mk(T, new T.TorusGeometry(.112, .022, 10, 20), blue, [s * .18, .36, 0], [90 * D, 0, 0]));
  });
  // 圓角太空服軀幹、腰帶、胸前控制面板與維生背包
  g.add(mk(T, rbox(T, .66, .74, .42, .14, 4), suit, [0, .98, 0]));
  g.add(mk(T, rbox(T, .68, .1, .44, .04, 3), blue, [0, .68, 0]));
  g.add(mk(T, rbox(T, .14, .11, .06, .02, 2), metal, [0, .68, .22]));
  // 胸前儀表盒與彩色按鈕
  g.add(mk(T, rbox(T, .36, .24, .1, .04, 3), joint, [0, 1.06, .22]));
  g.add(mk(T, rbox(T, .07, .07, .04, .02, 2), mat(T, '#ef5350', { emissive: '#e53935', emissiveIntensity: .4 }), [-.1, 1.1, .27]));
  g.add(mk(T, rbox(T, .07, .07, .04, .02, 2), mat(T, '#4caf50', { emissive: '#43a047', emissiveIntensity: .4 }), [0, 1.1, .27]));
  g.add(mk(T, rbox(T, .07, .07, .04, .02, 2), mat(T, '#ffca28', { emissive: '#ffb300', emissiveIntensity: .4 }), [.1, 1.1, .27]));
  g.add(mk(T, rbox(T, .26, .05, .03, .01, 2), blue, [0, .99, .27]));
  // 圓角雙槽維生背包
  g.add(mk(T, rbox(T, .54, .66, .26, .08, 4), joint, [0, 1.02, -.32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .09, .38, 14), suit, [s * .14, 1.02, -.42]));
  });
  // 雙臂與手套（右手高舉揮手）
  g.add(mk(T, capsule(T, .095, .38, 14), suit, [-.44, 1.0, 0], [0, 0, 16 * D]));
  g.add(mk(T, new T.TorusGeometry(.096, .02, 8, 18), orange, [-.48, .84, 0], [90 * D, 16 * D, 0]));
  g.add(mk(T, new T.SphereGeometry(.105, 16, 12), joint, [-.52, .72, 0]));
  g.add(mk(T, capsule(T, .095, .38, 14), suit, [.48, 1.24, .06], [0, 0, -135 * D]));
  g.add(mk(T, new T.TorusGeometry(.096, .02, 8, 18), orange, [.6, 1.36, .06], [90 * D, -135 * D, 0]));
  g.add(mk(T, new T.SphereGeometry(.105, 16, 12), joint, [.68, 1.44, .06]));
  // 頸環、圓滑大頭盔與深色高光反射面罩
  g.add(mk(T, new T.TorusGeometry(.26, .055, 12, 24), metal, [0, 1.38, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.4, 28, 22), suit, [0, 1.72, 0]));
  g.add(mk(T, new T.SphereGeometry(.33, 26, 20), visor, [0, 1.72, .14], [0, 0, 0], [1.02, .86, .88]));
  // 面罩高光反光點與耳側通訊天線
  g.add(mk(T, new T.SphereGeometry(.06, 14, 10), mat(T, '#9ce2ff', { emissive: '#81d4fa', emissiveIntensity: .6 }), [-.14, 1.82, .41], [0, 0, 0], [1.2, .65, .35]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.1, .1, .08, 18), blue, [s * .4, 1.72, -.02], [0, 0, 90 * D]));
  });
  g.add(mk(T, capsule(T, .018, .28, 8), metal, [.42, 1.96, -.02]));
  g.add(mk(T, new T.SphereGeometry(.04, 12, 10), orange, [.42, 2.12, -.02]));
  return g;
});

// 5. 人造衛星
W3D.add('satellite', '人造衛星', '太空與科學', T => {
  const g = new T.Group();
  const base = mat(T, '#2c3a47', { metalness: .55, roughness: .3 });
  const gold = mat(T, '#ffb81c', { metalness: .72, roughness: .26 });
  const panel = mat(T, '#1565c0', { roughness: .18, metalness: .35 });
  const grid = mat(T, '#90caf9', { metalness: .5, roughness: .25 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .22 });
  // 小巧低調底座（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.34, .06], [.12, .12], [.04, .12]], 24), base));
  g.add(mk(T, capsule(T, .032, .56, 12), metal, [0, .4, 0]));
  // 金箔八角主機身與上下金屬法蘭環
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .76, 8), gold, [0, 1.12, 0]));
  g.add(mk(T, new T.CylinderGeometry(.41, .41, .06, 20), metal, [0, 1.5, 0]));
  g.add(mk(T, new T.CylinderGeometry(.41, .41, .06, 20), metal, [0, .74, 0]));
  // 前方拋物面通訊碟型天線（lathe 旋轉體，朝 +z）
  g.add(mk(T, capsule(T, .045, .18, 12), metal, [0, 1.12, .42], [90 * D, 0, 0]));
  g.add(mk(T, lathe(T, [[0, 0], [.14, .02], [.28, .09], [.36, .18], [.34, .2], [.14, .05], [0, .03]], 24), metal, [0, 1.12, .5], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .016, .24, 8), metal, [0, 1.12, .64], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.045, 14, 12), mat(T, '#ef5350', { emissive: '#ff1744', emissiveIntensity: .6 }), [0, 1.12, .77]));
  // 頂部天線與信號燈
  g.add(mk(T, capsule(T, .018, .34, 8), metal, [0, 1.7, 0]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 12), mat(T, '#4caf50', { emissive: '#00e676', emissiveIntensity: .6 }), [0, 1.88, 0]));
  // 左右太陽能板陣列（帶格線與支架）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .035, .36, 10), metal, [s * .52, 1.12, 0], [0, 0, 90 * D]));
    const wing = new T.Group();
    wing.position.set(s * 1.18, 1.12, 0);
    wing.rotation.x = 18 * D;
    wing.add(mk(T, rbox(T, 1.06, .62, .05, .02, 2), metal));
    wing.add(mk(T, rbox(T, .98, .54, .06, .01, 2), panel));
    [-.26, 0, .26].forEach(x => {
      wing.add(mk(T, rbox(T, .02, .54, .07, .005, 2), grid, [x, 0, 0]));
    });
    [-.14, .14].forEach(y => {
      wing.add(mk(T, rbox(T, .98, .02, .07, .005, 2), grid, [0, y, 0]));
    });
    g.add(wing);
  });
  return g;
});

// 6. 望遠鏡
W3D.add('telescope', '望遠鏡', '太空與科學', T => {
  const g = new T.Group();
  const tubeM = mat(T, '#f7f9fc', { roughness: .3 });
  const blue = mat(T, '#2484e5', { roughness: .35 });
  const dark = mat(T, '#2c3a47', { roughness: .48 });
  const metal = mat(T, '#b0bec5', { metalness: .75, roughness: .22 });
  const glass = mat(T, '#7ce0ff', { roughness: .08, metalness: .35 });
  // 精緻三腳架與防滑腳墊（貼地 y=0）
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 30 * D;
    const leg = new T.Group();
    leg.position.set(0, 1.12, 0);
    leg.rotation.y = -a;
    leg.add(mk(T, capsule(T, .036, 1.18, 12), metal, [.26, -.56, 0], [0, 0, 24 * D]));
    leg.add(mk(T, new T.CylinderGeometry(.045, .05, .14, 14), dark, [.48, -1.04, 0], [0, 0, 24 * D]));
    leg.add(mk(T, capsule(T, .02, .44, 8), dark, [.14, -.54, 0], [0, 0, 90 * D]));
    g.add(leg);
  }
  // 中央三角撐盤與俯仰雲台
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .05, 18), dark, [0, .58, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .14, .18, 20), dark, [0, 1.18, 0]));
  g.add(mk(T, rbox(T, .18, .26, .18, .04, 3), dark, [0, 1.36, 0]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .26, 16), metal, [0, 1.44, 0], [0, 0, 90 * D]));
  // 主鏡筒（朝 +z 仰角 28 度）
  const sc = new T.Group();
  sc.position.set(0, 1.54, .04);
  sc.rotation.x = -28 * D;
  sc.add(mk(T, new T.CylinderGeometry(.17, .12, 1.42, 26), tubeM, [0, 0, .06], [90 * D, 0, 0]));
  sc.add(mk(T, new T.TorusGeometry(.16, .025, 10, 24), blue, [0, 0, .38]));
  sc.add(mk(T, new T.TorusGeometry(.14, .025, 10, 24), blue, [0, 0, -.26]));
  sc.add(mk(T, new T.CylinderGeometry(.2, .18, .26, 26), blue, [0, 0, .8], [90 * D, 0, 0]));
  sc.add(mk(T, new T.CylinderGeometry(.16, .16, .06, 24), glass, [0, 0, .92], [90 * D, 0, 0]));
  // 調焦座、目鏡與尋星鏡
  sc.add(mk(T, new T.CylinderGeometry(.07, .09, .26, 18), dark, [0, 0, -.76], [90 * D, 0, 0]));
  sc.add(mk(T, new T.CylinderGeometry(.05, .05, .14, 16), metal, [0, 0, -.92], [90 * D, 0, 0]));
  sc.add(mk(T, new T.CylinderGeometry(.045, .045, .18, 14), metal, [0, -.04, -.72], [0, 0, 90 * D]));
  sc.add(mk(T, new T.CylinderGeometry(.048, .042, .48, 16), blue, [0, .25, .12], [90 * D, 0, 0]));
  sc.add(mk(T, capsule(T, .02, .14, 8), dark, [0, .17, .24]));
  sc.add(mk(T, capsule(T, .02, .14, 8), dark, [0, .17, -.02]));
  g.add(sc);
  return g;
});

// 7. 顯微鏡
W3D.add('microscope', '顯微鏡', '太空與科學', T => {
  const g = new T.Group();
  const body = mat(T, '#f5f7fa', { roughness: .32 });
  const dark = mat(T, '#263238', { roughness: .45 });
  const metal = mat(T, '#cfd8dc', { metalness: .75, roughness: .22 });
  const blue = mat(T, '#2484e5', { roughness: .35 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .2 });
  // 圓角重底座與發光光源（貼地 y=0）
  g.add(mk(T, rbox(T, .96, .16, 1.18, .06, 4), dark, [0, .08, 0]));
  g.add(mk(T, new T.CylinderGeometry(.17, .19, .08, 22), metal, [0, .19, .16]));
  g.add(mk(T, new T.CylinderGeometry(.13, .13, .09, 20), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [0, .2, .16]));
  // 優雅彎臂支架與雙層調焦旋鈕
  g.add(mk(T, tube(T, [[0, .18, -.36], [0, .74, -.46], [0, 1.14, -.28], [0, 1.18, .08]], .11, 22, 14, false), body));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .08, 20), blue, [s * .16, .68, -.44], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .12, 18), metal, [s * .19, .68, -.44], [0, 0, 90 * D]));
  });
  // 圓角載物台、玻片與雙金屬夾
  g.add(mk(T, rbox(T, .78, .08, .66, .03, 3), dark, [0, .58, .08]));
  g.add(mk(T, rbox(T, .48, .025, .18, .01, 2), glass, [0, .635, .1]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .03, 16), mat(T, '#66bb6a', { roughness: .4 }), [0, .645, .1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .035, .28, .01, 2), metal, [s * .24, .65, .04]));
  });
  // 鏡筒、目鏡、物鏡轉盤與 3 支不同倍率物鏡
  g.add(mk(T, new T.CylinderGeometry(.125, .125, .64, 24), body, [0, 1.4, .12], [-18 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.13, .02, 10, 22), blue, [0, 1.66, .04], [72 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.095, .11, .28, 22), dark, [0, 1.78, -.01], [-18 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.095, .018, 10, 20), metal, [0, 1.9, -.05], [72 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.19, .19, .08, 22), dark, [0, 1.04, .14]));
  [[0, .24, '#ef5350'], [-.1, .2, '#ffca28'], [.1, .16, '#42a5f5']].forEach(([dx, h, col]) => {
    g.add(mk(T, new T.CylinderGeometry(.045, .038, h, 16), metal, [dx, 1.0 - h / 2, .14 + (dx === 0 ? .06 : -.03)]));
    g.add(mk(T, new T.TorusGeometry(.042, .01, 8, 16), mat(T, col, { roughness: .3 }), [dx, 1.0 - h + .04, .14 + (dx === 0 ? .06 : -.03)], [90 * D, 0, 0]));
  });
  return g;
});

// 8. 燒杯
W3D.add('beaker', '燒杯', '太空與科學', T => {
  const g = new T.Group();
  const glass = mat(T, '#dff6ff', { transparent: true, opacity: .42, roughness: .08, metalness: .15, side: 2 });
  const rim = mat(T, '#eefaff', { roughness: .12, metalness: .15 });
  const liq = mat(T, '#00e676', { roughness: .18, emissive: '#00c853', emissiveIntensity: .28 });
  const bub = mat(T, '#b9f6ca', { roughness: .15, emissive: '#69f0ae', emissiveIntensity: .3 });
  const white = mat(T, '#ffffff', { roughness: .3 });
  // 光滑玻璃燒杯底與杯壁（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .06, 30), rim, [0, .03, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, 1.38, 30, 1, true), glass, [0, .72, 0]));
  g.add(mk(T, new T.TorusGeometry(.56, .036, 12, 30), rim, [0, 1.41, 0], [90 * D, 0, 0]));
  // 燒杯尖嘴
  g.add(mk(T, new T.ConeGeometry(.09, .18, 14), rim, [.58, 1.38, 0], [0, 0, -90 * D]));
  // 發亮實驗液體與液面光環
  g.add(mk(T, new T.CylinderGeometry(.5, .5, .82, 28), liq, [0, .47, 0]));
  g.add(mk(T, new T.TorusGeometry(.49, .022, 10, 26), bub, [0, .88, 0], [90 * D, 0, 0]));
  // 8 顆上升氣泡
  [
    [.18, .98, .12, .09], [-.16, 1.12, -.08, .075], [.04, 1.28, .16, .065],
    [-.22, .94, .18, .06], [.12, 1.48, -.06, .08], [-.06, 1.62, .06, .06],
    [.24, .64, -.12, .055], [-.18, .48, .22, .05]
  ].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), bub, [x, y, z]));
  });
  // 9 條清晰刻度線與小攪拌棒
  for (let i = 0; i < 9; i++) {
    g.add(mk(T, rbox(T, i % 2 === 0 ? .24 : .13, .022, .02, .005, 2), white, [0, .24 + i * .12, .57]));
  }
  g.add(mk(T, capsule(T, .024, 1.62, 10), rim, [-.22, .94, 0], [0, 0, 18 * D]));
  return g;
});

// 9. U 型磁鐵
W3D.add('u_magnet', 'U 型磁鐵', '太空與科學', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .32 });
  const blue = mat(T, '#1e88e5', { roughness: .32 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const nail = mat(T, '#90a4ae', { metalness: .75, roughness: .22 });
  // 圓角雙磁臂與銀色磁極（貼地 y=0）
  g.add(mk(T, rbox(T, .32, .36, .32, .05, 3), metal, [-.48, .18, 0]));
  g.add(mk(T, rbox(T, .32, .36, .32, .05, 3), metal, [.48, .18, 0]));
  g.add(mk(T, rbox(T, .32, .78, .32, .05, 3), red, [-.48, .73, 0]));
  g.add(mk(T, rbox(T, .32, .78, .32, .05, 3), blue, [.48, .73, 0]));
  // 圓滑半圓頂弧（紅藍對分）
  g.add(mk(T, new T.TorusGeometry(.48, .16, 16, 24, Math.PI / 2), blue, [0, 1.1, 0]));
  g.add(mk(T, new T.TorusGeometry(.48, .16, 16, 24, Math.PI / 2), red, [0, 1.1, 0], [0, 0, 90 * D]));
  // N / S 標示凸牌
  g.add(mk(T, rbox(T, .16, .16, .03, .02, 2), mat(T, '#ffffff', { roughness: .35 }), [-.48, .58, .17]));
  g.add(mk(T, rbox(T, .16, .16, .03, .02, 2), mat(T, '#ffffff', { roughness: .35 }), [.48, .58, .17]));
  // 吸在兩側的螺絲釘與小鐵球（營造磁力感）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .032, .26, 10), nail, [s * .76, .14, .06], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.065, .065, .04, 14), nail, [s * .9, .14, .06], [0, 0, 90 * D]));
    g.add(mk(T, capsule(T, .028, .22, 10), nail, [s * .74, .28, -.08], [0, 18 * D, 84 * D]));
    g.add(mk(T, new T.SphereGeometry(.075, 16, 12), metal, [s * .71, .08, -.12]));
    g.add(mk(T, new T.SphereGeometry(.06, 14, 12), metal, [s * .72, .24, .14]));
  });
  // 兩道發亮小閃電磁場弧線
  g.add(mk(T, tube(T, [[-.3, .22, 0], [0, .34, 0], [.3, .22, 0]], .016, 14, 8, false), mat(T, '#ffeb3b', { emissive: '#ffca28', emissiveIntensity: .7 })));
  g.add(mk(T, tube(T, [[-.3, .1, 0], [0, .18, 0], [.3, .1, 0]], .016, 14, 8, false), mat(T, '#ffeb3b', { emissive: '#ffca28', emissiveIntensity: .7 })));
  return g;
});

// 10. 書本
W3D.add('book', '書本', '學校與文具', T => {
  const g = new T.Group();
  const cover = mat(T, '#2484e5', { roughness: .42 });
  const spine = mat(T, '#1565c0', { roughness: .45 });
  const page = mat(T, '#fffdf5', { roughness: .75 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  const ribbon = mat(T, '#ef5350', { roughness: .6 });
  // 兩本疊放微錯開的精裝書（立於 y=0，更有立體份量）
  g.add(mk(T, rbox(T, 1.24, .08, 1.56, .03, 3), mat(T, '#43a047', { roughness: .45 }), [0, .04, 0], [0, 8 * D, 0]));
  g.add(mk(T, rbox(T, 1.14, .22, 1.46, .02, 2), page, [.03, .18, 0], [0, 8 * D, 0]));
  g.add(mk(T, rbox(T, 1.24, .08, 1.56, .03, 3), mat(T, '#43a047', { roughness: .45 }), [0, .32, 0], [0, 8 * D, 0]));
  // 上方主藍精裝書
  const top = new T.Group();
  top.position.set(0, .36, 0);
  top.add(mk(T, rbox(T, 1.2, .08, 1.52, .03, 3), cover, [0, .04, 0]));
  top.add(mk(T, rbox(T, 1.1, .28, 1.42, .02, 2), page, [.03, .22, 0]));
  top.add(mk(T, rbox(T, 1.2, .08, 1.52, .03, 3), cover, [0, .4, 0]));
  top.add(mk(T, new T.CylinderGeometry(.22, .22, 1.52, 20, 1, false, 0, Math.PI), spine, [-.58, .22, 0], [90 * D, 0, 180 * D]));
  // 書脊金線（3 條）
  [-.45, 0, .45].forEach(z => {
    top.add(mk(T, new T.TorusGeometry(.225, .016, 8, 18, Math.PI), gold, [-.58, .22, z], [0, 0, 90 * D]));
  });
  // 封面金框、四角包角與立體金星
  top.add(mk(T, rbox(T, .86, .03, 1.14, .02, 2), gold, [.04, .445, 0]));
  top.add(mk(T, rbox(T, .76, .04, 1.04, .02, 2), cover, [.04, .45, 0]));
  top.add(mk(T, new T.OctahedronGeometry(.14, 0), gold, [.04, .5, -.12], [0, 0, 0], [1, .35, 1]));
  top.add(mk(T, rbox(T, .54, .03, .08, .01, 2), gold, [.04, .465, .24]));
  top.add(mk(T, rbox(T, .38, .03, .06, .01, 2), gold, [.04, .465, .36]));
  [[.54, .7], [.54, -.7]].forEach(([x, z]) => {
    top.add(mk(T, rbox(T, .14, .1, .14, .02, 2), gold, [x, .4, z]));
  });
  // 垂落紅色書籤緞帶
  top.add(mk(T, tube(T, [[.14, .22, .68], [.14, .18, .88], [.14, -.04, .98]], .045, 14, 8, false), ribbon));
  g.add(top);
  return g;
});

// 11. 鉛筆
W3D.add('pencil', '鉛筆', '學校與文具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const stripe = mat(T, '#f5a623', { roughness: .4 });
  const wood = mat(T, '#f5d6a7', { roughness: .65 });
  const lead = mat(T, '#263238', { roughness: .35 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const pink = mat(T, '#ff8da3', { roughness: .68 });
  // 無底座！直接自然斜靠平躺於地面 y=0（搭配一旁小削筆捲屑）
  const p = new T.Group();
  p.position.set(0, .18, 0);
  p.rotation.set(0, 18 * D, 90 * D);
  // 六角黃色筆身與 6 條稜線條紋
  p.add(mk(T, new T.CylinderGeometry(.17, .17, 1.72, 6), yellow, [0, 0, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 30 * D;
    p.add(mk(T, rbox(T, .03, 1.66, .02, .005, 2), stripe, [Math.cos(a) * .152, 0, Math.sin(a) * .152], [0, -a, 0]));
  }
  // 削尖木頭與石墨筆芯
  p.add(mk(T, new T.ConeGeometry(.17, .42, 20), wood, [0, -1.07, 0], [180 * D, 0, 0]));
  p.add(mk(T, new T.ConeGeometry(.062, .16, 16), lead, [0, -1.21, 0], [180 * D, 0, 0]));
  // 金屬套環與 3 道壓紋
  p.add(mk(T, new T.CylinderGeometry(.175, .175, .24, 24), metal, [0, .98, 0]));
  [.91, .98, 1.05].forEach(y => {
    p.add(mk(T, new T.TorusGeometry(.176, .014, 8, 22), mat(T, '#90a4ae', { metalness: .7, roughness: .25 }), [0, y, 0], [90 * D, 0, 0]));
  });
  // 圓潤粉紅橡皮擦尾
  p.add(mk(T, capsule(T, .165, .16, 18), pink, [0, 1.2, 0]));
  g.add(p);
  // 兩道鉛筆畫出的可愛波浪線條（貼地 y=0.01）
  g.add(mk(T, tube(T, [[1.32, .02, -.38], [1.48, .02, -.14], [1.34, .02, .12], [1.54, .02, .36]], .02, 18, 8, false), lead));
  return g;
});

// 12. 橡皮擦
W3D.add('eraser', '橡皮擦', '學校與文具', T => {
  const g = new T.Group();
  const white = mat(T, '#fafafa', { roughness: .65 });
  const blue = mat(T, '#2484e5', { roughness: .42 });
  const black = mat(T, '#263238', { roughness: .45 });
  const red = mat(T, '#ef5350', { roughness: .45 });
  // 厚實圓潤橡皮擦主體（斜立 28 度展現厚度與立體感，貼地 y=0）
  const er = new T.Group();
  er.position.set(0, .54, 0);
  er.rotation.set(-22 * D, 18 * D, 18 * D);
  er.add(mk(T, rbox(T, .86, .48, 1.38, .09, 4), white, [0, 0, .14]));
  // 經典藍白黑紙套
  er.add(mk(T, rbox(T, .9, .52, .88, .06, 4), blue, [0, 0, -.16]));
  er.add(mk(T, rbox(T, .91, .53, .26, .03, 3), white, [0, 0, .02]));
  er.add(mk(T, rbox(T, .91, .53, .14, .02, 3), black, [0, 0, -.16]));
  er.add(mk(T, rbox(T, .915, .535, .04, .01, 2), red, [0, 0, .2]));
  g.add(er);
  // 地面可愛捲曲橡皮擦屑（貼地 y=0）
  [
    [.58, .05, .44, .065], [-.52, .04, .56, .055], [.36, .04, .78, .05],
    [-.26, .04, .82, .055], [.62, .04, -.12, .05], [-.6, .04, -.18, .05],
    [.12, .04, .88, .045]
  ].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 10), white, [x, y, z], [0, 0, 0], [1.3, .7, .9]));
  });
  return g;
});

// 13. 直尺
W3D.add('ruler', '直尺', '學校與文具', T => {
  const g = new T.Group();
  const wood = mat(T, '#f5c768', { roughness: .48 });
  const bevel = mat(T, '#e5ac44', { roughness: .45 });
  const mark = mat(T, '#4e342e', { roughness: .5 });
  // Canvas 繪製清晰公分數字與刻度
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f5c768'; ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#4e342e';
    for (let i = 0; i <= 15; i++) {
      const x = 32 + i * 30;
      ctx.fillRect(x, 0, 3, i % 5 === 0 ? 44 : 26);
      if (i % 5 === 0) {
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText(String(i), x - 8, 76);
      }
    }
  }
  const tex = new T.CanvasTexture(c);
  // 厚實直尺微傾站立（朝 +z 傾斜 22 度，從預設視角一眼看清！）
  const r = new T.Group();
  r.position.set(0, .38, 0);
  r.rotation.x = -24 * D;
  r.add(mk(T, rbox(T, 2.48, .66, .16, .04, 3), wood));
  r.add(mk(T, rbox(T, 2.44, .6, .03, .01, 2), mat(T, '#ffffff', { map: tex, roughness: .45 }), [0, 0, .075]));
  r.add(mk(T, rbox(T, 2.46, .12, .05, .02, 2), bevel, [0, .28, .06], [-24 * D, 0, 0]));
  // 立體凸出長刻度線（11 條）
  for (let i = 0; i <= 10; i++) {
    const x = -1.0 + i * .2;
    const h = i % 5 === 0 ? .22 : .13;
    r.add(mk(T, rbox(T, .025, h, .02, .005, 2), mark, [x, .3 - h / 2, .085]));
  }
  // 圓形掛孔環
  r.add(mk(T, new T.TorusGeometry(.075, .02, 10, 18), mark, [-1.08, -.08, .08]));
  g.add(r);
  return g;
});

// 14. 書包
W3D.add('backpack', '書包', '學校與文具', T => {
  const g = new T.Group();
  const main = mat(T, '#ef5350', { roughness: .72 });
  const pocket = mat(T, '#ffca28', { roughness: .68 });
  const strap = mat(T, '#37474f', { roughness: .75 });
  const metal = mat(T, '#dce4e8', { metalness: .72, roughness: .22 });
  // 圓潤書包主體與弧頂（貼地 y=0）
  g.add(mk(T, rbox(T, 1.12, 1.32, .58, .18, 4), main, [0, .66, 0]));
  g.add(mk(T, rbox(T, .84, .56, .24, .1, 4), pocket, [0, .4, .36]));
  // 拉鍊條、拉鍊頭與可愛名牌徽章
  g.add(mk(T, rbox(T, .68, .045, .04, .01, 2), metal, [0, .6, .48]));
  g.add(mk(T, capsule(T, .028, .08, 10), metal, [.26, .54, .5]));
  g.add(mk(T, rbox(T, .34, .18, .04, .03, 2), mat(T, '#ffffff', { roughness: .5 }), [0, .96, .3]));
  g.add(mk(T, new T.OctahedronGeometry(.07, 0), mat(T, '#ffca28', { roughness: .3 }), [-.08, .96, .33], [0, 0, 0], [1, 1, .35]));
  // 頂部手提把
  g.add(mk(T, new T.TorusGeometry(.16, .048, 12, 20, Math.PI), strap, [0, 1.32, 0]));
  // 兩側水壺網袋、水壺與背後圓弧雙肩背帶
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .18, .44, .34, .06, 3), mat(T, '#c62828', { roughness: .75 }), [s * .6, .32, 0]));
    g.add(mk(T, tube(T, [[s * .28, 1.14, -.26], [s * .32, .72, -.48], [s * .3, .22, -.26]], .075, 16, 10, false), strap));
    g.add(mk(T, rbox(T, .16, .07, .06, .02, 2), metal, [s * .31, .46, -.44]));
  });
  // 右側水壺與蓋子
  g.add(mk(T, capsule(T, .095, .34, 16), mat(T, '#4fc3f7', { roughness: .25 }), [.62, .58, 0]));
  g.add(mk(T, new T.CylinderGeometry(.075, .085, .1, 16), mat(T, '#1565c0', { roughness: .35 }), [.62, .84, 0]));
  return g;
});

// 15. 黑板
W3D.add('blackboard', '黑板', '學校與文具', T => {
  const g = new T.Group();
  const wood = mat(T, '#a87042', { roughness: .62 });
  const darkW = mat(T, '#7a4d2a', { roughness: .65 });
  // Canvas 繪製可愛國小數學與插圖黑板字
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b5e20'; ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 52px sans-serif';
    ctx.fillText('1 + 2 = 3', 48, 96);
    ctx.fillStyle = '#fff59d'; ctx.font = 'bold 46px sans-serif';
    ctx.fillText('ABC ★', 260, 192);
    ctx.strokeStyle = '#ffab91'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(120, 175, 36, 0, Math.PI * 2); ctx.stroke();
  }
  const tex = new T.CanvasTexture(c);
  // 圓角雙木腳架（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .1, 1.72, .1, .03, 2), wood, [s * .96, .86, 0]));
    g.add(mk(T, rbox(T, .12, .1, .72, .03, 2), darkW, [s * .96, .05, 0]));
    g.add(mk(T, capsule(T, .03, .36, 8), darkW, [s * .96, .2, .18], [45 * D, 0, 0]));
    g.add(mk(T, capsule(T, .03, .36, 8), darkW, [s * .96, .2, -.18], [-45 * D, 0, 0]));
  });
  // 黑板面與四邊圓角木框、粉筆槽
  g.add(mk(T, rbox(T, 1.88, 1.08, .06, .02, 2), mat(T, '#ffffff', { map: tex, roughness: .75 }), [0, 1.18, 0]));
  g.add(mk(T, rbox(T, 2.06, .1, .12, .03, 2), wood, [0, 1.74, 0]));
  g.add(mk(T, rbox(T, 2.06, .1, .22, .03, 2), wood, [0, .62, .05]));
  // 板擦與四支彩色粉筆
  g.add(mk(T, rbox(T, .28, .08, .1, .02, 2), mat(T, '#ef5350', { roughness: .5 }), [-.58, .73, .09]));
  g.add(mk(T, rbox(T, .28, .04, .1, .01, 2), mat(T, '#37474f', { roughness: .85 }), [-.58, .68, .09]));
  [['#ffffff', .18], ['#fff176', .38], ['#ff8a80', .58], ['#81d4fa', .76]].forEach(([col, x]) => {
    g.add(mk(T, capsule(T, .018, .14, 8), mat(T, col, { roughness: .85 }), [x, .69, .09], [0, 0, 90 * D]));
  });
  // 三顆小磁鐵吸在黑板右上
  [['#ef5350', .78, 1.54], ['#ffca28', .78, 1.38], ['#42a5f5', .78, 1.22]].forEach(([col, x, y]) => {
    g.add(mk(T, new T.CylinderGeometry(.045, .045, .03, 16), mat(T, col, { roughness: .35 }), [x, y, .04], [90 * D, 0, 0]));
  });
  return g;
});

// 16. 電腦
W3D.add('computer', '電腦', '學校與文具', T => {
  const g = new T.Group();
  const silver = mat(T, '#dce4e8', { metalness: .65, roughness: .25 });
  const dark = mat(T, '#263238', { roughness: .38 });
  const white = mat(T, '#f5f7fa', { roughness: .38 });
  const screen = mat(T, '#4fc3f7', { roughness: .1, emissive: '#0288d1', emissiveIntensity: .35 });
  // 圓角金屬顯示器底座與支柱（貼地 y=0）
  g.add(mk(T, rbox(T, .66, .06, .46, .03, 3), silver, [0, .03, -.24]));
  g.add(mk(T, rbox(T, .18, .4, .1, .03, 3), silver, [0, .24, -.28]));
  // 圓角超薄螢幕外殼與桌面畫面
  g.add(mk(T, rbox(T, 1.56, .98, .1, .06, 4), dark, [0, .86, -.24]));
  g.add(mk(T, rbox(T, 1.44, .84, .04, .02, 2), screen, [0, .88, -.18]));
  g.add(mk(T, new T.SphereGeometry(.024, 12, 10), mat(T, '#69f0ae', { emissive: '#00e676', emissiveIntensity: .8 }), [0, 1.32, -.19]));
  // 螢幕上的雙視窗介面
  g.add(mk(T, rbox(T, .58, .4, .03, .02, 2), white, [-.22, .94, -.15]));
  g.add(mk(T, rbox(T, .58, .08, .035, .01, 2), mat(T, '#ffca28', { roughness: .3 }), [-.22, 1.1, -.145]));
  g.add(mk(T, rbox(T, .38, .34, .03, .02, 2), mat(T, '#fff9c4', { roughness: .3 }), [.36, .82, -.15]));
  // 圓角鍵盤與 12 顆獨立按鍵方塊
  g.add(mk(T, rbox(T, 1.18, .06, .44, .025, 3), white, [-.12, .03, .38], [6 * D, 0, 0]));
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      g.add(mk(T, rbox(T, .22, .03, .08, .01, 2), mat(T, '#cfd8dc', { roughness: .4 }), [-.48 + c * .25, .07 - r * .005, .26 + r * .11]));
    }
  }
  // 圓潤滑鼠與滾輪
  g.add(mk(T, new T.SphereGeometry(.125, 20, 16), white, [.72, .065, .38], [0, 0, 0], [.85, .52, 1.32]));
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .05, 12), dark, [.72, .12, .32], [0, 0, 90 * D]));
  return g;
});

// 17. 平板
W3D.add('tablet', '平板', '學校與文具', T => {
  const g = new T.Group();
  const body = mat(T, '#2c3a47', { roughness: .35, metalness: .3 });
  const silver = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  const screen = mat(T, '#eaf6ff', { roughness: .1 });
  // 簡潔支架（貼地 y=0）
  g.add(mk(T, rbox(T, .62, .05, .48, .02, 3), silver, [0, .025, -.12]));
  g.add(mk(T, rbox(T, .16, .64, .07, .02, 3), silver, [0, .34, -.26], [24 * D, 0, 0]));
  // 圓角平板機身（微仰朝 +z）
  const tab = new T.Group();
  tab.position.set(0, .64, .06);
  tab.rotation.x = -16 * D;
  tab.add(mk(T, rbox(T, 1.38, .98, .09, .06, 4), body));
  tab.add(mk(T, rbox(T, 1.22, .82, .04, .03, 3), screen, [0, 0, .04]));
  // 8 個圓角彩色 App 圖示 + 底部 Dock 欄
  const cols = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043', '#26c6da', '#ec407a'];
  cols.forEach((c, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    tab.add(mk(T, rbox(T, .19, .19, .04, .04, 3), mat(T, c, { roughness: .32 }), [-.39 + col * .26, .19 - row * .27, .055]));
  });
  tab.add(mk(T, rbox(T, .86, .1, .035, .04, 3), mat(T, '#cfd8dc', { roughness: .3 }), [0, -.32, .055]));
  tab.add(mk(T, new T.CylinderGeometry(.038, .038, .04, 18), silver, [.64, 0, .045], [90 * D, 0, 0]));
  // 觸控筆靠在平板右側
  g.add(mk(T, capsule(T, .032, .86, 12), mat(T, '#ffffff', { roughness: .3 }), [.86, .035, .14], [90 * D, 0, 12 * D]));
  g.add(mk(T, new T.ConeGeometry(.032, .12, 12), body, [.96, .035, .6], [90 * D, 0, 12 * D]));
  g.add(tab);
  return g;
});

// 18. 時鐘
W3D.add('clock', '時鐘', '學校與文具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .35 });
  const white = mat(T, '#ffffff', { roughness: .3 });
  const gold = mat(T, '#ffd24d', { metalness: .75, roughness: .2 });
  const dark = mat(T, '#212529', { roughness: .35 });
  // 雙金屬鬧鐘小腳（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .065, .16, 14), gold, [s * .38, .12, 0], [0, 0, -s * 24 * D]));
  });
  // 圓潤鐘殼、金屬邊框與雪白鐘面
  g.add(mk(T, new T.CylinderGeometry(.66, .66, .34, 32), red, [0, .78, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.64, .045, 12, 32), gold, [0, .78, .16]));
  g.add(mk(T, new T.CylinderGeometry(.57, .57, .36, 32), white, [0, .78, 0], [90 * D, 0, 0]));
  // 12 個立體鐘點刻度
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isMain = i % 3 === 0;
    g.add(mk(T, rbox(T, isMain ? .055 : .03, isMain ? .12 : .07, .03, .01, 2), isMain ? red : dark, [Math.sin(a) * .45, .78 + Math.cos(a) * .45, .19], [0, 0, -a]));
  }
  // 時針、分針、秒針與中心軸蓋
  g.add(mk(T, rbox(T, .055, .28, .03, .02, 2), dark, [-.08, .88, .21], [0, 0, 42 * D]));
  g.add(mk(T, rbox(T, .038, .38, .03, .015, 2), dark, [.08, .92, .22], [0, 0, -28 * D]));
  g.add(mk(T, rbox(T, .018, .42, .02, .005, 2), red, [.14, .7, .23], [0, 0, -120 * D]));
  g.add(mk(T, new T.SphereGeometry(.055, 16, 12), gold, [0, .78, .23]));
  // 頂部雙金屬鬧鈴、支架與敲鈴小錘
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .025, .18, 10), gold, [s * .42, 1.3, 0], [0, 0, -s * 34 * D]));
    g.add(mk(T, new T.SphereGeometry(.22, 22, 16, 0, Math.PI * 2, 0, Math.PI * .55), gold, [s * .48, 1.36, 0], [0, 0, -s * 34 * D]));
  });
  g.add(mk(T, capsule(T, .025, .2, 10), gold, [0, 1.5, 0]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 12), red, [0, 1.62, 0]));
  return g;
});

// 19. 獎盃
W3D.add('trophy', '獎盃', '學校與文具', T => {
  const g = new T.Group();
  const gold = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  const gold2 = mat(T, '#ffb81c', { metalness: .72, roughness: .24 });
  const base = mat(T, '#4e342e', { roughness: .42 });
  const base2 = mat(T, '#6d4c41', { roughness: .45 });
  // 圓角雙層木底座與金色銘牌（貼地 y=0）
  g.add(mk(T, rbox(T, .88, .18, .88, .05, 3), base, [0, .09, 0]));
  g.add(mk(T, rbox(T, .7, .24, .7, .05, 3), base2, [0, .29, 0]));
  g.add(mk(T, rbox(T, .46, .15, .04, .02, 2), gold, [0, .29, .36]));
  // 旋轉體（lathe）流線高腳金盃
  g.add(mk(T, lathe(T, [
    [0, .4], [.26, .4], [.22, .48], [.11, .6], [.14, .72],
    [.1, .82], [.22, .94], [.42, 1.24], [.48, 1.58], [.44, 1.58], [.36, 1.24], [0, .96]
  ], 30), gold));
  g.add(mk(T, new T.TorusGeometry(.46, .04, 12, 28), gold2, [0, 1.58, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.24, .03, 10, 24), gold2, [0, .86, 0], [90 * D, 0, 0]));
  // 左右優雅彎曲雙耳把手
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .44, 1.48, 0], [s * .7, 1.44, 0], [s * .68, 1.12, 0], [s * .34, 1.02, 0]], .048, 18, 12, false), gold));
  });
  // 正面立體大金星與周圍 4 顆閃亮小星
  g.add(mk(T, new T.OctahedronGeometry(.15, 0), mat(T, '#fff59d', { emissive: '#ffca28', emissiveIntensity: .35, metalness: .6 }), [0, 1.24, .44], [0, 0, 0], [1, 1, .38]));
  [[.24, 1.74, .18], [-.24, 1.78, .12], [0, 1.88, -.12], [.18, 1.68, -.2]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.OctahedronGeometry(.055, 0), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [x, y, z]));
  });
  return g;
});

// 20. 獎牌
W3D.add('medal', '獎牌', '學校與文具', T => {
  const g = new T.Group();
  const gold = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  const rim = mat(T, '#f5a623', { metalness: .72, roughness: .24 });
  const red = mat(T, '#e53935', { roughness: .58 });
  const blue = mat(T, '#1e88e5', { roughness: .58 });
  const white = mat(T, '#ffffff', { roughness: .55 });
  // 圓潤大金牌直接立於小巧金屬托架上（貼地 y=0）
  g.add(mk(T, rbox(T, .64, .08, .36, .03, 3), mat(T, '#37474f', { metalness: .5, roughness: .3 }), [0, .04, 0]));
  g.add(mk(T, new T.CylinderGeometry(.52, .52, .12, 32), gold, [0, .6, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.52, .055, 14, 32), rim, [0, .6, 0]));
  g.add(mk(T, new T.TorusGeometry(.39, .022, 10, 28), mat(T, '#fff59d', { metalness: .7, roughness: .2 }), [0, .6, .06]));
  // 浮雕星星與 8 顆裝飾星珠
  g.add(mk(T, new T.OctahedronGeometry(.22, 0), mat(T, '#fff59d', { emissive: '#ffca28', emissiveIntensity: .25, metalness: .6 }), [0, .6, .085], [0, 0, 0], [1, 1, .35]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), rim, [Math.cos(a) * .45, .6 + Math.sin(a) * .45, .065]));
  }
  // 吊環、橫扣與紅白藍三色 V 型緞帶
  g.add(mk(T, new T.TorusGeometry(.095, .026, 10, 20), rim, [0, 1.18, 0]));
  g.add(mk(T, rbox(T, .34, .07, .07, .02, 2), rim, [0, 1.24, 0]));
  g.add(mk(T, rbox(T, .24, .78, .05, .02, 2), red, [-.22, 1.58, 0], [0, 0, 22 * D]));
  g.add(mk(T, rbox(T, .24, .78, .05, .02, 2), blue, [.22, 1.58, 0], [0, 0, -22 * D]));
  g.add(mk(T, rbox(T, .08, .78, .058, .01, 2), white, [-.22, 1.58, 0], [0, 0, 22 * D]));
  g.add(mk(T, rbox(T, .08, .78, .058, .01, 2), white, [.22, 1.58, 0], [0, 0, -22 * D]));
  return g;
});
