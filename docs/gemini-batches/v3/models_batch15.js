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
