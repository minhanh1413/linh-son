window.armoryUI=({testing,get,btn,line,title,modal,note,close,art,go,render,save,commit,engine,chapters,bosses})=>{
 const A=window.Armory,E=()=>get().equipmentV1
 const colors=['#887d6c','#258451','#2976aa','#8052a9','#bf661b','#b62c24'],grades=['Phàm','Linh','Huyền','Địa','Thiên','Cổ']
 const bookName='Thiên Nam Đệ Nhất Kiếm Tu'
 const action=(cmd,label,cl='plain',disabled=false)=>btn('eq:'+cmd,label,cl,disabled)
 const popup=html=>{modal('armory',html);document.getElementById('popup').scrollTop=0}
 const icon=(i,s=54,blade=false)=>{
  if(window.LinhDesign)return window.LinhDesign.icon(blade?'sword':'relic',i+1,s,'eqArt'+(blade?' eqSword':''))
  const cols=blade?3:5,rows=blade?3:4
  return `<i class="eqArt ${blade?'eqSword':''} ${blade&&i===8?'eqCrown':''}" style="width:${s}px;height:${s}px;background-position:${i%cols*100/(cols-1)}% ${Math.floor(i/cols)*100/(rows-1)}%"></i>`
 }
 const pic=(x,s)=>{
  if(x.b===11)return icon(8,s,true)
  if(!x.b||!window.LinhDesign||s<64)return icon((x.k||x.b)-1,s,!!x.k)
  const mark=(v,cl)=>window.LinhDesign.icon('inlay',v,Math.round(s*(cl==='primary'?.23:.16)),'inlay '+cl)
  return window.LinhDesign.icon('relic',x.b,s,'eqArt engraved',mark(x.a,'primary')+(s>=90?mark(x.c,'secondary'):''))
 }
 const unit=k=>k==='hp'?'':k==='regen'?' HP/s':'%'
 const lines=x=>Object.entries(x.lines).map(([k,n])=>A.labels[k]+' +'+n+unit(k)).join(' · ')
 const grade=x=>`<b style="color:${colors[x.q]}">${x.b===11?'Cổ · Chí bảo':grades[x.q]}</b>`
 const mat=(i,s=38)=>window.LinhDesign?.icon('material',i,s,'eqArt')||art(26,s)
 const item=id=>E().items.find(x=>x.id===id)
 let filter=-1,tab=E().items.length?0:2,b=1,a=2,c=3,sequence=0,pending=null
 function orbit(blades=A.build(get()).blades){
  return blades.map((x,j)=>{
   const outer=j>=6,n=outer?blades.length-6:Math.min(6,blades.length)
   const t=(outer?j-5.5:j)/n
   return `<span class="eqOrbit ${outer?'far':''}" style="--phase:${-t};--angle:${360*t}deg;opacity:${x.ghost?.52:1}">${pic(x,outer?32:38)}</span>`
  }).join('')
 }
 function summary(p){
  const {real,extra,guards,thunder}=A.build(p),free=real+extra-guards
  return 'Thần thức '+A.used(p)+' / '+A.capacity(p)+' · Còn '+(A.capacity(p)-A.used(p))+
   '<br>'+real+' thật + '+extra+' phụ · '+guards+' thủ · '+free+(p.active[3]&&free<4?'/4':'')+' rảnh'+(thunder?'<br>Phong Vân Kiếm ×'+thunder+' · '+thunder+' lượt lôi khi vào trận':'')
 }
 function stats(){
  const p=get(),kit=A.build(p),base={hp:200+(p.active[18]?p.learn[18]*50:0),crit:6,cd:170}
  const power=1.35+.09*p.lv
  popup(title('Ngự kiếm',summary(p))+'<div class="eqDemo">'+orbit()+'<b>御</b></div>'+
   A.worn(p).map(row).join('')+action('tab:0','Chọn phi kiếm','solid')+action('tab:1','Chọn pháp bảo')+
   '<h3>Chỉ số khi vào trận</h3><small>Gốc + từ đồ → tổng sau giới hạn</small>'+
   Object.keys(kit.stats).map(k=>{
    const n=base[k]||0,v=kit.stats[k],raw=kit.raw[k]
    const sources=A.worn(p).filter(x=>x.lines[k]||x.b===3&&k==='speed'||x.b===7&&k==='haste')
    return line(A.labels[k],k==='atk'?power.toFixed(2)+' × (1 + '+raw+'%) → '+(power*(1+v/100)).toFixed(2):n+' + '+A.round(raw)+' → '+A.round(n+v)+unit(k))+
     (sources.length?'<small>'+sources.map(A.name).join(' · ')+'</small>':'')
   }).join(''))
 }
 function row(x){
  const pos=E().worn.indexOf(x.id)
  return action('item:'+x.id,pic(x,50)+'<span>'+A.name(x)+(x.b===11?' #'+x.id:'')+(x.locked?' ◆':'')+
    '<small>'+grade(x)+(A.portable(x.b)?' · Dùng từ túi':' · '+x.cost+' thần thức')+(x.power?' · '+x.power+' uy lực':'')+'</small></span><b>'+(pos<0?'›':'✓')+'</b>','listrow eqRow')
 }
 function slot(cmd,name,image,count,q=0,worn=false){
  const label=name+' ×'+count+(worn?' · Đang trang bị':'')
  const design=window.LinhDesign
  const layers=design?design.frame(['base','rim','corners',...(worn?['equipped']:[]),'count'],q)+design.overlay(q,cmd):''
  return `<button data-tier="${q}" class="bagSlot${design?' waveFrame':''}${worn?' equipped':''}${count?'':' absent'}" data-do="${cmd}" aria-label="${label}" style="--grade:${colors[q]}">${image}${layers}<b>${count}</b></button>`
 }
 function portrait(image,kind,name,body,color='#286255'){
  return `<section class="eqPortrait" style="--quality:${color}"><div class="itemRing">${image}</div><div class="kind">${kind}</div><h3>${name}</h3>${body}</section>`
 }
 function bag(){
  const e=E(),p=get()
  const header=title('Túi trữ vật',e.items.length+' / 120 ô đã dùng'+(e.pending.length?' · '+e.pending.length+' chờ nhận':'')+(e.items.length>=120?' · Phân giải kiếm để tiếp tục Auto':''))
   +'<div class="offer eqTabs">'+['Phi kiếm','Pháp bảo','Vật liệu','Bí văn'].map((t,i)=>action('tab:'+i,t,i===tab?'chosen':'')).join('')+'</div>'
  const grid=slots=>'<div class="bagGrid">'+slots+'</div>'
  if(tab===3)return header+(e.book?grid(slot('eq:read:'+e.page,bookName,window.LinhDesign?.icon('consumable',3,54,'eqArt')||icon(19),1,4)):'Thắng Rừng yêu thú lần đầu để nhận bí văn.')
  if(tab===2)return header+grid(A.mats.slice(1).map((n,j)=>slot('eq:mat:'+(j+1),n,mat(j+1),A.stock(p,j+1))).join(''))
  const list=e.items.filter(x=>(tab?x.b:x.k)&&(filter<0||filter===x.q)).sort((x,y)=>Number(e.worn.includes(y.id))-Number(e.worn.includes(x.id))||y.q-x.q||y.id-x.id)
  // A worn blade has a unique combat order. Keep its controls individually addressable.
  const stacks=new Map()
  for(const x of list){
   const worn=e.worn.includes(x.id)
   const key=worn?x.id:JSON.stringify([x.k,x.b,x.a,x.c,x.q,x.power,x.cost,x.locked,x.specialId,Object.entries(x.lines).sort()])
   if(!stacks.has(key))stacks.set(key,{x,worn,count:0})
   stacks.get(key).count++
  }
  const slots=Array.from(stacks.values(),({x,worn,count})=>slot('eq:item:'+x.id,A.name(x),pic(x,64),count,x.q,worn)).join('')
  return header+'<div class="bagTools">'+action('stats','Thần thức · '+A.used(p)+' / '+A.capacity(p)+'　›','plain')+
   (tab&&e.forest?action('forge','Lò luyện','plain'):'')+'</div>'+
   '<div class="offer grades">'+['Tất cả',...grades].map((n,i)=>action('filter:'+(i-1),n,filter===i-1?'chosen':'')).join('')+'</div>'+
   (slots?grid(slots):filter>=0?'Chưa có món thuộc phẩm này.':tab?'Thắng Rừng yêu thú để mở Lò luyện.':'Thắng Rừng yêu thú lần đầu để nhận Thanh Trúc Kiếm.')+
   (testing&&tab?btn('trial:0','Thử cả bộ đang đeo','plain')+'<a class="eqShowcase" href="relic-preview.html">Xem chuyển động 11 pháp bảo</a>':'')
 }
 function info(x){
  const skill=x.b?A.skills[x.b]:null
  const desc=skill?'<p><b>'+skill[0]+'</b> · '+(skill[1]?skill[1]+' giây':'1 lần/trận')+'<br>'+skill[2]+'</p>':''
  return portrait(pic(x,104),grade(x)+(E().worn.includes(x.id)?' · Đang đeo':''),A.name(x),
   (A.portable(x.b)?'Không cần trang bị':x.cost+' thần thức')+(x.power?' · '+x.power+' uy lực':'')+
   '<p class="itemLines">'+lines(x)+'</p>'+(x.b?'<b>'+A.relics[x.b][4]+'</b>':'')+desc,colors[x.q])
 }
 function projection(op,id,old){
  const p=JSON.parse(JSON.stringify(get()))
  try{
   const result=A.change(p,op,id,old)
   return 'Sau đổi · '+A.used(p)+' / '+A.capacity(p)+' thần thức · '+p.swordCount+' kiếm'+(result.disabled.length?' · Ngừng '+result.disabled.map(i=>engine.arts[i][0]).join(', '):'')
  }catch(err){return err.message}
 }
 function detail(x){
  if(!x)return note('Không còn trong túi')
  const test=testing&&x.b?btn('trial:'+x.id,'Thử riêng với Ma Tôn','solid'):''
  if(A.portable(x.b))return popup(info(x)+test+'<small>Kỹ năng tự hiện bên trái từ trận kế tiếp. Dùng xong vẫn giữ vật phẩm.</small>')
  const worn=E().worn.includes(x.id),id=x.id
  const change=projection(worn?'off':'wear',id)
  popup(info(x)+'<small>'+change+'<br>Thay đổi áp dụng từ trận kế tiếp</small>'+
   (worn?action('off:'+id,'Tháo','solid')+(x.power?action('first:'+id,'Đưa lên đầu'):''):
    action('wear:'+id,'Trang bị','solid')+(E().worn.length?action('swap:'+id,'Đổi với món đang đeo'):''))+
   (x.k&&x.k!==9?action('lock:'+id,x.locked?'Mở khóa':'Khóa')+(!worn&&!x.locked?action('break:'+id,'Phân giải · +'+A.ore[x.q]+' quặng') :''):'')+test)
 }
 function swap(id){
  popup(title('Thay bằng '+A.name(item(id)),lines(item(id)))+A.worn(get()).map(x=>
   action('wear:'+id+':'+x.id,pic(x,46)+'<span>'+A.name(x)+'<small>'+lines(x)+'<br>'+projection('wear',id,x.id)+'</small></span>','listrow')).join(''))
 }
 function apply(args,confirmed=false){
  const [op,id]=args
  try{
   const draft=JSON.parse(JSON.stringify(get()))
   const {disabled=[],item:made}=A.change(draft,...args)
   if(!confirmed&&(op==='break'||disabled.length)){
    pending={args,token:++sequence,signature:JSON.stringify([E().worn,get().active])}
    return popup(title(op==='break'?'Phân giải '+A.name(item(id))+'?':'Ngừng chiêu?',op==='break'?'Nhận '+A.ore[item(id).q]+' linh quặng. Không thể hoàn tác.':disabled.map(i=>engine.arts[i][0]).join(', ')+' sẽ ngừng. Giữ nguyên cấp đã học.')+action('yes:'+sequence,'Xác nhận','solid')+action('item:'+id,'Hủy'))
   }
   try{commit(draft)}catch{return note('Không lưu được · Đã hủy thao tác')}
   pending=null;render()
   if(made){filter=-1;LS.sound('forge');detail(made)
    if(window.lifeAnimation&&!get().quiet&&!get().low&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
     const ring=document.querySelector('#popup .itemRing')
     ring?.parentElement.classList.add('revealItem')
     window.lifeAnimation('forge',ring)
    }
   }
   else if(op==='lock')detail(item(id))
   else{close();note(op==='break'?'Đã phân giải':'Đã cập nhật · '+get().swordCount+' phi kiếm')}
  }catch(err){note(err.message)}
 }
 function mark(x,rank){
  const i=E().pin
  return i===1||i===3?x.type==='ore':i>=4&&i<=6?x.m===i:i===7?x.type==='mob':i>=8?x.type==='gate'||x.type==='boss'&&rank%4===i-8:false
 }
 function pin(i){
  const p=get()
  p.target=i===2?6:-1;E().pin=i;p.filter=0;save();go(2)
  note(i===0||i===7?'Thắng Rừng yêu thú':i===2?'Thanh Trúc · Dược viên hoặc linh thảo':i>=8?bosses[i-8]+' · Cổng ải '+(i-7)+' hoặc '+(i-3):i===1||i===3?'Thu thập ở mỏ Linh quặng':'Tìm '+A.mats[i]+' trên bản đồ')
 }
 function preview(){
  const p=get(),{fees,item:x,chapter}=A.recipe(b,a,c)
  const ids=Object.keys(fees).map(Number),missing=ids.find(i=>A.stock(p,i)<fees[i])
  const C=window.LinhCraft,rows=C?A.botanical(b,fees):[]
  const needPlant=C&&!C.enough(p,rows)&&(rows.find(([h,n,y])=>C.usable(p,h,y)<n)||rows.find(r=>r[0]===6))
  const flowers=rows.map(([h,n,y=10])=>btn('sow:'+h,C.herbs[h]+' ≥'+y+' năm · '+C.usable(p,h,y)+'/'+n,C.usable(p,h,y)<n?'eqNeed':'plain')).join('')
  const cost=flowers+ids.filter(i=>!C||i!==2).map(i=>action('pin:'+i,mat(i,30)+A.mats[i]+' '+A.stock(p,i)+'/'+fees[i],A.stock(p,i)<fees[i]?'eqNeed':'')).join('')
  const next=A.portable(b)&&E().items.some(y=>y.b===b)?'Đã có trong túi':E().items.length>=120?action('tab:0','Túi đầy · Phân giải kiếm','solid'):!E().forest?action('pin:7','Đến Rừng yêu thú','solid'):p.chapter<chapter?btn('gate','Cần vượt ải '+chapter+' · Đi lịch luyện','solid'):needPlant?btn('sow:'+needPlant[0],'Trồng '+C.herbs[needPlant[0]],'solid'):missing!==undefined?action('pin:'+missing,'Tìm '+A.mats[missing],'solid'):action('craft:'+b+':'+a+':'+c+':'+(++sequence),'Luyện và cất vào túi','solid')
  return info(x)+'<div class="eqCosts">'+cost+'</div>'+next
 }
 function forge(){
  const pick=(cmd,image,name,on)=>action(cmd,image,on?'chosen':'').replace('<button','<button aria-label="'+name+'" title="'+name+'"')
  const picker=(name,cmd,selected)=>'<h3>'+name+' · '+A.mats[selected]+'</h3><div class="offer">'+[2,3,4,5,6].map(i=>pick(cmd+':'+i,mat(i,36),A.mats[i],i===selected)).join('')+'</div>'
  const relic=(i,size)=>i===11?icon(8,size,true):icon(i-1,size)
  popup('<div class="foundry"><div class="relicStage">'+pic({b,a,c},98)+'<b>'+A.relics[b][0]+'</b></div>'+
   '<div class="eqGrid">'+A.relics.slice(1).map((r,i)=>pick('forge:'+(i+1),relic(i+1,40),r[0],b===i+1)).join('')+'</div>'+
   (b===11?'':picker('Chủ liệu ×3','main',a)+picker('Phụ liệu ×2','sub',c))+preview()+'</div>')
  const strip=document.getElementById('popup').querySelector?.('.foundry .eqGrid')
  if(strip)strip.scrollLeft=Math.max(0,(b-1)*65-strip.clientWidth/2+30)
 }

 const lore=[
  "Chọn đốt Thanh Trúc thẳng. Chẻ theo thớ, ép quanh sống Huyền Thiết, giữ một đốt nơi chuôi. Kiếm nhẹ, dễ gọi về.",
  "Hong khô Tùng Chi, ghép hai nửa ôm lõi Hoàng Tinh. Để nguyên đường vân nơi tay nắm, khí theo đó trở về thân.",
  "Gấp Huyền Thiết thành nhiều lớp, lấy Hàn Ngọc làm nguội sống kiếm. Đừng mài quá mỏng, bản dày mới đỡ được lực.",
  "Hứng sương trên Bạch Liên, hòa cùng bột Hàn Ngọc. Phủ lên kiếm khi ánh lò vừa tắt, giữ một giọt nơi đốc kiếm.",
  "Rắc Xích Sa lên phôi Huyền Thiết, nung đến khi đường son liền một mạch. Rèn lưỡi ngắn để dồn lực vào mũi.",
  "Uốn Thanh Trúc theo dáng mây rồi bọc thép mỏng. Soi qua Hàn Ngọc, nơi ánh sáng tụ lại chính là điểm đặt mũi.",
  "Khắc hai rãnh song song lên phôi Huyền Thiết. Điền Xích Sa và Hồ Tâm vào giữa, giữ khe hở đến tận đầu kiếm.",
  "Nghiền Sơn Tủy cùng Hoàng Tinh, ép vào lõi Huyền Thiết. Giữ vai vuông và sống rộng, lấy sức nặng trấn thân.",
  "Chọn đốt trúc đã chịu lôi kiếp. Rút tơ vàng dọc sống kiếm, để trống một vòng ở đốc. Khi gió xuyên qua vòng ngọc, điện chạy giữa các đốt mà không làm cháy lá."
]
 function read(i){
  if(!E().book||i<0||i>20)return
  const e=E();e.page=i;if(!e.seen.includes(i))e.seen.push(i);save()
  const index=[0,1,10,11],ch=i===0?0:i<10?1:i===10?2:3
  let text=''
  if(i===0)text='<p>Năm ấy ở Thiên Nam, ta thắng trận đầu bằng một thanh kiếm trúc. Đến khi có bốn thanh, ta thua. Hai thanh còn giữ bên mình, hai thanh đã bay đi. Ta gọi đại kiếm giữa lúc chẳng còn lấy một thanh rảnh.</p>'+
    '<div class="eqDemo">'+orbit()+'<b>御</b></div>'+summary(get())+
    '<p>Mỗi chiêu tốn một điểm thần thức. Kiếm thuẫn cần ít nhất hai thanh, giữ một nửa làm khiên và luôn giữ tối thiểu hai. Đại kiếm thuật mượn bốn thanh rảnh. Kiếm phụ lấy 65% uy lực thanh đầu, mất khi tháo kiếm thật cuối cùng.</p>'+action('stats','Xem bộ đang đeo')
  else if(i<10){
   const s=A.swords[i],x=E().items.find(x=>i===9?x.b===11:x.k===i)
   text=info(A.sword(i,i===9?5:0))+'<p>'+lore[i-1]+'</p><p>'+(i===9?'Kiếm pháp bảo phẩm đỏ. Vượt Trụy Ma Cốc nhận thanh đầu, luyện thêm tại lò. Mỗi thanh thật cho thêm một lượt Tịch Tà Thần Lôi.':(s[1]?'Sau khi vượt '+chapters[s[1]-1]:'Từ đầu hành trình')+', có thể nhặt khi thắng Rừng, ải hoặc boss.')+'</p>'+
    (i===9?action('forge:11','Luyện Phong Vân Kiếm'):'')+(x?action('item:'+x.id,'Xem kiếm trong túi'):get().chapter<s[1]?btn('gate','Đến ải tiếp theo','plain'):action('pin:7','Ghim Rừng yêu thú'))
  }else if(i===10){
   const sample=(m,n)=>{const x=A.recipe(1,m,n).item;return '<p><b>'+A.name(x)+'</b><br>'+lines(x)+'</p>'}
   text='<p>Ba phần chủ liệu đặt tên và định tính. Hai phần phụ liệu bổ trợ. Đổi thứ tự, khí chất cũng đổi theo.</p>'+sample(2,3)+sample(3,2)+[2,3,4,5,6].map(j=>action('pin:'+j,mat(j)+A.mats[j])).join('')
  }else{
   b=i-10
   text=preview()+action('forge:'+b,'Chọn chất trong lò')
  }
  popup('<article class="eqScroll">'+title(bookName,'Bí văn cổ · '+(i+1)+' / 21')+
   '<div class="offer">'+['Ngự kiếm','Cửu kiếm','Ngũ chất','Thập bảo'].map((v,j)=>action('read:'+index[j],v,j===ch?'chosen':'')).join('')+'</div>'+text+
   '<div class="offer">'+action('read:'+(i-1),'‹ Trước','plain',!i)+action('read:'+(i+1),'Sau ›','plain',i===20)+'</div></article>')
 }
 function act(cmd){
  const [,op,...parts]=cmd.split(':'),[i,j,k,t]=parts.map(Number)
  switch(op){
   case 'filter':filter=i;return render()
   case 'tab':filter=-1;tab=i;return go(4)
   case 'mat':return popup(portrait(mat(i,92),'Vật liệu',A.mats[i],'Đang có ×'+A.stock(get(),i)+'<p>Nguyên liệu luyện pháp bảo.</p>')+action('pin:'+i,'Tìm trên bản đồ','solid'))
   case 'pin':return pin(i)
   case 'read':return read(i)
   case 'stats':return stats()
   case 'swap':return swap(i)
   case 'item':return detail(item(i))
   case 'forge':if(i)b=i;return forge()
   case 'main':if(i===c)c=a;a=i;return forge()
   case 'sub':if(i===a)a=c;c=i;return forge()
   case 'craft':if(t!==sequence)return;sequence++;return apply([op,i,j,k])
   case 'yes':{
    const old=pending;pending=null
    if(old?.token!==i||old.signature!==JSON.stringify([E().worn,get().active]))return note('Hãy kiểm tra lại bộ đang đeo')
    return apply(old.args,true)
   }
   default:return apply([op,i,j])
  }
 }
 const drop=x=>action('item:'+x.id,pic(x,38)+grade(x)+' '+A.name(x)+' ›','eqDrop')
 return {act,slot,portrait,icon,mark,orbit,bag,drop,materials:()=>tab===2}
}
