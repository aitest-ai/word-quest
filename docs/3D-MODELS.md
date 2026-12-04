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
- 分類目前有：動物、交通工具、建築與自然、太空與科學、學校與文具、生活用品、節慶、運動與玩具、食物（寫新的分類名稱也可以）。
- Gemini 做的模型放在 `public/word/models3d_lib.js`（目前 120 個）；可以用 `mk`、`mat`、`D`，以及造型工具 `rbox`（圓角方塊）、`capsule`（膠囊）、`lathe`（旋轉體）、`tube`（曲線管子）。
- 請 Gemini 精修現有模型的指令放在 `docs/gemini-3d-refine-prompt.md`。

## 請 Gemini 幫忙做新模型

指令放在 `docs/gemini-3d-prompt.md`。Gemini 每次給一批（`models_batchN.js`），把檔案交給 Claude，就會檢查後加進 `models3d.js`。
