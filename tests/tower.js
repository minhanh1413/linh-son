// Exercise real road rendering, persistent floor numbers and repeatable boss skills.
const env=readFile('tests/road.js').split('const mids=')[0]
eval(env+`
const p=check.P
action('tab21');drawPanel()
expect(check.panel.innerHTML.includes('loot:3'),'locked location preview')
const current=s.mapId
for(let j=0;j<17;j++){
 action('loot:'+j);drawPanel()
 expect(check.panel.innerHTML.includes('Nơi kiếm')&&!check.panel.innerHTML.includes('undefined'),'item '+j)
 if(j===3)expect(check.panel.innerHTML.includes('Trúc Cơ Bí Cảnh')&&!check.panel.innerHTML.includes('Thanh Trúc Lâm'),'rare sources')
 action('close');drawPanel()
 expect(check.panel.innerHTML.includes('farmList')&&s.mapId===current,'return without switching')
}
action('boss');action('gift:0');drawPanel()
expect(check.panel.innerHTML.includes('Vé tham ngộ')&&check.panel.innerHTML.includes('Nơi kiếm'),'gift')
action('close');drawPanel()
expect(check.panel.innerHTML.includes('Ải 1 · Sơn Nhạc'),'return to boss')
expect(p.bosses.length===10,'roster')
for(let n=2;n<=500;n++){
 const m=p.tower(n),prev=p.tower(n-1)
 expect(m.max>prev.max&&m.armor>prev.armor&&m.attack*m.power>prev.attack*prev.power,'growth '+n)
 expect(m.kind===p.tower(n+10).kind,'rotation')
}
s.sets[0].spell=0
for(let n=1;n<=21;n++){
 // Match the fighter to the floor so late bosses survive to cast and the fighter can collect rewards.
 s.coreRealm=p.tower(n).stats.realm;s.up=s.coreRealm>0;s.xp=100
 s.bossCleared=s.rewardClaimed=n-1
 tap('boss');tap('fight')
 const f=check.duel
 expect(f.kind===p.tower(n).kind,'boss')
 for(let i=0;i<170;i++){check.tick(.025);if(i%8===0)paint()}
 expect(check.mobs.length===1&&f.casts===1,'one cast')
 if(f.kind==='summon')expect(f.events.filter(e=>e.type==='spirit').length===2,'summon')
 if(f.kind==='armor')expect(f.plate>4,'armor')
 if(f.kind==='heal')expect(f.regen===3,'heal')
 if(f.kind==='fire')expect(f.events.length===3,'fire')
 if(f.kind==='shield')expect(f.shield===8,'shield')
 const tickets=s.tickets
 f.m.hp=1
 for(let i=0;i<100&&check.duel;i++)check.tick(.025)
 expect(check.report.win&&s.bossCleared===n&&s.tickets===tickets+5,'reward '+n)
 expect(readRoadSave(JSON.stringify(s)),'reload '+n)
 if(n%10===0){
  tap('boss');drawPanel()
  const view=check.panel.innerHTML
  expect(view.includes('Ải '+(n+1)+' · Sơn Nhạc')&&!/Vòng |Tầng |towerMap|thần thức/.test(view),'simple next boss')
  expect(view.split('data-r="gift:').length===4&&view.includes('×100'),'three gifts')
  tap('floor:'+n);tap('fight')
  check.duel.m.hp=1
  for(let i=0;i<100&&check.duel;i++)check.tick(.025)
  expect(s.tickets===tickets+5&&!check.report.first,'no duplicate')
 }
}
print('21 floors, 10 skills, 500 growth steps OK')
}})()
`+'`)')
