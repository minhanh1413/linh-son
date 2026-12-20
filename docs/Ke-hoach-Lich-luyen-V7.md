# Linh Sơn · Kế hoạch cải thiện màn Lịch luyện

Phạm vi là Thanh Vân Sơn trong index.html. Tài liệu này mô tả công việc dự kiến. Bản đang chơi chưa đổi. Đích đầu tiên là một đoạn mẫu 8–10 giây đủ để so sánh với game gốc trước khi sản xuất hàng loạt.

## 1. Chuẩn hình ảnh và chuyển động

| Đối tượng | Mẫu trong assets/sprites | Chi tiết phải giữ |
|---|---|---|
| Tu sĩ | idle-adept.png | Tỉ lệ đầu và thân, búi tóc, mặt nghiêng, áo, giày, hướng nhìn, độ dày nét |
| Phi kiếm | swords.png, jade.png | Dáng lưỡi, chuôi, sắc ngọc, trục kiếm |
| Quái | spirits.png, demons.png | Dáng, tỉ lệ với tu sĩ, chất mực của từng loài |
| Chiến trường | valley.png, terrain.png, garden-valley.jpg | Giấy ngà, núi xa nhạt, nét đậm ở gần, khoảng trống giữa hai phe |
| Hiệu ứng và giao diện | idle-qi.png, idle-charms.png, ui_skills.png, hud-dock.png, hud-paper.png | Ngọc cho linh lực, son cho nguy hiểm, vàng cổ dùng tiết chế |

Đưa ảnh mẫu thật vào từng lần tạo ảnh. Dùng lại nguyên hình tĩnh khi có thể. Toàn bộ chuyển động của đợt làm lại dùng chuỗi khung hình tạo bằng công cụ sinh ảnh, kể cả vệt kiếm, va chạm, khói, lá, lửa lò và phản hồi HUD. Không dùng script vẽ khung, nội suy biến dạng, rung phóng ảnh tĩnh, hạt lập trình hoặc CSS tạo chuyển động thay thế. Không thay hình gốc bằng bản vẽ lại chỉ vì khác độ phân giải.

Mã tích hợp chỉ chọn và phát khung, đặt ảnh theo tọa độ gameplay và đồng bộ sự kiện. Logic di chuyển, chọn mục tiêu, tính sát thương và vùng chạm vẫn thuộc game. Tên, số và văn bản để riêng khỏi ảnh. Công cụ cắt và đóng gói chỉ xử lý các khung đã có.

## 2. Đoạn mẫu đầu tiên

1. Chụp cùng một trạng thái ở 390×844 và 320×568. Làm bản bố cục tĩnh trước, dùng đúng nhân vật và quái hiện có. So sánh có HUD và tắt HUD.
2. Sinh thử ba dải ngắn. Dải A gồm 8 hình thở và vạt áo, lặp khoảng 1,6 giây. Dải B gồm 6 hình bấm kiếm quyết, phát một lần. Dải C gồm 6 hình vết chém mực từ bén nét đến tan, phát một lần. Tách người, kiếm và vết chém thành các lớp ảnh riêng.
3. Ghép một lượt đứng → ra lệnh → kiếm trúng một quái → thu thế → trở lại đứng. Giữ mốc va chạm hiện có của kiếm khoảng 310 ms sau xuất chiêu. Đổi nhịp phát ảnh nếu lệch, không trì hoãn sát thương để đợi animation.
4. So sánh cạnh ảnh gốc ở kích thước thật, cả lúc đứng và khi phát liên tục. Nếu mặt đổi, nét dày lên, tóc nhảy, chân trượt hoặc vệt chém che mục tiêu, tạo lại đúng dải lỗi. Chưa mở rộng sang các loài quái khác khi mẫu còn lỗi.

## 3. Bố cục và đường vào chức năng

| Vị trí | Hành vi mới | Điều phải giữ |
|---|---|---|
| Avatar và lực chiến | Mở bảng nhân vật với phi kiếm, pháp bảo, khôi lỗi, phù lục, công pháp và thần thức | Đeo, tháo, kéo kiếm, đổi kiếm và hai bộ cấu hình |
| Cạnh avatar | Đổi Quét quái / Boss, hiển thị bộ đang dùng | Một chạm, không tự đổi khi vào boss |
| Trên cùng | Tài nguyên gọn, khí vận; chuyển nhạc và SFX vào thiết lập | Vẫn truy cập được lúc lịch luyện |
| Đường núi | Cổng có cờ son thay nút đỏ giữa cảnh | Đấu boss, tiến ải hoặc chiến báo đúng theo trạng thái |
| Dưới chiến trường | Cuộn nhiệm vụ nhỏ, thanh tu vi và đột phá | Nhấn mục tiêu đi thẳng tới thao tác |
| Một hàng đáy | Nhân vật · Hành trang · Lò luyện · Công pháp · Động phủ | Xóa hàng trang bị khỏi HUD, giữ đủ chức năng |
| Lò luyện | Rèn kiếm, luyện đan, vẽ phù, chế khôi, luyện bảo | Nhớ mục gần nhất. Lối tắt chỉ định mục luôn ưu tiên hơn |
| Động phủ | Dược viên, nhập định, thí kiếm, chiến báo | Có đường trở lại đúng màn hình |

Tối thiểu 50% chiều cao dành cho cảnh chơi khi đóng bảng. Vùng chạm chính tối thiểu 44×44 px. Không vẽ chữ lên nền. Khi đánh đông, tránh để số sát thương, kiếm và tên boss lẫn với vùng bấm.

## 4. Thứ tự sản xuất sau đoạn mẫu

| Đợt | Ảnh và trạng thái | Điều kiện chuyển bước |
|---|---|---|
| A · HUD | Khung giấy, icon cùng bộ, đỉnh đồng tắt / âm ỉ / đủ liệu, cuộn thư, dấu son | Thử mọi lối vào cũ, đặc biệt rèn → so sánh → thay kiếm, thử DPS và về từ Dược viên |
| B · Chiều sâu | Viễn sơn tĩnh, mây, đền và thác xa, trúc trung cảnh, nền chiến đấu, lá và sương gần | Nền đứng yên. Lớp động dùng chuỗi ảnh lặp. Nhìn rõ chân nhân vật và mục tiêu, không dùng mờ toàn cảnh |
| C · Chiến đấu | Tụ khí, xuất và thu kiếm, trúng nhẹ / mạnh, tan mực, tinh anh xuất hiện | Không thêm thực thể chiến đấu. Kiểm tra nhiều kiếm, quái đông, phù, khôi lỗi và chế độ giảm chuyển động |
| D · Phần thưởng | Khoáng năm phẩm, dấu nhận, kết quả rèn, cổng boss, đột phá | Nhận biết phẩm qua dáng và màu ở 31 px. Chỉ sự kiện hiếm chiếm tiêu điểm. Không hiện hình khoáng nếu không có thưởng |

## 5. Cân bằng tách riêng khỏi bản mỹ thuật

Giữ bản gốc làm đối chứng. Hiện mọi quái cho khoáng. Mẫu ngắn ở ải đầu cho khoảng 59 quái/phút và đủ 6 khoáng Phàm sau khoảng 7 giây. So sánh thêm tốc độ quái xuất hiện với tốc độ hạ quái trước khi kết luận kiếm yếu.

- Thử riêng xác suất rơi khoáng thường 12%, tinh anh 60%. Dùng bảng phẩm hiện tại và giá 6/12 trước. Không đồng thời đổi giá, phẩm, tốc độ sinh quái và sát thương.
- Trong path.js, tách kết quả không rơi khỏi phẩm Phàm có mã 0. Trong road.js, giữ phản ứng chết dù không rơi khoáng. Vẫn tính khí vận, tiến độ, giấy và các tài nguyên khác theo luật riêng. Không dùng hiệu ứng nhặt đồ cho mọi lần hạ quái.
- Đo thời gian rèn thanh đầu, khoảng chờ dài nhất, lượng rèn thực tế sau phân giải, tốc độ farm khi có 0/2/4 kiếm và số kiếm đáng thay. Mục tiêu ban đầu 20–40 giây cho kiếm đầu. Nếu đuôi chờ quá dài, thử bảo đảm riêng lần đầu.
- So sánh thu nhập 5 phút, 1 giờ, 8 giờ ngoại tuyến với cùng trang bị. Kiểm tra mức tiêu hao phù, giấy, số lượt rèn theo từng phẩm và khả năng nhận trùng. Tỷ lệ rơi thấp hơn vẫn có thể làm dư khoáng sau 8 giờ.
- Chỉ chốt bảng phẩm và hiệu suất offline sau khi xem số đo. Giữ nguyên tài nguyên người chơi đang sở hữu.

## 6. Bàn giao và kiểm tra

- Ảnh nguồn mới trong assets/source, sheet chạy game trong assets/sprites với tên riêng. Giữ nguyên ID, lưới và neo các sheet cũ. Dải bổ sung theo chuẩn ô 128×128 khi phù hợp, biên trong suốt ít nhất 4 px, neo chân (64,112), tâm hiệu ứng (64,64). Dùng một tỉ lệ cho cả chuỗi. Cảnh lớn và atlas đặc thù giữ kích thước riêng.
- Ghi số khung, thời lượng từng hình, mốc va chạm, điểm neo và quy tắc lặp. Kiểm tra nền trong suốt trên giấy sáng và nền tối. Không chấp nhận nhảy tỉ lệ hoặc hình lấn ô.
- Duyệt trên animation-preview.html rồi kiểm tra trong trận thật ở 320×568, 390×844 và 1366×768. So sánh mức sử dụng bộ nhớ và tốc độ khung hình với bản gốc. Tắt các lớp trang trí khi giảm chuyển động.
- Chạy road, combat, world-preview, smoke nếu thay khởi động, animation.test.cjs, gallery.test.cjs và kiểm tra atlas theo ANIMATION_GUIDE.md. Thử bản đóng gói ngoại tuyến, lưu và mở lại, kiểm tra không mất đồ và không nhân đôi thưởng.
- Không tự động rèn kiếm, không thêm tính năng sau mốc đó, không thay toàn bộ phong cách hay đăng bản chạy lên mạng.
