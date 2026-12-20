addEventListener('DOMContentLoaded',()=>{
 const bridge=window.roadBridge;if(!bridge)return
 const key=location.hash==='#test-v7'?'linhson.path.test.7':'linhson.path.7',old=bridge.get(),stored=localStorage.getItem(key)
 const P=cultivate(stored?JSON.parse(stored):{}),{s,build,blades,pool,traits}=P
 if(!stored){
 for(const v of old.equipmentV1.items){
 if(v.k||v.b===11){const item={id:++s.seq,k:v.k||9,q:Math.min(4,v.q||0),power:v.power||160,cost:v.cost||2,lines:{0:v.lines?.atk||0,2:v.lines?.crit||0}}
 s.bag.push(item);if(old.equipmentV1.worn.includes(v.id)&&P.cost(build())+item.cost<=P.cap())build().ids.push(item.id)}
 if(v.b===11)s.relic=true}
 if(old.lv>=14){s.up=true;s.stage=5;s.xp=100}
 if(location.hash==='#test-v7'&&['','localhost','127.0.0.1'].includes(location.hostname)){
 Object.assign(s,{ore:[200,200,200,200,200],tickets:300,paper:200,herb:100,inc:50,stage:2,kills:50,relic:true})}}
 const root=document.createElement('section')
 root.id='road';document.getElementById('realm').append(root)
 root.innerHTML='<canvas width="720" height="1280"></canvas><div class="rh"></div><div class="summit"></div><div class="rail"></div><div class="ra"></div><div class="loadout"></div><footer></footer><article hidden></article><output></output>'
 const el=q=>root.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),panel=el('article')
 c.scale(2,2)
 const btn=(id,label,active=false)=>'<button data-r="'+id+'" class="'+(active?'on':'')+'">'+label+'</button>'
 const names=['Hành trang','Rèn kiếm','Vẽ phù','Công pháp','Chế khôi','Khí vận','Chiến báo','Luyện bảo','Phi kiếm','Phù xuất chiến','Luyện đan','Khôi lỗi','Pháp bảo','Đột phá']
 const colors=['#686861','#368450','#326da0','#865497','#b4521e'],grades=['Phàm','Hạ','Trung','Thượng','Cực']
 const art=(file,i,n=6)=>'<i style="background-image:url(assets/sprites/'+file+'.png);background-size:'+n*100+'% auto;background-position:-'+i%n*36+'px -'+Math.floor(i/n)*36+'px"></i>'
 el('footer').innerHTML=[1,10,2,4,7].map((j,i)=>btn('tab'+j,art(...[['ui_skills',0],['hud-dock',6,4],['ui_skills',6],['ui_skills',15],['ui_artifacts',4,4]][i])+names[j])).join('')
 let tab=-1,q=0,k=1,selected=0,compare=0,msg=0,busy=false,test=0,damage={},t=0,bow=-1,flash=-1
 bridge.blades=blades
 const save=()=>{s.last=Date.now();localStorage.setItem(key,JSON.stringify(s))}
 function note(x){el('output').textContent=x;msg=t+2.4}
 const level=()=>s.up?'Trúc Cơ':'Luyện Khí',next=()=>s.stage+1
 const count=()=>[0,12,0,20,0][s.stage]||0
 function syncRoad(sel,html){
 const node=el(sel)
 if(node._road!==html){node._road=html;node.innerHTML=html}
 }
 function hud(){
 const a=build(),n=count(),phase=s.stage===5?'Viên mãn':n?'Lịch luyện':'Thủ lĩnh'
 syncRoad('.rh','<div class="profile"><i></i><div><b>'+level()+'</b><small>Thần thức '+P.cost(a)+' / '+P.cap()+'</small></div></div>'+btn('tab5',art('ui_artifacts',6,4)+'<span>Khí vận<br><b>Cấp '+s.level+'</b></span>'))
 const marks=Array.from({length:5},(_,i)=>'<span class="'+(i<s.stage?'done':i===s.stage?'here':'')+'">'+(i<s.stage?'✓':i+1)+'</span>').join('')
 syncRoad('.summit',test?'<b>Thí Kiếm Đài</b><small>'+Math.round(Object.values(damage).reduce((a,b)=>a+b,0)/Math.max(.1,60-test))+' DPS</small>':'<b>Thanh Vân Sơn</b><div>'+marks+'</div><small>'+phase+(n?' · '+Math.min(n,s.kills)+' / '+n:'')+'</small>')
 syncRoad('.rail',btn('tab0',art('hud-dock',3,4)+'Túi'))
 const load=(id,img,label,state,on)=>btn('tab'+id,img+'<span>'+label+'</span><em>'+state+'</em>',on)
 syncRoad('.loadout','<button class="cultivate" data-r="tab13"><progress max="100" value="'+s.xp+'"></progress><b>Tu vi '+s.xp+'/100</b><strong>'+(s.up?'Trúc Cơ':s.xp===100&&s.rare>=3&&s.stage===5?'Đột phá ✦':'Đột phá ›')+'</strong></button><div>'+
 load(8,blades().length?art('swords',blades()[0].k-1,3):art('ui_skills',0),'Phi kiếm',a.ids.length||'＋',a.ids.length)+
 load(12,art('ui_artifacts',4,4),'Pháp bảo',a.relic?'✓':'＋',a.relic)+
 load(11,a.pet?art(a.pet===4?'tigers':'dolls',a.pet===4?0:18):art('ui_skills',12),'Khôi lỗi',a.pet?'✓':'＋',a.pet)+
 load(9,art('ui_skills',a.spell?7+a.spell:6),'Phù lục',a.spell?s.stock[a.spell]:'＋',a.spell)+
 load(3,art('hud-dock',1,4),'Công pháp',a.skills.length||'＋',a.skills.length)+'</div>')
 syncRoad('.ra',test?btn('abort','Dừng · '+Math.ceil(test)+'s'):btn('preset',art('hud-dock',4,4)+(s.set?'Boss':'Quét quái'))+btn('boss',s.stage===5?'Chiến báo':n?'Tiến ải':'Đấu boss',true)+btn('test',art('ui_skills',2)+'Thí kiếm'))
 }
 let detail=0,page=0,stockKey=''
 const inventoryKey=()=>[s.stage,s.paper,s.ink,s.herb,s.rare,...s.stock,s.ore[2],s.tickets].join('/')

 const grid=(body,n=5)=>`<div class="tiles" style="--cols:${n}">${body}</div>`
 const slot=(cmd,img,num,name,on=false,tier=0)=>`<button class="gem ${on?'chosen':''}" style="--tone:${colors[tier]}" data-r="${cmd}" title="${name}" aria-label="${name} ${num}" aria-pressed="${on}">${img}<em>${num}</em></button>`
 const band=name=>'<div class="band">'+name+'</div>'
 const meter=(name,v,max,label=v)=>`<div class="stat"><span>${name}</span><progress max="${max}" value="${v}"></progress><b>${label}</b></div>`
 const line=x=>`<div class="blade" style="--tone:${colors[x.q]}">${art('swords',x.k-1,3)}<b>${Armory.swords[x.k][0]} #${x.id}</b><small>${grades[x.q]} · ${x.power} công · ${x.cost} thần thức</small>${Object.entries(x.lines).map(([i,v])=>meter(traits[i],v,[15,12,9,24,26][i],'+'+v+'%')).join('')}</div>`
 const stageArt=(image,name,desc,kind='')=>`<div class="sanctuary ${kind}"><div class="orbit"></div>${image}<strong>${name}</strong><span>${desc}</span></div>`
 const ore=()=>art('terrain',13,4)
 const sword=(v,cmd,on)=>slot(cmd+':'+v.id,art('swords',v.k-1,3),(v.lock?'◆ ':'')+v.power,Armory.swords[v.k][0]+' #'+v.id+(v.lock?' · Đã khóa':''),on,v.q)
 function drawPanel(){
 root.classList.toggle('managing',tab>=0)
 panel.hidden=tab<0;root.classList.toggle('prayer',tab===5)
 names.forEach((_,j)=>root.classList.toggle('menu'+j,tab===j))
 if(tab<0)return
 stockKey=inventoryKey()
 let a=build(),content='',h=tab-3,i=s.targets[h],x=s.bag.find(v=>v.id===selected)||s.bag[0]
 const mats=[['Giấy phù',s.paper,art('ui_skills',6)],['Linh mực',s.ink,art('items',7)],['Linh thảo',s.herb,art('ui_resources',8,8)],['Dược liệu đột phá',s.rare,art('ui_artifacts',7,4)],['Vé tham ngộ',s.tickets,art('items',1)],...grades.map((g,j)=>['Khoáng '+g,s.ore[j],ore(),j])]
 const materials=(start,end)=>grid(mats.slice(start,end).map(([name,v,img,r],j)=>slot('info:'+(start+j),img,v,name,detail===start+j,r)).join(''),end-start)
 if(tab===0)content=grid([['garden',7,'Dược viên'],['zen',0,'Nhập định'],['tab6',1,'Chiến báo']].map(([cmd,j,name])=>btn(cmd,art('hud-dock',j,4)+name)).join(''),3)+
 band('Tài vật')+materials(0,5)+materials(5,10)+'<small class="matDetail">'+mats[detail][0]+' × '+mats[detail][1]+'</small>'+
 btn('tab12',art('ui_artifacts',4,4)+'Pháp bảo · Lôi ấn',a.relic)+
 band('Phi kiếm · '+s.bag.length+'/120')+(s.bag.length?grid(s.bag.map(v=>sword(v,'view',a.ids.includes(v.id))).join('')):btn('tab1',art('ui_skills',0)+'Rèn thanh đầu tiên'))
 if(tab===1){
 const needOre=k===1?6:12
 content=grid([1,3].map(j=>btn('base:'+j,art('swords',j-1,3)+(j===3&&s.stage<3?'Ải 3':Armory.swords[j][0]),k===j)).join(''),2)+
 stageArt(art('craft',12,4),Armory.swords[k][0],grades[q]+' phẩm · '+(1+Math.floor(q/2))+' dòng','smith')+
 grid(grades.map((g,j)=>slot('ore:'+j,ore(),s.ore[j],g,q===j,j)).join(''))+
 btn('forge','Rèn · '+needOre+' khoáng '+grades[q],true)+'<small>Thường 75% · Mạnh 22% · Cực 3%</small>'
 if(x&&x.id===selected)content+=band('Kiếm đã chọn')+line(x)+btn('view:'+x.id,'Trang bị trong túi kiếm')
 else content+=btn('tab8','Túi kiếm · '+s.bag.length+'/120')
 }
 const spells=['','Hỏa Cầu','Liên Châu']
 const recipe=j=>'<div class="recipe">'+art('ui_skills',7+j)+'<b>'+spells[j]+'</b><small>'+s.stock[j]+' lá · '+(j===1?'95 công × 7':'240 công × 12')+'</small>'+
 (j===2&&s.stage<4?'<small>Mở sau ải 4</small>':tab===9?
 btn('spell:'+j,a.spell===j?'Thu hồi':'Xuất chiến',a.spell===j):
 '<small>'+(j===1?'1 giấy':'1 giấy + 1 mực')+'</small>'+btn('craft:'+j,j===1?'Vẽ 10 lá':'Vẽ 15 lá',true))+'</div>'
 if(tab===2||tab===9)content=(tab===2?band('Giấy × '+s.paper+' · Mực × '+s.ink):band(a.spell?'Đang dùng · '+spells[a.spell]:'Chưa chọn phù'))+
 grid([1,2].map(recipe).join(''),2)+(tab===9?
 (a.spell&&!s.stock[a.spell]?'<small>Hết phù · '+(s.auto?'Tự chế khi đủ nguyên liệu':'Cần vẽ thêm phù')+'</small>':'')+btn('auto','Tự chế '+(s.auto?'✓':'Tắt'),s.auto)+btn('threshold','Tung khi có '+s.threshold+' quái')+'<small>Chạm số quái để đổi ngưỡng từ 1 đến 8.</small>'+btn('tab2','Vẽ thêm phù'):btn('tab9','Chọn phù xuất chiến'))
 if(tab===10||tab===13){
 const ready=s.stage===5&&s.xp>=100&&s.rare>=3&&!s.up
 content=stageArt(art('craft',tab===10?0:11,4),tab===10?'Tụ Khí Đan':'Trúc Cơ Đan',tab===10?'Dùng ngay · +10 tu vi':'Luyện Khí → Trúc Cơ','smith')+
 meter('Tu vi',s.xp,100,s.xp+'/100')+
 (tab===10?meter('Linh thảo',s.herb,4,s.herb+'/4')+
 (s.xp>=100?btn('tab13',s.up?'Đã Trúc Cơ':'Đột phá',true):s.stage?btn('pill',s.herb>=4?'Luyện và dùng':'Thiếu '+(4-s.herb)+' linh thảo',true):band('Cần vượt ải 1'))+
 grid(btn('garden',art('hud-dock',7,4)+'Dược viên')+btn('harvest',art('ui_resources',8,8)+'Nhận 1 thảo'),2):
 s.up?band('Đã Trúc Cơ'):meter('Dược liệu',s.rare,3,s.rare+'/3')+meter('Vượt ải',s.stage,5,s.stage+'/5')+
 (ready?btn('rise','Dùng 3 dược liệu · Đột phá',true):btn('tab10','Luyện đan')+btn('close','Tiếp tục lịch luyện')))
 }
 if(tab===8){
 const pages=Math.max(1,Math.ceil(s.bag.length/10))
 page=Math.min(page,pages-1)
 const worn=blades(),inUse=x&&a.ids.includes(x.id),y=worn.find(v=>v.id===compare)||worn[0]
 const carousel=worn.map((v,n)=>`<button class="flying" style="--phase:${-10*n/worn.length}s" data-r="view:${v.id}" aria-label="Phi kiếm ${v.id}">${art('swords',v.k-1,3)}</button>`).join('')
 content='<div class="formation"><div class="adept"></div>'+carousel+'<small>'+(worn.length?'Kéo kiếm xuống túi để tháo':'Kéo kiếm vào trận')+'</small></div>'+
 '<div class="rack">'+(x?line(x)+btn('equip:'+x.id,inUse?'Tháo':'Trang bị',true)+btn('lock:'+x.id,x.lock?'Mở khóa':'Khóa')+btn('scrap:'+x.id,'Phân giải')+
 (!inUse&&y?'<details '+(compare?'open':'')+'><summary>Đổi với kiếm đang dùng</summary>'+grid(worn.map(v=>sword(v,'compare',v===y)).join(''))+line(y)+btn('swap:'+x.id+':'+y.id,'Thay #'+y.id,true)+'</details>':''):'')+
 band('Túi kiếm · '+s.bag.length+'/120')+(x?'<div class="bagScroll">'+grid(s.bag.slice(page*10,page*10+10).map(v=>sword(v,'view',a.ids.includes(v.id)).replace('class="gem','class="gem '+(v.id===x.id?'inspect ':''))).join(''))+(pages>1?btn('page:'+((page+pages-1)%pages),'‹')+' '+(page+1)+' / '+pages+' '+btn('page:'+((page+1)%pages),'›'):'')+'</div>':btn('tab1','Rèn thanh đầu tiên',true))+'</div>'
 }
 if(tab===11)content=band('Khôi lỗi hộ pháp')+grid([4,5].map(j=>'<div class="recipe">'+art(j===4?'tigers':'dolls',j===4?0:18)+'<b>'+pool[j]+'</b><small>'+(j===4?'Cận chiến · Đỡ đòn':'Đánh xa · Hỗ trợ')+'</small>'+(s.pets.includes(j)?btn('use:'+j,a.pet===j?'Thu hồi':'Xuất chiến',a.pet===j):btn('make:'+j,'Chế khôi'))+'</div>').join(''),2)
 if(tab===12)content=stageArt(art('ui_artifacts',4,4),'Lôi ấn','380 sát thương mỗi 5 giây · 2 thần thức','thunder')+(s.relic?btn('relic',a.relic?'Tháo ấn':'Trang bị',true):btn('tab7','Luyện pháp bảo',true))
 if(h===0||h===1){
 const list=h?[4,5]:[0,1,2,3],icon=j=>art(['ui_skills','ui_skills','ui_skills','ui_skills','tigers','dolls'][j],[0,5,7,1,0,18][j])
 const owned=s.owned.includes(i),made=!h||s.pets.includes(i),worn=h?a.pet===i:a.skills.includes(i)
 const desc=['Điều khiển phi kiếm','Cần Ngự kiếm','Hỏa hệ','Hộ thể','Chắn đòn · Giảm 55% sát thương khi đi ải','Hỗ trợ · 92 sát thương mỗi đòn'][i]
 content=stageArt(icon(i),pool[i],desc,h?'puppet':'manual')+
 grid(list.map(j=>slot('target:'+j,icon(j),s.owned.includes(j)?((h?a.pet===j:a.skills.includes(j))?'Đang dùng':'Đã có'):s.parts[j]+'/30',pool[j],i===j)).join(''),list.length)+
 (owned?(!made?meter('Khoáng lục',s.ore[1],8,s.ore[1]+'/8'):'')+
 h&&made?btn('tab11','Quản lý khôi lỗi'):btn('use:'+i,!made?'Chế khôi lỗi':worn?'Thu hồi':h?'Xuất trận':'Vận công',true):
 meter(h?'Bản vẽ':'Tàn quyển',s.parts[i],30,s.parts[i]+'/30')+
 meter('Bảo đảm',s.pity[h],50,(50-s.pity[h])+' lượt')+
 '<small>1% trọn bộ · '+s.tickets+' vé</small>'+btn('pull:1','Tham ngộ',true)+btn('pull:10','×10'))
 }
 if(tab===7)content=stageArt(art('ui_artifacts',4,4),'Lôi ấn','Thiên lôi · 380 sát thương mỗi 5 giây','thunder')+
 (s.relic?band(a.relic?'Đã trang bị':'Tốn 2 thần thức'):meter('Khoáng lam',s.ore[2],8,s.ore[2]+'/8'))+
 (s.relic?btn('tab12','Quản lý pháp bảo'):btn('relic','Luyện ấn',true))
 if(tab===5){
 const m=s.rate?Math.ceil((P.need()-s.qi)/s.rate):0
 content='<h3>Cơ Duyên '+s.level+'　·　'+s.qi+' / '+P.need()+'</h3><progress max="'+P.need()+'" value="'+s.qi+'"></progress><p>'+(m?Math.floor(m/1440)+' ngày '+Math.floor(m/60)%24+' giờ '+m%60+' phút':'Đang ước tính')+'　·　'+s.inc+' nhang</p>'+btn('bow:1','Vái',true)+btn('bow:10','Vái ×10')+btn('rates','Tỷ lệ rơi')+'<div id="odds" hidden>'+grades.map((g,j)=>meter(g,P.rates()[j],100,P.rates()[j].toFixed(1)+'% → '+P.rates(s.level+1)[j].toFixed(1)+'%')).join('')+'</div>'
 }
 if(tab===6)content=s.records.map(r=>'<h3>'+r.dps+' DPS · '+r.name+'</h3>'+Object.entries(r.damage).map(([n,v])=>meter(n,v,Math.max(1,...Object.values(r.damage)))).join('')).join('')||'Thí kiếm 60 giây để ghi nhận kết quả.'
 panel.innerHTML='<header>'+btn('close','×').replace('<button','<button aria-label="Đóng"')+'<b>'+(names[tab]||(tab===7?'Pháp bảo':'Chiến báo'))+'</b>　'+P.cost(a)+' / '+P.cap()+' thần thức</header>'+content
 }
 function reset(){command=-2;pose=-2;pack=0;claw=null;px=123;py=365;startKills=s.kills;mobs=[];shots=[];fx=[];cool={};hp=100;spawn=0;begin=t;spent=0;earned=0}
 function visit(where){
 busy=true;root.hidden=true;tab=-1
 const back=document.createElement('button');back.id='roadBack';back.textContent='‹ Lịch luyện';document.body.append(back)
 back.onclick=bridge.leaveVisit=()=>{
  delete bridge.leaveVisit
  back.remove();busy=false;root.hidden=false;drawPanel();hud();bridge.home()
 }
 bridge.visit(where)
 }
 function boss(){
 if(s.stage===5){tab=6;return}
 if(count()){if(s.kills<count())return note('Chưa đủ số quái');P.clear();reset();note('Đã mở ải '+next());return}
 const a=build(),kit=Armory.build({...bridge.get(),equipmentV1:{items:[],worn:[]}})
 kit.blades=blades().map(x=>({...x,recall:(x.lines[1]||0)/100}));kit.real=kit.blades.length
 kit.thunder=kit.blades.filter(v=>v.k===9).length
 if(a.relic)kit.thunder+=1
 if(a.skills.includes(3))kit.stats.def=20
 const learn=Array(24).fill(0);if(a.skills.includes(0))learn[0]=1
 if(a.skills.includes(1))learn[2]=1
 if(a.skills.includes(2))learn[6]=1
 const f={id:'road',road:true,name:['Sơn Nhạc','','Thiên Độc','','Ma Tôn'][s.stage],level:next(),boss:true,lord:[0,0,2,0,3][s.stage],scale:[.86,0,2.85,0,6.35][s.stage],power:1+s.xp/200,kit,swordCount:kit.real,puppets:a.pet?[a.pet===4?7:6]:[],talismanCount:a.spell?1:0,
 consume:()=>P.spend()?(a.spell===2?3:1):0,strike:x=>power(x,true,false)}
 busy=bridge.fight(f,[kit.real?2:0,a.spell?1:0,a.pet?1:0,0],learn,win=>{
 busy=false;root.hidden=false;cue(win?'victory':'defeat');if(win)P.clear();note(win?'Thắng · Mở phần thưởng mới':'Thất bại · Trở lại lịch luyện');reset();save();hud()})
 root.hidden=busy;if(!busy)note('Đang tải đấu trường')
 }
 function action(cmd){
 const [id,arg,other]=cmd.split(':'),j=+arg,a=build(),x=s.bag.find(v=>v.id===j),h=tab-3
 if(test&&id!=='abort')return note('Kết thúc thí kiếm trước khi đổi cấu hình')
 if(id.startsWith('tab')){tab=+id.slice(3);if(tab===8){page=Math.max(0,Math.floor(s.bag.findIndex(v=>v.id===selected)/10));compare=0}panel.scrollTop=0;return}
 const draft=JSON.parse(JSON.stringify(a))
 switch(id){
 case 'info':detail=j;break
 case 'close':tab=-1;return
 case 'garden':case 'zen':return visit(id)
 case 'boss':return boss()
 case 'preset':s.set=1-s.set;shots=[];return
 case 'abort':test=0;reset();return
 case 'test':reset();test=60;damage={};return
 case 'rates':el('#odds').hidden=!el('#odds').hidden;return
 case 'bow':if(s.inc<j)return note('Thiếu nhang')
 s.inc-=j;P.merit(20*j);bow=t;break
 case 'base':if(j===3&&s.stage<3)return note('Mở ở ải 3');k=j;break
 case 'ore':q=j;break
 case 'make':s.targets[1]=j;tab=4;panel.scrollTop=0;break
 case 'page':page=j;break
 case 'view':page=Math.max(0,Math.floor(s.bag.indexOf(x)/10));panel.scrollTop=0;selected=j;tab=8;break
 case 'compare':compare=j;break
 case 'forge':{if(s.ore[q]<(k===1?6:12))return note('Thiếu '+((k===1?6:12)-s.ore[q])+' khoáng '+grades[q]);const v=P.forge(q,k);if(!v)return note('Thiếu khoáng hoặc túi đầy');selected=v.id;flash=t;note('Rèn thành công · #'+v.id);break}
 case 'lock':x.lock=!x.lock;break
 case 'scrap':if(!x)return;if(x.lock||s.sets.some(b=>b.ids.includes(j)))return note('Kiếm đã khóa hoặc đang dùng')
 s.ore[x.q]+=x.k===3?4:2;s.bag.splice(s.bag.indexOf(x),1);cue('break');break
 case 'swap':if(!x||!a.ids.includes(+other)||a.ids.includes(j))return;a.ids[a.ids.indexOf(+other)]=j;break
 case 'equip':if(!x)return;a.ids=a.ids.includes(j)?a.ids.filter(v=>v!==j):a.ids.concat(j);break
 case 'relic':if(!s.relic){if(s.ore[2]<8)return note('Thiếu khoáng lam');s.ore[2]-=8;s.relic=true;flash=t;break}a.relic=!a.relic;break
 case 'harvest':{
 const stock=bridge.get().herbs
 const i=stock.findIndex(n=>n>0)
 if(i<0)return note('Chưa có linh thảo thu hoạch')
 stock[i]--;s.herb++;cue('pickup');bridge.save();break}
 case 'craft':if(!P.craft(j))return note('Thiếu nguyên liệu hoặc chưa qua ải 4');flash=t;break
 case 'spell':if(j===2&&s.stage<4)return note('Mở ở ải 4');a.spell=a.spell===j?0:j;break
 case 'auto':s.auto=!s.auto;break
 case 'threshold':s.threshold=s.threshold%8+1;break
 case 'pill':if(!s.stage||s.herb<4||s.xp>=100)return note('Cần 4 thảo và tu vi chưa đầy');s.herb-=4;s.xp=Math.min(100,s.xp+10);note('Đã dùng Tụ Khí Đan · Tu vi '+s.xp+'/100');flash=t;break
 case 'rise':if(s.stage!==5||s.xp<100||s.rare<3||s.up)return note('Cần qua ải 5, đủ tu vi và 3 dược liệu')
 s.rare-=3;tab=-1;s.up=true;bridge.get().lv=Math.max(14,bridge.get().lv||0);bridge.save?.();flash=t;note('Đột phá Trúc Cơ · +5 thần thức');break
 case 'target':s.targets[h]=j;break
 case 'pull':{let results=[];for(let n=0;n<j;n++){const r=P.roll(h);if(!r)break;results.push(r)}
 if(results.length)flash=t;note(results.length?results.length+' lượt · '+results.pop():'Hết vé hoặc đã sở hữu');break}
 case 'use':if(h){
 if(tab===11&&!s.pets.includes(j))return
 if(!s.pets.includes(j)){if(s.ore[1]<8)return note('Thiếu khoáng lục');s.ore[1]-=8;s.pets.push(j);flash=t;break}
 a.pet=a.pet===j?0:j
 }else{if(j===1&&!s.owned.includes(0))return note('Cần học Ngự kiếm');a.skills=a.skills.includes(j)?a.skills.filter(v=>v!==j):a.skills.concat(j)}break
 }
 if(P.cost(a)>P.cap()){note('Thiếu '+(P.cost(a)-P.cap())+' thần thức');s.sets[s.set]=draft}
 else if(['equip','swap','relic','spell','use','lock'].includes(id)&&flash!==t)cue('equip')
 }
 let drag=null,skipClick=false
 function dropSword(id,fromOrbit,toOrbit){
  if(tab!==8||fromOrbit===toOrbit||!s.bag.some(v=>v.id===id)||build().ids.includes(id)!==fromOrbit)return
  selected=id
  action('equip:'+id)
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
   root.classList.add('movingSword')
  }
  drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'
  const target=document.elementFromPoint(e.clientX,e.clientY)
  root.classList.toggle('overRing',!!target?.closest('.formation'))
 }
 function endDrag(e){
  if(!drag||drag.pointer!==e.pointerId)return
  const d=drag;drag=null
  if(!d.ghost)return
  skipClick=true
  d.ghost.remove();root.classList.remove('movingSword','overRing')
  if(e.type!=='pointerup')return
  const dest=document.elementFromPoint(e.clientX,e.clientY)
  if(dest?.closest('.formation,.rack'))dropSword(d.id,d.outside,!!dest.closest('.formation'))
 }
 root.onpointerup=root.onpointercancel=root.onlostpointercapture=endDrag
 root.onclick=e=>{if(skipClick&&e.detail){skipClick=false;return}const button=e.target.closest('[data-r]');if(!button)return
 const cmd=button.dataset.r;action(cmd);save();hud();if(cmd!=='rates')drawPanel()
 if(flash===t){celebrate(cmd.split(':')[0]);flash=-1}
 if(cmd.startsWith('bow')&&bow===t)cue('bell')
 
 }
 function celebrate(kind){
 const scene=document.createElement('aside');scene.className='roadFX '+kind
 const book=kind==='pull',rise=kind==='rise'
 scene.innerHTML='<div></div><em></em>'+(kind==='relic'?art('ui_artifacts',4,4):kind==='use'?art(s.targets[1]===4?'tigers':'dolls',s.targets[1]===4?0:18):art(book?'items':kind==='forge'?'swords':kind==='use'?'dolls':'items',book?1:kind==='forge'?k-1:kind==='use'?0:kind==='craft'?12:7,kind==='forge'?3:6))
 root.append(scene);setTimeout(()=>scene.remove(),1400)
 cue(rise?'rise':({forge:'forge',relic:'forge',pull:'summon',craft:'paper',pill:'brew',use:'assemble'})[kind]||'loot')
 }
 const images={}
 for(const file of ['idle-adept','idle-charms','idle-qi','swords','spirits','demons','dolls','tigers','lords','world_fx','items','battle_fx','shrine','meditate','terrain','ui_skills','retreat.jpg','valley','ui_artifacts','fx_paper']){const img=new Image();img.src='assets/sprites/'+file+(file.includes('.')?'':'.png');images[file]=img}
 function tile(file,n,rows,col,row,x,y,w,angle=0,flip=false){
 const img=images[file];if(!img.naturalWidth||!img.naturalHeight)return
 let u=img.naturalWidth/n,v=img.naturalHeight/rows
 c.save();c.translate(x,y);c.rotate(angle);if(flip)c.scale(-1,1)
 c.drawImage(img,Math.floor(col%n)*u,row*v,u,v,-w/2,-w/2,w,w);c.restore()}
 let startKills=s.kills,mobs=[],shots=[],fx=[],cool={},hp=100,spawn=0,begin=0,spent=0,earned=0,pose=-2,act=1,serial=0
 let pack=0,pace=0,roadTime=0,px=123,py=365,claw=null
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
 let sequence=0,form=0,command=-2
 function direct(){
  if(t-command<.58)return
  command=t;form=sequence++%forms.length
  if(forms[form][1]>30){cue("dash");fx.push({landing:true,start:t})}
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
 return x.power*(1+(z[0]||0)/100)*(1+(z[boss?3:elite?4:9]||0)/100)*(Math.random()*100<(z[2]||0)?1.7:1)}
 function hit(m,amt,label,area=false,charm=0){
 if(m.hp<=0)return
 const n=Math.min(m.hp,Math.round(amt*(1+s.xp/200)))
 m.hp-=n;m.flash=t;cue(label==='Lôi ấn'?'thunder':label==='Khôi lỗi'?'paw':label.startsWith('Kiếm')?'steel':'impact')
 if(test)damage[label]=(damage[label]||0)+n
 fx.push({x:m.x,y:m.y,n,start:t,area,charm,style:form%3})
 if(!m.hp&&!test){cue(m.elite?"boom":"fall");const q=P.kill(m.elite);earned+=m.elite?5:1
 fx.push({...m,q,start:t});if(count()&&s.kills>=count()){P.clear();startKills=0;note('Đã mở ải '+next());save()}}
 }
 function step(dt){
 const a=build(),has=i=>a.skills.includes(i)
 if(test){test-=dt;if(test<=0){
 test=0;s.records.unshift({name:(s.set?'Boss':'Farm')+' · '+level()+' · '+a.ids.map(id=>'#'+id).join(' '),damage,dps:Math.round(Object.values(damage).reduce((u,v)=>u+v,0)/60),build:JSON.parse(JSON.stringify(a))});s.records.length=Math.min(8,s.records.length);reset();tab=6;drawPanel();save();return}
 if(!mobs.length)mobs.push({x:275,y:360,hp:1e9,max:1e9,type:3,elite:true})
 }else if((spawn-=dt)<=0&&mobs.length<30){
 if(!pack)pack=3+s.stage+Math.floor(serial/3)%3
 const interval=[1,.7,.55,.43,.29,.29][s.stage]
 spawn=--pack?interval*.62:interval+Math.min(1.8,interval*.38*(2+s.stage+serial%3))
 const elite=++serial%7===0,max=(elite?3:1)*[48,70,98,130,170,210][s.stage]
 mobs.push({x:383,born:t,y:355+Math.sin(serial*4)*25,hp:max,max,type:elite?3:serial%3,elite})}
 const advancing=!test&&!mobs.some(m=>m.x<267)
 pace+=((advancing?1:0)-pace)*(1-Math.exp(-dt*5))
 roadTime+=pace*dt
 for(const m of mobs)if(!test){
 if(m.x>(a.pet===4?147:100))m.x-=dt*(35+s.stage*4+pace*34+110*Math.max(0,1-(t-m.born)*2))
 else{if(!m.attack)cue("hurt");m.attack=true;hp-=dt*(m.elite?22:10)*(a.pet===4?.45:1)*(has(3)?.8:1)}}
 if(hp<=0){cue('boom');reset();note('Tràn trận · Điều chỉnh phù hoặc khôi lỗi');return}
 hp=Math.min(100,hp+dt*2)
 const visible=mobs.filter(m=>m.x<=326)
 const target=visible.find(m=>m.elite)||visible[0]
 const front=visible[0],tank=a.pet===4
 if(!tank||!claw||(claw.m.hp<=0&&!claw.hit)||t-claw.start>.56)claw=null
 const foe=tank&&(claw?.m||front)
 const dx=(foe?foe.x-39:123)-px,dy=(foe?foe.y:365)-py
 const distance=Math.hypot(dx,dy),move=Math.min(1,dt*(foe?295:165)/Math.max(1,distance))
 px+=dx*move;py+=dy*move
 if(foe&&!claw&&distance<10&&due('pet',.92))claw={m:foe,start:t}
 if(claw&&!claw.hit&&t-claw.start>=.25){
  claw.hit=true
  if(Math.hypot(px-foe.x,py-foe.y)<54)hit(foe,35,'Khôi lỗi')
 }
 function due(id,secs){if(cool[id]>t)return false;cool[id]=t+secs;return true}
 if(target){
 if(due('hand',.83)){direct();cue('cast');shots.push({form,m:mobs[0],start:t,name:'Đòn thường',amt:32})}
 if(a.pet===5&&due('pet',.92)){cue('bowshot');shots.push({m:target,start:t,name:'Khôi lỗi',amt:92,pet:true})}
 for(const [idx,x] of blades().entries())if((cool[x.id]??=t+idx*.12)<=t&&due(x.id,(1.35-(x.lines[1]||0)/100)*(has(1)?.85:1))){
 direct();cue("swing");shots.push({form,m:target,start:t,x,idx,name:'Kiếm #'+x.id,amt:power(x,!!test,target.elite)*(has(0)?1.12:1)})}
 if((a.relic||blades().some(b=>b.k===9))&&due('relic',5)){fx.push({x:target.x,y:target.y,lightning:true,start:t});hit(target,380,'Lôi ấn',true)}
 if(a.spell&&(test||visible.length>=s.threshold)&&due('spell',1.6)&&(test||P.spend())){
 cue("paper");spent++;pose=t;act=a.spell
 fx.push({scroll:true,start:t,spell:act,m:target,targets:visible.slice(0,act===2?12:7),amount:(act===2?240:95)*(has(2)?1.4:1)})
 }
 }
 for(const z of fx)if(z.scroll&&!z.done&&t-z.start>=.46){
  z.done=true;cue('flame')
  for(const m of z.targets)hit(m,z.amount,'Phù lục',true,z.spell)
 }
 shots=shots.filter(v=>{if(!v.fired&&t-v.start>=.31){hit(v.m,v.amt,v.name);v.fired=true}return t-v.start<.68})
 for(const z of fx)if(z.landing&&!z.done&&t-z.start>=.59){cue('land');z.done=true}
 for(const z of fx)if(z.q!==undefined&&!z.picked&&t-z.start>.87){z.picked=true;cue(z.q>=3?"chest":"pickup")}
 mobs=mobs.filter(m=>m.hp>0);fx=fx.filter(f=>t-f.start<1)
 if(!test&&t-begin>=20){s.rate=earned*60/(t-begin);s.kpm=(s.kills-startKills)*60/(t-begin);startKills=s.kills;s.usage=spent*60/(t-begin);if(!spent)s.plain=s.kpm;begin=t;spent=earned=0;save()}
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function paint(){
 const pray=tab===5,a=build(),frame=t*12,scroll=reduced.matches||test?0:roadTime
 const bg=images[pray?'retreat.jpg':'valley']
 c.fillStyle='#e8e8d9';c.fillRect(0,0,360,640)
 if(bg.naturalWidth&&bg.naturalHeight)c.drawImage(bg,-12-Math.sin(scroll*.19)*12,0,384,640)
 if(!pray){
 // Different speeds preserve depth without scrolling the HUD or collision space.
 for(let layer=0;layer<3;layer++){
 const stride=[190,230,263][layer],offset=scroll*[5,13,33][layer]%stride
 c.globalAlpha=[.43,.68,.9][layer]
 for(let i=0;i<4;i++){
 const x=i*stride-offset-10
 if(layer===0)tile('terrain',4,4,1,1,x,218,250)
 if(layer===1){tile('terrain',4,4,0,0,x,272,158);tile('terrain',4,4,3,3,x+70,285,153)}
 if(layer===2)tile('terrain',4,4,0,3,x,494,149)
 }}
 c.globalAlpha=1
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
 for(let i=0;i<14;i++){
 if(reduced.matches)break
 c.fillStyle=i%2?'#48684977':'#f8fff5b0'
 c.beginPath();c.ellipse(380-((i*79+scroll*(12+i*3))%410),128+i*28+13*Math.sin(scroll+i),5,1.5,t+i,0,7);c.fill()}
 const run=pace>.36&&!test
 const age=claw?t-claw.start:0,lunge=claw?Math.sin(age/.56*Math.PI):0
 const shadow=(x,y,w)=>{c.fillStyle='#1f302b30';c.beginPath();c.ellipse(x,y,w,4,0,0,7);c.fill()}
 const groundX=70+(reduced.matches?0:pace*7*Math.sin(roadTime*2)),groundY=356+(reduced.matches?0:pace*5*Math.sin(roadTime*2.7))
 const charmAge=t-pose,signing=charmAge<.56
 const elapsed=t-command,casting=elapsed<.66&&!signing&&command>pose+.48
 const [stance,height,stride]=forms[form]
 const arc=casting&&!reduced.matches?Math.sin(Math.PI*elapsed/.66)**2:0
 const hx=groundX+stride*arc,hy=groundY-([0,4,7].includes(form)?height*.69:0)*arc
 shadow(groundX,groundY+31,20-arc*height*.13);if(a.pet)shadow(px,py+24,17)
 const row=signing?11+act:casting?form:run?15:14
 const fr=signing?Math.min(5,charmAge*6/.51):casting?Math.min(5,elapsed*6/.60):run?roadTime*12:t*5
 if(casting&&!reduced.matches){
  c.save()
  if([0,4,7].includes(form)){
   c.strokeStyle='#367f7277';c.lineWidth=1.4
   for(let j=0;j<2;j++){
    c.globalAlpha=arc*(1-j*.35);c.beginPath()
    c.ellipse(groundX,groundY+30,18+elapsed*55+j*8,5+j*3,0,0,Math.PI*2);c.stroke()
   }
  }
  if(stance!==2){
   c.translate(hx+22,hy-6);c.rotate(elapsed*6)
   c.globalAlpha=Math.sin(Math.PI*elapsed/.66)*.82
   c.strokeStyle=stance===4?'#ae6327':'#196954';c.lineWidth=1.3
   const radius=7+15*Math.sin(Math.PI*elapsed/.66)
   c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke()
   for(let j=0;j<6;j++){c.rotate(Math.PI/3);c.fillStyle=c.strokeStyle;c.fillRect(radius-4,-1,7,2)}
  }
  c.restore()
 }
 tile('idle-adept',6,16,fr,row,hx,hy-2,84)
 if(a.pet)tile(a.pet===4?'tigers':'dolls',6,6,claw?Math.min(5,age*11):frame,a.pet===4?(claw?1:0):(cool.pet-t>.47?4:3),px+lunge*13,py-lunge*8,71,0,!claw&&px>151&&!mobs.length)
 function enemy(m,death=0){
 tile(m.type<2?'spirits':'demons',6,6,death?death*12:frame,m.type%2*3+(death||t-m.flash<.08?2:m.attack?1:0),m.x,m.y,m.elite?92:57,0,true)}
 for(const m of mobs){shadow(m.x,m.y+(m.elite?34:21),m.elite?25:16);enemy(m);c.fillStyle='#7f342b';c.fillRect(m.x-17,m.y-35,34*m.hp/m.max,3)}
 c.fillStyle='#245f51';c.fillRect(hx-24,hy-42,48*hp/100,3)
 function orbit(i,time){
 const r=i*2.4+time*1.65
 return [hx+Math.cos(r)*40,hy-51+Math.sin(r)*12]
 }
 blades().forEach((x,i)=>{
 if(shots.some(v=>v.x===x))return
 const [ox,oy]=orbit(i,t)
 tile('swords',3,3,(x.k-1)%3,Math.floor((x.k-1)/3),ox,oy,49,.45+.23*Math.sin(i+t*2))})
 for(const v of shots){
 const age=t-v.start
 if(!v.x&&v.fired)continue
 const path=d=>{
 const out=d<.31,part=out?d/.31:(d-.31)/.37
 const p=Math.min(1,Math.max(0,part)),u=out?p*p*(1.6-.6*p):1-(1-p)**2
 const [ox,oy]=v.x?orbit(v.idx,v.start+d):[v.pet?px:hx+7,v.pet?py:hy-3]
 if(v.x)return flight(v.form,u,ox,oy,v.m.x,v.m.y,!out,((v.idx+1)%3-1)*Math.min(36,12*v.idx))
 if(!v.pet)return flight(v.form,u,ox,oy,v.m.x,v.m.y,false,0)
 return [ox+(v.m.x-ox)*u,oy+(v.m.y-oy)*u-12*Math.sin(Math.PI*p)]}
 const [x,y]=path(age),[nx,ny]=path(Math.min(.68,age+.008))
 if(!reduced.matches)for(let j=1;j<=7;j++){
 const [ax,ay]=path(Math.max(0,age-.009*j)),[bx,by]=path(Math.max(0,age-.009*(j-1)))
 c.strokeStyle=v.x?['#216856','#425c79','#9b6b2c'][v.form%3]:'#b47638';c.globalAlpha=(8-j)*.09;c.lineWidth=4-j*.45
 c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke()}
 c.globalAlpha=1
 if(v.x){
 const facing=Math.atan2(ny-y,nx-x)+Math.PI/2
 const rest=.45+.23*Math.sin(v.idx+t*2)
 const blend=Math.min(1,age/.05,(.68-age)/.11)
 const angle=rest+Math.atan2(Math.sin(facing-rest),Math.cos(facing-rest))*blend
 tile('swords',3,3,(v.x.k-1)%3,Math.floor((v.x.k-1)/3),x,y,49+6*blend,angle)
 }
 else if(v.pet)tile('battle_fx',8,4,age*23,2,x,y,46)
 else tile('idle-qi',6,6,age*6/.31,v.form%3,x,y,54,Math.atan2(ny-y,nx-x))}
 for(const z of fx){
 const f=t-z.start;c.globalAlpha=Math.max(0,1-f*f)
 if(z.landing){c.globalAlpha=1;continue}
 if(z.scroll){
 const base=z.spell===2?3:0
 if(f>=.16&&f<.33)tile('idle-charms',6,6,(f-.16)*6/.17,base,hx+28,hy-16,54)
 if(f>=.26&&f<.46){
  const u=(f-.26)/.20
  tile('idle-charms',6,6,u*6,base+1,(hx+28)*(1-u)+z.m.x*u,(hy-16)*(1-u)+z.m.y*u-29*Math.sin(Math.PI*u),78)
 }
 }else if(z.lightning){
 if(f>.46){c.globalAlpha=1;continue}
 c.strokeStyle='#286256';c.lineWidth=4;c.beginPath();c.moveTo(z.x,150)
 for(let i=1;i<=16;i++)c.lineTo(z.x+Math.sin(i*34+f*12)*14,150+i*(z.y-150)/16);c.stroke();c.strokeStyle='#fff6b8';c.lineWidth=1.5;c.stroke()
 }else if(z.q!==undefined){
 if(f<.46)enemy(z,f)
 const u=Math.max(0,(f-.46)/.54)**2,x=z.x*(1-u)+30*u,y=(z.y+32-48*Math.sin(Math.min(1,f/.46)*Math.PI))*(1-u)+588*u
 c.fillStyle=colors[z.q];c.beginPath();c.arc(x,y,12,0,7);c.fill();tile('terrain',4,4,1,3,x,y,20)
 }else{if(z.charm&&f<.58)tile('idle-charms',6,6,f*6/.58,z.charm===2?5:2,z.x,z.y,104)
 else if(!z.charm&&f<.36)tile('idle-qi',6,6,f*6/.36,3+z.style,z.x,z.y,z.area?96:64)
 c.font='bold 15px Georgia';c.lineWidth=3;c.strokeStyle='#fff9ea';c.strokeText(z.n,z.x-10,z.y-28-42*f);c.fillStyle='#8a3223';c.fillText(z.n,z.x-10,z.y-28-42*f)}
 c.globalAlpha=1}
 }
 let last=0,refresh=0
 function loop(now){
 requestAnimationFrame(loop)
 if(document.hidden||busy){last=now;return}
 if(now-last<(reduced.matches?33:15))return
 const dt=Math.min(.1,(now-last)/1000);last=now;t+=dt
 step(dt)
 paint()
 if(t>refresh){refresh=t+.75;hud()
 if([2,3,4,7,9,10,13].includes(tab)&&stockKey!==inventoryKey()&&!panel.matches?.(':active')&& !panel.querySelector(':focus-visible'))drawPanel()
 if(tab===0||tab===1){
 const counts=[s.paper,s.ink,s.herb,s.rare,s.tickets,...s.ore]
 panel.querySelectorAll('.gem').forEach(node=>{
 const [kind,id]=node.dataset.r.split(':')
 if(kind!=='info'&&kind!=='ore')return
 const v=counts[+id+(kind==='ore'?5:0)],badge=node.querySelector('em')
 if(badge.textContent!==String(v)){
 badge.textContent=v
 node.setAttribute('aria-label',node.title+' '+v)
 if(kind==='info'&&detail===+id)el('.matDetail').textContent=node.title+' × '+v
 }
 })
 }
 if(tab===5){
 const bar=el('article progress'),m=s.rate?Math.ceil((P.need()-s.qi)/s.rate):0
 if(bar){bar.max=P.need();bar.value=s.qi
 el('article h3').textContent='Cơ Duyên '+s.level+' · '+s.qi+' / '+P.need()
 el('article p').textContent=(m?Math.floor(m/1440)+' ngày '+Math.floor(m/60)%24+' giờ '+m%60+' phút':'Đang ước tính')+' · '+s.inc+' nhang'}
 }}
 if(t>msg)el('output').textContent=''
 }
 function resume(){const n=P.offline(Date.now());startKills=s.kills;begin=t;spent=earned=0;if(n)note('Lịch luyện offline · '+n+' quái');save();hud()}
 document.addEventListener('visibilitychange',()=>document.hidden?save():resume())
 window.addEventListener('pagehide',()=>{if(!document.hidden)save()});resume();requestAnimationFrame(loop)
})
