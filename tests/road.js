eval(readFile("tests/smoke.js").split("load('js/game.js')")[0]+readFile("js/equipment.js")+";"+readFile("js/relic-battle.js")+";"+readFile("js/game.js").split("Promise.all(")[0]+readFile("tests/armory-combat.js").split(String.fromCharCode(96))[1].split("function launch(n")[0]+
'const roadSetup = cb=>cb();'+readFile('js/path.js')+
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
print('road OK')
}})()
`)
