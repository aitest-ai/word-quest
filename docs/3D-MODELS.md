# 圖庫 3D 模型怎麼加

「插入 → 3D 模型 → 圖庫 3D 模型」裡的模型都寫在 `public/word/models3d.js`，每個模型是一段 three.js（r128）程式：

```js
W3D.add('id英文', '中文名稱', '分類', T => {
  const g = new T.Group();
  g.add(mk(T, new T.SphereGeometry(1, 18, 14), '#6cc04a', [0, 1.2, 0], [0, 0, 0], [1.3, .9, .8]));
  return g;
});
```

- `T` 就是 THREE；`mk(T, 幾何形狀, 顏色, [位置], [旋轉(弧度)], [縮放])` 會做出一個低多邊形風格的零件；`D` 是 1 度（弧度）。
- 模型站在 y=0 的地面上（腳要踩地），大小不用管，系統會自動置中、縮放。
- 分類目前有：動物、教育、交通工具、建築與自然、物品（寫新的分類名稱也可以）。

## 請 Gemini 幫忙做新模型的指令（可直接貼上）

> 請用 three.js r128 寫幾個給國小三年級用的可愛低多邊形 3D 模型，每個模型照下面的格式寫成一段 JavaScript，只用 three.js 內建的基本形狀（SphereGeometry、BoxGeometry、CylinderGeometry、ConeGeometry、TorusGeometry、IcosahedronGeometry、LatheGeometry、ExtrudeGeometry），不要載入外部檔案或圖片：
>
> ```js
> W3D.add('id', '中文名稱', '分類', T => { const g = new T.Group(); /* 用 g.add(mk(T, 幾何, '#顏色', [x,y,z], [rx,ry,rz], [sx,sy,sz])) 組出模型 */ return g; });
> ```
>
> `mk` 和角度常數 `D`（= Math.PI/180）已經有了，不用自己寫。模型要站在 y=0 的地面上、不能漂浮，比例要自然（小孩或動物不要做成頭很大、身體圓鼓鼓、手腳細細的氣球人）。顏色明亮、零件清楚。想要的模型：小貓、小狗、兔子、烏龜、恐龍蛋、校車、腳踏車、飛機、帆船、城堡、風車、向日葵、仙人掌、書本、鉛筆、地球儀以外的太陽系行星（土星）、杯子蛋糕、西瓜、足球、獎盃。全部放在同一個 .js 檔裡給我。
