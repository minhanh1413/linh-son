(()=>{

const $=id=>document.getElementById(id),ctx=$('game').getContext('2d'),sheet=document.createElement('canvas'),g=sheet.getContext('2d'),PI=Math.PI,{cos,sin,hypot,atan2,random,min,max,floor}=Math;
sheet.width=2048;sheet.height=128*22;
const spritePaths=["assets/sprites/hero.png","assets/sprites/shrine.png",...["spirits","demons","dolls","tigers","magic","arrow","azure","jade"].map(n=>"assets/sprites/"+n+".png"),"assets/sprites/icon-12.png","assets/sprites/seals.png",...["spirits2","beasts","lords","ink","vandu","swords","relics","relic-fx",...Array.from({length:11},(_,i)=>"relic-"+String(i+1).padStart(2,"0")),"relic-12","relic-13","relic-14"].map(n=>"assets/sprites/"+n+".png")]
const loader=window.LinhLoad
const pics=spritePaths.map(src=>{if(loader)return loader.image(src);const img=new Image();img.src=src;return img}),icons=[];
function bake(){
g.drawImage(pics[1],0,0,128,128,0,2688,128,128);
for(let i=9;i<=12;i++)icons.push('assets/sprites/icon-'+i+'.png');
for(let row of [16,17,18])for(let i=0;i<16;i++){
 let t=i/16;g.save();g.translate(i*128+64,row*128+64);
 if(row===18){
  g.drawImage(pics[7],-55,-55,110,110);
 }else{
  g.globalAlpha=1-t;g.lineWidth=3;
  for(let j=0;j<8;j++){
   const a=j*PI/4+t*.3,r=8+43*t;
   g.strokeStyle=j%2?'#fcfff4':'#242733';
   g.beginPath();g.moveTo(r*cos(a),r*sin(a));g.lineTo((r+11)*cos(a),(r+11)*sin(a));g.stroke()
  }
 }
 g.restore()
}
$('save').onclick=()=>{$('save').href=pics[gear(7)?16:gear(5)||max(...S.l)>=4?8:0].src}
}

const names=['Kiếm tu','Phù lục','Khôi lỗi','Luyện thể'],tiers=['Chưa học','Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần'],colors=['#aaa','#ffffff','#72e485','#61c1ff','#d897ff','#ffa23d'],moves=[
['','Chém gần theo vòng cung','Thanh Trúc Phong Vân Kiếm · 1 thanh','Kiếm Ảnh · 4 kiếm','Kiếm trận · 8 kiếm','Vạn kiếm · 12 kiếm'],
['','Phù nổ đơn','Song phù · 2 vụ nổ','Nổ rộng và thiêu đốt','Tạo vùng lửa 3 giây','Tam phù · biển lửa 5 giây'],
['','Thằn lằn lao cắn · chắn quái','Hình nhân kéo cung bắn tên','Hổ nhân vồ diện rộng','Song hổ giáp công','Hổ vương và hai cung thủ'],['','Chấn kình · thêm 24 HP','Cường thể · thêm 24 HP','Kình lực làm chậm','Mở rộng chấn kình','Hồi máu mỗi lần xuất chiêu']];
let S,backup,rate=1,paused=false,lab=false,clock=0;
function fresh(){return {...defaults(),timers:{},soulTrail:[],autoSeal:true,charge:false,ward:0,dead:[],blades:[],hero:{x:270,y:365},act:0,at:-3,hp:300,w:0,k:0,t:0,l:[0,0,0,0],learn:Array(24).fill(0),money:16,qi:0,rest:0,life:200,pill:1,pot:0,loot:[],birds:[],shield:true,great:true,note:'Hạ quái để nhặt linh thạch.',m:[],p:[],fx:[],pets:[],fires:[],cd:[0,0],spawn:0,left:0,mode:'choose',face:1,attack:-1,bonus:1}}
const home={x:270,y:670},dist=(a,b)=>hypot(a.x-b.x,a.y-b.y),near=(a)=>S.m.filter(e=>e.h>0).sort((b,c)=>dist(a,b)-dist(a,c));
function mob(a,r,b=false,type=0){let h=(16+S.w*4+S.w*S.w*(.95+S.w*.065))*(1+max(0,S.w-10)*.02)*(b?6.1:type==1?1.4:type==2?.74:1);h*=S.level===2?1.32:S.level===1?.75:1;
 h*=1+max(0,min(20,S.w)-7)*.061;
 if(type===11&&!b)h*=1.38;
 if(b)h*=1.28;
 if(S.field)h*=S.field.scale;
 const lord=b&&S.field?S.field.lord:b?max(0,floor(S.w/5)-1)%4:0;
 S.m.push({lord,skill:1,anim:0,x:55+random()*430,y:S.mode=="choose"?80+random()*205:lab?random()*235:-12,h,max:h,type:b?3:type,b,r:b?38:18,cd:.2,v:((b?38:type==2?65:34)+min(35,S.w)*3.2+17)*(S.map?.86:1)*(type===4?.72:1),seed:random()*6,burn:0,tick:0,flash:0})}
function start(resuming=false){
 while(S.offers.length)autoPick();
 S.leech=9;S.timers={1:3,7:5,3:2,4:3,6:2};S.banner=0;S.spark=false;S.soulTrail=[];S.zones=[];S.darts=[];S.beast=[];S.baseKills=0;
 syncBuild();S.charge=true;S.ward=0;S.blockUntil=0;S.rest=0;S.w++;if(S.field?.road)S.w=5;S.duel=!lab&&(!!S.field?.boss||S.w%5===0);S.mode='play';S.left=min(128,8+S.w*3);if(S.field?.road)S.left=1;S.spawn=0;if(!resuming)S.hp=min(300,S.hp+(S.w>1&&S.w%5===1?50:18));S.pets=[];S.p=[];S.fx=[];S.fires=[];S.m=[];S.cd=[.55,.25];S.attack=-1;S.hero={x:270,y:510};S.at=-3;S.pending=0;S.run=false;S.act=5;S.at=(S.field?S.field.puppets?.length:S.l[2])?0:-3;
S.dead=[];S.blasts=[];S.loot=[];S.birds=[];S.giant=null;
 S.mirror=relic(2)?25:0;S.stepTo=null;S.nextForm=5.3+random()*1.1;S.formIndex=0;S.lastMerge=false;S.normal=0;S.rounds=0;S.casts=0;S.nextGreat=0;S.bird=.9;S.pulse=.6;S.immune=0;S.saved=false;
 if(!resuming)heal(22);S.hero.h=1;S.flash=0;
S.clear=0;S.cast=null;S.volley=0;S.t=0;
S.blades=makeBlades();makePets();ui();checkpoint()
 if(S.field?.kit?.extra){if(relic(1))flashRelic(1);if(relic(9))flashRelic(9,{x:S.hero.x+38,y:S.hero.y})}}
function makeBlades(){
 // Field inventory is independent of techniques. The legacy tower uses its own tiers.
 const count=S.field ? (S.field.swordCount ?? 0) : [0,0,1,4,8,12][S.l[0]]+(fate(0)&&S.l[0]>=2?2:0)
 const blades=Array.from({length:count},(_,i)=>({...S.field?.kit?.blades[i],i,phase:'orbit',angle:0,trail:[]}));
S.blades=blades;blades.forEach(b=>Object.assign(b,slot(b)));return blades}
function makePets(){
 const l=S.l[2]
 const roster=S.field ? (S.field.puppets||[]) : l===5?[8,6,6]:l===4?[7,7]:l?[l+4]:[]
 for(let i=0;i<roster.length;i++){
 const kind=roster[i],x=S.field?540*(i+1)/(roster.length+1):l===5?[270,150,390][i]:l===4?185+i*170:270,y=kind===6?550:422;
 const hp=(S.field?.petScale||1)*(({5:120,6:95,7:205,8:365})[kind]+12*S.w+55*rank(12));
 S.pets.push({x,y,kind,baseX:x,baseY:y,max:hp,h:hp,cd:.38,seed:i,flash:0,spawn:.5});
 fx({x,y:y+20},30,99,.5);
}
}

let practiceBranch,practiceTier;
function restart(){
 if(lab)test(practiceBranch,practiceTier);
 else {if(['play','rest'].includes(S.mode)&&typeof confirm==='function'&&!confirm('Rời trận và xóa bản lưu?'))return;
 meta.save=null;LS.persist();reset()}
}
function reset(){
 drawer='';$('drawer').hidden=$('veil').hidden=$('message').hidden=true;tab=0;lab=false;replaceIndex=-1;S=fresh();paused=false;backup=null;for(let i=0;i<14;i++)mob(i*2.4,115+i%4*41,false,i%3);ui()}
// Every discipline has two distinct progression costs: qi for breakthroughs, stones for techniques.
const arts=[
 ['Kiếm ý',1,10,n=>'Tăng '+12*n+'% sát thương của kiếm và đòn chém.'],
 ['Kiếm thuẫn',2,22,n=>'Cần ít nhất 2 phi kiếm đang đeo. Dành nửa số kiếm, tối thiểu 2 thanh. Giảm '+(20+8*n)+'% sát thương và chém kẻ áp sát.'],
 ['Truy phong',1,14,n=>'Giảm '+7*n+'% hồi chém và tích lực. Kiếm bay nhanh hơn '+12*n+'%.'],
 ['Đại kiếm thuật',3,40,n=>'Hợp 4 kiếm rảnh trong một lượt, gây '+(250+85*n)+' sát thương lan. Hồi 6 giây.'],
 ['Hồi phong',4,55,n=>'Kiếm bay về xuyên mục tiêu, gây '+22*n+' sát thương mỗi thanh.'],
 ['Vạn kiếm quy tông',5,95,n=>'Mỗi 3 lượt phóng, kiếm khí đánh toàn sân 240 sát thương.'],
 ['Hỏa phù',1,10,n=>'Đổi phù thành đạn lửa, thêm '+10*n+' sát thương và đốt.'],
 ['Dẫn hỏa',1,14,n=>'Tăng bán kính nổ '+12*n+'% và kéo dài cháy '+n+' giây.'],
 ['Liên phù',2,24,n=>'Mỗi 3 lần niệm, bắn thêm tối đa '+n+' phù trong số đang có.'],
 ['Hỏa điểu',3,38,n=>'Gọi chim lửa xuyên hàng quái mỗi '+(6-n)+' giây.'],
 ['Bạo viêm',4,54,n=>'Đánh trúng quái đang cháy gây thêm '+45*n+' sát thương.'],
 ['Niết bàn',5,95,n=>'Quái đang cháy khi chết tạo thêm một vùng lửa 2 giây.'],
 ['Thiết giáp',1,10,n=>'Mỗi khôi lỗi thêm '+55*n+' HP tối đa.'],
 ['Tự sửa chữa',2,18,n=>'Mỗi khôi lỗi còn sống hồi '+6*n+' HP mỗi giây.'],
 ['Cường kích',1,14,n=>'Tăng '+15*n+'% sát thương đòn đánh khôi lỗi.'],
 ['Bạo liệt',3,37,n=>'Khôi lỗi tử trận phát nổ, gây '+135*n+' sát thương lan.'],
 ['Tái tạo',4,52,n=>'Rút thời gian hồi sinh xuống '+(5-1.5*n)+' giây.'],
 ['Hộ chủ',5,90,n=>'Khôi lỗi còn sống nhận thay 45% sát thương của Hàn Lập.'],
 ['Cường thân',1,10,n=>'Thêm '+50*n+' HP tối đa, hồi ngay 50 HP khi nâng.'],
 ['Hồi xuân',2,20,n=>'Hồi '+3*n+' HP mỗi giây.'],
 ['Phản chấn',1,14,n=>'Kẻ đánh trúng Hàn Lập chịu '+40*n+' sát thương.'],
 ['Hấp tinh',3,36,n=>'Hạ một quái hồi '+2*n+' HP.'],
 ['Kim cang',4,55,n=>'Khi dưới 35% HP, giảm '+25*n+'% sát thương.'],
 ['Cải tử hoàn sinh',5,95,n=>'Một lần mỗi đợt, sống lại với 60% HP khi nhận đòn chí tử.']
];
const rank=i=>S.learn[i],limit=i=>{const l=S.l[floor(i/6)],r=arts[i][1];return l<r?0:min(6-r,l-r+2)},
price=i=>Math.ceil((arts[i][2]+rank(i)*13+rank(i)**2*3)*(fate(1)?.7:1)),lifeMax=()=>floor((200+(S.field?0:24*S.l[3])+50*rank(18)+(S.field?.kit?.stats.hp||0))*(fate(2)?.7:1)*(gear(7)?.85:1));
const icon=i=>'assets/frames/jade/06-0'+(i+1)+'.png';
let tab=0,signature='',panelTick=0;
function choose(i){
 if(!Number.isInteger(i)||S.mode!=='choose'||i<0||i>3||S.l[i]>=5||S.w!==0)return;
 if(meta.save&&typeof confirm==='function'&&!confirm('Bỏ trận đã lưu để bắt đầu lại?'))return;
 S.map=meta.map;S.level=meta.level;S.endless=meta.endless;S.gear=meta.gear.slice();
 openPane('');S.l[i]++;tab=i;if(i===3)heal(24);syncBuild();
 S.note='Mở '+arts.slice(i*6,i*6+6).filter(a=>a[1]===S.l[i]).map(a=>a[0]).join(', ');start()
}
function heroNumber(kind,n){
 if(!window.LinhDesign||!S.hero||!S.fx||n<1)return
 S.fx.push({numberOnly:kind,x:S.hero.x+(kind==='block'?30:-22),y:S.hero.y-36,t:0,d:.65,label:(kind==='heal'?'+':'')+Math.round(n)})
}
function heal(n){
 if(S.life<=0)return
 const before=S.life
 S.life=min(lifeMax(),S.life+n)
 if(n>=1)heroNumber('heal',S.life-before)
}
function buy(i){
 if(!arts[i]||rank(i)>=limit(i)||S.money<price(i)||['lost','won'].includes(S.mode))return;
 S.money-=price(i);S.learn[i]++;sound("buy");syncBuild();
 if(i===18)heal(50);
 if(i===12)for(const p of S.pets){p.max+=55;if(p.h>0)p.h+=55}
 S.note=arts[i][0]+' · cấp '+rank(i);
 if(S.mode==='rest')checkpoint();
 side(true)
}
function use(type){
 if(!S||S.mode==='won'||S.mode==='lost')return;
 if(type==='pill'&&S.pill&&S.life<lifeMax()){S.pill--;heal(80);fx(S.hero,45,105,.65)}
 if(type==='pot'&&!S.duel&&S.pot&&S.hp<300){S.pot--;S.hp=min(300,S.hp+65);fx(home,45,119,.65)}
 if(S.mode==='rest')checkpoint();
 side(true)
}
function drop(m){
 let r=random();
 const killed=++S.baseKills,total=min(128,8+S.w*3);
 const flow=(1+(fate(3)?.25:0)+.05*power(0))*(fate(7)?.7:1);
 const raw=lab?0:(floor(killed*50/total)-floor((killed-1)*50/total))*flow+S.fraction;
 const qi=floor(raw+1e-7);S.fraction=max(0,raw-qi);
 S.loot.push({x:m.x,y:m.y,qi,showQi:!lab&&floor(killed*5/total)>floor((killed-1)*5/total),age:0,kind:m.b?2:0,value:m.b?42:(m.type===2?2:1)});
 if(!m.b&&r<.08)S.loot.push({x:m.x+20,y:m.y,age:0,kind:r<.05?1:3,value:0});
}
function collect(d){
 const node=$(d.kind===1?'pill':d.kind===3?'pot':'wallet');
 node.className='spark'+(S.k%2);

 sound("loot");S.money+=d.value*(fate(7)?2:1);S.qi+=d.qi||0;
 if(d.kind===1||d.kind===2)S.pill++;
 if(d.kind===3||d.kind===2)S.pot++;
 refine();if(d.kind!==0)S.note=['','Nhặt Hồi huyết đan','Rương · 42 đá, 1 đan, 1 bình','Nhặt Linh dịch'][d.kind]
}
let drawer='',selected=-1,toastTime=0;
const gates=[1,3,7,12,17];
const nextWave=()=>S.w+(S.mode==='rest'?1:0);
const branchIcon=j=>j===3?icon(5):icons[j];
const artFrames=['hero/03-08','jade/06-05','jade/01-03','jade/02-03','magic/05-04','jade/03-04',
 'jade/05-04','magic/04-04','magic/02-03','jade/04-01','magic/03-04','magic/06-04',
 'jade/06-05','dolls/01-03','dolls/05-03','jade/03-03','tigers/02-05','tigers/04-01',
 'jade/06-06','jade/06-02','jade/03-04','jade/06-01','jade/06-05','azure/06-05'];
function toast(msg){$('message').textContent=msg;$('message').hidden=lab;toastTime=2.1}
function openPane(type,j=tab){
 if(!S||viewing)return;
 drawer=type;tab=j;selected=-1;
 $('veil').hidden=$('drawer').hidden=!type;
 for(const name of ['shop','lab','settings','build','hall'])$(name).hidden=type!==name;
 $('caption').textContent=type==='shop'?'Tàng Kinh Các':type==='lab'?'Thử chiêu':type==='build'?'Tu luyện':type==='hall'?'Động phủ':'Linh Sơn';
 if(type==='build')ledger();if(type==='hall')hall();settings();
 side(true)
}
function canLearn(i){return rank(i)<limit(i)&&S.money>=price(i)}
function mayAdvance(j){
 const n=S.l[j];
 return !lab&&S.qi>=100&&n<5&&nextWave()>=gates[n]&&['play','rest'].includes(S.mode)
}
function advanceBranch(){
 const j=tab;if(!mayAdvance(j))return;
 const s=S;s.qi-=100;s.l[j]++;syncBuild();sound("rise");
 if(j===0){
  s.pending=0;s.giant=null;s.volley=0;s.blades=makeBlades();
  if(s.l[j]>1){s.hero.x=270;s.hero.y=510}
 }
 if(j===2){s.pets=[];makePets()}
 if(j===3)heal(24);
 fx(s.hero,44,158,.75);if(S.mode==='rest')checkpoint();
 selected=-1;side(true)
}
function side(force=false){
 if(!S)return;sealHud();hud();
 const s=S;
 $('health').textContent=Math.ceil(s.life)+' / '+lifeMax();
 $('healthbar').max=lifeMax();$('healthbar').value=s.life;
 $('statue').textContent=s.hp+' / 300';$('statuebar').value=s.hp;
 if(typeof document.body==='undefined'||drawer||s.mode!=='play'||s.displayMoney==null)s.displayMoney=s.money;
 $('coins').textContent=s.displayMoney;$('pills').textContent=s.pill;$('pots').textContent=s.pot;
 $('pill').disabled=!s.pill||s.life>=lifeMax()||['won','lost'].includes(s.mode);
 $('pot').disabled=!s.pot||s.hp>=300||['won','lost'].includes(s.mode);
 $('energy').textContent=lab?'Tập':s.qi>=100?s.qi+' ↑':s.qi+' / 100';
 $('qi').className=s.qi>=100?'ready':'';
 $('fill').style.width=min(100,s.qi)+'%';
 $('aura').textContent=tiers[max(...s.l)];
 $('summary').textContent=drawer==='shop'?s.money+' thạch · '+s.qi+' khí':'';
 const key=[tab,selected,drawer,s.l.join(),s.learn.join(),s.mode,s.w,s.shield,s.great,...arts.map((a,i)=>+canLearn(i)),floor(s.qi/100)].join('/');
 if(!force&&key===signature)return;signature=key;
 $('identity').textContent=gear(7)?'Vân Du':'Hàn Lập';
 $('portrait').src=gear(7)?'assets/sprites/avatar.png':gear(5)||max(...s.l)>=4?'assets/frames/azure/01-01.png':'assets/frames/hero/01-01.png';
 $('bar').replaceChildren();$('branches').replaceChildren();
 for(let j=0;j<4;j++){
  const alert=arts.some((_,i)=>floor(i/6)===j&&canLearn(i));
  for(const zone of ['bar','branches']){
   const b=document.createElement('button');b.className=(zone==='branches'&&j===tab?'picked ':'')+(alert?'alert':'');
   b.title=names[j]+' · '+tiers[s.l[j]];
   b.style.setProperty('--tier',colors[s.l[j]]);
   b.innerHTML=(window.LinhDesign?.icon('branch',j,0,'branchArt')||'<img alt="'+names[j]+'" src="'+branchIcon(j)+'">')+'<small>'+(s.l[j]?'◆'.repeat(s.l[j]):'◇')+'</small>';
   b.onclick=()=>openPane('shop',j);$(zone).append(b)
  }
 }
 if(drawer!=='shop')return;
 $('caption').textContent=names[tab]+' · '+tiers[s.l[tab]];
 if(selected<0){
  let first=arts.findIndex((a,i)=>floor(i/6)===tab&&canLearn(i));selected=first<0?tab*6:first;signature=''
 }
 $('skills').replaceChildren();
 for(let i=tab*6;i<tab*6+6;i++){
  const [name,req]=arts[i],n=rank(i),cap=limit(i),b=document.createElement('button');
  b.className=(cap?'':'locked ')+(i===selected?'selected':'');
  const info=!cap?tiers[req]:n===cap?(n===6-req?'MAX':n+'/'+cap):'<img class="gem" alt="Đá" src="assets/frames/jade/06-01.png">'+price(i);
  b.title=name+' · '+tiers[req];
  b.style.setProperty('--rim',colors[req]);b.style.setProperty('--grade',(req-1)*25+'%');
  b.innerHTML=glyph(i)+(cap?'':glyph(35,'lock'))+(canLearn(i)?'<em>↑</em>':'')+'<span>'+name+'</span><small>'+info+'</small>'+(n?'<b class="lv">'+n+'</b>':'');
  b.onclick=()=>{selected=i;side(true)};$('skills').append(b)
 }
 const i=selected,[name,req,,desc]=arts[i],n=rank(i),cap=limit(i),l=s.l[tab];
 $('description').textContent=(cap?'Cấp '+n+'/'+cap:'Mở ở '+tiers[req])+' · '+(n&&n<cap?'Cấp tới — ':'')+desc(cap&&n<cap?n+1:max(n,1));
 $('buy').disabled=!canLearn(i)||['lost','won'].includes(s.mode);
 $('buy').textContent=!cap?'Chưa mở':n>=cap?(n===6-req?'Tối đa':'Cần '+tiers[l+1]):s.money<price(i)?'Thiếu '+(price(i)-s.money)+' đá':(n?'Nâng':'Học')+' · '+price(i)+' đá';
 $('switchShield').hidden=tab!==0||!rank(1);$('switchGreat').hidden=tab!==0||!rank(3);
 $('switchShield').textContent='Thuẫn · '+(s.shield?'Bật':'Tắt');
 $('switchGreat').textContent='Đại kiếm · '+(s.great?'Bật':'Tắt');
 $('nextMove').textContent=lab||!s.w||l>=5?'':tiers[l+1]+' · '+moves[tab][l+1];
 const btn=$('advance');btn.hidden=lab;btn.disabled=!mayAdvance(tab);btn.className=btn.disabled?'':'ready';
 btn.textContent=!s.w?'Chọn hệ trên sân để bắt đầu':l>=5?'Đã đạt Hóa Thần':nextWave()<gates[l]?tiers[l+1]+' · từ đợt '+gates[l]+' · 100 khí':(l?'Đột phá ':'Mở '+names[tab]+' · ')+tiers[l+1]+' · 100 khí';
}
$('advance').onclick=advanceBranch;
$('buy').onclick=()=>buy(selected);
$('menu').onclick=()=>openPane('settings');
$('close').onclick=$('veil').onclick=()=>openPane('');
$('wallet').onclick=()=>openPane('shop');
$('qi').onclick=()=>{const j=S.l.findIndex((_,i)=>mayAdvance(i));openPane('shop',mayAdvance(tab)||j<0?tab:j)};
$('labOptions').onclick=()=>openPane('lab');

$('pill').onclick=()=>use('pill');$('pot').onclick=()=>use('pot');
$('switchShield').onclick=()=>{S.shield=!S.shield;side(true)};
$('switchGreat').onclick=()=>{S.great=!S.great;side(true)};
function extras(dt,targets){
 const s=S,h=s.hero,b=s.l[3];
 s.loot=s.loot.filter(d=>{d.age+=dt;if(d.age<.6)return true;collect(d);return false});
 heal(dt*3*rank(19));
 if(!s.field&&b&&targets.length&&(s.pulse-=dt)<=0){
  const focus=targets[0];s.pulse=max(.68,1.08-b*.08);
  if(s.t-s.at>.42){s.at=s.t;s.act=5}
  fx(focus,33,124+b*22,.34);
  for(const e of targets)if(dist(e,focus)<65+b*12){deal(e,30+b*22,3);if(b>=3)e.slow=s.t+1.2}
  if(b===5)heal(9)
 }
 if((!s.field||s.field.talismanCount)&&rank(9)&&targets.length&&(s.bird-=dt)<=0){
  s.bird=6-rank(9);s.birds.push({x:h.x,y:h.y,dx:clamp((targets[0].x-h.x)/max(1,h.y-targets[0].y),-.55,.55),seen:new Set()})
 }
 s.birds=s.birds.filter(p=>{
  p.x+=p.dx*dt*410;p.y-=dt*410;
  for(const e of targets)if(!p.seen.has(e)&&dist(e,p)<86){
   p.seen.add(e);e.burn=3;deal(e,95+45*rank(9),1)
  }
  return p.y>-50
 })
}
function relic(id){return S.field?.kit?.effects[id]}
function flashRelic(id,at=S.hero){
 if(stillFX()||S.fx.some(z=>z.relic===id))return
 S.fx.push({x:at.x,y:at.y-40,relic:id,t:0,d:.55})
}
function heroDamage(m,damage,boss=m?.b){
 const s=S;
 if(s.life<=0||s.immune>s.t||shielded(s.hero))return;
 if(boss&&s.field?.road&&m?.h<m?.max*.4)damage*=1.15;
 if(s.relicBattle?.intercept(m,damage))return
 if(s.blades.some(b=>b.guard)){
  damage*=1-(.2+.08*rank(1))
  if(skillSheet.naturalWidth&&!stillFX()&&!s.fx.some(z=>z.row===51))fx(s.hero,51,126,.36)
 }
 if(!s.field)damage*=1-.055*s.l[3];
 if(s.life<.35*lifeMax())damage*=1-.25*rank(22);
 const p=s.pets.find(p=>p.h>0);
 if(p&&link(5)){hurt(p,Math.ceil(damage*.2),true);damage*=.8}
 if(p&&rank(17)){
  hurt(p,Math.ceil(damage*.45),true);damage*=.55
  if(skillSheet.naturalWidth&&!stillFX()&&!s.fx.some(z=>z.row===52)){
   fx(s.hero,52,100,.42);s.fx[s.fx.length-1].ally=p
  }
 }
 damage*=1-(s.field?.kit?.stats.def||0)/100
 if(boss&&relic(4)){damage*=.85;flashRelic(4)}
 damage=max(1,Math.round(damage))
 if(s.mirror){const block=min(damage,s.mirror);heroNumber('block',block);s.mirror-=block;damage-=block;flashRelic(2)}
 if(damage)sound("hurt");
 s.life=max(lab?1:0,s.life-damage);s.flash=.16;if(s.t-s.at>.65&&s.cd[0]>.22){s.at=s.t;s.act=6}
 fx(s.hero,16,54,.43,0,damage?'−'+damage:'');
 if(m&&rank(20))deal(m,40*rank(20),3);
 if(!s.life)s.relicBattle?.rescue()
 if(!s.life&&rank(23)&&!s.saved){s.saved=true;s.life=lifeMax()*.6;s.immune=s.t+1.5;fx(s.hero,skillSheet.naturalWidth&&!stillFX()?53:30,150,.66)}
 if(!s.life&&fate(5)&&!s.revived){s.revived=true;s.life=lifeMax()/2;s.immune=s.t+2;fx(s.hero,44,166,.75)}
}

function ui(){side(true);
 $('game').parentElement?.classList.toggle('duel',!!S.duel)

 $('game').className=paused?'frozen':'';
 $('pause').title=paused?'Tiếp tục':'Tạm dừng';
 $('pause').setAttribute?.('aria-label',$('pause').title);
 $('panel').className=S.mode==='choose'?'intro':'';

$('labTools').hidden=!lab;
$('reset').textContent=lab?'Tập lại':'Chơi lại';
$('speed').textContent=rate+'×';
$('pause').disabled=!['play','rest'].includes(S.mode);
$('pause').textContent=paused?'▶':'Ⅱ';$('labBtn').textContent=lab?'Về trận':'Thử chiêu';
let end=['won','lost'].includes(S.mode);$('panel').hidden=['play','rest'].includes(S.mode)&&!paused;
$('title').textContent=paused?'Tạm dừng':end?(S.mode=='won'?'Linh Sơn bình an!':S.life<=0?(gear(7)?'Vân Du':'Hàn Lập')+' đã gục':'Trận pháp đã vỡ'):'Chọn pháp môn';
$('sub').textContent=paused?'Thời gian trong trận đã dừng':end?'Đợt '+S.w+' · Hạ '+S.k+' yêu quái':(meta.endless?'Vô tận · Giữ vững trận pháp':'Giữ tượng qua 20 đợt');
$('cards').replaceChildren();
function card(html,col,fn){let b=document.createElement('button');b.innerHTML=html;b.style.setProperty('--c',col);b.onclick=fn;$('cards').append(b)}
if(paused||end)card(paused?'Tiếp tục':lab?'Tập lại':'Chơi lại','#ffca58',paused?toggle:restart);
else if(S.mode==='choose'){
 for(let i=0;i<4;i++)if(S.l[i]<5){
  let l=S.l[i]+1;
  card((window.LinhDesign?.icon('branch',i,0,'branchArt')||'<img src="'+(i===3?icon(5):icons[i])+'">')+'<b>'+names[i]+'</b><em>'+tiers[l]+'</em><small>'+['Cận chiến','Đánh lan','Triệu hồi','Chống chịu'][i]+'</small>',colors[l],()=>choose(i))
 }
}
}
function toggle(){if(S&&['play','rest'].includes(S.mode)){paused=!paused;ui()}}
$('pause').onclick=toggle;$('reset').onclick=restart;$('speed').onclick=()=>{$('speed').textContent=(rate=rate%3+1)+'×'};
document.onkeydown=e=>{if($('realm')&&!$('realm').classList.contains('tower'))return;if(viewing||!S||e.target?.tagName==='SELECT')return;
 if(e.key==='Escape'&&drawer){openPane('');return}
 if(drawer)return;
 if(!e.repeat&&['KeyQ','KeyE'].includes(e.code)){castSeal(e.code==='KeyQ'?2:3);return}
 if(e.code==='Space'&&e.target?.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)toggle()}
 else if(/^[1-4]$/.test(e.key)){if(S.mode==='choose')choose(+e.key-1);else openPane('shop',+e.key-1)}};
function test(i,l){
 practiceBranch=i;practiceTier=l;
 $('message').hidden=true;
 drawer='';$('drawer').hidden=$('veil').hidden=true;S=fresh();S.w=l===1?1:3;S.l[i]=l;S.money=9999;S.note='Sân tập · tiền riêng, không ảnh hưởng trận chính.';tab=i;paused=false;start();S.left=Infinity;S.spawn=.5;for(let j=0;j<10;j++)mob(j*2.4,95+12*j,false,j%3);$('lab').querySelectorAll('button').forEach((b,k)=>b.style.background=k==i*5+l-1?'#ffcf55':'white')}
$('labBtn').onclick=()=>{
 if(!S)return;
 openPane('');
 if(lab){
  lab=false;
  [S,paused,tab,rate,clock]=backup;
  backup=null;
  $('message').hidden=true;
  ui()
 }else{
  backup=[S,paused,tab,rate,clock];
  lab=true;
  test(0,1)
 }
};
for(let i=0;i<4;i++){let r=document.createElement('div');r.append(names[i]+' ');for(let l=1;l<=5;l++){let b=document.createElement('button');b.textContent=l;b.title=moves[i][l];b.onclick=()=>test(i,l);r.append(b)}$('lab').append(r)}
function fx(a,row,size,d=.32,angle=0,label=''){S.fx.push({x:a.x,y:a.y,row,size,d,t:0,angle,label})}
function hit(e,v,rollCrit=false){deal(e,v,0,rollCrit)}
function shoot(a,e,row,power,l=0,delay=0){
 const model=row===18&&a.kind===6&&S.field?.puppetId
 const [x,y]=model&&window.LinhDesign?window.LinhDesign.muzzle(model,a.x,a.y+74*.38,74*1.08,a.flip):[a.x,a.y]
 S.p.push({x,y,e,row,power,l,delay,model})
}
// A blade must finish its return before the next formation begins.
const clamp=(x,a,b)=>max(a,min(b,x)),tau=PI*2;
function slot(b){
 if(S.field?.kit){
  const n=S.blades.length,outer=b.i>=6
  const a=S.t*(outer?1.85:2.65)+tau*(outer?b.i-5.5:b.i)/(outer?n-6:min(6,n))
  return {x:S.hero.x+(outer?101:69)*cos(a),y:S.hero.y-11+(outer?48:31)*sin(a),depth:sin(a)}
 }
 const a=S.t*2.65+tau*b.i/S.blades.length;
 return {x:S.hero.x+71*cos(a),y:S.hero.y-11+32*sin(a),depth:sin(a)};
}
function travel(o,p,v){
 const d=dist(o,p);
 if(d<=v){o.x=p.x;o.y=p.y;return true}
 o.x+=(p.x-o.x)*v/d;o.y+=(p.y-o.y)*v/d;return false;
}
// Local coordinates: u points across the formation, v along its attack axis.
function nextFormation(s,n){
 const forms=['arc','wings','eight']
 if(n>=3)forms.push('wheel','rain')
 if(n>=4)forms.push('arrow','vortex')
 if(n>=5)forms.push('star')
 if(n>=6)forms.push('twins')
 if(n>=8)forms.push('lotus')
 return forms[(forms.length-1+s.formIndex++)%forms.length]
}
function planFlight(s,n,targets,type){
 const target=targets.find(e=>e.b&&e.h>0)||targets[0]
 const origin={x:s.hero.x,y:s.hero.y-40}
 const a=atan2(target.y-origin.y,target.x-origin.x)
 return {type,n,target,origin,dx:cos(a),dy:sin(a),spark:new Set(),
  speed:(1+rank(2)*.12)*(1+(s.field.kit?.stats.speed||0)/100),
  duration:clamp(dist(origin,target)/760,.34,.78)}
}
function flightPoint(b,f,t){
 const {type,n,dx,dy,origin}=f,i=b.lane
 const theta=tau*i/n,side=i%2?-1:1,row=Math.ceil(i/2)
 const p=clamp((t-.24)/f.duration,0,1),q=clamp((t-.24-f.duration)/.66,0,1)
 const center=b.center
 const x=origin.x+(center.x-origin.x)*p,y=origin.y+(center.y-origin.y)*p
 let u=0,v=0
 if(type==='solo'){
  // Each sword has its own handedness, curvature, timing and exit loop.
  const {sign,width,wave,reach}=f
  u=sign*(width*sin(PI*p)*(1+wave*cos(PI*p))+reach*(1-cos(PI*q))*.5)
  v=reach*sin(PI*q)+wave*28*sin(tau*q)
 }else if(type==='wings'){
  const span=70+36*(i%3)
  u=side*(span*cos(p*PI/2)-span*sin(PI*q))
  v=32*sin(theta)*(1-p)+102*sin(tau*q)
 }else if(type==='eight'){
  const a=PI*(p-1)+tau*q
  u=side*(90+24*cos(theta))*sin(a)
  v=(64+22*sin(theta))*sin(2*a)
 }else if(type==='rain'){
  // Rise beyond the target, then fall back through it in a narrowing fan.
  const lane=(i-(n-1)/2)/n
  u=lane*(208-178*p+100*q)
  v=125*sin(PI*p)+80*p-174*q
 }else if(type==='vortex'){
  const a=theta+tau*(p+q),r=94*(1-p)+96*q
  u=r*cos(a);v=r*sin(a)
 }else if(type==='star'){
  // Five tips, then a continuous chord to the next non-adjacent tip.
  const a=tau*(i%5)/5,r=98+12*floor(i/5),z=min(1,2*q),w=max(0,2*q-1)
  u=r*((1-p+z-w)*sin(a)+w*sin(a+tau*2/5))
  v=r*((1-p+z-w)*cos(a)+w*cos(a+tau*2/5))
 }else if(type==='wheel'||type==='lotus'){
  // The ring closes through the centre. Petals unfold in counter-rotating pairs.
  const lotus=type==='lotus'
  const a=theta+(lotus?side:1)*(p*2.2+q*4.8)
  const radius=lotus?68*(1-p)+112*sin(PI*q):62-39*p-90*sin(.65*PI*q)
  u=radius*cos(a);v=radius*sin(a)
 }else if(type==='arrow'){
  u=side*row*22*(1-.81*p)+Math.sign(row)*side*88*q
  v=-row*20*(1-.85*p)+sin(PI*q)*(108-row*11)
 }else if(type==='twins'){
  const a=theta*2+tau*p+PI*q
  u=side*(60*cos(PI*1.5*p+PI*q)+16*cos(a))
  v=18*sin(a)+88*sin(PI*q)
 }else{
  u=side*(24*(1-p)+64*sin(PI*p)+90*(1-cos(PI*q))*.5)
  v=92*sin(PI*q)+row*3*(1-p)
 }
 const g=min(1,t/.24),blend=g*g*(3-2*g)
 return {x:b.from.x+(clamp(x+dx*v-dy*u,20,520)-b.from.x)*blend,
         y:b.from.y+(clamp(y+dy*v+dx*u,24,680)-b.from.y)*blend}
}
function launchBlade(b,flight,lane,target){
 Object.assign(b,{phase:'out',flight,lane,target,depth:1,time:0,bend:null,cut:new Set(),
  from:{x:b.x,y:b.y},center:{x:target.x,y:target.y}})
}
function launchSolo(s,b,targets){
 s.field?.steps?.sword(s.t)
 const target=targets.find(e=>e.b&&e.h>0)||targets[b.lane%targets.length]
 const f=planFlight(s,1,[target],'solo')
 const a=atan2(target.y-b.y,target.x-b.x)
 Object.assign(f,{origin:{x:b.x,y:b.y},dx:cos(a),dy:sin(a),
  sign:(b.lane+s.normal)%2?1:-1,width:38+random()*94,wave:random()*1.6-.8,
  reach:65+random()*62,duration:clamp(dist(b,target)/810,.29,.69)+random()*.08})
 launchBlade(b,f,0,target)
 b.time=.24
}
function flyBlade(b,dt,targets,pos){
 const f=b.flight
 b.time+=dt*f.speed
 const t=b.time,end=.24+f.duration+.66
 if(f.type!=='solo'&&b.lane===0){
  if(t<.24)S.field?.steps?.sword(S.t,(.24-t)/f.speed)
  else if(t-dt*f.speed<.24)S.field?.steps?.sword(S.t,0)
 }
 if(t<.24+f.duration||((f.type==='wheel'||f.type==='rain')&&t<end)){
  if(b.target.h<=0)b.target=targets.find(e=>e.h>0)||b.target
  if(b.target.h>0)travel(b.center,b.target,dt*460)
 }
 let next
 if(t<end)next=flightPoint(b,f,t)
 else{
  // Leave along the tangent, then ease into the moving orbit.
  if(!b.bend){
   const r=clamp(dist(b,pos)*.32,38,132)
   b.bend={x:b.x,y:b.y,cx:clamp(b.x+r*sin(b.angle),20,520),cy:clamp(b.y-r*cos(b.angle),24,680)}
  }
  const a=b.bend,z=min(1,(t-end)/.58),w=1-z
  next={x:w*w*a.x+2*w*z*a.cx+z*z*pos.x,y:w*w*a.y+2*w*z*a.cy+z*z*pos.y}
  if(z>=1){Object.assign(b,pos);b.phase='orbit';b.angle=0;b.trail=[];b.flight=null;return}
 }
 const dx=next.x-b.x,dy=next.y-b.y,d2=dx*dx+dy*dy
 if(d2>.01)b.angle=atan2(dy,dx)+PI/2
 if(d2>1){b.trail.unshift({x:b.x,y:b.y});if(b.trail.length>11)b.trail.pop()}
 // Sweep each segment so fast blades cannot skip a hit between frames.
 if(t>.24)for(const e of targets){
  if(e.h<=0)continue
  const k=clamp(((e.x-b.x)*dx+(e.y-b.y)*dy)/(d2||1),0,1)
  if(hypot(e.x-b.x-k*dx,e.y-b.y-k*dy)>(e.b?51:35))continue
  if(t>=end){
   if(rank(4)&&!b.seen.has(e)){hit(e,22*rank(4));b.seen.add(e)}
  }else if(!b.cut.has(e)){
   b.cut.add(e)
   if(link(0)){e.burn=3;b.seen.add(e);deal(e,35+S.w,6);fx(e,28,55,.35)}
   const pierce=e.b&&relic(8)
   if(pierce)flashRelic(8,e)
   hit(e,(b.strength||98)*(1+.12*rank(0))*(e===b.target?1:.55)*(pierce?1.2:1),b.rollCrit)
   if(!f.spark.has(e)){fx(e,29,62,.22,b.angle-PI/2);f.spark.add(e)}
  }
 }
 Object.assign(b,next)
}
function keepDistance(s,dt,targets){
 const h=s.hero
 if(s.t-s.at<.46)return
 const threat=targets.find(m=>m.h>0&&dist(h,m)<165)
 if(!s.stepTo||s.t>=s.stepAt){
  const dir=threat?(threat.x<h.x?1:-1):(h.x<270?1:-1)
  s.stepTo={x:clamp(h.x+dir*(threat?158:84),122,418),y:threat?564:504+36*sin(s.t*1.7)}
  s.stepAt=s.t+(threat?1.05:2.3)
 }
 if(dist(h,s.stepTo)>1){
  s.face=s.stepTo.x<h.x?-1:1;s.run=true
  travel(h,s.stepTo,dt*(threat?166:108))
 }
}
function swords(dt,targets){
 const s=S,list=s.blades;if(!list.length)return;
 const waiting=list.every(b=>b.phase==='orbit');
 // Recover during the final curve, but launch only once every sword is home.
 if(waiting||list.some(b=>b.flight&&b.bend))s.volley+=dt*(s.tide>s.t?2:1)*(1+(s.field?.kit?.stats.haste||0)/100)
 if(waiting){
  const guards=s.shield&&rank(1)&&list.length>=2?max(2,floor(list.length/2)):0;
  list.forEach((b,i)=>b.guard=i<guards);

  const wait=(list.length<=3?1.32:1.78)*(1-.07*rank(2));
  const available=list.length-guards
  const special=s.field&&available>=2&&s.t>=s.nextForm
  if(s.field?.steps&&available&&targets.length&&s.volley<wait&&!special&&!(available>=2&&s.nextForm-s.t<.29)){
   const speed=(s.tide>s.t?2:1)*(1+(s.field.kit?.stats.haste||0)/100)
   s.field.steps.sword(s.t,(wait-s.volley)/speed)
  }
  if(available&&(special||s.volley>=wait)&&targets.length&&(s.field||s.t-s.at>.42)){
   s.volley=0;if(s.t-s.at>.42){s.at=s.t;s.act=3} s.face=targets[0].x<s.hero.x?-1:1;s.rounds++;
   if(s.field?.motion)s.field.motion.sword(s.t,list[guards+(s.rounds-1)%available].k||1,available)
   const merge=rank(3)&&s.great&&available>=4&&
    (s.field?special&&!s.lastMerge:s.t>=s.nextGreat)
   if(special){
    s.nextForm=s.t+5.2+random()*1.15
    s.lastMerge=!!merge
   }
   const flying=list.length-guards-(merge?4:0)
   if(flying){s.normal++;if(relic(3))flashRelic(3);if(relic(7))flashRelic(7)}
   const moon=flying&&relic(5)&&s.normal%3===0
   if(moon)flashRelic(5)
   if(merge){
    s.nextGreat=s.t+6;
    const e=targets.find(m=>m.b)||targets[0];
    s.giant={x:s.hero.x,y:s.hero.y-72,t:0,tx:e.x,ty:e.y,target:e};
   }
   const flight=special&&flying>=2?planFlight(s,flying,targets,nextFormation(s,flying)):null
   const interval=clamp(1.35/max(1,flying-1),.12,.29)
   list.forEach((b,i)=>{
    if(merge&&i>=list.length-4){b.guard=false;b.phase='merge';return}
    if(b.guard)return;
    if(b.k)b.strength=(s.field?.road?s.field.strike(b):b.power)*(moon?1.25:1)/(s.field?.floor?flying**.2:Math.sqrt(flying))
    b.phase='aim';b.delay=.21+i*.043;b.target=targets[i%targets.length];b.seen=new Set()
    const lane=i-guards
    if(flight)launchBlade(b,flight,lane,flight.target)
    else if(s.field){
     b.lane=lane;b.delay=lane*interval
     if(!lane)launchSolo(s,b,targets)
    }
   });
   if(rank(5)&&s.rounds%3===0)for(const m of targets){hit(m,240);fx(m,29,88,.38)}
  }
 }
 if(s.giant){
  let g=s.giant;g.t+=dt;
  if(g.t<.48&&g.target.h>0){g.tx=g.target.x;g.ty=g.target.y}
  if(g.t>=.48&&travel(g,{x:g.tx,y:g.ty},dt*830)){
   stamp(g);fx(g,33,245,.45);
   for(const m of targets)if(dist(m,g)<132)hit(m,(250+85*rank(3))*(1+.12*rank(0)));
   for(const b of list)if(b.phase==='merge'){b.phase='return';b.seen=new Set();b.x=g.x;b.y=g.y}
   s.giant=null
  }
 }
 for(const b of list){
  let pos=slot(b);
  if(b.guard){
   const a=s.t*4+tau*b.i/max(2,floor(list.length/2));
   b.x=s.hero.x+53*cos(a);b.y=s.hero.y+46*sin(a);b.depth=sin(a);b.angle=a+PI/2;
   if((b.ready||0)<=s.t){
    const m=targets.find(m=>m.h>0&&dist(m,b)<39);
    if(m){hit(m,25+rank(1)*13);b.ready=s.t+.45;fx(m,29,51,.2)}
   }
   continue
  }
  if(b.flight){flyBlade(b,dt,targets,pos);continue}
  if(b.phase==='merge'){travel(b,s.giant,dt*620);continue}
  if(b.phase==='orbit'||b.phase==='aim'){
   Object.assign(b,pos);b.angle=0;b.trail.length=0;
   if(b.phase==='aim'&&(b.delay-=dt)<=0){
    if(s.field){
     const live=targets.filter(e=>e.h>0)
     if(live.length)launchSolo(s,b,live)
     else b.phase='orbit'
    }else{b.phase='out';if(b.target.h<=0)b.phase="return"}
   }
   continue
  }
  if(b.phase==='out'&&(!b.target||b.target.h<=0))b.phase='return';
  const out=b.phase==='out',dest=out?b.target:pos;
  if(out&&link(0))for(const e of targets)if(!b.seen.has(e)&&dist(e,b)<34){
   e.burn=3;b.seen.add(e);deal(e,35+s.w,6);fx(e,28,55,.35)
  }
  if(!out&&rank(4))for(const e of targets)if(dist(b,e)<31&&!b.seen.has(e)){hit(e,22*rank(4));b.seen.add(e)}
  b.angle=atan2(dest.y-b.y,dest.x-b.x)+PI/2;
  if(!b.trail.length||dist(b,b.trail[0])>10){b.trail.unshift({x:b.x,y:b.y});b.trail.length=min(3,b.trail.length)}
  if(travel(b,dest,(out?675:552/(1-(b.recall||0)))*dt*(1+rank(2)*.12)*(1+(s.field?.kit?.stats.speed||0)/100))){
   if(out){
    const amount=(b.strength||[0,0,98,71,62,56][s.l[0]])*(1+.12*rank(0));
    for(const m of targets)if(dist(m,dest)<(list.length<=3?65:45)){
     const pierce=m.b&&relic(8)
     if(pierce)flashRelic(8,m)
     hit(m,amount*(m===dest?1:.55)*(pierce?1.2:1),b.rollCrit)
    }
    fx(dest,29,62,.22,b.angle-PI/2);b.phase='return'
    if(s.field?.motion&&b.k)s.fx[s.fx.length-1].realmEffect=b.k-1
   }else{b.phase='orbit';b.angle=0;b.trail=[]}
  }
 }
}

function strike(unit,target,duration,impact){
 unit.swing={target,duration,impact,t:0,fired:false};
 unit.flip=target.x<unit.x;unit.walk=false;
}
function advance(unit,dt,onHit){
 const a=unit.swing;if(!a)return false;
 a.t+=dt;
 if(!a.fired&&a.t>=a.duration*a.impact){a.fired=true;onHit(a.target)}
 if(a.t>=a.duration)unit.swing=null;
 return true;
}
function hurt(p,damage,split=false,practiceKO=false){
 if(S.duel&&p===home)return;
 if(!(practiceKO&&lab&&p!==home)&&shielded(p))return;
 if(p===home){
  if(!lab)S.hp=max(0,S.hp-Math.ceil(damage*(fate(8)?.7:1)));
  
 }else{
  if(p.h<=0)return;
  if(link(5)&&!split){let part=min(max(0,S.life-1),floor(damage*.2));S.life-=part;damage-=part}
  p.h=max(0,p.h-damage);p.flash=.18;
  if(!p.h){
  p.swing=null;p.revive=p.duration=(5-1.5*rank(16))*(fate(4)?.5:1);p.walk=false;
  if(link(3)){fx(p,27,215,.5);for(const m of S.m)if(dist(m,p)<111){m.burn=3;deal(m,180+10*S.w,6)}}
  if(rank(15)){fx(p,33,190,.4);for(let m of S.m)if(dist(m,p)<117)deal(m,135*rank(15),2)}
 }
 }
 fx(p,16,45,.4,0,damage?'−'+damage:'');
}
// One shared cast per wave. All deadlines run on the simulation clock.
const sealNames=['Báo nguy','Địa chấn','Lôi ấn','Hộ ấn','Đột phá','Hồi phục','Ánh ngọc','Đỡ đòn'];
// Optional art must never prevent game startup.
function sharedSheet(src){
 if(loader)return loader.image(src)
 const img=new Image();img.src=src;return img
}
const skillSheet=sharedSheet('assets/sprites/skill_proofs.png')
function stillFX(){return meta.quiet||reduceMotion?.matches||window.fieldEngine?.lowMotion}
function skillFrame(row,frame,x,y,size,angle=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle)
 // Recenter the moving bird on its simulated projectile position.
 const cx=row===1?[49,52,56,64,69,73,77,80][frame]:64
 ctx.drawImage(skillSheet,frame*128,row*128,128,128,-size*cx/128,-size/2,size,size)
 ctx.restore()
}
const battleSheet=sharedSheet('assets/sprites/battle_fx.png')
const reduceMotion=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null
function battleTile(row,progress,x,y,w,backup){
 const still=stillFX()
 const frame=still?3:clamp(floor(progress*8),0,7)
 if(!battleSheet.naturalWidth)return sealTile(backup,frame/8,x,y,w)
 ctx.drawImage(battleSheet,frame*128,row*128,128,128,x-w/2,y-w/2,w,w)
}
function sealTile(row,t,x,y,w){
 tile(11,row,clamp(floor(t*8),0,7),x,y,w)
}
function shielded(target){
 if(S.ward<=S.t)return false;
 const tracker=target===home?S:target;
 if(!(tracker.blockUntil>S.t)){fx(target,47,96,.38);tracker.blockUntil=S.t+.22}
 return true
}
function castSeal(kind){
 if(!S||S.field||S.mode!=='play'||drawer||viewing||paused||!S.charge)return;
 const enemies=near(S.duel?S.hero:home).filter(e=>e.y>50).sort((a,b)=>Number(!!b.b)-Number(!!a.b));
 if(kind===2&&!enemies.length)return;
 S.charge=false;
 if(kind===3)S.ward=S.t+4;
 else for(const e of enemies.slice(0,6)){
  e.wind=0;e.recovery=0;e.swing=null;e.stunned=S.t+1.25;
  fx(e,42,119,.48);deal(e,26+S.w*9,4);
 }
 sealHud()
}
function sealHud(){
 const s=S,active=s.mode==='play';
 $('seals').hidden=!active||!!s.field;
 $('thunder').disabled=!s.charge||!s.m.some(e=>e.h>0&&e.y>50);
 $('ward').disabled=!s.charge;
 $('sealState').textContent=s.ward>s.t?Math.ceil(s.ward-s.t)+'s':s.charge?'1/1':'0/1';
 $('autoSeal').textContent=s.autoSeal?'Tự động':'Thủ công';
 const boss=s.m.find(e=>e.b&&e.h>0);
 $('bossHud').hidden=!active||!boss;
 if(boss){
  $('bossLife').style.width=100*boss.h/boss.max+'%';
  $('bossName').textContent=boss.wind>0?['Địa chấn ','Phân thân ','Độc trận ','Ma chấn '][boss.lord]+boss.wind.toFixed(1)+'s':boss.stunned>s.t?'Choáng':bosses[boss.lord];
  $('bossHud').className=boss.wind>0?'danger':''
 }
}
$('autoSeal').onclick=()=>{S.autoSeal=!S.autoSeal;sealHud()};
$('thunder').onclick=()=>castSeal(2);
$('ward').onclick=()=>castSeal(3);

// Encounters. Summoned units never contribute to the fixed wave energy budget.
function spawnEnemy(){
 const s=S,b=s.field?.road||(!lab&&s.w%5===0&&s.left===9);
 const pool=min(8,max(0,s.w-1));
 let type=floor(random()*min(3,s.w));
 if(pool&&!b&&(lab||random()<.32))type=4+floor(random()*(lab?8:pool));
 mob(0,0,b,type)
}
function addMinion(parent,type,dx){
 if(S.field?.road||S.m.length>=76)return;
 mob(0,0,false,type);
 let a=S.m[S.m.length-1];a.x=clamp(parent.x+dx,35,505);a.y=parent.y;a.minion=true;
 a.h=a.max=parent.max*(parent.b?.08:.24);a.v*=1.25;fx(a,parent.lord===1?49:30,75,parent.lord===1?.5:.4)
}
function stamp(a){if(!meta.quiet){S.shake=.15;S.stop=.04}fx(a,41,137,.45);sound('boom')}
function emerge(e){
 e.spawn=.5;e.arrived=true;fx(e,44,150,.6);sound('boss');
 S.banner=2;S.bossTitle=S.field?.floor?S.field.name:bosses[e.lord]
}
function mist(a,r=65,boss=false){
 S.zones.push({boss,x:a.x,y:a.y,r,d:3.6,t:.45});fx(a,44,r*1.7,.3)
}
function bossSpell(e,dt){
 if(!e.b||e.y<85)return false;
 if(!e.chanted){
  e.chanted=true;e.wind=3;e.swing=null;e.walk=false;
 }
 if(!(e.wind>0))return false;
 e.wind=max(0,e.wind-dt);
 if(!e.wind){
  e.recovery=S.t+.28;
  if(S.field?.floor){
   const n=S.field.floor
   stamp(S.hero);heroDamage(e,n===8?105:n===3?28:e.phase?52:24)
   if(n===3)e.burst=[S.t+.45,S.t+.9]
   if(n===9){e.weak=S.t+3;S.banner=3;S.bossTitle='Suy yếu'}
   e.nextCast=S.t+5
  }else if(e.lord===1){
   for(const dx of [-78,78])addMinion(e,6,dx);
   e.h=min(e.max,e.h+e.max*.18);fx(e,45,140,.65)
  }else if(e.lord===2){
   mist(S.hero,95,true);if(!S.duel)mist(home,95);
   for(const dx of [-62,62])addMinion(e,5,dx);
  }else{
   if(!S.duel){stamp(home);hurt(home,25+min(40,S.w))}
   else if(e.lord===0){stamp(S.hero);heroDamage(e,25+min(40,S.w))}
   if(e.lord===3){stamp(S.hero);heroDamage(e,e.phase?42:24)}
  }
 }
 return true
}
function enemySkill(e,dt){
 const s=S;
 if(e.b&&!e.arrived&&e.y>=55)emerge(e);
 if(e.spawn>0)e.spawn-=dt;
 if(e.y<60||e.swing)return;
 if((e.skill-=dt)>0)return;
 switch(e.type){
 case 5:mist(e);e.skill=3;break;
 case 6:{
  const m=s.m.filter(m=>m!==e&&m.h>0&&m.h<m.max&&dist(e,m)<200).sort((a,b)=>a.h/a.max-b.h/b.max)[0];
  if(m){m.h=min(m.max,m.h+m.max*(m.b?.03:.16));fx(m,45,80,.6);e.anim=.42}
  e.skill=2.6;break
 }
 case 7:
  if(e.y>145){s.darts.push({x:e.x,y:e.y,tx:s.hero.x,ty:s.hero.y,power:6+floor(s.w/2)});e.anim=.45;e.skill=2.7}
  break;
 case 8:if(!e.jumped&&e.y>185){
  fx(e,30,83,.3);e.jumped=true;e.y=552;e.x=e.x<270?132:408;fx(e,30,91,.45);e.stunned=s.t+.45
 }break;
 case 11:if(!e.rush&&e.y>310){e.rush=s.t+.85;e.stunned=e.rush;fx(e,40,84,.85);e.v*=2.35}break;
 }
}
function killSkill(e){
 if(e.type===9&&!e.minion)for(const dx of [-23,23])addMinion(e,0,dx);
 if(e.type===10)detonate(e);
 if(e.b){stamp(e);S.bossTitle='';sound('chest')}
 if(power(2)){
  S.souls++;S.soulTrail.push({x:e.x,y:e.y,t:0})
 }
 if(gear(12)&&S.k%12===0)S.spark=true
}
function detonate(e){
 if(e.boom)return;e.boom=true;fx(e,27,183,.5);
 if(dist(e,S.hero)<88)heroDamage(e,13+floor(S.w*.6));
 if(!S.duel&&dist(e,home)<88)hurt(home,14);
 for(const p of S.pets)if(p.h>0&&dist(e,p)<88)hurt(p,28)
}
function deal(e,v,source=0,rollCrit=false){
 if(!e||e.h<=0)return;
 const s=S,crit=!lab&&random()<(.06+(s.field?.kit?.stats.crit||0)/100+(fate(9)?.1:0));
 v=Math.round(v*(e.exposed>s.t?1.35:1)*s.bonus*(crit?1.7+(s.field?.kit?.stats.cd||0)/100:1));
 if(e.b&&s.field?.floor){
  const n=s.field.floor
  if(n===2)v-=min(22,v*.35)
  if(n===4&&source===1)v*=.55
  if(n===7&&(e.shieldHits||0)<8){v*=.4;e.shieldHits=(e.shieldHits||0)+1;if(e.shieldHits===8){s.banner=1;s.bossTitle='Phá khiên'}}
  if(n===9)v*=e.weak>s.t?1.9:.75
  v=max(1,Math.round(v))
 }
 if(e.type===4)v=max(1,v-min(floor(v*.6),4+s.w));
 if(e.b&&e.lord===3&&!e.phase&&e.h-v<=e.max/2){
  v=e.h-e.max/2;e.phase=1;e.chanted=false;e.wind=0;e.v*=1.4;e.swing=null;e.stunned=s.t+.42;stamp(e);fx(e,50,170,.42);
  s.banner=1.6;s.bossTitle='Ma Tôn · Hóa ma'
 }
 const applied=min(e.h,v);
 if(!e.boom)s.stats[source]+=applied;e.h-=v;e.flash=.14;fx(e,16,crit?72:44,.38,0,Math.round(v));
 const mark=s.fx[s.fx.length-1];mark.critical=crit||rollCrit;mark.kind=crit&&rollCrit?'mega':(['sword','fire','puppet'][source]||'normal');mark.drift=sin(e.seed+s.t)*21;
 if(!e.b&&e.type!==11&&(crit||v>e.max*.28))e.push=crit?110:58;
 if(fate(6)){
  const leech=min(applied*.01,s.leech);
  heal(leech);s.leech-=leech
 }
 sound('hit');
 if(e.h<=0){
  s.k++;if(!e.minion)drop(e);
  heal(2*rank(21));if((!s.field||s.field.talismanCount)&&e.burn>0&&rank(11))s.fires.push({x:e.x,y:e.y,d:2,t:0});
  e.swing=null;e.wind=0;s.dead.push({...e,age:0});fx(e,17,55,.23);killSkill(e)
 }
}
function interactions(dt,targets){
 const s=S,h=s.hero,focus=targets.find(m=>m.h>0);
 if(fate(6)&&s.life>0)s.life=max(1,s.life-2*dt);
 s.zones=s.zones.filter(z=>{
  if((z.t-=dt)<=0){
   z.t=.8;
   if(dist(z,h)<z.r)heroDamage(null,6,z.boss);
   if(!s.duel&&dist(z,home)<z.r)hurt(home,5);
   for(const p of s.pets)if(p.h>0&&dist(z,p)<z.r)hurt(p,10)
  }return(z.d-=dt)>0
 });
 s.darts=s.darts.filter(p=>{
  if(!travel(p,{x:p.tx,y:p.ty},dt*225))return true;
  fx(p,33,66,.3);if(dist(p,h)<62)heroDamage(null,p.power);return false
 });
 s.soulTrail=s.soulTrail.filter(a=>{a.t+=dt;return !travel(a,h,dt*430)&&a.t<2});
 const due=(i,t)=>{if(s.t<(s.timers[i]||0))return false;s.timers[i]=s.t+t;return true};
 if(power(1)&&due(1,10)){s.ward=max(s.ward,s.t+1+.25*power(1));fx(h,43,110,.6)}
 if(power(7)&&due(7,5)){heal(5*power(7));fx(h,45,98,.6);if(!s.duel){s.hp=min(300,s.hp+5*power(7));fx(home,45,98,.6)}}
 if(focus){
  if(power(2)&&s.souls>=6){
   s.souls-=6;fx(focus,33,210,.4);for(const e of targets)if(dist(e,focus)<110)deal(e,100*power(2),5)
  }
  if(s.spark||(power(3)&&due(3,4))){
   fx(focus,42,110,.4);deal(focus,s.spark?90:85*power(3),5);s.spark=false
  }
  if(power(4)&&due(4,6)){
   fx(focus,48,130,.42);stamp(focus);
   for(const e of targets)if(dist(e,focus)<115){deal(e,90*power(4),5);e.stunned=s.t+.85}
  }
  if((power(5)&&due(5,6))||(gear(6)&&due(6,8)))s.beast.push({x:focus.x,y:680,seen:new Set()});
 }
 s.beast=s.beast.filter(b=>{
  b.y-=335*dt;for(const m of targets)if(!b.seen.has(m)&&dist(m,b)<72){deal(m,80*(power(5)||1),5);b.seen.add(m)}
  return b.y>-60
 });
 if(link(1))for(const p of s.pets)if(p.h>0){
  const a=s.t*4;const b={x:p.x+48*cos(a),y:p.y+41*sin(a)};
  if(!(p.orbit>s.t))for(const e of targets)if(dist(b,e)<46){deal(e,50+s.w*2,6);p.orbit=s.t+.42;break}
 }
 if(link(2)&&due(8,.97)&&targets.some(e=>dist(e,h)<126)){
  s.at=s.t;s.act=2;fx(h,29,175,.42);
  for(const e of targets)if(dist(e,h)<158)deal(e,70+4*s.w,6)
 }
 if(link(4)&&due(9,.64))for(const e of targets)if(dist(e,h)<105){
  e.burn=max(2,e.burn);deal(e,28+s.w,6)
 }
 if(link(5)&&due(10,2)){
  const p=s.pets.find(p=>p.h>0);if(p){p.h=min(p.max,p.h+12);heal(12);fx(p,45,64,.44);fx(h,45,64,.44)}
 }
}
function extraDraw(s,t){
 for(const z of s.zones){
  oval(z.x,z.y,z.r,z.r,'#437b4660');
  battleTile(1,(3.6-z.d)%1,z.x,z.y,z.r*2,4)
 }
 for(const p of s.darts)tile(11,7,floor(t*12)%8,p.x,p.y,38);
 for(const a of s.soulTrail)sealTile(6,t%1,a.x,a.y,50);
 for(const b of s.beast)tile(5,0,floor(t*15)%6,b.x,b.y,90);
 if(link(1))for(const p of s.pets)if(p.h>0)tile(9,0,floor(t*12)%6,p.x+48*cos(s.t*4),p.y+41*sin(s.t*4),43,false,s.t*4);
 if(link(4))for(let i=0;i<5;i++)tile(6,3,floor(t*14+i)%6,s.hero.x+80*cos(t*2+i*tau/5),s.hero.y+59*sin(t*2+i*tau/5),45,false,0,.78);
 if(s.banner>0&&s.bossTitle)label(s.bossTitle,270,172,'#ffe7b4',22);
 if(!s.duel&&s.hp<170){
  ctx.strokeStyle='#473427';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(266,642);ctx.lineTo(279,664);ctx.lineTo(266,669);ctx.lineTo(272,691);ctx.stroke()
 }
 if(!s.duel&&s.hp<=0)sealTile(1,clamp((clock-s.end)*1.4,0,1),home.x,home.y,170)
}

function autoCast(){
 const s=S;
 if(!s.charge||!s.autoSeal)return;
 if(s.m.some(e=>e.h>0&&e.wind>0&&e.wind<=.8))castSeal(3);
 else if(s.life<lifeMax()*.3&&s.m.some(e=>e.h>0&&dist(e,s.hero)<90))castSeal(3);
 else if(s.w%5&&s.m.filter(e=>e.h>0&&e.y>330).length>=5)castSeal(2)
}

function enemiesMove(dt){
 const s=S;
 for(const e of s.m){
  if(e.h<=0)continue;
  e.flash-=dt;e.burn-=dt;e.tick-=dt;
  if(e.burn>0&&e.tick<=0){deal(e,4*s.l[1],1);e.tick=.45}
  if(e.h<=0)continue;
  if(e.push>0){e.y=max(58,e.y-e.push*dt);e.push=max(0,e.push-465*dt)}
  e.anim-=dt;
  if(e.stunned>s.t){e.walk=false;continue}
  enemySkill(e,dt);if(e.stunned>s.t)continue;
  if(bossSpell(e,dt))continue;
  e.cd-=dt;
  const reach=e.b?74:e.type===1?53:45;
  if(advance(e,dt,target=>{
   if((target===home||target.h>0)&&dist(e,target)<reach+30){
    if(e.type===10){detonate(e);deal(e,e.max*4,6);return}
    if(target===s.hero)heroDamage(e,e.b?35:7+floor(s.w*.5));else hurt(target,target===home?(e.b?42:e.type===11?36:e.type===8?17:9):([15,25,14,69][e.type]||18)+s.w);
   }
  }))continue;
  let target=s.duel?s.hero:home,best=dist(e,target);
  // Let enemies enter targeting range before they can stop to attack a puppet.
  if(e.y>55&&!(s.duel&&e.b&&!s.field?.road)&&e.type!==11&&e.type!==8)for(const p of s.pets)if(p.h>0&&p.spawn<=0){
   const d=dist(e,p);if(d<best+20&&d<115){best=d;target=p}
  }
  if(e.y>57&&![2,8,11].includes(e.type)&&dist(e,s.hero)<min(best,100)){target=s.hero;best=dist(e,target)}
  e.flip=target.x<e.x;e.walk=best>reach||(s.duel&&e.y<(e.b?86:56));
  if(e.walk&&!(e.type===7&&e.y>265))travel(e,target,e.v*dt*(e.slow>s.t?.6:1));
  else if(!e.walk&&e.cd<=0){strike(e,target,[.53,.68,.48,.94][e.type]||.64,e.type===1?.68:.52);e.cd=e.b?1.55:.99}
 }
}
function puppets(dt,targets){
 const s=S;
 for(const p of s.pets){
  p.flash-=dt;p.cd-=dt;
  if(p.h<=0){
   if((p.revive-=dt)<=0){
    Object.assign(p,{x:p.baseX,y:p.baseY,h:p.max,spawn:.5,cd:.45});
    fx(p,30,102,.5);
   }
   continue;
  }
  p.h=min(p.max,p.h+6*dt*rank(13));if((p.spawn-=dt)>0)continue;
  const bow=p.kind===6;
  if(advance(p,dt,target=>{
   if(bow){sound("bowshot");let e=target.h>0?target:targets.find(m=>m.h>0);if(e)shoot(p,e,18,(!s.field&&s.l[2]===5?84:56)*(s.field?.petScale||1)*(1+.15*rank(14)))}
   else{
    sound("paw");const range=p.kind===5?70:p.kind===8?138:102;
    for(const m of targets)if(dist(m,p)<range)deal(m,({5:47,7:115,8:193})[p.kind]*(s.field?.petScale||1)*(1+.15*rank(14)),2);
    fx({x:p.x+(p.flip?-29:29),y:p.y},16,range,.23);
   }
  }))continue;
  p.walk=false;
  let e=targets.filter(m=>m.h>0).sort((a,b)=>dist(p,a)-dist(p,b))[0];
  if(!e)continue;
  p.flip=e.x<p.x;
  if(!bow&&dist(p,e)>43){p.walk=true;travel(p,e,dt*246);p.y=max(65,p.y)}
  else if(p.cd<=0){
   if(s.field?.puppetId)strike(p,e,.5,.5)
   else strike(p,e,bow?.47:p.kind===8?.64:.49,p.kind===7?.67:.51);
   p.cd=(bow?.59:p.kind===8?.85:.63)*(s.haste||1);
  }
 }
}
function update(dt){
 const s=S;s.t+=dt;s.leech=min(9,s.leech+dt*6);s.flash=max(0,(s.flash||0)-dt);
 if(s.field?.floor){
  const e=s.m[0],n=s.field.floor
  if(e&&e.h>0){
   if(e.nextCast<=s.t){e.chanted=false;e.nextCast=Infinity}
   if(e.burst?.[0]<=s.t){e.burst.shift();stamp(s.hero);heroDamage(e,28)}
   if(n===6&&s.t>=(e.regenAt||8)){e.regenAt=s.t+8;e.h=min(e.max,e.h+.06*e.max);fx(e,45,140,.65)}
   if(n===7&&s.t>=(e.refreshAt||10)){e.refreshAt=s.t+10;e.shieldHits=0;fx(e,51,120,.5)}
  }
 }
 if(s.field?.kit)heal(s.field.kit.stats.regen*dt)
 const k=s.l[0],h=s.haste||1
 const f=s.field?(s.field.talismanCount&&s.l[1]?1:0):s.l[1]
 if((s.spawn-=dt)<=0&&s.left>0&&s.m.length<65){
  spawnEnemy();
  s.left--;s.spawn=lab?.42:max(.24,.59-s.w*.019);
 }
 if(s.field){
  if(s.life<lifeMax()*.3&&s.pill){s.pill--;heal(80);fx(s.hero,45,110,.5)}
  if(!s.duel&&s.hp<95&&s.pot){s.pot--;s.hp=min(300,s.hp+65);fx(home,45,110,.5)}
 }
 if(!s.field)autoCast();enemiesMove(dt);
 const hero=s.hero,targets=near(s.duel?hero:home).filter(m=>m.y>55)
 if(s.duel)targets.sort((a,b)=>Number(b.b)-Number(a.b))
 if(s.relicBattle){
  s.relicBattle.tick(dt,targets)
  for(let i=targets.length-1;i>=0;i--)if(targets[i].h<=0)targets.splice(i,1)
 }
 const e=targets[0]
 s.cd[0]-=dt;s.cd[1]-=dt;s.run=false;
 interactions(dt,targets);extras(dt,targets);puppets(dt,targets);swords(dt,targets);
 if(e){
  if(s.t-s.at>.42)s.face=e.x<hero.x?-1:1;
  // Field basic attack has its own timer. A companion or aura must not block it.
  if(s.field&&k!==1&&s.blades.every(b=>b.guard)&&s.cd[0]<=0){
   s.cd[0]=.56*h
   if(s.t-s.at>.42){s.act=4;s.at=s.t}
   shoot(hero,e,-1,34,0,.12)
   s.field?.motion?.hand(s.t,s.field.artRank)
  }
  const range=k===1?61:165
  if(s.blades.length)keepDistance(s,dt,targets)
  else if((k===1||s.duel)&&s.t-s.at>.34&&dist(hero,e)>range){
   const before=hero.y,beforeX=hero.x
   travel(hero,e,min(260*dt,dist(hero,e)-range));hero.y=max(s.duel?124:135,hero.y)
   s.run=hero.y!==before||hero.x!==beforeX
  }
  if(!s.blades.length&&k===1&&s.cd[0]<=0&&dist(hero,e)<91&&s.t-s.at>.43){
   s.act=2;s.at=s.t;s.cd[0]=.57*h*(1-.07*rank(2));s.pending=s.t+.207;
   s.field?.motion?.hand(s.t,s.field.artRank)
  }
  if(f&&s.cd[1]<=0&&(s.field||s.t-s.at>.41)){
   if(s.t-s.at>.41){s.act=4;s.at=s.t} s.cd[1]=1.46*h;s.casts++;
   const requested=(f===5?3:f===1?1:2)+(s.casts%3===0?rank(8):0)
   const shots=s.field?.road?s.field.consume():s.field?min(requested,s.field.talismanCount):requested
   if(shots){sound("flame");s.field?.motion?.charm(s.t,s.field.charmKind)}
   for(let i=0;i<shots;i++)
    shoot(hero,targets[i%targets.length],10,30+f*11+10*rank(6),f,.216+i*.14);
  }
 }
 if(s.pending&&s.t>=s.pending){
  s.pending=0;sound("cut");fx(hero,29,180,.26,s.face<0?PI:0);
  for(const m of targets)if(dist(m,hero)<110)hit(m,44*(1+.12*rank(0)));
 }
 if(s.field?.steps){
  const field=s.field
  field.aimLeft=e?e.x<hero.x:s.face<0
  field.steps.update(s.t,field.artRank,e?70+dist(hero,e):Infinity,field.motion?.current(s.t))
 }
 s.p=s.p.filter(p=>{
  if((p.delay-=dt)>0)return true;
  if(p.e.h<=0)p.e=near(p).find(m=>m.y>45);
  if(!p.e)return false;
  p.a=atan2(p.e.y-p.y,p.e.x-p.x);
  if(!travel(p,p.e,dt*(p.row===10?(rank(6)?540:340):610)))return true;
  if(p.row===10){
   const r=(p.l>=3?100:62)*(1+.12*rank(7));
   s.blasts.push({x:p.x,y:p.y,r,power:p.power,l:p.l,delay:.166});
   fx(p,27,r*2,.4);
   if(s.field?.motion)s.fx[s.fx.length-1].realmEffect=11
  }else deal(p.e,p.power,p.row===-1?3:2);
  return false;
 });
 s.blasts=s.blasts.filter(z=>{
  if((z.delay-=dt)>0)return true;
  for(const m of s.m)if(dist(m,z)<z.r){deal(m,z.power+(m.burn>0?45*rank(10):0),1);if(z.l>=3||rank(6))m.burn=2+rank(7)}
  if(z.l>=4)s.fires.push({x:z.x,y:z.y,d:z.l===5?5:3,t:0});
  return false;
 });
 s.fires=s.fires.filter(z=>{
  if((z.t-=dt)<=0){z.t=.4;for(const m of s.m)if(dist(m,z)<85)deal(m,21,1)}
  return(z.d-=dt)>0;
 });
 s.fx=s.fx.filter(z=>(z.t+=dt)<z.d);s.dead=s.dead.filter(z=>(z.age+=dt)<.68);s.m=s.m.filter(m=>m.h>0);
 if(s.field?.floor){
  const e=s.m[0]
  s.field.report={hp:e?100*e.h/e.max:0,time:min(60,s.t),damage:s.stats.slice()}
 }
 const lost=(s.field?.floor&&s.t>=60&&s.m.length>0)||s.life<=0||(!s.duel&&s.hp<=0)
 if(!lost&&s.field&&s.w<5&&!s.left&&!s.m.length){
  // Keep the same simulation clock, hero, returning swords, loot and death frames.
  s.cleared=s.w;s.w++;s.duel=!!s.field.boss||s.w===5
  s.charge=true;s.saved=false;s.ward=0;s.blockUntil=0
  s.zones=[];s.darts=[];s.fires=[];s.p=[];s.blasts=[]
  s.mirror=relic(2)?25:0
  heal(22);if(!s.duel)s.hp=min(300,s.hp+18)
  for(const pet of s.pets){
   pet.max+=12;pet.h=pet.max;pet.swing=null;pet.revive=0;pet.cd=.38
  }
  s.left=8+s.w*3
  spawnEnemy();s.left--;s.spawn=max(.24,.59-s.w*.019)
  const first=s.m[0];first.y=72;first.spawn=.3
  ui();return
 }
 if(lost||(s.field?.floor&&!s.left&&!s.m.length)||(!s.left&&!s.m.length&&!s.dead.length&&s.blades.every(b=>b.phase==='orbit'))){
  s.end=clock;s.loot.forEach(collect);s.loot=[];s.mode=lost?'lost':s.w===(s.field?5:20)&&!s.endless?'won':'rest';
 if(s.mode!=='lost')s.cleared=s.w;
 if(s.mode==='rest'){s.zones=[];s.darts=[];s.fires=[];s.p=[];s.rest=0;rewardWave();checkpoint()}
 else settle();
 ui();
 }
}
// Practice and frame viewer do not advance campaign time.
$('spawnBoss').onclick=()=>{if(lab){mob(0,0,true);const boss=S.m[S.m.length-1];boss.lord=+$('bossChoice').value||0;boss.y=120;boss.h=boss.max*=8;S.charge=true}};
$('breakPet').onclick=()=>{
 if(!lab)return;
 if(!S.pets.length)test(2,3);
 for(const p of S.pets)if(p.h>0)hurt(p,p.h,true,true);
};
const {meta,fortunes,relics,links,bosses,mobs,unlocks,sound}=LS;const entries=['Hàn Lập · Bạch y','U linh','Dã trư','Dơi quỷ','Yêu Vương','Thằn lằn','Cung thủ','Hổ nhân','Hổ vương','Pháp thuật','Hàn Lập · Thanh y','Kiếm và hỏa thuật','Trận ấn và hiệu ứng',...mobs,...bosses.slice(1),'Ma Tôn · Hóa ma','Vân Du'];
const attacks=['','Cắn','Húc','Bổ nhào','Đập đất','Vồ cắn','Giương cung','Đấm thẳng','Song trảo'];
let actor=0,clip=0,flipped=false,slow=false,viewTime=0,viewing=false;
for(let i=0;i<entries.length;i++){
 let opt=document.createElement('option');opt.value=i;opt.textContent=entries[i];$('actor').append(opt)
}
function clips(){
 const modes=actor>=13&&actor<25?['Di chuyển','Ra đòn','Trúng đòn','Gục']:actor===12?sealNames:(actor===0||actor===10||actor===25)?['Đứng','Chạy','Chém','Ngự kiếm','Phù','Triệu hồi','Lùi','Gục xuống']:
 actor===11?['Thanh Trúc','Đại kiếm','Chấn động','Hỏa điểu','Đạn lửa']:actor===9?['Kiếm trúc','Phù bay','Phù nổ','Lửa','Kiếm khí','Triệu hồi']:['Di chuyển',attacks[actor],'Chịu đòn','Tử trận'];
 $('clips').replaceChildren();
 modes.forEach((text,i)=>{let b=document.createElement('button');b.textContent=text;b.className=i===clip?'picked':'';b.onclick=()=>{clip=i;viewTime=0;clips()};$('clips').append(b)})
}
$('actor').onchange=()=>{actor=+$('actor').value;clip=viewTime=0;clips()};
$('galleryBtn').onclick=()=>{if(!S)return;openPane('');clips();$('gallery').showModal();viewing=true};
$('closeGallery').onclick=()=>$('gallery').close();
$('gallery').onclose=()=>{viewing=false};
$('flip').onclick=()=>{flipped=!flipped};
$('slow').onclick=()=>{slow=!slow;$('slow').textContent=slow?'Tốc độ ×1':'Chậm ×0.5'};
function preview(dt){
 viewTime+=dt*(slow?.5:1);
 const c=$('preview').getContext('2d'),bank=actor===25?16:actor===12?11:actor===11||(actor===9&&clip===0)?9:actor===10?8:actor===0?0:actor===9?6:2+floor((actor-1)/2);
 const r=actor===25||actor===12?clip:(actor===0||actor===10)?clip+(flipped?8:0):actor===9||actor===11?clip:(actor-1)%2*3+min(clip,2);
 const count=actor===25||actor===12?8:(actor===0||actor===10)?16:actor<9&&clip===2?3:6;
 let frame=min(count-1,floor((viewTime%1.35)*count));
 if(actor>=13&&actor<25){
  const poses=[[0,1,0,1],[0,2,2,3,3,0],[0,4,4,0],[4,5,5,5]][clip];
  const f=poses[floor((viewTime%1.35)*poses.length/1.35)];
  c.clearRect(0,0,512,384);c.save();c.translate(256,192);if(flipped)c.scale(-1,1);
  c.drawImage(pics[12+floor((actor-13)/4)],f*128,(actor-13)%4*128,128,128,-180,-180,360,360);c.restore();return
 }
 c.clearRect(0,0,512,384);c.save();c.translate(256,192);if(flipped&&actor&&actor!==10)c.scale(-1,1);
 c.drawImage(pics[bank],frame*128,r*128,128,128,-180,-180,360,360);c.restore();
}
function tile(id,row,frame,x,y,size,flip=false,angle=0,opacity=1){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(flip?-1:1,1);ctx.globalAlpha=clamp(opacity,0,1);
 ctx.drawImage(pics[id],128*floor(frame),128*row,128,128,-size/2,-size/2,size,size);
 ctx.restore()
}
function unit(m,ally,death=-1){
 const id=ally?m.kind-5:m.type,bank=(ally?4:2)+floor(id/2),offset=id%2*3;
 const w=ally?[76,74,83,96][id]:([57,69,63,119,78,71,68,78,76,54,66,97][id]||68)*(m.minion?.72:1),x=m.x,y=m.y;
 const floating=!ally&&(id===0||id===2);
 const a=m.swing,progress=a?min(.999,a.t/a.duration):0;
 const dying=death>=0;
 const quake=!dying&&(m.wind>0||m.recovery>S.t);
 const row=dying?2:quake||a?1:m.flash>.08?2:0;
 let f=dying?min(5,floor(death*11)):a?floor(progress*6):row===2?1:m.walk||floating?floor(clock*12+m.seed)%6:0;
 if(quake)f=m.wind>0?min(2,floor((3-m.wind)*1.2)):min(5,3+floor((S.t+.28-m.recovery)*10));
 let opacity=dying?min(1,(.68-death)*6):m.spawn>0?1-m.spawn*2:m.flash>.08?.72:1;
 const dx=a&&!(ally&&id===1)?(m.flip?-1:1)*sin(progress*PI)*9:0;
 if(!dying)oval(x,y+w*.38,w*.28,5,ally?'#38996770':'#c7463355');
 if(!dying&&m.flash>.09)ctx.filter='brightness(2.4)';
 const model=ally&&S.field?.puppetId
 const pose=dying?5:m.spawn>0?(m.revive!=null?6:7):a?2:m.flash>0?3:m.walk?1:4
 const elapsed=dying?death:m.spawn>0?(.5-m.spawn)*4/3:a?a.t:pose===3?.15-m.flash:clock
 const painted=model&&window.LinhDesign?.puppet(ctx,model,pose,elapsed,x+dx,y+w*.38,w*1.08,m.flip,opacity)
 if(!painted&&!ally&&(id>=4||m.lord)){
  const ix=m.b?14:12+floor((id-4)/4),r=m.b?m.lord-1+(m.phase?1:0):(id-4)%4;
  const frame=dying?death<.16?4:5:quake?f<=2?2:3:a?progress<.5?2:3:m.flash>.08?4:m.anim>0?3:m.walk?floor(clock*8+m.seed)%2:0;
  tile(ix,r,frame,x+dx,y,w,m.flip,0,opacity)
 }else if(!painted)tile(bank,offset+row,f,x+dx,y-(floating&&!dying?5:0),w,m.flip,0,opacity);
 ctx.filter='none';
 if(dying)return;
 if(ally||m.h<m.max||m.b){
  const yy=y-w*.49;if(!window.LinhDesign?.hp(ctx,ally?'hero':m.b?'boss':'mob',x-w*.35,yy,w*.7,m.b?10:6,m.h/m.max)){ctx.fillStyle='#282333';ctx.fillRect(x-w*.35,yy,w*.7,6);
  ctx.fillStyle=ally?'#66ebbb':'#fa625a';ctx.fillRect(x-w*.35+1,yy+1,(w*.7-2)*m.h/m.max,4);}
  if(ally)label(Math.ceil(m.h),x,yy-3,'#d5ffeb',11);
 }
 if(!stillFX()&&window.LinhDesign){
  if(m.stunned>S.t)window.LinhDesign.effect(ctx,'status-stun',S.t,x,y-w*.52,40)
  else if(m.slow>S.t)window.LinhDesign.effect(ctx,'status-slow',S.t,x,y-w*.52,32)
  if(m.burn>0)window.LinhDesign.effect(ctx,'status-scorch',S.t,x,y+10,44)
  return
 }
 if(m.stunned>S.t)battleTile(3,(S.t*1.5)%1,x,y-w*.52,48,6);
 if(m.burn>0)tile(6,3,floor(clock*13)%6,x,y+10,44,false,0,.85);
}
function blade(b){
 if(link(0)&&b.phase==='out')tile(6,3,floor(clock*13)%6,b.x,b.y,48,false,b.angle,.8);
 if(b.phase==='merge'&&S.giant.t>.2)return;const size=b.guard?42:S.blades.length>=8?40:51;
 if(b.k){
  const i=b.k-1,c=ctx,bright=i===8&&!stillFX()
  const tint=['#59bd82','#b97e43','#8ea7ae','#97faff','#ff5745','#7be0e4','#c386ff','#ab9763','#72ffad'][i]
  c.save();c.globalAlpha=b.ghost?.52:1
  if(!stillFX()&&b.trail.length){
   c.save();c.lineCap='round';c.strokeStyle=tint
   let last=b
   for(let j=0;j<b.trail.length;j++){
    const p=b.trail[j],fade=1-j/b.trail.length
    c.globalAlpha=(b.ghost?.42:.78)*fade
    c.lineWidth=(bright?4:2.8)*fade
    c.beginPath();c.moveTo(last.x,last.y);c.lineTo(p.x,p.y);c.stroke();last=p
   }
   c.restore()
  }
  c.translate(b.x,b.y);c.rotate(b.angle)
  const w=bright?size*1.23:size
  if(bright){
   c.shadowBlur=9;c.shadowColor=tint
   const f=sin(clock*16+b.i)
   c.strokeStyle='#ffed8b';c.lineWidth=1.3;c.beginPath()
   c.moveTo(0,-w*.48);c.lineTo(7*f,-w*.26);c.lineTo(-5*f,-w*.23);c.lineTo(6*f,5);c.stroke()
  }
  c.drawImage(pics[17],i%3*192,floor(i/3)*192,192,192,-w/2,-w/2,w,w)
  oval(0,w*.34,2,2,['#fff','#61ef87','#59b7ff','#d58fff','#ffac44','#ff4030'][b.q])
  c.restore();return
 }
 for(let j=min(2,b.trail.length-1);j>=0;j--){
  const p=b.trail[j];tile(9,0,2,p.x,p.y,size,false,b.angle,.22-j*.05)
 }
 tile(9,0,floor(clock*11+b.i)%6,b.x,b.y,size,false,b.angle);
}
function sprite(r,x,y,w,f=0,flip=false,a=0,alpha=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(flip?-1:1,1);ctx.globalAlpha=alpha;ctx.drawImage(sheet,floor(f%16)*128,r*128,128,128,-w/2,-w/2,w,w);ctx.restore()}
function oval(x,y,w,h,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()}
function label(t,x,y,col,size){ctx.font='900 '+size+'px system-ui';ctx.lineWidth=4;ctx.strokeStyle='#28232c';ctx.textAlign='center';ctx.strokeText(t,x,y);ctx.fillStyle=col;ctx.fillText(t,x,y)}
function draw(){
let c=ctx,s=S,t=clock,F=t*18%16;c.setTransform(2,0,0,2,0,0);
if(s.field)c.clearRect(0,0,540,760)
if(s.shake>0&&!stillFX())c.translate(3*cos(t*162),3*sin(t*141));
if(!s.field){
c.fillStyle=s.map?'#d4e4df':'#dddcb1';c.fillRect(0,0,540,760);
for(let side of [0,1])for(let i=0;i<53;i++){
let x=side*540,y=i*15,w=57+28*sin(i*.27+side*2)+19*cos(i*4);
oval(x,y,w+21,43,s.map?'#a9c8ce':'#c7cf9e');oval(x,y,w,32,s.map?'#7a9eab':'#abb884')}
for(let i=0;i<78;i++){let x=i*199%537,y=(i*i*23+17)%760;oval(x,y,3,1.6,'#66563419');if(i%4==0){c.strokeStyle='#60653b45';c.lineWidth=1.3;c.beginPath();c.moveTo(x-5,y-4);c.lineTo(x,y);c.lineTo(x+2,y-7);c.lineTo(x+4,y);c.lineTo(x+8,y-4);c.stroke()}}
let shade=c.createLinearGradient(0,0,0,760);shade.addColorStop(0,'#183122aa');shade.addColorStop(.17,'#34433000');shade.addColorStop(.78,'#34433000');shade.addColorStop(1,'#18211eb0');c.fillStyle=shade;c.fillRect(0,0,540,760);
if(!meta.quiet)for(let i=0;i<20;i++){
 let x=(i*63+t*14)%555,y=(i*73+t*(13+i%11))%760;
 oval(x+sin(t+i)*12,y,s.map?2:4,1.6,s.map?'#ffffffbc':'#67824277')
}
}
if(!s.duel){oval(270,712,56,11,'#3c392c49');if(s.hp>0)sprite(21,270,662,127,0)}
for(const z of s.fires){
 oval(z.x,z.y,78,30,'#cd571031');
 for(let i=-1;i<=1;i++)tile(6,3,(floor(t*12)+i+6)%6,z.x+i*43,z.y,88,false,0,.85);
}
for(const m of s.m)if(m.wind>0){
 const progress=1-m.wind/3
 if(m.lord===1){
  for(const dx of [-78,78])battleTile(0,progress,clamp(m.x+dx,35,505),m.y,80,5)
 }else{
  const diameter=m.lord===2?190:149
  if(!s.duel)sealTile(0,progress,home.x,home.y,diameter)
  if(s.duel||m.lord===2||m.lord===3)sealTile(0,progress,s.hero.x,s.hero.y,diameter)
 }
 sealTile(0,progress,m.x,m.y-69,45)
}
for(const m of s.dead){
 unit(m,false,m.age)
 if(!stillFX())window.LinhDesign?.effect(c,'hit-'+(m.b?'boss':'enemy')+'-death-'+'abc'[Math.abs(Math.floor(m.seed||0))%3],m.age*(m.b?1.62:1),m.x,m.y,m.b?148:68)
}
for(const m of s.m)unit(m,false);
for(const p of s.pets){
 if(p.h>0)unit(p,true);
 else if(p.revive>p.duration-.68)unit(p,true,p.duration-p.revive);
 else label('↻ '+Math.ceil(p.revive)+'s',p.baseX,p.baseY,'#adf9dd',14);
}
for(const b of s.blades)if(b.depth<0)blade(b);
let elapsed=s.t-s.at,row=s.mode==='lost'&&s.life<=0?7:elapsed<.46?s.act:s.run?1:0;
let fr=row===7?min(15,floor((clock-s.end)*20)):row===0?floor(t*7)%16:row===1?floor(t*24)%16:floor(elapsed/.46*16);
const hero=s.hero,H=s.mode==='choose'&&!s.w?120:89;
const steps=s.field?.steps,aimLeft=s.field?.aimLeft??(s.face<0),stance=row===7?null:steps?.sample(s.t,155,stillFX(),{x:hero.x,y:hero.y+H*.39,size:H,flip:aimLeft})
oval(hero.x,hero.y+H*.39,H*.29-(stance?.h||0)*.15,7,'#5a9f5377');
c.save()
c.globalAlpha=s.flash>0?.58:1
const painted=steps?.draw(c,stance,H,aimLeft,stillFX(),true)||s.field?.motion?.paint(c,s.field.artRank,s.t,hero.x,hero.y,H,s.face<0,stillFX())
c.restore()
if(!painted){
if(gear(7))tile(16,row,floor(fr/2),hero.x,hero.y,H*1.14,s.face<0,0,s.flash>0?.58:1);
else tile(gear(5)||max(...s.l)>=4?8:0,row+(s.face<0?8:0),fr,hero.x,hero.y,H,false,0,s.flash>0?.58:1);
}
if(s.mode==='play'&&s.ward>s.t)for(const a of [hero,...(s.duel?[]:[home]),...s.pets.filter(p=>p.h>0)])sealTile(3,(s.t*1.6)%1,a.x,a.y,a===home?136:112);
for(const b of s.blades)if(b.depth>=0)blade(b);
s.relicBattle?.draw()
if(s.giant){
 const g=s.giant;tile(9,1,floor(t*14)%6,g.x,g.y,148*min(1,g.t*3),false,g.t<.48?0:atan2(g.ty-g.y,g.tx-g.x)+PI/2)
}
for(const p of s.birds){
 if(skillSheet.naturalWidth)skillFrame(1,stillFX()?3:floor(t*12)%8,p.x,p.y,105,atan2(-1,p.dx))
 else tile(9,3,floor(t*12)%6,p.x,p.y,87,false,atan2(-1,p.dx))
}
for(const d of s.loot){
 const u=clamp((d.age-.31)/.29,0,1)**2;
 const y=(d.y-24*sin(d.age*5))*(1-u)+25*u;
 tile(9,5,d.kind,d.x*(1-u)+[69,355,69,468][d.kind]*u,y,32-15*u,false,0,1-u*.6);
 if(!stillFX()&&window.LinhDesign){
  if(d.age<.31)window.LinhDesign.effect(c,'loot-drop',d.age,d.x,y,42)
  else if(u>.7)window.LinhDesign.effect(c,'loot-bag-flash',(u-.7)*1.3,[69,355,69,468][d.kind],25,55)
 }
 if(d.showQi)c.drawImage(pics[10],(d.x+19)*(1-u)+215*u-12,y-21,24,24)
}
if(!window.LinhDesign?.hp(c,'hero',hero.x-30,hero.y-H*.5-6,60,8,s.life/lifeMax())){
c.fillStyle='#292e25';c.fillRect(hero.x-30,hero.y-H*.5-6,60,7);c.fillStyle='#82c195';c.fillRect(hero.x-29,hero.y-H*.5-5,58*s.life/lifeMax(),5);}
if(!stillFX()&&window.LinhDesign){
 const state=s.immune>s.t?'immune':s.ward>s.t?'shield':s.charge?'charge':null
 if(state)window.LinhDesign.effect(c,'status-'+state,s.t,hero.x+26,hero.y-H*.48,30)
}
for(const p of s.p)if(p.delay<=0){
 if(stance&&(p.row===10||p.row===-1)){
  if(!p.drawHand)p.drawHand=stance.hand
  const u=clamp(-p.delay/.15,0,1)
  c.save();c.translate((p.drawHand[0]-p.x)*(1-u),(p.drawHand[1]-p.y)*(1-u))
 }
 if(s.field?.motion&&p.row===10)window.RealmArt.effect(c,s.field.charmKind===2?10:9,(s.t*4)%1,p.x,p.y,55,cos(p.a)<0)
 else if(p.row===-1){oval(p.x,p.y,10,10,"#579e8866");oval(p.x,p.y,6,6,"#29735e");oval(p.x-1,p.y-1,3,3,"#faffeb")}else if(p.row===10&&rank(6))tile(9,4,floor(t*13)%6,p.x,p.y,57,false,p.a);else if(p.row===10)tile(6,1,floor(t*15)%6,p.x,p.y,45,false,.14*sin(t*18));
 else if(p.model&&window.LinhDesign){
  c.save();c.translate(p.x,p.y);c.rotate(p.a);window.LinhDesign.effect(c,'pu-proj-0'+p.model,s.t%.5,0,0,52);c.restore()
 }else sprite(18,p.x,p.y,52,F,false,p.a);
 if(stance&&(p.row===10||p.row===-1))c.restore()
}
extraDraw(s,t);
for(const z of s.fx){
 if(z.relic){
  const i=z.relic-1,v=z.t/z.d,w=30+14*sin(v*PI)
  c.save();c.globalAlpha=1-v*v;c.translate(z.x,z.y-20*v);c.rotate(.16*sin(v*PI*2))
  c.drawImage(pics[18],i%5*128,floor(i/5)*128,128,128,-w/2,-w/2,w,w)
  c.restore();continue
 }
 const v=z.t/z.d;
 if(z.numberOnly){if(!stillFX())window.LinhDesign?.effect(c,z.numberOnly==='heal'?'status-regen':'status-block',z.t,z.x,z.y,45);window.LinhDesign?.damage(c,z.label,z.x,z.y-38*v,false,v,540,z.numberOnly);continue}
  if(!stillFX()&&window.LinhDesign&&(z.row===27||z.row===47)){
   window.LinhDesign.effect(c,'hit-'+(z.row===27?'explosion':'shield')+'-'+'abc'[Math.floor(Math.abs(z.x))%3],z.t,z.x,z.y,z.size)
   continue
  }
  if(z.realmEffect!=null){if(z.row===29&&window.LinhDesign?.effect(c,'hit-sword-a',v*.3,z.x,z.y,z.size))continue;window.RealmArt.effect(c,z.realmEffect,v,z.x,z.y,z.size);continue}
 if(z.row===51||z.row===53)skillFrame(z.row===51?0:3,min(7,floor(v*8)),hero.x,hero.y,z.size)
 else if(z.row===52){
  // Only stretch the connector. The two end seals retain their proportions.
  const dx=z.ally.x-hero.x,dy=z.ally.y-hero.y,d=hypot(dx,dy),col=min(7,floor(v*8))
  ctx.save();ctx.translate(hero.x,hero.y);ctx.rotate(atan2(dy,dx))
  for(const [x,w,to,width] of [[0,51,-31,51],[51,20,20,d-41],[71,57,d-21,57]]){
   if(width>0)ctx.drawImage(skillSheet,col*128+x,256,w,128,to,-70,width,128)
  }
  ctx.restore()
 }
 else if(z.row===49||z.row===50)battleTile(z.row===49?0:2,v,z.x,z.y,z.size,4)
 else if(z.row===48)tile(15,4,4,z.x,z.y-96*(1-v)**2,100,false,0,1-v*.4);else if(z.row>=40)sealTile(z.row-40,v,z.x,z.y,z.size);else if(z.row===33)tile(9,2,min(5,floor(v*6)),z.x,z.y,z.size,false,0,1-v*.35);else if(z.row>=25)tile(6,z.row-25,min(5,floor(v*6)),z.x,z.y,z.size,false,z.angle,v>.78?(1-v)/.22:1);
 else if(z.kind&&window.LinhDesign&&!stillFX())window.LinhDesign.effect(c,z.kind==='puppet'&&s.field?.puppetId?'pu-impact-0'+s.field.puppetId:'hit-'+(z.critical?'critical':z.kind)+'-'+'abc'[Math.floor(Math.abs(z.x))%3],z.t,z.x,z.y,z.critical?84:54)
 else sprite(z.row,z.x,z.y,z.size,v*16,false,z.angle);
 if(z.label&&!((typeof z.label==='number'||/^−\d+$/.test(z.label))&&window.LinhDesign?.damage(ctx,z.label,z.x+(z.drift||0)*v,z.y-19-43*Math.sin(v*2),z.critical,v,540,typeof z.label==='string'?'hurt':z.kind)))label((z.critical?'✦ ':'')+z.label,z.x+(z.drift||0)*v,z.y-19-43*Math.sin(v*2),z.critical?'#ffbe4e':typeof z.label==='string'?'#ff9e90':'#fff5a3',z.critical?22:15)
}
if(!drawer&&!paused&&++panelTick%6===0)side();


$('wave').textContent=lab?'Thử chiêu':'Đợt '+max(1,s.w)+(s.field?' / 5':s.endless?' / ∞':' / 20');$('score').textContent=s.mode==='rest'?s.offers.length&&meta.priority===3?'Chờ chọn':'▶ '+Math.ceil(s.rest)+'s':'✦ '+s.k;
}

// Run state & progression. A checkpoint deliberately excludes live targets and projectiles.
const fate=i=>S.fates.includes(i),gear=i=>S.gear.includes(i),link=i=>!S.field&&S.chosen.includes(i);
const power=id=>S.relics.find(x=>x.id===id)?.tier||0;
const damageNames=['Kiếm','Phù','Khôi lỗi','Thể','Trận ấn','Pháp bảo','Liên kết'];
function defaults(){
 return {chosen:[],stats:Array(7).fill(0),gear:lab?[]:meta.gear.slice(),fates:[],relics:[],offers:[],fraction:0,
  chests:0,souls:0,cleared:0,earn:0,revived:false,baseKills:0,bonusAd:false,shake:0,stop:0,
  level:lab?0:meta.level,map:lab?0:meta.map,endless:!lab&&meta.endless,zones:[],darts:[],beast:[],count:0}
}
const savedKeys='w l learn k money qi life hp pill pot shield great autoSeal chosen stats gear fates relics offers fraction chests souls cleared revived bonus level map endless'.split(' ');
function checkpoint(){
 if(S.field||lab||!S.w||!['play','rest'].includes(S.mode))return;
 const snap={resting:S.mode==='rest',tab};
 for(const k of savedKeys)snap[k]=S[k];
 meta.save=JSON.parse(JSON.stringify(snap));LS.persist()
}
function resumeRun(){
 if(!LS.valid(meta.save)||lab)return;
 const snap=meta.save;openPane('');S=fresh();
 for(const k of savedKeys)S[k]=JSON.parse(JSON.stringify(snap[k]));
 tab=clamp(snap.tab|0,0,3);paused=false;
 if(snap.resting){S.duel=S.w%5===0;S.mode='rest';S.rest=S.offers.length?9:2.3;S.hero={x:270,y:510};S.end=clock;ui();renderDraft()}
 else {S.w--;start(true)}
}
function settle(){
 if(lab||S.settled)return;
 S.settled=true;if(S.field){window.journey.finish(S.mode==='won',S.k);return}S.earn=floor((S.cleared+floor(S.cleared/5)*2+(S.mode==='won'?10:0))*(S.level===2?1.5:S.level===1?.7:1));
 meta.points+=S.earn;meta.best=max(meta.best,S.cleared);
 if(S.endless)meta.record=max(meta.record,S.cleared);
 if(S.mode==='won')meta.wins++;
 meta.save=null;LS.persist();sound(S.mode==='won'?'chest':'boom')
}
function syncBuild(){
 S.bonus=(S.field?.power||1)*(fate(2)?1.5:1)*(gear(7)?1.1:1);
 S.haste=(fate(11)?.86:1)*(S.map===1?1.08:1);
 S.life=min(S.life,lifeMax());
 if(S.field)return;
 for(let i=0;i<links.length;i++){
  const [a,b,name]=links[i];
  const active=S.l[a]>=2&&S.l[b]>=2&&rank(6*a)&&rank(6*b)
  if(!link(i)&&active){
   S.chosen.push(i);fx(S.hero,44,164,.74);toast(name);sound('rise')
  }
 }
}
function shuffled(pool){
 let out=pool.slice();for(let i=out.length-1;i>0;i--){const j=floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out
}
function rewardWave(){
 const s=S;s.offers=[];
 if(s.w%3===0){
  const pool=fortunes.map((_,i)=>i).filter(i=>(i<8||i===10||gear(({8:1,9:0,11:10})[i]))&&(!fate(i)||i===10));
  const picks=shuffled(pool).slice(0,3).map(id=>({kind:'f',id}));
  while(picks.length<3)picks.push({kind:'f',id:10+picks.length+2});
  s.offers.push(picks)
 }
 if(s.w%5===0){
  s.chests++;
  s.offers.push(shuffled(relics.map((_,i)=>i).filter(i=>i<5||gear(i-3))).slice(0,3)
   .map(id=>({kind:'r',id,tier:min(5,max(1,floor(s.w/5)+floor(random()*3)-1,power(id)+1))})))
 }
 if(s.offers.length){$('message').hidden=true;s.rest=8;renderDraft();sound('chest')}
}
function autoPick(){
 const pool=S.offers[0];if(!pool)return;
 const score=o=>{
  const item=(o.kind==='f'?fortunes:relics)[o.id];
  return (item[o.kind==='f'?3:2]===meta.priority?10:0)+(o.tier||0)+(o.kind==='r'&&power(o.id)===5?-20:0)
 };
 take(pool.indexOf(pool.slice().sort((a,b)=>score(b)-score(a))[0]))
}
let replaceIndex=-1;
function take(n,slot=-1){
 const s=S,o=s.offers[0]?.[n];if(!o||s.mode!=='rest')return;
 if(o.kind==='f'){
  if(o.id<12&&!fate(o.id))s.fates.push(o.id);
  if(o.id===10){s.pot+=2;s.pill+=2}
  if(o.id===12)s.money+=32;
  if(o.id===13){heal(90);s.hp=min(300,s.hp+80)}
  if(o.id===14)s.qi+=45
 }else{
  let i=s.relics.findIndex(x=>x.id===o.id);
  if(i<0)i=s.relics.length<3?s.relics.length:slot>=0?slot:s.relics.findIndex(r=>r.tier===min(...s.relics.map(a=>a.tier)));
  if(slot!==-2&&(slot>=0||!s.relics[i]||s.relics[i].tier<=o.tier))s.relics[i]={id:o.id,tier:o.tier}
  else s.money+=24
 }
 s.offers.shift();replaceIndex=-1;syncBuild();refine();sound('buy');s.rest=s.offers.length?8:0;
 renderDraft();side(true);checkpoint()
}
function refine(){
 if(power(6))for(const n of ['pot','pill'])if(S[n]>3){
  S.money+=(S[n]-3)*(3+power(6));S[n]=3;fx(S.hero,46,98,.45)
 }
}
function symbolIcon(group,i,fallback){
 return window.LinhDesign?.icon(group,i,0,'glyph')||glyph(fallback)
}
function glyph(i,cl=''){
 if(window.LinhDesign&&i>=0&&i<32)return window.LinhDesign.icon(i<24?'arts':'run',i<24?i:i-24,0,'glyph '+cl)
 const art=i>=24&&i<32,skill=i<24,n=art?i-24:i,cols=art?4:6,rows=art?2:skill?4:6;
 return '<i aria-hidden="true" class="glyph '+(art?'arti':skill?'ability':'')+' '+cl+'" style="background-position:'+(n%cols)*100/(cols-1)+'% '+floor(n/cols)*100/(rows-1)+'%"></i>'
}
function action(parent,html,fn,cl=''){
 let b=document.createElement('button');b.innerHTML=html;b.className=cl;b.onclick=fn;$(parent).append(b);return b
}
function renderDraft(){
 const p=S.offers[0];$('draft').hidden=!p||lab||S.mode!=='rest';
 $('options').replaceChildren();if($('draft').hidden)return;
 const isF=p[0].kind==='f';
 $('draftTitle').textContent=replaceIndex>=0?'Thay pháp bảo nào?':isF?'Cơ duyên':'Rương pháp bảo';
 $('chest').innerHTML=isF?glyph(34):'<i class="unbox"></i>';
 if(replaceIndex>=0){
  S.relics.forEach((r,i)=>action('options',glyph(24+r.id)+relics[r.id][0]+'<small>'+tiers[r.tier]+'</small>',()=>take(replaceIndex,i)));
  action('options','Đổi lấy 24 đá',()=>take(replaceIndex,-2),'wide');return
 }
 p.forEach((o,i)=>{
  const data=(isF?fortunes:relics)[o.id];
  const html=(isF?symbolIcon('fortune',o.id,data[2]):glyph(o.id+24))+'<b>'+data[0]+'</b><small>'+(isF?data[1]:tiers[o.tier]+' · '+relicEffect(o.id,o.tier))+'</small>';
  const btn=action('options',html,()=>{
   if(!isF&&!power(o.id)&&S.relics.length===3){replaceIndex=i;S.rest=10;renderDraft()}
   else take(i)
  });
  btn.style.setProperty('--rim',colors[o.tier||1]);btn.style.setProperty('--grade',((o.tier||1)-1)*25+'%')
 })
}
function relicEffect(id,t){
 return [t*5+'% khí','Chắn '+(1+t*.25)+'s mỗi 10s','Nổ '+100*t+' sát thương / 6 hồn','Sét '+85*t+' mỗi 4s','Đánh '+90*t+' và choáng mỗi 6s','Linh thú gây '+80*t+' sát thương','+'+(3+t)+' đá / vật phẩm dư','+'+5*t+' HP người và tượng mỗi 5s'][id]
}
function ledger(){
 $('log').replaceChildren();
 const total=S.stats.reduce((a,b)=>a+b,0)||1;
 for(let i=0;i<7;i++){
  const d=Math.round(S.stats[i]);if(!d)continue;
  action('log',damageNames[i]+'<b>'+d.toLocaleString('vi')+' · '+Math.round(100*d/total)+'%</b>',null,'amount').style.setProperty('--pct',100*d/total+'%')
 }
 S.relics.forEach(r=>action('log',glyph(24+r.id)+relics[r.id][0]+' · '+tiers[r.tier]+'<small>'+relicEffect(r.id,r.tier)+'</small>',null));
 S.fates.forEach(i=>action('log',symbolIcon('fortune',i,fortunes[i][2])+fortunes[i][0]+'<small>'+fortunes[i][1]+'</small>',null));
 links.forEach(([a,b,n,d,img],i)=>action('log',symbolIcon('link',i,img)+(link(i)?'✓ ':'◇ ')+n+'<small>'+names[a]+' + '+names[b]+' · '+d+'</small>',null,link(i)?'live':''));
}
function equip(i){
 if(!meta.owned.includes(i)){
  if(meta.points<unlocks[i][1])return;
  meta.points-=unlocks[i][1];meta.owned.push(i);
  if(i===7){LS.persist();hall();sound('buy');return}
 }
 if(meta.gear.includes(i))meta.gear=meta.gear.filter(x=>x!==i);
 else meta.gear.push(i);
 if(i===8)meta.map=+meta.gear.includes(i);
 if(i===9)meta.level=meta.gear.includes(i)?2:0;
 if(i===11)meta.endless=meta.gear.includes(i);
 meta.gear=Array.from(new Set(meta.gear));LS.persist();sound('buy');hall();if(S.mode==='choose'){S.gear=meta.gear.slice();S.map=meta.map;ui()}
}
function hall(){
 $('perks').replaceChildren();$('renown').innerHTML=(window.LinhDesign?.icon('consumable',4,22)||'')+meta.points+' đạo điểm · Kỷ lục '+meta.best+' đợt';
 $('difficulty').textContent=['Thường','Nhập môn','Luyện ngục'][meta.level];
 $('mapBtn').disabled=!meta.owned.includes(8);
 $('modeBtn').disabled=!meta.owned.includes(11);
 $('mapBtn').textContent=meta.map?'Hàn Cốc':'Linh Sơn';
 $('modeBtn').textContent=meta.endless?'Vô tận':'20 đợt';
 unlocks.forEach(([n,c,img,desc],i)=>{
  const on=meta.gear.includes(i),owned=meta.owned.includes(i);
  const b=action('perks',symbolIcon('unlock',i,img)+'<b>'+n+'</b><small>'+desc+'</small><strong>'+(owned?(on?'✓ Đã bật':'Bật'):c+' ◈')+'</strong>',()=>equip(i),on?'live':'');
  b.disabled=!owned&&meta.points<c
 })
}
function settings(){
 $('sound').textContent=meta.sound?'Âm bật':'Âm tắt';
 $('motion').textContent=meta.quiet?'Giảm động':'Đầy đủ';
 $('priority').textContent=['Công','Thủ','Tài nguyên','Chờ tôi'][meta.priority];
 $('storage').textContent=LS.available?'Tự lưu theo đợt':'Trình duyệt chặn lưu';
 document.body?.classList.toggle('quiet',meta.quiet);
}
$('sound').onclick=()=>{meta.sound=!meta.sound;LS.enable();sound('tap');LS.persist();settings()};
$('priority').onclick=()=>{meta.priority=(meta.priority+1)%4;LS.persist();settings()};
$('motion').onclick=()=>{meta.quiet=!meta.quiet;LS.persist();settings()};
$('difficulty').onclick=()=>{meta.level=(meta.level+1)%(meta.owned.includes(9)?3:2);LS.persist();hall();ui()};
$('mapBtn').onclick=()=>meta.owned.includes(8)?equip(8):null;
$('modeBtn').onclick=()=>meta.owned.includes(11)?equip(11):null;
$('inspect').onclick=$('inventory').onclick=$('detailsBtn').onclick=()=>openPane('build');
$('toHall').onclick=$('career').onclick=$('hallBtn').onclick=()=>openPane('hall');
$('resume').onclick=resumeRun;
$('skip').onclick=autoPick;
function hud(){
 let s=S;
 $('hpDelay').style.width=100*s.life/lifeMax()+'%';$('spDelay').style.width=s.hp/3+'%';
 $('victory').hidden=s.mode!=='won';
 const badge=[link(4),s.ward>s.t,fate(6),fate(5)&&!s.revived,s.chosen.length>0,power(0)>0,s.m.some(e=>e.wind>0)];
 const flags=badge.join();
 if($('buffs')._flags!==flags){
  $('buffs').innerHTML=badge.map((v,i)=>v?'<i title="'+['Lửa','Hộ ấn','Ma đạo','Nghịch mệnh','Liên kết','Tụ linh','Báo nguy'][i]+'" style="background-position:'+i*100/7+'% 0"></i>':'').join('');
  $('buffs')._flags=flags
 }
 $('trail').style.width=(s.endless?(s.w-1)%20+1:s.w)*(s.field?20:5)+'%';
 $('inventory').hidden=!s.w||lab;
 const inventoryKey=s.relics.map(r=>r.id+':'+r.tier).join(',');
 if($('inventory')._key!==inventoryKey){
 $('inventory')._key=inventoryKey;
 $('inventory').innerHTML=[0,1,2].map(i=>s.relics[i]?glyph(24+s.relics[i].id):'<i>＋</i>').join('');
 [...($('inventory').children||[])].forEach((a,i)=>a.style.setProperty('--rim',colors[s.relics[i]?.tier||0]));
 }
 if(s.mode==='won'||s.mode==='lost'){
  const top=s.stats.indexOf(max(...s.stats));
  $('recap').innerHTML=s.l.map((n,i)=>n?symbolIcon('branch',i,i*6)+'<b>'+n+'</b>':'').join('')+'<small>'+damageNames[top]+' · '+Math.round(100*s.stats[top]/max(1,s.stats.reduce((a,b)=>a+b,0)))+'%</small>'
 }
 $('portrait').style.setProperty('--rim',colors[max(...s.l)]);
 $('low').hidden=s.mode!=='play'||s.life>lifeMax()*.25;
 $('draft').hidden=paused||!s.offers.length||lab||s.mode!=='rest';
 $('endStats').hidden=!['won','lost'].includes(s.mode)||lab;
 $('endInfo').textContent='+'+s.earn+' đạo điểm · '+Math.round(s.stats.reduce((a,b)=>a+b,0)).toLocaleString('vi')+' sát thương';
 $('launch').hidden=s.mode!=='choose';
 $('resume').textContent='▶ Đợt '+(meta.save?.w||1);$('resume').hidden=!meta.save;
 $('setup').textContent=(meta.map?'Hàn Cốc':'Linh Sơn')+' · '+['Thường','Nhập môn','Luyện ngục'][meta.level]+' · '+(meta.endless?'∞':'20 đợt');
 $('ad').hidden=!canReward()||!s.earn||s.bonusAd;
}
function canReward(){return typeof globalThis.LinhSonReward?.show==='function'&&globalThis.LinhSonReward?.ready===true}
$('ad').onclick=async()=>{
 const s=S;
 if(lab||!s.settled||!s.earn||s.bonusAd||s.adPending||!canReward())return;
 s.adPending=true;
 try{
  const result=await globalThis.LinhSonReward.show('result_bonus');
  if(S===s&&result?.earned===true&&!s.bonusAd){meta.points+=s.earn;s.earn*=2;s.bonusAd=true;LS.persist();hud()}
 }catch{toast('Chưa có video')}finally{s.adPending=false}
};


if(typeof window!=='undefined'){
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&S&&!S.field&&!lab&&['rest','play'].includes(S.mode)&&!paused&&!drawer&&!viewing)toggle()
 });
 document.addEventListener('click',e=>{const btn=e.target.closest('button');if(btn){const cmd=btn.dataset?.r||'';sound(cmd.startsWith('tab')?'open':cmd==='close'?'close':'tap')}},true)
}
let last=0;
function loop(ms){
 let dt=min(.05,(ms-last)/1000);last=ms;
 if(viewing){preview(dt);requestAnimationFrame(loop);return}
 if($('game').parentElement?.hidden&&!S.field){requestAnimationFrame(loop);return}
 if(S.field&&S.intro>0){
  S.intro=max(0,S.intro-dt)
  if(!$('game').parentElement?.hidden)draw()
  requestAnimationFrame(loop);return
 }
 if(!drawer&&!paused){
  if(S.stop>0&&!meta.quiet){S.stop=max(0,S.stop-dt);draw();requestAnimationFrame(loop);return}
  clock+=dt*rate;S.shake=max(0,S.shake-dt);S.banner=max(0,S.banner-dt);
  if(S.displayMoney!==S.money){S.displayMoney+=(S.money>S.displayMoney?1:-1)*Math.ceil(Math.abs(S.money-S.displayMoney)*.33);$('coins').textContent=S.displayMoney}
  if(S.mode==='rest'){S.fx=S.fx.filter(z=>(z.t+=dt)<z.d);S.soulTrail=[]}
  if(S.offers.length)$('countdown').textContent=meta.priority===3?'Chờ chọn':Math.ceil(S.rest)+'s';
  if((toastTime-=dt)<=0)$('message').hidden=true;
  if(S.mode==='rest'&&(!S.offers.length||meta.priority!==3)&&(S.rest-=dt)<=0){
   if(S.offers.length)autoPick();else start()
  }
  for(let i=0;i<rate*3&&S.mode==='play';i++)update(dt/3)
 }
 if(!$('game').parentElement?.hidden)draw();requestAnimationFrame(loop)
}
let loaded=false;
window.fieldEngine={
 names,arts,glyph,ready:()=>loaded,
 prepare(kit,resume){
  if(!loader)return false
  const ids=[...Object.keys(kit.effects).map(Number),...kit.tools]
  if(kit.thunder)ids.push(11)
  const sheets=ids.length?[...battleAssets,spritePaths[19],...loader.relics(ids)]:battleAssets
  return loader.ensure('Đang chuẩn bị trận đấu',sheets,resume)
 },
 formation(){
  const k=S?.field?.kit
  return k?.blades.length?' · '+(k.blades.length-k.guards)+' công '+k.guards+' thủ':''
 },
 remaining:()=>Math.max(0,Math.ceil(60-S.t)),status:()=>S?.mode,wave:()=>S?.w||0,
 tower(){reset();rate=1;$('speed').textContent='1×';ui()},
 leave(){if(!S?.field)checkpoint();reset();rate=1},
 run(field,l,learn,intro=0){
  reset();rate=2;$('speed').textContent='2×';S.field=field;S.intro=intro;S.l=l.slice();S.learn=learn.slice();S.level=0;S.endless=false;
  S.gear=[];S.map=0;S.life=lifeMax();S.money=0;start()
  if(field.trial){
   S.w=5;S.left=9;S.life=lifeMax();S.pill=0;rate=1;$('speed').textContent='1×'
   spawnEnemy();S.left--;S.m[0].x=270;S.m[0].y=115;S.spawn=1
   ui()
  }
  if(field.kit&&window.relicBattle)S.relicBattle=window.relicBattle(S,{ctx,pics,dist,deal,heal,lifeMax,stillFX,playRate:()=>rate})
 }
};
const battleAssets=['skill_proofs','battle_fx','ui_status','ui_buttons','ui_rewards'].map(n=>'assets/sprites/'+n+'.png')
const baseAssets=[...spritePaths.slice(0,19),'assets/sprites/worldland.jpg','assets/sprites/meadow.jpg',...['work','flight','ride','terrain','hud-paper','hud-dock','valley','world','world_fx','garden','ui_fx','ui_resources'].map(n=>'assets/sprites/'+n+'.png')]
Promise.all(loader?[loader.load('Đang tải toàn bộ Linh Sơn',baseAssets,true)]:pics.map(p=>p.decode())).then(()=>{bake();settings();reset();loaded=true;requestAnimationFrame(loop)}).catch(e=>{$('title').textContent='Không tải được hình ảnh';$('sub').textContent='Giữ thư mục assets cạnh index.html rồi mở lại game. '+e.message});

})();
