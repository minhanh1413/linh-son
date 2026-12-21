# Linh Sơn · Vấn Đạo — brief sản xuất

Hãy vẽ và cắt sprite hoàn chỉnh cho **đúng 10 boss gốc**, một đấu trường và bản đồ chọn tầng. Dùng bộ hình tham chiếu trong references. Các vòng sau dùng lại cùng 10 ID, tránh tạo biến thể theo tầng. Kỹ năng, mốc thời gian và trục sân lấy từ gameplay hiện hành. Giao art và bản xem thử, giữ nguyên code game.

## Ảnh mẫu và bố cục

- van-pass.png cho bố cục chiến đấu ngang trong màn hình điện thoại dọc. valley.png cho nét núi, sương, giấy. demons.png, lords.png cho tỷ lệ, viền mực, góc nhìn. spirits.png cho cỡ linh thú. van-fx.png, battle_fx.png, van-rare.png cho hiệu ứng. hud-dock.png cho độ tương phản icon. Các boss cần silhouette và bộ pose mới hoàn toàn.
- Thủy mặc tiên hiệp trên giấy ngà sần, thân có vùng đen đặc, đường cọ đậm nhạt, chi tiết chọn lọc. Ngọc xám cho khí hồi phục, son trầm cho tín hiệu sát thương. Tránh glow neon, giáp 3D bóng, viền sticker, nền đen, chữ, số và watermark.
- Sân logic 360×640, xuất 720×1280. Người chơi bên trái x=76. Boss quay trái, chân y=388, tâm ngang x=249 cận chiến hoặc 279 đánh xa. Nhập sân từ x=382. Kích thước hiển thị 132×132. Giữ vùng y=64–166 sáng, ít chi tiết cho tên, đồng hồ và máu. Vùng y=275–415 cần tương phản với thân và đạn. Không vẽ nhân vật, thanh máu hay nút lên nền.
- vd-arena.png là đỉnh Vấn Đạo Đài, nền núi nhiều lớp, bệ đá phẳng nứt nhẹ giữa hai vách mây, cờ vải bạc ngoài rìa. Tách mây trôi và cờ thành vd-ambient.png RGBA, 8 cột × 2 hàng, ô 192, 8 fps loop, neo ở mép trên cho cờ. vd-route.png là tranh ngang 1200×500 đặt dưới lưới chọn tầng 5 cột × 2 hàng, nét núi và đường bậc đá mờ. Tách ba trạng thái chưa mở, đang chọn, đã vượt thành vd-nodes.png 3×1 ô 128. Chừa tâm cho số tầng động.

## Quy cách chuyển động

Mỗi boss vd-01 đến vd-10 có một PNG RGBA 2048×2048, 8 cột × 8 hàng, ô 256×256. Neo chân (128,211) tính từ góc trái trên. Trong ô chừa 12 px an toàn, vũ khí không lấn ô. Hướng gốc nhìn trái. Vẽ 8 tư thế liên tiếp mỗi hàng, tránh lặp lại cùng ảnh, lật ảnh để thay pose hoặc kéo dãn thân. Tách dịch chuyển ngang khỏi clip, engine tự đưa thân tới mục tiêu.

| Hàng từ 0 | Clip | Nhịp |
|---|---|---|
| 0 | idle | 8 fps loop, thở và áo lông trễ nhịp |
| 1 | enter | 10 fps loop, bước vào sân |
| 2 | attack | 0,48 giây, vung hoặc phóng ở giây 0,18 |
| 3 | windup | 1 giây, từ hạ trọng tâm tới căng hết lực |
| 4 | release | phát chiêu ở frame 0, thu thế trong 0,4 giây |
| 5 | hit | 0,32 giây, nảy nhỏ, không trượt chân |
| 6 | special | 8 fps loop, thể hiện trạng thái đặc trưng bên dưới |
| 7 | death | 0,36 giây, tan mực từ thân, frame cuối trong suốt |

Chiêu đầu ở giây 4, báo trước 1 giây. Mọi thời gian dưới đây tính từ release. Đạn bay, vùng báo trước, trúng đích, buff và linh thú là clip rời. Mỗi clip FX 8 frame ô 192×192, 4 cột × 2 hàng, pivot (96,96) hoặc (96,144) cho hiệu ứng mặt đất. Đạn vẽ hướng trái ở tâm, game điều khiển quỹ đạo. Mỗi chiêu có hình báo trước riêng đọc được khi thu nhỏ. Không đặt FX lên thân vĩnh viễn.

## Danh sách bắt buộc

| ID và chu kỳ | Thiết kế và diễn xuất | Clip rời cần giao |
|---|---|---|
| 01 Sơn Nhạc · 7s | Thạch thú lưng núi, nhấc hai chân trước rồi nện, hàng 6 rung bờm đá | quake-wave, quake-hit. Hai sóng sát đất phóng tại 0 và 0,65s, mỗi sóng đi 0,32s |
| 02 Thiết Nham · 9s | Tê ngưu giáp đen, húc sừng rồi khép vảy thành thành lũy, hàng 6 khóa giáp | armor-on, armor-loop, armor-break. Giáp tồn tại 3s, đòn mạnh làm vỡ sớm. Húc chạm 0,32s |
| 03 Cuồng Phong · 7s | Lang yêu bờm gió, dồn chân, vồ và xoay vuốt, hàng 6 chồm thấp | claw-a, claw-b, claw-c với góc cào khác nhau, bắt đầu 0 / 0,45 / 0,90s, chạm sau 0,18s mỗi nhịp |
| 04 Xích Diệm · 8s | Hồ yêu đuôi tro, dựng đuôi quạt lửa, hàng 6 cuộn đuôi kháng hỏa | fire-orb, fire-hit, fire-resist. Phóng 0 / 0,32 / 0,64s, bay 0,62s |
| 05 Cự Linh · 8s | Cự nhân đeo trống xương, gõ dùi triệu thú, hàng 6 giữ ấn | summon-gate, spirit-run, spirit-hit, spirit-dispel. Hai bóng thú lao từ phải qua trái tại 0 và 0,6s, bay 1,55s. Phù có thể xóa bóng giữa đường |
| 06 Thanh Mộc · 8s | Lộc yêu gạc nở mầm, cắm rễ hút khí, hàng 6 lá cuộn vào ngực | heal-root, heal-pulse, heal-burn. Hồi ở 0,8 / 1,6 / 2,4s, hỏa phù ngắt sớm |
| 07 Kim Cang · 10s | Viên hầu đeo vòng đồng, hai tay nâng khiên, hàng 6 chống đỡ | shield-segment, shield-crack, shield-break. Một mảnh cho game xếp thành 8 phần, tách từng phần khi trúng đòn |
| 08 Lôi Quân · 9s | Điểu yêu mỏ dài, sải cánh gom điện, hàng 6 dựng lông | bolt-warning, bolt-column, bolt-hit. Vòng son ở chân người chơi, sét dọc đánh xuống sau 0,5s, cột dùng ô 192×384 |
| 09 Huyền Ảnh · 8s | Hạc đen khoác áo khói, thu cánh biến mất và đâm, hàng 6 rũ cánh suy yếu | shadow-trail, shadow-cut, weak-loop. Chạm tại 0,18s, suy yếu 3s |
| 10 Ma Tôn · 8s rồi 5s | Ma tướng mặt nạ sứ vỡ, trường kích quét ngang. Hàng 6 là cuồng hóa dưới nửa máu, giữ nguyên nhận dạng | demon-blade bay 0,6s, mask-break, rage-loop, demon-spirit gọi sau 0,4s ở pha hai và lao 1,25s. Không tạo boss thứ 11 |

Thêm vd-portraits.png 5×2 ô 192 theo thứ tự ID, bán thân trên nền trong, rõ nét ở 58 px. Bóng triệu hồi chỉ là hiệu ứng tấn công, không có thanh máu hay ô chân dung riêng.

## Xuất và kiểm tra

Mỗi atlas cần PNG và JSON cùng basename. Không trim, không xoay ô, tọa độ pixel từ góc trái trên. Ví dụ cấu trúc rút gọn

```json
{"image":"vd-01.png","size":[2048,2048],"facing":"left","frames":[{"id":"idle_00","x":0,"y":0,"w":256,"h":256,"pivot":[128,211],"durationMs":125}],"clips":{"idle":{"frames":["idle_00"],"loop":true}}}
```

Điền đủ toàn bộ frame, loop và events theo mili giây, kể cả lúc đạn rời tay và điểm chạm. Giao ZIP gồm runtime/ PNG+JSON, source/, frames/ cắt rời, contact-sheet/ và preview.html chạy ở 1× và 0,25×. Kiểm tra alpha trên nền sáng và tối, chân không giật, không lẹm mép, không lẫn ô, thử ở 360×640 và 390×844. Xuất trước một mẫu hoàn chỉnh Cự Linh có triệu hồi cùng Vấn Đạo Đài để kiểm tra tỷ lệ, sau đó hoàn thiện 9 boss còn lại theo cùng chuẩn.
