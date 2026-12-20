> Tư liệu thiết kế Tháp trước khi chuyển sang bản đồ GPS. Xem [README.md](README.md) cho giao diện hiện tại. Số liệu cân bằng bên dưới thuộc lần chạy cũ.

# Linh Sơn • Duyên khởi | Đánh giá sau triển khai

## Các quyết định thiết kế

| Vấn đề | Giải pháp đã tích hợp | Cách thử |
|---|---|---|
| Khó đọc khi nhiều chữ | Dùng các sheet nét mực cho 24 kỹ năng, 8 pháp bảo, nút, khung, tài nguyên, trạng thái, phần thưởng. Giữ chi phí và tên quan trọng | Chọn hệ, mở bảng, kiểm tra mũi tên, số cấp, giá và khóa |
| Cảm giác đòn đánh | Chí mạng cơ bản 6% ×1,7, số bay cong, đẩy lùi, lóe sáng. Chiêu nặng có rung và dừng khoảng 40 ms. Âm thanh tổng hợp chạy cục bộ | Mở menu để tắt âm hoặc giảm chuyển động |
| Trận chơi lặp lại | Mỗi 3 đợt có 3 lựa chọn, mặc định ưu tiên Công. 12 cơ duyên, 3 phần bù nếu cạn lựa chọn. Đợt 15 xếp hàng 2 lần chọn | Chọn Chờ tôi để ngừng đếm tự động. Đổi sang Thủ hoặc Tài nguyên để so sánh |
| Kỹ năng hoạt động độc lập | Hai hệ cùng đạt Trúc Cơ, mỗi hệ đã học chiêu đầu thì tự mở liên kết. Không tốn thêm tiền | Xem Tu luyện, chọn hai hệ, kiểm tra hiệu ứng trong trận |
| Boss thiếu khác biệt | Đợt 5 Địa chấn, 10 hồi máu và gọi 2 phân thân, 15 tạo vùng độc và triệu hồi rắn, 20 đổi pha khi còn nửa máu | Trong Thử chiêu, chọn boss rồi Gọi. Dùng Q lúc niệm để ngắt, E chặn sát thương nhưng không ngăn hồi máu hoặc triệu hồi |
| Ít áp lực lên tượng | Thạch yêu giảm sát thương nhỏ. Độc xà để độc. Yêu hồ hồi máu. Ma tu bắn xa. Ảnh ma dịch chuyển. Trùng yêu tách đôi. Bạo liệt thú nổ. Thiết giáp ngưu lao thẳng vào tượng | So số máu tượng còn lại khi chọn các hướng khác nhau |
| Thiếu động lực chơi lại | Đạo điểm theo số đợt qua và mốc boss. Thưởng 10 khi thắng. Có 13 mở khóa gồm nhân vật, trang phục, linh thú, công pháp, cơ duyên, pháp bảo, ải, độ khó và vô tận | Trở về Động phủ sau một trận. Mở khóa và bật Vân Du riêng nếu muốn |
| Dễ mất trận khi đóng | Lưu đầu đợt và hàng chờ thưởng vào trình duyệt. Tự dừng khi rời trang | Mở lại đúng đường dẫn và chọn tiếp tục |
| Khó biết nguồn gây sát thương | Theo dõi riêng 4 hệ, trận ấn, pháp bảo và liên kết. Không tính phần sát thương vượt máu | Chạm ô pháp bảo hoặc Sát thương lúc kết thúc |

## Sáu phối hợp

- Kiếm với Phù tạo Liệt Hỏa Kiếm. Phi kiếm gây thêm sát thương xuyên và đốt trong 3 giây.
- Kiếm với Khôi lỗi cho từng khôi lỗi một thanh kiếm hộ thân bay quanh.
- Kiếm với Luyện thể tạo vòng kiếm khí khi địch áp sát.
- Phù với Khôi lỗi biến khôi lỗi tử trận thành vụ nổ gây cháy.
- Phù với Luyện thể tạo vành lửa quanh người.
- Khôi lỗi với Luyện thể chia sẻ 20% sát thương và hồi phục theo nhịp.

## Pháp bảo

Ba ô trang bị, năm phẩm chất. Cùng món được nâng thay vì nhân đôi. Một món mới khi đầy ô có thể thay món cũ hoặc đổi 24 đá. Máy chọn món yếu nhất để thay, ưu tiên giữ món mạnh hơn. Đợt cuối của chiến dịch trả đạo điểm và rương kết quả thay vì bắt chọn trang bị sau khi đã thắng.

| Món | Hiệu ứng |
|---|---|
| Tụ Linh Châu | +5% khí mỗi bậc |
| Huyền Thiên Thuẫn | Chắn định kỳ, kéo dài theo bậc |
| Vạn Hồn Phiên | Mỗi 6 hồn tạo sóng sát thương |
| Lôi Linh Châu | Sét đánh gần tượng mỗi 4 giây |
| Sơn Hà Ấn | Trấn áp và gây choáng mỗi 6 giây |
| Ngự Thú Hoàn | Triệu hồi thú lao xuyên mỗi 6 giây |
| Càn Khôn Đỉnh | Mỗi đan hoặc bình vượt 3 đổi thành đá |
| Thất Bảo Liên Đăng | Hồi cả người và tượng mỗi 5 giây |

## Kiểm tra cân bằng

420 lượt mô phỏng ở độ khó thường. Mỗi dòng dùng 30 seed với trận ấn tự động và 30 seed khi không dùng ấn. Cùng seed khởi đầu, diễn biến có thể khác sau các quyết định. Script mua chiêu theo ID ở đầu đợt, dùng đan dưới 55% HP, bình khi tượng dưới 225. Cơ duyên theo ưu tiên Công. 0 Kiếm, 1 Phù, 2 Khôi lỗi, 3 Luyện thể. Mỗi chữ số sau hệ đầu chỉ hệ chọn ở mốc kế tiếp.

| Lộ trình | Tự động thắng | Không dùng ấn thắng |
|---|---:|---:|
| 0010110202 | 27 | 17 |
| 1101001012 | 30 | 30 |
| 2202002121 | 24 | 26 |
| 0123012301 | 28 | 28 |
| 3210321032 | 30 | 28 |
| 3313113030 | 30 | 30 |
| 0010110202 không mua chiêu | 0 | 0 |

Trong 92 lượt thua, 16 lượt có tượng hết máu. Hai lộ trình thắng trọn 60/60 cho thấy mức Thường còn dễ với người dùng thuốc và nâng đúng nhịp. Ưu tiên thử tiếp sự khác biệt giữa người mới và bot, hiệu quả của Khôi lỗi, độ rõ của cảnh báo ở tốc độ 3×. Không suy ra tỷ lệ thắng người thật từ số này.

Tệp tests/balance-results.txt ghi theo thứ tự tự động, seed, lộ trình, kết quả, đợt, HP tượng, HP người. Các bài kiểm thử dùng DOM và Canvas mô phỏng. Chưa xác minh thiết bị thực. Nút nhân đôi thưởng ẩn khi ứng dụng chủ chưa tích hợp nhà cung cấp quảng cáo. Không có quảng cáo hoặc truy cập mạng trong bản offline.
