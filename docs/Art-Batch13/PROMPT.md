# Linh Sơn • Batch 13 • Icon kỹ năng, linh dược và vật phẩm

Bạn phụ trách art 2D và đóng gói sprite cho game mobile idle tu tiên Linh Sơn. Hãy trực tiếp vẽ, cắt atlas và dựng preview. Đọc catalog.json trước. Đó là danh sách giao việc gồm 26 sheet, 246 ô. Thực hiện theo P0 → P1 → P2, tự kiểm sau từng sheet, tiếp tục không cần duyệt giữa chừng. Không sửa code game, không thay đổi chỉ số, tên, ID hoặc thêm tính năng.

## Chuẩn thị giác
- Minh họa thủy mặc, đường viền mực đậm có chỗ dày mỏng, một mảng màu khoáng chủ đạo, một điểm sáng. Giữ khoảng trống và độ tương phản trên nền giấy ngà lẫn xanh mực. Không phủ texture giấy lên vùng trong suốt.
- Mỗi hình có một chủ thể, một dấu hiệu phụ. Ưu tiên hình dáng khi thu về 28–40 px. Phân biệt được bằng bóng đen, không dựa riêng vào đổi màu. Vật phẩm nhìn nghiêng 3/4, kỹ năng là hành động đúng khoảnh khắc ra lực, cây mọc từ mặt đất.
- references/style là chuẩn nét, tỷ lệ, khung V3 và bối cảnh. references/legacy chỉ để đối chiếu đồ cũ, không bắt chước nét cũ hay suy luận thứ tự từ ảnh. Không vẽ khung, số lượng, khóa, cấp sao, cooldown, chữ, logo, nền vuông hoặc glow vào icon. Không chép tài sản game khác.
- Dùng công cụ tạo ảnh vẽ artwork gốc. Chia nhóm 3–6 hình cùng ngôn ngữ mỗi lần vẽ rồi căn từng ô. Code chỉ hỗ trợ cắt ghép, alpha, kiểm tra và preview. Tránh biến icon thành hình học đơn giản. Nếu không có công cụ vẽ, báo rõ giới hạn.

## Thứ tự sản xuất và tình huống kiểm tra
1. P0 • icon-road, ore, material, consumable. Linh mực là nghiên mực có bút, vé là thẻ trúc khuyết, giấy phù chưa viết, hai lá phù thành phẩm có ấn hình khác nhau. Lục dịch tưới cây, linh dịch hồi tượng, viên hồi máu phải khác cả dáng bình và dấu hiệu công dụng. Khoáng là tài nguyên 5 phẩm, không lẫn với vật liệu luyện bảo.
2. P0 • icon-arts, path, active. 24 chiêu trong cây công pháp giữ đúng thứ tự 4 hàng × 6 cột. Thanh Vân Sơn có 6 lựa chọn riêng. 11 kỹ năng pháp bảo vẽ theo tác dụng ghi trong brief từng ô. Ví dụ Phá Quân Toa là con thoi nhọn, còn Xuyên Tâm là luồng lực xuyên qua hai mục tiêu. Tịch Tà Thần Lôi là sét ba nhịp phân nhánh từ một điểm. Preview nút 28 px có lớp hồi chiêu đen 50% do preview phủ.
3. P0 • icon-herb, seed, pill, page, book. Mỗi loài có đặc điểm nhận diện xuyên suốt. Hạt chiếm phần lớn ô, kèm dấu hiệu loài nhỏ. Dược liệu là phần thu hoạch rời đã cắt. Mảnh phương, sách hoàn chỉnh và viên đan có chung dấu nhưng ba hình dáng khác nhau. Dựng 6 công thức đúng recipes.json để kiểm người chơi có nhận ra nguyên liệu ở cả túi và lò.
4. P1 • icon-sprout, young, ripe. Với mỗi loài giữ cùng góc nhìn và gốc ở [64,110]. Mầm cao 28–42 px, cây non 52–74 px, cây chín 82–100 px. Không phóng to một hình để giả ba giai đoạn. Thể hiện sự đổi lá, nụ, quả hay tai nấm. Không vẽ đất, chậu, bóng đổ. Preview lưới 12 hàng theo loài, 5 cột hạt → mầm → non → chín → thu hoạch.
5. P1 • icon-sword, relic, inlay, pet, fragment, branch. Chín kiếm cùng hướng từ trái dưới lên phải trên, khác chuôi, chắn tay và dáng lưỡi. Bản này dành cho túi đồ. Không dùng thay sprite bay. Thanh Trúc Phong Vân Kiếm là một hình cho cả sword-09 và pháp bảo b=11. Lôi ấn của đi ải có ID riêng. Khôi lỗi vẽ chân dung riêng cho ô nhỏ.
6. P1 • Biến thể luyện bảo. Bảo toàn 10 hình gốc, 5 dấu vật liệu tách rời. Trong preview chi tiết 96 px ghép dấu chủ liệu 22 px phía trái dưới, phụ liệu 15 px bên phải giữa. Tại 36–40 px chỉ hiện dấu chính nếu đọc được. Cho đổi thứ tự hai chất để kiểm 10 × 5 × 4 tổ hợp. Không tạo 200 PNG. Kiếm b=11 không ghép dấu. Không che khóa góc trái trên, số lượng phải dưới, dấu mới phải trên.
7. P2 • icon-mount, fortune, run, unlock, link. Tách phương tiện khỏi kiếm chiến đấu. Các mục chế độ phụ giữ namespace riêng, không tự mở khóa hay đưa vào HUD chính.

## Giao diện dữ liệu
Mỗi sheet theo cols × rows ghi trong catalog.json, đọc từ trái sang phải, trên xuống dưới. Kích thước ảnh = cols × 128 và rows × 128. Ô 128 × 128, PNG sRGB RGBA8 alpha thật, không trim hoặc xoay. Đa số hình nằm trong 104 × 104 giữa ô, lề tối thiểu 6 px. Preview lồng cả ô vào safe box 88 × 88 của khung 128. Không vẽ sẵn khung vào PNG. Giữ nét trắng ngà bên trong vật thể.

Xuất sprites/<id>.png và atlas/<id>.json theo mẫu atlas-template/. Mỗi cells[key] có row, col, bounds [x,y,w,h] là số nguyên cục bộ đo từ alpha thật. Mẫu chứa null phải hoàn thiện. Không đổi index 0/1-based. Không dùng tên tiếng Việt làm khóa. Manifest dùng version nguyên 1 và sheets theo manifest-template.json. Giữ catalog.json riêng. Không đưa sheet cũ vào manifest.

## Nghiệm thu
- QA so khớp 26 ID, 246 khóa, kích thước, alpha, lề, bounds, ô trống, trùng ảnh và tràn ô. Xem lại từng hình thật ở 24/28/36/48/96 px, cả đơn sắc. Đọc đúng ý nghĩa quan trọng hơn thêm chi tiết.
- preview/index.html offline không CDN, không fetch JSON, dùng PNG tương đối và metadata nhúng. Có lọc P0/P1/P2, ID, tên tiếng Việt, xem ở 360×640, nền sáng/tối, ẩn tên để thử đoán, chọn trạng thái khóa/trang bị, cây công pháp, ghép pháp bảo và dược viên. Chỉ đưa khung cần cho preview vào preview/ref/ nếu cần.
- Dừng và sửa khi hai hình khác chức năng gần như giống nhau. Báo cáo những điểm chưa xác nhận. Không dùng placeholder hoặc đánh PASS khi chưa kiểm.
- Trả một LinhSon-Design-Batch13.zip gồm sprites/, atlas/, manifest.json, qa.json với overall_auto_status và sheets theo ID, preview/, progress.json, README.md. Không giao PNG chưa cắt, frame rời, ZIP lồng, video hoặc bản sao toàn bộ references. Nếu thiếu quota, giao phần hoàn chỉnh theo sheet, ghi các ID thiếu và tiếp tục được từ progress.json.
