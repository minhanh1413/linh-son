# Linh Sơn · Liên kích và biên nhận chiến lợi phẩm

Bản tích hợp trên main tiếp nối combat trên bản đồ, không thay lối vào các trận, phần thưởng gốc hay logic đột phá.

- **50 hoạt ảnh Liên kích** dùng được trong lịch luyện. Số lượng, lưới PNG và skin không đổi; nay chúng gắn vào sáu bộ hiệu ứng theo cặp công pháp. Kiếm/Phù đốt, Kiếm/Khôi sửa khôi lỗi, Kiếm/Thể gây choáng thường, Phù/Khôi lan rộng và sửa khôi lỗi, Phù/Thể hồi sinh lực, Khôi/Thể kết hợp phòng thủ. Mỗi skin trong một nhóm giữ cùng thông số để lựa chọn mỹ thuật không trở thành lựa chọn sức mạnh.
- **Cách thử:** vào Công pháp, trang bị hai hệ trong cùng một bộ, mở Liên kích và chọn một chiêu. Vào trận mới, duy trì giao tranh hoặc hạ quái để tích 100%. Chạm nút Liên trên thanh trận. Một lần mỗi đợt, sát thương đến đúng khung phát c4. Tự dùng chỉ hoạt động khi cả lựa chọn Liên kích tự dùng và Auto lịch luyện đều bật. Boss không bị hủy niệm bởi Liên kích.
- **Biên nhận trận:** trận thường hiện số thạch, tu vi thực nhận, quặng và trang bị giữ lại. Lượt Auto không bị popup chặn. Kết quả gần nhất vẫn xem được ở Nhật ký. Trang bị, hạt và tàn quyển dùng icon mới trong túi/dược viên.
- **Tương thích:** bổ sung tùy chọn vào bản lưu thế giới. Save cũ không bật Liên kích tự động; không chuyển đổi công pháp, đồ, vị trí hoặc thay ID của 24 kỹ năng gốc. Không thêm yêu cầu mạng.
- **Kiểm tra:** `node tests/resonance.test.cjs`, `node tests/world-resonance.test.cjs`, `node tests/animation.test.cjs`, `node tests/gallery.test.cjs`, `python tests/combo_sheets.py`, `python tests/verify_sheets.py`, `sh build.sh`. Test thế giới dùng DOM mô phỏng, không dùng GPS thật hoặc bản lưu của người dùng.

## Tuần tra dị thú

- Mở **Thiên Địa → Dị thú** hoặc **Thiết lập → Tuần tra dị thú**. Đây là sáu trận tùy chọn, không cần GPS. Thỏ Mực mở ngay, các trận còn lại mở ở Luyện Khí 2, 4, 6, 9 và 12.
- Mỗi trận có ba đợt, cùng một dị thú dẫn đầu. Đợt cuối là bản tinh anh đấu trực tiếp với Hàn Lập. Đạp Trúc áp sát, Mặc Vũ đánh xa, Thạch Giáp dựng giáp giảm sát thương, Hồi Diệp hồi máu đồng minh gần, Trúc Tiên đánh tầm trung, Băng Nham có nhịp niệm dài.
- Trận chính đọc atlas V5 để phát di chuyển, xuất chiêu, trúng đòn và gục. Body và hiệu ứng đọc khung theo cùng đồng hồ chiến đấu, chạm đúng khung phát. Nếu thiếu atlas, game dùng sprite dự phòng. Tích hợp này không thay tài nguyên của các trận cũ.
- Vẫn có chiến lợi phẩm thường; thưởng thêm 8–30 linh thạch chỉ trao lần đầu. Tuần tra không hỗ trợ Auto, không cộng chiến lợi phẩm offline. Lịch luyện liền mạch nay mở lại Liên kích khi sang đợt mà không làm mất phần đã tích.
- Hai test combat/world ở trên kiểm tra đủ sáu tuyến, đợt cuối và kết toán, không đánh trước khung phát, mở theo cảnh giới, lưu thắng đầu, chặn Auto. Kiểm tra mô phỏng; không cần GPS hay mạng.

## Chiến lợi phẩm dị thú và túi đồ

- Khi thắng lần đầu, mỗi dị thú gửi một pháp bảo riêng vào **Túi đồ → Hòm dị thú**. Túi đầy thì món nằm nguyên trong hòm, không bị đổi thành quặng. Tiến độ đã thắng trước bản này cũng nhận được món tương ứng một lần.
- Các món cũ giữ nguyên cộng sát thương. Pháp bảo dị thú có thêm hiệu ứng theo ô: phi kiếm +6 điểm % chí mạng, hộ phù giảm 8% sát thương lên Hàn Lập, pháp ấn giúp Liên kích tích nhanh hơn 25%. Chỉ áp dụng trong chiến đấu trên bản đồ, không đổi Thí Luyện Tháp.
- Túi có bộ lọc theo ô, so món đang mặc, khoá giữ đồ và xác nhận phân giải. Mặc nhanh không tự bỏ trang bị đã khoá hoặc pháp bảo đang mặc. Không thể rã pháp bảo dị thú.
