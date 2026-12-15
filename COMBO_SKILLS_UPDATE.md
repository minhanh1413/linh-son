# 50 kỹ năng phối hợp · Linh Sơn

Đợt bổ sung sân duyệt. Các mã LS-COMB-001–050 độc lập với 24 kỹ năng cũ; không thêm chỉ số, sát thương, đối tượng, save hay nhánh gameplay.

## Đã cập nhật

- Năm nhóm, mỗi nhóm 10 kỹ năng: kiếm/phù, kiếm/khôi, phù/thể, khôi/thể và trận pháp.
- 5 sprite sheet PNG trong suốt 1024×1280: mỗi sheet 8 cột × 10 hàng, ô 128×128. Mỗi hàng có tám khung; điểm neo (64,64), pha phát tại c4.
- Thêm danh mục vào sân duyệt offline. Dữ liệu: assets/source/combo-skills.json. Atlas nguồn: assets/source/. Atlas chạy: assets/sprites/.
- Khung được ghép lúc tạo atlas từ hai lớp sprite sẵn, theo quỹ đạo và mốc riêng; trình phát chỉ chọn từng ô. Không thay hoặc ghi đè atlas cũ.

## Tái tạo

```sh
python tools/draw_combo_skills.py
for atlas in assets/source/combo_*.png; do python tools/slice_grid.py "$atlas" 8 10 --out /tmp/linhson-combo-cuts; done
for atlas in assets/source/combo_*.png; do name=$(basename "$atlas" .png); cp "/tmp/linhson-combo-cuts/$name/sprites/$name.png" assets/sprites/; done
python tests/combo_sheets.py
sh build.sh
```

Mở animation-preview.html từ repo hoặc dist và chọn nhóm “Phối hợp”.

### Kiếm và phù

| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |
|---|---|---|---:|---|
| LS-COMB-001 | Trúc Lôi Dẫn | Kiếm trúc + Lôi phù | 720 ms | Kiếm báo điểm rơi; lôi son đánh theo thân kiếm |
| LS-COMB-002 | Kiếm Phù Khóa Ảnh | Phù bay + Đại kiếm | 800 ms | Lá phù khóa chân trước khi đại kiếm hạ thẳng |
| LS-COMB-003 | Hỏa Vũ Xuyên Trúc | Hỏa điểu + Kiếm trúc | 720 ms | Hỏa điểu đổi làn, hai kiếm trúc xuyên theo vệt |
| LS-COMB-004 | Phong Chỉ Hồi Nhận | Phong phù + Vệt chém | 800 ms | Gió giữ đích; đường chém bật ngược về |
| LS-COMB-005 | Song Phù Phá Giáp | Phù bay + Phù nổ | 720 ms | Hai phù chốt trái phải rồi nổ từng điểm |
| LS-COMB-006 | Vạn Kiếm Định Phù | Kiếm trúc + Định thân phù | 800 ms | Ba kiếm tách quạt, ấn định đóng ngang mép quạt |
| LS-COMB-007 | Hỏa Liên Phân Quang | Liên hỏa + Kiếm trúc | 680 ms | Lửa đi zích zắc; kiếm tách bóng qua mỗi điểm |
| LS-COMB-008 | Tàng Phong Lạc Ấn | Vệt chém + Phù bay | 800 ms | Cung thấp lướt dưới phù rồi đẩy phù lên |
| LS-COMB-009 | Đại Kiếm Hỏa Táng | Đại kiếm + Hỏa nền | 880 ms | Đại kiếm hạ rồi lưu đốm lửa quanh chân |
| LS-COMB-010 | Bút Son Bạt Kiếm | Lôi phù + Vệt chém | 720 ms | Tia son dọc và vệt chém ngang gặp ở trung tâm |

### Kiếm và khôi lỗi

| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |
|---|---|---|---:|---|
| LS-COMB-011 | Trúc Khôi Hộ Nhận | Kết giáp + Kiếm trúc | 880 ms | Hai phiến giáp mở cung che ba kiếm |
| LS-COMB-012 | Kiếm Tuyến Hồi Kích | Dẫn tuyến + Vệt chém | 800 ms | Dây neo căng rồi vệt chém hồi theo dây |
| LS-COMB-013 | Đổi Bóng Đoạt Kiếm | Thế thân + Kiếm trúc | 760 ms | Hai bóng đổi chỗ, kiếm lao từ bóng mới |
| LS-COMB-014 | Linh Hạch Vạn Nhận | Linh hạch + Kiếm trúc | 720 ms | Hạch nhả vòng kiếm rồi các mũi tụ vào trong |
| LS-COMB-015 | Khôi Kiếm Liên Cường | Kết giáp + Vệt chém | 880 ms | Giáp khóa hai điểm theo lượt và kiếm quét sang bên |
| LS-COMB-016 | Song Khôi Kẹp Phong | Thế thân + Phong phù | 800 ms | Hai vị trí áp vào nhau, gió quét cắt giữa |
| LS-COMB-017 | Khôi Trận Đại Kiếm | Triệu hồi + Đại kiếm | 920 ms | Dấu triệu hồi xuất hiện, đại kiếm đóng tại dấu |
| LS-COMB-018 | Hồi Ti Cắt Mạch | Dẫn tuyến + Kiếm trúc | 680 ms | Đầu dây giật lần lượt hai mốc, kiếm đi dây chéo |
| LS-COMB-019 | Hạch Kiếm Phản Chấn | Linh hạch + Chấn động | 880 ms | Hạch nhận lực rồi đẩy ngược hai vòng chấn động |
| LS-COMB-020 | Thiết Khôi Bạt Trúc | Kết giáp + Đại kiếm | 840 ms | Giáp siết ở chân, đại kiếm dựng dọc qua giáp |

### Phù và thể tu

| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |
|---|---|---|---:|---|
| LS-COMB-021 | Phong Phù Hộ Thể | Phong phù + Hộ thể | 840 ms | Gió cuộn thành vòm, lớp hộ thể khóa phần hở |
| LS-COMB-022 | Lôi Chấn Khai Mạch | Lôi phù + Địa chấn quyền | 760 ms | Quyền nện trước; tia lôi bùng từ nếp nứt |
| LS-COMB-023 | Son Phù Tẩy Tủy | Phù bay + Tẩy tủy | 880 ms | Phù cháy nhạt, sóng tẩy gạn từ chân lên |
| LS-COMB-024 | Hồi Xuân Liên Phù | Phù bay + Hồi khí | 960 ms | Ba phù chuyền, hồi khí chạm từng điểm |
| LS-COMB-025 | Định Phù Trấn Quyền | Định thân phù + Địa chấn quyền | 840 ms | Khóa điểm đứng rồi quyền ép xuống tâm |
| LS-COMB-026 | Linh Hỏa Hộ Tâm | Linh đạn + Hộ ấn | 760 ms | Đạn quỹ đạo tròn; hộ ấn khép giữ lõi |
| LS-COMB-027 | Tẩy Tủy Tách Hỏa | Tẩy tủy + Hỏa nền | 920 ms | Vòng tẩy mở ba hướng, mồi lửa trôi khỏi người |
| LS-COMB-028 | Phù Ấn Phản Chấn | Đỡ + Phù nổ | 840 ms | Đỡ sáng một nhịp rồi vòng nổ phản ra xa |
| LS-COMB-029 | Liên Tâm Song Phù | Liên tâm + Phù bay | 880 ms | Hai đầu kết nối; phù chạy qua rồi găm ở đích |
| LS-COMB-030 | Hỏa Điểu Hồi Mạch | Hỏa điểu + Hồi khí | 880 ms | Chim lửa lượn qua hai điểm hồi khí |

### Khôi lỗi và thể tu

| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |
|---|---|---|---:|---|
| LS-COMB-031 | Liên Tâm Hộ Chủ | Liên tâm + Kết giáp | 880 ms | Cầu khí truyền từ nguồn sang giáp của bên đích |
| LS-COMB-032 | Hạch Thể Tái Sinh | Linh hạch + Đột phá | 920 ms | Hạch tái tụ rồi ấn từ dưới đẩy lên |
| LS-COMB-033 | Thế Thân Hồi Xuân | Thế thân + Hồi khí | 920 ms | Đổi hai bóng; hồi sáng ở điểm nhận, không sáng đồng thời |
| LS-COMB-034 | Giáp Chấn Nhị Liên | Kết giáp + Địa chấn quyền | 840 ms | Giáp sáng khi nhận lực và hai đợt địa chấn đáp lại |
| LS-COMB-035 | Dẫn Tuyến Tẩy Khí | Dẫn tuyến + Tẩy tủy | 840 ms | Dây giật chéo, vệt tẩy luồn theo và rũ về một đầu |
| LS-COMB-036 | Thiết Giáp Kim Cang | Kết giáp + Hộ thể | 1000 ms | Hai giáp ép vai, vòm bảo hộ bọc lớp ngoài |
| LS-COMB-037 | Cường Khôi Bạo Liệt | Linh hạch + Phù nổ | 720 ms | Lõi sụp xuống nền rồi bùng tại điểm chạm |
| LS-COMB-038 | Khôi Ảnh Hấp Tinh | Triệu hồi + Ánh ngọc | 840 ms | Bóng khôi hiện rồi các hạt ngọc xoáy về lõi |
| LS-COMB-039 | Hộ Chủ Phản Ấn | Dẫn tuyến + Đỡ | 840 ms | Đường truyền giữ ngang; vòng đỡ bẻ luồng ở giao điểm |
| LS-COMB-040 | Tái Tạo Liên Khôi | Triệu hồi + Liên tâm | 960 ms | Hai đầu nối dựng bóng thứ hai sau bóng đầu |

### Tam hệ và trận pháp

| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |
|---|---|---|---:|---|
| LS-COMB-041 | Tam Tài Kiếm Phù Trận | Kiếm trúc + Phù bay | 880 ms | Ba kiếm đánh dấu ba đỉnh rồi phù khép tam giác |
| LS-COMB-042 | Bắc Đẩu Hỏa Kiếm Trận | Hỏa điểu + Đại kiếm | 920 ms | Hỏa điểu chạy quanh tâm, đại kiếm rơi vào chính giữa |
| LS-COMB-043 | Lục Mạch Phong Lôi | Phong phù + Lôi phù | 760 ms | Hai luồng xoắn ngược, lôi kết ở điểm giao |
| LS-COMB-044 | Đại Canh Hộ Kiếm Trận | Kiếm trúc + Hộ ấn | 960 ms | Kiếm trúc dựng vòm trước, hộ ấn khép sau |
| LS-COMB-045 | Thiên La Dẫn Hạch | Dẫn tuyến + Linh hạch | 880 ms | Dây đóng ba góc, hạch bật tại tâm thế trận |
| LS-COMB-046 | Phản Chiếu Hỏa Phù | Phù bay + Liên hỏa | 760 ms | Hai phù qua trục gương, lửa lóe lần lượt đối xứng |
| LS-COMB-047 | Song Trụ Phá Địa Trận | Đại kiếm + Địa chấn quyền | 920 ms | Hai trụ dọc gặp xung lực quyền mở ngang |
| LS-COMB-048 | Hồi Phong Vạn Diệp | Kiếm trúc + Ánh ngọc | 960 ms | Lá ngọc xoắn vào lõi, kiếm kéo vòng trở lại |
| LS-COMB-049 | Tứ Môn Ảnh Khôi | Thế thân + Triệu hồi | 920 ms | Hai bóng chuyển qua gương, dấu triệu hồi khóa hai đích |
| LS-COMB-050 | Ngũ Ấn Phục Sinh | Đột phá + Hồi khí | 1000 ms | Ấn ở ba trụ nổi dần, sóng hồi nối các trụ |


## Sửa sân duyệt

- Tìm tên chiêu không dấu hoặc mã, ví dụ dai canh hoặc 041. Enter mở kết quả đầu tiên.
- Khi dừng hoặc kết thúc, sân duyệt không tự vẽ lại liên tục. Khi đang phát, đồng hồ giữ đúng thời lượng dù callback bị chậm và không tính thời gian ẩn tab.
- Kiểm tra hồi quy: node tests/gallery.test.cjs. Không thay dữ liệu chiến đấu hay save.
