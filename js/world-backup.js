/* Portable world progress. Intentional allowlist: never export coordinates, history text or GPS settings. */
(function(root){
 "use strict";
 const FORMAT='linh-son.thien-dia',VERSION=1,MAX_BYTES=128*1024;
 const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const check=(ok,field)=>{if(!ok)throw Error(field)};
 const nums=(value,n,min,max,key)=>{
  check(Array.isArray(value)&&value.length===n&&value.every(x=>int(x,min,max)),key);
  return [...value];
 };
 const patrol=id=>typeof id==='string'&&/^C0[1-6]$/.test(id);
 const relicSlots={C01:0,C02:2,C03:1,C04:1,C05:0,C06:2};
 function equipment(o,key){
  check(obj(o)&&int(o.type,0,2)&&int(o.power,0,10000000),key);
  const g={type:o.type,power:o.power};
  if(o.locked===true)g.locked=true;
  if(o.relic!==undefined){check(patrol(o.relic)&&relicSlots[o.relic]===o.type,key);g.relic=o.relic}
  return g;
 }
 function contents(p){
  check(obj(p),'profile');
  const d={};
  for(const [k,cap] of Object.entries({lv:29,chapter:8,gold:1e9,ore:1e9,runs:1e8,dew:10,slot:2,dewTime:8640000000000000})){
   check(int(p[k],0,cap),k);d[k]=p[k];
  }
  const cap=25+35*d.lv+5*d.lv*d.lv;
  check(Number.isFinite(p.xp)&&p.xp>=0&&p.xp<=cap,'xp');d.xp=p.xp;
  for(const [k,n,min,max] of [['seeds',12,0,1e9],['herbs',12,0,1e9],['pills',6,0,1e9],['pages',6,0,1e9],['books',6,0,1],['learn',24,0,5],['schools',4,1,5]])
   d[k]=nums(p[k],n,min,max,k);
  check(Array.isArray(p.builds)&&p.builds.length===3,'builds');
  d.builds=p.builds.map(v=>nums(v,4,0,1,'builds'));
  check(d.builds.every(build=>build.reduce((a,b)=>a+b,0)<=2)&&d.builds[d.slot].some(Boolean),'active build');
  check(Array.isArray(p.gear)&&p.gear.length===3,'gear');
  d.gear=p.gear.map((g,i)=>{if(g===null)return null;const out=equipment(g,'gear');check(out.type===i,'gear slot');return out});
  check(Array.isArray(p.bag)&&p.bag.length<=60,'bag');d.bag=p.bag.map(g=>equipment(g,'bag'));
  check(Array.isArray(p.plants)&&[6,9,12,15].includes(p.plants.length),'plants');
  d.plants=p.plants.map(g=>{
   if(!g)return 0;
   check(obj(g)&&int(g.id,0,11)&&int(g.end,0,8640000000000000),'plants');return {id:g.id,end:g.end};
  });
  check(Array.isArray(p.queue)&&p.queue.length<=3,'queue');
  d.queue=p.queue.map(q=>{
   check(obj(q)&&int(q.id,0,5)&&int(q.end,0,8640000000000000)&&int(q.n,1,2),'queue');return {id:q.id,end:q.end,n:q.n};
  });
  check(d.queue.every((q,i)=>!i||q.end>=d.queue[i-1].end),'queue order');
  const comboByPair={};
  for(const pair of ['01','02','03','12','13','23']){
   const id=p.comboByPair?.[pair];
   if(typeof id==='string'&&/^LS-COMB-(00[1-9]|0[1-4][0-9]|050)$/.test(id))comboByPair[pair]=id;
  }
  d.comboByPair=comboByPair;d.autoCombo=p.autoCombo===true;
  d.huntWins={};
  for(let i=1;i<=6;i++){const id='C0'+i;if(p.huntWins?.[id]===true)d.huntWins[id]=true}
  const equippedRelics=[...d.gear,...d.bag].filter(g=>g?.relic).map(g=>g.relic);
  check(new Set(equippedRelics).size===equippedRelics.length,'duplicate relic');
  d.patrolLoot=Array.isArray(p.patrolLoot)?[...new Set(p.patrolLoot.filter(id=>patrol(id)&&d.huntWins[id]&&!equippedRelics.includes(id)))]:[];
  d.patrolRewardVersion=p.patrolRewardVersion===1?1:0;
  return d;
 }
 function encode(p){return JSON.stringify({format:FORMAT,version:VERSION,profile:contents(p)},null,2)}
 function decode(raw){
  check(typeof raw==='string'&&raw.length>0&&raw.length<=MAX_BYTES,'file size');
  const doc=JSON.parse(raw);check(obj(doc)&&doc.format===FORMAT&&doc.version===VERSION,'format/version');
  return contents(doc.profile);
 }
 root.LinhWorldBackup=Object.freeze({encode,decode,MAX_BYTES});
})(typeof globalThis==='undefined'?window:globalThis);
