eval(readFile('js/path.js')+`
function ok(x,m){if(!x)throw Error(m)}
for(let stage=0;stage<=5;stage++){
 const legacy={stage,sets:[0,1].map(()=>({ids:[],skills:[],pet:0,spell:1})),bag:[],ore:[3,2,1,0,0],tickets:8,last:0}
 const old=readRoadSave(JSON.stringify(legacy))
 ok(old,'legacy read')
 const p=cultivate(old,()=>.99),s=p.s
 ok(s.highestMap===stage+1&&s.mapId===stage+1&&s.bossCleared===Math.ceil(stage/2),'conversion')
 ok(s.tickets===8&&s.rewardClaimed===s.bossCleared,'no gifts')
 ok(readRoadSave(JSON.stringify(s)),'roundtrip')
 for(const patch of [{version:9},{mapId:7},{highestMap:8},{rewardClaimed:99},{farmStats:{1:{}}},{history:[{}]}])
  ok(!readRoadSave(JSON.stringify({...s,...patch})),'schema')
}
const p=cultivate({last:0},()=>.99),s=p.s
ok(!p.selectMap(2)&&!p.unlock(1,11,false),'locked')
for(let i=1;i<=5;i++){
 if(i>2)ok(!p.unlock(i,99,false),'elite')
 for(let j=0;j<6;j++)p.kill()
 ok(p.unlock(i,p.maps[i-1][2],true),'trial')
}
for(let j=0;j<6;j++)p.kill()
ok(s.ore[0]===6&&s.bossCleared===0,'starter across maps')
ok(p.selectMap(1)&&s.highestMap===6&&p.cap()===6,'revisit')
for(let i=1;i<=6;i++)for(const l of [1,4,20,50]){
 const rates=p.rates(l,i)
 ok(Math.abs(rates.reduce((a,b)=>a+b)-100)<1e-7&&rates.every((n,j)=>!n||p.maps[i-1][3][j]),'rates')
}
const r={floor:1,time:10,hp:0,signature:'x',win:true}
ok(p.record(r)&&!p.record({...r,time:11})&&s.bossBest[1].time===10&&s.tickets===5,'first reward')
ok(readRoadSave(JSON.stringify(s)),'save after fight')
ok(p.offline(2500)===0&&p.offline(5000)===1&&!p.offline(5000)&&!p.offline(0),'clock')
ok(p.offline(999999999)===480*12,'cap')
print('map saves OK')
`)
