// Pure combat math shared by Road, Vấn Đạo and the training target.
const RoadCore=(()=>{
 const names=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const health=[
  [100,110,120,130,140,150,160,170,180,195,210,230,250],
  [350,450,600,750],[1100,1450,1900,2400],
  [10000,16000,25600],[100000,160000,256000]]
 const ranks=health.map((row,realm)=>row.map((hp,tier)=>Object.freeze({
  realm,tier,hp,atk:Math.round(hp*.3),def:Math.round(hp*.1),regen:hp/100,
  crit:5,critDamage:1.7,speed:1,spirit:[6,12,24,48,96][realm],
  name:names[realm]+' '+(realm?['sơ kỳ','trung kỳ','hậu kỳ','đại viên mãn'][tier]:'tầng '+(tier+1))
 })))
 function hero(s){
  const realm=Math.max(+!!s.up,s.coreRealm||0),row=ranks[realm]
  const tier=realm?Math.floor(s.xp*row.length/100):Math.floor(s.xp*12/100)
  return row[Math.min(row.length-1,Math.max(tier,s.coreTier||0))]
 }
 function suppression(from,to){
  const d=Math.max(2,to)-Math.max(2,from)
  return d>0?.4**d:1.25**(-d)
 }
 function damage(attacker,target,raw,modifier=1,extraDef=0){
  return raw*attacker.atk/(attacker.atk+Math.max(0,target.def+extraDef))*
   suppression(attacker.realm,target.realm)*modifier
 }
 function strike(a,coefficient,bonus=0,rng=Math.random){
  const critical=rng()*100<Math.min(75,a.crit+bonus)
  return {critical,raw:a.atk*coefficient*(critical?a.critDamage:1)}
 }
 function enemy(map,elite,rare){
  const base=ranks[0][[0,2,4,6,9,12][map-1]]
  return {realm:0,hp:Math.round(base.hp*(rare?4:elite?2:.5)),
   atk:base.atk*(rare?.8:elite?.6:.3),def:base.def*(rare?1:elite?.8:.3)}
 }
 function boss(n){
  const group=Math.floor((n-1)/10),i=(n-1)%10,r=Math.min(4,group<3?group:group<6?3:4)
  const row=ranks[r],base=row[r<3?Math.floor(i*(row.length-1)/9):group>=8?2:(group-3)%3]
  const step=n>90?n-81:i
  const endurance=[30,122,139,269,269.5,269.5,400][Math.min(group,6)]
  return {realm:r,name:base.name,hp:Math.round(base.hp*(endurance+step)),def:base.def*(1+step*.035),atk:base.atk*(1+step*.035)*(r?2.5:1)}
 }
 function number(n){
  for(const [scale,suffix] of [[1e9,'B'],[1e6,'M'],[1e3,'K']])if(n>=scale)return Math.floor(n*10/scale)/10+suffix
  return String(Math.ceil(n))
 }
 return {hero,ranks,suppression,damage,strike,enemy,boss,number}
})()

// Persistent progression. No DOM or wall clock inside reward rolls.
function readRoadSave(raw){
 try{
  const data=JSON.parse(raw)
  if(!data||!Array.isArray(data.sets)||!Array.isArray(data.bag)||!Array.isArray(data.ore))return null
  if(data.version===8&&['stage','mapId','highestMap','last','lastSettledAt','bossCleared','rewardClaimed','bossBest','history','farmStats','starter'].some(k=>data[k]==null))return null
  const {s}=cultivate(data),num=n=>Number.isFinite(n)&&n>=0
  const int=n=>num(n)&&Number.isSafeInteger(n)
  const list=(a,max)=>Array.isArray(a)&&a.every(v=>int(v)&&v<=max)
  const counts=(a,n)=>list(a,Number.MAX_SAFE_INTEGER)&&a.length===n
  const valid=r=>r&&int(r.floor)&&r.floor>=1&&num(r.time)&&num(r.hp)&&r.hp<=100&&typeof r.win==='boolean'&&typeof r.signature==='string'
  if((s.coreRealm!=null&&(!int(s.coreRealm)||s.coreRealm>4))||(s.coreTier!=null&&(!int(s.coreTier)||s.coreTier>=RoadCore.ranks[Math.max(+!!s.up,s.coreRealm||0)].length))||s.version!==8||!int(s.mapId)||!s.mapId||s.mapId>s.highestMap||s.highestMap!==s.stage+1||
   !int(s.bossCleared)||s.rewardClaimed!==s.bossCleared||!int(s.lastSettledAt)||!int(s.starter)||![s.fraction??0,s.charmFraction??0].every(v=>num(v)&&v<1)||
   !s.bossBest||typeof s.bossBest!=='object'||Array.isArray(s.bossBest)||!Object.values(s.bossBest).every(valid)||
   !Array.isArray(s.history)||!s.history.every(valid)||!s.farmStats||typeof s.farmStats!=='object'||Array.isArray(s.farmStats)||
   !Object.values(s.farmStats).every(v=>v&&counts(v.ore,5)&&[v.herb,v.rare,v.used].every(int)) )return null
  if(![s.last,s.threshold,s.stage,s.level,s.qi,s.kills,s.xp,s.seq,s.paper,s.ink,s.rare,s.herb,s.inc,s.tickets].every(int)||
   !s.level||s.threshold<1||s.threshold>8||s.stage>5||s.xp>100||![s.rate,s.kpm??0,s.plain,s.usage].every(num)||
   !counts(s.ore,5)||!counts(s.stock,3)||!counts(s.parts,6)||!counts(s.pity,2)||
   !list(s.owned,5)||!list(s.pets,8)||s.pets.some(i=>i<4)||new Set(s.pets).size!==s.pets.length||
   !Array.isArray(s.puppet)||s.puppet.length!==5||!s.puppet.every(d=>int(d.lv)&&d.lv>=1&&d.lv<=10&&int(d.hp)&&d.hp<=100&&int(d.parts)&&[0,1].includes(d.plan))||!counts(s.targets,2)||s.targets[0]>3||![4,5].includes(s.targets[1])||
   ![0,1].includes(s.set)||s.sets.length!==2||!s.sets.every(b=>list(b.ids,s.seq)&&list(b.skills,3)&&
    (!b.pet?b.pet===0:s.pets.includes(b.pet)&&s.puppet[[6,4,5,7,8].indexOf(b.pet)].hp>0)&&[0,1,2].includes(b.spell))||
   !s.bag.every(x=>int(x.id)&&x.id<=s.seq&&int(x.k)&&x.k>=1&&x.k<=9&&int(x.q)&&x.q<=4&&
    num(x.power)&&num(x.cost)&&x.lines&&typeof x.lines==='object'&&Object.keys(x.lines).every(k=>/^[0-4]$/.test(k))&&Object.values(x.lines).every(num))||
   !Array.isArray(s.records)||!s.records.every(r=>num(r.dps)&&typeof r.name==='string'&&!/[<>]/.test(r.name)&&r.damage&&typeof r.damage==='object'&&Object.keys(r.damage).every(k=>!/[<>]/.test(k))&&Object.values(r.damage).every(num)))return null
  const ids=new Set(s.bag.map(x=>x.id))
  if(ids.size!==s.bag.length||s.sets.some(b=>b.ids.some(id=>!ids.has(id))))return null
  return data
 }catch{return null}
}
function cultivate(old={},random=Math.random,onGather,credit,gearRandom){
 const presets=()=>({ids:[],skills:[],pet:0,spell:1,relic:false})
 const pool=['Ngự kiếm','Kiếm ảnh','Hỏa quyết','Hộ thể','Cương giáp','Linh cung']
 const traits=['Công','Thu kiếm','Bạo kích','Đánh boss','Tinh anh']
 const s=Object.assign({stage:0,kills:0,qi:0,level:1,inc:0,ore:[0,0,0,0,0],paper:3,herb:0,rare:0,ink:0,stock:[0,10,0],threshold:4,auto:true,xp:0,up:false,tickets:0,owned:[],parts:pool.map(()=>0),pity:[0,0],targets:[0,4],set:0,sets:[presets(),presets()],bag:[],seq:0,pets:[],rate:0,plain:0,usage:0,last:Date.now(),records:[],relic:false},old)
 s.cinnabar=Number.isSafeInteger(s.cinnabar)&&s.cinnabar>=0?s.cinnabar:3
 s.reserve=[0,20,50,100].includes(s.reserve)?s.reserve:20
 const maps=[
 ['Thanh Trúc Lâm','Giấy · chu sa · khoáng Phàm',12,[90,10,0,0,0],0],
 ['Hắc Thiết Sơn','Khoáng rèn kiếm',16,[78,20,2,0,0],0],
 ['Yêu Thú Cốc','Linh kiện',20,[64,27,8,1,0],0],
 ['Bách Thảo Viên','Linh thảo',24,[52,31,14,3,0],.005],
 ['Hỏa Vân Động','Mực · khoáng',30,[42,33,18,6,1],.01],
 ['Trúc Cơ Bí Cảnh','Dược liệu',0,[32,34,22,10,2],.02]]
 // One rotation, shared by the map, combat, report and save progression.
 const bosses=[
  ['Sơn Nhạc','Chấn Địa','Giậm đất hai nhịp · hộ thể giảm chấn',.86,0,'quake',7],
  ['Thiết Nham','Thiết Bích','Tăng 80 giáp trong 3s · đòn mạnh phá giáp',1.6,0,'armor',9],
  ['Cuồng Phong','Tam Liên Trảo','Ba lần vồ cách nhau 0,45s · dùng khôi chắn',2.5,2,'claw',7],
  ['Xích Diệm','Hỏa Vũ','Bắn ba hỏa cầu · kháng 45% sát thương phù',3.4,0,'fire',8],
  ['Cự Linh','Thú Triều','Gọi hai linh thú lao tới · phù phá từng bóng',4.5,0,'summon',8],
  ['Thanh Mộc','Hồi Xuân','Hồi 6% trong 3 nhịp · hỏa phù ngắt hồi',5.4,1,'heal',8],
  ['Kim Cang','Bát Môn','Khiên giảm 60% trong 8 đòn · ưu tiên nhiều kiếm',6.6,0,'shield',10],
  ['Lôi Quân','Thiên Phạt','Sét đánh xa xuyên nửa chắn · dùng hộ thể',7,2,'bolt',9],
  ['Huyền Ảnh','Ảnh Sát','Ẩn thân giảm 25% sát thương · suy yếu 3s sau đâm',9,2,'shadow',8],
  ['Ma Tôn','Ma Kiếp','Phóng ma nhận · dưới 50% máu tăng tốc và gọi ma ảnh',10.2,3,'demon',8]
 ]
 function tower(n){
  const index=(n-1)%10,round=Math.floor((n-1)/10)
  const [name,skill,hint,scale,lord,kind,period]=bosses[index]
  const stats=RoadCore.boss(n)
  return {index,round,name,skill,hint,lord,kind,period,stats,max:stats.hp,
   armor:stats.def,power:stats.atk/30,attack:6}
 }
 if(s.version==null){
  const cleared=Math.ceil(s.stage/2)
  if(s.up)s.stage=5
  Object.assign(s,{version:8,mapId:s.stage+1,highestMap:s.stage+1,bossCleared:cleared,
   rewardClaimed:cleared,bossBest:{},farmStats:{},lastSettledAt:s.last,history:[],starter:s.seq?36:Math.min(36,s.kills)})
 }
 function selectMap(id){
  if(!Number.isInteger(id)||id<1||id>s.highestMap)return false
  s.mapId=id;s.kpm=s.rate=s.usage=s.plain=s.fraction=s.charmFraction=0
  return true
 }
 function unlock(id,n,elite){
  if(id!==s.highestMap||id!==s.mapId||id>=6||!(n>=maps[id-1][2])||(id>=3&&!elite))return false
  s.stage=id;s.highestMap=id+1
  return selectMap(id+1)
 }
 const duelReward={tickets:5,inc:3,qi:100}
 function record(r){
  if(r.floor>s.bossCleared+1||!Number.isSafeInteger(r.floor)||r.floor<1)return
  const prev=s.bossBest[r.floor]
  if(!prev||r.hp<prev.hp||r.hp===prev.hp&&r.time<prev.time)s.bossBest[r.floor]=r
  s.history.unshift(r);s.history.length=Math.min(30,s.history.length)
  if(r.win&&r.floor>s.rewardClaimed){
   s.rewardClaimed=s.bossCleared=r.floor;s.tickets+=duelReward.tickets;s.inc+=duelReward.inc;merit(duelReward.qi);personal?.loot("first");return true
  }
  if(r.win)personal?.loot("repeat")
  return false
 }
 // id, name, combat sprite, component, base road damage, ore, components
 const models=[
  [6,'Mộc Tích',5,'Mộc tâm',24,3,1],
  [4,'Cương Giáp',7,'Giáp thiết',35,8,2],
  [5,'Linh Cung',6,'Dây giao',92,5,3],
  [7,'U Ảnh',6,'Tinh kính',135,3,4],
  [8,'Kim Hổ',8,'Hổ phách',165,2,5]
 ].map(([id,name,kind,part,base,ore,need],tier)=>({id,name,kind,part,base,ore,need,tier,color:['Bạc','Lục','Lam','Tím','Cam'][tier],block:[20,55,0,0,65][tier]}))
 const unit=id=>models.find(m=>m.id===id)
 if(s.puppet===undefined){
  s.puppet=models.map(({id})=>({plan:+(!s.pets.includes(id)&&(s.owned.includes(id)||(s.parts[id]||0)>=30)),parts:(s.parts[id]||0)%30,lv:1,hp:100}))
 }
 function petStats(id){
  const m=unit(id)
  if(!m)return null
  const data=s.puppet[m.tier],scale=1+(data.lv-1)*.12
  return {...m,...data,atk:Math.round(m.base*scale),scale:scale*(id===7?1.5:1),repair:Math.ceil((100-data.hp)/20)}
 }
 function drawPlans(n){
  if(![1,10].includes(n)||s.tickets<n)return []
  s.tickets-=n
  return Array.from({length:n},()=>{
   const r=random()*100,tier=++s.pity[1]>=50||r>=99?4:r<50?0:r<80?1:r<95?2:3
   if(tier===4)s.pity[1]=0
   const m=models[tier],d=s.puppet[tier],dup=!!d.plan||s.pets.includes(m.id)
   if(dup)d.parts+=2
   else d.plan=1
   return {...m,dup}
  })
 }
 function maintain(id,op){
  const m=unit(id)
  if(!m)return false
  const k=m.tier,d=s.puppet[k]
  if(op==='forge'){
   if(s.pets.includes(id)||!d.plan||d.parts<m.need||s.ore[k]<m.ore)return false
   d.plan=0;d.parts-=m.need;s.ore[k]-=m.ore;s.pets.push(id)
  }else if(!s.pets.includes(id))return false
  else if(op==='fix'){
   const n=petStats(id).repair
   if(!n||s.ore[0]<n)return false
   s.ore[0]-=n;d.hp=100
  }else if(op==='level'){
   if(d.lv>=10||d.parts<1||s.ore[k]<d.lv)return false
   d.parts--;s.ore[k]-=d.lv++
  }else return false
  return true
 }
 function wear(n,b=build()){
  const id=b.pet
  if(!id)return
  const d=s.puppet[unit(id).tier]
  d.hp=Math.max(0,d.hp-n)
  if(!d.hp)for(const b of s.sets)if(b.pet===id)b.pet=0
 }
 const personal=typeof PersonalGear==='undefined'?null:PersonalGear.attach(s,credit,gearRandom)
 const pick=n=>Math.floor(random()*n), build=()=>s.sets[s.set],stats=()=>personal?personal.stats(RoadCore.hero(s)):RoadCore.hero(s),cap=()=>stats().spirit
 const blades=(b=build())=>s.bag.filter(x=>b.ids.includes(x.id))
 const cost=b=>blades(b).reduce((t,x)=>t+x.cost,0)+b.skills.length+2*!!b.pet+Number(!!b.spell)+2*!!b.relic
 function fitSets(){
  let changed=false
  for(const b of s.sets)while(cost(b)>cap()){
   changed=true
   if(b.ids.length>1)b.ids.pop()
   else if(b.relic)b.relic=false
   else if(b.skills.length)b.skills.pop()
   else if(b.pet)b.pet=0
   else if(b.spell)b.spell=0
   else b.ids.pop()
  }
  return changed
 }
 const need=()=>40*s.level*s.level
 function merit(n){s.qi+=n;while(s.qi>=need()){s.qi-=need();s.level++}}
 function rates(l=s.level,id=s.mapId){
  const weights=maps[id-1][3].map((w,i)=>w*(1+.025*Math.min(19,l-1))**i)
  const sum=weights.reduce((a,b)=>a+b)
  return weights.map(w=>100*w/sum)
 }
 // -1 means no ore. Zero is a real common drop.
 function kill(elite=false,idle=false,rare=false){
 s.kills++;s.starter=Math.min(37,s.starter+1)
 const id=s.mapId
 if(s.kills%10===0){
  s.puppet[(s.kills/10-1)%5].parts++
  wear(1)
  if(id===3&&random()<.25)s.puppet[pick(5)].parts++
 }
 merit(elite?5:1)
 let q=-1
 const chance=(idle ? .008 : elite ? .60 : .12)*([2,5].includes(id)?1.25:1)
 if(random()<chance){
  let r=random()*100
  q=rates().findIndex(v=>(r-=v)<0)
  if(q<0)q=maps[id-1][3].findLastIndex(w=>w>0)
 }
 // Before the first forge, guarantee one common ore every six kills if behind.
 if(!s.seq&&s.starter<=36&&s.starter%6===0&&s.ore[0]<s.starter/6){
  if(q>0)s.ore[0]++
  else q=0
 }
 if(q>=0)s.ore[q]++
 if(s.kills%3===0)s.cinnabar++
 if(onGather&&(elite||s.kills%8===0))onGather(id,elite,s.kills)
 if(s.kills%3===0)s.paper+=1+Number(id===1&&random()<.25)
 if(id>=2&&s.kills%4===0)s.herb+=1+Number(id===4&&random()<.25)
 if(id>=5&&s.kills%5===0)s.ink+=1+Number(id===5&&random()<.25)
 if(random()<maps[id-1][4])s.rare++
 if(random()<.08)s.inc++
 if(random()<.025)s.tickets++
 personal?.loot(rare?'boss':elite?'elite':'normal')
 return q}
 function forge(q,k){
 let n=k===3?12:6
 if(s.ore[q]<n||k===3&&s.stage<3||s.bag.length>=120)return
 const weights=[30,25,20,15,10],lines={}
 for(let j=0;j<=Math.floor(q/2);j++){
 let r=random()*weights.reduce((a,b)=>a+b),i=weights.findIndex(v=>(r-=v)<0)
 weights[i]=0
 const f=random(),tier=f<.75?0:f<.97?1:2
 const range=[[[3,6],[7,10],[11,15]],[[3,5],[6,9],[10,12]],[[1,3],[4,6],[7,9]],[[5,9],[10,16],[17,24]],[[6,10],[11,18],[19,26]]][i][tier]
 lines[i]=range[0]+pick(range[1]-range[0]+1)}
 s.ore[q]-=n
 const x={id:++s.seq,k,q,cost:k===3?3:2,power:(k===3?150:86)+q*18,lines}
 s.bag.unshift(x);return x}
 function roll(h){
 let i=s.targets[h];if(!s.tickets||s.owned.includes(i))return
 s.tickets--
 if(++s.pity[h]>=50||random()<.01){s.pity[h]=0;s.owned.push(i);return pool[i]+' · trọn bộ'}
 const f=random(),n=f<.6?1:f<.85?3:f<.97?5:10
 s.parts[i]+=n
 if(s.parts[i]>=30){s.parts[i]-=30;s.owned.push(i);return pool[i]+' · ghép đủ'}
 return pool[i]+' +'+n}
 function availableBatches(i){
  if(i===1)return Math.min(s.paper,s.cinnabar)
  if(i===2&&s.stage>=4)return Math.min(Math.floor(s.paper/2),s.ink,Math.floor(s.cinnabar/2))
  return 0
 }
 function craft(i){
  if(!availableBatches(i))return false
  s.paper-=i;s.cinnabar-=i;if(i===2)s.ink--
  s.stock[i]+=10;return true
 }
 function spend(n=1,b=build()){
  const i=b.spell;if(!i||n<=0)return 0
  const used=Math.min(n,s.stock[i]+(s.auto?10*availableBatches(i):0))
  if(s.auto){
   const batches=Math.min(availableBatches(i),Math.max(0,Math.ceil((used+s.reserve-s.stock[i])/10)))
   s.paper-=batches*i;s.cinnabar-=batches*i;if(i===2)s.ink-=batches
   s.stock[i]+=10*batches
  }
  s.stock[i]-=used;return used
 }
 function offline(now){
 const from=Math.max(s.last,s.lastSettledAt)
 if(now<=from)return 0
 const minutes=Math.min(480,(now-from)/60000)
 s.last=s.lastSettledAt=now
  const base=[12,9,7,5,4,3][s.mapId-1],speed=Math.min(300,(s.kpm??s.rate)||base)
  const demand=(s.charmFraction||0)+(s.kpm?Math.min(40,s.usage):0)*minutes
  const want=Math.floor(demand)
  s.charmFraction=demand-want
  const i=build().spell,available=i?s.stock[i]+(s.auto?(10*availableBatches(i)):0):0
  const ratio=want?Math.min(1,available/want):1
  const amount=(s.fraction||0)+minutes*(speed*ratio+Math.min(s.plain||base,speed)*(1-ratio))
  const n=Math.floor(amount)
  s.fraction=amount-n
  if(want)spend(Math.min(available,want))
 for(let i=0;i<n;i++)kill(false,true)
 return n}
 // Relative loadout rating, independent of remaining consumables and enemy mix.
 function rating(b=build()){
  const has=i=>b.skills.includes(i),gear=blades(b)
  let value=30/.83
  for(const x of gear){
   const [atk,recall,crit,boss,elite]=traits.map((_,i)=>x.lines[i]||0)
   value+=.3*x.power*(1+atk/100)*(1+.007*crit)*(1+(boss+elite)/200)*(has(0)?1.12:1)/
    ((1.35-recall/100)*(has(1)?.85:1))
  }
  if(b.relic||gear.some(x=>x.k===9))value+=360/5
  if(b.spell)value+=(b.spell===2?240:90)/1.6*(has(2)?1.4:1)
  if(b.pet)value+=petStats(b.pet).atk/.92
  return Math.round(10*value*stats().atk/30*1.035*(has(3)?1.2:1)*(1+(petStats(b.pet)?.block||0)/100))
 }
 function salvage(x){
  if(!x||x.lock||!s.bag.includes(x)||s.sets.some(b=>b.ids.includes(x.id)))return 0
  const refund=x.k===3?4:2
  s.ore[x.q]+=refund;s.bag.splice(s.bag.indexOf(x),1)
  return refund
 }
 function recycleNew(x){
  if(s.recycle!==true||x.q!==0||x!==s.bag[0]||x.id!==s.seq)return 0
  // Never sacrifice an extra usable slot, even on the inactive preset.
  const inferior=s.sets.every(b=>{
   const worn=blades(b)
   if(cost(b)+x.cost<=cap()||!worn.some(y=>y.k===x.k))return false
   return worn.every(y=>{
    const swap={...b,ids:b.ids.map(id=>id===y.id?x.id:id)}
    return cost(swap)>cap()||rating(swap)<rating(b)
   })
  })
  return inferior?salvage(x):0
 }
 return {s,personal,stats,fitSets,models,petStats,drawPlans,maintain,wear,build,cap,blades,cost,need,merit,rates,kill,maps,bosses,tower,duelReward,selectMap,unlock,record,forge,roll,availableBatches,craft,spend,offline,pool,traits,rating,salvage,recycleNew}
}
