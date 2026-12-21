# Lịch Luyện và Vấn Đạo · kiểm chứng local

Bấm tên map trên màn idle để chọn nơi farm hoặc bắt đầu thử thách tại map cao nhất. Cổng Vấn Đạo mở danh sách tầng. Chạm từng loại trang bị để sửa bộ Boss rồi đóng để trở lại. Nếu bộ Boss còn mặc định, trận đấu mượn bản sao bộ Farm. Khi quay lại map, bộ trước khi chỉnh được giữ nguyên.

## Kết quả

- Chạy tests/map-journey.js từ tài khoản trống, seed 42, tự rèn khi đủ khoáng sau mỗi 30 giây farm, dùng đan khi đủ thảo. Mở map 6 ở giây 230. Đạt Trúc Cơ ở giây 246, qua 5 thử thách và chưa đánh boss. Đây là một lượt thuận lợi, chưa đại diện thời gian trung bình. Ở map 6, kỳ vọng từ 0 đến 3 dược liệu là 150 quái nếu tỷ lệ 2% độc lập, trước đây cứ 30 quái đã có 3.
- tests/map-save.js kiểm tra chuyển 6 mốc save cũ, thưởng lần đầu, quay về map thấp, khóa phẩm, đồng hồ lùi, trần 8 giờ và lượt quyết toán lặp. Bản cũ có bản sao .v7 trong localStorage. Giữ stage tương thích bằng highestMap trừ 1.
- tests/map-balance.js chạy 30 seed mỗi cặp bộ và tầng, bước 25 ms. 50 tu vi, chưa Trúc Cơ, kiếm Hạ 5% công, phù Liên Châu, khôi cấp 1. Đối chứng “Không phù” dùng Linh Cung, “Kiếm+Khôi” dùng Cương Giáp. Thuần Phù chỉ tiêu 3 thần thức vì không có thêm ô phù, các bộ còn lại tiêu 9. Không dùng thuần Phù để kết luận ở cùng ngân sách.
- Map 5 thử 30 lượt 60 giây cho mỗi bộ và mật độ, bước 50 ms. A mô phỏng mật độ cũ và reset khi tràn, B dùng cụm 1–5 và đẩy lùi. Cùng bảng rơi mới, cùng sát thương phù, ngưỡng 4 mục tiêu. Giấy và mực ròng trừ chi phí chế theo 15 Liên Châu mỗi lần. Số trúng tính theo đạn có gây sát thương. Tràn chỉ đếm lượt reset. Kết quả theo giờ là ngoại suy, chưa trừ phí sửa khôi.
- Tỷ lệ quái/phút Kiếm+Phù so với Kiếm giảm từ 4,83 lần xuống 1,61 lần. Kiếm+Phù thắng tầng 10 sau 27,5 giây và dùng 17 phù. Kiếm+Khôi thắng sau 43,6 giây và tiết kiệm phù.
- Vấn Đạo xoay vòng 10 boss trên sân ngang. Giáp tăng 2 điểm mỗi tầng, sát thương nhận nhân với 100/(100+giáp). Sau tầng 10, đặt k = tầng − 10. Máu bằng 13.260 × (1 + 0,055k + 0,001k²), làm tròn. Hệ số công tăng 0,035 mỗi tầng. Thưởng và kỷ lục tính theo tầng tuyệt đối.
- tests/tower.js kiểm tra chiêu đầu, cập nhật save và chuyển vòng tới tầng 21 bằng cách hạ máu boss sau lần ra chiêu đầu. Kiểm tra công thức tăng chỉ số tới tầng 500. Mô phỏng cân bằng đầy đủ chỉ chạy 10 tầng đầu. Chưa kiểm tra trực quan trên thiết bị thật.

## Số liệu mô phỏng

| Tầng | Bộ | Thần thức | Thắng/30 | Trung vị giây thắng | HP boss trung bình khi thua (%) | Phù/trận |
|---|---|---|---|---|---|---|
| 1 | Kiếm | 9 | 30 | 3.2 | - | 0.0 |
| 1 | Phù | 3 | 30 | 4.3 | - | 3.0 |
| 1 | Kiếm+Khôi | 9 | 30 | 3.3 | - | 0.0 |
| 1 | Kiếm+Phù | 9 | 30 | 2.6 | - | 2.0 |
| 1 | Không phù | 9 | 30 | 3.2 | - | 0.0 |
| 2 | Kiếm | 9 | 30 | 6.6 | - | 0.0 |
| 2 | Phù | 3 | 30 | 7.5 | - | 5.0 |
| 2 | Kiếm+Khôi | 9 | 30 | 7.8 | - | 0.0 |
| 2 | Kiếm+Phù | 9 | 30 | 4.3 | - | 3.0 |
| 2 | Không phù | 9 | 30 | 6.7 | - | 0.0 |
| 3 | Kiếm | 9 | 30 | 7.9 | - | 0.0 |
| 3 | Phù | 3 | 30 | 10.7 | - | 7.0 |
| 3 | Kiếm+Khôi | 9 | 30 | 10.1 | - | 0.0 |
| 3 | Kiếm+Phù | 9 | 30 | 5.9 | - | 4.0 |
| 3 | Không phù | 9 | 30 | 7.9 | - | 0.0 |
| 4 | Kiếm | 9 | 30 | 11.3 | - | 0.0 |
| 4 | Phù | 3 | 30 | 25.1 | - | 16.0 |
| 4 | Kiếm+Khôi | 9 | 30 | 13.5 | - | 0.0 |
| 4 | Kiếm+Phù | 9 | 30 | 10.8 | - | 7.0 |
| 4 | Không phù | 9 | 30 | 11.3 | - | 0.0 |
| 5 | Kiếm | 9 | 30 | 14.7 | - | 0.0 |
| 5 | Phù | 3 | 30 | 20.5 | - | 13.0 |
| 5 | Kiếm+Khôi | 9 | 30 | 18.1 | - | 0.0 |
| 5 | Kiếm+Phù | 9 | 30 | 11.2 | - | 7.0 |
| 5 | Không phù | 9 | 30 | 14.8 | - | 0.0 |
| 6 | Kiếm | 9 | 30 | 19.5 | - | 0.0 |
| 6 | Phù | 3 | 30 | 25.4 | - | 16.0 |
| 6 | Kiếm+Khôi | 9 | 30 | 26.2 | - | 0.0 |
| 6 | Kiếm+Phù | 9 | 30 | 14.0 | - | 9.0 |
| 6 | Không phù | 9 | 30 | 20.4 | - | 0.0 |
| 7 | Kiếm | 9 | 0 | - | 1.8 | 0.0 |
| 7 | Phù | 3 | 0 | - | 45.0 | 17.0 |
| 7 | Kiếm+Khôi | 9 | 30 | 31.9 | - | 0.0 |
| 7 | Kiếm+Phù | 9 | 30 | 21.6 | - | 13.0 |
| 7 | Không phù | 9 | 0 | - | 2.6 | 0.0 |
| 8 | Kiếm | 9 | 0 | - | 6.1 | 0.0 |
| 8 | Phù | 3 | 0 | - | 33.4 | 14.0 |
| 8 | Kiếm+Khôi | 9 | 30 | 29.7 | - | 0.0 |
| 8 | Kiếm+Phù | 9 | 30 | 18.7 | - | 12.0 |
| 8 | Không phù | 9 | 0 | - | 7.4 | 0.0 |
| 9 | Kiếm | 9 | 0 | - | 11.6 | 0.0 |
| 9 | Phù | 3 | 0 | - | 36.9 | 14.0 |
| 9 | Kiếm+Khôi | 9 | 30 | 30.8 | - | 0.0 |
| 9 | Kiếm+Phù | 9 | 30 | 20.5 | - | 13.0 |
| 9 | Không phù | 9 | 0 | - | 14.1 | 0.0 |
| 10 | Kiếm | 9 | 0 | - | 24.4 | 0.0 |
| 10 | Phù | 3 | 0 | - | 43.0 | 18.0 |
| 10 | Kiếm+Khôi | 9 | 30 | 43.6 | - | 0.0 |
| 10 | Kiếm+Phù | 9 | 30 | 27.5 | - | 17.0 |
| 10 | Không phù | 9 | 0 | - | 24.5 | 0.0 |

| Map 5 | Bộ | quái/phút | phù/phút | trúng/phù | sát thương dư/phút | tràn/phút | khoáng/giờ | thảo/giờ | dược/giờ | giấy ròng/giờ | mực ròng/giờ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| B | Kiếm | 44.60 | 0.00 | 0.00 | 0.00 | 0.00 | 556.00 | 670.00 | 28.00 | 892.00 | 652.00 |
| B | Phù | 71.57 | 18.30 | 3.89 | 18391.67 | 0.00 | 836.00 | 1072.00 | 46.00 | 1358.80 | 1006.80 |
| B | Kiếm+Khôi | 50.20 | 0.00 | 0.00 | 0.00 | 0.00 | 608.00 | 754.00 | 36.00 | 1004.00 | 772.00 |
| B | Kiếm+Phù | 71.43 | 8.87 | 3.34 | 7585.67 | 0.00 | 848.00 | 1072.00 | 42.00 | 1392.53 | 1046.53 |
| B | Không phù | 47.00 | 0.00 | 0.00 | 0.00 | 0.00 | 584.00 | 704.00 | 36.00 | 940.00 | 742.00 |

| Map 5 | Bộ | quái/phút | phù/phút | trúng/phù | sát thương dư/phút | tràn/phút | khoáng/giờ | thảo/giờ | dược/giờ | giấy ròng/giờ | mực ròng/giờ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A | Kiếm | 41.53 | 0.00 | 0.00 | 0.00 | 7.00 | 1130.00 | 624.00 | 28.00 | 832.00 | 648.00 |
| A | Phù | 201.43 | 36.87 | 6.16 | 53186.33 | 0.00 | 2978.00 | 3020.00 | 130.00 | 3880.53 | 2872.53 |
| A | Kiếm+Khôi | 42.37 | 0.00 | 0.00 | 0.00 | 6.00 | 1066.00 | 636.00 | 16.00 | 848.00 | 638.00 |
| A | Kiếm+Phù | 200.70 | 36.53 | 4.91 | 42918.80 | 0.00 | 2836.00 | 3010.00 | 126.00 | 3867.87 | 2841.87 |
| A | Không phù | 40.03 | 0.00 | 0.00 | 0.00 | 7.00 | 1178.00 | 602.00 | 32.00 | 800.00 | 594.00 |
