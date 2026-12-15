// Offline services and data. Combat owns the live run, storage only holds checkpoints.
var LS=(()=>{
 const fortunes=[
 ['Kiếm tâm','Thêm 2 phi kiếm từ Trúc Cơ',5,0],
 ['Tán tu','Giảm 30% giá học chiêu',34,2],
 ['Thiên sát','+50% sát thương, −30% máu tối đa',13,0],
 ['Tụ linh thể','+25% linh khí',24,2],
 ['Khôi lỗi sư','Hồi sinh khôi lỗi nhanh gấp đôi',16,1],
 ['Nghịch mệnh','Hồi 50% máu khi gục, một lần mỗi trận',23,1],
 ['Ma đạo','Mất 2 HP/giây, hút 1% sát thương, hồi tối đa 6 HP/s sau dự trữ',21,0],
 ['Tham tài','Gấp đôi đá, giảm 30% linh khí',26,2],
 ['Thiết bích','Tượng chịu ít hơn 30% sát thương',25,1],
 ['Tĩnh tâm','Tăng 10 điểm % chí mạng',22,0],
 ['Dược sư','Nhận 2 đan và 2 bình',19,1],
 ['Phong hành','Tăng nhịp đánh',2,0],['Túi đá','Thêm 32 đá',34,2],['Suối tiên','Hồi 90 máu người, 80 máu tượng',19,1],['Linh tuyền','Thêm 45 khí',24,2]
 ];
 const relics=[
 ['Tụ Linh Châu','Tăng khí nhận được',2],
 ['Huyền Thiên Thuẫn','Định kỳ chắn sát thương toàn đội',1],
 ['Vạn Hồn Phiên','Thu hồn, đủ 6 hồn phát nổ',0],
 ['Lôi Linh Châu','Sét đánh mục tiêu gần tượng',0],
 ['Sơn Hà Ấn','Trấn áp và làm choáng diện rộng',0],
 ['Ngự Thú Hoàn','Linh thú lao qua kẻ địch',0],
 ['Càn Khôn Đỉnh','Đổi đan, bình vượt 3 thành đá',2],
 ['Thất Bảo Liên Đăng','Hồi máu người và tượng',1]
 ];
 const links=[
 [0,1,'Liệt Hỏa Kiếm','Phi kiếm xuyên và đốt địch',0],
 [0,2,'Khôi Lỗi Kiếm Trận','Kiếm hộ thân xoay quanh mỗi khôi lỗi',1],
 [0,3,'Kiếm Thể Song Tu','Chém cận chiến phát kiếm khí',4],
 [1,2,'Bạo Liệt Khôi Lỗi','Khôi lỗi gục gây nổ và đốt',15],
 [1,3,'Xích Diễm Hộ Thể','Kẻ áp sát chịu lửa',8],
 [2,3,'Đồng Sinh Cộng Tử','Chia 20% sát thương và hồi phục cho nhau',17]
 ];
 const bosses=['Sơn Nhạc Yêu Vương','Cửu Vĩ Yêu Hồ','Thiên Độc Ma Quân','Thượng Cổ Ma Tôn'];
 const mobs=['Thạch yêu','Độc xà','Yêu hồ','Ma tu','Ảnh ma','Trùng yêu','Bạo liệt thú','Thiết giáp ngưu'];
 const unlocks=[
 ['Tĩnh tâm',3,22,'Thêm cơ duyên chí mạng'],['Thiết bích',4,25,'Thêm cơ duyên bảo vệ tượng'],
 ['Ngự thú',6,29,'Thêm vòng triệu hồi vào rương'],['Đan đỉnh',6,30,'Thêm đỉnh luyện đá vào rương'],
 ['Liên đăng',8,31,'Thêm đèn hồi phục vào rương'],['Thanh y',4,23,'Mặc thanh y từ đầu trận'],
 ['Bạch Hổ',10,17,'Linh thú hỗ trợ mỗi 8 giây'],['Vân Du',12,3,'Đạo hữu mới • +10% sát thương, −15% máu'],
 ['Hàn Cốc',6,11,'Địa hình băng làm chậm cả hai phe'],['Luyện ngục',8,9,'Mở độ khó cao • +50% đạo điểm'],
 ['Phong hành',5,2,'Thêm cơ duyên tăng nhịp đánh'],['Vô tận',10,16,'Không giới hạn số đợt'],
 ['Lôi tâm',8,27,'Công pháp • sét sau mỗi 12 lần hạ địch']
 ];
 const defaults={points:0,best:0,wins:0,owned:[],gear:[],priority:0,sound:true,quiet:false,map:0,level:0,endless:false,save:null,record:0};
 const key='linhson.run.7';
 function valid(x){
  return x&&['shield','great','autoSeal','endless','resting','revived'].every(k=>typeof x[k]==='boolean')&&[0,1,2].includes(x.level)&&[0,1].includes(x.map)&&Number.isInteger(x.w)&&x.w>0&&Array.isArray(x.l)&&x.l.length===4&&x.l.every(i=>Number.isInteger(i)&&i>=0&&i<=5)
   &&Array.isArray(x.learn)&&x.learn.length===24&&x.learn.every(i=>Number.isInteger(i)&&i>=0&&i<=5)
   &&['hp','life','money','qi','k','pill','pot','bonus','fraction'].every(n=>Number.isFinite(x[n])&&x[n]>=0)
   &&x.life>0&&x.hp>0&&Array.isArray(x.fates)&&x.fates.every(i=>!!fortunes[i])
   &&Array.isArray(x.gear)&&x.gear.every(i=>!!unlocks[i])&&Array.isArray(x.relics)&&x.relics.length<=3&&x.relics.every(r=>r&&relics[r.id]&&Number.isInteger(r.tier)&&r.tier>=1&&r.tier<=5)
   &&Array.isArray(x.stats)&&x.stats.length===7&&x.stats.every(Number.isFinite)&&Array.isArray(x.chosen)&&x.chosen.every(i=>links[i])
   &&Array.isArray(x.offers)&&x.offers.every(a=>Array.isArray(a)&&a.length===3&&a.every(o=>o&&Number.isInteger(o.id)&&o.id>=0&&(o.kind==='f'?!!fortunes[o.id]:o.kind==='r'&&!!relics[o.id]&&Number.isInteger(o.tier)&&o.tier>=1&&o.tier<=5)))
 }
 let meta=JSON.parse(JSON.stringify(defaults)),available=true;
 try{
  const d=JSON.parse(localStorage.getItem(key));
  if(d?.version===7&&Array.isArray(d.owned)&&Array.isArray(d.gear)){
   for(const k of Object.keys(defaults))if(typeof d[k]===typeof defaults[k]&&(!['number'].includes(typeof d[k])||Number.isFinite(d[k])))meta[k]=d[k];
   meta.owned=d.owned.filter(i=>Number.isInteger(i)&&unlocks[i]);
   meta.gear=d.gear.filter(i=>meta.owned.includes(i));
   if(![0,1,2,3].includes(meta.priority))meta.priority=0;
   if(![0,1,2].includes(meta.level))meta.level=0;
   if(![0,1].includes(meta.map))meta.map=0;
   meta.save=valid(d.save)?d.save:null;
  }
 }catch{available=false}
 function persist(){
  try{localStorage.setItem(key,JSON.stringify({...meta,version:7}));available=true}catch{available=false}
 }
 let audio,last=0;
 function enable(){
  try{if(meta.sound&&typeof AudioContext!=='undefined'){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}}catch{}
 }
 if(typeof document!=='undefined'){
  document.addEventListener?.('pointerdown',enable);
  document.addEventListener?.('keydown',enable);
 }
 const notes={hit:[200,56,.07],cut:[960,96,.12],loot:[1046,1568,.12],buy:[554,1108,.23],rise:[330,1320,.48],boss:[132,38,.85],boom:[90,28,.24],chest:[784,1568,.4],tap:[540,440,.05]};
 function sound(id){
  if(!audio||!meta.sound||audio.state!=='running')return;
  const t=audio.currentTime;
  if(['hit','loot','cut'].includes(id)&&t-last<.095)return;
  last=t;
  const [a,b,d]=notes[id],g=audio.createGain(),o=audio.createOscillator();
  o.type=id==='boss'||id==='boom'?'sawtooth':id==='loot'?'sine':'triangle';
  o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(id==='boss'?.048:.08,t+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.02)
 }
 return {meta,valid,persist,sound,enable,fortunes,relics,links,bosses,mobs,unlocks,get available(){return available}}
})();
