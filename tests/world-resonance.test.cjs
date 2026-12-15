const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={},events={};
const node=()=>({clientWidth:390,clientHeight:844,isConnected:true,hidden:true,innerHTML:'',
  addEventListener(k,f){events[k]=f},getClientRects(){return [1]},
  getContext(){return {}},getBoundingClientRect(){return {width:390,height:844,left:0,top:0}},style:{setProperty(){}},classList:{contains:()=>false},
  querySelector(){return null},setAttribute(){},contains(){return false},append(){},replaceChildren(){}});
let picker,blob,storageFail=false;
const doc={hidden:false,getElementById:id=>nodes[id]??=node(),querySelector:()=>node(),querySelectorAll:()=>[],createElement(tag){const n=node();n.click=()=>{if(tag==='input')picker=n};return n},addEventListener(k,f){events[k]=f}};
let current,run,cast=0,chosen=null,liveSeals=null;
const old={lv:0,xp:0,gold:45,builds:[[1,1,0,0],[0,1,0,0],[0,0,1,0]],slot:0};
const ctx=vm.createContext({console,document:doc,navigator:{},Blob,URL:{createObjectURL(b){blob=b;return 'blob:test'},revokeObjectURL(){}},localStorage:{
 getItem:key=>key==='linhson.world.1'?JSON.stringify(old):null,setItem:(key,s)=>{if(storageFail)throw Error('quota');if(key==='linhson.world.1')current=JSON.parse(s)}
},LS:{sound(){}},setTimeout(){},setInterval(){},clearTimeout(){},clearInterval(){},queueMicrotask,requestAnimationFrame(){},
addEventListener(k,f){events[k]=f},performance:{now:()=>0}});
ctx.window=ctx;ctx.LinhAnimation={load:()=>Promise.reject(Error("image intentionally unavailable"))};
ctx.fieldEngine={names:['Kiếm','Phù','Khôi','Thể'],glyph:()=>'',arts:[],
 ready:()=>true,wave:()=>1,leave(){},run(f,l,learn){run={f,l,learn}},resonanceStatus:()=>chosen,
 setFieldSeals(v){liveSeals=v},castResonance(){cast++;return true}};
for(const p of ['js/resonance.js','js/combo-skill-catalog.js','js/cast-preview-catalog.js','js/hunts.js','js/field-gear.js','js/world-backup.js','js/world.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
events.DOMContentLoaded();
const command=cmd=>events.click({target:{closest:()=>({dataset:{do:cmd}})}});
assert.match(nodes.ticker.innerHTML,/Hành trình/);
command('journey');assert.match(nodes.popup.innerHTML,/0 \/ 6 mốc/);
command('journey-map');assert.equal(current.filter,2);
command('tab:1');command('combo');assert.match(nodes.popup.innerHTML,/Kiếm · Phù/);
assert.equal(current.comboByPair['01'],undefined);
command('equip-combo:0');assert.equal(current.comboByPair['01'],'LS-COMB-001');
assert.match(nodes.popup.innerHTML,/Gỡ liên kích/);
command('combo-auto');assert.equal(current.autoCombo,true);assert.equal(ctx.journey.autoResonance(),false);
command('settings');command('toggle-field-seal');assert.equal(current.manualSeals,true);assert.equal(liveSeals,false);
command('tab:2');chosen={name:'Test Chiêu',meter:100,ready:true,used:false};
command('pick:1');assert.equal(run.f.resonance,'LS-COMB-001');assert.equal(run.f.autoSeal,false);assert.equal(nodes.fieldCombo.hidden,false);
assert.equal(nodes.fieldCombo.disabled,false);command('combo-cast');assert.equal(cast,1);
const before=current.gold;const xp=current.xp;
ctx.journey.finish(true,7);assert.match(nodes.popup.innerHTML,/Lịch luyện hoàn tất/);
assert.equal(current.gold-before,current.lastBattle.gold);assert.equal(current.xp-xp,current.lastBattle.xp);
assert.equal(current.lastBattle.k,7);assert.equal(current.lastBattle.win,true);
const valid=JSON.stringify(current);ctx.journey.finish(true,7);assert.equal(JSON.stringify(current),valid);
command('tab:2');command('pick:1');ctx.journey.finish(false,2);assert.match(nodes.popup.innerHTML,/Không có chiến lợi phẩm/);
assert.equal(current.lastBattle.gold,0);assert.equal(current.lastBattle.win,false);
assert.match(nodes.kit.innerHTML,/Dị thú/);command('patrol');
assert.match(nodes.popup.innerHTML,/Thỏ Mực/);assert.match(nodes.popup.innerHTML,/Mở ở Luyện Khí 12/);
const previousRun=run;command('hunt:C06');assert.equal(run,previousRun);
command('hunt:C01');assert.equal(run.f.hunt,'C01');assert.equal(nodes.fieldLoop.hidden,true);
command('loop');assert.equal(current.auto,false);
const patrolStart=current.gold;ctx.journey.finish(true,9);
assert.equal(current.huntWins.C01,true);assert.equal(current.lastBattle.firstPatrol,8);
assert.equal(current.lastBattle.gold,current.gold-patrolStart);assert.match(nodes.popup.innerHTML,/Thưởng thắng đầu/);
assert(!current.history.some(f=>f.hunt));assert.equal(current.wins['patrol-C01'],undefined);
command('hunt:C01');ctx.journey.finish(true,9);
assert.equal(current.lastBattle.firstPatrol,0);assert.equal(current.huntWins.C01,true);
assert.equal(current.patrolLoot.join(','),'C01');
command('journey');assert.match(nodes.popup.innerHTML,/Nhận pháp bảo đang chờ/);
assert.match(nodes.popup.innerHTML,/3 \/ 6 mốc/);
command('tab:4');assert.match(nodes.screen.innerHTML,/Mặc Trúc Kiếm/);
command('claim-relic:C01');
const sword=current.bag.findIndex(g=>g.relic==='C01');
assert(sword>=0);assert.equal(current.patrolLoot.length,0);
command('claim-relic:C01');assert.equal(current.bag.filter(g=>g.relic==='C01').length,1);
command('scrap:'+sword);assert.equal(current.bag[sword].relic,'C01');
command('item:'+sword);assert.match(nodes.popup.innerHTML,/Kiếm tâm/);
command('wear:'+sword);assert.equal(current.gear[0].relic,'C01');
command('best');assert.equal(current.gear[0].relic,'C01');
command('tab:2');command('hunt:C01');
assert.equal(run.f.worn[0].relic,'C01');ctx.journey.finish(false,1);
command('tab:4');command('bag-filter:2');
assert.match(nodes.screen.innerHTML,/Pháp ấn/);
const regular=current.bag.findIndex(g=>!g.relic);
assert(regular>=0);const ore=current.ore;
command('gear-lock:'+regular);command('scrap:'+regular);
assert.equal(current.bag[regular].locked,true);assert.equal(current.ore,ore);
command('gear-lock:'+regular);command('confirm-scrap:'+regular);
assert.match(nodes.popup.innerHTML,/Nhận 2 linh quặng/);
command('scrap:'+regular);assert.equal(current.ore,ore+2);
console.log('Existing save loaded; equip, field HUD, valid cast path, actual rewards, duplicate settlement and defeat verified');

(async()=>{
 command('settings');assert.match(nodes.popup.innerHTML,/Sao lưu Thiên Địa/);
 command('backup');command('backup-download');assert(blob);
 const raw=await blob.text();
 const currentSave=JSON.stringify(current);const provisional=JSON.parse(raw);
 assert(!raw.includes('lat')&&!raw.includes('GPS'));
 assert.equal(provisional.profile.gear[0].relic,'C01');
 provisional.profile.gold=987;
 provisional.profile.home={lat:12,lon:36};provisional.profile.__proto__={injected:true};
 const incoming=JSON.stringify(provisional);
 const m=ctx.LinhWorldBackup;
 assert.equal('home' in m.decode(incoming),false);
 assert.throws(()=>m.decode(raw.replace('"version": 1','"version": 2')));
 assert.throws(()=>m.decode('a'.repeat(m.MAX_BYTES+1)));
 const invalid=JSON.parse(raw);invalid.profile.learn[5]=99;
 assert.throws(()=>m.decode(JSON.stringify(invalid)));
 command('backup-pick');assert(picker);
 picker.files=[{size:incoming.length,text:async()=>incoming}];await picker.onchange();
 assert.match(nodes.popup.innerHTML,/Xác nhận thay tiến độ/);
 assert.equal(JSON.stringify(current),currentSave);
 storageFail=true;command('backup-apply');assert.equal(JSON.stringify(current),currentSave);
 assert.match(nodes.notice.textContent,/giữ nguyên/);
 storageFail=false;command('backup-apply');
 assert.equal(current.gold,987);assert.equal(current.home,old.home??null);
 assert.equal(current.auto,false);assert.equal(current.farm,null);
 command('tab:2');command('hunt:C01');assert.equal(run.f.worn[0].relic,'C01');ctx.journey.finish(false,0);
 console.log('Portable save roundtrip, no GPS fields, strict version/data checks, explicit apply and rollback on quota failure verified');
})().catch(e=>{console.error(e);process.exitCode=1});
