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
  const fur = mat(T, '#f4a24c', { roughness: .75 });
  const stripe = mat(T, '#d67c28', { roughness: .78 });
  const cream = mat(T, '#fff4e0', { roughness: .75 });
  const pink = mat(T, '#ff9bb3', { roughness: .55 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1e1916', { roughness: .1 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  // 圓潤膠囊身體與胸口毛、背紋
  g.add(mk(T, capsule(T, .38, .54, 18), fur, [0, .64, -.04], [90 * D, 0, 0], [1, 1, .94]));
  g.add(mk(T, new T.SphereGeometry(.3, 24, 18), cream, [0, .58, .32], [0, 0, 0], [.92, .9, .78]));
  [-.24, -.02, .18].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.365, .035, 10, 24, Math.PI * .7), stripe, [0, .66, z], [0, 0, 27 * D]));
  });
  // 四肢膠囊腿與白襪腳掌
  [[-.22, .26], [.22, .26], [-.22, -.34], [.22, -.34]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .1, .28, 14), fur, [x, .32, z]));
    g.add(mk(T, new T.SphereGeometry(.11, 20, 14), cream, [x, .085, z + .03], [0, 0, 0], [1, .78, 1.18]));
  });
  // 圓潤頭部、額頭虎斑與雙頰
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), fur, [0, 1.12, .48], [0, 0, 0], [1.08, .94, .96]));
  [-.08, 0, .08].forEach(x => {
    g.add(mk(T, capsule(T, .022, .12, 8), stripe, [x, 1.44, .72], [35 * D, 0, 0]));
  });
  // 圓角三角耳與粉紅內耳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.16, .34, 16), fur, [s * .28, 1.5, .44], [6 * D, 0, -s * 16 * D], [1, 1, .7]));
    g.add(mk(T, new T.ConeGeometry(.09, .2, 14), pink, [s * .27, 1.48, .5], [6 * D, 0, -s * 16 * D], [1, 1, .5]));
    // 眼白、瞳孔、高光與腮紅
    g.add(mk(T, new T.SphereGeometry(.092, 20, 16), eyeW, [s * .17, 1.18, .82]));
    g.add(mk(T, new T.SphereGeometry(.066, 18, 14), eyeB, [s * .17, 1.18, .87]));
    g.add(mk(T, new T.SphereGeometry(.024, 12, 10), eyeW, [s * .145, 1.21, .925]));
    g.add(mk(T, new T.SphereGeometry(.072, 16, 12), pink, [s * .28, 1.06, .8], [0, 0, 0], [1.1, .65, .45]));
    // 嘴邊蓬鬆小肉球與彎鬍鬚
    g.add(mk(T, new T.SphereGeometry(.075, 16, 12), cream, [s * .072, 1.03, .85], [0, 0, 0], [1.1, .85, .85]));
    g.add(mk(T, tube(T, [[s * .18, 1.07, .85], [s * .38, 1.09, .82], [s * .52, 1.06, .74]], .012, 10, 8, false), eyeB));
    g.add(mk(T, tube(T, [[s * .18, 1.01, .85], [s * .38, .99, .82], [s * .52, .94, .74]], .012, 10, 8, false), eyeB));
  });
  // 粉紅小鼻與微笑嘴
  g.add(mk(T, new T.SphereGeometry(.048, 16, 12), pink, [0, 1.09, .9], [0, 0, 0], [1.2, .85, .8]));
  // 紅項圈與金屬小鈴鐺
  g.add(mk(T, new T.TorusGeometry(.27, .048, 14, 24), mat(T, '#e63946', { roughness: .4 }), [0, .86, .4], [72 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.075, 18, 14), gold, [0, .79, .68]));
  // 優雅捲尾巴與白尾尖
  g.add(mk(T, tube(T, [[0, .74, -.5], [0, .98, -.78], [.08, 1.32, -.76], [.02, 1.48, -.6]], .065, 22, 12, false), fur));
  g.add(mk(T, new T.SphereGeometry(.072, 16, 12), cream, [.02, 1.48, -.6]));
  return g;
});

// 2. 小狗
W3D.add('dog', '小狗', '動物', T => {
  const g = new T.Group();
  const coat = mat(T, '#cf8a4a', { roughness: .78 });
  const earC = mat(T, '#8c5224', { roughness: .8 });
  const cream = mat(T, '#faebd2', { roughness: .76 });
  const dark = mat(T, '#221a15', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  const collar = mat(T, '#2b7de9', { roughness: .4 });
  const gold = mat(T, '#ffd447', { metalness: .72, roughness: .22 });
  // 圓潤膠囊身體與淺色胸腹
  g.add(mk(T, capsule(T, .4, .62, 18), coat, [0, .66, -.05], [90 * D, 0, 0], [.96, 1, .92]));
  g.add(mk(T, capsule(T, .31, .46, 16), cream, [0, .54, .05], [84 * D, 0, 0], [.9, 1, .8]));
  // 四隻圓潤膠囊腿與爪
  [[-.24, .32], [.24, .32], [-.24, -.38], [.24, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .11, .3, 14), coat, [x, .33, z]));
    g.add(mk(T, new T.SphereGeometry(.125, 20, 14), cream, [x, .09, z + .04], [0, 0, 0], [1, .72, 1.24]));
  });
  // 頸部、藍項圈與金牌
  g.add(mk(T, capsule(T, .23, .18, 14), coat, [0, .96, .38], [22 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.27, .052, 14, 24), collar, [0, .92, .4], [68 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.075, .075, .035, 20), gold, [0, .82, .68], [90 * D, 0, 0]));
  // 圓頭、圓潤吻部、黑鼻、開心小舌頭
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), coat, [0, 1.26, .54], [0, 0, 0], [1.02, .96, 1.04]));
  g.add(mk(T, new T.SphereGeometry(.23, 22, 16), cream, [0, 1.14, .92], [0, 0, 0], [1.08, .85, 1.05]));
  g.add(mk(T, new T.SphereGeometry(.085, 18, 14), dark, [0, 1.22, 1.14], [0, 0, 0], [1.2, .85, .9]));
  g.add(mk(T, capsule(T, .055, .08, 12), mat(T, '#ff7b9c', { roughness: .45 }), [0, 1.0, 1.02], [28 * D, 0, 0], [1.1, 1, .45]));
  // 可愛眉毛、垂耳、有神眼睛
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .11, .34, 14), earC, [s * .42, 1.22, .48], [6 * D, 0, s * 18 * D], [.65, 1, 1.05]));
    g.add(mk(T, new T.SphereGeometry(.085, 20, 16), white, [s * .17, 1.33, .88]));
    g.add(mk(T, new T.SphereGeometry(.06, 18, 14), dark, [s * .17, 1.33, .93]));
    g.add(mk(T, new T.SphereGeometry(.022, 12, 10), white, [s * .15, 1.36, .98]));
    g.add(mk(T, capsule(T, .032, .08, 10), cream, [s * .17, 1.46, .84], [0, 0, s * 15 * D + 90 * D]));
  });
  // 搖擺翹尾巴
  g.add(mk(T, tube(T, [[0, .78, -.54], [0, 1.04, -.78], [0, 1.28, -.7]], .075, 18, 12, false), coat));
  g.add(mk(T, new T.SphereGeometry(.08, 16, 12), cream, [0, 1.28, -.7]));
  return g;
});

// 3. 兔子
W3D.add('rabbit', '兔子', '動物', T => {
  const g = new T.Group();
  const fur = mat(T, '#faf8f6', { roughness: .8 });
  const pink = mat(T, '#ffacc2', { roughness: .6 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#2c1f24', { roughness: .1 });
  const bow = mat(T, '#ff6b8b', { roughness: .45 });
  // 圓潤坐姿身體與淺粉肚肚
  g.add(mk(T, new T.SphereGeometry(.52, 26, 20), fur, [0, .54, -.06], [10 * D, 0, 0], [.92, 1.02, 1.06]));
  g.add(mk(T, new T.SphereGeometry(.38, 22, 16), mat(T, '#fff2f5', { roughness: .8 }), [0, .5, .14], [0, 0, 0], [.88, .92, .8]));
  // 大腿、腳掌、前腳
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.24, 20, 16), fur, [s * .34, .28, -.16], [0, 0, 0], [.85, 1, 1.15]));
    g.add(mk(T, capsule(T, .11, .26, 14), fur, [s * .3, .11, .16], [90 * D, s * 14 * D, 0], [1, 1, .82]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 10), pink, [s * .33, .1, .38], [0, 0, 0], [1, .7, .4]));
    g.add(mk(T, capsule(T, .085, .26, 14), fur, [s * .2, .3, .4], [-18 * D, 0, -s * 8 * D]));
  });
  // 蓬鬆圓尾球
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), fur, [0, .34, -.6]));
  // 頭、腮紅、眼睛、鼻子、門牙
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), fur, [0, 1.18, .2], [0, 0, 0], [1.06, .95, .98]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.095, 16, 12), pink, [s * .26, 1.1, .52], [0, 0, 0], [1.1, .68, .45]));
    g.add(mk(T, new T.SphereGeometry(.085, 20, 16), eyeW, [s * .17, 1.25, .55]));
    g.add(mk(T, new T.SphereGeometry(.06, 18, 14), eyeB, [s * .17, 1.25, .6]));
    g.add(mk(T, new T.SphereGeometry(.022, 12, 10), eyeW, [s * .145, 1.28, .65]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), fur, [s * .06, 1.11, .58]));
    // 柔順長耳朵與粉紅內耳
    g.add(mk(T, capsule(T, .12, .56, 16), fur, [s * .19, 1.84, .14], [-8 * D, 0, -s * 12 * D], [.95, 1, .48]));
    g.add(mk(T, capsule(T, .072, .42, 14), pink, [s * .19, 1.82, .19], [-8 * D, 0, -s * 12 * D], [.9, 1, .35]));
  });
  g.add(mk(T, new T.SphereGeometry(.052, 16, 12), pink, [0, 1.16, .62], [0, 0, 0], [1.2, .85, .8]));
  g.add(mk(T, rbox(T, .09, .08, .04, .02, 3), eyeW, [0, 1.06, .59]));
  // 頸部可愛小蝴蝶結
  g.add(mk(T, new T.ConeGeometry(.1, .16, 12), bow, [-.1, .84, .5], [0, 0, -90 * D], [1, 1, .55]));
  g.add(mk(T, new T.ConeGeometry(.1, .16, 12), bow, [.1, .84, .5], [0, 0, 90 * D], [1, 1, .55]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 12), bow, [0, .84, .52]));
  return g;
});

// 4. 烏龜
W3D.add('turtle', '烏龜', '動物', T => {
  const g = new T.Group();
  const skin = mat(T, '#6ac459', { roughness: .55 });
  const shell = mat(T, '#2c6e3d', { roughness: .42 });
  const patch = mat(T, '#4ea358', { roughness: .45 });
  const rim = mat(T, '#e5c67a', { roughness: .5 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1c241b', { roughness: .1 });
  // 腹甲與圓潤龜殼邊緣
  g.add(mk(T, new T.CylinderGeometry(.76, .7, .14, 28), rim, [0, .24, 0], [0, 0, 0], [1, 1, 1.22]));
  g.add(mk(T, new T.TorusGeometry(.76, .075, 14, 28), rim, [0, .3, 0], [90 * D, 0, 0], [1, 1.22, 1]));
  g.add(mk(T, new T.SphereGeometry(.76, 28, 20, 0, Math.PI * 2, 0, Math.PI * .52), shell, [0, .32, 0], [0, 0, 0], [1, .84, 1.22]));
  // 龜殼立體圓潤盾片（頂部 1 + 環繞 6）
  g.add(mk(T, new T.CylinderGeometry(.25, .29, .09, 6), patch, [0, .93, 0]));
  [[0, .46], [0, -.46], [.42, .22], [-.42, .22], [.42, -.22], [-.42, -.22]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.17, .21, .07, 6), patch, [x, .68, z], [z * .72, 0, -x * .86]));
  });
  // 四隻粗短圓潤膠囊腳與小趾甲
  [[-.54, .48], [.54, .48], [-.52, -.48], [.52, -.48]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .15, .14, 14), skin, [x, .2, z], [0, 0, x > 0 ? -12 * D : 12 * D]));
    g.add(mk(T, new T.SphereGeometry(.155, 18, 14), skin, [x * 1.04, .1, z + .04], [0, 0, 0], [1, .65, 1.15]));
  });
  // 彎脖子與笑臉頭部
  g.add(mk(T, tube(T, [[0, .34, .78], [0, .44, .98], [0, .6, 1.12]], .13, 16, 14, false), skin));
  g.add(mk(T, new T.SphereGeometry(.26, 24, 18), skin, [0, .64, 1.18], [0, 0, 0], [.95, .86, 1.12]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.072, 18, 14), eyeW, [s * .14, .72, 1.35]));
    g.add(mk(T, new T.SphereGeometry(.048, 16, 12), eyeB, [s * .145, .72, 1.39]));
    g.add(mk(T, new T.SphereGeometry(.018, 10, 8), eyeW, [s * .13, .745, 1.43]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ff9aa2', { roughness: .5 }), [s * .2, .61, 1.32], [0, 0, 0], [1, .65, .5]));
  });
  g.add(mk(T, tube(T, [[-.1, .56, 1.41], [0, .52, 1.45], [.1, .56, 1.41]], .016, 10, 8, false), eyeB));
  // 小圓尾
  g.add(mk(T, new T.ConeGeometry(.09, .26, 16), skin, [0, .28, -1.0], [-76 * D, 0, 0]));
  return g;
});

// 5. 小雞
W3D.add('chick', '小雞', '動物', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffd84d', { roughness: .75 });
  const wingC = mat(T, '#f5c028', { roughness: .75 });
  const orange = mat(T, '#ff8a24', { roughness: .42 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#241c15', { roughness: .1 });
  const blush = mat(T, '#ff9aa8', { roughness: .55 });
  // 兩隻細緻腳脛與三趾腳掌（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .045, .2, 12), orange, [s * .18, .17, 0]));
    [-25 * D, 0, 25 * D].forEach(ang => {
      g.add(mk(T, capsule(T, .035, .16, 10), orange, [s * .18 + Math.sin(ang) * .08, .035, .08 + Math.cos(ang) * .04], [90 * D, 0, -ang]));
    });
  });
  // 蓬鬆身體與圓頭
  g.add(mk(T, new T.SphereGeometry(.48, 28, 20), yellow, [0, .64, -.04], [0, 0, 0], [.96, .92, 1.08]));
  g.add(mk(T, new T.SphereGeometry(.38, 26, 20), yellow, [0, 1.16, .16]));
  // 頭頂 3 撮可愛冠羽
  g.add(mk(T, capsule(T, .055, .14, 12), yellow, [0, 1.6, .16], [-10 * D, 0, 0]));
  g.add(mk(T, capsule(T, .045, .11, 12), yellow, [-.07, 1.56, .1], [-22 * D, 0, 18 * D]));
  g.add(mk(T, capsule(T, .045, .11, 12), yellow, [.07, 1.56, .1], [-22 * D, 0, -18 * D]));
  // 圓潤翅膀與小尾羽
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.26, 20, 16), wingC, [s * .46, .66, -.02], [0, 0, -s * 24 * D], [.46, .88, 1.15]));
    g.add(mk(T, new T.SphereGeometry(.078, 18, 14), eyeW, [s * .16, 1.22, .48]));
    g.add(mk(T, new T.SphereGeometry(.056, 16, 12), eyeB, [s * .16, 1.22, .52]));
    g.add(mk(T, new T.SphereGeometry(.02, 12, 10), eyeW, [s * .14, 1.245, .57]));
    g.add(mk(T, new T.SphereGeometry(.068, 14, 12), blush, [s * .25, 1.1, .45], [0, 0, 0], [1.1, .68, .45]));
  });
  g.add(mk(T, new T.ConeGeometry(.14, .24, 14), wingC, [0, .74, -.54], [-58 * D, 0, 0]));
  // 上下微張小橘喙
  g.add(mk(T, new T.ConeGeometry(.1, .2, 16), orange, [0, 1.15, .56], [85 * D, 0, 0], [1.1, 1, .65]));
  g.add(mk(T, new T.ConeGeometry(.075, .14, 14), mat(T, '#f07418', { roughness: .42 }), [0, 1.08, .54], [108 * D, 0, 0], [1, 1, .55]));
  return g;
});

// 6. 乳牛
W3D.add('cow', '乳牛', '動物', T => {
  const g = new T.Group();
  const white = mat(T, '#f8f7f3', { roughness: .75 });
  const black = mat(T, '#26262a', { roughness: .75 });
  const pink = mat(T, '#ffa8ba', { roughness: .55 });
  const horn = mat(T, '#ebd8a7', { roughness: .45 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // 圓潤膠囊身體與貼合黑斑
  g.add(mk(T, capsule(T, .48, .74, 20), white, [0, .86, -.04], [90 * D, 0, 0], [.96, 1, .94]));
  g.add(mk(T, new T.SphereGeometry(.32, 20, 16), black, [.32, .96, -.12], [0, 0, 0], [.65, .85, 1.15]));
  g.add(mk(T, new T.SphereGeometry(.28, 20, 16), black, [-.32, .88, .18], [0, 0, 0], [.65, .95, .9]));
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), black, [-.26, .92, -.44], [0, 0, 0], [.75, .85, .95]));
  // 粉紅乳房
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), pink, [0, .44, -.34], [0, 0, 0], [1, .72, 1.05]));
  // 四條膠囊腿與黑色圓蹄
  [[-.27, .4], [.27, .4], [-.27, -.46], [.27, -.46]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .105, .36, 14), white, [x, .36, z]));
    g.add(mk(T, new T.CylinderGeometry(.105, .115, .12, 20), black, [x, .06, z]));
  });
  // 牛鈴與紅帶
  g.add(mk(T, new T.TorusGeometry(.28, .042, 12, 24), mat(T, '#e53935', { roughness: .5 }), [0, 1.02, .52], [65 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.09, .16, 16), gold, [0, .84, .76]));
  // 圓潤頭與大粉紅吻部
  g.add(mk(T, new T.SphereGeometry(.38, 26, 20), white, [0, 1.24, .76], [0, 0, 0], [1.02, .96, .98]));
  g.add(mk(T, new T.SphereGeometry(.24, 20, 16), black, [.18, 1.34, .78], [0, 0, 0], [.85, .85, .9]));
  g.add(mk(T, rbox(T, .54, .32, .3, .13, 4), pink, [0, 1.08, 1.08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 12), mat(T, '#a35265', { roughness: .5 }), [s * .13, 1.1, 1.23]));
    g.add(mk(T, new T.SphereGeometry(.078, 18, 14), eyeW, [s * .18, 1.32, 1.06]));
    g.add(mk(T, new T.SphereGeometry(.052, 16, 12), black, [s * .18, 1.32, 1.11]));
    g.add(mk(T, new T.SphereGeometry(.02, 12, 10), eyeW, [s * .16, 1.345, 1.15]));
    // 彎曲小牛角與圓潤耳朵
    g.add(mk(T, tube(T, [[s * .22, 1.54, .72], [s * .32, 1.66, .74], [s * .3, 1.76, .78]], .055, 14, 10, false), horn));
    g.add(mk(T, capsule(T, .085, .18, 12), black, [s * .42, 1.38, .7], [0, 0, s * 72 * D], [1, 1, .55]));
  });
  // 細尾巴與黑色尾毛
  g.add(mk(T, tube(T, [[0, .82, -.72], [0, .64, -.86], [0, .42, -.88]], .035, 14, 8, false), white));
  g.add(mk(T, new T.SphereGeometry(.085, 16, 12), black, [0, .38, -.88], [0, 0, 0], [.9, 1.3, .9]));
  return g;
});

// 7. 小豬
W3D.add('pig', '小豬', '動物', T => {
  const g = new T.Group();
  const pink = mat(T, '#ff9fb8', { roughness: .58 });
  const deep = mat(T, '#eb7294', { roughness: .5 });
  const hoof = mat(T, '#6e424c', { roughness: .45 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#241b1e', { roughness: .1 });
  // 圓滾滾膠囊身體
  g.add(mk(T, capsule(T, .48, .54, 22), pink, [0, .64, -.04], [90 * D, 0, 0], [1, 1, .94]));
  // 四隻短胖膠囊腿與小豬蹄
  [[-.26, .34], [.26, .34], [-.26, -.38], [.26, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .11, .2, 14), pink, [x, .24, z]));
    g.add(mk(T, new T.CylinderGeometry(.1, .11, .09, 20), hoof, [x, .045, z]));
  });
  // 圓頭、扁圓豬鼻子與鼻孔
  g.add(mk(T, new T.SphereGeometry(.43, 26, 20), pink, [0, .92, .62], [0, 0, 0], [1.05, .96, .98]));
  g.add(mk(T, new T.CylinderGeometry(.17, .19, .16, 24), deep, [0, .86, 1.03], [90 * D, 0, 0], [1.22, 1, .84]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.038, 14, 12), hoof, [s * .075, .87, 1.11], [0, 0, 0], [.85, 1.2, .6]));
    g.add(mk(T, new T.SphereGeometry(.082, 20, 16), eyeW, [s * .17, 1.02, .96]));
    g.add(mk(T, new T.SphereGeometry(.058, 18, 14), eyeB, [s * .17, 1.02, 1.01]));
    g.add(mk(T, new T.SphereGeometry(.02, 12, 10), eyeW, [s * .15, 1.045, 1.055]));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), deep, [s * .28, .9, .9], [0, 0, 0], [1.1, .65, .45]));
    // 向前折的可愛豬耳朵
    g.add(mk(T, capsule(T, .12, .16, 14), pink, [s * .3, 1.28, .66], [42 * D, 0, -s * 28 * D], [1, 1, .45]));
    g.add(mk(T, capsule(T, .075, .1, 12), deep, [s * .3, 1.26, .71], [42 * D, 0, -s * 28 * D], [.9, 1, .35]));
  });
  g.add(mk(T, tube(T, [[-.11, .72, 1.01], [0, .68, 1.05], [.11, .72, 1.01]], .018, 10, 8, false), hoof));
  // 可愛彈簧捲尾
  g.add(mk(T, tube(T, [[0, .74, -.64], [.09, .82, -.74], [-.06, .88, -.82], [.08, .78, -.88], [0, .72, -.92]], .035, 22, 10, false), deep));
  return g;
});

// 8. 綿羊
W3D.add('sheep', '綿羊', '動物', T => {
  const g = new T.Group();
  const wool = mat(T, '#faf7f0', { roughness: .85 });
  const face = mat(T, '#423832', { roughness: .6 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1a1512', { roughness: .1 });
  const pink = mat(T, '#ffa4b5', { roughness: .55 });
  // 蓬鬆雲朵羊毛身體（12 顆圓球組合）
  g.add(mk(T, new T.SphereGeometry(.52, 24, 18), wool, [0, .78, -.06], [0, 0, 0], [1.02, .94, 1.22]));
  [
    [.32, .92, .18, .3], [-.32, .92, .18, .3], [.32, .9, -.28, .3], [-.32, .9, -.28, .3],
    [0, 1.12, -.05, .34], [0, .82, -.58, .32], [.38, .66, -.04, .28], [-.38, .66, -.04, .28],
    [0, 1.06, .34, .28], [0, .58, .3, .28]
  ].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 20, 16), wool, [x, y, z]));
  });
  // 四隻深棕膠囊腿
  [[-.24, .3], [.24, .3], [-.24, -.38], [.24, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .085, .34, 14), face, [x, .255, z]));
  });
  // 圓臉、頭頂捲毛帽與臉部細節
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), face, [0, .98, .68], [0, 0, 0], [.94, .96, 1.06]));
  [[-.12, 1.26, .62], [0, 1.3, .66], [.12, 1.26, .62]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.17, 18, 14), wool, [x, y, z]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .07, .18, 12), face, [s * .35, 1.02, .62], [0, 0, s * 70 * D], [1, 1, .5]));
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), eyeW, [s * .14, 1.02, .94]));
    g.add(mk(T, new T.SphereGeometry(.048, 16, 12), eyeB, [s * .14, 1.02, .99]));
    g.add(mk(T, new T.SphereGeometry(.018, 10, 8), eyeW, [s * .125, 1.045, 1.03]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), pink, [s * .21, .92, .91], [0, 0, 0], [1, .65, .45]));
  });
  g.add(mk(T, new T.SphereGeometry(.045, 14, 10), pink, [0, .93, 1.01], [0, 0, 0], [1.2, .8, .8]));
  return g;
});

// 9. 長頸鹿
W3D.add('giraffe', '長頸鹿', '動物', T => {
  const g = new T.Group();
  const yellow = mat(T, '#f8c94c', { roughness: .72 });
  const spot = mat(T, '#a35822', { roughness: .75 });
  const cream = mat(T, '#fff2cf', { roughness: .72 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#241810', { roughness: .1 });
  // 圓潤微斜身體與斑點
  g.add(mk(T, capsule(T, .38, .66, 20), yellow, [0, 1.24, -.1], [82 * D, 0, 0], [.92, 1, .96]));
  [
    [.32, 1.32, .12, .13], [-.32, 1.26, -.22, .14], [.31, 1.2, -.34, .12],
    [-.31, 1.38, .16, .12], [.18, 1.48, -.08, .11], [-.18, 1.44, -.36, .11]
  ].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), spot, [x, y, z], [0, 0, 0], [.6, 1, 1.1]));
  });
  // 四隻修長膠囊腿與深棕蹄
  [[-.22, .34], [.22, .34], [-.22, -.48], [.22, -.48]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .085, .86, 14), yellow, [x, .58, z]));
    g.add(mk(T, new T.CylinderGeometry(.085, .095, .12, 20), spot, [x, .06, z]));
  });
  // 長脖子與斑點、鬃毛
  g.add(mk(T, capsule(T, .17, 1.34, 18), yellow, [0, 2.18, .44], [14 * D, 0, 0]));
  [1.76, 2.08, 2.4, 2.66].forEach((y, i) => {
    g.add(mk(T, capsule(T, .04, .12, 10), spot, [0, y, .18 + i * .07], [14 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 10), spot, [(i % 2 ? 1 : -1) * .14, y + .06, .34 + i * .07]));
  });
  // 可愛小頭、淺色吻部、雙角與耳朵
  g.add(mk(T, new T.SphereGeometry(.26, 24, 18), yellow, [0, 2.94, .68], [0, 0, 0], [.92, .94, 1.24]));
  g.add(mk(T, new T.SphereGeometry(.18, 20, 16), cream, [0, 2.86, .98], [0, 0, 0], [1, .84, 1.05]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .035, .18, 10), yellow, [s * .1, 3.24, .62]));
    g.add(mk(T, new T.SphereGeometry(.06, 16, 12), spot, [s * .1, 3.36, .62]));
    g.add(mk(T, capsule(T, .06, .16, 12), yellow, [s * .26, 3.06, .58], [0, 0, -s * 68 * D], [1, 1, .5]));
    g.add(mk(T, new T.SphereGeometry(.062, 18, 14), eyeW, [s * .17, 3.0, .86]));
    g.add(mk(T, new T.SphereGeometry(.042, 16, 12), eyeB, [s * .18, 3.0, .9]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), eyeW, [s * .165, 3.02, .935]));
  });
  // 細長尾巴與尾毛
  g.add(mk(T, tube(T, [[0, 1.18, -.68], [0, .94, -.82], [0, .66, -.84]], .032, 14, 8, false), yellow));
  g.add(mk(T, new T.SphereGeometry(.08, 14, 12), spot, [0, .62, -.84], [0, 0, 0], [.85, 1.3, .85]));
  return g;
});

// 10. 大象
W3D.add('elephant', '大象', '動物', T => {
  const g = new T.Group();
  const gray = mat(T, '#8e9dab', { roughness: .62 });
  const inner = mat(T, '#e3aab5', { roughness: .65 });
  const ivory = mat(T, '#fff9e6', { roughness: .32 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1d2228', { roughness: .1 });
  // 圓潤大象身體
  g.add(mk(T, capsule(T, .58, .66, 22), gray, [0, .96, -.08], [90 * D, 0, 0], [1, 1, .94]));
  // 四根粗壯柱形腿與圓趾甲
  [[-.34, .4], [.34, .4], [-.34, -.5], [.34, -.5]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .2, .38, 16), gray, [x, .36, z]));
    g.add(mk(T, new T.CylinderGeometry(.205, .215, .14, 22), gray, [x, .07, z]));
    [-.07, 0, .07].forEach(dx => {
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), ivory, [x + dx, .055, z + .19], [0, 0, 0], [1, .8, .6]));
    });
  });
  // 圓頭、大扇耳、象牙、有神大眼
  g.add(mk(T, new T.SphereGeometry(.56, 28, 20), gray, [0, 1.3, .72], [0, 0, 0], [1.02, .98, .96]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.5, 22, 18), gray, [s * .66, 1.32, .56], [0, s * 24 * D, -s * 12 * D], [.95, 1.15, .18]));
    g.add(mk(T, new T.SphereGeometry(.34, 20, 16), inner, [s * .64, 1.28, .63], [0, s * 24 * D, -s * 12 * D], [.92, 1.08, .12]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), eyeW, [s * .28, 1.4, 1.16]));
    g.add(mk(T, new T.SphereGeometry(.058, 16, 12), eyeB, [s * .29, 1.4, 1.21]));
    g.add(mk(T, new T.SphereGeometry(.022, 12, 10), eyeW, [s * .27, 1.425, 1.255]));
    // 彎曲象牙
    g.add(mk(T, tube(T, [[s * .22, 1.04, 1.12], [s * .26, .96, 1.38], [s * .28, 1.08, 1.56]], .055, 16, 10, false), ivory));
  });
  // 圓滑捲曲長鼻子
  g.add(mk(T, tube(T, [[0, 1.16, 1.2], [0, .82, 1.44], [0, .54, 1.38], [0, .62, 1.58], [0, .74, 1.62]], .12, 24, 14, false), gray));
  g.add(mk(T, new T.SphereGeometry(.11, 16, 12), gray, [0, .74, 1.62]));
  // 小尾巴
  g.add(mk(T, tube(T, [[0, .92, -.88], [0, .72, -1.02], [0, .48, -1.0]], .04, 14, 8, false), gray));
  g.add(mk(T, new T.SphereGeometry(.08, 14, 12), mat(T, '#54616e', { roughness: .8 }), [0, .46, -1.0]));
  return g;
});

// 11. 獅子
W3D.add('lion', '獅子', '動物', T => {
  const g = new T.Group();
  const gold = mat(T, '#f0ae3c', { roughness: .72 });
  const mane = mat(T, '#a34818', { roughness: .82 });
  const light = mat(T, '#fbe0a2', { roughness: .75 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#241710', { roughness: .1 });
  // 圓潤膠囊身體與淺色肚皮
  g.add(mk(T, capsule(T, .42, .64, 20), gold, [0, .7, -.1], [90 * D, 0, 0], [.96, 1, .92]));
  g.add(mk(T, capsule(T, .32, .48, 16), light, [0, .58, -.02], [90 * D, 0, 0], [.9, 1, .8]));
  // 四肢與大貓掌
  [[-.25, .32], [.25, .32], [-.25, -.46], [.25, -.46]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .115, .3, 14), gold, [x, .34, z]));
    g.add(mk(T, new T.SphereGeometry(.13, 20, 14), light, [x, .09, z + .05], [0, 0, 0], [1, .72, 1.24]));
  });
  // 蓬鬆花瓣狀鬃毛（12 顆圓潤鬃毛球）
  g.add(mk(T, new T.SphereGeometry(.56, 24, 18), mane, [0, 1.14, .46], [0, 0, 0], [1.06, 1.06, .74]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.22, 18, 14), mane, [Math.cos(a) * .5, 1.14 + Math.sin(a) * .5, .48]));
  }
  // 圓臉、耳朵、吻部、眼睛
  g.add(mk(T, new T.SphereGeometry(.4, 26, 20), gold, [0, 1.14, .72]));
  g.add(mk(T, new T.SphereGeometry(.14, 16, 12), light, [-.1, 1.02, 1.06]));
  g.add(mk(T, new T.SphereGeometry(.14, 16, 12), light, [.1, 1.02, 1.06]));
  g.add(mk(T, new T.SphereGeometry(.075, 16, 12), eyeB, [0, 1.1, 1.15], [0, 0, 0], [1.25, .8, .8]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.13, 18, 14), gold, [s * .34, 1.52, .64]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 12), light, [s * .34, 1.52, .72]));
    g.add(mk(T, new T.SphereGeometry(.078, 18, 14), eyeW, [s * .16, 1.22, 1.04]));
    g.add(mk(T, new T.SphereGeometry(.054, 16, 12), eyeB, [s * .16, 1.22, 1.09]));
    g.add(mk(T, new T.SphereGeometry(.02, 12, 10), eyeW, [s * .14, 1.245, 1.13]));
  });
  // 尾巴與尾簇
  g.add(mk(T, tube(T, [[0, .82, -.68], [0, .98, -.98], [.12, 1.24, -.94]], .045, 18, 10, false), gold));
  g.add(mk(T, new T.SphereGeometry(.13, 18, 14), mane, [.14, 1.3, -.92], [0, 0, 0], [.9, 1.35, .9]));
  return g;
});

// 12. 熊貓
W3D.add('panda', '熊貓', '動物', T => {
  const g = new T.Group();
  const white = mat(T, '#fafaf8', { roughness: .8 });
  const black = mat(T, '#24262b', { roughness: .78 });
  const pink = mat(T, '#ffa4b5', { roughness: .55 });
  const bamboo = mat(T, '#5ec258', { roughness: .42 });
  // 圓潤坐姿身體與黑肩帶
  g.add(mk(T, new T.SphereGeometry(.6, 28, 22), white, [0, .58, -.04], [0, 0, 0], [1.02, .96, .96]));
  g.add(mk(T, new T.TorusGeometry(.44, .18, 16, 26), black, [0, .94, -.02], [90 * D, 0, 0], [1.06, .94, 1.02]));
  // 自然接合的坐姿前後肢與肉球
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .17, .32, 16), black, [s * .38, .19, .34], [82 * D, s * 20 * D, 0]));
    g.add(mk(T, new T.SphereGeometry(.12, 16, 12), pink, [s * .45, .19, .58], [0, 0, 0], [1, 1, .4]));
    g.add(mk(T, capsule(T, .14, .34, 16), black, [s * .48, .82, .22], [44 * D, 0, -s * 26 * D]));
  });
  // 圓頭、圓黑耳、斜黑眼圈與亮眼
  g.add(mk(T, new T.SphereGeometry(.48, 28, 22), white, [0, 1.44, .1], [0, 0, 0], [1.08, .96, .96]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 20, 16), black, [s * .38, 1.84, .06]));
    g.add(mk(T, new T.SphereGeometry(.14, 20, 16), black, [s * .19, 1.48, .5], [0, 0, -s * 20 * D], [1.15, .88, .48]));
    g.add(mk(T, new T.SphereGeometry(.055, 16, 12), white, [s * .18, 1.5, .56]));
    g.add(mk(T, new T.SphereGeometry(.034, 14, 12), black, [s * .18, 1.5, .6]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), white, [s * .165, 1.52, .625]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), pink, [s * .3, 1.36, .46], [0, 0, 0], [1.1, .65, .45]));
  });
  g.add(mk(T, new T.SphereGeometry(.072, 16, 12), black, [0, 1.36, .56], [0, 0, 0], [1.25, .8, .8]));
  g.add(mk(T, tube(T, [[-.09, 1.28, .54], [0, 1.24, .57], [.09, 1.28, .54]], .016, 10, 8, false), black));
  // 圓尾巴與手中竹子（帶竹節與竹葉）
  g.add(mk(T, new T.SphereGeometry(.14, 16, 12), black, [0, .34, -.6]));
  g.add(mk(T, capsule(T, .05, .84, 14), bamboo, [.34, .88, .56], [0, 0, -16 * D]));
  [.68, .92, 1.16].forEach((y, i) => {
    g.add(mk(T, new T.TorusGeometry(.054, .012, 8, 16), mat(T, '#3d9938', { roughness: .4 }), [.28 + i * .06, y, .56], [90 * D, -16 * D, 0]));
  });
  g.add(mk(T, new T.SphereGeometry(.14, 16, 12), mat(T, '#7ee068', { roughness: .45 }), [.54, 1.28, .56], [0, 0, -40 * D], [1.3, .45, .3]));
  return g;
});

// 13. 台灣黑熊
W3D.add('formosan_black_bear', '台灣黑熊', '動物', T => {
  const g = new T.Group();
  const black = mat(T, '#24272e', { roughness: .78 });
  const cream = mat(T, '#fff9e6', { roughness: .72 });
  const snout = mat(T, '#6e5c4e', { roughness: .65 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const pink = mat(T, '#ff9aa8', { roughness: .55 });
  // 圓潤站立黑熊身體（取代方形）
  g.add(mk(T, new T.SphereGeometry(.54, 28, 22), black, [0, .86, 0], [0, 0, 0], [1.02, 1.16, .92]));
  // 貼合胸口弧面的立體圓管白色 V 型胸紋（不再像紙板！）
  g.add(mk(T, tube(T, [[-.26, 1.12, .38], [-.12, .94, .48], [0, .84, .5], [.12, .94, .48], [.26, 1.12, .38]], .058, 22, 12, false), cream));
  // 粗壯膠囊雙腿與熊掌
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .17, .28, 16), black, [s * .26, .28, 0]));
    g.add(mk(T, new T.SphereGeometry(.18, 20, 14), black, [s * .26, .1, .08], [0, 0, 0], [1, .62, 1.28]));
    // 雙臂自然展開打招呼
    g.add(mk(T, capsule(T, .14, .42, 16), black, [s * .56, .98, .08], [16 * D, 0, -s * 28 * D]));
    g.add(mk(T, new T.SphereGeometry(.12, 16, 12), snout, [s * .68, .74, .18]));
  });
  // 圓頭、淺棕吻部、圓耳與可愛表情
  g.add(mk(T, new T.SphereGeometry(.43, 28, 22), black, [0, 1.62, .06], [0, 0, 0], [1.06, .96, .96]));
  g.add(mk(T, new T.SphereGeometry(.19, 20, 16), snout, [0, 1.54, .44], [0, 0, 0], [1.14, .88, .96]));
  g.add(mk(T, new T.SphereGeometry(.07, 16, 12), mat(T, '#111214', { roughness: .15 }), [0, 1.6, .6], [0, 0, 0], [1.2, .85, .8]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.15, 20, 16), black, [s * .35, 1.96, .04]));
    g.add(mk(T, new T.SphereGeometry(.085, 16, 12), snout, [s * .35, 1.96, .12]));
    g.add(mk(T, new T.SphereGeometry(.072, 18, 14), eyeW, [s * .17, 1.68, .42]));
    g.add(mk(T, new T.SphereGeometry(.046, 16, 12), mat(T, '#111214', { roughness: .1 }), [s * .17, 1.68, .47]));
    g.add(mk(T, new T.SphereGeometry(.018, 12, 10), eyeW, [s * .155, 1.7, .51]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), pink, [s * .27, 1.56, .38], [0, 0, 0], [1.1, .65, .45]));
  });
  g.add(mk(T, tube(T, [[-.08, 1.47, .59], [0, 1.44, .61], [.08, 1.47, .59]], .015, 10, 8, false), cream));
  // 圓短熊尾
  g.add(mk(T, new T.SphereGeometry(.14, 16, 12), black, [0, .56, -.48]));
  return g;
});

// 14. 金魚
W3D.add('goldfish', '金魚', '動物', T => {
  const g = new T.Group();
  const orange = mat(T, '#ff6d1f', { roughness: .35 });
  const fin = mat(T, '#ffb854', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .28 });
  const eyeB = mat(T, '#1a1a1d', { roughness: .1 });
  // 圓滾滾金魚身（無醜圓盤，腹鰭與尾鰭自然立於 y=0）
  g.add(mk(T, new T.SphereGeometry(.54, 28, 22), orange, [0, .64, .1], [0, 0, 0], [.82, .94, 1.24]));
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), white, [0, .56, -.02], [0, 0, 0], [.86, .74, .68]));
  // 柔美雙片飄逸大尾鰭
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.38, 20, 16), fin, [s * .2, .66, -.78], [16 * D, s * 24 * D, 0], [.22, 1.15, 1.35]));
    g.add(mk(T, new T.SphereGeometry(.22, 18, 14), fin, [s * .44, .42, .22], [18 * D, 0, -s * 42 * D], [.25, .85, 1.1]));
    // 腹鰭（接觸 y=0 穩穩站立）
    g.add(mk(T, new T.SphereGeometry(.16, 16, 12), fin, [s * .16, .12, .04], [0, 0, -s * 18 * D], [.35, .75, 1.1]));
    // 可愛水泡大眼
    g.add(mk(T, new T.SphereGeometry(.14, 20, 16), white, [s * .32, .78, .52]));
    g.add(mk(T, new T.SphereGeometry(.082, 18, 14), eyeB, [s * .36, .78, .62]));
    g.add(mk(T, new T.SphereGeometry(.03, 12, 10), white, [s * .34, .82, .69]));
    // 鱗片點綴
    g.add(mk(T, new T.SphereGeometry(.08, 14, 10), fin, [s * .42, .66, -.12], [0, 0, 0], [.35, 1, 1]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 10), fin, [s * .41, .74, .06], [0, 0, 0], [.35, 1, 1]));
  });
  // 波浪背鰭與圓潤嘟嘟嘴
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), fin, [0, 1.16, -.02], [-22 * D, 0, 0], [.22, 1.05, 1.45]));
  g.add(mk(T, new T.TorusGeometry(.085, .042, 12, 20), mat(T, '#ff511f', { roughness: .35 }), [0, .56, .74]));
  // 兩顆浮動小水泡
  g.add(mk(T, new T.SphereGeometry(.07, 16, 12), mat(T, '#b8ecff', { roughness: .1, metalness: .15 }), [.14, 1.12, .84]));
  g.add(mk(T, new T.SphereGeometry(.045, 14, 10), mat(T, '#b8ecff', { roughness: .1, metalness: .15 }), [.22, 1.28, .88]));
  return g;
});

// 15. 蝴蝶
W3D.add('butterfly', '蝴蝶', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#3d2c4a', { roughness: .55 });
  const w1 = mat(T, '#ff74a8', { roughness: .42 });
  const w2 = mat(T, '#ffd15c', { roughness: .42 });
  const spot = mat(T, '#ffffff', { roughness: .35 });
  const leaf = mat(T, '#52b757', { roughness: .55 });
  // 精緻小花枝底座（取代大圓盤，直接以葉片立於 y=0）
  g.add(mk(T, new T.SphereGeometry(.38, 20, 14), leaf, [-.28, .08, .08], [0, 20 * D, 0], [1.2, .22, .7]));
  g.add(mk(T, new T.SphereGeometry(.38, 20, 14), leaf, [.28, .08, -.08], [0, -20 * D, 0], [1.2, .22, .7]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.19, 18, 14), mat(T, '#fff275', { roughness: .45 }), [Math.cos(a) * .28, .2, Math.sin(a) * .28], [0, 0, 0], [1, .45, 1]));
  }
  g.add(mk(T, new T.SphereGeometry(.18, 18, 14), mat(T, '#ff9100', { roughness: .5 }), [0, .24, 0], [0, 0, 0], [1, .6, 1]));
  // 蝴蝶身體、圓頭、可愛大眼與彎觸角
  g.add(mk(T, capsule(T, .085, .52, 16), body, [0, .54, -.04], [74 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.13, 20, 16), body, [0, .68, .32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 12), spot, [s * .07, .72, .42]));
    g.add(mk(T, new T.SphereGeometry(.025, 12, 10), mat(T, '#1a1420', { roughness: .1 }), [s * .07, .72, .455]));
    g.add(mk(T, tube(T, [[s * .05, .78, .36], [s * .14, .98, .48], [s * .22, 1.06, .46]], .016, 14, 8, false), body));
    g.add(mk(T, new T.SphereGeometry(.038, 14, 12), w2, [s * .22, 1.06, .46]));
    // 圓潤上下彩翼與花紋圓點
    g.add(mk(T, new T.SphereGeometry(.44, 22, 16), w1, [s * .5, .86, .12], [18 * D, -s * 14 * D, -s * 32 * D], [1.18, .12, .88]));
    g.add(mk(T, new T.SphereGeometry(.3, 20, 14), w2, [s * .38, .66, -.26], [18 * D, -s * 12 * D, -s * 28 * D], [1.08, .12, .92]));
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), spot, [s * .6, .96, .18], [18 * D, -s * 14 * D, -s * 32 * D], [1, .45, 1]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 10), mat(T, '#4fc3f7', { roughness: .35 }), [s * .42, .74, -.24], [18 * D, -s * 12 * D, -s * 28 * D], [1, .45, 1]));
  });
  return g;
});

// 16. 瓢蟲
W3D.add('ladybug', '瓢蟲', '動物', T => {
  const g = new T.Group();
  const red = mat(T, '#e63935', { roughness: .28 });
  const black = mat(T, '#23252a', { roughness: .38 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤底腹與 6 隻膠囊小腳（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.64, .58, .14, 26), black, [0, .14, 0], [0, 0, 0], [1, 1, 1.14]));
  [-.34, 0, .34].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, capsule(T, .038, .26, 10), black, [s * .64, .11, z], [0, 0, -s * 58 * D]));
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), black, [s * .76, .045, z]));
    });
  });
  // 光澤紅鞘翅與中縫
  g.add(mk(T, new T.SphereGeometry(.7, 28, 20, 0, Math.PI * 2, 0, Math.PI * .52), red, [0, .18, -.04], [0, 0, 0], [1, .86, 1.14]));
  g.add(mk(T, tube(T, [[0, .24, .74], [0, .78, -.04], [0, .24, -.82]], .024, 18, 8, false), black));
  // 6 顆圓潤黑點
  [[-.34, .66, .26], [.34, .66, .26], [-.44, .54, -.16], [.44, .54, -.16], [-.25, .6, -.52], [.25, .6, -.52]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.115, 18, 14), black, [x, y, z]));
  });
  // 頭部、大眼睛與觸角
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), black, [0, .34, .76], [0, 0, 0], [1.1, .9, .92]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.095, 18, 14), white, [s * .16, .42, .98]));
    g.add(mk(T, new T.SphereGeometry(.058, 16, 12), black, [s * .16, .42, 1.045]));
    g.add(mk(T, new T.SphereGeometry(.022, 12, 10), white, [s * .14, .445, 1.085]));
    g.add(mk(T, tube(T, [[s * .1, .56, .88], [s * .18, .72, 1.0], [s * .24, .74, 1.06]], .02, 12, 8, false), black));
    g.add(mk(T, new T.SphereGeometry(.04, 14, 10), red, [s * .24, .74, 1.06]));
  });
  return g;
});

// 17. 貓頭鷹
W3D.add('owl', '貓頭鷹', '動物', T => {
  const g = new T.Group();
  const brown = mat(T, '#8c5e3c', { roughness: .78 });
  const dark = mat(T, '#543828', { roughness: .78 });
  const belly = mat(T, '#f0dec2', { roughness: .8 });
  const gold = mat(T, '#ffb81c', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1a1614', { roughness: .1 });
  // 雙爪（貼地 y=0）
  [-1, 1].forEach(s => {
    [-.06, 0, .06].forEach(dx => {
      g.add(mk(T, capsule(T, .032, .16, 10), gold, [s * .22 + dx, .035, .1], [90 * D, 0, 0]));
    });
    g.add(mk(T, capsule(T, .055, .12, 12), gold, [s * .22, .12, 0]));
  });
  // 圓潤身體與紋理肚皮
  g.add(mk(T, new T.SphereGeometry(.54, 28, 22), brown, [0, .68, 0], [0, 0, 0], [.96, 1.1, .92]));
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), belly, [0, .62, .2], [0, 0, 0], [.92, 1.02, .74]));
  // 肚皮羽毛弧點（5 個）
  [[-.14, .74], [.14, .74], [0, .6], [-.14, .46], [.14, .46]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), brown, [x, y, .5], [0, 0, 0], [1.4, .55, .35]));
  });
  // 翅膀與頭部
  g.add(mk(T, new T.SphereGeometry(.46, 26, 20), brown, [0, 1.32, .04], [0, 0, 0], [1.08, .92, .96]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.38, 22, 16), dark, [s * .5, .68, -.02], [0, 0, -s * 12 * D], [.44, 1.15, .94]));
    g.add(mk(T, new T.ConeGeometry(.15, .34, 16), dark, [s * .34, 1.72, .04], [0, 0, -s * 24 * D], [1, 1, .65]));
    // 標誌大圓眼盤與金眸
    g.add(mk(T, new T.CylinderGeometry(.21, .21, .08, 24), belly, [s * .19, 1.36, .42], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .09, 24), gold, [s * .19, 1.36, .44], [90 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), eyeB, [s * .19, 1.36, .47]));
    g.add(mk(T, new T.SphereGeometry(.028, 12, 10), eyeW, [s * .16, 1.39, .545]));
  });
  // 圓潤尖喙
  g.add(mk(T, new T.ConeGeometry(.09, .22, 16), mat(T, '#ff8f00', { roughness: .38 }), [0, 1.24, .52], [110 * D, 0, 0]));
  return g;
});

// 18. 鯨魚
W3D.add('whale', '鯨魚', '動物', T => {
  const g = new T.Group();
  const blue = mat(T, '#2e86de', { roughness: .38 });
  const belly = mat(T, '#e6f4ff', { roughness: .42 });
  const water = mat(T, '#9ce2ff', { roughness: .15, metalness: .1 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#15202e', { roughness: .1 });
  // 圓潤鯨魚身體直接穩立於 y=0（無大圓盤）
  g.add(mk(T, new T.SphereGeometry(.72, 28, 22), blue, [0, .62, .2], [0, 0, 0], [.96, .86, 1.3]));
  g.add(mk(T, new T.SphereGeometry(.62, 26, 20), belly, [0, .32, .26], [0, 0, 0], [.9, .5, 1.22]));
  // 肚腹條紋凹槽感
  [-.22, -.08, .08, .22].forEach(x => {
    g.add(mk(T, capsule(T, .025, .62, 10), mat(T, '#cde8fc', { roughness: .45 }), [x, .22, .56], [85 * D, 0, 0]));
  });
  // 流線尾柄與雙片水平尾鰭
  g.add(mk(T, tube(T, [[0, .58, -.58], [0, .56, -.96], [0, .74, -1.24]], .22, 18, 14, false), blue));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.34, 20, 16), blue, [s * .34, .82, -1.32], [18 * D, s * 22 * D, -s * 12 * D], [1.18, .22, .75]));
    g.add(mk(T, new T.SphereGeometry(.32, 20, 16), blue, [s * .76, .42, .26], [0, -s * 24 * D, -s * 18 * D], [1.1, .24, .65]));
    // 眼白、瞳孔、高光與粉紅腮紅
    g.add(mk(T, new T.SphereGeometry(.095, 18, 14), eyeW, [s * .56, .64, .78]));
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), eyeB, [s * .59, .64, .83]));
    g.add(mk(T, new T.SphereGeometry(.024, 12, 10), eyeW, [s * .61, .67, .88]));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), mat(T, '#ff9aa8', { roughness: .5 }), [s * .6, .5, .8], [0, 0, 0], [.6, .7, 1]));
  });
  // 可愛弧形噴水柱
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[0, 1.24, .28], [s * .08, 1.56, .28], [s * .3, 1.72, .28], [s * .42, 1.56, .28]], .045, 18, 10, false), water));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), water, [s * .44, 1.48, .28]));
  });
  return g;
});

// 19. 章魚
W3D.add('octopus', '章魚', '動物', T => {
  const g = new T.Group();
  const red = mat(T, '#f25757', { roughness: .42 });
  const light = mat(T, '#ffba9e', { roughness: .48 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1e191a', { roughness: .1 });
  // 圓潤大頭與頸部
  g.add(mk(T, new T.SphereGeometry(.62, 28, 22), red, [0, .94, 0], [0, 0, 0], [1, 1.08, 1]));
  g.add(mk(T, new T.CylinderGeometry(.46, .42, .3, 24), red, [0, .38, 0]));
  // 8 隻平滑捲曲觸手與吸盤（貼地 y=0）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const dx = Math.cos(a), dz = Math.sin(a);
    g.add(mk(T, tube(T, [
      [dx * .32, .34, dz * .32],
      [dx * .68, .12, dz * .68],
      [dx * .96, .14, dz * .96],
      [dx * 1.1, .28, dz * 1.1]
    ], .105, 18, 12, false), red));
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), red, [dx * 1.1, .28, dz * 1.1]));
    g.add(mk(T, new T.SphereGeometry(.055, 12, 10), light, [dx * .68, .05, dz * .68]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), light, [dx * .92, .06, dz * .92]));
  }
  // 大圓眼、腮紅、嘟嘟嘴與頭頂光澤點
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.14, 20, 16), eyeW, [s * .24, .88, .53]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), eyeB, [s * .24, .88, .62]));
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), eyeW, [s * .21, .92, .69]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 12), mat(T, '#ff8a9e', { roughness: .5 }), [s * .38, .72, .48], [0, 0, 0], [1, .65, .45]));
  });
  g.add(mk(T, new T.TorusGeometry(.085, .038, 12, 20), light, [0, .64, .56]));
  g.add(mk(T, new T.SphereGeometry(.1, 16, 12), light, [.26, 1.38, .28], [0, 0, 0], [1, .55, 1]));
  return g;
});

// 20. 螃蟹
W3D.add('crab', '螃蟹', '動物', T => {
  const g = new T.Group();
  const red = mat(T, '#f05426', { roughness: .35 });
  const claw = mat(T, '#ff7342', { roughness: .35 });
  const belly = mat(T, '#ffd3b6', { roughness: .5 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1d1918', { roughness: .1 });
  // 圓潤亮面蟹殼與底腹
  g.add(mk(T, new T.SphereGeometry(.66, 28, 20), red, [0, .46, 0], [0, 0, 0], [1.28, .56, .95]));
  g.add(mk(T, new T.SphereGeometry(.52, 22, 16), belly, [0, .3, 0], [0, 0, 0], [1.18, .4, .86]));
  // 兩支眼柄、大眼、笑嘴與兩隻立體大螯
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .048, .2, 12), red, [s * .26, .82, .32]));
    g.add(mk(T, new T.SphereGeometry(.115, 20, 16), eyeW, [s * .26, .98, .34]));
    g.add(mk(T, new T.SphereGeometry(.068, 18, 14), eyeB, [s * .26, .98, .42]));
    g.add(mk(T, new T.SphereGeometry(.026, 12, 10), eyeW, [s * .24, 1.01, .475]));
    // 大螯臂與雙夾
    g.add(mk(T, tube(T, [[s * .68, .48, .22], [s * .96, .62, .42], [s * 1.04, .76, .58]], .085, 14, 10, false), red));
    g.add(mk(T, new T.SphereGeometry(.23, 20, 16), claw, [s * 1.06, .78, .64], [0, 0, 0], [1, .82, 1.2]));
    g.add(mk(T, capsule(T, .085, .18, 12), claw, [s * .95, .82, .88], [82 * D, -s * 22 * D, 0]));
    g.add(mk(T, capsule(T, .072, .16, 12), claw, [s * 1.15, .78, .86], [82 * D, s * 22 * D, 0]));
  });
  g.add(mk(T, tube(T, [[-.14, .48, .62], [0, .43, .65], [.14, .48, .62]], .02, 10, 8, false), eyeB));
  // 六隻彎曲關節步足（貼地 y=0）
  [-.26, 0, .26].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, tube(T, [[s * .68, .4, z], [s * 1.06, .34, z], [s * 1.16, .04, z]], .052, 14, 10, false), red));
      g.add(mk(T, new T.SphereGeometry(.052, 12, 10), red, [s * 1.16, .045, z]));
    });
  });
  return g;
});
