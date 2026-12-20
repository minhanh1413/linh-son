// Persistent progression. No DOM or wall clock inside reward rolls.
function readRoadSave(raw){
 try{
  const data=JSON.parse(raw)
  if(!data||!Array.isArray(data.sets)||!Array.isArray(data.bag)||!Array.isArray(data.ore))return null
  const {s}=cultivate(data),num=n=>Number.isFinite(n)&&n>=0
  const int=n=>num(n)&&Number.isSafeInteger(n)
  const list=(a,max)=>Array.isArray(a)&&a.every(v=>int(v)&&v<=max)
  const counts=(a,n)=>list(a,Number.MAX_SAFE_INTEGER)&&a.length===n
  if(![s.last,s.threshold,s.stage,s.level,s.qi,s.kills,s.xp,s.seq,s.paper,s.ink,s.rare,s.herb,s.inc,s.tickets].every(int)||
   !s.level||s.threshold<1||s.threshold>8||s.stage>5||s.xp>100||![s.rate,s.kpm??0,s.plain,s.usage].every(num)||
   !counts(s.ore,5)||!counts(s.stock,3)||!counts(s.parts,6)||!counts(s.pity,2)||
   !list(s.owned,5)||!list(s.pets,5)||!counts(s.targets,2)||s.targets[0]>3||![4,5].includes(s.targets[1])||
   ![0,1].includes(s.set)||s.sets.length!==2||!s.sets.every(b=>list(b.ids,s.seq)&&list(b.skills,3)&&
    [0,4,5].includes(b.pet)&&[0,1,2].includes(b.spell))||
   !s.bag.every(x=>int(x.id)&&x.id<=s.seq&&int(x.k)&&x.k>=1&&x.k<=9&&int(x.q)&&x.q<=4&&
    num(x.power)&&num(x.cost)&&x.lines&&typeof x.lines==='object'&&Object.keys(x.lines).every(k=>/^[0-4]$/.test(k))&&Object.values(x.lines).every(num))||
   !Array.isArray(s.records)||!s.records.every(r=>num(r.dps)&&typeof r.name==='string'&&!/[<>]/.test(r.name)&&r.damage&&typeof r.damage==='object'&&Object.keys(r.damage).every(k=>!/[<>]/.test(k))&&Object.values(r.damage).every(num)))return null
  const ids=new Set(s.bag.map(x=>x.id))
  if(ids.size!==s.bag.length||s.sets.some(b=>b.ids.some(id=>!ids.has(id))))return null
  return data
 }catch{return null}
}
function cultivate(old={},random=Math.random){
 const presets=()=>({ids:[],skills:[],pet:0,spell:1,relic:false})
 const pool=['Ngự kiếm','Kiếm ảnh','Hỏa quyết','Hộ thể','Cương giáp','Linh cung']
 const traits=['Công','Thu kiếm','Bạo kích','Đánh boss','Tinh anh']
 const s=Object.assign({stage:0,kills:0,qi:0,level:1,inc:0,ore:[0,0,0,0,0],paper:3,herb:0,rare:0,ink:0,stock:[0,10,0],threshold:4,auto:true,xp:0,up:false,tickets:0,owned:[],parts:pool.map(()=>0),pity:[0,0],targets:[0,4],set:0,sets:[presets(),presets()],bag:[],seq:0,pets:[],rate:0,plain:0,usage:0,last:Date.now(),records:[],relic:false},old)
 const pick=n=>Math.floor(random()*n), build=()=>s.sets[s.set],cap=()=>6+s.stage+(s.up?5:0)
 const blades=(b=build())=>s.bag.filter(x=>b.ids.includes(x.id))
 const cost=b=>blades(b).reduce((t,x)=>t+x.cost,0)+b.skills.length+2*!!b.pet+Number(!!b.spell)+2*!!b.relic
 const need=()=>40*s.level*s.level
 function merit(n){s.qi+=n;while(s.qi>=need()){s.qi-=need();s.level++}}
 function rates(l=s.level){
 const a=[80,18,2,0,0],b=[50,35,13,2,0],c=[20,35,30,13,2]
 return a.map((x,i)=>l<5?x+(b[i]-x)*(l-1)/4:b[i]+(c[i]-b[i])*Math.min(1,(l-5)/5))}
 // -1 means no ore. Zero is a real common drop.
 function kill(elite=false,idle=false){
 s.kills++;merit(elite?5:1)
 let q=-1
 const chance=idle ? .008 : elite ? .60 : .12
 if(random()<chance){
  let r=random()*100
  q=rates().findIndex(v=>(r-=v)<0)
  if(q<0)q=4
 }
 // Before the first forge, guarantee one common ore every six kills if behind.
 if(!s.seq&&s.stage===0&&s.kills<=36&&s.kills%6===0&&s.ore[0]<s.kills/6){
  if(q>0)s.ore[0]++
  else q=0
 }
 if(q>=0)s.ore[q]++
 if(s.kills%3===0)s.paper+=s.stage>=2?2:1
 if(s.stage&&s.kills%4===0)s.herb++
 if(s.stage>=4&&s.kills%5===0)s.ink++
 if(s.stage===5&&s.kills%10===0)s.rare++
 if(random()<.08)s.inc++
 if(random()<.025)s.tickets++
 return q}
 function clear(){if(s.stage>=5)return
 s.stage++;s.kills=0;s.kpm=s.plain=s.rate=s.usage=0;s.tickets+=5;merit(100)
 if(s.stage===3&&!s.owned.includes(4))s.owned.push(4)}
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
 function craft(i){if(!i||!s.paper||i===2&&(!s.ink||s.stage<4))return false
 s.paper--;if(i===2)s.ink--;s.stock[i]+=i===1?10:15;return true}
 function spend(n=1){
 const i=build().spell;if(!i)return 0
 while(s.auto&&s.stock[i]<n&&craft(i)){}
 const used=Math.min(n,s.stock[i]);s.stock[i]-=used;return used}
 function offline(now){
 const minutes=Math.max(0,Math.min(480,(now-s.last)/60000));s.last=now
 if(minutes<1||!s.rate)return 0
  const speed=Math.min(300,s.kpm??s.rate)
  if(!(speed>0)||minutes*speed<1)return 0
  const want=Math.floor(Math.min(40,s.usage)*minutes)
  const i=build().spell,available=i?s.stock[i]+(s.auto?(i===1?10*s.paper:15*Math.min(s.paper,s.stage>=4?s.ink:0)):0):0
  const ratio=want?Math.min(1,available/want):1
  const n=Math.floor(minutes*(speed*ratio+Math.min(s.plain,speed)*(1-ratio)))
  if(!n)return 0
  if(want)spend(Math.min(available,want))
 for(let i=0;i<n;i++)kill(false,true)
 return n}
 // Relative loadout rating, independent of remaining consumables and enemy mix.
 function rating(b=build()){
  const has=i=>b.skills.includes(i),gear=blades(b)
  let value=32/.83
  for(const x of gear){
   const [atk,recall,crit,boss,elite]=traits.map((_,i)=>x.lines[i]||0)
   value+=x.power*(1+atk/100)*(1+.007*crit)*(1+(boss+elite)/200)*(has(0)?1.12:1)/
    ((1.35-recall/100)*(has(1)?.85:1))
  }
  if(b.relic||gear.some(x=>x.k===9))value+=380/5
  if(b.spell)value+=(b.spell===2?240:95)/1.6*(has(2)?1.4:1)
  if(b.pet)value+=(b.pet===4?35:92)/.92
  return Math.round(10*value*(1+s.xp/200)*(has(3)?1.2:1)*(b.pet===4?1.55:1))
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
 return {s,build,cap,blades,cost,need,merit,rates,kill,clear,forge,roll,craft,spend,offline,pool,traits,rating,salvage,recycleNew}
}
