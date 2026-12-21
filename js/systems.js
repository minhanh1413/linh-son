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
 const bank=new Map(),playing=new Set(),played={}
 let offline
 function preloadSample(name){
  if(bank.has(name))return Promise.resolve()
  offline??=new OfflineAudioContext(1,1,44100)
  const bytes=Uint8Array.from(atob(window.spritePilot[name]),ch=>ch.charCodeAt(0))
  return new Promise((resolve,reject)=>offline.decodeAudioData(bytes.buffer,buffer=>{
   bank.set(name,buffer)
   resolve()
  },reject))
 }
 function prepare(){
  if(!audio||typeof window==='undefined'||!window.spritePilot||bank.size)return
  for(const [name,encoded] of Object.entries(window.spritePilot)){
   const bytes=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0))
   audio.decodeAudioData(bytes.buffer,buffer=>bank.set(name,buffer),()=>{})
  }
  bank.set('_loaded',true)
 }
 function sample(id,t){
  const buffer=bank.get(id)
  if(!buffer)return false
  const delay={cast:.72,steel:.18,fall:.32,pickup:.3,hurt:.45,thunder:.65,impact:.18}[id]||.12
  if(t-(played[id]??-5)<delay)return true
  played[id]=t
  if(playing.size>=10)playing.values().next().value.stop()
  const src=audio.createBufferSource(),volume=audio.createGain()
  src.buffer=buffer
  volume.gain.value={tap:.09,cast:.085,swing:.15,steel:.14,hit:.14,impact:.13,fall:.095,pickup:.105,paw:.17,flame:.19,thunder:.22,land:.1}[id]||.26
  src.connect(volume);volume.connect(audio.destination)
  playing.add(src);src.onended=()=>playing.delete(src);src.start(t)
  return true
 }
 function silence(){for(const src of playing)src.stop();playing.clear()}
 if(typeof document!=='undefined')document.addEventListener?.('visibilitychange',()=>{if(document.hidden)silence()})
 function enable(){
  try{if(meta.sound&&typeof AudioContext!=='undefined'){audio??=new AudioContext();if(audio.state==='suspended')audio.resume();prepare()}}catch{}
 }
 if(typeof document!=='undefined'){
  document.addEventListener?.('pointerdown',enable);
  document.addEventListener?.('keydown',enable);
 }
 const notes={hit:[200,56,.07],cut:[960,96,.12],loot:[1046,1568,.12],buy:[554,1108,.23],rise:[330,1320,.48],boss:[132,38,.85],boom:[90,28,.24],chest:[784,1568,.4],tap:[540,440,.05]};
 // Each layer is [start Hz, end Hz, duration, gain, delay, noise bandwidth Q].
 const cues={
  cast:[[640,190,.16,.024,0,1.4]],swing:[[2900,430,.19,.043,0,1]],
  impact:[[137,43,.13,.065],[950,170,.08,.06,0,.6]],
  steel:[[2100,920,.07,.036,0,.9],[1420,1380,.17,.018],[2210,2160,.11,.012]],
  paw:[[163,48,.22,.08],[770,145,.14,.064,0,.9]],
  hurt:[[100,32,.23,.065],[620,90,.15,.07,0,1]],
  fall:[[590,102,.26,.05,0,.8]],pickup:[[988,1110,.09,.026],[1480,1480,.16,.022,.05]],
  flame:[[480,1900,.15,.064,0,.6],[1400,94,.42,.09,.09,.7],[115,36,.3,.05,.09]],
  forge:[[159,48,.2,.09],[4100,940,.15,.1,0,.55],[970,953,.42,.042],[1580,1576,.51,.04,.28],[2360,2350,.62,.026,.29]],
  paper:[[3600,640,.17,.072,0,.7],[880,1320,.26,.028,.1]],
  brew:[[320,550,.15,.041],[440,820,.16,.04,.12],[880,1318,.3,.03,.26]],
  assemble:[[470,130,.12,.09,0,.9],[860,120,.16,.09,.16,1],[184,47,.31,.08,.31]],
  break:[[2700,350,.32,.094,0,.5],[1900,1180,.18,.025,.09]],
  bell:[[523,523,1.1,.045],[1049,1049,.85,.024],[1582,1582,.45,.018]],
  summon:[262,392,523,784,1047].map((v,i)=>[v,v,.49,.034,i*.09])
 }
 const recent={}
 let noise
 function playCue(id,t){
  if(t-(recent[id]??-2)<(id==='hurt'?.5:.11))return
  recent[id]=t
  for(const [a,b,d,vol,delay=0,q] of cues[id]){
   const start=t+delay,g=audio.createGain()
   const src=q?audio.createBufferSource():audio.createOscillator()
   let tone=src
   if(q){
    if(!noise){
     noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
     const data=noise.getChannelData(0)
     for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1
    }
    src.buffer=noise;tone=audio.createBiquadFilter();tone.type='bandpass';tone.Q.value=q;src.connect(tone)
   }
   tone.frequency.setValueAtTime(a,start);tone.frequency.exponentialRampToValueAtTime(b,start+d)
   g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(vol,start+.006)
   g.gain.exponentialRampToValueAtTime(.0001,start+d)
   tone.connect(g);g.connect(audio.destination);src.start(start);src.stop(start+d+.01)
  }
 }
 function sound(id){
  if(!audio||!meta.sound||audio.state!=='running')return;
  const t=audio.currentTime;
  if(sample(id,t))return
  id=({open:"tap",close:"tap",equip:"steel",bowshot:"swing",victory:"chest",defeat:"boom",dash:"swing",land:"impact"})[id]||id
  if(cues[id])return playCue(id,t)
  if(id==='thunder'){
   // A sharp transient followed by a rolling low-frequency tail.
   if(t-(audio.lastThunder??-1)<.075)return
   audio.lastThunder=t
   const rate=audio.sampleRate,buf=audio.createBuffer(1,Math.floor(rate*1.18),rate)
   const data=buf.getChannelData(0)
   let bass=0
   for(let i=0;i<data.length;i++){
    const u=i/rate,noise=Math.random()*2-1
    bass+=.026*(noise-bass)
    data[i]=(.28*noise*Math.exp(-u*53)+1.45*bass*Math.exp(-u*3)+.11*Math.sin(2*Math.PI*(46*u+5*(1-Math.exp(-u*12))))*Math.exp(-u*6))*Math.min(1,u*1800,(1.18-u)*40)
   }
   const source=audio.createBufferSource()
   source.buffer=buf;source.connect(audio.destination);source.start();return
  }
  if(['hit','loot','cut'].includes(id)&&t-last<.095)return;
  last=t;
  const [a,b,d]=notes[id],g=audio.createGain(),o=audio.createOscillator();
  o.type=id==='boss'||id==='boom'?'sawtooth':id==='loot'?'sine':'triangle';
  o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(id==='boss'?.048:.08,t+.008);
  g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.02)
 }
 return {meta,valid,persist,sound,silence,enable,preloadSample,fortunes,relics,links,bosses,mobs,unlocks,get available(){return available}}
})();
