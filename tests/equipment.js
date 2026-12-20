const window=globalThis
load('js/equipment.js')
function check(x,msg){if(!x)throw Error(msg)}
function freshPlayer(){const p={active:Array(24).fill(false),lv:29,chapter:7,ore:500,gold:5000,herbs:Array(12).fill(500)};Armory.init(p);return p}
const A=Armory,p=freshPlayer(),e=p.equipmentV1
for(let i=0;i<9;i++)A.loot(p,{},false,()=>.9999)
check(e.items.length===3&&e.items[0].k===1&&e.items[1].k===2&&e.items[2].q===5,'pity')
p.chapter++
const king=A.loot(p,{story:true,lord:3},true)
A.init(p)
check(king.power===272&&king.locked&&e.items.filter(x=>x.b===11).length===1,'unique')
for(const b of [1,9]){
 const x=A.grant(p,A.recipe(b,2,3).item)
 A.change(p,'wear',x.id)
}
check(p.swordCount===0,'no physical')
A.change(p,'wear',king.id)
check(p.swordCount===4&&A.build(p).blades[1].power===272*.65,'shadow')
for(let i=0;i<8;i++)A.change(p,'wear',A.grant(p,A.sword(1,0)).id)
check(p.swordCount===12,'cap')
let blocked=false
try{A.change(JSON.parse(JSON.stringify(p)),'wear',1)}catch{blocked=true}
check(blocked,'overflow')
while(e.items.length<120)A.grant(p,A.sword(2,0))
const waiting=A.grant(p,A.sword(1,5))
A.change(p,'break',1)
check(!e.pending.length&&e.items.includes(waiting)&&!p.auto,'pending')
const f=freshPlayer()
f.equipmentV1.m.fill(500);f.equipmentV1.forest=1
for(let b=1;b<=10;b++)for(let m=2;m<=6;m++)for(let n=2;n<=6;n++)if(m!==n){
 const q=JSON.parse(JSON.stringify(f)),r=A.recipe(b,m,n),{item}=A.change(q,'craft',b,m,n)
 check(A.name(item)===A.name(r.item)&&Object.keys(item.lines).length===(A.portable(b)?0:2),'recipe')
 for(const i in r.fees)check(A.stock(f,+i)-A.stock(q,+i)===r.fees[i],'fees')
}
print('200 recipes, pity, unique crown, inventory queue, shadows and cap OK')
