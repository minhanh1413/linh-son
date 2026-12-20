// Persistent progression. No DOM or wall clock inside reward rolls.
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
 function kill(elite=false){
 s.kills++;merit(elite?5:1)
 let r=random()*100,q=rates().findIndex(v=>(r-=v)<0);if(q<0)q=4
 s.ore[q]++
 if(s.kills%3===0)s.paper+=s.stage>=2?2:1
 if(s.stage&&s.kills%4===0)s.herb++
 if(s.stage>=4&&s.kills%5===0)s.ink++
 if(s.stage===5&&s.kills%10===0)s.rare++
 if(random()<.08)s.inc++
 if(random()<.025)s.tickets++
 return q}
 function clear(){if(s.stage>=5)return
 s.stage++;s.kills=0;s.kpm=0;s.plain=0;s.tickets+=5;merit(100)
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
 const want=Math.floor(s.usage*minutes),ratio=want?spend(want)/want:1
 const n=Math.floor(minutes*((s.kpm??s.rate)*ratio+Math.min(s.plain,s.rate)*(1-ratio)))
 for(let i=0;i<n;i++)kill()
 return n}
 return {s,build,cap,blades,cost,need,merit,rates,kill,clear,forge,roll,craft,spend,offline,pool,traits}
}
