# Linh Sơn — bộ Lịch Luyện và Vấn Đạo

Gửi nguyên gói ZIP cho agent. Đọc ảnh trong references trước khi vẽ. Tạo art gốc, cắt frame, đóng atlas, có preview chạy được. Chỉ bàn giao asset, không sửa code game. Ưu tiên 1 là bộ boss, tiếp theo là map, rồi HUD.

## Mỹ thuật

Giữ nét bút lông thủy mặc, giấy ngà, mảng đen loang có khoảng thở. Ngọc nhạt cho linh lực, son trầm báo nguy. Không neon, viền sáng dày, gradient kim loại 3D, chữ, số, watermark, khung web. So tỷ lệ nhân vật và độ đậm với demons.png, lords.png và van-foes.png. van-pass.png là bố cục idle thật, valley.png là mẫu phong cảnh, van-fx.png là chuẩn hiệu ứng, hud-dock.png và van-dev.png là chuẩn icon. Phân biệt boss bằng dáng, vũ khí và nhịp, không đổi màu cùng một thân. Không bóp méo hay kéo giãn một pose để tạo các frame khác.

## 1. Vấn Đạo

Mỗi boss một sheet vd-01.png đến vd-10.png, PNG RGBA 6 cột × 6 hàng, ô 256 × 256 px. Góc 3/4 quay trái, chân tại (128,213), chiều cao thân khoảng 175 px, chừa biên 12 px. Test thu nhỏ còn 76 px và chân dung 58 px. Sáu hàng lần lượt idle thở, di chuyển, đánh thường, vận chiêu, trúng đòn, tan mực. Sáu hình khác nhau mỗi hàng, không trùng hình đầu ở cuối loop. Idle 6 fps và bước 10 fps lặp mượt. Đánh 12 fps chạm ở frame index 3. Vận chiêu 3 giây, vào thế 0–1, lặp tụ lực 2–3, giải phóng 4–5, tác động tại frame 4. Trúng đòn 18 fps, tan mực 10 fps phát một lần. Tách FX khỏi thân.

| ID | Hình dáng và diễn xuất | FX tại điểm tác động |
|---|---|---|
| 01 Sơn Nhạc | Thạch thú lưng núi hạ vai giậm chân | Bụi đá tỏa sát đất |
| 02 Thiết Nham | Tê ngưu giáp phiến xoay sừng đỡ | Vảy giáp chặn hit |
| 03 Cuồng Phong | Lang yêu bờm dài xoắn người vồ | Ba vệt trảo riêng cách 0,45s |
| 04 Xích Diệm | Hỏa hồ đuôi tàn tro cuộn che thân | Phù lửa bị hút vào đuôi |
| 05 Cự Linh | Lực sĩ đá vác chùy, trọng tâm thấp | Đất nứt hình quạt |
| 06 Thanh Mộc | Lộc yêu gạc cành, rễ bám đất | Hồi phục lá ngọc hướng vào tâm |
| 07 Kim Cang | Viên hầu đeo vòng đồng, khoanh tay | Khiên 8 mảnh, tách lớp vỡ riêng |
| 08 Lôi Quân | Điểu yêu sải cánh, mỏ nhọn | Vòng son báo trước rồi sét giáng |
| 09 Huyền Ảnh | Hạc đen áo khói, cúi rũ sau tung chiêu | Ấn suy yếu hé mở, loop 3s |
| 10 Ma Tôn | Ma tướng giáp mực, trường kích | 50% HP vỡ mặt nạ, thêm vd-10b.png đủ 6 hàng cho pha hai |

FX riêng vd-fx-01…10, mỗi clip 8 frame 192 px, 4×2, 16 fps, alpha sạch. Tâm mặt đất (96,144), hiệu ứng thân (96,96). Xuất riêng báo trước, tác động và loop nếu có. Không vẽ quái phụ.

## 2. Lịch Luyện

Sáu cảnh 720×1280 dọc, camera ngang nhân vật chạy trái sang phải. Cùng phối cảnh van-pass. Chừa 0–28% cho HUD, 45–64% cho quái và kiếm, 70–100% cho thanh tu vi và menu. Mặt đường ở 58%. Không vẽ nhân vật, nút hay item lên nền. Mỗi cảnh có hậu cảnh kín, trung cảnh và tiền cảnh trong suốt nối ngang liền mép. Xuất ll-01…06-back/mid/front.png. Xuất thêm thumbnail riêng 256×112 cho mỗi map.

1. Thanh Trúc Lâm, rừng tre ngọc, lá rơi thưa.
2. Hắc Thiết Sơn, mỏ khoáng đen, vách đá phân lớp.
3. Yêu Thú Cốc, cổng xương thú, dấu chân, sương núi.
4. Bách Thảo Viên, ruộng thuốc bậc thấp, thác xa.
5. Hỏa Vân Động, miệng hang, vân son, vài đốm tro.
6. Trúc Cơ Bí Cảnh, đảo nổi, thác mây, cổng đá mờ.

## 3. HUD và bàn giao

Icon 128 px đọc rõ ở 31 px gồm chuyển map, thử thách, Vấn Đạo, tinh anh, thú hiếm, kỷ lục, thử lại, đổi bộ. Hai clip mở map và phá ấn thắng tầng, 8 frame 256 px mỗi clip, 12 fps. Tắt chuyển động vẫn có keyframe dễ hiểu.

Mỗi atlas kèm JSON cùng tên, tọa độ pixel từ góc trái trên, không xoay hoặc trim. Mẫu một frame và clip minh họa

```json
{"image":"vd-01.png","size":[1536,1536],"frames":[{"id":"idle_00","x":0,"y":0,"w":256,"h":256,"pivot":[128,213],"durationMs":167}],"clips":{"idle":{"frames":["idle_00"],"loop":true}}}
```

Ghi đủ ID frame theo thứ tự, pivot, thời lượng, loop, impactFrame tính từ 0. Bàn giao ZIP gồm atlas PNG+JSON runtime, source và frames cắt rời ở thư mục riêng, contact sheet, preview HTML có nền sáng/tối, tốc độ 1× và 0,25×. Kiểm tra chân đứng yên, không lẹm mép, không dính ô bên cạnh, không viền trắng. Render một mẫu 360×640 và 390×844 trước khi nhân bộ.
