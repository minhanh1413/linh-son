# Linh Sơn · tạo ảnh và cập nhật animation

Chạy từ gốc repo `LinhSon/`. Đọc **Chung**, mục theo việc và **Xuất**. Tìm bằng tên hàm hoặc ID, chỉ mở đoạn code liên quan. Khi yêu cầu làm cho game, hoàn thành cả ảnh, tích hợp, test và build. Nếu chỉ xin ảnh hoặc prompt thì dừng đúng phạm vi đó.

## Chung

- Chốt đối tượng, màn sử dụng, trạng thái, thời lượng, neo, mốc tác động và lặp hay kết thúc. Tra `git grep -n 'skill_proofs' -- js tools animation-preview.html` với tên sheet cần sửa. Giữ ID, lưới, hướng và neo của bộ cũ.
- Mẫu V5 trong `assets/sprites/` gồm `jade.png` cho kiếm trúc, `ui_skills.png` cho icon, `garden-valley.jpg` cho cảnh. Mực đen trên giấy ngà, ngọc cho linh lực, son cho nguy hiểm. Thử icon ở 31 px. Chỉ tra [ART_REFERENCE.md](ART_REFERENCE.md) khi cần phiếu vẽ chi tiết.
- Mẫu prompt sprite, thay các phần trong ngoặc trước khi tạo ảnh.

> Vẽ [đối tượng] theo [ảnh mẫu], nét mực thủy mặc V5. PNG nền trong suốt, [C] cột × [R] hàng bằng nhau. Mỗi hàng là [hành động], từ trái sang phải [từng tư thế]. Cùng góc nhìn, tỷ lệ và điểm neo. Tách thân, vũ khí, đạn và hiệu ứng. Không chữ, đường lưới, bóng nền hoặc chi tiết lấn ô.

- Giữ ảnh gốc ở `assets/source/`. Đo kích thước và kiểm tra alpha thật. Chuẩn hóa **cả chuỗi cùng tỷ lệ**, ô 128², biên trong suốt ≥4 px, chân (64,112), FX (64,64) trừ neo riêng. Nếu lưới lệch, tách theo biên vật thể rồi đóng lại trước khi cắt. Không co từng frame độc lập.

## Skill

**ID cố định** theo `arts` trong `js/game.js`. Kiếm 0–5, Phù 6–11, Khôi 12–17, Thể 18–23. Có hai nơi cần đối chiếu khi đổi hình chiêu.

| Nơi hiển thị | Nguồn → nơi dùng |
|---|---|
| Công pháp | `python3 tools/draw_skill_gallery.py assets/sprites` sinh 4 sheet `preview_01…04` 8×6 và `js/skill-preview-catalog.js`. Sheet số `1+floor(id/6)`, hàng `id%6`. `js/world.js` gọi `skill → playPreview`. |
| Chiêu trong trận | `js/game.js` xử lý `update` → `swords / extras / puppets`, `heroDamage / hurt / deal` → `draw`. Đạn bay theo tọa độ mô phỏng. `fx` dùng giây. Mã FX khác chỉ số hàng PNG. |
| Bốn FX đặc biệt | `python3 tools/draw_approval_fx.py` sinh `skill_proofs.png` 8×4, JSON và GIF. Nếu đổi nét chung, chạy lại cả bộ sinh preview sau đó. Kiếm thuẫn dùng thêm `tools/draw_kiem_thuan.py`. |

| Chiêu | ID | Hàng skill_proofs | Điểm gắn trong trận |
|---|---:|---:|---|
| Kiếm thuẫn | 1 | 0 | `heroDamage` → FX 51 khi đỡ đòn |
| Hỏa điểu | 9 | 1 | `extras` → `s.birds` → `skillFrame(1,…)` bám đầu đạn |
| Hộ chủ | 17 | 2 | FX 52 nối người và rối, chỉ kéo dài phần giữa |
| Cải tử hoàn sinh | 23 | 3 | FX 53 khi nhận đòn chí tử, một lần mỗi đợt |

Ví dụ sửa Hỏa điểu, kiểm tra cả `preview_02` hàng 3 và `skill_proofs` hàng 1. Nếu thay quỹ đạo trong ô, cập nhật bảng `cx` ở `skillFrame` để hình chim khớp vị trí va chạm.

Giữ skill độc lập. `world.js → missing / loadout` lọc chiêu trước trận. Thử có và thiếu tài nguyên bằng dữ liệu test. Mặc định 0 kiếm, 0 phù, danh sách rối rỗng. Không tự sinh thêm kiếm, phù, rối hoặc bật combo để hiện FX. Giữ đòn thường. Không để hiệu ứng phụ ghi đè động tác chính, tính sát thương trong mô phỏng, không tính lại khi vẽ.

## Nhân vật

- `js/game.js` → `bake / tile / sprite / draw`. Hero 16×16, 16 khung mỗi hàng. Hàng 0–7 lần lượt đứng, chạy, chém, ngự kiếm, phù, triệu hồi, lùi, gục. Hướng trái cộng 8. Xem `s.act`, `s.at` và `elapsed` nếu mất động tác.
- Rối và quái dùng `unit`. Đối chiếu `kind/type`, `swing`, điểm trúng và khung chết. Boss dùng `bossSpell` và `battleTile`. `tools/draw_support_atlases.py` sinh `battle_fx` 8×4 cùng items, controls, meditate.
- Sân duyệt `animation-preview.html` dùng `js/animation.js`. Catalog đếm từ 0. `frameMs` nếu có phải dương, đủ mỗi khung và cộng bằng `ms`. Cast và 50 combo chỉ có ở sân duyệt. Tra `draw_cast_atlases.py`, `draw_effect_atlases.py` hoặc `draw_combo_skills.py` trong tools theo tên sheet. Bộ sinh combo ghi lại cả `COMBO_SKILLS_UPDATE.md`.

## Phi kiếm và pháp bảo

Tạo nền hồng #ff00ff, vật phẩm rời, không chữ. assets/source/swords.png 3×3 K01–08 và B11 mũi lên, B11 theo ảnh Thanh trúc phong vân kiếm.webp. relics.png 5×4 gồm B01–10, M03–11, bí văn. Chạy lệnh đầu tools/armory_atlas.c, căn lại ry nếu đổi hàng. Atlas đầu ra assets/sprites lần lượt 192 và 128 px mỗi ô. Đồng bộ icon và orbit trong armory-ui.js, css/armory.css với makeBlades, slot, blade, flashRelic trong game.js. Kỹ năng pháp bảo và hiệu ứng sét trong js/relic-battle.js → cast, tick, draw. Chỉ đổi hình theo mã kiếm, không tạo thêm thực thể khi vẽ.

## Cảnh

- Prompt nền dọc 9:16, tách tiền cảnh, trung cảnh và hậu cảnh. Chừa vùng thao tác theo phần trăm màn hình. Không vẽ sẵn nút, chữ hay cây có trạng thái. Giữ nền đứng yên, đặt lớp động riêng.
- Mẫu Dược viên. `js/world.js` → `paint / gardenPin / focusGarden / garden / tick`. `css/garden.css` điều khiển zoom, luống và cây lay quanh gốc. `js/garden.js` vẽ Canvas 350×622 theo tọa độ thiết kế, 30 fps. Nước dùng vùng cắt, tre và tử đằng dùng khớp, chim dùng quỹ đạo và nhịp cánh. Khi thay nền, căn lại vùng nước, thác, cành. Tắt vòng vẽ khi rời cảnh, giảm chuyển động hoặc tiết kiệm pin.
- `tools/garden_atlas.c` có lệnh biên dịch macOS ở đầu file. Tạo trước `assets/frames/garden/`. Nguồn garden.png 1254² → atlas 512² và 16 ô. Ba hàng đầu theo `herbs`, hàng cuối là mầm, đất, cổng, giỏ. Đây là bộ cắt riêng.
- FX giao diện trong `js/world.js` dùng `burst` ngay tại mục tiêu hoặc `afterPaint` sau khi thay DOM. `world_fx` hàng 0–5 lần lượt thu, gieo, tưới, chín, lò luyện, hoàn thành. `ui_fx` hàng 0–1 cho tiền và nâng cấp.

## Xuất

Lệnh mẫu cho sheet chuẩn 8×6, cần Python 3 và Pillow. Thay tên và lưới theo mục trên. Xem bản cắt trước khi chép vào game.

```sh
sheet=preview_02
out=$(mktemp -d)
python3 tools/slice_grid.py "assets/source/$sheet.png" 8 6 --out "$out"
# Kiểm tra $out/$sheet/frames/$sheet/ rồi mới chép atlas
cp "$out/$sheet/sprites/$sheet.png" "assets/sprites/$sheet.png"
```

- Cập nhật manifest, catalog, đường dẫn tải và nơi phát liên quan. `tools/build.sh` và `tools/ink.sh` có thể ghi đè ảnh. Không chỉnh dist bằng tay.
- Chọn test JSC theo [AGENTS.md](AGENTS.md). Skill chạy `combat` và `world-preview`. Cảnh vườn chạy `garden` và `world-preview`. Sửa trình phát chạy `node tests/animation.test.cjs` và `node tests/gallery.test.cjs`. Sheet chuẩn chạy `python3 tests/verify_sheets.py` theo danh sách layout, combo dùng `python3 tests/combo_sheets.py`.
- Chạy `sh build.sh` ở gốc. Script chép assets/sprites, còn frame lẻ cần khai báo riêng. Kiểm tra file đã vào dist, thử sân duyệt ở 1× và 0,5× nếu có clip, rồi thử đúng màn trong game. Kiểm tra neo, khung cuối, phát lại, chồng FX và giảm chuyển động. Báo rõ phần chưa xem trực tiếp.
- Nếu đổi quy ước, cập nhật đúng mục tại đây. Không chép danh sách skill hay lịch sử thay đổi vào hướng dẫn.

## Pháp bảo trong trận

Mở `relic-preview.html` để chọn B01–B11, phát lại hoặc xem 0,5×. Trang này và game cùng dùng `js/relic-battle.js`. Các sheet `assets/sprites/relic-01.png` đến `relic-11.png` nằm ở pics[20…30]. B01–09 dùng lưới 4×4 ô 224². Nguồn từng bộ là assets/source/cast-{id}.png. B10 dùng 8×4 ô 256², 16 khung đầu là phượng hoàng, 16 khung sau là vòng lửa. B11 dùng 4×4 ô 304², điểm sét chạm đất ở giữa trục X và 91% trục Y, ba lần chạm ở khung 4, 9, 12 tính từ 0. Bật tiếng ở trang xem thử để nghe sấm.

Tạo lại sheet trên Mac bằng lệnh clang ghi trong `tools/relic_frames.c` từ gốc repo. Chạy JSC với `tests/relic-fx.js`, `tests/relic-ui.js` và `tests/armory-combat.js`, sau đó `sh build.sh`.

Phá Quân Toa dùng thêm relic-12 (tụ lực 1 giây ở mọi tốc độ trận), relic-13 (tên bay và xuyên phá), sau đó khung 8–15 của relic-08 tại điểm va chạm. Tịch Tà Thần Lôi giữ relic-11 cho sét chính và phát relic-14 dọc từng đoạn sét lan. Ba sheet bổ sung đều có 4×4 ô 224². Trên trang Relic chọn B08 hoặc B11 để mở từng sheet tương ứng.

## Thiên Địa và nhập định

- Bản đồ dùng `js/travel.js`, `css/travel.css`. Giữ ID tài nguyên trong `world.js`. Cảnh dừng vẽ khi đổi tab, vào trận hoặc khi tài liệu bị ẩn. `tests/travel.js` kiểm tra tọa độ, vùng, animation và lưu.
- Nguồn ở `assets/source`. Chạy `clang tools/travel_atlas.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -o /tmp/travel_atlas && /tmp/travel_atlas` để đóng gói các lưới 4×4. Sheet `zen.png` riêng 2×2 giữ nguyên độ phân giải. Nền worldland, meadow, sea, ocean, home, retreat dùng JPEG chất lượng 90.
- `flight` lên kiếm, cưỡi, ngự không, hạ xuống. `ride` sáu kiếm, chu, hồ lô, hạc và độn quang. `work` thu hái, khai khoáng, tưới, đọc. `craft` nạp, nhóm lửa, thu đan và xuất lò. `aura` tụ khí, kim đan, nguyên anh và pháp tướng. Đổi trạng thái game trước khi chạy hiệu ứng để phát lại và bỏ qua không phát thưởng hai lần.

### Cảnh nhập định

`tools/zen_atlas.c` đóng gói riêng seal 3×3 (kết kiếm quyết) và pond 4×4 (hạc, cá chép, sen, cành hoa). Dùng lệnh ở đầu file. Giữ phần ngón tay vượt biên trên hàng giữa. `js/travel.js` điều phối theo thời gian nhập định, ưu tiên đột phá rồi thao tác đổi kiếm rồi các chu kỳ nghỉ. Kiểm tra đủ khung bằng `tests/travel.js`, kể cả khi bảng Ngự kiếm mở.
