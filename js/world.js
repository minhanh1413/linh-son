addEventListener('DOMContentLoaded',()=>{
'use strict'
const $=id=>document.getElementById(id),engine=window.fieldEngine,main=document.querySelector('main'),key='linhson.world.1',now=Date.now,minute=60000,hour=60*minute
const showTraining=false
const tabs=['Động phủ','Công pháp','Thiên Địa','Tu luyện','Túi đồ'],icons=[0,6,7,8,9]
const herbs=['Thanh Linh Thảo','Huyết Linh Chi','Tụ Khí Thảo','Tử Hầu Hoa','Thiên Linh Quả','Ngọc Tủy Chi','Thanh Trúc','Bạch Liên','Liên Ngẫu','Chu Lan','Tùng Chi','Bạch Mai']
const chapters=['Thất Huyền Môn','Thái Nam Cốc','Hoàng Phong Cốc','Huyết Sắc Cấm Địa','Yến Gia Bảo','Loạn Tinh Hải','Hư Thiên Điện','Trụy Ma Cốc']
const bosses=['Sơn Nhạc','Cửu Vĩ','Thiên Độc','Ma Tôn'],ranks=['Phàm Nhân','Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
const recipes=['Tụ Khí Đan','Bồi Nguyên Đan','Trúc Cơ Đan','Kết Kim Đan','Ngưng Anh Đan','Hóa Thần Đan']
const materials=[[0,2],[1,6],[3,4,5],[7,8,6],[9,10,5],[11,4,10]],req=[0,2,4,6,8,10]
const zeros=n=>Array(n).fill(0),fmt=n=>n>=1000?+(n/1000).toFixed(2)+' km':Math.round(n)+' m'
let p={born:now(),last:now(),dewTime:now(),xp:0,lv:0,gold:45,chapter:0,home:null,dew:3,plants:zeros(6),seeds:Array(12).fill(1),herbs:zeros(12),pills:zeros(6),pages:zeros(6),books:[1,0,0,0,0,0],queue:[],ore:0,bag:[],gear:[null,null,null],learn:zeros(24),builds:[[1,0,0,0],[0,1,0,0],[0,0,1,0]],comboByPair:{},autoCombo:false,slot:0,manualSeals:false,schools:[1,1,1,1],area:null,farm:null,auto:false,training:true,wins:{},runs:0,quiet:false,low:false,collect:false,salvage:false,filter:0,log:[],target:-1,history:[],marks:[],useGPS:false,restored:0,lastBattle:null,huntWins:{},patrolLoot:[],patrolRewardVersion:0}
function activeLevels(){return p.builds[p.slot].map((on,i)=>on?p.schools[i]:0)}
const huntAPI=window.LinhHunts,resonanceAPI=window.LinhResonance,gearAPI=window.LinhFieldGear
const comboCatalog=window.LinhComboSkills||[]
const equippedCombo=()=>p.comboByPair?.[resonanceAPI?.pair(activeLevels())]||''
function syncResonance(info){
 const button=$('fieldCombo');if(!button)return;
 button.hidden=!showFight||!info;
 button.disabled=!info?.ready;
 button.textContent=info?.used?'✓':info?.ready?'Liên!':(info?.meter||0)+'%';
 button.title=info?.name||'Liên kích';
 button.setAttribute('aria-label',info?info.name+' · '+(info.used?'Đã dùng':info.meter+'%'):'Liên kích')
}
let broken=false
try{Object.assign(p,JSON.parse(localStorage.getItem(key)||'{}'))}catch{broken=true}
if(!p.huntWins||typeof p.huntWins!=='object'||Array.isArray(p.huntWins))p.huntWins={};
p.patrolLoot=Array.isArray(p.patrolLoot)?[...new Set(p.patrolLoot)].filter(id=>/^C0[1-6]$/.test(id)):[];
if(gearAPI&&!p.patrolRewardVersion){
 for(const h of huntAPI?.catalog||[])if(p.huntWins[h.id]&&!p.patrolLoot.includes(h.id)&&![...p.gear,...p.bag].some(g=>g?.relic===h.id))p.patrolLoot.push(h.id);
 p.patrolRewardVersion=1;
}
let bagFilter=-1;
let tab=2,branch=0,seed=0,view='',tower=false,playing=false,next=0,started=0,toastId,offline='',showFight=false
const rank=()=>p.lv===0?0:p.lv<=13?1:Math.min(5,2+Math.floor((p.lv-14)/4))
const stage=()=>ranks[rank()]+(!p.lv?'':p.lv<=13?' · '+p.lv:' · '+['Sơ kỳ','Trung kỳ','Hậu kỳ','Viên mãn'][(p.lv-14)%4])
const need=()=>25+35*p.lv+5*p.lv*p.lv
const sense=()=>p.lv>=10&&p.lv<=13?250:[50,100,500,1000,5000,10000][rank()]
const reach=()=>p.lv>=10&&p.lv<=13?100:[30,50,250,500,1000,3000][rank()]
const itemArt=(i,size=42)=>`<i class="item-sprite" aria-hidden="true" style="--s:${size}px;background-position:-${i%6*size}px -${Math.floor(i/6)*size}px"></i>`
const art=(i,size=42)=>`<i class="wood" style="--s:${size}px;background-position:${i%6*20}% ${Math.floor(i/6)*20}%"></i>`
const face=(file='hero',row=0,size=58,cols=6,count=cols,ms=1000)=>`<i class="actor" style="--s:${size}px;--n:${cols};--count:${count};--duration:${cols===16?2286:ms}ms;background-image:url(assets/sprites/${file}.png);background-position-y:-${row*size}px"></i>`
const bossFace=id=>id===0?face('demons',3,58):face('lords',id-1,58,6,2,400)
const avatar=()=>Math.max(...p.schools.map((v,i)=>p.builds[p.slot][i]?v:0))>=4?'azure':'hero'
const reduced=()=>p.quiet||p.low||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const experiments=[
 ['fx_sword','Kiếm lao','Phân quang','Trúc vũ','Tàng phong'],
 ['fx_paper','Lôi phù','Định thân phù','Liên hỏa','Phong phù'],
 ['fx_puppet','Kết giáp','Dẫn tuyến','Linh hạch','Thế thân'],
 ['fx_body','Hộ thể','Tẩy tủy','Liên tâm','Địa chấn quyền']
]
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
function experiment(i){
 const [sheet,...names]=experiments[branch]
 activeClip={sheet,row:i,rows:4,cols:8,ms:500}
 modal('experiment',title(names[i],'Hiệu ứng thử nghiệm · Chưa mở học')+stageMarkup(names[i],engine.glyph(branch*6))+
  '<div class="offer">'+names.map((n,j)=>btn('experiment:'+j,n,j===i?'chosen':'')).join('')+'</div>')
 playPreview(activeClip)
}
const btn=(a,label,cl='',disable=false)=>`<button data-do="${a}" class="${cl}" ${disable?'disabled':''}>${label}</button>`
const line=(label,value)=>`<div class="pair"><span>${label}</span><b>${value}</b></div>`
const title=(a,b='')=>`<h2>${a}</h2><small>${b}</small>`
const time=t=>{let s=Math.ceil(Math.max(0,t)/1000);return s>3599?Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'′':Math.floor(s/60)+'′ '+s%60+'″'}
const clock=t=>`<span data-end="${t}">${time(t-now())}</span>`
function note(s){clearTimeout(toastId);$('notice').textContent=s;$('notice').hidden=false;toastId=setTimeout(()=>$('notice').hidden=true,2800)}
function save(){try{localStorage.setItem(key,JSON.stringify(p))}catch{broken=true}}
function log(s){p.log.unshift(s);p.log.length=Math.min(12,p.log.length);note(s)}
let stagedBackup=null,backupSeq=0;
function modal(name,html){if(name!=='restore'){stagedBackup=null;backupSeq++}$('shade').hidden=false;$('popup').innerHTML=btn('close','×','x')+html}
function close(){stagedBackup=null;backupSeq++;$('shade').hidden=true}
function gain(n){p.xp=Math.min(need(),p.xp+n)}
function grow(i){return [10,30,60,90,120,150,40,60,90,120,150,180][i]*minute}
function advance(t=now()){
 const dt=Math.max(0,t-p.last);p.last=t
 const drops=Math.floor((t-p.dewTime)/(2*hour))
 if(drops>0){p.dew=Math.min(5+rank(),p.dew+drops);p.dewTime+=drops*2*hour}
 while(p.queue.length&&p.queue[0].end<=t){const {id,n}=p.queue.shift();p.pills[id]+=n;log('Đã luyện '+recipes[id]+' ×'+n)}
 if(p.training&&!tower)gain(Math.min(8*hour,dt)/1000*(1+rank()*.35)/4)
 if(dt>minute){
  const f=p.farm,w=f&&p.wins[f.id],count=p.auto&&w&&!f.hunt?Math.floor(Math.min(8*hour,dt)*.65/Math.max(45000,w)):0
  if(count){reward(f,count,true);offline=count+' lượt lịch luyện · '+count*(12+f.level*4)+' linh thạch'}
  else if(showTraining&&p.training)offline='Tĩnh tu · '+time(Math.min(dt,8*hour))+' · '+Math.floor(p.xp)+' / '+need()+' tu vi'
 }
}
const equipPower=()=>p.gear.reduce((s,g)=>s+(g?.power||0),0)
function reward(f,count=1,idle=false){
 if(!f.hunt&&!p.history.some(h=>h.id===f.id))p.history.push({...f})
 const n=f.level;p.gold+=count*(12+n*4);gain(count*(20+n*8));p.runs+=count;p.ore+=count
 for(let j=0;j<count;j++){
  const h=(p.runs+j+n)%12;p.herbs[h]++;p.seeds[h]++
  const i=Math.min(5,1+Math.floor(Math.random()*Math.min(5,2+Math.floor(n/2))))
  if(!p.books[i])p.pages[i]++;else p.gold+=4
  const type=Math.floor(Math.random()*3),power=2+n*2+Math.floor(Math.random()*6)
  if(p.bag.length>=60||p.salvage&&power<=(p.gear[type]?.power||0))p.ore+=2
  else p.bag.push({type,power})
 }
 if(!idle&&f.story&&p.chapter===n)p.chapter++
}
function enterField(f,repeat){
 if(!engine.ready())return note('Đang nạp sprite…')
 if(playing||next)return go(2,'watch')
 p.auto=!!repeat&&!f.hunt
 begin(f,reduced()?0:.68)
 go(2,'watch')
}
function begin(f,intro=0){
 if(!engine.ready())return note('Đang nạp sprite…')
 p.training=false;p.farm=f;playing=true;started=now();next=0
 const l=activeLevels()
 engine.run({...f,autoSeal:!p.manualSeals,worn:p.gear,resonance:equippedCombo(),scale:(.55+f.level*.28)*(f.boss?1.3:1),power:1.35+p.lv*.09+equipPower()/100},l,p.learn.map((v,i)=>l[Math.floor(i/6)]?v:0),intro)
 save()
}
function stop(){if(playing||tower||next)engine.leave();playing=tower=showFight=false;p.auto=false;next=0;p.training=true}
function showBattleReport(){
 const r=p.lastBattle;
 if(!r)return note('Chưa có trận để xem');
 const name=String(r.name||'Lịch luyện').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 modal('result',title(r.win?'Lịch luyện hoàn tất':'Thất thủ',name)+
  line('Yêu thú đã hạ',Math.max(0,Number(r.k)||0))+(r.firstPatrol?line('Thưởng thắng đầu','+'+(Number(r.firstPatrol)||0)+' thạch'):'')+(gearAPI?.find(r.relic)?line('Gửi vào hòm',gearAPI.find(r.relic).name):'')+
  (r.win?'<div class="offer">'+art(29,62)+art(26,54)+'</div>'+
   line('Linh thạch','+'+(Number(r.gold)||0))+line('Tu vi thực nhận','+'+(Number(r.xp)||0))+
   line('Linh quặng','+'+(Number(r.ore)||0))+line('Trang bị giữ lại','+'+(Number(r.items)||0)):'<p>Không có chiến lợi phẩm từ lượt này.</p>')+
  btn('tab:4','Xem túi đồ','solid')+btn('tab:2','Về bản đồ','plain'));
}
window.journey={syncResonance,autoResonance:()=>p.autoCombo&&p.auto,finish(win,k){
 const f=p.farm,show=showFight&&tab===2&&!p.auto&&!document.hidden;
 if(!playing||!f)return;
 playing=false;
 let firstPatrol=0,relic=null;
 const startBag=p.bag.length,before={gold:p.gold,xp:p.xp,ore:p.ore};
 if(win){
  if(f.boss&&!f.story&&p.area){p.bossAt=now()+4*hour;const pin=p.area.items.find(m=>m.type==='boss');if(pin)pin.at=p.bossAt}
  reward(f);
  if(f.hunt){
   const hunt=huntAPI?.get(f.hunt);
   if(hunt&&!p.huntWins[hunt.id]){
    p.huntWins[hunt.id]=true;firstPatrol=hunt.bonus;p.gold+=firstPatrol;
    if(gearAPI?.find(hunt.id)){relic=hunt.id;p.patrolLoot.push(relic)}
   }
   p.auto=false;
  }else p.wins[f.id]=Math.max(45000,now()-started)
  log(f.name+' · +'+(p.gold-before.gold)+' thạch · +'+(p.xp-before.xp)+' tu vi')
  if(f.boss&&!f.story)p.auto=false
  if(p.auto){
   next=now()
   // Restart after the engine has committed its result, never inside settle().
   queueMicrotask(()=>{if(next&&p.auto&&!playing){begin(f);render()}})
  }
 }else{p.auto=false;log('Thất thủ · '+k+' yêu thú.')}
 p.lastBattle={name:f.name,win:!!win,k,gold:p.gold-before.gold,xp:p.xp-before.xp,ore:p.ore-before.ore,items:p.bag.length-startBag,firstPatrol,relic};
 if(!p.auto){p.training=true;showFight=false}
 save();render()
 if(show&&!p.auto&&$('shade').hidden)showBattleReport()
}}
advance();save()
let pos={lat:0,lon:0},real=false,watch=null,pan=[0,0],zoom=1,tileKey='',markers=[],loadedMap=false
function locate(){
 if(!navigator.geolocation)return note('Thiết bị chưa hỗ trợ GPS')
 if(watch!==null)navigator.geolocation.clearWatch(watch)
 watch=navigator.geolocation.watchPosition(({coords:c})=>{
  if(!real){pan=[0,0];zoom=1}
  p.useGPS=true;real=true;pos={lat:Math.max(-85,Math.min(85,c.latitude)),lon:c.longitude}
  populate();paint();hud()
 },()=>{note('Chưa lấy được GPS · Đang dùng bản đồ dự phòng');hud()},{maximumAge:30000,timeout:12000,enableHighAccuracy:!p.low})
}
const cos=()=>Math.cos(pos.lat*Math.PI/180)
function distance(a){return [(a.lon-pos.lon)*111320*cos(),(pos.lat-a.lat)*111320]}
function populate(){
 const d=sense(),a=p.area
 if(a&&a.real===real&&a.d===d&&Math.hypot(...distance(a))<d*.55)return
 const items=['herb','mob','herb','gate','ore','boss','herb','herb','ore','mob','herb','herb'].map((type,i)=>{
  const angle=i%6*Math.PI/3+(i<6?-.22:.32),r=d*(i<6?.43:.85)
  return {type,i,lat:pos.lat-r*Math.sin(angle)/111320,lon:pos.lon+r*Math.cos(angle)/(111320*cos()),h:(Math.floor(now()/(15*minute))+i)%12,at:type==='boss'?(p.bossAt||0):0}
 })
 p.area={...pos,real,d,items};save()
}
function scale(){return $('atlas').clientWidth*.455/sense()*zoom}
function paint(){
 if(tab!==2||!p.area)return
 const m=$('atlas'),w=m.clientWidth,h=m.clientHeight,s=scale(),x=w/2+pan[0],y=h*.49+pan[1],d=sense()
 const ground=$('ground')
 if(real){
  const z=Math.max(3,Math.min(20,Math.round(Math.log2(40075017*cos()*s/256)))),N=2**z,px=40075017*cos()*s/N
  const u=(pos.lon+180)/360*N,v=(1-Math.asinh(Math.tan(pos.lat*Math.PI/180))/Math.PI)/2*N
  // Cover the destination as well as the visible map after dragging.
  const cx=showFight?w/2:x,cy=showFight?h*.49:y
  const left=Math.floor(u-cx/px),top=Math.floor(v-cy/px),id=[z,left,top,Math.ceil(w/px),Math.ceil(h/px)].join('/')
  if(id!==tileKey){
   tileKey=id;ground.replaceChildren()
   for(let i=0;i<=Math.ceil(w/px);i++)for(let j=0;j<=Math.ceil(h/px);j++){
    let img=new Image();img.onload=()=>{loadedMap=true;img.style.opacity=1};img.alt=''
    img.src=`https://basemaps.cartocdn.com/light_all/${z}/${(left+i+N)%N}/${top+j}.png`
    img.style.cssText=`left:${i*px}px;top:${j*px}px;width:${px+.6}px;height:${px+.6}px`;ground.append(img)
   }
  }
  ground.style.transform=`translate(${x+(left-u)*px}px,${y+(top-v)*px}px)`
 }
 let markup=''
 const put=(a,b,html,cl='')=>{markup+=`<div class="pin ${cl}" style="left:${x+a*s}px;top:${y+b*s}px">${html}</div>`}
 for(const r of [d,reach()])put(0,0,`<div class="halo" style="width:${2*r*s}px"></div>`)
 markers=p.area.items
 for(const item of markers){
  const {type,i,h,at}=item,[a,b]=distance(item)
  if(at>now()||Math.hypot(a,b)>d||p.filter===1&&!['ore','herb'].includes(type)||p.filter===2&&['ore','herb'].includes(type))continue
  const name=type==='gate'?chapters[Math.min(7,p.chapter)]:type==='boss'?bosses[rank()%4]:type==='mob'?'Yêu thú':type==='ore'?'Linh quặng':herbs[h]
  const pic=type==='gate'?art(27,51):type==='boss'?bossFace(rank()%4):type==='mob'?face('spirits',0,46):art(type==='ore'?26:12+h,38)
  put(a,b,btn('pick:'+i,pic+`<small>${name}</small>`,type+(type==='herb'&&h===p.target?' hunt':'')),Math.hypot(a,b)>reach()?'far':'')
 }
 for(const [j,m] of p.marks.entries())if(m.real===real)put(...distance(m),btn('unmark:'+j,art(28,35),'hut'))
 if(p.home&&real===p.home.real){
  const [hx,hy]=distance(p.home)
  if(Math.hypot(hx,hy)*s>45)put(hx,hy,btn('tab:0',art(0,48)+'<small>Động phủ</small>','hut'))
  else put(0,0,btn('tab:0',art(0,29),'hut'),'house')
 }
 put(0,0,btn('profile',face(avatar(),0,68,16),'me'))
 $('points').innerHTML=markup
}
function pick(i,automatic=false){
 const item=markers[i];if(!item||item.at>now())return
 const {type,h}=item,dist=Math.hypot(...distance(item))
 if(dist>reach()&&!((type==="mob"||type==="gate")&&dist<=sense()))return note('Ngoài tầm · Cần gần thêm '+fmt(dist-reach()))
 if(type==='herb'||type==='ore'){
  if(type==='herb'){p.herbs[h]++;p.seeds[h]++;item.h=(h+5)%12}else p.ore+=3
  item.at=now()+(type==='herb'?15:30)*minute
  if(!automatic)note(type==='herb'?herbs[h]+' +1 · Hạt +1':'Linh quặng +3')
  if(!automatic)burst(0,$('points').querySelector('[data-do="pick:'+i+'"]'),'world_fx',94);LS.sound('loot');save();paint();hud();return
 }
 const story=type==='gate',boss=type==='boss',level=story?Math.min(7,p.chapter):rank(),lord=level%4
 enterField({id:type+level,story,boss:boss||story,level,lord,name:story?chapters[level]:boss?bosses[lord]:'Rừng yêu thú'},false)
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
 syncResonance(engine.resonanceStatus?.())
 const full=p.xp>=need(),hero='<img src="assets/frames/'+avatar()+'/01-01.png"><span>Hàn Lập<small>'+stage()+'</small><i style="width:'+100*p.xp/need()+'%"></i></span>'
 sync('crown',btn('profile',hero,'player'+(full?' ready':''))+btn('tab:4','<img src="assets/frames/jade/06-01.png">'+p.gold,'jade')+btn('settings','☰','more'))
 if(!showFight&&p.gold>lastGold&&!$('crown').hidden)afterPaint('ui_fx',0,'#crown .jade img',36)
 lastGold=p.gold
 if(showFight){
  $('fieldName').textContent=p.farm.name
  $('fieldWave').textContent=next?'Lượt tiếp · '+time(next-now()):'Đợt '+engine.wave()+' / '+(engine.totalWaves?.()||5)+(p.auto?' · Tự động':'')
  $('fieldLoop').hidden=!!p.farm.hunt||p.farm.boss&&!p.farm.story
  $('fieldLoop').setAttribute('aria-pressed',String(p.auto))
 }
 $('ticker').innerHTML=!(showTraining||full||playing||next||tower)?'':btn(full&&!playing&&!tower&&!next?'profile':playing||next?'watch':'tab:3',playing?'◉　'+p.farm.name+'　'+engine.wave()+'/'+(engine.totalWaves?.()||5):next?'↻　Lượt tiếp · '+clock(next):tower?'Thí Luyện Tháp':full?'◆　Có thể đột phá':'◌　Tĩnh tu　'+Math.floor(p.xp)+' / '+need(),'status')
 sync('routes',tabs.map((n,i)=>i===3&&!showTraining?'':btn('tab:'+i,art(icons[i],i===2?42:31)+'<span>'+n+'</span>',(i===tab?'on ':'')+(i===0&&p.plants.some(g=>g&&g.end<=now())?'ready':''))).join(''))
 if(playing||next)$('ticker').innerHTML+=btn('rest','Dừng','halt')
 else if(tab===2&&!tower)$('ticker').innerHTML+=btn('journey','Hành trình','journey-pill')
 if(tab===2){
 sync('kit',`<div class="location">${btn('gps',real?'◎ GPS':'◎ Bật GPS')}<span>${fmt(sense())} · chạm ${fmt(reach())}</span>${huntAPI?btn('patrol','Dị thú','hunt-nav'):''}</div><div class="dock">${btn('zoom:1','＋')}${btn('zoom:0','−')}${btn('center','⌖')}${btn('filter',['Tất cả','Vật liệu','Địch'][p.filter])}</div><div class="credits">${real&&loadedMap?'<a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a> · <a href="https://carto.com/attributions" target="_blank">© CARTO</a>':'Địa hình minh họa'}</div>`)
 }else sync('kit','')
}
const slots=['Phi kiếm','Hộ phù','Pháp ấn'],gearIcon=i=>itemArt(i,40)
const gearName=g=>gearAPI?.find(g?.relic)?.name||slots[g?.type]||'Ô trống';
const protectedItem=g=>!!g?.locked||!!gearAPI?.trait(g);
const weaker=g=>!protectedItem(g)&&g.power<=(p.gear[g.type]?.power||0);
function gearModal(i){
 const g=p.bag[i];if(!g)return;
 const old=p.gear[g.type],trait=gearAPI?.trait(g),oldTrait=gearAPI?.trait(old),diff=g.power-(old?.power||0);
 modal('item',title(gearName(g),slots[g.type])+gearIcon(g.type)+
  line('Đang mặc',old?gearName(old)+' · +'+old.power+'%':'Trống')+
  line('Sát thương sau đổi','+'+g.power+'% ('+(diff>=0?'+':'')+diff+' điểm %)')+
  (oldTrait?line('Hiệu ứng đang mặc',oldTrait.desc):'')+(trait?line(trait.name,trait.desc):'')+
  btn('wear:'+i,'Trang bị','solid')+(!trait?btn('gear-lock:'+i,g.locked?'Mở khoá':'Khoá giữ món này','plain'):'')+
  (protectedItem(g)?'<p>Món này không thể bị phân giải.</p>':btn('confirm-scrap:'+i,'Phân giải · +2 quặng','plain')));
}
function profile(){
 const gate=[14,18,22,26].indexOf(p.lv+1),cost=gate<0?0:100*(gate+1)
 modal('profile',title('Hàn Lập',stage())+face(avatar(),0,102,16)+line('Tu vi',Math.floor(p.xp)+' / '+need())+line('Thần thức',fmt(sense()))+line('Sát thương trang bị','+'+equipPower()+'%')+`<div class="offer">${slots.map((n,i)=>btn('tab:4',gearIcon(i)+n+' +'+(p.gear[i]?.power||0))).join('')}</div>`+(gate<0?'':line(recipes[gate+2]+' ×1',cost+' thạch'))+btn('rise',p.lv>=29?'Viên mãn':'Đột phá','solid',p.lv>=29||p.xp<need()||gate>=0&&(!p.pills[gate+2]||p.gold<cost)))
}
function patrolBoard(){
 const list=huntAPI?.catalog||[];
 if(!list.length)return note('Chưa tải được bảng dị thú');
 const total=list.filter(h=>p.huntWins[h.id]).length;
 modal('patrol',title('Tuần tra dị thú',total+' / '+list.length+' đã thu phục · Không cần GPS')+
  '<p>Mỗi cuộc tuần tra có ba đợt. Tinh anh có một đòn tụ lực: dùng Lôi ấn để ngắt, hoặc Hộ ấn để chắn.</p>'+
  list.map(h=>btn('hunt:'+h.id,face(h.sheet,h.moveRow,50,8,8,720)+
   '<span>'+h.name+'<small>'+h.skill+' · '+h.tip+'</small><small>'+
   (p.lv<h.level?'Mở ở Luyện Khí '+h.level:p.huntWins[h.id]?'Đã thắng':'Thắng đầu +'+h.bonus+' thạch')+
   (gearAPI?.find(h.id)&&!p.huntWins[h.id]?' · '+gearAPI.find(h.id).name:'')+'</small></span>','listrow patrol-row',p.lv<h.level)).join(''));
}
const backupAPI=window.LinhWorldBackup;
function backupPanel(){
 modal('backup',title('Sao lưu Thiên Địa','Tệp JSON chỉ lưu vào thiết bị')+
  '<p>Giữ cảnh giới, công pháp, túi đồ, dược viên, luyện đan và tiến độ dị thú. Không chứa GPS, dấu bản đồ hay tiến độ Thí Luyện Tháp.</p>'+
  btn('backup-download','Tải bản sao','solid')+btn('backup-pick','Chọn tệp để khôi phục','plain',playing||!!next||tower));
}
function downloadBackup(){
 try{
  if(!backupAPI)return;
  const url=URL.createObjectURL(new Blob([backupAPI.encode(p)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='linh-son-thien-dia-'+new Date().toISOString().slice(0,10)+'.json';
  a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }catch{note('Chưa tạo được bản sao hợp lệ')}
}
function chooseBackup(){
 if(!backupAPI||playing||next||tower)return;
 const input=document.createElement('input'),seq=++backupSeq;
 input.type='file';input.accept='.json,application/json';
 input.onchange=async()=>{
  try{
   const file=input.files?.[0];if(!file)return;
   if(file.size>backupAPI.MAX_BYTES)throw Error('size');
   const data=backupAPI.decode(await file.text());
   if(seq!==backupSeq||playing||next||tower||$('shade').hidden)return;
   stagedBackup=data;
   modal('restore',title('Khôi phục Thiên Địa','Kiểm tra trước khi thay tiến độ')+
    line('Cảnh giới','Cấp '+p.lv+' → '+data.lv)+line('Linh thạch',p.gold+' → '+data.gold)+
    line('Dị thú đã thắng',Object.keys(data.huntWins).length)+
    '<p>Sẽ thay tiến độ Thiên Địa hiện tại. Cài đặt GPS và vị trí động phủ trên thiết bị này giữ nguyên. Trận đang chạy và lịch Auto không được nhập.</p>'+
    btn('backup-download','Tải bản sao tiến độ hiện tại','plain')+btn('backup-apply','Xác nhận thay tiến độ','solid')+btn('backup','Huỷ','plain'));
  }catch{if(seq===backupSeq)note('Tệp sai định dạng, sai phiên bản hoặc bị hỏng')}
 };
 input.click();
}
function restoreBackup(){
 if(!stagedBackup||playing||next||tower)return;
 const stamp=now(),data=stagedBackup;
 const changed={...p,...data,auto:false,farm:null,training:true,last:stamp,dewTime:Math.min(stamp,data.dewTime),lastBattle:null,log:[],history:[],wins:{}};
 // Do not replace live progress unless browser storage accepted the validated file.
 try{localStorage.setItem(key,JSON.stringify(changed))}catch{return note('Trình duyệt không lưu được, tiến độ hiện tại giữ nguyên')}
 p=changed;stagedBackup=null;broken=false;
 bagFilter=-1;seed=0;branch=0;populate();go(2);note('Đã khôi phục tiến độ Thiên Địa');
}
function journeyBoard(){
 const full=p.xp>=need(),gate=[14,18,22,26].indexOf(p.lv+1),fee=gate<0?0:100*(gate+1);
 const missing=gate>=0&&!p.pills[gate+2];
 const nextHunt=huntAPI?.catalog.find(h=>!p.huntWins[h.id]);
 const formattedXp=Math.floor(p.xp)+' / '+need();
 const hasCombo=!!resonanceAPI?.resolve(activeLevels(),equippedCombo(),comboCatalog);
 const goals=[
  {name:'Khai mở động phủ',done:!!p.home,tip:'Có thể an cư trên bản đồ mô phỏng, rồi gieo cây và luyện đan.',action:'tab:0',label:p.home?'Về động phủ':'Chọn nơi an cư'},
  {name:'Thắng một trận lịch luyện',done:p.runs>0,tip:'Chạm một yêu thú trên bản đồ. Hàn Lập tự đánh; bạn có thể dùng trận ấn.',action:'journey-map',label:'Tìm yêu thú'},
  {name:'Thu phục Thỏ Mực',done:!!p.huntWins.C01,tip:'Ba đợt đánh, không cần GPS. Lần đầu thắng có Mặc Trúc Kiếm trong Hòm dị thú.',action:'patrol',label:'Mở bảng dị thú'},
  {name:'Mặc trang bị đầu tiên',done:p.gear.some(Boolean),tip:p.patrolLoot.length?'Có pháp bảo đang chờ trong Hòm dị thú. Nhận rồi chọn Trang bị.':'Chọn món trong Túi đồ để so với món đang mặc.',action:'tab:4',label:'Mở túi đồ'},
  {name:'Đột phá Luyện Khí',done:p.lv>0,tip:'Tu vi '+formattedXp+'. Đủ tu vi thì mở chân dung để đột phá.',action:'profile',label:'Xem cảnh giới'},
  {name:'Trang bị một Liên kích',done:hasCombo,tip:'Trang bị hai hệ khác nhau trong một bộ, mở Liên kích rồi chọn chiêu. Tích đủ 100% trong trận để dùng.',action:'journey-combo',label:'Chọn công pháp'}
 ];
 const completed=goals.filter(g=>g.done).length;
 const goalRow=g=>'<div class="journey-goal'+(g.done?' achieved':'')+'"><strong>'+(g.done?'Đã làm · ':'')+g.name+'</strong><p>'+g.tip+'</p>'+btn(g.action,g.label,'plain')+'</div>';
 const suggestion=p.patrolLoot.length?{title:'Nhận pháp bảo đang chờ',tip:'Bạn còn '+p.patrolLoot.length+' món chưa nhận.',target:'tab:4',label:'Mở hòm trong Túi đồ'}
  :full&&p.lv<29?{title:'Tới mốc đột phá',tip:missing?'Cần '+recipes[gate+2]+' và '+fee+' linh thạch.':fee>p.gold?'Cần thêm '+(fee-p.gold)+' linh thạch.':'Đủ tu vi để đột phá.',target:missing?(p.home?'brew':'tab:0'):'profile',label:missing?'Chuẩn bị đan':'Xem cảnh giới'}
  :nextHunt&&p.lv>=nextHunt.level&&p.runs?{title:'Đối thủ mới: '+nextHunt.name,tip:nextHunt.skill+' · '+nextHunt.tip,target:'patrol',label:'Mở bảng dị thú'}
  :null;
 modal('journey',title('Hành trình Hàn Lập',completed+' / '+goals.length+' mốc khởi đầu')+
  (suggestion?'<div class="journey-next"><strong>'+suggestion.title+'</strong><p>'+suggestion.tip+'</p>'+btn(suggestion.target,suggestion.label,'solid')+'</div>':'')+
  [...goals.filter(g=>!g.done),...goals.filter(g=>g.done)].map(goalRow).join(''));
}
function settings(){
 modal('settings',title('Thiết lập',broken?'Không thể lưu trên trình duyệt này':'Tiến độ lưu trên thiết bị này')+['collect','salvage','quiet','low'].map((k,i)=>btn('option:'+i,['Tự nhặt gần mình','Phân giải đồ yếu mới nhặt','Giảm chuyển động','Tiết kiệm pin'][i]+' · '+(p[k]?'Bật':'Tắt'),'plain')).join('')+btn('toggle-field-seal','Trận ấn Thiên Địa · '+(p.manualSeals?'Thủ công':'Tự động'),'plain')+btn('gps','Cập nhật GPS','plain')+(real?btn('nogps','Tắt GPS','plain'):'')+btn('relocate','Đặt lại động phủ tại đây','plain',!p.home)+btn('journey','Hành trình','plain')+btn('journal','Nhật ký thu hoạch','plain')+(backupAPI?btn('backup','Sao lưu Thiên Địa','plain'):'')+(huntAPI?btn('patrol','Tuần tra dị thú','plain'):'')+(!showTraining&&!tower&&!playing&&!next?btn('tower','Thí Luyện Tháp','plain')+p.history.filter(f=>!f.boss||f.story).map(f=>btn('known:'+p.history.indexOf(f),art(f.story?27:28,36)+f.name+' · Auto','listrow')).join(''):'')+'<p><a href="animation-preview.html" target="_blank" rel="noopener">Sân duyệt hoạt ảnh</a></p>')
}
function garden(){
 return title('Dược viên','Chọn hạt rồi chạm ô đất trống')+`<div class="strip">${herbs.map((n,i)=>btn('seed:'+i,itemArt(6+i,36)+p.seeds[i],seed===i?'chosen':'')).join('')}</div>`+line(herbs[seed],time(grow(seed)))+`<div class="plots">${p.plants.map((g,i)=>btn('plot:'+i,g?art(g.end-now()>grow(g.id)*.6?24:12+g.id,54)+(g.end<=now()?'Thu hoạch':clock(g.end)):art(25)+'Trồng',g&&g.end<=now()?'ripe':'')).join('')}</div>`+line('Lục dịch · −2 giờ',p.dew+' / '+(5+rank()))+btn('harvest','Thu hoạch tất cả','plain')+btn('plant','Gieo ô trống','plain')+btn('expand','Thêm 3 ô · 120 thạch','plain',p.gold<120||p.plants.length>=15)
}
function residence(){
 if(!p.home)return title('Động phủ','Chọn nơi an cư')+art(0,172)+`<p>${real?'Theo vị trí hiện tại':'Đang dùng vị trí mô phỏng'} · Lưu riêng trên máy</p>`+btn('create','Khai mở động phủ','solid')+(!real?btn('gps','Dùng GPS','plain'):'')
 if(view==='garden')return garden()
 if(view==='brew')return title('Luyện đan phòng',p.queue.length+' / 3 mẻ đang chờ')+(p.queue.length?'<div class="kiln">'+art(3,72)+(reduced()?'':face('world_fx',4,92,8))+'</div>':'')+p.queue.map(q=>line(recipes[q.id],clock(q.end))).join('')+recipes.map((n,i)=>btn('formula:'+i,art(30+i,54)+n+'<small>'+(p.books[i]?'Đã học':p.pages[i]+'/'+req[i]+' mảnh')+'</small>','listrow')).join('')
 if(view==='forge')return title('Luyện khí','10 linh quặng · 20 linh thạch')+art(4,100)+line('Linh quặng',p.ore)+slots.map((n,i)=>btn('forge:'+i,gearIcon(i)+n+' +'+(p.gear[i]?.power||0)+' → +'+((p.gear[i]?.power||0)+2),'listrow',p.ore<10||p.gold<20)).join('')
 return title('Động phủ',p.home.real?'An cư · Đã lưu vị trí':'An cư · Vùng mô phỏng')+`<div class="yard">${['Tĩnh tu','Dược viên','Luyện đan','Luyện khí','Tàng kinh'].map((n,i)=>!i&&!showTraining?'':btn(['tab:3','garden','brew','forge','tab:1'][i],art(i+1,i===0?105:81)+'<b>'+n+'</b>')).join('')}</div>`+btn('garden',art(10,48)+'Lục dịch　'+p.dew+' / '+(5+rank()),'plain')
}
function formula(i){
 const ok=materials[i].every(h=>p.herbs[h]>=1),fee=10*(i+1)
 modal('formula',title(recipes[i],i<2?'Dùng để tăng tu vi':'Đột phá '+ranks[i])+art(30+i,86)+materials[i].map(h=>btn('track:'+h,art(12+h,32)+herbs[h]+'　'+p.herbs[h]+'/1','listrow')).join('')+(p.books[i]?btn('mix:'+i,'Luyện · '+fee+' thạch · '+(i+1)*2+' phút','solid',!ok||p.gold<fee||p.queue.length>=3):btn('book:'+i,'Ghép tàn quyển · '+p.pages[i]+'/'+req[i],'solid',p.pages[i]<req[i]))+btn('garden','Đến dược viên','plain'))
}
function skills(){
 const build=p.builds[p.slot],lv=p.schools[branch]
 return title('Công pháp','Tối đa 2 hệ · Áp dụng từ lượt tiếp theo')+`<div class="offer">${p.builds.map((b,i)=>btn('slot:'+i,'Bộ '+(i+1),i===p.slot?'chosen':'')).join('')}</div><div class="offer">${engine.names.map((n,i)=>btn('branch:'+i,engine.glyph(i*6)+n+(build[i]?' •':''),branch===i?'chosen':'')).join('')}</div>`+line(engine.names[branch],ranks[lv])+btn('equip',build[branch]?'Gỡ hệ':'Trang bị','plain')+btn('school','Tiến giai · '+lv*40+' thạch','plain',lv>=5||p.gold<lv*40||rank()<lv)+`<div class="tree">${engine.arts.map(([n,r],i)=>Math.floor(i/6)===branch?btn('skill:'+i,engine.glyph(i)+n+'<small>'+(r>lv?ranks[r]:'Cấp '+p.learn[i])+'</small>',r>lv?'dim':''):'').join('')}</div>`+btn('experiment:0','Xem thử 4 hiệu ứng · '+engine.names[branch],'plain')+btn('combo','Liên kích · '+(comboCatalog.find(c=>c.id===equippedCombo())?.name||'Chọn hai hệ'),'plain')
}
function comboPanel(index=-1){
 const api=resonanceAPI,pair=api?.pair(activeLevels());
 const choices=api?.options(activeLevels(),comboCatalog)||[];
 const selected=choices.find(c=>c.id===equippedCombo())
 if(!choices.length)return modal('combo',title('Liên kích','Cần trang bị đúng hai hệ trong một bộ')+'<p>Vào Công pháp, chọn thêm một hệ. Mỗi cặp có một hiệu ứng và nhóm hoạt ảnh riêng.</p>'+btn('tab:1','Về Công pháp','plain'))
 const clip=choices.find((c,i)=>i===index)||selected||choices[0],
       i=choices.indexOf(clip),rule=api.rules[pair];
 activeClip=clip;
 modal('combo',title('Liên kích',rule.label+' · '+rule.effect)+stageMarkup(clip.name,engine.glyph(0))+
  '<p>'+clip.name+' · '+clip.description+'</p>'+line('Đang trang bị',selected?.name||'Chưa có')+
  '<p>Tích khí khi đánh và hạ quái. Mỗi đợt dùng tối đa một lần; đổi chiêu áp dụng từ lượt sau.</p>'+
  btn('equip-combo:'+i,selected===clip?'Gỡ liên kích':'Trang bị liên kích','solid')+
  btn('combo-auto','Tự dùng khi đang Auto: '+(p.autoCombo?'Bật':'Tắt'),'plain')+
  '<div class="tree">'+choices.map((c,j)=>btn('combo:'+j,c.name,j===i?'chosen':'')).join('')+'</div>');
 playPreview(clip)
}
function skill(i){
 const [n,r,c,desc]=engine.arts[i],v=p.learn[i],fee=c+v*13+v*v*3,cap=Math.min(6-r,p.schools[Math.floor(i/6)]-r+2)
 activeClip=window.LinhSkillPreviews?.find(c=>c.id===i)
 modal('skill',title(n,ranks[r])+stageMarkup(n,engine.glyph(i))+`<p>${desc(Math.min(v+1,6-r))}</p>`+line('Hiện tại','Cấp '+v)+btn('learn:'+i,p.schools[Math.floor(i/6)]<r?'Cần tiến giai':v>=cap?'Đã tối đa':(v?'Nâng':'Học')+' · '+fee+' thạch','solid',p.schools[Math.floor(i/6)]<r||v>=cap||p.gold<fee))
 playPreview(activeClip)
}
function bag(){
 let items=[]
 const add=(id,a,n,icon=art)=>{if(n)items.push(btn(a,icon(id,41)+'<small>'+n+'</small>'))}
 p.herbs.forEach((n,i)=>add(i+12,'track:'+i,n));p.seeds.forEach((n,i)=>add(6+i,'track:'+i,n,itemArt))
 p.pills.forEach((n,i)=>add(i+30,'pill:'+i,n));p.pages.forEach((n,i)=>add(18+i,'formula:'+i,n,itemArt));add(26,'forge',p.ore)
 const salvageCount=p.bag.filter(weaker).length;
 const stash=p.patrolLoot.map(id=>gearAPI?.find(id)).filter(Boolean);
 const filtered=p.bag.map((g,i)=>({g,i})).filter(({g})=>bagFilter<0||g.type===bagFilter)
  .sort((a,b)=>Number(protectedItem(b.g))-Number(protectedItem(a.g))||b.g.power-a.g.power||a.i-b.i);
 const wearing=slots.map((n,i)=>{const g=p.gear[i];return `<div>${gearIcon(i)}<span>${g?gearName(g)+' +'+g.power+'%':n+' · Trống'}<small>${gearAPI?.trait(g)?.desc||''}</small></span></div>`}).join('');
 return title('Túi trữ vật',p.bag.length+' / 60 món trang bị · Dư chuyển thành quặng')+
  `<div class="wearing">${wearing}</div>`+
  (stash.length?'<h3>Hòm dị thú</h3>'+stash.map(g=>btn('claim-relic:'+g.id,gearIcon(g.type)+g.name+' · Nhận','listrow',p.bag.length>=60)).join('')+(p.bag.length>=60?'<p>Túi đầy. Pháp bảo vẫn nằm trong hòm.</p>':''):'')+
  '<h3>Trang bị</h3><div class="gear-filters">'+['Tất cả',...slots].map((label,i)=>btn('bag-filter:'+(i-1),label,bagFilter===i-1?'chosen':'')).join('')+'</div>'+
  btn('best','Mặc nhanh','plain',!p.bag.some(g=>!protectedItem(p.gear[g.type])&&!gearAPI?.trait(g)&&g.power>(p.gear[g.type]?.power||0)))+
  btn('recycle','Rã đồ yếu'+(salvageCount?' · '+salvageCount:''),'plain',!salvageCount)+
  `<div class="pockets">${filtered.map(({g,i})=>btn('item:'+i,gearIcon(g.type)+'<small>'+(gearAPI?.trait(g)?'✦ ':g.locked?'Khoá ':'')+'+'+g.power+'</small>',g.power>(p.gear[g.type]?.power||0)?'better':'')).join('')}</div>`+
  (!filtered.length?'<p>Không có trang bị trong mục này.</p>':'')+'<h3>Nguyên liệu</h3><div class="pockets">'+items.join('')+'</div>';
}
function training(){
 return title('Tu luyện',p.training?'Tĩnh tu · Tích lũy tối đa 8 giờ':p.farm?.name||'Thí luyện')+('<div class="cultivator">'+(p.training&&!reduced()?face('meditate',3,144,8,8,2000):'')+face(avatar(),0,110,16)+'</div>')+line('Tu vi',Math.floor(p.xp)+' / '+need())+line('Lịch luyện',p.runs+' lượt thắng')+(playing||next?btn('watch','Xem trận','solid')+btn('rest','Dừng và tĩnh tu','plain'):btn('tab:2','Đi lịch luyện','solid')+(p.farm&&!p.farm.hunt&&(!p.farm.boss||p.farm.story)?btn('again','Tự động · '+p.farm.name,'plain'):'' )+btn('tower','Thí Luyện Tháp · 20 đợt','plain')+p.history.map((f,i)=>f.boss&&!f.story?'':btn('known:'+i,art(f.story?27:28,40)+f.name+' · Auto','listrow',!engine.ready())).join(''))+btn('journal','Nhật ký','plain')
}
function render(){
 engine.lowMotion=p.low||p.quiet
 const combat=tower||showFight
 const realm=$('realm'),atlas=$('atlas')
 const entering=showFight&&!realm.classList.contains('battle')
 main.hidden=!combat;atlas.hidden=tab!==2;$('screen').hidden=tab===2||combat
 $('crown').hidden=tower
 if(tab===2)paint()
 else if(!combat)$('screen').innerHTML=[residence,skills,null,training,bag][tab]()
 if(entering){
  clearTimeout(hold);drag.clear();moved=false
  // Resolve the initial camera position even when entering from another tab.
  atlas.getBoundingClientRect()
 }
 realm.className=(tower?'tower':showFight?'battle':'')+(p.low?' eco':'')+(p.quiet?' calm':'')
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
 if(i===3&&!tower&&!showTraining)i=2
 if(tower&&i!==3)stop()
 close();tab=i;view=v;showFight=i===2&&v==='watch'&&!!(playing||next)
 $('screen').scrollTop=0;render()
}
function harvest(i){
 const g=p.plants[i];if(!g||g.end>now())return
 const count=1+Math.min(4,Math.floor((now()-g.end)/grow(g.id)))
 p.herbs[g.id]+=count;p.seeds[g.id]+=2;p.plants[i]=0;log(herbs[g.id]+' +'+count);LS.sound('loot')
}
function install(i){
 const g=p.bag[i];if(!g)return false;
 const old=p.gear[g.type];p.gear[g.type]=g
 if(old)p.bag[i]=old;else p.bag.splice(i,1)
 return true
}

function act(cmd){
 const [a,b]=cmd.split(':'),i=Number(b),build=p.builds[p.slot]
 switch(a){
 case 'tab':go(i);break
 case 'gps':
  if(!p.useGPS)return modal('gps',title('Dùng vị trí hiện tại')+'<p>Vị trí vùng chơi được lưu trên thiết bị. Bản đồ tải các ô ảnh quanh bạn từ CARTO khi có mạng.</p>'+btn('consent','Bật GPS','solid')+btn('close','Tiếp tục mô phỏng','plain'))
  close();locate();break
 case 'consent':close();locate();break
 case 'nogps':
  navigator.geolocation?.clearWatch(watch);watch=null;p.useGPS=false;real=false;pos={lat:0,lon:0};pan=[0,0];zoom=1;tileKey='';loadedMap=false;$('ground').replaceChildren();populate();close();break
 case 'unmark':p.marks.splice(i,1);break
 case 'known':return enterField(p.history[i],true)
 case 'filter':p.filter=(p.filter+1)%3;paint();break
 case 'center':pan=[0,0];zoom=1;paint();break
 case 'zoom':magnify(i?1.4:1/1.4);break
 case 'pick':return pick(i)
 case 'close':close();break
 case 'profile':return profile()
 case 'rise':{
  const g=[14,18,22,26].indexOf(p.lv+1)
  if(p.xp<need()||p.lv>=29)return
  if(g>=0){if(!p.pills[g+2]||p.gold<100*(g+1))return;p.pills[g+2]--;p.gold-=100*(g+1)}
  p.lv++;p.xp=0;populate();zoom=1;pan=[0,0];close();burst(4);LS.sound('rise');log('Đột phá · '+stage());break
 }
 case 'again':return enterField(p.farm,true)
 case 'minimize':return go(2)
 case 'loop':
  if(!showFight||p.farm.hunt||p.farm.boss&&!p.farm.story)return
  if(next){stop();save();return go(2)}
  p.auto=!p.auto;save();hud();return
 case 'rest':{
  const target=tab===2||!showTraining?2:3
  stop();go(target);break
 }
 case 'tower':close();if(playing||next)return go(2,'watch');if(!engine.ready())return note('Đang nạp chiến trường');tower=true;p.training=false;engine.tower();go(3);break
 case 'patrol':return patrolBoard()
 case 'hunt':{
  const f=huntAPI?.encounter(b,p.lv);
  if(!f)return note('Cảnh giới chưa đủ để tuần tra');
  return enterField(f,false);
 }
 case 'journey':return journeyBoard()
 case 'journey-map':p.filter=2;zoom=1;pan=[0,0];save();return go(2)
 case 'journey-combo':go(1);return comboPanel()
 case 'watch':return go(2,'watch')
 case 'battle-report':return showBattleReport()
 case 'journal':return modal('journal',title('Thu hoạch',p.runs+' lượt thắng')+(p.lastBattle?btn('battle-report','Xem kết quả trận gần nhất','plain'):'')+p.log.map(s=>'<p>'+s+'</p>').join(''))
 case 'settings':return settings()
 case 'backup':return backupPanel()
 case 'backup-download':return downloadBackup()
 case 'backup-pick':return chooseBackup()
 case 'backup-apply':return restoreBackup()
 case 'toggle-field-seal':p.manualSeals=!p.manualSeals;engine.setFieldSeals?.(!p.manualSeals);save();return settings()
 case 'option':{
  const k=['collect','salvage','quiet','low'][i];p[k]=!p[k];settings();break
 }
 case 'relocate':return modal('move',title('Di chuyển động phủ',real?'Chuyển đến vị trí GPS hiện tại':'Chuyển đến bản đồ mô phỏng')+btn('create','Xác nhận','solid'))
 case 'create':p.home={...pos,real,id:p.home?.id||p.born,level:1};go(0);burst(7,null,'world_fx',172);break
 case 'garden':case 'brew':case 'forge':
  if(a==='forge'&&b!==undefined){
   if(p.ore<10||p.gold<20)return
   p.ore-=10;p.gold-=20;p.gear[i]??={type:i,power:0};p.gear[i].power+=2;afterPaint('world_fx',6,'[data-do="forge:'+i+'"]');LS.sound('buy')
  }
  go(0,a);break
 case 'seed':seed=i;break
 case 'plant':case 'plot':{
  const g=p.plants[i]
  if(g){
   if(g.end<=now()){harvest(i);afterPaint('world_fx',0,'[data-do="plot:'+i+'"]')}
   else return modal('plant',title(herbs[g.id],clock(g.end))+art(12+g.id,88)+btn('water:'+i,'Dùng 1 giọt · −2 giờ','solid',!p.dew))
  }else if(!p.seeds[seed])return note('Cần hạt giống · Thu thập trên bản đồ')
  else {
   const first=p.plants.findIndex((v,j)=>!v&&(a==='plant'||j===i))
   if(first<0)return
   afterPaint('world_fx',1,'[data-do="plot:'+first+'"]')
   p.plants.forEach((v,j)=>{if(!v&&p.seeds[seed]&&(a==='plant'||j===i)){p.seeds[seed]--;p.plants[j]={id:seed,end:now()+grow(seed)}}})
  }
  break
 }
 case 'water':if(p.dew&&p.plants[i]){p.dew--;p.plants[i].end-=2*hour;afterPaint('world_fx',2,'[data-do="plot:'+i+'"]');LS.sound('rise');go(0,'garden')}break
 case 'harvest':if(p.plants.some(g=>g&&g.end<=now()))burst(0,null,'world_fx');p.plants.forEach((_,j)=>harvest(j));break
 case 'expand':if(p.gold>=120&&p.plants.length<15){p.gold-=120;p.plants.push(0,0,0)}break
 case 'formula':if(!p.home)return go(0);return formula(i)
 case 'track':return modal('herb',title(herbs[i],p.herbs[i]+' cây · '+p.seeds[i]+' hạt')+art(12+i,85)+btn('target:'+i,'Theo dõi trên bản đồ','solid')+btn('sow:'+i,'Đến dược viên','plain'))
 case 'target':p.target=p.target===i?-1:i;p.filter=0;go(2);break
 case 'sow':seed=i;go(0,'garden');break
 case 'book':if(p.pages[i]>=req[i]){p.pages[i]-=req[i];p.books[i]=1;formula(i);afterPaint('ui_fx',1,'#popup .wood')}break
 case 'mix':{
  const fee=10*(i+1)
  if(!p.books[i]||p.gold<fee||p.queue.length>=3||materials[i].some(h=>p.herbs[h]<1))return
  p.gold-=fee;materials[i].forEach(h=>p.herbs[h]--)
  p.queue.push({id:i,end:(p.queue.at(-1)?.end||now())+2*(i+1)*minute,n:Math.random()<.15?2:1})
  go(0,'brew');LS.sound('buy');break
 }
 case 'pill':if(i>=2)return profile();if(p.pills[i]&&p.xp<need()){p.pills[i]--;gain(i?150:50);burst(5);note('Đã dùng '+recipes[i])}break
 case 'branch':branch=i;break
 case 'slot':p.slot=i;break
 case 'equip':{
  const n=build.filter(Boolean).length
  if(build[branch]&&n===1)return note('Giữ ít nhất một hệ')
  if(!build[branch]&&n===2)return note('Gỡ một hệ trước')
  build[branch]=1-build[branch];afterPaint('ui_fx',2,'[data-do="branch:'+branch+'"]');break
 }
 case 'school':p.gold-=p.schools[branch]++*40;afterPaint('ui_fx',1,'[data-do="branch:'+branch+'"]');LS.sound('rise');break
 case 'combo':return comboPanel(i)
 case 'equip-combo':{
  const key=resonanceAPI?.pair(activeLevels()),c=resonanceAPI?.options(activeLevels(),comboCatalog)[i];
  if(!key||!c)return;
  if(!p.comboByPair||typeof p.comboByPair!=='object'||Array.isArray(p.comboByPair))p.comboByPair={};
  if(p.comboByPair[key]===c.id)delete p.comboByPair[key];else p.comboByPair[key]=c.id;
  save();return comboPanel(i)
 }
 case 'combo-auto':p.autoCombo=!p.autoCombo;save();return comboPanel()
 case 'combo-cast':engine.castResonance?.();syncResonance(engine.resonanceStatus?.());return
 case 'experiment':return experiment(i)
 case 'replay':return playPreview(activeClip)
 case 'skill':return skill(i)
 case 'learn':{const n=p.learn[i];p.gold-=engine.arts[i][2]+n*13+n*n*3;p.learn[i]++;afterPaint('ui_fx',1,'[data-do="skill:'+i+'"]');LS.sound('buy');close();break}
 case 'item':return gearModal(i)
 case 'bag-filter':if(i>=-1&&i<=2&&Number.isInteger(i)){bagFilter=i;render()}return
 case 'gear-lock':{
  const g=p.bag[i];if(!g||gearAPI?.trait(g))return;
  g.locked=!g.locked;save();render();return gearModal(i);
 }
 case 'claim-relic':{
  if(p.bag.length>=60)return note('Túi đầy, món vẫn ở trong hòm');
  const g=gearAPI?.named(b),idx=p.patrolLoot.indexOf(b);
  if(!g||idx<0)return;
  p.bag.push(g);p.patrolLoot.splice(idx,1);bagFilter=-1;note('Đã nhận '+gearName(g));break
 }
 case 'wear':if(install(i)){afterPaint('ui_fx',2,'[data-do="best"]');close()}break
 case 'confirm-scrap':{
  const g=p.bag[i];if(!g||protectedItem(g))return;
  return modal('scrap',title('Phân giải '+gearName(g),'Nhận 2 linh quặng')+btn('scrap:'+i,'Xác nhận','solid')+btn('item:'+i,'Quay lại','plain'));
 }
 case 'scrap':if(!p.bag[i]||protectedItem(p.bag[i]))return;
  p.ore+=2;afterPaint('ui_fx',3,'[data-do="recycle"]');p.bag.splice(i,1);close();break
 case 'best':{
  let fitted=0;
  for(let type=0;type<3;type++){
   if(protectedItem(p.gear[type]))continue;
   let best=-1,power=p.gear[type]?.power||0;
   p.bag.forEach((g,j)=>{if(g.type===type&&!gearAPI?.trait(g)&&g.power>power){power=g.power;best=j}});
   if(best>=0&&install(best))fitted++;
  }
  note(fitted?'Đã đổi '+fitted+' món thường':'Không có món thường tốt hơn');break
 }
 case 'recycle':{
  const n=p.bag.filter(weaker).length;if(!n)return;
  return modal('recycle',title('Phân giải '+n+' món thường','Giữ đồ khoá và pháp bảo dị thú')+
   btn('confirm-recycle','Xác nhận · +'+(n*2)+' quặng','solid')+btn('close','Huỷ','plain'));
 }
 case 'confirm-recycle':{
  const before=p.bag.length;p.bag=p.bag.filter(g=>!weaker(g));
  p.ore+=(before-p.bag.length)*2;close();break
 }
 }
 save();render()
}
let hold;let drag=new Map(),lastDist=0,moved=false
function magnify(f){const z=Math.max(.6,Math.min(5,zoom*f));pan=pan.map(v=>v*z/zoom);zoom=z;paint()}
const map=$('atlas')
map.onpointerdown=e=>{
 if(showFight)return
 clearTimeout(hold)
 if(!drag.size&&!e.target.closest('button')){
  const rect=map.getBoundingClientRect(),dx=e.clientX-rect.left-rect.width/2-pan[0],dy=e.clientY-rect.top-rect.height*.49-pan[1]
  hold=setTimeout(()=>{
   moved=true;p.marks.push({real,lat:pos.lat-dy/scale()/111320,lon:pos.lon+dx/scale()/111320/cos()})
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
$('realm').addEventListener('click',e=>{
 if(e.target===$('shade'))return close()
 const b=e.target.closest('[data-do]');if(!b||moved&&map.contains(b))return
 act(b.dataset.do)
})
window.addEventListener('resize',()=>{paint();if(showFight)focusField()})
function tick(){
 if(document.hidden)return
 const n=p.queue.length;advance()
 if(next&&next<=now()&&p.auto&&engine.ready()){begin(p.farm);render()}
 if(showTraining&&tab===3&&!playing&&!tower&&!next&&$('shade').hidden){
  const live=$('screen').querySelector('.pair b')
  if(live)live.textContent=Math.floor(p.xp)+' / '+need()
 }
 if(tab===2&&!showFight&&!drag.size){
  if(p.collect)for(const m of markers)if(m.at<=now()&&['herb','ore'].includes(m.type)&&Math.hypot(...distance(m))<=reach())pick(m.i,true)
  if(markers.some(m=>m.at&&m.at<=now())){markers.forEach(m=>{if(m.at<=now())m.at=0});paint()}
 }
 let done=false
 document.querySelectorAll('#realm [data-end]').forEach(el=>{const d=+el.dataset.end-now();if(d<=0&&el.textContent!=='0′ 0″')done=true;el.textContent=time(d)})
 if((done||n!==p.queue.length)&&tab===0&&$('shade').hidden){
  render()
  if(view==='brew'&&n>p.queue.length)afterPaint('world_fx',5,'#screen h2')
  if(view==='garden'&&done)afterPaint('world_fx',3,'.plots .ripe')
 }
 hud()
}
window.addEventListener('pagehide',save)
document.addEventListener('visibilitychange',()=>{if(document.hidden){advance();save()}else{tick();if(offline){note(offline);offline=''};save()}})
if(p.useGPS&&p.area?.real){real=true;pos={lat:p.area.lat,lon:p.area.lon}}
populate();render()
if(offline){note(offline);offline=''}
if(p.auto&&p.farm){p.training=false;const r=setInterval(()=>{if(!p.auto||engine.ready()){clearInterval(r);if(p.auto&&!playing)begin(p.farm)}},350)}
else p.training=true
setInterval(tick,1000);setInterval(()=>{if(!document.hidden)save()},10000)
navigator.permissions?.query({name:'geolocation'}).then(r=>{if(p.useGPS&&r.state==='granted')locate()}).catch(()=>{})
})

