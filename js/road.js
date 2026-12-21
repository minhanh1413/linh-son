addEventListener('DOMContentLoaded',()=>{
 const design=window.LinhDesign
 const bridge=window.roadBridge;if(!bridge)return
 const key=location.hash==='#test-v7'?'linhson.path.test.7':'linhson.path.7',old=bridge.get()
 let stored,warning='',blocked=false,previous
 try{
  const raw=localStorage.getItem(key),backup=localStorage.getItem(key+'.backup')
  stored=readRoadSave(raw)
  if(!stored&&(raw!=null||backup!=null)){
   stored=readRoadSave(backup)
   if(stored)warning='Đã khôi phục bản lưu dự phòng'
   else{blocked=true;warning='Bản lưu lỗi · Chơi tạm, dữ liệu gốc được giữ lại'}
  }
  if(stored){previous=JSON.stringify(stored);if(stored.version==null&&!localStorage.getItem(key+".v7"))localStorage.setItem(key+".v7",previous)}
 }catch{warning='Không đọc được bộ nhớ · Chơi tạm';blocked=true}
 const C=window.LinhCraft,world=bridge.get
 let dirty=false,formulaId=C.names[old.tracked]?old.tracked:0,recipeFilter=0
 function gather(map,elite,kills){
  const p=world()
  if(kills%8===0){
   const cycle=map===4?[0,2,0,1,2,3,4,5,6,7,8,9,10,11]:[0,2,0,1,2]
   const id=cycle[(kills/8-1)%cycle.length]
   p.herbs[id]++;p.gold+=3
   if(kills%40===0)p.seeds[(kills/40-1)%12]++
  }
  if(elite&&map>=3){
   p.eliteHarvest=(p.eliteHarvest||0)+1
   if(p.eliteHarvest%4===0)C.reward(p,map-2)
  }
  dirty=true
 }
 const P=cultivate(stored||{},Math.random,gather,gold=>{world().gold+=gold;dirty=true}),{s,build,blades,pool,traits}=P
 const Art=window.RealmArt,body=Art.controller()
 let previewRank=-1,ascended=-10
 const motion=window.LinhMotion?.create(true)
 let pendingMove=null
 const realm=()=>test&&previewRank>=0?previewRank:P.stats().realm
 const limit=()=>mobs.reduce((v,m)=>m.hp>0?Math.min(v,m.x-48):v,155)
 const handAt=time=>motion?.sample(time,limit(),reduced.matches)?.hand||[77,353]
 // A legacy breakthrough saved the previous realm's full progress.
 if(s.coreRealm==null){
  const lv=old.lv||0
  s.coreRealm=Math.max(+!!s.up,Math.min(4,1+Math.floor((lv-14)/4)))
  if(s.coreRealm){
   s.up=true;s.stage=5;s.highestMap=6
   s.xp=Math.max(0,lv-14)%4*25
  }
 }
 if(!stored){
 for(const v of old.equipmentV1.items){
 if(v.k||v.b===11){const item={id:++s.seq,k:v.k||9,q:Math.min(4,v.q||0),power:v.power||160,cost:v.cost||2,lines:{0:v.lines?.atk||0,2:v.lines?.crit||0}}
 s.bag.push(item);if(old.equipmentV1.worn.includes(v.id)&&P.cost(build())+item.cost<=P.cap())build().ids.push(item.id)}
 if(v.b===11)s.relic=true}

 if(location.hash==='#test-v7'&&['','localhost','127.0.0.1'].includes(location.hostname)){
 for(const d of s.puppet){d.parts=20;d.plan=1}
 Object.assign(s,{ore:[200,200,200,200,200],tickets:300,paper:200,herb:100,inc:50,stage:2,kills:50,relic:true})}}
 if(!stored)s.mapId=s.highestMap=s.stage+1
 if(P.fitSets())warning='Đã tháo bớt trang bị vượt thần thức · Vật phẩm vẫn trong túi'
 const fmt=RoadCore.number
 const root=document.createElement('section')
 root.id='road';document.getElementById('realm').append(root)
 root.innerHTML='<canvas width="720" height="1280"></canvas><div class="rh"></div><div class="summit"></div><div class="rail"></div><div class="ra"></div><div class="loadout"></div><div class="resources"></div><div class="guide"></div><div class="status" role="status"></div><footer></footer><article hidden></article><output aria-live="polite"></output>'
 const el=q=>root.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),panel=el('article')
 c.scale(2,2)
 const btn=(id,label,active=false)=>'<button data-r="'+id+'" class="'+(active?'on':'')+'">'+label+'</button>'
 const names=['Hành trang','Rèn kiếm','Vẽ phù','Công pháp','Chế khôi','Khí vận','Chiến báo','Luyện bảo','Phi kiếm','Phù xuất chiến','Luyện đan','Khôi lỗi','Pháp bảo','Đột phá','Kiếm vừa rèn','Lịch luyện trở về','Hành trình','Lực chiến','Nhân vật','Động phủ','Thiết lập','Lịch luyện','Vấn Đạo','Chiến báo','Vật phẩm','Trang bị']
 const apparel=P.personal?gearView(P.personal,s,btn):null
 const colors=['#686861','#368450','#326da0','#865497','#b4521e'],grades=['Phàm','Hạ','Trung','Thượng','Cực']
 const itemIcon=(group,id)=>design?.icon(group,id)||''
 const art=(file,i,n=6)=>(file==='swords'?itemIcon('sword',i+1):'')||'<i style="background-image:url(assets/sprites/'+file+'.png);background-size:'+n*100+'% auto;background-position:-'+i%n*36+'px -'+Math.floor(i/n)*36+'px"></i>'
 const workshops=[1,10,2,4,7]
 const dock=(i)=>art('hud-dock',i,4)
 el('footer').innerHTML=btn('tab18','<i class="portrait"></i>Nhân vật')+btn('tab0',itemIcon('consumable',7)+'Hành trang')+
  btn('workshop',itemIcon('consumable',6)+'Lò luyện')+btn('tab3',dock(1)+'Công pháp')+btn('tab19',dock(0)+'Động phủ')
 let tab=-1,q=0,k=1,selected=0,compare=0,msg=0,busy=false,test=0,damage={},t=0,bow=-1,flash=-1
 bridge.blades=blades
 let restoring=false
 function exportSave(){
  const link=document.createElement('a')
  const url=URL.createObjectURL(new Blob([JSON.stringify({...s,last:Date.now()})],{type:'application/json'}))
  link.href=url;link.download='Thanh-Van-Son-'+Date.now()+'.json'
  link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 function importSave(){
  const file=document.createElement('input')
  file.type='file';file.accept='.json'
  file.onchange=async()=>{
   const chosen=file.files[0]
   if(!chosen)return
   try{
    const data=chosen.size<=2000000&&readRoadSave(await chosen.text())
    if(!data)return note('Bản lưu không hợp lệ · Đã giữ tiến độ hiện tại')
    if(busy||test||!confirm('Thay tiến độ Thanh Vân Sơn bằng bản lưu có '+data.bag.length+' kiếm? Dược viên giữ nguyên.'))return
    if(!blocked)localStorage.setItem(key+'.backup',JSON.stringify(s))
    localStorage.setItem(key,JSON.stringify({...data,recycle:false,last:Date.now()}))
    restoring=true;location.reload()
   }catch{note('Không thể nhập bản lưu · Kiểm tra tệp và bộ nhớ')}
  }
  file.click()
 }
 function checkLoadout(){
  if(editing||duel||trial||test)return
  const signature=JSON.stringify([s.mapId,s.set,build(),s.threshold,s.coreRealm,s.xp])
  if(s.measured&&signature!==s.measured){
   s.rate=s.kpm=s.usage=s.plain=s.charmFraction=0
   sample=resources();startKills=s.kills;begin=t;spent=earned=0
  }
  s.measured=signature
 }
 function save(){
  checkLoadout()
  if(blocked||restoring)return
  if(dirty){bridge.save?.();dirty=false}
  if(!duel)s.last=s.lastSettledAt=Math.max(s.last,s.lastSettledAt,Date.now())
  const raw=JSON.stringify(editing?{...s,set:priorSet}:s)
  try{
   localStorage.setItem(key,raw)
   try{localStorage.setItem(key+'.backup',previous||raw);warning=''}
   catch{warning='Đã lưu · Không đủ chỗ tạo dự phòng'}
   previous=raw
  }catch{warning='Không lưu được · Kiểm tra bộ nhớ trình duyệt'}
  el('.status').textContent=warning
 }
 function note(x){el('output').textContent=x;msg=t+2.4}
 const level=()=>Art.ranks[realm()]
 let editing=false,priorSet=0
 let trial=null,duel=null,floor=(s.bossCleared+1),report=null,guard=0,packKind=0
 const region=()=>P.maps[s.mapId-1]
 const bossSet=()=>{const b=s.sets[1];return b.ids.length||b.pet||b.relic||b.skills.length||b.spell!==1?b:s.sets[0]}
 const faceBoss=n=>{
  const i=P.tower(n).index
  return '<i class="duelFace" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*100+'%"></i>'
 }
 let inspectItem=0,inspectFrom=21,inspectScroll=0
 const lootBook=[
  ['Giấy phù','Dùng để vẽ Hỏa Cầu và Liên Châu.','Mỗi 3 quái nhận 1 giấy. Thanh Trúc Lâm có 25% cơ hội nhận thêm 1.'],
  ['Linh mực','Dùng cùng giấy để vẽ Liên Châu.','Mỗi 5 quái nhận 1 mực. Hỏa Vân Động có 25% cơ hội nhận thêm 1.'],
  ['Thảo vụn','Đổi 4 thảo vụn lấy 1 giọt lục dịch tại Luyện đan.','Từ bản đồ 2, mỗi 4 quái nhận 1. Bách Thảo Viên có 25% cơ hội nhận thêm 1.'],
  ['Dược liệu quý','Đổi 3 dược liệu lấy 1 Yêu hạch để luyện Trúc Cơ Đan.','Tỷ lệ dưới đây tính trên mỗi quái.'],
  ['Vé tham ngộ','Dùng để lĩnh ngộ công pháp hoặc triệu hồi bản vẽ khôi lỗi.','2,5% mỗi quái. Thắng lần đầu mỗi ải Vấn Đạo nhận thêm '+P.duelReward.tickets+' vé.'],
  ['Nhang','Vái tại Lư hương để nhận 20 điểm cơ duyên mỗi nén.','8% mỗi quái. Yêu thú hiếm cho thêm 1 nén. Thắng lần đầu mỗi ải Vấn Đạo nhận '+P.duelReward.inc+' nén.'],
  ['Cơ duyên','Tích đủ để tăng cấp Khí vận, cải thiện phẩm khoáng.','Quái thường cho 1 điểm, tinh anh cho 5. Vái tại Lư hương hoặc thắng lần đầu mỗi ải Vấn Đạo để nhận thêm.'],
  ...grades.map((g,i)=>['Khoáng '+g,'Rèn phi kiếm cùng phẩm.'+(i===0?' Dùng để sửa khôi lỗi.':i===2?' Dùng để luyện Lôi ấn.':''),'Quái thường / tinh anh có 12% / 60% rơi khoáng, riêng map 2 và 5 là 15% / 75%. Tỷ lệ bên dưới là phẩm khi đã rơi khoáng.']),
  ...P.models.map(m=>[m.part,'Linh kiện luyện chế và nâng cấp '+m.name+'.','Mỗi 10 quái nhận một linh kiện, luân phiên 5 loại. Yêu Thú Cốc có 25% cơ hội nhận thêm một linh kiện ngẫu nhiên.'])
 ]
 const herbStart=lootBook.length
 lootBook.push(...C.herbs.map((name,i)=>[name,C.plants.flatMap((rows,j)=>rows.some(r=>r[0]===i)?[C.names[j]]:[]).join(' · ')||'Luyện pháp bảo và giấy phù','Dược viên · '+(i<=2?'Tất cả bản đồ':'Bách Thảo Viên')+' · Thu hoạch đúng tuổi ghi trên công thức.']))
 const pageLoot=lootBook.length
 lootBook.push(['Mảnh đan phương','Ghép tại Luyện đan. Ưu tiên đan phương đang theo dõi.','Thắng Vấn Đạo hoặc diệt 4 tinh anh từ bản đồ 3. Có 1% cơ hội nhận đủ mảnh.'])
 const lootArt=(i,size)=>i>=herbStart?design?.icon(i===pageLoot?'page':'herb',i===pageLoot?2:i-herbStart,size)||'':design?.icon(i<7?'road':i<12?'ore':'puppet-part',i<6?i:i===6?9:i<12?i-7:P.models[i-12].id,size)||''
 const lootButton=i=>'<button class="lootPick" data-r="loot:'+i+'" aria-label="'+lootBook[i][0]+'" title="'+lootBook[i][0]+'">'+lootArt(i,34)+'</button>'
 function availableLoot(n){
  const map=P.maps[n-1]
  return [0,...(n>=2?[2]:[]),...(n>=5?[1]:[]),...(map[4]?[3]:[]),4,5,6,...map[3].flatMap((w,i)=>w?[7+i]:[]),12,13,14,15,16,...C.herbs.flatMap((_,i)=>n===4||i<3?[herbStart+i]:[]),...(n>=3?[pageLoot]:[])]
 }
 function lootDetails(i){
  const [name,use,source]=lootBook[i]
  return '<div class="lootDetails">'+lootArt(i,62)+'<strong>'+name+'</strong><p>'+use+'</p>'+band('Nơi kiếm')+'<p>'+source+'</p>'+
   P.maps.map(([title,,,weights,chance],k)=>{
    if(!availableLoot(k+1).includes(i))return ''
    const rate=i===3?chance*100:i>=7&&i<12?P.rates(s.level,k+1)[i-7]:null
    return '<div><span>'+(k+1)+' · '+title+'</span><b>'+(rate==null?'':rate.toLocaleString('vi-VN',{maximumFractionDigits:2})+'% ')+(k>=s.highestMap?' · Chưa mở':k+1===s.mapId?' · Đang farm':'')+'</b></div>'
   }).join('')+'</div>'+btn('close','Quay lại',true)
 }
 const gifts=[[4,'Vé tham ngộ',P.duelReward.tickets],[5,'Nhang',P.duelReward.inc],[6,'Cơ duyên',P.duelReward.qi]]
 function rewardIcons(claimed=false){
  return '<div class="vdGifts'+(claimed?' claimed':'')+'">'+gifts.map(([icon,name,amount],i)=>
   '<button data-r="gift:'+i+'" aria-label="'+name+' × '+amount+'" title="'+name+'">'+
   lootArt(icon,44)+'<b>×'+amount+'</b></button>').join('')+'</div>'
 }
 const summary=r=>r.win?'Thắng · '+r.time.toFixed(1)+'s':'Boss còn '+r.hp.toFixed(1)+'%'


 function syncRoad(sel,html){
 const node=el(sel)
 if(node._road!==html){node._road=html;node.innerHTML=html}
 }
 const totalOre=()=>s.ore.reduce((a,b)=>a+b,0)
 const canForge=()=>s.bag.length<120&&s.ore.some(v=>v>=6)
 const canRise=()=>!s.up&&s.xp===100&&world().pills[2]>0&&s.stage===5
 const dot=on=>on?'<u class="signal" aria-label="Có thể thực hiện"></u>':''
 function goal(){
  if(!blades().length&&s.bag.length)return ['tab8','Trang bị phi kiếm đầu tiên']
  if(!s.bag.length)return ['first',canForge()?'Rèn phi kiếm đầu tiên':'Gom khoáng · '+Math.max(...s.ore)+'/6']
  if(canRise())return ['tab13','Đột phá Trúc Cơ']
  if(s.stage&&s.xp<100&&world().pills[0])return ['tab10','Dùng Tụ Khí Đan · +'+C.gain(0,s.coreRealm||0)+' tu vi']
  if(s.stage===5)return s.up?['test','Thử sức tại Thí Kiếm Đài']:s.xp<100?['tab10','Luyện đan tăng tu vi']:['tab13','Chuẩn bị Trúc Cơ Đan']
  return ['tab21','Thử thách mở '+P.maps[s.highestMap][0]]
 }
 function hud(){
  if(duel){
   const f=duel,u=t-f.start
   const state=f.cast-u<=1?'Tụ · '+f.skill:f.plate>u?'Thiết Bích':f.regen?'Hồi Xuân':f.shield?'Khiên ×'+f.shield:u<f.weak?'Suy yếu':f.m.phase?'Cuồng hóa':'Vấn Đạo'
   syncRoad('.summit','<b>Ải '+floor+' · '+f.name+'</b><small>'+state+' · '+fmt(f.m.hp)+'/'+fmt(f.m.max)+' · '+Math.max(0,Math.ceil(60-u))+'s</small>')
   syncRoad('.ra',btn('retreat','Rút lui'))
   return
  }
  const [cmd,label]=goal()
  syncRoad('.guide',test?'':btn('tab16','<span>Hành trình</span>')+btn(cmd,label+' ›'))
  el('.status').textContent=warning
  el('footer [data-r=workshop]').classList.toggle('lit',canForge())
 const compact=v=>v>=10000?Math.floor(v/1000)+'k':v
 syncRoad('.rh',btn('tab18','<i class="portrait"></i><span>'+level()+'<small>Lực chiến '+fmt(P.rating())+'</small></span>')+
  btn('preset',(s.set?'Đánh boss':'Quét quái')+' ⇄'))
 syncRoad('.resources',btn('tab1','Khoáng <b>'+compact(totalOre())+'</b>')+btn('tab3','Vé <b>'+compact(s.tickets)+'</b>')+
  btn('tab10','Thảo <b>'+compact(world().herbs.reduce((a,b)=>a+b,0))+'</b>')+btn('tab20','⚙').replace('<button','<button aria-label="Thiết lập"'))
 const marks=P.maps.map((_,i)=>'<span class="'+(i===s.mapId-1?'here':i<s.highestMap?'done':'')+'">'+(i+1)+'</span>').join('')
 const status=trial?Math.ceil(trial.left)+'s · '+trial.n+'/'+region()[2]+(s.mapId>=3&&!trial.elite?' · cần tinh anh':''):'Chọn map › '+(s.kpm?Math.round(s.kpm)+' quái/phút':'')
 syncRoad('.summit',test?'<b>Thí Kiếm · Giáp ải '+floor+'</b><small>'+Math.round(Object.values(damage).reduce((a,b)=>a+b,0)/Math.max(.1,60-test))+' DPS</small>':btn('tab21','<b>'+region()[0]+'</b><div>'+marks+'</div><small>'+status+'</small>'))
 syncRoad('.rail',btn('tab5',dock(6)+'Khí vận '+s.level)+(apparel?.badge()||''))
 syncRoad('.loadout',test?'<div class="rankChoice">'+Art.ranks.map((name,i)=>btn('model:'+i,name,i===realm())).join('')+'</div>':'<button class="cultivate" data-r="tab13"><canvas width="640" height="80" data-xp="'+s.xp+'" aria-hidden="true"></canvas><progress max="100" value="'+s.xp+'"></progress><b>Tu vi '+s.xp+'/100</b><strong>'+(realm()>0?Art.ranks[realm()]:s.xp===100&&world().pills[2]>0&&s.stage===5?'Đột phá ✦':'Đột phá ›')+dot(canRise())+'</strong></button>')
 if(!test)design?.bar(el('.cultivate canvas'))
 syncRoad('.ra',test?btn('abort','Dừng · '+Math.ceil(test)+'s'):trial?btn('stopTrial','Rút lui'):btn('boss','<i class="gate"></i><span>Vấn Đạo '+(s.bossCleared+1)+'</span>'))
 }
 function gear(a){
 const load=(id,img,label,state,on)=>btn('tab'+id,img+'<span>'+label+'</span><em>'+state+'</em>',on)
 return grid( load(8,blades(a).length?art('swords',blades(a)[0].k-1,3):itemIcon('path',0),'Phi kiếm',a.ids.length||'＋',a.ids.length)+
 load(12,itemIcon('road',8),'Pháp bảo',a.relic?'✓':'＋',a.relic)+
 load(11,a.pet?petIcon(P.petStats(a.pet)):itemIcon('branch',2),'Khôi lỗi',a.pet?'✓':'＋',a.pet)+
 load(9,itemIcon('road',a.spell?5+a.spell:0),'Phù lục',a.spell?s.stock[a.spell]:'＋',a.spell)+
 load(3,art('hud-dock',1,4),'Công pháp',a.skills.length||'＋',a.skills.length)+btn('preset',dock(4)+(s.set?'Đánh boss':'Quét quái')+' ⇄'),3)
 }
 let detail=0,page=0,stockKey='',receipt=null,returnTab=-1
 const inventoryKey=()=>[4,11].includes(tab)?[...s.ore,Math.floor(s.kills/10)].join('/'):[s.stage,tab===16?s.kills:0,s.paper,s.ink,s.herb,s.rare,...s.stock,s.ore[2],s.tickets,s.cinnabar,...(tab===10||tab===13?[world().pills.join(),world().queue.length,Math.floor(Date.now()/60000)]:[])].join('/')

 const grid=(body,n=5)=>`<div class="tiles" style="--cols:${n}">${body}</div>`
 const slot=(cmd,img,num,name,on=false,tier=0,locked=false)=>{
 const framed=tier>=0&&tier<=4&&design&&!cmd.startsWith('target:'),weapon=cmd.startsWith('view:')
 const layers=['base','rim','corners']
 if(on)layers.push(weapon?'equipped':'selected')
 if(locked)layers.push('lock')
 if(String(num).length<=3)layers.push('count')
 return `<button class="gem ${on?'chosen':''} ${framed?'waveFrame':''}" style="--tone:${colors[tier]}" data-tier="${tier}" data-r="${cmd}" title="${name}" aria-label="${name} ${num}" aria-pressed="${on}">${framed?design.frame(layers,tier):''}${img}${framed?design.overlay(tier,cmd,on&&!weapon):''}<em>${num}</em></button>`
 }
 const band=name=>'<div class="band">'+name+'</div>'
 const meter=(name,v,max,label=v)=>`<div class="stat"><span>${name==='Thần thức'?itemIcon('road',11):name==='Tu vi'?itemIcon('road',10):''}${name}</span><progress max="${max}" value="${v}"></progress><b>${label}</b></div>`
 const line=x=>`<div class="blade" style="--tone:${colors[x.q]}">${art('swords',x.k-1,3)}<b>${Armory.swords[x.k][0]} #${x.id}</b><small>${grades[x.q]} · ${x.power} công · ${x.cost} thần thức</small>${Object.entries(x.lines).map(([i,v])=>meter(traits[i],v,[15,12,9,24,26][i],'+'+v+'%')).join('')}</div>`
 const ambient=id=>design?'<canvas aria-hidden="true" width="128" height="128" class="lsAmbient" data-fx="'+id+'"></canvas>':''
 const stageArt=(image,name,desc,kind='')=>`<div class="sanctuary ${kind}"><div class="orbit"></div>${kind==='smith'?ambient('forge-heat'):''}${image}<strong>${name}</strong><span>${desc}</span></div>`
 const ore=j=>itemIcon('ore',j)
 const sword=(v,cmd,on)=>slot(cmd+':'+v.id,art('swords',v.k-1,3),v.power,Armory.swords[v.k][0]+' #'+v.id+(v.lock?' · Đã khóa':''),on,v.q,v.lock)
 function optionsFor(x){
  const a=build()
  return [null,...blades()].map(y=>{
   const ids=y?a.ids.map(id=>id===y.id?x.id:id):a.ids.concat(x.id)
   const next={...a,ids}
   return {y,cost:P.cost(next),score:P.rating(next)}
  }).filter(v=>v.cost<=P.cap()).sort((a,b)=>b.score-a.score)
 }
 function comparison(x){
  const choices=optionsFor(x),choice=choices.find(v=>(v.y?.id||0)===compare)||choices[0]
  const old=P.rating(),delta=choice?choice.score-old:0
  const y=choice?.y
  const row=(label,oldValue,newValue)=>'<tr><th>'+label+'</th><td>'+oldValue+'</td><td>'+newValue+'</td></tr>'
  const name=v=>Armory.swords[v.k][0]+' #'+v.id
  const table='<table class="compare"><thead><tr><th>Phi kiếm</th><th>Đang dùng</th><th>Vừa rèn</th></tr></thead><tbody>'+
   row('Tên',y?name(y):'—',name(x))+row('Phẩm',y?grades[y.q]:'—',grades[x.q])+
   row('Công',y?y.power:'—',x.power)+row('Thần thức',y?y.cost:'—',x.cost)+
   traits.map((label,i)=>x.lines[i]||y?.lines[i]?row(label,y?.lines[i]?'+'+y.lines[i]+'%':'—',x.lines[i]?'+'+x.lines[i]+'%':'—'):'').join('')+'</tbody></table>'
  return band(s.set?'Bộ đánh boss':'Bộ quét quái')+table+
   (choice?(choices.length>1?grid(choices.map(v=>btn('compare:'+(v.y?.id||0),v.y?'Thay #'+v.y.id:'Đeo thêm',v===choice)).join(''),Math.min(3,choices.length)):'')+
   
   '<div class="delta">Lực chiến '+old+' → '+choice.score+' <b>'+ (delta>0?'+':'')+delta+'</b></div>'+
   btn(y?'swap:'+x.id+':'+y.id:'equip:'+x.id,(y?'Thay #'+y.id:'Trang bị')+' · '+choice.cost+'/'+P.cap()+' thần thức',true):
   band('Không đủ thần thức · Kiếm đã cất vào túi'))+
   grid(btn('keep','Giữ lại')+btn('scrap:'+x.id,'Phân giải · +'+(x.k===3?4:2)+' khoáng'),2)
 }
 const resources=()=>[...s.ore,s.paper,s.ink,s.herb,s.rare,s.inc,s.tickets,s.stock[1],s.stock[2],s.cinnabar,world().gold,...world().herbs,s.personal?.essence||0]
 const reportNames=[...grades.map(g=>'Khoáng '+g),'Giấy phù','Linh mực','Thảo vụn','Dược liệu','Nhang','Vé tham ngộ','Hỏa Cầu','Liên Châu','Chu sa','Linh thạch',...C.herbs,'Tinh hoa luyện khí']
 function awayReport(){
  const {minutes,n,changes}=receipt
  return '<div class="welcome"><b>'+n+' yêu thú</b><small>'+Math.floor(minutes/60)+' giờ '+minutes%60+' phút · Tối đa 8 giờ</small></div>'+
   changes.map((v,i)=>v?'<div class="rewardRow">'+reportNames[i]+'<b>'+(v>0?'+':'')+v+'</b></div>':'').join('')+
   '<small>Đã cộng vào túi sau khi trừ nguyên liệu dùng phù.</small>'+btn('ack','Đã nhận',true)
 }
 let puPage=0,puId=0,cards=[]
 const petIcon=m=>'<span class="puArt">'+itemIcon('puppet',m.id)+'</span>'
 const puAction=i=>design?.icon('puppet-action',i,22)||''
 let puEvent=''
 function puppetPanel(){
  const a=build(),owned=s.pets,roster=P.models.filter(m=>puPage||owned.includes(m.id))
  if(!roster.some(m=>m.id===puId))puId=roster[0]?.id||6
  const m=P.petStats(puId),k=m.tier,has=owned.includes(m.id),active=a.pet===m.id
  const face=v=>slot('pselect:'+v.id,petIcon(v),owned.includes(v.id)?(a.pet===v.id?'✓ ':'')+'Lv'+P.petStats(v.id).lv:P.petStats(v.id).plan?'Có':'＋',v.name,v.id===puId,v.tier)
  const part=itemIcon('puppet-part',m.id),plan=itemIcon('puppet-plan',m.id)
  const scene='<div class="puScene pu'+m.id+'" style="--ink:'+colors[k]+'"><strong>'+m.color+' · '+m.name+'</strong><small>'+(has?'Cấp '+m.lv:'Chưa chế tạo')+'</small><div class="puModel '+(m.hp?'':'broken')+'" style="background-image:url(assets/sprites/design/puppets/puppet-0'+m.id+'.png)"></div>'+
   (has?btn('use:'+m.id,active?'Thu hồi':'Ra trận',true):'')+'</div>'+
   '<div class="puStats">Công '+m.atk+'　·　Chắn '+m.block+'%　·　'+(has?'Độ bền '+m.hp+'/100':'2 thần thức')+'</div>'
  const req=(icon,name,n,want)=>'<div class="puReq">'+icon+name+'<b style="color:'+(n>=want?'#21644c':'#a33721')+'">'+n+' / '+want+'</b></div>'
  let body=''
  if(puPage===0){
   body=scene+(has?'<div class="puCare"><div><b>'+(m.block?'Cận chiến · Chắn đòn':'Đánh xa · Bắn tên')+'</b><br>Ra đòn mỗi 0,92 giây · 2 thần thức<br>Hết độ bền sẽ tự thu hồi.</div>'+
    btn('pfix',puAction(0)+(m.repair?'Sửa · '+m.repair+' khoáng Bạc':'Độ bền tối đa'))+'</div>'+
    (m.lv<10?'<div class="puCare"><div>'+m.part+' '+m.parts+'/1<br>Khoáng '+m.color+' '+s.ore[k]+'/'+m.lv+'</div>'+btn('plevel',puAction(1)+'Nâng cấp · Công '+Math.round(m.base*(1+.12*m.lv)),true)+'</div>':band('Đã đạt cấp tối đa')):
    '<p>Chưa có khôi lỗi hộ pháp</p>'+btn('ppage:2','Tìm bản vẽ')+btn('ppage:1','Luyện chế',true))+
    band('Khôi lỗi đang có · '+owned.length+'/5')+grid(roster.map(face).join('')+Array.from({length:5-owned.length},()=>btn('ppage:1','＋')).join(''))
  }else if(puPage===1){
   body=scene+grid(roster.map(face).join(''))+(has?btn('ppage:0','Đã luyện chế · Quản lý',true):
    req(plan,'Bản vẽ '+m.name,m.plan,1)+req(part,m.part,m.parts,m.need)+req(ore(k),'Khoáng '+m.color,s.ore[k],m.ore)+
    (m.plan?btn('pforge',puAction(2)+'Luyện chế '+m.name,true):btn('ppage:2','Triệu hồi bản vẽ',true)))+
    '<p>Mỗi 10 quái rơi 1 linh kiện, lần lượt từ Bạc đến Cam. Khoáng rơi khi lịch luyện.</p>'
  }else{
   body='<div class="puBanner">'+itemIcon('road',4)+'<span class="puTickets">'+s.tickets+'</span>'+' vé tham ngộ · Cam trong '+(50-s.pity[1])+' lượt</div>'+
    (cards.length?'<div class="puCards '+(cards.length===1?'solo':'')+'">'+cards.map((v,i)=>'<button data-r="pcard:'+v.id+'" style="--ink:'+colors[v.tier]+';--face:'+v.tier*25+'%;--wait:'+(360+i*85)+'ms"><span class="puGlow" style="background-image:url(assets/sprites/design/puppets/pu-reveal-r'+v.tier+'.png)"></span>'+petIcon(v)+'<b>'+v.name+'</b><small>'+v.color+'</small>'+(v.dup?'+2 '+v.part:'Bản vẽ')+'</button>').join('')+'</div>':
    '<div class="puAltar">'+'<img width="128" height="112" style="object-fit:contain" src="assets/sprites/design/puppets/pu-altar.png" alt="">'+'<b>Triệu hồi bản vẽ</b></div>')+
    '<p>Bạc 50% · Lục 30% · Lam 15% · Tím 4% · Cam 1%</p>'+
    btn('pdraw:1','1 lượt · 1 vé')+btn('pdraw:10','10 lượt · 10 vé',true)+
    '<p>Bản vẽ trùng đổi thành 2 linh kiện cùng mẫu. Chạm thẻ để xem công thức.</p><small>Nhận vé khi diệt quái và vượt ải. Ra Cam sẽ tính lại 50 lượt.</small>'
  }
  return '<header>'+btn('close','×')+'<b>'+(tab===4?'Chế khôi':'Khôi lỗi')+'</b>'+btn('tab1','Lò luyện')+'</header><div class="puBody">'+body+'</div><div class="puNav">'+['Khôi lỗi','Luyện chế','Triệu hồi'].map((v,i)=>btn('ppage:'+i,v,i===puPage)).join('')+'</div>'
 }
 function drawPanel(){
 root.classList.toggle('managing',tab>=0)
 panel.hidden=tab<0;root.classList.toggle('prayer',tab===5)
 names.forEach((_,j)=>root.classList.toggle('menu'+j,tab===j))
 root.querySelectorAll?.('.audioSettings .music').forEach(b=>root.append(b))
 if(tab<0)return
 stockKey=inventoryKey()
 if(tab===4||tab===11){
  if(tab===4)s.workshop=4
  const scroll=panel.querySelector('.puBody')?.scrollTop||0
  panel.innerHTML=puppetPanel()
  const pane=panel.querySelector('.puBody')
  if(pane&&scroll)pane.scrollTop=scroll
  if(puEvent==='summon'){
   const target=panel.querySelector('.puCards')
   for(const layer of ['back','front'])design?.burst('pu-summon-'+layer,target,192)
  }else if(puEvent){
   const model=panel.querySelector('.puModel')
   design?.burst('pu-fx-'+puEvent,model,155)
   if(model?.animate&&!reduced.matches){
    const y=(puEvent==='repair'?6:7)*100/7+'%'
    model.animate([{backgroundPosition:'0% '+y},{backgroundPosition:'114.285714% '+y}],{duration:667,easing:'steps(8)'})
   }
  }
  puEvent=''
  return
 }
 let a=build(),content='',h=tab-3,i=s.targets[h],x=s.bag.find(v=>v.id===selected)||s.bag[0]
 const mats=[['Giấy phù',s.paper,itemIcon('road',0)],['Linh mực',s.ink,itemIcon('road',1)],['Thảo vụn',s.herb,itemIcon('road',2)],['Dược liệu quý',s.rare,itemIcon('road',3)],['Vé tham ngộ',s.tickets,itemIcon('road',4)],...grades.map((g,j)=>['Khoáng '+g,s.ore[j],ore(j),j])]
 const materials=(start,end)=>grid(mats.slice(start,end).map(([name,v,img,r],j)=>slot('info:'+(start+j),img,v,name,detail===start+j,r)).join(''),end-start)
 if(tab===0)content=grid([['garden',7,'Dược viên'],['zen',0,'Nhập định'],['tab6',1,'Chiến báo']].map(([cmd,j,name])=>btn(cmd,art('hud-dock',j,4)+name)).join(''),3)+
 band('Linh thảo · chọn cây để gieo')+grid(C.herbs.map((name,j)=>slot('seed:'+j,itemIcon('herb',j),world().herbs[j],name,C.plants[world().tracked]?.some(r=>r[0]===j))).join(''),6)+
 band('Tài vật')+materials(0,5)+materials(5,10)+'<small class="matDetail">'+mats[detail][0]+' × '+mats[detail][1]+'</small>'+
 btn('tab12',itemIcon('road',8)+'Pháp bảo · Lôi ấn',a.relic)+
 band('Phi kiếm · '+s.bag.length+'/120')+(s.bag.length?grid(s.bag.map(v=>sword(v,'view',a.ids.includes(v.id))).join('')):btn('tab1',itemIcon('path',0)+'Rèn thanh đầu tiên'))
 if(tab===0)content+=band('Lưu Thanh Vân Sơn')+grid(btn('export','Xuất tệp')+btn('import','Nhập tệp'),2)+
  '<small>Chỉ gồm tiến độ Thanh Vân Sơn. Dược viên và Động phủ lưu riêng.</small>'
 if(tab===1){
 const needOre=k===1?6:12
 content=grid([1,3].map(j=>btn('base:'+j,art('swords',j-1,3)+(j===3&&s.stage<3?'Ải 3':Armory.swords[j][0]),k===j)).join(''),2)+
 stageArt(art('swords',k-1,3),Armory.swords[k][0],'Phẩm '+grades[q]+' · '+(1+Math.floor(q/2))+' dòng','smith')+
 grid(grades.map((g,j)=>slot('ore:'+j,ore(j),s.ore[j],g,q===j,j)).join(''))+
 btn('forge','Rèn · '+s.ore[q]+'/'+needOre+' khoáng '+grades[q],true)+
 '<small>Dòng thường 75% · Mạnh 22% · Cực 3%</small>'+
 btn('tab8','Túi kiếm · '+s.bag.length+'/120')+btn('recycle','Tự phân giải · '+(s.recycle===true?'Bật':'Tắt'),s.recycle===true)+
 '<small>Chỉ áp dụng cho kiếm Phàm vừa rèn khi cả hai bộ đều không đủ chỗ và có kiếm cùng loại mạnh hơn theo lực chiến.</small>'
 }
 const spells=['','Hỏa Cầu','Liên Châu']
 const recipe=j=>'<div class="recipe">'+itemIcon('road',5+j)+'<b>'+spells[j]+'</b><small>'+s.stock[j]+' lá · '+(j===1?'95 công × 7':'240 công × 12')+'</small>'+
 (j===2&&s.stage<4?'<small>Mở sau ải 4</small>':tab===9?
 btn('spell:'+j,a.spell===j?'Thu hồi':'Xuất chiến',a.spell===j):
 '<small>'+(j===1?'1 giấy · 1 chu sa':'2 giấy · 2 chu sa · 1 mực')+'</small>'+btn('craft:'+j,'Vẽ 10 lá',true))+'</div>'
 if(tab===2||tab===9)content=(tab===2?band('Giấy '+s.paper+' · Mực '+s.ink+' · Chu sa '+s.cinnabar):band(a.spell?'Đang dùng · '+spells[a.spell]:'Chưa chọn phù'))+
 grid([1,2].map(recipe).join(''),2)+(tab===9?
 (a.spell&&!s.stock[a.spell]?'<small>Hết phù · '+(s.auto?'Tự chế khi đủ nguyên liệu':'Cần vẽ thêm phù')+'</small>':'')+btn('auto','Tự chế '+(s.auto?'✓':'Tắt'),s.auto)+btn('threshold','Tung khi có '+s.threshold+' quái')+'<small>Chạm số quái để đổi ngưỡng từ 1 đến 8.</small>'+btn('tab2','Vẽ thêm phù'):btn('tab9','Chọn phù xuất chiến'))
 if(tab===2)content+=band('Chế nguyên liệu · chỉ dùng cây 10 năm')+
 grid(btn('process:0','2 Thanh Trúc → 10 giấy')+btn('process:1','2 Huyết Linh Chi → 5 mực')+btn('process:2','2 Xích Sa → 5 chu sa')+btn('garden','Dược viên'),2)+
 '<small>Quái rơi giấy và chu sa · Mực từ bản đồ 5</small>'
 if(tab===9&&s.auto)content+=btn('reserve','Dự trữ '+s.reserve+' lá · đổi mức')+'<small>Tự vẽ chỉ dùng giấy, mực và chu sa.</small>'
 if(tab===10){
  const p=world(),i=formulaId,core=C.cores[i],gain=C.gain(i,s.coreRealm||0)
  const queue=p.queue.map(q=>C.names[q.id]+' · '+Math.max(0,Math.ceil((q.end-Date.now())/60000))+'′').join(' / ')
  content=meter('Tu vi',s.xp,100,s.xp+'/100')+
   grid(['Tất cả','Tu vi','Đột phá','Đủ liệu'].map((v,j)=>btn('filterRecipe:'+j,v,recipeFilter===j)).join(''),4)+
   grid([0,1,6,7,8,2,3,4,5].filter(j=>!recipeFilter||(recipeFilter===1?C.xp[j]:recipeFilter===2?!C.xp[j]:p.books[j]&&C.batches(p,j))).map(j=>btn('formula:'+j,itemIcon('pill',j%6)+'<small>'+(p.tracked===j?'★ ':'')+C.names[j].replace(' Đan','')+' ×'+p.pills[j]+'</small>',i===j)).join(''),3)+
   band((p.tracked===i?'★ ':'')+C.names[i]+' ×'+p.pills[i]+(gain?' · +'+gain+' tu vi':' · Đột phá'))+
   C.plants[i].map(([h,n,y=10])=>btn('seed:'+h,itemIcon('herb',h)+C.herbs[h]+' ≥'+y+' năm · '+C.usable(p,h,y)+'/'+n+' ›',C.usable(p,h,y)>=n)).join('')+
   (core?btn('boss',Armory.mats[core[0]]+' · '+p.equipmentV1.m[core[0]]+'/'+core[1]+' · Vấn Đạo ›'):'')+
   band('Linh thạch '+p.gold+'/'+C.fee(i)+' · Lò '+p.queue.length+'/3')+
   (queue?'<small>'+queue+'</small>':'')+
   grid((p.books[i]?btn('mix:'+i,'Luyện '+C.duration(i)+'′ · đủ '+C.batches(p,i)+' mẻ',!!C.batches(p,i)&&p.queue.length<3):
   btn('book:'+i,'Ghép '+p.pages[i]+'/'+C.pages[i]+' mảnh',p.pages[i]>=C.pages[i]))+
   btn('track:'+i,p.tracked===i?'Bỏ theo dõi':'Theo dõi',p.tracked===i),2)+
   (gain?btn('pill:'+i,C.realm[i]>(s.coreRealm||0)?'Cần '+['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh'][C.realm[i]]:'Dùng 1 viên',p.pills[i]>0&&C.realm[i]<=(s.coreRealm||0)):i===2?btn('tab13','Đột phá Trúc Cơ'):'')+
   btn('ancient',p.unlockAncient?'Đang cho phép dùng cây ≥500 năm':'Giữ cây ≥500 năm cho công thức cao cấp',!p.unlockAncient)+
   '<small>Chọn cây để gieo. Mỗi 4 tinh anh từ bản đồ 3 hoặc 1 lần thắng Vấn Đạo nhận mảnh ưu tiên công thức đang theo dõi.</small>'+
   grid(btn('garden','Dược viên')+btn('compost','4 thảo vụn → 1 lục dịch · '+s.herb)+btn('extract','3 dược liệu quý → 1 Yêu hạch · '+s.rare)+btn('tab13','Đột phá'),2)
 }
 if(tab===13)content=band(s.up?P.stats().name:'Luyện Khí → Trúc Cơ')+meter('Tu vi',s.xp,100,s.xp+'/100')+
  (s.up?btn('tab10','Luyện đan'):meter('Vượt ải',s.stage,5,s.stage+'/5')+btn('formula:2','Trúc Cơ Đan · '+world().pills[2]+'/1 ›')+
   (canRise()?btn('rise','Dùng Trúc Cơ Đan · Đột phá',true):btn('tab10','Luyện đan')+btn('close','Tiếp tục lịch luyện')))
 if(tab===8){
 const pages=Math.max(1,Math.ceil(s.bag.length/10))
 page=Math.min(page,pages-1)
 const worn=blades(),inUse=x&&a.ids.includes(x.id),y=worn.find(v=>v.id===compare)||worn[0]
 const carousel=worn.map((v,n)=>`<button class="flying" style="--phase:${-10*n/worn.length}s" data-r="view:${v.id}" aria-label="Phi kiếm ${v.id}">${art('swords',v.k-1,3)}</button>`).join('')
 content='<div class="formation"><div class="adept" style="background-image:url(assets/sprites/van-rank'+Math.min(3,realm())+'a.png)"></div>'+carousel+'<small>'+(worn.length?'Kéo kiếm xuống túi để tháo':'Kéo kiếm vào trận')+'</small></div>'+
 '<div class="rack">'+(x?line(x)+btn('equip:'+x.id,inUse?'Tháo':'Trang bị',true)+btn('lock:'+x.id,x.lock?'Mở khóa':'Khóa')+btn('scrap:'+x.id,'Phân giải')+
 (!inUse&&y?'<details '+(compare?'open':'')+'><summary>Đổi với kiếm đang dùng</summary>'+grid(worn.map(v=>sword(v,'compare',v===y)).join(''))+line(y)+btn('swap:'+x.id+':'+y.id,'Thay #'+y.id,true)+'</details>':''):'')+
 band('Túi kiếm · '+s.bag.length+'/120')+(x?'<div class="bagScroll">'+grid(s.bag.slice(page*10,page*10+10).map(v=>sword(v,'view',a.ids.includes(v.id)).replace('class="gem','class="gem '+(v.id===x.id?'inspect ':''))).join(''))+(pages>1?btn('page:'+((page+pages-1)%pages),'‹')+' '+(page+1)+' / '+pages+' '+btn('page:'+((page+1)%pages),'›'):'')+'</div>':btn('tab1','Rèn thanh đầu tiên',true))+'</div>'
 }
 if(tab===12)content=stageArt(itemIcon('road',8),'Lôi ấn','380 sát thương mỗi 5 giây · 2 thần thức','thunder')+(s.relic?btn('relic',a.relic?'Tháo ấn':'Trang bị',true):btn('tab7','Luyện pháp bảo',true))
 if(h===0){
 const worn=a.skills.includes(i),icon=j=>itemIcon('path',j)
 content=stageArt(icon(i),pool[i],['Điều khiển phi kiếm','Cần Ngự kiếm','Hỏa hệ','Hộ thể'][i],'manual')+
 grid([0,1,2,3].map(j=>slot('target:'+j,icon(j),s.owned.includes(j)?(a.skills.includes(j)?'Đang dùng':'Đã có'):s.parts[j]+'/30',pool[j],i===j)).join(''),4)+
 (s.owned.includes(i)?btn('use:'+i,worn?'Thu hồi':'Vận công',true):
 itemIcon('fragment',i)+meter('Tàn quyển',s.parts[i],30,s.parts[i]+'/30')+
 meter('Bảo đảm',s.pity[h],50,(50-s.pity[h])+' lượt')+
 '<small>1% trọn bộ · '+s.tickets+' vé</small>'+btn('pull:1','Tham ngộ',true)+btn('pull:10','×10'))
 }
 if(tab===7)content=stageArt(itemIcon('road',8),'Lôi ấn','Thiên lôi · 380 sát thương mỗi 5 giây','thunder')+
 (s.relic?band(a.relic?'Đã trang bị':'Tốn 2 thần thức'):meter('Khoáng lam',s.ore[2],8,s.ore[2]+'/8'))+
 (s.relic?btn('tab12','Quản lý pháp bảo'):btn('seed:6','Thanh Trúc ≥50 năm · '+C.usable(world(),6,50)+'/2 ›')+
 btn('boss','Yêu hạch · '+world().equipmentV1.m[7]+'/1 ›')+btn('relic','Luyện ấn',true))+btn('foundry','Lò pháp bảo Động phủ · 11 công thức')
 if(tab===5){
 const m=s.rate?Math.ceil((P.need()-s.qi)/s.rate):0
 content=ambient('loot-incense')+'<h3>Cơ Duyên '+s.level+'　·　'+s.qi+' / '+P.need()+'</h3><progress max="'+P.need()+'" value="'+s.qi+'"></progress><p>'+(m?Math.floor(m/1440)+' ngày '+Math.floor(m/60)%24+' giờ '+m%60+' phút':'Đang ước tính')+'　·　'+s.inc+' nhang'+itemIcon('road',5)+'</p>'+btn('bow:1','Vái',true)+btn('bow:10','Vái ×10')+btn('rates','Tỷ lệ rơi')+'<div id="odds" hidden><small>Khoáng · '+([2,5].includes(s.mapId)?'Thường 15% · Tinh anh 75% · Ngoại tuyến 1%':'Thường 12% · Tinh anh 60% · Ngoại tuyến 0,8%')+' mỗi quái</small><small>Phẩm khi rơi · Cấp này → cấp sau</small>'+grades.map((g,j)=>meter(g,P.rates()[j],100,P.rates()[j].toFixed(1)+'% → '+P.rates(s.level+1)[j].toFixed(1)+'%')).join('')+'</div>'
 }
 if(tab===5&&apparel)content+='<div class="gearOdds" data-level="'+s.level+'">'+apparel.odds()+'</div>'
 if(tab===25&&apparel)content=apparel.show()
 if(tab===14&&x)content=comparison(x)
 if(tab===15&&receipt)content=awayReport()
 if(tab===16){
  const [cmd,label]=goal()
  content=band('Mục tiêu tiếp theo')+btn(cmd==='tab16'?'close':cmd,label,true)+
   [['Rèn phi kiếm',s.bag.length>0,'tab1'],['Trang bị phi kiếm',blades().length>0,'tab8'],['Mở Hắc Thiết Sơn',s.stage>0,'tab21'],['Luyện Tụ Khí Đan',s.xp>0,'tab10'],['Mở Trúc Cơ Bí Cảnh',s.stage===5,'tab21'],['Đột phá Trúc Cơ',s.up,'tab13']].map(([name,done,id])=>'<div class="task">'+btn(id,(done?'✓ ':'○ ')+name)+'</div>').join('')+
   '<small>Diệt yêu tự động để tích khoáng. Mỗi thanh Thanh Trúc Kiếm cần 6 khoáng cùng phẩm.</small>'
 }
 if(tab===17)content=band((s.set?'Đánh boss':'Quét quái')+' · '+P.rating())+
  '<p>Điểm ước tính từ đòn thường, phi kiếm, công pháp, phù, khôi lỗi, pháp bảo và tu vi. Sát thương thực tế còn tùy mục tiêu và số phù còn lại.</p>'+
  meter('Thần thức',P.cost(a),P.cap(),P.cost(a)+'/'+P.cap())+btn('test','Thí kiếm 60 giây',true)+btn('tab6','Chiến báo')
 if(tab===6)content=s.records.map(r=>'<h3>'+r.dps+' DPS · '+r.name+'</h3>'+Object.entries(r.damage).map(([n,v])=>meter(n,v,Math.max(1,...Object.values(r.damage)))).join('')).join('')||'Thí kiếm 60 giây để ghi nhận kết quả.'
 if(tab===18){
 const stats=P.stats()
 content=band(stats.name+' · Lực chiến '+fmt(P.rating()))+meter('Thần thức',P.cost(a),P.cap(),P.cost(a)+'/'+P.cap())+
  meter('Sinh lực',hp,stats.hp,fmt(hp)+'/'+fmt(stats.hp))+
  grid(['Công lực '+fmt(stats.atk),'Phòng ngự '+fmt(stats.def),'Hồi phục '+stats.regen+'/s','Bạo kích '+stats.crit+'%','Bạo thương '+Math.round(stats.critDamage*100)+'%','Tốc đánh '+Math.round(stats.speed*100)+'%','Tu vi '+s.xp+'/100'].map(band).join(''),2)+
  (apparel?btn('tab25','Trang bị · '+apparel.count()+' món chờ'):'')+gear(a)+grid(btn('tab17','Lực chiến')+btn('test','Thí kiếm')+btn('tab13','Đột phá'),3)
 }
 if(tab===19)content=grid(btn('garden',dock(7)+'Dược viên')+btn('zen',dock(2)+'Nhập định')+
  btn('test',dock(4)+'Thí kiếm')+btn('tab6',dock(1)+'Chiến báo')+btn('tab5',dock(6)+'Khí vận')+btn('tab20',dock(0)+'Thiết lập'),2)
 if(tab===21){
  const m=region(),stats=s.farmStats[s.mapId]
  const highlights=[[0,7],[8,9],[12,13,14],[2,3],[1,10,11],[3,11]]
  if(C.plants[world().tracked])highlights[3]=C.plants[world().tracked].map(([h])=>herbStart+h)
  content=band('Đang farm · '+s.mapId+' · '+m[0])+(s.mapId===s.highestMap&&m[2]?btn('trial','Mở '+P.maps[s.mapId][0]+' · '+m[2]+' quái'+(s.mapId>=3?' gồm 1 tinh anh':'')+' / 60s',true):'')+
   '<div class="farmList">'+P.maps.map(([name],i)=>'<div>'+btn('map:'+(i+1),'<b>'+(i+1)+' · '+name+'</b>'+(i<s.highestMap?'':'<small>Vượt map '+i+'</small>'),s.mapId===i+1)+highlights[i].map(lootButton).join('')+'</div>').join('')+'</div>'+
   band('Vật phẩm · '+m[0])+'<div class="farmDrops">'+availableLoot(s.mapId).map(lootButton).join('')+'</div>'+
   (stats?'<p>Ước tính mỗi giờ · '+stats.ore.join(' / ')+' khoáng theo phẩm · '+stats.herb+' thảo · '+stats.rare+' dược · dùng '+stats.used+' phù</p>':'<small>Farm 20 giây để đo sản lượng</small>')
 }
 if(tab===24)content=lootDetails(inspectItem)
 if(tab===22){
  const info=P.tower(floor),claimed=floor<=s.rewardClaimed
  const arrow=(n,label,icon)=>n>0&&n<=s.bossCleared+1?'<button aria-label="'+label+'" data-r="floor:'+n+'">'+icon+'</button>':'<span></span>'
  content='<div class="vdScene">'+arrow(floor-1,'Boss trước','‹')+
   '<div>'+faceBoss(floor)+'<strong>Ải '+floor+' · '+info.name+'</strong><small>'+info.stats.name+'</small></div>'+arrow(floor+1,'Boss tiếp theo','›')+'</div>'+
   rewardIcons(claimed)+(C.names[world().tracked]&&!world().books[world().tracked]&&world().pages[world().tracked]<C.pages[world().tracked]?btn('loot:'+pageLoot,itemIcon('page',world().tracked%6)+' ★ '+C.names[world().tracked]+' · '+world().pages[world().tracked]+'/'+C.pages[world().tracked]):'')+'<div class="vdActions">'+btn('editBoss',dock(4)).replace('<button','<button aria-label="Chỉnh bộ Boss" title="Chỉnh bộ Boss"')+
   btn('fight',claimed?'Đánh lại':'Khiêu chiến',true)+'</div>'
 }
 if(tab===23&&report){
  const r=report,total=r.damage.reduce((a,b)=>a+b,0)
  content=faceBoss(r.floor)+band('Ải '+r.floor+' · '+P.tower(r.floor).name+' · '+summary(r))+
   '<p>'+r.time.toFixed(1)+'s · '+r.used+' phù · '+r.wear+' hao mòn</p>'+(r.first?rewardIcons():'')+
   (r.prior?'<small>Trận trước · '+summary(r.prior)+(r.signature===r.prior.signature?' · cùng bộ':' · đã đổi bộ')+'</small>':'')+
   band('Kỷ lục · '+summary(s.bossBest[r.floor]))+
   r.damage.map((v,i)=>v?meter(['Kiếm','Phù','Khôi lỗi','Đòn tay','Trận ấn','Pháp bảo','Liên kết'][i],v,total,Math.round(v)+' · '+Math.round(v*100/total)+'%'):'').join('')+
   grid(btn('fight','Thử lại',true)+btn('editBoss','Đổi bộ')+btn('boss',r.win?'Boss tiếp theo':'Xem boss')+btn('close','Về farm'),2)
 }
 if(tab===23&&apparel?.count())content+=btn('tab25','Xem trang bị · '+apparel.count())
 if(tab===20)content=band('Âm thanh')+'<div class="audioSettings"></div>'+btn('tab0','Lưu và nhập tiến độ')
 if(workshops.includes(tab)){
  s.workshop=tab
  content='<nav class="bench">'+workshops.map(j=>btn('tab'+j,names[j]+dot(j===1?canForge():j===10?world().pills.some(Boolean)&&s.xp<100:j===7?!s.relic&&s.ore[2]>=8&&C.usable(world(),6,50)>=2&&world().equipmentV1.m[7]:j===2?!s.stock[1]&&P.availableBatches(1):false),j===tab)).join('')+'</nav>'+content
 }
 panel.innerHTML='<header>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'<b>'+(names[tab]||(tab===7?'Pháp bảo':'Chiến báo'))+'</b>'+(tab===22||tab===23||tab===24||tab===25?'':'　'+P.cost(a)+' / '+P.cap()+' thần thức')+'</header>'+content
 if(design&&(tab===3||tab===4||tab===1)){
  const pity=tab!==1
  const parent=pity?Array.from(panel.querySelectorAll('.stat')).find(n=>n.firstChild.textContent==='Bảo đảm'):el('.smith')
  if(parent){
   const meter=document.createElement('canvas')
   meter.width=300;meter.height=20;meter.className='lsMeter'
   const update=()=>design.hp(meter.getContext('2d'),pity?'pity':'crafting',0,0,300,20,pity?s.pity[tab-3]/50:s.ore[q]/(k===1?6:12))
   if(update()){
    if(pity){meter.setAttribute('aria-label','Bảo đảm '+s.pity[tab-3]+' / 50');parent.querySelector('progress').replaceWith(meter)}
    else parent.append(meter)
   }
  }
 }
 if(tab===20)root.querySelectorAll?.('button.music').forEach(b=>el('.audioSettings').append(b))
 }
 function reset(){guard=0;sample=resources();motion?.reset();pendingMove=null;body.clear();pack=0;claw=null;px=123;py=365;startKills=s.kills;mobs=[];shots=[];fx=[];cool={};hp=P.stats().hp;spawn=0;begin=t;spent=0;earned=0}
 function visit(where){
 const returnTo=tab===10||tab===7?tab:-1
 busy=true;root.hidden=true;tab=-1
 const back=document.createElement('button');back.id='roadBack';back.textContent=returnTo===10?'‹ Luyện đan':'‹ Lịch luyện';document.body.append(back)
 back.onclick=bridge.leaveVisit=()=>{
  delete bridge.leaveVisit
  back.remove();busy=false;root.hidden=false;tab=returnTo;drawPanel();hud();bridge.home()
 }
 bridge.visit(where)
 }
 function boss(){
 if(window.LinhLoad?.busy)return
 if(vd.prepare(P.tower(floor).index,()=>{startDuel();hud();drawPanel()}))return
 startDuel()
 }
 function startDuel(){
 tab=-1
 if(duel||floor>s.bossCleared+1)return
 const a=JSON.parse(JSON.stringify(bossSet())),info=P.tower(floor),{lord,max}=info
 save();reset()
 const m={stats:info.stats,boss:true,lord,x:382,y:345,born:t,hp:max,max,elite:true,type:3}
 mobs.push(m)
 duel={a,m,...info,start:t,used:0,damage:Array(7).fill(0),strike:2.2,cast:4,shield:info.kind==='shield'?8:0,
  weak:0,plate:0,regen:0,events:[],casts:0,flashes:{},release:-Infinity}
 root.classList.toggle('dueling',true);cue('boom')
 }
 function finishDuel(f,win){
  if(!f||duel!==f)return
  const {a,m}=f
  duel=null;root.classList.toggle('dueling',false);cue(win?'victory':'defeat')
  design?.burst(win?'ui-win':'ui-loss',root,175)
  const wear=Math.min(3,P.petStats(a.pet)?.hp||0)
  P.wear(3,a);P.offline(Date.now())
  const r={floor,at:Date.now(),win:!!win,signature:JSON.stringify(a),used:f.used,wear,time:Math.min(60,(f.killedAt??t)-f.start),hp:100*m.hp/m.max,damage:f.damage}
  const prior=s.history.find(h=>h.floor===floor)
  report={...r,prior,first:P.record(r)}
  if(win){C.reward(world(),floor);dirty=true}
  tab=23;panel.scrollTop=0;reset();save();hud();drawPanel()
 }
 function bossStep(f,dt){
  const {m,a,kind}=f,u=t-f.start
  if(u>=60)return finishDuel(f,false)
  const block=(P.petStats(a.pet)?.block||0)/100,ward=a.skills.includes(3)
  const ranged=f.ranged=['fire','bolt','heal','summon'].includes(kind)
  m.x=Math.max(ranged?279:249,m.x-100*dt)
  function queue(type,loss,delay=0,travel=.32){
   f.events.push({type,loss,from:u+delay,end:u+delay+travel})
  }
  if(u>=f.cast){
   f.casts++;f.release=u;f.specialUntil=u+1.25;m.attack=t;f.cast=u+(m.phase?5:f.period);f.strike=u+2.4
   cue('cast')
   switch(kind){
    case 'quake':queue('wave',10);queue('wave',ward?5:13,.65);break
    case 'armor':f.plate=u+3;queue('smash',13);break
    case 'claw':for(let i=0;i<3;i++){queue('smash',9,i*.45,.18);f.events[f.events.length-1].claw='claw-'+'abc'[i]}break
    case 'fire':for(let i=0;i<3;i++)queue('orb',7,i*.32,.62);break
    case 'summon':queue('spirit',14,0,1.55);queue('spirit',14,.6,1.55);break
    case 'heal':f.regen=3;f.pulse=u+.8;break
    case 'shield':f.shield=8;queue('smash',17);break
    case 'bolt':queue('lightning',ward?22:34,0,.5);break
    case 'shadow':queue('blink',22,0,.18);f.weak=u+3;break
    case 'demon':queue('blade',18,0,.6);if(m.phase)queue('spirit',10,.4,1.25);break
   }
  }else if(u>=f.strike&&f.cast-u>1){
   m.attack=t;f.strike=u+(m.phase?1.6:2.4)
   queue(ranged?'orb':'smash',f.attack,0,ranged?.55:.18)
  }
  if(f.regen&&u>=f.pulse){
   f.flashes['heal-pulse']=u;f.regen--;f.pulse+=.8;m.hp=Math.min(m.max,m.hp+Math.round(.02*m.max));note('Hồi Xuân · +2%')
  }
  for(const e of f.events){
   if(e.done||u<e.end)continue
   e.done=true
   const guard=e.type==='lightning'?block*.5:block
   hp=Math.max(0,hp-RoadCore.damage(f.stats,P.stats(),e.loss*f.power,(kind==='demon'?.75:1)*(1-guard)*(ward?.8:1)))
   cue(e.type==='lightning'?'thunder':e.loss>=13?'boom':'hurt')
   if(!hp)return finishDuel(f,false)
  }
  f.events=f.events.filter(e=>u<e.end+.48)
 }
 function duelHit(f,amt,source){
  const {m,kind}=f,u=t-f.start
  if(source===1){
   const spirit=f.events.find(e=>e.type==='spirit'&&!e.done&&u>=e.from)
   if(spirit){spirit.dispelX=m.x+((P.petStats(f.a.pet)?.block?px:75)-m.x)*(u-spirit.from)/(spirit.end-spirit.from);spirit.done=true;spirit.end=u;spirit.dispelled=true;note('Phá ma ảnh')}
   if(f.regen){f.flashes['heal-burn']=u;f.regen=0;note('Ngắt Hồi Xuân')}
  }
  if(f.plate>u&&amt>=6*f.stats.atk){f.flashes['armor-break']=u;f.plate=0;note('Phá giáp')}
  amt=RoadCore.damage(P.stats(),f.stats,amt,1,f.plate>u?80:0)
  if(kind==='fire'&&source===1){f.flashes['fire-resist']=u;amt*=.55}
  if(f.shield){f.flashes[f.shield===1?'shield-break':'shield-crack']=u;amt*=.4;if(!--f.shield)note('Phá khiên')}
  if(kind==='shadow')amt*=u<f.weak?1.9:.75
  const n=Math.min(m.hp,Math.max(1,Math.round(amt)))
  if(kind==='demon'&&!m.phase&&m.hp-n<=m.max/2){m.phase=true;f.flashes['mask-break']=u;f.cast=Math.min(f.cast,t-f.start+1.5);note('Ma Tôn · Cuồng hóa')}
  f.damage[source]+=n
  return n
 }
 function action(cmd){
 const [id,arg,other]=cmd.split(':'),j=+arg,a=build(),x=s.bag.find(v=>v.id===j),h=tab-3
 if(duel)return id==='retreat'&&!duel.dead?finishDuel(duel,false):undefined
 if(editing&&['boss','preset','test','zen','garden','trial','map'].includes(id))return note('Đóng để về Vấn Đạo')
 if(trial&&id!=="stopTrial")return note("Đang thử thách")
 if(test&&id==='model'&&Art.ranks[j]){previewRank=j;Art.load(j);motion?.reset();return}
 if(test&&id!=='abort')return note('Kết thúc thí kiếm trước khi đổi cấu hình')
 if(id==='workshop')return action('tab'+(workshops.includes(s.workshop)?s.workshop:1))
 if(editing&&id==='tab21')return
 if(id==='tab25')apparel?.open()
 if(tab===25&&apparel){
  if(id==='gslot')return apparel.select(j)
  if(id==='gwear'||id==='gskip'){
   const ratio=hp/P.stats().hp
   if(!P.personal.resolve(j,+other,id==='gwear'))return note('Món chờ đã đổi · Xem lại chỉ số')
   hp=P.stats().hp*ratio
   apparel.open()
   note(id==='gwear'?'Đã trang bị '+PersonalGear.slots[j]:'Đã phân giải '+PersonalGear.slots[j])
   return
  }
 }
 if(id.startsWith('tab')){tab=+id.slice(3);if(tab===4||tab===11){puPage=tab===4?1:0;puId=a.pet||s.pets[0]||6;cards=[]}if(tab===8){page=Math.max(0,Math.floor(s.bag.findIndex(v=>v.id===selected)/10));compare=0}panel.scrollTop=0;return}
 const draft=JSON.parse(JSON.stringify(a))
 const before=P.rating()
 switch(id){
 case 'ppage':puPage=j;cards=[];return
 case 'pselect':puId=j;return
 case 'pcard':puId=j;puPage=1;return
 case 'pdraw':{
  const results=P.drawPlans(j)
  if(!results.length)return note('Không đủ vé tham ngộ')
  cards=results;cue('bell');puEvent='summon';return
 }
 case 'pfix':case 'plevel':case 'pforge':
  if(!P.maintain(puId,id.slice(1)))return note(id==='pfix'&&!P.petStats(puId).repair?'Độ bền tối đa':'Chưa đủ nguyên liệu')
  puPage=0;cue('equip');puEvent={pfix:'repair',plevel:'upgrade',pforge:'forge'}[id];return note(id==='pfix'?'Đã sửa chữa':id==='plevel'?'Đã nâng cấp':'Luyện chế thành công')
 case 'export':return exportSave()
 case 'import':return importSave()
 case 'info':detail=j;break
 case 'ack':case 'close':
  if(tab===24){tab=inspectFrom;drawPanel();panel.scrollTop=inspectScroll;return}
  if(editing){s.set=priorSet;editing=false;tab=22;reset();return}
  if(tab===15){tab=returnTab;receipt=null;return}
  tab=-1;return
 case 'first':k=1;q=s.ore.indexOf(Math.max(...s.ore));tab=1;panel.scrollTop=0;return
 case 'keep':tab=1;panel.scrollTop=0;return
 case 'recycle':s.recycle=s.recycle!==true;return
 case 'garden':case 'zen':return visit(id)
 case 'map':if(j>s.highestMap)return note('Vượt map '+(j-1)+' trước');if(j!==s.mapId&&P.selectMap(j))reset();return
 case 'trial':if(s.mapId!==s.highestMap||!region()[2])return
  trial={left:60,n:0,elite:false,group:0};tab=-1;reset();return
 case 'stopTrial':trial=null;reset();return
 case 'boss':floor=(s.bossCleared+1);tab=22;return
 case 'gift':case 'loot':
  inspectItem=id==='gift'?gifts[j][0]:j
  inspectFrom=tab;inspectScroll=panel.scrollTop;tab=24;panel.scrollTop=0;return
 case 'floor':if(!Number.isSafeInteger(j)||j<1||j>s.bossCleared+1)return note('Vượt tầng trước');floor=j;return
 case 'editBoss':priorSet=s.set;editing=true;s.set=1;tab=j||8;puPage=0;puId=build().pet||s.pets[0]||6;reset();return
 case 'fight':return boss()
 case 'preset':s.set=1-s.set;body.clear();shots=[];return
 case 'abort':test=0;reset();return
 case 'test':tab=-1;previewRank=-1;reset();test=60;damage={};return
 case 'rates':el('#odds').hidden=!el('#odds').hidden;return
 case 'bow':if(s.inc<j)return note('Thiếu nhang')
 s.inc-=j;P.merit(20*j);bow=t;break
 case 'base':if(j===3&&s.stage<3)return note('Mở ở ải 3');k=j;break
 case 'ore':q=j;break
 case 'make':s.targets[1]=j;tab=4;panel.scrollTop=0;break
 case 'page':page=j;break
 case 'view':page=Math.max(0,Math.floor(s.bag.indexOf(x)/10));panel.scrollTop=0;selected=j;tab=8;break
 case 'compare':compare=j;break
 case 'forge':{
  const need=k===1?6:12
  if(s.ore[q]<need)return note('Thiếu '+(need-s.ore[q])+' khoáng '+grades[q])
  const v=P.forge(q,k)
  if(!v)return note('Túi đầy · Phân giải kiếm trước khi rèn')
  const refund=P.recycleNew(v)
  if(refund)return note('Tự phân giải kiếm Phàm · +'+refund+' khoáng')
  selected=v.id;compare=-1;tab=14;panel.scrollTop=0;flash=t;break
 }
 case 'lock':x.lock=!x.lock;break
 case 'scrap':{
  const refund=P.salvage(x)
  if(!refund)return note('Kiếm đã khóa hoặc đang dùng')
  if(tab===14){tab=1;panel.scrollTop=0}
  note('Đã phân giải · +'+refund+' khoáng');cue('break');design?.burst('ui-salvage',root);break
 }
 case 'swap':if(!x||!a.ids.includes(+other)||a.ids.includes(j))return;a.ids[a.ids.indexOf(+other)]=j;break
 case 'equip':if(!x)return;a.ids=a.ids.includes(j)?a.ids.filter(v=>v!==j):a.ids.concat(j);break
 case 'relic':if(!s.relic){
  const p=world()
  if(s.ore[2]<8||!p.equipmentV1.m[7]||!C.take(p,[[6,2,50]]))return note('Thiếu khoáng lam, Thanh Trúc 50 năm hoặc Yêu hạch')
  p.equipmentV1.m[7]--;dirty=true;s.ore[2]-=8;s.relic=true;flash=t;break
 }a.relic=!a.relic;break
 case 'foundry':if(!editing)return visit('forge');return
 case 'seed':if(!editing&&C.herbs[j])return visit(j);return
 case 'filterRecipe':{
  const ids=C.names.map((_,n)=>n).filter(n=>!j||(j===1?C.xp[n]:j===2?!C.xp[n]:world().books[n]&&C.batches(world(),n)))
  if(!ids.length)return note('Chưa có đan phương đủ nguyên liệu')
  recipeFilter=j;if(!ids.includes(formulaId))formulaId=ids[0];break
 }
 case 'formula':if(C.names[j]){if(tab!==10)recipeFilter=0;formulaId=j;tab=10}break
 case 'track':if(C.names[j]){world().tracked=world().tracked===j?-1:j;dirty=true}break
 case 'book':if(!C.learn(world(),j))return note('Tìm mảnh từ tinh anh hoặc Vấn Đạo')
 dirty=true;break
 case 'mix':if(!C.brew(world(),j,Date.now()))return note('Kiểm tra nguyên liệu, đan phương và chỗ trống trong lò')
 if(recipeFilter===3)recipeFilter=0;dirty=true;flash=t;break
 case 'ancient':world().unlockAncient=!world().unlockAncient;dirty=true;break
 case 'compost':if(s.herb<4||world().dew>=(bridge.dewCap?.()||5))return note('Cần 4 thảo vụn và chỗ trống trong bình')
 s.herb-=4;world().dew++;dirty=true;break
 case 'extract':if(s.rare<3)return note('Cần 3 dược liệu quý')
 s.rare-=3;world().equipmentV1.m[7]++;dirty=true;break
 case 'reserve':s.reserve=({0:20,20:50,50:100,100:0})[s.reserve];break
 case 'process':{
  const p=world()
  if(j===2){if(p.equipmentV1.m[5]<2)return note('Thiếu Xích Sa');p.equipmentV1.m[5]-=2;s.cinnabar+=5}
  else if(j===0||j===1){
   if(!C.take(p,[[j?1:6,2]],true))return note('Cần 2 cây 10 năm · cây lâu năm được giữ lại')
   if(j)s.ink+=5;else s.paper+=10
  }else return
  dirty=true;break
 }
 case 'craft':if(!P.craft(j))return note('Thiếu nguyên liệu hoặc chưa qua ải 4');flash=t;break
 case 'spell':if(j===2&&s.stage<4)return note('Mở ở ải 4');a.spell=a.spell===j?0:j;break
 case 'auto':s.auto=!s.auto;break
 case 'threshold':s.threshold=s.threshold%8+1;break
 case 'pill':{
  const p=world(),r=s.coreRealm||0
  if(!s.stage||s.xp>=100||!C.xp[j]||!p.pills[j]||C.realm[j]>r)return note('Kiểm tra số đan, cảnh giới và tu vi sau ải 1')
  p.pills[j]--;dirty=true;hp/=P.stats().hp;s.xp=Math.min(100,s.xp+C.gain(j,r));hp*=P.stats().hp
  note('Đã dùng '+C.names[j]+' · Tu vi '+s.xp+'/100');flash=t;break
 }
 case 'rise':if(!canRise())return note('Cần qua ải 5, đủ tu vi và Trúc Cơ Đan')
 world().pills[2]--;dirty=true;tab=-1;s.up=true;s.coreRealm=1;s.coreTier=0;s.xp=0;hp=P.stats().hp;ascended=t;Art.load(1);bridge.get().lv=Math.max(14,bridge.get().lv||0);bridge.save?.();flash=t;note('Trúc Cơ · HP 250 → 350 · Công 75 → 105 · Thần thức 6 → 12');break
 case 'target':s.targets[h]=j;break
 case 'pull':{if(h)return;let results=[];for(let n=0;n<j;n++){const r=P.roll(h);if(!r)break;results.push(r)}
 if(results.length)flash=t;note(results.length?results.length+' lượt · '+results.pop():'Hết vé hoặc đã sở hữu');break}
 case 'use':if(h){
 if(!s.pets.includes(j))return
 if(!P.petStats(j).hp)return note('Cần sửa chữa trước khi ra trận')
 a.pet=a.pet===j?0:j
 }else{if(j===1&&!s.owned.includes(0))return note('Cần học Ngự kiếm');a.skills=a.skills.includes(j)?a.skills.filter(v=>v!==j):a.skills.concat(j)}break
 }
 if(P.cost(a)>P.cap()){note('Thiếu '+(P.cost(a)-P.cap())+' thần thức');s.sets[s.set]=draft}
 else if(['equip','swap','relic','spell','use','lock','pill'].includes(id)){
  if(flash!==t)cue('equip')
  if(tab===14){tab=1;panel.scrollTop=0}
  const change=P.rating()-before
  if(change)note('Lực chiến '+P.rating()+' ('+(change>0?'+':'')+change+')')
 }
 }
 let drag=null,skipClick=false
 function dropSword(id,fromOrbit,toOrbit){
  if(tab!==8||fromOrbit===toOrbit||!s.bag.some(v=>v.id===id)||build().ids.includes(id)!==fromOrbit)return
  selected=id
  action('equip:'+id)
  design?.burst(build().ids.includes(id)===toOrbit?'gear-snap':'gear-drop-invalid',root,94)
  save();hud();drawPanel()
 }
 root.onpointerdown=e=>{
  skipClick=false
  if(tab!==8||drag||e.button!==0)return
  const src=e.target.closest('[data-r^="view:"]')
  if(!src)return
  drag={src,id:+src.dataset.r.split(':')[1],outside:!!src.closest('.formation'),pointer:e.pointerId,x:e.clientX,y:e.clientY}
  src.setPointerCapture(e.pointerId)
 }
 root.onpointermove=e=>{
  if(!drag||drag.pointer!==e.pointerId)return
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
   drag.ghost=document.createElement('div')
   drag.ghost.className='swordGhost'
   drag.ghost.append(drag.src.querySelector('i').cloneNode(true))
   root.append(drag.ghost)
  if(design)drag.ghost.insertAdjacentHTML('beforeend',ambient('ui-drag'))
  design?.burst('gear-drag-trail',root,65,[e.clientX,e.clientY])
   root.classList.add('movingSword')
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'
  const target=document.elementFromPoint(e.clientX,e.clientY)
  root.classList.toggle('overRing',!!target?.closest('.formation'))
  if(design){
   const zone=target?.closest(drag.outside?'.rack':'.formation')
   if(zone!==drag.zone){
    drag.marker?.remove();drag.zone=zone
    if(zone){zone.insertAdjacentHTML('beforeend',ambient('gear-drop-valid'));drag.marker=zone.lastElementChild}
   }
  }
 }
 function endDrag(e){
  if(!drag||drag.pointer!==e.pointerId)return
  const d=drag;drag=null
  if(!d.ghost)return
  skipClick=true
  d.marker?.remove();d.ghost.remove();root.classList.remove('movingSword','overRing')
  if(e.type!=='pointerup')return
  const dest=document.elementFromPoint(e.clientX,e.clientY)
  design?.burst(dest?.closest('.formation,.rack')?'ui-drop':'gear-drop-invalid',root,72,[e.clientX,e.clientY])
  if(dest?.closest('.formation,.rack'))dropSword(d.id,d.outside,!!dest.closest('.formation'))
 }
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=endDrag
 root.onclick=e=>{if(e.target.closest('.music'))return;if(skipClick&&e.detail){skipClick=false;return}const button=e.target.closest('[data-r]');if(!button)return
 const cmd=button.dataset.r,oldTab=tab,oldIds=build().ids.join()
 const rect=button.getBoundingClientRect()
 const oldPage=puPage
 action(cmd);
 if(oldPage!==puPage||cmd.startsWith('pdraw')||oldTab!==tab){
  const pane=panel.querySelector('.puBody')
  if(pane)pane.scrollTop=0
 }
 const changed=build().ids.join()!==oldIds
 const response=cmd.startsWith('gwear:')?'ui-equip':cmd.startsWith('gskip:')?'gear-snap':changed?'ui-equip':tab!==oldTab?(tab<0?'ui-menu-close':'ui-menu-open'):cmd.startsWith('bow')&&bow===t?'ui-pray':'ui-tap'
 if(flash!==t)design?.burst(response,root,changed?95:54,[rect.left+rect.width/2,rect.top+rect.height/2])
 save();hud();if(cmd!=='rates')drawPanel()
 if(flash===t){celebrate(cmd.split(':')[0]);flash=-1}
 if(cmd.startsWith('bow')&&bow===t)cue('bell')
 
 }
 function celebrate(kind){
 if(kind==='forge'){msg=0;el('output').textContent=''}
 const id=({forge:q>=3?'ui-rare-forge':'ui-forge',rise:'ui-breakthrough',pill:'ui-brew',pull:'ui-summon',use:'ui-assemble',craft:'ui-combine',relic:'ui-unlock'})[kind]
 if(design&&id){
  design.burst(id,root,158)
  if(kind==='forge')design.burst('forge-quench',root,90)
 }
 else if(!reduced.matches&&kind!=='rise'){
  const scene=document.createElement('aside')
  scene.className='sealClip '+(kind==='rise'?'lotus':'')
  root.append(scene)
  let frame=0
  const play=()=>{
   if(frame===4){scene.remove();return}
   scene.style.backgroundPositionX=frame++*100/3+'%'
   setTimeout(play,kind==='rise'?230:110)
  }
  play()
 }
 cue(({rise:'rise',forge:'forge',relic:'forge',pull:'summon',craft:'paper',pill:'brew',use:'assemble'})[kind]||'loot')
 }
 const images={}
 Art.load(realm())
 for(const file of ['van-pass','van-dev','van-fx','van-rare','van-loot','van-foes','idle-qi','swords','spirits','demons','dolls','tigers','lords','world_fx','items','battle_fx','shrine','meditate','terrain','ui_skills','retreat.jpg','valley','ui_artifacts','fx_paper']){const src='assets/sprites/'+file+(file.includes('.')?'':'.png');const img=window.LinhLoad?.image(src)||new Image();if(!window.LinhLoad)img.src=src;images[file]=img}
 function tile(file,n,rows,col,row,x,y,w,angle=0,flip=false){
 const img=images[file];if(!img.naturalWidth||!img.naturalHeight)return
 let u=img.naturalWidth/n,v=img.naturalHeight/rows
 c.save();c.translate(x,y);c.rotate(angle);if(flip)c.scale(-1,1)
 c.drawImage(img,Math.floor(col%n)*u,row*v,u,v,-w/2,-w/2,w,w);c.restore()}
 let sample=resources()
 let startKills=s.kills,mobs=[],shots=[],fx=[],cool={},hp=P.stats().hp,spawn=0,begin=0,spent=0,earned=0,serial=0
 let pack=0,pace=0,px=123,py=365,claw=null
 const cue=id=>{if(!document.hidden)window.LS?.sound(id)}
 // Body row, apex height, step, wind-up, cut, recovery. Offsets are
 // relative to the release point, target and target respectively.
 const forms=[
  [3,55,12,  5,-87,  0,-139,  73,12], // Thiên giáng
  [2,0,23, -38,25, -88,0,  78,-8], // Xuyên vân
  [5,9,-9,  65,-92,  118,-65, -47,67], // Hồi phong
  [4,0,6, -44,67, -40,80,  46,-108], // Địa long
  [3,33,-12, 101,46, -90,-166,  38,58], // Du long
  [2,5,18,  72,113,  36,60,  -55,-127], // Liêu trảm
  [5,0,-6, -64,-63, -12,-75,  63,61], // Thái cực
  [3,64,21, -27,-33,  95,-150, -114,35], // Lạc nguyệt
  [2,0,10,  50,-69,  -54,87,  65,-72], // Song khúc
  [4,16,-12, 156,-94, -108,-76,  23,87], // Vân ấn
  [5,0,4, -25,94,  102,57, -38,-106], // Phản kiếm
  [3,26,16,  42,-127, -131,47,  88,5] // Lôi đình
 ]

 function swordOrbit(i,time,x,y){
  const a=i*2.4+time*1.65
  return [x+Math.cos(a)*40,y-51+Math.sin(a)*12]
 }
 function flight(id,u,ox,oy,tx,ty,back,lane){
  const [, , ,a,b,d,e,r,h]=forms[id]
  const p=back?1-u:u
  const w=1-p,arch=4*p*w
  if(reduced.matches)return [ox+(tx-ox)*p,oy+(ty-oy)*p]
  const bend=lane*arch
  let x=ox*w*w*w+3*w*w*p*(ox+(back?54:a))+3*w*p*p*(Math.min(361,tx+(back?r:d)))+tx*p*p*p
  let y=oy*w*w*w+3*w*w*p*(oy+(back?-h*.6:b))+3*w*p*p*(ty+(back?h:e))+ty*p*p*p+bend
  if(!back&&(id===6||id===9)){
   x+=arch*28*Math.sin(p*6.283)
   y+=arch*32*Math.cos(p*6.283)
  }
  if(back&&id%3===2)y+=arch*22*Math.sin(p*6.283)
  return [x,y]
 }
 function power(x,boss,elite){
 const z=x.lines
 return x.power/100*(1+(z[0]||0)/100)*(1+(z[boss?3:elite?4:9]||0)/100)}
 let variant=0
 function hit(m,amt,label,area=false,charm=0,blade=0,bonus=0,petId=build().pet){
 if(m.hp<=0)return
 const actor=P.stats(),{raw,critical}=RoadCore.strike(actor,amt,bonus)
 const n=duel?duelHit(duel,raw,blade?0:charm?1:label==='Khôi lỗi'?2:label==='Lôi ấn'?5:3):Math.min(m.hp,Math.max(1,Math.round(RoadCore.damage(actor,m.stats,raw))))
 m.hp-=n;m.flash=t;cue(label==='Lôi ấn'?'thunder':label==='Khôi lỗi'?'paw':label.startsWith('Kiếm')?'steel':'impact')
 if(test)damage[label]=(damage[label]||0)+n
 const kind=blade?'sword':label==='Lôi ấn'?'thunder':label==='Khôi lỗi'?'puppet':label==='Phù lục'?'fire':'normal'
 fx.push({x:m.x,y:m.y,n,start:t,area,charm,blade,critical,kind,impact:kind==='puppet'?'pu-impact-0'+petId:'hit-'+(critical?'critical':kind)+'-'+'abc'[variant++%3]})
 if(!m.hp&&!test&&!duel){cue(m.elite?"boom":"fall");const q=P.kill(m.elite,false,m.rare);apparel?.burst(P.personal.last,m,root);earned+=m.elite?5:1
 if(m.elite)pendingMove={id:'finisher',time:t}
 fx.push({...m,q,start:t,death:'hit-enemy-death-'+'abc'[variant%3]});if(m.rare){s.inc++;note('Yêu thú hiếm · +1 nhang')}
 if(trial){trial.n++;if(m.elite)trial.elite=true}}
 }
 function step(dt){
 if(editing)return

 if(trial){
  if(P.unlock(s.mapId,trial.n,trial.elite)){trial=null;reset();save();hud();note('Đã mở '+region()[0]);return}
  if((trial.left-=dt)<=0){trial=null;reset();hud();note('Hết giờ · Tiếp tục farm');return}
 }
 if(guard>t)return
 if(duel){
  if(duel.dead){if(t>=duel.dead)finishDuel(duel,true);return}
  bossStep(duel,dt)
  if(!duel)return
 }
 const a=duel?.a||build(),has=i=>a.skills.includes(i)
 if(test){test-=dt;if(test<=0){
 test=0;s.records.unshift({name:(s.set?'Boss':'Farm')+' · '+level()+' · '+a.ids.map(id=>'#'+id).join(' '),damage,dps:Math.round(Object.values(damage).reduce((u,v)=>u+v,0)/60),build:JSON.parse(JSON.stringify(a))});s.records.length=Math.min(8,s.records.length);reset();tab=6;drawPanel();save();return}
 if(!mobs.length)mobs.push({x:275,y:360,stats:P.tower(floor).stats,hp:1e15,max:1e15,type:3,elite:true})
 }else if(!duel&&(spawn-=dt)<=0&&mobs.length<30){
 if(!pack){
  const roll=trial?[.4,.9,.7,.5,.1,.74][trial.group++%6]:Math.random()
  packKind=roll>=.97?2:roll>=.85?1:0
  pack=packKind||roll<.3?1:roll<.65?(roll<.47?2:3):(roll<.75?4:5)
 }
 const idx=s.mapId-1
 spawn=--pack?.24:1.3+idx*.04
 const elite=packKind>0,stats=RoadCore.enemy(s.mapId,elite,packKind===2),max=stats.hp
 serial++
 mobs.push({stats,x:383,born:t,y:355+Math.sin(serial*4)*25,hp:max,max,type:elite?3:serial%3,elite,rare:packKind===2})}
 const advancing=!test&&!mobs.some(m=>m.x<267)
 pace+=((advancing?1:0)-pace)*(1-Math.exp(-dt*5))

 for(const m of mobs)if(!test&&!duel){
 if(m.x>(P.petStats(a.pet)?.block?147:100))m.x-=dt*(35+(s.mapId-1)*4+pace*34+110*Math.max(0,1-(t-m.born)*2))
 else{if(!m.attack)cue("hurt");m.attack=true;hp-=dt*RoadCore.damage(m.stats,P.stats(),m.stats.atk,(1-(P.petStats(a.pet)?.block||0)/100)*(has(3)?.8:1))}}
 if(hp<=0){cue('boom');hp=P.stats().hp;guard=t+(P.petStats(a.pet)?.block?.35:.85);for(const m of mobs){m.x=Math.max(m.x,205);m.attack=false}note('Đẩy lùi');return}
 hp=Math.min(P.stats().hp,hp+dt*P.stats().regen)
 const visible=mobs.filter(m=>m.x<=326)
 const target=visible.find(m=>m.elite)||visible[0]
 const front=visible[0],tank=P.petStats(a.pet)?.block
 if(!tank||!claw||(claw.m.hp<=0&&!claw.hit)||t-claw.start>.56)claw=null
 const foe=tank&&(claw?.m||front)
 const dx=(foe?foe.x-39:123)-px,dy=(foe?foe.y:365)-py
 const distance=Math.hypot(dx,dy),move=Math.min(1,dt*(foe?295:165)/Math.max(1,distance))
 px+=dx*move;py+=dy*move
 if(foe&&!claw&&distance<10&&due('pet',.92))claw={m:foe,start:t}
 if(claw&&!claw.hit&&t-claw.start>=.25){
  claw.hit=true
  if(Math.hypot(px-foe.x,py-foe.y)<54){hit(foe,P.petStats(a.pet).atk/30,'Khôi lỗi');pendingMove={id:'puppet',time:t}}
 }
 function due(id,secs){if(cool[id]>t)return false;cool[id]=t+secs;return true}
 if(target){
 if(due('hand',.83/P.stats().speed)){const form=body.hand(t,realm());cue('cast');shots.push({form,m:mobs[0],start:t,name:'Đòn thường',amt:1})}
 if(a.pet&&!tank&&due('pet',.92)){pendingMove={id:'puppet',time:t};shots.push({m:target,start:t+.25,name:'Khôi lỗi',amt:P.petStats(a.pet).atk/30,pet:a.pet})}
 const active=blades(a)
 for(const [idx,x] of active.entries())if((cool[x.id]??=t+idx*.12)<=t&&due(x.id,(1.35-(x.lines[1]||0)/100)*(has(1)?.85:1)/P.stats().speed)){
 const form=body.sword(t,x.k,active.length);cue("swing");shots.push({form,bonus:x.lines[2]||0,m:target,start:t,x,idx,name:'Kiếm #'+x.id,amt:power(x,!!(test||duel),!duel&&target.elite)*(has(0)?1.12:1)})}
 if((a.relic||active.some(b=>b.k===9))&&due('relic',5)){pendingMove={id:'relic',time:t};fx.push({x:target.x,y:target.y,lightning:true,start:t});hit(target,12,'Lôi ấn',true)}
 if(target.hp&&a.spell&&(duel||test||visible.length>=s.threshold)&&due('spell',1.6)&&(test||P.spend(1,a))){
 if(duel){duel.used++;save()}
 cue("paper");spent++;const act=a.spell;body.charm(t,act)
 fx.push({scroll:true,start:t,spell:act,m:target,targets:visible.slice(0,act===2?12:7),amount:(act===2?8:3)*(has(2)?1.4:1)})
 }
 }
 motion?.update(t,realm(),visible.reduce((x,m)=>Math.min(x,m.x),Infinity),body.current(t),pendingMove)
 if(motion){
  const launched=shots.filter(v=>v.x&&v.start===t)
  if(launched.length){
   motion.sword(t,0,launched[0].form)
   const pose=motion.sample(t,limit(),reduced.matches)
   for(const v of launched)v.origin=swordOrbit(v.idx,t,pose.x,pose.y-31)
  }else if(mobs.length){
   const inRange=target?0:Math.max(0,(Math.min(...mobs.map(m=>m.x))-326)/(35+(s.mapId-1)*4+pace*34))
   let next=Infinity,blade
   for(const x of blades(a)){
    const delay=Math.max(inRange,(cool[x.id]??t)-t)
    if(delay<next){next=delay;blade=x}
   }
   if(next>0&&next<=.29)motion.sword(t,next,body.nextPath(blade.k))
  }
 }
 if(pendingMove&&t-pendingMove.time>.85)pendingMove=null
 for(const v of shots)if(!v.origin&&!v.x&&!v.pet)v.origin=handAt(t)
 for(const z of fx)if(z.scroll&&!z.origin&&t-z.start>=.26)z.origin=handAt(t)
 for(const z of fx)if(z.scroll&&!z.done&&t-z.start>=.46){
  z.done=true;cue('flame')
  for(const m of z.targets)hit(m,z.amount,'Phù lục',true,z.spell)
 }
 for(const v of shots)if(v.pet&&!v.origin&&t>=v.start){
  v.origin=design?.muzzle(v.pet,px,py+24,79)||[px,py];cue('bowshot')
 }
 shots=shots.filter(v=>{if(!v.fired&&t-v.start>=.31){hit(v.m,v.amt,v.name,false,0,v.x?.k||0,v.bonus,v.pet);v.fired=true}return t-v.start<.68})

 for(const z of fx)if(z.q>=0&&!z.picked&&t-z.start>.87){z.picked=true;cue(z.q>=3?"chest":"pickup")}
 if(duel&&!duel.m.hp){duel.killedAt=t;duel.dead=t+.36;cue('fall');return}
 mobs=mobs.filter(m=>m.hp>0);fx=fx.filter(f=>t-f.start<1)
 if(!duel&&!test&&!trial&&t-begin>=20){
 const perHour=resources().map((v,i)=>Math.round(Math.max(0,v-sample[i])*3600/(t-begin)))
 s.farmStats[s.mapId]={ore:perHour.slice(0,5),herb:perHour[7],rare:perHour[8],used:Math.round(spent*3600/(t-begin))}
 sample=resources()
 s.rate=earned*60/(t-begin);s.kpm=(s.kills-startKills)*60/(t-begin);startKills=s.kills;s.usage=spent*60/(t-begin);if(!spent)s.plain=s.kpm;begin=t;spent=earned=0;save()}
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const vd=window.vanDaoArt(c,reduced)
 function paint(){
 const pray=tab===5,a=duel?.a||build(),frame=t*12
 const bg=images[pray?'retreat.jpg':'van-pass']
 c.fillStyle='#f5eedf';c.fillRect(0,0,360,640)
 if(duel)vd.arena(t)
 else if(bg.naturalWidth&&bg.naturalHeight)c.drawImage(bg,0,0,360,640)
 const ambient=reduced.matches||test?0:Math.floor(t*3)%4
 if(!pray&&!duel){
  c.globalAlpha=.45;tile('van-dev',4,4,ambient,3,191,209,138);c.globalAlpha=1
  tile('van-dev',4,4,ambient,2,15,445,112)
  tile('van-dev',4,4,(ambient+1)%4,2,340,453,95,0,true)
  const step=reduced.matches?0:Math.floor(t*5)%4
  if(root._frames!==ambient*10+step){
  root._frames=ambient*10+step
  const gate=el('.gate'),fire=el('.furnace'),guide=el('.guide')
  const adept=el('.adept')
  if(adept?.style)adept.style.backgroundPositionX=ambient*100/3+'%'
  if(gate?.style)gate.style.backgroundPositionX=ambient*100/3+'%'
  if(fire?.style)fire.style.backgroundPositionX=(canForge()?step:0)*100/3+'%'
  if(guide?.style)guide.style.backgroundPositionY=ambient*100/3+'%'
  }
 }
 if(pray){
 tile('shrine',1,1,0,0,186,182,145)
 tile('ui_artifacts',4,2,2,1,211,265,74)
 for(let j=0;j<3;j++){
 c.fillStyle='#ad552d';c.fillRect(204+j*7,237,2,29)
 c.strokeStyle='rgba(255,255,246,.76)';c.lineWidth=2;c.beginPath()
 for(let i=0;i<55;i++)c.lineTo(205+j*7+Math.sin(i/8+t*2+j)*i*.21,237-i);c.stroke()}
 const bend=reduced.matches?0:Math.sin(Math.min(1,(t-bow)/.65)*Math.PI)**2
 c.save();c.translate(109+6*bend,294);c.rotate(bend*1.36)
 tile('meditate',8,4,frame,Math.min(2,Math.floor(s.level/5)),0,-35,99);c.restore()
 if(t-bow<.65)tile('meditate',8,4,(t-bow)*12,3,211,246,110)
 return}
 // Motion in the landscape comes from the painted cells above.
 const rank=realm()
 const age=claw?t-claw.start:0,lunge=claw?Math.sin(age/.56*Math.PI):0
 const shadow=(x,y,w)=>{c.fillStyle='#1f302b30';c.beginPath();c.ellipse(x,y,w,4,0,0,7);c.fill()}
 const pose=motion?.sample(t,limit(),reduced.matches)
 const hx=pose?.x??70,hy=pose?pose.y-31:356
 shadow(hx,pose?.ground??387,20-(pose?.h||0)*.15);if(a.pet)shadow(px,py+24,17)
 if(!motion?.draw(c,pose,84,false,reduced.matches))body.paint(c,rank,t,hx,hy,84,false,reduced.matches)
 if(!reduced.matches&&t-ascended<2.96){
  const u=t-ascended
  if(design)design.effect(c,u<1.2?'realm-condense':u<2?'realm-rise':'realm-settle',u<1.2?u:u<2?u-1.2:u-2,hx,hy,137)
  else if(u<2)Art.effect(c,12,u/2,hx,hy,119)
 }
 if(a.pet){
  const ranged=!P.petStats(a.pet).block
  const attack=ranged?t-(cool.pet??-5)+.92:claw?age:1
  const row=attack<.5?2:!ranged&&mobs.length&&Math.abs(px-(mobs[0].x-39))>12?1:mobs.length?4:0
  design?.puppet(c,a.pet,row,row===2?attack:t,px+lunge*9,py+24,79,!claw&&px>151&&!mobs.length)
 }
 function enemy(m,death=0){
 if(m.boss)return vd.actor(duel,t,hx,hy,px,P.petStats(a.pet)?.block)
 if(!death&&t-m.flash<.22&&images['van-foes'].naturalWidth){
  tile('van-foes',4,4,(t-m.flash)*4/.22,m.type,m.x,m.y,m.elite?92:57,0,true);return
 }
 tile(m.type<2?'spirits':'demons',6,6,death?death*12:frame,m.type%2*3+(death||t-m.flash<.08?2:m.attack?1:0),m.x,m.y,m.elite?92:57,0,true)}
 for(const m of mobs){shadow(m.x,m.y+(m.elite?34:21),m.elite?25:16);enemy(m);if(m.boss){if(!design?.hp(c,'boss',74,151,212,12,m.hp/m.max)){c.fillStyle='#813320';c.fillRect(74,151,212*m.hp/m.max,5)}continue}if(m.rare)design?.effect(c,"loot-rare-orbit",t%1,m.x,m.y,90);if(!design?.hp(c,m.elite?'elite':'mob',m.x-19,m.y-37,38,6,m.hp/m.max)){c.fillStyle='#7f342b';c.fillRect(m.x-17,m.y-35,34*m.hp/m.max,3)}}
 if(!design?.hp(c,'hero',hx-26,hy-44,52,7,hp/P.stats().hp)){c.fillStyle='#245f51';c.fillRect(hx-24,hy-42,48*hp/P.stats().hp,3)}
 function orbit(i,time){
 return swordOrbit(i,time,hx,hy)
 }
 blades(a).forEach((x,i)=>{
 if(shots.some(v=>v.x===x))return
 const [ox,oy]=orbit(i,t)
 tile('swords',3,3,(x.k-1)%3,Math.floor((x.k-1)/3),ox,oy,49,.45+.23*Math.sin(i+t*2))})
 for(const v of shots){
 const age=t-v.start
 if(age<0||(!v.x&&v.fired))continue
 const path=d=>{
 const out=d<.31,part=out?d/.31:(d-.31)/.37
 const p=Math.min(1,Math.max(0,part)),u=out?p*p*(1.6-.6*p):1-(1-p)**2
 const [ox,oy]=v.x?(out?(v.origin??=orbit(v.idx,v.start)):orbit(v.idx,v.start+d)):v.origin||[hx+7,hy-3]
 if(v.x)return flight(v.form,u,ox,oy,v.m.x,v.m.y,!out,((v.idx+1)%3-1)*Math.min(36,12*v.idx))
 if(!v.pet)return flight(v.form,u,ox,oy,v.m.x,v.m.y,false,0)
 return [ox+(v.m.x-ox)*u,oy+(v.m.y-oy)*u-12*Math.sin(Math.PI*p)]}
 const [x,y]=path(age),[nx,ny]=path(Math.min(.68,age+.008))
 if(v.x&&!reduced.matches){
  const heading=Math.atan2(ny-y,nx-x)
  tile('van-rare',4,4,age*12,2,x-25*Math.cos(heading),y-25*Math.sin(heading),68,heading)
 }
 if(v.x){
 const facing=Math.atan2(ny-y,nx-x)+Math.PI/2
 const rest=.45+.23*Math.sin(v.idx+t*2)
 const blend=Math.min(1,age/.05,(.68-age)/.11)
 const angle=rest+Math.atan2(Math.sin(facing-rest),Math.cos(facing-rest))*blend
 tile('swords',3,3,(v.x.k-1)%3,Math.floor((v.x.k-1)/3),x,y,49+6*blend,angle)
 }
 else if(v.pet){
  c.save();c.translate(x,y);c.rotate(Math.atan2(ny-y,nx-x))
  design?.effect(c,'pu-proj-0'+v.pet,age,0,0,46);c.restore()
 }
 else tile('idle-qi',6,6,age*6/.31,v.form%3,x,y,54,Math.atan2(ny-y,nx-x))}
 for(const z of fx){
 const f=t-z.start;c.globalAlpha=Math.max(0,1-f*f)
 if(z.scroll){
 if(f>=.26&&f<.46){
  const u=(f-.26)/.20
  const [sx,sy]=z.origin||[hx+28,hy-16]
  Art.effect(c,z.spell===2?10:9,u,sx*(1-u)+z.m.x*u,sy*(1-u)+z.m.y*u-29*Math.sin(Math.PI*u),66)
 }
 }else if(z.lightning){
 if(f>.46){c.globalAlpha=1;continue}
 tile('van-rare',4,4,Math.min(3,f*4/.46),1,z.x,z.y-55,150)
 }else if(z.q!==undefined){
 if(f<.35)enemy(z,f)
 if(!reduced.matches&&design){
  design.effect(c,z.death,f,z.x,z.y,z.elite?100:68)
  if(z.q>=0)design.effect(c,f<.35?'loot-drop':'loot-land',f<.35?f:f-.35,z.x,z.y+9,52)
 }else if(f>=.16&&f<.66&&!reduced.matches)tile('van-fx',4,4,(f-.16)*8,2,z.x,z.y,z.elite?88:60)
 if(z.q>=0&&f>=.35){
  c.globalAlpha=1
  if(!reduced.matches&&design){
   if(z.q>=3)design.effect(c,'loot-rare-orbit',f-.35,z.x,z.y-9,70)
   else design.effect(c,'loot-ground-ring',f-.35,z.x,z.y+9,46)
   if(f>.72)design.effect(c,'loot-absorb',(f-.72)*1.4,z.x,z.y-10,64)
  }
  if(z.q<=4)design?.effect(c,'loot-beam-r'+z.q,reduced.matches?.45:(f-.35)*1.85,z.x,z.y+9,85)
  tile(z.q===4?'van-rare':'van-loot',4,4,Math.min(3,(f-.35)*6.1),z.q%4,z.x,z.y-10,z.q>=3?61:39)
 }
 }else{if(design&&!reduced.matches&&z.impact){
   design.effect(c,z.impact,f,z.x,z.y,z.critical?86:z.area?75:54)
   if(z.critical)design.effect(c,'status-crit',f,z.x+22,z.y-24,28)
  }else if(z.charm)Art.effect(c,11,f/.38,z.x,z.y,58)
 else if(z.blade){if(!design?.effect(c,'hit-sword-a',f,z.x,z.y,z.critical?86:64))Art.effect(c,z.blade-1,f/.32,z.x,z.y,64)}
 else if(f<.32)tile('van-fx',4,4,f*4/.32,z.area?1:0,z.x,z.y,z.area?83:58)
 if(!design?.damage(c,fmt(z.n),z.x,z.y-28-42*f,z.critical,f,360,z.kind)){c.font='bold 15px Georgia';c.lineWidth=3;c.strokeStyle='#fff9ea';c.strokeText(fmt(z.n),z.x-10,z.y-28-42*f);c.fillStyle='#8a3223';c.fillText(fmt(z.n),z.x-10,z.y-28-42*f)}}
 c.globalAlpha=1}
 }
 let last=0,refresh=0
 function loop(now){
 requestAnimationFrame(loop)
 if(document.hidden||busy||window.LinhLoad?.busy){last=now;return}
 if(now-last<(reduced.matches?33:15))return
 const dt=Math.min(.1,(now-last)/1000);last=now;t+=dt
 step(dt)
 paint()
 if(t>refresh){refresh=t+(duel?.2:.75);hud()
 if(tab===25&&apparel?.changed()&&!panel.matches?.(':active'))drawPanel()
 if(([2,3,7,9,10,13,16,18].includes(tab)||([4,11].includes(tab)&&puPage!==2))&&stockKey!==inventoryKey()&&!panel.matches?.(':active')&& !panel.querySelector(':focus-visible'))drawPanel()
 if((tab===4||tab===11)&&puPage===2){
  const tickets=panel.querySelector('.puTickets')
  if(tickets)tickets.textContent=s.tickets
 }
 if(tab===0||tab===1){
  if(tab===1){
   const forge=el('[data-r=forge]')
   forge.textContent='Rèn · '+s.ore[q]+'/'+(k===1?6:12)+' khoáng '+grades[q]
  }
 const counts=[s.paper,s.ink,s.herb,s.rare,s.tickets,...s.ore]
 panel.querySelectorAll('.gem').forEach(node=>{
 const [kind,id]=node.dataset.r.split(':')
 if(kind!=='info'&&kind!=='ore'&&kind!=='seed')return
 const v=kind==='seed'?world().herbs[+id]:counts[+id+(kind==='ore'?5:0)],badge=node.querySelector('em')
 if(badge.textContent!==String(v)){
 badge.textContent=v
 node.setAttribute('aria-label',node.title+' '+v)
 if(kind==='info'&&detail===+id)el('.matDetail').textContent=node.title+' × '+v
 }
 })
 }
 if(tab===5){
 const go=el('.gearOdds')
 if(apparel&&go?.dataset&&+go.dataset.level!==s.level){go.innerHTML=apparel.odds();go.dataset.level=s.level}
 const bar=el('article progress'),m=s.rate?Math.ceil((P.need()-s.qi)/s.rate):0
 if(bar){bar.max=P.need();bar.value=s.qi
 el('article h3').textContent='Cơ Duyên '+s.level+' · '+s.qi+' / '+P.need()
 el('article p').textContent=(m?Math.floor(m/1440)+' ngày '+Math.floor(m/60)%24+' giờ '+m%60+' phút':'Đang ước tính')+' · '+s.inc+' nhang'}
 }}
 if(t>msg)el('output').textContent=''
 }
 function resume(){
  if(duel)return
  if(trial){trial=null;reset();note('Thử thách dừng khi rời game')}
  if(editing){s.set=priorSet;editing=false;tab=22;drawPanel()}
  sample=resources()
  const now=Date.now(),minutes=Math.min(480,Math.floor((now-s.last)/60000))
  const before=resources(),n=P.offline(now)
  sample=resources();startKills=s.kills;begin=t;spent=earned=0
  const recovered=warning
  save();hud()
  if(recovered&&!warning)note(recovered)
  if(n){
   receipt={n,minutes,changes:resources().map((v,i)=>v-before[i])}
   if(!busy&&!test){
    if(tab!==15)returnTab=tab
    tab=15;panel.scrollTop=0;drawPanel()
   }else note('Đã nhận thưởng · '+n+' quái')
  }
 }
 document.addEventListener('visibilitychange',()=>document.hidden?save():resume())
 window.addEventListener('pagehide',()=>{if(!document.hidden)save()});resume();requestAnimationFrame(loop)
})
