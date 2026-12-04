/**
 * W3D 圖庫 3D 模型 - Batch 7（精修重做 4 個）
 *
 * 1. ambulance | 救護車 | 交通工具
 * 2. zongzi    | 粽子   | 節慶
 * 3. sailboat  | 帆船   | 交通工具
 * 4. pencil    | 鉛筆   | 學校與文具
 */

// 1. 救護車（台灣箱型救護車：紅腰線、雙側與車頂紅十字、紅藍警示燈、後門窗）
W3D.add('ambulance', '救護車', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#f8fafc', { roughness: .35 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const blue = mat(T, '#1e88e5', { roughness: .35 });
  const glass = mat(T, '#9ce2ff', { roughness: .1, metalness: .18 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const metal = mat(T, '#cfd8dc', { metalness: .75, roughness: .22 });
  const tire = mat(T, '#1e2124', { roughness: .75 });
  const lightY = mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 });
  const redGlow = mat(T, '#ff3b30', { emissive: '#e53935', emissiveIntensity: .65, roughness: .2 });
  const blueGlow = mat(T, '#2979ff', { emissive: '#1e88e5', emissiveIntensity: .65, roughness: .2 });
  // 箱型主車身與微斜車頭（台灣高頂救護車比例）
  g.add(mk(T, rbox(T, 1.32, 1.18, 1.88, .12, 4), white, [0, .88, -.26]));
  g.add(mk(T, rbox(T, 1.24, .88, .72, .12, 4), white, [0, .73, .88]));
  // 環繞車身的鮮明紅色腰線（兩側 + 後方 + 車頭）
  g.add(mk(T, rbox(T, 1.35, .14, 1.9, .03, 3), red, [0, .64, -.26]));
  g.add(mk(T, rbox(T, 1.27, .12, .74, .03, 3), red, [0, .58, .88]));
  // 前保險桿、水箱罩、帶框擋風玻璃與頭燈
  g.add(mk(T, rbox(T, 1.3, .14, .14, .04, 3), dark, [0, .34, 1.22]));
  g.add(mk(T, rbox(T, .64, .18, .06, .02, 2), dark, [0, .48, 1.24]));
  g.add(mk(T, rbox(T, 1.08, .44, .06, .02, 3), dark, [0, 1.0, 1.16], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, 1.0, .36, .07, .02, 3), glass, [0, 1.0, 1.17], [-18 * D, 0, 0]));
  // 車頭引擎蓋紅十字
  g.add(mk(T, rbox(T, .24, .04, .08, .01, 2), red, [0, .76, 1.23]));
  g.add(mk(T, rbox(T, .08, .04, .24, .01, 2), red, [0, .76, 1.23]));
  // 兩側駕駛窗、醫療艙窗、紅十字與門把
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), lightY, [s * .44, .52, 1.24]));
    g.add(mk(T, rbox(T, .05, .36, .46, .02, 2), dark, [s * .625, .96, .84]));
    g.add(mk(T, rbox(T, .06, .28, .38, .02, 2), glass, [s * .63, .96, .84]));
    g.add(mk(T, rbox(T, .08, .16, .07, .02, 2), dark, [s * .68, .96, 1.08]));
    // 兩側車身大紅十字
    g.add(mk(T, rbox(T, .05, .44, .15, .02, 2), red, [s * .665, 1.06, -.12]));
    g.add(mk(T, rbox(T, .05, .15, .44, .02, 2), red, [s * .665, 1.06, -.12]));
    // 兩側長條小窗與門把
    g.add(mk(T, rbox(T, .05, .26, .44, .02, 2), dark, [s * .665, 1.08, -.72]));
    g.add(mk(T, rbox(T, .06, .2, .38, .02, 2), glass, [s * .67, 1.08, -.72]));
    g.add(mk(T, rbox(T, .05, .05, .14, .01, 2), metal, [s * .675, .74, .42]));
  });
  // 後車門雙開門縫與兩扇後窗、尾燈
  g.add(mk(T, rbox(T, .03, .98, .04, .01, 2), dark, [0, .86, -1.2]));
  [-.32, .32].forEach(x => {
    g.add(mk(T, rbox(T, .42, .34, .05, .02, 2), dark, [x, 1.12, -1.2]));
    g.add(mk(T, rbox(T, .34, .26, .06, .02, 2), glass, [x, 1.12, -1.205]));
    g.add(mk(T, rbox(T, .18, .12, .06, .02, 2), red, [x * 1.4, .52, -1.2]));
  });
  // 車頂大紅十字 + 紅藍雙色警示燈排
  g.add(mk(T, rbox(T, .48, .05, .16, .02, 2), red, [0, 1.48, -.42]));
  g.add(mk(T, rbox(T, .16, .05, .48, .02, 2), red, [0, 1.48, -.42]));
  g.add(mk(T, rbox(T, .76, .06, .22, .02, 2), metal, [0, 1.48, .42]));
  g.add(mk(T, rbox(T, .32, .14, .18, .05, 3), redGlow, [-.22, 1.56, .42]));
  g.add(mk(T, rbox(T, .32, .14, .18, .05, 3), blueGlow, [.22, 1.56, .42]));
  // 四個車輪（貼地 y=0）
  [[-.66, .82], [.66, .82], [-.66, -.74], [.66, -.74]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .2, 24), tire, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .22, 20), metal, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .24, 16), blue, [x, .28, z], [0, 0, 90 * D]));
  });
  return g;
});

// 2. 粽子（台灣北部四角錐粽：深淺雙色片片包覆竹葉 + 葉脈 + 兩圈棉繩 + 繩結 + 旁配小粽子）
W3D.add('zongzi', '粽子', '節慶', T => {
  const g = new T.Group();
  const leafD = mat(T, '#2c6e31', { roughness: .62 });
  const leafL = mat(T, '#4ea34e', { roughness: .58 });
  const vein = mat(T, '#75bf67', { roughness: .6 });
  const twine = mat(T, '#f5e2ba', { roughness: .78 });
  // 製作單顆四角錐粽子的輔助函式（貼地 y=0）
  function makeZongzi(sc) {
    const z = new T.Group();
    // 飽滿四角錐核心體（4 面錐）
    z.add(mk(T, new T.ConeGeometry(.68 * sc, .92 * sc, 4), leafD, [0, .46 * sc, 0], [0, 45 * D, 0]));
    // 4 片深淺交錯包覆的大竹葉（貼合四個斜面，帶立體葉脈）
    for (let i = 0; i < 4; i++) {
      const a = i * 90 * D;
      const lm = i % 2 === 0 ? leafL : leafD;
      const side = new T.Group();
      side.rotation.y = a;
      // 葉片覆蓋斜面
      side.add(mk(T, rbox(T, .66 * sc, .82 * sc, .04 * sc, .02 * sc, 2), lm, [0, .42 * sc, .24 * sc], [-32 * D, 0, 0]));
      // 主葉脈與 3 條側葉脈
      side.add(mk(T, capsule(T, .014 * sc, .68 * sc, 8), vein, [0, .43 * sc, .26 * sc], [-32 * D, 0, 0]));
      [-.16, 0, .16].forEach(vy => {
        [-1, 1].forEach(s => {
          side.add(mk(T, capsule(T, .009 * sc, .22 * sc, 6), vein, [s * .11 * sc, (.43 + vy) * sc, (.26 - vy * .62) * sc], [-32 * D, 0, -s * 50 * D]));
        });
      });
      z.add(side);
    }
    // 兩圈棉繩緊緊繞綁在腰間（4 面貼合線）
    [.32, .48].forEach(ry => {
      const r = (.54 - ry * .38) * sc;
      z.add(mk(T, rbox(T, r * 1.48, .032 * sc, r * 1.48, .016 * sc, 2), twine, [0, ry * sc, 0]));
    });
    // 縱向綁繩從底部繞到頂端打結
    [0, 90 * D].forEach(ang => {
      z.add(mk(T, tube(T, [
        [Math.cos(ang) * .48 * sc, .04 * sc, Math.sin(ang) * .48 * sc],
        [Math.cos(ang) * .28 * sc, .52 * sc, Math.sin(ang) * .28 * sc],
        [0, .94 * sc, 0],
        [-Math.cos(ang) * .28 * sc, .52 * sc, -Math.sin(ang) * .28 * sc],
        [-Math.cos(ang) * .48 * sc, .04 * sc, -Math.sin(ang) * .48 * sc]
      ], .022 * sc, 16, 8, false), twine));
    });
    // 頂部繩結、蝴蝶結與垂下綿繩段
    z.add(mk(T, new T.SphereGeometry(.055 * sc, 14, 10), twine, [0, .94 * sc, 0]));
    [-1, 1].forEach(s => {
      z.add(mk(T, new T.TorusGeometry(.085 * sc, .02 * sc, 8, 16), twine, [s * .075 * sc, 1.0 * sc, 0], [0, 0, -s * 35 * D]));
      z.add(mk(T, tube(T, [[0, .94 * sc, 0], [s * .12 * sc, .84 * sc, .12 * sc], [s * .18 * sc, .72 * sc, .16 * sc]], .016 * sc, 10, 6, false), twine));
    });
    return z;
  }
  const big = makeZongzi(1.0);
  big.position.set(-.18, 0, .06);
  big.rotation.y = 14 * D;
  g.add(big);
  const small = makeZongzi(.66);
  small.position.set(.62, 0, -.14);
  small.rotation.y = -28 * D;
  g.add(small);
  return g;
});

// 3. 帆船（流線圓滑船身、彩色腰線、確實接在桅桿上的曲面主帆與前帆、淡藍小水花底座）
W3D.add('sailboat', '帆船', '交通工具', T => {
  const g = new T.Group();
  const hull = mat(T, '#ffffff', { roughness: .32 });
  const stripe1 = mat(T, '#1e88e5', { roughness: .35 });
  const stripe2 = mat(T, '#ff7043', { roughness: .35 });
  const deck = mat(T, '#d7a86e', { roughness: .58 });
  const mast = mat(T, '#8d5b34', { roughness: .55 });
  const sail1 = mat(T, '#fffdf2', { roughness: .72, side: 2 });
  const sail2 = mat(T, '#ff8a65', { roughness: .7, side: 2 });
  const water = mat(T, '#9ce2ff', { roughness: .18, metalness: .1 });
  // 淡藍色小水花底座（貼地 y=0）
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rx = Math.cos(a) * .68, rz = Math.sin(a) * 1.18;
    g.add(mk(T, new T.SphereGeometry(i % 2 ? .18 : .24, 16, 12), water, [rx, .08, rz], [0, 0, 0], [1.1, .45, 1.2]));
  }
  // 流線形圓滑船身（lathe 做出對稱流線殼體後橫向縮放為船型，再用彩色腰線環繞）
  const hullGeo = lathe(T, [
    [0, -1.22], [.28, -.95], [.48, -.42], [.54, .18], [.5, .72], [.38, 1.02], [0, 1.08]
  ], 30);
  g.add(mk(T, hullGeo, hull, [0, .44, -.04], [90 * D, 0, 0], [1, 1, .52]));
  // 彩色雙色腰線（貼合船身弧度）
  g.add(mk(T, new T.CylinderGeometry(.52, .48, .08, 28), stripe1, [0, .42, -.04], [0, 0, 0], [1.02, 1, 2.1]));
  g.add(mk(T, new T.CylinderGeometry(.53, .52, .05, 28), stripe2, [0, .48, -.04], [0, 0, 0], [1.02, 1, 2.1]));
  // 甲板與小船艙
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .06, 28), deck, [0, .54, -.04], [0, 0, 0], [.96, 1, 1.98]));
  g.add(mk(T, rbox(T, .54, .26, .64, .08, 3), hull, [0, .68, -.32]));
  g.add(mk(T, rbox(T, .48, .05, .58, .02, 2), stripe1, [0, .82, -.32]));
  // 中央桅桿與橫桁（確實插在甲板上）
  g.add(mk(T, capsule(T, .042, 2.06, 14), mast, [0, 1.54, .12]));
  g.add(mk(T, capsule(T, .028, 1.02, 12), mast, [0, .92, -.38], [90 * D, 0, 0]));
  // 曲面主帆（利用彎曲薄片分段確實接在桅桿與橫桁上，自然迎風鼓起）
  for (let i = 0; i < 6; i++) {
    const t = i / 6;
    const h = 1.52 * (1 - t * .82);
    const z = .08 - t * .88;
    const curveX = Math.sin(t * Math.PI) * .12;
    g.add(mk(T, rbox(T, .04, h, .18, .015, 2), sail1, [curveX, .94 + h / 2, z], [0, Math.cos(t * Math.PI) * 14 * D, 0]));
  }
  // 曲面三角前帆（確實接在桅桿頂與船首上）
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    const h = 1.28 * (1 - t * .82);
    const z = .16 + t * .74;
    const curveX = Math.sin(t * Math.PI) * .1;
    g.add(mk(T, rbox(T, .035, h, .17, .015, 2), sail2, [curveX, .92 + h / 2, z], [0, -Math.cos(t * Math.PI) * 14 * D, 0]));
  }
  // 前拉索與頂端小紅旗
  g.add(mk(T, tube(T, [[0, 2.46, .12], [0, 1.52, .56], [0, .58, 1.06]], .012, 14, 6, false), mat(T, '#cfd8dc', { metalness: .7 })));
  g.add(mk(T, rbox(T, .03, .16, .28, .01, 2), mat(T, '#e53935', { roughness: .5 }), [0, 2.52, -.02]));
  return g;
});

// 4. 鉛筆（乾淨無黑線！六角形筆桿、木頭筆尖、黑筆芯、壓紋金屬圈、粉紅橡皮擦，斜躺在地上）
W3D.add('pencil', '鉛筆', '學校與文具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const stripe = mat(T, '#f5a623', { roughness: .42 });
  const wood = mat(T, '#f5d6a7', { roughness: .65 });
  const lead = mat(T, '#263238', { roughness: .35 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const ring = mat(T, '#90a4ae', { metalness: .7, roughness: .25 });
  const pink = mat(T, '#ff8da3', { roughness: .65 });
  // 六角形鉛筆斜斜躺在地面 y=0 上（CylinderGeometry 6 段）
  const p = new T.Group();
  p.position.set(0, .18, 0);
  p.rotation.set(0, 22 * D, 90 * D);
  // 六角黃色筆桿 + 6 條稜邊加強線
  p.add(mk(T, new T.CylinderGeometry(.18, .18, 1.78, 6), yellow, [0, 0, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 30 * D;
    p.add(mk(T, rbox(T, .026, 1.72, .02, .005, 2), stripe, [Math.cos(a) * .158, 0, Math.sin(a) * .158], [0, -a, 0]));
  }
  // 削過的木頭筆尖 + 黑色筆芯
  p.add(mk(T, new T.ConeGeometry(.18, .44, 6), wood, [0, -1.11, 0], [180 * D, 0, 0]));
  p.add(mk(T, new T.ConeGeometry(.065, .17, 16), lead, [0, -1.25, 0], [180 * D, 0, 0]));
  // 金屬套環與 4 道壓紋
  p.add(mk(T, new T.CylinderGeometry(.184, .184, .26, 24), metal, [0, 1.02, 0]));
  [.93, .99, 1.05, 1.11].forEach(y => {
    p.add(mk(T, new T.TorusGeometry(.185, .013, 8, 24), ring, [0, y, 0], [90 * D, 0, 0]));
  });
  // 圓潤粉紅色橡皮擦尾
  p.add(mk(T, capsule(T, .172, .16, 18), pink, [0, 1.24, 0]));
  g.add(p);
  return g;
});
