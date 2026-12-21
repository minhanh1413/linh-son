// Personal equipment. Never reads or writes sword bags, presets or spirit.
const PersonalGear=(()=>{
 const slots=['Áo','Mũ','Giày','Nhẫn','Ngọc bội','Vòng cổ','Dây đai','Giáp trong']
 const grades=['Phàm','Linh','Huyền','Địa','Thiên','Cổ','Tiên','Thần','Thánh','Đạo','Hỗn Độn','Hồng Mông','Vô Cực']
 const max=6+(grades.length-5)*5
 const grade=r=>r<=6?r-1:5+Math.floor((r-7)/5)
 const stars=r=>r<=6?0:1+(r-7)%5
 const label=r=>grades[grade(r)]+(stars(r)?' '+stars(r)+'★':'')
 const odds=[2,8,20,35,25,10]
 function rates(level){
  const out={}
  odds.forEach((v,i)=>{const rank=Math.max(1,Math.min(max,level)-i);out[rank]=(out[rank]||0)+v})
  return out
 }
 const names=['Sinh lực','Phòng ngự','Tốc đánh','Bạo kích','Hồi phục','Công','Bạo thương']
 const main=[0,1,2,3,4,5,0,1]
 const scale=[1.6,2,.6,.8,3,1.6,2]
 function lines(x){
  const a=Array(7).fill(0)
  if(x){
   const v=(1+.095*(x.rank-1))*(1+.018*(x.lv-1))*x.roll/100
   a[main[x.slot]]=v*scale[main[x.slot]]
   if(x.rank>1)a[x.sub]=v*scale[x.sub]*.4
  }
  return a.map(n=>Math.round(n*100)/100)
 }
 const score=x=>x?Math.round((1+.095*(x.rank-1))*(1+.018*(x.lv-1))*x.roll*(x.rank>1?1.4:1)):0
 const reward=x=>[x.rank*2+x.lv,1+grade(x.rank)]
 const between=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b
 function rankFor(level,roll){
  let p=roll*100
  return Math.max(1,Math.min(max,level)-odds.findIndex(v=>(p-=v)<0))
 }
 function attach(s,credit,rng=Math.random){
  const g=s.personal??={worn:Array(8).fill(null),pending:Array(8).fill(null),seq:0,essence:0}
  const ids=new Set()
  if(!between(g.seq,0,1e12)||!between(g.essence,0,1e14))throw Error('Trang bị lỗi')
  for(const list of [g.worn,g.pending]){
   if(!Array.isArray(list)||list.length!==8)throw Error('Thiếu ô trang bị')
   for(const [i,x] of list.entries())if(x!==null){
    if(x.slot!==i||!between(x.id,1,g.seq)||ids.has(x.id)||!between(x.rank,1,Math.min(s.level,max))||
     !between(x.lv,1,30)||!between(x.roll,90,100)||!between(x.sub,0,6)||x.sub===main[i])throw Error('Trang bị lỗi')
    ids.add(x.id)
   }
  }
  let cached,base,last
  function stats(b){
   if(base===b)return cached
   base=b
   if(!g.worn.some(Boolean))return cached=b
   const [hp,def,speed,crit,regen,atk,cd]=g.worn.map(lines).reduce((a,v)=>a.map((n,i)=>n+v[i]))
   const mul=(n,k)=>+(n*(1+k/100)).toFixed(3)
   return cached={...b,hp:mul(b.hp,hp),def:mul(b.def,def),atk:mul(b.atk,atk),speed:mul(b.speed,speed),
    crit:+(b.crit+crit).toFixed(2),regen:mul(b.regen,regen),critDamage:+(b.critDamage+cd/100).toFixed(4)}
  }
  function scrap(x){
   const [gold,dust]=reward(x)
   g.essence+=dust
   credit?.(gold)
  }
  const pick=n=>Math.floor(rng()*n)
  function drop(){
   const rank=rankFor(s.level,rng())
   const slot=pick(8),sub=pick(6),old=g.pending[slot]
   const x={id:++g.seq,slot,rank,lv:1+5*(s.mapId-1)+pick(5),roll:90+pick(11),sub:sub+Number(sub>=main[slot])}
   if(old&&score(old)>=score(x)){scrap(x);return}
   if(old)scrap(old)
   return last=g.pending[slot]=x
  }
  function loot(source){
   last=null
   if(source==='first'||rng()<({boss:.3,elite:.05,repeat:.2,normal:.005}[source]||0)){
    const n=source==='first'?2+pick(2):source==='boss'?1+pick(2):1
    for(let i=0;i<n;i++)drop()
   }
   return last
  }
  function resolve(i,id,equip){
   const x=g.pending[i]
   if(!x||id!==x.id)return false
   const removed=equip?g.worn[i]:x
   if(removed)scrap(removed)
   if(equip){g.worn[i]=x;base=null}
   g.pending[i]=null
   return true
  }
  return {g,stats,loot,resolve,get last(){return last}}
 }
 return {attach,rankFor,slots,grades,grade,stars,label,rates,lines,names,score,reward,max}
})();

function gearView(engine,s,button){
 const G=PersonalGear,{g}=engine
 const colors=['#858780','#47875a','#397aab','#855496','#cb7724','#a8392d','#c79b35','#208575','#e4d4a8','#332e27','#453158','#862a32','#c2e3dc']
 let focus=0,atlas=false,rendered=''
 const first=()=>g.pending.findIndex(Boolean)
 const count=()=>g.pending.filter(Boolean).length
 const key=()=>[g.seq,s.level,g.essence,atlas].join('/')
 if(typeof Image!=='undefined'){
  const sheet=new Image()
  sheet.onload=()=>{atlas=sheet.naturalWidth===1024&&sheet.naturalHeight===1664}
  sheet.src='assets/sprites/gear.png'
 }
 function tile(x,i){
  const rank=x?.rank||1,row=G.grade(rank),n=x?G.stars(rank):0
  const bg=x?colors[row]:'#d6ceba'
  const style='--base:'+bg+';--a:'+n*.115+';--edge:'+['transparent','#ffbd88','#ff974b','#ffc64f','#ffe388','#fff6cf'][n]+';background-position:'+i*100/7+'% '+row*100/12+'%'
  return '<span class="gt'+(x&&atlas?' atlas':'')+'" style="'+style+'">'+
   (x&&atlas?'':'<span>'+G.slots[i]+'</span>')+
   (x?'<em>'+ '★'.repeat(n)+'</em><u>Lv.'+x.lv+'</u>':'')+'</span>'
 }
 function show(){
  rendered=key()
  const i=focus,w=g.worn[i],x=g.pending[i]
  const slot=j=>button('gslot:'+j,tile(g.worn[j],j)+'<span>'+G.slots[j]+(g.pending[j]?' •':'')+'</span>',i===j)
  const card=(a,title)=>'<div>'+title+'<br><b>'+(a?G.label(a.rank)+' · Lv.'+a.lv:'Trống')+'</b></div>'
  const a=G.lines(w),b=G.lines(x)
  const delta=G.score(x)-G.score(w)
  const rows=G.names.map((name,k)=>!a[k]&&!b[k]?'':'<div><span>'+(a[k]?a[k]+'%':'—')+'</span><b>'+name+'</b><span class="'+(b[k]>a[k]?'up':b[k]<a[k]&&x?'down':'')+'">'+(x?(b[k]?b[k]+'%':'—')+(b[k]>a[k]?' ↑':b[k]<a[k]?' ↓':''):'')+'</span></div>').join('')
  const cost=y=>{const [v,d]=G.reward(y);return '+'+v+' linh thạch · +'+d+' tinh hoa'}
  return '<div class="gearUI"><div class="gbody"><div>'+[0,1,2,3].map(slot).join('')+'</div>'+
   '<div class="gcenter"><b>Khí vận '+s.level+'</b><span>Tối đa '+G.label(Math.min(s.level,G.max))+'</span><span>Tinh hoa '+g.essence+'</span></div>'+
   '<div>'+[4,5,6,7].map(slot).join('')+'</div></div>'+
   '<b>Chờ chọn · '+count()+'/8</b><div class="gqueue">'+g.pending.map((v,j)=>v?button('gslot:'+j,tile(v,j),i===j):'').join('')+'</div>'+
   '<b>'+G.slots[i]+(x?' · Điểm món '+G.score(x)+(w?' ('+(delta>0?'+':'')+delta+')':''):'')+'</b><div class="gpair">'+card(w,'Đang mặc')+card(x,'Vừa nhận')+'</div><div class="glines">'+rows+'</div>'+
   (x?'<div class="gactions">'+button('gskip:'+i+':'+x.id,'Phân giải')+button('gwear:'+i+':'+x.id,w?'Thay thế':'Mặc ngay',true)+'</div>'+
    '<small>Phân giải món mới · '+cost(x)+'</small>'+(w?'<small>Thay sẽ phân giải món cũ · '+cost(w)+'</small>':''):
    '<small>Chọn ô có dấu • để so sánh khi có đồ mới.</small>')+
   '<small>Mỗi ô giữ một món chờ có điểm cao nhất. Món dư tự phân giải.</small></div>'
 }
 function odds(){
  const now=G.rates(s.level),next=G.rates(s.level+1)
  return '<b>Trang bị · Khí vận '+s.level+' → '+(s.level+1)+'</b>'+Object.keys({...now,...next}).reverse().map(k=>'<small>'+G.label(+k)+' · '+(now[k]||0)+'% → '+(next[k]||0)+'%</small>').join('')
 }
 return {show,odds,count,open(){focus=Math.max(0,first())},select(i){if(G.slots[i])focus=i},
  changed:()=>rendered!==key(),badge:()=>button('tab25',(first()<0?'':tile(g.pending[first()],first()))+'Trang bị'+(count()?' · '+count():'')),
  burst(x,m,root){
   if(!x||!root.append||typeof document==='undefined')return
   const node=document.createElement('div')
   node.className='gdrop';node.innerHTML=tile(x,x.slot)
   if(!node.style)return
   node.style.left=Math.min(90,m.x/3.6)+'%';node.style.top=m.y/6.4+'%'
   root.append(node);setTimeout(()=>node.remove(),1100)
  }}
}
