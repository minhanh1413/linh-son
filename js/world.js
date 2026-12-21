addEventListener('DOMContentLoaded',()=>{
'use strict'
const $=id=>document.getElementById(id),engine=window.fieldEngine,main=document.querySelector('main'),testing=window.location?.hash==='#test-relics'&&('file:'===location.protocol||['localhost','127.0.0.1'].includes(location.hostname)),key=testing?'linhson.test.relics.1':'linhson.world.1',now=Date.now,minute=60000,hour=60*minute
const tabs=['Động phủ','Công pháp','Thiên Địa',null,'Túi trữ vật'],icons=[0,1,2,0,3]
const hudArt=i=>`<i class="hudArt" aria-hidden="true" style="background-position:${i%4*100/3}% ${i<4?0:100}%"></i>`
const C=window.LinhCraft,{herbs,names:recipes,pages:req}=C
const chapters=['Thất Huyền Môn','Thái Nam Cốc','Hoàng Phong Cốc','Huyết Sắc Cấm Địa','Yến Gia Bảo','Loạn Tinh Hải','Hư Thiên Điện','Trụy Ma Cốc']
const bosses=['Sơn Nhạc','Cửu Vĩ','Thiên Độc','Ma Tôn'],ranks=['Phàm Nhân','Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
const zeros=n=>Array(n).fill(0)
let p={born:now(),last:now(),dewTime:now(),xp:0,lv:0,gold:45,chapter:0,dew:3,plants:zeros(6),seeds:Array(12).fill(1),herbs:zeros(12),pills:zeros(6),pages:zeros(6),books:[1,0,0,0,0,0],queue:[],ore:0,swordCount:0,talismanCount:0,puppets:[],learn:zeros(24),active:null,area:null,farm:null,auto:false,training:true,wins:{},runs:0,quiet:false,low:false,collect:false,filter:0,log:[],target:-1,marks:[]}
if(testing){p.chapter=8;p.lv=29}
let broken=false
try{Object.assign(p,JSON.parse(localStorage.getItem(key)||'{}'))}catch{broken=true}
let tab=2,seed=0,view='',playing=false,next=0,started=0,toastId,offline='',showFight=false
// One slot per active technique. First clears and breakthroughs expand the same pool.
const A=window.Armory,capacity=()=>A.capacity(p)
const used=()=>p.equipmentV1?A.used(p):p.active.filter(Boolean).length
if(!Array.isArray(p.active)){
 const preferred=p.builds?.[p.slot]||[]
 p.active=Array(24).fill(false)
 for(let i=0;i<24&&used()<capacity();i++){
  if(p.learn[i]&&preferred[Math.floor(i/6)])p.active[i]=true
 }
 for(let i=0;i<24&&used()<capacity();i++)if(p.learn[i])p.active[i]=true
}
if(p.gear||p.bag||p.schools){
 // Keep dormant legacy purchases for rollback, never reapply equipment bonuses.
 p.legacy={gear:p.gear,bag:p.bag,schools:p.schools}
}
for(const k of ['gear','bag','schools','builds','slot','salvage','history','home','useGPS','restored'])delete p[k]
if(p.area?.items?.[0]?.x===undefined)p.area=null
p.marks=p.marks.filter(m=>Number.isFinite(m.x)&&Number.isFinite(m.y))
// Field resources are independent of learned techniques and cultivation.
p.puppets=Array.isArray(p.puppets)?p.puppets.filter(kind=>[5,6,7,8].includes(kind)):[]
if(!Number.isSafeInteger(p.talismanCount)||p.talismanCount<0)p.talismanCount=0
A.init(p);C.init(p)
if(testing)A.testKit(p)
function missing(i){
 const swords=A.need[i]
 if(swords>p.swordCount)return p.swordCount+'/'+swords+' phi kiếm'
 if(i>=6&&i<12&&!p.talismanCount)return 'Thiếu phù'
 if(i===8&&p.talismanCount<2)return 'Cần 2 phù'
 if(i>=12&&i<18&&!p.puppets.length)return 'Thiếu khôi lỗi'
 return ''
}
p.active=p.active.map((on,i)=>!!on&&!missing(i))
function loadout(){
 const learn=p.learn.map((n,i)=>p.active[i]&&!missing(i)?n:0)
 const levels=engine.names.map((_,j)=>learn.slice(j*6,j*6+6).some(Boolean)?1:0)
 if(p.swordCount)levels[0]=2
 return {levels,learn}
}
const rank=()=>p.lv===0?0:p.lv<=13?1:Math.min(5,2+Math.floor((p.lv-14)/4))
const stage=()=>ranks[rank()]+(!p.lv?'':p.lv<=13?' · '+p.lv:' · '+['Sơ kỳ','Trung kỳ','Hậu kỳ','Viên mãn'][(p.lv-14)%4])
const need=()=>25+35*p.lv+5*p.lv*p.lv
const itemIcon=(group,i,size=42,cl='wood')=>window.LinhDesign?.icon(group,i,size,cl)||''
const art=(i,size=42)=>`<i class="wood" style="--s:${size}px;background-position:${i%6*20}% ${Math.floor(i/6)*20}%"></i>`
const face=(file='hero',row=0,size=58,cols=6,count=cols,ms=1000)=>`<i class="actor" style="--s:${size}px;--n:${cols};--count:${count};--duration:${cols===16?2286:ms}ms;background-image:url(assets/sprites/${file}.png);background-position-y:-${row*size}px"></i>`
const bossFace=id=>id===0?face('demons',3,58):face('lords',id-1,58,6,2,400)
const avatar=()=>rank()>=4?'azure':'hero'
const motionPreference=window.matchMedia?.('(prefers-reduced-motion: reduce)')
const reduced=()=>p.quiet||p.low||motionPreference?.matches
function playPreview(clip){
 const canvas=$('skillStage')
 if(!canvas||!clip)return
 const fallback=$('skillFallback')
 const ctx=canvas.getContext('2d')
 const run=canvas.run=(canvas.run||0)+1
 const current=()=>run===canvas.run&&canvas.isConnected&&!($('shade').hidden)
 LinhAnimation.load('assets/sprites/'+clip.sheet+'.png').then(img=>{
  if(!current())return
  fallback.hidden=true;canvas.hidden=false
  const start=performance.now()
  function drawFrame(t){
   if(!current())return
   const still=reduced(),f=LinhAnimation.sampleClip(clip,still?clip.ms*.44:t-start)
   ctx.clearRect(0,0,256,256)
   LinhAnimation.paintCanvas(ctx,img,clip,f,128,128,256)
   if(!still&&!f.done)requestAnimationFrame(drawFrame)
  }
  drawFrame(start)
 }).catch(()=>{if(current()){canvas.hidden=true;fallback.hidden=false}})
}
function stageMarkup(label,fallback){
 return '<button class="skill-stage" data-do="replay" aria-label="Phát lại '+label+'"><span id="skillFallback">'+fallback+'</span><canvas id="skillStage" width="256" height="256" hidden></canvas><small>'+(reduced()?'Ảnh chiêu thức':'Chạm để phát lại')+'</small></button>'
}
let activeClip
const btn=(a,label,cl='',disable=false)=>`<button data-do="${a}" class="${cl}" ${disable?'disabled':''}>${label}</button>`
const line=(label,value)=>`<div class="pair"><span>${label}</span><b>${value}</b></div>`
const title=(a,b='')=>`<h2>${a}</h2><small>${b}</small>`
const time=t=>{let s=Math.ceil(Math.max(0,t)/1000);return s>3599?Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'′':Math.floor(s/60)+'′ '+s%60+'″'}
const clock=t=>`<span data-end="${t}">${time(t-now())}</span>`
function note(s){clearTimeout(toastId);$('notice').textContent=s;$('notice').hidden=false;toastId=setTimeout(()=>$('notice').hidden=true,2800)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(p));broken=false}
 catch{if(!broken)note('Không thể lưu tiến độ · Kiểm tra bộ nhớ trình duyệt');broken=true;p.auto=false}
}
function log(s){p.log.unshift(s);p.log.length=Math.min(12,p.log.length);note(s)}
function modal(name,html){$('shade').hidden=false;$('popup').innerHTML='<div class="popupTop"><button class="x" data-do="close" aria-label="Đóng">×</button></div>'+html;$('popup').scrollTop=0}
function close(){$('shade').hidden=true}
function gain(n){p.xp=Math.min(need(),p.xp+n)}
function grow(){return 10*minute}
function advance(t=now()){
 const dt=Math.max(0,t-p.last);p.last=t
 const drops=Math.floor((t-p.dewTime)/(2*hour))
 if(drops>0){p.dew=Math.min(5+rank(),p.dew+drops);p.dewTime+=drops*2*hour}
 C.settle(p,t,(id,n)=>log('Đã luyện '+recipes[id]+' ×'+n))
 if(p.training)gain(Math.min(8*hour,dt)/1000*(1+rank()*.35)/4)
 if(dt>minute){
  const f=p.farm,w=f&&p.wins[f.id],count=p.auto&&w?Math.floor(Math.min(8*hour,dt)*.65/Math.max(45000,w)):0
  if(count){const result=reward(f,count,true);offline=count+' lượt lịch luyện · '+result.gold+' linh thạch'+result.loot}
 }
}
function reward(f,count=1,idle=false){
 const before=p.gold,oldXP=p.xp,first=!idle&&f.story&&p.chapter===f.level&&p.chapter<chapters.length
 const n=f.level;p.gold+=count*(12+n*4);gain(count*(20+n*8));p.runs+=count;p.ore+=count
 if(first){p.chapter++;p.gold+=25}
 let loot='',drop
 for(let j=0;j<count;j++){
  const h=(p.runs-count+1+j+n)%12;p.herbs[h]++;p.seeds[h]++
  if(f.boss)C.reward(p,n,false)
  else if(!p.books[1])p.pages[1]++
  const x=A.loot(p,f,first&&j===0)
  if(x){drop=x;loot=' · '+A.name(x)}
 }
 if(!idle&&!f.story&&!f.boss&&p.equipmentV1.forest===1)loot+=' + Bí văn'
 if(p.equipmentV1.items.length>=120)loot+=' · Túi đầy, Auto dừng'
 return {first,loot,drop,gold:p.gold-before,xp:Math.floor(p.xp)-Math.floor(oldXP)}
}
function enterField(f,repeat){
 if(!engine.ready())return note('Đang nạp sprite…')
 if(playing||next)return go(2,'watch')
 if(engine.prepare?.(A.build(p),()=>enterField(f,repeat)))return
 p.auto=repeat
 begin(f,reduced()?0:.68)
 go(2,'watch')
}
function begin(f,intro=0){
 if(!engine.ready())return note('Đang nạp sprite…')
 if(engine.prepare?.(A.build(p),()=>{if(p.auto&&!playing){begin(f,intro);render()}}))return
 p.training=false;p.farm=f;playing=true;started=now();next=0
 const {levels,learn}=loadout()
 const scale=(.55+f.level*.28+(f.story ? .095*f.level**3 : 0))*(f.boss?1.3:1)
 const kit=A.build(p)
 engine.run({...f,steps:window.LinhMotion?.create(),artRank:Math.max(0,rank()-1),scale,kit,swordCount:p.swordCount,talismanCount:p.talismanCount,puppets:p.puppets.slice(),power:(1.35+p.lv*.09)*(1+kit.stats.atk/100)},levels,learn,intro)
 save()
}
function trial(id){
 if(!testing||!engine.ready())return note('Chờ tải hình ảnh')
 const x=p.equipmentV1.items.find(i=>i.id===id)
 if(id&&!x?.b)return
 const draft=JSON.parse(JSON.stringify(p))
 draft.active.fill(false)
 if(id){
  const e=draft.equipmentV1
  e.items=e.items.filter(i=>!A.portable(i.b)||i.id===id)
  const base=e.items.find(i=>i.k===1)||A.grant(draft,A.sword(1,0))
  e.worn=x.b===11?[id]:[base.id,...(A.portable(x.b)?[]:[id])]
 }
 const kit=A.build(draft)
 if(engine.prepare?.(kit,()=>trial(id)))return
 stop()
 p.farm={name:'Thử · '+(id?A.relics[x.b][0]:'Cả bộ'),boss:true,trial:true,level:7,lord:3}
 playing=true;p.training=false;started=now()
 engine.run({...p.farm,steps:window.LinhMotion?.create(),artRank:Math.max(0,rank()-1),kit,swordCount:kit.blades.length,scale:id?18:38,power:1.8},[kit.real?2:0,0,0,0],zeros(24))
 go(2,'watch')
}
function stop(){if(playing||next)engine.leave();playing=showFight=false;p.auto=false;next=0;p.training=true}
let returnRoad
window.journey={finish(win,k){
 if(returnRoad){const done=returnRoad;returnRoad=null;playing=false;showFight=false;p.farm=null;queueMicrotask(()=>{engine.leave();go(0);done(win)});return}
 if(!playing)return
 const f=p.farm;playing=false
 if(f.trial){p.training=true;showFight=false;p.farm=null;save();ui.act('eq:tab:1');note(win?'Hoàn tất thử pháp bảo':'Kết thúc thử pháp bảo');return}
 if(win){
  if(f.boss&&!f.story&&p.area){p.bossAt=now()+4*hour;p.area.items.find(m=>m.type==='boss').at=p.bossAt}
  const result=reward(f);p.wins[f.id]=Math.max(45000,now()-started)
  log(f.name+' · +'+result.gold+' thạch'+result.loot+(result.first?' · Vượt ải lần đầu'+' · +1 thần thức':result.xp?' · +'+result.xp+' tu vi':''))
  if(result.drop&&p.equipmentV1.items.includes(result.drop)){
   $('notice').innerHTML=ui.drop(result.drop)+(result.first?' · Vượt ải lần đầu':'')+
    (p.equipmentV1.forest===1&&!f.boss?' + Bí văn':'')+(p.equipmentV1.items.length>=120?' · Túi đầy':'')
  }
  if(f.boss&&!f.story)p.auto=false
  if(p.auto){
   next=now()
   // Restart after the engine has committed its result, never inside settle().
   queueMicrotask(()=>{if(next&&p.auto&&!playing&&!window.LinhLoad?.busy){begin(f);render()}})
  }
 }else{p.auto=false;log('Thất thủ · '+k+' yêu thú.')}
 if(!p.auto){p.training=true;showFight=false}
 save()
 if(broken){next=0;showFight=false;p.training=true}
 render()
}}
const ui=window.armoryUI({testing,get:()=>p,btn,line,title,modal,note,close,art,go,render,save,engine,chapters,bosses,
 commit(draft){
  localStorage.setItem(key,JSON.stringify(draft))
  p=draft
  if(p.area)markers=p.area.items
 }})
advance();save()
let pan=[0,0],zoom=1,markers=[],travel
function populate(){
 const items=p.area?.items||['herb','mob','herb','gate','ore','boss','herb','herb','ore','mob','herb','herb'].map((type,i)=>{
  const angle=i%6*Math.PI/3+(i<6?-.22:.32),r=i<6?.46:.86
  return {type,i,x:r*Math.cos(angle),y:r*Math.sin(angle),h:(Math.floor(now()/(15*minute))+i)%12,at:type==='boss'?(p.bossAt||0):0}
 })
 for(const [m,x,y] of [[4,.03,-1.13],[5,-1.08,.41],[6,.89,-.81]]){
  if(!items.some(it=>it.m===m))items.push({type:'mineral',i:items.length,x,y,m,at:0})
 }
 p.area={items};save()
}
function scale(){return Math.min($('atlas').clientWidth*.455,Math.max(140,($('atlas').clientHeight-210)*.5))*zoom}
function paint(){
 if(tab!==2||!p.area)return
 if(travel){markers=p.area.items;lastRipe=ripeCount();travel.build();return}
 const m=$('atlas'),w=m.clientWidth,h=m.clientHeight,s=scale(),x=w/2+pan[0],y=h*.49+pan[1]
 m.style.backgroundPosition='calc(50% + '+pan[0]*.3+'px) calc(50% + '+pan[1]*.3+'px)'
 let markup=''
 const put=(a,b,html,cl='')=>{markup+=`<div class="pin ${cl}" style="left:${x+a*s}px;top:${y+b*s}px">${html}</div>`}
 for(const radius of [1,.61])put(0,0,`<div class="halo" style="width:${2*radius*s}px"></div>`)
 markers=p.area.items
 for(const item of markers){
  const {type,i,h,at,x:a,y:b}=item
  if(at>now()||p.filter===1&&!['ore','herb','mineral'].includes(type)||p.filter===2&&['ore','herb','mineral'].includes(type))continue
  const name=item.m?A.mats[item.m]:type==='gate'?chapters[Math.min(7,p.chapter)]:type==='boss'?bosses[rank()%4]:type==='mob'?'Yêu thú':type==='ore'?'Linh quặng':herbs[h]
  const pic=item.m?itemIcon('material',item.m,37):type==='gate'?art(27,51):type==='boss'?bossFace(rank()%4):type==='mob'?face('spirits',0,46):itemIcon(type==='ore'?'material':'herb',type==='ore'?1:h,38)
  put(a,b,btn('pick:'+i,pic+`<small>${name}</small>`,type+((type==='herb'&&h===p.target)||ui.mark(item,rank())?' hunt':'')))
 }
 const ready=ripeCount();lastRipe=ready
 put(...gardenPin,btn('garden',botanical(14)+'<small>Dược viên'+(ready?' · '+ready:'')+'</small>','gardenGate'+(ready?' ready':'')))
 for(const [j,m] of p.marks.entries())put(m.x,m.y,btn('unmark:'+j,art(28,35),'hut'))
 put(0,0,btn('profile',face(avatar(),0,68,16)+ui.orbit(),'me'))
 $('points').innerHTML=markup
}
function pick(i,automatic=false,replay){
 const item=markers[i];if(!item||item.at>now())return
 const {type,h}=item
 if(type==='herb'||type==='ore'||item.m){
  if(type==='herb'){p.herbs[h]++;p.seeds[h]++;item.h=(h+5)%12}else if(item.m)p.equipmentV1.m[item.m]++;else{p.ore+=3;p.equipmentV1.m[3]++}
  item.at=now()+(type==='herb'?15:30)*minute
  if(!automatic)note(type==='herb'?herbs[h]+' +1 · Hạt +1':item.m?A.mats[item.m]+' +1':'Linh quặng +3 · Huyền Thiết +1')
  if(!automatic)burst(0,$('points').querySelector('[data-do="pick:'+i+'"]'),'world_fx',94);LS.sound('loot');save();paint();hud();return
 }
 const story=type==='gate',boss=type==='boss',level=story?Math.min(7,p.chapter,replay??8):rank(),lord=level%4
 enterField({id:type+level,story,boss:boss||story,level,lord,name:story?chapters[level]:boss?bosses[lord]:'Rừng yêu thú'},false)
}
function life(name,selector){
 queueMicrotask(()=>window.lifeAnimation?.(name,selector?document.querySelector(selector):null,reduced()))
}
function afterPaint(sheet,row,selector,size=100){
 queueMicrotask(()=>{
  const origin=document.querySelector(selector)
  if(origin&&origin.getClientRects().length)burst(row,origin,sheet,size)
 })
}
function burst(row=6,origin,sheet='seals',size=128){
 if(reduced()||document.hidden)return
 const ms=sheet==='world_fx'?[500,500,500,800,1000,500,400,800][row]:sheet==='ui_fx'?[500,500,400,500][row]:700
 const el=document.createElement('div'),r=$('realm').getBoundingClientRect(),a=origin?.getBoundingClientRect()
 el.className='flare';el.style.left=(a?a.left+a.width/2-r.left:r.width/2)+'px'
 el.style.top=(a?a.top+a.height/2-r.top:r.height*.48)+'px'
 Object.assign(el.style,{width:size+'px',height:size+'px',backgroundImage:'url(assets/sprites/'+sheet+'.png)',backgroundSize:'800% auto',backgroundPositionY:-size*row+'px',animationDuration:ms+'ms'})
 el.style.setProperty('--end',-8*size+'px')
 $('realm').append(el);setTimeout(()=>el.remove(),ms+40)
}
function sync(id,html){const e=$(id);if(e._html!==html){e._html=html;e.innerHTML=html}}
let lastGold=p.gold
function hud(){
 const full=p.xp>=need(),hero='<img src="assets/frames/'+avatar()+'/01-01.png"><span>Hàn Lập<small>'+stage()+'</small><i style="width:'+100*p.xp/need()+'%"></i></span>'
 sync('crown',btn('profile',hero,'player'+(full?' ready':''))+btn('tab:4',(itemIcon('material',0,0,'hudArt')||hudArt(5))+p.gold,'jade')+btn('settings',hudArt(4)+'<span class="srOnly">Thiết lập</span>','more'))
 if(!showFight&&p.gold>lastGold&&!$('crown').hidden)afterPaint('ui_fx',0,'#crown .jade .hudArt',36)
 lastGold=p.gold
 if(showFight){
  $('fieldName').textContent=p.farm.name
  $('fieldWave').textContent=next?'Lượt tiếp · '+time(next-now()):(returnRoad?'Vấn Đạo · '+engine.remaining()+'s':p.farm.trial?'Ma Tôn':'Đợt '+engine.wave()+' / 5')+(engine.formation?.()||'')+(p.auto?' · Auto':'')
  $('fieldLoop').hidden=p.farm.boss&&!p.farm.story
  $('fieldLoop').setAttribute('aria-pressed',String(p.auto))
 }
 const canRise=full&&p.lv<29
 $('ticker').innerHTML=playing||next?btn('watch',p.farm.name+' · '+engine.wave()+'/5','status'):canRise?btn('profile','◆ Đột phá'+' · +1 thần thức','status'):''
 sync('routes',tabs.map((n,i)=>i===3?'':btn('tab:'+i,hudArt(icons[i])+'<span>'+n+'</span>',(i===tab?'on ':'')+(i===0&&p.plants.some(g=>g&&g.end<=now())?' ready':''))).join(''))
 if(playing||next)$('ticker').innerHTML+=btn('rest','Dừng','halt')
 if(tab===2){
 const starter=!p.equipmentV1.forest&&!p.chapter
 const goal=testing?'TEST · Chọn pháp bảo thử riêng':starter?'Rừng yêu thú · Nhận kiếm và bí văn':!p.swordCount&&p.equipmentV1.items.length?'Ngự kiếm · Chọn kiếm để đeo':
  p.chapter<chapters.length?'Ải '+(p.chapter+1)+' · '+chapters[p.chapter]+' · +25 thạch'+' · +1 ô':'Đã vượt 8 ải · Đánh lại'
 sync('kit',`<div class="location">${btn(testing?'eq:tab:1':starter?'hunt':!p.swordCount&&p.equipmentV1.items.length?'eq:tab:0':'quest',goal)}</div><div class="dock">${btn('zoom:1','＋')}${btn('zoom:0','−')}${btn('center','⌖')}${btn('filter',['Tất cả','Vật liệu','Địch'][p.filter])}</div>`)
 }else sync('kit','')
}
function profile(){
 const gate=[14,18,22,26].indexOf(p.lv+1),cost=gate<0?0:100*(gate+1)
 modal('profile',title('Hàn Lập',stage())+face(avatar(),0,102,16)+line('Tu vi',Math.floor(p.xp)+' / '+need())+line('Thần thức',used()+' / '+capacity()+' điểm')+btn('eq:stats','Ngự kiếm · '+p.swordCount+' thanh','plain')+(gate<0?'':line(recipes[gate+2]+' ×1',cost+' thạch'))+btn('rise',p.lv>=29?'Viên mãn':'Đột phá','solid',p.lv>=29||p.xp<need()||gate>=0&&(!p.pills[gate+2]||p.gold<cost))+
  (rank()>=2?'<h3>Hồi tưởng đột phá</h3>'+ranks.slice(2,rank()+1).map((n,i)=>btn('revisit:'+(i+2),n,'plain')).join(''):''))

}
function settings(){
 const options=[['collect','Tự nhặt nguyên liệu'],['quiet','Giảm chuyển động'],['low','Tiết kiệm pin']]
 modal('settings',title('Thiết lập',broken?'Không thể lưu trên trình duyệt này':'Tiến độ lưu trên thiết bị này')+
  options.map(([k,text],i)=>`<button class="toggleSetting" role="switch" aria-checked="${!!p[k]}" data-do="option:${i}">${text}<i></i></button>`).join('')+
  btn('journal','Nhật ký thu hoạch','plain'))
}
const botanical=(i,cl='')=>`<i aria-hidden="true" class="botanical ${cl}" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*100/3}%"></i>`
const gardenPin=[-.61,-.72]
const ripeCount=()=>p.plants.filter(g=>g&&g.end<=now()).length
const gardenStages=()=>p.plants.map(g=>!g?0:g.end<=now()?3:g.end-now()>grow(g.id)*.6?1:2).join('')
const ages=()=>p.plants.map(g=>g?C.age(g,now()):0).join(',')
let lastAges='',lastStages='',lastDew=-1,lastRipe=-1
function garden(){
 lastAges=ages();lastStages=gardenStages();lastDew=p.dew
 const rows=p.plants.length/3
 const plots=p.plants.map((g,i)=>{
  const stage=+lastStages[i],row=Math.floor(i/3),col=i%3
  const y=rows===2?44+row*18:38+row*(rows===5?34:30)/(rows-1)
  const x=50+(col-1)*(24+y*.055)
  const plant=g?itemIcon(['','sprout','young','ripe'][stage],g.id,0,'botanical crop'):''
  const label=g?herbs[g.id]+(stage===3?' · Thu hoạch':' · Tưới lục dịch'):'Gieo '+herbs[seed]
  const tag=!g?'<b>＋</b>':stage===3?'<span>'+C.age(g,now())+' năm</span>':clock(g.end)
  return `<button data-do="plot:${i}" aria-label="${label}" class="bed phase${stage}" style="left:${x}%;top:${y}%;--delay:-${(i*1.37)%4}s;--period:${3.1+i%4*.37}s;--size:${rows===5?8.4:rows===4?10:14}dvh">
   ${botanical(13,'soil')}${plant}${tag}</button>`
 }).join('')
 const ready=ripeCount()
 const more=rows<5?btn('extend','＋ Mở luống','extend'):''
 return `<div class="gardenHead">${btn('tab:2','‹ <span>Thiên Địa</span>','gardenBack')}<strong>Dược viên</strong>${btn('dew',itemIcon('consumable',2,29)+p.dew+'/'+(5+rank()),'dew')}</div>
  ${p.plants.some(Boolean)?'':'<div class="sowHint">Chạm luống đất để gieo hạt</div>'}
  <div class="gardenBeds">${plots}</div>${more}
  <div class="gardenTools">
   ${btn('plant',botanical(12)+'Gieo hết','gardenAction',!p.seeds[seed]||p.plants.every(Boolean))}
   ${btn('seeds',itemIcon('seed',seed,0,'botanical')+'<span>'+herbs[seed]+' ▴<small>'+p.seeds[seed]+' hạt · '+time(grow(seed))+'</small></span>','seedPouch')}
   ${btn('harvest',botanical(15)+'Thu hái'+(ready?' ×'+ready:''),'gardenAction',!ready)}
  </div>`
}
function seedMenu(){
 modal('seeds',title('Túi hạt','Chọn hạt rồi chạm luống đất để gieo')+'<div class="gardenSeeds">'+herbs.map((name,i)=>
  btn('seed:'+i,itemIcon('seed',i,0,'botanical')+(C.plants[p.tracked]?.some(r=>r[0]===i)?'★ ':'')+name+'<small>'+p.seeds[i]+' hạt · '+time(grow(i))+'</small>',seed===i?'chosen':'')).join('')+'</div>')
}
function focusGarden(){
 const atlas=$('atlas'),z=2.25
 atlas.style.setProperty('--zoom',z)
 atlas.style.setProperty('--focus-x',-(pan[0]+gardenPin[0]*scale())*z+'px')
 atlas.style.setProperty('--focus-y',-(pan[1]+gardenPin[1]*scale())*z+'px')
}
function residence(){
 if(view==='brew')return title('Luyện đan phòng',p.queue.length+' / 3 mẻ đang chờ')+(p.queue.length?'<div class="kiln">'+itemIcon('consumable',5,72)+(reduced()?'':face('world_fx',4,92,8))+'</div>':'')+p.queue.map(q=>line(recipes[q.id],clock(q.end))).join('')+recipes.map((n,i)=>btn('formula:'+i,itemIcon(p.books[i]?'book':'page',i%6,54)+(p.tracked===i?'★ ':'')+n+'<small>'+(p.books[i]?'Đủ '+C.batches(p,i)+' mẻ':p.pages[i]+'/'+req[i]+' mảnh')+'</small>','listrow')).join('')
 return '<div class="courtyard"><h2>Động phủ</h2>'+
  [['tab:1','Công pháp'],[p.equipmentV1.forest?'eq:forge':'hunt',p.equipmentV1.forest?'Lò luyện khí':'Mở lò · Rừng yêu thú'],['homeZen','Nhập định'],['brew','Luyện đan · '+p.queue.length],['garden','Dược viên'+(ripeCount()?' · '+ripeCount():'')],['journal','Nhật ký']].map(([cmd,name],i)=>btn(cmd,name,'place place'+i)).join('')+'</div>'
}
function formula(i){
 const core=C.cores[i]
 modal('formula',title(recipes[i],C.xp[i]?'Tăng tu vi':'Đột phá '+ranks[i])+itemIcon('pill',i%6,64)+
 C.plants[i].map(([h,n,y=10])=>btn('track:'+h,itemIcon('herb',h,32)+herbs[h]+' · ≥'+y+' năm　'+C.usable(p,h,y)+'/'+n,'listrow')).join('')+
 (core?line(A.mats[core[0]]+' · Boss',p.equipmentV1.m[core[0]]+'/'+core[1]):'')+
 (p.books[i]?btn('mix:'+i,'Luyện · '+C.fee(i)+' thạch · '+C.duration(i)+' phút','solid',!C.batches(p,i)||p.queue.length>=3):btn('book:'+i,'Ghép tàn quyển · '+p.pages[i]+'/'+req[i],'solid',p.pages[i]<req[i]))+
 btn('watchRecipe:'+i,p.tracked===i?'Bỏ theo dõi':'Theo dõi công thức','plain')+btn('ancient:'+i,p.unlockAncient?'Cho phép dùng cây ≥500 năm':'Giữ cây ≥500 năm cho công thức cao cấp','plain'))
}
const price=i=>engine.arts[i][2]+p.learn[i]*13+p.learn[i]**2*3
function skills(){
 const {levels}=loadout()
 const columns=engine.names.map((name,j)=>{
  const nodes=Array.from({length:6},(_,k)=>{
   const i=j*6+k,n=p.learn[i],blocked=missing(i)
   return btn('skill:'+i,engine.glyph(i)+'<span>'+engine.arts[i][0]+'</span><small>'+(blocked||(n?(p.active[i]?'✓ ':'')+'Cấp '+n:price(i)+' thạch'))+'</small>',p.active[i]&&!blocked?'lit':n?'known':'')
  })
  return '<div class="limb"><b class="'+(levels[j]?'lit':'')+'">'+name+'</b>'+nodes.join('')+'</div>'
 }).join('')
 return title('Công pháp','Mỗi chiêu dùng 1 ô · Tự do chọn trên cả 4 nhánh')+
  btn('profile','Thần thức　'+used()+' / '+capacity()+' ô','rootNode')+
  '<div class="branches">'+columns+'</div>'+
  '<small>Đột phá hoặc vượt ải mới để mở ô. Thay đổi áp dụng từ trận kế tiếp.</small>'
}
function skill(i){
 const [n,r,,desc]=engine.arts[i],v=p.learn[i],fee=price(i),cap=6-r,full=used()>=capacity()
 activeClip=window.LinhSkillPreviews?.find(c=>c.id===i)
 modal('skill',title(n,engine.names[Math.floor(i/6)])+stageMarkup(n,engine.glyph(i))+
  '<p>'+desc(v||1)+'</p>'+line(v?'Cấp '+v:'Chưa học',missing(i)?'Chưa kích hoạt · '+missing(i):p.active[i]?'Đang dùng':used()+' / '+capacity()+' ô')+
  (v?btn('toggle:'+i,p.active[i]?'Gỡ chiêu':missing(i)|| (full?'Hết ô · Gỡ chiêu khác':'Dùng chiêu'),'plain',!p.active[i]&&(full||!!missing(i))):'')+
  (v&&v<cap?'<small>Cấp sau · '+desc(v+1)+'</small>':'')+
  btn('learn:'+i,v>=cap?'Đã tối đa':(v?'Nâng':full||missing(i)?'Học, chưa dùng':'Học và dùng')+' · '+fee+' thạch','solid',v>=cap||p.gold<fee))
 playPreview(activeClip)
}
const supplies={
 pill:['Đan dược','pills',recipes,i=>itemIcon('pill',i%6,92)],
 track:['Linh thảo','herbs',herbs,i=>itemIcon('herb',i,92)],
 sow:['Hạt giống','seeds',herbs,i=>itemIcon('seed',i,92)],
 formula:['Mảnh đan phương','pages',recipes,i=>itemIcon('page',i%6,92)]
}
function bag(){
 let html=ui.bag()
 if(ui.materials())for(const [cmd,[label,key,names,picture]] of Object.entries(supplies)){
  const cells=p[key].map((n,i)=>n&&!(cmd==='track'&&i===6)?ui.slot('inspect:'+i+':'+cmd,names[i],picture(i),n):'').join('')
  if(cells)html+='<h3>'+label+'</h3><div class="bagGrid">'+cells+'</div>'
 }
 return html
}
function inspect(i,cmd){
 const [label,key,names,picture]=supplies[cmd]
 const [desc,action]={
  pill:C.xp[i]?['Tăng '+(C.gain(i,Math.max(0,rank()-1))*5)+' tu vi.','Dùng một viên']:['Dùng để đột phá cảnh giới.','Xem cảnh giới'],
  track:['Nguyên liệu luyện đan.',p.target===i?'Bỏ theo dõi':'Tìm trên bản đồ'],
  sow:['Gieo vào luống trống trong dược viên.','Đến dược viên'],
  formula:['Thu thập đủ mảnh để học cách luyện đan.','Xem đan phương']
 }[cmd]
 modal('supply',ui.portrait(picture(i),label,names[i],'Đang có ×'+p[key][i]+'<p>'+desc+'</p>')+
  btn((cmd==='track'?'target':cmd)+':'+i,action,'solid',cmd==='pill'&&C.xp[i]&&p.xp>=need())+
  (cmd==='track'?btn('sow:'+i,'Đến dược viên','plain'):''))
}
function render(){
 engine.lowMotion=p.low||p.quiet
 const combat=showFight,inside=view==='garden'
 const realm=$('realm'),atlas=$('atlas')
 const entering=showFight&&!realm.classList.contains('battle')||inside&&!realm.classList.contains('gardening')
 main.hidden=!combat;atlas.hidden=tab!==2&&!inside;$('screen').hidden=tab===2||combat||inside
 $('gardenScene').setAttribute('aria-hidden',String(!inside))
 $('gardenScene').inert=!inside
 if(inside)sync('gardenUI',garden())
 window.gardenAirFX?.(inside&&!reduced())
 $('crown').hidden=false
 if(tab===2)paint()
 else if(!combat&&!inside)$('screen').innerHTML=[residence,skills,null,null,bag][tab]()
 if(entering){
  clearTimeout(hold);drag.clear();moved=false
  // Resolve the initial camera position even when entering from another tab.
  atlas.getBoundingClientRect()
 }
 if(inside)focusGarden()
 realm.className=(showFight?'battle':inside?'gardening':'')+(p.low?' eco':'')+(p.quiet?' calm':'')
 travel?.show(tab===2&&!combat&&!inside,combat)
 if(showFight)focusField()
 hud()
}
function focusField(){
 const box=$('atlas').clientHeight,canvas=$('game')
 const scale=1.64
 $('atlas').style.setProperty('--zoom',scale)
 const y=canvas.offsetTop+canvas.clientHeight*510/760
 const style=$('atlas').style
 style.setProperty('--focus-x',-pan[0]*scale+'px')
 style.setProperty('--focus-y',y-box*.49-pan[1]*scale+'px')
}
function go(i,v=''){
 if(i===3)i=2
 const section=v==='garden'?['Dược viên','garden-valley.jpg']:i===1?['Công pháp','ui_skills.png']:i===4?['Túi trữ vật','relics.png','swords.png']:i===0?['Động phủ','garden.png','home.jpg','craft.png']:null
 if(section&&window.LinhLoad?.ensure('Đang mở '+section[0],section.slice(1).map(n=>'assets/sprites/'+n),()=>go(i,v)))return
 close();tab=i;view=v;showFight=i===2&&v==='watch'&&!!(playing||next)
 $('screen').scrollTop=0;render()
}
function harvest(i){
 const g=p.plants[i];if(!g||g.end>now())return
 const y=C.age(g,now()),count=1
 C.add(p,g.id,y);p.seeds[g.id]+=2;p.plants[i]=0;log(herbs[g.id]+' · '+y+' năm +'+count);LS.sound('loot')
}
function act(cmd){
 if(returnRoad){if(cmd==='rest')window.journey.finish(false,0);return}
 const [a,b]=cmd.split(':'),i=Number(b)
 if(travel&&travel.dispatch(a,i)!==false)return
 switch(a){
 case 'trial':return trial(i)
 case 'eq':
  if(b==='craft'&&window.LinhLoad?.ensure('Đang nhóm lò',['assets/sprites/craft.png'],()=>act(cmd)))return
  $('notice').hidden=true;return ui.act(cmd)
 case 'tab':go(i);break
 case 'lord':
  if(i>=0&&i<4&&!(p.bossAt>now()))enterField({id:'lord'+i,story:false,boss:true,level:rank(),lord:i,name:bosses[i]},false)
  else note('Thủ lĩnh chưa hồi sinh')
  return
 case 'stage':if(i>=0&&i<=Math.min(7,p.chapter)){close();return pick(3,false,i)}return
 case 'gate':if(travel)return act('pick:3');return pick(3)
 case 'unmark':p.marks.splice(i,1);break
 case 'filter':p.filter=(p.filter+1)%3;paint();break
 case 'center':pan=[0,0];zoom=1;paint();break
 case 'zoom':magnify(i?1.4:1/1.4);break
 case 'pick':
  if(i===3&&travel&&!p.chapter)return travel.dispatch('quest')
  if(i===3&&p.chapter)return modal('gate',title('Cổng lịch luyện','Chọn ải để tìm lõi')+chapters.slice(0,p.chapter+(travel?0:1)).map((n,j)=>btn('stage:'+j,(j+1)+' · '+n+' · '+A.mats[8+j%4],'listrow')).join(''))
  return pick(i)
 case 'close':close();break
 case 'profile':return profile()
 case 'rise':{
  const g=[14,18,22,26].indexOf(p.lv+1)
  if(p.xp<need()||p.lv>=29)return
  if(g>=0){if(!p.pills[g+2]||p.gold<100*(g+1))return;p.pills[g+2]--;p.gold-=100*(g+1)}
  p.lv++;p.xp=0;populate();zoom=1;pan=[0,0];close();burst(4);LS.sound('rise');log('Đột phá · '+stage());save();travel?.breakthrough(rank(),g>=0);break
 }
 case 'minimize':return go(2)
 case 'loop':
  if(!showFight||p.farm.boss&&!p.farm.story)return
  if(next){stop();save();return go(2)}
  if(!p.auto&&p.equipmentV1.items.length>=120)return note('Túi đầy · Hãy phân giải kiếm trước')
  p.auto=!p.auto;save();hud();return
 case 'rest':if(p.farm?.trial){stop();p.farm=null;save();return ui.act('eq:tab:1')}stop();go(2);break
 case 'watch':return go(2,'watch')
 case 'journal':life('book','#popup h2');return modal('journal',title('Thu hoạch',p.runs+' lượt thắng')+p.log.map(s=>'<p>'+s+'</p>').join(''))
 case 'settings':return settings()
 case 'option':{
  const k=['collect','quiet','low'][i];p[k]=!p[k];settings();break
 }
 case 'garden':case 'brew':go(0,a);break
 case 'seeds':return seedMenu()
 case 'dew':return modal('dew',title('Lục dịch',p.dew+' / '+(5+rank())+' giọt')+itemIcon('consumable',2,80)+'<p>Mỗi giọt thúc cây lớn thêm 2 giờ. Hồi 1 giọt sau 2 giờ. Có thể tưới cả cây đã chín.</p><p>10 năm sau 10 phút · 50 năm sau 1 giờ · 100 năm sau 4 giờ · 500 năm sau 12 giờ · 1.000 năm sau 24 giờ · 3.000 năm sau 72 giờ.</p>')
 case 'extend':return modal('extend',title('Mở thêm 3 luống',p.plants.length+' / 15 luống')+botanical(13,'largeHerb')+line('Linh thạch',p.gold+' / 120')+btn('expand','Mở luống · 120 thạch','solid',p.gold<120||p.plants.length>=15))
 case 'seed':seed=i;close();break
 case 'plant':case 'plot':{
  const g=p.plants[i]
  if(g){
   const t=now(),y=C.age(g,t),next=C.years.find(v=>v>y)
   return modal('plant',title(herbs[g.id],y?y+' năm':'Đang lớn')+botanical(g.id,'largeHerb')+
    (next?line('Đạt '+next+' năm sau',clock(g.end+(C.minutes[C.years.indexOf(next)]-10)*minute))+
    btn('water:'+i,'Tưới 1 giọt · +2 giờ → '+C.age(g,t+2*hour)+' năm','solid',!p.dew):'')+
    (y?btn('pluck:'+i,'Thu hái · '+y+' năm','plain'):'')+btn('close','Tiếp tục nuôi','plain'))
  }else if(!p.seeds[seed])return note('Cần hạt giống · Thu thập trên bản đồ')
  else {
   const first=p.plants.findIndex((v,j)=>!v&&(a==='plant'||j===i))
   if(first<0)return
   afterPaint('world_fx',1,'[data-do="plot:'+first+'"]')
   p.plants.forEach((v,j)=>{if(!v&&p.seeds[seed]&&(a==='plant'||j===i)){p.seeds[seed]--;p.plants[j]={id:seed,end:now()+grow(seed)}}})
  }
  break
 }
 case 'pluck':harvest(i);close();life('herb','[data-do="plot:'+i+'"]');break
 case 'water':if(p.dew&&p.plants[i]&&C.age(p.plants[i],now())<3000){p.dew--;p.plants[i].end-=2*hour;life('water','[data-do="plot:'+i+'"]');afterPaint('world_fx',2,'[data-do="plot:'+i+'"]');LS.sound('rise');go(0,'garden')}else close();break
 case 'harvest':if(p.plants.some(g=>g&&g.end<=now()))burst(0,null,'world_fx');p.plants.forEach((_,j)=>harvest(j));break
 case 'expand':if(p.gold>=120&&p.plants.length<15){p.gold-=120;p.plants.push(0,0,0);close()}break
 case 'formula':return formula(i)
 case 'track':return modal('herb',title(herbs[i],p.herbs[i]+' cây · '+p.seeds[i]+' hạt')+itemIcon('herb',i,85)+btn('target:'+i,'Theo dõi trên bản đồ','solid')+btn('sow:'+i,'Đến dược viên','plain'))
 case 'target':p.equipmentV1.pin=-1;p.target=p.target===i?-1:i;p.filter=0;go(2);break
 case 'sow':seed=i;go(0,'garden');break
 case 'ancient':p.unlockAncient=!p.unlockAncient;formula(i);break
 case 'watchRecipe':p.tracked=p.tracked===i?-1:i;formula(i);break
 case 'book':if(C.learn(p,i)){formula(i);afterPaint('ui_fx',1,'#popup .wood')}break
 case 'mix':if(C.brew(p,i,now())){go(0,'brew');life('charge','.kiln');LS.sound('buy')}break
 case 'inspect':return inspect(i,cmd.split(':')[2])
 case 'pill':close();if(!C.xp[i])return profile();if(rank()-1<C.realm[i])return note('Chưa đủ cảnh giới');if(p.pills[i]&&p.xp<need()){p.pills[i]--;gain(C.gain(i,Math.max(0,rank()-1))*5);burst(5);note('Đã dùng '+recipes[i])}break
 case 'toggle':
  if(!p.learn[i]||!p.active[i]&&(missing(i)||used()>=capacity()))return
  p.active[i]=!p.active[i]
  close();break
 case 'replay':return playPreview(activeClip)
 case 'skill':return skill(i)
 case 'learn':{
  const n=p.learn[i],fee=price(i)
  if(p.gold<fee||n>=6-engine.arts[i][1])return
  p.gold-=fee;p.learn[i]++
  if(!n&&!missing(i)&&used()<capacity())p.active[i]=true
  afterPaint('ui_fx',1,'[data-do="skill:'+i+'"]');LS.sound('buy');close();break
 }
 }
 save();render()
}
let hold;let drag=new Map(),lastDist=0,moved=false
function magnify(f){const z=Math.max(.6,Math.min(5,zoom*f));pan=pan.map(v=>v*z/zoom);zoom=z;paint()}
const map=$('atlas')
if(!window.LinhTravel){
map.onpointerdown=e=>{
 if(showFight)return
 clearTimeout(hold)
 if(!drag.size&&!e.target.closest('button')){
  const rect=map.getBoundingClientRect(),dx=e.clientX-rect.left-rect.width/2-pan[0],dy=e.clientY-rect.top-rect.height*.49-pan[1]
  hold=setTimeout(()=>{
   moved=true;p.marks.push({x:dx/scale(),y:dy/scale()})
   if(p.marks.length>8)p.marks.shift();save();paint();note('Đã đánh dấu · Chạm cổng để gỡ')
  },650)
 }
 if(!drag.size)moved=false;drag.set(e.pointerId,[e.clientX,e.clientY]);lastDist=0}
window.addEventListener('pointermove',e=>{
 const old=drag.get(e.pointerId);if(!old)return
 const dx=e.clientX-old[0],dy=e.clientY-old[1]
 if(!moved&&Math.hypot(dx,dy)<6)return
 clearTimeout(hold);moved=true;drag.set(e.pointerId,[e.clientX,e.clientY])
 if(drag.size===2){const [a,b]=drag.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(lastDist)magnify(d/lastDist);lastDist=d}
 else{pan[0]+=dx;pan[1]+=dy;paint()}
})
for(const k of ['pointerup','pointercancel'])window.addEventListener(k,e=>{clearTimeout(hold);drag.delete(e.pointerId)})
map.onwheel=e=>{e.preventDefault();if(showFight)return;magnify(e.deltaY<0?1.15:1/1.15)}
}
$('realm').addEventListener('click',e=>{
 if(e.target===$('shade'))return close()
 const b=e.target.closest('[data-do]');if(!b||moved&&map.contains(b))return
 act(b.dataset.do)
})
window.addEventListener('resize',()=>{travel?.show(tab===2&&!showFight,showFight);paint();if(showFight)focusField();if(view==='garden')focusGarden()})
function tick(){
 if(document.hidden)return
 const n=p.queue.length;advance()
 if(next&&next<=now()&&p.auto&&engine.ready()&&!window.LinhLoad?.busy){begin(p.farm);render()}
 if(tab===2&&!showFight&&!drag.size){
  if(p.collect)for(const m of markers)if(m.at<=now()&&['herb','ore','mineral'].includes(m.type))pick(m.i,true)
  if(markers.some(m=>m.at&&m.at<=now())){markers.forEach(m=>{if(m.at<=now())m.at=0});paint()}
 }
 let done=false
 document.querySelectorAll('#realm [data-end]').forEach(el=>{const d=+el.dataset.end-now();if(d<=0&&el.textContent!=='0′ 0″')done=true;el.textContent=time(d)})
 if(view==='garden'&&lastStages!==gardenStages()){
  const justRipe=p.plants.findIndex((g,i)=>g&&g.end<=now()&&lastStages[i]!=='3')
  const watering=$('popup').querySelector('[data-do^="water:"]')
  if(watering&&p.plants[+watering.dataset.do.split(':')[1]]?.end<=now())close()
  sync('gardenUI',garden())
  if(justRipe>=0)afterPaint('world_fx',3,'[data-do="plot:'+justRipe+'"]')
 }
 if(view==='garden'&&(lastDew!==p.dew||lastAges!==ages()))sync('gardenUI',garden())
 if(tab===2&&lastRipe!==ripeCount())paint()
 if((done||n!==p.queue.length)&&tab===0&&view!=='garden'&&$('shade').hidden){
  render()
  if(n>p.queue.length)life('pill',view==='brew'?'#screen h2':'.place3')
 }
 hud()
}
window.addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden){advance();save()}else{tick();if(offline){note(offline);offline=''};save()}})
populate()
travel=window.LinhTravel?.({$,get:()=>p,rank,stage,need,avatar,save,act,btn,modal,close,note,go,chapters,bosses,herbs,reduced,ui,ripeCount})
if(window.cultivate&&!testing){
 p.auto=false;p.training=false;tab=0
 window.roadBridge={get:()=>p,save,dewCap:()=>5+rank(),visit(where){if(Number.isInteger(where)){seed=where;go(0,'garden')}else if(where==='forge'){go(0);act('eq:forge')}else if(where==='zen'){go(2);act('zen')}else go(0,'garden')},
 home(){close();go(0)},fight(f,levels,learn,done){
 if(!engine.ready())return false
 function launch(){
 returnRoad=done;playing=true;started=now();p.farm={name:f.name,level:f.level,boss:true,trial:true}
 engine.run(f,levels,learn);go(2,'watch')
 }
 if(!engine.prepare?.(f.kit,launch))launch()
 return true}}
}
render()
if(offline){note(offline);offline=''}
if(p.auto&&p.farm){p.training=false;const r=setInterval(()=>{if(!p.auto||engine.ready()&&!window.LinhLoad?.busy){clearInterval(r);if(p.auto&&!playing)begin(p.farm)}},350)}
else p.training=!window.roadBridge
setInterval(tick,1000);setInterval(()=>{if(!document.hidden)save()},10000)
})
