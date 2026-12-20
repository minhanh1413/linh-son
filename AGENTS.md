# Linh Sơn · bắt đầu ở đây

Gốc repo là thư mục có `index.html`. Các bản nháp ở thư mục cha và `dist/` không phải nguồn. Chọn một dòng, tìm đúng hàm bằng `git grep -n 'function enterField' -- js/world.js` rồi đọc đoạn liên quan. Mở rộng khi thay đổi đi qua nhiều module.

**Gen ảnh, sprite, animation hoặc FX** → [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md). Đọc Chung + đúng mục + Xuất. Ví dụ cho skill, thay `Skill` bằng `Nhân vật` hoặc `Cảnh` khi cần.

```sh
awk '/^## /{readpart=($0 ~ /^## (Chung|Skill|Xuất)$/)} readpart' ANIMATION_GUIDE.md
```

| Việc | Điểm vào | Test JSC |
|---|---|---|
| Bản đồ nội bộ, tài nguyên, zoom | js/world.js · populate, paint, pick, focusField + css/world.css | world-preview |
| Dược viên | js/world.js · gardenPin, focusGarden, garden, act, tick + js/garden.js + css/garden.css | garden + world-preview |
| Động phủ, túi, offline | js/world.js · act, garden, bag, skills, advance, reward | world-preview + thử thao tác |
| Cây chiêu, thần thức | js/world.js · skills, capacity, loadout → js/game.js · syncBuild | world-preview + combat |
| Lịch luyện, Auto | js/world.js · enterField, begin, journey.finish ↔ js/game.js · fieldEngine, settle | world-preview + combat |
| Boss, đợt, sát thương, vẽ | js/game.js · start, update, enemiesMove, hurt, draw | combat |
| Tháp cũ, thưởng, lưu | js/game.js · checkpoint, resumeRun, rewardWave + js/systems.js · valid, persist | progression |

Chạy từ gốc, thay tên test theo bảng. Sau khi sửa luồng khởi động chạy thêm `smoke`.

```sh
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc
"$JSC" tests/world-preview.js
```

Đọc CodingGuideline.md khi sửa giao tiếp giữa module, save hoặc build. Chỉ mở bảng mỹ thuật, lịch sử Tháp, catalog sinh tự động và log cân bằng khi cần tra chi tiết.

Phi kiếm, pháp bảo, bí văn → js/equipment.js (dữ liệu và luật), js/armory-ui.js, css/armory.css. js/world.js quản lý lưu, reward và begin. js/game.js dùng field.kit. Test theo phần vừa sửa bằng equipment, forge hoặc armory-combat. Ưu tiên phát triển, chỉ kiểm tra nhanh, tránh mô phỏng dài trừ khi được yêu cầu.

Kỹ năng pháp bảo → js/relic-battle.js (cast, tick, draw), #relicBar, css/armory.css. B11 thay K09, B06/B10 dùng từ túi. test.html dùng save linhson.test.relics.1.
