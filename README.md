# Linh Sơn · Thanh Vân Sơn

## Thử động tác chiến đấu

Mở [Đài diễn võ](realm-preview.html) để so sánh bốn cảnh giới, chọn kiếm, số lượng, biến thể và tốc độ. [Video mẫu](docs/Dien-Vo.webm) ghi lại sáu lượt diễn. Muốn xem nhân vật đánh mục tiêu bằng trang bị của mình, vào **Nhân vật → Thí Kiếm Đài** và chọn cảnh giới ở hàng dưới sân. Lựa chọn này chỉ thay ngoại hình trong lần thử. Tiến trình chính hiện từ Luyện Khí đến Trúc Cơ.

Mỗi cảnh giới dùng bốn bảng ảnh `van-rank` có 16 động tác, mỗi động tác bốn khung. Bảng a chứa thở và ba đòn cơ bản, b chứa các thế kiếm, c chứa hai cách dùng mỗi loại hỏa phù, d chứa bốn thế điều khiển kiếm trận. Bốn bảng `van-arts` dùng chung cho hiệu ứng. Các biến thể phối hợp lại những hàng ảnh này. Nguồn nằm trong `assets/source`. Chạy `./tools/pack-realms.ps1` trong PowerShell để đóng gói lại thành các ô 128 × 128, chân ở y = 112. Kiểm tra bằng `node tests/realm-art.test.cjs`.

## Lịch luyện

Mở [index.html](index.html) để tự động diệt yêu. Chạm **Hành trình** để xem các mốc, hoặc chạm mục tiêu bên cạnh để đi thẳng đến thao tác tiếp theo.

- **Nhân vật** hoặc chân dung mở trang bị, phù, khôi lỗi và công pháp. Chạm tên bộ dưới chân dung để đổi cấu hình. **Lò luyện** nhớ mục vừa dùng trong năm mục chế đồ. **Động phủ** mở Dược viên, Nhập định, Thí kiếm, Chiến báo, Khí vận và Thiết lập. Chạm cổng có cờ son để tiến ải hoặc đấu boss.
- Tỉ lệ rơi khoáng thử nghiệm là 12% ở quái thường, 60% ở tinh anh và 0,8% mỗi quái ngoại tuyến. Phẩm khoáng vẫn do khí vận quyết định. Khi chưa rèn kiếm ở ải đầu, sau mỗi 6 quái đến quái thứ 36, nếu thiếu khoáng Phàm so với mốc, game bù 1 viên. Các vật phẩm khác giữ luật riêng.
- Xem 24 dải chuyển động trong mục **Thanh Vân Sơn** ở [animation-preview.html](animation-preview.html). Tên tệp mới bắt đầu bằng `van-`. Ảnh gốc lưu trong assets/source. Sáu atlas 4×4 có ô 128 px, cuộn nhiệm vụ dùng bốn hàng 512×128. Nền tĩnh van-pass.png có kích thước 941×1672.

- Rèn Thanh Trúc Kiếm cần 6 khoáng cùng phẩm. Chọn đeo thêm, thay kiếm, giữ lại hoặc phân giải. Điểm lực chiến là ước tính để so sánh, Thí kiếm đo DPS trong 60 giây.
- **Lò luyện → Rèn kiếm → Tự phân giải** mặc định tắt. Khi bật, chỉ xét kiếm Phàm vừa rèn. Cả hai bộ phải có kiếm cùng loại, không còn đủ thần thức để đeo thêm và mọi cách thay hợp lệ đều làm giảm điểm. Kiếm cũ, khóa hoặc đang dùng được bảo vệ.
- Thưởng ngoại tuyến tự cộng vào túi, tối đa 8 giờ sau khi có mẫu tốc độ đánh trong 20 giây ở ải hiện tại. Bảng kết quả hiển thị số lượng thay đổi sau khi trừ tiêu hao.
- **Hành trang → Lưu Thanh Vân Sơn** cho phép xuất và nhập tiến độ riêng của Thanh Vân Sơn. Nhập tệp sẽ tắt tự phân giải. Dữ liệu chính dùng `linhson.path.7`, bản dự phòng dùng hậu tố `.backup`. Nếu cả hai hỏng, game chạy tạm và giữ nguyên bản lỗi.

## Thiên Địa và hệ thống cũ

Mở [index.html](index.html). Bản đồ dùng ảnh có sẵn, chơi được ngoại tuyến. Tiến độ lưu theo trình duyệt và địa chỉ trang.

- **Thiên Địa** · Chạm yêu thú để farm, cổng xanh để vượt ải, boss để khiêu chiến. Thu nhỏ vẫn đánh. Bật lặp trong trận để Auto. Nhân vật tự đánh ngay cả khi chưa học chiêu.
- **Công pháp** · Bắt đầu với 45 linh thạch và 4 ô thần thức. Học chiêu bất kỳ, chạm lại để nâng hoặc gỡ miễn phí. Các chiêu hoạt động độc lập. Chiêu thiếu phi kiếm, phù hoặc khôi lỗi vẫn học được và chưa chiếm ô. Phù và khôi lỗi vẫn chưa có màn cấp riêng. Thay đổi có hiệu lực từ trận kế tiếp.
- **Tiến độ** · Chạm chân dung để đột phá. Mỗi lần đột phá và lần đầu vượt từng ải tăng 1 ô, tối đa 41 điểm chung cho đồ và 24 chiêu. Mỗi ải mới thưởng thêm 25 linh thạch.
- **Động phủ** · Vào Dược viên từ cổng hoa trên Thiên Địa hoặc từ Động phủ. Chạm túi hạt ở giữa để chọn giống, chạm đất để gieo, chạm cây để tưới hoặc thu hoạch. Luyện đan tại Động phủ.
- **Túi trữ vật** · Xem nguyên liệu, theo dõi linh thảo, gieo hạt, ghép đan phương và dùng đan.

- **Ngự kiếm** · Thắng Rừng lần 1 nhận Thanh Trúc Kiếm, bí văn và mở lò. Lần 3 nhận Tùng Văn Kiếm. Chạm chân dung để xem đội kiếm. Đeo tối đa 12 kiếm kể cả kiếm phụ và 2 pháp bảo khác mẫu. Thanh Trúc Phong Vân Kiếm là pháp bảo đỏ tính vào số kiếm. Vượt Trụy Ma Cốc được thanh đầu, luyện thêm ở lò. Mỗi thanh thật tích 1 lượt Tịch Tà Thần Lôi. Hồi tuần tự 10 giây mỗi lượt.
- **Pháp bảo** · Chạm icon bên trái để thi triển. Đồ đang đeo tự đánh. Dưỡng Sinh Bình và Niết Bàn Đăng dùng từ túi một lần mỗi trận, không mất món.
- **Thử nội bộ** · Mở test.html tại máy để có kho đầy đủ và thử từng món với Ma Tôn. Tiến độ thử lưu riêng, chỉ bật trên file hoặc localhost.
- **Lò luyện** · Vào Động phủ, chọn mẫu và hai chất khác nhau. Chạm nguyên liệu để tìm nguồn. Cổng xanh cho phép đánh lại ải lấy lõi. Túi 120 món dành ít nhất hai vị trí cho kiếm, đầy sẽ dừng Auto. Phân giải kiếm dư để nhận đồ chờ.

## Bảo trì

Tra [AGENTS.md](AGENTS.md) để tìm hàm và test. Xem [CodingGuideline.md](CodingGuideline.md) khi đóng gói. Tạo ảnh, cắt sprite và gắn hiệu ứng theo [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md). Mở [sân duyệt](animation-preview.html) để xem hoạt ảnh độc lập.

Đặc tả · [Phi kiếm và pháp bảo](docs/Kiem-Va-Phap-Bao.md).
