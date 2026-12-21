load('js/gear.js')
eval(readFile('tests/road.js').split('const mids=')[0]+`
const G=PersonalGear
expect(G.slots.length===8&&G.grades.length===13&&G.max===46,'catalog')
for(let i=1;i<=46;i++){
 const rates=G.rates(i),counts={}
 for(let k=0;k<100000;k++){
  const rank=G.rankFor(i,(k+.5)/100000)
  counts[rank]=(counts[rank]||0)+1
 }
 expect(Object.entries(rates).every(([rank,v])=>counts[rank]===v*1000),'tier distribution '+i)
 expect(Math.max(...Object.keys(rates))===i&&Object.values(rates).reduce((a,b)=>a+b)===100,'rates')
}
expect(G.label(6)==='Cổ'&&G.label(11)==='Cổ 5★'&&G.label(12)==='Tiên 1★','stars')
let gold=0
const p=cultivate({level:11},()=>.99,null,n=>gold+=n,()=>0)
p.kill()
const a=p.personal.g.pending[0],hp=p.stats().hp
expect(a.rank===11&&p.personal.resolve(0,a.id,true),'wear')
expect(p.stats().hp>hp&&!p.s.bag.length&&p.stats().spirit===6,'stats')
p.kill();p.kill()
expect(gold===23&&p.s.personal.essence===6,'duplicate recycled')
expect(!p.personal.resolve(0,a.id,false),'stale')
expect(p.personal.resolve(0,2,true)&&gold===46,'replace')
const saved=JSON.stringify(p.s),data=readRoadSave(saved)
expect(data&&cultivate(data).stats().hp===p.stats().hp,'reload')
data.personal.worn[0].slot=9
expect(!readRoadSave(JSON.stringify(data)),'reject bad slot')
const q=cultivate({last:1,lastSettledAt:1},()=>.99,null,null,()=>0)
q.offline(60001)
expect(q.s.personal.seq>0&&q.s.personal.pending.filter(Boolean).length===1,'offline')
const w=check.P
w.personal.loot('first')
tap('tab25')
drawPanel()
expect(check.panel.innerHTML.includes('Mặc ngay'),'show compare')
const pending=w.personal.g.pending.find(Boolean)
tap('gwear:'+pending.slot+':'+pending.id)
expect(w.personal.g.worn[pending.slot]===pending,'equip click')
tap('tab5');drawPanel()
expect(check.panel.innerHTML.includes('Trang bị · Khí vận'),'odds')
print('personal gear OK')
}})()
`+'`)')
