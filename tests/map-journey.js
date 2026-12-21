// New profile, no test stock or free gear, no boss clears.
let seed=42
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const env=readFile('tests/road.js').split('const mids=')[0].replace("hash:'#test-v7'","hash:''")
eval(env+`
expect(!s.bag.length&&s.mapId===1&&!s.tickets,'fresh')
let ticks=0,tries=0
const p=check.bridge.get(),craft=window.LinhCraft
p.tracked=2
const start=Date.now()
Date.now=()=>start+ticks*50
function advance(){check.tick(.05);ticks++}
function upgrade(){
 craft.settle(p,Date.now())
 if(s.stage){
  for(let n=0;n<3&&s.xp<100;n++)if(!craft.brew(p,0,Date.now()))break
  for(let n=p.pills[0];n>0&&s.xp<100;n--)action('pill:0')
 }
 const q=s.ore.findIndex(v=>v>=6)
 if(q>=0&&check.P.cost(check.P.build())+2<=check.P.cap()){
  action('base:1');action('ore:'+q);action('forge');action('equip:'+s.seq);action('close')
 }
}
for(let id=1;id<=5;id++){
 for(let n=0;n<10&&s.mapId===id;n++){
  for(let j=0;j<600;j++)advance()
  upgrade();action('tab21');action('trial');tries++
  for(let j=0;j<1250&&check.trial;j++)advance()
 }
 print('map',s.mapId,'kills',s.kills,'time',Math.round(ticks/20),'swords',s.bag.length)
 expect(s.mapId===id+1,'unlock')
}
check.P.selectMap(4)
for(let i=0;i<60000&&(p.pages[2]<5||s.xp<100||p.herbs[3]<3||p.herbs[4]<2);i++){advance();if(i%200===0)upgrade()}
upgrade()
const g={id:5,end:start+600000-2*7200000}
craft.add(p,5,craft.age(g,Date.now()))
action('book:2');action('mix:2')
ticks+=Math.ceil((p.queue.at(-1).end-Date.now())/50);craft.settle(p,Date.now())
expect(p.pills[2]>0,'crafted Trúc Cơ Đan')
action('rise')
expect(s.up&&!s.bossCleared&&readRoadSave(JSON.stringify(s)),'rise independent of boss')
print('Trúc Cơ',Math.round(ticks/20),'seconds',tries,'trials')
action('boss');action('editBoss:8');expect(s.set===1,'boss editor');action('close');expect(s.set===0,'farm restored')
action('fight')
const encounter=check.duel
for(let i=0;i<2500&&check.duel;i++)check.tick(.025)
const after=JSON.stringify(s)
check.finishDuel(encounter,true)
expect(after===JSON.stringify(s)&&readRoadSave(after),'callback idempotent')
action('boss');action('fight')
const claimed=s.rewardClaimed
action('retreat')
expect(!check.duel&&!check.report.win&&s.rewardClaimed===claimed&&!check.root.hidden,'retreat')
print('new profile OK')
}})()
`+'`)')
