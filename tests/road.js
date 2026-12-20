eval(readFile("tests/smoke.js").split("load('js/game.js')")[0]+readFile("js/equipment.js")+";"+readFile("js/relic-battle.js")+";"+readFile("js/game.js").split("Promise.all(")[0]+readFile("tests/armory-combat.js").split(String.fromCharCode(96))[1].split("function launch(n")[0]+
'const roadSetup = cb=>cb();'+readFile('js/path.js')+readFile('js/realm-art.js')+';'+
readFile('js/road.js').replace("addEventListener('DOMContentLoaded',()=>{","roadSetup(()=>{").replace('function loop(now)','window.check={dropSword,get effects(){return fx},flight,forms,tick(dt){t+=dt;step(dt)},get melee(){return {px,claw,shots}},root,panel,bridge,s,action,step,paint,drawPanel,hud};function loop(now)').replace('const bridge=',`
const bridge=`)
.replace('const bridge=window.roadBridge;',`
let done,prior={active:[],equipmentV1:{items:[],worn:[]}}
const bridge={visit(){},home(){this.returned=true},get:()=>prior,fight(f,l,a,cb){done=cb;window.journey.finish=cb;fieldEngine.run(f,l,a);return true}}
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
for(let i=0;i<4;i++)tap('model:'+i)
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
tap('tab10');tap('pill');expect(s.herb===herbs-4&&s.xp===10,'consume pill')
s.xp=0;s.herb=herbs;tap('close')
tap('test')
for(let j=0;j<400;j++){check.tick(.04);paint()}
tap('abort')
tap('tab3');for(let i=0;i<3;i++)tap('pull:10')
tap('use:0');tap('tab4');tap('pull:10');tap('close')
for(let i=0;i<60;i++){step(.05);paint()}
for(const stage of [0,2,4]){
 s.stage=stage;tap('boss')
 for(let i=0;i<3000&&S.mode==='play';i++){update(.025);expect(S.m.every(m=>m.b),'adds')}
 print('arena',stage+1,S.mode,S.t)
 expect(S.mode!=='play','stuck')
}
 s.stage=4;s.xp=100;tap("tab1");tap("base:3");tap("ore:4");tap("forge");tap("equip:3");tap("close");tap("boss");for(let i=0;i<4000&&S.mode==="play";i++)update(.025);print("strong arena",S.mode);expect(s.stage===5,"final boss");s.rare=3;tap("tab13");tap("rise");expect(s.up,"rise");tap("close");tap("test");for(let i=0;i<1250;i++)check.tick(.05);expect(s.records[0].dps>0,"dps");const pp=cultivate({},()=>.5)
pp.s.ore[4]=100
expect(Object.keys(pp.forge(4,1).lines).length===3,'forge')
pp.s.rate=10;pp.s.last=0
expect(pp.offline(60000)===10&&pp.offline(60000)===0,'duplicate')
const idle=cultivate({last:0,rate:30,kpm:30,usage:6})
idle.clear()
expect(!idle.offline(300000)&&idle.s.stock[1]===10&&idle.s.paper===3,'no spending after clearing a stage')
Object.assign(idle.s,{last:0,rate:30,kpm:0,usage:6})
expect(!idle.offline(300000)&&idle.s.stock[1]===10&&idle.s.paper===3,'stale usage in legacy save')
Object.assign(idle.s,{last:0,rate:30,kpm:12,usage:2})
expect(idle.offline(300000)===60&&idle.s.stock[1]===0,'offline return consumes actual charms')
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
print('road OK')
}})()
`)
