# createWaterSolver

Bộ giải nước nông trên lưới vuông N×N. Chỉ cần một file `createWaterSolver.js`.

```js
const water = createWaterSolver({ N: 128, S: 10, openEdges: () => false });
water.b.fill(-0.5);              // độ cao đáy (mực nước chuẩn là 0)
water.h.fill(0.5);               // độ dày nước
water.h[64 * 128 + 64] += 0.2;   // thả một giọt ở giữa

function tick() { water.step(); water.aerate(); }   // mỗi lần là DT = 1/120 giây
const surface = k => water.b[k] + water.h[k];       // ô k = j*N + i
```

- `b`, `h`: đáy và độ dày nước. `u`, `w`: vận tốc theo x, z. `foam`, `wet`: bọt, cát ướt.
- `config`: `gr` trọng lực, `dp` giảm chấn, `adv` đối lưu, `wv` độ cao sóng ở mép mở, `wsd` tốc độ gió, `wdr` hướng gió, `sho` sóng dâng gần bờ, `ev` bay hơi, `dry` cát khô dần.
- Sóng từ ngoài đi vào ở mép phía +z; `openEdges: () => true` để mở cả bốn mép.
