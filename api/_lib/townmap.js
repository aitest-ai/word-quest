// 「我的印刷工廠」小鎮地圖：中央廣場、四條大街，街道兩旁是工作室地塊。
// 地段：gold 黃金地段（廣場旁）、mid 熱鬧地段、free 一般地段（免費）。
export const PRICE = {gold: 150, mid: 60, free: 0};
export const TIER_NAME = {gold: '黃金地段', mid: '熱鬧地段', free: '一般地段'};
function build() {
  const plots = []; const arms = [[1, 0], [0, 1], [-1, 0], [0, -1]]; const armName = ['東', '南', '西', '北'];
  arms.forEach(([dx, dz], ai) => {
    for (let k = 0; k < 7; k++) {
      const d = 24 + k * 10; // 離廣場中心的距離
      [-1, 1].forEach((side, si) => {
        const off = 11; // 離大街中線
        const x = dx * d + (dz !== 0 ? side * off : 0), z = dz * d + (dx !== 0 ? side * off : 0);
        // 面向大街
        const face = dx !== 0 ? (side > 0 ? Math.PI : 0) : (side > 0 ? -Math.PI / 2 : Math.PI / 2);
        const tier = k === 0 ? 'gold' : k <= 2 ? 'mid' : 'free';
        plots.push({id: `${'ESWN'[ai]}${k + 1}${si ? 'b' : 'a'}`, x, z, face, tier, price: PRICE[tier], street: armName[ai] + '街', no: k * 2 + si + 1});
      });
    }
  });
  return plots;
}
export const PLOTS = build();
export const plotById = id => PLOTS.find(p => p.id === id);
// 工作室可以買的東西（價格）
export const SHOP = {
  level2: {price: 100, kind: 'level', name: '擴建成兩層樓工作室'},
  level3: {price: 220, kind: 'level', name: '擴建成大印刷廠'},
  deco: {price: 30, kind: 'deco', name: '門口擺飾（3D 模型）'},
  sign2: {price: 40, kind: 'sign', name: '霓虹招牌'},
  flag: {price: 25, kind: 'flag', name: '屋頂旗子'},
  fence: {price: 20, kind: 'fence', name: '小花圃圍籬'},
};
// 每份作品的獎勵：客戶滿意度（0～3 星）× 10 ＋ 設計分（0～100）÷ 5
export const award = (client, design) => Math.max(0, Math.min(3, client | 0)) * 10 + Math.round(Math.max(0, Math.min(100, design | 0)) / 5);
export const STAMP_COIN = 5;
export const DRILL_COIN = 3; // 練功關每過一關
export const STAMPS_PER_SESSION = 3;
