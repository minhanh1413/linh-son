const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={},events={};
const node=()=>({clientWidth:390,clientHeight:844,isConnected:true,hidden:true,innerHTML:'',
  addEventListener(k,f){events[k]=f},getClientRects(){return [1]},
  getContext(){return {}},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},style:{setProperty(){}},classList:{contains:()=>false},
  querySelector(){return null},setAttribute(){},contains(){return false},append(){},replaceChildren(){}});
const doc={hidden:false,getElementById:id=>nodes[id]??=node(),querySelector:()=>node(),querySelectorAll:()=>[],createElement:node,addEventListener(k,f){events[k]=f}};
let current,run,cast=0,chosen=null;
const old={lv:0,xp:0,gold:45,builds:[[1,1,0,0],[0,1,0,0],[0,0,1,0]],slot:0};
const ctx=vm.createContext({console,document:doc,navigator:{},localStorage:{
 getItem:key=>key==='linhson.world.1'?JSON.stringify(old):null,setItem:(key,s)=>{if(key==='linhson.world.1')current=JSON.parse(s)}
},LS:{sound(){}},setTimeout(){},setInterval(){},clearTimeout(){},clearInterval(){},queueMicrotask,requestAnimationFrame(){},
addEventListener(k,f){events[k]=f},performance:{now:()=>0}});
ctx.window=ctx;ctx.LinhAnimation={load:()=>Promise.reject(Error("image intentionally unavailable"))};
ctx.fieldEngine={names:['Kiếm','Phù','Khôi','Thể'],glyph:()=>'',arts:[],
 ready:()=>true,wave:()=>1,leave(){},run(f,l,learn){run={f,l,learn}},resonanceStatus:()=>chosen,
 castResonance(){cast++;return true}};
for(const p of ['js/resonance.js','js/combo-skill-catalog.js','js/world.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
events.DOMContentLoaded();
const command=cmd=>events.click({target:{closest:()=>({dataset:{do:cmd}})}});
command('tab:1');command('combo');assert.match(nodes.popup.innerHTML,/Kiếm · Phù/);
assert.equal(current.comboByPair['01'],undefined);
command('equip-combo:0');assert.equal(current.comboByPair['01'],'LS-COMB-001');
assert.match(nodes.popup.innerHTML,/Gỡ liên kích/);
command('combo-auto');assert.equal(current.autoCombo,true);assert.equal(ctx.journey.autoResonance(),false);
command('tab:2');chosen={name:'Test Chiêu',meter:100,ready:true,used:false};
command('pick:1');assert.equal(run.f.resonance,'LS-COMB-001');assert.equal(nodes.fieldCombo.hidden,false);
assert.equal(nodes.fieldCombo.disabled,false);command('combo-cast');assert.equal(cast,1);
const before=current.gold;const xp=current.xp;
ctx.journey.finish(true,7);assert.match(nodes.popup.innerHTML,/Lịch luyện hoàn tất/);
assert.equal(current.gold-before,current.lastBattle.gold);assert.equal(current.xp-xp,current.lastBattle.xp);
assert.equal(current.lastBattle.k,7);assert.equal(current.lastBattle.win,true);
const valid=JSON.stringify(current);ctx.journey.finish(true,7);assert.equal(JSON.stringify(current),valid);
command('tab:2');command('pick:1');ctx.journey.finish(false,2);assert.match(nodes.popup.innerHTML,/Không có chiến lợi phẩm/);
assert.equal(current.lastBattle.gold,0);assert.equal(current.lastBattle.win,false);
console.log('Existing save loaded; equip, field HUD, valid cast path, actual rewards, duplicate settlement and defeat verified');
