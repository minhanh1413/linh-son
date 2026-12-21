const window=globalThis
load('js/crafting.js')
load('js/equipment.js')
load('js/path.js')
const C=LinhCraft
function check(ok,label){if(!ok)throw Error(label)}
function fresh(){
 const p={lv:29,chapter:8,gold:10000,ore:500,active:[],queue:[],herbs:Array(12).fill(0)}
 Armory.init(p);C.init(p);p.equipmentV1.forest=1
 return p
}
const p=fresh(),g={id:5,end:600000}
for(let i=0;i<C.minutes.length;i++){
 const t=C.minutes[i]*60000
 check(C.age(g,t-1)===(C.years[i-1]||0)&&C.age(g,t)===C.years[i],'age boundary '+i)
}
const old={herbs:[5,...Array(11).fill(0)],books:[1,1,0,0,0,0],pills:[3,0,1,0,0,2],pages:[0,0,3,0,0,0],queue:[{id:5,n:2,end:10}],equipmentV1:{m:Array(12).fill(0)}}
C.init(old);C.init(old);C.settle(old,10);C.settle(old,10)
check(old.pills.length===9&&old.pills[5]===4&&old.pages[2]===3&&C.plain(old,0)===5,'old inventory and queue')
for(let i=0;i<C.names.length;i++){
 const player=fresh()
 player.pages[i]=C.pages[i]
 if(i)check(C.learn(player,i)&&!C.learn(player,i),'learn once')
 for(const [h,n,y=10] of C.plants[i])C.add(player,h,y,n)
 if(C.cores[i]){
  const [id,n]=C.cores[i],before=JSON.stringify(player)
  check(!C.brew(player,i,0)&&before===JSON.stringify(player),'missing core')
  player.equipmentV1.m[id]=n
 }
 check(C.batches(player,i)===1&&C.brew(player,i,0)&&!C.batches(player,i),'recipe '+i)
 C.settle(player,player.queue[0].end)
 check(player.pills[i]>0&&player.herbs.every(n=>!n),'settle '+i)
}
C.add(p,0,10,12);C.add(p,2,10,8)
for(let i=0;i<3;i++)check(C.brew(p,0,0)&&p.queue[i].end===(i+1)*120000,'serial queue')
const before=JSON.stringify(p)
check(!C.brew(p,0,0)&&before===JSON.stringify(p),'full kiln')
C.add(p,6,1000,12);C.add(p,6,50,1)
check(!C.take(p,[[6,2]],true)&&!C.take(p,[[6,2,50]]),'protect old plants')
check(C.take(p,[[6,1,50]])&&C.count(p,6,1000)===12,'youngest first')
for(let i=1;i<=11;i++){
 const x=fresh(),fees=Armory.recipe(i,2,3).fees
 x.equipmentV1.m.fill(200)
 const rows=Armory.botanical(i,fees)
 const original=JSON.stringify(x)
 let refused=false
 try{Armory.change(x,'craft',i,2,3)}catch{refused=true}
 check(refused&&original===JSON.stringify(x),'reject missing plant '+i)
 for(const [h,n,y=10] of rows)C.add(x,h,y,n)
 Armory.change(x,'craft',i,2,3)
 check(x.herbs.every(n=>!n)&&C.count(x,6,50)===0,'relic '+i)
}
const P=cultivate({stage:4,paper:2,ink:1,cinnabar:1})
check(!P.craft(2)&&P.s.paper===2&&P.s.ink===1,'no partial debit')
P.s.cinnabar=2
check(P.craft(2)&&P.s.stock[2]===10&&!P.s.paper&&!P.s.ink&&!P.s.cinnabar,'charm cost')
print('Crafting OK')
