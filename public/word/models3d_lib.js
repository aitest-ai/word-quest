/* 圖庫 3D 模型（Gemini 製作 120 個，第二版精修＋第三輪 154 個新模型與 4 個重做，Claude 檢查整合）。格式見 docs/3D-MODELS.md */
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
  const body = mat(T, '#4eb854', { roughness: .52 });
  const frill = mat(T, '#379440', { roughness: .5 });
  const belly = mat(T, '#d2f0c7', { roughness: .58 });
  const horn = mat(T, '#fff8e0', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1a241a', { roughness: .1 });
  // 圓潤身體與淺色肚腹
  g.add(mk(T, capsule(T, .48, .76, 20), body, [0, .82, -.08], [90 * D, 0, 0], [.96, 1, .94]));
  g.add(mk(T, capsule(T, .36, .62, 16), belly, [0, .62, -.06], [90 * D, 0, 0], [.9, 1, .72]));
  // 粗壯漸細尾巴
  g.add(mk(T, tube(T, [[0, .78, -.64], [0, .72, -1.08], [0, .76, -1.48]], .22, 18, 12, false), body));
  g.add(mk(T, new T.ConeGeometry(.2, .42, 18), body, [0, .78, -1.62], [-85 * D, 0, 0]));
  // 四條圓柱膠囊腿與白趾甲
  [[-.32, .38], [.32, .38], [-.32, -.48], [.32, -.48]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .155, .3, 16), body, [x, .3, z]));
    [-.05, .05].forEach(dx => {
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), horn, [x + dx, .055, z + .14]));
    });
  });
  // 扇形圓潤頸盾與 7 顆圓鈍飾角
  g.add(mk(T, new T.CylinderGeometry(.68, .58, .12, 24), frill, [0, 1.24, .62], [72 * D, 0, 0]));
  for (let i = -3; i <= 3; i++) {
    const a = i * 24 * D;
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), horn, [Math.sin(a) * .66, 1.24 + Math.cos(a) * .64, .64]));
  }
  // 圓頭、吻部、三根彎角與眼睛
  g.add(mk(T, new T.SphereGeometry(.38, 24, 18), body, [0, 1.02, .98], [0, 0, 0], [1, .92, 1.25]));
  g.add(mk(T, new T.ConeGeometry(.075, .52, 16), horn, [-.22, 1.3, 1.44], [66 * D, 0, 12 * D]));
  g.add(mk(T, new T.ConeGeometry(.075, .52, 16), horn, [.22, 1.3, 1.44], [66 * D, 0, -12 * D]));
  g.add(mk(T, new T.ConeGeometry(.068, .28, 16), horn, [0, 1.2, 1.38], [26 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), eyeW, [s * .28, 1.14, 1.12]));
    g.add(mk(T, new T.SphereGeometry(.05, 16, 12), eyeB, [s * .31, 1.14, 1.16]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), eyeW, [s * .32, 1.165, 1.19]));
  });
  return g;
});

// 2. 長頸龍
W3D.add('brachiosaurus', '長頸龍', '動物', T => {
  const g = new T.Group();
  const teal = mat(T, '#26b0a2', { roughness: .5 });
  const spot = mat(T, '#127a70', { roughness: .52 });
  const belly = mat(T, '#bdf0ea', { roughness: .55 });
  const claw = mat(T, '#fff8e0', { roughness: .35 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#152422', { roughness: .1 });
  // 圓潤身體與長彎尾
  g.add(mk(T, new T.SphereGeometry(.66, 28, 22), teal, [0, 1.12, -.08], [0, 0, 0], [.92, .88, 1.32]));
  g.add(mk(T, new T.SphereGeometry(.5, 22, 16), belly, [0, .86, -.04], [0, 0, 0], [.88, .6, 1.16]));
  g.add(mk(T, tube(T, [[0, 1.0, -.76], [0, .74, -1.28], [0, .54, -1.78]], .24, 20, 14, false), teal));
  g.add(mk(T, new T.ConeGeometry(.2, .48, 18), teal, [0, .48, -1.96], [-72 * D, 0, 0]));
  // 前高後低四肢膠囊腿與趾甲
  [[-.34, .42, .62], [.34, .42, .62], [-.34, -.54, .48], [.34, -.54, .48]].forEach(([x, z, len]) => {
    g.add(mk(T, capsule(T, .155, len, 16), teal, [x, len / 2 + .155, z]));
    [-.05, .05].forEach(dx => {
      g.add(mk(T, new T.SphereGeometry(.045, 12, 10), claw, [x + dx, .055, z + .14]));
    });
  });
  // 優雅長彎脖與背脊斑點
  g.add(mk(T, tube(T, [[0, 1.38, .48], [0, 2.22, .92], [0, 2.98, 1.08]], .22, 24, 16, false), teal));
  [[.46, 1.28, .12], [-.46, 1.24, -.2], [.4, 1.36, -.36], [-.38, 1.38, .22], [0, 2.1, .72], [0, 2.52, .84]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.12, 16, 12), spot, [x, y, z]));
  });
  // 圓頭、高頂頭冠與笑眼
  g.add(mk(T, new T.SphereGeometry(.28, 24, 18), teal, [0, 3.06, 1.24], [0, 0, 0], [.92, .88, 1.28]));
  g.add(mk(T, new T.SphereGeometry(.17, 18, 14), belly, [0, 3.22, 1.18]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeW, [s * .2, 3.12, 1.4]));
    g.add(mk(T, new T.SphereGeometry(.042, 14, 12), eyeB, [s * .22, 3.12, 1.44]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), eyeW, [s * .23, 3.14, 1.47]));
  });
  return g;
});

// 3. 翼龍
W3D.add('pterosaur', '翼龍', '動物', T => {
  const g = new T.Group();
  const body = mat(T, '#9c4dc4', { roughness: .48 });
  const wing = mat(T, '#d699f2', { roughness: .45 });
  const beak = mat(T, '#ffb347', { roughness: .38 });
  const rock = mat(T, '#7a8e99', { roughness: .75 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#1d1624', { roughness: .1 });
  // 小巧多面體岩石棲點（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.38, .54, .34, 8), rock, [0, .17, 0], [0, 0, 0], [1, 1, 1], { flatShading: true }));
  // 雙腿與爪
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .055, .2, 12), beak, [s * .16, .46, .02]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), beak, [s * .16, .36, .08], [0, 0, 0], [1, .6, 1.3]));
  });
  // 飽滿胸身與驕傲長冠頭
  g.add(mk(T, capsule(T, .28, .36, 18), body, [0, .92, .06], [28 * D, 0, 0], [1, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.22, 22, 16), mat(T, '#e6ccff', { roughness: .5 }), [0, .9, .24], [0, 0, 0], [.9, 1.05, .6]));
  g.add(mk(T, new T.SphereGeometry(.24, 24, 18), body, [0, 1.34, .24]));
  g.add(mk(T, new T.ConeGeometry(.14, .64, 16), body, [0, 1.54, -.14], [-68 * D, 0, 0], [.75, 1, 1]));
  g.add(mk(T, new T.ConeGeometry(.12, .74, 16), beak, [0, 1.28, .72], [94 * D, 0, 0], [.9, 1, .85]));
  // 寬大展翅雙翼（清晰翼骨 + 大片弧形翼膜 + 翼爪）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeW, [s * .16, 1.4, .38]));
    g.add(mk(T, new T.SphereGeometry(.04, 14, 12), eyeB, [s * .18, 1.4, .42]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), eyeW, [s * .185, 1.42, .45]));
    // 翼骨主幹
    g.add(mk(T, tube(T, [[s * .22, 1.08, .08], [s * .82, 1.36, .12], [s * 1.62, 1.18, -.06]], .055, 16, 10, false), body));
    // 翼爪
    g.add(mk(T, new T.ConeGeometry(.045, .16, 12), beak, [s * .84, 1.46, .2], [45 * D, 0, -s * 20 * D]));
    // 雙段大片立體翼膜（內翼 + 外翼）
    const sh = new T.Shape();
    sh.moveTo(0, 0); sh.lineTo(.64, .3); sh.lineTo(1.44, .1); sh.lineTo(.92, -.34); sh.lineTo(.36, -.22); sh.closePath();
    const wingGeo = new T.ExtrudeGeometry(sh, { depth: .04, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2 });
    g.add(mk(T, wingGeo, wing, [s * .2, 1.06, .04], [0, s < 0 ? 180 * D : 0, 0]));
  });
  return g;
});

// 4. 青蛙
W3D.add('frog', '青蛙', '動物', T => {
  const g = new T.Group();
  const green = mat(T, '#59c944', { roughness: .42 });
  const darkG = mat(T, '#399e2d', { roughness: .45 });
  const belly = mat(T, '#ebfab8', { roughness: .5 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  const eyeB = mat(T, '#182216', { roughness: .1 });
  const blush = mat(T, '#ff8e9e', { roughness: .5 });
  // 飽滿青蛙身體直接坐於 y=0（移除醜綠盤）
  g.add(mk(T, new T.SphereGeometry(.58, 28, 22), green, [0, .44, -.04], [18 * D, 0, 0], [1.14, .82, 1.12]));
  g.add(mk(T, new T.SphereGeometry(.46, 24, 18), belly, [0, .38, .2], [0, 0, 0], [1.02, .72, .84]));
  // 微笑大嘴與背上斑點
  g.add(mk(T, tube(T, [[-.32, .48, .54], [0, .38, .64], [.32, .48, .54]], .022, 16, 8, false), darkG));
  [[0, .82, -.24], [-.22, .74, -.36], [.22, .74, -.36]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 14, 10), darkG, [x, y, z], [0, 0, 0], [1, .4, 1]));
  });
  // 折疊後腿、蹼足、前腳與大凸眼
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.28, 22, 16), green, [s * .52, .28, -.22], [0, 0, 0], [.76, .92, 1.24]));
    g.add(mk(T, capsule(T, .08, .26, 12), green, [s * .56, .08, -.02], [90 * D, s * 22 * D, 0], [1.2, 1, .65]));
    g.add(mk(T, capsule(T, .08, .28, 12), green, [s * .34, .22, .38], [-22 * D, 0, -s * 8 * D]));
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), green, [s * .36, .065, .48], [0, 0, 0], [1.15, .58, 1.25]));
    // 大圓眼
    g.add(mk(T, new T.SphereGeometry(.2, 22, 18), green, [s * .28, .88, .3]));
    g.add(mk(T, new T.SphereGeometry(.14, 20, 16), eyeW, [s * .28, .9, .42]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), eyeB, [s * .28, .9, .5]));
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), eyeW, [s * .25, .935, .565]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 10), blush, [s * .4, .62, .46], [0, 0, 0], [1.1, .65, .45]));
  });
  return g;
});

// 5. 狐狸
W3D.add('fox', '狐狸', '動物', T => {
  const g = new T.Group();
  const orange = mat(T, '#f06e2e', { roughness: .75 });
  const white = mat(T, '#fff9f0', { roughness: .78 });
  const dark = mat(T, '#2b201c', { roughness: .65 });
  const eyeW = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤膠囊身體與蓬鬆白胸
  g.add(mk(T, capsule(T, .36, .58, 20), orange, [0, .64, -.06], [90 * D, 0, 0], [.95, 1, .94]));
  g.add(mk(T, new T.SphereGeometry(.32, 22, 16), white, [0, .62, .38], [0, 0, 0], [.94, 1.02, .78]));
  // 四隻深色膠囊細腿
  [[-.21, .3], [.21, .3], [-.21, -.4], [.21, -.4]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .085, .2, 14), orange, [x, .38, z]));
    g.add(mk(T, capsule(T, .078, .18, 14), dark, [x, .16, z]));
  });
  // 圓潤三角臉、白腮、黑鼻、大尖耳與有神眼
  g.add(mk(T, new T.SphereGeometry(.4, 26, 20), orange, [0, 1.12, .54], [0, 0, 0], [1.12, .92, 1.02]));
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), white, [0, 1.04, .92], [0, 0, 0], [1.05, .8, 1.18]));
  g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [0, 1.08, 1.14], [0, 0, 0], [1.15, .85, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14), white, [s * .24, 1.02, .72], [0, 0, 0], [1, .72, .85]));
    g.add(mk(T, new T.ConeGeometry(.17, .4, 18), orange, [s * .25, 1.52, .52], [4 * D, 0, -s * 16 * D], [1, 1, .65]));
    g.add(mk(T, new T.ConeGeometry(.095, .24, 14), dark, [s * .25, 1.6, .54], [4 * D, 0, -s * 16 * D], [.95, 1, .5]));
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), eyeW, [s * .17, 1.18, .86]));
    g.add(mk(T, new T.SphereGeometry(.052, 16, 12), dark, [s * .17, 1.18, .91]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), eyeW, [s * .15, 1.205, .95]));
  });
  // 蓬鬆流線大尾巴與白尾尖
  g.add(mk(T, new T.SphereGeometry(.28, 22, 18), orange, [0, .74, -.92], [22 * D, 0, 0], [.92, .88, 1.78]));
  g.add(mk(T, new T.ConeGeometry(.24, .46, 20), white, [0, .92, -1.42], [-68 * D, 0, 0]));
  return g;
});

// 6. 校車
W3D.add('school_bus', '校車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffb81c', { roughness: .38 });
  const roofC = mat(T, '#ffe082', { roughness: .42 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角主車身與車頭引擎蓋
  g.add(mk(T, rbox(T, 1.32, 1.04, 2.28, .12, 4), yellow, [0, .86, -.2]));
  g.add(mk(T, rbox(T, 1.16, .58, .76, .1, 4), yellow, [0, .63, 1.22]));
  g.add(mk(T, rbox(T, 1.36, .1, 2.26, .03, 3), dark, [0, .62, -.2]));
  g.add(mk(T, rbox(T, 1.14, .1, 2.08, .04, 3), roofC, [0, 1.4, -.2]));
  // 前後金屬保險桿與水箱罩
  g.add(mk(T, rbox(T, 1.34, .14, .14, .04, 3), metal, [0, .36, 1.62]));
  g.add(mk(T, rbox(T, 1.34, .14, .14, .04, 3), metal, [0, .36, -1.36]));
  g.add(mk(T, rbox(T, .72, .3, .06, .02, 3), dark, [0, .62, 1.6]));
  // 前擋風玻璃與外框、警示燈、後照鏡
  g.add(mk(T, rbox(T, 1.14, .44, .06, .02, 3), dark, [0, 1.12, .94]));
  g.add(mk(T, rbox(T, 1.06, .36, .07, .02, 3), glass, [0, 1.12, .95]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.075, 16, 12), mat(T, '#ef5350', { emissive: '#e53935', emissiveIntensity: .6 }), [s * .42, 1.42, .88]));
    g.add(mk(T, new T.CylinderGeometry(.09, .09, .06, 20), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .45, .64, 1.6], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.07, .07, .06, 16), mat(T, '#ef5350', { emissive: '#d32f2f', emissiveIntensity: .4 }), [s * .46, .58, -1.34], [90 * D, 0, 0]));
    g.add(mk(T, rbox(T, .08, .18, .08, .02, 2), dark, [s * .72, 1.06, .92]));
  });
  // 兩側帶框車窗（每邊 4 扇）
  [-.88, -.36, .16, .66].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .42, .42, .02, 2), dark, [s * .66, 1.08, z]));
      g.add(mk(T, rbox(T, .06, .34, .34, .02, 2), glass, [s * .665, 1.08, z]));
    });
  });
  // 四個車輪（輪胎 + 金屬輪框 + 輪轂蓋，貼地 y=0）
  [[-.66, 1.08], [.66, 1.08], [-.66, -.82], [.66, -.82]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.32, .32, .2, 24), tire, [x, .32, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.17, .17, .22, 20), metal, [x, .32, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.07, .07, .24, 16), dark, [x, .32, z], [0, 0, 90 * D]));
  });
  return g;
});

// 7. 腳踏車
W3D.add('bicycle', '腳踏車', '交通工具', T => {
  const g = new T.Group();
  const frame = mat(T, '#ef5350', { roughness: .32, metalness: .2 });
  const tire = mat(T, '#263238', { roughness: .78 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .22 });
  const seat = mat(T, '#5c3d2e', { roughness: .6 });
  const basket = mat(T, '#d9a466', { roughness: .7 });
  // 前後輪（輪胎 + 金屬圈 + 輻條 + 輪軸，貼地 y=0）
  [.78, -.78].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.42, .06, 14, 28), tire, [0, .48, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.TorusGeometry(.37, .02, 10, 24), metal, [0, .48, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.065, .065, .14, 18), metal, [0, .48, z], [0, 0, 90 * D]));
    for (let i = 0; i < 6; i++) {
      g.add(mk(T, new T.CylinderGeometry(.01, .01, .72, 8), metal, [0, .48, z], [i * 30 * D, 0, 0]));
    }
  });
  // 圓管車架
  g.add(mk(T, capsule(T, .034, .82, 12), frame, [0, .8, .04], [78 * D, 0, 0]));
  g.add(mk(T, capsule(T, .034, .78, 12), frame, [0, .64, -.24], [-18 * D, 0, 0]));
  g.add(mk(T, capsule(T, .034, .78, 12), frame, [0, .6, .18], [46 * D, 0, 0]));
  g.add(mk(T, capsule(T, .03, .72, 12), frame, [0, .48, -.42], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .036, .82, 12), frame, [0, .86, .66], [-18 * D, 0, 0]));
  // 車把、握把、鈴鐺與前車頭燈
  g.add(mk(T, tube(T, [[-.34, 1.26, .48], [-.18, 1.3, .54], [.18, 1.3, .54], [.34, 1.26, .48]], .028, 18, 10, false), metal));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .042, .12, 12), seat, [s * .32, 1.26, .48], [0, s * 15 * D, 90 * D]));
  });
  g.add(mk(T, new T.SphereGeometry(.055, 16, 12), mat(T, '#ffca28', { metalness: .6, roughness: .25 }), [.16, 1.36, .54]));
  // 編織菜籃、座墊、齒輪盤與踏板
  g.add(mk(T, rbox(T, .42, .28, .3, .05, 3), basket, [0, 1.06, .84]));
  g.add(mk(T, rbox(T, .22, .1, .36, .04, 3), seat, [0, 1.1, -.38]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .05, 20), metal, [0, .46, -.12], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .12, .04, .09, .01, 2), tire, [.18, .36, -.12]));
  g.add(mk(T, rbox(T, .12, .04, .09, .01, 2), tire, [-.18, .56, -.12]));
  return g;
});

// 8. 飛機
W3D.add('airplane', '飛機', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#f7f9fc', { roughness: .32 });
  const blue = mat(T, '#1e88e5', { roughness: .35 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const glass = mat(T, '#2c3e50', { roughness: .1, metalness: .35 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 三組起落架（貼地 y=0）
  [[0, .92], [-.44, -.1], [.44, -.1]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .032, .28, 10), metal, [x, .26, z]));
    g.add(mk(T, new T.CylinderGeometry(.12, .12, .09, 20), tire, [x, .12, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .1, 16), metal, [x, .12, z], [0, 0, 90 * D]));
  });
  // 流線膠囊機身與機尾錐
  g.add(mk(T, capsule(T, .36, 1.68, 22), white, [0, .74, .12], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.34, .88, 24), white, [0, .74, -1.24], [-90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .74, .1, 1.9, .04, 3), blue, [0, .72, .06]));
  // 駕駛艙擋風玻璃與 10 扇乘客圓窗
  g.add(mk(T, rbox(T, .44, .18, .26, .06, 3), glass, [0, .86, 1.06], [22 * D, 0, 0]));
  [-.52, -.24, .04, .32, .6].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.062, .062, .06, 16), glass, [s * .355, .8, z], [0, 0, 90 * D]));
    });
  });
  // 圓角主翼、翼尖小翼與雙噴射引擎
  g.add(mk(T, rbox(T, 2.86, .09, .62, .04, 3), white, [0, .68, .08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .08, .3, .28, .03, 3), red, [s * 1.44, .8, .04], [0, 0, -s * 20 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .13, .46, 20), blue, [s * .76, .52, .18], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.14, .022, 10, 20), metal, [s * .76, .52, .41]));
  });
  // 垂直尾翼與水平尾翼
  g.add(mk(T, rbox(T, .09, .74, .48, .04, 3), red, [0, 1.18, -1.24], [-20 * D, 0, 0]));
  g.add(mk(T, rbox(T, 1.12, .07, .36, .03, 3), white, [0, .82, -1.28]));
  return g;
});

// 9. 直升機
W3D.add('helicopter', '直升機', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const glass = mat(T, '#9ee4ff', { roughness: .08, metalness: .2 });
  const dark = mat(T, '#263238', { roughness: .48 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  // 彎頭起落撬（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .48, .048, -.68], [s * .48, .048, .86], [s * .48, .18, 1.04]], .048, 18, 10, false), dark));
    g.add(mk(T, capsule(T, .035, .36, 10), metal, [s * .44, .24, .44], [0, 0, s * 18 * D]));
    g.add(mk(T, capsule(T, .035, .36, 10), metal, [s * .44, .24, -.22], [0, 0, s * 18 * D]));
  });
  // 圓潤水滴機艙、透明駕駛罩與彩帶
  g.add(mk(T, new T.SphereGeometry(.62, 28, 22), red, [0, .84, .14], [0, 0, 0], [.92, .88, 1.38]));
  g.add(mk(T, new T.SphereGeometry(.53, 24, 18), glass, [0, .92, .52], [0, 0, 0], [.94, .82, .94]));
  g.add(mk(T, rbox(T, 1.16, .14, .92, .05, 3), yellow, [0, .72, .08]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .34, .34, .02, 2), glass, [s * .56, .92, -.02]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [s * .28, .66, .92]));
  });
  // 流線尾桁、垂直尾翼與尾旋翼
  g.add(mk(T, new T.CylinderGeometry(.1, .2, 1.48, 20), red, [0, .92, -1.16], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .09, .58, .3, .04, 3), yellow, [0, 1.1, -1.82], [-18 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.06, .06, .16, 16), metal, [.08, 1.12, -1.84], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .04, .54, .08, .02, 2), dark, [.14, 1.12, -1.84]));
  g.add(mk(T, rbox(T, .04, .08, .54, .02, 2), dark, [.14, 1.12, -1.84]));
  // 旋翼主軸與四片大槳葉
  g.add(mk(T, new T.CylinderGeometry(.1, .14, .34, 20), dark, [0, 1.52, .12]));
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), yellow, [0, 1.72, .12]));
  g.add(mk(T, rbox(T, 2.8, .04, .14, .02, 2), dark, [0, 1.7, .12]));
  g.add(mk(T, rbox(T, .14, .04, 2.8, .02, 2), dark, [0, 1.7, .12]));
  return g;
});

// 10. 帆船
W3D.add('sailboat', '帆船', '交通工具', T => {
  const g = new T.Group();
  const hull = mat(T, '#ffffff', { roughness: .35 });
  const blue = mat(T, '#1e88e5', { roughness: .38 });
  const wood = mat(T, '#b57845', { roughness: .6 });
  const sail = mat(T, '#fffdf2', { roughness: .75 });
  const coral = mat(T, '#ff7043', { roughness: .7 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  // 圓潤流線船身直接平穩立於 y=0（移除大藍盤）
  const sh = new T.Shape();
  sh.moveTo(0, 1.24); sh.quadraticCurveTo(.58, .56, .52, -.92);
  sh.lineTo(-.52, -.92); sh.quadraticCurveTo(-.58, .56, 0, 1.24);
  const hullGeo = new T.ExtrudeGeometry(sh, { depth: .44, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 });
  g.add(mk(T, hullGeo, hull, [0, .5, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }), blue, [0, .38, 0], [90 * D, 0, 0], [1.03, 1.02, 1]));
  g.add(mk(T, new T.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: false }), wood, [0, .55, 0], [90 * D, 0, 0], [.92, .94, 1]));
  // 圓角船艙、舷窗與船尾舵輪
  g.add(mk(T, rbox(T, .6, .34, .74, .08, 3), hull, [0, .72, -.34]));
  g.add(mk(T, rbox(T, .54, .06, .68, .02, 2), blue, [0, .9, -.34]));
  [-.48, -.18].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.085, .085, .06, 18), metal, [s * .3, .74, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.06, .06, .07, 16), mat(T, '#9ee4ff', { roughness: .1 }), [s * .305, .74, z], [0, 0, 90 * D]));
    });
  });
  // 桅杆、橫桁與金屬護欄
  g.add(mk(T, capsule(T, .042, 2.02, 14), wood, [0, 1.56, .16]));
  g.add(mk(T, capsule(T, .028, 1.08, 12), wood, [0, .96, -.4], [90 * D, 0, 0]));
  // 微鼓飽滿主帆與珊瑚紅前帆
  const s1 = new T.Shape();
  s1.moveTo(0, 0); s1.quadraticCurveTo(.58, .08, 1.06, 0); s1.quadraticCurveTo(.45, .86, 0, 1.54); s1.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s1, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 }), sail, [-.02, .98, .12], [0, 90 * D, 0]));
  const s2 = new T.Shape();
  s2.moveTo(0, 0); s2.lineTo(.84, 0); s2.quadraticCurveTo(.32, .68, 0, 1.3); s2.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 }), coral, [-.02, .92, 1.02], [0, -90 * D, 0]));
  // 救生圈與頂旗
  g.add(mk(T, new T.TorusGeometry(.11, .038, 10, 18), mat(T, '#ef5350', { roughness: .45 }), [.34, .74, -.52], [0, 90 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.09, .3, 12), mat(T, '#e53935', { roughness: .5 }), [0, 2.56, -.02], [-90 * D, 0, 0]));
  return g;
});

// 11. 潛水艇
W3D.add('submarine', '潛水艇', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const orange = mat(T, '#f57c00', { roughness: .38 });
  const glass = mat(T, '#9eeeff', { roughness: .08, metalness: .2 });
  const metal = mat(T, '#546e7a', { metalness: .68, roughness: .28 });
  // 小巧雙托架（貼地 y=0）
  [-.36, .36].forEach(z => {
    g.add(mk(T, rbox(T, .54, .18, .12, .03, 2), metal, [0, .09, z]));
  });
  // 流線膠囊艇身與尾錐
  g.add(mk(T, capsule(T, .48, 1.24, 24), yellow, [0, .64, .1], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.46, .74, 24), yellow, [0, .64, -.98], [-90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.485, .035, 12, 28), orange, [0, .64, .42]));
  g.add(mk(T, new T.TorusGeometry(.485, .035, 12, 28), orange, [0, .64, -.26]));
  // 前方大觀景圓窗與 6 扇金屬框舷窗
  g.add(mk(T, new T.SphereGeometry(.32, 24, 18), glass, [0, .66, .98]));
  g.add(mk(T, new T.TorusGeometry(.31, .04, 12, 24), orange, [0, .66, 1.02]));
  [-.26, .08, .42].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.125, .125, .07, 20), metal, [s * .46, .68, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.088, .088, .09, 18), glass, [s * .47, .68, z], [0, 0, 90 * D]));
    });
  });
  // 圓潤指揮塔、潛望鏡與頭燈
  g.add(mk(T, capsule(T, .24, .32, 18), orange, [0, 1.22, .12]));
  g.add(mk(T, tube(T, [[0, 1.46, .12], [0, 1.84, .12], [0, 1.88, .3]], .048, 16, 10, false), metal));
  g.add(mk(T, new T.CylinderGeometry(.065, .065, .08, 16), glass, [0, 1.88, .32], [90 * D, 0, 0]));
  // 尾翼與四葉金屬螺旋槳
  g.add(mk(T, rbox(T, .9, .08, .28, .03, 2), orange, [0, .64, -1.08]));
  g.add(mk(T, rbox(T, .08, .8, .28, .03, 2), orange, [0, .64, -1.08]));
  g.add(mk(T, new T.SphereGeometry(.1, 16, 12), metal, [0, .64, -1.36]));
  for (let i = 0; i < 4; i++) {
    g.add(mk(T, rbox(T, .26, .1, .04, .02, 2), mat(T, '#ffd54f', { metalness: .7, roughness: .25 }), [Math.cos(i * 90 * D) * .18, .64 + Math.sin(i * 90 * D) * .18, -1.38], [0, 0, i * 90 * D]));
  }
  return g;
});

// 12. 火車頭
W3D.add('locomotive', '火車頭', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#d93636', { roughness: .38 });
  const black = mat(T, '#263238', { roughness: .45 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .24 });
  // 圓角底盤與排障器
  g.add(mk(T, rbox(T, 1.14, .22, 2.38, .05, 3), red, [0, .42, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .48, 4), black, [0, .26, 1.34], [90 * D, 45 * D, 0], [1, 1, .55]));
  // 圓潤鍋爐、金色環飾與亮眼大頭燈
  g.add(mk(T, new T.CylinderGeometry(.44, .44, 1.48, 28), black, [0, .94, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.44, 24, 16, 0, Math.PI * 2, 0, Math.PI * .5), black, [0, .94, 1.08], [90 * D, 0, 0], [1, .35, 1]));
  [.06, .52, .98].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.445, .025, 10, 26), gold, [0, .94, z]));
  });
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), gold, [0, 1.12, 1.18], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .14, 18), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .7 }), [0, 1.12, 1.19], [90 * D, 0, 0]));
  // 喇叭煙囪、蒸氣圓頂與白煙球
  g.add(mk(T, lathe(T, [[.11, 0], [.13, .38], [.21, .56], [.19, .62], [.1, .62]], 24), black, [0, 1.3, .76]));
  g.add(mk(T, new T.TorusGeometry(.2, .025, 10, 22), gold, [0, 1.88, .76], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.2, 20, 16), gold, [0, 1.4, .2]));
  g.add(mk(T, new T.SphereGeometry(.16, 16, 12), mat(T, '#ffffff', { roughness: .85 }), [0, 2.08, .72]));
  g.add(mk(T, new T.SphereGeometry(.12, 14, 12), mat(T, '#ffffff', { roughness: .85 }), [.08, 2.26, .58]));
  // 圓角駕駛室、屋頂與雙側車窗
  g.add(mk(T, rbox(T, 1.16, 1.06, .88, .08, 3), red, [0, 1.04, -.74]));
  g.add(mk(T, rbox(T, 1.3, .12, 1.06, .04, 3), black, [0, 1.6, -.74]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .46, .5, .02, 2), gold, [s * .585, 1.18, -.74]));
    g.add(mk(T, rbox(T, .06, .38, .42, .02, 2), glass, [s * .59, 1.18, -.74]));
    g.add(mk(T, rbox(T, .05, .07, 1.64, .02, 2), metal, [s * .66, .28, -.08]));
  });
  // 六個車輪（貼地 y=0）
  [-.82, -.08, .66].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.28, .28, .14, 24), red, [s * .58, .28, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.TorusGeometry(.27, .028, 10, 24), metal, [s * .58, .28, z], [0, 90 * D, 0]));
      g.add(mk(T, new T.CylinderGeometry(.11, .11, .16, 18), gold, [s * .58, .28, z], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 13. 消防車
W3D.add('fire_truck', '消防車', '交通工具', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .35 });
  const white = mat(T, '#f8f9fa', { roughness: .42 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角主車身與白彩帶
  g.add(mk(T, rbox(T, 1.28, .98, 2.48, .12, 4), red, [0, .82, 0]));
  g.add(mk(T, rbox(T, 1.31, .14, 2.46, .03, 3), white, [0, .72, 0]));
  // 前擋風玻璃、金屬保險桿、頭燈、尾燈與捲門
  g.add(mk(T, rbox(T, 1.08, .44, .06, .02, 3), dark, [0, 1.06, 1.24]));
  g.add(mk(T, rbox(T, 1.0, .36, .07, .02, 3), glass, [0, 1.06, 1.25]));
  g.add(mk(T, rbox(T, 1.34, .16, .16, .04, 3), metal, [0, .38, 1.26]));
  g.add(mk(T, rbox(T, .64, .22, .06, .02, 2), metal, [0, .58, 1.25]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .14, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .45, .58, 1.25]));
    g.add(mk(T, rbox(T, .22, .12, .06, .02, 2), mat(T, '#ff5252', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .45, .56, -1.25]));
    g.add(mk(T, rbox(T, .05, .4, .5, .02, 2), dark, [s * .645, 1.04, .82]));
    g.add(mk(T, rbox(T, .06, .32, .42, .02, 2), glass, [s * .65, 1.04, .82]));
    g.add(mk(T, rbox(T, .06, .52, 1.24, .03, 2), metal, [s * .645, .78, -.42]));
    g.add(mk(T, rbox(T, .08, .16, .08, .02, 2), dark, [s * .7, 1.04, 1.12]));
  });
  // 車頂警示燈組
  g.add(mk(T, rbox(T, .72, .14, .22, .05, 3), mat(T, '#2979ff', { emissive: '#2979ff', emissiveIntensity: .6 }), [0, 1.36, .92]));
  // 車頂旋轉盤與精緻雲梯
  g.add(mk(T, new T.CylinderGeometry(.28, .32, .16, 20), metal, [0, 1.38, -.78]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .07, .09, 1.88, .02, 2), white, [s * .22, 1.66, -.12], [-18 * D, 0, 0]));
  });
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, capsule(T, .024, .4, 10), metal, [0, 1.42 + i * .1, -.84 + i * .29], [0, 0, 90 * D]));
  }
  // 四個車輪（貼地 y=0）
  [[-.65, .84], [.65, .84], [-.65, -.78], [.65, -.78]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 24), tire, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.16, .16, .22, 20), metal, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .24, 16), red, [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 14. 救護車
W3D.add('ambulance', '救護車', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#fafbfc', { roughness: .35 });
  const red = mat(T, '#e53935', { roughness: .38 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 圓角醫療車廂與車頭
  g.add(mk(T, rbox(T, 1.26, 1.02, 1.68, .12, 4), white, [0, .84, -.32]));
  g.add(mk(T, rbox(T, 1.2, .78, .82, .12, 4), white, [0, .72, .86]));
  g.add(mk(T, rbox(T, 1.29, .12, 2.36, .03, 3), red, [0, .58, .02]));
  // 保險桿與前擋風玻璃
  g.add(mk(T, rbox(T, 1.26, .14, .14, .04, 3), dark, [0, .36, 1.28]));
  g.add(mk(T, rbox(T, 1.06, .4, .06, .02, 3), dark, [0, .96, 1.12], [-22 * D, 0, 0]));
  g.add(mk(T, rbox(T, .98, .32, .07, .02, 3), glass, [0, .96, 1.13], [-22 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .42, .56, 1.27]));
    g.add(mk(T, rbox(T, .05, .32, .44, .02, 2), glass, [s * .61, .92, .8]));
    g.add(mk(T, rbox(T, .06, .42, .14, .02, 2), red, [s * .64, .98, -.32]));
    g.add(mk(T, rbox(T, .06, .14, .42, .02, 2), red, [s * .64, .98, -.32]));
    g.add(mk(T, rbox(T, .08, .15, .07, .02, 2), dark, [s * .66, .92, 1.05]));
  });
  // 車頂紅十字與警示燈
  g.add(mk(T, rbox(T, .42, .05, .14, .02, 2), red, [0, 1.36, -.32]));
  g.add(mk(T, rbox(T, .14, .05, .42, .02, 2), red, [0, 1.36, -.32]));
  g.add(mk(T, rbox(T, .66, .14, .2, .05, 3), mat(T, '#e53935', { emissive: '#e53935', emissiveIntensity: .6 }), [0, 1.4, .38]));
  // 四個車輪（貼地 y=0）
  [[-.63, .78], [.63, .78], [-.63, -.72], [.63, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 24), tire, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .2, 20), metal, [x, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .22, 16), dark, [x, .28, z], [0, 0, 90 * D]));
  });
  return g;
});

// 15. 警車
W3D.add('police_car', '警車', '交通工具', T => {
  const g = new T.Group();
  const black = mat(T, '#212529', { roughness: .35 });
  const white = mat(T, '#f8f9fa', { roughness: .35 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#1b1d20', { roughness: .75 });
  // 圓角黑白雙色轎車身與車頂
  g.add(mk(T, rbox(T, 1.24, .48, 2.26, .1, 4), black, [0, .5, 0]));
  g.add(mk(T, rbox(T, 1.27, .46, 1.02, .08, 3), white, [0, .51, -.02]));
  g.add(mk(T, rbox(T, 1.08, .44, 1.16, .1, 4), white, [0, .92, -.06]));
  // 保險桿與水箱罩
  g.add(mk(T, rbox(T, 1.28, .14, .14, .04, 3), metal, [0, .34, 1.12]));
  g.add(mk(T, rbox(T, .54, .18, .06, .02, 2), metal, [0, .52, 1.14]));
  // 擋風玻璃與兩側車窗、頭尾燈、後照鏡
  g.add(mk(T, rbox(T, .96, .34, .06, .02, 2), glass, [0, .92, .52], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, .96, .34, .06, .02, 2), glass, [0, .92, -.64], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .3, .92, .02, 2), glass, [s * .545, .92, -.06]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .43, .54, 1.13]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#ef5350', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .43, .54, -1.13]));
    g.add(mk(T, rbox(T, .08, .1, .08, .02, 2), black, [s * .64, .78, .38]));
    g.add(mk(T, new T.OctahedronGeometry(.08, 0), mat(T, '#ffd54f', { metalness: .7, roughness: .22 }), [s * .645, .52, .02], [0, 0, 0], [.25, 1, 1]));
  });
  // 車頂紅藍閃亮警燈
  g.add(mk(T, rbox(T, .34, .14, .18, .05, 3), mat(T, '#e53935', { emissive: '#e53935', emissiveIntensity: .65 }), [-.18, 1.2, -.04]));
  g.add(mk(T, rbox(T, .34, .14, .18, .05, 3), mat(T, '#2979ff', { emissive: '#2979ff', emissiveIntensity: .65 }), [.18, 1.2, -.04]));
  // 四個車輪（貼地 y=0）
  [[-.62, .72], [.62, .72], [-.62, -.72], [.62, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 24), tire, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 20), metal, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.055, .055, .22, 16), black, [x, .26, z], [0, 0, 90 * D]));
  });
  return g;
});

// 16. 機車
W3D.add('scooter', '機車', '交通工具', T => {
  const g = new T.Group();
  const mint = mat(T, '#26c6da', { roughness: .32 });
  const dark = mat(T, '#263238', { roughness: .55 });
  const metal = mat(T, '#dce4e8', { metalness: .72, roughness: .22 });
  const seat = mat(T, '#4e342e', { roughness: .65 });
  // 前後輪（貼地 y=0）
  [.68, -.68].forEach(z => {
    g.add(mk(T, new T.CylinderGeometry(.28, .28, .18, 24), dark, [0, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .2, 20), metal, [0, .28, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .22, 16), dark, [0, .28, z], [0, 0, 90 * D]));
  });
  // 圓潤速克達車身、踏板、座墊與前擋泥板
  g.add(mk(T, rbox(T, .44, .12, .76, .04, 3), dark, [0, .32, .06]));
  g.add(mk(T, rbox(T, .52, .44, .84, .12, 4), mint, [0, .58, -.52]));
  g.add(mk(T, rbox(T, .44, .14, .76, .06, 3), seat, [0, .86, -.48]));
  g.add(mk(T, new T.TorusGeometry(.28, .06, 10, 18, Math.PI * .7), mint, [0, .32, .68], [0, 90 * D, 0]));
  // 前斜板、龍頭與圓大燈
  g.add(mk(T, rbox(T, .46, .74, .22, .08, 3), mint, [0, .74, .54], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .22, .26, .08, 3), mint, [0, 1.18, .44]));
  g.add(mk(T, new T.CylinderGeometry(.11, .11, .08, 20), metal, [0, 1.18, .56], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .09, 18), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [0, 1.18, .58], [90 * D, 0, 0]));
  // 雙把手、後照鏡、金屬扶手與排氣管
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .038, .18, 12), dark, [s * .36, 1.18, .44], [0, 0, 90 * D]));
    g.add(mk(T, capsule(T, .016, .2, 8), metal, [s * .26, 1.36, .44]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .04, 18), metal, [s * .28, 1.48, .44], [90 * D, 0, 0]));
  });
  g.add(mk(T, new T.TorusGeometry(.22, .03, 10, 18, Math.PI), metal, [0, .86, -.86], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .062, .52, 14), dark, [.3, .32, -.66], [82 * D, 0, 0]));
  g.add(mk(T, rbox(T, .26, .12, .06, .03, 2), mat(T, '#e53935', { emissive: '#d50000', emissiveIntensity: .4 }), [0, .68, -.94]));
  return g;
});

// 17. 捷運列車
W3D.add('mrt_train', '捷運列車', '交通工具', T => {
  const g = new T.Group();
  const white = mat(T, '#f5f8fb', { roughness: .32 });
  const blue = mat(T, '#0277bd', { roughness: .35 });
  const dark = mat(T, '#263238', { roughness: .48 });
  const glass = mat(T, '#7ce0ff', { roughness: .08, metalness: .2 });
  const metal = mat(T, '#cfd8dc', { metalness: .65, roughness: .25 });
  // 精簡低調軌道（貼地 y=0）
  [-.46, .46].forEach(x => {
    g.add(mk(T, rbox(T, .07, .08, 2.9, .02, 2), metal, [x, .04, 0]));
  });
  [-1.1, -.55, 0, .55, 1.1].forEach(z => {
    g.add(mk(T, rbox(T, 1.24, .05, .14, .01, 2), mat(T, '#78909c', { roughness: .6 }), [0, .025, z]));
  });
  // 車體底盤、圓角流線車廂與台北捷運藍帶
  g.add(mk(T, rbox(T, 1.18, .22, 2.74, .05, 3), dark, [0, .2, 0]));
  g.add(mk(T, rbox(T, 1.28, 1.08, 2.72, .16, 4), white, [0, .86, 0]));
  g.add(mk(T, rbox(T, 1.31, .2, 2.68, .04, 3), blue, [0, .54, 0]));
  // 車頭大黑框擋風玻璃、路線顯示與頭燈
  g.add(mk(T, rbox(T, 1.08, .54, .08, .06, 3), dark, [0, .98, 1.34]));
  g.add(mk(T, rbox(T, .96, .38, .09, .04, 3), glass, [0, .96, 1.35]));
  g.add(mk(T, rbox(T, .48, .08, .09, .02, 2), mat(T, '#ffca28', { emissive: '#ffb300', emissiveIntensity: .6 }), [0, 1.18, 1.35]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .11, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [s * .38, .48, 1.35]));
  });
  // 車頂圓角空調組
  g.add(mk(T, rbox(T, .76, .16, 1.64, .06, 3), metal, [0, 1.46, -.04]));
  // 兩側 4 扇帶框車窗
  [-.92, -.32, .28, .88].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .44, .44, .03, 2), dark, [s * .64, .98, z]));
      g.add(mk(T, rbox(T, .06, .36, .36, .03, 2), glass, [s * .645, .98, z]));
    });
  });
  return g;
});

// 18. 挖土機
W3D.add('excavator', '挖土機', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffb81c', { roughness: .38 });
  const dark = mat(T, '#263238', { roughness: .55 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#90a4ae', { metalness: .72, roughness: .25 });
  // 左右圓角履帶與滾輪（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .34, .34, 1.64, .14, 4), dark, [s * .52, .17, -.1]));
    [-.58, 0, .58].forEach(z => {
      g.add(mk(T, new T.CylinderGeometry(.11, .11, .36, 18), metal, [s * .52, .17, z - .1], [0, 0, 90 * D]));
    });
  });
  // 轉盤、圓角車身、排氣管與帶框駕駛艙
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .18, 24), dark, [0, .42, -.1]));
  g.add(mk(T, rbox(T, 1.18, .58, 1.4, .1, 4), yellow, [0, .8, -.22]));
  g.add(mk(T, rbox(T, .66, .74, .82, .08, 3), yellow, [-.22, 1.36, -.02]));
  g.add(mk(T, rbox(T, .54, .52, .84, .04, 3), glass, [-.22, 1.38, .02]));
  g.add(mk(T, rbox(T, .68, .52, .56, .04, 3), glass, [-.22, 1.38, .02]));
  g.add(mk(T, capsule(T, .045, .36, 12), dark, [.32, 1.24, -.72]));
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .12, 16), mat(T, '#ff6f00', { emissive: '#ff6f00', emissiveIntensity: .6 }), [-.22, 1.78, -.02]));
  // 兩段液壓挖臂、銀色油壓桿與圓弧鏟斗
  g.add(mk(T, rbox(T, .2, .24, 1.24, .05, 3), yellow, [.32, 1.32, .56], [-48 * D, 0, 0]));
  g.add(mk(T, capsule(T, .04, .68, 10), metal, [.32, 1.54, .42], [-48 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .24, 18), dark, [.32, 1.78, .96], [0, 0, 90 * D]));
  g.add(mk(T, rbox(T, .16, .2, 1.06, .04, 3), yellow, [.32, 1.36, 1.34], [52 * D, 0, 0]));
  g.add(mk(T, rbox(T, .58, .42, .46, .08, 3), metal, [.32, .74, 1.54], [25 * D, 0, 0]));
  [-.18, -.06, .06, .18].forEach(dx => {
    g.add(mk(T, new T.ConeGeometry(.045, .18, 12), dark, [.32 + dx, .52, 1.36], [-70 * D, 0, 0]));
  });
  return g;
});

// 19. 垃圾車
W3D.add('garbage_truck', '垃圾車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#fdd835', { roughness: .38 });
  const green = mat(T, '#43a047', { roughness: .42 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const metal = mat(T, '#cfd8dc', { metalness: .7, roughness: .22 });
  const tire = mat(T, '#212529', { roughness: .75 });
  // 台灣經典黃色圓角車頭與壓縮車斗
  g.add(mk(T, rbox(T, 1.18, .92, .88, .12, 4), yellow, [0, .8, .88]));
  g.add(mk(T, rbox(T, 1.02, .42, .06, .02, 2), dark, [0, 1.02, 1.32]));
  g.add(mk(T, rbox(T, .94, .34, .07, .02, 2), glass, [0, 1.02, 1.33]));
  g.add(mk(T, rbox(T, 1.24, .14, .14, .04, 3), dark, [0, .38, 1.32]));
  g.add(mk(T, rbox(T, 1.24, 1.12, 1.56, .1, 4), yellow, [0, .9, -.36]));
  g.add(mk(T, rbox(T, 1.28, .26, 1.54, .04, 3), green, [0, .9, -.36]));
  // 後方傾斜壓縮斗與投入口
  g.add(mk(T, rbox(T, 1.18, .92, .52, .1, 3), yellow, [0, .84, -1.28], [14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .96, .34, .12, .03, 2), dark, [0, .58, -1.52]));
  // 警示燈、頭燈、側窗與後照鏡
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .16, 18), mat(T, '#ff6f00', { emissive: '#ff6f00', emissiveIntensity: .6 }), [0, 1.34, .92]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .4, .56, 1.33]));
    g.add(mk(T, rbox(T, .05, .36, .48, .02, 2), glass, [s * .6, 1.02, .88]));
    g.add(mk(T, rbox(T, .08, .16, .07, .02, 2), dark, [s * .66, 1.0, 1.18]));
  });
  // 四個車輪（貼地 y=0）
  [[-.63, .86], [.63, .86], [-.63, -.72], [.63, -.72]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.3, .3, .2, 24), tire, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.15, .15, .22, 20), metal, [x, .3, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .24, 16), dark, [x, .3, z], [0, 0, 90 * D]));
  });
  return g;
});

// 20. 計程車
W3D.add('taxi', '計程車', '交通工具', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const dark = mat(T, '#212529', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const tire = mat(T, '#1c1e21', { roughness: .75 });
  // 圓角黃色轎車身與車頂
  g.add(mk(T, rbox(T, 1.24, .48, 2.22, .12, 4), yellow, [0, .5, 0]));
  g.add(mk(T, rbox(T, 1.06, .44, 1.14, .12, 4), yellow, [0, .92, -.06]));
  // 車頂發光 TAXI 燈箱
  g.add(mk(T, rbox(T, .48, .18, .22, .05, 3), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [0, 1.22, -.04]));
  g.add(mk(T, rbox(T, 1.28, .14, .14, .04, 3), dark, [0, .34, 1.1]));
  g.add(mk(T, rbox(T, .52, .16, .06, .02, 2), dark, [0, .52, 1.12]));
  // 前後擋風玻璃、側窗、頭尾燈與後照鏡
  g.add(mk(T, rbox(T, .94, .34, .06, .02, 2), glass, [0, .92, .5], [-18 * D, 0, 0]));
  g.add(mk(T, rbox(T, .94, .34, .06, .02, 2), glass, [0, .92, -.62], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .3, .88, .02, 2), glass, [s * .535, .92, -.06]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#fff9c4', { emissive: '#ffeb3b', emissiveIntensity: .5 }), [s * .42, .54, 1.11]));
    g.add(mk(T, rbox(T, .22, .12, .06, .03, 2), mat(T, '#ef5350', { emissive: '#d50000', emissiveIntensity: .4 }), [s * .42, .54, -1.11]));
    g.add(mk(T, rbox(T, .08, .1, .08, .02, 2), yellow, [s * .64, .78, .38]));
    g.add(mk(T, rbox(T, .04, .08, 1.2, .01, 2), dark, [s * .625, .48, 0]));
  });
  // 四個車輪（貼地 y=0）
  [[-.62, .7], [.62, .7], [-.62, -.7], [.62, -.7]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.26, .26, .18, 24), tire, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .2, 20), metal, [x, .26, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.CylinderGeometry(.055, .055, .22, 16), dark, [x, .26, z], [0, 0, 90 * D]));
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
  const stone = mat(T, '#efe7da', { roughness: .68 });
  const trim = mat(T, '#d7cbb8', { roughness: .65 });
  const roof = mat(T, '#3f51b5', { roughness: .42 });
  const door = mat(T, '#6d4c41', { roughness: .65 });
  const flag = mat(T, '#ef5350', { roughness: .5 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  const win = mat(T, '#81d4fa', { roughness: .15 });
  // 主堡牆體與中央高塔（貼地 y=0）
  g.add(mk(T, rbox(T, 1.74, 1.18, 1.38, .06, 3), stone, [0, .59, 0]));
  g.add(mk(T, rbox(T, .76, 1.88, .76, .06, 3), stone, [0, .94, -.06]));
  g.add(mk(T, new T.ConeGeometry(.58, .84, 24), roof, [0, 2.28, -.06]));
  g.add(mk(T, new T.TorusGeometry(.52, .04, 10, 24), trim, [0, 1.88, -.06], [90 * D, 0, 0]));
  // 拱門大門、門框與金門環
  g.add(mk(T, rbox(T, .54, .62, .1, .04, 3), trim, [0, .31, .69]));
  g.add(mk(T, rbox(T, .42, .52, .12, .03, 3), door, [0, .26, .71]));
  g.add(mk(T, new T.CylinderGeometry(.21, .21, .12, 20), door, [0, .52, .71], [90 * D, 0, 0]));
  [-.08, .08].forEach(x => {
    g.add(mk(T, new T.TorusGeometry(.035, .012, 8, 14), gold, [x, .34, .78]));
  });
  // 四角圓塔、藍尖頂與塔窗
  [[-.86, .66], [.86, .66], [-.86, -.66], [.86, -.66]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.28, .3, 1.54, 24), stone, [x, .77, z]));
    g.add(mk(T, new T.TorusGeometry(.29, .035, 10, 22), trim, [x, 1.52, z], [90 * D, 0, 0]));
    g.add(mk(T, new T.ConeGeometry(.38, .66, 24), roof, [x, 1.86, z]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 12), gold, [x, 2.2, z]));
    if (z > 0) g.add(mk(T, rbox(T, .14, .24, .06, .03, 2), win, [x, 1.18, z + .28]));
  });
  // 女兒牆垛口
  [-.46, 0, .46].forEach(x => {
    g.add(mk(T, rbox(T, .22, .18, .16, .03, 2), trim, [x, 1.26, .62]));
  });
  // 中央窗、旗杆與飄揚紅旗
  g.add(mk(T, rbox(T, .18, .28, .06, .04, 2), win, [0, 1.54, .34]));
  g.add(mk(T, capsule(T, .022, .44, 10), gold, [0, 2.86, -.06]));
  g.add(mk(T, rbox(T, .34, .18, .03, .01, 2), flag, [.17, 2.98, -.06]));
  return g;
});

// 2. 風車
W3D.add('windmill', '風車', '建築與自然', T => {
  const g = new T.Group();
  const wall = mat(T, '#f8efe2', { roughness: .65 });
  const roof = mat(T, '#cf362d', { roughness: .45 });
  const wood = mat(T, '#8d5d3c', { roughness: .62 });
  const sail = mat(T, '#fff9e6', { roughness: .75 });
  const glass = mat(T, '#a8e6ff', { roughness: .12 });
  // 圓潤塔身直接立於 y=0（移除大綠盤）
  g.add(mk(T, new T.CylinderGeometry(.74, .78, .22, 28), mat(T, '#b0a699', { roughness: .72 }), [0, .11, 0]));
  g.add(mk(T, new T.CylinderGeometry(.46, .72, 1.66, 28), wall, [0, 1.05, 0]));
  g.add(mk(T, new T.TorusGeometry(.49, .045, 12, 24), wood, [0, 1.88, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.58, .66, 26), roof, [0, 2.22, 0]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 12), mat(T, '#ffd24d', { metalness: .7, roughness: .22 }), [0, 2.57, 0]));
  // 拱頂木門與帶框小窗
  g.add(mk(T, rbox(T, .36, .54, .1, .04, 3), wood, [0, .42, .68]));
  g.add(mk(T, new T.SphereGeometry(.035, 12, 10), mat(T, '#ffd24d', { metalness: .7 }), [.1, .42, .74]));
  g.add(mk(T, rbox(T, .28, .3, .08, .03, 2), wood, [0, 1.24, .56]));
  g.add(mk(T, rbox(T, .2, .22, .09, .02, 2), glass, [0, 1.24, .57]));
  // 轉軸與 4 片木格大風車葉片
  g.add(mk(T, new T.CylinderGeometry(.11, .11, .3, 20), wood, [0, 1.76, .58], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), roof, [0, 1.76, .74]));
  for (let i = 0; i < 4; i++) {
    const a = (i * 90 + 25) * D;
    const arm = new T.Group();
    arm.position.set(0, 1.76, .7);
    arm.rotation.z = a;
    arm.add(mk(T, rbox(T, .07, 1.06, .06, .02, 2), wood, [0, .54, 0]));
    arm.add(mk(T, rbox(T, .34, .78, .035, .01, 2), sail, [.18, .66, .02]));
    arm.add(mk(T, rbox(T, .36, .035, .045, .01, 2), wood, [.18, .44, .025]));
    arm.add(mk(T, rbox(T, .36, .035, .045, .01, 2), wood, [.18, .72, .025]));
    arm.add(mk(T, rbox(T, .36, .035, .045, .01, 2), wood, [.18, .98, .025]));
    g.add(arm);
  }
  return g;
});

// 3. 燈塔
W3D.add('lighthouse', '燈塔', '建築與自然', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .4 });
  const white = mat(T, '#fafafa', { roughness: .42 });
  const dark = mat(T, '#37474f', { roughness: .5 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  // 階梯石座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.68, .78, .24, 24), mat(T, '#78909c', { roughness: .7 }), [0, .12, 0]));
  // 紅白相間圓滑塔身（5 層）
  [white, red, white, red, white].forEach((m, i) => {
    g.add(mk(T, new T.CylinderGeometry(.52 - i * .045, .57 - i * .045, .4, 28), m, [0, .44 + i * .4, 0]));
  });
  // 觀景陽台、欄杆支柱與發光玻璃燈室
  g.add(mk(T, new T.CylinderGeometry(.46, .42, .1, 26), dark, [0, 2.26, 0]));
  g.add(mk(T, new T.TorusGeometry(.44, .024, 10, 26), dark, [0, 2.42, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, capsule(T, .016, .14, 8), dark, [Math.cos(a) * .44, 2.34, Math.sin(a) * .44]));
  }
  g.add(mk(T, new T.CylinderGeometry(.28, .28, .44, 24), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .85, roughness: .15 }), [0, 2.52, 0]));
  g.add(mk(T, new T.ConeGeometry(.38, .38, 24), red, [0, 2.92, 0]));
  g.add(mk(T, new T.SphereGeometry(.075, 16, 12), gold, [0, 3.14, 0]));
  // 小門與兩扇圓窗
  g.add(mk(T, rbox(T, .26, .4, .1, .04, 2), dark, [0, .44, .54]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .08, 18), dark, [0, 1.24, .46], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .09, 16), mat(T, '#a8e6ff', { roughness: .1 }), [0, 1.24, .47], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.09, .09, .08, 18), dark, [0, 1.84, .39], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.062, .062, .09, 16), mat(T, '#a8e6ff', { roughness: .1 }), [0, 1.84, .4], [90 * D, 0, 0]));
  return g;
});

// 4. 學校
W3D.add('school', '學校', '建築與自然', T => {
  const g = new T.Group();
  const wall = mat(T, '#ffe2b8', { roughness: .62 });
  const roof = mat(T, '#d94826', { roughness: .48 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const wood = mat(T, '#6d4c41', { roughness: .6 });
  // 圓角主校舍、屋簷與中央鐘樓（貼地 y=0）
  g.add(mk(T, rbox(T, 2.38, 1.18, .92, .06, 3), wall, [0, .59, 0]));
  g.add(mk(T, rbox(T, 2.52, .14, 1.06, .04, 3), roof, [0, 1.24, 0]));
  g.add(mk(T, rbox(T, .78, 1.62, 1.06, .06, 3), wall, [0, .81, .04]));
  g.add(mk(T, new T.ConeGeometry(.62, .56, 4), roof, [0, 1.88, .04], [0, 45 * D, 0]));
  // 鐘樓大時鐘
  g.add(mk(T, new T.CylinderGeometry(.2, .2, .06, 24), wood, [0, 1.38, .57], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.17, .17, .07, 24), white, [0, 1.38, .58], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .025, .11, .03, .01, 2), mat(T, '#212121', { roughness: .4 }), [0, 1.42, .62]));
  g.add(mk(T, rbox(T, .09, .025, .03, .01, 2), mat(T, '#212121', { roughness: .4 }), [.035, 1.38, .62]));
  // 雙開大門、階梯與雨遮
  g.add(mk(T, rbox(T, .42, .56, .08, .03, 2), wood, [0, .28, .57]));
  g.add(mk(T, rbox(T, .54, .07, .22, .02, 2), roof, [0, .62, .64]));
  g.add(mk(T, rbox(T, .68, .08, .28, .02, 2), mat(T, '#cfd8dc', { roughness: .6 }), [0, .04, .68]));
  // 兩排 8 扇帶白框教室窗戶
  [-.9, -.56, .56, .9].forEach(x => {
    [.44, .88].forEach(y => {
      g.add(mk(T, rbox(T, .26, .3, .05, .02, 2), white, [x, y, .465]));
      g.add(mk(T, rbox(T, .2, .24, .06, .01, 2), glass, [x, y, .47]));
    });
  });
  // 旗杆與飄旗
  g.add(mk(T, capsule(T, .024, 1.2, 10), mat(T, '#cfd8dc', { metalness: .7, roughness: .22 }), [-1.42, .62, .45]));
  g.add(mk(T, rbox(T, .38, .24, .03, .01, 2), mat(T, '#ef5350', { roughness: .5 }), [-1.22, 1.1, .45]));
  return g;
});

// 5. 台北 101
W3D.add('taipei_101', '台北 101', '建築與自然', T => {
  const g = new T.Group();
  const glass = mat(T, '#28b3a5', { roughness: .16, metalness: .25 });
  const trim = mat(T, '#c4f0ec', { roughness: .32, metalness: .35 });
  const base = mat(T, '#546e7a', { roughness: .55 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .25 });
  // 基座裙樓與門廊（貼地 y=0）
  g.add(mk(T, rbox(T, 1.2, .56, 1.2, .06, 3), base, [0, .28, 0]));
  g.add(mk(T, rbox(T, .86, .56, .86, .05, 3), glass, [0, .84, 0]));
  g.add(mk(T, rbox(T, .44, .32, .08, .03, 2), trim, [0, .2, .61]));
  // 經典 8 節倒梯形竹節塔身 + 轉角雲紋裝飾
  for (let i = 0; i < 8; i++) {
    const y = 1.28 + i * .34;
    const s = 1 - i * .018;
    g.add(mk(T, new T.CylinderGeometry(.43 * s, .33 * s, .32, 4), glass, [0, y, 0], [0, 45 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.45 * s, .44 * s, .045, 4), trim, [0, y + .155, 0], [0, 45 * D, 0]));
    if (i === 0) {
      // 如意銅錢圖騰
      g.add(mk(T, new T.TorusGeometry(.11, .022, 10, 18), gold, [0, y, .28]));
    }
  }
  // 頂部收窄塔冠與避雷針尖塔
  g.add(mk(T, rbox(T, .46, .34, .46, .04, 3), glass, [0, 4.0, 0]));
  g.add(mk(T, rbox(T, .3, .3, .3, .04, 3), trim, [0, 4.3, 0]));
  g.add(mk(T, new T.CylinderGeometry(.024, .075, .68, 18), mat(T, '#dce4e8', { metalness: .75, roughness: .2 }), [0, 4.76, 0]));
  g.add(mk(T, new T.SphereGeometry(.045, 14, 12), mat(T, '#ef5350', { emissive: '#ff1744', emissiveIntensity: .7 }), [0, 5.12, 0]));
  return g;
});

// 6. 涼亭
W3D.add('pavilion', '涼亭', '建築與自然', T => {
  const g = new T.Group();
  const red = mat(T, '#cf322d', { roughness: .42 });
  const roof = mat(T, '#2e8540', { roughness: .42 });
  const stone = mat(T, '#e3dad0', { roughness: .68 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // 六角石基台與前階梯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(1.06, 1.16, .2, 6), stone, [0, .1, 0]));
  g.add(mk(T, rbox(T, .56, .1, .32, .02, 2), stone, [0, .05, 1.08]));
  // 6 根朱紅立柱、柱礎與橫欄座椅
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 30 * D;
    const x = Math.cos(a) * .84, z = Math.sin(a) * .84;
    g.add(mk(T, new T.CylinderGeometry(.065, .072, 1.24, 20), red, [x, .82, z]));
    g.add(mk(T, new T.CylinderGeometry(.1, .11, .1, 18), stone, [x, .24, z]));
    if (i !== 1) {
      const a2 = ((i + 1) / 6) * Math.PI * 2 + 30 * D;
      const mx = (x + Math.cos(a2) * .84) / 2, mz = (z + Math.sin(a2) * .84) / 2;
      g.add(mk(T, rbox(T, .76, .08, .16, .02, 2), red, [mx, .48, mz], [0, -a - 60 * D, 0]));
    }
  }
  // 中央石圓桌
  g.add(mk(T, new T.CylinderGeometry(.28, .22, .42, 20), stone, [0, .41, 0]));
  g.add(mk(T, new T.CylinderGeometry(.34, .34, .06, 22), stone, [0, .62, 0]));
  // 雙層飛簷六角瓦頂與金葫蘆寶頂
  g.add(mk(T, new T.ConeGeometry(1.3, .58, 6), roof, [0, 1.72, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .66, .24, 6), red, [0, 2.02, 0]));
  g.add(mk(T, new T.ConeGeometry(.8, .52, 6), roof, [0, 2.38, 0]));
  g.add(mk(T, new T.SphereGeometry(.11, 18, 14), gold, [0, 2.68, 0]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), gold, [0, 2.8, 0]));
  return g;
});

// 7. 帳篷
W3D.add('tent', '帳篷', '建築與自然', T => {
  const g = new T.Group();
  const orange = mat(T, '#ff7342', { roughness: .75 });
  const cream = mat(T, '#fff8e5', { roughness: .78 });
  const dark = mat(T, '#3e2723', { roughness: .8 });
  const wood = mat(T, '#8d5b34', { roughness: .7 });
  // 圓潤三角帳篷直接立於 y=0（移除大綠盤）
  const s = new T.Shape();
  s.moveTo(-.88, 0); s.lineTo(.88, 0); s.quadraticCurveTo(.42, .68, 0, 1.28); s.quadraticCurveTo(-.42, .68, -.88, 0);
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: 1.56, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 3 }), orange, [0, .04, -.78]));
  // 門簾深色內裡與捲起門布
  const d = new T.Shape();
  d.moveTo(-.44, 0); d.lineTo(.44, 0); d.lineTo(0, .86); d.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(d, { depth: .04, bevelEnabled: false }), dark, [0, .04, .79]));
  [-1, 1].forEach(side => {
    g.add(mk(T, capsule(T, .09, .62, 14), cream, [side * .38, .44, .84], [0, 0, side * 26 * D]));
  });
  // 營柱、頂樑、小旗與石頭圍營火
  g.add(mk(T, capsule(T, .03, 1.34, 10), wood, [0, .7, .8]));
  g.add(mk(T, capsule(T, .03, 1.34, 10), wood, [0, .7, -.8]));
  g.add(mk(T, capsule(T, .026, 1.66, 10), wood, [0, 1.34, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .26, .16, .03, .01, 2), mat(T, '#ffca28', { roughness: .5 }), [.14, 1.46, .8]));
  // 營火木柴、火苗與圍石
  g.add(mk(T, capsule(T, .045, .36, 10), wood, [.86, .08, .72], [90 * D, 40 * D, 0]));
  g.add(mk(T, capsule(T, .045, .36, 10), wood, [.86, .08, .72], [90 * D, -40 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.14, .34, 16), mat(T, '#ff9800', { emissive: '#ff6f00', emissiveIntensity: .7 }), [.86, .22, .72]));
  g.add(mk(T, new T.ConeGeometry(.08, .22, 14), mat(T, '#fff176', { emissive: '#ffeb3b', emissiveIntensity: .8 }), [.86, .19, .72]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.07, 12, 10), mat(T, '#90a4ae', { roughness: .8 }), [.86 + Math.cos(a) * .24, .06, .72 + Math.sin(a) * .24], [0, 0, 0], [1, .75, 1]));
  }
  return g;
});

// 8. 樹屋
W3D.add('treehouse', '樹屋', '建築與自然', T => {
  const g = new T.Group();
  const trunk = mat(T, '#6e4b3a', { roughness: .8 });
  const wood = mat(T, '#cf8f52', { roughness: .68 });
  const wall = mat(T, '#f0c68c', { roughness: .65 });
  const roof = mat(T, '#d94826', { roughness: .48 });
  const leaf = mat(T, '#4db854', { roughness: .75 });
  const leaf2 = mat(T, '#6ad166', { roughness: .75 });
  // 粗壯樹幹與盤根（貼地 y=0，無大圓盤）
  g.add(mk(T, lathe(T, [[.54, 0], [.42, .25], [.32, .9], [.34, 1.44]], 24), trunk, [0, 0, 0]));
  // 木平台、護欄與繩梯
  g.add(mk(T, rbox(T, 1.42, .12, 1.28, .04, 3), wood, [0, 1.44, .06]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .022, 1.38, 10), mat(T, '#e0d3c3', { roughness: .8 }), [s * .18, .72, .64]));
    g.add(mk(T, capsule(T, .035, .36, 10), wood, [s * .64, 1.66, .62]));
  });
  g.add(mk(T, rbox(T, 1.34, .05, .05, .02, 2), wood, [0, 1.82, .62]));
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, rbox(T, .38, .045, .06, .01, 2), wood, [0, .24 + i * .24, .64]));
  }
  // 圓角小木屋、斜屋頂、門與發亮暖窗
  g.add(mk(T, rbox(T, .98, .76, .88, .06, 3), wall, [0, 1.88, -.02]));
  g.add(mk(T, new T.ConeGeometry(.86, .58, 4), roof, [0, 2.52, -.02], [0, 45 * D, 0]));
  g.add(mk(T, rbox(T, .28, .44, .08, .03, 2), trunk, [-.12, 1.72, .43]));
  g.add(mk(T, rbox(T, .24, .24, .07, .02, 2), wood, [.26, 1.98, .43]));
  g.add(mk(T, rbox(T, .18, .18, .08, .02, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .45 }), [.26, 1.98, .44]));
  // 蓬鬆圓球樹冠簇
  [
    [-.78, 1.96, -.08, .46], [.78, 1.96, -.08, .46], [0, 2.34, -.64, .5],
    [-.56, 2.48, -.42, .42], [.56, 2.48, -.42, .42], [0, 2.74, -.32, .38]
  ].forEach(([x, y, z, r], i) => {
    g.add(mk(T, new T.SphereGeometry(r, 22, 16), i % 2 ? leaf2 : leaf, [x, y, z]));
  });
  return g;
});

// 9. 溜滑梯
W3D.add('slide', '溜滑梯', '建築與自然', T => {
  const g = new T.Group();
  const blue = mat(T, '#2484e5', { roughness: .38 });
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const red = mat(T, '#ef5350', { roughness: .38 });
  // 四根圓柱支柱與防滑腳墊（貼地 y=0）
  [[-.34, -.68], [.34, -.68], [-.34, -.12], [.34, -.12]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .052, 1.44, 14), blue, [x, .77, z]));
    g.add(mk(T, new T.CylinderGeometry(.085, .095, .06, 18), red, [x, .03, z]));
  });
  // 平台與頂部圓弧護欄
  g.add(mk(T, rbox(T, .78, .1, .66, .04, 3), red, [0, 1.18, -.4]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .035, .58, 12), red, [s * .34, 1.5, -.4], [90 * D, 0, 0]));
    g.add(mk(T, capsule(T, .035, 1.24, 12), blue, [s * .34, .62, -.82], [-18 * D, 0, 0]));
  });
  // 5 階圓角踏板
  for (let i = 0; i < 5; i++) {
    g.add(mk(T, rbox(T, .66, .065, .15, .025, 2), yellow, [0, .2 + i * .22, -.94 + i * .065]));
  }
  // 光滑圓弧滑道、兩側護邊與緩衝尾段
  g.add(mk(T, rbox(T, .66, .08, 1.64, .03, 3), yellow, [0, .64, .54], [42 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .08, .22, 1.66, .035, 3), red, [s * .33, .72, .54], [42 * D, 0, 0]));
    g.add(mk(T, rbox(T, .08, .18, .38, .03, 2), red, [s * .33, .13, 1.3]));
  });
  g.add(mk(T, rbox(T, .66, .08, .38, .03, 3), yellow, [0, .05, 1.3]));
  return g;
});

// 10. 鞦韆
W3D.add('swing', '鞦韆', '建築與自然', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .38 });
  const yellow = mat(T, '#ffb81c', { roughness: .38 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  const seat = mat(T, '#2484e5', { roughness: .42 });
  // 左右 A 字圓管支架與腳座（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .052, 1.92, 14), red, [s * .96, .92, .42], [-22 * D, 0, 0]));
    g.add(mk(T, capsule(T, .052, 1.92, 14), red, [s * .96, .92, -.42], [22 * D, 0, 0]));
    g.add(mk(T, capsule(T, .038, .9, 12), yellow, [s * .96, .78, 0], [90 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.095, 16, 12), yellow, [s * .96, 1.84, 0]));
    g.add(mk(T, new T.CylinderGeometry(.08, .09, .06, 16), yellow, [s * .96, .03, .78]));
    g.add(mk(T, new T.CylinderGeometry(.08, .09, .06, 16), yellow, [s * .96, .03, -.78]));
  });
  // 頂部粗橫樑
  g.add(mk(T, capsule(T, .068, 2.12, 16), yellow, [0, 1.84, 0], [0, 0, 90 * D]));
  // 兩組金屬吊環、吊鍊與圓角坐墊
  [-.38, .38].forEach(cx => {
    [-.16, .16].forEach(dx => {
      g.add(mk(T, new T.TorusGeometry(.055, .016, 8, 16), metal, [cx + dx, 1.78, 0], [0, 90 * D, 0]));
      g.add(mk(T, tube(T, [[cx + dx, 1.76, 0], [cx + dx, 1.12, .04], [cx + dx, .52, 0]], .018, 14, 8, false), metal));
    });
    g.add(mk(T, rbox(T, .46, .08, .26, .03, 3), seat, [cx, .5, 0]));
  });
  return g;
});

// 11. 向日葵
W3D.add('sunflower', '向日葵', '建築與自然', T => {
  const g = new T.Group();
  const pot = mat(T, '#d96c3b', { roughness: .55 });
  const stem = mat(T, '#43a047', { roughness: .52 });
  const leaf = mat(T, '#5ec258', { roughness: .55 });
  const center = mat(T, '#543828', { roughness: .75 });
  const petal = mat(T, '#ffca28', { roughness: .42 });
  const petal2 = mat(T, '#ffa726', { roughness: .42 });
  // 圓潤旋轉體陶盆與土壤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.32, 0], [.42, .44], [.47, .46], [.47, .56], [.38, .56], [.36, .48]], 26), pot));
  g.add(mk(T, new T.CylinderGeometry(.38, .38, .06, 22), center, [0, .49, 0]));
  // 微彎花莖與兩片飽滿綠葉
  g.add(mk(T, tube(T, [[0, .5, 0], [-.04, 1.12, 0], [0, 1.76, .06]], .065, 18, 12, false), stem));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.28, 20, 14), leaf, [s * .32, 1.0, .02], [0, 0, -s * 28 * D], [1.2, .25, .82]));
  });
  // 花盤與雙層 16 片飽滿向日葵花瓣（朝 +z）
  g.add(mk(T, new T.SphereGeometry(.34, 24, 18), center, [0, 1.82, .12], [0, 0, 0], [1, 1, .45]));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const isBack = i % 2 === 1;
    g.add(mk(T, new T.SphereGeometry(.14, 16, 12), isBack ? petal2 : petal, [Math.cos(a) * .44, 1.82 + Math.sin(a) * .44, isBack ? .06 : .1], [0, 0, a], [1.45, .65, .3]));
  }
  // 可愛小笑臉
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), mat(T, '#1a120d', { roughness: .1 }), [s * .12, 1.88, .26]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), mat(T, '#ffffff', { roughness: .1 }), [s * .108, 1.895, .3]));
  });
  return g;
});

// 12. 仙人掌
W3D.add('cactus', '仙人掌', '建築與自然', T => {
  const g = new T.Group();
  const pot = mat(T, '#db723f', { roughness: .55 });
  const green = mat(T, '#46a84c', { roughness: .58 });
  const darkG = mat(T, '#2e7d32', { roughness: .6 });
  const flower = mat(T, '#ff5c77', { roughness: .42 });
  // 旋轉體陶盆與黃沙（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.38, 0], [.5, .48], [.56, .5], [.56, .62], [.46, .62], [.44, .54]], 26), pot));
  g.add(mk(T, new T.CylinderGeometry(.46, .46, .06, 24), mat(T, '#e6c280', { roughness: .8 }), [0, .55, 0]));
  // 圓潤膠囊主幹與稜肋條紋
  g.add(mk(T, capsule(T, .25, 1.06, 22), green, [0, 1.24, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, capsule(T, .03, 1.02, 8), darkG, [Math.cos(a) * .235, 1.24, Math.sin(a) * .235]));
  }
  // 左右兩支圓弧彎手臂
  g.add(mk(T, tube(T, [[-.2, 1.12, 0], [-.5, 1.12, 0], [-.52, 1.62, 0]], .135, 18, 14, false), green));
  g.add(mk(T, new T.SphereGeometry(.135, 18, 14), green, [-.52, 1.62, 0]));
  g.add(mk(T, tube(T, [[.2, 1.3, 0], [.46, 1.3, 0], [.48, 1.72, 0]], .125, 18, 14, false), green));
  g.add(mk(T, new T.SphereGeometry(.125, 18, 14), green, [.48, 1.72, 0]));
  // 頂部盛開 6 瓣小紅花
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), flower, [Math.cos(a) * .12, 2.06, Math.sin(a) * .12], [0, 0, 0], [1, .6, 1]));
  }
  g.add(mk(T, new T.SphereGeometry(.085, 14, 12), mat(T, '#ffeb3b', { roughness: .4 }), [0, 2.1, 0]));
  // 兩顆小石子裝飾
  g.add(mk(T, new T.SphereGeometry(.07, 12, 10), mat(T, '#b0bec5', { roughness: .8 }), [.28, .6, .24], [0, 0, 0], [1.2, .65, 1]));
  g.add(mk(T, new T.SphereGeometry(.055, 12, 10), mat(T, '#cfd8dc', { roughness: .8 }), [-.26, .6, .28], [0, 0, 0], [1, .7, 1.2]));
  return g;
});

// 13. 蘑菇
W3D.add('mushroom', '蘑菇', '建築與自然', T => {
  const g = new T.Group();
  const cap = mat(T, '#e63935', { roughness: .35 });
  const stem = mat(T, '#fff3e0', { roughness: .6 });
  const gill = mat(T, '#f5d9b5', { roughness: .65 });
  const spot = mat(T, '#ffffff', { roughness: .4 });
  // 圓潤旋轉體蘑菇柄（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.38, .22], [.28, .58], [.26, .88]], 26), stem));
  g.add(mk(T, new T.CylinderGeometry(.68, .66, .08, 26), gill, [0, .86, 0]));
  // 飽滿亮面紅傘蓋
  g.add(mk(T, new T.SphereGeometry(.76, 28, 20, 0, Math.PI * 2, 0, Math.PI * .52), cap, [0, .86, 0], [0, 0, 0], [1, .84, 1]));
  // 9 顆圓潤白色斑點
  [
    [0, 1.48, 0, .14], [.44, 1.24, .32, .12], [-.44, 1.24, .32, .12],
    [.46, 1.18, -.3, .11], [-.46, 1.18, -.3, .11], [0, 1.24, .56, .12],
    [0, 1.24, -.56, .11], [.58, 1.02, .02, .1], [-.58, 1.02, .02, .1]
  ].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), spot, [x, y, z]));
  });
  // 旁邊可愛迷你小蘑菇與小草葉
  g.add(mk(T, lathe(T, [[0, 0], [.14, 0], [.1, .34]], 18), stem, [.56, 0, .34]));
  g.add(mk(T, new T.SphereGeometry(.26, 22, 16, 0, Math.PI * 2, 0, Math.PI * .52), cap, [.56, .32, .34]));
  [[.56, .56, .34], [.68, .44, .44], [.44, .44, .42]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), spot, [x, y, z]));
  });
  return g;
});

// 14. 椰子樹
W3D.add('coconut_tree', '椰子樹', '建築與自然', T => {
  const g = new T.Group();
  const trunk = mat(T, '#966b4e', { roughness: .78 });
  const ring = mat(T, '#755038', { roughness: .8 });
  const leaf = mat(T, '#46ab4c', { roughness: .52 });
  const leaf2 = mat(T, '#62c45e', { roughness: .52 });
  const nut = mat(T, '#5c3d28', { roughness: .7 });
  // 小巧微拱沙丘（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.62, 22, 14, 0, Math.PI * 2, 0, Math.PI * .5), mat(T, '#ffe28a', { roughness: .82 }), [0, 0, 0], [0, 0, 0], [1, .28, 1]));
  // 弧形樹幹與節環（7 節）
  for (let i = 0; i < 7; i++) {
    const r = .2 - i * .014;
    const x = Math.sin(i * .24) * .22, y = .22 + i * .28;
    g.add(mk(T, new T.CylinderGeometry(r * .9, r, .3, 20), trunk, [x, y, 0], [0, 0, -i * 3 * D]));
    g.add(mk(T, new T.TorusGeometry(r * .96, .016, 8, 18), ring, [x, y + .13, 0], [90 * D, -i * 3 * D, 0]));
  }
  const topX = Math.sin(6 * .24) * .22, topY = 2.04;
  // 3 顆飽滿椰子
  [[.16, .14], [-.16, .14], [0, -.18]].forEach(([dx, dz]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 18, 14), nut, [topX + dx, topY - .1, dz]));
  });
  // 8 片雙層柔美下垂大椰葉
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const arm = new T.Group();
    arm.position.set(topX, topY + .04, 0);
    arm.rotation.y = a;
    arm.add(mk(T, tube(T, [[0, 0, 0], [0, .28, .48], [0, -.08, 1.08]], .035, 16, 8, false), leaf));
    arm.add(mk(T, new T.SphereGeometry(.24, 18, 12), i % 2 ? leaf2 : leaf, [0, .18, .54], [26 * D, 0, 0], [.95, .18, 2.2]));
    g.add(arm);
  }
  return g;
});

// 15. 盆栽
W3D.add('potted_plant', '盆栽', '建築與自然', T => {
  const g = new T.Group();
  const pot = mat(T, '#e37b5e', { roughness: .52 });
  const rim = mat(T, '#f29479', { roughness: .5 });
  const soil = mat(T, '#4e342e', { roughness: .85 });
  const l1 = mat(T, '#2e8540', { roughness: .48 });
  const l2 = mat(T, '#5ec258', { roughness: .48 });
  // 圓滑旋轉體花盆（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.36, 0], [.48, .54], [.55, .56], [.55, .68], [.44, .68], [.42, .6]], 28), pot));
  g.add(mk(T, new T.TorusGeometry(.51, .035, 10, 26), rim, [0, .62, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .06, 24), soil, [0, .61, 0]));
  // 10 片飽滿龜背/觀葉植物葉叢
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const tall = i % 2 === 0;
    const h = tall ? .84 : .58;
    const grp = new T.Group();
    grp.position.set(0, .64, 0);
    grp.rotation.y = a;
    grp.add(mk(T, tube(T, [[0, 0, 0], [0, h * .45, .14], [0, h * .82, .32]], .028, 12, 8, false), l1));
    grp.add(mk(T, new T.SphereGeometry(tall ? .22 : .18, 18, 14), tall ? l1 : l2, [0, h * .84, .36], [36 * D, 0, 0], [.9, 1.38, .22]));
    g.add(grp);
  }
  return g;
});

// 16. 鬱金香
W3D.add('tulip', '鬱金香', '建築與自然', T => {
  const g = new T.Group();
  const pot = mat(T, '#f8f9fa', { roughness: .35 });
  const stripe = mat(T, '#ffb3c1', { roughness: .4 });
  const stem = mat(T, '#46a84c', { roughness: .5 });
  const leaf = mat(T, '#62c45e', { roughness: .5 });
  const p1 = mat(T, '#ec407a', { roughness: .42 });
  const p2 = mat(T, '#f48fb1', { roughness: .42 });
  // 圓滑白色陶瓷花盆與粉紅條紋（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.3, 0], [.4, .42], [.45, .44], [.45, .54], [.36, .54], [.34, .46]], 26), pot));
  g.add(mk(T, new T.TorusGeometry(.36, .022, 10, 24), stripe, [0, .28, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.36, .36, .06, 22), mat(T, '#5d4037', { roughness: .85 }), [0, .47, 0]));
  // 柔彎花莖與 3 片流線長葉
  g.add(mk(T, tube(T, [[0, .48, 0], [.03, .96, 0], [0, 1.48, 0]], .045, 16, 10, false), stem));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14), leaf, [s * .22, .86, .04], [0, 0, -s * 26 * D], [.52, 2.2, .18]));
  });
  g.add(mk(T, new T.SphereGeometry(.18, 16, 12), leaf, [0, .82, -.16], [-22 * D, 0, 0], [.45, 2.0, .18]));
  // 飽滿鬱金香花苞（8 片重疊弧形花瓣 + 金黃花蕊）
  g.add(mk(T, new T.SphereGeometry(.22, 20, 16), p1, [0, 1.62, 0], [0, 0, 0], [1, 1.12, 1]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 18, 14), i % 2 ? p2 : p1, [Math.cos(a) * .16, 1.72, Math.sin(a) * .16], [Math.sin(a) * 18 * D, 0, -Math.cos(a) * 18 * D], [.85, 1.55, .45]));
  }
  g.add(mk(T, new T.SphereGeometry(.09, 14, 12), mat(T, '#ffd54f', { roughness: .4 }), [0, 1.82, 0]));
  return g;
});

// 17. 雲朵
W3D.add('cloud', '雲朵', '建築與自然', T => {
  const g = new T.Group();
  const white = mat(T, '#ffffff', { roughness: .72 });
  const shade = mat(T, '#d6eeff', { roughness: .75 });
  const rain = mat(T, '#4fc3f7', { roughness: .22, metalness: .1 });
  const eyeB = mat(T, '#2c3e50', { roughness: .1 });
  const blush = mat(T, '#ff9eb5', { roughness: .5 });
  // 蓬鬆立體、聚攏飽滿的雲朵主體（底部自然貼近 y=0，帶淡藍陰影底部）
  [
    [0, .58, 0, .52, white], [-.5, .46, .02, .42, white], [.52, .46, -.02, .42, white],
    [-.24, .82, -.04, .4, white], [.26, .78, .04, .38, white], [0, .94, 0, .36, white],
    [-.72, .34, 0, .32, shade], [.72, .34, 0, .32, shade], [0, .3, 0, .42, shade],
    [-.36, .3, .14, .34, shade], [.36, .3, .14, .34, shade], [0, .34, -.2, .36, shade]
  ].forEach(([x, y, z, r, m]) => {
    g.add(mk(T, new T.SphereGeometry(r, 24, 18), m, [x, y, z]));
  });
  // 可愛微笑表情（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.058, 16, 12), eyeB, [s * .18, .64, .47]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .165, .66, .52]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), blush, [s * .3, .54, .44], [0, 0, 0], [1.15, .65, .45]));
  });
  g.add(mk(T, tube(T, [[-.08, .54, .49], [0, .5, .51], [.08, .54, .49]], .016, 10, 8, false), eyeB));
  // 3 顆立體水滴點綴
  [-.36, 0, .36].forEach(x => {
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), rain, [x, .08, .38]));
    g.add(mk(T, new T.ConeGeometry(.072, .14, 14), rain, [x, .16, .38]));
  });
  return g;
});

// 18. 高山
W3D.add('mountain', '高山', '建築與自然', T => {
  const g = new T.Group();
  const rock1 = mat(T, '#546e7a', { roughness: .75, flatShading: true });
  const rock2 = mat(T, '#607d8b', { roughness: .75, flatShading: true });
  const rock3 = mat(T, '#455a64', { roughness: .75, flatShading: true });
  const snow = mat(T, '#ffffff', { roughness: .55, flatShading: true });
  const trunk = mat(T, '#6d4c41', { roughness: .78 });
  const pine = mat(T, '#2e8540', { roughness: .65 });
  const pine2 = mat(T, '#43a047', { roughness: .65 });
  // 三座層次分明的山峰直接坐落於 y=0（無醜大圓盤）
  g.add(mk(T, new T.ConeGeometry(1.02, 2.08, 7), rock1, [0, 1.04, -.12]));
  g.add(mk(T, new T.ConeGeometry(.42, .86, 7), snow, [0, 1.66, -.12]));
  g.add(mk(T, new T.ConeGeometry(.74, 1.4, 7), rock2, [-.74, .7, .16]));
  g.add(mk(T, new T.ConeGeometry(.26, .5, 7), snow, [-.74, 1.16, .16]));
  g.add(mk(T, new T.ConeGeometry(.66, 1.18, 7), rock3, [.76, .59, .2]));
  g.add(mk(T, new T.ConeGeometry(.22, .4, 7), snow, [.76, .99, .2]));
  // 5 棵雙層小針葉樹點綴山腳（貼地 y=0）
  [[-.48, .76, 1], [-.14, .88, .85], [.22, .84, 1.05], [.56, .74, .8], [-.82, .62, .75]].forEach(([x, z, sc], i) => {
    g.add(mk(T, new T.CylinderGeometry(.04 * sc, .05 * sc, .22 * sc, 12), trunk, [x, .11 * sc, z]));
    g.add(mk(T, new T.ConeGeometry(.18 * sc, .36 * sc, 14), i % 2 ? pine : pine2, [x, .34 * sc, z]));
    g.add(mk(T, new T.ConeGeometry(.13 * sc, .28 * sc, 14), i % 2 ? pine2 : pine, [x, .52 * sc, z]));
  });
  // 山腰一朵小飄雲
  [[.54, 1.56, .34, .14], [.68, 1.52, .34, .11], [.42, 1.52, .34, .1]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), mat(T, '#ffffff', { roughness: .75 }), [x, y, z]));
  });
  return g;
});

// 19. 雪人
W3D.add('snowman', '雪人', '建築與自然', T => {
  const g = new T.Group();
  const snow = mat(T, '#ffffff', { roughness: .65 });
  const red = mat(T, '#e53935', { roughness: .62 });
  const black = mat(T, '#24272b', { roughness: .42 });
  const wood = mat(T, '#755038', { roughness: .75 });
  const carrot = mat(T, '#ff7043', { roughness: .45 });
  // 圓潤雙層雪球（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.62, 28, 22), snow, [0, .56, 0]));
  g.add(mk(T, new T.SphereGeometry(.42, 26, 20), snow, [0, 1.38, 0]));
  // 編織紅圍巾、垂擺與流蘇
  g.add(mk(T, new T.TorusGeometry(.34, .09, 14, 26), red, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .18, .44, .08, .03, 3), red, [.22, .84, .34], [0, 0, 12 * D]));
  g.add(mk(T, rbox(T, .18, .06, .085, .02, 2), mat(T, '#ffca28', { roughness: .6 }), [.25, .64, .34], [0, 0, 12 * D]));
  // 黑色大禮帽與金扣紅帽帶
  g.add(mk(T, new T.CylinderGeometry(.44, .44, .06, 26), black, [0, 1.76, 0]));
  g.add(mk(T, new T.CylinderGeometry(.29, .26, .42, 24), black, [0, 1.98, 0]));
  g.add(mk(T, new T.CylinderGeometry(.285, .285, .08, 24), red, [0, 1.82, 0]));
  g.add(mk(T, rbox(T, .1, .09, .04, .02, 2), mat(T, '#ffd24d', { metalness: .7, roughness: .22 }), [0, 1.82, .29]));
  // 胡蘿蔔鼻、黑煤眼、微笑煤點、腮紅與鈕扣
  g.add(mk(T, new T.ConeGeometry(.07, .36, 18), carrot, [0, 1.38, .52], [90 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.06, 16, 12), black, [s * .16, 1.48, .36]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), snow, [s * .145, 1.5, .41]));
    g.add(mk(T, new T.SphereGeometry(.06, 14, 10), mat(T, '#ff9aa8', { roughness: .55 }), [s * .26, 1.36, .34], [0, 0, 0], [1, .65, .45]));
    // 分岔樹枝手臂
    g.add(mk(T, capsule(T, .03, .56, 12), wood, [s * .68, .92, 0], [0, 0, -s * 54 * D]));
    g.add(mk(T, capsule(T, .02, .18, 8), wood, [s * .9, 1.06, 0], [0, 0, -s * 20 * D]));
    g.add(mk(T, capsule(T, .02, .16, 8), wood, [s * .92, .94, .06], [20 * D, 0, -s * 82 * D]));
  });
  [-.14, -.07, 0, .07, .14].forEach(x => {
    g.add(mk(T, new T.SphereGeometry(.026, 12, 10), black, [x, 1.26 - Math.abs(x) * .18, .39]));
  });
  [.76, .54, .34].forEach(y => {
    g.add(mk(T, new T.SphereGeometry(.058, 16, 12), black, [0, y, .58]));
  });
  return g;
});

// 20. 彩虹
W3D.add('rainbow', '彩虹', '建築與自然', T => {
  const g = new T.Group();
  const cols = ['#ef5350', '#ff9800', '#ffeb3b', '#66bb6a', '#42a5f5', '#5c6bc0', '#ab47bc'];
  const white = mat(T, '#ffffff', { roughness: .72 });
  const shade = mat(T, '#d8efff', { roughness: .75 });
  // 七彩圓潤立體彩虹拱門
  cols.forEach((c, i) => {
    const r = 1.24 - i * .105;
    g.add(mk(T, new T.TorusGeometry(r, .058, 14, 32, Math.PI), mat(T, c, { roughness: .35 }), [0, .34, 0]));
  });
  // 左右兩朵蓬鬆白雲底座（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.34, 22, 16), white, [s * .92, .36, 0]));
    g.add(mk(T, new T.SphereGeometry(.26, 20, 14), white, [s * 1.18, .28, .08]));
    g.add(mk(T, new T.SphereGeometry(.26, 20, 14), white, [s * .66, .28, -.06]));
    g.add(mk(T, new T.SphereGeometry(.24, 18, 14), shade, [s * .92, .22, .12]));
    g.add(mk(T, new T.SphereGeometry(.22, 18, 14), white, [s * .96, .52, -.04]));
  });
  // 兩顆小金星點綴
  g.add(mk(T, new T.OctahedronGeometry(.1, 0), mat(T, '#ffeb3b', { emissive: '#fbc02d', emissiveIntensity: .5 }), [-.88, 1.38, .1]));
  g.add(mk(T, new T.OctahedronGeometry(.08, 0), mat(T, '#ffeb3b', { emissive: '#fbc02d', emissiveIntensity: .5 }), [.92, 1.28, .12]));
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
  const cup = mat(T, '#ff8599', { roughness: .62 });
  const rib = mat(T, '#f06880', { roughness: .65 });
  const cream1 = mat(T, '#fff5f8', { roughness: .42 });
  const cream2 = mat(T, '#ffc4d6', { roughness: .42 });
  const cherry = mat(T, '#d9162a', { roughness: .18 });
  // 皺褶蛋糕紙杯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.56, .4, .58, 28), cup, [0, .29, 0]));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.add(mk(T, capsule(T, .035, .52, 10), rib, [Math.cos(a) * .47, .29, Math.sin(a) * .47], [Math.sin(a) * 14 * D, 0, -Math.cos(a) * 14 * D]));
  }
  // 蓬鬆旋轉鮮奶油（3 層）
  g.add(mk(T, new T.TorusGeometry(.44, .16, 16, 28), cream1, [0, .64, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.32, .14, 16, 26), cream2, [0, .86, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.24, .34, 20), cream1, [0, 1.1, 0]));
  // 亮面紅櫻桃與彎梗
  g.add(mk(T, new T.SphereGeometry(.14, 20, 16), cherry, [0, 1.34, 0]));
  g.add(mk(T, new T.SphereGeometry(.035, 10, 8), mat(T, '#ffffff', { roughness: .1 }), [-.045, 1.39, .1]));
  g.add(mk(T, tube(T, [[0, 1.44, 0], [.05, 1.6, 0], [.14, 1.66, 0]], .016, 12, 8, false), mat(T, '#4e342e', { roughness: .6 })));
  // 8 顆彩色糖針
  const cols = ['#ffca28', '#4fc3f7', '#66bb6a', '#ab47bc', '#ff7043', '#ffee58', '#ec407a', '#26c6da'];
  cols.forEach((c, i) => {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, capsule(T, .02, .06, 8), mat(T, c, { roughness: .3 }), [Math.cos(a) * .44, .74 + (i % 2) * .18, Math.sin(a) * .44], [25 * D, a, 45 * D]));
  });
  return g;
});

// 2. 西瓜
W3D.add('watermelon', '西瓜', '食物', T => {
  const g = new T.Group();
  const rind = mat(T, '#2e8540', { roughness: .42 });
  const stripe = mat(T, '#1b5e20', { roughness: .45 });
  const white = mat(T, '#eef8e8', { roughness: .55 });
  const flesh = mat(T, '#f24b4b', { roughness: .35 });
  const seed = mat(T, '#211d1c', { roughness: .22 });
  // 厚實半圓切片西瓜（立於 y=0）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .34, 32, 1, false, 0, Math.PI), rind, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.82, .82, .36, 32, 1, false, 0, Math.PI), white, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .38, 32, 1, false, 0, Math.PI), flesh, [0, .92, 0], [90 * D, 90 * D, 180 * D]));
  // 外皮深綠條紋（5 條）
  [-60, -30, 0, 30, 60].forEach(deg => {
    const a = deg * D;
    g.add(mk(T, rbox(T, .08, .05, .36, .01, 2), stripe, [Math.sin(a) * .91, .92 - Math.cos(a) * .91, 0], [0, 0, a]));
  });
  // 正反面 14 顆立體西瓜籽
  [[-.38, .64], [-.14, .48], [.14, .48], [.38, .64], [-.24, .78], [0, .72], [.24, .78]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), seed, [x, y, .195], [0, 0, 0], [.65, 1.35, .45]));
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), seed, [x, y, -.195], [0, 0, 0], [.65, 1.35, .45]));
  });
  return g;
});

// 3. 香蕉
W3D.add('banana', '香蕉', '食物', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffe140', { roughness: .38 });
  const ridge = mat(T, '#f2c724', { roughness: .4 });
  const green = mat(T, '#8bc34a', { roughness: .5 });
  const tip = mat(T, '#5d4037', { roughness: .7 });
  // 4 根一串飽滿彎曲香蕉（貼地 y=0）
  [-.33, -.11, .11, .33].forEach((dx, i) => {
    g.add(mk(T, tube(T, [
      [dx * .9, 1.28, -.16],
      [dx * 1.05, .8, .28],
      [dx * 1.12, .28, .22],
      [dx * 1.08, .12, -.12]
    ], .12, 22, 14, false), yellow));
    g.add(mk(T, tube(T, [
      [dx * .9, 1.28, -.06],
      [dx * 1.05, .8, .38],
      [dx * 1.12, .28, .32],
      [dx * 1.08, .12, -.02]
    ], .028, 18, 8, false), ridge));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), tip, [dx * 1.08, .1, -.16]));
    g.add(mk(T, capsule(T, .048, .14, 10), green, [dx * .85, 1.34, -.18], [-22 * D, 0, (1.5 - i) * 6 * D]));
  });
  // 頂部香蕉柄
  g.add(mk(T, rbox(T, .54, .14, .18, .05, 3), tip, [0, 1.44, -.22]));
  g.add(mk(T, capsule(T, .06, .16, 12), green, [0, 1.54, -.24], [-18 * D, 0, 0]));
  return g;
});

// 4. 草莓
W3D.add('strawberry', '草莓', '食物', T => {
  const g = new T.Group();
  const red = mat(T, '#e63232', { roughness: .3 });
  const seed = mat(T, '#ffe588', { roughness: .4 });
  const leaf = mat(T, '#46a84c', { roughness: .52 });
  const stem = mat(T, '#2e7d32', { roughness: .6 });
  // 圓潤水滴旋轉體草莓（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.14, .06], [.34, .28], [.52, .58], [.6, .88], [.54, 1.12], [.34, 1.26], [0, 1.3]
  ], 30), red));
  // 18 顆立體小黃籽
  for (let row = 0; row < 3; row++) {
    const n = row === 0 ? 4 : 7;
    const y = .3 + row * .32;
    const rad = row === 0 ? .34 : (row === 1 ? .52 : .58);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + row * .4;
      g.add(mk(T, new T.SphereGeometry(.036, 12, 10), seed, [Math.cos(a) * rad, y, Math.sin(a) * rad], [0, 0, 0], [.7, 1.2, .7]));
    }
  }
  // 7 片柔美微捲綠萼片與果蒂
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), leaf, [Math.cos(a) * .28, 1.26, Math.sin(a) * .28], [Math.sin(a) * 32 * D, -a, -Math.cos(a) * 32 * D], [1.3, .22, .65]));
  }
  g.add(mk(T, tube(T, [[0, 1.28, 0], [.03, 1.46, 0], [.1, 1.56, 0]], .045, 14, 10, false), stem));
  return g;
});

// 5. 甜甜圈
W3D.add('donut', '甜甜圈', '食物', T => {
  const g = new T.Group();
  const dough = mat(T, '#eab56c', { roughness: .58 });
  const icing = mat(T, '#ff7ca8', { roughness: .28 });
  // 圓潤甜甜圈直接穩立於 y=0（無多餘白盤）
  g.add(mk(T, new T.TorusGeometry(.52, .26, 22, 36), dough, [0, .78, 0]));
  g.add(mk(T, new T.TorusGeometry(.52, .268, 22, 36), icing, [0, .8, .03], [0, 0, 0], [1, 1, .86]));
  // 融化滴落的粉紅糖霜水滴（8 顆）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), icing, [Math.cos(a) * .72, .78 + Math.sin(a) * .72, .12], [0, 0, 0], [1, 1, .6]));
  }
  // 16 顆彩色立體糖針
  const cols = ['#ffeb3b', '#4fc3f7', '#ffffff', '#69f0ae', '#ff7043', '#ab47bc'];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rad = i % 2 === 0 ? .56 : .44;
    g.add(mk(T, capsule(T, .022, .08, 8), mat(T, cols[i % cols.length], { roughness: .28 }), [Math.cos(a) * rad, .8 + Math.sin(a) * rad, .275], [0, 0, a + 35 * D]));
  }
  return g;
});

// 6. 冰淇淋
W3D.add('ice_cream', '冰淇淋', '食物', T => {
  const g = new T.Group();
  const cone = mat(T, '#e3a354', { roughness: .58 });
  const rim = mat(T, '#c98538', { roughness: .6 });
  const s1 = mat(T, '#ff9eb5', { roughness: .42 });
  const s2 = mat(T, '#b8f5cd', { roughness: .42 });
  const choco = mat(T, '#5d3a24', { roughness: .35 });
  const cherry = mat(T, '#d9162a', { roughness: .18 });
  // 甜筒與小型冰杯架（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.28, 0], [.24, .18], [.12, .22], [0, .22]], 22), mat(T, '#90caf9', { roughness: .35 })));
  g.add(mk(T, new T.ConeGeometry(.42, 1.06, 26), cone, [0, .64, 0], [180 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.41, .042, 12, 26), rim, [0, 1.14, 0], [90 * D, 0, 0]));
  // 兩大球蓬鬆雙色冰淇淋 + 融化波浪下緣球
  g.add(mk(T, new T.SphereGeometry(.44, 26, 20), s1, [0, 1.4, 0]));
  g.add(mk(T, new T.SphereGeometry(.36, 24, 18), s2, [0, 1.86, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.125, 16, 12), s1, [Math.cos(a) * .38, 1.19, Math.sin(a) * .38]));
    g.add(mk(T, new T.SphereGeometry(.095, 14, 10), s2, [Math.cos(a) * .3, 1.66, Math.sin(a) * .3]));
  }
  // 巧克力餅乾捲心酥、櫻桃與彩米
  g.add(mk(T, capsule(T, .042, .48, 12), choco, [.26, 2.08, 0], [0, 0, -28 * D]));
  g.add(mk(T, new T.SphereGeometry(.125, 18, 14), cherry, [0, 2.26, 0]));
  g.add(mk(T, tube(T, [[0, 2.36, 0], [-.06, 2.5, 0]], .015, 10, 8, false), choco));
  return g;
});

// 7. 漢堡
W3D.add('hamburger', '漢堡', '食物', T => {
  const g = new T.Group();
  const bun = mat(T, '#eba64b', { roughness: .52 });
  const patty = mat(T, '#6e3b1e', { roughness: .75 });
  const cheese = mat(T, '#ffca28', { roughness: .35 });
  const lettuce = mat(T, '#62c45e', { roughness: .55 });
  const tomato = mat(T, '#e53935', { roughness: .28 });
  const sesame = mat(T, '#fff9e0', { roughness: .45 });
  // 圓潤下麵包（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.62, 0], [.74, .08], [.74, .22], [0, .24]], 28), bun));
  // 波浪生菜葉緣（10 片圓潤綠葉）
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .06, 24), lettuce, [0, .27, 0]));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.16, 14, 10), lettuce, [Math.cos(a) * .72, .27 + (i % 2) * .04, Math.sin(a) * .72], [0, 0, 0], [1, .35, 1]));
  }
  // 厚實多汁漢堡排、圓角融化起司片與番茄片
  g.add(mk(T, new T.CylinderGeometry(.74, .74, .22, 28), patty, [0, .42, 0]));
  g.add(mk(T, rbox(T, 1.26, .06, 1.26, .04, 3), cheese, [0, .56, 0], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.68, .68, .1, 26), tomato, [0, .64, 0]));
  // 飽滿圓頂上麵包與 12 顆白芝麻
  g.add(mk(T, new T.SphereGeometry(.76, 30, 20, 0, Math.PI * 2, 0, Math.PI * .52), bun, [0, .69, 0], [0, 0, 0], [1, .68, 1]));
  for (let i = 0; i < 12; i++) {
    const ring = i < 4 ? .22 : .46;
    const a = (i < 4 ? i / 4 : (i - 4) / 8) * Math.PI * 2;
    const y = i < 4 ? 1.18 : 1.08;
    g.add(mk(T, new T.SphereGeometry(.04, 12, 10), sesame, [Math.cos(a) * ring, y, Math.sin(a) * ring], [0, a, 0], [1.4, .45, .75]));
  }
  return g;
});

// 8. 珍珠奶茶
W3D.add('bubble_tea', '珍珠奶茶', '食物', T => {
  const g = new T.Group();
  const tea = mat(T, '#d9a673', { roughness: .32 });
  const cupG = mat(T, '#ffffff', { transparent: true, opacity: .35, roughness: .1, side: 2 });
  const pearl = mat(T, '#1f1612', { roughness: .2 });
  const lid = mat(T, '#fff59d', { roughness: .35 });
  const straw = mat(T, '#ff6b4a', { roughness: .35 });
  // 奶茶內杯與透明外杯（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.5, .37, 1.24, 28), tea, [0, .63, 0]));
  g.add(mk(T, new T.CylinderGeometry(.53, .39, 1.3, 28, 1, true), cupG, [0, .65, 0]));
  // 底部滿滿兩層黑糖珍珠（16 顆）
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const row = i % 2;
    const rad = row === 0 ? .33 : .36;
    g.add(mk(T, new T.SphereGeometry(.088, 14, 12), pearl, [Math.cos(a) * rad, .12 + row * .14, Math.sin(a) * rad]));
  }
  // 封膜、圓頂透明杯蓋與杯緣
  g.add(mk(T, new T.CylinderGeometry(.56, .54, .07, 28), lid, [0, 1.31, 0]));
  g.add(mk(T, new T.TorusGeometry(.55, .035, 10, 28), mat(T, '#ffffff', { roughness: .2 }), [0, 1.34, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.51, 26, 16, 0, Math.PI * 2, 0, Math.PI * .5), cupG, [0, 1.34, 0], [0, 0, 0], [1, .62, 1]));
  // 粗珍奶吸管與可愛杯身笑臉
  g.add(mk(T, new T.CylinderGeometry(.078, .078, 1.0, 20), straw, [.12, 1.66, 0], [0, 0, -14 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.045, 14, 10), pearl, [s * .14, .78, .47]));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#ff9aa8', { roughness: .5 }), [s * .23, .7, .45], [0, 0, 0], [1.1, .65, .4]));
  });
  return g;
});

// 9. 便當
W3D.add('bento', '便當', '食物', T => {
  const g = new T.Group();
  const box = mat(T, '#cf322d', { roughness: .35 });
  const inside = mat(T, '#263238', { roughness: .42 });
  const rice = mat(T, '#ffffff', { roughness: .75 });
  // 圓角便當盒與隔間（貼地 y=0）
  g.add(mk(T, rbox(T, 1.6, .38, 1.16, .08, 4), box, [0, .19, 0]));
  g.add(mk(T, rbox(T, 1.46, .3, 1.02, .05, 3), inside, [0, .25, 0]));
  g.add(mk(T, rbox(T, .05, .28, 1.0, .01, 2), box, [.04, .25, 0]));
  // 左側飽滿白飯、黑芝麻與紅酸梅
  g.add(mk(T, rbox(T, .66, .24, .9, .08, 3), rice, [-.36, .32, 0]));
  g.add(mk(T, new T.SphereGeometry(.095, 16, 12), mat(T, '#e53935', { roughness: .4 }), [-.36, .46, 0]));
  [[-.48, .2], [-.24, -.2], [-.44, -.24], [-.22, .22]].forEach(([x, z]) => {
    g.add(mk(T, new T.SphereGeometry(.02, 8, 6), inside, [x, .445, z]));
  });
  // 右側豐富配菜：炸雞排、3 塊玉子燒、花椰菜、兩顆小番茄、章魚熱狗
  g.add(mk(T, rbox(T, .56, .2, .38, .07, 3), mat(T, '#d98236', { roughness: .65 }), [.42, .35, .22]));
  [-.36, -.22, -.08].forEach(z => {
    g.add(mk(T, rbox(T, .26, .18, .11, .03, 2), mat(T, '#ffd24d', { roughness: .48 }), [.25, .35, z]));
  });
  [[.56, .38, -.26, .11], [.62, .42, -.16, .09], [.5, .42, -.18, .09]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 12), mat(T, '#43a047', { roughness: .7 }), [x, y, z]));
  });
  g.add(mk(T, new T.SphereGeometry(.095, 16, 12), mat(T, '#ef5350', { roughness: .25 }), [.58, .36, .02]));
  // 一雙木筷與筷架
  g.add(mk(T, rbox(T, .14, .06, .22, .02, 2), mat(T, '#42a5f5', { roughness: .35 }), [.48, .03, .76]));
  [-.05, .05].forEach(dz => {
    g.add(mk(T, capsule(T, .02, 1.48, 10), mat(T, '#d7a86e', { roughness: .55 }), [0, .06, .76 + dz], [0, 0, 90 * D]));
  });
  return g;
});

// 10. 小籠包
W3D.add('xiaolongbao', '小籠包', '食物', T => {
  const g = new T.Group();
  const bamboo = mat(T, '#d9ab72', { roughness: .68 });
  const rim = mat(T, '#b5844a', { roughness: .7 });
  const paper = mat(T, '#fff9eb', { roughness: .8 });
  const bao = mat(T, '#fff6e3', { roughness: .52 });
  const pleat = mat(T, '#f0dfc0', { roughness: .55 });
  // 加高厚實竹蒸籠（貼地 y=0，不再扁平！）
  g.add(mk(T, new T.CylinderGeometry(.92, .92, .56, 30, 1, true), bamboo, [0, .28, 0], [0, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.CylinderGeometry(.9, .9, .18, 30), paper, [0, .14, 0]));
  [.06, .28, .54].forEach(y => {
    g.add(mk(T, new T.TorusGeometry(.92, .055, 12, 32), y === .28 ? rim : bamboo, [0, y, 0], [90 * D, 0, 0]));
  });
  // 5 顆飽滿立體小籠包（含頂部皺褶提結）
  [[0, 0], [.44, .04], [-.44, .04], [0, .44], [0, -.44]].forEach(([x, z]) => {
    g.add(mk(T, lathe(T, [
      [0, 0], [.25, 0], [.28, .14], [.22, .3], [.1, .42], [.06, .48], [0, .46]
    ], 22), bao, [x, .24, z]));
    g.add(mk(T, new T.TorusGeometry(.055, .022, 8, 16), pleat, [x, .68, z], [90 * D, 0, 0]));
  });
  // 蒸籠邊緣一雙木筷與小熱氣球
  [-.06, .06].forEach(dz => {
    g.add(mk(T, capsule(T, .022, 1.56, 10), mat(T, '#8d5b34', { roughness: .55 }), [0, .61, .78 + dz], [0, 0, 90 * D]));
  });
  [[0, .98, 0, .1], [.18, 1.18, .08, .08], [-.14, 1.32, -.06, .065]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 14, 12), mat(T, '#ffffff', { transparent: true, opacity: .65, roughness: .8 }), [x, y, z]));
  });
  return g;
});

// 11. 鳳梨
W3D.add('pineapple', '鳳梨', '食物', T => {
  const g = new T.Group();
  const body = mat(T, '#ffb81c', { roughness: .48 });
  const eye = mat(T, '#d97b16', { roughness: .55 });
  const l1 = mat(T, '#43a047', { roughness: .52 });
  const l2 = mat(T, '#62c45e', { roughness: .52 });
  // 飽滿橢圓鳳梨身（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), body, [0, .68, 0], [0, 0, 0], [.95, 1.24, .95]));
  // 16 顆立體菱格鳳梨鱗目
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + row * .39;
      g.add(mk(T, new T.SphereGeometry(.085, 12, 10), eye, [Math.cos(a) * .48, .48 + row * .38, Math.sin(a) * .48]));
    }
  }
  // 12 片雙層劍形茂密冠芽葉
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const outer = i % 2 === 0;
    const tilt = outer ? 44 * D : 20 * D;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), outer ? l1 : l2, [Math.cos(a) * (outer ? .22 : .12), outer ? 1.48 : 1.62, Math.sin(a) * (outer ? .22 : .12)], [Math.sin(a) * tilt, -a, -Math.cos(a) * tilt], [.52, 2.2, .18]));
  }
  return g;
});

// 12. 披薩
W3D.add('pizza', '披薩', '食物', T => {
  const g = new T.Group();
  const crust = mat(T, '#df9648', { roughness: .62 });
  const cheese = mat(T, '#ffd038', { roughness: .38 });
  const sauce = mat(T, '#d93626', { roughness: .42 });
  const pep = mat(T, '#c92a2a', { roughness: .35 });
  const green = mat(T, '#46a84c', { roughness: .45 });
  const mush = mat(T, '#f5ebd6', { roughness: .6 });
  // 厚實立體披薩切片（微抬 24 度展現豐富配料與厚度，貼地 y=0）
  const p = new T.Group();
  p.position.set(0, .44, 0);
  p.rotation.x = 24 * D;
  const s = new T.Shape();
  s.moveTo(-.78, -.78); s.lineTo(.78, -.78); s.lineTo(0, .9); s.closePath();
  p.add(mk(T, new T.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }), crust, [0, 0, 0], [90 * D, 0, 0]));
  const s2 = new T.Shape();
  s2.moveTo(-.68, -.68); s2.lineTo(.68, -.68); s2.lineTo(0, .82); s2.closePath();
  p.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: false }), sauce, [0, .04, 0], [90 * D, 0, 0]));
  p.add(mk(T, new T.ExtrudeGeometry(s2, { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 2 }), cheese, [0, .08, 0], [90 * D, 0, 0]));
  // 蓬鬆烤餅皮外緣
  p.add(mk(T, capsule(T, .15, 1.48, 18), crust, [0, .04, -.76], [0, 0, 90 * D]));
  // 6 片義式臘腸、青椒圈、蘑菇片與融化起司滴
  [[-.3, -.42], [.3, -.42], [0, -.12], [-.18, .22], [.18, .22], [0, .54]].forEach(([x, z]) => {
    p.add(mk(T, new T.CylinderGeometry(.13, .13, .045, 18), pep, [x, .11, z]));
  });
  [[-.02, -.48], [.26, -.08], [-.28, -.06], [.04, .34]].forEach(([x, z]) => {
    p.add(mk(T, new T.TorusGeometry(.085, .024, 8, 16), green, [x, .115, z], [90 * D, 0, 0]));
  });
  [[-.42, -.46], [.42, -.44], [0, .08]].forEach(([x, z]) => {
    p.add(mk(T, new T.SphereGeometry(.075, 14, 10), mush, [x, .115, z], [0, 0, 0], [1.2, .45, 1]));
  });
  g.add(p);
  return g;
});

// 13. 飯糰
W3D.add('onigiri', '飯糰', '食物', T => {
  const g = new T.Group();
  const rice = mat(T, '#fafaf8', { roughness: .75 });
  const nori = mat(T, '#1e2b22', { roughness: .65 });
  const salmon = mat(T, '#ff8666', { roughness: .48 });
  const dark = mat(T, '#1f1c1b', { roughness: .1 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤三角飯糰主體（貼地 y=0）
  const s = new T.Shape();
  s.moveTo(-.66, 0); s.quadraticCurveTo(-.78, .1, -.66, .3);
  s.lineTo(-.12, 1.18); s.quadraticCurveTo(0, 1.32, .12, 1.18);
  s.lineTo(.66, .3); s.quadraticCurveTo(.78, .1, .66, 0); s.closePath();
  g.add(mk(T, new T.ExtrudeGeometry(s, { depth: .44, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 4 }), rice, [0, .09, -.22]));
  // 下方海苔片
  g.add(mk(T, rbox(T, .66, .54, .65, .04, 3), nori, [0, .28, 0]));
  // 頂部鮭魚鬆與可愛微笑臉
  [[-.06, 1.36, 0], [.06, 1.34, .03], [0, 1.39, -.03]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.095, 14, 12), salmon, [x, y, z]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [s * .2, .8, .31]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .185, .82, .365]));
    g.add(mk(T, new T.SphereGeometry(.07, 14, 10), mat(T, '#ff9aa8', { roughness: .5 }), [s * .33, .69, .29], [0, 0, 0], [1.15, .65, .4]));
  });
  g.add(mk(T, tube(T, [[-.08, .72, .32], [0, .68, .34], [.08, .72, .32]], .016, 10, 8, false), dark));
  // 表面點綴黑芝麻
  [[-.34, .92], [.34, .92], [-.18, 1.08], [.18, 1.08], [-.44, .58], [.44, .58]].forEach(([x, y]) => {
    g.add(mk(T, new T.SphereGeometry(.024, 10, 8), dark, [x, y, .31]));
  });
  return g;
});

// 14. 足球
W3D.add('soccer_ball', '足球', '運動與玩具', T => {
  const g = new T.Group();
  const white = mat(T, '#fafafa', { roughness: .35 });
  const black = mat(T, '#212529', { roughness: .42 });
  // 圓滑足球本體（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.68, 32, 24), white, [0, .68, 0]));
  // 12 塊黑色正五邊形貼片 + 6 條白色拼接縫
  const dirs = [
    [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1],
    [.65, .65, .38], [-.65, .65, .38], [.65, -.65, .38], [-.65, -.65, .38],
    [.65, .65, -.38], [-.65, .65, -.38], [.65, -.65, -.38], [-.65, -.65, -.38]
  ];
  dirs.forEach(([dx, dy, dz]) => {
    const v = new T.Vector3(dx, dy, dz).normalize().multiplyScalar(.665);
    const m = mk(T, new T.CylinderGeometry(.2, .2, .06, 5), black, [v.x, .68 + v.y, v.z]);
    m.lookAt(v.x * 2, .68 + v.y * 2, v.z * 2);
    m.rotateX(90 * D);
    g.add(m);
  });
  for (let i = 0; i < 3; i++) {
    g.add(mk(T, new T.TorusGeometry(.682, .01, 8, 32), mat(T, '#cfd8dc', { roughness: .5 }), [0, .68, 0], [i === 1 ? 90 * D : 0, i === 2 ? 90 * D : 0, 0]));
  }
  return g;
});

// 15. 籃球
W3D.add('basketball', '籃球', '運動與玩具', T => {
  const g = new T.Group();
  const orange = mat(T, '#ef6c14', { roughness: .58 });
  const seam = mat(T, '#1e1c1a', { roughness: .5 });
  // 圓滑籃球直接立於 y=0（無多餘底座）
  g.add(mk(T, new T.SphereGeometry(.68, 32, 24), orange, [0, .68, 0]));
  // 經典籃球十字與雙側弧形縫線
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0]));
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.682, .022, 10, 36), seam, [0, .68, 0], [0, 90 * D, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.46, .022, 10, 30), seam, [s * .5, .68, 0], [0, 90 * D, 0]));
  });
  // 氣嘴孔與環繞紋理點
  g.add(mk(T, new T.CylinderGeometry(.032, .032, .02, 14), seam, [0, 1.355, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 22.5 * D;
    g.add(mk(T, new T.SphereGeometry(.024, 10, 8), mat(T, '#d85c08', { roughness: .6 }), [Math.cos(a) * .675, .68 + Math.sin(a) * .2, Math.sin(a) * .64]));
  }
  return g;
});

// 16. 棒球和球棒
W3D.add('baseball_set', '棒球和球棒', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#deb072', { roughness: .48 });
  const grip = mat(T, '#263238', { roughness: .75 });
  const ball = mat(T, '#fafafa', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .5 });
  // 無大圓盤底座！木質球棒自然斜躺在地上（貼地 y=0）
  const bat = new T.Group();
  bat.position.set(-.1, .16, -.12);
  bat.rotation.set(0, -18 * D, 84 * D);
  bat.add(mk(T, lathe(T, [
    [0, 0], [.095, 0], [.095, .06], [.058, .08], [.058, .66],
    [.13, 1.48], [.145, 1.82], [.11, 1.92], [0, 1.94]
  ], 26), wood, [0, -.95, 0]));
  bat.add(mk(T, new T.CylinderGeometry(.062, .062, .56, 20), grip, [0, -.58, 0]));
  [-.82, -.66, -.5, -.34].forEach(y => {
    bat.add(mk(T, new T.TorusGeometry(.064, .01, 8, 18), mat(T, '#455a64', { roughness: .7 }), [0, y, 0], [90 * D, 0, 0]));
  });
  g.add(bat);
  // 白色棒球與立體紅縫線（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.26, 26, 20), ball, [.36, .26, .34]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 10, 26), red, [.48, .26, .34], [0, 90 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.21, .016, 10, 26), red, [.24, .26, .34], [0, 90 * D, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, rbox(T, .04, .014, .014, .004, 2), red, [.48, .26 + Math.sin(a) * .21, .34 + Math.cos(a) * .21], [a, 0, 0]));
  }
  return g;
});

// 17. 羽球拍
W3D.add('badminton_racket', '羽球拍', '運動與玩具', T => {
  const g = new T.Group();
  const frame = mat(T, '#2484e5', { roughness: .32, metalness: .3 });
  const accent = mat(T, '#ffca28', { roughness: .35 });
  const grip = mat(T, '#263238', { roughness: .75 });
  const str = mat(T, '#eceff1', { roughness: .5 });
  const white = mat(T, '#ffffff', { roughness: .55 });
  // 無大圓盤底座！羽球拍直接平斜放於地面 y=0，一旁放著精緻羽毛球
  const r = new T.Group();
  r.position.set(-.14, .09, .08);
  r.rotation.set(82 * D, 0, -18 * D);
  r.add(mk(T, capsule(T, .062, .42, 16), grip, [0, -.72, 0]));
  r.add(mk(T, new T.CylinderGeometry(.07, .07, .05, 16), accent, [0, -.96, 0]));
  r.add(mk(T, capsule(T, .026, .66, 12), mat(T, '#cfd8dc', { metalness: .72, roughness: .22 }), [0, -.12, 0]));
  r.add(mk(T, new T.TorusGeometry(.44, .036, 12, 32), frame, [0, .68, 0], [0, 0, 0], [.82, 1.08, 1]));
  // 細緻拍網線（縱 5 條 + 橫 5 條）
  [-.24, -.12, 0, .12, .24].forEach(x => {
    r.add(mk(T, capsule(T, .006, .78 - Math.abs(x) * .8, 6), str, [x, .68, 0]));
  });
  [-.3, -.15, 0, .15, .3].forEach(y => {
    r.add(mk(T, capsule(T, .006, .64 - Math.abs(y) * .5, 6), str, [0, .68 + y, 0], [0, 0, 90 * D]));
  });
  g.add(r);
  // 羽毛球（軟木球頭 + 紅條紋 + 8 根立體羽毛，貼地 y=0）
  const sc = new T.Group();
  sc.position.set(.58, .12, .38);
  sc.rotation.z = -18 * D;
  sc.add(mk(T, new T.SphereGeometry(.11, 18, 14), white));
  sc.add(mk(T, new T.TorusGeometry(.108, .016, 8, 18), mat(T, '#e53935', { roughness: .4 }), [0, .06, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    sc.add(mk(T, capsule(T, .016, .32, 8), white, [Math.cos(a) * .13, .22, Math.sin(a) * .13], [Math.sin(a) * 26 * D, 0, -Math.cos(a) * 26 * D]));
  }
  sc.add(mk(T, new T.TorusGeometry(.19, .012, 8, 20), white, [0, .32, 0], [90 * D, 0, 0]));
  g.add(sc);
  return g;
});

// 18. 積木
W3D.add('building_blocks', '積木', '運動與玩具', T => {
  const g = new T.Group();
  const m = c => mat(T, c, { roughness: .45 });
  // 圓潤原木感彩色積木城堡（全部使用 rbox，貼地 y=0）
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#ef5350'), [-.58, .27, 0]));
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#42a5f5'), [0, .27, 0]));
  g.add(mk(T, rbox(T, .54, .54, .54, .06, 3), m('#66bb6a'), [.58, .27, 0]));
  // 積木上的凸起圓點裝飾
  [-.58, 0, .58].forEach((x, i) => {
    g.add(mk(T, new T.CylinderGeometry(.11, .11, .04, 18), m('#ffffff'), [x, .27, .275], [90 * D, 0, 0]));
  });
  // 中層橫樑、圓柱與拱門感
  g.add(mk(T, rbox(T, 1.2, .26, .48, .05, 3), m('#ffca28'), [-.26, .67, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .56, 22), m('#ab47bc'), [.58, .82, 0]));
  g.add(mk(T, rbox(T, .48, .48, .48, .05, 3), m('#ff7043'), [-.26, 1.04, 0]));
  g.add(mk(T, new T.ConeGeometry(.4, .5, 4), m('#26c6da'), [-.26, 1.53, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.ConeGeometry(.28, .44, 22), m('#ec407a'), [.58, 1.32, 0]));
  // 前方散落的小積木與小木球（貼地 y=0）
  g.add(mk(T, rbox(T, .34, .34, .34, .05, 3), m('#ffee58'), [-.44, .17, .66], [0, 22 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .34, 20), m('#29b6f6'), [.28, .17, .68]));
  g.add(mk(T, new T.SphereGeometry(.14, 18, 14), m('#ff8a80'), [-.06, .14, .74]));
  return g;
});

// 19. 陀螺
W3D.add('spinning_top', '陀螺', '運動與玩具', T => {
  const g = new T.Group();
  const wood = mat(T, '#ecc082', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const blue = mat(T, '#2484e5', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .35 });
  const green = mat(T, '#46a84c', { roughness: .35 });
  const metal = mat(T, '#dce4e8', { metalness: .8, roughness: .18 });
  // 圓滑旋轉體（lathe）台灣彩繪木陀螺（尖端立於 y=0）
  g.add(mk(T, new T.ConeGeometry(.085, .28, 22), metal, [0, .14, 0], [180 * D, 0, 0]));
  g.add(mk(T, lathe(T, [
    [.08, .22], [.22, .38], [.46, .62], [.66, .88], [.68, 1.02],
    [.56, 1.2], [.34, 1.3], [.1, 1.34]
  ], 32), wood));
  // 亮麗彩色漆紋環（5 環）
  g.add(mk(T, new T.TorusGeometry(.56, .035, 10, 30), green, [0, .74, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.67, .042, 12, 32), red, [0, .92, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.65, .038, 12, 32), yellow, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.56, .036, 12, 30), blue, [0, 1.17, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.36, .028, 10, 26), red, [0, 1.28, 0], [90 * D, 0, 0]));
  // 頂部圓潤握柄與球頭
  g.add(mk(T, capsule(T, .09, .28, 16), red, [0, 1.48, 0]));
  g.add(mk(T, new T.SphereGeometry(.125, 20, 16), yellow, [0, 1.68, 0]));
  // 6 顆彩點裝飾
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), mat(T, '#ffffff', { roughness: .3 }), [Math.cos(a) * .46, 1.24, Math.sin(a) * .46]));
  }
  return g;
});

// 20. 泰迪熊
W3D.add('teddy_bear', '泰迪熊', '運動與玩具', T => {
  const g = new T.Group();
  const fur = mat(T, '#bf7d4b', { roughness: .84 });
  const light = mat(T, '#f5d9b8', { roughness: .82 });
  const bow = mat(T, '#e53935', { roughness: .52 });
  const dark = mat(T, '#241913', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 柔軟坐姿身體與淺色肚皮（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.52, 28, 22), fur, [0, .54, -.04], [0, 0, 0], [1.02, 1.08, .94]));
  g.add(mk(T, new T.SphereGeometry(.34, 24, 18), light, [0, .52, .26], [0, 0, 0], [.92, 1.02, .68]));
  // 自然接合的胖胖手腳、腳底肉球
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .17, .3, 18), fur, [s * .35, .19, .32], [84 * D, s * 22 * D, 0]));
    g.add(mk(T, new T.SphereGeometry(.14, 18, 14), light, [s * .45, .19, .54], [0, 0, 0], [1, 1.08, .42]));
    g.add(mk(T, capsule(T, .135, .32, 16), fur, [s * .48, .82, .12], [36 * D, 0, -s * 32 * D]));
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), light, [s * .58, .66, .26]));
  });
  // 胸前立體紅領結
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), bow, [-.12, 1.02, .38], [0, 0, 14 * D], [1.2, .85, .55]));
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), bow, [.12, 1.02, .38], [0, 0, -14 * D], [1.2, .85, .55]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), bow, [0, 1.02, .41]));
  // 圓頭、圓耳、淺色吻部、有神大眼與微笑
  g.add(mk(T, new T.SphereGeometry(.43, 28, 22), fur, [0, 1.38, .04], [0, 0, 0], [1.06, .98, .98]));
  g.add(mk(T, new T.SphereGeometry(.18, 22, 16), light, [0, 1.3, .4], [0, 0, 0], [1.14, .9, .88]));
  g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [0, 1.36, .55], [0, 0, 0], [1.2, .85, .8]));
  g.add(mk(T, tube(T, [[-.08, 1.24, .54], [0, 1.21, .56], [.08, 1.24, .54]], .015, 10, 8, false), dark));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 20, 16), fur, [s * .35, 1.74, 0]));
    g.add(mk(T, new T.SphereGeometry(.09, 16, 12), light, [s * .35, 1.74, .09]));
    g.add(mk(T, new T.SphereGeometry(.075, 18, 14), dark, [s * .16, 1.44, .41]));
    g.add(mk(T, new T.SphereGeometry(.024, 12, 10), white, [s * .145, 1.465, .475]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), mat(T, '#ff9aa8', { roughness: .6 }), [s * .28, 1.32, .37], [0, 0, 0], [1.1, .65, .45]));
  });
  // 小圓尾
  g.add(mk(T, new T.SphereGeometry(.13, 16, 12), fur, [0, .32, -.52]));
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
  const wood = mat(T, '#8d5b34', { roughness: .6 });
  const str = mat(T, '#f5f5f5', { roughness: .6 });
  // 小巧木質線軸底座（貼地 y=0，無大綠盤）
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .05, 20), wood, [0, .025, 0]));
  g.add(mk(T, new T.CylinderGeometry(.12, .12, .24, 18), str, [0, .14, 0]));
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .05, 20), wood, [0, .26, 0]));
  // 連接風箏的細線
  g.add(mk(T, tube(T, [[0, .28, 0], [.06, .62, .06], [0, 1.0, 0]], .018, 14, 8, false), str));
  // 經典四色菱形風箏面（圓潤分塊 + 邊框）
  const sh1 = new T.Shape(); sh1.moveTo(0, .72); sh1.lineTo(-.56, .16); sh1.lineTo(0, .16); sh1.closePath();
  const sh2 = new T.Shape(); sh2.moveTo(0, .72); sh2.lineTo(.56, .16); sh2.lineTo(0, .16); sh2.closePath();
  const sh3 = new T.Shape(); sh3.moveTo(0, -.78); sh3.lineTo(-.56, .16); sh3.lineTo(0, .16); sh3.closePath();
  const sh4 = new T.Shape(); sh4.moveTo(0, -.78); sh4.lineTo(.56, .16); sh4.lineTo(0, .16); sh4.closePath();
  const ext = { depth: .04, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, bevelSegments: 2 };
  g.add(mk(T, new T.ExtrudeGeometry(sh1, ext), mat(T, '#ef5350', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh2, ext), mat(T, '#ffca28', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh3, ext), mat(T, '#42a5f5', { roughness: .42 }), [0, 1.38, -.02]));
  g.add(mk(T, new T.ExtrudeGeometry(sh4, ext), mat(T, '#66bb6a', { roughness: .42 }), [0, 1.38, -.02]));
  // 十字竹骨架與中心結
  g.add(mk(T, capsule(T, .022, 1.46, 10), wood, [0, 1.35, .03]));
  g.add(mk(T, capsule(T, .022, 1.08, 10), wood, [0, 1.54, .03], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { roughness: .4 }), [0, 1.54, .04]));
  // 飄逸尾巴與 4 個雙瓣蝴蝶結
  g.add(mk(T, tube(T, [[0, .6, 0], [.24, .46, .06], [-.18, .28, -.04], [.22, .12, .04], [.06, .04, .02]], .018, 22, 8, false), str));
  [['#ef5350', .18, .48, .06], ['#ffca28', -.14, .3, -.04], ['#ab47bc', .18, .14, .04], ['#26c6da', .08, .05, .02]].forEach(([c, x, y, z]) => {
    const bm = mat(T, c, { roughness: .45 });
    g.add(mk(T, new T.ConeGeometry(.07, .12, 10), bm, [x - .07, y, z], [0, 0, -90 * D]));
    g.add(mk(T, new T.ConeGeometry(.07, .12, 10), bm, [x + .07, y, z], [0, 0, 90 * D]));
    g.add(mk(T, new T.SphereGeometry(.035, 10, 8), bm, [x, y, z]));
  });
  return g;
});

// 2. 溜溜球
W3D.add('yoyo', '溜溜球', '運動與玩具', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .28 });
  const yellow = mat(T, '#ffca28', { roughness: .32 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .2 });
  // 圓滑旋轉體雙側球殼（直立於 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.CylinderGeometry(.56, .48, .22, 30), red, [0, .56, s * .22], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.53, .055, 12, 30), yellow, [0, .56, s * .28]));
    g.add(mk(T, new T.CylinderGeometry(.38, .38, .04, 26), yellow, [0, .56, s * .33], [90 * D, 0, 0]));
    g.add(mk(T, new T.TorusGeometry(.28, .022, 10, 24), white, [0, .56, s * .35]));
    g.add(mk(T, new T.OctahedronGeometry(.17, 0), red, [0, .56, s * .36], [0, 0, 0], [1, 1, .3]));
    g.add(mk(T, new T.SphereGeometry(.055, 14, 12), metal, [0, .56, s * .38]));
  });
  // 中央金屬軸心與繞線
  g.add(mk(T, new T.CylinderGeometry(.22, .22, .26, 24), white, [0, .56, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .3, 18), metal, [0, .56, 0], [90 * D, 0, 0]));
  // 優雅捲線與手指套環
  g.add(mk(T, tube(T, [[0, .78, 0], [.26, 1.06, .04], [.06, 1.38, -.02], [.1, 1.54, 0]], .022, 20, 8, false), white));
  g.add(mk(T, new T.TorusGeometry(.12, .024, 10, 22), white, [.1, 1.66, 0]));
  return g;
});

// 3. 魔術方塊
W3D.add('rubiks_cube', '魔術方塊', '運動與玩具', T => {
  const g = new T.Group();
  const core = mat(T, '#1c1e22', { roughness: .55 });
  // 黑色核心只露出細縫（貼地 y=0）
  g.add(mk(T, rbox(T, 1.04, 1.04, 1.04, .06, 3), core, [0, .56, 0]));
  // 6 面完整 3×3 彩色圓角小方塊（共 54 塊彩色磚 + 1 核心 = 55 零件，完全解決全黑問題！）
  const faces = [
    ['#e63946', [0, 0, .535]],   // 前 紅
    ['#ff8c24', [0, 0, -.535]],  // 後 橘
    ['#2563eb', [.535, 0, 0]],   // 右 藍
    ['#22c55e', [-.535, 0, 0]],  // 左 綠
    ['#ffffff', [0, .535, 0]],   // 上 白
    ['#ffd43b', [0, -.535, 0]]   // 下 黃
  ];
  faces.forEach(([col, [nx, ny, nz]]) => {
    const m = mat(T, col, { roughness: .26 });
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        let px = 0, py = .56, pz = 0, w = .31, h = .31, d = .31;
        if (nz !== 0) { px = a * .345; py = .56 + b * .345; pz = nz; d = .06; }
        else if (nx !== 0) { px = nx; py = .56 + b * .345; pz = a * .345; w = .06; }
        else { px = a * .345; py = .56 + ny; pz = b * .345; h = .06; }
        g.add(mk(T, rbox(T, w, h, d, .025, 2), m, [px, py, pz]));
      }
    }
  });
  return g;
});

// 4. 聖誕樹
W3D.add('christmas_tree', '聖誕樹', '節慶', T => {
  const g = new T.Group();
  const trunk = mat(T, '#6d4c41', { roughness: .78 });
  const g1 = mat(T, '#2b7a3d', { roughness: .65 });
  const g2 = mat(T, '#39964a', { roughness: .65 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22, emissive: '#ffb300', emissiveIntensity: .35 });
  // 圓潤木盆與樹幹（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.32, .26, .28, 22), mat(T, '#c62828', { roughness: .45 }), [0, .14, 0]));
  g.add(mk(T, new T.CylinderGeometry(.18, .22, .34, 20), trunk, [0, .38, 0]));
  // 三層圓潤聖誕樹冠與雪白邊緣
  g.add(mk(T, new T.ConeGeometry(.96, .92, 26), g1, [0, .92, 0]));
  g.add(mk(T, new T.ConeGeometry(.76, .84, 26), g2, [0, 1.44, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .76, 24), g1, [0, 1.94, 0]));
  // 頂部閃耀大金星
  g.add(mk(T, new T.OctahedronGeometry(.22, 0), gold, [0, 2.44, 0]));
  // 12 顆亮面彩球 + 2 道金色綵帶環
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#ec407a'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const layer = i % 3;
    const r = layer === 0 ? .72 : (layer === 1 ? .52 : .32);
    const y = layer === 0 ? .78 : (layer === 1 ? 1.34 : 1.84);
    g.add(mk(T, new T.SphereGeometry(.088, 16, 12), mat(T, cols[i % 4], { metalness: .48, roughness: .22 }), [Math.cos(a) * r, y, Math.sin(a) * r]));
  }
  g.add(mk(T, new T.TorusGeometry(.64, .028, 10, 28), gold, [0, 1.0, 0], [80 * D, 12 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.44, .025, 10, 26), gold, [0, 1.54, 0], [100 * D, -12 * D, 0]));
  // 樹下 3 份圓角禮物盒（貼地 y=0）
  [[-.54, .14, .44, '#ef5350', '#ffca28'], [.48, .12, .48, '#42a5f5', '#ffffff'], [.04, .11, .62, '#ab47bc', '#ffd54f']].forEach(([x, y, z, bc, rc]) => {
    g.add(mk(T, rbox(T, y * 2.2, y * 2, y * 2.2, .03, 2), mat(T, bc, { roughness: .4 }), [x, y, z]));
    g.add(mk(T, rbox(T, y * 2.3, y * 2.08, .06, .01, 2), mat(T, rc, { roughness: .35 }), [x, y, z]));
  });
  return g;
});

// 5. 禮物盒
W3D.add('gift_box', '禮物盒', '節慶', T => {
  const g = new T.Group();
  const box = mat(T, '#ef5350', { roughness: .38 });
  const lid = mat(T, '#e53935', { roughness: .35 });
  const ribbon = mat(T, '#ffd24d', { roughness: .32, metalness: .25 });
  const knot = mat(T, '#ffb300', { roughness: .3, metalness: .3 });
  // 圓角方形盒身與盒蓋（貼地 y=0）
  g.add(mk(T, rbox(T, 1.12, .92, 1.12, .08, 4), box, [0, .46, 0]));
  g.add(mk(T, rbox(T, 1.24, .24, 1.24, .06, 4), lid, [0, 1.0, 0]));
  // 十字圓角緞帶
  g.add(mk(T, rbox(T, .22, .94, 1.16, .02, 2), ribbon, [0, .47, 0]));
  g.add(mk(T, rbox(T, 1.16, .94, .22, .02, 2), ribbon, [0, .47, 0]));
  g.add(mk(T, rbox(T, .24, .26, 1.28, .02, 2), ribbon, [0, 1.01, 0]));
  g.add(mk(T, rbox(T, 1.28, .26, .24, .02, 2), ribbon, [0, 1.01, 0]));
  // 蓬鬆四環立體大蝴蝶結 + 雙尾垂帶
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 45 * D;
    g.add(mk(T, new T.TorusGeometry(.21, .068, 14, 22), ribbon, [Math.cos(a) * .22, 1.28, Math.sin(a) * .22], [Math.sin(a) * 42 * D, a, 0]));
  }
  g.add(mk(T, new T.SphereGeometry(.12, 18, 14), knot, [0, 1.24, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[0, 1.22, .04], [s * .28, 1.16, .34], [s * .44, 1.12, .56]], .04, 14, 8, false), ribbon));
  });
  // 盒身圓點花紋（8 顆）
  [[-.34, .34], [.34, .34], [-.34, .66], [.34, .66]].forEach(([x, y]) => {
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .03, 16), mat(T, '#ffcdd2', { roughness: .4 }), [x, y, .565], [90 * D, 0, 0]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .03, 16), mat(T, '#ffcdd2', { roughness: .4 }), [.565, y, x], [0, 0, 90 * D]));
  });
  return g;
});

// 6. 南瓜燈
W3D.add('jack_o_lantern', '南瓜燈', '節慶', T => {
  const g = new T.Group();
  const o1 = mat(T, '#ff7315', { roughness: .4 });
  const o2 = mat(T, '#f56200', { roughness: .42 });
  const glow = mat(T, '#fff59d', { emissive: '#ffca28', emissiveIntensity: .9, roughness: .2 });
  const stem = mat(T, '#33691e', { roughness: .7 });
  const leaf = mat(T, '#558b2f', { roughness: .6 });
  // 8 瓣圓潤飽滿南瓜瓜身（貼地 y=0）
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.56, 22, 18), i % 2 ? o1 : o2, [Math.cos(a) * .24, .56, Math.sin(a) * .24], [0, 0, 0], [.88, 1, .88]));
  }
  // 彎曲南瓜蒂、藤蔓與小綠葉
  g.add(mk(T, tube(T, [[0, 1.06, 0], [.02, 1.24, -.04], [.14, 1.38, -.08]], .085, 16, 12, false), stem));
  g.add(mk(T, tube(T, [[.06, 1.12, .06], [.26, 1.18, .18], [.38, 1.12, .1], [.32, 1.22, .02]], .022, 18, 8, false), leaf));
  g.add(mk(T, new T.SphereGeometry(.16, 16, 12), leaf, [-.22, 1.14, .08], [0, 0, 24 * D], [1.2, .25, .8]));
  // 發亮俏皮三角眼、小鼻與鋸齒大笑嘴（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.ConeGeometry(.14, .22, 3), glow, [s * .28, .72, .7], [0, 0, 0], [1, 1, .35]));
  });
  g.add(mk(T, new T.ConeGeometry(.095, .15, 3), glow, [0, .54, .75], [0, 0, 0], [1, 1, .35]));
  g.add(mk(T, rbox(T, .62, .18, .1, .04, 3), glow, [0, .34, .7]));
  [-.16, .16].forEach(x => {
    g.add(mk(T, rbox(T, .1, .09, .12, .02, 2), o1, [x, .4, .71]));
  });
  g.add(mk(T, rbox(T, .1, .08, .12, .02, 2), o1, [0, .28, .71]));
  return g;
});

// 7. 紅燈籠
W3D.add('red_lantern', '紅燈籠', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#e01b24', { roughness: .32, emissive: '#b71c1c', emissiveIntensity: .38 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const wood = mat(T, '#543528', { roughness: .55 });
  const tassel = mat(T, '#ff1744', { roughness: .6 });
  // 中式圓角展示木架（貼地 y=0）
  g.add(mk(T, rbox(T, .86, .1, .52, .03, 3), wood, [0, .05, 0]));
  g.add(mk(T, capsule(T, .048, 1.84, 14), wood, [-.56, .98, 0]));
  g.add(mk(T, capsule(T, .044, .82, 14), wood, [-.18, 1.88, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 12), gold, [.24, 1.88, 0]));
  g.add(mk(T, new T.SphereGeometry(.07, 14, 12), gold, [-.56, 1.92, 0]));
  // 圓潤飽滿大紅燈籠與金色上下帽環
  g.add(mk(T, new T.SphereGeometry(.5, 28, 22), red, [.1, 1.18, 0], [0, 0, 0], [1.08, .88, 1.08]));
  g.add(mk(T, new T.CylinderGeometry(.25, .28, .12, 24), gold, [.1, 1.62, 0]));
  g.add(mk(T, new T.CylinderGeometry(.28, .25, .12, 24), gold, [.1, .74, 0]));
  // 6 條金色立體燈籠筋
  for (let i = 0; i < 6; i++) {
    g.add(mk(T, new T.TorusGeometry(.525, .016, 10, 28), gold, [.1, 1.18, 0], [0, i * 30 * D, 0], [1, .88, 1]));
  }
  // 吊繩、金珠與飽滿多束紅流蘇
  g.add(mk(T, capsule(T, .02, .2, 10), gold, [.1, 1.76, 0]));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 12), gold, [.1, .64, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, capsule(T, .024, .32, 8), tassel, [.1 + Math.cos(a) * .045, .44, Math.sin(a) * .045]));
  }
  return g;
});

// 8. 粽子
W3D.add('zongzi', '粽子', '節慶', T => {
  const g = new T.Group();
  const leaf1 = mat(T, '#3a8c40', { roughness: .58 });
  const leaf2 = mat(T, '#4ea84f', { roughness: .58 });
  const leaf3 = mat(T, '#2b6e30', { roughness: .62 });
  const twine = mat(T, '#f5e0b8', { roughness: .75 });
  // 寫實立體三角錐（四面體感）主粽子，直接穩坐於 y=0（無大圓盤）
  const z1 = new T.Group();
  z1.position.set(-.12, 0, .06);
  z1.rotation.y = 18 * D;
  // 3 層疊包綠色竹葉角錐（圓角修邊）
  z1.add(mk(T, new T.ConeGeometry(.74, .96, 3), leaf1, [0, .48, 0]));
  z1.add(mk(T, new T.ConeGeometry(.76, .42, 3), leaf2, [0, .21, 0], [0, 5 * D, 0]));
  z1.add(mk(T, new T.ConeGeometry(.42, .56, 3), leaf3, [0, .7, 0], [0, -6 * D, 0]));
  // 3 條自然貼合的草繩綁帶 + 頂部蝴蝶繩結
  [0, 120 * D, 240 * D].forEach(ry => {
    z1.add(mk(T, tube(T, [[0, .96, 0], [Math.cos(ry) * .46, .34, Math.sin(ry) * .46], [0, .04, 0]], .026, 16, 8, false), twine));
  });
  z1.add(mk(T, new T.TorusGeometry(.42, .026, 10, 24), twine, [0, .38, 0], [90 * D, 0, 0]));
  z1.add(mk(T, new T.SphereGeometry(.055, 14, 10), twine, [0, .97, 0]));
  z1.add(mk(T, new T.TorusGeometry(.085, .02, 8, 16), twine, [-.07, 1.03, 0], [0, 0, 35 * D]));
  z1.add(mk(T, new T.TorusGeometry(.085, .02, 8, 16), twine, [.07, 1.03, 0], [0, 0, -35 * D]));
  g.add(z1);
  // 旁邊斜靠第二顆小粽子 + 展開的長竹葉尾
  const z2 = new T.Group();
  z2.position.set(.54, 0, -.12);
  z2.rotation.y = -28 * D;
  z2.add(mk(T, new T.ConeGeometry(.48, .66, 3), leaf2, [0, .33, 0]));
  z2.add(mk(T, new T.TorusGeometry(.28, .02, 8, 20), twine, [0, .26, 0], [90 * D, 0, 0]));
  z2.add(mk(T, new T.SphereGeometry(.04, 12, 8), twine, [0, .67, 0]));
  g.add(z2);
  g.add(mk(T, new T.SphereGeometry(.34, 16, 10), leaf3, [-.56, .04, .34], [0, 28 * D, 0], [1.4, .12, .5]));
  g.add(mk(T, new T.SphereGeometry(.28, 16, 10), leaf1, [.58, .04, .32], [0, -32 * D, 0], [1.3, .12, .45]));
  return g;
});

// 9. 月餅
W3D.add('mooncake', '月餅', '節慶', T => {
  const g = new T.Group();
  const crust = mat(T, '#cf7d34', { roughness: .42 });
  const top = mat(T, '#e69f4c', { roughness: .38 });
  const stamp = mat(T, '#f2bb6e', { roughness: .35 });
  const plate = mat(T, '#fff9eb', { roughness: .25 });
  // 精緻淺瓷盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.62, 0], [.86, .09], [.84, .12], [.6, .05], [0, .05]], 30), plate));
  // 飽滿月餅主體與 16 道花瓣壓邊
  g.add(mk(T, new T.CylinderGeometry(.6, .62, .46, 30), crust, [0, .28, 0]));
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.add(mk(T, capsule(T, .085, .32, 12), top, [Math.cos(a) * .56, .28, Math.sin(a) * .56]));
  }
  // 餅面精緻雕花環與「月」字浮雕
  g.add(mk(T, new T.TorusGeometry(.44, .035, 10, 28), stamp, [0, .52, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.32, .022, 10, 26), stamp, [0, .525, 0], [90 * D, 0, 0]));
  g.add(mk(T, rbox(T, .28, .04, .28, .03, 2), stamp, [0, .525, 0], [0, 45 * D, 0]));
  g.add(mk(T, rbox(T, .16, .05, .16, .02, 2), crust, [0, .53, 0], [0, 45 * D, 0]));
  return g;
});

// 10. 生日蛋糕
W3D.add('birthday_cake', '生日蛋糕', '節慶', T => {
  const g = new T.Group();
  const plate = mat(T, '#f5f5f5', { roughness: .22 });
  const sponge = mat(T, '#fff4df', { roughness: .6 });
  const pink = mat(T, '#ff9eb5', { roughness: .38 });
  const white = mat(T, '#ffffff', { roughness: .42 });
  const red = mat(T, '#e53935', { roughness: .25 });
  // 蛋糕盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.76, 0], [.96, .08], [.94, .1], [.74, .04], [0, .04]], 30), plate));
  // 雙層蛋糕體與淋面
  g.add(mk(T, new T.CylinderGeometry(.78, .78, .54, 30), sponge, [0, .32, 0]));
  g.add(mk(T, new T.CylinderGeometry(.8, .8, .12, 30), pink, [0, .58, 0]));
  g.add(mk(T, new T.CylinderGeometry(.54, .54, .44, 28), white, [0, .86, 0]));
  g.add(mk(T, new T.CylinderGeometry(.56, .56, .1, 28), pink, [0, 1.06, 0]));
  // 8 顆鮮奶油擠花球 + 8 顆新鮮草莓
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.09, 14, 12), white, [Math.cos(a) * .68, .66, Math.sin(a) * .68]));
    g.add(mk(T, new T.SphereGeometry(.075, 14, 12), red, [Math.cos(a + .39) * .66, .68, Math.sin(a + .39) * .66], [0, 0, 0], [1, 1.25, 1]));
  }
  // 5 根彩色條紋蠟燭與發光火苗
  const cols = ['#42a5f5', '#ffca28', '#66bb6a', '#ab47bc', '#ff7043'];
  [[-.24, .06], [-.1, -.18], [0, .14], [.14, -.16], [.24, .08]].forEach(([x, z], i) => {
    g.add(mk(T, new T.CylinderGeometry(.038, .038, .36, 16), mat(T, cols[i], { roughness: .35 }), [x, 1.28, z]));
    g.add(mk(T, new T.SphereGeometry(.055, 12, 10), mat(T, '#ffeb3b', { emissive: '#ff9800', emissiveIntensity: .95 }), [x, 1.54, z], [0, 0, 0], [.8, 1.5, .8]));
  });
  return g;
});

// 11. 紅包袋
W3D.add('red_envelope', '紅包袋', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#d91620', { roughness: .42 });
  const darkR = mat(T, '#b01018', { roughness: .45 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // Canvas 畫出精緻金色「福」字菱形
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffd24d'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#b01018'; ctx.lineWidth = 10; ctx.strokeRect(16, 16, 224, 224);
    ctx.fillStyle = '#b01018'; ctx.font = 'bold 150px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('福', 128, 138);
  }
  const tex = new T.CanvasTexture(c);
  // 圓角紅包袋直接微傾立於 y=0（無大木塊，旁配 4 枚立體金幣）
  const env = new T.Group();
  env.position.set(0, .68, 0);
  env.rotation.x = -12 * D;
  env.add(mk(T, rbox(T, .92, 1.36, .12, .04, 3), red));
  env.add(mk(T, rbox(T, .94, .05, .14, .02, 2), gold, [0, .66, 0]));
  env.add(mk(T, rbox(T, .94, .05, .14, .02, 2), gold, [0, -.64, 0]));
  env.add(mk(T, new T.ConeGeometry(.44, .34, 4), darkR, [0, .48, .05], [180 * D, 45 * D, 0], [1.42, 1, .16]));
  env.add(mk(T, rbox(T, .44, .44, .04, .03, 2), mat(T, '#ffffff', { map: tex, roughness: .3 }), [0, -.04, .065], [0, 0, 45 * D]));
  env.add(mk(T, new T.CylinderGeometry(.08, .08, .04, 18), gold, [0, .3, .07], [90 * D, 0, 0]));
  g.add(env);
  // 4 枚閃亮立體金元寶/銅錢靠在紅包旁（貼地 y=0）
  [[-.64, .18, .18], [.64, .18, .18], [-.52, .04, .38], [.52, .04, .38]].forEach(([x, y, z], i) => {
    const flat = i >= 2;
    g.add(mk(T, new T.CylinderGeometry(.18, .18, .055, 22), gold, [x, y, z], [flat ? 0 : 90 * D, 0, 0]));
    g.add(mk(T, rbox(T, .08, .07, .07, .01, 2), darkR, [x, y, z]));
  });
  return g;
});

// 12. 雨傘
W3D.add('umbrella', '雨傘', '生活用品', T => {
  const g = new T.Group();
  const handle = mat(T, '#754c32', { roughness: .5 });
  const pole = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const cols = ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a', '#ab47bc', '#ff7043', '#26c6da', '#ec407a'];
  // J 型彎木握把直接貼地立於 y=0（移除多餘圓盤）
  g.add(mk(T, new T.TorusGeometry(.14, .046, 14, 24, Math.PI), handle, [.14, .186, 0], [0, 0, 180 * D]));
  g.add(mk(T, new T.SphereGeometry(.046, 14, 12), handle, [.28, .186, 0]));
  g.add(mk(T, capsule(T, .036, 1.72, 14), pole, [0, 1.04, 0]));
  // 彩虹八片立體傘面 + 8 根銀色傘骨珠
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    g.add(mk(T, new T.ConeGeometry(.98, .48, 8, 1, false, a, Math.PI / 4), mat(T, cols[i], { roughness: .38, side: 2 }), [0, 1.66, 0]));
    g.add(mk(T, new T.SphereGeometry(.035, 12, 10), pole, [Math.cos(a) * .96, 1.42, Math.sin(a) * .96]));
  }
  g.add(mk(T, new T.CylinderGeometry(.07, .07, .12, 16), handle, [0, 1.44, 0]));
  g.add(mk(T, new T.ConeGeometry(.05, .24, 16), handle, [0, 1.98, 0]));
  return g;
});

// 13. 茶壺
W3D.add('teapot', '茶壺', '生活用品', T => {
  const g = new T.Group();
  const ceramic = mat(T, '#26a69a', { roughness: .22 });
  const darkC = mat(T, '#00796b', { roughness: .25 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const tea = mat(T, '#8bc34a', { roughness: .2 });
  // 圓滑旋轉體（lathe）茶壺壺身（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.42, 0], [.46, .08], [.64, .34], [.68, .6], [.58, .88], [.38, 1.04], [.36, 1.08]
  ], 32), ceramic));
  g.add(mk(T, new T.TorusGeometry(.38, .032, 12, 28), gold, [0, 1.06, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.35, 24, 16, 0, Math.PI * 2, 0, Math.PI * .5), ceramic, [0, 1.06, 0], [0, 0, 0], [1, .6, 1]));
  g.add(mk(T, new T.SphereGeometry(.1, 18, 14), gold, [0, 1.3, 0]));
  // S 型優雅壺嘴與弧形壺把
  g.add(mk(T, tube(T, [[.56, .48, 0], [.88, .64, 0], [.98, .92, 0], [1.06, .98, 0]], .088, 22, 14, false), ceramic));
  g.add(mk(T, new T.TorusGeometry(.088, .018, 10, 20), gold, [1.06, .98, 0], [0, 90 * D, 0]));
  g.add(mk(T, tube(T, [[-.56, .84, 0], [-.96, .8, 0], [-.94, .44, 0], [-.58, .38, 0]], .065, 22, 12, false), ceramic));
  // 壺身前側金色花紋裝飾（朝 +z）
  g.add(mk(T, new T.OctahedronGeometry(.12, 0), gold, [0, .58, .68], [0, 0, 0], [1, 1, .3]));
  // 兩只配套小茶杯（帶茶湯與小托盤，貼地 y=0）
  [[.86, .58], [-.78, .6]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.24, .2, .04, 22), darkC, [x, .02, z]));
    g.add(mk(T, lathe(T, [[0, .04], [.14, .04], [.18, .28], [.16, .28], [.13, .08], [0, .08]], 22), ceramic, [x, 0, z]));
    g.add(mk(T, new T.CylinderGeometry(.155, .155, .04, 20), tea, [x, .24, z]));
  });
  return g;
});

// 14. 檯燈
W3D.add('desk_lamp', '檯燈', '生活用品', T => {
  const g = new T.Group();
  const blue = mat(T, '#3a95f0', { roughness: .32 });
  const darkB = mat(T, '#1565c0', { roughness: .38 });
  const metal = mat(T, '#dce4e8', { metalness: .78, roughness: .2 });
  const dark = mat(T, '#2c3a47', { roughness: .42 });
  const bulb = mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .95, roughness: .15 });
  // 圓潤加重底座與電源按鈕（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.52, 0], [.5, .09], [.42, .14], [0, .14]], 28), blue, [0, 0, -.12]));
  g.add(mk(T, rbox(T, .14, .06, .14, .02, 2), mat(T, '#ef5350', { roughness: .35 }), [0, .15, .16]));
  // 雙節可調金屬折臂與圓球關節
  g.add(mk(T, new T.CylinderGeometry(.08, .09, .14, 18), dark, [0, .18, -.2]));
  g.add(mk(T, capsule(T, .04, .78, 12), metal, [0, .54, -.32], [-20 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.09, 18, 14), dark, [0, .94, -.46]));
  g.add(mk(T, capsule(T, .036, .74, 12), metal, [0, 1.24, -.16], [46 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.08, 16, 12), dark, [0, 1.54, .14]));
  // 圓潤燈罩、金邊與溫暖發光燈泡（朝 +z 下照）
  g.add(mk(T, new T.CylinderGeometry(.12, .16, .18, 20), darkB, [0, 1.56, .2], [28 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.4, .44, 28, 1, true), blue, [0, 1.38, .3], [28 * D, 0, 0], [1, 1, 1], { side: 2 }));
  g.add(mk(T, new T.TorusGeometry(.4, .025, 10, 28), mat(T, '#ffd24d', { metalness: .7, roughness: .22 }), [0, 1.19, .4], [118 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.16, 20, 16), bulb, [0, 1.3, .34]));
  // 後方小段電線
  g.add(mk(T, tube(T, [[0, .06, -.6], [.24, .03, -.74], [.44, .03, -.66]], .02, 14, 8, false), dark));
  return g;
});

// 15. 椅子
W3D.add('chair', '椅子', '生活用品', T => {
  const g = new T.Group();
  const wood = mat(T, '#cf9052', { roughness: .55 });
  const darkW = mat(T, '#9c6432', { roughness: .58 });
  const cushion = mat(T, '#42a5f5', { roughness: .72 });
  // 四根圓柱椅腳與橫撐（貼地 y=0）
  [[-.36, .34], [.36, .34], [-.36, -.34], [.36, -.34]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .048, .68, 14), darkW, [x, .39, z]));
  });
  [-.36, .36].forEach(x => {
    g.add(mk(T, capsule(T, .03, .64, 10), darkW, [x, .24, 0], [90 * D, 0, 0]));
  });
  g.add(mk(T, capsule(T, .03, .68, 10), darkW, [0, .24, -.34], [0, 0, 90 * D]));
  // 圓角木椅座與蓬鬆藍色軟坐墊
  g.add(mk(T, rbox(T, .88, .1, .84, .04, 3), wood, [0, .78, 0]));
  g.add(mk(T, rbox(T, .78, .09, .74, .04, 4), cushion, [0, .86, .02]));
  // 椅背雙柱、頂部圓球飾與 3 根弧感橫條
  [-.36, .36].forEach(x => {
    g.add(mk(T, capsule(T, .048, .82, 14), darkW, [x, 1.22, -.34]));
    g.add(mk(T, new T.SphereGeometry(.062, 14, 12), wood, [x, 1.66, -.34]));
  });
  [1.06, 1.3, 1.54].forEach(y => {
    g.add(mk(T, rbox(T, .74, .12, .06, .025, 3), wood, [0, y, -.34]));
  });
  return g;
});

// 16. 書桌
W3D.add('desk', '書桌', '生活用品', T => {
  const g = new T.Group();
  const wood = mat(T, '#deb072', { roughness: .52 });
  const frame = mat(T, '#6e4a32', { roughness: .55 });
  const white = mat(T, '#fafafa', { roughness: .42 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  // 左側兩根圓角桌腳與橫檔（貼地 y=0）
  [[-.84, .44], [-.84, -.44]].forEach(([x, z]) => {
    g.add(mk(T, rbox(T, .1, 1.06, .1, .03, 3), frame, [x, .53, z]));
  });
  g.add(mk(T, rbox(T, .08, .08, .84, .02, 2), frame, [-.84, .22, 0]));
  // 右側圓角三層抽屜櫃與金色拉把
  g.add(mk(T, rbox(T, .58, 1.06, .96, .04, 3), wood, [.62, .53, 0]));
  [.24, .54, .84].forEach(y => {
    g.add(mk(T, rbox(T, .48, .24, .05, .02, 2), white, [.62, y, .49]));
    g.add(mk(T, capsule(T, .02, .14, 10), gold, [.62, y, .53], [0, 0, 90 * D]));
  });
  // 寬大圓角桌面
  g.add(mk(T, rbox(T, 1.96, .1, 1.08, .04, 3), wood, [0, 1.11, 0]));
  // 桌上小物：疊書、筆筒與兩支彩色鉛筆、小盆栽
  g.add(mk(T, rbox(T, .46, .09, .58, .02, 2), mat(T, '#2484e5', { roughness: .45 }), [-.56, 1.2, -.06]));
  g.add(mk(T, rbox(T, .42, .08, .54, .02, 2), mat(T, '#ef5350', { roughness: .45 }), [-.54, 1.28, -.08], [0, 12 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .09, .24, 20), mat(T, '#ffca28', { roughness: .4 }), [.56, 1.28, -.24]));
  g.add(mk(T, capsule(T, .018, .3, 8), mat(T, '#43a047', { roughness: .4 }), [.58, 1.4, -.24], [0, 0, -14 * D]));
  g.add(mk(T, capsule(T, .018, .28, 8), mat(T, '#ef5350', { roughness: .4 }), [.52, 1.38, -.22], [12 * D, 0, 12 * D]));
  g.add(mk(T, new T.CylinderGeometry(.1, .08, .14, 18), mat(T, '#e07a5f', { roughness: .55 }), [.08, 1.23, -.32]));
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), mat(T, '#5ec258', { roughness: .6 }), [.08, 1.36, -.32]));
  return g;
});

// 17. 吉他
W3D.add('guitar', '吉他', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#eba144', { roughness: .35 });
  const side = mat(T, '#c97b28', { roughness: .4 });
  const dark = mat(T, '#4e342e', { roughness: .52 });
  const neck = mat(T, '#8d5b34', { roughness: .55 });
  const gold = mat(T, '#ffd24d', { metalness: .75, roughness: .22 });
  const str = mat(T, '#eceff1', { metalness: .7, roughness: .2 });
  // 小巧金屬吉他架（貼地 y=0）
  g.add(mk(T, rbox(T, .54, .06, .42, .02, 2), mat(T, '#37474f', { metalness: .5, roughness: .35 }), [0, .03, -.04]));
  // 圓潤葫蘆形木吉他琴身
  g.add(mk(T, new T.CylinderGeometry(.48, .48, .24, 30), body, [0, .54, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.36, .36, .24, 28), body, [0, 1.04, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.48, .025, 10, 28), side, [0, .54, .11]));
  // 響孔、金邊裝飾環與琴橋
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .25, 24), mat(T, '#211814', { roughness: .7 }), [0, .92, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.185, .016, 10, 24), gold, [0, .92, .125]));
  g.add(mk(T, rbox(T, .34, .08, .05, .02, 2), dark, [0, .52, .14]));
  // 琴頸、品絲與琴頭
  g.add(mk(T, rbox(T, .17, 1.0, .08, .02, 2), neck, [0, 1.76, .04]));
  g.add(mk(T, rbox(T, .24, .36, .08, .03, 3), dark, [0, 2.38, .04]));
  [1.42, 1.62, 1.82, 2.02].forEach(y => {
    g.add(mk(T, rbox(T, .16, .014, .02, .004, 2), gold, [0, y, .085]));
  });
  // 6 根細緻琴弦與 6 顆金色弦鈕
  [-.05, -.03, -.01, .01, .03, .05].forEach(x => {
    g.add(mk(T, capsule(T, .004, 1.74, 6), str, [x, 1.42, .12]));
  });
  [2.26, 2.38, 2.5].forEach(y => {
    [-1, 1].forEach(s => {
      g.add(mk(T, capsule(T, .022, .12, 8), gold, [s * .16, y, .04], [0, 0, 90 * D]));
    });
  });
  return g;
});

// 18. 鋼琴
W3D.add('piano', '鋼琴', '生活用品', T => {
  const g = new T.Group();
  const black = mat(T, '#1e2228', { roughness: .22, metalness: .15 });
  const white = mat(T, '#ffffff', { roughness: .25 });
  const gold = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  // 亮面烤漆直立式鋼琴（貼地 y=0）
  g.add(mk(T, rbox(T, 1.68, 1.38, .54, .05, 3), black, [0, .69, -.18]));
  g.add(mk(T, rbox(T, 1.74, .08, .6, .03, 3), black, [0, 1.4, -.18]));
  // 鍵盤托架與圓柱前腳
  g.add(mk(T, rbox(T, 1.66, .18, .46, .04, 3), black, [0, .74, .28]));
  [-.72, .72].forEach(x => {
    g.add(mk(T, capsule(T, .05, .58, 14), black, [x, .34, .42]));
  });
  // 白鍵排與 8 顆立體黑鍵
  g.add(mk(T, rbox(T, 1.48, .08, .32, .02, 2), white, [0, .86, .32]));
  [-.62, -.48, -.24, -.1, .04, .28, .42, .56].forEach(x => {
    g.add(mk(T, rbox(T, .072, .09, .19, .015, 2), black, [x, .9, .24]));
  });
  // 譜架、樂譜與 3 支金色踏板
  g.add(mk(T, rbox(T, .74, .44, .04, .02, 2), white, [0, 1.18, .12], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .025, .05, .005, 2), black, [0, 1.24, .14], [-14 * D, 0, 0]));
  g.add(mk(T, rbox(T, .54, .025, .05, .005, 2), black, [0, 1.12, .11], [-14 * D, 0, 0]));
  [-.16, 0, .16].forEach(x => {
    g.add(mk(T, rbox(T, .065, .04, .18, .015, 2), gold, [x, .08, .16]));
  });
  // 鋼琴旁可愛小琴凳（貼地 y=0）
  g.add(mk(T, rbox(T, .68, .1, .34, .04, 3), black, [0, .48, .92]));
  [[-.28, .8], [.28, .8], [-.28, 1.04], [.28, 1.04]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .032, .4, 10), black, [x, .23, z]));
  });
  return g;
});

// 19. 相機
W3D.add('camera', '相機', '生活用品', T => {
  const g = new T.Group();
  const body = mat(T, '#2c3a47', { roughness: .52 });
  const silver = mat(T, '#dce4e8', { metalness: .72, roughness: .22 });
  const lens = mat(T, '#1c1e22', { roughness: .35, metalness: .35 });
  const glass = mat(T, '#5cd6ff', { roughness: .06, metalness: .65 });
  const red = mat(T, '#ef5350', { roughness: .32 });
  // 圓角復古相機機身與銀色頂蓋（貼地 y=0）
  g.add(mk(T, rbox(T, 1.5, .9, .56, .1, 4), body, [0, .45, 0]));
  g.add(mk(T, rbox(T, 1.52, .24, .58, .08, 4), silver, [0, .84, 0]));
  g.add(mk(T, rbox(T, .56, .22, .46, .07, 3), silver, [0, 1.04, -.02]));
  // 多層金屬環大鏡頭與藍反光鏡片（朝 +z）
  g.add(mk(T, new T.CylinderGeometry(.38, .4, .14, 30), silver, [0, .44, .34], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.33, .35, .28, 30), lens, [0, .44, .48], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.335, .028, 10, 30), silver, [0, .44, .6]));
  g.add(mk(T, new T.CylinderGeometry(.25, .25, .06, 26), glass, [0, .44, .61], [90 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { emissive: '#ffffff', emissiveIntensity: .5 }), [-.1, .52, .64], [0, 0, 0], [1, .65, .3]));
  // 紅色快門鈕、轉盤、閃光燈、觀景窗、握把與背帶環
  g.add(mk(T, new T.CylinderGeometry(.095, .095, .12, 20), red, [-.46, 1.0, .04]));
  g.add(mk(T, new T.CylinderGeometry(.08, .08, .08, 18), body, [.46, 1.0, -.04]));
  g.add(mk(T, rbox(T, .26, .14, .06, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .55 }), [.46, .84, .3]));
  g.add(mk(T, rbox(T, .22, .16, .06, .03, 2), body, [0, 1.04, .22]));
  g.add(mk(T, rbox(T, .28, .66, .18, .08, 3), mat(T, '#1c252c', { roughness: .75 }), [-.58, .38, .32]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.TorusGeometry(.055, .016, 8, 16), silver, [s * .78, .78, 0], [0, 90 * D, 0]));
  });
  return g;
});

// 20. 馬克杯
W3D.add('mug', '馬克杯', '生活用品', T => {
  const g = new T.Group();
  const cup = mat(T, '#ffca28', { roughness: .26 });
  const rim = mat(T, '#fff8e1', { roughness: .25 });
  const coffee = mat(T, '#6e452b', { roughness: .2 });
  const foam = mat(T, '#fff5e6', { roughness: .55 });
  const dark = mat(T, '#3e2723', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓滑旋轉體陶瓷馬克杯（貼地 y=0）
  g.add(mk(T, lathe(T, [
    [0, 0], [.44, 0], [.49, .08], [.52, .54], [.53, 1.04], [.49, 1.08], [.44, 1.04], [.42, .96]
  ], 32), cup));
  g.add(mk(T, new T.TorusGeometry(.495, .032, 12, 30), rim, [0, 1.06, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.45, .45, .06, 28), coffee, [0, .98, 0]));
  g.add(mk(T, new T.SphereGeometry(.18, 18, 12), foam, [0, 1.01, 0], [0, 0, 0], [1.1, .28, .9]));
  // 圓潤 C 型大杯耳
  g.add(mk(T, tube(T, [[.48, .86, 0], [.82, .84, 0], [.82, .3, 0], [.48, .28, 0]], .072, 22, 14, false), cup));
  // 正面可愛微笑臉（朝 +z）
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), dark, [s * .18, .62, .51]));
    g.add(mk(T, new T.SphereGeometry(.022, 10, 8), white, [s * .165, .64, .565]));
    g.add(mk(T, new T.SphereGeometry(.068, 14, 10), mat(T, '#ff8a9e', { roughness: .5 }), [s * .29, .51, .48], [0, 0, 0], [1.15, .65, .45]));
  });
  g.add(mk(T, tube(T, [[-.09, .52, .52], [0, .47, .54], [.09, .52, .52]], .018, 10, 8, false), dark));
  // 裊裊上升的 4 團溫柔白煙
  [[0, 1.24, 0, .12], [.1, 1.44, .04, .1], [-.08, 1.62, -.04, .085], [.04, 1.78, .02, .065]].forEach(([x, y, z, r]) => {
    g.add(mk(T, new T.SphereGeometry(r, 16, 12), mat(T, '#ffffff', { transparent: true, opacity: .72, roughness: .8 }), [x, y, z]));
  });
  return g;
});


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

/**
 * W3D 圖庫 3D 模型 - Batch 8（台灣特色，共 20 個）
 *
 * 1.  taiwan_blue_magpie | 台灣藍鵲     | 台灣特色
 * 2.  sika_deer          | 梅花鹿       | 台灣特色
 * 3.  leopard_cat        | 石虎         | 台灣特色
 * 4.  formosan_salmon    | 櫻花鉤吻鮭   | 台灣特色
 * 5.  mikado_pheasant    | 帝雉         | 台灣特色
 * 6.  mazu_temple        | 媽祖廟       | 台灣特色
 * 7.  dragon_boat        | 龍舟         | 台灣特色
 * 8.  sky_lantern        | 天燈         | 台灣特色
 * 9.  pingxi_train       | 平溪小火車   | 台灣特色
 * 10. taipei101_fireworks| 101 煙火     | 台灣特色
 * 11. night_market_stall | 夜市攤車     | 台灣特色
 * 12. fried_chicken_cutlet| 雞排        | 台灣特色
 * 13. oyster_omelet      | 蚵仔煎       | 台灣特色
 * 14. gua_bao            | 刈包         | 台灣特色
 * 15. pineapple_cake     | 鳳梨酥       | 台灣特色
 * 16. mango_shaved_ice   | 芒果冰       | 台灣特色
 * 17. ba_wan             | 肉圓         | 台灣特色
 * 18. thsr_train         | 台灣高鐵     | 台灣特色
 * 19. youbike            | YouBike      | 台灣特色
 * 20. alishan_train      | 阿里山小火車 | 台灣特色
 */

// 1. 台灣藍鵲
W3D.add('taiwan_blue_magpie', '台灣藍鵲', '台灣特色', T => {
  const g = new T.Group();
  const blue = mat(T, '#1565c0', { roughness: .42 });
  const dark = mat(T, '#1a1c22', { roughness: .5 });
  const red = mat(T, '#e53935', { roughness: .35 });
  const white = mat(T, '#ffffff', { roughness: .35 });
  const eyeY = mat(T, '#ffca28', { roughness: .18 });
  // 細爪與小樹枝棲木（貼地 y=0）
  g.add(mk(T, capsule(T, .055, .92, 12), mat(T, '#7a4d2a', { roughness: .75 }), [0, .055, .04], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .028, .22, 10), red, [s * .14, .2, .04]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), red, [s * .14, .09, .08]));
  });
  // 寶藍身體與黑頭頸
  g.add(mk(T, capsule(T, .28, .44, 18), blue, [0, .54, .04], [52 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.24, 22, 18), dark, [0, .86, .28]));
  // 標誌性紅喙、黃眼圈與黑瞳
  g.add(mk(T, new T.ConeGeometry(.075, .28, 16), red, [0, .84, .56], [96 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.062, 16, 12), eyeY, [s * .14, .91, .42]));
    g.add(mk(T, new T.SphereGeometry(.038, 14, 10), dark, [s * .15, .91, .46]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), white, [s * .14, .925, .49]));
    // 雙翼帶白羽緣
    g.add(mk(T, new T.SphereGeometry(.24, 18, 14), blue, [s * .28, .56, .02], [28 * D, 0, -s * 14 * D], [.36, .92, 1.3]));
    g.add(mk(T, new T.SphereGeometry(.1, 14, 10), white, [s * .3, .44, -.18], [28 * D, 0, 0], [.3, .7, .8]));
  });
  // 招牌藍白相間超長尾羽
  g.add(mk(T, tube(T, [[0, .4, -.16], [0, .28, -.68], [0, .22, -1.24]], .06, 18, 10, false), blue));
  g.add(mk(T, new T.SphereGeometry(.065, 14, 10), white, [0, .22, -1.26], [0, 0, 0], [.9, .5, 1.6]));
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .06, .42, -.16], [s * .14, .32, -.62], [s * .2, .28, -1.04]], .045, 16, 8, false), blue));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), white, [s * .2, .28, -1.06], [0, 0, 0], [.9, .45, 1.4]));
  });
  return g;
});

// 2. 梅花鹿
W3D.add('sika_deer', '梅花鹿', '台灣特色', T => {
  const g = new T.Group();
  const fur = mat(T, '#d68942', { roughness: .72 });
  const belly = mat(T, '#fff2dc', { roughness: .75 });
  const spot = mat(T, '#fffaf0', { roughness: .65 });
  const antler = mat(T, '#f0dfc2', { roughness: .45 });
  const dark = mat(T, '#241a14', { roughness: .12 });
  const white = mat(T, '#ffffff', { roughness: .15 });
  // 圓潤身體與白梅花斑點
  g.add(mk(T, capsule(T, .34, .58, 20), fur, [0, .78, -.06], [90 * D, 0, 0], [.92, 1, .94]));
  g.add(mk(T, capsule(T, .24, .44, 16), belly, [0, .64, -.02], [90 * D, 0, 0], [.85, 1, .75]));
  [[.28, .88, .12], [-.28, .88, .12], [.3, .8, -.16], [-.3, .8, -.16], [.26, .92, -.3], [-.26, .92, -.3], [.14, 1.04, -.04], [-.14, 1.04, -.04]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.062, 12, 10), spot, [x, y, z], [0, 0, 0], [.55, 1, 1]));
  });
  // 四隻修長膠囊腿與小黑蹄
  [[-.2, .3], [.2, .3], [-.2, -.38], [.2, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .068, .54, 14), fur, [x, .38, z]));
    g.add(mk(T, new T.CylinderGeometry(.068, .076, .09, 16), dark, [x, .045, z]));
  });
  // 脖子、圓頭、小尖耳與分岐鹿角
  g.add(mk(T, capsule(T, .15, .44, 16), fur, [0, 1.18, .36], [22 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.26, 24, 18), fur, [0, 1.48, .54], [0, 0, 0], [.96, .92, 1.18]));
  g.add(mk(T, new T.SphereGeometry(.14, 18, 14), belly, [0, 1.42, .78], [0, 0, 0], [1, .8, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.055, 14, 10), dark, [0, 1.46, .91]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .058, .18, 12), fur, [s * .26, 1.62, .48], [0, 0, -s * 54 * D], [1, 1, .45]));
    g.add(mk(T, tube(T, [[s * .1, 1.68, .52], [s * .22, 1.94, .48], [s * .3, 2.16, .46]], .032, 14, 8, false), antler));
    g.add(mk(T, tube(T, [[s * .18, 1.88, .5], [s * .14, 2.02, .62]], .024, 10, 8, false), antler));
    g.add(mk(T, new T.SphereGeometry(.065, 16, 12), white, [s * .16, 1.54, .7]));
    g.add(mk(T, new T.SphereGeometry(.044, 14, 12), dark, [s * .17, 1.54, .74]));
    g.add(mk(T, new T.SphereGeometry(.016, 10, 8), white, [s * .16, 1.56, .775]));
  });
  // 短白尾
  g.add(mk(T, new T.SphereGeometry(.1, 14, 10), spot, [0, .88, -.52], [0, 0, 0], [.8, 1.2, .9]));
  return g;
});

// 3. 石虎
W3D.add('leopard_cat', '石虎', '台灣特色', T => {
  const g = new T.Group();
  const fur = mat(T, '#d9a45b', { roughness: .75 });
  const spot = mat(T, '#4e342e', { roughness: .75 });
  const white = mat(T, '#ffffff', { roughness: .7 });
  const pink = mat(T, '#ff9aa8', { roughness: .55 });
  const dark = mat(T, '#241b16', { roughness: .12 });
  // 圓潤膠囊身體與身上銅錢斑點
  g.add(mk(T, capsule(T, .35, .56, 18), fur, [0, .6, -.05], [90 * D, 0, 0], [.96, 1, .92]));
  g.add(mk(T, new T.SphereGeometry(.28, 20, 16), white, [0, .54, .32], [0, 0, 0], [.9, .88, .75]));
  [[.3, .72, .1], [-.3, .72, .1], [.3, .66, -.22], [-.3, .66, -.22], [0, .88, -.16]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.075, 14, 10), spot, [x, y, z], [0, 0, 0], [.55, 1, 1]));
  });
  // 四肢膠囊腿與爪
  [[-.21, .28], [.21, .28], [-.21, -.36], [.21, -.36]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .095, .26, 14), fur, [x, .3, z]));
    g.add(mk(T, new T.SphereGeometry(.105, 16, 12), fur, [x, .08, z + .03], [0, 0, 0], [1, .75, 1.18]));
  });
  // 圓頭、耳後白斑與臉上兩條標誌性白色額紋！
  g.add(mk(T, new T.SphereGeometry(.38, 26, 20), fur, [0, 1.06, .48], [0, 0, 0], [1.06, .95, .96]));
  [-1, 1].forEach(s => {
    // 額頭兩條醒目白條紋（石虎特徵）
    g.add(mk(T, capsule(T, .028, .2, 10), white, [s * .09, 1.28, .74], [38 * D, 0, -s * 10 * D]));
    g.add(mk(T, new T.ConeGeometry(.14, .28, 16), spot, [s * .26, 1.42, .44], [6 * D, 0, -s * 16 * D], [1, 1, .65]));
    g.add(mk(T, new T.SphereGeometry(.06, 12, 10), white, [s * .26, 1.42, .38], [0, 0, 0], [1, .8, .5]));
    g.add(mk(T, new T.SphereGeometry(.085, 18, 14), white, [s * .16, 1.12, .79]));
    g.add(mk(T, new T.SphereGeometry(.055, 16, 12), dark, [s * .16, 1.12, .84]));
    g.add(mk(T, new T.SphereGeometry(.02, 10, 8), white, [s * .14, 1.145, .88]));
    g.add(mk(T, new T.SphereGeometry(.065, 14, 10), white, [s * .07, .99, .82]));
  });
  g.add(mk(T, new T.SphereGeometry(.045, 14, 10), pink, [0, 1.04, .87]));
  // 粗條紋長尾巴
  g.add(mk(T, tube(T, [[0, .68, -.52], [0, .86, -.82], [.06, 1.12, -.88]], .072, 18, 12, false), fur));
  [-.68, -.84].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(.074, .018, 8, 16), spot, [i * .03, .78 + i * .16, z]));
  });
  return g;
});

// 4. 櫻花鉤吻鮭
W3D.add('formosan_salmon', '櫻花鉤吻鮭', '台灣特色', T => {
  const g = new T.Group();
  const back = mat(T, '#3f6e58', { roughness: .35 });
  const side = mat(T, '#cfd8dc', { metalness: .35, roughness: .25 });
  const pink = mat(T, '#ff8a9e', { roughness: .35 });
  const spot = mat(T, '#2c4a3e', { roughness: .4 });
  const water = mat(T, '#9ce2ff', { roughness: .15 });
  // 溪水波浪小底座（貼地 y=0）
  [[-.42, .08, .28], [.42, .08, -.22], [0, .06, -.6]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.2, 16, 12), water, [x, y, z], [0, 0, 0], [1.4, .4, 1.1]));
  });
  // 流線鮭魚身（躍出水面姿勢）
  const f = new T.Group();
  f.position.set(0, .62, 0);
  f.rotation.x = -16 * D;
  f.add(mk(T, new T.SphereGeometry(.42, 26, 20), side, [0, 0, 0], [0, 0, 0], [.62, .82, 1.88]));
  f.add(mk(T, new T.SphereGeometry(.38, 24, 18), back, [0, .1, 0], [0, 0, 0], [.58, .66, 1.82]));
  // 標誌性粉紅婚煙線 + 8 顆黑橢圓斑點（Parrmarks）
  [-1, 1].forEach(s => {
    f.add(mk(T, capsule(T, .035, .92, 10), pink, [s * .23, -.02, 0], [90 * D, 0, 0]));
    [-.36, -.12, .12, .36].forEach(z => {
      f.add(mk(T, new T.SphereGeometry(.065, 14, 10), spot, [s * .23, .12, z], [0, 0, 0], [.3, 1.1, .65]));
    });
    f.add(mk(T, new T.SphereGeometry(.075, 16, 12), mat(T, '#ffffff', { roughness: .15 }), [s * .17, .06, .58]));
    f.add(mk(T, new T.SphereGeometry(.045, 14, 10), mat(T, '#1a1a1a', { roughness: .1 }), [s * .2, .06, .62]));
    // 胸鰭與腹鰭
    f.add(mk(T, new T.SphereGeometry(.18, 16, 12), side, [s * .26, -.16, .22], [18 * D, 0, -s * 35 * D], [.2, .65, 1.2]));
  });
  // 背鰭、脂鰭與分叉尾鰭
  f.add(mk(T, new T.SphereGeometry(.2, 16, 12), back, [0, .38, -.06], [-20 * D, 0, 0], [.18, .9, 1.15]));
  f.add(mk(T, new T.SphereGeometry(.09, 12, 10), pink, [0, .28, -.46], [-20 * D, 0, 0], [.18, .8, .9]));
  f.add(mk(T, new T.ConeGeometry(.24, .38, 16), back, [0, .14, -.94], [-68 * D, 0, 0], [.22, 1, 1]));
  f.add(mk(T, new T.ConeGeometry(.24, .38, 16), back, [0, -.14, -.94], [-112 * D, 0, 0], [.22, 1, 1]));
  g.add(f);
  return g;
});

// 5. 帝雉
W3D.add('mikado_pheasant', '帝雉', '台灣特色', T => {
  const g = new T.Group();
  const navy = mat(T, '#1c2c5b', { roughness: .35, metalness: .2 });
  const red = mat(T, '#e53935', { roughness: .42 });
  const white = mat(T, '#ffffff', { roughness: .4 });
  const beak = mat(T, '#d9a45b', { roughness: .4 });
  // 雙腳與小岩石底座（貼地 y=0）
  g.add(mk(T, new T.CylinderGeometry(.32, .42, .14, 10), mat(T, '#78909c', { roughness: .75 }), [0, .07, .06], [0, 0, 0], [1, 1, 1], { flatShading: true }));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .032, .26, 10), mat(T, '#5d4037', { roughness: .6 }), [s * .14, .24, .06]));
  });
  // 深藍紫金屬光澤身體與白色翼帶
  g.add(mk(T, capsule(T, .32, .48, 20), navy, [0, .58, .02], [58 * D, 0, 0]));
  g.add(mk(T, new T.SphereGeometry(.22, 22, 16), navy, [0, .96, .28]));
  // 標誌性鮮紅眼周裸皮與白嘴
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.24, 18, 14), navy, [s * .28, .6, 0], [30 * D, 0, -s * 12 * D], [.35, .9, 1.3]));
    g.add(mk(T, rbox(T, .05, .04, .28, .01, 2), white, [s * .35, .58, -.02], [30 * D, 0, 0]));
    g.add(mk(T, new T.SphereGeometry(.09, 16, 12), red, [s * .14, .98, .38], [0, 0, 0], [.5, .9, 1.1]));
    g.add(mk(T, new T.SphereGeometry(.04, 14, 10), mat(T, '#111', { roughness: .1 }), [s * .18, .99, .41]));
  });
  g.add(mk(T, new T.ConeGeometry(.065, .2, 14), beak, [0, .92, .54], [95 * D, 0, 0]));
  // 長條黑白橫紋華麗尾羽
  g.add(mk(T, tube(T, [[0, .46, -.22], [0, .36, -.78], [0, .28, -1.36]], .07, 18, 10, false), navy));
  [-.45, -.75, -1.05, -1.28].forEach((z, i) => {
    g.add(mk(T, new T.TorusGeometry(.065, .018, 8, 16), white, [0, .41 - i * .04, z]));
  });
  return g;
});

// 6. 媽祖廟
W3D.add('mazu_temple', '媽祖廟', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#cf2924', { roughness: .42 });
  const roof = mat(T, '#f59e0b', { roughness: .35 });
  const stone = mat(T, '#e5ded2', { roughness: .65 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const wood = mat(T, '#5d4037', { roughness: .6 });
  // 石階底座（貼地 y=0）
  g.add(mk(T, rbox(T, 2.0, .22, 1.62, .04, 3), stone, [0, .11, 0]));
  g.add(mk(T, rbox(T, .88, .12, .28, .02, 2), stone, [0, .06, .92]));
  // 主殿紅牆與兩根龍柱
  g.add(mk(T, rbox(T, 1.56, .96, 1.16, .04, 3), red, [0, .7, -.08]));
  [-.46, .46].forEach(x => {
    g.add(mk(T, capsule(T, .065, .86, 14), stone, [x, .68, .66]));
    g.add(mk(T, new T.TorusGeometry(.07, .018, 8, 14), gold, [x, .72, .66], [90 * D, 0, 0]));
  });
  // 朱紅大門、金門釘與門上「媽祖」匾額
  g.add(mk(T, rbox(T, .54, .66, .08, .02, 2), wood, [0, .55, .51]));
  g.add(mk(T, rbox(T, .62, .22, .06, .02, 2), mat(T, '#1b5e20', { roughness: .4 }), [0, 1.04, .52]));
  g.add(mk(T, rbox(T, .54, .14, .07, .01, 2), gold, [0, 1.04, .53]));
  // 雙層飛簷燕尾屋頂 + 雙龍搶珠屋脊
  g.add(mk(T, rbox(T, 2.1, .14, 1.52, .04, 3), roof, [0, 1.24, -.04]));
  g.add(mk(T, rbox(T, 1.68, .14, 1.08, .04, 3), roof, [0, 1.52, -.06]));
  g.add(mk(T, capsule(T, .055, 1.62, 12), red, [0, 1.64, -.06], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    // 翹起燕尾
    g.add(mk(T, tube(T, [[s * .76, 1.64, -.06], [s * .98, 1.76, -.06], [s * 1.12, 1.92, -.06]], .045, 12, 8, false), gold));
    // 兩側紅燈籠
    g.add(mk(T, new T.SphereGeometry(.11, 16, 12), mat(T, '#e53935', { emissive: '#b71c1c', emissiveIntensity: .4 }), [s * .78, .92, .66]));
  });
  g.add(mk(T, new T.SphereGeometry(.09, 14, 12), gold, [0, 1.78, -.06]));
  return g;
});

// 7. 龍舟
W3D.add('dragon_boat', '龍舟', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#d92b2b', { roughness: .35 });
  const green = mat(T, '#2e8540', { roughness: .38 });
  const gold = mat(T, '#ffd24d', { metalness: .6, roughness: .25 });
  const water = mat(T, '#9ce2ff', { roughness: .18 });
  // 小水花底座（貼地 y=0）
  [[-.36, .06, .6], [.36, .06, -.6], [0, .06, 0]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.26, 16, 12), water, [x, y, z], [0, 0, 0], [1.4, .32, 2.2]));
  });
  // 流線彩繪船身
  g.add(mk(T, capsule(T, .32, 1.88, 20), green, [0, .38, 0], [90 * D, 0, 0], [.92, 1, .75]));
  g.add(mk(T, rbox(T, .54, .12, 1.9, .04, 3), red, [0, .44, 0]));
  // 龍頭船首（朝 +z）與翹起龍尾
  g.add(mk(T, new T.SphereGeometry(.24, 20, 16), red, [0, .74, 1.16]));
  g.add(mk(T, rbox(T, .28, .12, .24, .04, 2), red, [0, .64, 1.34]));
  g.add(mk(T, new T.ConeGeometry(.05, .22, 12), gold, [-.12, 1.0, 1.12], [-18 * D, 0, 18 * D]));
  g.add(mk(T, new T.ConeGeometry(.05, .22, 12), gold, [.12, 1.0, 1.12], [-18 * D, 0, -18 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.055, 14, 10), mat(T, '#ffffff', { roughness: .15 }), [s * .14, .8, 1.3]));
    g.add(mk(T, new T.SphereGeometry(.032, 12, 10), mat(T, '#111', { roughness: .1 }), [s * .15, .8, 1.34]));
  });
  g.add(mk(T, tube(T, [[0, .48, -1.04], [0, .78, -1.26], [0, 1.04, -1.22]], .07, 16, 10, false), green));
  // 船中大鼓與 6 支木槳
  g.add(mk(T, new T.CylinderGeometry(.18, .18, .22, 20), red, [0, .62, .56]));
  g.add(mk(T, new T.CylinderGeometry(.16, .16, .23, 20), mat(T, '#fff8e1', { roughness: .6 }), [0, .62, .56]));
  [-.42, 0, .42].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, capsule(T, .02, .52, 8), mat(T, '#c88a4b', { roughness: .55 }), [s * .36, .34, z], [0, 0, -s * 42 * D]));
    });
  });
  return g;
});

// 8. 天燈
W3D.add('sky_lantern', '天燈', '台灣特色', T => {
  const g = new T.Group();
  const paper = mat(T, '#ff7043', { roughness: .65, emissive: '#ff5722', emissiveIntensity: .35 });
  const paper2 = mat(T, '#ffca28', { roughness: .65, emissive: '#ff9800', emissiveIntensity: .3 });
  const frame = mat(T, '#5d4037', { roughness: .7 });
  // Canvas 畫出「平安」祝福字
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ff7043'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#3e2723'; ctx.font = 'bold 90px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('平安', 128, 128);
  }
  const tex = new T.CanvasTexture(c);
  // 圓潤竹編底框支撐起天燈（貼地 y=0）
  g.add(mk(T, new T.TorusGeometry(.42, .03, 12, 24), frame, [0, .03, 0], [90 * D, 0, 0]));
  g.add(mk(T, capsule(T, .016, .8, 8), frame, [0, .04, 0], [0, 0, 90 * D]));
  g.add(mk(T, capsule(T, .016, .8, 8), frame, [0, .04, 0], [90 * D, 0, 0]));
  // 內部發亮金紙火源
  g.add(mk(T, new T.SphereGeometry(.12, 16, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .95 }), [0, .14, 0]));
  // 膨脹上寬下窄天燈燈體（4 面燈紙 + 頂蓋）
  g.add(mk(T, new T.CylinderGeometry(.68, .42, 1.18, 4), paper, [0, .66, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.CylinderGeometry(.69, .43, .36, 4), paper2, [0, 1.06, 0], [0, 45 * D, 0]));
  g.add(mk(T, rbox(T, .48, .54, .03, .02, 2), mat(T, '#ffffff', { map: tex, roughness: .6 }), [0, .68, .42], [-12 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.68, .28, 4), paper2, [0, 1.38, 0], [0, 45 * D, 0]));
  return g;
});

// 9. 平溪小火車
W3D.add('pingxi_train', '平溪小火車', '台灣特色', T => {
  const g = new T.Group();
  const blue = mat(T, '#1e88e5', { roughness: .35 });
  const yellow = mat(T, '#ffca28', { roughness: .38 });
  const white = mat(T, '#f8fafc', { roughness: .38 });
  const dark = mat(T, '#263238', { roughness: .5 });
  const glass = mat(T, '#a8e6ff', { roughness: .1, metalness: .15 });
  const metal = mat(T, '#cfd8dc', { metalness: .72, roughness: .22 });
  // 軌道（貼地 y=0）
  [-.44, .44].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.5, .01, 2), metal, [x, .03, 0])); });
  // 台鐵經典藍白黃彩繪柴油客車圓角車身
  g.add(mk(T, rbox(T, 1.14, .18, 2.28, .04, 3), dark, [0, .24, 0]));
  g.add(mk(T, rbox(T, 1.22, .96, 2.24, .1, 4), blue, [0, .8, 0]));
  g.add(mk(T, rbox(T, 1.24, .34, 2.26, .04, 3), white, [0, .96, 0]));
  g.add(mk(T, rbox(T, 1.25, .14, 2.27, .03, 3), yellow, [0, .52, 0]));
  // 前方雙窗、V 字黃警示條與雙頭燈
  [-.28, .28].forEach(x => {
    g.add(mk(T, rbox(T, .42, .36, .06, .02, 2), dark, [x, .98, 1.12]));
    g.add(mk(T, rbox(T, .34, .28, .07, .02, 2), glass, [x, .98, 1.13]));
    g.add(mk(T, new T.CylinderGeometry(.08, .08, .06, 16), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [x * 1.4, .52, 1.14], [90 * D, 0, 0]));
  });
  // 車頂冷氣機與兩側車窗
  g.add(mk(T, rbox(T, .72, .14, 1.24, .05, 3), metal, [0, 1.34, 0]));
  [-.68, 0, .68].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .34, .44, .02, 2), glass, [s * .62, .96, z]));
    });
  });
  // 4 個車輪
  [[-.54, .68], [.54, .68], [-.54, -.68], [.54, -.68]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.16, .16, .12, 20), dark, [x, .16, z], [0, 0, 90 * D]));
  });
  return g;
});

// 10. 101 煙火
W3D.add('taipei101_fireworks', '101 煙火', '台灣特色', T => {
  const g = new T.Group();
  const glass = mat(T, '#26a69a', { roughness: .2, metalness: .25 });
  const trim = mat(T, '#b2dfdb', { roughness: .35 });
  const base = mat(T, '#455a64', { roughness: .55 });
  // 縮放精緻版 101 塔身（貼地 y=0）
  g.add(mk(T, rbox(T, .96, .42, .96, .04, 3), base, [0, .21, 0]));
  for (let i = 0; i < 6; i++) {
    const y = .6 + i * .32;
    const s = 1 - i * .02;
    g.add(mk(T, new T.CylinderGeometry(.34 * s, .26 * s, .3, 4), glass, [0, y, 0], [0, 45 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.36 * s, .35 * s, .04, 4), trim, [0, y + .14, 0], [0, 45 * D, 0]));
  }
  g.add(mk(T, capsule(T, .024, .54, 10), mat(T, '#cfd8dc', { metalness: .7 }), [0, 2.58, 0]));
  // 環繞大樓綻放的彩色煙火放射星芒（金、紅、藍、紫）
  const fwCols = ['#ffeb3b', '#ff5252', '#40c4ff', '#ea80fc'];
  [[0, 2.86, 0, .52, 0], [-.78, 2.08, .22, .38, 1], [.78, 1.92, .22, .38, 2], [.62, 2.52, -.24, .34, 3]].forEach(([cx, cy, cz, rad, ci]) => {
    const fm = mat(T, fwCols[ci], { emissive: fwCols[ci], emissiveIntensity: .8, roughness: .2 });
    g.add(mk(T, new T.SphereGeometry(.07, 12, 10), fm, [cx, cy, cz]));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      g.add(mk(T, capsule(T, .016, rad, 8), fm, [cx + Math.cos(a) * rad * .55, cy + Math.sin(a) * rad * .55, cz], [0, 0, a - 90 * D]));
      g.add(mk(T, new T.SphereGeometry(.045, 10, 8), fm, [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, cz]));
    }
  });
  return g;
});

// 11. 夜市攤車
W3D.add('night_market_stall', '夜市攤車', '台灣特色', T => {
  const g = new T.Group();
  const metal = mat(T, '#cfd8dc', { metalness: .68, roughness: .25 });
  const red = mat(T, '#e53935', { roughness: .45 });
  const white = mat(T, '#ffffff', { roughness: .45 });
  const wood = mat(T, '#d7a86e', { roughness: .58 });
  const tire = mat(T, '#212121', { roughness: .75 });
  // 攤車車輪（貼地 y=0）
  [[-.66, .34], [.66, .34], [-.66, -.34], [.66, -.34]].forEach(([x, z]) => {
    g.add(mk(T, new T.CylinderGeometry(.14, .14, .08, 18), tire, [x, .14, z], [0, 0, 90 * D]));
  });
  // 不鏽鋼餐檯、紅白相間遮雨棚與 4 根立柱
  g.add(mk(T, rbox(T, 1.54, .68, .86, .04, 3), metal, [0, .58, 0]));
  g.add(mk(T, rbox(T, 1.62, .08, .94, .02, 2), wood, [0, .94, 0]));
  [[-.72, .38], [.72, .38], [-.72, -.38], [.72, -.38]].forEach(([x, z]) => {
    g.add(mk(T, capsule(T, .026, .92, 10), metal, [x, 1.4, z]));
  });
  for (let i = -3; i <= 3; i++) {
    g.add(mk(T, rbox(T, .24, .08, 1.06, .02, 2), i % 2 === 0 ? red : white, [i * .24, 1.88, .04], [12 * D, 0, 0]));
  }
  // 招牌燈箱與暖色小燈泡、餐台上的炸物鍋與飲料罐
  g.add(mk(T, rbox(T, 1.18, .26, .08, .03, 2), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .65 }), [0, 2.04, .36]));
  [-.4, 0, .4].forEach(x => {
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#fff176', { emissive: '#ffeb3b', emissiveIntensity: .9 }), [x, 1.72, .48]));
  });
  g.add(mk(T, rbox(T, .54, .14, .44, .03, 2), metal, [-.32, 1.04, 0]));
  g.add(mk(T, new T.SphereGeometry(.12, 14, 10), mat(T, '#ffb300', { roughness: .5 }), [-.32, 1.12, 0], [0, 0, 0], [1.4, .6, 1.1]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .28, 16), red, [.42, 1.12, .12]));
  return g;
});

// 12. 雞排
W3D.add('fried_chicken_cutlet', '雞排', '台灣特色', T => {
  const g = new T.Group();
  const bag = mat(T, '#fff8e1', { roughness: .8 });
  const red = mat(T, '#e53935', { roughness: .5 });
  const crust = mat(T, '#e8962c', { roughness: .72 });
  const crisp = mat(T, '#f5b041', { roughness: .75 });
  // 經典紅白防油紙袋斜靠立起（貼地 y=0）
  const wrap = new T.Group();
  wrap.position.set(0, .58, 0);
  wrap.rotation.x = -18 * D;
  wrap.add(mk(T, rbox(T, .96, .84, .28, .04, 3), bag, [0, -.16, 0]));
  wrap.add(mk(T, rbox(T, .98, .12, .3, .02, 2), red, [0, -.14, 0]));
  // 大塊金黃香脆雞排（多球疊出酥脆外皮感）
  wrap.add(mk(T, rbox(T, .88, 1.02, .2, .09, 4), crust, [0, .38, 0]));
  [[-.26, .62], [.24, .58], [0, .74], [-.18, .28], [.22, .32], [0, .48]].forEach(([x, y]) => {
    wrap.add(mk(T, new T.SphereGeometry(.14, 14, 10), crisp, [x, y, .08], [0, 0, 0], [1.1, .9, .45]));
    wrap.add(mk(T, new T.SphereGeometry(.14, 14, 10), crisp, [x, y, -.08], [0, 0, 0], [1.1, .9, .45]));
  });
  // 胡椒鹽顆粒點綴
  [[-.12, .56], [.14, .44], [0, .68], [-.22, .4], [.2, .62]].forEach(([x, y]) => {
    wrap.add(mk(T, new T.SphereGeometry(.02, 8, 6), mat(T, '#3e2723', { roughness: .8 }), [x, y, .14]));
  });
  g.add(wrap);
  return g;
});

// 13. 蚵仔煎
W3D.add('oyster_omelet', '蚵仔煎', '台灣特色', T => {
  const g = new T.Group();
  const plate = mat(T, '#f5f5f5', { roughness: .22 });
  const egg = mat(T, '#ffd54f', { roughness: .42 });
  const starch = mat(T, '#fff5cc', { transparent: true, opacity: .82, roughness: .25 });
  const veg = mat(T, '#43a047', { roughness: .58 });
  const sauce = mat(T, '#e55934', { roughness: .2 });
  const oyster = mat(T, '#ece0d1', { roughness: .45 });
  // 圓瓷盤（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.76, 0], [.96, .1], [.94, .13], [.74, .06], [0, .06]], 30), plate));
  // 金黃煎蛋餅與半透明Ｑ彈太白粉漿
  g.add(mk(T, new T.CylinderGeometry(.68, .72, .12, 26), egg, [0, .14, 0]));
  g.add(mk(T, new T.SphereGeometry(.56, 22, 14), starch, [0, .2, 0], [0, 0, 0], [1.1, .28, 1.05]));
  // 翠綠小白菜葉與飽滿蚵仔（5 顆）
  [[-.3, .22, .18], [.28, .22, -.2], [-.18, .23, -.28], [.22, .23, .24]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.14, 14, 10), veg, [x, y, z], [0, x * 2, 0], [1.3, .25, .8]));
  });
  [[-.22, .25, -.04], [.14, .25, .14], [0, .26, -.16], [.32, .24, .04], [-.08, .25, .28]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 14, 10), oyster, [x, y, z], [0, 0, 0], [1.2, .75, .9]));
  });
  // 淋上橘紅甜辣醬波浪線
  g.add(mk(T, tube(T, [[-.44, .32, -.12], [-.16, .34, .14], [.16, .34, -.14], [.44, .32, .12]], .055, 18, 10, false), sauce));
  return g;
});

// 14. 刈包
W3D.add('gua_bao', '刈包', '台灣特色', T => {
  const g = new T.Group();
  const bun = mat(T, '#fffdf7', { roughness: .75 });
  const pork = mat(T, '#8d421e', { roughness: .32 });
  const veg = mat(T, '#558b2f', { roughness: .6 });
  const peanut = mat(T, '#f0c05a', { roughness: .78 });
  const cilantro = mat(T, '#43a047', { roughness: .55 });
  // 台灣漢堡！對折圓潤白麵皮（貼地 y=0）
  g.add(mk(T, rbox(T, 1.16, .24, .88, .1, 4), bun, [0, .12, 0]));
  g.add(mk(T, rbox(T, 1.16, .24, .88, .1, 4), bun, [0, .68, -.06], [-22 * D, 0, 0]));
  g.add(mk(T, capsule(T, .14, .98, 14), bun, [0, .4, -.42], [0, 0, 90 * D]));
  // 夾心：厚切控肉（肥瘦雙層）、酸菜、花生粉與香菜
  g.add(mk(T, rbox(T, .88, .22, .64, .06, 3), pork, [0, .34, .08]));
  g.add(mk(T, rbox(T, .86, .08, .62, .03, 2), mat(T, '#f5d2b8', { roughness: .3 }), [0, .38, .1]));
  [[-.26, .48, .22], [0, .48, .26], [.26, .48, .22]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.12, 14, 10), veg, [x, y, z], [0, 0, 0], [1.2, .45, .8]));
  });
  g.add(mk(T, new T.SphereGeometry(.26, 16, 10), peanut, [0, .5, .18], [0, 0, 0], [1.4, .28, .7]));
  g.add(mk(T, new T.SphereGeometry(.1, 12, 10), cilantro, [.18, .54, .3], [0, 0, 0], [1.2, .3, .9]));
  return g;
});

// 15. 鳳梨酥
W3D.add('pineapple_cake', '鳳梨酥', '台灣特色', T => {
  const g = new T.Group();
  const crust = mat(T, '#e6b050', { roughness: .65 });
  const jam = mat(T, '#d97a16', { roughness: .35 });
  const plate = mat(T, '#fff9eb', { roughness: .22 });
  // 小瓷盤（貼地 y=0）
  g.add(mk(T, rbox(T, 1.48, .08, 1.18, .04, 3), plate, [0, .04, 0]));
  // 兩塊金黃酥香長方鳳梨酥（一塊完整、一塊斜靠切開露出鳳梨內餡！）
  g.add(mk(T, rbox(T, .72, .38, .48, .06, 3), crust, [-.22, .27, -.16], [0, 12 * D, 0]));
  const cut = new T.Group();
  cut.position.set(.24, .28, .22);
  cut.rotation.set(0, -18 * D, 0);
  cut.add(mk(T, rbox(T, .66, .38, .48, .06, 3), crust));
  cut.add(mk(T, rbox(T, .04, .24, .32, .02, 2), jam, [.33, 0, 0]));
  // 餅皮表面烤色紋路
  [-.14, 0, .14].forEach(z => {
    g.add(mk(T, rbox(T, .54, .02, .04, .01, 2), mat(T, '#c98a30', { roughness: .6 }), [-.22, .465, -.16 + z], [0, 12 * D, 0]));
  });
  g.add(cut);
  return g;
});

// 16. 芒果冰
W3D.add('mango_shaved_ice', '芒果冰', '台灣特色', T => {
  const g = new T.Group();
  const bowl = mat(T, '#ffffff', { roughness: .2 });
  const ice = mat(T, '#fff2b2', { roughness: .75 });
  const mango = mat(T, '#ffb300', { roughness: .32 });
  const cream = mat(T, '#fffdf5', { roughness: .4 });
  const mint = mat(T, '#43a047', { roughness: .5 });
  // 圓潤大冰碗（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.44, 0], [.48, .12], [.84, .48], [.88, .56], [.8, .56], [.44, .18], [0, .18]], 30), bowl));
  // 堆高綿密芒果雪花冰山
  g.add(mk(T, new T.ConeGeometry(.74, .82, 24), ice, [0, .78, 0]));
  g.add(mk(T, new T.SphereGeometry(.42, 22, 16), ice, [0, .92, 0]));
  // 10 塊金黃鮮切芒果丁環繞鋪滿
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = i % 2 === 0 ? .52 : .34;
    const y = i % 2 === 0 ? .64 : .94;
    g.add(mk(T, rbox(T, .22, .18, .22, .05, 2), mango, [Math.cos(a) * rad, y, Math.sin(a) * rad], [a, a * .5, 0]));
  }
  // 頂端香草冰淇淋球、煉乳淋醬與薄荷葉
  g.add(mk(T, new T.SphereGeometry(.26, 20, 16), cream, [0, 1.32, 0]));
  g.add(mk(T, new T.SphereGeometry(.1, 14, 10), mint, [.14, 1.54, .06], [0, 0, -24 * D], [1.4, .25, .8]));
  // 湯匙插在碗邊
  g.add(mk(T, capsule(T, .035, .64, 10), mat(T, '#dce4e8', { metalness: .72, roughness: .22 }), [.54, .82, .22], [0, 0, -32 * D]));
  return g;
});

// 17. 肉圓
W3D.add('ba_wan', '肉圓', '台灣特色', T => {
  const g = new T.Group();
  const bowl = mat(T, '#e3f2fd', { roughness: .22 });
  const skin = mat(T, '#fff5df', { transparent: true, opacity: .78, roughness: .18 });
  const meat = mat(T, '#8d4a28', { roughness: .7 });
  const sauce = mat(T, '#d9483b', { roughness: .22 });
  const veg = mat(T, '#43a047', { roughness: .55 });
  // 青花瓷風格小碗（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.46, 0], [.52, .1], [.8, .38], [.84, .44], [.76, .44], [.46, .14], [0, .14]], 28), bowl));
  g.add(mk(T, new T.TorusGeometry(.8, .025, 10, 28), mat(T, '#1e88e5', { roughness: .25 }), [0, .43, 0], [90 * D, 0, 0]));
  // 飽滿Ｑ彈透明外皮與隱約可見的豬肉餡
  g.add(mk(T, new T.SphereGeometry(.38, 22, 16), meat, [0, .34, 0], [0, 0, 0], [1.1, .68, 1.1]));
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), skin, [0, .38, 0], [0, 0, 0], [1.12, .68, 1.12]));
  // 淋上紅白米醬與翠綠香菜葉
  g.add(mk(T, new T.SphereGeometry(.32, 20, 14), sauce, [0, .62, .06], [0, 0, 0], [1.2, .35, 1.1]));
  g.add(mk(T, tube(T, [[-.32, .56, .2], [0, .68, .28], [.34, .54, .18]], .04, 14, 8, false), mat(T, '#fff8e1', { roughness: .25 })));
  [[-.14, .74, .08], [.12, .74, -.04]].forEach(([x, y, z]) => {
    g.add(mk(T, new T.SphereGeometry(.085, 12, 10), veg, [x, y, z], [0, 0, 0], [1.3, .25, .8]));
  });
  return g;
});

// 18. 台灣高鐵
W3D.add('thsr_train', '台灣高鐵', '台灣特色', T => {
  const g = new T.Group();
  const white = mat(T, '#fafbfc', { roughness: .28 });
  const orange = mat(T, '#ff6d00', { roughness: .32 });
  const dark = mat(T, '#212529', { roughness: .42 });
  const glass = mat(T, '#2c3e50', { roughness: .1, metalness: .35 });
  const metal = mat(T, '#cfd8dc', { metalness: .65, roughness: .25 });
  // 精簡高鐵軌道（貼地 y=0）
  [-.44, .44].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.8, .01, 2), metal, [x, .03, 0])); });
  // 流線型 700T 子彈車頭與車身
  g.add(mk(T, rbox(T, 1.16, .16, 2.54, .04, 3), dark, [0, .18, -.08]));
  g.add(mk(T, rbox(T, 1.24, .92, 1.88, .18, 4), white, [0, .72, -.42]));
  // 鴨嘴形尖車鼻
  g.add(mk(T, new T.SphereGeometry(.6, 28, 20), white, [0, .62, .52], [0, 0, 0], [1.02, .8, 1.65]));
  // 招牌橘黑流線彩帶
  g.add(mk(T, rbox(T, 1.27, .14, 2.28, .04, 3), orange, [0, .54, -.16]));
  g.add(mk(T, rbox(T, 1.26, .06, 2.38, .02, 2), dark, [0, .44, -.12]));
  // 駕駛艙擋風玻璃與雙頭燈
  g.add(mk(T, new T.SphereGeometry(.38, 22, 16), glass, [0, .86, .84], [0, 0, 0], [1.18, .55, .9]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.07, 14, 12), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .7 }), [s * .34, .5, 1.26]));
  });
  // 兩側客艙小窗（每邊 4 扇）
  [-1.08, -.68, -.28, .12].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, rbox(T, .05, .24, .28, .03, 2), glass, [s * .62, .84, z]));
    });
  });
  return g;
});

// 19. YouBike
W3D.add('youbike', 'YouBike', '台灣特色', T => {
  const g = new T.Group();
  const yellow = mat(T, '#ffca28', { roughness: .32 });
  const orange = mat(T, '#ff6d00', { roughness: .35 });
  const tire = mat(T, '#263238', { roughness: .75 });
  const metal = mat(T, '#dce4e8', { metalness: .75, roughness: .22 });
  // 前後輪（貼地 y=0）
  [.74, -.74].forEach(z => {
    g.add(mk(T, new T.TorusGeometry(.38, .055, 14, 26), tire, [0, .44, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.TorusGeometry(.33, .018, 10, 22), metal, [0, .44, z], [0, 90 * D, 0]));
    g.add(mk(T, new T.CylinderGeometry(.06, .06, .12, 16), metal, [0, .44, z], [0, 0, 90 * D]));
    for (let i = 0; i < 4; i++) {
      g.add(mk(T, new T.CylinderGeometry(.01, .01, .64, 8), metal, [0, .44, z], [i * 45 * D, 0, 0]));
    }
  });
  // 招牌黃橘雙色車架
  g.add(mk(T, capsule(T, .042, .76, 12), yellow, [0, .62, .16], [56 * D, 0, 0]));
  g.add(mk(T, capsule(T, .038, .66, 12), orange, [0, .68, -.28], [-16 * D, 0, 0]));
  g.add(mk(T, capsule(T, .038, .82, 12), yellow, [0, .82, .62], [-18 * D, 0, 0]));
  g.add(mk(T, capsule(T, .03, .66, 10), orange, [0, .44, -.42], [90 * D, 0, 0]));
  // 車把、前車籃與座墊
  g.add(mk(T, capsule(T, .028, .64, 12), metal, [0, 1.24, .5], [0, 0, 90 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .038, .12, 10), tire, [s * .28, 1.24, .5], [0, 0, 90 * D]));
  });
  g.add(mk(T, rbox(T, .42, .26, .3, .05, 3), tire, [0, 1.0, .78]));
  g.add(mk(T, rbox(T, .22, .1, .34, .04, 3), orange, [0, 1.04, -.36]));
  return g;
});

// 20. 阿里山小火車
W3D.add('alishan_train', '阿里山小火車', '台灣特色', T => {
  const g = new T.Group();
  const red = mat(T, '#d92b2b', { roughness: .35 });
  const cream = mat(T, '#fff3dc', { roughness: .42 });
  const black = mat(T, '#263238', { roughness: .5 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  const glass = mat(T, '#a8e6ff', { roughness: .1 });
  // 小火車軌道（貼地 y=0）
  [-.42, .42].forEach(x => { g.add(mk(T, rbox(T, .06, .06, 2.4, .01, 2), mat(T, '#cfd8dc', { metalness: .7 }), [x, .03, 0])); });
  // 經典紅底白線車身與圓弧駕駛室
  g.add(mk(T, rbox(T, 1.12, .2, 2.18, .04, 3), black, [0, .38, 0]));
  g.add(mk(T, rbox(T, 1.18, .88, 1.44, .1, 4), red, [0, .9, -.36]));
  g.add(mk(T, rbox(T, 1.2, .12, 1.46, .02, 2), cream, [0, .72, -.36]));
  g.add(mk(T, rbox(T, 1.26, .12, 1.54, .04, 3), black, [0, 1.38, -.36]));
  // 車頭引擎室與雙排圓頭燈
  g.add(mk(T, rbox(T, .92, .62, .72, .08, 3), red, [0, .78, .7]));
  g.add(mk(T, rbox(T, .94, .1, .74, .02, 2), cream, [0, .68, .7]));
  g.add(mk(T, new T.CylinderGeometry(.14, .14, .1, 18), gold, [0, .86, 1.07], [90 * D, 0, 0]));
  g.add(mk(T, new T.CylinderGeometry(.1, .1, .12, 16), mat(T, '#fff59d', { emissive: '#ffeb3b', emissiveIntensity: .6 }), [0, .86, 1.08], [90 * D, 0, 0]));
  // 車窗與煙囪
  g.add(mk(T, capsule(T, .08, .28, 14), black, [0, 1.22, .84]));
  [-.26, .26].forEach(x => {
    g.add(mk(T, rbox(T, .34, .28, .06, .02, 2), glass, [x, 1.14, .37]));
  });
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .05, .36, .46, .02, 2), glass, [s * .595, 1.04, -.36]));
  });
  // 六個紅色小火車輪
  [-.72, 0, .72].forEach(z => {
    [-1, 1].forEach(s => {
      g.add(mk(T, new T.CylinderGeometry(.22, .22, .12, 20), red, [s * .54, .22, z], [0, 0, 90 * D]));
      g.add(mk(T, new T.CylinderGeometry(.09, .09, .14, 16), gold, [s * .54, .22, z], [0, 0, 90 * D]));
    });
  });
  return g;
});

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

/**
 * W3D 圖庫 3D 模型 - Batch 15（節慶，共 14 個）
 *
 * 1.  lantern_festival_lantern | 元宵燈籠     | 節慶
 * 2.  tangyuan                 | 湯圓         | 節慶
 * 3.  spring_couplets          | 春聯         | 節慶
 * 4.  firecrackers             | 鞭炮         | 節慶
 * 5.  lion_dance_head          | 舞獅頭       | 節慶
 * 6.  pomelo                   | 柚子         | 節慶
 * 7.  moon_rabbit              | 月亮兔       | 節慶
 * 8.  dragon_boat_sachet       | 端午香包     | 節慶
 * 9.  carnation                | 母親節康乃馨 | 節慶
 * 10. santa_hat                | 聖誕老人帽   | 節慶
 * 11. sleigh                   | 雪橇         | 節慶
 * 12. easter_egg               | 復活節彩蛋   | 節慶
 * 13. halloween_basket         | 萬聖節糖果籃 | 節慶
 * 14. party_hat                | 生日帽       | 節慶
 */

// 1. 元宵燈籠
W3D.add('lantern_festival_lantern', '元宵燈籠', '節慶', T => {
  const g = new T.Group();
  const body = mat(T, '#ffca28', { roughness: .35, emissive: '#ff9800', emissiveIntensity: .35 });
  const red = mat(T, '#ef5350', { roughness: .4 });
  const rod = mat(T, '#8d5b34', { roughness: .6 });
  // 小提把底座（貼地 y=0）+ 可愛兔子造型元宵燈籠
  g.add(mk(T, rbox(T, .64, .06, .38, .02, 2), rod, [0, .03, 0]));
  g.add(mk(T, capsule(T, .035, 1.68, 10), rod, [-.42, .88, 0]));
  g.add(mk(T, capsule(T, .03, .64, 10), rod, [-.12, 1.7, 0], [0, 0, 90 * D]));
  g.add(mk(T, new T.SphereGeometry(.42, 24, 18), body, [.1, .92, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .09, .34, 12), body, [.1 + s * .18, 1.46, 0], [0, 0, -s * 12 * D]));
    g.add(mk(T, new T.SphereGeometry(.05, 12, 10), mat(T, '#1e1916', { roughness: .1 }), [.1 + s * .14, .98, .38]));
  });
  g.add(mk(T, capsule(T, .02, .22, 8), red, [.1, 1.56, 0]));
  return g;
});

// 2. 湯圓
W3D.add('tangyuan', '湯圓', '節慶', T => {
  const g = new T.Group();
  const bowl = mat(T, '#e3f2fd', { roughness: .22 });
  const soup = mat(T, '#fff3e0', { transparent: true, opacity: .85, roughness: .15 });
  const white = mat(T, '#ffffff', { roughness: .42 });
  const pink = mat(T, '#ffb3c6', { roughness: .42 });
  g.add(mk(T, lathe(T, [[0, 0], [.44, 0], [.52, .12], [.84, .44], [.88, .5], [.8, .5], [.48, .16], [0, .16]], 28), bowl));
  g.add(mk(T, new T.CylinderGeometry(.76, .76, .06, 26), soup, [0, .38, 0]));
  [[0, .4, 0, white], [-.34, .4, .18, pink], [.34, .4, .18, white], [-.24, .4, -.3, white], [.26, .4, -.28, pink]].forEach(([x, y, z, m]) => {
    g.add(mk(T, new T.SphereGeometry(.2, 18, 14), m, [x, y, z]));
  });
  return g;
});

// 3. 春聯
W3D.add('spring_couplets', '春聯', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#d50000', { roughness: .45 });
  const gold = mat(T, '#ffd24d', { metalness: .7, roughness: .22 });
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d50000'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#ffd24d'; ctx.lineWidth = 10; ctx.strokeRect(12, 12, 232, 232);
    ctx.fillStyle = '#ffd24d'; ctx.font = 'bold 160px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('春', 128, 136);
  }
  const tex = new T.CanvasTexture(c);
  // 菱形斗方「春」字與左右對聯立架（貼地 y=0）
  g.add(mk(T, rbox(T, .86, .86, .06, .02, 2), mat(T, '#ffffff', { map: tex, roughness: .4 }), [0, .74, 0], [0, 0, 45 * D]));
  [-1, 1].forEach(s => {
    g.add(mk(T, rbox(T, .26, 1.38, .06, .02, 2), red, [s * .78, .69, 0]));
    g.add(mk(T, rbox(T, .28, .05, .07, .01, 2), gold, [s * .78, 1.36, 0]));
  });
  return g;
});

// 4. 鞭炮
W3D.add('firecrackers', '鞭炮', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .35 });
  const gold = mat(T, '#ffd24d', { metalness: .72, roughness: .22 });
  // 一串立體直立鞭炮（貼地 y=0）
  g.add(mk(T, capsule(T, .03, 1.48, 10), gold, [0, .78, 0]));
  for (let i = 0; i < 8; i++) {
    const s = i % 2 === 0 ? -1 : 1;
    g.add(mk(T, new T.CylinderGeometry(.09, .09, .36, 16), red, [s * .14, .22 + i * .16, 0], [0, 0, s * 58 * D]));
    g.add(mk(T, new T.TorusGeometry(.092, .015, 8, 16), gold, [s * .14, .22 + i * .16, 0], [90 * D, s * 58 * D, 0]));
  }
  return g;
});

// 5. 舞獅頭
W3D.add('lion_dance_head', '舞獅頭', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .38 });
  const gold = mat(T, '#ffca28', { roughness: .35 });
  const fur = mat(T, '#ffffff', { roughness: .82 });
  const dark = mat(T, '#1e1916', { roughness: .1 });
  // 圓潤舞獅頭（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.56, 26, 20), red, [0, .62, 0]));
  g.add(mk(T, new T.ConeGeometry(.1, .28, 14), gold, [0, 1.24, .18], [18 * D, 0, 0]));
  [-1, 1].forEach(s => {
    g.add(mk(T, new T.SphereGeometry(.16, 18, 14), fur, [s * .44, .98, .12]));
    g.add(mk(T, new T.SphereGeometry(.15, 18, 14), fur, [s * .22, .74, .5]));
    g.add(mk(T, new T.SphereGeometry(.08, 14, 12), dark, [s * .22, .74, .61]));
    g.add(mk(T, new T.SphereGeometry(.14, 16, 12), fur, [s * .38, .36, .42]));
  });
  g.add(mk(T, rbox(T, .54, .16, .28, .06, 3), gold, [0, .3, .48]));
  return g;
});

// 6. 柚子
W3D.add('pomelo', '柚子', '節慶', T => {
  const g = new T.Group();
  const skin = mat(T, '#8bc34a', { roughness: .58 });
  const leaf = mat(T, '#43a047', { roughness: .52 });
  // 上尖下圓水滴形文旦柚（貼地 y=0）
  g.add(mk(T, lathe(T, [[0, 0], [.52, .06], [.68, .44], [.58, .88], [.34, 1.18], [.14, 1.32], [0, 1.34]], 28), skin));
  g.add(mk(T, new T.SphereGeometry(.22, 16, 12), leaf, [.24, 1.34, 0], [0, 0, -24 * D], [1.4, .22, .65]));
  return g;
});

// 7. 月亮兔
W3D.add('moon_rabbit', '月亮兔', '節慶', T => {
  const g = new T.Group();
  const white = mat(T, '#ffffff', { roughness: .75 });
  const pink = mat(T, '#ffacc2', { roughness: .55 });
  const wood = mat(T, '#c88a4b', { roughness: .58 });
  // 可愛白兔正在搗麻糬（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.4, 22, 16), white, [-.22, .42, 0]));
  g.add(mk(T, new T.SphereGeometry(.3, 22, 16), white, [-.16, .88, .1]));
  [-1, 1].forEach(s => {
    g.add(mk(T, capsule(T, .08, .34, 12), white, [-.16 + s * .12, 1.34, .06]));
    g.add(mk(T, new T.SphereGeometry(.045, 12, 10), mat(T, '#e53935', { roughness: .2 }), [-.16 + s * .11, .92, .38]));
  });
  g.add(mk(T, new T.CylinderGeometry(.32, .26, .48, 22), wood, [.38, .24, .12]));
  g.add(mk(T, new T.SphereGeometry(.26, 16, 12), white, [.38, .48, .12], [0, 0, 0], [1, .45, 1]));
  g.add(mk(T, capsule(T, .04, .56, 10), wood, [.24, .68, .16], [0, 0, 28 * D]));
  return g;
});

// 8. 端午香包
W3D.add('dragon_boat_sachet', '端午香包', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#ef5350', { roughness: .7 });
  const gold = mat(T, '#ffd24d', { roughness: .5 });
  const tassel = mat(T, '#ff1744', { roughness: .65 });
  // 粽子造型立體紅金香包 + 下方流蘇（流蘇貼地 y=0 撐起）
  g.add(mk(T, new T.CylinderGeometry(.08, .14, .42, 14), tassel, [0, .21, 0]));
  g.add(mk(T, new T.ConeGeometry(.56, .78, 4), red, [0, .82, 0], [0, 45 * D, 0]));
  g.add(mk(T, new T.TorusGeometry(.36, .035, 10, 20), gold, [0, .72, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.TorusGeometry(.12, .024, 8, 16), gold, [0, 1.28, 0]));
  return g;
});

// 9. 母親節康乃馨
W3D.add('carnation', '母親節康乃馨', '節慶', T => {
  const g = new T.Group();
  const stem = mat(T, '#43a047', { roughness: .52 });
  const p1 = mat(T, '#ff7096', { roughness: .48 });
  const p2 = mat(T, '#ff9ebb', { roughness: .48 });
  g.add(mk(T, lathe(T, [[0, 0], [.28, 0], [.36, .38], [.22, .68], [0, .68]], 22), mat(T, '#fff0f5', { roughness: .25 })));
  g.add(mk(T, capsule(T, .04, .86, 10), stem, [0, 1.06, 0]));
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.18, 16, 12), i % 2 ? p1 : p2, [Math.cos(a) * .16, 1.56 + (i % 2) * .06, Math.sin(a) * .16]));
  }
  g.add(mk(T, new T.SphereGeometry(.18, 16, 12), p1, [0, 1.66, 0]));
  return g;
});

// 10. 聖誕老人帽
W3D.add('santa_hat', '聖誕老人帽', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#e53935', { roughness: .75 });
  const white = mat(T, '#ffffff', { roughness: .88 });
  // 蓬鬆毛邊帽圈（貼地 y=0）+ 垂落帽尖與毛球
  g.add(mk(T, new T.TorusGeometry(.54, .14, 16, 28), white, [0, .14, 0], [90 * D, 0, 0]));
  g.add(mk(T, new T.ConeGeometry(.54, .92, 24), red, [0, .62, 0]));
  g.add(mk(T, tube(T, [[0, .98, 0], [.24, 1.08, 0], [.52, .84, .08]], .14, 14, 10, false), red));
  g.add(mk(T, new T.SphereGeometry(.18, 18, 14), white, [.56, .76, .1]));
  return g;
});

// 11. 雪橇
W3D.add('sleigh', '雪橇', '節慶', T => {
  const g = new T.Group();
  const red = mat(T, '#d92b2b', { roughness: .35 });
  const gold = mat(T, '#ffd24d', { metalness: .78, roughness: .2 });
  // 雙雪橇滑軌（貼地 y=0）
  [-1, 1].forEach(s => {
    g.add(mk(T, tube(T, [[s * .52, .06, -.84], [s * .52, .06, .78], [s * .52, .38, 1.04]], .048, 20, 10, false), gold));
    g.add(mk(T, capsule(T, .035, .28, 10), gold, [s * .52, .2, -.5]));
    g.add(mk(T, capsule(T, .035, .28, 10), gold, [s * .52, .2, .42]));
  });
  g.add(mk(T, rbox(T, 1.08, .44, 1.38, .08, 4), red, [0, .52, -.06]));
  g.add(mk(T, rbox(T, 1.12, .06, 1.42, .02, 2), gold, [0, .74, -.06]));
  return g;
});

// 12. 復活節彩蛋
W3D.add('easter_egg', '復活節彩蛋', '節慶', T => {
  const g = new T.Group();
  const egg = mat(T, '#b2ebf2', { roughness: .28 });
  const s1 = mat(T, '#ff8fab', { roughness: .3 });
  const s2 = mat(T, '#ffeb3b', { roughness: .3 });
  // 蛋形旋轉體（貼地 y=0）+ 彩帶與彩色圓點
  g.add(mk(T, lathe(T, [[0, 0], [.38, .08], [.56, .48], [.48, .98], [.24, 1.32], [0, 1.42]], 28), egg));
  g.add(mk(T, new T.TorusGeometry(.54, .045, 12, 28), s1, [0, .56, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.075, 12, 10), s2, [Math.cos(a) * .48, .88, Math.sin(a) * .48]));
  }
  return g;
});

// 13. 萬聖節糖果籃
W3D.add('halloween_basket', '萬聖節糖果籃', '節慶', T => {
  const g = new T.Group();
  const orange = mat(T, '#ff7315', { roughness: .42 });
  const black = mat(T, '#212529', { roughness: .45 });
  const cols = ['#ef5350', '#ffeb3b', '#66bb6a', '#ab47bc', '#42a5f5'];
  // 南瓜糖果桶 + 提把 + 滿滿糖果（貼地 y=0）
  g.add(mk(T, new T.SphereGeometry(.6, 26, 20), orange, [0, .48, 0], [0, 0, 0], [1.08, .84, 1.08]));
  g.add(mk(T, new T.TorusGeometry(.44, .035, 10, 24, Math.PI), black, [0, .86, 0]));
  [-1, 1].forEach(s => { g.add(mk(T, new T.ConeGeometry(.09, .14, 3), black, [s * .22, .62, .56], [0, 0, 0], [1, 1, .3])); });
  cols.forEach((c, i) => {
    const a = (i / 5) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.14, 14, 12), mat(T, c, { roughness: .3 }), [Math.cos(a) * .22, .94, Math.sin(a) * .22]));
  });
  return g;
});

// 14. 生日帽
W3D.add('party_hat', '生日帽', '節慶', T => {
  const g = new T.Group();
  const blue = mat(T, '#42a5f5', { roughness: .42 });
  const dot = mat(T, '#ffca28', { roughness: .35 });
  const pom = mat(T, '#ff8fab', { roughness: .85 });
  // 圓錐派對帽 + 圓點與毛球（貼地 y=0）
  g.add(mk(T, new T.ConeGeometry(.56, 1.32, 28), blue, [0, .66, 0]));
  g.add(mk(T, new T.TorusGeometry(.56, .06, 12, 28), pom, [0, .06, 0], [90 * D, 0, 0]));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mk(T, new T.SphereGeometry(.07, 12, 10), dot, [Math.cos(a) * .36, .46, Math.sin(a) * .36]));
  }
  g.add(mk(T, new T.SphereGeometry(.16, 18, 14), pom, [0, 1.38, 0]));
  return g;
});

})();
