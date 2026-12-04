/* 圖庫 3D 模型（Gemini 製作 120 個，Claude 檢查整合）。格式見 docs/3D-MODELS.md */
(function(){const W3D=window.W3D;if(!W3D)return;const {mk,mat,D,rbox,lathe,tube,capsule}=W3D;
/**
 * W3D 圖庫 3D 模型 - Batch 1（動物 Part 1，共 20 個）
 *
 * 1.  cat                 | 小貓       | 動物
 * 2.  dog                 | 小狗       | 動物
 * 3.  rabbit              | 兔子       | 動物
 * 4.  turtle              | 烏龜       | 動物
 * 5.  chick               | 小雞       | 動物
 * 6.  cow                 | 乳牛       | 動物
 * 7.  pig                 | 小豬       | 動物
 * 8.  sheep               | 綿羊       | 動物
 * 9.  giraffe             | 長頸鹿     | 動物
 * 10. elephant            | 大象       | 動物
 * 11. lion                | 獅子       | 動物
 * 12. panda               | 熊貓       | 動物
 * 13. formosan_black_bear | 台灣黑熊   | 動物
 * 14. goldfish            | 金魚       | 動物
 * 15. butterfly           | 蝴蝶       | 動物
 * 16. ladybug             | 瓢蟲       | 動物
 * 17. owl                 | 貓頭鷹     | 動物
 * 18. whale               | 鯨魚       | 動物
 * 19. octopus             | 章魚       | 動物
 * 20. crab                | 螃蟹       | 動物
 */

// 1. 小貓
W3D.add('cat', '小貓', '動物', T => {
  const g = new T.Group();
  const fur = '#f5a64a', belly = '#fff3dc', pink = '#ff9eb5', dark = '#2a2420';
  // 身體與胸口
  g.add(mk(T, new T.BoxGeometry(.76, .62, 1.18), fur, [0, .68, -.05]));
  g.add(mk(T, new T.SphereGeometry(.34, 10, 8), belly, [0, .62, .38], [0, 0, 0], [.9, .85, .7]));
  // 四肢與肉球白襪
  [[-.24, .34], [.24, .34], [-.24, -.44], [.24, -.44]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.1, .09, .42, 8), fur, [x, .29, z]));
    g.add(mk(T, new T.CylinderGeometry(.105, .11, .16, 8), belly, [x, .08, z]));
  });
  // 頭部
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), fur, [0, 1.18, .55], [0, 0, 0], [1.05, .95, .95]));
  // 尖耳朵與內耳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.15, .32, 4), fur, [s * .26, 1.56, .52], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.ConeGeometry(.08, .18, 4), pink, [s * .25, 1.54, .59], [0, 0, -s * 14 * D]));
  });
  // 眼睛與高光
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.07, 8, 8), dark, [s * .16, 1.24, .9]));
    g.add(mk(T, new T.SphereGeometry(.024, 6, 6), '#ffffff', [s * .14, 1.27, .96]));
  });
  // 鼻子、嘴部與鬍鬚
  g.add(mk(T, new T.ConeGeometry(.055, .07, 3), pink, [0, 1.14, .95], [180 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.07, 8, 6), belly, [s * .065, 1.08, .91]));
    g.add(mk(T, new T.BoxGeometry(.28, .016, .016), dark, [s * .32, 1.13, .88], [0, 0, s * 8 * D]));
    g.add(mk(T, new T.BoxGeometry(.28, .016, .016), dark, [s * .32, 1.07, .88], [0, 0, -s * 8 * D]));
  });
  // 紅項圈與金鈴鐺
  g.add(mk(T, new T.TorusGeometry(.28, .045, 6, 14), '#e53935', [0, .92, .45], [75 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.07, 8, 8), '#ffd54f', [0, .86, .74], [0, 0, 0], [1, 1, 1], { metalness: .5, roughness: .3 }));
  // 彎尾巴
  const tailCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, .78, -.62),
    new T.Vector3(0, 1.05, -.88),
    new T.Vector3(.08, 1.38, -.78)
  ]);
  g.add(mk(T, new T.TubeGeometry(tailCurve, 10, .065, 7, false), fur));
  return g;
});

// 2. 小狗
W3D.add('dog', '小狗', '動物', T => {
  const g = new T.Group();
  const coat = '#c9884c', light = '#f5dfbe', dark = '#2b2019', collar = '#2979ff';
  // 身體
  g.add(mk(T, new T.BoxGeometry(.78, .64, 1.26), coat, [0, .7, -.04]));
  g.add(mk(T, new T.BoxGeometry(.54, .34, .92), light, [0, .48, .02]));
  // 四肢
  [[-.25, .4], [.25, .4], [-.25, -.46], [.25, -.46]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.11, .095, .44, 8), coat, [x, .3, z]));
    g.add(mk(T, new T.BoxGeometry(.2, .12, .25), light, [x, .06, z + .04]));
  });
  // 頸部與項圈
  g.add(mk(T, new T.CylinderGeometry(.24, .28, .26, 8), coat, [0, 1.02, .46], [18 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.27, .05, 6, 14), collar, [0, .98, .48], [72 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .03, 10), '#ffd54f', [0, .9, .76], [90 * D, 0, 0], [1, 1, 1], { metalness: .5 }));
  // 頭部與吻部
  g.add(mk(T, new T.BoxGeometry(.66, .6, .66), coat, [0, 1.32, .64]));
  g.add(mk(T, new T.BoxGeometry(.36, .28, .36), light, [0, 1.2, 1.05]));
  g.add(mk(T, new T.SphereGeometry(.085, 8, 8), dark, [0, 1.28, 1.24]));
  g.add(mk(T, new T.BoxGeometry(.12, .09, .05), '#ff7b9c', [0, 1.04, 1.15], [20 * D, 0, 0]));
  // 垂耳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.16, .46, .28), '#8d5628', [s * .38, 1.26, .6], [0, 0, s * 16 * D]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [s * .17, 1.4, .97]));
    g.add(mk(T, new T.SphereGeometry(.022, 6, 6), '#ffffff', [s * .15, 1.43, 1.02]));
  });
  // 翹尾巴
  g.add(mk(T, new T.CylinderGeometry(.06, .09, .45, 7), coat, [0, 1.08, -.78], [-38 * D, 0, 0]));
  return g;
});

// 3. 兔子
W3D.add('rabbit', '兔子', '動物', T => {
  const g = new T.Group();
  const white = '#f9f9fb', pink = '#ffabc2', dark = '#2c2529';
  // 身體（坐姿）
  g.add(mk(T, new T.SphereGeometry(.56, 12, 10), white, [0, .58, -.08], [12 * D, 0, 0], [.92, 1.04, 1.08]));
  // 後腳與前腳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.24, .16, .52), white, [s * .3, .08, .12]));
    g.add(mk(T, new T.CylinderGeometry(.09, .08, .36, 8), white, [s * .2, .26, .44], [-15 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.1, 8, 6), white, [s * .2, .08, .52], [0, 0, 0], [1, .7, 1.2]));
  });
  // 圓蓬尾巴
  g.add(mk(T, new T.IcosahedronGeometry(.22, 1), white, [0, .36, -.66]));
  // 頭與臉頰
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), white, [0, 1.22, .22], [0, 0, 0], [1.02, .94, .98]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.09, 8, 6), pink, [s * .25, 1.15, .53], [0, 0, 0], [1, .7, .5]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [s * .16, 1.28, .58]));
    g.add(mk(T, new T.SphereGeometry(.022, 6, 6), '#ffffff', [s * .14, 1.31, .64]));
  });
  // 長耳朵
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.1, .12, .78, 8), white, [s * .18, 1.9, .14], [-8 * D, 0, -s * 10 * D], [1, 1, .55]));
    g.add(mk(T, new T.CylinderGeometry(.055, .07, .58, 6), pink, [s * .18, 1.88, .2], [-8 * D, 0, -s * 10 * D], [1, 1, .4]));
  });
  // 鼻子與門牙
  g.add(mk(T, new T.SphereGeometry(.055, 8, 6), pink, [0, 1.2, .64]));
  g.add(mk(T, new T.BoxGeometry(.09, .08, .04), '#ffffff', [0, 1.1, .61]));
  return g;
});

// 4. 烏龜
W3D.add('turtle', '烏龜', '動物', T => {
  const g = new T.Group();
  const skin = '#6bc25a', shell = '#2f6f3e', rim = '#c9a65b', dark = '#1e241e';
  // 腹甲與龜殼邊緣
  g.add(mk(T, new T.CylinderGeometry(.82, .74, .18, 10), rim, [0, .28, 0], [0, 0, 0], [1, 1, 1.22]));
  g.add(mk(T, new T.SphereGeometry(.78, 10, 8, 0, Math.PI * 2, 0, Math.PI * .52), shell, [0, .35, 0], [0, 0, 0], [1, .88, 1.2]));
  // 龜殼花紋六角凸塊
  g.add(mk(T, new T.CylinderGeometry(.26, .32, .12, 6), '#439652', [0, .98, 0]));
  [[0, .42], [0, -.42], [.4, .2], [-.4, .2], [.4, -.2], [-.4, -.2]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.18, .22, .08, 6), '#439652', [x, .72, z], [z * .7, 0, -x * .85]));
  });
  // 四隻粗壯短腿
  [[-.56, .52], [.56, .52], [-.54, -.52], [.54, -.52]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.16, .18, .3, 8), skin, [x, .15, z]));
  });
  // 脖子與頭
  g.add(mk(T, new T.CylinderGeometry(.14, .16, .34, 8), skin, [0, .42, .94], [65 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 10, 8), skin, [0, .58, 1.18], [0, 0, 0], [.92, .85, 1.12]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), dark, [s * .14, .65, 1.36]));
    g.add(mk(T, new T.SphereGeometry(.02, 6, 6), '#ffffff', [s * .12, .68, 1.4]));
  });
  // 小尾巴
  g.add(mk(T, new T.ConeGeometry(.09, .28, 6), skin, [0, .28, -1.04], [-75 * D, 0, 0]));
  return g;
});

// 5. 小雞
W3D.add('chick', '小雞', '動物', T => {
  const g = new T.Group();
  const yellow = '#ffd93d', orange = '#ff8c24', dark = '#241e18';
  // 兩隻腳與腳掌
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.045, .045, .28, 6), orange, [s * .18, .16, 0]));
    g.add(mk(T, new T.BoxGeometry(.18, .05, .28), orange, [s * .18, .025, .07]));
  });
  // 身體與頭
  g.add(mk(T, new T.SphereGeometry(.48, 12, 10), yellow, [0, .64, -.04], [0, 0, 0], [.96, .92, 1.08]));
  g.add(mk(T, new T.SphereGeometry(.38, 12, 10), yellow, [0, 1.18, .18]));
  // 頭頂小冠毛
  g.add(mk(T, new T.ConeGeometry(.07, .22, 6), yellow, [0, 1.62, .16], [-12 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.055, .17, 6), yellow, [0, 1.58, .05], [-30 * D, 0, 0]));
  // 翅膀與尾羽
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 8, 8), '#f5c524', [s * .48, .66, -.04], [0, 0, -s * 22 * D], [.45, .9, 1.15]));
  });
  g.add(mk(T, new T.ConeGeometry(.14, .28, 6), yellow, [0, .74, -.58], [-55 * D, 0, 0]));
  // 嘴巴、眼睛、腮紅
  g.add(mk(T, new T.ConeGeometry(.11, .24, 4), orange, [0, 1.14, .6], [90 * D, 45 * D, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.06, 8, 8), dark, [s * .16, 1.24, .5]));
    g.add(mk(T, new T.SphereGeometry(.02, 6, 6), '#ffffff', [s * .14, 1.27, .55]));
    g.add(mk(T, new T.SphereGeometry(.06, 8, 6), '#ff9aa2', [s * .24, 1.13, .47], [0, 0, 0], [1, .65, .4]));
  });
  return g;
});

// 6. 乳牛
W3D.add('cow', '乳牛', '動物', T => {
  const g = new T.Group();
  const white = '#f7f7f2', black = '#262626', pink = '#f7a6b6', horn = '#e6d3a3';
  // 身體與乳牛斑點
  g.add(mk(T, new T.BoxGeometry(.92, .76, 1.52), white, [0, .92, -.04]));
  g.add(mk(T, new T.BoxGeometry(.95, .36, .48), black, [0, 1.06, -.12]));
  g.add(mk(T, new T.BoxGeometry(.95, .3, .34), black, [0, .82, -.55]));
  g.add(mk(T, new T.BoxGeometry(.34, .34, .42), black, [.34, .96, .42]));
  // 乳房
  g.add(mk(T, new T.SphereGeometry(.2, 8, 8), pink, [0, .5, -.38], [0, 0, 0], [1, .7, 1.1]));
  // 四肢與蹄
  [[-.3, .5], [.3, .5], [-.3, -.56], [.3, -.56]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.11, .1, .44, 8), white, [x, .34, z]));
    g.add(mk(T, new T.CylinderGeometry(.1, .11, .12, 8), black, [x, .06, z]));
  });
  // 頭與粉紅大鼻子
  g.add(mk(T, new T.BoxGeometry(.64, .58, .62), white, [0, 1.28, .88]));
  g.add(mk(T, new T.BoxGeometry(.58, .3, .28), pink, [0, 1.1, 1.24]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 6, 6), '#9e5363', [s * .14, 1.12, 1.38]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), black, [s * .2, 1.36, 1.18]));
    g.add(mk(T, new T.ConeGeometry(.07, .24, 6), horn, [s * .28, 1.66, .84], [0, 0, -s * 24 * D]));
    g.add(mk(T, new T.BoxGeometry(.26, .12, .14), black, [s * .44, 1.44, .82], [0, 0, s * 14 * D]));
  });
  // 尾巴
  g.add(mk(T, new T.CylinderGeometry(.035, .04, .58, 6), white, [0, .78, -.86], [16 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.09, 6, 6), black, [0, .48, -.94]));
  return g;
});

// 7. 小豬
W3D.add('pig', '小豬', '動物', T => {
  const g = new T.Group();
  const pink = '#ff9eb8', deep = '#e86f92', dark = '#2a2224';
  // 圓潤身體
  g.add(mk(T, new T.BoxGeometry(.84, .68, 1.24), pink, [0, .66, -.04]));
  g.add(mk(T, new T.SphereGeometry(.46, 10, 8), pink, [0, .66, -.04], [0, 0, 0], [1, .85, 1.35]));
  // 四肢與豬蹄
  [[-.26, .38], [.26, .38], [-.26, -.44], [.26, -.44]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.11, .095, .3, 8), pink, [x, .23, z]));
    g.add(mk(T, new T.CylinderGeometry(.095, .105, .08, 8), '#5a3a42', [x, .04, z]));
  });
  // 頭、扁豬鼻、耳朵、眼睛
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), pink, [0, .94, .68]));
  g.add(mk(T, new T.CylinderGeometry(.16, .18, .18, 10), deep, [0, .88, 1.08], [90 * D, 0, 0], [1.2, 1, .85]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.035, 6, 6), '#6b2c3e', [s * .07, .89, 1.18]));
    g.add(mk(T, new T.SphereGeometry(.06, 8, 8), dark, [s * .17, 1.04, 1.02]));
    g.add(mk(T, new T.SphereGeometry(.02, 6, 6), '#ffffff', [s * .15, 1.07, 1.07]));
    g.add(mk(T, new T.ConeGeometry(.14, .24, 4), deep, [s * .28, 1.3, .66], [30 * D, 0, -s * 25 * D]));
  });
  // 捲捲尾巴
  g.add(mk(T, new T.TorusGeometry(.1, .032, 6, 12), deep, [0, .74, -.72], [0, 90 * D, 0]));
  return g;
});

// 8. 綿羊
W3D.add('sheep', '綿羊', '動物', T => {
  const g = new T.Group();
  const wool = '#f7f5ee', face = '#3d3530', dark = '#1a1614';
  // 蓬鬆羊毛身體
  g.add(mk(T, new T.IcosahedronGeometry(.58, 1), wool, [0, .82, -.05], [0, 0, 0], [1, .92, 1.25]));
  [[.32, .95, .2], [-.32, .95, .2], [.3, .92, -.32], [-.3, .92, -.32], [0, 1.18, -.08], [0, .82, -.62]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.IcosahedronGeometry(.32, 1), wool, [x, y, z]));
  });
  // 四隻深色細腿
  [[-.24, .34], [.24, .34], [-.24, -.42], [.24, -.42]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.08, .07, .48, 8), face, [x, .24, z]));
  });
  // 臉與頭頂捲毛
  g.add(mk(T, new T.SphereGeometry(.32, 10, 8), face, [0, 1.02, .72], [0, 0, 0], [.92, .95, 1.05]));
  g.add(mk(T, new T.IcosahedronGeometry(.26, 1), wool, [0, 1.28, .62], [0, 0, 0], [1.1, .75, 1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .11, .14), face, [s * .34, 1.08, .66], [0, 0, s * 20 * D]));
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), '#ffffff', [s * .14, 1.06, .99]));
    g.add(mk(T, new T.SphereGeometry(.032, 6, 6), dark, [s * .14, 1.06, 1.03]));
  });
  return g;
});

// 9. 長頸鹿
W3D.add('giraffe', '長頸鹿', '動物', T => {
  const g = new T.Group();
  const yellow = '#f6c343', spot = '#9c5620', dark = '#2a1d14';
  // 身體與斑塊
  g.add(mk(T, new T.BoxGeometry(.68, .62, 1.22), yellow, [0, 1.32, -.1]));
  [[.35, 1.38, .12], [-.35, 1.28, -.28], [.35, 1.22, -.38], [-.35, 1.44, .18]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.BoxGeometry(.05, .24, .26), spot, [x, y, z]));
  });
  // 四隻長腿
  [[-.22, .38], [.22, .38], [-.22, -.54], [.22, -.54]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.09, .075, .96, 8), yellow, [x, .6, z]));
    g.add(mk(T, new T.CylinderGeometry(.08, .09, .12, 8), spot, [x, .06, z]));
  });
  // 長脖子與鬃毛
  g.add(mk(T, new T.CylinderGeometry(.14, .24, 1.5, 8), yellow, [0, 2.22, .48], [14 * D, 0, 0]));
  for (let i = 0; i < 4; i++) {
    g.add(mk(T, new T.BoxGeometry(.07, .18, .14), spot, [0, 1.78 + i * .32, .22 + i * .07]));
  }
  // 頭、長嘴、小角（皮骨角）與耳朵
  g.add(mk(T, new T.BoxGeometry(.36, .34, .62), yellow, [0, 2.98, .78]));
  g.add(mk(T, new T.BoxGeometry(.26, .2, .24), '#e8b338', [0, 2.9, 1.15]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.035, .04, .24, 6), yellow, [s * .11, 3.24, .68]));
    g.add(mk(T, new T.SphereGeometry(.055, 6, 6), spot, [s * .11, 3.37, .68]));
    g.add(mk(T, new T.BoxGeometry(.2, .09, .12), yellow, [s * .24, 3.1, .66], [0, 0, -s * 16 * D]));
    g.add(mk(T, new T.SphereGeometry(.05, 8, 8), dark, [s * .18, 3.04, .98]));
  });
  // 尾巴
  g.add(mk(T, new T.CylinderGeometry(.035, .04, .58, 6), yellow, [0, 1.16, -.78], [18 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.08, 6, 6), spot, [0, .86, -.88]));
  return g;
});

// 10. 大象
W3D.add('elephant', '大象', '動物', T => {
  const g = new T.Group();
  const gray = '#8a96a3', inner = '#d6a5b0', ivory = '#fff9e6', dark = '#212529';
  // 粗壯身體
  g.add(mk(T, new T.BoxGeometry(1.16, .98, 1.58), gray, [0, 1.02, -.1]));
  // 四根柱狀腿與趾甲
  [[-.36, .46], [.36, .46], [-.36, -.64], [.36, -.64]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.2, .22, .62, 8), gray, [x, .31, z]));
    g.add(mk(T, new T.BoxGeometry(.26, .1, .12), ivory, [x, .05, z + .18]));
  });
  // 大頭
  g.add(mk(T, new T.SphereGeometry(.58, 12, 10), gray, [0, 1.38, .82]));
  // 兩片大耳朵
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.52, .42, .1, 8), gray, [s * .68, 1.42, .66], [90 * D, s * 22 * D, 0], [1, 1, 1.15]));
    g.add(mk(T, new T.CylinderGeometry(.36, .28, .08, 8), inner, [s * .66, 1.4, .72], [90 * D, s * 22 * D, 0], [1, 1, 1.1]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [s * .28, 1.48, 1.3]));
    g.add(mk(T, new T.ConeGeometry(.07, .46, 6), ivory, [s * .26, 1.05, 1.42], [65 * D, 0, -s * 12 * D]));
  });
  // 彎曲長鼻子
  const trunkCurve = new T.CatmullRomCurve3([
    new T.Vector3(0, 1.24, 1.34),
    new T.Vector3(0, .82, 1.56),
    new T.Vector3(0, .54, 1.46),
    new T.Vector3(0, .64, 1.66)
  ]);
  g.add(mk(T, new T.TubeGeometry(trunkCurve, 12, .13, 8, false), gray));
  // 尾巴
  g.add(mk(T, new T.CylinderGeometry(.04, .05, .56, 6), gray, [0, .92, -.96], [20 * D, 0, 0]));
  return g;
});

// 11. 獅子
W3D.add('lion', '獅子', '動物', T => {
  const g = new T.Group();
  const gold = '#e8a838', mane = '#9c4a1a', light = '#f7d894', dark = '#241a12';
  // 身體
  g.add(mk(T, new T.BoxGeometry(.82, .68, 1.36), gold, [0, .74, -.12]));
  // 四肢
  [[-.26, .38], [.26, .38], [-.26, -.58], [.26, -.58]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.12, .11, .44, 8), gold, [x, .28, z]));
    g.add(mk(T, new T.BoxGeometry(.24, .1, .28), light, [x, .05, z + .05]));
  });
  // 鬃毛環（10 個角狀低多邊形放射排列）
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.24, .44, 5), mane, [Math.cos(a) * .48, 1.18 + Math.sin(a) * .48, .58], [0, 0, a - 90 * D]));
  }
  g.add(mk(T, new T.SphereGeometry(.56, 10, 8), mane, [0, 1.18, .54], [0, 0, 0], [1.05, 1.05, .72]));
  // 臉、耳朵、吻部與眼睛
  g.add(mk(T, new T.SphereGeometry(.4, 10, 8), gold, [0, 1.18, .76]));
  g.add(mk(T, new T.BoxGeometry(.3, .22, .24), light, [0, 1.06, 1.12]));
  g.add(mk(T, new T.ConeGeometry(.08, .08, 3), dark, [0, 1.14, 1.25], [180 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.11, 8, 8), gold, [s * .32, 1.54, .7]));
    g.add(mk(T, new T.SphereGeometry(.06, 8, 8), dark, [s * .16, 1.26, 1.1]));
  });
  // 尾巴與尾簇
  const tc = new T.CatmullRomCurve3([
    new T.Vector3(0, .86, -.78),
    new T.Vector3(0, 1.02, -1.1),
    new T.Vector3(.12, 1.22, -1.04)
  ]);
  g.add(mk(T, new T.TubeGeometry(tc, 8, .045, 6, false), gold));
  g.add(mk(T, new T.ConeGeometry(.12, .24, 6), mane, [.14, 1.3, -1.02], [-25 * D, 0, -20 * D]));
  return g;
});

// 12. 熊貓
W3D.add('panda', '熊貓', '動物', T => {
  const g = new T.Group();
  const white = '#f8f8f6', black = '#222428';
  // 坐姿身體與黑色肩帶
  g.add(mk(T, new T.SphereGeometry(.64, 12, 10), white, [0, .64, -.04], [0, 0, 0], [1.02, .96, .95]));
  g.add(mk(T, new T.CylinderGeometry(.56, .62, .34, 12), black, [0, .96, -.02]));
  // 前後肢（黑色）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.18, .17, .48, 8), black, [s * .44, .18, .38], [85 * D, s * 18 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.15, .14, .54, 8), black, [s * .52, .86, .28], [45 * D, 0, -s * 22 * D]));
  });
  // 頭部、圓黑耳、黑眼圈、眼睛、鼻子
  g.add(mk(T, new T.SphereGeometry(.48, 12, 10), white, [0, 1.46, .12], [0, 0, 0], [1.06, .95, .96]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 8, 8), black, [s * .38, 1.84, .08]));
    g.add(mk(T, new T.SphereGeometry(.14, 8, 8), black, [s * .19, 1.5, .52], [0, 0, -s * 18 * D], [1.1, .85, .5]));
    g.add(mk(T, new T.SphereGeometry(.045, 8, 8), '#ffffff', [s * .18, 1.52, .59]));
    g.add(mk(T, new T.SphereGeometry(.024, 6, 6), black, [s * .18, 1.52, .62]));
  });
  g.add(mk(T, new T.SphereGeometry(.08, 8, 6), black, [0, 1.38, .58], [0, 0, 0], [1.2, .8, .8]));
  // 手中竹子
  g.add(mk(T, new T.CylinderGeometry(.055, .055, .92, 7), '#5cb85c', [.36, .92, .64], [0, 0, -18 * D]));
  g.add(mk(T, new T.ConeGeometry(.09, .24, 4), '#7ed957', [.56, 1.28, .64], [0, 0, -55 * D]));
  return g;
});

// 13. 台灣黑熊
W3D.add('formosan_black_bear', '台灣黑熊', '動物', T => {
  const g = new T.Group();
  const black = '#24262b', cream = '#fff8e1', snout = '#5c4d42';
  // 站姿粗壯身體
  g.add(mk(T, new T.CylinderGeometry(.48, .56, .92, 10), black, [0, .86, 0], [0, 0, 0], [1.06, 1, .88]));
  // 標誌性白色 V 型胸紋
  g.add(mk(T, new T.BoxGeometry(.16, .42, .08), cream, [-.15, .96, .45], [0, 0, 32 * D]));
  g.add(mk(T, new T.BoxGeometry(.16, .42, .08), cream, [.15, .96, .45], [0, 0, -32 * D]));
  // 雙腿與腳掌
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.18, .17, .42, 8), black, [s * .26, .24, 0]));
    g.add(mk(T, new T.BoxGeometry(.28, .1, .38), black, [s * .26, .05, .08]));
    // 雙臂
    g.add(mk(T, new T.CylinderGeometry(.14, .13, .56, 8), black, [s * .58, .92, .08], [12 * D, 0, -s * 24 * D]));
  });
  // 頭部、圓耳、淺棕吻部、白下巴
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), black, [0, 1.62, .08], [0, 0, 0], [1.05, .95, .95]));
  g.add(mk(T, new T.SphereGeometry(.18, 8, 8), snout, [0, 1.54, .46], [0, 0, 0], [1.1, .85, 1.05]));
  g.add(mk(T, new T.SphereGeometry(.07, 8, 6), '#111111', [0, 1.6, .62]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.15, 8, 8), black, [s * .34, 1.96, .06]));
    g.add(mk(T, new T.SphereGeometry(.08, 6, 6), snout, [s * .34, 1.96, .14]));
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), '#ffffff', [s * .16, 1.68, .44]));
    g.add(mk(T, new T.SphereGeometry(.032, 6, 6), '#111111', [s * .16, 1.68, .48]));
  });
  // 圓短尾巴
  g.add(mk(T, new T.SphereGeometry(.13, 6, 6), black, [0, .54, -.48]));
  return g;
});

// 14. 金魚
W3D.add('goldfish', '金魚', '動物', T => {
  const g = new T.Group();
  const orange = '#ff6d1f', fin = '#ffb347', white = '#ffffff', dark = '#1d1d1d';
  // 水波底座（確保立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.7, .78, .12, 14), '#4fc3f7', [0, .06, 0], [0, 0, 0], [1, 1, 1], { roughness: .3 }));
  g.add(mk(T, new T.CylinderGeometry(.04, .05, .44, 6), '#81d4fa', [0, .32, 0]));
  // 圓鼓鼓魚身
  g.add(mk(T, new T.SphereGeometry(.52, 12, 10), orange, [0, .92, .12], [0, 0, 0], [.78, .92, 1.25]));
  // 白色斑紋
  g.add(mk(T, new T.SphereGeometry(.38, 10, 8), white, [0, .86, -.05], [0, 0, 0], [.82, .72, .7]));
  // 大尾鰭（兩片扇形）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.38, .66, 4), fin, [s * .18, .96, -.74], [90 * D, s * 22 * D, 0], [.25, 1, 1.15]));
    // 胸鰭
    g.add(mk(T, new T.ConeGeometry(.2, .38, 4), fin, [s * .42, .72, .22], [110 * D, 0, -s * 42 * D], [.35, 1, .9]));
    // 大凸眼
    g.add(mk(T, new T.SphereGeometry(.12, 8, 8), white, [s * .28, 1.04, .54]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [s * .32, 1.04, .63]));
  });
  // 背鰭與嘟嘟嘴
  g.add(mk(T, new T.ConeGeometry(.22, .42, 4), fin, [0, 1.48, -.02], [-25 * D, 0, 0], [.22, 1, 1.2]));
  g.add(mk(T, new T.TorusGeometry(.08, .035, 6, 10), '#ff4f1f', [0, .86, .76]));
  return g;
});

// 15. 蝴蝶
W3D.add('butterfly', '蝴蝶', '動物', T => {
  const g = new T.Group();
  const body = '#382a40', wing1 = '#ff70a6', wing2 = '#ffd166', spot = '#ffffff';
  // 綠葉與花朵底座（確保立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.68, .74, .1, 12), '#66bb6a', [0, .05, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.2, 8, 6), '#fff176', [Math.cos(a) * .34, .18, Math.sin(a) * .34], [0, 0, 0], [1, .45, 1]));
  }
  g.add(mk(T, new T.SphereGeometry(.2, 8, 6), '#ff8f00', [0, .2, 0], [0, 0, 0], [1, .55, 1]));
  // 蝴蝶身體與頭部
  g.add(mk(T, new T.CylinderGeometry(.08, .06, .76, 8), body, [0, .52, -.02], [72 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 8, 8), body, [0, .68, .38]));
  // 觸角
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.016, .016, .34, 5), body, [s * .09, .86, .48], [28 * D, 0, -s * 24 * D]));
    g.add(mk(T, new T.SphereGeometry(.035, 6, 6), body, [s * .16, 1.0, .56]));
    // 上翅與下翅
    g.add(mk(T, new T.CylinderGeometry(.44, .34, .05, 7), wing1, [s * .52, .86, .12], [25 * D, -s * 12 * D, -s * 34 * D], [1.15, 1, .85]));
    g.add(mk(T, new T.CylinderGeometry(.28, .22, .05, 7), wing2, [s * .38, .66, -.24], [25 * D, -s * 10 * D, -s * 30 * D], [1.05, 1, .9]));
    // 翅膀亮點
    g.add(mk(T, new T.SphereGeometry(.09, 6, 6), spot, [s * .62, .94, .18], [0, 0, 0], [1, .4, 1]));
  });
  return g;
});

// 16. 瓢蟲
W3D.add('ladybug', '瓢蟲', '動物', T => {
  const g = new T.Group();
  const red = '#e53935', black = '#212121', white = '#ffffff';
  // 底部身體與六隻腳
  g.add(mk(T, new T.CylinderGeometry(.68, .64, .14, 12), black, [0, .14, 0], [0, 0, 0], [1, 1, 1.15]));
  [-.36, 0, .36].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.035, .03, .36, 6), black, [s * .64, .12, z], [0, 0, -s * 55 * D]));
    });
  });
  // 紅色圓頂鞘翅與中線
  g.add(mk(T, new T.SphereGeometry(.72, 14, 10, 0, Math.PI * 2, 0, Math.PI * .52), red, [0, .2, -.04], [0, 0, 0], [1, .86, 1.12]));
  g.add(mk(T, new T.BoxGeometry(.05, .64, 1.54), black, [0, .48, -.04]));
  // 黑圓點（6 顆）
  [[-.34, .68, .28], [.34, .68, .28], [-.44, .56, -.16], [.44, .56, -.16], [-.24, .62, -.52], [.24, .62, -.52]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.11, 8, 6), black, [x, y, z]));
  });
  // 頭部、眼睛與觸角
  g.add(mk(T, new T.SphereGeometry(.32, 10, 8), black, [0, .34, .78], [0, 0, 0], [1.1, .88, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 8, 8), white, [s * .16, .42, 1.02]));
    g.add(mk(T, new T.SphereGeometry(.04, 6, 6), black, [s * .16, .42, 1.08]));
    g.add(mk(T, new T.CylinderGeometry(.02, .02, .26, 5), black, [s * .14, .58, .98], [35 * D, 0, -s * 24 * D]));
  });
  return g;
});

// 17. 貓頭鷹
W3D.add('owl', '貓頭鷹', '動物', T => {
  const g = new T.Group();
  const brown = '#8b5e3c', belly = '#e8d5b7', dark = '#4e342e', gold = '#ffb300';
  // 雙爪
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .08, .28), gold, [s * .22, .04, .06]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .18, 6), gold, [s * .22, .14, 0]));
  });
  // 身體與淺色肚皮
  g.add(mk(T, new T.CylinderGeometry(.48, .54, .92, 10), brown, [0, .68, 0], [0, 0, 0], [1, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.42, 10, 8), belly, [0, .64, .22], [0, 0, 0], [.92, 1, .75]));
  // 翅膀
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.36, 8, 8), dark, [s * .52, .68, -.02], [0, 0, -s * 10 * D], [.45, 1.15, .95]));
  });
  // 頭與耳羽
  g.add(mk(T, new T.SphereGeometry(.46, 12, 10), brown, [0, 1.32, .04], [0, 0, 0], [1.05, .9, .95]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.14, .32, 4), dark, [s * .34, 1.72, .04], [0, 0, -s * 22 * D]));
    // 標誌性大圓眼盤與金眼
    g.add(mk(T, new T.CylinderGeometry(.2, .2, .08, 12), belly, [s * .19, 1.36, .42], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.13, .13, .09, 10), gold, [s * .19, 1.36, .44], [90 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.075, 8, 8), '#1a1a1a', [s * .19, 1.36, .47]));
  });
  // 尖喙
  g.add(mk(T, new T.ConeGeometry(.09, .22, 4), '#ff8f00', [0, 1.24, .52], [115 * D, 45 * D, 0]));
  return g;
});

// 18. 鯨魚
W3D.add('whale', '鯨魚', '動物', T => {
  const g = new T.Group();
  const blue = '#2b7de9', belly = '#e3f2fd', dark = '#16202e';
  // 水波底座（確保立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.02, 1.1, .14, 14), '#81d4fa', [0, .07, 0], [0, 0, 0], [1, 1, 1.2]));
  // 圓潤鯨魚身體與白色肚腹
  g.add(mk(T, new T.SphereGeometry(.72, 12, 10), blue, [0, .78, .22], [0, 0, 0], [.95, .86, 1.32]));
  g.add(mk(T, new T.SphereGeometry(.62, 12, 8), belly, [0, .48, .28], [0, 0, 0], [.88, .52, 1.22]));
  // 尾柄與水平尾鰭
  g.add(mk(T, new T.CylinderGeometry(.16, .42, .82, 8), blue, [0, .72, -.88], [72 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.32, .58, 4), blue, [s * .32, .92, -1.28], [0, 0, -s * 82 * D], [.3, 1, .9]));
    // 胸鰭與眼睛
    g.add(mk(T, new T.BoxGeometry(.48, .09, .28), blue, [s * .76, .56, .28], [0, -s * 20 * D, -s * 20 * D]));
    g.add(mk(T, new T.SphereGeometry(.07, 8, 8), dark, [s * .58, .78, .76]));
    g.add(mk(T, new T.SphereGeometry(.025, 6, 6), '#ffffff', [s * .61, .81, .81]));
  });
  // 頭頂噴水柱
  g.add(mk(T, new T.CylinderGeometry(.04, .06, .45, 7), '#b3e5fc', [0, 1.56, .32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.12, 8, 6), '#e1f5fe', [s * .16, 1.82, .32]));
  });
  return g;
});

// 19. 章魚
W3D.add('octopus', '章魚', '動物', T => {
  const g = new T.Group();
  const red = '#ef5350', light = '#ffab91', dark = '#211c1c';
  // 大圓頭與底座身體
  g.add(mk(T, new T.SphereGeometry(.64, 14, 10), red, [0, .96, 0], [0, 0, 0], [1, 1.06, 1]));
  g.add(mk(T, new T.CylinderGeometry(.5, .44, .34, 10), red, [0, .38, 0]));
  // 8 隻彎曲觸手（均貼地於 y=0）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const dx = Math.cos(a), dz = Math.sin(a);
    const c = new T.CatmullRomCurve3([
      new T.Vector3(dx * .36, .34, dz * .36),
      new T.Vector3(dx * .78, .12, dz * .78),
      new T.Vector3(dx * 1.08, .22, dz * 1.08)
    ]);
    g.add(mk(T, new T.TubeGeometry(c, 8, .11, 7, false), red));
    g.add(mk(T, new T.SphereGeometry(.07, 6, 6), light, [dx * .76, .06, dz * .76]));
  }
  // 眼睛與嘟嘟嘴
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.13, 8, 8), '#ffffff', [s * .24, .88, .54]));
    g.add(mk(T, new T.SphereGeometry(.07, 8, 8), dark, [s * .24, .88, .64]));
  });
  g.add(mk(T, new T.TorusGeometry(.09, .04, 6, 10), light, [0, .66, .58]));
  return g;
});

// 20. 螃蟹
W3D.add('crab', '螃蟹', '動物', T => {
  const g = new T.Group();
  const red = '#f4511e', claw = '#ff7043', dark = '#1f1a18';
  // 扁圓蟹殼
  g.add(mk(T, new T.SphereGeometry(.68, 12, 8), red, [0, .44, 0], [0, 0, 0], [1.28, .56, .95]));
  // 兩支眼柄與大眼
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.045, .045, .28, 6), red, [s * .26, .84, .34]));
    g.add(mk(T, new T.SphereGeometry(.1, 8, 8), '#ffffff', [s * .26, 1.0, .36]));
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), dark, [s * .26, 1.0, .44]));
    // 兩隻大螯臂與剪刀螯
    g.add(mk(T, new T.CylinderGeometry(.08, .07, .48, 7), red, [s * .88, .56, .34], [45 * D, 0, -s * 42 * D]));
    g.add(mk(T, new T.SphereGeometry(.22, 8, 8), claw, [s * 1.06, .74, .6], [0, 0, 0], [1, .8, 1.25]));
    g.add(mk(T, new T.ConeGeometry(.12, .26, 5), claw, [s * .96, .78, .86], [85 * D, -s * 18 * D, 0]));
    g.add(mk(T, new T.ConeGeometry(.1, .22, 5), claw, [s * 1.14, .74, .84], [85 * D, s * 18 * D, 0]));
  });
  // 六隻步足（左右各三隻，觸地於 y=0）
  [-.26, 0, .26].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.055, .045, .48, 6), red, [s * .92, .32, z], [0, 0, -s * 60 * D]));
      g.add(mk(T, new T.CylinderGeometry(.045, .035, .36, 6), red, [s * 1.14, .16, z], [0, 0, s * 12 * D]));
    });
  });
  return g;
});

/**
 * W3D 圖庫 3D 模型 - Batch 2（動物 Part 2 + 交通工具，共 20 個）
 *
 * 1.  triceratops   | 三角龍     | 動物
 * 2.  brachiosaurus | 長頸龍     | 動物
 * 3.  pterosaur     | 翼龍       | 動物
 * 4.  frog          | 青蛙       | 動物
 * 5.  fox           | 狐狸       | 動物
 * 6.  school_bus    | 校車       | 交通工具
 * 7.  bicycle       | 腳踏車     | 交通工具
 * 8.  airplane      | 飛機       | 交通工具
 * 9.  helicopter    | 直升機     | 交通工具
 * 10. sailboat      | 帆船       | 交通工具
 * 11. submarine     | 潛水艇     | 交通工具
 * 12. locomotive    | 火車頭     | 交通工具
 * 13. fire_truck    | 消防車     | 交通工具
 * 14. ambulance     | 救護車     | 交通工具
 * 15. police_car    | 警車       | 交通工具
 * 16. scooter       | 機車       | 交通工具
 * 17. mrt_train     | 捷運列車   | 交通工具
 * 18. excavator     | 挖土機     | 交通工具
 * 19. garbage_truck | 垃圾車     | 交通工具
 * 20. taxi          | 計程車     | 交通工具
 */

// 1. 三角龍
W3D.add('triceratops', '三角龍', '動物', T => {
  const g = new T.Group();
  const body = '#4caf50', belly = '#c8e6c9', horn = '#fff8e1', dark = '#1b261b';
  // 身體與尾巴
  g.add(mk(T, new T.BoxGeometry(.9, .78, 1.48), body, [0, .86, -.08]));
  g.add(mk(T, new T.BoxGeometry(.64, .26, 1.18), belly, [0, .48, -.06]));
  g.add(mk(T, new T.ConeGeometry(.34, 1.15, 7), body, [0, .74, -1.26], [-80 * D, 0, 0]));
  // 四肢
  [[-.34, .44], [.34, .44], [-.34, -.54], [.34, -.54]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.16, .18, .54, 8), body, [x, .27, z]));
  });
  // 頸盾（扇形頭冠）
  g.add(mk(T, new T.CylinderGeometry(.68, .58, .12, 9), '#388e3c', [0, 1.28, .66], [76 * D, 0, 0]));
  for (let i = -3; i <= 3; i++) {
    const a = i * 24 * D;
    g.add(mk(T, new T.ConeGeometry(.09, .2, 4), horn, [Math.sin(a) * .64, 1.28 + Math.cos(a) * .62, .68], [0, 0, -a]));
  }
  // 頭、鸚鵡喙與三根角
  g.add(mk(T, new T.BoxGeometry(.56, .48, .72), body, [0, 1.06, 1.06]));
  g.add(mk(T, new T.ConeGeometry(.08, .52, 6), horn, [-.22, 1.32, 1.48], [68 * D, 0, 12 * D]));
  g.add(mk(T, new T.ConeGeometry(.08, .52, 6), horn, [.22, 1.32, 1.48], [68 * D, 0, -12 * D]));
  g.add(mk(T, new T.ConeGeometry(.07, .28, 6), horn, [0, 1.22, 1.42], [25 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.06, 8, 8), dark, [s * .28, 1.16, 1.18]));
  });
  return g;
});

// 2. 長頸龍
W3D.add('brachiosaurus', '長頸龍', '動物', T => {
  const g = new T.Group();
  const green = '#26a69a', spot = '#00796b', belly = '#b2dfdb', dark = '#1a2422';
  // 身體與長尾巴
  g.add(mk(T, new T.SphereGeometry(.68, 12, 10), green, [0, 1.18, -.1], [0, 0, 0], [.92, .88, 1.35]));
  g.add(mk(T, new T.ConeGeometry(.34, 1.55, 8), green, [0, .92, -1.42], [-72 * D, 0, 0]));
  // 前高後低四肢
  [[-.34, .48, .92], [.34, .48, .92], [-.34, -.58, .76], [.34, -.58, .76]].forEach(([x, z, h]) => {
    g.add(mk(T, new T.CylinderGeometry(.15, .17, h, 8), green, [x, h / 2, z]));
  });
  // 長彎脖子
  const neck = new T.CatmullRomCurve3([
    new T.Vector3(0, 1.42, .56),
    new T.Vector3(0, 2.28, .96),
    new T.Vector3(0, 3.04, 1.12)
  ]);
  g.add(mk(T, new T.TubeGeometry(neck, 12, .22, 8, false), green));
  // 斑點
  [[.45, 1.32, .1], [-.45, 1.28, -.2], [.38, 1.42, -.35]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 6, 6), spot, [x, y, z]));
  });
  // 頭部與頭冠
  g.add(mk(T, new T.SphereGeometry(.28, 10, 8), green, [0, 3.12, 1.28], [0, 0, 0], [.92, .9, 1.28]));
  g.add(mk(T, new T.SphereGeometry(.16, 8, 6), belly, [0, 3.26, 1.22]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.05, 8, 8), dark, [s * .2, 3.18, 1.44]));
  });
  return g;
});

// 3. 翼龍
W3D.add('pterosaur', '翼龍', '動物', T => {
  const g = new T.Group();
  const body = '#ab47bc', wing = '#ce93d8', beak = '#ffb74d', rock = '#78909c';
  // 岩石棲座（確保立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .76, .48, 7), rock, [0, .24, 0]));
  // 雙爪
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.05, .05, .26, 6), beak, [s * .16, .58, .02]));
  });
  // 身體與長頭冠、長喙
  g.add(mk(T, new T.SphereGeometry(.32, 10, 8), body, [0, .96, .04], [25 * D, 0, 0], [.85, 1.2, .9]));
  g.add(mk(T, new T.SphereGeometry(.22, 10, 8), body, [0, 1.38, .22]));
  g.add(mk(T, new T.ConeGeometry(.14, .58, 4), body, [0, 1.54, -.12], [-72 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.12, .68, 4), beak, [0, 1.32, .68], [95 * D, 45 * D, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.048, 8, 8), '#1a1a1a', [s * .15, 1.44, .36]));
    // 展開大翼膜
    g.add(mk(T, new T.BoxGeometry(.92, .06, .48), wing, [s * .68, 1.12, -.02], [0, -s * 12 * D, s * 18 * D]));
    g.add(mk(T, new T.ConeGeometry(.24, .78, 3), wing, [s * 1.42, 1.18, -.06], [0, 0, -s * 88 * D], [1, 1, .2]));
    g.add(mk(T, new T.CylinderGeometry(.04, .035, 1.0, 6), body, [s * .68, 1.16, .2], [0, 0, -s * 72 * D]));
  });
  return g;
});

// 4. 青蛙
W3D.add('frog', '青蛙', '動物', T => {
  const g = new T.Group();
  const green = '#58c443', belly = '#e6f7b5', dark = '#1a2418';
  // 荷葉底座（確保立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .06, 14), '#2e7d32', [0, .03, 0]));
  // 身體與肚皮
  g.add(mk(T, new T.SphereGeometry(.56, 12, 10), green, [0, .48, -.04], [18 * D, 0, 0], [1.12, .82, 1.15]));
  g.add(mk(T, new T.SphereGeometry(.44, 10, 8), belly, [0, .42, .22], [0, 0, 0], [1, .72, .85]));
  // 後腿與前腳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 8, 8), green, [s * .52, .32, -.24], [0, 0, 0], [.75, .9, 1.25]));
    g.add(mk(T, new T.BoxGeometry(.24, .07, .34), green, [s * .56, .095, -.06]));
    g.add(mk(T, new T.CylinderGeometry(.08, .07, .34, 7), green, [s * .32, .24, .4], [-20 * D, 0, 0]));
    g.add(mk(T, new T.BoxGeometry(.18, .06, .22), green, [s * .32, .09, .5]));
    // 頭頂凸出大眼睛
    g.add(mk(T, new T.SphereGeometry(.18, 10, 8), green, [s * .28, .92, .32]));
    g.add(mk(T, new T.SphereGeometry(.12, 8, 8), '#ffffff', [s * .28, .94, .44]));
    g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [s * .28, .94, .52]));
    g.add(mk(T, new T.SphereGeometry(.07, 6, 6), '#ff8a80', [s * .38, .66, .46], [0, 0, 0], [1, .6, .5]));
  });
  return g;
});

// 5. 狐狸
W3D.add('fox', '狐狸', '動物', T => {
  const g = new T.Group();
  const orange = '#ef6c2f', white = '#fff8ee', dark = '#261e1c';
  // 身體與白胸
  g.add(mk(T, new T.BoxGeometry(.7, .58, 1.22), orange, [0, .68, -.05]));
  g.add(mk(T, new T.SphereGeometry(.32, 10, 8), white, [0, .62, .44], [0, 0, 0], [.9, .95, .75]));
  // 四條深色細腿
  [[-.22, .38], [.22, .38], [-.22, -.46], [.22, -.46]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.09, .08, .28, 7), orange, [x, .34, z]));
    g.add(mk(T, new T.CylinderGeometry(.08, .075, .22, 7), dark, [x, .11, z]));
  });
  // 尖臉、白腮、大尖耳與黑鼻
  g.add(mk(T, new T.ConeGeometry(.44, .68, 6), orange, [0, 1.14, .74], [90 * D, 0, 0], [1.1, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [0, 1.12, 1.1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.16, .38, 4), orange, [s * .24, 1.54, .56], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.ConeGeometry(.09, .24, 4), dark, [s * .24, 1.62, .58], [0, 0, -s * 14 * D]));
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), dark, [s * .18, 1.2, .86]));
  });
  // 蓬鬆白尖大尾巴
  g.add(mk(T, new T.SphereGeometry(.26, 8, 8), orange, [0, .78, -.92], [25 * D, 0, 0], [.9, .85, 1.8]));
  g.add(mk(T, new T.ConeGeometry(.22, .44, 7), white, [0, .96, -1.42], [-65 * D, 0, 0]));
  return g;
});

// 6. 校車
W3D.add('school_bus', '校車', '交通工具', T => {
  const g = new T.Group();
  const yellow = '#ffb300', dark = '#263238', win = '#81d4fa', black = '#212121';
  // 車身與車頭引擎蓋
  g.add(mk(T, new T.BoxGeometry(1.32, 1.05, 2.32), yellow, [0, .86, -.18]));
  g.add(mk(T, new T.BoxGeometry(1.18, .58, .72), yellow, [0, .62, 1.32]));
  g.add(mk(T, new T.BoxGeometry(1.36, .12, 2.34), black, [0, .64, -.18]));
  // 車頂與警示燈
  g.add(mk(T, new T.BoxGeometry(1.16, .12, 2.18), '#ffe082', [0, 1.44, -.18]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.08, 8, 8), '#e53935', [s * .42, 1.46, .92], [0, 0, 0], [1, 1, 1], { emissive: '#e53935', emissiveIntensity: .5 }));
  });
  // 前擋風玻璃、頭燈、水箱罩
  g.add(mk(T, new T.BoxGeometry(1.14, .44, .06), win, [0, 1.12, .99]));
  g.add(mk(T, new T.BoxGeometry(.76, .28, .06), dark, [0, .58, 1.69]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.09, .09, .06, 10), '#fff59d', [s * .46, .62, 1.68], [90 * D, 0, 0], [1, 1, 1], { emissive: '#fff176', emissiveIntensity: .4 }));
  });
  // 兩側車窗（每邊 4 扇）
  [-.85, -.3, .25, .75].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.BoxGeometry(.05, .38, .4), win, [s * .665, 1.06, z]));
    });
  });
  // 四個車輪（貼地 y=0）
  [[-.68, 1.12], [.68, 1.12], [-.68, -.82], [.68, -.82]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.32, .32, .2, 12), black, [x, .32, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.16, .16, .22, 8), '#cfd8dc', [x, .32, z], [0, 0, 90 * D]));
  });
  return g;
});

// 7. 腳踏車
W3D.add('bicycle', '腳踏車', '交通工具', T => {
  const g = new T.Group();
  const frame = '#ef5350', tire = '#263238', metal = '#cfd8dc', seat = '#4e342e';
  // 前後輪（貼地 y=0，半徑 .48）
  [.78, -.78].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.42, .06, 8, 18), tire, [0, .48, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .14, 8), metal, [0, .48, z], [0, 0, 90 * D]));
    for (let i = 0; i < 4; i++) {
      g.add(mk(T, new T.CylinderGeometry(.012, .012, .76, 5), metal, [0, .48, z], [i * 45 * D, 0, 0]));
    }
  });
  // 車架管材
  g.add(mk(T, new T.CylinderGeometry(.035, .035, .9, 7), frame, [0, .78, .04], [78 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.035, .035, .86, 7), frame, [0, .62, -.24], [-18 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.035, .035, .86, 7), frame, [0, .58, .18], [46 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.032, .032, .8, 7), frame, [0, .48, -.42], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.038, .038, .88, 7), frame, [0, .86, .66], [-18 * D, 0, 0]));
  // 車把手與菜籃
  g.add(mk(T, new T.CylinderGeometry(.03, .03, .68, 7), metal, [0, 1.28, .54], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.042, .042, .16, 7), seat, [s * .28, 1.28, .54], [0, 0, 90 * D]));
  });
  g.add(mk(T, new T.BoxGeometry(.4, .28, .3), '#d7a86e', [0, 1.06, .84]));
  // 座墊與踏板
  g.add(mk(T, new T.BoxGeometry(.22, .1, .34), seat, [0, 1.08, -.38]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .06, 10), metal, [0, .46, -.12], [0, 0, 90 * D]));
  return g;
});

// 8. 飛機
W3D.add('airplane', '飛機', '交通工具', T => {
  const g = new T.Group();
  const white = '#f5f7fa', blue = '#1e88e5', red = '#e53935', win = '#263238';
  // 起落架三輪（貼地 y=0）
  [[0, .96], [-.44, -.12], [.44, -.12]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.035, .035, .34, 6), '#90a4ae', [x, .28, z]));
    g.add(mk(T, new T.CylinderGeometry(.12, .12, .09, 10), '#212121', [x, .12, z], [0, 0, 90 * D]));
  });
  // 機身與機鼻
  g.add(mk(T, new T.CylinderGeometry(.34, .34, 2.0, 12), white, [0, .74, .04], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.34, 12, 10), white, [0, .74, 1.04], [0, 0, 0], [1, 1, 1.35]));
  g.add(mk(T, new T.ConeGeometry(.34, .88, 12), white, [0, .74, -1.4], [-90 * D, 0, 0]));
  // 駕駛艙與藍彩帶
  g.add(mk(T, new T.BoxGeometry(.42, .18, .28), win, [0, .86, 1.18], [22 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.35, .35, 1.86, 12), blue, [0, .72, .02], [90 * D, 0, 0], [1, 1, .28]));
  // 主翼與雙引擎
  g.add(mk(T, new T.BoxGeometry(2.86, .08, .58), white, [0, .68, .08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.08, .28, .22), red, [s * 1.44, .8, .02], [0, 0, -s * 18 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .12, .44, 10), blue, [s * .76, .54, .18], [90 * D, 0, 0]));
  });
  // 垂直尾翼與水平尾翼
  g.add(mk(T, new T.BoxGeometry(.08, .72, .48), red, [0, 1.18, -1.34], [-18 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(1.06, .06, .34), white, [0, .82, -1.36]));
  return g;
});

// 9. 直升機
W3D.add('helicopter', '直升機', '交通工具', T => {
  const g = new T.Group();
  const body = '#ef5350', accent = '#ffd54f', glass = '#81d4fa', dark = '#263238';
  // 起落撬（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.045, .045, 1.62, 8), dark, [s * .48, .045, .14], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.035, .035, .44, 6), dark, [s * .44, .24, .46], [0, 0, s * 18 * D]));
    g.add(mk(T, new T.CylinderGeometry(.035, .035, .44, 6), dark, [s * .44, .24, -.22], [0, 0, s * 18 * D]));
  });
  // 機艙與透明擋風罩
  g.add(mk(T, new T.SphereGeometry(.62, 12, 10), body, [0, .84, .16], [0, 0, 0], [.92, .88, 1.38]));
  g.add(mk(T, new T.SphereGeometry(.52, 10, 8), glass, [0, .92, .56], [0, 0, 0], [.94, .82, .95]));
  g.add(mk(T, new T.BoxGeometry(1.16, .14, .88), accent, [0, .74, .08]));
  // 尾桁與尾翼
  g.add(mk(T, new T.CylinderGeometry(.1, .2, 1.48, 8), body, [0, .92, -1.16], [90 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.08, .54, .28), accent, [0, 1.08, -1.82], [-18 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.05, .52, .08), dark, [.1, 1.12, -1.84]));
  // 主旋翼軸與四片大槳葉
  g.add(mk(T, new T.CylinderGeometry(.08, .1, .34, 8), dark, [0, 1.52, .12]));
  g.add(mk(T, new T.BoxGeometry(2.76, .04, .14), dark, [0, 1.7, .12]));
  g.add(mk(T, new T.BoxGeometry(.14, .04, 2.76), dark, [0, 1.7, .12]));
  return g;
});

// 10. 帆船
W3D.add('sailboat', '帆船', '交通工具', T => {
  const g = new T.Group();
  const hull = '#ffffff', stripe = '#1976d2', wood = '#a1683a', sail = '#fffde7';
  // 水波底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.18, 1.24, .1, 14), '#4fc3f7', [0, .05, 0], [0, 0, 0], [.9, 1, 1.35]));
  // 船身與船首尖端
  g.add(mk(T, new T.BoxGeometry(.96, .42, 1.64), hull, [0, .32, -.1]));
  g.add(mk(T, new T.ConeGeometry(.68, .86, 4), hull, [0, .32, 1.14], [90 * D, 45 * D, 0], [1, 1, .62]));
  g.add(mk(T, new T.BoxGeometry(1.0, .1, 1.66), stripe, [0, .38, -.1]));
  g.add(mk(T, new T.BoxGeometry(.88, .08, 1.56), wood, [0, .54, -.1]));
  // 小船艙
  g.add(mk(T, new T.BoxGeometry(.58, .3, .66), hull, [0, .7, -.42]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .05, 10), '#81d4fa', [s * .3, .72, -.42], [0, 0, 90 * D]));
  });
  // 桅杆與橫桿
  g.add(mk(T, new T.CylinderGeometry(.045, .055, 2.1, 8), wood, [0, 1.58, .12]));
  g.add(mk(T, new T.CylinderGeometry(.03, .03, 1.15, 6), wood, [0, .92, -.46], [90 * D, 0, 0]));
  // 主帆與前三角帆（ExtrudeGeometry）
  const s1 = new T.Shape();
  s1.moveTo(0, 0); s1.lineTo(1.08, 0); s1.lineTo(0, 1.56); s1.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s1, { depth: .04, bevelEnabled: false }), sail, [-.02, .96, .08], [0, 90 * D, 0]));
  const s2 = new T.Shape();
  s2.moveTo(0, 0); s2.lineTo(.82, 0); s2.lineTo(0, 1.32); s2.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: false }), '#ff7043', [-.02, .92, .98], [0, -90 * D, 0]));
  // 頂端三角小旗
  g.add(mk(T, new T.ConeGeometry(.09, .32, 3), '#e53935', [0, 2.58, -.06], [-90 * D, 0, 0]));
  return g;
});

// 11. 潛水艇
W3D.add('submarine', '潛水艇', '交通工具', T => {
  const g = new T.Group();
  const yellow = '#ffca28', orange = '#f57c00', glass = '#80deea', metal = '#455a64';
  // 海底展示底座（立於 y=0）
  g.add(mk(T, new T.BoxGeometry(.9, .1, 1.2), metal, [0, .05, 0]));
  g.add(mk(T, new T.BoxGeometry(.54, .24, .12), metal, [0, .2, .36]));
  g.add(mk(T, new T.BoxGeometry(.54, .24, .12), metal, [0, .2, -.36]));
  // 圓筒艇身與前後球帽
  g.add(mk(T, new T.CylinderGeometry(.48, .48, 1.52, 14), yellow, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.48, 12, 10), yellow, [0, .74, .76]));
  g.add(mk(T, new T.ConeGeometry(.48, .64, 12), yellow, [0, .74, -1.08], [-90 * D, 0, 0]));
  // 圓形觀景窗與兩側舷窗
  g.add(mk(T, new T.SphereGeometry(.3, 10, 8), glass, [0, .76, 1.04]));
  [-.36, 0, .36].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.12, .12, .08, 10), orange, [s * .46, .78, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.08, .08, .1, 10), glass, [s * .47, .78, z], [0, 0, 90 * D]));
    });
  });
  // 指揮塔與潛望鏡
  g.add(mk(T, new T.CylinderGeometry(.24, .28, .46, 10), orange, [0, 1.36, .12]));
  g.add(mk(T, new T.CylinderGeometry(.045, .045, .44, 8), metal, [0, 1.78, .12]));
  g.add(mk(T, new T.CylinderGeometry(.05, .05, .24, 8), metal, [0, 1.98, .22], [90 * D, 0, 0]));
  // 尾翼與螺旋槳
  g.add(mk(T, new T.BoxGeometry(.86, .08, .26), orange, [0, .74, -1.16]));
  g.add(mk(T, new T.BoxGeometry(.08, .76, .26), orange, [0, .74, -1.16]));
  g.add(mk(T, new T.BoxGeometry(.52, .1, .06), metal, [0, .74, -1.44]));
  g.add(mk(T, new T.BoxGeometry(.1, .52, .06), metal, [0, .74, -1.44]));
  return g;
});

// 12. 火車頭
W3D.add('locomotive', '火車頭', '交通工具', T => {
  const g = new T.Group();
  const red = '#d32f2f', black = '#263238', gold = '#ffd54f', win = '#b3e5fc';
  // 底盤與排障器
  g.add(mk(T, new T.BoxGeometry(1.12, .22, 2.38), red, [0, .42, 0]));
  g.add(mk(T, new T.ConeGeometry(.56, .46, 4), black, [0, .28, 1.34], [90 * D, 45 * D, 0], [1, 1, .55]));
  // 鍋爐圓筒與前端頭燈
  g.add(mk(T, new T.CylinderGeometry(.44, .44, 1.48, 12), black, [0, .94, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 10), gold, [0, 1.08, 1.12], [90 * D, 0, 0], [1, 1, 1], { emissive: '#ffca28', emissiveIntensity: .5 }));
  // 煙囪與蒸氣圓頂
  g.add(mk(T, new T.CylinderGeometry(.18, .12, .56, 10), black, [0, 1.56, .78]));
  g.add(mk(T, new T.CylinderGeometry(.22, .18, .12, 10), gold, [0, 1.84, .78]));
  g.add(mk(T, new T.SphereGeometry(.2, 10, 8), gold, [0, 1.42, .22]));
  // 駕駛室與屋頂
  g.add(mk(T, new T.BoxGeometry(1.16, 1.06, .88), red, [0, 1.04, -.74]));
  g.add(mk(T, new T.BoxGeometry(1.28, .12, 1.02), black, [0, 1.62, -.74]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.06, .44, .48), win, [s * .59, 1.18, -.74]));
  });
  // 六個車輪（貼地 y=0）
  [-.82, -.08, .66].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.28, .28, .14, 12), red, [s * .58, .28, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.12, .12, .16, 8), gold, [s * .58, .28, z], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 13. 消防車
W3D.add('fire_truck', '消防車', '交通工具', T => {
  const g = new T.Group();
  const red = '#e53935', white = '#f5f5f5', win = '#81d4fa', silver = '#cfd8dc', black = '#212121';
  // 車身與白色條紋
  g.add(mk(T, new T.BoxGeometry(1.26, .98, 2.48), red, [0, .82, 0]));
  g.add(mk(T, new T.BoxGeometry(1.3, .14, 2.5), white, [0, .74, 0]));
  // 擋風玻璃、頭燈與保險桿
  g.add(mk(T, new T.BoxGeometry(1.06, .42, .06), win, [0, 1.06, 1.25]));
  g.add(mk(T, new T.BoxGeometry(1.32, .16, .14), silver, [0, .42, 1.28]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .14, .06), '#fff59d', [s * .44, .6, 1.26]));
    g.add(mk(T, new T.BoxGeometry(.05, .36, .48), win, [s * .64, 1.04, .82]));
    g.add(mk(T, new T.BoxGeometry(.05, .52, 1.26), silver, [s * .64, .78, -.42]));
  });
  // 車頂警示燈
  g.add(mk(T, new T.BoxGeometry(.64, .14, .2), '#2979ff', [0, 1.38, .92], [0, 0, 0], [1, 1, 1], { emissive: '#2979ff', emissiveIntensity: .5 }));
  // 車頂雲梯
  g.add(mk(T, new T.CylinderGeometry(.26, .3, .16, 10), silver, [0, 1.38, -.78]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.07, .09, 1.88), white, [s * .22, 1.66, -.12], [-18 * D, 0, 0]));
  });
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, new T.BoxGeometry(.44, .05, .05), white, [0, 1.42 + i * .1, -.84 + i * .29]));
  }
  // 四個車輪（貼地 y=0）
  [[-.64, .84], [.64, .84], [-.64, -.78], [.64, -.78]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 12), black, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .22, 8), silver, [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 14. 救護車
W3D.add('ambulance', '救護車', '交通工具', T => {
  const g = new T.Group();
  const white = '#fafafa', red = '#e53935', win = '#81d4fa', black = '#212121';
  // 車廂與車頭
  g.add(mk(T, new T.BoxGeometry(1.24, 1.02, 1.68), white, [0, .84, -.32]));
  g.add(mk(T, new T.BoxGeometry(1.2, .76, .76), white, [0, .71, .88]));
  g.add(mk(T, new T.BoxGeometry(1.28, .12, 2.38), red, [0, .58, .02]));
  // 前擋風玻璃與頭燈
  g.add(mk(T, new T.BoxGeometry(1.04, .4, .06), win, [0, .96, 1.12], [-22 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#fff59d', [s * .42, .56, 1.27]));
    // 兩側紅十字
    g.add(mk(T, new T.BoxGeometry(.05, .44, .14), red, [s * .63, .98, -.32]));
    g.add(mk(T, new T.BoxGeometry(.05, .14, .44), red, [s * .63, .98, -.32]));
  });
  // 車頂紅十字與警示燈
  g.add(mk(T, new T.BoxGeometry(.44, .05, .14), red, [0, 1.37, -.32]));
  g.add(mk(T, new T.BoxGeometry(.14, .05, .44), red, [0, 1.37, -.32]));
  g.add(mk(T, new T.BoxGeometry(.64, .14, .18), red, [0, 1.42, .38], [0, 0, 0], [1, 1, 1], { emissive: '#e53935', emissiveIntensity: .5 }));
  // 四個車輪（貼地 y=0）
  [[-.62, .78], [.62, .78], [-.62, -.72], [.62, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 12), black, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 8), '#cfd8dc', [x, .28, z], [0, 0, 90 * D]));
  });
  return g;
});

// 15. 警車
W3D.add('police_car', '警車', '交通工具', T => {
  const g = new T.Group();
  const black = '#212529', white = '#f8f9fa', win = '#81d4fa';
  // 黑白雙色轎車身
  g.add(mk(T, new T.BoxGeometry(1.24, .46, 2.26), black, [0, .5, 0]));
  g.add(mk(T, new T.BoxGeometry(1.28, .44, 1.04), white, [0, .52, 0]));
  g.add(mk(T, new T.BoxGeometry(1.08, .44, 1.16), white, [0, .92, -.06]));
  // 前後擋風玻璃與側窗
  g.add(mk(T, new T.BoxGeometry(.96, .34, .06), win, [0, .92, .54], [-18 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.96, .34, .06), win, [0, .92, -.66], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.05, .3, .92), win, [s * .55, .92, -.06]));
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#fff59d', [s * .42, .54, 1.14]));
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#ef5350', [s * .42, .54, -1.14]));
  });
  // 車頂紅藍警示燈
  g.add(mk(T, new T.BoxGeometry(.34, .14, .18), '#e53935', [-.18, 1.2, -.04], [0, 0, 0], [1, 1, 1], { emissive: '#e53935', emissiveIntensity: .55 }));
  g.add(mk(T, new T.BoxGeometry(.34, .14, .18), '#2979ff', [.18, 1.2, -.04], [0, 0, 0], [1, 1, 1], { emissive: '#2979ff', emissiveIntensity: .55 }));
  // 四個車輪（貼地 y=0）
  [[-.62, .72], [.62, .72], [-.62, -.72], [.62, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 12), '#1a1a1a', [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.13, .13, .2, 8), '#cfd8dc', [x, .26, z], [0, 0, 90 * D]));
  });
  return g;
});

// 16. 機車
W3D.add('scooter', '機車', '交通工具', T => {
  const g = new T.Group();
  const mint = '#26c6da', dark = '#263238', silver = '#cfd8dc', seat = '#3e2723';
  // 前後輪（貼地 y=0）
  [.68, -.68].forEach(z => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 12), dark, [0, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 8), silver, [0, .28, z], [0, 0, 90 * D]));
  });
  // 踏板與後車身（台灣常見速克達造型）
  g.add(mk(T, new T.BoxGeometry(.44, .12, .76), dark, [0, .32, .06]));
  g.add(mk(T, new T.BoxGeometry(.5, .44, .82), mint, [0, .58, -.52]));
  g.add(mk(T, new T.BoxGeometry(.44, .14, .74), seat, [0, .86, -.48]));
  // 前斜板與龍頭
  g.add(mk(T, new T.BoxGeometry(.44, .72, .22), mint, [0, .74, .54], [-14 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.54, .22, .26), mint, [0, 1.18, .44]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .08, 10), '#fff59d', [0, 1.18, .58], [90 * D, 0, 0], [1, 1, 1], { emissive: '#fff176', emissiveIntensity: .45 }));
  // 雙側把手與後照鏡
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.035, .035, .22, 6), dark, [s * .36, 1.18, .44], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.02, .02, .22, 5), silver, [s * .26, 1.36, .44]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .04, 8), dark, [s * .28, 1.48, .44], [90 * D, 0, 0]));
  });
  // 排氣管與尾燈
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .62, 8), dark, [.3, .32, -.66], [82 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.26, .12, .06), '#e53935', [0, .68, -.94]));
  return g;
});

// 17. 捷運列車
W3D.add('mrt_train', '捷運列車', '交通工具', T => {
  const g = new T.Group();
  const white = '#f5f7fa', blue = '#0277bd', dark = '#263238', win = '#4fc3f7';
  // 軌道基座（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.42, .08, 3.0), '#b0bec5', [0, .04, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.08, .08, 3.0), '#546e7a', [s * .48, .12, 0]));
  });
  // 列車底盤與流線車體（台北捷運藍白配色）
  g.add(mk(T, new T.BoxGeometry(1.18, .22, 2.72), dark, [0, .28, 0]));
  g.add(mk(T, new T.BoxGeometry(1.26, 1.06, 2.58), white, [0, .92, -.06]));
  g.add(mk(T, new T.BoxGeometry(1.3, .22, 2.6), blue, [0, .58, -.06]));
  // 車頭微傾面與大前窗
  g.add(mk(T, new T.BoxGeometry(1.22, .98, .26), white, [0, .88, 1.28], [-12 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(1.06, .5, .08), dark, [0, 1.04, 1.4], [-12 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#fff59d', [s * .38, .56, 1.42]));
  });
  // 車頂空調箱
  g.add(mk(T, new T.BoxGeometry(.76, .16, 1.62), '#cfd8dc', [0, 1.52, -.08]));
  // 兩側車窗與車門線
  [-.92, -.32, .28, .88].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.BoxGeometry(.05, .42, .42), win, [s * .64, 1.04, z]));
    });
  });
  return g;
});

// 18. 挖土機
W3D.add('excavator', '挖土機', '交通工具', T => {
  const g = new T.Group();
  const yellow = '#ffb300', dark = '#263238', glass = '#81d4fa', metal = '#78909c';
  // 左右履帶（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.34, .34, 1.62), dark, [s * .52, .17, -.1]));
    g.add(mk(T, new T.CylinderGeometry(.17, .17, .34, 10), dark, [s * .52, .17, .7], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.17, .17, .34, 10), dark, [s * .52, .17, -.9], [0, 0, 90 * D]));
  });
  // 轉盤、車身與駕駛艙
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .18, 12), dark, [0, .42, -.1]));
  g.add(mk(T, new T.BoxGeometry(1.16, .58, 1.38), yellow, [0, .8, -.22]));
  g.add(mk(T, new T.BoxGeometry(.64, .74, .78), yellow, [-.22, 1.36, -.02]));
  g.add(mk(T, new T.BoxGeometry(.54, .54, .8), glass, [-.22, 1.4, .02]));
  // 兩段挖臂與鏟斗（朝 +z 伸出）
  g.add(mk(T, new T.BoxGeometry(.2, .24, 1.24), yellow, [.32, 1.32, .56], [-48 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.16, .2, 1.06), yellow, [.32, 1.36, 1.34], [52 * D, 0, 0]));
  // 鏟斗與斗齒
  g.add(mk(T, new T.BoxGeometry(.56, .42, .46), metal, [.32, .74, 1.54], [25 * D, 0, 0]));
  [-.18, 0, .18].forEach(dx => {
    g.add(mk(T, new T.ConeGeometry(.05, .18, 4), dark, [.32 + dx, .52, 1.36], [-70 * D, 0, 0]));
  });
  return g;
});

// 19. 垃圾車
W3D.add('garbage_truck', '垃圾車', '交通工具', T => {
  const g = new T.Group();
  const yellow = '#fdd835', green = '#43a047', win = '#81d4fa', black = '#212121';
  // 台灣經典黃色車頭與綠色壓縮車斗
  g.add(mk(T, new T.BoxGeometry(1.18, .92, .86), yellow, [0, .8, .88]));
  g.add(mk(T, new T.BoxGeometry(1.0, .4, .06), win, [0, 1.02, 1.32]));
  g.add(mk(T, new T.BoxGeometry(1.24, 1.12, 1.56), yellow, [0, .9, -.36]));
  g.add(mk(T, new T.BoxGeometry(1.28, .26, 1.58), green, [0, .9, -.36]));
  // 後方傾斜壓縮斗
  g.add(mk(T, new T.BoxGeometry(1.18, .92, .48), yellow, [0, .84, -1.28], [14 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.96, .34, .12), '#37474f', [0, .58, -1.52]));
  // 車頂警示燈與頭燈
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .16, 8), '#ff6f00', [0, 1.34, .92], [0, 0, 0], [1, 1, 1], { emissive: '#ff6f00', emissiveIntensity: .5 }));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#fff59d', [s * .4, .56, 1.32]));
    g.add(mk(T, new T.BoxGeometry(.05, .36, .48), win, [s * .6, 1.02, .88]));
  });
  // 四個車輪（貼地 y=0）
  [[-.62, .86], [.62, .86], [-.62, -.72], [.62, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 12), black, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .22, 8), '#cfd8dc', [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 20. 計程車
W3D.add('taxi', '計程車', '交通工具', T => {
  const g = new T.Group();
  const yellow = '#ffca28', black = '#212121', win = '#81d4fa';
  // 黃色轎車身與車頂
  g.add(mk(T, new T.BoxGeometry(1.22, .46, 2.2), yellow, [0, .5, 0]));
  g.add(mk(T, new T.BoxGeometry(1.06, .44, 1.12), yellow, [0, .92, -.06]));
  // 車頂 TAXI 燈箱
  g.add(mk(T, new T.BoxGeometry(.44, .18, .22), '#fff59d', [0, 1.22, -.04], [0, 0, 0], [1, 1, 1], { emissive: '#fff176', emissiveIntensity: .45 }));
  // 前後擋風玻璃與車窗
  g.add(mk(T, new T.BoxGeometry(.94, .34, .06), win, [0, .92, .52], [-18 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.94, .34, .06), win, [0, .92, -.64], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.05, .3, .88), win, [s * .54, .92, -.06]));
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#fff9c4', [s * .4, .54, 1.11]));
    g.add(mk(T, new T.BoxGeometry(.22, .12, .06), '#ef5350', [s * .4, .54, -1.11]));
  });
  // 四個車輪（貼地 y=0）
  [[-.62, .7], [.62, .7], [-.62, -.7], [.62, -.7]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 12), black, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.13, .13, .2, 8), '#cfd8dc', [x, .26, z], [0, 0, 90 * D]));
  });
  return g;
});

/**
 * W3D 圖庫 3D 模型 - Batch 3（建築與自然，共 20 個）
 *
 * 1.  castle       | 城堡     | 建築與自然
 * 2.  windmill     | 風車     | 建築與自然
 * 3.  lighthouse   | 燈塔     | 建築與自然
 * 4.  school       | 學校     | 建築與自然
 * 5.  taipei_101   | 台北 101 | 建築與自然
 * 6.  pavilion     | 涼亭     | 建築與自然
 * 7.  tent         | 帳篷     | 建築與自然
 * 8.  treehouse    | 樹屋     | 建築與自然
 * 9.  slide        | 溜滑梯   | 建築與自然
 * 10. swing        | 鞦韆     | 建築與自然
 * 11. sunflower    | 向日葵   | 建築與自然
 * 12. cactus       | 仙人掌   | 建築與自然
 * 13. mushroom     | 蘑菇     | 建築與自然
 * 14. coconut_tree | 椰子樹   | 建築與自然
 * 15. potted_plant | 盆栽     | 建築與自然
 * 16. tulip        | 鬱金香   | 建築與自然
 * 17. cloud        | 雲朵     | 建築與自然
 * 18. mountain     | 高山     | 建築與自然
 * 19. snowman      | 雪人     | 建築與自然
 * 20. rainbow      | 彩虹     | 建築與自然
 */

// 1. 城堡
W3D.add('castle', '城堡', '建築與自然', T => {
  const g = new T.Group();
  const stone = '#e8dfd1', roof = '#3949ab', door = '#6d4c41', flag = '#e53935';
  // 主堡牆體與中央高塔
  g.add(mk(T, new T.BoxGeometry(1.72, 1.18, 1.38), stone, [0, .59, 0]));
  g.add(mk(T, new T.BoxGeometry(.74, 1.88, .74), stone, [0, .94, -.06]));
  g.add(mk(T, new T.ConeGeometry(.58, .82, 4), roof, [0, 2.28, -.06], [0, 45 * D, 0]));
  // 拱門大門
  g.add(mk(T, new T.BoxGeometry(.44, .56, .08), door, [0, .28, .71]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .08, 10), door, [0, .56, .71], [90 * D, 0, 0]));
  // 四角圓塔與藍尖頂
  [[-.86, .66], [.86, .66], [-.86, -.66], [.86, -.66]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .3, 1.54, 10), stone, [x, .77, z]));
    g.add(mk(T, new T.ConeGeometry(.38, .66, 10), roof, [x, 1.86, z]));
  });
  // 女兒牆垛口
  [-.52, 0, .52].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.22, .18, .18), stone, [x, 1.27, .64]));
  });
  // 旗杆與紅旗
  g.add(mk(T, new T.CylinderGeometry(.025, .025, .44, 6), '#ffd54f', [0, 2.86, -.06]));
  g.add(mk(T, new T.ConeGeometry(.12, .3, 3), flag, [.14, 2.98, -.06], [0, 0, -90 * D]));
  return g;
});

// 2. 風車
W3D.add('windmill', '風車', '建築與自然', T => {
  const g = new T.Group();
  const wall = '#f5ede0', roof = '#c62828', wood = '#8d6e63', sail = '#fff8e1';
  // 草地底座與錐形塔身
  g.add(mk(T, new T.CylinderGeometry(.92, 1.0, .14, 12), '#66bb6a', [0, .07, 0]));
  g.add(mk(T, new T.CylinderGeometry(.46, .72, 1.76, 8), wall, [0, 1.02, 0]));
  g.add(mk(T, new T.ConeGeometry(.58, .66, 8), roof, [0, 2.22, 0]));
  // 木門與小窗
  g.add(mk(T, new T.BoxGeometry(.32, .52, .08), wood, [0, .4, .68]));
  g.add(mk(T, new T.BoxGeometry(.22, .26, .08), '#81d4fa', [0, 1.24, .56]));
  // 轉軸與四片大風車葉片
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .28, 8), wood, [0, 1.76, .58], [90 * D, 0, 0]));
  for (let i = 0; i < 4; i++) {
    const a = (i * 90 + 25) * D;
    const arm = new T.Group();
    arm.position.set(0, 1.76, .72);
    arm.rotation.z = a;
    arm.add(mk(T, new T.BoxGeometry(.07, 1.06, .06), wood, [0, .54, 0]));
    arm.add(mk(T, new T.BoxGeometry(.34, .78, .03), sail, [.18, .66, .02]));
    g.add(arm);
  }
  return g;
});

// 3. 燈塔
W3D.add('lighthouse', '燈塔', '建築與自然', T => {
  const g = new T.Group();
  const red = '#e53935', white = '#fafafa', dark = '#37474f';
  // 礁岩基座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.82, 1.05, .36, 9), '#78909c', [0, .18, 0]));
  // 紅白相間塔身（5 層）
  const colors = [white, red, white, red, white];
  colors.forEach((c, i) => {
    const rBot = .56 - i * .05, rTop = .51 - i * .05;
    g.add(mk(T, new T.CylinderGeometry(rTop, rBot, .38, 12), c, [0, .55 + i * .38, 0]));
  });
  // 觀景陽台與玻璃燈室
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .1, 12), dark, [0, 2.3, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .28, .44, 10), '#fff59d', [0, 2.56, 0], [0, 0, 0], [1, 1, 1], { emissive: '#ffeb3b', emissiveIntensity: .8 }));
  g.add(mk(T, new T.ConeGeometry(.38, .38, 10), red, [0, 2.96, 0]));
  g.add(mk(T, new T.SphereGeometry(.07, 8, 8), '#ffd54f', [0, 3.18, 0]));
  // 小門與窗戶
  g.add(mk(T, new T.BoxGeometry(.24, .38, .08), dark, [0, .55, .54]));
  g.add(mk(T, new T.BoxGeometry(.16, .2, .08), '#81d4fa', [0, 1.32, .45]));
  return g;
});

// 4. 學校
W3D.add('school', '學校', '建築與自然', T => {
  const g = new T.Group();
  const wall = '#ffe0b2', roof = '#d84315', win = '#81d4fa', white = '#ffffff';
  // 主校舍與左右翼
  g.add(mk(T, new T.BoxGeometry(2.38, 1.18, .92), wall, [0, .59, 0]));
  g.add(mk(T, new T.BoxGeometry(2.5, .14, 1.04), roof, [0, 1.24, 0]));
  // 中央鐘樓與三角山牆
  g.add(mk(T, new T.BoxGeometry(.76, 1.62, 1.06), wall, [0, .81, .04]));
  g.add(mk(T, new T.ConeGeometry(.6, .56, 4), roof, [0, 1.9, .04], [0, 45 * D, 0]));
  // 時鐘
  g.add(mk(T, new T.CylinderGeometry(.18, .18, .06, 12), white, [0, 1.38, .58], [90 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.03, .12, .08), '#212121', [0, 1.42, .6]));
  g.add(mk(T, new T.BoxGeometry(.1, .03, .08), '#212121', [.04, 1.38, .6]));
  // 大門與階梯
  g.add(mk(T, new T.BoxGeometry(.38, .56, .08), '#6d4c41', [0, .28, .58]));
  g.add(mk(T, new T.BoxGeometry(.66, .08, .28), '#cfd8dc', [0, .04, .68]));
  // 兩排教室窗戶
  [-.88, -.54, .54, .88].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.22, .28, .06), win, [x, .42, .47]));
    g.add(mk(T, new T.BoxGeometry(.22, .28, .06), win, [x, .86, .47]));
  });
  // 旗杆與國旗感小旗
  g.add(mk(T, new T.CylinderGeometry(.025, .025, 1.2, 6), '#cfd8dc', [-1.42, .6, .45]));
  g.add(mk(T, new T.BoxGeometry(.36, .22, .03), '#e53935', [-1.24, 1.08, .45]));
  return g;
});

// 5. 台北 101
W3D.add('taipei_101', '台北 101', '建築與自然', T => {
  const g = new T.Group();
  const glass = '#26a69a', trim = '#b2dfdb', base = '#546e7a';
  // 基座裙樓（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.16, .62, 1.16), base, [0, .31, 0]));
  g.add(mk(T, new T.BoxGeometry(.84, .58, .84), glass, [0, .9, 0]));
  // 經典 8 節倒梯形竹節塔身
  for (let i = 0; i < 8; i++) {
    const y = 1.34 + i * .34;
    const s = 1 - i * .018;
    g.add(mk(T, new T.CylinderGeometry(.42 * s, .33 * s, .32, 4), glass, [0, y, 0], [0, 45 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.44 * s, .44 * s, .04, 4), trim, [0, y + .15, 0], [0, 45 * D, 0]));
  }
  // 頂部收窄塔冠與避雷針尖塔
  g.add(mk(T, new T.BoxGeometry(.44, .34, .44), glass, [0, 4.06, 0]));
  g.add(mk(T, new T.BoxGeometry(.28, .3, .28), trim, [0, 4.36, 0]));
  g.add(mk(T, new T.CylinderGeometry(.025, .07, .66, 6), '#cfd8dc', [0, 4.82, 0]));
  return g;
});

// 6. 涼亭
W3D.add('pavilion', '涼亭', '建築與自然', T => {
  const g = new T.Group();
  const red = '#c62828', roof = '#2e7d32', stone = '#d7ccc8', gold = '#ffd54f';
  // 八角石基台（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.06, 1.16, .2, 6), stone, [0, .1, 0]));
  g.add(mk(T, new T.BoxGeometry(.56, .1, .34), stone, [0, .05, 1.1]));
  // 6 根紅柱與護欄座椅
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 30 * D;
    const x = Math.cos(a) * .84, z = Math.sin(a) * .84;
    g.add(mk(T, new T.CylinderGeometry(.065, .07, 1.24, 8), red, [x, .82, z]));
  }
  // 中央小石桌
  g.add(mk(T, new T.CylinderGeometry(.28, .22, .42, 8), stone, [0, .41, 0]));
  // 雙層飛簷六角屋頂與寶頂
  g.add(mk(T, new T.ConeGeometry(1.28, .58, 6), roof, [0, 1.72, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .66, .24, 6), red, [0, 2.02, 0]));
  g.add(mk(T, new T.ConeGeometry(.78, .52, 6), roof, [0, 2.38, 0]));
  g.add(mk(T, new T.SphereGeometry(.1, 8, 8), gold, [0, 2.68, 0], [0, 0, 0], [1, 1, 1], { metalness: .5 }));
  return g;
});

// 7. 帳篷
W3D.add('tent', '帳篷', '建築與自然', T => {
  const g = new T.Group();
  const orange = '#ff7043', cream = '#fff8e1', dark = '#3e2723', grass = '#66bb6a';
  // 草地底墊
  g.add(mk(T, new T.CylinderGeometry(1.24, 1.28, .08, 12), grass, [0, .04, 0]));
  // 三角帳篷主體（ExtrudeGeometry）
  const s = new T.Shape();
  s.moveTo(-.88, 0); s.lineTo(.88, 0); s.lineTo(0, 1.28); s.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: 1.56, bevelEnabled: false }), orange, [0, .08, -.78]));
  // 門簾開口與內側深色空間
  const door = new T.Shape();
  door.moveTo(-.44, 0); door.lineTo(.44, 0); door.lineTo(0, .86); door.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(door, { depth: .04, bevelEnabled: false }), dark, [0, .08, .77]));
  // 翻開的門布
  [-1, 1].forEach(side => {
    g.add(mk(T, new T.ConeGeometry(.24, .82, 3), cream, [side * .48, .48, .82], [0, 0, side * 22 * D]));
  });
  // 營柱與小營火
  g.add(mk(T, new T.CylinderGeometry(.03, .03, 1.4, 6), '#8d6e63', [0, .74, .78]));
  g.add(mk(T, new T.CylinderGeometry(.03, .03, 1.4, 6), '#8d6e63', [0, .74, -.78]));
  g.add(mk(T, new T.ConeGeometry(.14, .32, 6), '#ffb300', [.76, .24, .88], [0, 0, 0], [1, 1, 1], { emissive: '#ff6f00', emissiveIntensity: .6 }));
  g.add(mk(T, new T.CylinderGeometry(.04, .04, .36, 6), dark, [.76, .12, .88], [90 * D, 45 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.04, .04, .36, 6), dark, [.76, .12, .88], [90 * D, -45 * D, 0]));
  return g;
});

// 8. 樹屋
W3D.add('treehouse', '樹屋', '建築與自然', T => {
  const g = new T.Group();
  const trunk = '#6d4c41', wood = '#c88a4b', roof = '#d84315', leaf = '#4caf50';
  // 粗壯樹幹與草地
  g.add(mk(T, new T.CylinderGeometry(.92, 1.0, .1, 12), '#81c784', [0, .05, 0]));
  g.add(mk(T, new T.CylinderGeometry(.32, .44, 1.42, 8), trunk, [0, .76, 0]));
  // 木造平台與繩梯
  g.add(mk(T, new T.BoxGeometry(1.36, .12, 1.24), wood, [0, 1.44, .06]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.025, .025, 1.38, 6), '#d7ccc8', [s * .18, .75, .64]));
  });
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, new T.BoxGeometry(.36, .04, .06), wood, [0, .28 + i * .24, .64]));
  }
  // 小木屋與斜屋頂
  g.add(mk(T, new T.BoxGeometry(.96, .76, .88), '#e6b87c', [0, 1.88, -.02]));
  g.add(mk(T, new T.ConeGeometry(.86, .58, 4), roof, [0, 2.54, -.02], [0, 45 * D, 0]));
  g.add(mk(T, new T.BoxGeometry(.26, .42, .06), trunk, [0, 1.72, .43]));
  g.add(mk(T, new T.BoxGeometry(.22, .22, .06), '#fff59d', [.32, 1.98, .43]));
  // 茂密樹冠球簇
  [[-.76, 1.96, -.1], [.76, 1.96, -.1], [0, 2.34, -.64], [-.54, 2.48, -.42], [.54, 2.48, -.42]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.IcosahedronGeometry(.48, 1), leaf, [x, y, z]));
  });
  return g;
});

// 9. 溜滑梯
W3D.add('slide', '溜滑梯', '建築與自然', T => {
  const g = new T.Group();
  const blue = '#1e88e5', yellow = '#ffca28', red = '#ef5350';
  // 後方四根支柱與平台（貼地 y=0）
  [[-.34, -.68], [.34, -.68], [-.34, -.12], [.34, -.12]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.055, .055, 1.48, 8), blue, [x, .74, z]));
  });
  g.add(mk(T, new T.BoxGeometry(.76, .1, .64), red, [0, 1.18, -.4]));
  // 頂部安全護欄
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.06, .06, .64), red, [s * .34, 1.48, -.4]));
  });
  // 階梯（5 階）
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, new T.BoxGeometry(.64, .06, .14), yellow, [0, .2 + i * .22, -.92 + i * .06]));
  }
  // 滑道與兩側護邊（朝 +z 滑下至 y=0）
  g.add(mk(T, new T.BoxGeometry(.64, .08, 1.66), yellow, [0, .64, .56], [42 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.07, .2, 1.68), red, [s * .32, .72, .56], [42 * D, 0, 0]));
  });
  // 滑道末端緩衝段
  g.add(mk(T, new T.BoxGeometry(.64, .08, .36), yellow, [0, .06, 1.32]));
  return g;
});

// 10. 鞦韆
W3D.add('swing', '鞦韆', '建築與自然', T => {
  const g = new T.Group();
  const red = '#e53935', yellow = '#ffb300', rope = '#8d6e63', seat = '#1e88e5';
  // 左右 A 字支架（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.055, .06, 1.98, 8), red, [s * .96, .92, .42], [-22 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.055, .06, 1.98, 8), red, [s * .96, .92, -.42], [22 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.04, .04, .96, 6), yellow, [s * .96, .76, 0], [90 * D, 0, 0]));
  });
  // 頂部橫樑
  g.add(mk(T, new T.CylinderGeometry(.07, .07, 2.26, 8), yellow, [0, 1.84, 0], [0, 0, 90 * D]));
  // 兩組鞦韆吊繩與坐墊
  [-.38, .38].forEach(cx => {
    [-.16, .16].forEach(dx => {
      g.add(mk(T, new T.CylinderGeometry(.02, .02, 1.28, 6), rope, [cx + dx, 1.18, 0]));
    });
    g.add(mk(T, new T.BoxGeometry(.44, .07, .24), seat, [cx, .52, 0]));
  });
  return g;
});

// 11. 向日葵
W3D.add('sunflower', '向日葵', '建築與自然', T => {
  const g = new T.Group();
  const stem = '#43a047', center = '#5d4037', petal = '#ffca28', pot = '#d86c3b';
  // 花盆底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.42, .32, .48, 10), pot, [0, .24, 0]));
  g.add(mk(T, new T.CylinderGeometry(.46, .44, .1, 10), '#e87e4c', [0, .48, 0]));
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .06, 10), '#4e342e', [0, .5, 0]));
  // 莖與兩片大葉子
  g.add(mk(T, new T.CylinderGeometry(.065, .08, 1.28, 8), stem, [0, 1.14, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 8, 6), '#66bb6a', [s * .28, .96, .04], [0, 0, -s * 28 * D], [1.2, .35, .85]));
  });
  // 花盤（朝 +z 微笑綻放）
  g.add(mk(T, new T.CylinderGeometry(.34, .34, .14, 12), center, [0, 1.82, .08], [76 * D, 0, 0]));
  // 12 片黃花瓣
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.12, .36, 4), petal, [Math.cos(a) * .46, 1.82 + Math.sin(a) * .46, .08], [0, 0, a - 90 * D], [1, 1, .35]));
  }
  return g;
});

// 12. 仙人掌
W3D.add('cactus', '仙人掌', '建築與自然', T => {
  const g = new T.Group();
  const green = '#43a047', pot = '#d8703c', flower = '#ff5252';
  // 陶盆（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.52, .38, .54, 10), pot, [0, .27, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .54, .1, 10), '#e8824c', [0, .54, 0]));
  g.add(mk(T, new T.CylinderGeometry(.46, .46, .06, 10), '#d7b377', [0, .56, 0]));
  // 主柱與頂圓帽
  g.add(mk(T, new T.CylinderGeometry(.24, .26, 1.24, 8), green, [0, 1.18, 0]));
  g.add(mk(T, new T.SphereGeometry(.24, 8, 8), green, [0, 1.8, 0]));
  // 左右兩根彎曲分支
  g.add(mk(T, new T.CylinderGeometry(.14, .14, .44, 7), green, [-.34, 1.12, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.CylinderGeometry(.14, .14, .54, 7), green, [-.52, 1.38, 0]));
  g.add(mk(T, new T.SphereGeometry(.14, 7, 7), green, [-.52, 1.65, 0]));
  g.add(mk(T, new T.CylinderGeometry(.13, .13, .38, 7), green, [.32, 1.32, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.CylinderGeometry(.13, .13, .44, 7), green, [.48, 1.54, 0]));
  g.add(mk(T, new T.SphereGeometry(.13, 7, 7), green, [.48, 1.76, 0]));
  // 頂端小紅花
  g.add(mk(T, new T.IcosahedronGeometry(.13, 0), flower, [0, 2.08, 0]));
  return g;
});

// 13. 蘑菇
W3D.add('mushroom', '蘑菇', '建築與自然', T => {
  const g = new T.Group();
  const cap = '#e53935', stem = '#fff3e0', spot = '#ffffff';
  // 粗蘑菇柄（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.28, .38, .86, 10), stem, [0, .43, 0]));
  g.add(mk(T, new T.CylinderGeometry(.68, .68, .08, 12), '#ffe0b2', [0, .86, 0]));
  // 紅傘蓋
  g.add(mk(T, new T.SphereGeometry(.76, 14, 10, 0, Math.PI * 2, 0, Math.PI * .52), cap, [0, .86, 0], [0, 0, 0], [1, .84, 1]));
  // 白色圓點（7 顆）
  [[0, 1.48, 0], [.42, 1.24, .32], [-.42, 1.24, .32], [.46, 1.18, -.28], [-.46, 1.18, -.28], [0, 1.26, .54], [0, 1.26, -.54]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.12, 8, 6), spot, [x, y, z]));
  });
  // 旁邊迷你小蘑菇
  g.add(mk(T, new T.CylinderGeometry(.1, .14, .32, 8), stem, [.56, .16, .34]));
  g.add(mk(T, new T.SphereGeometry(.26, 10, 8, 0, Math.PI * 2, 0, Math.PI * .52), cap, [.56, .32, .34]));
  return g;
});

// 14. 椰子樹
W3D.add('coconut_tree', '椰子樹', '建築與自然', T => {
  const g = new T.Group();
  const trunk = '#8d6e63', leaf = '#43a047', nut = '#5d4037', sand = '#ffe082';
  // 沙丘小島底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.72, .96, .18, 10), sand, [0, .09, 0]));
  // 微彎節狀樹幹
  for (let i = 0; i < 6; i++) {
    const r = .2 - i * .016;
    g.add(mk(T, new T.CylinderGeometry(r * .92, r, .34, 7), trunk, [Math.sin(i * .25) * .18, .32 + i * .3, 0], [0, 0, -i * 3 * D]));
  }
  const topX = Math.sin(5 * .25) * .18, topY = 2.02;
  // 3 顆椰子
  [[.16, .14], [-.16, .14], [0, -.18]].forEach(([dx, dz]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 8, 8), nut, [topX + dx, topY - .12, dz]));
  });
  // 6 片放射下垂大椰葉
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const arm = new T.Group();
    arm.position.set(topX, topY, 0);
    arm.rotation.y = a;
    arm.add(mk(T, new T.ConeGeometry(.24, 1.15, 4), leaf, [0, .1, .56], [68 * D, 0, 0], [1, 1, .28]));
    g.add(arm);
  }
  return g;
});

// 15. 盆栽
W3D.add('potted_plant', '盆栽', '建築與自然', T => {
  const g = new T.Group();
  const pot = '#e07a5f', soil = '#4e342e', leaf1 = '#2e7d32', leaf2 = '#66bb6a';
  // 圓花盆與盆緣（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.5, .36, .62, 12), pot, [0, .31, 0]));
  g.add(mk(T, new T.CylinderGeometry(.55, .52, .12, 12), '#f29479', [0, .62, 0]));
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .06, 12), soil, [0, .65, 0]));
  // 8 片茂盛放射綠葉
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const c = i % 2 === 0 ? leaf1 : leaf2;
    const h = i % 2 === 0 ? .76 : .58;
    const grp = new T.Group();
    grp.position.set(0, .68, 0);
    grp.rotation.y = a;
    grp.add(mk(T, new T.CylinderGeometry(.03, .035, h * .55, 6), leaf1, [0, h * .25, .14], [24 * D, 0, 0]));
    grp.add(mk(T, new T.SphereGeometry(.22, 8, 6), c, [0, h * .65, .3], [32 * D, 0, 0], [.85, 1.35, .28]));
    g.add(grp);
  }
  return g;
});

// 16. 鬱金香
W3D.add('tulip', '鬱金香', '建築與自然', T => {
  const g = new T.Group();
  const petal = '#ec407a', petal2 = '#f48fb1', stem = '#43a047', pot = '#f5f5f5';
  // 白色小花盆（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.4, .3, .48, 10), pot, [0, .24, 0]));
  g.add(mk(T, new T.CylinderGeometry(.44, .42, .08, 10), '#e0e0e0', [0, .48, 0]));
  g.add(mk(T, new T.CylinderGeometry(.35, .35, .05, 10), '#5d4037', [0, .5, 0]));
  // 細長花莖與兩片長葉
  g.add(mk(T, new T.CylinderGeometry(.045, .05, 1.02, 8), stem, [0, 1.0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.14, .78, 4), '#66bb6a', [s * .22, .86, 0], [0, 0, -s * 24 * D], [1, 1, .3]));
  });
  // 杯狀花苞（6 片立體花瓣）
  g.add(mk(T, new T.SphereGeometry(.24, 10, 8), petal, [0, 1.62, 0], [0, 0, 0], [1, 1.15, 1]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.14, .46, 5), i % 2 ? petal2 : petal, [Math.cos(a) * .16, 1.72, Math.sin(a) * .16], [Math.sin(a) * 16 * D, 0, -Math.cos(a) * 16 * D]));
  }
  return g;
});

// 17. 雲朵
W3D.add('cloud', '雲朵', '建築與自然', T => {
  const g = new T.Group();
  const white = '#ffffff', shade = '#e3f2fd';
  // 蓬鬆雲朵本體（底部貼地於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.82, .88, .12, 12), '#bbdefb', [0, .06, 0], [0, 0, 0], [1.3, 1, .75]));
  [[0, .72, 0, .54], [-.56, .56, .04, .44], [.58, .54, -.02, .42], [-.26, .88, -.08, .38], [.28, .82, .08, .36], [0, .48, .22, .36], [0, .48, -.22, .34]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.IcosahedronGeometry(r, 1), white, [x, y, z]));
  });
  // 可愛小雨滴裝飾
  [-.36, 0, .36].forEach(x => {
    g.add(mk(T, new T.ConeGeometry(.07, .18, 6), '#4fc3f7', [x, .24, .32]));
  });
  g.add(mk(T, new T.SphereGeometry(.26, 8, 6), shade, [-.66, .42, -.12]));
  return g;
});

// 18. 高山
W3D.add('mountain', '高山', '建築與自然', T => {
  const g = new T.Group();
  const rock = '#546e7a', green = '#4caf50', snow = '#ffffff', trunk = '#6d4c41';
  // 草地底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.36, 1.46, .14, 12), green, [0, .07, 0]));
  // 主峰與白雪山頂
  g.add(mk(T, new T.ConeGeometry(.96, 2.08, 6), rock, [0, 1.14, -.08]));
  g.add(mk(T, new T.ConeGeometry(.38, .82, 6), snow, [0, 1.79, -.08]));
  // 左右側峰
  g.add(mk(T, new T.ConeGeometry(.68, 1.38, 6), '#607d8b', [-.74, .79, .18]));
  g.add(mk(T, new T.ConeGeometry(.24, .48, 6), snow, [-.74, 1.25, .18]));
  g.add(mk(T, new T.ConeGeometry(.58, 1.14, 6), '#455a64', [.76, .67, .24]));
  // 山腳小針葉樹（3 棵）
  [[-.42, .84], [.36, .92], [.08, .78]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.04, .05, .2, 6), trunk, [x, .22, z]));
    g.add(mk(T, new T.ConeGeometry(.16, .38, 6), '#2e7d32', [x, .44, z]));
  });
  return g;
});

// 19. 雪人
W3D.add('snowman', '雪人', '建築與自然', T => {
  const g = new T.Group();
  const snow = '#ffffff', red = '#e53935', black = '#212121', wood = '#6d4c41';
  // 下身球（貼地 y=0）與頭球
  g.add(mk(T, new T.SphereGeometry(.62, 14, 10), snow, [0, .56, 0]));
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), snow, [0, 1.38, 0]));
  // 紅圍巾與垂擺
  g.add(mk(T, new T.TorusGeometry(.34, .09, 8, 14), red, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.16, .42, .08), red, [.22, .86, .34], [0, 0, 12 * D]));
  // 黑色大禮帽
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .06, 12), black, [0, 1.76, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .26, .42, 12), black, [0, 1.98, 0]));
  g.add(mk(T, new T.CylinderGeometry(.285, .285, .08, 12), red, [0, 1.82, 0]));
  // 胡蘿蔔鼻、黑煤球眼與鈕扣
  g.add(mk(T, new T.ConeGeometry(.07, .34, 7), '#ff7043', [0, 1.38, .52], [90 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), black, [s * .16, 1.48, .36]));
    // 樹枝手臂
    g.add(mk(T, new T.CylinderGeometry(.03, .035, .62, 6), wood, [s * .68, .92, 0], [0, 0, -s * 55 * D]));
  });
  [.72, .52, .34].forEach(y => {
    g.add(mk(T, new T.SphereGeometry(.055, 6, 6), black, [0, y, .58]));
  });
  return g;
});

// 20. 彩虹
W3D.add('rainbow', '彩虹', '建築與自然', T => {
  const g = new T.Group();
  const colors = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'];
  // 六道半圓彩虹拱門
  colors.forEach((c, i) => {
    const r = 1.18 - i * .12;
    g.add(mk(T, new T.TorusGeometry(r, .065, 8, 22, Math.PI), c, [0, .34, 0]));
  });
  // 左右兩端白雲底座（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.IcosahedronGeometry(.36, 1), '#ffffff', [s * .9, .34, 0]));
    g.add(mk(T, new T.IcosahedronGeometry(.28, 1), '#ffffff', [s * 1.16, .26, .08]));
    g.add(mk(T, new T.IcosahedronGeometry(.28, 1), '#ffffff', [s * .66, .26, -.06]));
  });
  return g;
});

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
  const base = '#263238', planet = '#f4c27a', band = '#d9934c', ring1 = '#ffe0b2', ring2 = '#bcaaa4';
  // 天文展示底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .66, .12, 14), base, [0, .06, 0]));
  g.add(mk(T, new T.CylinderGeometry(.05, .06, .58, 8), '#78909c', [0, .36, 0]));
  // 土星球體與條紋
  const body = new T.Group();
  body.position.set(0, 1.18, 0);
  body.rotation.z = -24 * D;
  body.add(mk(T, new T.SphereGeometry(.56, 14, 12), planet));
  body.add(mk(T, new T.TorusGeometry(.54, .055, 6, 18), band, [0, .14, 0], [90 * D, 0, 0]));
  body.add(mk(T, new T.TorusGeometry(.55, .05, 6, 18), '#e6a85c', [0, -.12, 0], [90 * D, 0, 0]));
  // 多層土星環
  body.add(mk(T, new T.TorusGeometry(.86, .09, 6, 24), ring1, [0, 0, 0], [90 * D, 0, 0], [1, 1, .16]));
  body.add(mk(T, new T.TorusGeometry(1.04, .06, 6, 24), ring2, [0, 0, 0], [90 * D, 0, 0], [1, 1, .14]));
  body.add(mk(T, new T.TorusGeometry(1.16, .04, 6, 24), ring1, [0, 0, 0], [90 * D, 0, 0], [1, 1, .12]));
  // 兩顆小衛星
  body.add(mk(T, new T.SphereGeometry(.08, 8, 8), '#cfd8dc', [1.18, .22, .32]));
  body.add(mk(T, new T.SphereGeometry(.06, 8, 8), '#eceff1', [-.98, -.18, .42]));
  g.add(body);
  return g;
});

// 2. 太陽
W3D.add('sun', '太陽', '太空與科學', T => {
  const g = new T.Group();
  const core = '#ffca28', ray = '#ff8f00', base = '#263238';
  // 展示底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.52, .62, .12, 12), base, [0, .06, 0]));
  g.add(mk(T, new T.CylinderGeometry(.05, .06, .52, 8), '#78909c', [0, .34, 0]));
  // 太陽主球體
  g.add(mk(T, new T.IcosahedronGeometry(.58, 1), core, [0, 1.24, 0], [0, 0, 0], [1, 1, 1], { emissive: '#ff9800', emissiveIntensity: .45 }));
  // 12 道放射狀太陽光芒
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.14, .38, 4), ray, [Math.cos(a) * .8, 1.24 + Math.sin(a) * .8, 0], [0, 0, a - 90 * D], [1, 1, 1], { emissive: '#ff6f00', emissiveIntensity: .35 }));
  }
  // 可愛笑臉（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.06, 8, 8), '#4e342e', [s * .2, 1.32, .54]));
    g.add(mk(T, new T.SphereGeometry(.07, 6, 6), '#ff7043', [s * .32, 1.18, .5], [0, 0, 0], [1, .6, .5]));
  });
  return g;
});

// 3. 月亮
W3D.add('moon', '月亮', '太空與科學', T => {
  const g = new T.Group();
  const moon = '#ffe066', star = '#fff59d', base = '#1a237e';
  // 星空底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .66, .12, 12), base, [0, .06, 0]));
  g.add(mk(T, new T.CylinderGeometry(.045, .055, .42, 8), '#ffd54f', [0, .28, 0]));
  // 彎月造型（ExtrudeGeometry）
  const s = new T.Shape();
  s.absarc(0, 0, .68, 35 * D, 325 * D, false);
  s.absarc(.28, 0, .54, 310 * D, 50 * D, true);
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .26, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }), moon, [0, 1.16, -.13], [0, 0, 12 * D], [1, 1, 1], { emissive: '#fbc02d', emissiveIntensity: .3 }));
  // 4 顆環繞小星星
  [[.46, 1.36, .08], [.62, .94, -.04], [.28, 1.66, .04], [-.56, 1.72, .06]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.OctahedronGeometry(.11, 0), star, [x, y, z], [0, 0, 0], [1, 1, 1], { emissive: '#fff176', emissiveIntensity: .6 }));
  });
  // 底座裝飾雲與月表隕石坑
  [-.36, 0, .36].forEach((x, i) => {
    g.add(mk(T, new T.IcosahedronGeometry(i === 1 ? .14 : .18, 1), '#e8eaf6', [x, .18, .22]));
  });
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .04, 8), '#fbc02d', [-.34, 1.32, .14], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .04, 8), '#fbc02d', [-.42, 1.02, .14], [90 * D, 0, 0]));
  return g;
});

// 4. 太空人
W3D.add('astronaut', '太空人', '太空與科學', T => {
  const g = new T.Group();
  const suit = '#f5f7fa', trim = '#1e88e5', visor = '#ffb300', gray = '#78909c';
  // 雙靴與雙腿（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.24, .14, .34), gray, [s * .18, .07, .05]));
    g.add(mk(T, new T.CylinderGeometry(.11, .12, .5, 8), suit, [s * .18, .38, 0]));
    g.add(mk(T, new T.CylinderGeometry(.115, .115, .08, 8), trim, [s * .18, .24, 0]));
  });
  // 太空服軀幹、胸前控制面板與維生背包
  g.add(mk(T, new T.BoxGeometry(.64, .74, .4), suit, [0, 1.0, 0]));
  g.add(mk(T, new T.BoxGeometry(.34, .24, .08), gray, [0, 1.08, .22]));
  g.add(mk(T, new T.BoxGeometry(.08, .08, .09), '#ef5350', [-.08, 1.1, .23]));
  g.add(mk(T, new T.BoxGeometry(.08, .08, .09), '#4caf50', [.08, 1.1, .23]));
  g.add(mk(T, new T.BoxGeometry(.52, .64, .26), '#e0e0e0', [0, 1.04, -.32]));
  // 雙臂與手套（右手舉起打招呼）
  g.add(mk(T, new T.CylinderGeometry(.095, .09, .54, 8), suit, [-.44, 1.02, 0], [0, 0, 16 * D]));
  g.add(mk(T, new T.SphereGeometry(.1, 8, 8), trim, [-.52, .74, 0]));
  g.add(mk(T, new T.CylinderGeometry(.095, .09, .54, 8), suit, [.48, 1.24, .06], [0, 0, -135 * D]));
  g.add(mk(T, new T.SphereGeometry(.1, 8, 8), trim, [.68, 1.44, .06]));
  // 頭盔與金色反光面罩
  g.add(mk(T, new T.SphereGeometry(.38, 12, 10), suit, [0, 1.66, .02]));
  g.add(mk(T, new T.SphereGeometry(.3, 10, 8), visor, [0, 1.66, .16], [0, 0, 0], [1, .86, .9], { metalness: .65, roughness: .2 }));
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .24, 5), gray, [.34, 1.88, -.08]));
  return g;
});

// 5. 人造衛星
W3D.add('satellite', '人造衛星', '太空與科學', T => {
  const g = new T.Group();
  const gold = '#ffb300', panel = '#1565c0', silver = '#cfd8dc', base = '#263238';
  // 底座與支架（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .66, .12, 12), base, [0, .06, 0]));
  g.add(mk(T, new T.CylinderGeometry(.05, .06, .68, 8), '#78909c', [0, .42, 0]));
  // 金箔八角衛星主體
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .76, 8), gold, [0, 1.14, 0], [0, 0, 0], [1, 1, 1], { metalness: .55, roughness: .35 }));
  // 前方碟形通訊天線（朝 +z）
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .22, 8), silver, [0, 1.14, .44], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.32, .16, 12), silver, [0, 1.14, .58], [-90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .24, 6), '#ef5350', [0, 1.14, .68], [90 * D, 0, 0]));
  // 頂部天線
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .38, 6), silver, [0, 1.7, 0]));
  g.add(mk(T, new T.SphereGeometry(.06, 8, 8), '#ef5350', [0, 1.9, 0]));
  // 左右兩片大片太陽能電池板
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.04, .04, .34, 6), silver, [s * .52, 1.14, 0], [0, 0, 90 * D]));
    g.add(mk(T, new T.BoxGeometry(.96, .58, .05), panel, [s * 1.12, 1.14, 0], [18 * D, 0, 0]));
    g.add(mk(T, new T.BoxGeometry(.98, .04, .07), silver, [s * 1.12, 1.14, 0], [18 * D, 0, 0]));
    g.add(mk(T, new T.BoxGeometry(.04, .6, .07), silver, [s * 1.12, 1.14, 0], [18 * D, 0, 0]));
  });
  return g;
});

// 6. 望遠鏡
W3D.add('telescope', '望遠鏡', '太空與科學', T => {
  const g = new T.Group();
  const tube = '#f5f7fa', trim = '#1e88e5', dark = '#37474f', tripod = '#546e7a';
  // 三腳架（三隻腳皆精準貼地 y=0）
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 30 * D;
    const x = Math.cos(a) * .36, z = Math.sin(a) * .36;
    const leg = new T.Group();
    leg.position.set(0, 1.12, 0);
    leg.rotation.y = -a;
    leg.add(mk(T, new T.CylinderGeometry(.035, .04, 1.28, 7), tripod, [.26, -.58, 0], [0, 0, 24 * D]));
    g.add(leg);
    g.add(mk(T, new T.SphereGeometry(.05, 6, 6), dark, [x * 1.48, .04, z * 1.48]));
  }
  // 雲台支架
  g.add(mk(T, new T.CylinderGeometry(.12, .14, .18, 10), dark, [0, 1.18, 0]));
  g.add(mk(T, new T.BoxGeometry(.16, .24, .16), dark, [0, 1.36, 0]));
  // 主鏡筒（朝 +z 仰角 28 度）
  const scope = new T.Group();
  scope.position.set(0, 1.54, .04);
  scope.rotation.x = -28 * D;
  scope.add(mk(T, new T.CylinderGeometry(.16, .12, 1.42, 12), tube, [0, 0, .06], [90 * D, 0, 0]));
  scope.add(mk(T, new T.CylinderGeometry(.19, .17, .24, 12), trim, [0, 0, .78], [90 * D, 0, 0]));
  scope.add(mk(T, new T.CylinderGeometry(.15, .15, .06, 12), '#81d4fa', [0, 0, .9], [90 * D, 0, 0]));
  // 目鏡與尋星鏡
  scope.add(mk(T, new T.CylinderGeometry(.06, .08, .28, 8), dark, [0, 0, -.76], [90 * D, 0, 0]));
  scope.add(mk(T, new T.CylinderGeometry(.045, .045, .48, 8), trim, [0, .24, .12], [90 * D, 0, 0]));
  scope.add(mk(T, new T.CylinderGeometry(.025, .025, .16, 6), dark, [0, .16, .12]));
  g.add(scope);
  return g;
});

// 7. 顯微鏡
W3D.add('microscope', '顯微鏡', '太空與科學', T => {
  const g = new T.Group();
  const body = '#f5f7fa', dark = '#263238', metal = '#90a4ae', accent = '#1e88e5';
  // 馬蹄形重底座（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.96, .16, 1.18), dark, [0, .08, 0]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .08, 10), '#fff59d', [0, .2, .16], [0, 0, 0], [1, 1, 1], { emissive: '#ffeb3b', emissiveIntensity: .4 }));
  // 彎臂支架與調焦旋鈕
  g.add(mk(T, new T.BoxGeometry(.22, .96, .26), body, [0, .64, -.42]));
  g.add(mk(T, new T.BoxGeometry(.22, .22, .68), body, [0, 1.12, -.16]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.13, .13, .08, 10), accent, [s * .18, .72, -.42], [0, 0, 90 * D]));
  });
  // 載物台與玻片夾
  g.add(mk(T, new T.BoxGeometry(.76, .08, .66), dark, [0, .58, .08]));
  g.add(mk(T, new T.BoxGeometry(.44, .03, .18), '#81d4fa', [0, .64, .1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.06, .04, .26), metal, [s * .24, .65, .04]));
  });
  // 鏡筒、物鏡轉盤與目鏡
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .64, 10), body, [0, 1.38, .12], [-18 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.09, .1, .28, 10), dark, [0, 1.76, .0], [-18 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.18, .18, .08, 10), dark, [0, 1.02, .14]));
  [-.08, .08].forEach(dx => {
    g.add(mk(T, new T.CylinderGeometry(.045, .035, .24, 8), metal, [dx, .88, .14]));
  });
  return g;
});

// 8. 燒杯
W3D.add('beaker', '燒杯', '太空與科學', T => {
  const g = new T.Group();
  // 底座與透明玻璃杯壁（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .06, 16), '#e1f5fe', [0, .03, 0], [0, 0, 0], [1, 1, 1], { transparent: true, opacity: .65, roughness: .15 }));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, 1.38, 16, 1, true), '#b3e5fc', [0, .72, 0], [0, 0, 0], [1, 1, 1], { transparent: true, opacity: .45, roughness: .1, side: 2 }));
  g.add(mk(T, new T.TorusGeometry(.56, .035, 8, 20), '#e1f5fe', [0, 1.42, 0], [90 * D, 0, 0]));
  // 內部發亮綠色實驗液體
  g.add(mk(T, new T.CylinderGeometry(.5, .5, .82, 14), '#00e676', [0, .47, 0], [0, 0, 0], [1, 1, 1], { emissive: '#00c853', emissiveIntensity: .25, roughness: .25 }));
  // 浮動氣泡（5 顆）
  [[.18, .98, .12, .09], [-.16, 1.12, -.08, .07], [.04, 1.28, .16, .06], [-.22, .94, .18, .06], [.12, 1.48, -.06, .08]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 8, 8), '#b9f6ca', [x, y, z]));
  });
  // 外側白色刻度線（5 條）
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, new T.BoxGeometry(i % 2 === 0 ? .24 : .14, .025, .02), '#ffffff', [0, .28 + i * .22, .57]));
  }
  return g;
});

// 9. U 型磁鐵
W3D.add('u_magnet', 'U 型磁鐵', '太空與科學', T => {
  const g = new T.Group();
  const red = '#e53935', blue = '#1e88e5', silver = '#cfd8dc';
  // 兩根垂直磁臂（站立於 y=0）與銀色磁極端
  g.add(mk(T, new T.BoxGeometry(.3, .36, .3), silver, [-.48, .18, 0]));
  g.add(mk(T, new T.BoxGeometry(.3, .36, .3), silver, [.48, .18, 0]));
  g.add(mk(T, new T.BoxGeometry(.3, .76, .3), red, [-.48, .74, 0]));
  g.add(mk(T, new T.BoxGeometry(.3, .76, .3), blue, [.48, .74, 0]));
  // 頂部 U 型彎弧（左右分紅藍兩半）
  g.add(mk(T, new T.TorusGeometry(.48, .15, 8, 14, Math.PI / 2), blue, [0, 1.12, 0], [0, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.48, .15, 8, 14, Math.PI / 2), red, [0, 1.12, 0], [0, 0, 90 * D]));
  // 兩側被吸住的小金屬釘裝飾
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.035, .035, .28, 6), '#78909c', [s * .76, .16, .08], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.03, .03, .22, 6), '#90a4ae', [s * .74, .28, -.08], [0, 20 * D, 90 * D]));
  });
  return g;
});

// 10. 書本
W3D.add('book', '書本', '學校與文具', T => {
  const g = new T.Group();
  const cover = '#1e88e5', page = '#fffdf5', gold = '#ffd54f', ribbon = '#e53935';
  // 書本底層（平放略微展開立於 y=0）
  g.add(mk(T, new T.BoxGeometry(1.18, .08, 1.52), cover, [0, .04, 0]));
  // 白色書頁疊層
  g.add(mk(T, new T.BoxGeometry(1.08, .28, 1.42), page, [.03, .22, 0]));
  // 上封面與書背
  g.add(mk(T, new T.BoxGeometry(1.18, .08, 1.52), cover, [0, .4, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, 1.52, 10, 1, false, 0, Math.PI), '#1565c0', [-.58, .22, 0], [90 * D, 0, 180 * D]));
  // 封面金色框飾與星星徽章
  g.add(mk(T, new T.BoxGeometry(.84, .03, 1.12), gold, [.04, .45, 0]));
  g.add(mk(T, new T.BoxGeometry(.72, .04, 1.0), cover, [.04, .455, 0]));
  g.add(mk(T, new T.OctahedronGeometry(.14, 0), gold, [.04, .5, -.1], [0, 0, 0], [1, .35, 1]));
  g.add(mk(T, new T.BoxGeometry(.52, .03, .08), gold, [.04, .46, .26]));
  // 紅色書籤緞帶與四角金釦
  g.add(mk(T, new T.BoxGeometry(.14, .03, .52), ribbon, [.14, .18, .86], [20 * D, 0, 0]));
  [[.54, .7], [.54, -.7]].forEach(([x, z]) => {
    g.add(mk(T, new T.BoxGeometry(.12, .1, .12), gold, [x, .4, z]));
  });
  return g;
});

// 11. 鉛筆
W3D.add('pencil', '鉛筆', '學校與文具', T => {
  const g = new T.Group();
  const yellow = '#ffca28', wood = '#f3d2a2', lead = '#263238', metal = '#cfd8dc', pink = '#ff8a9e';
  // 底座小筆座（讓鉛筆斜立於 y=0 更生動）
  g.add(mk(T, new T.CylinderGeometry(.46, .52, .12, 12), '#5c6bc0', [0, .06, 0]));
  const p = new T.Group();
  p.position.set(0, .12, 0);
  p.rotation.z = -18 * D;
  // 六角形黃色筆身
  p.add(mk(T, new T.CylinderGeometry(.16, .16, 1.68, 6), yellow, [0, 1.16, 0]));
  // 筆尖木頭與石墨筆芯
  p.add(mk(T, new T.ConeGeometry(.16, .34, 6), wood, [0, .18, 0], [180 * D, 0, 0]));
  p.add(mk(T, new T.ConeGeometry(.06, .14, 6), lead, [0, .05, 0], [180 * D, 0, 0]));
  // 金屬套環與粉紅橡皮擦
  p.add(mk(T, new T.CylinderGeometry(.165, .165, .2, 12), metal, [0, 2.08, 0], [0, 0, 0], [1, 1, 1], { metalness: .6 }));
  p.add(mk(T, new T.TorusGeometry(.165, .016, 6, 14), '#90a4ae', [0, 2.04, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.TorusGeometry(.165, .016, 6, 14), '#90a4ae', [0, 2.12, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.CylinderGeometry(.155, .155, .24, 12), pink, [0, 2.28, 0]));
  p.add(mk(T, new T.SphereGeometry(.155, 10, 8, 0, Math.PI * 2, 0, Math.PI * .5), pink, [0, 2.4, 0]));
  p.add(mk(T, new T.BoxGeometry(.03, 1.48, .02), '#fbc02d', [0, 1.16, .155]));
  p.add(mk(T, new T.CylinderGeometry(.18, .22, .06, 12), '#3949ab', [0, .06, 0]));
  g.add(p);
  return g;
});

// 12. 橡皮擦
W3D.add('eraser', '橡皮擦', '學校與文具', T => {
  const g = new T.Group();
  const white = '#fafafa', blue = '#1e88e5', black = '#263238';
  // 經典藍白黑紙套橡皮擦（立於 y=0）
  g.add(mk(T, new T.BoxGeometry(.76, .34, 1.24), white, [0, .17, 0]));
  // 紙套本體
  g.add(mk(T, new T.BoxGeometry(.8, .38, .82), blue, [0, .19, -.16]));
  g.add(mk(T, new T.BoxGeometry(.81, .39, .24), white, [0, .19, .02]));
  g.add(mk(T, new T.BoxGeometry(.81, .39, .14), black, [0, .19, -.16]));
  // 可愛小橡皮擦屑與紙套紅線
  g.add(mk(T, new T.BoxGeometry(.815, .395, .04), '#ef5350', [0, .19, .18]));
  [[.54, .05, .36], [-.48, .04, .54], [.32, .04, .76], [-.24, .04, .82], [.58, .04, -.12], [-.56, .04, -.18]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.DodecahedronGeometry(.06, 0), white, [x, y, z]));
  });
  return g;
});

// 13. 直尺
W3D.add('ruler', '直尺', '學校與文具', T => {
  const g = new T.Group();
  const wood = '#f5c76b', mark = '#4e342e';
  // 站立微傾展示（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(2.4, .56, .1), wood, [0, .28, 0]));
  g.add(mk(T, new T.BoxGeometry(2.4, .12, .04), '#e0a943', [0, .5, .04], [-25 * D, 0, 0]));
  // 刻度線（11 條長短交錯）
  for (let i = 0; i <= 10; i++) {
    const x = -1.0 + i * .2;
    const h = i % 5 === 0 ? .22 : .13;
    g.add(mk(T, new T.BoxGeometry(.025, h, .02), mark, [x, .54 - h / 2, .055]));
  }
  // 掛孔
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .12, 10), '#795548', [-1.05, .28, 0], [90 * D, 0, 0]));
  return g;
});

// 14. 書包
W3D.add('backpack', '書包', '學校與文具', T => {
  const g = new T.Group();
  const main = '#ef5350', pocket = '#ffca28', strap = '#37474f', buckle = '#cfd8dc';
  // 主包身（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.06, 1.24, .54), main, [0, .62, 0]));
  g.add(mk(T, new T.CylinderGeometry(.53, .53, .54, 12, 1, false, 0, Math.PI), main, [0, 1.24, 0], [90 * D, 0, -90 * D]));
  // 前方拉鍊小口袋（朝 +z）
  g.add(mk(T, new T.BoxGeometry(.78, .54, .22), pocket, [0, .38, .36]));
  g.add(mk(T, new T.BoxGeometry(.64, .05, .04), buckle, [0, .58, .48]));
  // 頂部手提把
  g.add(mk(T, new T.TorusGeometry(.16, .045, 6, 12, Math.PI), strap, [0, 1.64, 0]));
  // 兩側水壺網袋與水壺
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.16, .42, .32), '#d32f2f', [s * .58, .32, 0]));
    // 背後雙肩背帶
    g.add(mk(T, new T.BoxGeometry(.16, .98, .12), strap, [s * .28, .68, -.32]));
    g.add(mk(T, new T.BoxGeometry(.18, .08, .14), buckle, [s * .28, .36, -.32]));
  });
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .38, 8), '#4fc3f7', [.58, .56, 0]));
  return g;
});

// 15. 黑板
W3D.add('blackboard', '黑板', '學校與文具', T => {
  const g = new T.Group();
  const wood = '#a1683a', board = '#1b5e20', chalk = '#ffffff';
  // 畫板內容 Canvas
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b5e20'; ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 28px sans-serif';
    ctx.fillText('1 + 1 = 2', 32, 52);
    ctx.fillStyle = '#fff59d'; ctx.fillText('ABC', 150, 100);
  }
  const tex = new T.CanvasTexture(c);
  // 落地支架（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.BoxGeometry(.1, 1.72, .1), wood, [s * .96, .86, 0]));
    g.add(mk(T, new T.BoxGeometry(.12, .1, .68), wood, [s * .96, .05, 0]));
  });
  // 黑板面與四邊木框
  g.add(mk(T, new T.BoxGeometry(1.88, 1.06, .06), mat(T, '#ffffff', { map: tex, flatShading: false }), [0, 1.18, 0]));
  g.add(mk(T, new T.BoxGeometry(2.04, .1, .12), wood, [0, 1.72, 0]));
  g.add(mk(T, new T.BoxGeometry(2.04, .1, .18), wood, [0, .64, .04]));
  // 板擦與三支彩色粉筆
  g.add(mk(T, new T.BoxGeometry(.26, .1, .1), '#ef5350', [-.58, .74, .09]));
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .18, 6), chalk, [.3, .71, .09], [0, 0, 90 * D]));
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .18, 6), '#fff176', [.52, .71, .09], [0, 0, 90 * D]));
  return g;
});

// 16. 電腦
W3D.add('computer', '電腦', '學校與文具', T => {
  const g = new T.Group();
  const body = '#eceff1', dark = '#263238', screen = '#4fc3f7';
  // 螢幕底座與支柱（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.64, .06, .46), '#b0bec5', [0, .03, -.24]));
  g.add(mk(T, new T.BoxGeometry(.18, .38, .12), '#90a4ae', [0, .24, -.28]));
  // 顯示器外殼與彩色桌面螢幕
  g.add(mk(T, new T.BoxGeometry(1.52, .96, .1), dark, [0, .86, -.24]));
  g.add(mk(T, new T.BoxGeometry(1.4, .82, .04), screen, [0, .88, -.18], [0, 0, 0], [1, 1, 1], { emissive: '#0288d1', emissiveIntensity: .35 }));
  // 螢幕上的可愛視窗方塊
  g.add(mk(T, new T.BoxGeometry(.56, .38, .03), '#ffffff', [-.22, .94, -.15]));
  g.add(mk(T, new T.BoxGeometry(.56, .08, .035), '#ffca28', [-.22, 1.1, -.145]));
  g.add(mk(T, new T.BoxGeometry(.36, .32, .03), '#fff9c4', [.36, .82, -.15]));
  // 鍵盤與按鍵排
  g.add(mk(T, new T.BoxGeometry(1.16, .06, .42), body, [-.12, .03, .38], [6 * D, 0, 0]));
  for (let r = 0; r < 3; r++) {
    g.add(mk(T, new T.BoxGeometry(1.02, .03, .07), '#90a4ae', [-.12, .065 + r * .005, .28 + r * .1]));
  }
  // 滑鼠
  g.add(mk(T, new T.SphereGeometry(.12, 10, 8), body, [.72, .06, .38], [0, 0, 0], [.85, .55, 1.3]));
  g.add(mk(T, new T.BoxGeometry(.03, .04, .07), dark, [.72, .11, .34]));
  return g;
});

// 17. 平板
W3D.add('tablet', '平板', '學校與文具', T => {
  const g = new T.Group();
  const body = '#37474f', screen = '#e3f2fd', stand = '#90a4ae';
  // 後方斜撐架（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.64, .06, .52), stand, [0, .03, -.12]));
  g.add(mk(T, new T.BoxGeometry(.18, .66, .08), stand, [0, .34, -.26], [24 * D, 0, 0]));
  // 平板機身（朝 +z 略仰）
  const tab = new T.Group();
  tab.position.set(0, .64, .06);
  tab.rotation.x = -16 * D;
  tab.add(mk(T, new T.BoxGeometry(1.36, .96, .09), body));
  tab.add(mk(T, new T.BoxGeometry(1.2, .8, .04), screen, [0, 0, .04]));
  // 6 個彩色 App 圖示
  const cols = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043'];
  cols.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    tab.add(mk(T, new T.BoxGeometry(.22, .22, .04), c, [-.32 + col * .32, .16 - row * .32, .055]));
  });
  // Home 鍵
  tab.add(mk(T, new T.CylinderGeometry(.04, .04, .04, 10), '#cfd8dc', [.63, 0, .045], [90 * D, 0, 0]));
  g.add(tab);
  return g;
});

// 18. 時鐘
W3D.add('clock', '時鐘', '學校與文具', T => {
  const g = new T.Group();
  const frame = '#ef5350', face = '#ffffff', metal = '#ffd54f', dark = '#212121';
  // 兩隻鬧鐘小腳（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.06, .08, .22, 8), metal, [s * .38, .11, 0], [0, 0, -s * 24 * D]));
  });
  // 圓形鐘身與白色鐘面
  g.add(mk(T, new T.CylinderGeometry(.66, .66, .34, 16), frame, [0, .78, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .36, 16), face, [0, .78, 0], [90 * D, 0, 0]));
  // 12 個鐘點刻度
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const isMain = i % 3 === 0;
    g.add(mk(T, new T.BoxGeometry(isMain ? .05 : .03, isMain ? .12 : .07, .03), dark, [Math.sin(a) * .45, .78 + Math.cos(a) * .45, .19], [0, 0, -a]));
  }
  // 時針、分針與中心軸
  g.add(mk(T, new T.BoxGeometry(.05, .28, .03), dark, [-.08, .88, .21], [0, 0, 42 * D]));
  g.add(mk(T, new T.BoxGeometry(.035, .38, .03), dark, [.08, .92, .22], [0, 0, -28 * D]));
  g.add(mk(T, new T.SphereGeometry(.055, 8, 8), frame, [0, .78, .22]));
  // 頂部兩個金屬鬧鈴與小錘
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.22, 10, 8, 0, Math.PI * 2, 0, Math.PI * .55), metal, [s * .46, 1.34, 0], [0, 0, -s * 35 * D], [1, 1, 1], { metalness: .5 }));
  });
  g.add(mk(T, new T.CylinderGeometry(.03, .03, .22, 6), metal, [0, 1.48, 0]));
  return g;
});

// 19. 獎盃
W3D.add('trophy', '獎盃', '學校與文具', T => {
  const g = new T.Group();
  const gold = '#ffca28', base = '#4e342e', plaque = '#ffe082';
  // 雙層深木底座與銘牌（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.84, .18, .84), base, [0, .09, 0]));
  g.add(mk(T, new T.BoxGeometry(.68, .22, .68), '#5d4037', [0, .29, 0]));
  g.add(mk(T, new T.BoxGeometry(.44, .14, .04), plaque, [0, .28, .35]));
  // 金色盃腳與盃身
  g.add(mk(T, new T.CylinderGeometry(.1, .22, .42, 10), gold, [0, .61, 0], [0, 0, 0], [1, 1, 1], { metalness: .6, roughness: .25 }));
  g.add(mk(T, new T.CylinderGeometry(.46, .22, .76, 12), gold, [0, 1.18, 0], [0, 0, 0], [1, 1, 1], { metalness: .6, roughness: .25 }));
  g.add(mk(T, new T.TorusGeometry(.46, .045, 8, 16), gold, [0, 1.56, 0], [90 * D, 0, 0], [1, 1, 1], { metalness: .6 }));
  // 左右雙耳把手
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.24, .045, 6, 12, Math.PI), gold, [s * .42, 1.24, 0], [0, 0, -s * 90 * D], [1, 1, 1], { metalness: .6 }));
  });
  // 盃身浮雕星星與底座裝飾環
  g.add(mk(T, new T.OctahedronGeometry(.14, 0), '#fff59d', [0, 1.2, .38], [0, 0, 0], [1, 1, .4], { emissive: '#ffca28', emissiveIntensity: .3 }));
  g.add(mk(T, new T.TorusGeometry(.24, .03, 6, 14), '#ffe082', [0, .82, 0], [90 * D, 0, 0], [1, 1, 1], { metalness: .6 }));
  g.add(mk(T, new T.SphereGeometry(.07, 8, 8), '#fff59d', [0, .62, .16]));
  return g;
});

// 20. 獎牌
W3D.add('medal', '獎牌', '學校與文具', T => {
  const g = new T.Group();
  const gold = '#ffca28', rim = '#ffb300', red = '#e53935', blue = '#1e88e5';
  // 展示底座（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.78, .12, .46), '#37474f', [0, .06, 0]));
  // 金色大獎牌本體與外環
  g.add(mk(T, new T.CylinderGeometry(.52, .52, .12, 16), gold, [0, .66, 0], [90 * D, 0, 0], [1, 1, 1], { metalness: .6, roughness: .25 }));
  g.add(mk(T, new T.TorusGeometry(.52, .055, 8, 20), rim, [0, .66, 0], [0, 0, 0], [1, 1, 1], { metalness: .65 }));
  // 正面立體星星
  g.add(mk(T, new T.OctahedronGeometry(.22, 0), '#fff59d', [0, .66, .08], [0, 0, 0], [1, 1, .35], { emissive: '#ffca28', emissiveIntensity: .25 }));
  // 吊環與紅藍 V 型彩帶
  g.add(mk(T, new T.TorusGeometry(.1, .028, 6, 12), rim, [0, 1.24, 0]));
  g.add(mk(T, new T.BoxGeometry(.22, .74, .05), red, [-.22, 1.56, 0], [0, 0, 22 * D]));
  g.add(mk(T, new T.BoxGeometry(.22, .74, .05), blue, [.22, 1.56, 0], [0, 0, -22 * D]));
  g.add(mk(T, new T.BoxGeometry(.08, .74, .055), '#ffffff', [-.22, 1.56, 0], [0, 0, 22 * D]));
  g.add(mk(T, new T.BoxGeometry(.08, .74, .055), '#ffffff', [.22, 1.56, 0], [0, 0, -22 * D]));
  g.add(mk(T, new T.TorusGeometry(.38, .022, 6, 16), '#fff59d', [0, .66, .06]));
  g.add(mk(T, new T.BoxGeometry(.64, .06, .08), rim, [0, 1.88, 0]));
  return g;
});

/**
 * W3D 圖庫 3D 模型 - Batch 5（食物 + 運動與玩具 Part 1，共 20 個）
 *
 * 1.  cupcake          | 杯子蛋糕     | 食物
 * 2.  watermelon       | 西瓜         | 食物
 * 3.  banana           | 香蕉         | 食物
 * 4.  strawberry       | 草莓         | 食物
 * 5.  donut            | 甜甜圈       | 食物
 * 6.  ice_cream        | 冰淇淋       | 食物
 * 7.  hamburger        | 漢堡         | 食物
 * 8.  bubble_tea       | 珍珠奶茶     | 食物
 * 9.  bento            | 便當         | 食物
 * 10. xiaolongbao      | 小籠包       | 食物
 * 11. pineapple        | 鳳梨         | 食物
 * 12. pizza            | 披薩         | 食物
 * 13. onigiri          | 飯糰         | 食物
 * 14. soccer_ball      | 足球         | 運動與玩具
 * 15. basketball       | 籃球         | 運動與玩具
 * 16. baseball_set     | 棒球和球棒   | 運動與玩具
 * 17. badminton_racket | 羽球拍       | 運動與玩具
 * 18. building_blocks  | 積木         | 運動與玩具
 * 19. spinning_top     | 陀螺         | 運動與玩具
 * 20. teddy_bear       | 泰迪熊       | 運動與玩具
 */

// 1. 杯子蛋糕
W3D.add('cupcake', '杯子蛋糕', '食物', T => {
  const g = new T.Group();
  const cup = '#ff8a80', cream = '#fff0f5', cherry = '#d50000';
  // 皺褶蛋糕紙杯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .4, .58, 12), cup, [0, .29, 0]));
  // 三層旋轉奶油霜
  g.add(mk(T, new T.TorusGeometry(.44, .16, 8, 14), cream, [0, .64, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.3, .14, 8, 14), '#f8bbd0', [0, .86, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.24, .32, 10), cream, [0, 1.08, 0]));
  // 頂端紅櫻桃與梗
  g.add(mk(T, new T.SphereGeometry(.14, 10, 8), cherry, [0, 1.32, 0]));
  g.add(mk(T, new T.CylinderGeometry(.016, .016, .22, 5), '#4e342e', [.04, 1.48, 0], [0, 0, -24 * D]));
  // 彩色巧克力米（6 顆）
  const cols = ['#ffca28', '#4fc3f7', '#66bb6a', '#ab47bc', '#ff7043', '#ffee58'];
  cols.forEach((c, i) => {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.BoxGeometry(.08, .035, .035), c, [Math.cos(a) * .42, .74 + (i % 2) * .16, Math.sin(a) * .42], [0, a, 25 * D]));
  });
  return g;
});

// 2. 西瓜
W3D.add('watermelon', '西瓜', '食物', T => {
  const g = new T.Group();
  const rind = '#2e7d32', white = '#e8f5e9', flesh = '#ef5350', seed = '#212121';
  // 半圓切片西瓜（立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .28, 16, 1, false, 0, Math.PI), rind, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.82, .82, .3, 16, 1, false, 0, Math.PI), white, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .32, 16, 1, false, 0, Math.PI), flesh, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  // 西瓜籽（正反兩面共 10 顆）
  [[-.34, .64], [0, .48], [.34, .64], [-.18, .78], [.18, .78]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.045, 6, 6), seed, [x, y, .16], [0, 0, 0], [.7, 1.3, .5]));
    g.add(mk(T, new T.SphereGeometry(.045, 6, 6), seed, [x, y, -.16], [0, 0, 0], [.7, 1.3, .5]));
  });
  return g;
});

// 3. 香蕉
W3D.add('banana', '香蕉', '食物', T => {
  const g = new T.Group();
  const yellow = '#ffeb3b', tip = '#5d4037';
  // 三根一串的彎曲香蕉（立於 y=0）
  [-.26, 0, .26].forEach((dx, i) => {
    const c = new T.CatmullRomCurve3([
      new T.Vector3(dx, 1.28, -.16),
      new T.Vector3(dx * 1.1, .78, .28),
      new T.Vector3(dx * 1.15, .28, .22),
      new T.Vector3(dx * 1.1, .08, -.14)
    ]);
    g.add(mk(T, new T.TubeGeometry(c, 12, .12, 7, false), yellow));
    g.add(mk(T, new T.SphereGeometry(.06, 6, 6), tip, [dx * 1.1, .06, -.16]));
    g.add(mk(T, new T.CylinderGeometry(.045, .06, .16, 6), '#8bc34a', [dx, 1.34, -.18], [-22 * D, 0, -i * 6 * D + 6 * D]));
  });
  // 頂端香蕉蒂
  g.add(mk(T, new T.BoxGeometry(.42, .12, .16), tip, [0, 1.42, -.22]));
  return g;
});

// 4. 草莓
W3D.add('strawberry', '草莓', '食物', T => {
  const g = new T.Group();
  const red = '#e53935', seed = '#ffe082', leaf = '#43a047';
  // 草莓果體（上圓下微尖，立於 y=0）
  g.add(mk(T, new T.ConeGeometry(.58, .88, 12), red, [0, .44, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.58, 12, 10), red, [0, .86, 0], [0, 0, 0], [1, .78, 1]));
  // 表面小黃籽（10 顆）
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const y = i % 2 === 0 ? .84 : .56;
    const r = i % 2 === 0 ? .56 : .4;
    g.add(mk(T, new T.SphereGeometry(.038, 6, 6), seed, [Math.cos(a) * r, y, Math.sin(a) * r]));
  }
  // 頂部 6 片綠萼片與果蒂
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.16, .42, 4), leaf, [Math.cos(a) * .26, 1.28, Math.sin(a) * .26], [Math.sin(a) * 68 * D, 0, -Math.cos(a) * 68 * D], [1, 1, .28]));
  }
  g.add(mk(T, new T.CylinderGeometry(.05, .06, .24, 6), '#2e7d32', [0, 1.44, 0]));
  return g;
});

// 5. 甜甜圈
W3D.add('donut', '甜甜圈', '食物', T => {
  const g = new T.Group();
  const dough = '#e8b36d', icing = '#ff80ab';
  // 麵團環（直立斜放於小底座上，確保貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.62, .68, .08, 14), '#ffffff', [0, .04, 0]));
  g.add(mk(T, new T.TorusGeometry(.52, .26, 10, 18), dough, [0, .78, 0]));
  // 粉紅草莓糖霜層（覆蓋前半與上半）
  g.add(mk(T, new T.TorusGeometry(.52, .27, 10, 18), icing, [0, .8, .03], [0, 0, 0], [1, 1, .88]));
  // 彩色糖針（10 顆）
  const cols = ['#ffeb3b', '#4fc3f7', '#ffffff', '#69f0ae', '#ff7043'];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.BoxGeometry(.1, .035, .035), cols[i % cols.length], [Math.cos(a) * .54, .8 + Math.sin(a) * .54, .27], [0, 0, a + 35 * D]));
  }
  return g;
});

// 6. 冰淇淋
W3D.add('ice_cream', '冰淇淋', '食物', T => {
  const g = new T.Group();
  const cone = '#e0a254', scoop1 = '#ff9eb5', scoop2 = '#b9f6ca', cherry = '#d50000';
  // 甜筒立座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.42, .48, .12, 12), '#90caf9', [0, .06, 0]));
  // 威化餅乾甜筒
  g.add(mk(T, new T.ConeGeometry(.42, 1.06, 10), cone, [0, .62, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.41, .04, 6, 12), '#c9863a', [0, 1.12, 0], [90 * D, 0, 0]));
  // 兩球雙色冰淇淋（草莓 + 薄荷）
  g.add(mk(T, new T.IcosahedronGeometry(.44, 1), scoop1, [0, 1.38, 0]));
  g.add(mk(T, new T.IcosahedronGeometry(.36, 1), scoop2, [0, 1.84, 0]));
  // 巧克力淋醬與櫻桃
  g.add(mk(T, new T.SphereGeometry(.12, 8, 8), cherry, [0, 2.24, 0]));
  g.add(mk(T, new T.CylinderGeometry(.04, .04, .56, 6), '#6d4c41', [.26, 2.04, 0], [0, 0, -28 * D]));
  // 冰淇淋下緣小圓球（融化奶油感）
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.12, 6, 6), scoop1, [Math.cos(a) * .38, 1.18, Math.sin(a) * .38]));
  }
  return g;
});

// 7. 漢堡
W3D.add('hamburger', '漢堡', '食物', T => {
  const g = new T.Group();
  const bun = '#e6a34a', patty = '#6d3b1e', cheese = '#ffca28', lettuce = '#66bb6a', tomato = '#e53935';
  // 下麵包（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.74, .7, .24, 14), bun, [0, .12, 0]));
  // 生菜、牛肉排、起司片、番茄片
  g.add(mk(T, new T.CylinderGeometry(.82, .8, .08, 9), lettuce, [0, .28, 0]));
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .22, 14), patty, [0, .43, 0]));
  g.add(mk(T, new T.BoxGeometry(1.24, .06, 1.24), cheese, [0, .57, 0], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.68, .68, .1, 14), tomato, [0, .65, 0]));
  // 圓頂上麵包與白芝麻（7 顆）
  g.add(mk(T, new T.SphereGeometry(.76, 14, 10, 0, Math.PI * 2, 0, Math.PI * .52), bun, [0, .7, 0], [0, 0, 0], [1, .68, 1]));
  [[0, 1.21, 0], [.32, 1.12, .22], [-.32, 1.12, .22], [.34, 1.1, -.24], [-.34, 1.1, -.24], [0, 1.13, .4], [0, 1.13, -.4]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.045, 6, 6), '#fff8e1', [x, y, z], [0, 0, 0], [1.4, .5, .8]));
  });
  return g;
});

// 8. 珍珠奶茶
W3D.add('bubble_tea', '珍珠奶茶', '食物', T => {
  const g = new T.Group();
  const tea = '#d7a876', pearl = '#211814', lid = '#fff59d', straw = '#ff7043';
  // 透明外杯與奶茶（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.52, .38, 1.28, 14), tea, [0, .64, 0]));
  // 底部一圈黑糖珍珠（10 顆）
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.095, 8, 6), pearl, [Math.cos(a) * .33, .14 + (i % 2) * .12, Math.sin(a) * .33]));
  }
  // 封膜蓋與圓蓋
  g.add(mk(T, new T.CylinderGeometry(.56, .54, .08, 14), lid, [0, 1.3, 0]));
  g.add(mk(T, new T.SphereGeometry(.5, 14, 8, 0, Math.PI * 2, 0, Math.PI * .5), '#e1f5fe', [0, 1.34, 0], [0, 0, 0], [1, .62, 1], { transparent: true, opacity: .55 }));
  // 粗珍奶吸管
  g.add(mk(T, new T.CylinderGeometry(.075, .075, .96, 10), straw, [.12, 1.68, 0], [0, 0, -14 * D]));
  return g;
});

// 9. 便當
W3D.add('bento', '便當', '食物', T => {
  const g = new T.Group();
  const box = '#c62828', inside = '#263238', rice = '#ffffff';
  // 便當盒主體與隔板（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.56, .34, 1.12), box, [0, .17, 0]));
  g.add(mk(T, new T.BoxGeometry(1.44, .28, 1.0), inside, [0, .22, 0]));
  g.add(mk(T, new T.BoxGeometry(.05, .28, 1.0), box, [.04, .22, 0]));
  // 左側白飯與酸梅
  g.add(mk(T, new T.BoxGeometry(.64, .22, .9), rice, [-.36, .28, 0]));
  g.add(mk(T, new T.SphereGeometry(.09, 8, 6), '#e53935', [-.36, .42, 0]));
  // 右側配菜：炸雞排/肉排、玉子燒、花椰菜、小番茄
  g.add(mk(T, new T.BoxGeometry(.54, .18, .38), '#d8823c', [.4, .32, .22]));
  g.add(mk(T, new T.BoxGeometry(.26, .18, .34), '#ffca28', [.26, .32, -.24]));
  g.add(mk(T, new T.IcosahedronGeometry(.14, 1), '#43a047', [.56, .36, -.22]));
  g.add(mk(T, new T.SphereGeometry(.09, 8, 8), '#ef5350', [.56, .36, -.02]));
  // 旁邊一雙木筷子
  [-.06, .06].forEach(dz => {
    g.add(mk(T, new T.CylinderGeometry(.02, .028, 1.5, 6), '#d7a86e', [0, .03, .72 + dz], [0, 0, 90 * D]));
  });
  return g;
});

// 10. 小籠包
W3D.add('xiaolongbao', '小籠包', '食物', T => {
  const g = new T.Group();
  const bamboo = '#d7a86e', rim = '#b8864b', bao = '#fff8e7';
  // 竹蒸籠底座與圍邊（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .12, 16), '#f5deb3', [0, .06, 0]));
  g.add(mk(T, new T.TorusGeometry(.92, .08, 8, 18), bamboo, [0, .2, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.92, .08, 8, 18), rim, [0, .34, 0], [90 * D, 0, 0]));
  // 5 顆飽滿小籠包（中間 1 顆 + 周圍 4 顆）
  [[0, 0], [.44, .06], [-.44, .06], [0, .46], [0, -.44]].forEach(([x, z]) => {
    g.add(mk(T, new T.SphereGeometry(.26, 10, 8), bao, [x, .28, z], [0, 0, 0], [1, .76, 1]));
    g.add(mk(T, new T.ConeGeometry(.09, .14, 6), '#f5e6c8', [x, .5, z]));
  });
  return g;
});

// 11. 鳳梨
W3D.add('pineapple', '鳳梨', '食物', T => {
  const g = new T.Group();
  const body = '#ffb300', eye = '#d87a16', leaf = '#43a047';
  // 橢圓鳳梨果實（貼地 y=0）
  g.add(mk(T, new T.IcosahedronGeometry(.54, 1), body, [0, .66, 0], [0, 0, 0], [.95, 1.24, .95]));
  // 鳳梨鱗目（8 顆凸點）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.OctahedronGeometry(.09, 0), eye, [Math.cos(a) * .48, .5 + (i % 2) * .32, Math.sin(a) * .48]));
  }
  // 頂部冠芽葉叢（8 片劍形綠葉）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const tilt = i % 2 === 0 ? 28 * D : 48 * D;
    g.add(mk(T, new T.ConeGeometry(.14, .64, 4), i % 2 ? '#66bb6a' : leaf, [Math.cos(a) * .16, 1.48, Math.sin(a) * .16], [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt], [1, 1, .28]));
  }
  return g;
});

// 12. 披薩
W3D.add('pizza', '披薩', '食物', T => {
  const g = new T.Group();
  const crust = '#d9934c', cheese = '#ffca28', pep = '#d32f2f', green = '#43a047';
  // 三角切片披薩（平放於 y=0，尖端朝 +z）
  const s = new T.Shape();
  s.moveTo(-.72, -.76); s.lineTo(.72, -.76); s.lineTo(0, .86); s.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), cheese, [0, .1, 0], [90 * D, 0, 0]));
  // 外圈烤餅皮
  g.add(mk(T, new T.CylinderGeometry(.12, .12, 1.5, 10), crust, [0, .12, -.76], [0, 0, 90 * D]));
  // 義式臘腸片（5 片）
  [[-.26, -.38], [.26, -.38], [0, -.04], [-.16, .28], [.14, .32]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.13, .13, .04, 10), pep, [x, .13, z]));
  });
  // 青椒與起司點綴
  [[0, -.46], [.24, -.04], [-.24, -.02], [0, .54]].forEach(([x, z]) => {
    g.add(mk(T, new T.BoxGeometry(.12, .04, .06), green, [x, .13, z], [0, 35 * D, 0]));
  });
  return g;
});

// 13. 飯糰
W3D.add('onigiri', '飯糰', '食物', T => {
  const g = new T.Group();
  const rice = '#fafafa', nori = '#1b2620', salmon = '#ff8a65';
  // 圓角三角飯糰主體（立於 y=0）
  const s = new T.Shape();
  s.moveTo(-.68, 0); s.quadraticCurveTo(-.78, .08, -.68, .28);
  s.lineTo(-.12, 1.18); s.quadraticCurveTo(0, 1.32, .12, 1.18);
  s.lineTo(.68, .28); s.quadraticCurveTo(.78, .08, .68, 0); s.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .44, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2 }), rice, [0, .06, -.22]));
  // 下方深綠海苔片
  g.add(mk(T, new T.BoxGeometry(.64, .54, .6), nori, [0, .27, 0]));
  // 頂端鮭魚鬆與小表情
  g.add(mk(T, new T.SphereGeometry(.12, 8, 6), salmon, [0, 1.32, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), '#212121', [s * .2, .78, .3]));
    g.add(mk(T, new T.SphereGeometry(.06, 6, 6), '#ff8a80', [s * .32, .68, .28], [0, 0, 0], [1, .6, .5]));
  });
  // 海苔片旁點綴芝麻
  [-.34, .34, -.16, .16].forEach((x, i) => {
    g.add(mk(T, new T.SphereGeometry(.025, 6, 6), '#212121', [x, .94 + (i % 2) * .12, .29]));
  });
  return g;
});

// 14. 足球
W3D.add('soccer_ball', '足球', '運動與玩具', T => {
  const g = new T.Group();
  const white = '#fafafa', black = '#212121';
  // 球體主體（半徑 .68，貼地 y=0）
  g.add(mk(T, new T.IcosahedronGeometry(.68, 1), white, [0, .68, 0]));
  // 12 塊黑色五邊形球面貼片
  const dirs = [
    [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
    [.65, .65, .38], [-.65, .65, .38], [.65, -.65, .38], [-.65, -.65, .38],
    [.65, .65, -.38], [-.65, .65, -.38]
  ];
  dirs.forEach(([dx, dy, dz]) => {
    const v = new T.Vector3(dx, dy, dz).normalize().multiplyScalar(.66);
    const m = mk(T, new T.CylinderGeometry(.2, .2, .08, 5), black, [v.x, .68 + v.y, v.z]);
    m.lookAt(v.x * 2, .68 + v.y * 2, v.z * 2);
    m.rotateX(90 * D);
    g.add(m);
  });
  return g;
});

// 15. 籃球
W3D.add('basketball', '籃球', '運動與玩具', T => {
  const g = new T.Group();
  const orange = '#ef6c00', seam = '#212121';
  // 籃球本體（半徑 .68，貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.68, 16, 12), orange, [0, .68, 0]));
  // 經典黑色籃球縫線（十字與左右弧線）
  g.add(mk(T, new T.TorusGeometry(.68, .022, 6, 24), seam, [0, .68, 0]));
  g.add(mk(T, new T.TorusGeometry(.68, .022, 6, 24), seam, [0, .68, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.68, .022, 6, 24), seam, [0, .68, 0], [0, 90 * D, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.46, .022, 6, 20), seam, [s * .5, .68, 0], [0, 90 * D, 0]));
  });
  // 小置球環（貼地 y=0）
  g.add(mk(T, new T.TorusGeometry(.42, .05, 6, 14), '#37474f', [0, .05, 0], [90 * D, 0, 0]));
  // 4 個防滑凸點裝飾
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 45 * D;
    g.add(mk(T, new T.SphereGeometry(.04, 6, 6), '#37474f', [Math.cos(a) * .42, .05, Math.sin(a) * .42]));
  }
  return g;
});

// 16. 棒球和球棒
W3D.add('baseball_set', '棒球和球棒', '運動與玩具', T => {
  const g = new T.Group();
  const wood = '#d7a86e', grip = '#263238', ball = '#fafafa', red = '#e53935';
  // 草地底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.82, .88, .08, 14), '#66bb6a', [0, .04, 0]));
  // 斜立木質球棒
  const bat = new T.Group();
  bat.position.set(-.18, .12, 0);
  bat.rotation.z = -24 * D;
  bat.add(mk(T, new T.CylinderGeometry(.09, .09, .06, 10), grip, [0, .03, 0]));
  bat.add(mk(T, new T.CylinderGeometry(.06, .055, .64, 10), grip, [0, .36, 0]));
  bat.add(mk(T, new T.CylinderGeometry(.14, .06, 1.18, 12), wood, [0, 1.24, 0]));
  bat.add(mk(T, new T.SphereGeometry(.14, 10, 8), wood, [0, 1.84, 0]));
  g.add(bat);
  // 白色棒球與紅色縫線（置於草地右側）
  g.add(mk(T, new T.SphereGeometry(.26, 12, 10), ball, [.36, .34, .22]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 6, 16), red, [.48, .34, .22], [0, 90 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 6, 16), red, [.24, .34, .22], [0, 90 * D, 0]));
  // 本壘板標記與壘包釘
  g.add(mk(T, new T.CylinderGeometry(.32, .32, .04, 5), '#ffffff', [0, .1, -.22]));
  g.add(mk(T, new T.TorusGeometry(.1, .02, 6, 12), '#e53935', [-.18, .22, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.05, 6, 6), '#ffe082', [.58, .12, -.16]));
  return g;
});

// 17. 羽球拍
W3D.add('badminton_racket', '羽球拍', '運動與玩具', T => {
  const g = new T.Group();
  const frame = '#1e88e5', grip = '#263238', str = '#eceff1', white = '#ffffff';
  // 展示底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .62, .08, 12), '#43a047', [0, .04, 0]));
  // 羽球拍（微斜立）
  const r = new T.Group();
  r.position.set(-.16, .08, 0);
  r.rotation.z = -12 * D;
  r.add(mk(T, new T.CylinderGeometry(.065, .07, .48, 8), grip, [0, .24, 0]));
  r.add(mk(T, new T.CylinderGeometry(.028, .032, .68, 8), '#cfd8dc', [0, .82, 0]));
  r.add(mk(T, new T.TorusGeometry(.44, .035, 8, 20), frame, [0, 1.62, 0], [0, 0, 0], [.82, 1.08, 1]));
  // 拍網線（縱橫各 3 條）
  [-.16, 0, .16].forEach(x => {
    r.add(mk(T, new T.BoxGeometry(.012, .82, .012), str, [x, 1.62, 0]));
  });
  [-.2, 0, .2].forEach(y => {
    r.add(mk(T, new T.BoxGeometry(.64, .012, .012), str, [0, 1.62 + y, 0]));
  });
  g.add(r);
  // 旁邊立著一顆羽毛球
  g.add(mk(T, new T.SphereGeometry(.11, 8, 8), white, [.36, .19, .18]));
  g.add(mk(T, new T.ConeGeometry(.22, .36, 10, 1, true), white, [.36, .42, .18], [180 * D, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.TorusGeometry(.11, .016, 6, 10), '#e53935', [.36, .26, .18], [90 * D, 0, 0]));
  return g;
});

// 18. 積木
W3D.add('building_blocks', '積木', '運動與玩具', T => {
  const g = new T.Group();
  // 底層三塊彩色木頭積木（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.54, .54, .54), '#ef5350', [-.56, .27, 0]));
  g.add(mk(T, new T.BoxGeometry(.54, .54, .54), '#42a5f5', [0, .27, 0]));
  g.add(mk(T, new T.BoxGeometry(.54, .54, .54), '#66bb6a', [.56, .27, 0]));
  // 中層橫樑與柱體
  g.add(mk(T, new T.BoxGeometry(1.18, .26, .48), '#ffca28', [-.24, .67, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .56, 10), '#ab47bc', [.56, .82, 0]));
  // 上層方塊與三角屋頂
  g.add(mk(T, new T.BoxGeometry(.48, .48, .48), '#ff7043', [-.24, 1.04, 0]));
  g.add(mk(T, new T.ConeGeometry(.42, .48, 4), '#26c6da', [-.24, 1.52, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.28, .42, 8), '#ec407a', [.56, 1.31, 0]));
  // 前方散落的小積木（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.34, .34, .34), '#ffee58', [-.42, .17, .64], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .34, 8), '#29b6f6', [.28, .17, .66]));
  return g;
});

// 19. 陀螺
W3D.add('spinning_top', '陀螺', '運動與玩具', T => {
  const g = new T.Group();
  const wood = '#e6b87c', red = '#e53935', blue = '#1e88e5', yellow = '#ffca28', metal = '#cfd8dc';
  // 金屬尖釘（尖端接觸 y=0）
  g.add(mk(T, new T.ConeGeometry(.08, .28, 10), metal, [0, .14, 0], [180 * D, 0, 0], [1, 1, 1], { metalness: .7 }));
  // 經典彩色環紋木陀螺身體
  g.add(mk(T, new T.ConeGeometry(.64, .74, 14), wood, [0, .58, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.66, .64, .12, 14), red, [0, .92, 0]));
  g.add(mk(T, new T.CylinderGeometry(.62, .66, .1, 14), yellow, [0, 1.03, 0]));
  g.add(mk(T, new T.CylinderGeometry(.54, .62, .1, 14), blue, [0, 1.13, 0]));
  g.add(mk(T, new T.CylinderGeometry(.42, .54, .08, 14), wood, [0, 1.22, 0]));
  // 頂端旋轉握柄
  g.add(mk(T, new T.CylinderGeometry(.09, .12, .38, 10), red, [0, 1.44, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 10, 8), yellow, [0, 1.66, 0]));
  // 底部繞線底座裝飾環與色點
  g.add(mk(T, new T.TorusGeometry(.42, .025, 6, 18), '#8d6e63', [0, .025, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.64, .025, 6, 16), '#43a047', [0, .84, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.36, .025, 6, 14), '#ffffff', [0, 1.26, 0], [90 * D, 0, 0]));
  return g;
});

// 20. 泰迪熊
W3D.add('teddy_bear', '泰迪熊', '運動與玩具', T => {
  const g = new T.Group();
  const fur = '#b87a4b', light = '#f2d3b1', bow = '#e53935', dark = '#241a14';
  // 坐姿身體與淺色肚皮（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.52, 12, 10), fur, [0, .56, -.04], [0, 0, 0], [1, 1.08, .92]));
  g.add(mk(T, new T.SphereGeometry(.34, 10, 8), light, [0, .54, .28], [0, 0, 0], [.92, 1.02, .65]));
  // 兩條向前伸的腿與淺色腳掌
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.17, .16, .48, 8), fur, [s * .38, .18, .34], [85 * D, s * 22 * D, 0]));
    g.add(mk(T, new T.SphereGeometry(.16, 8, 8), light, [s * .48, .18, .58], [0, 0, 0], [1, 1, .5]));
    // 雙手
    g.add(mk(T, new T.CylinderGeometry(.14, .13, .48, 8), fur, [s * .52, .82, .14], [35 * D, 0, -s * 28 * D]));
  });
  // 紅色領結
  g.add(mk(T, new T.ConeGeometry(.14, .22, 4), bow, [-.14, 1.04, .4], [0, 0, -90 * D]));
  g.add(mk(T, new T.ConeGeometry(.14, .22, 4), bow, [.14, 1.04, .4], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.07, 8, 8), bow, [0, 1.04, .42]));
  // 頭、圓耳、吻部與眼睛
  g.add(mk(T, new T.SphereGeometry(.42, 12, 10), fur, [0, 1.38, .04]));
  g.add(mk(T, new T.SphereGeometry(.18, 10, 8), light, [0, 1.3, .42], [0, 0, 0], [1.1, .9, .85]));
  g.add(mk(T, new T.SphereGeometry(.065, 8, 8), dark, [0, 1.36, .56]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.15, 8, 8), fur, [s * .34, 1.72, 0]));
    g.add(mk(T, new T.SphereGeometry(.08, 6, 6), light, [s * .34, 1.72, .09]));
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), dark, [s * .16, 1.44, .42]));
  });
  return g;
});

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
  const wood = '#8d6e63';
  // 底部草地與線軸底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .62, .08, 12), '#66bb6a', [0, .04, 0]));
  g.add(mk(T, new T.CylinderGeometry(.04, .04, .76, 6), '#eceff1', [0, .44, 0]));
  // 菱形四色風箏面
  const q = [
    ['#ef5350', [-.22, 1.54, 0], [0, 0, 26 * D]],
    ['#ffca28', [.22, 1.54, 0], [0, 0, -26 * D]],
    ['#42a5f5', [-.22, 1.08, 0], [0, 0, -26 * D]],
    ['#66bb6a', [.22, 1.08, 0], [0, 0, 26 * D]]
  ];
  q.forEach(([c, pos, rot]) => {
    g.add(mk(T, new T.BoxGeometry(.48, .48, .05), c, pos, rot));
  });
  // 十字竹骨架
  g.add(mk(T, new T.CylinderGeometry(.025, .025, 1.24, 6), wood, [0, 1.32, .03]));
  g.add(mk(T, new T.CylinderGeometry(.025, .025, .92, 6), wood, [0, 1.32, .03], [0, 0, 90 * D]));
  // 飄逸尾巴與 3 個彩色蝴蝶結
  const tc = new T.CatmullRomCurve3([
    new T.Vector3(0, .74, 0),
    new T.Vector3(.22, .48, .06),
    new T.Vector3(-.16, .26, -.04),
    new T.Vector3(.18, .12, .04)
  ]);
  g.add(mk(T, new T.TubeGeometry(tc, 10, .02, 5, false), '#ffffff'));
  [['#ef5350', .18, .5, .06], ['#ffca28', -.14, .28, -.04], ['#ab47bc', .16, .14, .04]].forEach(([c, x, y, z]) => {
    g.add(mk(T, new T.BoxGeometry(.22, .09, .04), c, [x, y, z]));
  });
  return g;
});

// 2. 溜溜球
W3D.add('yoyo', '溜溜球', '運動與玩具', T => {
  const g = new T.Group();
  const red = '#e53935', yellow = '#ffca28', white = '#ffffff';
  // 左右兩片半球殼（直立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .48, .22, 16), red, [0, .56, .22], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.48, .56, .22, 16), red, [0, .56, -.22], [90 * D, 0, 0]));
  // 中央軸心與繞線
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .26, 12), white, [0, .56, 0], [90 * D, 0, 0]));
  // 正反面黃色星星裝飾
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.36, .36, .04, 14), yellow, [0, .56, s * .33], [90 * D, 0, 0]));
    g.add(mk(T, new T.OctahedronGeometry(.18, 0), red, [0, .56, s * .36], [0, 0, 0], [1, 1, .3]));
  });
  // 延伸捲線與手指套環
  const str = new T.CatmullRomCurve3([
    new T.Vector3(0, .78, 0),
    new T.Vector3(.26, 1.12, 0),
    new T.Vector3(.08, 1.48, 0)
  ]);
  g.add(mk(T, new T.TubeGeometry(str, 10, .022, 6, false), white));
  g.add(mk(T, new T.TorusGeometry(.12, .024, 6, 12), white, [.08, 1.6, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.52, .035, 6, 18), '#ffca28', [0, .56, s * .28]));
  });
  return g;
});

// 3. 魔術方塊
W3D.add('rubiks_cube', '魔術方塊', '運動與玩具', T => {
  const g = new T.Group();
  const black = '#1e1e1e';
  const faces = [
    ['#e53935', [0, 0, .54]],
    ['#ff9800', [0, 0, -.54]],
    ['#1e88e5', [.54, 0, 0]],
    ['#43a047', [-.54, 0, 0]],
    ['#ffeb3b', [0, .54, 0]],
    ['#ffffff', [0, -.54, 0]]
  ];
  // 黑色方塊核心（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.06, 1.06, 1.06), black, [0, .53, 0]));
  // 六面 3x3 彩色貼片（每面簡化為 9 格中的代表區塊，保持總零件數精簡在 60 以內）
  faces.forEach(([col, [nx, ny, nz]], fi) => {
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        // 每面只放 4 個錯落方格 + 中心共 5 個，6 面共 30 個零件 + 1 核心 = 31 零件
        if ((a + b + fi) % 2 === 0 || (a === 0 && b === 0)) {
          let px = 0, py = .53, pz = 0, sx = .28, sy = .28, sz = .28;
          if (nz !== 0) { px = a * .33; py = .53 + b * .33; pz = nz; sz = .04; }
          else if (nx !== 0) { px = nx; py = .53 + b * .33; pz = a * .33; sx = .04; }
          else { px = a * .33; py = .53 + ny; pz = b * .33; sy = .04; }
          g.add(mk(T, new T.BoxGeometry(sx, sy, sz), col, [px, py, pz]));
        }
      }
    }
  });
  return g;
});

// 4. 聖誕樹
W3D.add('christmas_tree', '聖誕樹', '節慶', T => {
  const g = new T.Group();
  const trunk = '#6d4c41', green = '#2e7d32', green2 = '#388e3c', gold = '#ffd54f';
  // 樹幹與底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.24, .28, .44, 8), trunk, [0, .22, 0]));
  // 三層茂密圓錐樹冠
  g.add(mk(T, new T.ConeGeometry(.96, .92, 8), green, [0, .86, 0]));
  g.add(mk(T, new T.ConeGeometry(.76, .84, 8), green2, [0, 1.38, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .76, 8), green, [0, 1.88, 0]));
  // 頂部發光金色大星星
  g.add(mk(T, new T.OctahedronGeometry(.22, 0), gold, [0, 2.38, 0], [0, 0, 0], [1, 1, 1], { emissive: '#ffca28', emissiveIntensity: .6 }));
  // 8 顆彩色聖誕彩球
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#ec407a'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const layer = i % 2;
    const r = layer === 0 ? .66 : .44;
    const y = layer === 0 ? .76 : 1.34;
    g.add(mk(T, new T.SphereGeometry(.09, 8, 8), cols[i % cols.length], [Math.cos(a) * r, y, Math.sin(a) * r], [0, 0, 0], [1, 1, 1], { metalness: .4 }));
  }
  // 樹下兩份小禮物
  g.add(mk(T, new T.BoxGeometry(.32, .26, .32), '#ef5350', [-.48, .13, .42]));
  g.add(mk(T, new T.BoxGeometry(.28, .22, .28), '#42a5f5', [.44, .11, .46]));
  return g;
});

// 5. 禮物盒
W3D.add('gift_box', '禮物盒', '節慶', T => {
  const g = new T.Group();
  const box = '#ef5350', lid = '#e53935', ribbon = '#ffca28';
  // 方形盒身與盒蓋（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.12, .92, 1.12), box, [0, .46, 0]));
  g.add(mk(T, new T.BoxGeometry(1.22, .24, 1.22), lid, [0, 1.0, 0]));
  // 十字金色緞帶
  g.add(mk(T, new T.BoxGeometry(.22, .94, 1.16), ribbon, [0, .47, 0]));
  g.add(mk(T, new T.BoxGeometry(1.16, .94, .22), ribbon, [0, .47, 0]));
  g.add(mk(T, new T.BoxGeometry(.24, .26, 1.26), ribbon, [0, 1.01, 0]));
  g.add(mk(T, new T.BoxGeometry(1.26, .26, .24), ribbon, [0, 1.01, 0]));
  // 頂端立體大蝴蝶結（4 個環耳 + 中心結）
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 45 * D;
    g.add(mk(T, new T.TorusGeometry(.2, .065, 6, 12), ribbon, [Math.cos(a) * .22, 1.26, Math.sin(a) * .22], [Math.sin(a) * 40 * D, a, 0]));
  }
  g.add(mk(T, new T.SphereGeometry(.12, 8, 8), '#ffb300', [0, 1.22, 0]));
  return g;
});

// 6. 南瓜燈
W3D.add('jack_o_lantern', '南瓜燈', '節慶', T => {
  const g = new T.Group();
  const orange = '#ff6f00', orange2 = '#fb8c00', glow = '#fff176', stem = '#33691e';
  // 6 瓣圓潤南瓜體（貼地 y=0）
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.56, 10, 8), i % 2 ? orange : orange2, [Math.cos(a) * .22, .56, Math.sin(a) * .22], [0, 0, 0], [.92, 1, .92]));
  }
  // 彎曲南瓜蒂
  g.add(mk(T, new T.CylinderGeometry(.07, .12, .32, 7), stem, [0, 1.18, -.04], [-18 * D, 0, 12 * D]));
  // 發光三角眼睛、鼻子與鋸齒大笑嘴（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.14, .22, 3), glow, [s * .26, .72, .68], [0, 0, 0], [1, 1, .3], { emissive: '#ffeb3b', emissiveIntensity: .9 }));
  });
  g.add(mk(T, new T.ConeGeometry(.1, .16, 3), glow, [0, .54, .72], [0, 0, 0], [1, 1, .3], { emissive: '#ffeb3b', emissiveIntensity: .9 }));
  g.add(mk(T, new T.BoxGeometry(.58, .16, .1), glow, [0, .34, .68], [0, 0, 0], [1, 1, 1], { emissive: '#ffeb3b', emissiveIntensity: .9 }));
  [-.14, .14].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.1, .1, .12), orange, [x, .4, .69]));
  });
  return g;
});

// 7. 紅燈籠
W3D.add('red_lantern', '紅燈籠', '節慶', T => {
  const g = new T.Group();
  const red = '#d50000', gold = '#ffd54f', wood = '#4e342e';
  // 中式展示架底座（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.84, .1, .54), wood, [0, .05, 0]));
  g.add(mk(T, new T.CylinderGeometry(.05, .06, 1.88, 8), wood, [-.56, .98, 0]));
  g.add(mk(T, new T.CylinderGeometry(.045, .045, .84, 8), wood, [-.2, 1.88, 0], [0, 0, 90 * D]));
  // 紅燈籠主體與金色上下蓋
  g.add(mk(T, new T.SphereGeometry(.5, 14, 10), red, [.1, 1.18, 0], [0, 0, 0], [1.06, .88, 1.06], { emissive: '#b71c1c', emissiveIntensity: .35 }));
  g.add(mk(T, new T.CylinderGeometry(.24, .26, .12, 12), gold, [.1, 1.62, 0]));
  g.add(mk(T, new T.CylinderGeometry(.26, .24, .12, 12), gold, [.1, .74, 0]));
  // 金色直筋（4 條）
  for (let i = 0; i < 4; i++) {
    g.add(mk(T, new T.TorusGeometry(.52, .016, 6, 18), gold, [.1, 1.18, 0], [0, i * 45 * D, 0], [1, .88, 1]));
  }
  // 吊繩與下方紅色流蘇
  g.add(mk(T, new T.CylinderGeometry(.02, .02, .22, 6), gold, [.1, 1.76, 0]));
  g.add(mk(T, new T.CylinderGeometry(.05, .09, .38, 8), '#ff1744', [.1, .46, 0]));
  return g;
});

// 8. 粽子
W3D.add('zongzi', '粽子', '節慶', T => {
  const g = new T.Group();
  const leaf = '#388e3c', leaf2 = '#4caf50', string = '#f5deb3';
  // 瓷盤底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .74, .1, 14), '#fff8e1', [0, .05, 0]));
  // 主粽子（三角錐四面體低多邊形）
  g.add(mk(T, new T.ConeGeometry(.68, .92, 3), leaf, [-.12, .56, .06], [0, 15 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.69, .32, 3), leaf2, [-.12, .26, .06], [0, 15 * D, 0]));
  // 綿繩十字綁帶
  g.add(mk(T, new T.TorusGeometry(.42, .026, 6, 14), string, [-.12, .48, .06], [0, 15 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.42, .026, 6, 14), string, [-.12, .48, .06], [0, 105 * D, 0]));
  // 旁邊第二顆小粽子與頂部繩結
  g.add(mk(T, new T.ConeGeometry(.44, .62, 3), leaf2, [.44, .4, -.12], [0, -25 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.28, .02, 6, 12), string, [.44, .34, -.12], [0, -25 * D, 0]));
  g.add(mk(T, new T.SphereGeometry(.06, 6, 6), string, [-.12, 1.04, .06]));
  // 竹葉尾巴與盤邊裝飾
  g.add(mk(T, new T.BoxGeometry(.38, .04, .18), '#2e7d32', [-.56, .14, .34], [0, 28 * D, 0]));
  g.add(mk(T, new T.BoxGeometry(.32, .04, .16), '#2e7d32', [.58, .14, .28], [0, -32 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.88, .025, 6, 18), '#42a5f5', [0, .1, 0], [90 * D, 0, 0]));
  return g;
});

// 9. 月餅
W3D.add('mooncake', '月餅', '節慶', T => {
  const g = new T.Group();
  const crust = '#c97b36', top = '#e09a4f', plate = '#fff8e1';
  // 盤子（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.88, .72, .1, 16), plate, [0, .05, 0]));
  // 月餅主體
  g.add(mk(T, new T.CylinderGeometry(.6, .62, .42, 16), crust, [0, .31, 0]));
  // 外圍 12 道花瓣波浪壓邊
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, new T.CylinderGeometry(.12, .12, .42, 8), top, [Math.cos(a) * .56, .31, Math.sin(a) * .56]));
  }
  // 餅面壓花環與中央印章
  g.add(mk(T, new T.TorusGeometry(.42, .035, 6, 16), '#f0b86e', [0, .53, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.36, .04, .36), '#f0b86e', [0, .53, 0], [0, 45 * D, 0]));
  return g;
});

// 10. 生日蛋糕
W3D.add('birthday_cake', '生日蛋糕', '節慶', T => {
  const g = new T.Group();
  const sponge = '#fff3e0', pink = '#f48fb1', white = '#ffffff', red = '#e53935';
  // 蛋糕盤（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.98, .86, .08, 16), '#e0e0e0', [0, .04, 0]));
  // 雙層蛋糕體
  g.add(mk(T, new T.CylinderGeometry(.78, .78, .54, 16), sponge, [0, .35, 0]));
  g.add(mk(T, new T.CylinderGeometry(.8, .8, .12, 16), pink, [0, .6, 0]));
  g.add(mk(T, new T.CylinderGeometry(.54, .54, .44, 16), white, [0, .86, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .1, 16), pink, [0, 1.06, 0]));
  // 下層奶油花邊與草莓（6 顆）
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.09, 8, 6), white, [Math.cos(a) * .68, .68, Math.sin(a) * .68]));
    g.add(mk(T, new T.SphereGeometry(.07, 6, 6), red, [Math.cos(a + .5) * .66, .69, Math.sin(a + .5) * .66]));
  }
  // 3 根彩色蠟燭與發光火苗
  const cols = ['#42a5f5', '#ffca28', '#66bb6a'];
  [[-.2, 0], [0, .14], [.2, -.08]].forEach(([x, z], i) => {
    g.add(mk(T, new T.CylinderGeometry(.04, .04, .36, 8), cols[i], [x, 1.28, z]));
    g.add(mk(T, new T.ConeGeometry(.055, .14, 6), '#ffeb3b', [x, 1.52, z], [0, 0, 0], [1, 1, 1], { emissive: '#ff9800', emissiveIntensity: .9 }));
  });
  return g;
});

// 11. 紅包袋
W3D.add('red_envelope', '紅包袋', '節慶', T => {
  const g = new T.Group();
  const red = '#d50000', darkRed = '#b71c1c', gold = '#ffd54f';
  // Canvas 畫出金色「福」字菱形
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#b71c1c'; ctx.font = 'bold 80px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('福', 64, 68);
  }
  const tex = new T.CanvasTexture(c);
  // 展示底座（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.96, .1, .44), '#4e342e', [0, .05, 0]));
  // 紅包袋主體與封口折蓋
  g.add(mk(T, new T.BoxGeometry(.88, 1.32, .1), red, [0, .76, 0]));
  g.add(mk(T, new T.ConeGeometry(.44, .34, 4), darkRed, [0, 1.26, .04], [180 * D, 45 * D, 0], [1.4, 1, .16]));
  // 金色邊框條與中央「福」字章
  g.add(mk(T, new T.BoxGeometry(.9, .05, .12), gold, [0, 1.4, 0]));
  g.add(mk(T, new T.BoxGeometry(.9, .05, .12), gold, [0, .14, 0]));
  g.add(mk(T, new T.BoxGeometry(.42, .42, .04), mat(T, '#ffffff', { map: tex, flatShading: false }), [0, .74, .06], [0, 0, 45 * D]));
  // 旁邊金幣與四角金飾
  [.64, -.64].forEach(x => {
    g.add(mk(T, new T.CylinderGeometry(.18, .18, .06, 12), gold, [x, .24, .12], [90 * D, 0, 0], [1, 1, 1], { metalness: .6 }));
    g.add(mk(T, new T.BoxGeometry(.07, .07, .07), '#b71c1c', [x, .24, .12]));
  });
  g.add(mk(T, new T.CylinderGeometry(.04, .06, .24, 6), gold, [0, 1.06, .06]));
  return g;
});

// 12. 雨傘
W3D.add('umbrella', '雨傘', '生活用品', T => {
  const g = new T.Group();
  const handle = '#6d4c41', pole = '#cfd8dc';
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a', '#ab47bc', '#ff7043', '#26c6da', '#ec407a'];
  // 傘柄直立（貼地 y=0）與底座小圓墊
  g.add(mk(T, new T.CylinderGeometry(.32, .36, .06, 12), '#90caf9', [0, .03, 0]));
  g.add(mk(T, new T.CylinderGeometry(.038, .038, 1.88, 8), pole, [0, 1.0, 0]));
  // J 型彎木握把
  g.add(mk(T, new T.TorusGeometry(.14, .045, 7, 12, Math.PI), handle, [.14, .22, 0], [0, 0, 180 * D]));
  // 彩虹八片傘面
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.96, .48, 8, 1, false, a, Math.PI / 4), cols[i], [0, 1.66, 0]));
  }
  // 傘頂尖頭
  g.add(mk(T, new T.ConeGeometry(.05, .24, 6), handle, [0, 1.98, 0]));
  return g;
});

// 13. 茶壺
W3D.add('teapot', '茶壺', '生活用品', T => {
  const g = new T.Group();
  const ceramic = '#26a69a', trim = '#ffd54f';
  // 壺底圈足與圓潤壺身（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.42, .46, .08, 14), '#00796b', [0, .04, 0]));
  g.add(mk(T, new T.SphereGeometry(.62, 14, 10), ceramic, [0, .58, 0], [0, 0, 0], [1.08, .88, 1.08]));
  // 壺蓋、金邊與蓋鈕
  g.add(mk(T, new T.TorusGeometry(.36, .035, 6, 14), trim, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.34, 12, 8, 0, Math.PI * 2, 0, Math.PI * .5), ceramic, [0, 1.04, 0], [0, 0, 0], [1, .6, 1]));
  g.add(mk(T, new T.SphereGeometry(.1, 8, 8), trim, [0, 1.28, 0]));
  // 彎曲壺嘴（朝 +x）與弧形壺把（朝 -x）
  const spout = new T.CatmullRomCurve3([
    new T.Vector3(.54, .48, 0),
    new T.Vector3(.88, .66, 0),
    new T.Vector3(1.0, .96, 0)
  ]);
  g.add(mk(T, new T.TubeGeometry(spout, 10, .09, 8, false), ceramic));
  g.add(mk(T, new T.TorusGeometry(.32, .065, 8, 14, Math.PI * 1.15), ceramic, [-.62, .62, 0], [0, 0, 75 * D]));
  // 壺身前側金色裝飾花點與旁側兩個小茶杯
  g.add(mk(T, new T.OctahedronGeometry(.12, 0), trim, [0, .58, .66], [0, 0, 0], [1, 1, .3]));
  [[.84, .56], [-.78, .58]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.18, .14, .26, 10), ceramic, [x, .13, z]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .04, 10), '#8bc34a', [x, .24, z]));
  });
  return g;
});

// 14. 檯燈
W3D.add('desk_lamp', '檯燈', '生活用品', T => {
  const g = new T.Group();
  const body = '#42a5f5', metal = '#cfd8dc', bulb = '#fff59d';
  // 圓形加重底座與開關（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.46, .52, .12, 14), body, [0, .06, -.12]));
  g.add(mk(T, new T.BoxGeometry(.14, .06, .14), '#ef5350', [0, .14, .18]));
  // 兩段可調折臂與關節
  g.add(mk(T, new T.CylinderGeometry(.045, .045, .86, 8), metal, [0, .5, -.28], [-22 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.09, 8, 8), '#37474f', [0, .92, -.44]));
  g.add(mk(T, new T.CylinderGeometry(.04, .04, .82, 8), metal, [0, 1.24, -.16], [46 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.08, 8, 8), '#37474f', [0, 1.54, .14]));
  // 圓錐燈罩與發光燈泡（朝 +z 下方照明）
  g.add(mk(T, new T.ConeGeometry(.38, .44, 12, 1, true), body, [0, 1.38, .3], [28 * D, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.SphereGeometry(.16, 10, 8), bulb, [0, 1.3, .34], [0, 0, 0], [1, 1, 1], { emissive: '#ffeb3b', emissiveIntensity: .9 }));
  g.add(mk(T, new T.TorusGeometry(.38, .025, 6, 14), '#ffca28', [0, 1.2, .4], [118 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .16, .16, 10), '#1565c0', [0, 1.56, .2], [28 * D, 0, 0]));
  return g;
});

// 15. 椅子
W3D.add('chair', '椅子', '生活用品', T => {
  const g = new T.Group();
  const wood = '#c88a4b', dark = '#8d5b2d', cushion = '#42a5f5';
  // 四根椅腳（貼地 y=0）
  [[-.36, .34], [.36, .34], [-.36, -.34], [.36, -.34]].forEach(([x, z]) => {
    g.add(mk(T, new T.BoxGeometry(.09, .76, .09), dark, [x, .38, z]));
  });
  // 椅座與藍色軟坐墊
  g.add(mk(T, new T.BoxGeometry(.88, .1, .84), wood, [0, .78, 0]));
  g.add(mk(T, new T.BoxGeometry(.78, .08, .74), cushion, [0, .86, .02]));
  // 後方椅背兩根立柱與三根橫條
  [-.36, .36].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.09, .86, .09), dark, [x, 1.22, -.34]));
  });
  [1.06, 1.3, 1.54].forEach(y => {
    g.add(mk(T, new T.BoxGeometry(.76, .12, .06), wood, [0, y, -.34]));
  });
  return g;
});

// 16. 書桌
W3D.add('desk', '書桌', '生活用品', T => {
  const g = new T.Group();
  const wood = '#d7a86e', frame = '#5d4037', white = '#fafafa', handle = '#ffd54f';
  // 左側兩根桌腳（貼地 y=0）
  [[-.84, .44], [-.84, -.44]].forEach(([x, z]) => {
    g.add(mk(T, new T.BoxGeometry(.1, 1.06, .1), frame, [x, .53, z]));
  });
  // 右側抽屜櫃（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.56, 1.06, .96), wood, [.62, .53, 0]));
  [.24, .54, .84].forEach(y => {
    g.add(mk(T, new T.BoxGeometry(.48, .24, .05), white, [.62, y, .49]));
    g.add(mk(T, new T.BoxGeometry(.16, .04, .06), handle, [.62, y, .53]));
  });
  // 寬大桌面
  g.add(mk(T, new T.BoxGeometry(1.92, .1, 1.06), wood, [0, 1.11, 0]));
  // 桌上小物：兩本疊書與筆筒
  g.add(mk(T, new T.BoxGeometry(.44, .09, .58), '#1e88e5', [-.56, 1.2, -.06]));
  g.add(mk(T, new T.BoxGeometry(.4, .08, .54), '#ef5350', [-.54, 1.29, -.08], [0, 12 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .24, 8), '#ffca28', [.56, 1.28, -.24]));
  g.add(mk(T, new T.CylinderGeometry(.022, .022, .34, 6), '#43a047', [.58, 1.4, -.24], [0, 0, -14 * D]));
  return g;
});

// 17. 吉他
W3D.add('guitar', '吉他', '生活用品', T => {
  const g = new T.Group();
  const body = '#e69b42', dark = '#5d4037', neck = '#8d6e63', str = '#eceff1';
  // 展示吉他架（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(.64, .08, .48), '#37474f', [0, .04, -.04]));
  // 葫蘆形木吉他琴身（下大上小兩圓）
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .22, 14), body, [0, .56, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.36, .36, .22, 14), body, [0, 1.06, 0], [90 * D, 0, 0]));
  // 響孔、琴橋與護板
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .24, 12), '#211814', [0, .92, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.BoxGeometry(.32, .08, .05), dark, [0, .54, .13]));
  // 琴頸與琴頭
  g.add(mk(T, new T.BoxGeometry(.16, .96, .08), neck, [0, 1.78, .04]));
  g.add(mk(T, new T.BoxGeometry(.22, .34, .08), dark, [0, 2.38, .04]));
  // 4 根琴弦與弦鈕
  [-.045, -.015, .015, .045].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.01, 1.72, .01), str, [x, 1.42, .12]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.025, .025, .14, 6), '#ffd54f', [s * .14, 2.32, .04], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.025, .025, .14, 6), '#ffd54f', [s * .14, 2.46, .04], [0, 0, 90 * D]));
  });
  return g;
});

// 18. 鋼琴
W3D.add('piano', '鋼琴', '生活用品', T => {
  const g = new T.Group();
  const black = '#212529', white = '#ffffff', gold = '#ffd54f';
  // 直立式鋼琴琴身（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.66, 1.38, .54), black, [0, .69, -.18]));
  // 鍵盤托架與左右前腳
  g.add(mk(T, new T.BoxGeometry(1.64, .18, .44), black, [0, .74, .28]));
  [-.72, .72].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.1, .66, .1), black, [x, .33, .42]));
  });
  // 白鍵排與 5 個黑鍵
  g.add(mk(T, new T.BoxGeometry(1.48, .08, .32), white, [0, .86, .32]));
  [-.56, -.36, -.08, .12, .32, .52].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.08, .09, .18), black, [x, .9, .24]));
  });
  // 譜架與樂譜
  g.add(mk(T, new T.BoxGeometry(.72, .42, .04), white, [0, 1.18, .12], [-14 * D, 0, 0]));
  // 兩個金色踏板
  [-.14, .14].forEach(x => {
    g.add(mk(T, new T.BoxGeometry(.08, .04, .16), gold, [x, .08, .16]));
  });
  return g;
});

// 19. 相機
W3D.add('camera', '相機', '生活用品', T => {
  const g = new T.Group();
  const body = '#37474f', top = '#cfd8dc', lens = '#212121', glass = '#4fc3f7';
  // 復古相機機身（貼地 y=0）
  g.add(mk(T, new T.BoxGeometry(1.48, .88, .56), body, [0, .44, 0]));
  g.add(mk(T, new T.BoxGeometry(1.5, .24, .58), top, [0, .84, 0]));
  g.add(mk(T, new T.BoxGeometry(.54, .22, .46), top, [0, 1.04, -.02]));
  // 大圓鏡頭筒與藍反光鏡片（朝 +z）
  g.add(mk(T, new T.CylinderGeometry(.34, .36, .34, 16), lens, [0, .44, .42], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.34, .03, 6, 16), top, [0, .44, .56]));
  g.add(mk(T, new T.CylinderGeometry(.25, .25, .06, 14), glass, [0, .44, .58], [90 * D, 0, 0], [1, 1, 1], { metalness: .6, roughness: .15 }));
  // 快門鈕、閃光燈與觀景窗
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .1, 10), '#ef5350', [-.46, 1.0, .04]));
  g.add(mk(T, new T.BoxGeometry(.24, .14, .06), '#fff59d', [.46, .84, .3], [0, 0, 0], [1, 1, 1], { emissive: '#fff176', emissiveIntensity: .5 }));
  g.add(mk(T, new T.BoxGeometry(.22, .16, .06), '#263238', [0, 1.04, .22]));
  // 握把凸塊
  g.add(mk(T, new T.BoxGeometry(.26, .66, .16), '#263238', [-.58, .38, .32]));
  return g;
});

// 20. 馬克杯
W3D.add('mug', '馬克杯', '生活用品', T => {
  const g = new T.Group();
  const cup = '#ffca28', inside = '#6d4c41', cream = '#ffffff';
  // 馬克杯主體（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.52, .48, 1.06, 14), cup, [0, .53, 0]));
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .06, 14), inside, [0, 1.04, 0]));
  // C 型杯耳把手
  g.add(mk(T, new T.TorusGeometry(.32, .075, 8, 14, Math.PI), cup, [.5, .54, 0], [0, 0, -90 * D]));
  // 正面微笑表情（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 8, 8), '#3e2723', [s * .18, .62, .5]));
    g.add(mk(T, new T.SphereGeometry(.06, 6, 6), '#ff8a80', [s * .28, .52, .47], [0, 0, 0], [1, .6, .5]));
  });
  g.add(mk(T, new T.TorusGeometry(.09, .022, 6, 10, Math.PI), '#3e2723', [0, .52, .51], [0, 0, 180 * D]));
  // 熱騰騰的白煙雲團（3 顆）
  [[0, 1.24, 0, .12], [.1, 1.44, .04, .1], [-.08, 1.62, -.04, .08]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 8, 6), cream, [x, y, z], [0, 0, 0], [1, 1, 1], { transparent: true, opacity: .75 }));
  });
  return g;
});

})();
