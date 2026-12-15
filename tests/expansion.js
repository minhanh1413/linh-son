bake();
function assert(x,name){if(!x)throw Error(name)}
reset();choose(0);
assert(LS.available&&LS.valid(meta.save),'initial save');
S.hp=179;S.life=115;S.w=15;S.mode='rest';S.cleared=15;
rewardWave();checkpoint();
assert(S.offers.length===2&&LS.valid(meta.save),'dual reward');
let snapshot=JSON.parse(shelf['linhson.run.7']).save;
assert(!LS.valid({...snapshot,gear:null})&&!LS.valid({...snapshot,offers:[[{}]]}),'corrupt save');
meta.save=snapshot;reset();resumeRun();draw();
assert(S.hp===179&&S.life===115&&S.w===15&&S.offers.length===2,'restore rest');
meta.priority=3;loop(20);assert(S.rest===9,'manual wait');meta.priority=0;
autoPick();assert(S.fates.length===1&&S.offers.length===1,'fortune');
autoPick();assert(S.relics.length===1&&S.offers.length===0,'relic');
start();const savedHP=S.hp;S.hp=1;reset();resumeRun();
assert(S.hp===savedHP&&S.w===16&&S.relics.length===1,'no duplicate wave bonus');
$('labBtn').onclick();const keep=JSON.stringify(meta.save);test(2,4);assert(JSON.stringify(meta.save)===keep,'lab save pollution');$('labBtn').onclick();
print('Save / resume / reward queue / lab isolation OK');
reset();choose(0);S.l=[2,2,2,2];syncBuild();assert(!S.chosen.length,'synergy prerequisites');
for(let i=0;i<4;i++)S.learn[i*6]=1;
syncBuild();syncBuild();assert(S.chosen.length===6,'all pairs exactly once');
S.fates=[0,1,2,3,4,5,6,7];S.w=5;start();
assert(S.blades.length===3&&price(0)===19&&lifeMax()===208,'build modifiers');
const pet=S.pets[0];hurt(pet,9999);assert(pet.revive===2.5,'revive haste');
S.life=1;heroDamage(null,100);assert(S.life>0&&S.revived,'one revival');
S.fates=[];S.chosen=[];S.relics=[{id:6,tier:3}];S.pill=5;S.money=0;refine();
assert(S.money===12&&S.pill===3,'refine');
for(let i=0;i<8;i++){
 S.relics=[{id:i,tier:3}];S.m=[];S.w=10;mob(0,0,false,4);
 S.m[0].y=280;S.m[0].h=5000;S.t=10;S.souls=6;S.timers={};
 interactions(.016,S.m);draw();assert(power(i)===3,'relic '+i)
}
S.relics=[0,1,2].map(id=>({id,tier:3}));S.mode='rest';S.offers=[[{id:4,kind:'r',tier:5}]];
take(0,1);assert(S.relics.length===3&&power(4)===5&&!power(1),'replace');
print('Six links, run modifiers and eight relics OK');
for(let i=0;i<4;i++){
 reset();choose(3);S.autoSeal=false;S.w=(i+1)*5;mob(0,0,true);const e=S.m[0];e.y=120;
 for(let j=0;j<181;j++)enemiesMove(1/60);draw();
 if(i===1)assert(S.m.length===3&&S.m[1].minion,'clones');
 if(i===2)assert(S.zones.length===2&&S.m.length===3,'poison');
 if(i===3){deal(e,1e7);assert(e.phase&&e.h===e.max/2,'phase gate');draw()}
}
reset();choose(1);S.w=3;S.mode='play';S.spawn=999;S.left=0;
for(let i=0;i<17;i++){mob(0,0,false,i===0?9:0);deal(S.m.at(-1),99999)}
for(const m of S.m)if(m.minion)deal(m,9999);
S.loot.forEach(collect);assert(S.qi===50,'no extra summon qi');
S.loot=[];S.dead=[];S.w=20;S.endless=true;update(.016);assert(S.mode==='rest','endless');
start();assert(S.w===21,'wave 21');
S.hp=0;update(.016);const points=meta.points;settle();assert(points===meta.points&&!meta.save,'settle once');
meta.points=200;
for(let i=0;i<unlocks.length;i++)equip(i);
assert(!meta.gear.includes(7)&&meta.owned.includes(7),'hero opt-in');
equip(7);reset();choose(0);assert(gear(7)&&S.map===1&&S.endless&&S.level===2,'permanent unlocks');
for(let j=0;j<120;j++){update(.016);draw()}
openPane('build');openPane('hall');openPane('');
print('Boss skills, minion economy, endless, unlocks & character OK');
S.mode='won';S.cleared=20;settle();
globalThis.LinhSonReward={ready:true,show:async()=>({earned:false})};
(async()=>{
 const before=meta.points,base=S.earn;
 await $('ad').onclick();assert(meta.points===before,'cancel reward');
 globalThis.LinhSonReward.show=async()=>({earned:true});
 await $('ad').onclick();await $('ad').onclick();
 assert(meta.points===before+base,'one reward only');
 print('Reward adapter cancellation and duplicate protection OK')
})().catch(e=>print('FAIL',e));
