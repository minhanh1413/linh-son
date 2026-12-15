# Linh Sơn · Thiên Địa

Mở index.html. Bản đồ khởi động ở chế độ mô phỏng nếu chưa cho phép định vị. Để dùng GPS trên điện thoại, phục vụ trang qua HTTPS và chạm Bật GPS. Nền đường phố sử dụng ô ảnh CARTO và dữ liệu OpenStreetMap. Khi mất mạng, nền thủy mặc chỉ mang tính minh họa.

- Thiên Địa — Chạm cây, quặng, yêu thú hoặc cổng xanh. Nhấn giữ nền để đánh dấu. Chạm cổng đỏ đã đánh dấu để gỡ.
- Động phủ — Khai mở, gieo hạt, chạm cây chưa chín để tưới lục dịch. Thời gian dư tăng sản lượng. Ghép đan phương trong Luyện đan. Chạm nguyên liệu để theo dõi trên bản đồ.
- Công pháp — Ba bộ, tối đa hai hệ mỗi bộ. Thay đổi áp dụng từ lượt đánh kế tiếp. Chạm chân dung để đột phá.
- Tu luyện — Tĩnh tu hoặc lịch luyện. Chuyển tab vẫn đánh. Tự động nhận bù tối đa 8 giờ với 65% hiệu suất từ thời gian thắng của điểm đã chọn. Tháp 20 đợt dùng bản lưu riêng. README.txt mô tả cơ chế tháp cũ.
- Túi đồ — Mặc nhanh, phân giải đồ yếu và dùng đan. Khi đủ 60 món, đồ mới chuyển thành quặng.

Dữ liệu thế giới, mốc GPS, vùng sinh tài nguyên và động phủ lưu trong localStorage theo trình duyệt và địa chỉ web. Không đồng bộ tài khoản. Đổi tên miền hoặc xóa dữ liệu trang có thể làm mất tiến độ. Chưa có PvP.

Chạy sh build.sh để cập nhật dist. Sheet world.png dùng tools/tiles.c với tham số 6. Không cần build để mở index.html trong source.
