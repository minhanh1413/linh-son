// Isolated DOM + deterministic RAF. Validate each sampled source rectangle against actual PNG dimensions.
const harness=readFile('tests/world-preview.js').replace('frames.push(f)','return frames.push(f)').split("events.DOMContentLoaded()")[0].replace(/load\('([^']+)'\)/g,(_,path)=>";"+readFile(path)+";")
eval(harness+readFile('js/travel.js')+`
const images={},seen=new Set()
const wrists=[],gestures=new Set(),ambient=new Set()
let rendered=0,ms=0,run,store={lv:13,xp:9999,pills:[0,0,1,1,1,1],gold:5000,swordCount:2,marks:[{x:0,y:.5}]}
localStorage.getItem=()=>JSON.stringify(store)
performance.now=()=>ms
window.LinhLoad={ensure(label,urls){for(const u of urls)this.image(u);return false},image(src){
 if(!images[src]){
  const v=new DataView(readFile(src,'binary').buffer)
  if(src.endsWith('.jpg')){
   if(v.getUint16(0)!==65496)throw Error('bad JPEG')
   return images[src]={src,naturalWidth:1200,naturalHeight:1200}
  }
  images[src]={src,naturalWidth:v.getUint32(16),naturalHeight:v.getUint32(20)}
 }
 return images[src]
}}
const c=new Proxy({translate(x,y){if(x>130&&x<174&&y>170&&y<261)wrists.push([x,y])},measureText:()=>({width:60}),drawImage(im,...a){
 if(im.src.endsWith('/retreat.jpg'))rendered++
 if(im.src.endsWith('/seal.png'))gestures.add(a[0]+','+a[1])
 if(im.src.endsWith('/pond.png'))ambient.add(a[0]+','+a[1])
 seen.add(im.src.split('/').pop())
 if(a.some(n=>!isFinite(n)))throw Error('bad rectangle '+im.src+' '+a)
 if(a.length===8&&(a[0]<0||a[1]<0||a[0]+a[2]>im.naturalWidth+.01||a[1]+a[3]>im.naturalHeight+.01))throw Error('invalid '+im.src+' '+a)
}},{get:(o,k)=>o[k]||(()=>{})})
for(const id of ['journey','compass','worldScroll'])Object.assign(document.getElementById(id),{width:96,height:96,getContext:()=>c})
document.getElementById('realm').classList.toggle=()=>{};Object.assign(fieldEngine,{ready:()=>true,run:f=>run=f,wave:()=>1,leave(){}})
function expect(v,m){if(!v)throw Error(m)}
function click(cmd){events.click({target:{closest:()=>({dataset:{do:cmd}})}})}
function tick(n=1){while(n--&&frames.length)frames.shift()(ms+=40)}
function key(k,down=true){events[down?'keydown':'keyup']({key:k,preventDefault(){}})}
function persist(){events.pagehide();return saved.travelV1}
events.DOMContentLoaded()
tick()
expect(persist().marks.length===1,'legacy marks')
click('cross');expect(persist().region===0,'early sea')
key('d');tick(24);key('d',false);tick(12)
expect(persist().x>9.25,'run')
click('zen');tick(60);click('blades');tick(610)
expect(!nodes.shade.hidden&&gestures.size===2&&ambient.size===16,'idle gesture and living scene behind panel')
click('close');click('pattern')
rendered=0;wrists.length=0
for(let i=0;i<210;i++)frames.shift()(ms+=1000/60)
expect(rendered===210,'one draw per 60Hz frame')
const hand=wrists.filter(([x,y])=>x>=138&&x<=172&&y>=175)
expect(hand.length>=210&&new Set(hand.map(([x])=>x.toFixed(2))).size>90,'continuous wrist arc')
expect(Math.min(...hand.map(v=>v[1]))<190&&hand[hand.length-1][1]>250,'raise and return')
document.hidden=true;tick(10);document.hidden=false
expect(rendered===210,'no background paint')
let returnedIdle=false;window.roadBridge={};window.roadBridge.leaveVisit=()=>{returnedIdle=true};click('leaveZen');expect(returnedIdle,'leaveZen returns to idle');delete window.roadBridge
click('rise');tick(30);expect(saved.lv===14&&seen.has('seal.png')&&seen.has('aura.png'),'breakthrough')
click('skipRite');click('leaveZen');click('ride:8')
key('a');tick(20);key('a',false);tick(30)
expect(seen.has('flight.png')&&seen.has('ride.png'),'flying')
click('regions');click('close');click('hunt');tick(110);expect(run.name==='Rừng yêu thú'&&nodes.pilot.hidden,'arrival')
click('rest');tick(2)
click('zen');tick(60);click('blades');expect(nodes.popup.innerHTML.includes('eq:item:'),'actual equipped inventory')
click('close');click('leaveZen');tick(2)
store={...saved,lv:22,chapter:6}
frames.length=0;events.DOMContentLoaded();tick(2)
click('cross');tick(3)
expect(persist().region===1&&seen.has('sea.jpg'),'sea')
key('w');key(' ');tick(25);key('w',false);key(' ',false)
expect(persist().y<13,'fast flight')
click('zen');tick(30);click('revisit:4');tick(270)
expect(saved.lv===22,'replay side effect')
click('leaveZen');click('cross');tick()
expect(persist().region===0,'return')
nodes.atlas.clientWidth=320;nodes.atlas.clientHeight=568
events.resize();tick(4)
expect(nodes.journey.width===320&&nodes.journey.height===568,'resize')
const joy=nodes.joystick
joy.setPointerCapture=()=>{}
joy.getBoundingClientRect=()=>({left:0,top:0,width:90,height:90})
click('route:0');tick(6)
const x0=persist().x
joy.onpointerdown({clientX:86,clientY:45,pointerId:1});tick(10)
joy.onlostpointercapture();tick(8)
const x1=persist().x
expect(x1>x0,'joystick overrides route')
tick(8);expect(persist().x===x1,'stop after release')
click('route:0');tick(2);click('cross');tick(4)
expect(persist().x===14&&persist().y===16,'cancel route on sea entry')
click('tab:0');tick(2);expect(!frames.length,'orphan frame')
let paints=0,copies=0
window.OffscreenCanvas=class{
 constructor(width,height){Object.assign(this,{width,height,src:'buffer'})}
 getContext(){return {setTransform(){},drawImage(im){seen.add(im.src.split('/').pop());paints++}}}
}
const orig=c.drawImage
c.drawImage=(im,...a)=>{if(im.src==='buffer')copies++;orig(im,...a)}
click('homeZen');tick(65);expect(seen.has('home.jpg'),'home meditation')
const before=paints
tick(60)
expect(paints===before&&copies>=60,'stable background reused behind live animation')
delete window.OffscreenCanvas
click('leaveZen');click('tab:2');tick(3)
print('Travel: migration, region gate, movement, arrival, mount, orbit, meditation, rise and replay OK')
`)
