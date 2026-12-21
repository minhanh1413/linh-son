eval(readFile("tests/smoke.js").split("load('js/game.js')")[0]+readFile("js/crafting.js")+";"+readFile("js/equipment.js")+";"+readFile("js/relic-battle.js")+";"+readFile("js/game.js").split("Promise.all(")[0]+readFile("tests/armory-combat.js").split(String.fromCharCode(96))[1].split("function launch(n")[0]+
'const roadSetup = cb=>cb();'+readFile('js/path.js')+readFile('js/motion-catalog.js')+readFile('js/sword-catalog.js')+readFile('js/motion.js')+';window.LinhLoad={image:()=>({naturalWidth:1024})};'+readFile('js/vandao-atlas.js')+readFile('js/vandao.js')+';'+readFile('js/realm-art.js')+';'+
readFile('js/road.js').replace("addEventListener('DOMContentLoaded',()=>{","roadSetup(()=>{").replace('function loop(now)','window.check={get duel(){return duel},get mobs(){return mobs},finishDuel,P,reset,get trial(){return trial},get report(){return report},get pose(){return motion.sample(t)},dropSword,get effects(){return fx},flight,forms,tick(dt){t+=dt;step(dt)},get melee(){return {px,claw,shots}},root,panel,bridge,s,action,step,paint,drawPanel,hud};function loop(now)').replace('const bridge=',`
const bridge=`)
.replace('const bridge=window.roadBridge;',`
let done,prior={active:[],equipmentV1:{items:[],worn:[]}}
window.LinhCraft.init(prior);prior.gold=100;prior.dew=0;const bridge={visit(){},home(){this.returned=true},get:()=>prior,fight(f,l,a,cb){done=cb;window.journey.finish=cb;fieldEngine.run(f,l,a);return true}}
const matchMedia=()=>({matches:false}),location={hash:'#test-v7',hostname:'localhost'},localStorage={getItem(){},setItem(){}}
const setTimeout=()=>{};const node={append(){},classList:{toggle(){}},querySelector:()=>node,getContext:()=>new Proxy({},{get:()=>()=>{}})}
document.createElement=id=>id==="section"?{...node}:{...create(),remove(){},setAttribute(){},querySelector(){return {}}};document.addEventListener=()=>{}
const addEventListener=window.addEventListener=()=>{},requestAnimationFrame=()=>{}
`)+`
;{const {s,action,step,paint,drawPanel,hud}=check
function tap(cmd){action(cmd);drawPanel();hud();paint()}
const mids=new Set()
for(let i=0;i<check.forms.length;i++){
 const point=(u,back)=>check.flight(i,u,70,301,288,355,back,0)
 expect(point(0,false).join()==='70,301'&&point(1,false).join()==='288,355','launch and impact')
 expect(point(0,true).join()==='288,355'&&point(1,true).join()==='70,301','recall')
 mids.add(point(.5,false).join())
}
expect(mids.size===12,'twelve different sword paths')
document.body={append(){}}
for(let i=0;i<8;i++)tap('tab'+i)
tap('tab0');tap('zen')
expect(check.root.hidden,'zen hides road')
check.bridge.leaveVisit()
expect(check.bridge.returned&&!check.root.hidden&&check.panel.hidden&&!check.bridge.leaveVisit,'return to idle')
s.sets[0].pet=4
tap('test')
const beforeModel=JSON.stringify(s)
for(let i=0;i<5;i++){tap('model:'+i);check.tick(.04);paint()}
expect(beforeModel===JSON.stringify(s),'preview must not change cultivation or items')
let contacted=false;for(let j=0;j<25;j++){check.tick(.05);if(check.melee.claw?.hit)contacted=true;expect(!check.melee.shots.some(v=>v.pet),'tank fired projectile')}
expect(contacted&&Math.abs(check.melee.px-275)<54,'melee hit in reach')
tap('abort');s.sets[0].pet=0
for(const spell of [1,2]){
 s.sets[0].spell=spell
 tap('test');check.tick(.04);paint()
 expect(check.effects.some(z=>z.scroll&&z.spell===spell&&!z.done),'cast starts before explosion')
 for(let n=0;n<14;n++){check.tick(.04);paint()}
 expect(check.effects.some(z=>z.charm===spell&&z.n>0),'spell impact')
 tap('abort')
}
s.sets[0].spell=1
tap('tab5');tap('bow:1');expect(s.inc===49,'inc')
for(let tab=0;tab<=13;tab++)tap('tab'+tab)
tap('tab1');tap('forge');tap('view:1')
check.dropSword(1,false,true)
expect(s.sets[s.set].ids.includes(1),'drag in')
check.dropSword(1,true,false)
expect(!s.sets[s.set].ids.includes(1),'drag out')
const oldCost=s.bag[0].cost
s.bag[0].cost=100;check.dropSword(1,false,true)
expect(!s.sets[s.set].ids.includes(1),'capacity rollback')
s.bag[0].cost=oldCost
tap('equip:1');tap('tab1');tap('forge');tap('equip:2')
tap('tab9');tap('spell:1');expect(!s.sets[s.set].spell,'recall charm')
tap('spell:1');expect(s.sets[s.set].spell===1,'deploy charm')
const herbs=s.herb
const garden=check.bridge.get()
tap('tab10');tap('pill:0');expect(s.xp===0,'no raw herb shortcut')
garden.pills[0]=1;tap('pill:0');expect(!garden.pills[0]&&s.herb===herbs&&s.xp===10,'consume shared pill')
s.xp=0;s.herb=herbs;tap('close')
tap('test')
let launches=0
for(let j=0;j<400;j++){
 check.tick(.04);paint()
 for(const v of check.melee.shots)if(v.x&&!v.checked){
  v.checked=true;launches++
  const pose=check.pose
  expect(pose.c.cell===192&&pose.id==='sword'&&pose.release===pose.time&&pose.i>=window.LinhMotion.frame(pose.c,pose.c.releaseMs),'sword release overrides simultaneous charms')
  expect(v.origin.every(Number.isFinite),'sword has a fixed launch point')
 }
}
expect(launches>=20,'two blades launched in repeated volleys')
tap('abort')
tap('tab3');for(let i=0;i<3;i++)tap('pull:10')
tap('use:0');tap('tab4');tap('pull:10');tap('close')
for(let i=0;i<60;i++){step(.05);paint()}
for(const stage of [0,2,4]){
 s.bossCleared=s.rewardClaimed=stage;tap('boss');tap('fight')
 expect(check.duel&&!check.root.hidden,'inline duel')
 for(let i=0;i<3000&&check.duel;i++){
  expect(check.mobs.length===1&&check.mobs[0].boss,'single boss')
  check.tick(.025);if(i%10===0)paint()
 }
 print('arena',stage+1,check.report.win,check.report.time)
 expect(!check.duel,'stuck')
}
 s.mapId=s.highestMap=5;s.stage=4;s.xp=100;tap("tab1");tap("base:3");tap("ore:4");tap("forge");tap("equip:3");tap("close");tap("boss");tap("fight");for(let i=0;i<4000&&check.duel;i++)check.tick(.025);print("strong arena",check.report.win);expect(s.stage===4&&check.report.damage.some(v=>v>0),"boss independent")
tap("tab21");tap("trial")
for(let i=0;i<1300&&check.trial;i++)check.tick(.05)
expect(s.stage===5,"map gate");s.rare=3;tap("tab13");tap("rise");expect(!s.up,"require pill");garden.pills[2]=1;tap("rise");expect(s.up&&!garden.pills[2],"rise");tap("close");tap("test");for(let i=0;i<1250;i++)check.tick(.05);expect(s.records[0].dps>0,"dps");const pp=cultivate({},()=>.5)
pp.s.ore[4]=100
expect(Object.keys(pp.forge(4,1).lines).length===3,'forge')
pp.s.rate=10;pp.s.last=pp.s.lastSettledAt=0
expect(pp.offline(60000)===10&&pp.offline(60000)===0,'duplicate')
const idle=cultivate({last:0,rate:30,kpm:30,usage:6})
idle.unlock(1,12,false)
expect(idle.offline(300000)===45&&idle.s.stock[1]===10&&idle.s.paper===18,'no spending after clearing a stage')
Object.assign(idle.s,{last:0,lastSettledAt:0,rate:30,kpm:0,usage:6})
expect(idle.offline(300000)===45&&idle.s.stock[1]===10&&idle.s.paper===33,'stale usage in legacy save')
Object.assign(idle.s,{last:0,lastSettledAt:0,rate:30,kpm:12,usage:2})
expect(idle.offline(300000)===60&&idle.s.stock[1]===20&&idle.s.paper===51,'offline consumes 10 and crafts 20 reserve')
const kit=cultivate({},()=>0)
kit.s.ore[0]=60
const weak=kit.forge(0,1),strong=kit.forge(0,1)
strong.lines={0:15}
const base=kit.rating()
kit.build().ids=[strong.id,weak.id]
expect(kit.rating()>base&&!kit.salvage(strong),'rating and equipped protection')
const fresh=kit.forge(0,1)
kit.s.sets[1].ids=[strong.id,weak.id]
expect(!kit.recycleNew(fresh),'disabled by default')
kit.s.recycle=true;fresh.lock=true
expect(!kit.recycleNew(fresh),'lock protection')
fresh.lock=false;kit.s.sets[1].ids=[]
expect(!kit.recycleNew(fresh),'free slot on other preset')
kit.s.sets[1].ids=[strong.id,weak.id]
expect(!kit.recycleNew(fresh),'keep equal alternative')
weak.lines={0:12}
expect(!kit.recycleNew(weak)&&kit.recycleNew(fresh)===2&&!kit.salvage(fresh),'only new inferior blade once')
expect(readRoadSave(JSON.stringify(kit.s))&&!readRoadSave('{')&&!readRoadSave('{}'),'save validation')
expect(!readRoadSave(JSON.stringify({...kit.s,ore:null})),'bad inventory')
tap('tab1');tap('base:1');tap('ore:0');tap('forge')
const pending=s.bag[0]
drawPanel()
expect(check.panel.innerHTML.includes('Lực chiến'),'comparison')
tap('keep');expect(s.bag.includes(pending),'keep')
tap('tab16');tap('tab17');tap('close')
for(const id of [18,19,20])tap('tab'+id)
tap('tab4');tap('close');tap('workshop');drawPanel()
expect(check.panel.innerHTML.includes('Chế khôi'),'remember workshop')
const unlucky=cultivate({},()=>.99)
expect(unlucky.kill()===-1&&unlucky.s.ore[0]===0,'no common ore on miss')
for(let i=1;i<36;i++)unlucky.kill()
expect(unlucky.s.ore[0]===6&&unlucky.s.paper===15,'first sword safeguard, other rewards unchanged')
const drop=cultivate({seq:1},()=>.2)
expect(drop.kill()===-1&&drop.kill(true)===0&&drop.s.ore[0]===1,'elite drop distinct from miss')
const away=cultivate({seq:1},()=>.01)
expect(away.kill(false,true)===-1&&away.kill(false)===0,'offline ore rate')
tap('tab4');tap('ppage:2');s.tickets=10;tap('pdraw:10');drawPanel()
expect(s.tickets===0&&check.panel.innerHTML.split('pcard:').length===11,'ten plan cards')
tap('pcard:6');s.ore[0]=20;s.puppet[0].plan=1;s.puppet[0].parts=4
tap('pforge');expect(s.pets.includes(6),'craft puppet')
tap('plevel');expect(s.puppet[0].lv===2,'level')
s.puppet[0].hp=65;tap('pfix');expect(s.puppet[0].hp===100,'repair')
s.sets[s.set].ids=[];tap('use:6');expect(s.sets[s.set].pet===6,'deploy')
tap('tab11');drawPanel();expect(check.panel.innerHTML.includes('Mộc Tích'),'owned view')
print('road OK')
}})()
`)
