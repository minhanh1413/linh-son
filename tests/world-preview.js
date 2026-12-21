// Run with JavaScriptCore in the repository root. No browser save is read.
const window=globalThis, navigator={}, events={},nodes={},frames=[]
let calls=0,saved
const localStorage={getItem:()=>null,setItem:(key,v)=>saved=JSON.parse(v)}
const performance={now:()=>0}
function addEventListener(k,fn){events[k]=fn}
function requestAnimationFrame(f){frames.push(f)}
function queueMicrotask(fn){Promise.resolve().then(fn)}
function setInterval(){}
function setTimeout(){}
function clearTimeout(){}
function node(){
 return {clientWidth:390,clientHeight:844,isConnected:true,hidden:true,
  append(){},querySelector:()=>null,addEventListener, getContext:()=>ctx,style:{setProperty(){}},innerHTML:'',
  classList:{contains:()=>false},getBoundingClientRect(){return {width:390,height:844,top:0,left:0}},getClientRects(){return []},setAttribute(){},contains:()=>false}
}
const document={createElement:node,getElementById:id=>nodes[id]??=node(),querySelector:()=>node(),addEventListener}
const ctx={save(){},translate(){},restore(){},clearRect(){},drawImage(img,x,y,w,h){
 if(x+w>img.width||y+h>img.height)throw Error('Invalid frame '+img.src)
 calls++
}}
class Image{
 set src(path){
  const data=new DataView(readFile(path,'binary').buffer)
  this.width=data.getUint32(16);this.height=data.getUint32(20);this.onload()
 }
}
load('js/animation.js')
load('js/skill-preview-catalog.js')
load('js/systems.js')
LS.sound=()=>{}
window.fieldEngine={names:['A','B','C','D'],glyph:()=>'',arts:LinhSkillPreviews.map(c=>[c.label,1,10,()=>c.label])}
load('js/crafting.js')
load('js/equipment.js')
load('js/armory-ui.js')
load('js/world.js')
events.DOMContentLoaded()
function click(cmd){events.click({target:{closest:()=>({dataset:{do:cmd}})}})}
function check(cmd){
 const before=calls
 click(cmd);drainMicrotasks()
 for(let t=1;frames.length&&t<=16;t++)frames.shift()(t*250)
 if(calls-before<2||frames.length)throw Error('Failed playback '+cmd)
}
click('tab:1')
const initial=JSON.stringify(saved)
for(let i=0;i<24;i++){check('skill:'+i);check('replay');click('close')}
if(JSON.stringify(saved)!==initial)throw Error('Preview mutated save')
click('skill:0');click('close');drainMicrotasks()
if(frames.length)throw Error('Orphaned playback')
print('24 skill previews, replay, close, save isolation OK')

// Verify direct map encounters and return paths without changing a real save.
let launches=0,lastRun
Object.assign(fieldEngine,{ready:()=>true,wave:()=>1,leave(){},run(...args){lastRun=args;launches++}})
function checkField(active){
 if(nodes.atlas.hidden||nodes.realm.className.includes('battle')!==active||!nodes.shade.hidden)
  throw Error('Map visibility or modal regression')
}
click('tab:2');click('pick:1');checkField(true)
click('loop');click('minimize');checkField(false)
click('watch');checkField(true)
if(launches!==1)throw Error('Duplicate encounter')
click('loop');journey.finish(false,1);checkField(false)
click('pick:3');checkField(true);click('rest');checkField(false)
click('settings')
if(/GPS|Tháp|trang bị|Auto|Sân duyệt/.test(nodes.popup.innerHTML))throw Error('Legacy settings')
click('close')
click('tab:0')
if(!nodes.screen.innerHTML.includes('Dược viên')||/Luyện khí|Tàng kinh/.test(nodes.screen.innerHTML))throw Error('Residence')
click('tab:4')
if(/Mặc nhanh|trang bị|Rã đồ/.test(nodes.screen.innerHTML))throw Error('Equipment')
click('tab:1')
if((nodes.screen.innerHTML.match(/data-do="skill:/g)||[]).length!==24)throw Error('Tree')
// Check the default empty inventory before seeding a stocked save for slot tests.
for(const i of [1,7,13,20])click('learn:'+i)
click('tab:2');click('pick:1')
if(lastRun[1].join()!=='0,0,0,1'||lastRun[2].filter(Boolean).length!==1||
 !saved.learn[7]||!saved.learn[13]||saved.active.filter(Boolean).length!==1)throw Error('Missing resources must stay dormant')
click('rest')
localStorage.getItem=()=>JSON.stringify({lv:2,swordCount:2,talismanCount:1,puppets:[5]})
events.DOMContentLoaded()
click('tab:1')
for(const i of [2,7,13,20])click('learn:'+i)
if(nodes.screen.innerHTML.includes('Phối hợp')||saved.active.filter(Boolean).length!==4||saved.gold!==5)throw Error('Four schools')
click('tab:2');click('pick:1')
if(!lastRun[1].every(Boolean)||lastRun[2][0]||!lastRun[2][2])throw Error('Invalid independent skills')
journey.finish(true,65)
click('tab:1');click('learn:1')
if(!saved.learn[1]||saved.active[1])throw Error('Capacity overflow')
click('toggle:2');click('toggle:1')
if(saved.active[2]||!saved.active[1])throw Error('Swap')
click('tab:2');click('gate');const old=saved.gold
journey.finish(true,20)
if(saved.chapter!==1||saved.gold!==old+37)throw Error('First clear')
journey.finish(true,20)
if(saved.gold!==old+37)throw Error('Duplicate payout')
click('tab:1');click('toggle:2')
if(saved.active.filter(Boolean).length!==5)throw Error('New slot')
click('tab:2');click('pick:8')
if(!saved.ore||saved.gear||saved.bag||saved.builds)throw Error('Old inventory')
print('Local map, four schools, capacity, swap, first clear, simplified menu OK')

// Import the old three-preset save and reload without restoring discarded coordinates.
const legacy={gold:100,learn:Array(24).fill(1),slot:1,builds:[[1,0,0,0],[0,0,0,1]],schools:[1,1,1,2],
 gear:[{power:500},null,null],bag:[{type:1,power:10}],useGPS:true,home:{lat:1},area:{lat:1,items:[{lat:1}]},marks:[{lon:1}]}
let seedSave=JSON.stringify(legacy)
localStorage.getItem=()=>seedSave
events.DOMContentLoaded()
if(saved.active.filter(Boolean).length!==4||!saved.active[18]||saved.learn[0]!==1||saved.home||saved.marks.length||saved.area.lat||saved.useGPS)throw Error('Migration')
seedSave=JSON.stringify({...saved,equipmentV1:undefined,lv:25,swordCount:4,talismanCount:3,puppets:[6]})
events.DOMContentLoaded()
click('tab:1')
for(let i=0;i<24;i++)if(!saved.active[i])click('toggle:'+i)
click('tab:2');click('pick:1')
if(lastRun[0].swordCount!==4||lastRun[0].puppets.join()!=='6'||!lastRun[2].every(Boolean)||lastRun[0].power!==1.35+25*.09)throw Error('Full build or stale gear bonus')
click('loop');const runs=launches;journey.finish(true,80);drainMicrotasks()
if(launches!==runs+1)throw Error('Auto restart')
click('rest')
print('Old presets, local coordinates, all 24 skills, Auto and gear isolation OK')

// Garden pin is independent of map filters and does not start a combat run.
seedSave=JSON.stringify({gold:400})
events.DOMContentLoaded()
const gardenLaunches=launches
click('filter');click('filter')
if(!nodes.points.innerHTML.includes('gardenGate'))throw Error('No garden pin')
click('garden')
function countBeds(){return (nodes.gardenUI.innerHTML.match(/data-do="plot:/g)||[]).length}
if(!nodes.realm.className.includes('gardening')||countBeds()!==6||!nodes.screen.hidden||nodes.atlas.hidden)throw Error('Garden transition')
click('seeds');click('seed:3');click('plot:0')
if(saved.plants[0].id!==3||saved.seeds[3]!==0||!nodes.gardenUI.innerHTML.includes('phase1'))throw Error('Sowing')
click('plot:0');click('water:0')
if(saved.dew!==2||!nodes.gardenUI.innerHTML.includes('phase3'))throw Error('Water')
click('harvest')
if(saved.herbs[3]!==1||saved.seeds[3]!==2||saved.plants[0])throw Error('Garden harvest')
click('plant')
if(saved.plants.filter(Boolean).length!==2)throw Error('Mass planting')
for(let i=0;i<4;i++){click('extend');click('expand')}
if(countBeds()!==15||saved.gold!==40)throw Error('Expansion cap')
click('tab:2')
if(nodes.realm.className.includes('gardening')||nodes.atlas.hidden||launches!==gardenLaunches)throw Error('Garden return')
click('tab:0');click('garden')
if(countBeds()!==15||saved.plants[0].id!==3)throw Error('Garden shortcut')
click('tab:2')
print('Garden map, 6–15 beds, sowing, watering, harvesting and return OK')

click('garden');click('plot:0');click('water:0');click('plot:0');click('water:0')
click('plot:0');click('pluck:0')
if(saved.aged[3][100]!==1||saved.aged[3][50]!==1||saved.herbs[3]!==2)throw Error('Mature watering or single harvest')
click('brew');click('formula:2');click('watchRecipe:2')
if(saved.tracked!==2||!nodes.popup.innerHTML.includes('Ngọc Tủy Chi'))throw Error('Recipe tracking')
print('Age, second watering, single harvest and tracking OK')
