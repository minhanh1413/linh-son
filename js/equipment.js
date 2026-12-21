// World inventory only. Item ids start at 1. Index zero of the material list is currency.
window.Armory=(()=>{
 const swords=[null,
 ['Thanh Trúc Kiếm',0,1,86,'speed',6],['Tùng Văn Kiếm',0,1,80,'hp',25],
 ['Hàn Thiết Kiếm',1,2,98,'def',3],['Bạch Lộ Kiếm',1,2,94,'regen',1],
 ['Xích Sa Kiếm',2,2,104,'atk',3],['Lưu Vân Kiếm',3,2,96,'crit',2],
 ['Tử Điện Kiếm',4,3,118,'cd',10],['Trọng Nhạc Kiếm',5,3,124,'hp',40],
 ['Thanh Trúc Phong Vân Kiếm',8,3,160,'atk',6]]
 const relics=[null,
 ['Kiếm Hạp',1,3,{7:3},'+1 kiếm phụ nếu có kiếm thật'],
 ['Hộ Tâm Kính',1,2,{7:3},'Hấp thụ 25 sát thương đầu mỗi đợt'],
 ['Truy Phong Linh',1,2,{7:4},'+15% tốc bay'],
 ['Định Sơn Ấn',2,3,{8:2},'Giảm 15% sát thương từ boss'],
 ['Huyễn Nguyệt Luân',2,3,{9:2},'Mỗi lượt phóng thường thứ ba mạnh hơn 25%'],
 ['Dưỡng Sinh Bình',2,0,{10:2},'Dùng từ túi · 1 lần mỗi trận'],
 ['Tụ Khí Phiên',2,3,{7:2,8:1},'+12% tốc phóng'],
 ['Phá Quân Toa',3,4,{11:2},'Phi kiếm thường gây thêm 20% sát thương lên boss'],
 ['Vạn Kiếm Đồ',3,5,{9:2,11:2},'+2 kiếm phụ nếu có kiếm thật'],
 ['Niết Bàn Đăng',3,0,{10:2,8:2},'Dùng từ túi · 1 lần mỗi trận'],
 ['Thanh Trúc Phong Vân Kiếm',4,3,{11:4},'Mỗi thanh thật thêm 1 lượt lôi. Hồi lần lượt mỗi 10 giây.']]
 const portable=b=>b===6||b===10
 const skills=[null,
 ['Bách Kiếm Xuất Hạp',12,'Bắn liên tiếp 6 kiếm khí, tự tìm mục tiêu mới.'],
 ['Kính Phản',16,'Chặn sát thương 3 giây và phản lại gấp ba lên kẻ đánh.'],
 ['Phong Nhãn',12,'Lốc xoáy hút quái trong 3 giây, sát thương theo nhịp.'],
 ['Thái Sơn Áp Đỉnh',15,'Ấn rơi gây sát thương diện rộng, ngắt niệm và choáng 2 giây.'],
 ['Song Nguyệt',11,'Nguyệt luân cắt xuyên cả đường đi và về.'],
 ['Cam Lộ',0,'Tẩy độc trận, hồi 30% sinh lực và hồi máu cho khôi lỗi.'],
 ['Linh Khí Triều',18,'Hồi ngay 4 giây cho pháp bảo khác, tích lực kiếm nhanh gấp đôi trong 5 giây.'],
 ['Xuyên Tâm',14,'Tụ lực 1 giây rồi bắn xuyên hàng địch. Mục tiêu mạnh nhất nhận thêm 35% sát thương trong 5 giây.'],
 ['Thiên Kiếm Trận',20,'Dựng kiếm trận quanh mục tiêu, 8 đợt kiếm rơi trong 4 giây.'],
 ['Phượng Hoàn',0,'Trong 8 giây, đòn chí tử hồi 50% máu và phát nổ.'],
 ['Tịch Tà Thần Lôi',10,'Ba nhịp sét giáng xuống boss hoặc địch gần nhất. Nhịp đầu ngắt niệm và lan tới 4 địch xung quanh.']]
 const crown=()=>({b:11,cost:3,q:5,lines:{atk:10.2,speed:20.4,crit:8.5},power:272,locked:true})
 const mats=['Linh thạch','Linh quặng','Thanh Trúc','Huyền Thiết','Hàn Ngọc','Xích Sa','Hoàng Tinh','Yêu hạch','Sơn Tủy','Hồ Tâm','Độc Tinh','Ma Tinh']
 const labels={hp:'Sinh lực',atk:'Công lực',def:'Hộ thể',crit:'Bạo kích',cd:'Sát thương bạo kích',speed:'Tốc bay',haste:'Tốc phóng',regen:'Hồi phục'}
 const basic={hp:20,atk:2,def:2,crit:1,cd:5,speed:5,regen:.5}
 const affinity=[,,['hp',40],['atk',5],['regen',2],['crit',4],['def',5]]
 const mult=[1,1.1,1.22,1.36,1.52,1.7],ore=[1,2,3,5,8,12],need=[0,2,0,4,1,1]
 const round=x=>Math.round((x+1e-8)*10)/10,capacity=p=>4+p.lv+p.chapter
 const worn=p=>p.equipmentV1.worn.map(id=>p.equipmentV1.items.find(x=>x.id===id))
 const used=p=>p.active.filter(Boolean).length+worn(p).reduce((n,x)=>n+x.cost,0)
 const name=x=>x.b===11?relics[11][0]:x.k?swords[x.k][0]:mats[x.a]+' '+relics[x.b][0]
 function sword(k,q,rng=Math.random){
  if(k===9)return crown()
  const [,,cost,power,key,value]=swords[k],lines={[key]:value}
  while(Object.keys(lines).length<1+Math.floor(q/2)){
   const pool=Object.keys(basic).filter(i=>!(i in lines)),i=pool[Math.floor(rng()*pool.length)]
   lines[i]=basic[i]
  }
  for(const i in lines)lines[i]=round(lines[i]*mult[q])
  return {k,q,cost,lines,power:round(power*mult[q]),locked:k===9,specialId:null}
 }
 function grant(p,x){
  const e=p.equipmentV1
  x.id=e.next++
  ;(e.items.length<120?e.items:e.pending).push(x)
  if(e.items.length>=120)p.auto=false
  return x
 }
 function build(p){
  const items=worn(p),blades=[],effects={},raw=Object.fromEntries(Object.keys(labels).map(k=>[k,0]))
  for(const x of items){
   if(x.k||x.b===11)blades.push({id:x.id,k:x.k||9,q:x.q,power:x.power})
   else effects[x.b]=true
   for(const i in x.lines)raw[i]=round(raw[i]+x.lines[i])
  }
  if(effects[3])raw.speed+=15
  if(effects[7])raw.haste+=12
  const real=blades.length,extra=real?Number(!!effects[1])+2*Number(!!effects[9]):0
  for(let i=0;i<extra;i++)blades.push({...blades[0],id:'ghost'+i,power:blades[0].power*.65,ghost:true})
  const stats={...raw}
  for(const [k,cap] of Object.entries({atk:40,def:30,speed:40,haste:25,crit:34,cd:50,regen:10}))stats[k]=Math.min(cap,stats[k])
  const guards=p.active[1]&&blades.length>=2?Math.max(2,Math.floor(blades.length/2)):0
  const thunder=items.filter(x=>x.b===11).length
  const tools=[...new Set(p.equipmentV1.items.filter(x=>portable(x.b)).map(x=>x.b))]
  return {real,extra,guards,blades,effects,stats,raw,thunder,tools}
 }
 function refresh(p){p.swordCount=build(p).blades.length}
 function init(p){
  if(!p.equipmentV1){
   p.equipmentV1={items:[],worn:[],pending:[],next:1,m:Array(12).fill(0),forest:0,dry:0,page:0,seen:[],pin:-1}
   for(let i=0;i<Math.min(12,Number.isSafeInteger(p.swordCount)?p.swordCount:0);i++){
    const x=grant(p,sword(1,0))
    if(used(p)<capacity(p))p.equipmentV1.worn.push(x.id)
   }
  }
  const e=p.equipmentV1
  for(const x of [...e.items,...e.pending]){
   if(x.k===9){delete x.k;Object.assign(x,crown());e.crown=true}
   if(portable(x.b)){x.lines={};x.cost=0;e.worn=e.worn.filter(id=>id!==x.id)}
  }
  if(p.chapter>=8&&!e.crown){grant(p,crown());e.crown=true;e.book=true}
  refresh(p)
 }
 function loot(p,f,first,rng=Math.random){
  const e=p.equipmentV1,forest=!f.story&&!f.boss
  e.m[forest?7:8+f.lord]++
  let x
  if(forest){e.forest++;e.book=true
   if(e.forest===1)x=sword(1,0)
   if(e.forest===3)x=sword(2,1)
  }
  if(first&&p.chapter===8&&!e.crown){x=crown();e.crown=true;e.book=true}
  if(!x&&(e.dry>=5||rng()<(forest?.18:f.story?.30:.60))){
   const n=swords.slice(1,9).filter(s=>s[1]<=p.chapter).length
   const k=1+Math.floor(rng()*n),r=rng()
   x=sword(k,[.55,.82,.94,.99,.999,1].findIndex(t=>r<t),rng)
  }
  if(x){e.dry=0;return grant(p,x)}
  e.dry++
 }
 const stock=(p,i)=>i===0?p.gold:i===1?p.ore:i===2?p.herbs[6]:p.equipmentV1.m[i]
 function botanical(b,fees){
  const rows=(window.LinhCraft?.relics[b]||[]).map(r=>r.slice())
  if(fees[2]){
   const bamboo=rows.find(r=>r[0]===6&&!r[2])
   if(bamboo)bamboo[1]+=fees[2]
   else rows.push([6,fees[2]])
  }
  return rows
 }
 function recipe(b,a,c){
  if(b===11)return {item:crown(),chapter:8,fees:{0:500,1:30,2:12,9:3,11:4}}
  if(!relics[b]||!affinity[a]||!affinity[c]||a===c)throw Error('Cần hai chất khác nhau')
  const [,t,cost,core]=relics[b],lines={}
  for(const [i,r] of [[a,1+t*.5],[c,.75+t*.25]]){
   const [key,value]=affinity[i];lines[key]=round(value*r)
  }
  return {item:{b,a,c,lines:portable(b)?{}:lines,cost,q:t+1},chapter:(t-1)*2,fees:{0:[0,60,120,220][t],1:[0,6,12,20][t],[a]:3,[c]:2,...core}}
 }
 // Mutates a private draft. Caller commits only after validation and persistence.
 function change(p,op,id,arg,c){
  const e=p.equipmentV1,x=e.items.find(i=>i.id===id),w=e.worn,j=w.indexOf(id)
  if(op==='craft'){
   const {item,fees,chapter}=recipe(id,arg,c)
   if(portable(id)&&e.items.some(x=>x.b===id))throw Error('Đã có trong túi')
   if(!e.forest||p.chapter<chapter)throw Error('Chưa mở công thức')
   if(e.items.length>=120)throw Error('Túi đầy')
   if(e.items.filter(x=>x.b).length>=118)throw Error('Dành hai chỗ cuối cho phi kiếm')
   for(const i in fees)if(stock(p,+i)<fees[i])throw Error('Thiếu '+mats[i])
   if(window.LinhCraft){
    const rows=botanical(id,fees)
    if(!window.LinhCraft.take(p,rows))throw Error('Thiếu linh thảo đúng tuổi')
   }else p.herbs[6]-=fees[2]||0
   p.gold-=fees[0];p.ore-=fees[1]
   for(const i in fees)if(+i>2)e.m[i]-=fees[i]
   return {item:grant(p,item)}
  }
  if(!x)throw Error('Món này không còn trong túi')
  if(portable(x.b))throw Error('Pháp bảo này dùng trực tiếp từ túi')
  if(op==='wear'&&j<0){
   if(arg){const at=w.indexOf(arg);if(at<0)throw Error('Chọn lại món thay');w[at]=id}
   else w.push(id)
  }else if(op==='off'&&j>=0)w.splice(j,1)
  else if(op==='first'&&j>=0){w.splice(j,1);w.unshift(id)}
  else if(op==='lock'&&x.k!==9)x.locked=!x.locked
  else if(op==='break'&&j<0&&x.k&&x.k!==9&&!x.locked){
   e.items.splice(e.items.indexOf(x),1);p.ore+=ore[x.q]
   if(e.pending.length)e.items.push(e.pending.shift())
  }else throw Error('Không thể thực hiện')
  const bs=worn(p).filter(i=>i.b&&i.b!==11).map(i=>i.b)
  if(bs.length>2||new Set(bs).size!==bs.length)throw Error('Chỉ đeo 2 pháp bảo thường khác mẫu, không tính kiếm pháp bảo')
  refresh(p)
  if(p.swordCount>12)throw Error('Tối đa 12 phi kiếm kể cả kiếm phụ')
  const disabled=[]
  need.forEach((n,i)=>{if(p.active[i]&&p.swordCount<n){p.active[i]=false;disabled.push(i)}})
  if(used(p)>capacity(p))throw Error('Thiếu '+(used(p)-capacity(p))+' thần thức')
  return {disabled}
 }
 function testKit(p){
  const e=p.equipmentV1
  if(e.granted)return
  e.granted=true;e.book=true;e.forest=3;p.gold=50000;p.ore=999;p.herbs.fill(99);e.m.fill(99)
  e.worn=[]
  for(let i=1;i<=8;i++)grant(p,sword(i,5))
  for(let i=1;i<=10;i++){
   const x=grant(p,recipe(i,2,3).item)
   if(i===4||i===8)e.worn.push(x.id)
  }
  while(e.items.filter(x=>x.b===11).length<12)grant(p,crown())
  e.worn.unshift(...e.items.filter(x=>x.b===11).slice(0,3).map(x=>x.id))
  refresh(p)
 }
 return {botanical,testKit,portable,skills,crown,swords,relics,mats,labels,ore,need,round,capacity,worn,used,name,sword,grant,build,init,loot,stock,recipe,change}
})()
