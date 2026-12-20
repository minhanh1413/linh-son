eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
readFile('js/equipment.js')+';'+readFile('js/relic-battle.js')+";"+readFile('js/game.js').split('Promise.all(')[0]+`
document.getElementById('relicBar').dataset={}
const create=document.createElement
document.createElement=()=>({...create(),setAttribute(){},querySelector(){return {}}})
bake()
window.journey={finish(){}}
function expect(val,msg){if(!val)throw Error(msg)}
function launch(n,bs=[],guard=false){
 const p={lv:29,chapter:7,active:Array(24).fill(false)}
 Armory.init(p)
 for(let i=0;i<n;i++)Armory.change(p,'wear',Armory.grant(p,Armory.sword(i%9+1,i===8?5:0)).id)
 for(const b of bs){const item=Armory.grant(p,Armory.recipe(b,2,3).item);if(!Armory.portable(b))Armory.change(p,'wear',item.id)}
 const kit=Armory.build(p),a=Array(24).fill(0)
 if(guard)a[1]=a[3]=1
 fieldEngine.run({kit,swordCount:kit.blades.length,scale:1,power:1,boss:true,lord:0},[2,0,0,0],a)
 return kit
}
for(const n of [2,4,6,7,12]){
 launch(n,[],true);S.volley=3;S.t=S.nextForm
 swords(.01,[{x:200,y:80,h:200}])
 expect(S.blades.filter(b=>b.guard).length===Math.max(2,Math.floor(n/2)),'guard')
 expect(!!S.giant===(n>=7),'merge')
 draw()
}
for(const [n,forms] of [[2,'eight arc wings'],[3,'rain arc wings eight wheel'],[8,'lotus arc wings eight wheel rain arrow vortex star twins']]){
 launch(n)
 const boss={x:220,y:148,h:1e6,max:1e6,b:true,lord:0,seed:1}
 for(const form of forms.split(' ')){
  S.t=S.nextForm;swords(.02,[boss])
  expect(S.blades[0].flight.type===form,'formation '+form)
  const hp=boss.h
  let through=false
  for(let j=0;j<100;j++){
   S.t+=.033;swords(.033,[boss])
   if(S.blades.some(b=>b.y<boss.y-12))through=true
   if(j%6===0)draw()
   if(S.blades.every(b=>b.phase==='orbit'))break
  }
  const total=S.blades.reduce((v,b)=>v+Math.ceil(b.strength*S.bonus*1.7),0)
  expect(hp>boss.h&&hp-boss.h<=total,form+' damage bound')
  expect(through&&S.blades.every(b=>b.phase==='orbit'&&b.cut.has(boss)),form+' pass and recall')
 }
}
for(const n of [2,5,8,12]){
 launch(n)
 const boss={x:172,y:110,h:1e7,max:1e7,b:true,lord:0,seed:1}
 let last=0,previous=null,shots=0,forms=0
 const stamps=[],paths=new Set()
 for(let j=0;j<1600;j++){
  S.t+=.025
  const ready=S.blades.filter(b=>!b.flight)
  swords(.025,[boss])
  const fired=ready.filter(b=>b.flight)
  if(!fired.length)continue
  const f=fired[0].flight
  if(f.type==='solo'){
   expect(fired.length===1,'simultaneous normal shots')
   shots++;paths.add(f.width)
  }else{
   expect(fired.length===n,'incomplete formation')
   expect(S.t-last>=5&&S.t-last<=10,'formation interval '+(S.t-last))
   expect(shots>=n,'missing normal volley')
   stamps.push((S.t-last).toFixed(2));last=S.t;forms++;shots=0
  }
 }
 expect(forms>=4&&paths.size>=n,'rotation or path diversity')
 print(n+' blades · intervals '+stamps.join(', '))
}
launch(1)
S.spawn=30
S.m=[{x:270,y:100,h:1e6,max:1e6,b:true,lord:0,seed:1,v:0,skill:30,cd:30}]
for(let j=0;j<140;j++){update(.02);expect(S.hero.y>=465&&S.hero.y<=565,'ranged position')}
print('Rear movement, ten formations, impact and recall OK')
launch(1,[2,4]);const life=S.life
heroDamage(null,100,true);expect(S.life===life-60&&!S.mirror,'boss+mirror')
S.pill=0;S.left=0;update(.01);expect(S.mirror===25,'per wave')
launch(1,[6,10]);const h=lifeMax()
S.life=30
nodes.relicBar.children.at(-2).onclick()
expect(S.life===30+h*.3,'bottle')
nodes.relicBar.children.at(-1).onclick()
heroDamage(null,h*2);expect(S.life===h*.5,'lamp')
const k=launch(1,[3,7]);expect(k.stats.speed===21&&k.stats.haste===12,'wind')
launch(1,[5,8]);S.normal=2;S.volley=3
const mob1={x:S.hero.x,y:S.hero.y,h:1000,max:1000,b:true,lord:0,seed:1}
swords(.01,[mob1]);expect(S.blades[0].strength===86*1.25,'moon')
for(let i=0;i<20;i++)swords(.03,[mob1])
expect([129,219].includes(1000-mob1.h),'pierce')
launch(9,[1,9])
expect(S.blades.length===12&&new Set(S.blades.map(b=>b.id)).size===12,'identity')
for(let i=0;i<800&&S.mode==='play';i++){update(.02);if(i%4===0)draw()}
print('2–12 blades, guard priority, relic triggers, return paths and draw OK')
})();`)
