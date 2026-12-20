# Hợp đồng giữa các module

Tra [AGENTS.md](AGENTS.md) trước nếu chỉ cần tìm file. JavaScript thuần, script dùng chung biến toàn cục. Mở source trực tiếp được.

## Khởi động

`index.html` nạp systems → animation → skill-preview-catalog → garden → equipment → armory-ui → world → game. World đọc `window.fieldEngine` trong `DOMContentLoaded`. Game công bố API trước khi ảnh giải mã xong. Kiểm tra `engine.ready()` trước khi vào trận. Nếu treo ở màn nạp, kiểm tra `pics`, đường dẫn ảnh và `Promise.all` cuối game.js.

CSS theo thứ tự game → ink → world. Khi sửa HUD, kiểm tra cả lớp CSS ghi đè và trạng thái DOM do `hud()` hoặc `ui()` cập nhật.

## Lịch luyện trên bản đồ

1. `world.js` giữ thế giới trong `p`. `enterField → begin` gọi `loadout()` để chốt các chiêu, cấp chiêu, sức mạnh và độ khó. `go(2,'watch')` đưa trận lên bản đồ. Thu nhỏ gọi `go(2)`, kết thúc mới gọi `stop()`.
2. `game.js` giữ trận trong `S`. `fieldEngine.run → start → loop → update/draw`. Phân biệt `S.field` (lịch luyện) với `S.duel` (đấu boss). Đợt thường nối tiếp liền mạch. Khi đấu boss, nhân vật đuổi mục tiêu và tượng không nhận sát thương.
3. `settle()` chặn xử lý lặp bằng `S.settled`. Với lịch luyện, trả kết quả qua `journey.finish` rồi thoát. World phát thưởng một lần. Auto gọi lượt sau qua `queueMicrotask` sau khi kết toán xong. Thua hoặc thắng boss ngoài cốt truyện thì dừng Auto.

Khi sửa, thử trên màn hình hẹp cả lúc giảm chuyển động. Vào trận → thu nhỏ → đổi tab → xem lại → bật/tắt Auto → dừng. Kiểm tra không xuất hiện trận thứ hai, không nhân đôi thưởng và bản đồ nhận lại thao tác.

## Dữ liệu

| localStorage | Chủ sở hữu | Khi thay đổi |
|---|---|---|
| `linhson.world.1` | world.js · p, save, advance | Kiểm tra giá trị mặc định, khôi phục dữ liệu cũ, thời gian offline và sự kiện ẩn/hiện trang. |
| `linhson.run.7` | systems.js · LS, meta + game.js · checkpoint, resumeRun | Giữ tương thích với valid và persist. Thử lưu/tiếp tục ở hàng chờ thưởng. Lịch luyện và sân tập bỏ qua checkpoint. |

Tab 3 cũ bỏ trống. Bản đồ lưu x/y tương đối. Save cũ ưu tiên các chiêu thuộc bộ đã chọn, giữ cấp đã học và cất đồ cũ vào `legacy` ngoài gameplay. `p.active` chọn chiêu đang dùng, mỗi chiêu chiếm một ô. Cả bốn hệ có thể hoạt động cùng lúc. Lịch luyện dùng chiêu độc lập. Chỉ Tháp cũ dùng liên kết hệ.

Trong lịch luyện, `missing(i)` kiểm tra tài nguyên trước khi dùng ô. `swordCount`, `talismanCount` và danh sách loại rối `puppets` mặc định là 0, 0 và []. Sau khi chuyển save, swordCount lấy từ Armory.build(p).blades. equipmentV1.worn lưu UID có thứ tự, chi phí dùng chung với chiêu. Không suy số lượng từ cấp chiêu hoặc tu vi. Liên phù giới hạn số phù mỗi lần niệm. Luyện thể chỉ áp dụng hiệu ứng từng chiêu.

Auto offline cần thời gian thắng đã lưu. Tra `advance()` để tính số lượt. Khi đổi thứ tự kỹ năng, đối chiếu `arts`, `p.learn`, `p.active`, `loadout` và ID preview vì mỗi hệ chiếm sáu vị trí.

## Kiểm thử và xuất web

Chạy test theo [bảng](AGENTS.md). `combat.js` ghép scenarios.js, `progression.js` ghép expansion.js. Cả hai cắt source tại `Promise.all(` và dùng phần đầu smoke.js. Khi đổi bootstrap, kiểm tra lại điểm cắt. JSC giả lập DOM, cần thử kéo bản đồ và thao tác chạm trên thiết bị thật.

`sh build.sh` chép hai HTML, js, css, assets/sprites và danh sách frame lẻ sang dist. Thêm frame lẻ mới vào danh sách copy. Script giữ file cũ nên kiểm tra bản xuất trong thư mục sạch. Mở cả hai HTML từ bản xuất. Các script trong tools/ dùng để sinh asset, có thể ghi đè ảnh.

Chỉ tra [GameDesign-V6.md](GameDesign-V6.md) và README.txt khi cần lịch sử Tháp. Mốc trước khi rút gọn tài liệu có thể tra bằng `git show b47aae5:CodingGuideline.md`.

## Tải hình ảnh

Nạp js/loading.js đầu body cùng css/loading.css. LinhLoad.image giữ một đối tượng Image cho mỗi đường dẫn. LinhLoad.load đợi giải mã, hiện tiến độ và cho thử lại nếu lỗi. LinhLoad.ensure trả về true khi phải đợi, sau đó gọi lại thao tác. Nếu ảnh đã sẵn sàng, hàm trả về false để tiếp tục ngay.

Game gọi fieldEngine.prepare trước khi vào trận. Khai báo các sheet bổ sung của từng pháp bảo ở LinhLoad.relics để trận và trang Relic tải cùng bộ. Kiểm tra bằng JSC với tests/loading.js.

## Di chuyển ngoài trận

Nạp travel.js trước world.js. World giữ quyền ghi save, điều phối tab và giao dịch. LinhTravel dùng get() vì thao tác trang bị thay toàn bộ đối tượng p. travelV1 lưu vùng, vị trí, phương tiện, điểm đánh dấu và động phủ. Một đơn vị ứng với bề ngang khung game ở zoom 1. Di chuyển không thay đổi bộ kiếm hoặc số lượt lôi. Chạy tests/travel.js và tests/world-preview.js sau khi thay đổi.
