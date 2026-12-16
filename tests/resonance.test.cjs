const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const rules=require('../js/resonance.js');
const meta=fs.readFileSync('js/combo-skill-catalog.js','utf8');
const cat=JSON.parse(meta.slice(meta.indexOf('=')+1).trim().replace(/;$/,''));
const pairs=[[1,1,0,0],[1,0,1,0],[1,0,0,1],[0,1,1,0],[0,1,0,1],[0,0,1,1]];
assert.equal(new Set(pairs.flatMap(l=>rules.options(l,cat).map(x=>x.id))).size,50);
assert.equal(rules.resolve([0,1,1,0],'LS-COMB-001',cat),null);
assert.equal(rules.resolve([1,0,0,0],'LS-COMB-001',cat),null);
assert.equal(rules.gain(98,14),100);
const p=rules.capture({releaseMs:320},10,20,1);
assert(!rules.takeImpact(p,1.319)); assert(rules.takeImpact(p,1.32)); assert(!rules.takeImpact(p,2));
const context=vm.createContext({console,print:console.log,readFile:(p,enc)=>enc==='binary'?new Uint8Array(fs.readFileSync(p)):fs.readFileSync(p,'utf8')});
context.load=p=>vm.runInContext(fs.readFileSync(p,'utf8'),context,{filename:p});
const pre=fs.readFileSync('tests/smoke.js','utf8').split("load('js/game.js')")[0];
vm.runInContext(pre,context);vm.runInContext('let rng=24691; Math.random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296)',context);context.load('js/resonance.js');context.load('js/animation.js');context.load('js/combo-skill-catalog.js');context.load('js/cast-preview-catalog.js');context.load('js/hunts.js');context.load('js/field-gear.js');
const engine=fs.readFileSync('js/game.js','utf8');
const end=engine.lastIndexOf('Promise.all(pics.map');
assert(end>0);
vm.runInContext(engine.slice(0,end)+`
window._resonanceTests=()=>{
 const A=window.LinhResonance,C=window.LinhComboSkills;
 const check=(x,msg)=>{if(!x)throw Error(msg)};
 bake();reset();
 check(!window.fieldEngine.resonanceStatus()&&!castResonance(),'tower cannot cast');
 const field={level:1,scale:1,power:1,resonance:'LS-COMB-001'};
 const skills=[1,1,0,0],learn=Array(24).fill(0);
 window.fieldEngine.run(field,skills,learn);
 const s=S;check(s.resonance.meter===0,'must earn charge');
 check(!castResonance(),'reject low meter');
 const hitTarget={x:285,y:460,h:999,max:999,seed:1,type:0,minion:false};
 const outside={x:30,y:110,h:999,max:999,seed:2,type:0};s.m=[hitTarget,outside];
 s.resonance.meter=100;
 check(castResonance(),'cast ready');
 check(!castResonance(),'one cast per wave');
 const q=s.resonance.pending;check(hitTarget.h===999,'no damage before release');
 s.t=q.at-.001;tickResonance(0);check(hitTarget.h===999,'no early impact');
 s.t=q.at+.001;tickResonance(0);
 const hp=hitTarget.h;check(hp<999&&hitTarget.burn>0,'impact and selected pair effect');
 check(outside.h===999,'outside hit zone');
 tickResonance(1);check(hitTarget.h===hp,'no duplicate impact');
 check(s.fx.some(f=>f.resonanceClip?.id==='LS-COMB-001'),'atlas attached to cast');
 s.m=[];s.left=0;s.resonance.meter=35;
 s.resonance.pending={...q,at:s.t+10,applied:false};
 update(.01);
 check(s.w===2&&s.cleared===1&&s.m.length===1,'field wave advances without restart');
 check(!s.resonance.used&&!s.resonance.pending,'seamless field wave rearms and clears old impact');
 check(s.resonance.meter===35,'rearm keeps earned charge');
 s.resonance.used=true;
 start();check(!S.resonance.used&&!S.resonance.pending,'normal wave start also rearms');
 window.fieldEngine.run({...field,resonance:'LS-COMB-049'},skills,learn);
 check(!S.resonance,'wrong group cleanly rejected');
 reset();check(!resonanceStatus(),'leave clears state');
 const hunts=window.LinhHunts;
 let view='battle';$('realm').classList={contains:flag=>flag===view};$('shade').hidden=true;
 const key=(code,other={})=>document.onkeydown({code,key:code.slice(-1).toLowerCase(),target:{tagName:'BODY'},preventDefault(){},...other});

 check(hunts.catalog.length===6&&!hunts.encounter('C06',11)&&!hunts.encounter('BAD',30),'hunt catalog and gate');
 for(const h of hunts.catalog){
  window.fieldEngine.run({...field,hunt:h.id,resonance:''},skills,learn);
  check(S.hunt===h&&window.fieldEngine.totalWaves()===3,'select real hunt '+h.id);
  spawnEnemy();const m=S.m[0];
  check(m.hunt===h&&!m.elite,'opening guardian');
  S.m=[m];S.pets=[];m.y=home.y-20;m.x=home.x;m.cd=0;
  enemiesMove(.001);const hit=m.swing;
  check(hit?.duration===h.durationMs/1000&&hit.target===home,'guardian windup '+h.id);
  const hp=S.hp;enemiesMove(h.releaseMs/1000-.001);
  check(S.hp===hp&&!hit.fired,'no damage in anticipation '+h.id);
  enemiesMove(.002);check(S.hp<hp&&hit.fired,'damage at release '+h.id);
  check(h.id!=='C03'||m.plateUntil>S.t,'turtle armors on release');
  const hpAfter=S.hp;enemiesMove(.03);check(S.hp===hpAfter,'no duplicate strike');
  S.huntArt={body:{},fx:{}};unit(m,false);unit(m,false,.39);S.huntArt=null;
  window.journey={finish(win){check(win,'patrol settles as win');}};
  for(let w=2;w<=3;w++){
   S.m=[];S.left=0;S.dead=[];S.blades=[];update(.01);
   check(S.w===w&&S.m[0]?.hunt===h&&S.m[0]?.elite===(w===3),'guardian and designated elite '+w);
  }
  const elite=S.m[0];S.pets=[];S.p=[];S.m=[elite];
  elite.x=S.hero.x;elite.y=S.hero.y-10;elite.h=elite.max*.53;elite.cd=0;
  enemiesMove(.01);const heavy=patrolCharge(elite);
  check(heavy&&elite.furyUsed&&heavy.duration>h.durationMs/1000,'elite telegraphs once');
  check(heavy.duration*heavy.impact>=1.2,'at least 1.2 real seconds to react');
  sealHud();check($('bossHud').className==='danger','boss panel warns during windup');
  const lives=S.life;
  view='';key('KeyQ');check(S.charge&&elite.swing===heavy,'minimized field ignores Q');
  view='battle';$('shade').hidden=false;key('KeyQ');check(S.charge,'modal ignores Q');$('shade').hidden=true;
  key('KeyQ',{repeat:true});key('KeyQ',{ctrlKey:true});key('KeyQ',{target:{tagName:'INPUT'}});
  check(S.charge&&elite.swing===heavy,'repeat, modifier and typing do not use seals');
  key('KeyQ');

  check(!elite.swing&&!S.charge&&S.life===lives,'Q interrupts without retaliatory hit');
  elite.h=max(elite.h,1);elite.stunned=0;elite.cd=0;
  enemiesMove(.01);check(elite.swing&&!elite.swing.heavy,'countered heavy does not repeat');
  S.charge=true;key('KeyE');
  check(!S.charge&&S.ward>S.t&&shielded(S.hero),'E uses Hộ ấn in visible patrol');
  S.m=[];S.left=0;S.dead=[];S.blades=[];update(.01);
  check(S.mode==='won'&&S.cleared===3,'patrol stops after three');
 }
 window.fieldEngine.run(field,skills,learn);
 check(!S.hunt&&window.fieldEngine.totalWaves()===5,'normal field unmodified');
 const G=window.LinhFieldGear;
 const worn=['C01','C03','C02'].map(G.named);
 window.fieldEngine.run({...field,worn},skills,learn);
 check(S.fieldGear.crit===.06&&S.fieldGear.guard===.08&&S.fieldGear.charge===.25,'legendary passives snapshotted');
 S.m=[{...hitTarget,h:999,y:500}];tickResonance(1);
 check(S.resonance.meter===10,'seal accelerates charge');
 reset();check(!S.fieldGear,'world passives do not leak to tower');
 for(const speed of [1,2,3]){
  const actor={x:0,y:0},target={x:1,y:0},a=()=>actor.swing;
  let n=0;rate=speed;
  strike(actor,target,2.4,.5);a().heavy=true;
  for(let f=0;f<71;f++)for(let i=0;i<speed;i++)advance(actor,1/60,()=>n++);
  check(n===0,'no heavy hit before 1.2s at speed '+speed);
  for(let i=0;i<2*speed;i++)advance(actor,1/60,()=>n++);
  check(n===1&&a()?.fired,'heavy hit once at same real time '+speed);
 }
 rate=2;
 const actor={x:0,y:0};strike(actor,{x:1,y:0},2.4,.5);actor.swing.heavy=true;
 advance(actor,1.2,()=>{});rate=3;let contact=0;
 advance(actor,1.75,()=>contact++);check(!contact,'changing speed cannot skip remaining anticipation');
 advance(actor,.06,()=>contact++);check(contact===1,'release still lands after speed change');
 // Complete the entry battle four ways with real movement and attacks, without
 // manually clearing waves, equipping gear, learning extra skills or using Liên kích.
 for(let i=0;i<4;i++){
  const starter=[0,0,0,0];starter[i]=1;
  let result=null;window.journey={finish(win,k){result={win,k}}};
  window.fieldEngine.run({level:0,scale:.55,power:1.35,hunt:'C01'},starter,learn);
  for(let frames=0;frames<7200&&S.mode==='play';frames++)update(1/60);
  check(S.mode==='won'&&result?.win&&result.k===42,'starter '+i+' can finish without upgrades');
 }
};
})();`,context,{filename:'js/game.js'});
vm.runInContext('window._resonanceTests()',context);
console.log('50 compatible arts; 6 pair rules; cast gate, phase/rearm; six distinct patrols with three waves and timed strikes verified');
