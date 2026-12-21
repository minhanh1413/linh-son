let seed=1
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
eval(readFile('tests/road.js').split('const mids=')[0]+`
const p=check.P
const R=RoadCore
expect(R.ranks.flat().length===27,'27 ranks')
for(const row of R.ranks)for(const a of row){
 expect(R.damage(a,a,a.atk)>0,'same realm')
 expect(a.spirit===row[0].spirit,'fixed capacity')
}
expect(R.suppression(0,1)===1&&R.suppression(1,2)===1&&R.suppression(2,3)===.4&&R.suppression(3,3)===1,'suppression')
expect(Math.abs(R.suppression(2,4)-.16)<1e-9,'stacked suppression')
const k=R.ranks[2][3],na=R.ranks[3][0]
const full={...k,atk:k.atk*1.6,def:k.def*1.6}
expect(Math.round(R.damage(full,na,full.atk))===247,'Kết Đan')
expect(Math.round(R.damage(na,full,na.atk))===3324,'Nguyên Anh')
let rolls=0
expect(!R.strike(k,1,90,()=>{rolls++;return .75}).critical&&rolls===1,'one capped crit roll')
const legacy=cultivate({stage:5})
legacy.s.ore[0]=100
for(let i=0;i<5;i++)legacy.build().ids.push(legacy.forge(0,1).id)
expect(legacy.fitSets()&&legacy.cost(legacy.build())<=6&&legacy.s.bag.length===5&&!legacy.fitSets(),'old builds retained')
expect(readRoadSave(JSON.stringify(legacy.s)),'round trip')
action('tab18');drawPanel();expect(check.panel.innerHTML.includes('Bạo thương'),'character sheet')
action('close')

s.pets=[8];s.puppet[4].lv=10
s.stage=5;s.highestMap=6
for(const [r,x,n] of [[0,100,11],[1,100,21],[2,100,31],[3,0,41],[3,34,51],[3,0,51],[3,100,61]]){
 s.bag=[];Object.assign(s,{coreRealm:r,up:!!r,xp:x,bossCleared:n-1,rewardClaimed:n-1})
 const a=s.sets[1]={ids:[],spell:2,skills:[2,3],pet:8,relic:false}
 if(p.cap()>=12)a.skills.push(0,1)
 while(p.cost(a)+2<=p.cap()){
 s.ore[4]=20;const k=p.forge(4,1);k.lines={0:15,2:9,3:24};a.ids.push(k.id)}
 let wins=0,left=0
 for(let i=0;i<100;i++){
 s.puppet[4].hp=100;s.stock[2]=100;action('floor:'+n);action('fight')
 for(let j=0;j<2500&&check.duel;j++)check.tick(.025)
 wins+=+check.report.win;left+=check.report.hp
 }
 expect(p.cost(a)<=p.cap(),'legal preset')
 if(n===31||n===61||n===51&&x===0)expect(!wins,'barrier '+n)
 else expect(wins>0&&wins<100,'contested '+n)
 print(p.stats().name,'vs',n,wins+'/100')
}
}})()
`+'`)')
