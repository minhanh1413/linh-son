"""Build 50 independent showcase clips by staging existing Linh Sơn artwork."""
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw
import hashlib,json,math
ROOT=Path(__file__).resolve().parents[1]; T=128
BANK={
 "blade":("jade",0,"Kiếm trúc"),"great":("jade",1,"Đại kiếm"),"crack":("jade",2,"Chấn động"),
 "bird":("jade",3,"Hỏa điểu"),"fire":("jade",4,"Linh đạn"),
 "paper":("magic",1,"Phù bay"),"blast":("magic",2,"Phù nổ"),"ember":("magic",3,"Hỏa nền"),"cut":("magic",4,"Vệt chém"),"summon":("magic",5,"Triệu hồi"),
 "shield":("seals",3,"Hộ ấn"),"rise":("seals",4,"Đột phá"),"heal":("seals",5,"Hồi khí"),"jade":("seals",6,"Ánh ngọc"),"block":("seals",7,"Đỡ"),
 "lightning":("fx_paper",0,"Lôi phù"),"pin":("fx_paper",1,"Định thân phù"),"chain":("fx_paper",2,"Liên hỏa"),"wind":("fx_paper",3,"Phong phù"),
 "armor":("fx_puppet",0,"Kết giáp"),"thread":("fx_puppet",1,"Dẫn tuyến"),"core":("fx_puppet",2,"Linh hạch"),"swap":("fx_puppet",3,"Thế thân"),
 "shell":("fx_body",0,"Hộ thể"),"purge":("fx_body",1,"Tẩy tủy"),"link":("fx_body",2,"Liên tâm"),"fist":("fx_body",3,"Địa chấn quyền")
}
# Each definition sets two named layers, an actual motion plan, and exact frame duration.
GROUPS=[
("Kiếm và phù","kiem-phu",[
 ("Trúc Lôi Dẫn","blade","lightning","fall",90,"Kiếm báo điểm rơi; lôi son đánh theo thân kiếm"),
 ("Kiếm Phù Khóa Ảnh","paper","great","seal",100,"Lá phù khóa chân trước khi đại kiếm hạ thẳng"),
 ("Hỏa Vũ Xuyên Trúc","bird","blade","weave",90,"Hỏa điểu đổi làn, hai kiếm trúc xuyên theo vệt"),
 ("Phong Chỉ Hồi Nhận","wind","cut","return",100,"Gió giữ đích; đường chém bật ngược về"),
 ("Song Phù Phá Giáp","paper","blast","relay",90,"Hai phù chốt trái phải rồi nổ từng điểm"),
 ("Vạn Kiếm Định Phù","blade","pin","fan",100,"Ba kiếm tách quạt, ấn định đóng ngang mép quạt"),
 ("Hỏa Liên Phân Quang","chain","blade","zig",85,"Lửa đi zích zắc; kiếm tách bóng qua mỗi điểm"),
 ("Tàng Phong Lạc Ấn","cut","paper","arc",100,"Cung thấp lướt dưới phù rồi đẩy phù lên"),
 ("Đại Kiếm Hỏa Táng","great","ember","sink",110,"Đại kiếm hạ rồi lưu đốm lửa quanh chân"),
 ("Bút Son Bạt Kiếm","lightning","cut","cross",90,"Tia son dọc và vệt chém ngang gặp ở trung tâm")
]),
("Kiếm và khôi lỗi","kiem-khoi",[
 ("Trúc Khôi Hộ Nhận","armor","blade","guard",110,"Hai phiến giáp mở cung che ba kiếm"),
 ("Kiếm Tuyến Hồi Kích","thread","cut","return",100,"Dây neo căng rồi vệt chém hồi theo dây"),
 ("Đổi Bóng Đoạt Kiếm","swap","blade","swap",95,"Hai bóng đổi chỗ, kiếm lao từ bóng mới"),
 ("Linh Hạch Vạn Nhận","core","blade","orbit",90,"Hạch nhả vòng kiếm rồi các mũi tụ vào trong"),
 ("Khôi Kiếm Liên Cường","armor","cut","relay",110,"Giáp khóa hai điểm theo lượt và kiếm quét sang bên"),
 ("Song Khôi Kẹp Phong","swap","wind","cross",100,"Hai vị trí áp vào nhau, gió quét cắt giữa"),
 ("Khôi Trận Đại Kiếm","summon","great","fall",115,"Dấu triệu hồi xuất hiện, đại kiếm đóng tại dấu"),
 ("Hồi Ti Cắt Mạch","thread","blade","zip",85,"Đầu dây giật lần lượt hai mốc, kiếm đi dây chéo"),
 ("Hạch Kiếm Phản Chấn","core","crack","echo",110,"Hạch nhận lực rồi đẩy ngược hai vòng chấn động"),
 ("Thiết Khôi Bạt Trúc","armor","great","rise",105,"Giáp siết ở chân, đại kiếm dựng dọc qua giáp")
]),
("Phù và thể tu","phu-the",[
 ("Phong Phù Hộ Thể","wind","shell","guard",105,"Gió cuộn thành vòm, lớp hộ thể khóa phần hở"),
 ("Lôi Chấn Khai Mạch","lightning","fist","sink",95,"Quyền nện trước; tia lôi bùng từ nếp nứt"),
 ("Son Phù Tẩy Tủy","paper","purge","rise",110,"Phù cháy nhạt, sóng tẩy gạn từ chân lên"),
 ("Hồi Xuân Liên Phù","paper","heal","relay",120,"Ba phù chuyền, hồi khí chạm từng điểm"),
 ("Định Phù Trấn Quyền","pin","fist","seal",105,"Khóa điểm đứng rồi quyền ép xuống tâm"),
 ("Linh Hỏa Hộ Tâm","fire","shield","orbit",95,"Đạn quỹ đạo tròn; hộ ấn khép giữ lõi"),
 ("Tẩy Tủy Tách Hỏa","purge","ember","fan",115,"Vòng tẩy mở ba hướng, mồi lửa trôi khỏi người"),
 ("Phù Ấn Phản Chấn","block","blast","echo",105,"Đỡ sáng một nhịp rồi vòng nổ phản ra xa"),
 ("Liên Tâm Song Phù","link","paper","bridge",110,"Hai đầu kết nối; phù chạy qua rồi găm ở đích"),
 ("Hỏa Điểu Hồi Mạch","bird","heal","weave",110,"Chim lửa lượn qua hai điểm hồi khí")
]),
("Khôi lỗi và thể tu","khoi-the",[
 ("Liên Tâm Hộ Chủ","link","armor","bridge",110,"Cầu khí truyền từ nguồn sang giáp của bên đích"),
 ("Hạch Thể Tái Sinh","core","rise","rise",115,"Hạch tái tụ rồi ấn từ dưới đẩy lên"),
 ("Thế Thân Hồi Xuân","swap","heal","swap",115,"Đổi hai bóng; hồi sáng ở điểm nhận, không sáng đồng thời"),
 ("Giáp Chấn Nhị Liên","armor","fist","echo",105,"Giáp sáng khi nhận lực và hai đợt địa chấn đáp lại"),
 ("Dẫn Tuyến Tẩy Khí","thread","purge","zip",105,"Dây giật chéo, vệt tẩy luồn theo và rũ về một đầu"),
 ("Thiết Giáp Kim Cang","armor","shell","guard",125,"Hai giáp ép vai, vòm bảo hộ bọc lớp ngoài"),
 ("Cường Khôi Bạo Liệt","core","blast","sink",90,"Lõi sụp xuống nền rồi bùng tại điểm chạm"),
 ("Khôi Ảnh Hấp Tinh","summon","jade","orbit",105,"Bóng khôi hiện rồi các hạt ngọc xoáy về lõi"),
 ("Hộ Chủ Phản Ấn","thread","block","cross",105,"Đường truyền giữ ngang; vòng đỡ bẻ luồng ở giao điểm"),
 ("Tái Tạo Liên Khôi","summon","link","relay",120,"Hai đầu nối dựng bóng thứ hai sau bóng đầu")
]),
("Tam hệ và trận pháp","tran-phap",[
 ("Tam Tài Kiếm Phù Trận","blade","paper","triangle",110,"Ba kiếm đánh dấu ba đỉnh rồi phù khép tam giác"),
 ("Bắc Đẩu Hỏa Kiếm Trận","bird","great","orbit",115,"Hỏa điểu chạy quanh tâm, đại kiếm rơi vào chính giữa"),
 ("Lục Mạch Phong Lôi","wind","lightning","helix",95,"Hai luồng xoắn ngược, lôi kết ở điểm giao"),
 ("Đại Canh Hộ Kiếm Trận","blade","shield","guard",120,"Kiếm trúc dựng vòm trước, hộ ấn khép sau"),
 ("Thiên La Dẫn Hạch","thread","core","triangle",110,"Dây đóng ba góc, hạch bật tại tâm thế trận"),
 ("Phản Chiếu Hỏa Phù","paper","chain","mirror",95,"Hai phù qua trục gương, lửa lóe lần lượt đối xứng"),
 ("Song Trụ Phá Địa Trận","great","fist","cross",115,"Hai trụ dọc gặp xung lực quyền mở ngang"),
 ("Hồi Phong Vạn Diệp","blade","jade","helix",120,"Lá ngọc xoắn vào lõi, kiếm kéo vòng trở lại"),
 ("Tứ Môn Ảnh Khôi","swap","summon","mirror",115,"Hai bóng chuyển qua gương, dấu triệu hồi khóa hai đích"),
 ("Ngũ Ấn Phục Sinh","rise","heal","triangle",125,"Ấn ở ba trụ nổi dần, sóng hồi nối các trụ")
])]
# 8 keyframes per choreography; each pair points to a separate anchor, not a tint variant.
PATHS={
'fall':([(64,22),(64,28),(64,35),(64,49),(64,66),(64,86),(64,94),(64,96)],[(64,91)]*8),
'seal':([(36,46),(46,51),(55,61),(64,76),(64,91),(64,92),(64,92),(64,92)],[(88,25),(83,28),(76,31),(66,36),(64,52),(64,65),(64,81),(64,89)]),
'weave':([(25,67),(37,48),(49,51),(61,76),(74,80),(86,54),(100,52),(108,69)],[(26,69),(32,75),(42,81),(55,81),(69,62),(82,51),(94,59),(105,71)]),
'return':([(37,72),(46,63),(58,60),(74,58),(96,59),(88,68),(66,76),(42,83)],[(43,75),(56,67),(75,63),(94,60),(97,60),(79,73),(59,80),(40,86)]),
'relay':([(26,68),(36,65),(46,62),(56,64),(67,74),(76,74),(91,63),(101,62)],[(34,73),(45,65),(53,58),(60,61),(68,70),(79,73),(95,61),(105,61)]),
'fan':([(64,85),(64,80),(66,72),(67,64),(68,55),(70,47),(72,40),(74,32)],[(62,88),(62,86),(62,81),(62,72),(62,61),(62,61),(62,64),(62,70)]),
'zig':([(22,76),(34,51),(45,74),(58,54),(69,77),(81,56),(92,69),(104,56)],[(24,71),(30,54),(41,69),(54,57),(66,72),(79,56),(93,65),(106,56)]),
'arc':([(32,83),(40,68),(48,53),(61,43),(73,43),(84,52),(91,63),(99,77)],[(65,87),(65,85),(65,81),(66,72),(68,64),(73,59),(81,53),(87,48)]),
'sink':([(64,33),(64,39),(64,50),(64,60),(64,76),(64,89),(64,94),(64,96)],[(64,93)]*8),
'cross':([(27,66),(34,66),(43,66),(54,66),(64,66),(75,66),(87,66),(99,66)],[(64,27),(64,36),(64,45),(64,55),(64,65),(64,78),(64,88),(64,99)]),
'guard':([(43,81),(44,74),(46,66),(49,58),(54,55),(58,52),(61,51),(64,51)],[(70,79),(72,73),(74,67),(76,58),(78,58),(80,59),(81,62),(83,65)]),
'swap':([(27,78),(32,72),(39,64),(49,59),(73,59),(85,65),(93,72),(101,79)],[(100,77),(96,72),(88,68),(77,66),(51,66),(40,69),(29,75),(23,78)]),
'orbit':([(64,28),(84,36),(96,57),(92,79),(71,94),(47,92),(31,75),(30,50)],[(64,65)]*8),
'zip':([(26,88),(37,79),(48,70),(59,62),(70,54),(81,46),(92,38),(103,30)],[(28,89),(31,84),(42,78),(54,71),(66,61),(78,51),(89,44),(102,33)]),
'echo':([(49,72),(49,70),(50,67),(52,65),(55,65),(58,68),(59,72),(60,77)],[(58,72),(60,73),(61,75),(67,74),(73,70),(83,70),(93,69),(104,69)]),
'rise':([(64,96),(64,86),(64,78),(64,67),(64,55),(64,44),(64,34),(64,27)],[(64,92),(64,91),(64,90),(64,87),(64,82),(64,76),(64,72),(64,68)]),
'bridge':([(25,72),(34,69),(45,65),(55,63),(66,63),(76,66),(87,68),(101,71)],[(96,72)]*8),
'triangle':([(64,29),(75,46),(85,65),(96,86),(73,87),(53,86),(32,86),(64,64)],[(64,66)]*8),
'helix':([(27,72),(37,48),(46,42),(57,56),(68,75),(80,80),(91,63),(102,46)],[(27,52),(37,75),(46,83),(57,69),(68,49),(80,43),(91,57),(102,75)]),
'mirror':([(31,54),(38,58),(46,63),(55,67),(64,70),(75,74),(86,81),(97,85)],[(97,54),(88,58),(80,63),(73,67),(64,70),(53,74),(42,81),(31,85)])
}
@lru_cache(None)
def src(name):
 return Image.open(ROOT/'assets/sprites'/f'{name}.png').convert('RGBA')
def draw_layer(im,key,k,pos,scale,opacity,angle=0):
 sheet,r,_=BANK[key]; atlas=src(sheet); cols=atlas.width//T
 col=min(cols-1,round(k*(cols-1)/7)); raw=atlas.crop((col*T,r*T,(col+1)*T,(r+1)*T))
 bb=raw.getchannel('A').getbbox()
 if bb is None:
  for c in range(cols):
   candidate=atlas.crop((c*T,r*T,(c+1)*T,(r+1)*T))
   bb=candidate.getchannel('A').getbbox()
   if bb: raw=candidate;break
 if bb is None: raise ValueError(f'Artwork missing: {key}/{r}')
 # Do not trim per frame; pivot and cel ratio hold across the entire source sequence.
 size=round(T*scale); tile=raw.resize((size,size),Image.Resampling.LANCZOS)
 if angle:tile=tile.rotate(angle,resample=Image.Resampling.BICUBIC)
 if opacity<1:tile.putalpha(tile.getchannel('A').point(lambda v:round(v*opacity)))
 bb=tile.getchannel('A').getbbox()
 if not bb:return
 x=min(124-bb[2],max(4-bb[0],round(pos[0]-size/2)));y=min(124-bb[3],max(4-bb[1],round(pos[1]-size/2)))
 im.alpha_composite(tile,(x,y))
def clip(spec,k):
 _,a,b,plan,_,_=spec
 pts,alt=PATHS[plan];x,y=pts[k];rx,ry=alt[k]
 im=Image.new('RGBA',(128,128))
 d=ImageDraw.Draw(im);ink=(42,69,52,170);light=(149,181,126,160);warm=(171,101,71,175)
 # Preview-only trajectory accents: fixed anchors and distinct anticipation/release phases.
 if plan in ('triangle','bridge','zip','helix','cross') and k>=1:
  v=pts[max(0,k-2):k+1]
  d.line(v,fill=ink,width=2);d.line([(z+1,w-1) for z,w in v],fill=light,width=1)
 if plan in ('fall','seal','sink') and k<=5:
  rr=7+k; d.arc((rx-rr,ry-4,rx+rr,ry+4),20+k*10,310+k*7,fill=warm,width=2)
 if plan in ('guard','orbit','echo','arc') and k>=2:
  rr=6+k*4; d.arc((64-rr,70-rr*.55,64+rr,70+rr*.55),145+k*12,320+k*12,fill=ink,width=2)
 if plan=='triangle' and k>=4:
  p=[(64,32),(94,85),(34,85),(64,32)]
  d.line(p,fill=ink,width=2)
 if plan in ('bridge','swap','mirror') and k>=2:
  d.line([(27,79),(64,66-k%3),(100,79)],fill=light,width=1)
 if plan=='echo' and k>=4:
  for j in range(2):
   rr=5+j*7+k; d.arc((rx-rr,ry-rr*.45,rx+rr,ry+rr*.45),175,355,fill=warm,width=1)
 alpha=[.70,.91,1,1,1,.92,.79,.55]
 angles={'fall':-90,'return':180 if k>4 else 4,'fan':32,'cross':0,'zig':(-1)**k*27,'arc':25-k*7,'rise':90,'sink':-90}
 ang=angles.get(plan,0) if a in ('blade','great','paper') else 0
 draw_layer(im,a,k,(x,y),.62,alpha[k],ang)
 if plan in ('fan','triangle','orbit','mirror') and 2<=k<=6:
  coords=[(84,52),(52,46)] if plan=='orbit' else [(34,82),(92,72)] if plan in ('fan','triangle') else [(128-x,y)]
  for j,xy in enumerate(coords):draw_layer(im,a,min(7,k+j),xy,.40,.62,ang+30*(j+1))
 if 2<=k:
  draw_layer(im,b,max(0,k-2) if k<7 else 7,(rx,ry),.65,[0,0,.45,.72,1,1,.86,.62][k])
 # The key effect positions themselves always provide one readable frame witness.
 return im
def main():
 dest=ROOT/'assets/source'
 allclips=[]
 for gi,(group,slug,rows) in enumerate(GROUPS):
  assert len(rows)==10
  im=Image.new('RGBA',(1024,1280))
  sheet='combo_'+slug
  for r,data in enumerate(rows):
   name,a,b,plan,dt,desc=data
   states=[]
   for k in range(8):
    cell=clip(data,k); box=cell.getchannel('A').getbbox()
    if box is None or min(box[0],box[1],128-box[2],128-box[3])<4:raise ValueError(f'{sheet}/{r}/{k} pixel bounds {box}')
    states.append(hashlib.sha256(cell.tobytes()).hexdigest());im.paste(cell,(T*k,T*r))
   assert len(set(states))==8,(sheet,r,states)
   allclips.append(dict(id=f'LS-COMB-{gi*10+r+1:03d}',name=name,group=group,sheet=sheet,row=r,cols=8,rows=10,frames=list(range(8)),ms=dt*8,frameMs=[dt]*8,releaseMs=dt*4,pivot=[64,64],loop=False,layers=[BANK[a][2],BANK[b][2]],motion=plan,description=desc))
  im.save(dest/f'{sheet}.png',optimize=True)
 data=json.dumps(allclips,ensure_ascii=False,indent=2)+'\n'
 (dest/'combo-skills.json').write_text(data,encoding='utf8')
 (ROOT/'js/combo-skill-catalog.js').write_text('window.LinhComboSkills = '+data.rstrip()+';\n',encoding='utf8')
 lines=['# 50 kỹ năng phối hợp · Linh Sơn','',
 'Đợt bổ sung sân duyệt. Các mã LS-COMB-001–050 độc lập với 24 kỹ năng cũ; không thêm chỉ số, sát thương, đối tượng, save hay nhánh gameplay.',
 '','## Đã cập nhật','',
 '- Năm nhóm, mỗi nhóm 10 kỹ năng: kiếm/phù, kiếm/khôi, phù/thể, khôi/thể và trận pháp.',
 '- 5 sprite sheet PNG trong suốt 1024×1280: mỗi sheet 8 cột × 10 hàng, ô 128×128. Mỗi hàng có tám khung; điểm neo (64,64), pha phát tại c4.',
 '- Thêm danh mục vào sân duyệt offline. Dữ liệu: assets/source/combo-skills.json. Atlas nguồn: assets/source/. Atlas chạy: assets/sprites/.',
 '- Khung được ghép lúc tạo atlas từ hai lớp sprite sẵn, theo quỹ đạo và mốc riêng; trình phát chỉ chọn từng ô. Không thay hoặc ghi đè atlas cũ.',
 '','## Tái tạo','',
 '```sh','python tools/draw_combo_skills.py',
 'for atlas in assets/source/combo_*.png; do python tools/slice_grid.py "$atlas" 8 10 --out /tmp/linhson-combo-cuts; done',
 'for atlas in assets/source/combo_*.png; do name=$(basename "$atlas" .png); cp "/tmp/linhson-combo-cuts/$name/sprites/$name.png" assets/sprites/; done',
 'python tests/combo_sheets.py','sh build.sh','```','',
 'Mở animation-preview.html từ repo hoặc dist và chọn nhóm “Phối hợp”.','']
 for gi,(group,slug,_) in enumerate(GROUPS):
  lines+=['### '+group,'','| Mã | Kỹ năng | Hai lớp | Nhịp | Diễn hoạt |','|---|---|---|---:|---|']
  for d in allclips[gi*10:(gi+1)*10]:
   lines.append(f"| {d['id']} | {d['name']} | {' + '.join(d['layers'])} | {d['ms']} ms | {d['description']} |")
  lines.append('')
 (ROOT/'COMBO_SKILLS_UPDATE.md').write_text('\n'.join(lines)+'\n',encoding='utf8')
if __name__=='__main__':main()
