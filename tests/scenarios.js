bake();
function assert(ok,msg){if(!ok)throw Error(msg)}
for(let id=0;id<4;id++)for(let l=1;l<=5;l++){
 lab=true;test(id,l);
 const shots=new Set(),petEvents=new Set(),units=S.blades.slice();
 for(let j=0;j<960;j++){
  update(1/60);clock+=1/60;
  if(j%6===0)draw();
  for(const b of S.blades){assert(units[b.i]===b,'duplicate sword');shots.add(b.phase)}
  for(const p of S.pets)if(p.swing)petEvents.add(p.kind);
 }
 assert(S.k>0,'no damage');
 if(id===0&&l>1)assert(shots.size===4,'no sword cycle');
 if(id===2){
  assert(petEvents.size>0,'pets inactive');
  const p=S.pets[0];p.h=p.max;p.revive=0;S.ward=S.t+3;
  hurt(p,9999);assert(p.h===p.max,'normal ward');
  $('breakPet').onclick();assert(!p.h&&!p.swing&&S.ward>S.t,'practice death with shield');
  S.m=[];S.darts=[];S.zones=[];S.spawn=9;for(let i=0;i<310;i++)update(1/60);
  assert(p.h===p.max,'revival');
 }
}
print('20 lab checks OK')
for(let branch=0;branch<4;branch++){
 lab=true;test(branch,1);const cost=S.money;
 buy(6*branch+3);assert(S.money===cost,'locked skill');
 buy(6*branch);buy(6*branch);buy(6*branch);assert(S.money===cost-36,'over cap');
 test(branch,5);for(let i=branch*6;i<branch*6+6;i++){
 for(let j=0;j<6;j++)buy(i);
 assert(rank(i)===limit(i),'incomplete skill')
 }
 let giant=false,phoenix=false,shield=false;
 for(let j=0;j<1080;j++){
 update(1/60);clock+=1/60;if(j%5===0)draw();
 if(S.giant){giant=true;assert(S.blades.filter(b=>b.phase==='merge').length===4,'merge cost')}
 if(S.birds.length)phoenix=true;
 if(S.blades.filter(b=>b.guard).length===6)shield=true
 }
 assert(S.k>0,'inactive');if(branch===0)assert(giant&&shield,'sword skills');if(branch===1)assert(phoenix,'bird')
}
lab=true;test(0,2);buy(1);update(.05);assert(S.blades.length===1&&!S.blades[0].guard,'shield needs two owned blades');
reset();S.life=50;use('pill');assert(S.life===130&&S.pill===0,'heal');
S.money=0;S.l[0]=1;buy(0);assert(rank(0)===0,'no funds');
mob(0,0,true);let rich=S.m[S.m.length-1];hit(rich,99999);S.loot.forEach(collect);assert(S.money===42&&S.pot===1,'boss chest');
print('24 skills, caps, loot, shield and merge OK')
for(const strategy of ['0010110202','1101001012','2202002121','0123012301','3210321032','3313113030','0010110202-']){
 reset();let report=[],pos=1;choose(+strategy[0]);
 for(let w=1;w<=20;w++){
  if(w>1){
   assert(S.mode==='rest','rest');
   if(S.qi>=100&&w%2&&pos<10){tab=+strategy[pos++];assert(mayAdvance(tab),'gate '+w+' '+tab);advanceBranch()}
   start()
  }
  if(!strategy.endsWith('-'))for(let j=0;j<24;j++)if(rank(j)<limit(j))buy(j);
  for(let tick=0;tick<4500&&S.mode==='play';tick++){if(S.life<lifeMax()*.55)use('pill');if(S.hp<225)use('pot');update(1/45)}
  report.push(Math.ceil(S.life));if(S.mode==='lost')break;
  assert(S.qi>=0,'qi');while(S.offers.length)autoPick();
 }
 print(strategy,S.mode,S.k,S.money,report.join(','))
}
for(let a=0;a<26;a++){
 actor=a;clips();
 for(let i=0;i<((a===0||a===10||a===25)?8:a===9?6:a===11?5:a===12?8:4);i++){
  clip=i;for(let j=0;j<36;j++)preview(.05);
 }
}
print('123 clips OK');
lab=true;test(2,1);S.m=[];S.spawn=99;
const defender=S.pets[0];defender.spawn=0;defender.cd=2;
mob(0,0,true);const boss=S.m[0];boss.x=defender.x;boss.y=defender.y-44;boss.cd=0;boss.chanted=true; // isolate melee after the opening spell
update(.01);assert(boss.swing.target===defender,'target');
update(.2);assert(defender.h===defender.max,'early hit');
update(.31);assert(defender.h<defender.max,'no hit');
const remain=defender.h;boss.swing=null;boss.cd=0;update(.01);hit(boss,99999);update(.6);
assert(defender.h===remain,'postmortem hit');
print('attack timing OK')
lab=false;reset();choose(0);S.life=5;heroDamage(S.m[0],12);update(1/60);assert(S.mode==='lost','hero defeat');
reset();S.l[3]=5;S.money=500;buy(23);S.life=1;heroDamage({},99);assert(S.life>1&&S.saved,'revive');S.t=2;S.life=1;heroDamage({},99);assert(S.life===0,'double revive');
reset();S.l[0]=2;S.money=200;start();buy(1);update(.02);S.shield=false;update(.02);assert(S.blades.length===1,'shield disabled');S.shield=true;update(.02);assert(S.blades.length===1&&!S.blades[0].guard,'shield cannot create blades');
print('hero hp / revival / toggle OK')
reset();choose(0);S.qi=100;advanceBranch();
assert(S.l[0]===1&&S.qi===100,'early breakthrough');
S.w=2;S.mode='rest';openPane('shop',0);advanceBranch();
assert(S.l[0]===2&&S.qi===0&&limit(1)===2&&limit(0)===3,'advance or unlock');
S.qi=300;advanceBranch();assert(S.qi===300,'skip gate');
for(const gate of [7,12,17]){
 S.w=gate-1;S.mode='play';assert(!mayAdvance(0),'before gate');
 S.mode='rest';advanceBranch();
}
assert(S.qi===0&&S.l[0]===5,'final gate');
S.qi=100;assert(!mayAdvance(0),'tier overflow');openPane('shop',1);advanceBranch();
assert(S.qi===0&&S.l[1]===1&&limit(6)===2&&limit(7)===2,'second branch');
print('progression gates, saved energy and new discipline OK')

reset();choose(0);buy(0);toggle();
const original=S, originalSpeed=rate, originalClock=clock;
$('labBtn').onclick();
assert(lab&&S!==original&&S.money===9999,'practice isolation');
$('speed').onclick();clock+=10;buy(0);
$('reset').onclick();
assert(lab&&S.money===9999&&rank(0)===0,'restart practice only');
$('labBtn').onclick();
assert(!lab&&S===original&&paused&&S.money===6&&rank(0)===1,'restore campaign');
assert(rate===originalSpeed&&clock===originalClock&&$('speed').textContent===rate+'×','restore speed and animation time');
print('practice restart and campaign restore OK');

function encounter(){
 reset();choose(2);S.w=5;S.autoSeal=false;S.spawn=99;
 mob(0,0,true);const b=S.m[0];b.x=270;b.y=100;
 enemiesMove(.01);assert(b.wind>2.9,'boss windup');
 return b
}
let beast=encounter();
toggle();castSeal(3);loop(last+25);assert(S.charge&&beast.wind===2.99,'pause telegraph');
toggle();openPane('shop');loop(last+25);castSeal(2);assert(S.charge&&beast.wind===2.99,'shop freeze');openPane('');
enemiesMove(2.9);assert(S.hp===300,'early quake');enemiesMove(.1);
assert(S.hp===270,'quake impact');enemiesMove(.01);assert(S.hp===270&&!beast.wind,'single quake');
beast=encounter();castSeal(2);castSeal(3);assert(!S.charge&&!S.ward&&!beast.wind&&beast.stunned>0,'interrupt and shared charge');
for(let j=0;j<190;j++){S.t+=.02;enemiesMove(.02)}
assert(S.hp===300,'no delayed impact');
beast=encounter();hit(beast,1e6);enemiesMove(4);assert(S.hp===300,'dead boss');
beast=encounter();S.autoSeal=true;beast.wind=.5;autoCast();enemiesMove(.6);
const pet=S.pets[0];hurt(pet,20);heroDamage(beast,20);
assert(S.hp===300&&S.life===200&&pet.h===pet.max&&!S.charge,'auto shield');
S.t=4.01;hurt(home,20);assert(S.hp===280,'ward expired');
start();assert(S.charge&&!S.ward,'next wave reset');
castSeal(2);assert(S.charge,'empty cast');
print('seal timing, interrupt, ward, auto and reset OK');
// Field transitions are independent of the old rest screen.
reset();S.field={scale:1,boss:true,lord:0,power:1};S.l=[2,0,0,0];start()
const origin=S.hero
S.left=0;S.dead=[{age:0}];S.hero.x=240
update(.01)
assert(S.w===2&&S.mode==='play'&&S.m.length===1&&S.dead.length&&S.hero===origin&&S.hero.x===240,'continuous field')
S.m=[];S.left=0;S.w=4;start();S.spawn=99;S.autoSeal=false;S.hp=0
mob(0,0,true);const duelBoss=S.m[0];duelBoss.y=150;duelBoss.x=270
update(.02)
assert(S.duel&&S.hero.y<510&&S.mode==='play','pursuit without shrine')
const lifeBefore=S.life
duelBoss.wind=.005;enemiesMove(.01)
assert(S.life<lifeBefore&&S.hp===0,'boss hits hero directly')
S.hero.y=180;duelBoss.cd=0;duelBoss.swing=null;enemiesMove(.01)
assert(duelBoss.swing.target===S.hero,'boss targets hero')
print('Seamless field transition, pursuit, duel target and damage OK')

// Field-only basic attack and independent skills must also work without first-node purchases.
for(const l of [[0,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[2,1,1,1]]){
 reset();S.field={scale:1,power:1};S.l=l;S.learn=[...Array(24)].map((_,i)=>i%6===2&&l[floor(i/6)]?1:0);start()
 S.autoSeal=false
 for(let j=0;j<600;j++){update(1/60);if(j%30===0)draw()}
 assert(S.k>0,'Field cannot attack '+l)
 if(l.every(Boolean))assert(S.chosen.length===0&&!S.blades.length&&!S.casts&&!S.pets.length,'Four independent schools')
}
print('No-skill attack, non-sword builds and independent field skills OK')
reset();S.field={scale:1,power:1,puppets:[8]};S.l=[0,0,5,0];start()
S.left=0;S.m=[];mob(0,0,false,0)
const entering=S.m[0];entering.x=270;entering.y=35
Object.assign(S.pets[0],{x:270,y:70,spawn:0})
for(let i=0;i<60;i++)enemiesMove(1/60)
assert(entering.y>55,'Enemy stopped above targeting line')
print('Puppet at spawn cannot stall a wave OK')

for(const count of [0,1,2]){
 reset();S.field={scale:1,power:1,swordCount:count};S.l=[2,0,0,0];S.learn[1]=1;start()
 update(.02)
 assert(S.blades.length===count&&S.blades.filter(b=>b.guard).length===(count>=2?2:0),'Owned blade count '+count)
}

// No hidden tiers from passive skills, even with high legacy discipline levels.
for(const count of [0,1,2,4]){
 reset();S.field={scale:50,power:1,talismanCount:count,puppets:count?[6]:[]}
 S.l=[0,5,5,5];S.learn[8]=3;S.learn[19]=1;start();S.autoSeal=false
 assert(lifeMax()===200&&S.pets.length===(count?1:0)&&(!count||S.pets[0].kind===6),'Implicit body bonus or puppet swap')
 S.m=[];mob(0,0,false,0);S.m[0].y=240;S.spawn=50;S.casts=2;S.cd[1]=0;S.pulse=0
 update(.01)
 assert(S.p.filter(p=>p.row===10).length===count&&S.pulse===0,'Unexpected talisman count or body pulse')
 assert(S.p.every(p=>p.row!==10||p.l===1),'Bonus fire tiers')
}
print('Talisman bounds, puppet identity and body passives OK')
