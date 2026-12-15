# Linh Sơn • Duyên khởi

## 1. Bản đang phát triển

Sửa dự án duy nhất tại /Users/macbook/Desktop/Ryan/LinhSon. Giữ tên thư mục. Không tạo thư mục phiên bản bên cạnh. Chạy offline từ index.html. Đọc README.txt và GameDesign-V6.md (giữ tên cũ để tránh thêm file phiên bản). Các mục 2–9 phía dưới là lịch sử V5/V6. Nếu khác nhau, ưu tiên mục này, source mới nhất và chỉ đạo của Ryan.

- Hàn Lập và các sprite V5 là mẫu chính. Kiếm tre đốt thẳng, phù giấy trắng chữ son, giáp vải ghép phiến. Nét mực đen trắng điểm xanh ngọc hoặc đỏ. Vân Du là nhân vật tùy chọn, mở khóa không tự đổi nhân vật.
- js/systems.js nạp trước js/game.js. LS chứa dữ liệu cơ duyên, pháp bảo, liên kết, mở khóa, localStorage và âm thanh. js/game.js quản lý chiến đấu, bot, hoạt ảnh và tiến độ. css/ink.css bổ sung giao diện cho css/game.css.
- spawnEnemy, enemySkill, bossSpell, deal, interactions, extraDraw xử lý các cơ chế sau V6. Tách địch minion khỏi drop để không cộng thêm khí. Mỗi boss và dạng biến hình có chỉ số riêng trong sheet lords, Sơn Nhạc dùng demons.
- checkpoint chỉ lưu dữ liệu thuần lúc bắt đầu đợt và lúc nghỉ. Không lưu đạn, con trỏ đối tượng, thời gian chiêu hoặc sân tập. settle cấp đạo điểm một lần. Mọi thay đổi cấu trúc cần cập nhật valid và kiểm thử khôi phục.
- Dựng lại ảnh bổ sung bằng sh tools/ink.sh trên macOS có Clang. Không chạy tools/build.sh nếu không cần thay bộ gốc. Cả hai đều ghi lại đầu ra. Mỗi khung là 128 px. CSS và canvas dùng chung atlas ink. Thư viện có 123 mục, trong đó có mục dùng lại cùng khung.
- Từ gốc chạy JavaScriptCore như mục 7 với tests/smoke.js, tests/combat.js và tests/progression.js. tests/balance.js chạy riêng 420 trận. Không dùng số trận thắng làm tiêu chí duy nhất.
- Quảng cáo thưởng chỉ hoạt động khi ứng dụng chủ cung cấp window.LinhSonReward.ready === true và show('result_bonus') trả Promise với earned === true sau khi hoàn tất. Không tự cấp khi hủy, lỗi, đang xử lý, đã nhận hay đã đổi trận. Bản web offline không có SDK hay mã quảng cáo thật. Không nhúng khóa bí mật vào client.

## Tài liệu lịch sử

## 2. Trải nghiệm cần giữ

Linh Sơn là game thủ trận idle roguelike màn hình dọc. Hàn Lập tự chiến đấu bảo vệ tượng. Người chơi quyết định **chi linh thạch cho chiêu nào, phối hệ nào, dùng linh khí để mở hệ hay đột phá**. Tu vi tăng chậm để mỗi chiêu có thời gian phát huy tác dụng.

- Một màn hình duy nhất. Trên cùng là đợt, điều khiển, linh thạch, linh khí, đan và bình. Dưới cùng là hai thanh HP và bốn nút hệ. Giữ vùng giữa thoáng để xem giao chiến. Không thêm cột thường trực hai bên.
- Chạm một hệ để mở Tàng Kinh Các ngay trên sân. Hiện sáu chiêu theo lưới 3 cột × 2 hàng, cấp hiện tại, điều kiện mở, hiệu quả cấp tới và giá. Chấm báo khi có chiêu đủ tiền mua hoặc nâng. Phân biệt rõ thiếu tiền, chưa mở, chạm trần cảnh giới và tối đa.
- Mở bảng thì dừng trận, gồm cả đếm ngược chuyển đợt. Đóng bảng giữ trạng thái tạm dừng trước đó. Hết đợt tự đánh tiếp, tránh ép chọn thẻ liên tục.
- Phong cách chibi vẽ tay, nét mực rõ, ít màu, khớp sprite hiện có. Dùng trắng, xanh lá, xanh lam, tím, cam làm điểm nhấn cảnh giới theo thứ tự. Tránh phủ hiệu ứng sáng lên nhân vật hoặc che hướng đòn.
- Tham khảo nhịp và độ dễ đọc của [Monster Must Die](https://www.youtube.com/watch?v=ym6G_wBgCCU). Dùng hình ảnh riêng của Linh Sơn. Khi đổi tạo hình, xem ảnh Ryan cung cấp và sprite hiện hành trước, chốt một mẫu trước khi sản xuất cả bộ.

## 3. Luật trận đấu và kinh tế

| Nội dung | V5 |
|---|---|
| Vòng đời | `choose → play → rest → play`, kết thúc ở `won` hoặc `lost`. Chọn miễn phí một hệ Luyện Khí lúc bắt đầu. Nghỉ 2,3 giây giữa đợt. |
| Chiến dịch | 20 đợt. Đợt w có 8 + 3w quái, Yêu Vương ở đợt 5, 10, 15, 20. Hàn Lập hoặc tượng hết HP thì thua. |
| Khởi đầu | 200 HP cơ bản, tượng 300 HP, 16 linh thạch, 1 Hồi huyết đan. Chơi lại đặt lại tiến độ. V5 chưa lưu khi đóng trang. |
| Linh khí | Chia theo số quái hạ, tổng đúng 50 mỗi đợt hoàn tất. Tốn 100 để mở một hệ khác hoặc tăng một bậc của một hệ. Giữ khí dư. Không tự động trừ. |
| Mốc sớm nhất | Luyện Khí 1, Trúc Cơ 3, Kết Đan 7, Nguyên Anh 12, Hóa Thần 17. Trong lúc nghỉ xét số đợt sắp vào. Đạt mốc vẫn cần đủ khí. |
| Linh thạch | Tự nhặt sau 0,6 giây. Quái thường 1, dơi 2, rương boss 42 kèm 1 đan và 1 bình. Chỉ cộng một lần, thu nốt đồ còn lại khi kết thúc đợt. |
| Hồi phục | Đan hồi 80 HP người, bình hồi 65 HP tượng. Sang đợt hồi 22 HP người và 18 HP tượng, riêng tượng hồi 50 sau boss. Không vượt HP tối đa. |

**Ví dụ kiểm tra.** Chọn Kiếm tu, mua Kiếm ý giá 10 còn 6 thạch. Qua đợt 1 có 50 khí. Qua đợt 2 có 100 khí, người chơi có thể lên Trúc Cơ hoặc mở Phù lục. Nếu chọn Trúc Cơ rồi tích đủ khí sau đợt 4, vẫn phải chờ đến trước đợt 7 mới lên được Kết Đan.

## 4. Bản đồ kỹ năng

Mỗi ô ghi ID trong code và tên chiêu. Cột là cảnh giới bắt đầu học được. Giữ nguyên ID khi đổi thứ tự hiển thị.

| Hệ | Luyện Khí | Trúc Cơ | Kết Đan | Nguyên Anh | Hóa Thần |
|---|---|---|---|---|---|
| 0 Kiếm tu | 0 Kiếm ý, 2 Truy phong | 1 Kiếm thuẫn | 3 Đại kiếm thuật | 4 Hồi phong | 5 Vạn kiếm quy tông |
| 1 Phù lục | 6 Hỏa phù, 7 Dẫn hỏa | 8 Liên phù | 9 Hỏa điểu | 10 Bạo viêm | 11 Niết bàn |
| 2 Khôi lỗi | 12 Thiết giáp, 14 Cường kích | 13 Tự sửa chữa | 15 Bạo liệt | 16 Tái tạo | 17 Hộ chủ |
| 3 Luyện thể | 18 Cường thân, 20 Phản chấn | 19 Hồi xuân | 21 Hấp tinh | 22 Kim cang | 23 Cải tử hoàn sinh |

- `S.l` lưu cảnh giới từng hệ từ 0 đến 5. `S.learn` lưu cấp từng chiêu, 0 là chưa học. Đủ cảnh giới chỉ mở quyền mua. `price(i) = giá gốc + 13n + 3n²` với n là cấp hiện tại.
- Với cảnh giới hệ L và yêu cầu R, trần cấp bằng 0 khi L < R, còn lại bằng `min(6 - R, L - R + 2)`. Chiêu Luyện Khí lên tối đa cấp 5, chiêu Hóa Thần chỉ có 1 cấp.
- **Kiếm tu** chém gần rồi chuyển sang 1, 4, 8, 12 phi kiếm. Kiếm dựng dọc bay quanh người, tích lực, ngắm, phóng, quay về kể cả khi mục tiêu chết. Chờ cả đội hình trở về trước lượt sau. Kiếm thuẫn dành nửa số kiếm, tối thiểu 2. Trúc Cơ có thêm 2 kiếm ảnh chỉ để thủ. Đại kiếm hợp đúng 4 thanh, có thể mượn kiếm thủ, đánh lan rồi trả kiếm về, hồi 6 giây. Hai chiêu có công tắc riêng.
- **Phù lục** đi từ phù đơn đến song phù, nổ rộng gây cháy, vùng lửa 3 giây, tam phù và vùng lửa 5 giây. Tách thời điểm đạn chạm, nổ, sát thương cháy và vùng lửa.
- **Khôi lỗi** đi từ thằn lằn đến cung thủ, hổ nhân, song hổ, hổ vương cùng hai cung thủ. Mỗi con có HP, mục tiêu, hồi chiêu, chết và hồi sinh riêng. Hồi sinh cơ bản sau 5 giây.
- **Luyện thể** thêm 24 HP và 5,5% giảm sát thương mỗi bậc. Chấn kình đánh lan, làm chậm từ Kết Đan và hồi máu ở Hóa Thần. Hồi sinh người tối đa một lần mỗi đợt khi đã học chiêu 23.

## 5. Sửa code ở đâu

| Nơi sửa | Trách nhiệm |
|---|---|
| `index.html`, `css/game.css` | Canvas, HUD, bảng học chiêu, sân tập và thư viện động tác. Khung ngoài 3:5, canvas 1080 × 1520, tọa độ vẽ logic 540 × 760. |
| `js/game.js` | Một hàm tự chạy bao toàn bộ game. `fresh`, `reset`, `choose`, `start` quản lý trận. `loop` điều phối thời gian, `update(dt)` xử lý mô phỏng, `draw` vẽ. |
| Tiến trình | `arts`, `rank`, `limit`, `price`, `buy`, `mayAdvance`, `advanceBranch`, `drop`, `collect`, `use`. |
| Chiến đấu | `enemiesMove`, `puppets`, `swords`, `extras`, `hit`, `hurt`, `heroDamage`. Phần chém gần, đạn, nổ và vùng lửa nằm trong `update`. |
| Giao diện | `ui` quản lý màn chọn, dừng, kết thúc. `side` cập nhật HUD và bảng kỹ năng. `openPane` mở và đóng overlay. `test`, `clips`, `preview` phục vụ sân tập và xem animation. |

### Khi thêm hoặc sửa một chiêu

1. Xác định hệ, điều kiện học, giá, trần cấp, tác dụng mỗi cấp, mục tiêu, hồi chiêu, thời điểm gây hiệu ứng và tương tác với chiêu khác.
2. Cập nhật dữ liệu `arts`, icon `artFrames`, mô tả và logic chiến đấu. Dùng cùng công thức cho mô tả và hiệu quả thực. Nếu thêm chiêu thứ 7, xử lý trước các chỗ đang cố định 6 chiêu/hệ và 24 tổng cộng, gồm `floor(i/6)`, `tab*6`, `Array(24)`, các lệnh `rank(id)`, bố cục và test.
3. Đặt trạng thái đúng vòng đời. Cấp chiêu và tài nguyên theo trận, số lần hồi sinh theo đợt, mục tiêu và cờ đã đánh theo đòn. Dùng thời gian mô phỏng tính bằng giây. Không gây sát thương trong hàm vẽ hoặc dùng bộ hẹn giờ chạy xuyên lúc tạm dừng.
4. Kiểm tra mua thiếu tiền, mua liên tiếp, đạt trần, đổi hệ, đột phá giữa đòn, mục tiêu chết trước khi đòn chạm, reset và quay về từ sân tập. Khi chỉnh cân bằng, so nhiều lượt cùng lộ trình có mua và bỏ qua chiêu, ghi đợt thua và nguyên nhân.

## 6. Sprite và animation

- Giữ Hàn Lập không đội mũ, bạch y chuyển thanh y khi có hệ đạt Nguyên Anh. Kiếm theo ảnh Thanh Trúc Phong Vân Kiếm đã cung cấp. Ảnh tham chiếu riêng có thể chỉ nằm ở thư mục Mac. Kiểm tra trước khi đổi mẫu.
- `assets/source/` giữ ảnh nguồn. `assets/sprites/` chứa sheet PNG trong suốt khi chạy. `assets/frames/<bộ>/01-01.png` là ô cắt 128 × 128, tên hàng và cột bắt đầu từ 01. Chỉ số khi vẽ trong JavaScript bắt đầu từ 0.
- `hero` và `azure` có lưới đầu ra 16 × 16. Tám hàng đầu quay phải, tám hàng sau quay trái. Thứ tự là đứng, chạy, chém, ngự kiếm, phù, triệu hồi, trúng đòn, gục. Các bộ `spirits`, `demons`, `dolls`, `tigers`, `magic`, `jade` dùng lưới 6 × 6.
- Ưu tiên tái sử dụng động tác phù hợp. Động tác mới cần sheet riêng hoặc dải frame riêng, cắt nền sạch, cố định điểm chân, kiểm tra hai hướng và khung chuyển tiếp. Không dùng hình đứng trượt tới thay cho đánh gần. Cung thủ cần giương và nhả tên. Quái và khôi lỗi có animation tấn công, trúng đòn và chết.
- `strike` mở đòn, `advance` phát tác tại `duration × impact` đúng một lần. Khi chết phải hủy đòn đang chuẩn bị. Kiểm tra khung chạm bằng chế độ xem chậm, cả ở tốc độ 1× và 3×.
- Chỉ chạy `bash tools/build.sh` từ gốc game khi cần dựng lại sheet trên macOS có Clang. Đọc `tools/atlas.c` và sao lưu đầu ra đã chỉnh tay trước vì script ghi lại nhiều bộ. Khi thêm bộ mới, cập nhật bộ nạp `pics`, hàm vẽ, thư viện động tác và kiểm tra giới hạn ô.

## 7. Kiểm thử và bàn giao

Chạy từ thư mục có `index.html` trên macOS nếu có JavaScriptCore CLI.

```bash
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc
"$JSC" tests/smoke.js
"$JSC" tests/combat.js
```

- `smoke.js` dùng DOM và Canvas mô phỏng. `combat.js` nạp `scenarios.js` vào phạm vi game bằng cách tách mã tại `Promise.all(`. Nếu đổi cách khởi động, cập nhật bộ nạp test. Đọc kết quả và lỗi, đừng chỉ xem mã thoát. Kết quả chiến dịch thay đổi theo quái ngẫu nhiên.
- Mở bản thực trên Edge khi có thể. Kiểm tra màn hình hẹp và desktop, chữ tiếng Việt, không tràn nút, không mất sprite, mua chiêu lúc nghỉ, tạm dừng, chuyển đợt, boss, thắng/thua, chơi lại. Thử chiêu có 9.999 thạch riêng, trở về phải giữ đúng trận cũ. V5 đã kiểm tra mô phỏng, giao diện Edge chưa được xác nhận trong lần bàn giao này.
- Khi giao bản chơi được, cập nhật đúng thư mục game, giữ bản trước để quay lại. Đóng gói ZIP chứa một thư mục `LinhSon/` gồm mã, assets, hướng dẫn, tools và tests. Giải nén thử và kiểm tra đường dẫn. Người chơi mở `index.html` sau khi giải nén. Tránh giao riêng HTML thiếu tài nguyên.
- Báo Ryan ngắn gọn bằng tiếng Việt về phần đã sửa, cách mở, phần đã kiểm chứng và phần còn chưa kiểm chứng. Nếu chỉ nhận file hướng dẫn mà chưa có yêu cầu tính năng, giữ nguyên game.

## 8. Cập nhật sau V5
Giữ riêng trận chính khi Tập lại, kể cả sau khi thua ở sân tập. Khi về trận, khôi phục cả tốc độ và đồng hồ hoạt ảnh. Kiểm tra trong tests/scenarios.js.

## 9. V6 • Trận ấn
Dùng thư mục chứa file này làm gốc V6, giữ bản V5 riêng. Xem GameDesign-V6.md và tests/balance-results.txt. Dữ liệu balance theo thứ tự tự động, seed, lộ trình, kết quả, đợt, HP tượng, HP nhân vật.
Trong js/game.js, castSeal và autoCast dùng chung S.charge. bossSpell điều khiển niệm, shielded chặn trước khi mất máu. S.t là đồng hồ mô phỏng. Trong sân tập, Gọi boss đặt boss tại y=120, máu gấp 8 và cấp lại lượt thử ấn.
Sheet seals.png 1024 × 1024, 8 hàng × 8 cột. Hàng từ 0 đến 7 lần lượt là báo nguy, địa chấn, lôi, hộ, đột phá, hồi, ánh ngọc và đỡ. Dùng tile với bank 11 hoặc fx từ 40 đến 47. Chỉ dựng lại khi cần bằng lệnh sau.

    clang tools/seals.c -framework CoreGraphics -framework ImageIO -framework CoreFoundation -o /tmp/ls6fx && /tmp/ls6fx

Chạy thêm tests/balance.js bằng jsc từ gốc. 67 mục trong gallery gồm 59 cũ và 8 dải mới. Các hiệu ứng UI hover và nhấn dùng CSS.
