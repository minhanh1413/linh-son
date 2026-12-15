# Linh Sơn · Hướng dẫn mỹ thuật, animation và cắt sprite bằng code

Bàn giao cho họa sĩ 2D và lập trình viên · 15/12/2026 · mốc rà soát [8b94304](https://github.com/minhanh1413/linh-son/tree/8b94304). Đã đối chiếu ảnh trong kho, mã vẽ Canvas, DOM, CSS và công cụ xuất ảnh. Các thông số đề xuất dưới đây là tiêu chí cho đợt sửa tới. Chưa nghiệm thu chuyển động trên điện thoại.

**Ưu tiên hiện tại của thợ là mục 0 và 8.** Duyệt mẫu nhân vật, tạo và cắt sheet trước. Dev xử lý các lỗi P0 ở mục 2 khi tích hợp. Giữ nguyên Hàn Lập, các dạng ngoại hình, quái, bộ kỹ năng, tọa độ thật, kinh tế và dữ liệu lưu. Không tạo lại nhân vật. Không đổi ID để khớp vị trí ảnh mới.

## 0. Việc làm trước · 36 nhân vật và 36 kỹ năng riêng

**Đợt giao mỹ thuật**. Đây là 36 thiết kế mới để vẽ và cắt trước, chưa đăng ký vào gameplay. Mỗi lô có 3 quái thường, 1 nhân vật có thể thu phục, 1 tinh anh, 1 thủ lĩnh. Các vai trò là đề xuất. Giữ bốn boss cũ và 24 công pháp hiện có. Tên địa bàn là gợi ý phân bổ, không đổi thứ tự chương hay thêm cơ chế vào bản đang chạy. Các nhân vật mới là tạo hình riêng của Linh Sơn.

### Bắt đầu bằng ba mẫu

Duyệt C01 để khóa dáng quái nhỏ, C04 để khóa tỷ lệ người và C06 để khóa kích thước thủ lĩnh. Với mỗi mẫu, vẽ trước đứng c0, bước c2, tụ chiêu c2, chạm c4, gục c7 và FX c0/3/7. Ghép lên ảnh nền game tại kích thước thực, xem cả hai hướng. Duyệt xong ba mẫu mới nội suy và vẽ tiếp. Khi thử ô rời dùng bản nháp riêng, chỉ đưa sheet đủ ô vào cutter mục 8.

### Cấu trúc mỗi lô

| File, thay NN bằng 01…06 | Kích thước | Sắp xếp hàng từ 0 |
| --- | --- | --- |
| `castNN_a.png` | 8×12, 1024×1536 | Nhân vật 1 r0–3, 2 r4–7, 3 r8–11 |
| `castNN_b.png` | 8×12, 1024×1536 | Nhân vật 4 r0–3, 5 r4–7, 6 r8–11 |
| `castNN_fx.png` | 8×6, 1024×768 | Một chiêu mỗi hàng theo thứ tự nhân vật 1…6. Chỉ vẽ hiệu ứng, tách thân và nền |

Tổng 12 sheet thân + 6 sheet chiêu = 18 PNG runtime, 1.152 ô thân + 288 ô FX = 1.440 ô. Mỗi lô 240 ô, khoảng 15 MiB RGBA giải mã. Chỉ nạp lô cần dùng. Không đưa cả 18 ảnh vào mảng nạp đầu game. Mỗi nhân vật 32 ô thân, 8 ô FX. Để tiết kiệm, tái sử dụng tư thế nghỉ và điểm tiếp đất trong **cùng nhân vật**. Không dùng một dáng chạy cho cả lô.

**Cách đọc bảng**. A4/F1 = file a, hàng gốc b=4, chiêu ở file fx r1. Cột tính từ 0. ID chiêu K tương ứng ID C. Thời gian trong bảng là thời lượng toàn bộ động tác ra đòn mẫu, không phải hồi chiêu. Điểm phát luôn bắt đầu c4, tức 50%. Với đạn bay, phát đạn và trúng đích là hai sự kiện riêng. Thời gian tới đích phụ thuộc đường bay thực tế. Không gắn sát thương vào lúc vẽ.

| Hàng | Khung c0 đến c7 | Nhịp và điểm neo |
| --- | --- | --- |
| b | Dáng nghỉ, nhún, nhấc chân, vươn, đặt chân, chuyển trọng tâm, nhấc chân đối diện, thu | Khi đứng dùng [0,1,0,1] ở 3 fps với biên độ nhỏ. Khi đi dùng 0–7 ở 10 fps. Loài bay dùng nhịp cánh thay chân. |
| b+1 | Khóa hướng, lấy đà, tụ, giữ, **phát**, theo đà, hãm, về nghỉ | 8 khung đều theo thời lượng bảng. Chuyển hướng trước c1. Từ c1 tới c4 giữ hướng đã báo. |
| b+2 | Trúng c0–1, lùi c2, vững c3, mất thăng bằng c4, ngã c5, chạm đất c6, nằm c7 | Đau chỉ c0–3 ở 16 fps, sau đó trở về hành động hợp lệ. Gục chỉ c4–7 ở 8 fps rồi giữ c7 200 ms. Không cho unit đang sống chạy hết hàng. |
| b+3 | Hiện thân c0–3, tư thế đặc trưng c4–7 | Xuất hiện 4 khung ở 10 fps, kết c3 khớp dáng nghỉ. C4–7 là nhịp phụ riêng ở cột cuối bảng, 8 fps, lặp chỉ khi trạng thái còn hiệu lực. |
| F | c0–2 hình thành, c3 đỉnh, c4–5 kéo vệt, c6–7 tan | Mặc định 16 fps. Đạn lặp c1–2 dọc đường, trúng phát c3–7. Vùng tồn tại lặp c3–5 đến khi hết. Cảnh báo vẽ bằng lớp riêng từ lúc lấy đà. |

Thân người nhìn phải, chân (64,112), đầu chiếm khoảng 40–45% chiều cao, bóng tách riêng. Loài bay tâm (64,64), đổ bóng trên đất độc lập. Kích thước hiển thị tham khảo quái nhỏ 56–68, đồng hành 74–84, tinh anh 88–96, thủ lĩnh 112–120 CSS px trong cùng tỷ lệ sân. Dùng cùng ô 128². Điểm phát gợi ý theo tọa độ ô gồm tay (92,68), miệng (96,60), chân (64,112), tâm (64,64), đỉnh (64,24). Họa sĩ ghi đè tọa độ theo c4 thật. Lật x thành 128−x. Mọi vệt dài dùng lớp FX đặt theo đường đi.

### Lô 01 · Thất Huyền Môn · tre, đá và giấy

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C01 A0/F0 | Thỏ Mực · tai lệch, chóp đen, chân sau lớn | K01 Đạp Trúc · 640 ms · chân | Ép tai, bật chéo, tiếp đất bật hai lá trúc. Phụ giũ tai. |
| C02 A4/F1 | Quạ Bút · đuôi như ngòi bút, mắt son | K02 Mặc Vũ · 800 ms · miệng | Xòe một cánh, phóng lông mực thẳng, vỡ ba giọt. Phụ lượn nghiêng. |
| C03 A8/F2 | Rùa Rêu · mai vuông, một ngọn cỏ | K03 Thạch Giáp · 960 ms · tâm | Rụt cổ, ba phiến đá khép trên mai thành khiên. Phụ thò đầu quan sát. |
| C04 B0/F3 | Tiểu Dược Đồng · búi đôi, giỏ tre cao | K04 Hồi Diệp · 960 ms · tay | Rút lá, tung vòng lá tới đồng minh, lá mở khi hồi phục. Phụ chỉnh quai giỏ. |
| C05 B4/F4 | Trúc Khôi · thân ba đốt, tay dài bất đối xứng | K05 Trúc Tiên · 800 ms · tay | Gập khuỷu rồi quét ngang, vệt cong tách đốt. Phụ lắp lại tay. |
| C06 B8/F5 | Sơn Viên Vương · vai rộng, vòng đá cổ, mày trắng | K06 Băng Nham · 1440 ms · chân | Nâng hai tay rồi nện, ba đường nứt mở quạt theo hướng báo. Phụ đấm ngực. |

### Lô 02 · Thái Nam Cốc · mây, chuông và gió

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C07 A0/F0 | Chồn Sương · đuôi như dải lụa trắng | K07 Vụ Bộ · 640 ms · chân | Hạ thân, lướt qua mục tiêu, lưu bóng sương thu dần. Phụ ngoái đầu. |
| C08 A4/F1 | Bướm Chuông · cánh tròn, chuông treo bụng | K08 Linh Âm · 960 ms · tâm | Cánh khép rồi mở, hai vòng sóng lan từ chuông. Phụ rung chuông. |
| C09 A8/F2 | Cóc Ngọc · cằm lớn, ba nốt xanh | K09 Thủy Châu · 800 ms · miệng | Phồng má, phun giọt đi cung thấp, vỡ hình hoa nước. Phụ nuốt hơi. |
| C10 B0/F3 | Vân Đồng · mũ lá lớn, quạt giấy khuyết | K10 Dẫn Phong · 960 ms · tay | Mở quạt, kéo luồng gió hình móc gom mục tiêu về tâm. Phụ gấp quạt. |
| C11 B4/F4 | Hạc Giấy · cổ gấp khúc, chân mảnh, dấu son | K11 Chiết Vũ · 800 ms · đỉnh | Cúi mỏ, tung ba mảnh giấy theo quạt, dùng ba bản sao cùng FX. Phụ xếp cánh. |
| C12 B8/F5 | Cốc Chủ Mù Sương · áo hình chuông, mặt nạ nửa vầng | K12 Vân Lao · 1600 ms · tay | Kéo tay áo, cột sương khép thành vòng quanh điểm đã báo. Phụ áo bay khi duy trì. |

### Lô 03 · Hoàng Phong Cốc · cát, ấn đất và gốm

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C13 A0/F0 | Sa Thử · mõm nhọn, lưng sọc đất | K13 Độn Sa · 800 ms · chân | Đào xuống, mô cát chạy tới điểm đã khóa rồi bật lên. Phụ ló mũi. |
| C14 A4/F1 | Bọ Bình · thân như bình gốm, hai râu cong | K14 Toái Đào · 640 ms · tâm | Cuộn tròn, lăn một đoạn, mảnh men bắn tỏa khi chạm. Phụ xoay râu. |
| C15 A8/F2 | Xà Đá · đầu tam giác, thân khoanh, vảy vuông | K15 Nham Nha · 800 ms · miệng | Rụt cổ rồi mổ, một chóp đá trồi ở điểm trúng. Phụ cuộn cổ. |
| C16 B0/F3 | Phù Sư Cát · khăn trùm, hai dải giấy dài | K16 Địa Phù · 1120 ms · tay | Miết lá phù xuống đất, dựng vách đất trước đồng minh. Phụ giữ ấn. |
| C17 B4/F4 | Tượng Vệ · thân gốm rỗng, một vai sứt | K17 Phản Ấn · 960 ms · tâm | Khóa hai tay, nét ấn vuông bật ngược lúc bị chạm. Phụ rung khe gốm. |
| C18 B8/F5 | Hoàng Phong Thú · bờm xoắn, sừng bẹt | K18 Sa Long · 1600 ms · miệng | Hất bờm, vòi cát di chuyển theo đường cong đã báo. Phụ cào đất. |


### Lô 04 · Huyết Sắc Cấm Địa · gai, nấm và dây leo

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C19 A0/F0 | Nấm Đèn · tán lệch, bào tử như chuỗi hạt | K19 Phấn Mê · 960 ms · đỉnh | Co cuống, bung tán, bụi hạt lưu thành vùng đốm có biên. Phụ chớp dưới tán. |
| C20 A4/F1 | Nhện Chỉ · chân cong, bụng có dấu thoi son | K20 Hồng Ti · 800 ms · miệng | Vươn hai chân trước, bắn nút tơ mở thành lưới dưới chân đích. Phụ se tơ. |
| C21 A8/F2 | Đỉa Lá · thân dẹt, mép răng cưa | K21 Hút Tủy · 960 ms · miệng | Duỗi thân, sợi mực nối đích, giọt chạy ngược về miệng. Phụ co thành lá. |
| C22 B0/F3 | Linh Nữ Đằng · tóc tết rễ, tay áo lá nhọn | K22 Tịnh Đằng · 1120 ms · tay | Nâng cành, dây quấn đồng minh rồi rụng mảnh đen khi giải hiệu ứng. Phụ nuôi chồi. |
| C23 B4/F4 | Lộc Gai · một gạc khô, một gạc nở hoa | K23 Kinh Cức · 1120 ms · chân | Dậm móng, ba cụm gai mọc nối tiếp trên đường đã báo. Phụ nghiêng gạc. |
| C24 B8/F5 | Hoa Mẫu · thân đài sen, năm cánh như áo choàng | K24 Khép Cấm · 1760 ms · tâm | Nở hết cánh, các cung gai khép từ ngoài vào, giữ một khe thoát khớp vùng trúng. Phụ cuộn cánh. |

### Lô 05 · Yến Gia Bảo · mực, bóng và cơ quan

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C25 A0/F0 | Yến Máy · đuôi chẻ, trục cánh lộ | K25 Hồi Yến · 640 ms · tâm | Gập cánh, lượn vòng trở lại theo đường chữ U. Vệt đôi thu ngắn khi quay. Phụ lên dây cót. |
| C26 A4/F1 | Đăng Linh · lồng đèn dẹt, tua dài | K26 Tắt Đèn · 960 ms · chân | Thu tua, thả một đốm xuống đất mở dấu mực tối cục bộ. Phụ đung đưa tua. |
| C27 A8/F2 | Ảnh Miêu · tai nhọn, hai đuôi lệch | K27 Song Ảnh · 800 ms · tâm | Rạp người, tách hai bóng xám lao chéo. Thân thật giữ mắt son. Phụ liếm chân. |
| C28 B0/F3 | Thợ Khắc Ấn · tay áo xắn, hộp ấn vuông | K28 Khắc Linh · 960 ms · tay | Đóng ấn lên khôi lỗi, đường mực chạy qua khớp rồi sáng ngọc. Phụ chấm mực. |
| C29 B4/F4 | Kính Vệ · mặt gương bát giác, áo ngắn | K29 Phân Quang · 1120 ms · tâm | Xoay mặt gương, một tia mảnh tách hai nhánh. Phụ lau gương. |
| C30 B8/F5 | Chủ Các Rối · mũ cao, giá dây sau vai | K30 Dẫn Khôi · 1600 ms · tay | Giật ngón, hai sợi chỉ nối hai vị trí gọi rối. Ghép thân rối từ bộ cũ. Phụ điều dây. |

### Lô 06 · Loạn Tinh Hải · sóng, vỏ ốc và tinh tú

| ID · ô | Nhân vật · nét nhận diện | Chiêu · thời lượng · điểm phát | Hành động, FX và nhịp phụ c4–7 |
| --- | --- | --- | --- |
| C31 A0/F0 | Cua Đá · một càng tròn, mai rạn | K31 Giáp Triều · 800 ms · tay | Bước ngang, càng lớn khép, bọt tung thành hai cung ngắn. Phụ gõ càng. |
| C32 A4/F1 | Sứa Mây · tán trong viền mực, ba tua dài | K32 Tĩnh Điện · 960 ms · chân | Kéo tua lên, tia gãy nối hai điểm gần nhau. Phụ co tán trôi lên. |
| C33 A8/F2 | Ngư Đăng · trán có ngọn đèn giọt nước | K33 Dụ Quang · 960 ms · đỉnh | Hất đèn, đốm sáng rời trán trôi chậm rồi nở vòng hút. Phụ lắc vây. |
| C34 B0/F3 | Hải Khách · áo tơi, bầu nước, nón thấp | K34 Thủy Mạc · 1120 ms · tay | Nghiêng bầu, màn nước mở trên đồng minh, giữ viền ngọc và lõi trong. Phụ đậy bầu. |
| C35 B4/F4 | Bối Tướng · hai vỏ trai dựng sau lưng | K35 Châu Vũ · 1280 ms · tâm | Tách vỏ, tung ngọc lên rồi rơi vào ba dấu tròn đã báo. Phụ khép vỏ thủ thế. |
| C36 B8/F5 | Kình Linh · lưng cong như đảo, đuôi hình trăng | K36 Tinh Triều · 1920 ms · đỉnh | Ngửa đầu, phun sao nước, sóng ngang qua sân. Dùng FX lặp theo bề rộng, chừa làn an toàn đúng logic. Phụ thở phun sương. |

### Khai báo và kiểm tra trước khi ghép trận

Đề xuất thêm `js/cast.js` sau khi duyệt ảnh. Trong đợt đầu chỉ nối với `clips/preview` của thư viện để thợ kiểm tra. Dùng bộ phát riêng cho lưới 8×12, vì `unit` đang suy ra sheet cũ theo số loài. Khi đưa vào trận mới thêm nhánh `if (m.castId)` trước phép tính bank, giữ đường cũ cho quái hiện tại. Chọn kỹ năng ở `enemySkill` hoặc `bossSpell` bằng bảng ID, không suy chiêu từ số hàng. Dùng `spawnEnemy` khi đã duyệt chương, tỷ lệ xuất hiện và cân bằng. Chưa tự đưa 36 nhân vật vào pool ngẫu nhiên.

```js
const castMs = [
  640,800,960,960,800,1440, 640,960,800,960,800,1600,
  800,640,800,1120,960,1600, 960,800,960,1120,1120,1760,
  640,960,800,960,1120,1600, 800,960,960,1120,1280,1920
]
function castSpec(n) {
  if (!Number.isInteger(n) || n < 1 || n > 36) throw Error("cast id")
  const pad = v => String(v).padStart(2,"0")
  const j = (n-1)%6, base = 4*(j%3), ms = castMs[n-1]
  const prefix = "cast"+pad(1+Math.floor((n-1)/6))+"_"
  return {
    id:"C"+pad(n), skill:"K"+pad(n), sheet:prefix+(j<3?"a":"b"),
    move:base, attack:base+1, hurt:base+2, special:base+3,
    fxSheet:prefix+"fx", fxRow:j, ms, releaseMs:ms/2
  }
}
```

Ví dụ C06 → cast01_b r8–11, K06 → cast01_fx r5. Cú nện ở 720 ms là `cast01_b/10-05.png`, đỉnh nứt đất là `cast01_fx/06-04.png`. Với chiêu chạm ngay, canh FX c3 đúng sự kiện bằng cách cho phần lấy đà bắt đầu sớm 187,5 ms ở 16 fps. Đạn bay dùng c3 khi va chạm. Chuyển từ thời điểm trước sang sau releaseMs thì phát đúng một lần với cờ theo lượt ra đòn. Hủy trước mốc thì không sinh đạn. Chạy thử C01, C03, C04, C06, C07 và C36 để bắt lỗi đổi sheet, đổi lô và vượt hàng.

---


## 1. Chốt mẫu nhìn trước khi vẽ

| Mẫu trong game | Art direction |
| --- | --- |
| <img src="assets/sprites/jade.png" width="240" alt="Kiếm trúc và vật phẩm V5"> | **Mẫu chính**. Kiếm thẳng, các đốt trúc rõ, chuôi nhỏ, viền đen và lõi sáng. Giữ khoảng trắng giữa các nét. Dùng hàng cuối làm chuẩn độ đơn giản của vật phẩm. |
| <img src="assets/sprites/ui_skills.png" width="240" alt="24 kỹ năng"> | **Mẫu cho icon nhỏ**. Phù là giấy trắng ngà nét son, góc giấy cong. Giáp là các lớp vải và phiến giáp xếp, giữ hình vai và thắt lưng. Tránh khối kim loại bóng, đá quý lớn, nền huy hiệu. |
| <img src="assets/sprites/world.png" width="240" alt="Động phủ và vật phẩm hiện tại"> | **Cần tinh giản**. Mái nhà nhiều lớp, dây buộc, vân gỗ và cánh hoa nhỏ chen nhau khi thu còn 31 px. Giữ hình bao, bỏ bớt ngói và hoa văn, tách lá thành 2–3 mảng. Rương gỗ và đan dược giảm vàng nâu. |
| <img src="assets/sprites/seals.png" width="224" alt="Hiệu ứng hiện tại"> | **Ưu tiên sửa**. Chấm than trong đĩa đỏ đặc, tia sét vàng và dấu cộng xanh hình học khác hẳn nét bút của kiếm. Thay bằng vòng mực hở, nét son gãy, mầm ngọc. Giữ rõ vùng nguy hiểm. |
| <img src="assets/sprites/magic.png" width="216" alt="Phù và phép"> | Lửa cam vàng dễ lẫn với cảnh báo. Chuyển lửa phe ta về lõi giấy, viền mực, đầu ngọn son nhạt. Cảnh báo địch luôn có đường biên và vạch hướng vào tâm. |

### Quy cách vẽ ở ô 128 × 128

- Nền trong suốt, PNG RGBA sRGB. Giấy `#F7F6F0`, bóng giấy `#EDEBE2`, mực `#252923`, nét phụ `#8D938B`, phân cách `#D8DDD5`. Ngọc `#549B82` cho linh lực, hồi phục, đã chọn. Chữ trên giấy dùng mực hoặc `#296958`. Son `#B94C40` cho nguy hiểm, ấn và tổn thương. Vàng cũ `#BC995B` chỉ điểm thưởng hiếm. Hạn chế một màu nhấn trên mỗi vật. Cấp tu vi giữ màu cũ ở chấm nhỏ kèm bậc, tránh tô cả thẻ.
- Icon có cạnh dài 100–112 px, viền ngoài 4–5 px, nét trong 2–3 px, khe âm chính ≥6 px. Thử ở 31, 38, 54 px ngay từ bản nét. Dùng 2 mức sáng tối, một hướng sáng trên trái. Không đổ bóng kép, neon, nền caro giả, chữ, số lượng hay viền phẩm chất vào PNG.
- Với chuyển động mới, chừa tối thiểu 4 px alpha trong suốt quanh ô ở **mọi** tư thế. Nếu vệt vượt ô, tách thành lớp FX. Giữ tỷ lệ cả chuỗi. Neo chân (64,112), vật và vòng phép (64,64). Giữ nguyên neo thực tế khi nối vào sheet cũ. Tóc, tay áo và dây buộc đi sau thân 1–2 khung. Không cho cả người phồng xẹp để giả thở.
- UI như giấy mỏng trên bản đồ. Một hành động chính mỗi bảng, nhãn tab ngắn, số lượng luôn hiện, mô tả dài chỉ mở khi chọn. Nút chạm ≥44 × 44 CSS px, icon 24–32 px. Chọn bằng gạch mực + nét ngọc, khóa bằng dấu khóa + lý do khi chạm, sẵn sàng bằng chấm đặc. Dùng cả hình và màu. Hover chỉ trên thiết bị có chuột. Nhấn thu còn 96% trong 80 ms, trả trong 120 ms, bàn phím có viền focus. Vùng chạm giữ nguyên.
- Mỗi màn chỉ có một chuyển động trang trí nổi bật. Thứ tự đọc trong trận là vùng đòn sắp tới → nhân vật và mục tiêu → va chạm → thưởng. Hạ độ đậm vệt kiếm và số sát thương khi che mục tiêu. Bảo toàn ranh giới vùng trúng đòn kể cả khi giảm hiệu ứng.

## 2. Danh sách sửa theo màn

P0 ảnh gây hiểu sai hoặc mất thông tin. P1 đồng bộ cả vòng chơi. P2 tăng độ sống sau khi duyệt P0 và P1. Tên hàm là điểm tìm trong repo, dòng chỉ đúng tại mốc rà soát.

| Mức · vị trí | Hiện trạng và việc giao | Điều kiện đạt |
| --- | --- | --- |
| P0 · [world.js](js/world.js) `face`, [world.css](css/world.css) dòng 6–8 | `--n` đổi bề rộng nhưng `steps(6)` vẫn đi 6 ô trong 1 giây. Tách số cột ảnh khỏi danh sách khung phát theo mục 5. Tách bộ lọc `saturate(.64)` của actor và icon. | Đứng đủ 16 khung, Vân Du đủ 8, boss dạng pose chỉ phát cột 0 và 1. Không thấy ô trống lúc dừng. |
| P0 · `paint` 128–139, `hud/profile/training`, [game.js](js/game.js) `draw` | Map, chân dung, hồ sơ, tĩnh tu đang cố định hero trắng. Dùng chung hàm chọn diện mạo với trận. Ưu tiên gear(7) → vandu, rồi gear(5) hoặc cấp hệ đang dùng ≥4 → azure, còn lại hero. Lấy trạng thái theo chế độ, tránh đọc S chưa khởi tạo hoặc lấy trang bị tháp sang thế giới. | Cùng bộ đang áp dụng phải có cùng tên, áo và chân dung ở cả 4 nơi. Đổi bộ giữa trận chỉ đổi hình khi bộ mới có hiệu lực. |
| P0 · `paint/pick`, `unit` | Tên boss theo rank nhưng mọi ghim đều dùng demons hàng 3. Dùng bảng boss mục 4 cho ghim, cửa sổ gặp địch và trận. Cổng lấy chapter, boss dã ngoại lấy rank. | So 4 trận liên tiếp theo ID, tên và mặt khớp. Ma Tôn đỏ chỉ sau chuyển pha. |
| P0 · `skill(i)` dòng 200, `skills` | Bốn nhóm preview đang dùng chung vài hàng, khôi lỗi chọn theo chẵn lẻ, thể tu đều thành chấn động. Thay bằng bảng mục 6. | Xem đủ 24 kỹ năng theo ID. Thụ động có đối tượng chịu tác động rõ, không chạy thử gây thay đổi save. |
| P0 · `gearIcon`, `bag`, `residence` | [0,6,24] đang mượn Kiếm ý, Hỏa phù và pháp bảo đầu. Tách ba icon trang bị ở `items`. Thiết giáp là skill 12 của khôi lỗi. | Phi kiếm có dây chuôi, Hộ phù là túi bùa buộc, Pháp ấn là ấn vuông. Phân biệt được với icon học phép ở 32 px. |
| P0 · `draw` 933–936, `settle` hoặc tìm `window.journey.finish`, `world.js → finish` | Loot bay tới tọa độ HUD cố định trong khi chế độ field ẩn thanh cũ. Kết thúc gọi render ngay, dễ cắt mất cảnh gục. Tách lớp kết quả, chi tiết mục 7. | Trận 5 đợt không bay vào khoảng trống, không dùng tiến độ 20 đợt của tháp. Chỉ nhận thưởng một lần. |
| P1 · `paint/put`, `#ground/#points/#kit` | Bản đồ đường phố, tranh valley dự phòng, nhãn và vòng sáng cùng tranh sự chú ý. Giảm độ tương phản riêng lớp nền, giữ nguồn bản đồ. Gần nhau ưu tiên người chơi, điểm chọn, nguy hiểm, mục tiêu theo dõi. Ẩn nhãn phụ khi trùng, chạm cụm để chọn. | Kéo, zoom, GPS cập nhật không khởi động lại toàn bộ ghim. Xa tầm có viền đứt và khoảng cách. Phân biệt vùng thần thức với tầm nhặt. |
| P1 · `hud/render`, [index.html](index.html), [game.css](css/game.css), [ink.css](css/ink.css), [world.css](css/world.css) | DOM thế giới và HUD tháp dùng nhiều quy ước. Gom màu, cỡ chữ, viền, disabled vào biến chung theo thứ tự CSS đang nạp. Thay các ký tự ☰, ◉, ↻, ⌖ bằng icon cùng nét, có aria-label. | 5 tab giữ nhãn. Thanh dưới không che mục tiêu hoặc vùng an toàn iPhone. Một trạng thái farm, một nút dừng. Popup không làm điểm bên dưới nhận chạm. |
| P1 · `residence/garden/harvest` | Sân nhà tĩnh. Ô đất chuyển mầm → cây trưởng thành quá sớm. Gắn chuỗi gieo, tưới, lớn, thu ở mục 5 với thời gian thật. | 6–15 ô vẫn phân biệt trống, đang lớn, chín. Chỉ ô đang tác động phát hiệu ứng lớn. |
| P1 · `formula/advance`, case `mix/book/forge` | Xếp mẻ phát lóe thưởng ngay, hoàn thành chủ yếu vào log. Luyện khí tăng số tức thì. Tách bắt đầu, chờ, hoàn tất. | Chỉ mẻ đầu đang nấu. Mẻ sau có số thứ tự. Đan bay vào túi khi thực cộng. Rèn hiện đúng loại và mức tăng. |
| P1 · `training/profile`, case `school/learn/pill` | Tĩnh tu trông giống đứng trên map. Học và nâng hệ thiếu phản hồi tại ô. | Ngồi khi tĩnh tu, đang farm hiện đúng trạng thái trận. Đủ tu vi chỉ có dấu sẵn sàng. Đột phá sau khi trừ nguyên liệu thành công. |
| P1 · `bag`, case `wear/best/scrap/recycle` | 12 hạt trùng ảnh 25, 6 tàn quyển trùng ảnh 11, nhiều nút ngang nhau. | Hạt có hình lá theo loài, trang rách có dấu của đúng đan. Xem so sánh trước khi mặc. Rã hàng loạt hiện tổng quặng một lần. |
| P2 · `clips/preview`, `#gallery` | Thư viện đang có bộ phát riêng. Bổ sung các sheet mới theo manifest, có dừng, bước khung, lật, nền tối/sáng, tâm và đường chân. | So được cùng ID trong thư viện, DOM và Canvas, không cần vào trận thật để duyệt từng ô. |

## 3. Kho ảnh hiện có và nơi sinh ảnh

Quy ước xuyên suốt là **cột × hàng**, gốc trên trái, x sang phải và y xuống dưới. Trong code hàng r và cột c tính từ 0. Trong tên file lẻ tính từ 1, hàng trước cột sau. Ví dụ `jade r5 c0` là [06-01.png](assets/frames/jade/06-01.png). Phân biệt sheet nhiều ảnh tĩnh, sheet mỗi hàng một clip và sheet mỗi hàng một loài. Không tự động phát hết cột chỉ vì ảnh có nhiều cột.

| PNG trong [assets/sprites](assets/sprites) | Lưới | Cách đọc hiện tại |
| --- | --- | --- |
| hero, azure | 16×16 | r0–7 nhìn phải lần lượt đứng, chạy, chém, ngự kiếm, niệm phù, triệu hồi, trúng đòn, gục. r8–15 cùng thứ tự nhìn trái. Không lật lần nữa. |
| vandu | 8×8 | Cùng 8 trạng thái, lật X khi nhìn trái. Trong draw dùng floor(fr/2). |
| spirits, demons, dolls, tigers | 6×6 | Hai loài mỗi sheet. b = 0 hoặc 3. b di chuyển, b+1 ra đòn, b+2 chịu đòn và chết. Trúng đòn dùng c1 hàng cuối của loài, gục c0–5 khoảng 11 fps. |
| spirits2, beasts, lords | 6×4 | Một loài hoặc pha mỗi hàng. Đi c0,1 ở 8 fps, đánh c2,3 theo tiến độ, đau c4, chết c4 rồi c5 sau 160 ms. Phát cả hàng trên map sẽ làm quái tự chết. |
| jade | 6×6 | r0 kiếm trúc, 1 đại kiếm, 2 chấn động, 3 hỏa điểu, 4 đạn lửa. r5 gồm 6 ảnh độc lập, giữ thứ tự linh thạch, khí, rương, bình, khiên, nắm đấm. |
| magic | 6×6 | r0 kiếm đời trước, 1 phù bay, 2 phù nổ, 3 lửa nền, 4 đường chém, 5 triệu hồi. Dùng kiếm jade cho hình chính, tránh thay kiểu kiếm giữa đường. |
| seals | 8×8 | r0 báo nguy, 1 địa chấn, 2 lôi, 3 hộ ấn, 4 đột phá, 5 hồi, 6 ánh ngọc, 7 đỡ. `sealTile` và các mã fx 40–47 dùng thứ tự này. |
| ink → ui_skills, ui_artifacts | 6×6 → 6×4, 4×2 | 24 kỹ năng đầu rồi 8 pháp bảo. Thay tại nguồn, giữ ID. |
| ui_status, ui_rewards, ui_resources, ui_rarity | 8×1, 8×1, 8×4, 5×1 | Icon và biến thể trạng thái tĩnh, tra `tools/ui.c`. Cùng kích thước không có nghĩa là cùng ID. |
| ui_buttons, ui_panels | 4×1 ô 256×96, 1×1 ô 128² | Nút là trạng thái riêng, panel giữ góc khi kéo bằng nine-slice. Không đi qua cutter 128² chung cho nút. |
| world | 6×6 | 36 icon tĩnh. `art(i)` đọc c=i%6, r=floor(i/6). Giữ nguyên layout khi dọn nét. |
| valley, shrine, arrow, avatar, icon-9…12 | ảnh rời | Nền, công trình, đạn, chân dung và icon cũ. Kiểm tra đường dẫn HTML/CSS trước khi bỏ. Không ghép valley vào atlas tải lúc chiến đấu. |

**Chỉ mục world**. 0–5 động phủ, đình, vườn, lò đan, lò rèn, tàng kinh. 6–11 sách, la bàn, sen, túi, lục bình, quyển. 12–23 theo `herbs` từ Thanh Linh Thảo đến Bạch Mai. 24–29 mầm, hạt, quặng, xoáy cổng, cổng đánh dấu, rương. 30–35 theo `recipes` từ Tụ Khí Đan đến Hóa Thần Đan. Năm tab lấy [0,6,7,8,9]. Cùng một loài phải giữ hình lá qua bản đồ, túi, vườn và công thức.

### Tránh ghi đè ảnh đã sửa

1. Đọc [CodingGuideline.md](CodingGuideline.md) và [GameDesign-V6.md](GameDesign-V6.md). `sh tools/build.sh` chạy [atlas.c](tools/atlas.c) trên nguồn **6×6** han-white, han-blue, 99ba, 9d9d, 941f, ae0e, f152, jade. Nhân vật qua bảng sắp khung, biến đổi và lật mới thành 16×16. Bản `*-16x16.png` nền trắng là đầu ra tham khảo. Mảng `v[2000]` và `hst[2000]` cố định, cần kiểm tra kích thước hay cấp phát động trước khi dùng ảnh lớn. Không nạp ảnh 2048 trực tiếp vào đường cũ.
2. `sh tools/ink.sh` chạy [tiles.c](tools/tiles.c) rồi [ui.c](tools/ui.c). Tham số là số hàng, chỉ 8 hàng mới dùng 8 cột, còn lại 6 cột. Tách trắng từ biên và tính hộp bao, riêng bộ 6 hàng co từng ô theo cạnh dài 114 px. Cách này dễ làm mất giấy trắng và đổi cỡ giữa khung. Lệnh ghi lại spirits2, beasts, lords, ink, vandu, avatar và các ui_*. Sửa nguồn hoặc đổi bộ sinh trước khi thay đầu ra.
3. [seals.c](tools/seals.c) ghi thẳng seals.png. Nếu chuyển sang sheet vẽ tay, đổi hướng dẫn dựng lại và ngừng ghi đè từ C. world.png chưa qua hai script trên. Bổ sung nguồn và lệnh xuất tái lập khi thay.
4. [build.sh](build.sh) ở gốc chỉ đóng gói cho web. Nó chép cả thư mục sprites nhưng chỉ 10 frame lẻ. Ưu tiên đọc atlas. Nếu dùng thêm file lẻ, thêm vào danh sách copy. Không sửa dist bằng tay. Kiểm tra bản dựng ở thư mục sạch để file cũ không che lỗi thiếu ảnh.

## 4. Trận đánh và boss

Giữ nhịp gốc `game.js → draw, unit, blade, bossSpell, extraDraw`. Đứng 7 fps, chạy 24 fps, hành động 460 ms. Chém chạm ở 207 ms (c7 của chuỗi 16, c3 của Vân Du). Chốt tư thế trước va chạm, vệt chém đạt đỉnh ngay sự kiện trúng. Khi gục phát 20 fps rồi giữ c15. Kiểm tra nhánh kích hoạt r6 trước khi yêu cầu vẽ thêm tư thế. Không lấy clock giao diện để quyết định sát thương.

| lord | Hình trên ghim và trong trận | Sửa cảnh báo tại `draw` 909–912 và thời điểm `bossSpell` |
| --- | --- | --- |
| 0 Sơn Nhạc | demons r3, đánh r4, gục r5 | Vòng son tại home, vết nứt chỉ bung khi `stamp(home)`. |
| 1 Cửu Vĩ | lords r0 | Dấu hút về thân, hai bóng gọi ở x±78 tương ứng `addMinion`. Khi hết vận chiêu, hiện hồi phục và 2 quái. Bỏ dấu đánh căn cứ cho chiêu này. |
| 2 Thiên Độc | lords r1 | Báo trước quanh người và home, dấu gọi x±62. Khi chốt `mist` lấy tọa độ thật trong `S.zones`, r=95, đường kính 190 theo hệ Canvas. Giữ biên trong 3,6 giây, phân biệt độc với hồi bằng răng cưa và giọt đen. |
| 3 Ma Tôn | lords r2 → r3 khi qua ngưỡng 50% HP | Báo cả home và người. Đổi hàng đúng lúc `phase` đổi, mực vỡ một lần, giữ nguyên chân và HP. Không dùng pha đỏ cho chân dung ban đầu. |

Đọc `u=clamp(1-wind/3,0,1)`, chọn `min(7,floor(8*u))`. Từ đầu có viền ngoài kích thước thật, chỉ vòng trong co lại. Giữ dấu trên đầu boss. Khi bị hủy chiêu xóa cảnh báo ngay. Vòng mục tiêu đơn không ngụ ý có thể né nếu game đang khóa đối tượng. Hiện `sealTile(6)` còn được dùng cho choáng và vệt hồn. Đổi choáng sang dấu riêng để khỏi nhầm thưởng.

**Kiếm và khôi lỗi**. Kiếm bay quanh → tách → lao → xuyên hoặc chạm → quay về cùng một hình trúc. Hướng theo tiếp tuyến, không lật chuôi khi đổi góc. 8–12 kiếm giảm vệt còn 1–2 bóng mỗi thanh, vẫn giữ số kiếm thực. Kiếm thuẫn thành cung phòng thủ. Hợp đại kiếm giấu đúng các thanh tham gia, chỉ vẽ một đợt chấn động. Khôi lỗi bắn và cận chiến dùng hàng riêng theo loài, không chạy vòng đi bộ trong lúc đánh. Thêm điểm phát đạn tại tay theo hướng lật. Chết giữ xác rồi tan, hồi sinh từ chân bằng magic r5.

## 5. Phiếu sản xuất mới

Các tên dưới đây là **đề xuất cần tạo**. Mỗi hàng động dùng c0–7, ô 128², phát một lần rồi gỡ trừ khi ghi lặp. Với hiệu ứng một lần, c0 là dấu đầu tiên và c7 còn nét cuối, tránh khung rỗng. Lặp không chép lại c0 ở c7. Tận dụng cùng nét lóe hay giọt nước cho nhiều loại vật.

### P1 · world_fx.png · 8×8 · 1024² · 64 khung

| r · ID | Nhịp | Vẽ c0–1 → c2–4 → c5–7 | Chỗ gọi trong world.js |
| --- | --- | --- | --- |
| 0 pickup | 16 fps, 500 ms | Vòng chân co → hai lá mực bật → đốm ngọc tan | `pick` thành công, `harvest`. Vẽ trên tọa độ trước khi xóa ghim. Vật bay là icon thật. |
| 1 sow | 16 fps | Đất tách → hạt chìm → hai lá hé | `plot/plant`, chỉ ô từ trống thành có cây. |
| 2 dew | 16 fps | Giọt rơi từ bình → chạm lá c3 → vòng loang | `water` sau trừ 1 giọt. Dùng tâm ô đất, không dùng dấu cộng hồi máu. |
| 3 ripe | 10 fps, 800 ms | Gân lá sáng → hai đốm lên → nét cong tan | Lần đầu cây chín khi đang mở vườn. Sau đó giữ dấu chín tĩnh. |
| 4 brew | 8 fps, lặp 1 s | Hơi mỏng bốc → cuộn lệch trái → tan nối làn sau | `residence` view brew, lớp trên art(3) khi có mẻ đầu. Ngừng khi hàng chờ rỗng. |
| 5 pillReady | 16 fps | Nắp hé → hơi tách ở c3 → vòng ngọc khép | `advance` khi cộng đan. Ghép art(30+id) và số thực n, kể cả n=2. |
| 6 forge | 20 fps, 400 ms | Nét búa hạ → chạm c2, mạt mực bật → vết sáng lắng | case `forge` sau tăng power. Chỉ phát tại slot vừa rèn. |
| 7 openHome | 10 fps | Đá nền → mái hiện qua sương → ấn ngọc | `create` sau lưu vị trí. Dùng art(0) làm thân nhà, sheet chỉ chứa sương và ấn. |

Cây dùng `u=clamp(1-(end-now())/grow(id),0,1)`. Trước 40% dùng mầm, 40–99% dùng cây theo loài chưa có dấu chín, 100% cây đủ cỡ + dấu. Tưới vượt mốc thì vào thẳng chín. Gieo/thu nhiều ô chỉ chạy một hiệu ứng tổng và cập nhật tất cả ô. Offline mở lại hiển thị tổng kết, không phát bù từng cây hay từng mẻ.

### P1 · ui_fx.png · 8×4 · 1024×512 · 32 khung

| r · ID | Nhịp và nét | Gắn vào |
| --- | --- | --- |
| 0 glint | 16 fps, một vệt chéo mảnh c0–2, sao nhỏ c3, tắt dần c4–7 | `hud` khi tăng linh thạch. Nếu nhàn, tối đa một lần mỗi 6 giây. Cắt trong hình viên đá, số đứng yên. |
| 1 learn | 16 fps, trang lật → bút viết → đóng dấu c5 | `book/learn/school`. Sau đóng popup gắn lại tại đúng ô, giữ số cấp mới. |
| 2 equip | 20 fps, hai góc khung nối → ngọc chốt c4 → tan | `wear/best/equip`, hiển thị trên món/hệ đã gắn. Gỡ thì đảo chiều, không thay icon khác. |
| 3 salvage | 16 fps, mảnh viền rời → hạt tụ c4 → lóe cuối | `scrap/recycle`. Ghép quặng world 26. Chỉ hiện số món thực rã. |

Dùng lại seals r4 cho `rise`, r5 cho `pill` hồi/tăng, r6 cho rương thưởng. Cổng bản đồ dùng world 27 tĩnh với vòng r4 khi chọn. Chuyển tab, trượt bảng và nhấn nút dùng CSS cho vị trí, spritesheet chịu phần nét vẽ. Không chạy cả `burst` cũ và clip mới cho cùng sự kiện.

### P1 · items.png · 6×4 · 768×512 · 24 hình tĩnh

- r0 c0–5 lần lượt Phi kiếm, Hộ phù, Pháp ấn, khóa, đã chọn, cây chín. r1–2 là 12 hạt theo `herbs`. r3 là 6 tàn quyển theo `recipes`. Tái dùng hình lá và nút bình để nhận ra cặp nguyên liệu / thành phẩm. Chỉ cần vẽ một phôi hạt và một phôi quyển rồi ghép dấu bằng code.
- P2 · `controls.png` 4×2, 512×256. r0 menu, định vị, về tâm, bộ lọc. r1 farm, lặp, tĩnh tu, dừng. Giữ dấu cộng/trừ bằng nét mực cùng độ dày. Dùng nút HTML thật để giữ aria-label và focus.

### P2 · meditate.png và battle_fx.png · mỗi bộ 8×4 · 1024×512

- `meditate` r0 áo trắng, r1 áo lam, r2 Vân Du, r3 vòng khí sau lưng dùng chung. Ghép từ mẫu có sẵn, duyệt tư thế ngồi một khung trước. Nếu chưa có tư thế được duyệt, giữ idle đúng áo và dùng lớp khí riêng. c0–3 hít vào, vai lên tối đa 2 px, c4–7 thở ra, tay áo theo sau 1 khung. 4 fps, 2 giây/vòng, neo đáy không trượt. `training` chỉ phát lúc p.training.
- `battle_fx` r0 triệu hồi hai bên Cửu Vĩ, r1 độc Thiên Độc, r2 vỡ ấn Ma Tôn, r3 choáng. r0 16 fps một lần tại mỗi điểm gọi, r1 8 fps lặp theo tuổi zone, r2 8 khung trong đúng 420 ms chuyển pha, r3 12 fps lặp tới hết stunned. Sơn Nhạc tái dùng seals r1. Viền cảnh báo P0 thực hiện trước bằng seals r0 kể cả khi chưa có sheet này.

### Bộ phát chung đề xuất

Thêm `js/animation.js` nạp trước game.js và world.js bằng script thường trong index.html để mở file offline. Đăng ký từng sheet kèm cols, rows, cell, đường dẫn và từng clip kèm row, frames, ms, loop, pivot, end (remove/hold/idle). Không fetch JSON khi mở file://. Ví dụ tối thiểu cho một đoạn phát đều, đầu vào elapsedMs là thời gian đã chạy sau trừ khoảng tạm dừng.

```js
const clipsById = {
  stand: {sheet:"hero", cols:16, rows:16, row:0, frames:Array.from({length:16},(_,i)=>i), ms:16000/7, loop:true},
  foxMap: {sheet:"lords", cols:6, rows:4, row:0, frames:[0,1], ms:500, loop:true},
  dew: {sheet:"world_fx", cols:8, rows:8, row:2, frames:[0,1,2,3,4,5,6,7], ms:500, loop:false}
}
function sampleClip(a, elapsedMs) {
  const u = Math.max(0, elapsedMs) / a.ms
  const t = a.loop ? u % 1 : Math.min(u, 1)
  const index = Math.min(a.frames.length - 1, Math.floor(t * a.frames.length))
  return {col:a.frames[index], row:a.row, done:!a.loop && u >= 1}
}
function paintDomFrame(node, a, frame, size) {
  node.style.animation = "none"
  node.style.backgroundSize = (size*a.cols)+"px "+(size*a.rows)+"px"
  node.style.backgroundPosition = (-frame.col*size)+"px "+(-frame.row*size)+"px"
}
```

Đặt background-image một lần khi gắn node. Canvas gọi `tile(sheetId,row,col,...)` với cùng kết quả. `pics` có ID số cố định, thêm cuối hoặc tạo bảng ảnh theo tên riêng. Không chèn vào giữa. Chỉ animate sau khi ảnh sẵn sàng. Thiếu ảnh mới thì hiện icon gốc và tiếp tục chơi. Dùng một requestAnimationFrame chung cho các node còn hiện, chỉ ghi style khi đổi ô. Khi `done` gỡ FX hoặc giữ khung cuối theo clip. Hủy đăng ký khi đổi màn, không để timeout cũ xóa hiệu ứng mới. Định vị theo ID bền của ghim, ô đất, món đồ. Lưu mốc bắt đầu ngoài node nếu `render/paint` thay innerHTML.

## 6. Bảng thay preview Công pháp

Trong `world.js → skill(i)` thay mảng 4 biểu thức bằng tra cứu theo i. Giữ `engine.glyph(i)` cho lưới. Preview mỗi lần mở chạy một chu kỳ minh họa 1,5–2 giây, nút phát lại. Dùng dữ liệu giả cục bộ, không gọi hàm trừ máu, học, mua hay lưu. Giữ mô tả số từ `engine.arts[i]`. Ký hiệu J = jade, M = magic, S = seals, số sau là hàng. Một hình động có thể phối nhiều lớp.

| ID · Kỹ năng | Hành động minh họa | ID · Kỹ năng | Hành động minh họa |
| --- | --- | --- | --- |
| 0 Kiếm ý | J0 chém kèm M4, nhấn tại điểm chạm | 6 Hỏa phù | M1 biến thành J4, trúng thì M2 |
| 1 Kiếm thuẫn | J0 xếp cung, S7 lóe khi đỡ | 7 Dẫn hỏa | M2 nở rộng rồi M3 lưu lại |
| 2 Truy phong | J0 phóng nhanh với hai bóng mực | 8 Liên phù | Từng lá M1 nối đuôi, lấy số theo cấp xem |
| 3 Đại kiếm thuật | Bốn J0 tụ vào J1, hạ xuống J2 | 9 Hỏa điểu | J3 bay xuyên hai bóng địch |
| 4 Hồi phong | J0 trở về, M4 xuất hiện ở lượt về | 10 Bạo viêm | M3 có trước, M2 bùng khi chạm |
| 5 Vạn kiếm quy tông | Nhiều J0 mở quạt, M4 quét ngang | 11 Niết bàn | Quái gục để lại M3 đúng 2 giây |
| 12 Thiết giáp | Khôi lỗi kèm giáp skill 12 và thanh HP tăng | 18 Cường thân | Hero đứng, thanh HP tối đa dài ra |
| 13 Tự sửa chữa | S5 trên khôi lỗi đang sống | 19 Hồi xuân | S5 trên người theo nhịp hồi |
| 14 Cường kích | Hàng đánh của khôi lỗi, J2 nhỏ khi chạm | 20 Phản chấn | S7 tại người rồi J2 tại địch |
| 15 Bạo liệt | Khôi lỗi gục rồi M2 tại chân | 21 Hấp tinh | Địch gục, hạt S6 hút về, S5 |
| 16 Tái tạo | Bóng khôi lỗi → M5 → đứng dậy | 22 Kim cang | HP dưới 35%, S3 khép quanh người |
| 17 Hộ chủ | S3 nối người với khôi lỗi, bên nhận sáng | 23 Cải tử hoàn sinh | Gục → S4 → đứng, HP về 60% |

Các mốc điều kiện như mỗi ba lượt chỉ minh họa lúc kích hoạt. Tách hiệu ứng minh họa khỏi hiệu ứng thật trong `game.js`. Kiểm tra các liên kết hệ ở [systems.js](js/systems.js) và `interactions` để không cộng chồng cùng một lớp FX.


## 7. Kết quả trận, thưởng và giới hạn chuyển động

- `game.js → settle` giữ cờ settled, `world.js → journey.finish/reward` vẫn ghi kết quả ngay một lần. Chụp dữ liệu thưởng thực nhận và tư thế cuối trước khi đổi màn. Nếu người chơi đang xem, đặt lớp kết quả độc lập trên màn mới. 0–800 ms giữ cảnh gục hoặc vỡ trận, 800–1200 ms hiện vật rơi và tổng số. Chạm để bỏ qua. Thắng hiển thị đồ nhận sau map. Thua phân biệt nhân vật gục với home vỡ. Không chạy lại reward từ animationend.
- `draw` hiện thu loot sau 600 ms, bắt đầu bay ở 310 ms. Tháp lấy tâm ô HUD đang hiện, quy đổi `(clientX-rect.left)*canvas.width/rect.width` và tương tự y, tính cả hệ tọa độ logic nếu ctx có scale. Field ẩn HUD thì thu tại chỗ vào túi tạm. Phân biệt tài nguyên trong trận và kho thế giới. Không dồn loot ảo thành thưởng lần hai.
- Đang ở tab khác thì chỉ nháy ticker và ghi log, không bật popup cướp màn. Auto giữ mốc chờ 3 giây hiện có. Khi chuyển tab hoặc bắt đầu trận khác, bỏ lớp kết quả cũ. Không lưu frame, timer FX hay tham chiếu DOM vào save.
- `p.quiet`, `p.low`, `meta.quiet` và prefers-reduced-motion cùng chi phối DOM lẫn Canvas. Tắt rung, lóe và chuyển động trang trí theo lựa chọn. Cảnh báo vẫn có hình, vạch tiến độ và trạng thái cuối. Không dừng tick farm. Khi ẩn màn, ngừng vẽ phần ẩn. Khi quay lại đọc thời gian thật. Một atlas RGBA 1024² tốn khoảng 4 MiB sau giải mã, chỉ nạp nhóm đang cần và dùng chung đối tượng Image.

## 8. Quy trình tạo và cắt sheet bằng code

### Hợp đồng file mới

1. Họa sĩ giao file gốc có layer thân, phụ kiện, bóng và FX tách rời. Xuất từng ô từ **cùng artboard** hoặc một PNG lưới đều vào `assets/source/<id>.png`. Khóa kích thước, mốc chân, hướng nhìn và trục đối xứng trước khi vẽ tiếp. Có thể vẽ 2× rồi thu **cả bộ theo cùng hệ số** trước khi cắt. Không tự trim mỗi khung, không dùng JPEG, không kẻ lưới vào ảnh, không xóa mọi pixel trắng.
2. Nếu đầu vào lệch lưới, duyệt bounding box từng tư thế trên bản nháp, đặt lại vào ô theo neo thủ công rồi chạy cutter. Nền trắng cũ chỉ tách vùng nối với mép và kiểm lại mắt, tay áo, giấy. Bản xuất mới yêu cầu alpha thật. Cách rẻ nhất là vẽ các tư thế chính trước, khóa silhouette, rồi bổ sung chuyển tiếp và chuyển động phụ. Không co kéo một ảnh đứng cho đủ số khung.
3. Kích thước ô T=128, lề ngoài M và khoảng cách giữa ô G mặc định 0. W=2M+C×T+(C−1)×G, H tương tự theo R. Góc trái ô (c,r) là (M+c×(T+G), M+r×(T+G)). Đầu ra runtime luôn lề 0 và khe 0. Trong Canvas dùng nguồn (128c,128r,128,128). Khi lật quanh neo, đổi dấu trục X tại neo, không thay điểm chân. Với neo chân 112, khi vẽ tile theo tâm như hiện tại, đặt tâm y = groundY − 48×size/128.
4. Đầu ra `assets/sprites/<id>.png` và frame kiểm tra `assets/frames/<id>/RR-CC.png`. Giữ file mẫu, mã tạo và thông số cùng PR. Không đưa hàng nghìn frame kiểm tra vào gói web. Khi cắt sheet nhân vật, dùng tên lô và số sheet trong bảng sản xuất ở đầu file.

### Mẫu cutter tham khảo cho thợ

Lưu đoạn sau thành `tools/slice_grid.py` khi bắt đầu triển khai. Python 3 + Pillow chỉ dùng lúc sản xuất. Mẫu ghi vào thư mục staging mới, tránh sửa bộ gốc. Kiểm tra từng ô trước khi ghi. So sánh RGBA sau khi ghép với ảnh nguồn khi không có khe. Mẫu chưa chạy trong môi trường dự án.

```python
from pathlib import Path
import argparse
from PIL import Image

p = argparse.ArgumentParser()
p.add_argument("source", type=Path)
p.add_argument("cols", type=int)
p.add_argument("rows", type=int)
p.add_argument("--margin", type=int, default=0)
p.add_argument("--gap", type=int, default=0)
p.add_argument("--out", type=Path, required=True)
a = p.parse_args()
C, R, M, G, T = a.cols, a.rows, a.margin, a.gap, 128
if min(C, R) < 1 or min(M, G) < 0:
    p.error("Invalid grid")
im = Image.open(a.source)
dims = tuple(2*M+n*T+(n-1)*G for n in (C,R))
if im.format != "PNG" or im.mode != "RGBA" or im.size != dims:
    p.error(f"Expected RGBA PNG {dims}, got {im.mode} {im.size}")
name = a.source.stem
frames = {}
atlas = Image.new("RGBA", (C*T, R*T))
for r in range(R):
    for c in range(C):
        x, y = M+c*(T+G), M+r*(T+G)
        cell = im.crop((x, y, x+T, y+T))
        key = f"{r+1:02d}-{c+1:02d}.png"
        box = cell.getchannel("A").getbbox()
        if not box:
            p.error(f"{key} empty")
        l, top, right, bottom = box
        if min(l, top, T-right, T-bottom) < 4:
            p.error(f"{key} edge {box}")
        frames[key] = cell
        atlas.paste(cell, (c*T, r*T))
if M == G == 0 and im.tobytes() != atlas.tobytes():
    p.error("RGBA mismatch")
root = a.out / name
root.mkdir(parents=True, exist_ok=False)
dest = root / "frames" / name
dest.mkdir(parents=True)
for key, cell in frames.items():
    cell.save(dest / key)
(root / "sprites").mkdir()
atlas.save(root / "sprites" / (name + ".png"))
print(name, atlas.size, len(frames), root)
```

```sh
python3 -m venv /tmp/linhson-art-env
/tmp/linhson-art-env/bin/python -m pip install Pillow
/tmp/linhson-art-env/bin/python tools/slice_grid.py assets/source/cast01_a.png 8 12 --out /tmp/linhson-proof-01
/tmp/linhson-art-env/bin/python tools/slice_grid.py assets/source/cast01_fx.png 8 6 --out /tmp/linhson-proof-01
```

Sau khi duyệt, chép đúng file từ `<out>/<id>/sprites/` vào `assets/sprites/`. Dùng `<out>/<id>/frames/<id>/` để soi chuyển động hoặc cung cấp frame đơn nếu có nơi gọi. Nếu xuất từ các file ô rời, kiểm đúng bộ tên RR-CC, mỗi ô 128² RGBA, đọc theo r rồi c và ghép bằng cùng lệnh `atlas.paste(cell,(c*T,r*T))` không truyền alpha làm mask lần hai. Dùng cùng phép kiểm lúc cắt lại. Ghi lỗi rõ tên ô, sửa nguồn thay vì nới điều kiện để lọt ảnh lỗi.

## 9. Nghiệm thu và giao Git

- [ ] Trước khi tô đủ bộ, giao hình đen ở 32 px, một khung màu 128 px, một vòng di chuyển và một đòn có FX. So trên nền giấy, bản đồ và nền tối. Cạnh trắng, bóng hộp vuông, tay cụt, đổi chuôi, trượt chân khi đứng quá 1 px đều trả sửa.
- [ ] Đếm đúng C×R ô. So ô đầu/cuối và hai ô hai bên chỗ xuống hàng. So playback ở 0%, ngay trước và sau điểm chạm, 99%, 100%, khi tua chậm và lật trái. Chỉ một sự kiện tác động dù bỏ qua khung hoặc tăng tốc.
- [ ] Duyệt chuỗi bản đồ → gặp boss → quan sát đòn → kết quả → túi → trang bị → trở lại map. Duyệt thêm gieo → tưới → thu → ghép quyển → xếp 3 mẻ → nhận → dùng đan. Thử thiếu tài nguyên, đầy túi, thao tác nhanh, đổi tab, offline trở lại và giảm chuyển động.
- [ ] Khung kiểm tra 320×568, 390×844, 430×932, thêm màn desktop có hover. Không mất số lượng, dấu tiếng Việt, thanh HP và cảnh báo. Không lộ ô bên cạnh ở DPR 1/2/3. Đo khi có 12 kiếm, nhiều quái, boss và FX. Ưu tiên giảm bóng và hạt trước khi giảm tốc độ diễn hoạt chính.
- [ ] Mỗi PR ghi mã nhân vật, nguồn, lưới, neo, đường dẫn output, lệnh tái tạo, thay đổi nơi gọi, bằng chứng GIF hoặc video chậm và tốc độ thật, dung lượng PNG và bộ nhớ giải mã. Không commit dist, ảnh tham khảo riêng, môi trường Python hoặc bản nháp. Kiểm tra bản dựng offline từ index.html và từ dist. Nếu sửa gameplay, theo bài kiểm tra trong CodingGuideline.
