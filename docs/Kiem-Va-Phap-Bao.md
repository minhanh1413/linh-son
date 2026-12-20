# Linh Sơn · Phi kiếm và pháp bảo

Cập nhật pháp bảo · B11 thay K09. Mỗi thanh thật cộng một lượt Tịch Tà Thần Lôi. B06, B10 dùng từ túi một lần mỗi trận, không đeo và không cộng chỉ số. Các mẫu còn lại tự đánh khi đeo. Toàn bộ 11 kỹ năng dùng từ thanh bên trái. Tra skills trong js/equipment.js và js/relic-battle.js cho phiên bản hiện hành. Các bảng dưới lưu thiết kế ban đầu.

Đặc tả sản phẩm và kế hoạch triển khai · Bản đề xuất 01 · 18/12/2026

**Phạm vi đã chốt.** Quái rơi vũ khí có chỉ số cơ bản. Mỗi vũ khí đang đeo tạo một phi kiếm mang hình dáng riêng. Được dùng nhiều loại cùng lúc nếu đủ thần thức. Pháp bảo do người chơi luyện từ vật liệu, mạnh hơn và có thuộc tính riêng. Bí văn là loại vật phẩm đọc được. Kỹ năng đặc biệt của vũ khí đỏ để sau.

**Đề xuất để thử nghiệm.** Toàn bộ con số, tên, tỷ lệ, công thức và thời lượng dưới đây là phương án thiết kế. Đã tích hợp vào Thiên Địa. Tham khảo AGENTS.md cho đường dẫn thực tế và ANIMATION_GUIDE.md cho atlas. Phạm vi là Thiên Địa, không dùng kho đồ hoặc pháp bảo của Tháp cũ. Giữ combo kỹ năng tắt.

## 1. Trải nghiệm đích

1. Vào game với 0 kiếm. Đánh thường vẫn hạ được quái. Thắng Rừng yêu thú lần đầu nhận Thanh Trúc Kiếm và một cuộn bí văn. Người đã có save nhận ở trận Rừng thắng tiếp theo.
2. Chạm kiếm vừa nhặt để xem hình bay thử và mức thần thức sau khi đeo. Đeo xong thấy kiếm quay cạnh nhân vật trên bản đồ. Trận kế tiếp dùng đúng thanh ấy.
3. Trận Rừng thắng thứ ba bảo đảm có thêm một kiếm khác loại. Đeo hai thanh, người chơi có thể thử Kiếm thuẫn hoặc giữ cả hai tấn công. Học chiêu không tặng kiếm.
4. Đọc bí văn, chọn một pháp bảo và ghim nguyên liệu thiếu. Thu thập trên bản đồ, đánh quái lấy lõi rồi mở lò trong Động phủ. Xem trước thành phẩm, đổi vật liệu để so sánh trước khi luyện.
5. Mục tiêu dài hạn là tự chọn đội kiếm. Một người có thể chuyên đánh nhanh bằng kiếm nhẹ, người khác dùng ít kiếm nặng và dành thần thức cho pháp bảo phòng thủ.

**Mốc thử.** Sau ba trận Rừng thắng, có hai loại kiếm, đã thấy một lựa chọn đánh đổi và biết tìm lõi đầu tiên ở đâu. Sau 5–8 trận thắng đầu, người chơi chủ động nhặt nguyên liệu có thể luyện món đầu tiên. Không ép đọc sách để mở lò.

## 2. Luật trang bị và thần thức

Giữ một quỹ chung. Hiện tại kỹ năng dùng tối đa 24 ô. Đề xuất giữ trần 24 chiêu và tiếp tục tăng tổng thần thức sau mốc 24 để còn chỗ cho kiếm.

- Tổng thần thức = 4 + cấp tu vi nội bộ + số ải cốt truyện đã vượt lần đầu. Với 29 cấp và 8 ải hiện có, tối đa 41. Mỗi chiêu đang dùng tốn 1. Học mà chưa dùng tốn 0.
- Đã dùng = số chiêu đang dùng + tổng phí kiếm + tổng phí pháp bảo. Hiển thị “Đã dùng 7/9 · còn 2”. Phẩm chất tăng chỉ số, giữ nguyên phí theo mẫu.
- Mỗi kiếm có mã cá thể riêng. Cho phép hai thanh cùng loại khác mã. Một mã chỉ được đeo một lần. Giới hạn thử 12 kiếm hiện diện gồm cả kiếm từ pháp bảo, tối đa 2 pháp bảo khác mẫu. Vượt một giới hạn thì báo rõ phần thiếu và giữ nguyên bộ cũ.
- Số kiếm = số vũ khí đang đeo + kiếm phụ do pháp bảo đang đeo cấp. Kiếm phụ chỉ hiện khi có ít nhất 1 kiếm thật. Tính vào điều kiện kỹ năng, không chiếm thêm thần thức, không nhân bản chỉ số, không thể bán, tháo riêng hay dùng làm phôi. Tháo nguồn thì mất đúng kiếm phụ của nguồn đó.
- Thiếu tài nguyên vẫn được học chiêu. Khi tháo món làm mất điều kiện, xem trước danh sách chiêu sẽ ngừng, chấp nhận mới tháo và trả lại ô. Giữ cấp đã học. Đủ lại thì người chơi tự bật. Không tự gỡ các chiêu khác để nhường chỗ.
- Thay đổi trên bản đồ có hiệu lực ngay. Trận đang đánh giữ nguyên danh sách và chỉ số đến hết 5 đợt, cả lúc thu nhỏ. Auto chốt lại ở lượt kế. Không sinh lại kiếm hoặc hồi máu giữa đợt do đổi đồ.

| Tình huống | Kết quả mong đợi |
|---|---|
| 4 điểm, Thanh Trúc 1 + Hàn Thiết 2 + Kiếm thuẫn 1 | Vừa đủ. Hai thanh phòng thủ, nhân vật vẫn đánh thường. Muốn phóng cả hai thì gỡ thuẫn. |
| Còn 1 điểm, thử đeo kiếm cần 3 | Hiện “Thiếu 2 thần thức”. Có thể chọn thay món và tính lại trong cùng thao tác. |
| 8 điểm, ba kiếm phí 1 + 1 + 2, Kiếm Hạp 3, Đại kiếm thuật 1 | Đúng 4 kiếm hiện diện. Tháo Hạp còn 3, Đại kiếm thuật ngừng, đã dùng còn 4/8. |
| 4 kiếm, bật cả thuẫn và Đại kiếm thuật | Ưu tiên 2 kiếm giữ thuẫn. Đại kiếm chờ đủ 4 kiếm rảnh, không lấy kiếm đang thủ. Hiện “2/4 kiếm rảnh”. |
| 6 kiếm, bật cả hai chiêu | Thuẫn giữ 3, còn 3. Có thể tắt thuẫn hoặc thêm kiếm thứ 7 để còn 4 kiếm công. |

**Thứ tự điều khiển.** Xếp theo danh sách người chơi, kiếm phụ ở cuối. Khi bật thuẫn và đủ 2, giữ max(2, phần nguyên của N/2) thanh đầu. Đại kiếm mượn 4 thanh rảnh cuối khi hết hồi chiêu, trả về sau đòn. Không xóa vật phẩm. Các thanh còn lại phóng bình thường. Nếu tất cả đang thủ thì dùng đòn cơ bản. Không kích hoạt thêm hiệu ứng khi ghép nhiều hệ kiếm.

## 3. Chỉ số và phẩm chất

Trang nhân vật hiển thị gốc, cộng thêm, tổng và nguồn từng dòng. Tách **uy lực từng thanh** khỏi **chỉ số nhân vật**. Một thanh mạnh không cộng nguyên sát thương của nó lên mọi thanh khác.

| Chỉ số | Gốc và cách áp dụng |
|---|---|
| Sinh lực | 200 + Cường thân hiện có + HP từ đồ. Sang trận mới mới áp dụng mức tối đa mới. |
| Công lực | Hệ số hiện tại 1,35 + 0,09 × cấp. Nhân thêm (1 + tổng % công), tối đa +40% từ đồ. |
| Hộ thể | 0%. Cộng các dòng giảm sát thương, tối đa 30%. Áp dụng một lần cho nhân vật, không áp lên tượng hay rối. |
| Bạo kích | 6% cơ bản, tối đa 40%. Sát thương chí mạng gốc ×1,7, tối đa ×2,2. |
| Ngự kiếm | Tăng tốc bay đi và về tối đa 40%. Tăng tốc phóng tối đa 25%, tách riêng với tốc bay. Chia thời gian chờ hiện có cho (1 + tốc phóng). |
| Hồi phục | Cộng HP mỗi giây khi còn sống, tối đa 10 HP/giây từ đồ. Không kích hoạt hồi sinh. |
| Thần thức, số kiếm | Hiển thị đã dùng/tổng, kiếm thật, kiếm phụ, số thủ và số rảnh. Không cấp thần thức từ món tự tiêu thần thức. |

| Phẩm chất | Hệ số uy lực và dòng cơ bản | Số dòng ngoài uy lực | Tỷ lệ khi rơi kiếm thường |
|---|---:|---:|---:|
| Trắng · Phàm | 1,00 | 1 | 55% |
| Lục · Linh | 1,10 | 1 | 27% |
| Lam · Huyền | 1,22 | 2 | 12% |
| Tím · Địa | 1,36 | 2 | 5% |
| Cam · Thiên | 1,52 | 3 | 0,9% |
| Đỏ · Cổ | 1,70 | 3 | 0,1% |

Dòng đầu cố định theo loại. Dòng bổ sung lấy từ nhóm HP +20, công +2%, hộ thể +2%, bạo kích +1 điểm %, sát thương chí mạng +5 điểm %, tốc bay +5%, hồi +0,5 HP/giây. Không trùng chỉ số trên cùng món. Nhân hệ số phẩm chất, làm tròn một chữ số thập phân. Lưu kết quả ngay khi rơi. Kiếm đỏ dành trường specialId rỗng, không phát hiệu ứng ngầm.

**Sát thương thử nghiệm.** Với N kiếm đang phóng thường trong một lượt, mỗi kiếm gây uy lực × hệ số phẩm × (1 + 0,12 × cấp Kiếm ý) × công lực / √N, rồi xét chí mạng và giáp qua deal một lần. Kiếm phụ dùng 65% uy lực sau phẩm của thanh thật đầu tiên. Ví dụ hai kiếm trắng 86 và 98, cấp 0, chưa có buff, không chí mạng, tổng khoảng 176 trước giáp. Công thức chỉ áp cho đòn phi kiếm thường. Đòn hợp kiếm và va chạm thuẫn giữ công thức kỹ năng riêng. Đo lại bằng mô phỏng trước khi chốt.

## 4. Chín mẫu phi kiếm

Số trong cột ải là số ải đã vượt để mở loại trong bảng rơi. Kiếm đã mở vẫn có thể rơi ở Rừng. Mỗi thanh có một thân kiếm dễ phân biệt ở kích thước 40–52 px.

| ID · tên | Ải | Phí | Uy lực | Dòng đầu | Hình dáng và dấu hiệu chuyển động |
|---|---:|---:|---:|---|---|
| K01 Thanh Trúc Kiếm | 0 | 1 | 86 | Tốc bay +6% | Xanh trúc có đốt, vệt lá mảnh khi về |
| K02 Tùng Văn Kiếm | 0 | 1 | 80 | HP +25 | Gỗ nâu vân thông, tua vải rung nhẹ |
| K03 Hàn Thiết Kiếm | 1 | 2 | 98 | Hộ thể +3% | Bản dày đen, cạnh bạc lóe khi quay đầu |
| K04 Bạch Lộ Kiếm | 1 | 2 | 94 | Hồi +1 HP/giây | Lưỡi trắng ngà, giọt sương ở chuôi |
| K05 Xích Sa Kiếm | 2 | 2 | 104 | Công +3% | Lưỡi son răng nhỏ, vệt đỏ ngắn |
| K06 Lưu Vân Kiếm | 3 | 2 | 96 | Bạo kích +2 điểm % | Thân cong xanh khói, đuôi mây cong |
| K07 Tử Điện Kiếm | 4 | 3 | 118 | Chí mạng +10 điểm % sát thương | Lưỡi tím chẻ ngọn, nét sáng gãy lúc phóng |
| K08 Trọng Nhạc Kiếm | 5 | 3 | 124 | HP +40 | Thân rộng vuông xám, vòng bay trầm |
| B11 Thanh Trúc Phong Vân Kiếm | 8 | 3 | 160 | Công +6%, tốc bay +12%, bạo kích +5% trước hệ số đỏ | Pháp bảo đỏ, thưởng vượt Trụy Ma Cốc lần đầu hoặc cấp bù. Luyện thêm tại lò. Trúc ngọc viền vàng, điện quang, không phân giải. |

**Chuyển động.** Lúc đứng, mũi kiếm hướng lên, bay dọc theo quỹ đạo elip quanh thân. 1–6 thanh một vòng, 7–12 chia hai vòng lệch pha. Cùng vòng chia đều góc, giữ thứ tự ổn định. Đổi độ sâu để vẽ trước/sau nhân vật. Lúc phóng, mũi hướng theo vận tốc, quay về đúng vị trí cũ. Khi mục tiêu chết, kiếm quay về, không tạo bản sao. Mỗi thanh giữ cùng mã từ lúc bay quanh đến khi về. Màu phẩm chỉ ở chuôi và viền icon. Vệt son, sương, điện chỉ là hình ảnh.

## 5. Nguồn rơi và nguyên liệu

**Vũ khí.** Đề xuất chốt thưởng cuối trận thắng để khớp reward hiện tại. Quái có thể hiện vệt rơi trong trận. Mỗi trận có tối đa một kiếm. Rừng 18%, ải cốt truyện 30%, boss bản đồ 60%. Sau 5 trận thắng liên tiếp không ra kiếm, trận thắng tiếp theo chắc chắn có. Mỗi lần nhận kiếm, kể cả quà bảo đảm, đặt lại bộ đếm. Chọn đều giữa các loại đã mở, sau đó xét phẩm. Lần thắng Rừng thứ 1 và 3 thay lượt quay bằng K01 trắng và K02 lục, không nhận hai lần. Thua hoặc dừng không tăng bộ đếm.

**Auto và túi.** Auto trực tuyến và nhận bù offline dùng cùng quy tắc theo từng lượt đã được advance tính. Chỉ cấp một bí văn cho mỗi save. Khi túi đạt 120 trang bị, lưu đồ mới trong danh sách chờ nhận và dừng Auto sau đợt kết toán. Không xóa món đỏ hoặc món khóa. Cho phân giải thủ công kiếm chưa đeo để thu 1/2/3/5/8/12 linh quặng theo phẩm. Xác nhận riêng từ tím trở lên. Chưa phân giải pháp bảo ở bản đầu.

| Mã | Nguyên liệu | Tính chất | Nguồn và sản lượng đề xuất |
|---|---|---|---|
| M01 | Linh quặng | Nền luyện | Dùng p.ore đang có, +3 mỗi mỏ hoặc +1 mỗi lượt thắng |
| M02 | Thanh Trúc | Mộc | Dùng p.herbs[6] từ bản đồ và Dược viên |
| M03 | Huyền Thiết | Kim | Mỏ hiện tại cho thêm 1, hồi cùng mỏ |
| M04 | Hàn Ngọc | Thủy | Điểm khe suối mới, +1 mỗi 30 phút |
| M05 | Xích Sa | Hỏa | Điểm vách đá mới, +1 mỗi 30 phút |
| M06 | Hoàng Tinh | Thổ | Điểm sườn núi mới, +1 mỗi 30 phút |
| M07 | Yêu hạch | Lõi phổ thông | Mỗi trận Rừng thắng +1, dùng được từ đầu |
| M08 | Sơn Tủy | Lõi phòng thủ | Thắng Sơn Nhạc +1 |
| M09 | Hồ Tâm | Lõi linh động | Thắng Cửu Vĩ +1 |
| M10 | Độc Tinh | Lõi sinh cơ | Thắng Thiên Độc +1 |
| M11 | Ma Tinh | Lõi công kích | Thắng Ma Tôn +1 |

M08–M11 cũng rơi khi thắng ải có cùng lord, kể cả đánh lại. Bổ sung chọn lại ải đã qua ngay tại cổng xanh để tránh mất nguồn farm khi đổi cảnh giới. Giữ hồi boss bản đồ 4 giờ. Lõi không mọc trên bản đồ. Điểm mới thêm cuối mảng, giữ ID cổng và vị trí Dược viên. Bộ lọc Vật liệu, tự nhặt và ghim mục tiêu phải nhận các điểm mới.

## 6. Lò luyện và mười pháp bảo

**Cách mở.** Khi nhận Yêu hạch đầu tiên, mở vĩnh viễn Lò luyện trong Động phủ, tách khỏi Luyện đan. Chọn mẫu → chọn chủ liệu → chọn phụ liệu → xem tên, hai dòng cơ bản, hiệu ứng riêng, phí đeo và chi phí → luyện → cất vào túi. Luyện thành công 100%, không tự đeo. Thiếu thần thức vẫn luyện được. Thiếu nguyên liệu thì nút chính dẫn tới nguồn thiếu.

**Công thức chung.** Mỗi món dùng 3 đơn vị chủ liệu + 2 đơn vị phụ liệu + linh quặng + lõi và linh thạch theo bậc. Chọn hai loại khác nhau trong M02–M06. Chủ liệu quyết định tiền tố tên, màu điểm nhấn và dòng chính. Phụ liệu cho dòng phụ. Lõi quyết định mẫu có thể luyện. Không đảo ngẫu nhiên sau khi xác nhận.

| Vật liệu | Tiền tố | Dòng cơ sở R | Dấu hiệu trên pháp bảo |
|---|---|---|---|
| Thanh Trúc | Thanh Trúc | +40 HP | Vân lá ngọc |
| Huyền Thiết | Huyền Thiết | +5% công | Viền thép sẫm |
| Hàn Ngọc | Hàn Ngọc | +2 HP/giây | Giọt lam |
| Xích Sa | Xích Sa | +4 điểm % bạo kích | Ấn son |
| Hoàng Tinh | Hoàng Tinh | +5% hộ thể | Gân đá vàng |

| Bậc | Phí luyện | Hệ số chính / phụ | Điều kiện mở |
|---|---|---|---|
| I · Lam | 6 quặng + 60 thạch | 1,5R / 1R | Đã nhận M07 |
| II · Tím | 12 quặng + 120 thạch | 2R / 1,25R | Qua ải 2 |
| III · Cam | 20 quặng + 220 thạch | 2,5R / 1,5R | Qua ải 4 |

**Tên = tiền tố chủ liệu + tên mẫu.** Mỗi pháp bảo có hai dòng trên và một nội tại. Pháp bảo có ngân sách chỉ số cao hơn kiếm cùng phẩm. Không món nào tự cấp thần thức. Mỗi dòng làm tròn một chữ số thập phân trước khi cộng.

| ID · mẫu | Bậc | Lõi | Phí đeo | Nội tại | Dấu hiệu khi kích hoạt |
|---|---|---|---:|---|---|
| B01 Kiếm Hạp | I | 3 M07 | 3 | +1 kiếm phụ khi có kiếm thật | Hộp mở, kiếm nhỏ rời vỏ |
| B02 Hộ Tâm Kính | I | 3 M07 | 2 | Chặn 25 sát thương đầu mỗi đợt, phần dư trừ HP | Mặt gương lóe rồi mờ |
| B03 Truy Phong Linh | I | 4 M07 | 2 | +15% tốc bay đi và về | Chuông nghiêng khi kiếm rời vòng |
| B04 Định Sơn Ấn | II | 2 M08 | 3 | Giảm 15% sát thương từ boss sau hộ thể | Ấn vuông dưới chân khi bị đánh |
| B05 Huyễn Nguyệt Luân | II | 2 M09 | 3 | Mỗi lượt phóng thường thứ ba, tăng 25% sát thương lượt đó | Vành trăng sáng dần ba nấc |
| B06 Dưỡng Sinh Bình | II | 2 M10 | 3 | Khi kết thúc đợt còn sống, hồi 8% HP tối đa | Một giọt ngọc rơi xuống |
| B07 Tụ Khí Phiên | II | 2 M07 + 1 M08 | 3 | +12% tốc phóng kiếm | Dải cờ tung khi bắt đầu tích lực |
| B08 Phá Quân Toa | III | 2 M11 | 4 | Đòn kiếm thường gây thêm 20% sát thương lên boss | Đầu thoi lóe tại điểm trúng |
| B09 Vạn Kiếm Đồ | III | 2 M09 + 2 M11 | 5 | +2 kiếm phụ khi có kiếm thật | Cuộn tranh mở, hai bóng kiếm tách ra |
| B10 Niết Bàn Đăng | III | 2 M10 + 2 M08 | 4 | Một lần mỗi trận, hồi 15% HP tối đa khi còn sống dưới 25% HP | Đèn sáng rồi tắt tới trận sau |

**Ví dụ đối chiếu.** 3 Thanh Trúc + 2 Huyền Thiết + 6 quặng + 3 Yêu hạch + 60 thạch → Thanh Trúc Kiếm Hạp, +60 HP, +5% công, +1 kiếm phụ. Đảo hai loại nguyên liệu và đổi lượng tương ứng → Huyền Thiết Kiếm Hạp, +7,5% công, +40 HP, cùng nội tại. Nếu trang bị cả B01 và B09, cộng tối đa 3 kiếm phụ, vẫn phải tuân thủ trần 12.

**Thứ tự xử lý.** Sát thương vào → giảm theo kỹ năng và hộ thể → B04 nếu đúng nguồn → B02 hấp thụ dần cho đến hết 25 điểm → trừ HP → xét hồi sinh hiện có. B10 chỉ xét khi HP sau đòn còn dương và không vừa hồi sinh. B06 không cứu nhân vật đã chết. Khi sang đợt chỉ nạp lại B02. Hiệu ứng phóng tính theo lượt, không tính theo số mục tiêu hay số thanh.

## 7. Thiên Nam Đệ Nhất Kiếm Tu

**Loại mới · Bí văn.** Mã BOOK01, duy nhất, vĩnh viễn. Nằm trong Túi trữ vật → Bí văn. Chạm cuộn trúc để mở, đọc lại tùy ý, nhớ trang cuối và chỉ mục đã xem. Đóng sách quay về đúng màn trước. Phân biệt với mảnh đan phương đang có. Không tiêu hao, không cộng chỉ số, không bắt buộc đọc.

**Mẫu lời mở đầu trong game**

> Năm ấy ở Thiên Nam, ta thắng trận đầu bằng một thanh kiếm trúc. Đến khi có bốn thanh, ta thua. Hai thanh còn giữ bên mình, hai thanh đã bay đi. Ta gọi đại kiếm giữa lúc chẳng còn lấy một thanh rảnh.
>
> Từ đó, trước khi rút kiếm, ta đếm ba lần. Một lần xem mình có bao nhiêu. Một lần xem giữ được bao nhiêu. Lần cuối, xem còn bao nhiêu có thể trở về.

| Quyển | Nội dung đọc được | Hành động |
|---|---|---|
| I · Ngự kiếm | Thần thức, kiếm thật và kiếm phụ, thuẫn và hợp kiếm. Minh họa bằng chính bộ đang đeo. | Xem chậm quỹ đạo và số kiếm rảnh |
| II · Cửu kiếm | 9 trang theo K01–K09. Tên, tranh mực, hình dáng, cách luyện, dòng gốc, nơi tìm và phí đeo. | Ghim điểm rơi hoặc xem thanh đã nhặt |
| III · Ngũ chất | So sánh hai lần đảo chủ liệu và phụ liệu bằng công thức B01. | Ghim nguyên liệu thiếu |
| IV · Thập bảo | 10 trang theo B01–B10. Hiển thị nguyên liệu đang có/cần, nội tại, dự kiến tên và dòng thành phẩm. | Mở lò với công thức đã điền hoặc chỉ nơi lấy lõi |

**Nội dung chín trang kiếm.** Đây là lời truyền nghề trong thế giới game. Bản đầu kiếm thành phẩm vẫn rơi khi đánh quái. Chỉ pháp bảo có nút Luyện. Nếu mở rèn kiếm về sau, dùng phôi nhặt từ quái để giữ vai trò của việc đi farm.

| Trang | Lời bí văn |
|---|---|
| K01 | Chọn đốt Thanh Trúc thẳng. Chẻ theo thớ, ép quanh sống Huyền Thiết, giữ một đốt nơi chuôi. Kiếm nhẹ, dễ gọi về. |
| K02 | Hong khô Tùng Chi, ghép hai nửa ôm lõi Hoàng Tinh. Để nguyên đường vân nơi tay nắm, khí theo đó trở về thân. |
| K03 | Gấp Huyền Thiết thành nhiều lớp, lấy Hàn Ngọc làm nguội sống kiếm. Đừng mài quá mỏng, bản dày mới đỡ được lực. |
| K04 | Hứng sương trên Bạch Liên, hòa cùng bột Hàn Ngọc. Phủ lên kiếm khi ánh lò vừa tắt, giữ một giọt nơi đốc kiếm. |
| K05 | Rắc Xích Sa lên phôi Huyền Thiết, nung đến khi đường son liền một mạch. Rèn lưỡi ngắn để dồn lực vào mũi. |
| K06 | Uốn Thanh Trúc theo dáng mây rồi bọc thép mỏng. Soi qua Hàn Ngọc, nơi ánh sáng tụ lại chính là điểm đặt mũi. |
| K07 | Khắc hai rãnh song song lên phôi Huyền Thiết. Điền Xích Sa và Hồ Tâm vào giữa, giữ khe hở đến tận đầu kiếm. |
| K08 | Nghiền Sơn Tủy cùng Hoàng Tinh, ép vào lõi Huyền Thiết. Giữ vai vuông và sống rộng, lấy sức nặng trấn thân. |

**Trang mẫu · Kiếm Hạp**

> Hạp có thể giữ bóng kiếm, song không thể đúc kiếm từ hư vô. Hãy đặt một thanh thật vào vòng ngự kiếm trước. Dùng trúc làm thân hạp thì dưỡng người. Dùng sắt làm thân hạp thì dưỡng lực.

Dưới lời văn hiển thị số liệu trực tiếp từ công thức và save. Ví dụ “Yêu hạch 2/3 · còn 1 trận Rừng”. Không sao chép giá trị cân bằng vào nội dung tĩnh. Mỗi trang chỉ giữ văn bản, minh họa và ID tham chiếu.

## 8. Màn hình và dữ liệu

| Điểm vào | Giao diện tối thiểu |
|---|---|
| Thiên Địa | Kiếm bay quanh người, thông báo nhặt có icon và phẩm. Chạm để xem. Không thêm tab chính. |
| Chân dung → Ngự kiếm | Xem chỉ số, quỹ thần thức, thứ tự kiếm, 2 vị trí pháp bảo. Chạm chọn thanh rồi chạm vị trí để đổi thứ tự. Xem chênh lệch trước khi thay. |
| Túi trữ vật | Nhóm Kiếm, Pháp bảo, Nguyên liệu, Bí văn. Lọc phẩm, khóa món, so sánh, trang bị, tháo. Giữ hạt, linh thảo và đan hiện có. |
| Động phủ → Lò luyện | Dùng hình lò và vị trí đặt chủ liệu, phụ liệu, lõi. Chạm vật liệu thiếu để ghim. Kết quả luyện hiện ngay tại lò. |
| Trong trận | Chỉ hiện số kiếm công/thủ và hiệu ứng ngắn khi nội tại phát. Giữ thoáng vùng giữa, không thêm bảng quản lý đồ vào combat. |

**Tổ chức code đề xuất**

- Thêm js/equipment-data.js cho K, B, M và BOOK. Thêm js/equipment.js cho tính chỉ số, kiểm tra thay đồ, bảng rơi, tính công thức, danh sách phi kiếm. Hàm thuần nhận trạng thái và bộ sinh số ngẫu nhiên có thể cố định khi test. Nạp trước world.js, chạy offline.
- world.js sở hữu dữ liệu lưu. Tách capacity thành tổng thần thức và chi phí. Dùng chung một hàm tính cho profile, skills, bag, missing, loadout và begin. Tích hợp reward, advance, populate, pick và bộ lọc bản đồ. Không cấp vật phẩm lâu dài trong game.js → collect.
- game.js nhận bản chụp bất biến từ begin. Thay số đếm đơn lẻ trong makeBlades bằng danh sách có mã thanh, nguồn, hình, chỉ số và trạng thái. slot, swords, blade dùng cùng danh sách. Thay dòng dùng chung một hình trong blade và sửa điều kiện merge xét kiếm rảnh. Phân biệt trường nguồn sát thương boss khi vào heroDamage.
- Bổ sung CSS và lớp vẽ bản đồ. Dùng cùng atlas với combat. Không mở thêm vòng render cho từng thanh. Tránh đụng S.gear, S.relics và linhson.run.7 của Tháp.

**Save linhson.world.1.** Thêm equipmentV1 gồm items theo UID, thứ tự swordIds, relicIds, số lượng vật liệu mới, số trận Rừng thắng, số lần trượt kiếm, mốc đã nhận, phần chờ nhận và dữ liệu đọc. Mỗi món lưu templateId, grade, rolls, locked và vật liệu nếu có. M01, M02 dùng dữ liệu sẵn có. Không lưu trùng chỉ số tổng hoặc số kiếm phụ.

- Save cũ giữ nguyên tu vi, thần thức, chiêu, cây, túi nguyên liệu và legacy. Nếu chỉ có swordCount dương, chuyển một lần thành số K01 trắng tương ứng, không cộng thêm lần sau. Chỉ đeo phần hợp lệ sau khi giữ chỗ cho chiêu cũ. Phần dư vào túi. Báo chiêu thiếu điều kiện. Không chuyển đồ legacy thành kiếm mới.
- Thay đồ, luyện, phân giải và nhận thưởng tính trên bản sao, xác thực UID và số dư, ghi save thành công rồi mới cập nhật màn. Lỗi ghi giữ trạng thái cũ và báo thử lại. Mỗi lượt thắng, lần luyện và nhận bù có mã xử lý duy nhất. Không phát lại khi nhấn hai lần hoặc tải lại.
- Art theo [ANIMATION_GUIDE.md](../ANIMATION_GUIDE.md). Đề xuất swords.png 6 cột × 8 hàng theo K01–K08, mỗi ô 128², neo giữa, mũi hướng lên. relics.png 5×2, materials.png 3×3 cho M03–M11. Cuộn bí văn 8×1 từ cuộn kín tới mở phẳng. Chữ và con số do game vẽ. Dùng lại icon M01, M02. Kiểm tra đủ file ở dist.

**Dữ liệu mẫu cho bài test 8 điểm.** Ba thanh K01, K02, K03 và B01 đều có UID riêng. Kiếm phụ chỉ tồn tại trong danh sách chiến đấu và lớp vẽ bản đồ.

```json
{
  "lv": 3, "chapter": 1,
  "swordIds": ["w01", "w02", "w03"],
  "relicIds": ["r01"],
  "activeSkillIds": [3],
  "expected": {"used": 8, "free": 0, "real": 3, "extra": 1, "mergeReady": true}
}
```

## 9. Kế hoạch triển khai

Ước lượng cho một người làm tuần tự cả code và tích hợp hình, tái sử dụng engine. Mỗi mốc bàn giao được một bản chơi thử. Thời gian chưa gồm vòng duyệt lại mỹ thuật hoặc phát hành.

| Mốc | Phụ thuộc | Công việc và tiêu chí hoàn thành | Ngày công |
|---|---|---|---:|
| P0.1 · Nền dữ liệu | V6 hiện tại | Khai báo mẫu, UID, save cũ, tính thần thức và thay đồ nguyên tử. Test đủ/thiếu đúng 1 điểm và tải lại hai lần. | 1–2 |
| P0.2 · Hai thanh đầu tiên | P0.1 | K01, K02, rơi đồ, túi, trang bị, bản đồ và combat. Qua 3 trận Rừng thấy hai thanh khác nhau cùng bay, tháo về 0 vẫn đánh được. | 2–3 |
| P0.3 · Đội kiếm | P0.2 | Đủ 8 mẫu, 6 phẩm, thuộc tính nhân vật, thứ tự kiếm, thuẫn, hợp kiếm, Auto và offline. Duyệt quỹ đạo 1/2/4/7/12 thanh. | 2–3 |
| P1.1 · Lò đầu tiên | P0.3 | M01–M07, ba điểm mới, B01–B03, xem trước công thức. Luyện Kiếm Hạp, đổi chủ liệu, tháo khi Đại kiếm đang dùng. | 2–3 |
| P1.2 · Farm và bí văn | P1.1 | M08–M11, đánh lại ải, B04–B10, BOOK01, ghim nguyên liệu. Kiểm đủ mọi đường lấy lõi và đọc lại sách. | 2–3 |
| P1.3 · Cân bằng | P1.2 | Mô phỏng có seed, kiểm tra trên điện thoại, kiểm tra save và đóng gói. Chỉ chỉnh dữ liệu sau khi đo. | 1–2 |

**Tổng 10–16 ngày công.** Bản kiểm chứng vòng chơi đầu tiên sau 3–5 ngày công. Phát triển dạng nội bộ theo mốc. Chỉ bật thông báo tặng sách khi có trình đọc, cấp bù cho người đã vượt mốc. Để sau phần kỹ năng đỏ, rèn kiếm, khảm đá, cường hóa và giao dịch.

## 10. Nghiệm thu và cân bằng

| Mã | Cách thử | Đạt khi |
|---|---|---|
| AC01 | Save mới, học thuẫn, chưa nhặt đồ | 0 kiếm, không hiệu ứng thuẫn, đòn thường hoạt động |
| AC02 | Đeo K01, K02 và K01 khác UID, thử đeo lại UID đầu | Ba thanh đúng hình và thứ tự, không nhân đôi chỉ số hoặc UID |
| AC03 | Dùng hết thần thức, thử đeo thêm rồi đổi món ngang phí | Thao tác đầu bị chặn, thao tác sau thành công, quỹ không âm |
| AC04 | Dùng 2, 4, 6, 7 kiếm cùng thuẫn và hợp kiếm | Kết quả đúng bảng mục 2, không dùng một thanh hai lần |
| AC05 | Thử B01 và B09 ở 0, 1, 9, 10 kiếm thật | Tương ứng 0, 4, 12 và chặn thao tác vượt trần. Không để lại kiếm ảo sau tháo |
| AC06 | Đổi đồ khi thu nhỏ và Auto | Trận cũ giữ nguyên, trận sau cập nhật đúng một lần, không hồi máu do thay đồ |
| AC07 | Luyện thiếu 1 lõi, đủ lõi, nhấn đôi, lỗi lưu, đảo vật liệu | Không trừ sai, một lần thành công sinh một UID, đúng tên và dòng như xem trước |
| AC08 | So 100 lượt online với 100 lượt bù cùng seed và cấp điểm | Cùng kết quả rơi theo lượt, không lặp quà đầu, không mất đồ khi đầy |
| AC09 | Mở sách, đóng giữa trang, tải lại, ghim lõi đã qua | Sách còn nguyên, nhớ trang, đi được đến đúng nguồn |
| AC10 | Thử 12 kiếm, 2 pháp bảo, nhiều quái, giảm chuyển động | Đủ 12 thực thể, giảm vệt sáng, không kẹt khi mục tiêu chết. Mục tiêu ≥30 fps trên thiết bị thử đã ghi tên |
| AC11 | Kích hoạt riêng từng nội tại B01–B10 | Đúng nguồn, số lần và thời điểm ở mục 6. B02 nạp mỗi đợt, B10 chỉ một lần mỗi trận |
| AC12 | Save V6 cũ và dữ liệu Tháp trước/sau chuyển đổi | Không đổi thành tựu, không phát lại kiếm, không sửa save Tháp |

**Đo trước khi mở rộng.** Đề xuất thêm tests/equipment.js, tests/forge.js và tests/field-balance.js. Chạy cùng combat, world-preview, progression, smoke và garden. Mỗi cấu hình chạy 100 seed ở Rừng, ải 1, 4, 8. So tỷ lệ thắng, thời gian qua ải, HP còn lại, số lần kiếm mắc ngoài màn, thời điểm có hai kiếm và pháp bảo đầu. So các bộ cùng ngân sách thần thức. Nếu một bộ vừa nhanh hơn 20% vừa sống tốt hơn ở mọi điểm, rà phí và chỉ số trước khi thêm loại mới.
