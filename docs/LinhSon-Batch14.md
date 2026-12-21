# Linh Sơn · Batch 14 · Khôi lỗi

Bạn phụ trách toàn bộ art 2D và animation cho màn Khôi lỗi của game idle mobile Linh Sơn. Hãy thực hiện đầy đủ trong một lượt, tự kiểm tra và giao file dùng được trong game. Đọc models.json và references trước khi vẽ. Tạo hình nguyên bản. Không cần truy cập repo. Không sửa chỉ số, gameplay hoặc ID. Nếu giới hạn tài nguyên, ghi chính xác phần còn thiếu vào QA.md.

## Hướng mỹ thuật

Thủy mặc trên giấy ngà, nét mực đậm nhạt, gỗ ghép, khớp đồng cũ, ngọc và bùa niêm. Mỗi mẫu có silhouette, tư thế, lõi sáng và kiểu chuyển động riêng. Màu phẩm làm điểm nhấn nhỏ theo item-r0 đến item-r4. Tránh neon, viền dày, kim loại bóng 3D, chữ giả, phủ particle che thân. Phải nhận ra mẫu ở 36 px cả khi chuyển sang thang xám. Dùng dolls và tigers để đối chiếu góc nhìn, tỉ lệ và hướng mặt. Không dùng hình Linh Cung đổi màu cho U Ảnh.

| ID | Phẩm | Mẫu | Linh kiện độc quyền | Khoáng cùng phẩm | Chỉ đạo tạo hình và đòn đánh |
|---|---|---|---|---|---|
| 6 | R0 Bạc | Mộc Tích | 1 Mộc tâm | 3 | Thằn lằn gỗ thấp, đuôi tre phân đốt, lõi mầm cây. Đuôi cuộn lấy đà, chân trước bám, đầu táp tới rồi rụt lại. |
| 4 | R1 Lục | Cương Giáp | 2 Giáp thiết | 8 | Hổ máy vai vuông, tấm giáp đinh tán xanh rêu, hạ vai chặn, vuốt gạt ngang tạo cung mực ngắn. |
| 5 | R2 Lam | Linh Cung | 3 Dây giao | 5 | Xạ thủ hình nhân gỗ đội nón, cung cong xanh lam, tay kéo dây, buông tên, dây rung tắt dần. |
| 7 | R3 Tím | U Ảnh | 4 Tinh kính | 3 | Quạ máy chân trụ, hai cánh gập thành nỏ, thấu kính tím lục giác ngắm, bật cánh phóng tên tối, lông kim loại khép dần. |
| 8 | R4 Cam | Kim Hổ | 5 Hổ phách | 2 | Hổ lớn bờm lá đồng, ngọc hổ phách chứa dấu vuốt, trọng tâm thấp, chân trước nện xuống, vệt trảo mực vàng đất vỡ ra. |

Mỗi công thức còn tiêu thụ một bản vẽ riêng. Thứ tự ô từ trái qua phải luôn là 6, 4, 5, 7, 8. Không sắp theo số ID. Khoáng và vé đã có sẵn.

## 01 · Icon và UI

- Giao 3 atlas icon-puppet, icon-puppet-part, icon-puppet-plan. Mỗi atlas 5 cột × 1 hàng, ô 128×128, lề trong 12 px, pivot [64,64]. Key tương ứng puppet-06, puppet-part-06, puppet-plan-06 và các ID còn lại đủ 2 chữ số. Portrait thấy rõ đầu và khớp vai. Không gắn khung phẩm, số hoặc chữ lên icon.
- Linh kiện lần lượt là lõi gỗ tròn nảy mầm, bản giáp tán đinh, cuộn gân thắt hai đầu, lăng kính sáu cạnh, hổ phách hình giọt chứa vuốt. Vẽ cùng chi tiết xuất hiện trên thân. Bản vẽ là giấy cuộn mở chéo, nét phác đúng hình mẫu, dấu riêng tương ứng. Nhìn ra khác biệt khi chỉ có 1 màu.
- Giao nền pu-landscape 1080×540 WebP núi mờ, bệ đá trung tâm chân tại 50% × 82%, chừa góc trái trên cho tên và phải dưới cho nút. Tách pu-shadow và pu-altar. Vẽ 3 icon sửa, nâng, rèn theo cùng chuẩn 128 px.
- Mockup dọc 360×800 và 390×844. Header ngọc có tên, quay lại lò và đóng. Dưới là cảnh động 30%, dải Công/Chắn/Độ bền, kỹ năng và hai nút kèm chi phí, lưới chân dung 5 cột, 3 tab cố định Khôi lỗi / Luyện chế / Triệu hồi. Tab 1 có trạng thái trống, đã chọn, ra trận, hỏng, cấp tối đa. Tab 2 chọn mẫu, hiện 3 hàng nguyên liệu có/đủ, nút luyện hoặc tìm bản vẽ. Tab 3 có vé, bảo đảm, đàn triệu hồi, ×1/×10 và kết quả. Font, số, nhãn và nút tương tác do engine dựng. Không bake text vào asset. Có thể dùng HTML chung để demo 3 tab.

## 02 · Animation nhân vật

Mỗi ID giao 1 sheet puppet-XX.png RGBA kèm JSON. 8 cột × 8 hàng, ô 192×192, pivot chân [96,156], nhìn phải, ánh sáng trên trái. Mỗi hàng 8 frame theo thứ tự sau.

1. idle 8 fps loop, chuyển trọng tâm, chớp lõi lệch nhịp, khớp nhỏ rung nhẹ.
2. move 12 fps loop, bước hoặc lướt, thân không trôi khỏi tâm.
3. attack 16 fps once, frame 0–3 lấy đà, frame 4 chạm hoặc thả dây tại 250 ms, frame 5–7 thu thế. Nhịp ra đòn 920 ms, phần dư về idle. Không nhảy liên tục.
4. hit 16 fps once, giật lùi ngắn rồi đứng vững.
5. guard hoặc aim 10 fps loop, cận chiến chắn, tầm xa ngắm.
6. break 12 fps once, khớp lỏng, tắt lõi, giữ frame cuối.
7. rebuild 12 fps once, ghép thân, lõi bật lại, kết thúc khớp idle.
8. deploy 12 fps once, ấn mở, chân chạm bệ, ngẩng đầu.

Ghi socket đầu cung, mỏ nỏ hoặc vuốt từng frame attack theo tọa độ trong ô. Tách tên bay, vệt vuốt và va chạm khỏi thân. Tên hướng phải, pivot đuôi. Không vẽ đường bay vào sprite. VFX riêng 5 impact, 2 projectile, 1 repair, 1 upgrade, 1 forge. Mỗi clip 8 frame 16 fps, ô 128 px, pivot tâm, trừ projectile. Repair có mảnh ghép về khớp, upgrade sáng từ lõi, forge cuộn bản vẽ mở rồi mảnh giáp ghép vào bóng thân.

## 03 · Gacha bản vẽ

- Một mặt lưng giấy xanh ngọc đóng ấn, 5 mặt trước theo phẩm có cửa sổ trong suốt ghép portrait. Kích thước 192×288 mỗi mặt. Chừa 30% dưới cho tên và kết quả. Tách dấu mới, biểu tượng trùng, quầng sáng sau và tia mực trước. Không hiện phẩm trước khi lật.
- Đàn mở bằng vòng mực co 0–180 ms, ấn bung 180–360 ms. Giao pu-summon-back và pu-summon-front, mỗi lớp 8 frame ô 256, cùng pivot tâm. Không flash trắng toàn màn.
- Thẻ ×1 lớn giữa, ×10 lưới 5×2, rơi lần lượt trái sang phải, lệch 85 ms. Timeline cục bộ 720 ms mỗi thẻ. Từ -90 px nghiêng -10° xuống quá đích 4 px ở 300 ms, ổn định và xoay Y tới cạnh ở 446 ms, đổi mặt đúng lúc khuất, mở ra và lóe ở 610 ms, đứng yên lúc 720 ms. Chuyển động vị trí do code demo thực hiện. Không xuất 10 bản sao animation.
- Giao 5 clip pu-reveal-r0..r4, mỗi clip 8 frame ô 192, nền trong. Bạc lóe mực bạc, Lục lá ngọc, Lam sóng nước, Tím sợi khói, Cam ấn hổ và tia đồng ngắn. Tách bụi khi chạm, flip glint, duplicate-to-part. Bản trùng hiển thị +2 đúng linh kiện. Tỉ lệ 50/30/15/4/1%, bảo đảm Cam sau tối đa 50 lượt. Preview có ×1, ×10, trùng, Cam, bỏ qua và giảm chuyển động. Không quyết định phần thưởng bằng animation.

## 04 · Bàn giao

Giao LinhSon-Batch14-Puppets.zip gồm runtime/sprites, runtime/atlas, manifest.json, preview/index.html chạy offline, QA.md. Mỗi atlas ghi id, image, cols, rows, cell hoặc cellWidth/cellHeight, pivot, cells theo row/col từ 0, clips kèm frame, fps, loop, events và sockets. Xem references/catalog.json. Đặt đường dẫn tương đối. Preview dùng chính atlas bàn giao, cho chọn mẫu, clip, nền trắng/đen, xem 36/72/160 px, dừng từng frame, thử rơi thẻ. Kiểm tra không rung chân, cắt biên, lem ô, nền trắng giả alpha, lệch release hay che chữ. Chỉ đóng gói sheet đã cắt chuẩn, không kèm ảnh gốc, PNG lẻ từng frame, cache hoặc video nặng.
