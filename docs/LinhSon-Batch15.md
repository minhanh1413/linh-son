# Batch 15 · Thủ quyết điều khiển phi kiếm

Đọc trọn brief và các sheet gốc do chủ dự án cung cấp trong references. Dùng chính nhân vật trong đó làm mẫu để chỉnh nét và vẽ chuyển động mới. Giữ khuôn mặt, tỷ lệ cơ thể, búi tóc, trang phục từng cảnh giới, hướng sang phải và phối màu thủy mặc. g01 hàng đầu là thế thủ, g04 hàng đầu là đòn cũ. Không chép lại lỗi nét viền và tóc áo cứng của bản cũ.

## Phạm vi và tiêu chí hình ảnh

- 5 cảnh giới r0 Luyện Khí, r1 Trúc Cơ, r2 Kết Đan, r3 Nguyên Anh, r4 Hóa Thần. Mỗi cảnh giới đủ 12 động tác bên dưới. Chỉ nhân vật điều khiển phi kiếm trong trận idle. Không vẽ kiếm, đạn, hào quang, nền, bóng chân, UI hoặc chữ vào sprite. Engine ghép riêng.
- Chân trụ áp đất, tâm hông lệch tối đa 4 px ở ô 192. Tạo lực bằng đổi vai, xoay ngực, khuỷu đi trước cổ tay, bàn tay chốt hướng rõ. Không chạy, lao, bật nhảy, rung máy, phóng to hay làm méo hình. Thủ quyết kiếm chỉ có hai ngón duỗi, tránh cục đen ở đầu tay. Giữ khoảng âm giữa cánh tay và thân.
- Vẽ master tối thiểu 768 px mỗi ô rồi thu nhỏ một lần có khử răng cưa, xuất alpha thẳng sạch. Tại ô 192 px, nét ngoài khoảng 1.5–2.5 px, nét trong 1–1.5 px, nhấn đậm cục bộ ở giao nếp. Không viền đen đều, không đổ bóng bệt ở mặt, không glow, không lạm dụng chi tiết nhỏ. Tách rõ tóc khỏi cổ áo bằng mảng sáng. Kiểm tra trực tiếp ở 84 px và 168 px trên nền sáng/tối.
- Tóc mái, đuôi tóc, ống tay, vạt áo trước/sau và đai là các phần chuyển động độc lập. Gốc tóc bám đầu, đuôi cong ngược chiều đổi vai, quét qua rồi hồi. Gốc tay áo bám cổ tay, mép vải theo sau 1–2 frame. Đuôi tóc và vạt áo trễ 2–4 frame, tiếp tục rơi khi tay đã dừng. Biên độ đầu ngọn tóc 8–16 px, mép vải 6–14 px ở ô 192 tùy lực. Không lay đồng loạt. Không dùng noise thay chuyển động, không crossfade hai hình, không kéo giãn nguyên thân. Giữ khối tóc, màu áo và độ dày nét ổn định qua frame.
- R0 động tác rõ, hai vai tham gia. R1 thân thẳng, cổ tay linh hoạt. R2 tiết chế, khuỷu gần thân. R3 một tay thường sau lưng khi phù hợp. R4 động tác ngắn, sức nặng thể hiện ở vạt áo. Cả 5 vẫn phải phân biệt được 12 silhouette.

## Thứ tự ID cố định

| index | id | Động tác |
|---|---|---|
|0|point|Kiếm chỉ. Từ ngang ngực đẩy hai ngón thẳng tới mục tiêu, hãm cổ tay.|
|1|sweep|Phất tay. Khuỷu mở, tay quét ngang từ trong ra ngoài, ống tay xòe như quạt.|
|2|seal|Song thủ quyết. Chụm tay trước ngực rồi tách hai ngón hướng về trước.|
|3|orbit|Ngự kiếm. Cổ tay vẽ vòng cung hướng lên, lòng bàn tay xoay ra ngoài.|
|4|guide|Dẫn kiếm. Kéo khuỷu ra sau vai, dẫn tay thẳng thấp về trước.|
|5|dance|Kiếm vũ. Hai tay đổi vai trò trước sau theo nhịp, tay phụ dẫn lượt kế tiếp.|
|6|array|Kiếm trận. Mở hai cánh tay thành vòng rộng, tay trước chốt tâm trận.|
|7|converge|Tụ kiếm. Từ hai phía ép về một trục ngang, chụm đầu ngón.|
|8|cut|Trảm. Đưa tay lên trên trán, chém chéo xuống, cổ tay dừng chắc.|
|9|recall|Hồi kiếm. Đưa tay ra gọi, móc hai ngón về ngực, vạt áo cuốn theo.|
|10|remote|Thuật quyết. Một tay sau lưng, tay kia kết ấn ngang mặt rồi búng ngón.|
|11|burst|Bạo phát. Hạ vai nén lực, đẩy song chưởng, mép áo giật ngược rồi lắng.|

## Timing và đóng gói

20 frame thực mỗi clip, 30 fps, chỉ số từ 0. Frame 0 và 19 về cùng thế thủ g01 của cảnh giới. 1–5 lấy đà, 6–7 tăng tốc, 8 là release (266.67 ms), 9–12 theo đà, 13–16 thu quyết, 17–19 vải và tóc lắng. Với recall, frame 8 là lúc đổi hướng kéo về. Không chèn lại ảnh để đủ số lượng. Clip phải ghép được liên tục, không đổi chân trụ hoặc bật tỉ lệ.

Giao LinhSon-Batch15.zip. Mỗi rank 3 sheet PNG RGBA trong runtime/sprites, tên sword-r0-g1.png ... sword-r4-g3.png. Mỗi sheet 1920×1536, 10 cột × 8 hàng, ô 192×192. Mỗi nhóm chứa 4 clip liên tiếp theo bảng, mỗi clip 2 hàng đọc trái sang phải. Pivot chân [96,166], chừa lề 6 px. Không trim ô. Tổng 15 sheet, 60 clip, 1200 frame.

runtime/manifest.json theo schema.json kèm theo. Mỗi clip ghi 20 cặp tọa độ hand theo thứ tự frame, pixel trong ô, tại đầu ngón tay điều khiển kiếm, chọn tay chính ổn định khi có hai tay. Đo từ hình thật, không dùng pivot hoặc tọa độ mẫu thay thế. sheet là tên file không kèm đường dẫn. Không đổi ID.

## Nghiệm thu

Làm point và sweep r0 trước để tự đối chiếu bản cũ, sửa lỗi rồi hoàn thành tất cả trong cùng lượt. Giao preview/index.html mở offline dùng chính sheet trên. Có chọn rank, clip, tốc độ 0.25×/1×, kích thước 84/168/192, tua từng frame, bật dấu hand, xem cạnh bản cũ và chế độ nối 3 đòn. Có nền tối/sáng. QA.md ghi số frame, frame trùng, chân trượt, viền alpha, lỗi tay và kết quả kiểm tra tóc áo sau release. Không đóng gói ảnh master, PNG từng ô hay cache. Báo rõ phần chưa đạt nếu có.
