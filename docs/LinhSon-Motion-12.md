# Linh Sơn • Batch 12 • Thân pháp chiến đấu

Hãy trực tiếp sản xuất sprite và preview tương tác theo motion.json. Làm liên tục cả 5 cảnh giới, lưu tiến độ từng sheet, không dừng duyệt giữa chừng. Phần “Engine” là yêu cầu cho lập trình viên và mô phỏng trong preview. Không sửa gameplay trong gói mỹ thuật.

## Mục tiêu
Trong 3 giây đầu, nhìn bóng đen nhân vật cũng thấy rõ đang lấy đà, di chuyển, trả đòn hay hãm lại. Nhân vật điều khiển phi kiếm từ xa, chủ động tìm vị trí thuận lợi, không chạy sát quái mỗi lần tung chiêu. Tránh lặp vòng tiến rồi lùi vô cớ. Không bắt buộc quay lại giữa sân sau mỗi đòn.

Dùng các sheet tham chiếu dự án trong references để giữ mặt, búi tóc, tỷ lệ, y phục, bút lực và hướng sáng. Thủy mặc trên giấy ngà, mực đậm, ngọc trầm, điểm son. Đọc được ở 84 px. Không nhúng nền, bóng đất, địch, đạn, số, chữ, HUD hoặc ánh chớp toàn màn vào thân. Không dùng một ảnh tĩnh xoay, kéo giãn hay đổi màu thay cho tư thế mới.

## Năm bộ động tác
Mỗi bậc bắt buộc có cả 24 clip bên dưới. Khác nhau ở trọng tâm, chân trụ, cách biến mất, thời gian giữ dáng, quỹ đạo tay và cách hãm. ID blink, swap, skyfold, echo chỉ hành vi chiến thuật. Ở bậc thấp phải diễn giải thành kỹ thuật thân thể phù hợp.

| Bậc | Cách di chuyển và né | Signature |
|---|---|---|
| R0 Luyện Khí | Chân chịu lực, chạy bước ngắn, lăn vai, nhảy thấp. Thay dịch chuyển bằng bước chéo, đổi trụ, nhảy gối và nhử đòn. Thân luôn hiện. | Hồi mã kiếm. Giả lùi, gót ghì đất, xoay vai phóng kiếm ngược đà. |
| R1 Trúc Cơ | Đạp kiếm, lướt sát đất, bật lần hai nhờ điểm tựa. Bốn chiêu cơ động dùng trượt kiếm, đổi hướng, bật lên và vòng về. | Nhị đoạn ngự kiếm. Đạp hai nhịp thành chữ Z, phóng kiếm khi đổi hướng lần hai. |
| R2 Kết Đan | Thân nhẹ, ngự không, dừng trên cao rồi hạ chậm. Blink ngắn theo ấn. Swap dùng ấn neo thay phân thân. | Đan quang hồi chuyển. Bay thành cung quanh điểm neo, thu gối rồi giáng chưởng chéo. |
| R3 Nguyên Anh | Dịch chuyển tức thì, lưu bóng, đổi vị trí với phân ảnh. Bản thật luôn đậm nhất. | Ly ảnh phản kích. Bóng giữ thế thủ ở A, bản thể hiện phía trên B tung kiếm, bóng vỡ thành mực. |
| R4 Hóa Thần | Thân tĩnh trong khoảnh khắc rồi đổi vị trí dứt khoát, ít động tác thừa. Thiết kế mới dựa trên R3, áo ngoài trắng ngà hai tà dài, viền mực, một ấn ngọc. | Nhất niệm tam vị. Ba vị trí tam giác theo thứ tự, hai dư ảnh mảnh, hội tụ vào đúng một nhát chỉ kiếm. |

## Danh sách clip
Đơn vị ms và px trên sân 360 × 640. Δx dương hướng về địch. H là độ cao cực đại so với chân. Cột phát là lúc thả chiêu, game xác định thời điểm trúng. Các số là mốc dựng preview, có thể co theo thời gian chiêu thật.

| Nhóm | Clip | ms | Δx | H | Phát | Đạo diễn |
|---|---|---:|---:|---:|---:|---|
| 1 | guard | 1280 | 0 | 0 | — | Đổi trụ, mắt bám địch, tay áo lắng sau thân. Loop tại chỗ. |
| 1 | advance | 480 | 28 | 2 | — | Bước chéo hai nhịp khi sạch đợt. Khóa chân trụ, dừng trước tầm cận chiến. |
| 1 | sidestep | 420 | 6 | 0 | — | Nghiêng vai lách đường đạn. Dịch theo chiều sâu sân ±18 px, vẫn nhìn địch. |
| 1 | brake | 360 | -12 | 0 | — | Hãm đà bằng gót, xoay hông, tay áo vượt thân rồi rơi. Dùng khi đổi đích. |
| 2 | vault | 760 | 18 | 56 | 420 | Khuỵu, bật gối, co chân, lộn nửa vòng, bắn chéo xuống khi bắt đầu rơi, tiếp đất thấp. |
| 2 | retreat | 640 | -34 | 19 | 360 | Đạp mũi chân lùi, vặn eo nhìn trước, trả chưởng khi còn đà lùi, trượt gót. |
| 2 | duck | 500 | -8 | 0 | 290 | Hạ vai né đòn ngang, tay chống gối, phóng kiếm từ thấp lên, bật dậy. |
| 2 | rebound | 720 | 0 | 34 | 440 | Nhử tiến 18 px, bật ngược qua vị trí đầu 16 px, búng phù, đáp lệch tâm. |
| 3 | blink | 480 | 42 | 0 | 320 | Khép ấn, thân tan mực ở A, hiện vai trước tại B, xoay người phóng kiếm. Không trượt qua khoảng trống. |
| 3 | swap | 620 | -28 | 0 | 400 | Tách bóng làm mồi phía trước, đổi chỗ với bóng ở sau, chủ thể thật phản kích. |
| 3 | skyfold | 760 | 16 | 62 | 400 | Biến mất sát đất, hiện trên cao, chỉ kiếm xuống, gập chân hãm rơi. |
| 3 | echo | 840 | 0 | 0 | 500 | Chớp lệch lên trước, đánh một lần, trở về dấu cũ. Hai vệt bóng tắt lệch nhịp. |
| 4 | sword | 600 | 14 | 8 | 290 | Bước xuyên chéo, hai ngón tay dẫn kiếm. Mũi kiếm tiếp tục quỹ đạo độc lập khi thu tay. |
| 4 | charm | 740 | -16 | 12 | 410 | Rút phù khi lùi, xoay cổ tay, lá phù rời ngón rồi mới bắt lửa. |
| 4 | puppet | 680 | -14 | 0 | 350 | Lùi chéo nhường đường, giật chỉ điều khiển, khôi lỗi bước lên đỡ. Không vẽ khôi vào thân. |
| 4 | relic | 1100 | 0 | 26 | 1000 | Tụ lực hai tay, nâng người, giữ lực đến giây thứ nhất, thả pháp bảo và giật vai. Đồng bộ thời gian thực của từng bảo vật. |
| 5 | parry | 520 | -9 | 0 | 300 | Gạt ngang, trượt lùi theo lực, lật cổ tay phản kiếm sau va chạm thật. |
| 5 | stagger | 420 | -15 | 0 | — | Trúng đòn, vai bật trước, đầu và tay áo theo sau, chân sau chống lại. Không tự phản công. |
| 5 | escape | 800 | -38 | 28 | 540 | Bị ép góc, hạ thấp rồi thoát chéo sang làn trống, phóng phù cản đường. Hết chỗ lùi thì né ngang. |
| 5 | recover | 520 | 16 | 0 | — | Chống tay, cuộn gối, đứng lên đổi trụ. Chuyển thẳng sang thế dẫn kiếm tiếp theo. |
| 6 | entry | 900 | 30 | 20 | — | Vào trận từ mép trái, đảo tay áo, thăm dò, dừng ở tư thế chiến đấu. Chỉ phát một lần mỗi trận. |
| 6 | finisher | 920 | 24 | 38 | 560 | Nhảy chéo, ngưng ngắn trên đỉnh, kéo tay giáng kiếm, đáp một gối. Chỉ khi có đòn kết liễu hợp lệ. |
| 6 | rally | 1000 | -8 | 14 | — | Hạ tay thu khí, thở dài, mắt vẫn cảnh giới. Dùng lúc nghỉ giữa hai đợt, ngắt ngay khi có địch. |
| 6 | signature | 1080 | 12 | 46 | 630 | Tuyệt kỹ thân pháp riêng từng cảnh giới theo mô tả bên dưới. Một đỉnh lực rõ, một lần phát lệnh. |

## Tách artwork và quỹ đạo
- 8 cột là 8 tư thế độc lập. Nhịp điển hình gồm đọc tình huống, nén, đẩy, rời trụ, đổi hướng, ra lực, hãm, nối thế. Dịch tư thế ra lực vào đúng cột chứa releaseMs. Riêng guard dùng chu kỳ thở. Tóc và gấu áo trễ 1–2 frame so với hông. Quay mặt về địch ngay cả khi lùi.
- Vẽ tại chỗ quanh neo chân ảo [64,111]. Đầu gối co khi bay nhưng không recenter theo bounding box. Game dịch toàn thân theo root. Ghi tọa độ bàn tay thi pháp và điểm tiếp xúc chân từng frame. Ghi null khi chân không chạm đất. Không vẽ sẵn quãng chạy trong ô. Mỗi nhân vật hướng phải, preview có lật trái và lật điểm tay tương ứng.
- Với blink thật, cột 0–2 nén và thu thân, 3–4 tan rồi tái hiện, 5–7 trả đòn và ổn định. Dùng nét mực vỡ trên thân, không để ô trống. Engine đảm nhiệm ẩn ngắn và dư ảnh. Vẽ nguyên thân liên tục cho các biến thể lướt ở R0–R1.
- Tạo thêm motion-fx chung 8×4. Bốn hàng theo thứ tự bụi đạp đất 320 ms, gợn đáp đất 400 ms, tan mực 240 ms, tụ mực 240 ms. Neo hai hàng đầu [64,111], hai hàng sau [64,64]. Tách khỏi thân. Dư ảnh dùng lại tư thế tại thời điểm rời điểm cũ.

## Engine và demo bắt buộc
1. Tách vị trí mặt đất (x, laneY) và độ cao h. Vẽ thân ở (x, laneY-h), bóng bám đất co và nhạt theo h. Không nhấc cả bóng. Đường nhảy h=4H·u·(1−u), u trong pha bay. Tách nhịp lấy đà và tiếp đất. Với lùi phản công, dịch 80% quãng lùi trước lúc phát. Các clip nhiều chặng dùng đường đi trong mô tả thay cho nội suy thẳng. Root kết thúc ở vị trí mới.
2. Thanh Vân Sơn dùng điểm xuất phát chân (70,387), x trong 42–155, làn y trong 369–405. Giữ cách địch tối thiểu 48 px khi có chỗ. Không đủ chỗ thì chọn bước ngang hoặc hạ thấp, không chạy tại chỗ. Sân boss dùng giới hạn riêng của bản đồ. Chặn điểm đến trong tường, vùng nguy hiểm hoặc ngoài camera. Không khóa nhân vật về (70,356) sau mỗi chiêu.
3. Demo theo sự kiện. Địch áp sát → lùi bắn hoặc thoát góc. Đòn quét thấp → nhảy qua. Tia ngang cao → hạ vai. Vùng đỏ sắp nổ → bước lệch hoặc blink. Sắp trúng đòn có thể đỡ → gạt rồi phản kiếm. Hết đợt → tiến tới chỗ an toàn, thu khí. Chỉ chọn kỹ thuật hợp lệ với trang bị và tài nguyên. Hết kiếm hay phù thì trả chưởng thường. Không tự trang bị vật phẩm.
4. Blink đổi tọa độ tại 45% thời lượng, ẩn tối đa 70 ms, hiện trước lúc phát. Swap đặt bản thật tại điểm bóng hợp lệ. Echo trở về khi điểm cũ còn an toàn. Bóng không có hitbox. Chọn biến thể theo khoảng cách, hướng đòn và cảnh giới, tránh lặp 2 lần cùng clip khi có phương án khác. Đề xuất hồi né 1,8 giây, blink 4 giây và signature 8 giây cho demo. Không tự thêm miễn thương.
5. Ưu tiên tử trận > bị khống chế > phản ứng hợp lệ > chiêu đã cam kết > đổi vị trí > nghỉ. Nếu ngắt trước release, hủy cue chưa phát. Nếu đã phát, đạn tiếp tục. Dùng một ID sự kiện duy nhất cho một phát chiêu. Đạn xuất phát từ tay tại release, sau đó độc lập. Các phi kiếm tiếp theo bay theo lịch, không reset animation thân. Không cộng thêm damage vì có nhiều bóng hoặc frame trúng.
6. Tách demo trình diễn và cơ chế chiến đấu thật. Hiện Thanh Vân Sơn trừ HP liên tục khi quái áp sát. Nếu triển khai né thật cần định nghĩa riêng báo đòn, vùng trúng, thời điểm va chạm và hồi chiêu của địch. Chưa duyệt cân bằng thì chỉ đổi hình, giữ nguyên DPS, chi phí và xác suất. Đòn phản công sử dụng lượt tấn công hợp lệ kế tiếp. Chế độ giảm chuyển động bỏ bóng và chớp, vẫn chỉ rõ vị trí đích.
7. Preview offline bắt buộc có chọn 5 bậc, 24 clip, so sánh 5 bậc cạnh nhau, nền sáng/tối, xem bóng đen, từng frame, tốc độ 0,25×/0,5×/1×, bật tắt quỹ đạo, điểm tay, bóng, root và mốc phát. Có nút thử áp sát, quét chân, tia cao, ép góc, đánh boss. Chạy auto 30 giây có 2 đợt quái, 1 boss. Không dùng loop demo đứng giữa màn hình.
8. Nghiệm thu ở kích thước thật. Mỗi bậc trong demo 30 giây có ít nhất 6 clip khác nhau, một lần rời đất, một lần lùi phản công và một lần kết thúc khác điểm xuất phát. So sánh 30/60/120 FPS với cùng seed. Không trượt chân, mất đạn, nhảy vị trí ngoài blink, dính mép, nháy frame trống hoặc gây damage kép. Test combo 5 kiếm, quái chết giữa cú nhảy, ngắt trước/sau release và đổi màn giữa lúc blink.

## Bàn giao
Một ZIP LinhSon-Motion-12.zip gồm 30 sheet thân và 1 sheet FX. Mỗi sheet PNG RGBA 8 bit nền alpha, 1024×512, lưới 8×4, ô 128. Cặp sprites/<id>.png và atlas/<id>.json. ID theo motion.json, thêm motion-fx. Không ghi đè bộ van-rank cũ. Manifest gốc có version và sheets [{id,image,atlas,kind}]. Atlas dùng kind animation, cols, rows, cell, pivot, clips dạng object theo ID, mỗi clip có row, frames, frameMs, ms, loop, pivot, releaseMs, hand[8], foot[8]. Thời lượng riêng từng hàng, không ép bằng ms toàn sheet. Cần bộ đọc motion riêng khi tích hợp, không nhập thẳng qua importer một thời lượng cũ.

Gửi thêm preview/index.html không cần server, qa.json theo ID và README.md. Chỉ xuất sheet đã cắt. Không đóng gói lại ảnh nguồn, reference, frame rời, video hoặc batch cũ. Tự kiểm QA sau từng nhóm. Nếu thiếu quota, ưu tiên hoàn thành cùng một nhóm cho cả 5 bậc trước khi sang nhóm mới. Báo đúng ID thiếu và giữ checkpoint, không chèn hình giả.
