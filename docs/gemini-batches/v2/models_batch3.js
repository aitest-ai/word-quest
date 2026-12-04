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
