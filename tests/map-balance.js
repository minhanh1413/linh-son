// Run inside the same headless arena as tests/road.js. Replace only spawn and overflow for baseline A.
let seed=1
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
const setup=readFile('tests/road.js').split('const mids=')[0]
const sim=String.raw`
const builds=[
 ['Kiếm',[1,2],0,0,[0,1]],['Phù',[],2,0,[2,3]],['Kiếm+Khôi',[1,2],0,4,[]],
 ['Kiếm+Phù',[1,2],2,0,[2]],['Không phù',[1,2],0,5,[]]]
const p=check.P
Object.assign(s,{mapId:5,highestMap:5,stage:4,xp:50,pets:[4,5],bossCleared:10,rewardClaimed:10,threshold:4})
for(let i=0;i<3;i++)p.forge(1,1).lines={0:5}
function config([name,ids,spell,pet,skills],i){
 seed=i;s.stock=[0,1000,1000];s.puppet.forEach(v=>v.hp=100)
 s.sets[0]={ids,spell,pet,skills,relic:false}
 check.reset()
}
if(!legacy){
print('Tầng | Bộ | Thần thức | Thắng/30 | Trung vị giây thắng | HP boss trung bình khi thua (%) | Phù/trận')
for(let n=1;n<=10;n++)for(const b of builds){
 let wins=[],hp=0,used=0
 for(let i=1;i<=30;i++){
  config(b,i);action('floor:'+n);action('fight')
  for(let tick=0;tick<2500&&check.duel;tick++)check.tick(.025)
  const r=check.report
  expect(r.floor===n&&r.time<=60&&!check.duel,'duel')
  if(r.win)wins.push(r.time);else hp+=r.hp
  used+=r.used
 }
 wins.sort((x,y)=>x-y)
 print([n,b[0],p.cost(p.build()),wins.length,wins.length?((wins[Math.floor(wins.length/2)]+wins[Math.floor((wins.length-1)/2)])/2).toFixed(1):'-',wins.length<30?(hp/(30-wins.length)).toFixed(1):'-',(used/30).toFixed(1)].join(' | '))
}}
print('Map 5 | Bộ | quái/phút | phù/phút | trúng/phù | sát thương dư/phút | tràn/phút | khoáng/giờ | thảo/giờ | dược/giờ | giấy ròng/giờ | mực ròng/giờ')
for(const b of builds){
 const start=[s.kills,s.ore.reduce((a,b)=>a+b),s.herb,s.rare,s.paper,s.ink]
 let used=0;hits=excess=overflow=0
 for(let i=1;i<=30;i++){
  config(b,i)
  for(let t=0;t<1200;t++)check.tick(.05)
  used+=1000-s.stock[2]
 }
 const d=[s.kills,s.ore.reduce((a,b)=>a+b),s.herb,s.rare,s.paper,s.ink].map((v,i)=>v-start[i])
 print([legacy?'A':'B',b[0],d[0]/30,used/30,hits/(used||1),excess/30,overflow/30,2*d[1],2*d[2],2*d[3],2*(d[4]-used/15),2*(d[5]-used/15)].map(v=>typeof v==='number'?v.toFixed(2):v).join(' | '))
}
`
let hits,excess,overflow
for(const legacy of [false,true]){
 const source=readFile('js/road.js').replace('m.hp-=n;', "if(label==='Phù lục'){hits++;excess+=Math.round(RoadCore.damage(actor,m.stats,raw))-n}m.hp-=n;")
 const road=legacy?source.replace(/ if\(!pack\)\{[\s\S]*? const advancing=/,`
 if(!pack)pack=3+s.stage+Math.floor(serial/3)%3
 const interval=.29
 spawn=--pack?interval*.62:interval+Math.min(1.8,interval*.38*(2+s.stage+serial%3))
 const elite=++serial%7===0,max=(elite?3:1)*170
 mobs.push({stats:RoadCore.enemy(5,elite,false),x:383,born:t,y:355+Math.sin(serial*4)*25,hp:max,max,type:elite?3:serial%3,elite})}
 const advancing=`).replace(/if\(hp<=0\).*/,'if(hp<=0){overflow++;reset();return}'):source
 eval(setup.replace("readFile('js/road.js')","road")+sim+'}})()\n`)')
}
