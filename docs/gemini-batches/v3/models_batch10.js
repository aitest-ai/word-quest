/**
 * W3D 圖庫 3D 模型 - Batch 10（動物：昆蟲與小動物，共 20 個）
 *
 * 1.  rhinoceros_beetle | 獨角仙 | 動物
 * 2.  bee               | 蜜蜂   | 動物
 * 3.  ant               | 螞蟻   | 動物
 * 4.  snail             | 蝸牛   | 動物
 * 5.  dragonfly         | 蜻蜓   | 動物
 * 6.  caterpillar       | 毛毛蟲 | 動物
 * 7.  hedgehog          | 刺蝟   | 動物
 * 8.  squirrel          | 松鼠   | 動物
 * 9.  raccoon           | 浣熊   | 動物
 * 10. koala             | 無尾熊 | 動物
 * 11. kangaroo          | 袋鼠   | 動物
 * 12. tiger             | 老虎   | 動物
 * 13. zebra             | 斑馬   | 動物
 * 14. hippo             | 河馬   | 動物
 * 15. monkey            | 猴子   | 動物
 * 16. parrot            | 鸚鵡   | 動物
 * 17. swan              | 天鵝   | 動物
 * 18. duck              | 鴨子   | 動物
 * 19. horse             | 馬     | 動物
 * 20. camel             | 駱駝   | 動物
 */

// 1. 獨角仙
W3D.add('rhinoceros_beetle', '獨角仙', '動物', T => {
  const g = new T.Group();
  const shell = mat(T, '#5c2c16', { roughness: .22, metalness: .18 });
  const dark = mat(T, '#2c160c', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 六隻關節腳（貼地 y=0）
  [-.26, 0, .26].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, tube(T, [[s * .3, .28, z], [s * .56, .24, z], [s * .66, .04, z]], .036, 12, 8, false), dark));
    });
  });
  // 光澤甲蟲腹背與前胸背板
  g.add(mk(T, new T.SphereGeometry(.46, 26, 20), shell, [0, .44, -.18], [0, 0, 0], [.92, .72, 1.32]));
  g.add(mk(T, tube(T, [[0, .74, .18], [0, .72, -.42], [0, .46, -.78]], .018, 14, 8, false), dark));
  g.add(mk(T, new T.SphereGeometry(.36, 24, 18), shell, [0, .44, .38], [0, 0, 0], [.95, .75, .95]));
  // 標誌性向上彎曲大獨角（帶 Y 字分叉！）
  g.add(mk(T, tube(T, [[0, .42, .62], [0, .64, .98], [0, .98, 1.06]], .065, 18, 12, false), dark));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.045, .2, 12), dark, [s * .07, 1.06, 1.06], [0, 0, -s * 24 * D]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), eyeW, [s * .22, .48, .66]));
    g.add(mk(T, new T.SphereGeometry(.035, 12, 10), dark, [s * .24, .48, .69]));
  });
  return g;
});

// 2. 蜜蜂
W3D.add('bee', '蜜蜂', '動物', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffd43b', { roughness: .5 });
  const black = mat(T, '#241e1c', { roughness: .55 });
  const wing = mat(T, '#e3f5ff', { transparent: true, opacity: .75, roughness: .15 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 六隻小腳直接站於地面 y=0（無多餘底座）
  [-.14, .06, .24].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, tube(T, [[s * .24, .28, z], [s * .32, .14, z], [s * .28, .03, z]], .026, 10, 8, false), black));
    });
  });
  // 圓潤黃黑相間蜜蜂身體
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), yellow, [0, .54, -.06], [0, 0, 0], [.92, .92, 1.28]));
  [-.26, -.04, .18].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(i === 1 ? .39 : .34, .052, 10, 24), black, [0, .54, z], [0, 0, 0], [.92, .92, 1]));
  });
  g.add(mk(T, new T.ConeGeometry(.06, .18, 12), black, [0, .52, -.64], [-90 * D, 0, 0]));
  // 圓頭、大眼、觸角與雙對半透明翅膀
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18), black, [0, .64, .46]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.085, 16, 12), white, [s * .14, .7, .68]));
    g.add(mk(T, new T.SphereGeometry(.052, 14, 10), black, [s * .14, .7, .74]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .125, .72, .78]));
    g.add(mk(T, tube(T, [[s * .08, .86, .52], [s * .16, 1.06, .62], [s * .24, 1.08, .6]], .018, 12, 8, false), black));
    g.add(mk(T, new T.SphereGeometry(.32, 18, 12), wing, [s * .44, .98, -.06], [12 * D, -s * 16 * D, -s * 24 * D], [1.2, .12, .65]));
    g.add(mk(T, new T.SphereGeometry(.22, 16, 10), wing, [s * .34, .92, -.28], [12 * D, -s * 12 * D, -s * 20 * D], [1.1, .12, .55]));
  });
  return g;
});

// 3. 螞蟻
W3D.add('ant', '螞蟻', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#8c2d19', { roughness: .38 });
  const dark = mat(T, '#4a180d', { roughness: .45 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 六隻細長折角螞蟻腳（貼地 y=0）
  [-.14, .06, .26].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, tube(T, [[s * .18, .36, z], [s * .48, .44, z], [s * .62, .03, z]], .032, 14, 8, false), dark));
    });
  });
  // 頭、胸、大圓腹三節身體
  g.add(mk(T, new T.SphereGeometry(.38, 24, 18), body, [0, .54, -.44], [0, 0, 0], [.9, .86, 1.18]));
  g.add(mk(T, new T.SphereGeometry(.22, 20, 16), body, [0, .48, .08], [0, 0, 0], [.85, .85, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.28, 22, 18), body, [0, .62, .54]));
  // 折角觸角、大眼與大顎
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .1, .82, .64], [s * .22, 1.06, .74], [s * .3, .98, .92]], .02, 14, 8, false), dark));
    g.add(mk(T, new T.SphereGeometry(.072, 14, 12), white, [s * .14, .68, .76]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), mat(T, '#111', { roughness: .1 }), [s * .15, .68, .81]));
    g.add(mk(T, new T.ConeGeometry(.04, .14, 10), dark, [s * .08, .5, .84], [85 * D, -s * 22 * D, 0]));
  });
  return g;
});

// 4. 蝸牛
W3D.add('snail', '蝸牛', '動物', T => {
  const g = new T.Group();
  const skin = mat(T, '#f5d078', { roughness: .5 });
  const shell = mat(T, '#d97a38', { roughness: .38 });
  const stripe = mat(T, '#8d4218', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  // 柔軟流線身體（貼地 y=0）
  g.add(mk(T, capsule(T, .22, 1.18, 20), skin, [0, .2, 0], [90 * D, 0, 0], [1, 1, .82]));
  g.add(mk(T, new T.SphereGeometry(.24, 22, 18), skin, [0, .42, .68]));
  // 圓潤螺旋紋殼
  g.add(mk(T, new T.SphereGeometry(.52, 26, 20), shell, [0, .66, -.12], [0, 0, 0], [.82, 1, 1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.32, .055, 12, 24), stripe, [s * .34, .66, -.12], [0, 90 * D, 0]));
    g.add(mk(T, new T.TorusGeometry(.16, .04, 10, 18), stripe, [s * .38, .66, -.12], [0, 90 * D, 0]));
    // 兩支可愛眼柄與大眼
    g.add(mk(T, tube(T, [[s * .1, .6, .74], [s * .16, .88, .82]], .032, 12, 8, false), skin));
    g.add(mk(T, new T.SphereGeometry(.085, 16, 12), white, [s * .16, .94, .84]));
    g.add(mk(T, new T.SphereGeometry(.05, 14, 10), dark, [s * .16, .94, .9]));
  });
  return g;
});

// 5. 蜻蜓
W3D.add('dragonfly', '蜻蜓', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#26a69a', { roughness: .32, metalness: .15 });
  const tail = mat(T, '#1565c0', { roughness: .35 });
  const wing = mat(T, '#dff6ff', { transparent: true, opacity: .72, roughness: .1 });
  const eye = mat(T, '#ff7043', { roughness: .18 });
  // 小樹枝棲點（貼地 y=0）
  g.add(mk(T, capsule(T, .055, .96, 12), mat(T, '#8d5b34', { roughness: .75 }), [0, .055, .28], [0, 0, 90 * D]));
  [-.06, .12].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, tube(T, [[s * .16, .42, z + .2], [s * .22, .22, z + .26], [s * .16, .06, z + .28]], .022, 10, 8, false), mat(T, '#263238')));
    });
  });
  // 圓潤胸部、細長節狀尾巴與大複眼
  g.add(mk(T, new T.SphereGeometry(.26, 22, 18), body, [0, .54, .32], [0, 0, 0], [.92, .92, 1.25]));
  g.add(mk(T, new T.SphereGeometry(.22, 20, 16), body, [0, .6, .68]));
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, capsule(T, .075 - i * .004, .18, 12), i % 2 ? body : tail, [0, .52, -.02 - i * .22], [90 * D, 0, 0]));
  }
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.12, 18, 14), eye, [s * .15, .64, .76]));
    g.add(mk(T, new T.SphereGeometry(.56, 20, 12), wing, [s * .66, .74, .34], [0, -s * 10 * D, s * 10 * D], [1.25, .08, .28]));
    g.add(mk(T, new T.SphereGeometry(.48, 20, 12), wing, [s * .58, .72, .1], [0, s * 14 * D, s * 8 * D], [1.2, .08, .26]));
  });
  return g;
});

// 6. 毛毛蟲
W3D.add('caterpillar', '毛毛蟲', '動物', T => {
  const g = new T.Group();
  const c1 = mat(T, '#62c45e', { roughness: .52 });
  const c2 = mat(T, '#8ce06c', { roughness: .52 });
  const head = mat(T, '#ef5350', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  // 7 節波浪起伏圓球身體（貼地 y=0）
  const segs = [
    [0, .38, .66, .34, head],
    [0, .3, .36, .28, c1], [0, .38, .08, .28, c2], [0, .46, -.2, .28, c1],
    [0, .34, -.48, .27, c2], [0, .26, -.74, .25, c1], [0, .24, -.98, .22, c2]
  ];
  segs.forEach(([x, y, z, r, m], i) => {
    g.add(mk(T, new T.SphereGeometry(r, 22, 16), m, [x, y, z]));
    if (i > 0 && i < 6) {
      [-1, 1].forEach(s => {
        g.add(mk(T, capsule(T, .045, .14, 10), mat(T, '#ffca28', { roughness: .4 }), [s * .18, .08, z]));
      });
    }
  });
  // 可愛觸角與笑臉
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .12, .66, .72], [s * .18, .88, .82]], .024, 12, 8, false), mat(T, '#ffca28', { roughness: .4 })));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#ffca28', { roughness: .4 }), [s * .18, .9, .82]));
    g.add(mk(T, new T.SphereGeometry(.082, 16, 12), white, [s * .14, .44, .92]));
    g.add(mk(T, new T.SphereGeometry(.05, 14, 10), dark, [s * .14, .44, .97]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .125, .46, 1.01]));
  });
  return g;
});

// 7. 刺蝟
W3D.add('hedgehog', '刺蝟', '動物', T => {
  const g = new T.Group();
  const face = mat(T, '#f5d9b8', { roughness: .75 });
  const spine = mat(T, '#6e4a32', { roughness: .72 });
  const dark = mat(T, '#241a14', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  const pink = mat(T, '#ff9aa8', { roughness: .55 });
  // 圓滾滾身體與小短腳（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), spine, [0, .54, -.12], [0, 0, 0], [1, .92, 1.15]));
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), face, [0, .44, .44], [0, 0, 0], [.96, .82, .92]));
  // 20 根立體小刺錐（圓潤可愛）
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const row = i % 3;
    const y = .58 + row * .26;
    const rad = .48 - row * .12;
    if (Math.sin(a) < .55) {
      g.add(mk(T, new T.ConeGeometry(.1, .28, 12), spine, [Math.cos(a) * rad, y, -.14 + Math.sin(a) * rad], [Math.sin(a) * 55 * D, 0, -Math.cos(a) * 55 * D]));
    }
  }
  [[-.26, .34], [.26, .34], [-.26, -.36], [.26, -.36]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .08, .12, 12), face, [x, .08, z], [90 * D, 0, 0]));
  });
  // 尖鼻、圓耳、黑亮大眼
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), dark, [0, .48, .84]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), face, [s * .28, .74, .42], [0, 0, 0], [1, 1, .45]));
    g.add(mk(T, new T.SphereGeometry(.068, 16, 12), dark, [s * .16, .54, .74]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .145, .56, .79]));
    g.add(mk(T, new T.SphereGeometry(.06, 12, 10), pink, [s * .26, .42, .7], [0, 0, 0], [1.1, .65, .45]));
  });
  return g;
});

// 8. 松鼠
W3D.add('squirrel', '松鼠', '動物', T => {
  const g = new T.Group();
  const fur = mat(T, '#d67c38', { roughness: .75 });
  const cream = mat(T, '#fff2dc', { roughness: .78 });
  const dark = mat(T, '#241812', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 坐姿身體與大腳掌（貼地 y=0）
  g.add(mk(T, capsule(T, .34, .44, 18), fur, [0, .54, 0], [16 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), cream, [0, .52, .22], [0, 0, 0], [.9, 1.05, .65]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .09, .24, 12), fur, [s * .22, .09, .22], [90 * D, s * 16 * D, 0]));
    g.add(mk(T, capsule(T, .08, .24, 12), fur, [s * .22, .68, .32], [48 * D, 0, -s * 14 * D]));
  });
  // 手裡抱著一顆小橡實！
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), mat(T, '#c88a4b', { roughness: .5 }), [0, .62, .48]));
  g.add(mk(T, new T.SphereGeometry(.135, 16, 12, 0, Math.PI * 2, 0, Math.PI * .5), mat(T, '#6d4c41', { roughness: .7 }), [0, .64, .48]));
  // 圓頭、尖耳與超蓬鬆大捲尾
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), fur, [0, 1.08, .18]));
  g.add(mk(T, new T.SphereGeometry(.05, 12, 10), dark, [0, 1.06, .5]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.1, .24, 14), fur, [s * .2, 1.42, .14], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.068, 16, 12), white, [s * .14, 1.14, .44]));
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), dark, [s * .14, 1.14, .48]));
  });
  g.add(mk(T, tube(T, [[0, .36, -.28], [0, .78, -.68], [0, 1.38, -.62], [0, 1.62, -.28]], .24, 24, 16, false), fur));
  return g;
});

// 9. 浣熊
W3D.add('raccoon', '浣熊', '動物', T => {
  const g = new T.Group();
  const gray = mat(T, '#788490', { roughness: .78 });
  const dark = mat(T, '#262b30', { roughness: .78 });
  const white = mat(T, '#f5f5f5', { roughness: .78 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤膠囊身體與四肢（貼地 y=0）
  g.add(mk(T, capsule(T, .38, .54, 18), gray, [0, .6, -.04], [90 * D, 0, 0]));
  [[-.22, .26], [.22, .26], [-.22, -.34], [.22, -.34]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .095, .26, 14), dark, [x, .26, z]));
  });
  // 圓頭、尖耳與標誌性黑眼罩
  g.add(mk(T, new T.SphereGeometry(.38, 24, 18), gray, [0, 1.06, .46], [0, 0, 0], [1.08, .92, .96]));
  g.add(mk(T, new T.SphereGeometry(.18, 18, 14), white, [0, .98, .82], [0, 0, 0], [1.05, .8, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.058, 14, 10), dark, [0, 1.02, .99]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.13, .26, 14), white, [s * .26, 1.4, .44], [0, 0, -s * 16 * D]));
    g.add(mk(T, new T.SphereGeometry(.14, 16, 12), dark, [s * .16, 1.1, .76], [0, 0, -s * 16 * D], [1.15, .82, .45]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), eyeW, [s * .16, 1.11, .81]));
    g.add(mk(T, new T.SphereGeometry(.035, 12, 10), mat(T, '#111', { roughness: .1 }), [s * .16, 1.11, .845]));
  });
  // 蓬鬆黑白環紋尾巴
  g.add(mk(T, tube(T, [[0, .64, -.5], [0, .78, -.88], [0, 1.02, -1.1]], .16, 18, 14, false), gray));
  [-.68, -.92].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(.158, .035, 10, 18), dark, [0, .7 + i * .16, z]));
  });
  return g;
});

// 10. 無尾熊
W3D.add('koala', '無尾熊', '動物', T => {
  const g = new T.Group();
  const gray = mat(T, '#8d99a6', { roughness: .82 });
  const white = mat(T, '#f8f9fa', { roughness: .82 });
  const nose = mat(T, '#2b2d33', { roughness: .42 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 坐姿圓潤身體與雙手雙腳（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.48, 26, 20), gray, [0, .52, 0], [0, 0, 0], [.96, 1.08, .92]));
  g.add(mk(T, new T.SphereGeometry(.32, 20, 16), white, [0, .5, .24], [0, 0, 0], [.9, 1.02, .65]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .14, .28, 14), gray, [s * .34, .16, .28], [84 * D, s * 18 * D, 0]));
    g.add(mk(T, capsule(T, .12, .32, 14), gray, [s * .44, .76, .16], [42 * D, 0, -s * 24 * D]));
  });
  // 圓頭、毛茸茸大圓耳與招牌黑色大橢圓鼻子！
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), gray, [0, 1.24, .08], [0, 0, 0], [1.06, .96, .96]));
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), nose, [0, 1.2, .48], [0, 0, 0], [.82, 1.28, .75]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.22, 20, 16), gray, [s * .42, 1.4, .02], [0, 0, 0], [1, 1, .45]));
    g.add(mk(T, new T.SphereGeometry(.15, 16, 12), white, [s * .42, 1.38, .08], [0, 0, 0], [1, 1, .35]));
    g.add(mk(T, new T.SphereGeometry(.07, 16, 12), nose, [s * .2, 1.3, .42]));
    g.add(mk(T, new T.SphereGeometry(.024, 10, 8), eyeW, [s * .185, 1.32, .475]));
  });
  return g;
});

// 11. 袋鼠
W3D.add('kangaroo', '袋鼠', '動物', T => {
  const g = new T.Group();
  const fur = mat(T, '#d68942', { roughness: .75 });
  const belly = mat(T, '#faebd2', { roughness: .78 });
  const dark = mat(T, '#241a14', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 站立身體、育兒袋與裡面探頭的小袋鼠寶寶！
  g.add(mk(T, capsule(T, .38, .54, 20), fur, [0, .74, -.04], [14 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.28, 20, 16), belly, [0, .64, .22], [0, 0, 0], [.96, 1.1, .75]));
  g.add(mk(T, new T.SphereGeometry(.15, 16, 12), fur, [0, .86, .34]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.045, .12, 10), fur, [s * .08, 1.0, .32]));
    g.add(mk(T, new T.SphereGeometry(.026, 10, 8), dark, [s * .06, .88, .47]));
    // 強壯後腳與大腳掌（貼地 y=0）
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14), fur, [s * .28, .36, -.08], [0, 0, 0], [.75, 1.15, 1.1]));
    g.add(mk(T, capsule(T, .085, .44, 14), fur, [s * .28, .085, .24], [90 * D, 0, 0]));
    // 小前爪
    g.add(mk(T, capsule(T, .07, .24, 12), fur, [s * .26, .98, .28], [62 * D, 0, 0]));
  });
  // 長粗尾巴貼地支撐、長臉與長耳
  g.add(mk(T, tube(T, [[0, .44, -.26], [0, .18, -.78], [0, .12, -1.24]], .13, 18, 12, false), fur));
  g.add(mk(T, new T.SphereGeometry(.26, 22, 18), fur, [0, 1.38, .18], [0, 0, 0], [.9, .92, 1.28]));
  g.add(mk(T, new T.SphereGeometry(.05, 12, 10), dark, [0, 1.36, .52]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .065, .24, 12), fur, [s * .14, 1.72, .06], [-10 * D, 0, -s * 14 * D], [1, 1, .5]));
    g.add(mk(T, new T.SphereGeometry(.06, 14, 12), white, [s * .14, 1.44, .38]));
    g.add(mk(T, new T.SphereGeometry(.038, 12, 10), dark, [s * .15, 1.44, .42]));
  });
  return g;
});

// 12. 老虎
W3D.add('tiger', '老虎', '動物', T => {
  const g = new T.Group();
  const orange = mat(T, '#f5821f', { roughness: .72 });
  const black = mat(T, '#241e1c', { roughness: .75 });
  const white = mat(T, '#fff9f0', { roughness: .75 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤老虎身體與黑虎紋
  g.add(mk(T, capsule(T, .4, .64, 20), orange, [0, .68, -.06], [90 * D, 0, 0], [.96, 1, .94]));
  g.add(mk(T, new T.SphereGeometry(.3, 20, 16), white, [0, .6, .32], [0, 0, 0], [.9, .9, .75]));
  [-.26, -.02, .22].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.39, .035, 10, 24, Math.PI * .78), black, [0, .7, z], [0, 0, 20 * D]));
  });
  // 四肢與虎掌
  [[-.24, .32], [.24, .32], [-.24, -.4], [.24, -.4]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .11, .3, 14), orange, [x, .34, z]));
    g.add(mk(T, new T.SphereGeometry(.12, 18, 14), white, [x, .09, z + .04], [0, 0, 0], [1, .72, 1.2]));
  });
  // 圓頭、白頰、額頭「王」字紋！
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), orange, [0, 1.14, .54], [0, 0, 0], [1.08, .96, .96]));
  g.add(mk(T, rbox(T, .18, .035, .04, .01, 2), black, [0, 1.44, .82], [-25 * D, 0, 0]));
  g.add(mk(T, rbox(T, .15, .035, .04, .01, 2), black, [0, 1.38, .86], [-25 * D, 0, 0]));
  g.add(mk(T, rbox(T, .035, .14, .04, .01, 2), black, [0, 1.39, .85], [-25 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 10), mat(T, '#ff7b9c', { roughness: .5 }), [0, 1.08, .96]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.13, 16, 12), orange, [s * .32, 1.5, .5]));
    g.add(mk(T, new T.SphereGeometry(.078, 16, 12), eyeW, [s * .16, 1.2, .88]));
    g.add(mk(T, new T.SphereGeometry(.052, 14, 12), black, [s * .16, 1.2, .93]));
    g.add(mk(T, new T.SphereGeometry(.12, 14, 12), white, [s * .12, 1.02, .9]));
  });
  g.add(mk(T, tube(T, [[0, .78, -.6], [0, .96, -.92], [.08, 1.22, -.92]], .068, 18, 10, false), orange));
  return g;
});

// 13. 斑馬
W3D.add('zebra', '斑馬', '動物', T => {
  const g = new T.Group();
  const white = mat(T, '#fafaf8', { roughness: .72 });
  const black = mat(T, '#24262b', { roughness: .72 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 身體與黑白條紋環
  g.add(mk(T, capsule(T, .38, .66, 20), white, [0, .86, -.08], [90 * D, 0, 0], [.94, 1, .94]));
  [-.32, -.12, .08, .28].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.365, .032, 10, 24), black, [0, .86, z], [0, 0, 0], [.94, 1, 1]));
  });
  // 四條膠囊長腿與黑蹄
  [[-.22, .34], [.22, .34], [-.22, -.44], [.22, -.44]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .085, .56, 14), white, [x, .42, z]));
    g.add(mk(T, new T.CylinderGeometry(.085, .095, .12, 18), black, [x, .06, z]));
  });
  // 脖子、立起鬃毛、頭與黑白吻部
  g.add(mk(T, capsule(T, .19, .48, 16), white, [0, 1.24, .38], [26 * D, 0, 0]));
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, rbox(T, .07, .14, .12, .02, 2), i % 2 ? white : black, [0, 1.12 + i * .13, .16 + i * .06]));
  }
  g.add(mk(T, new T.SphereGeometry(.28, 22, 18), white, [0, 1.54, .58], [0, 0, 0], [.92, .94, 1.32]));
  g.add(mk(T, new T.SphereGeometry(.2, 18, 14), black, [0, 1.46, .92], [0, 0, 0], [.94, .82, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.075, .22, 14), white, [s * .16, 1.84, .48], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), eyeW, [s * .2, 1.6, .74]));
    g.add(mk(T, new T.SphereGeometry(.042, 12, 10), black, [s * .22, 1.6, .78]));
  });
  g.add(mk(T, tube(T, [[0, .86, -.66], [0, .62, -.82], [0, .38, -.82]], .035, 14, 8, false), black));
  return g;
});

// 14. 河馬
W3D.add('hippo', '河馬', '動物', T => {
  const g = new T.Group();
  const purple = mat(T, '#9e8cb8', { roughness: .52 });
  const pink = mat(T, '#f4b5c4', { roughness: .55 });
  const white = mat(T, '#ffffff', { roughness: .2 });
  const dark = mat(T, '#241e28', { roughness: .1 });
  // 圓滾滾胖身體（貼地 y=0）
  g.add(mk(T, capsule(T, .54, .68, 22), purple, [0, .74, -.08], [90 * D, 0, 0], [1.02, 1, .92]));
  [[-.34, .34], [.34, .34], [-.34, -.42], [.34, -.42]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .17, .24, 16), purple, [x, .28, z]));
    g.add(mk(T, new T.CylinderGeometry(.175, .185, .1, 20), purple, [x, .05, z]));
  });
  // 大大圓潤河馬嘴與小方白牙
  g.add(mk(T, new T.SphereGeometry(.46, 24, 18), purple, [0, .98, .58]));
  g.add(mk(T, rbox(T, .74, .44, .54, .18, 4), pink, [0, .86, 1.02]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 12, 10), mat(T, '#8a5a68', { roughness: .5 }), [s * .16, 1.04, 1.24]));
    g.add(mk(T, rbox(T, .08, .09, .05, .02, 2), white, [s * .2, .68, 1.26]));
    g.add(mk(T, new T.SphereGeometry(.085, 16, 12), purple, [s * .28, 1.42, .52]));
    g.add(mk(T, new T.SphereGeometry(.08, 16, 12), white, [s * .22, 1.18, .92]));
    g.add(mk(T, new T.SphereGeometry(.05, 14, 10), dark, [s * .22, 1.18, .97]));
  });
  return g;
});

// 15. 猴子
W3D.add('monkey', '猴子', '動物', T => {
  const g = new T.Group();
  const fur = mat(T, '#9c5a2e', { roughness: .75 });
  const skin = mat(T, '#f7cbb2', { roughness: .58 });
  const dark = mat(T, '#241a14', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 坐姿身體與手腳（貼地 y=0）
  g.add(mk(T, capsule(T, .34, .42, 18), fur, [0, .54, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), skin, [0, .52, .18], [0, 0, 0], [.9, 1.08, .65]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .11, .28, 14), fur, [s * .28, .15, .26], [84 * D, s * 18 * D, 0]));
    g.add(mk(T, capsule(T, .09, .34, 14), fur, [s * .38, .72, .12], [32 * D, 0, -s * 24 * D]));
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), skin, [s * .48, .54, .24]));
  });
  // 頭、淺色臉盤、大圓耳與長捲尾
  g.add(mk(T, new T.SphereGeometry(.38, 24, 18), fur, [0, 1.14, .06]));
  g.add(mk(T, new T.SphereGeometry(.28, 22, 16), skin, [0, 1.08, .28], [0, 0, 0], [1.05, .9, .7]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 18, 14), fur, [s * .4, 1.16, .04], [0, 0, 0], [1, 1, .4]));
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), skin, [s * .4, 1.16, .08], [0, 0, 0], [1, 1, .35]));
    g.add(mk(T, new T.SphereGeometry(.07, 16, 12), white, [s * .13, 1.18, .44]));
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), dark, [s * .13, 1.18, .48]));
  });
  g.add(mk(T, tube(T, [[0, .38, -.28], [0, .66, -.66], [.18, 1.08, -.74], [.32, 1.24, -.54]], .055, 22, 10, false), fur));
  return g;
});

// 16. 鸚鵡
W3D.add('parrot', '鸚鵡', '動物', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .42 });
  const blue = mat(T, '#1e88e5', { roughness: .42 });
  const yellow = mat(T, '#ffca28', { roughness: .42 });
  const beak = mat(T, '#37474f', { roughness: .35 });
  const white = mat(T, '#ffffff', { roughness: .2 });
  // 棲木與雙爪（貼地 y=0）
  g.add(mk(T, capsule(T, .055, .92, 12), mat(T, '#8d5b34', { roughness: .75 }), [0, .055, .04], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .035, .18, 10), mat(T, '#90a4ae', { roughness: .6 }), [s * .15, .18, .04]));
  });
  // 亮紅身體、藍黃雙翼與鉤狀大喙
  g.add(mk(T, capsule(T, .32, .48, 20), red, [0, .62, .02], [28 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 22, 18), red, [0, 1.08, .16]));
  g.add(mk(T, new T.ConeGeometry(.1, .26, 16), beak, [0, 1.02, .46], [110 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 18, 14), blue, [s * .32, .62, 0], [28 * D, 0, -s * 12 * D], [.36, 1.15, .95]));
    g.add(mk(T, new T.SphereGeometry(.16, 16, 12), yellow, [s * .34, .78, .06], [28 * D, 0, 0], [.3, .7, .75]));
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), white, [s * .18, 1.12, .26], [0, 0, 0], [.5, .9, 1]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), mat(T, '#111', { roughness: .1 }), [s * .21, 1.12, .29]));
  });
  g.add(mk(T, tube(T, [[0, .38, -.16], [0, .24, -.64], [0, .16, -1.04]], .075, 16, 10, false), blue));
  return g;
});

// 17. 天鵝
W3D.add('swan', '天鵝', '動物', T => {
  const g = new T.Group();
  const white = mat(T, '#ffffff', { roughness: .48 });
  const beak = mat(T, '#ff8f00', { roughness: .35 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  // 優雅湖面天鵝身（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.5, 26, 20), white, [0, .38, -.08], [0, 0, 0], [.88, .72, 1.38]));
  // 兩側微微張開的白翅膀
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.36, 20, 16), white, [s * .38, .54, -.12], [18 * D, -s * 14 * D, -s * 18 * D], [.38, .82, 1.3]));
  });
  // S 型修長天鵝頸與頭
  g.add(mk(T, tube(T, [[0, .48, .44], [0, .86, .58], [0, 1.28, .42], [0, 1.44, .64]], .105, 24, 14, false), white));
  g.add(mk(T, new T.SphereGeometry(.17, 20, 16), white, [0, 1.44, .72]));
  g.add(mk(T, new T.ConeGeometry(.065, .22, 14), beak, [0, 1.42, .94], [96 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.038, 12, 10), dark, [s * .12, 1.48, .82]));
  });
  return g;
});

// 18. 鴨子
W3D.add('duck', '鴨子', '動物', T => {
  const g = new T.Group();
  const white = mat(T, '#fffdf5', { roughness: .65 });
  const orange = mat(T, '#ff8f00', { roughness: .4 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 兩隻橘蹼足（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .045, .18, 10), orange, [s * .18, .15, 0]));
    g.add(mk(T, rbox(T, .2, .05, .26, .02, 2), orange, [s * .18, .025, .08]));
  });
  // 圓潤鴨身、翹尾與雙翼
  g.add(mk(T, new T.SphereGeometry(.46, 26, 20), white, [0, .58, -.04], [0, 0, 0], [.9, .86, 1.24]));
  g.add(mk(T, new T.ConeGeometry(.14, .32, 14), white, [0, .74, -.58], [-58 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.28, 18, 14), mat(T, '#f0eee4', { roughness: .68 }), [s * .4, .62, -.04], [0, 0, -s * 14 * D], [.35, .8, 1.25]));
  });
  // 圓頭、扁橘嘴與可愛大眼
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18), white, [0, 1.12, .32]));
  g.add(mk(T, rbox(T, .28, .11, .28, .05, 3), orange, [0, 1.06, .66]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), dark, [s * .16, 1.18, .54]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), eyeW, [s * .145, 1.2, .59]));
  });
  return g;
});

// 19. 馬
W3D.add('horse', '馬', '動物', T => {
  const g = new T.Group();
  const coat = mat(T, '#a65e32', { roughness: .65 });
  const mane = mat(T, '#3e2723', { roughness: .78 });
  const cream = mat(T, '#f5e2c8', { roughness: .7 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤馬身與四隻修長腿（貼地 y=0）
  g.add(mk(T, capsule(T, .4, .68, 20), coat, [0, .9, -.08], [90 * D, 0, 0], [.92, 1, .94]));
  [[-.23, .36], [.23, .36], [-.23, -.46], [.23, -.46]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .09, .58, 14), coat, [x, .43, z]));
    g.add(mk(T, new T.CylinderGeometry(.09, .1, .12, 18), mane, [x, .06, z]));
  });
  // 頸部、飄逸鬃毛、頭與馬鼻
  g.add(mk(T, capsule(T, .2, .52, 16), coat, [0, 1.32, .4], [26 * D, 0, 0]));
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, new T.SphereGeometry(.11, 14, 10), mane, [0, 1.16 + i * .14, .18 + i * .06]));
  }
  g.add(mk(T, new T.SphereGeometry(.28, 22, 18), coat, [0, 1.62, .62], [0, 0, 0], [.9, .94, 1.35]));
  g.add(mk(T, new T.SphereGeometry(.2, 18, 14), cream, [0, 1.54, .96], [0, 0, 0], [.92, .82, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.07, .22, 14), coat, [s * .16, 1.92, .52], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), eyeW, [s * .2, 1.68, .78]));
    g.add(mk(T, new T.SphereGeometry(.042, 12, 10), mane, [s * .22, 1.68, .82]));
  });
  g.add(mk(T, tube(T, [[0, .94, -.68], [0, .68, -.88], [0, .38, -.84]], .085, 16, 10, false), mane));
  return g;
});

// 20. 駱駝
W3D.add('camel', '駱駝', '動物', T => {
  const g = new T.Group();
  const sand = mat(T, '#dfb068', { roughness: .75 });
  const dark = mat(T, '#6d4c41', { roughness: .75 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 身體與雙峰（貼地 y=0）
  g.add(mk(T, capsule(T, .42, .68, 20), sand, [0, .88, -.08], [90 * D, 0, 0], [.95, 1, .92]));
  [-.26, .16].forEach(z => {
    g.add(mk(T, new T.SphereGeometry(.28, 20, 16), sand, [0, 1.24, z], [0, 0, 0], [.9, 1.18, .95]));
  });
  // 四條長腿與厚蹄墊
  [[-.24, .36], [.24, .36], [-.24, -.46], [.24, -.46]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .09, .58, 14), sand, [x, .43, z]));
    g.add(mk(T, new T.SphereGeometry(.12, 14, 10), dark, [x, .06, z], [0, 0, 0], [1, .55, 1.15]));
  });
  // U 型彎曲長脖子與頭
  g.add(mk(T, tube(T, [[0, .86, .42], [0, .92, .74], [0, 1.38, .82]], .16, 20, 14, false), sand));
  g.add(mk(T, new T.SphereGeometry(.26, 22, 18), sand, [0, 1.48, .96], [0, 0, 0], [.92, .9, 1.28]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), sand, [s * .2, 1.66, .84]));
    g.add(mk(T, new T.SphereGeometry(.06, 14, 12), eyeW, [s * .19, 1.54, 1.1]));
    g.add(mk(T, new T.SphereGeometry(.038, 12, 10), dark, [s * .21, 1.54, 1.14]));
  });
  g.add(mk(T, tube(T, [[0, .88, -.68], [0, .64, -.8], [0, .42, -.78]], .035, 12, 8, false), sand));
  return g;
});
