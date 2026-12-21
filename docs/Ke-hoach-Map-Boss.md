# Linh Sơn · Tách Lịch Luyện và Vấn Đạo

Kế hoạch triển khai trên bản local đang phát triển. Chưa thay đổi gameplay. Các con số dưới đây là cấu hình đề xuất để thử nghiệm.

## 1. Mục tiêu bản đầu

Người chơi tự chọn nơi kiếm nguyên liệu, thử một build khác khi kẹt boss và nhìn thấy kết quả. Chơi trọn một vòng Luyện Khí → Trúc Cơ với 6 map, 10 tầng boss và Thí Kiếm Đài hiện có. Bản đầu chưa mở thêm cảnh giới, PvP, bảng xếp hạng online hoặc đơn vị tiền tệ. Dùng hình ảnh đã có để kiểm chứng gameplay trước khi đặt thêm asset.

| Hoạt động | Người chơi tối ưu | Kết quả cần thấy |
|---|---|---|
| Lịch Luyện | Nguyên liệu cần dùng mỗi giờ sau tiêu hao | Tốc độ hạ quái, khoáng theo phẩm, thảo, dược liệu, phù đã dùng |
| Vấn Đạo | Vượt tầng với bộ đồ đang có | % HP còn lại, thời gian, sát thương từng nguồn, thành tích tốt nhất |
| Thí Kiếm Đài | So hai cấu hình trong 60 giây | DPS, tỷ trọng và bản ghi cấu hình, không nhận thưởng |

## 2. Hợp đồng gameplay

### Lịch Luyện

- Mặc định mở map 1. Màn hình ngang hiện tại là nơi farm, không có boss chặn đường. Chạm tên map mở danh sách map, xem vật liệu nổi bật, tỷ lệ và điều kiện mở. Cho quay lại bất kỳ map đã mở nào.
- Không chết hoặc reset khi farm. Khi quái áp sát, dùng thời gian chống đỡ và đẩy lùi để giảm hiệu suất. Khôi lỗi chắn đòn giúp giảm thời gian gián đoạn. Có giới hạn thời gian chống đỡ và đòn tay mặc định để không kẹt vô hạn.
- Mỗi đợt 1–5 mục tiêu. Khởi điểm 30% đơn, 35% nhóm 2–3, 20% nhóm 4–5, 12% tinh anh đơn, 3% yêu thú hiếm đơn. Yêu thú hiếm chỉ là biến thể thưởng thêm, không chặn tiến trình. Có nhịp nghỉ và thu kiếm.
- Mở map bằng thử thách dọn quái tại map cao nhất đã mở. Tối đa 60 giây, đạt đủ thì kết thúc ngay. Dùng chuỗi quái cố định theo map, đảm bảo có tinh anh và đủ mục tiêu. Thua quay lại farm, không mất map. Không nhận đồng thời thưởng farm nền và thưởng thật từ cùng một lượt hạ quái.
- Bỏ điều kiện vượt Vấn Đạo khỏi mở map và đột phá. Đột phá cần hoàn thành thử thách map 5, đủ 100 tu vi và 3 dược liệu. Map 6 cho phép kiếm dược liệu trước khi lên Trúc Cơ.

| Map | Tài nguyên ưu tiên | Mốc thử thách mở map sau | Tỷ trọng khoáng Phàm/Hạ/Trung/Thượng/Cực ở Khí vận 1 | Dược liệu đột phá mỗi quái |
|---|---|---|---|---|
| 1 Thanh Trúc Lâm | Giấy và khoáng Phàm | 12 quái | 90/10/0/0/0 | 0% |
| 2 Hắc Thiết Sơn | Khoáng rèn kiếm, mở thảo | 16 quái | 78/20/2/0/0 | 0% |
| 3 Yêu Thú Cốc | Linh kiện khôi lỗi | 20 quái + 1 tinh anh | 64/27/8/1/0 | 0% |
| 4 Bách Thảo Viên | Linh thảo | 24 quái + 1 tinh anh | 52/31/14/3/0 | 0,5% |
| 5 Hỏa Vân Động | Mực, khoáng cao cấp | 30 quái + 1 tinh anh | 42/33/18/6/1 | 1% |
| 6 Trúc Cơ Bí Cảnh | Dược liệu đột phá | Kết thúc bản thử | 32/34/22/10/2 | 2% |

- Tung riêng có rơi khoáng hay không, sau đó chọn phẩm theo bảng. Tỷ trọng phẩm là xác suất có điều kiện. Dược liệu dùng lượt tung độc lập. Chỉ rơi nguyên liệu, vé và nhang theo kinh tế hiện có. Bản vẽ, bí kíp vẫn ở gacha. Không rơi trang bị hoàn chỉnh.
- Giữ mốc bảo đảm lần rèn đầu trong 36 quái bằng bộ đếm tân thủ xuyên map. Không reset khi chuyển map. Thần thức, quyền rèn kiếm thứ hai, mở Liên Châu và quyền luyện đan theo mốc cao nhất đã mở. Khoáng Phàm vẫn cần để sửa khôi lỗi.
- Khí vận tiếp tục tăng chất lượng. Đề xuất nhân từng trọng số phẩm r từ 0 đến 4 với (1 + 0,025 × min(cấp − 1,19))^r rồi chuẩn hóa tổng về 100%. Phẩm bị khóa giữ xác suất 0. Kiểm tra thực nghiệm trước khi chốt. Dùng cùng hàm cho bảng xem trước và lượt rơi.
- Đặc sản map tăng tần suất nhận nhóm nguyên liệu tương ứng. Mốc thử ban đầu +25% theo tỷ lệ tương đối so với nền, không cộng 25 điểm phần trăm. Dược liệu đột phá dùng thẳng cột riêng. So sánh lợi suất thực sau tiêu hao. Bản hiện tại cho dược liệu mỗi 10 quái ở stage 5 nên phải đo lại thời gian lên Trúc Cơ trước khi áp tỷ lệ mới.

### Vấn Đạo

- Bấm nút riêng từ màn idle → xem boss, cơ chế chính, phần thưởng lần đầu và bộ đồ → khiêu chiến → chiến báo → thử lại, đổi build hoặc về farm. Khi vào, mặc định chọn preset Boss. Nếu trống, cho dùng bản sao tạm của Farm. Không tự ghi đè cấu hình đã lưu.
- Một kẻ địch duy nhất. Khôi lỗi vẫn là kỹ năng hỗ trợ của người chơi. Không triệu hồi quái phụ. Tận dụng đấu trường hiện có. Giới hạn thử ban đầu 60 giây để tránh trận vô tận. Không tốn vé vào trận. Hiển thị rõ tiêu hao phù và hao mòn khôi lỗi trước khi đánh.
- Tầng 1–3 dạy cơ chế, 4–6 thử khả năng sinh tồn, 7–9 thử tương tác, 10 tổng hợp. Mỗi tầng thay đổi một biến chính để nhận ra nguyên nhân thua.

| Tầng | Cơ chế cần kiểm chứng | Cách ứng phó |
|---|---|---|
| 1 | Mục tiêu chuẩn | Mọi build khởi đầu hợp lệ |
| 2 | Giáp chặn một phần mỗi hit, có trần | Đòn lớn |
| 3 | Đánh dồn nhiều nhịp | Khôi lỗi chắn đòn |
| 4 | Kháng hỏa một phần | Tăng tỷ trọng kiếm |
| 5 | Máu cao | DPS duy trì |
| 6 | Hồi máu theo chu kỳ | Dồn sát thương |
| 7 | Khiên vỡ sau nhiều hit | Nhiều phi kiếm |
| 8 | Đòn nặng báo trước | Hộ thể hoặc khôi lỗi |
| 9 | Cửa sổ suy yếu sau ra chiêu | Đánh nhanh hoặc bùng nổ |
| 10 | Hai giai đoạn, tăng áp lực cuối trận | Phối hợp công và thủ |

- Không miễn nhiễm tuyệt đối. Mỗi mốc có ít nhất hai cách thắng ở ngân sách tương đương. Đánh lại không nhận thưởng lần đầu. Boss thưởng nhang, vé và tài nguyên hỗ trợ. Không độc quyền dược liệu đột phá.
- Chiến báo phải có HP boss còn lại, nguyên nhân kết thúc, thời gian, damage thực theo nguồn, số phù dùng, hao mòn và chênh lệch với lần tốt nhất trước đó. Không cộng sát thương dư khi boss đã chết. Thắng xếp theo thời gian thấp nhất, thua theo % HP thấp nhất.

## 3. Thứ tự triển khai

| Phase | Việc chính | Điểm sửa | Điều kiện nghiệm thu |
|---|---|---|---|
| 1. Dữ liệu và save | Tách map, tầng boss, quyền mở khóa, bảng cấu hình. Kiểm tra nhập/xuất và bản sao | js/path.js, js/road.js, tests/road.js | Save 0–5 và Trúc Cơ nạp được, chuyển hai lần không sinh thêm thưởng |
| 2. Farm | Tách sinh quái, bỏ reset, bổ sung cụm, tài nguyên theo map, khí vận, thống kê | js/path.js, js/road.js | Chạy mỗi map 10 phút không kẹt. Quay về map thấp giữ nguyên quyền, gear và thần thức |
| 3. Mở map và tu vi | Thử thách 60 giây, chọn lại map, thay nhiệm vụ, điều kiện luyện đan và đột phá | js/road.js, css/path.css | Từ save trắng lên Trúc Cơ không cần đánh boss |
| 4. Vấn Đạo | Tầng boss, chọn cấu hình, trả kết quả, phát thưởng đúng một lần | js/road.js, js/world.js, js/game.js | Thắng, thua, thoát, thử lại đều về đúng map và preset. Không có quái phụ |
| 5. Chiến báo | Thống kê sát thương, tiêu hao, kỷ lục và đổi build ngay sau thua | js/game.js, js/road.js, css/path.css | So sánh trước/sau, số khớp log, không ghi đè kỷ lục bằng kết quả kém hơn |
| 6. Farm nền | Chốt thời gian theo map và cấu hình, xử lý tab ẩn và offline | js/path.js, js/road.js | Đánh boss rồi ẩn tab, mở lại, reload không mất hoặc nhân đôi thưởng |
| 7. HUD và chuyển cảnh | Nút vào từng chế độ, xem sản lượng và tỷ lệ, chọn map, trạng thái thiếu đồ | index.html, css/path.css, js/road.js | Kiểm tra 360×640 và 390×844, không che trận, không quay về world map |
| 8. Cân bằng và phát hành thử | Mô phỏng, test save, kiểm tra trực quan, build | tests/, build.sh | Báo cáo A/B và build local hợp lệ. Chưa tự deploy |

Mỗi phase làm kèm UI tối thiểu để tự kiểm tra được. Mốc chơi thử đầu tiên sau phase 5 với hai map và ba boss, sau đó mở đủ cấu hình. Nếu vòng lặp chưa tạo động lực đổi build, ưu tiên sửa cơ chế thay vì tăng số ải.

## 4. Chuyển dữ liệu và quy tắc chống trùng

- Đọc và sao lưu save hiện tại trước lần chuyển đầu. Bổ sung version, mapId, highestMap, bossCleared, bossBest, rewardClaimed, farmStats, lastSettledAt. Tách cờ đã mở khóa khỏi lựa chọn map. Dùng kiểm tra schema mới cho file nhập và save trong trình duyệt.
- Đề xuất stage cũ 0/1/2/3/4/5 sang map 1/2/3/4/5/6. Tương ứng đã thắng 0/1/1/2/2/3 boss cũ. Ghi nhận số tầng đó đã nhận thưởng, không chạy lại clear(). Giữ nguyên vật phẩm, hai preset, khóa kiếm, khôi lỗi, độ bền, vé, XP, khí vận, cảnh giới và lịch sử DPS. Giữ bản vẽ đã nhận, không cấp thêm qua map mới. Nếu người đã Trúc Cơ thiếu mốc thì ưu tiên bảo toàn quyền đã có.
- Dùng highestMap − 1 thay stage trong giới hạn thần thức cũ. Tách kills tích lũy khỏi số quái của lượt thử thách. Không dùng số quái offline để tự mở ải. Hiệu suất cũ chỉ dùng cho map chuyển đổi, không áp sang map khác.
- Khi vào boss, chốt thời điểm, map, preset và hiệu suất đã đo. Sau khi ra trận chỉ quyết toán khoảng chưa nhận. Dùng chung đồng hồ với offline, giữ trần 8 giờ. Trừ phù thật dùng trong boss trước khi quy đổi farm nền, kiểm tra kho và tự chế. Chưa có mẫu tin cậy thì dùng tốc độ cơ bản đã kiểm chứng, không lấy DPS boss làm tốc độ farm. Giữ hao mòn theo quy tắc đã công bố, tránh tính hai lần. Thử cảnh đóng app giữa trận, đổi giờ máy, resume liên tiếp.
- Phần thưởng lần đầu ghi cùng trạng thái vượt tầng trong một lần lưu. Giữ cơ chế chống ghi đè save lỗi. Mỗi lượt đấu có ID để callback lặp không trả thưởng hoặc trừ độ bền lần hai.

## 5. Thí nghiệm cân bằng trước khi chỉnh phù

1. Chạy cùng preset, trang bị, tu vi và thần thức trên hai điều kiện. A giữ mật độ hiện tại, B giảm còn cụm 1–5. Giữ nguyên sát thương và chi phí phù ở cả hai. Đo số mục tiêu thực trúng, sát thương dư, lượng phù dùng, nguyên liệu ròng/giờ và số lần tràn trận ở A.
2. Đánh boss riêng với Thuần Kiếm, Thuần Phù, Kiếm + Khôi, Kiếm + Phù và cấu hình không phù đối chứng. Phân bổ lại thần thức còn dư để so sánh công bằng. Mỗi cặp build × tầng chạy tối thiểu 30 seed. So tỷ lệ thắng, thời gian thắng trung vị, HP còn lại khi thua và chi phí.
3. Nếu Liên Châu vẫn vượt trội cả đơn mục tiêu lẫn dọn quái ở cùng chi phí, thử riêng biến thể đạn thứ hai và ba vào cùng mục tiêu còn 70% và 40%. Chạy lại trước khi quyết định. Không áp sẵn.
4. Ghi nhận tỷ lệ thử lại sau thua, đổi build trước lần đánh lại, số người đổi build rồi vượt được tầng và thời gian từ kẹt đến nâng cấp có ích. Phân biệt retry nguyên build và retry sau điều chỉnh. Bản thử dùng log local. Không kết luận về retention khi chưa có dữ liệu người chơi.

## 6. Tiêu chí chốt MVP

- Người chơi hiểu map nào cho nguyên liệu mình cần và thấy được đánh đổi giữa tốc độ farm với phẩm chất.
- Có ít nhất một trường hợp build farm tốt nhất khác build đánh boss tốt nhất. Có ít nhất một boss đổi build giúp thắng dù không tăng tu vi.
- Boss không khóa con đường lên Trúc Cơ. Hoạt động farm không cần thao tác hồi sinh.
- Có kết quả so sánh mức tiêu hao và sản lượng. Không suy đoán sức mạnh phù chỉ từ damage lý thuyết.
