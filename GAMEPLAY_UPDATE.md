# Linh Sơn · Liên kích và biên nhận chiến lợi phẩm

Bản tích hợp trên main tiếp nối combat trên bản đồ, không thay lối vào các trận, phần thưởng gốc hay logic đột phá.

- **50 hoạt ảnh Liên kích** dùng được trong lịch luyện. Số lượng, lưới PNG và skin không đổi; nay chúng gắn vào sáu bộ hiệu ứng theo cặp công pháp. Kiếm/Phù đốt, Kiếm/Khôi sửa khôi lỗi, Kiếm/Thể gây choáng thường, Phù/Khôi lan rộng và sửa khôi lỗi, Phù/Thể hồi sinh lực, Khôi/Thể kết hợp phòng thủ. Mỗi skin trong một nhóm giữ cùng thông số để lựa chọn mỹ thuật không trở thành lựa chọn sức mạnh.
- **Cách thử:** vào Công pháp, trang bị hai hệ trong cùng một bộ, mở Liên kích và chọn một chiêu. Vào trận mới, duy trì giao tranh hoặc hạ quái để tích 100%. Chạm nút Liên trên thanh trận. Một lần mỗi đợt, sát thương đến đúng khung phát c4. Tự dùng chỉ hoạt động khi cả lựa chọn Liên kích tự dùng và Auto lịch luyện đều bật. Boss không bị hủy niệm bởi Liên kích.
- **Biên nhận trận:** trận thường hiện số thạch, tu vi thực nhận, quặng và trang bị giữ lại. Lượt Auto không bị popup chặn. Kết quả gần nhất vẫn xem được ở Nhật ký. Trang bị, hạt và tàn quyển dùng icon mới trong túi/dược viên.
- **Tương thích:** bổ sung tùy chọn vào bản lưu thế giới. Save cũ không bật Liên kích tự động; không chuyển đổi công pháp, đồ, vị trí hoặc thay ID của 24 kỹ năng gốc. Không thêm yêu cầu mạng.
- **Kiểm tra:** `node tests/resonance.test.cjs`, `node tests/world-resonance.test.cjs`, `node tests/animation.test.cjs`, `node tests/gallery.test.cjs`, `python tests/combo_sheets.py`, `python tests/verify_sheets.py`, `sh build.sh`. Test thế giới dùng DOM mô phỏng, không dùng GPS thật hoặc bản lưu của người dùng.
