// One controller per field run. All timers use simulation seconds.
window.relicBattle=(s,{ctx:c,pics,dist,deal,heal,lifeMax,stillFX,playRate=()=>1})=>{
 const kit=s.field.kit,A=window.Armory,bar=document.getElementById('relicBar')
 const {sin,cos,PI,min,max,hypot}=Math,tau=2*PI,h=s.hero
 const ids=[...(kit.thunder?[11]:[]),...Object.keys(kit.effects).map(Number),...(kit.tools||[])]
 const spells=ids.map(id=>({id,left:id===11?kit.thunder:1,cd:0,limit:id===11?kit.thunder:1}))
 const satellites=spells.filter(x=>x.id!==11&&!A.portable(x.id))
 const active=[],shots=[]
 const at=o=>({x:o.x,y:o.y})
 const alive=()=>s.m.filter(m=>m.h>0&&m.y>30).sort((a,b)=>Number(b.b)-Number(a.b)||dist(h,a)-dist(h,b))
 const effect=(id,point,d,extra={})=>active.push({id,...at(point),age:0,d,...extra})
 function stun(m,d){
  m.wind=0;m.swing=null;m.recovery=0;m.stunned=max(m.stunned||0,s.t+d)
 }
 function fire(id,from,target,power){
  shots.push({...at(from),target,id,power,age:0})
 }
 function cast(x){
  if(!x.left||s.mode!=='play'||s.intro>0||s.life<=0)return
  const id=x.id,foes=alive(),m=foes[0],skill=A.skills[id]
  if(!m&&![2,6,7,10].includes(id)){bar.dataset.tip='Chờ mục tiêu';tipUntil=s.t+1;return}
  x.left--
  if(!x.cd)x.cd=skill[1]
  bar.dataset.tip=skill[0];tipUntil=s.t+1.5
  switch(id){
   case 1:effect(1,h,1.4,{next:.43,count:0});break
   case 2:s.reflect=s.t+3;effect(2,h,3);break
   case 3:effect(3,m,3,{next:0});break
   case 4:effect(4,m,.88,{landed:false});break
   case 5:{
    const length=max(1,dist(h,m))
    effect(5,h,1.6,{dx:(m.x-h.x)/length,dy:(m.y-h.y)/length,range:min(800,length+130),hit:[new Set(),new Set()]})
    break
   }
   case 6:
    s.zones=[];heal(lifeMax()*.3)
    for(const p of s.pets)if(p.h>0)p.h=min(p.max,p.h+p.max*.3)
    effect(6,h,1.2);break
   case 7:
    for(const other of spells)if(other!==x&&other.cd)recharge(other,4)
    s.tide=s.t+5;effect(7,h,5);break
   case 8:{
    const victim=foes.reduce((a,b)=>a.max>=b.max?a:b)
    effect(8,h,2.1,{victim,hit:new Set()});break
   }
   case 9:effect(9,m,4.3,{next:.46,count:0});break
   case 10:s.phoenix=s.t+8;effect(10,h,8);break
   case 11:{
    effect(11,m,30/24,{victim:m,beat:0})
    break
   }
  }
  hud()
 }
 function recharge(x,dt){
  if(!x.cd)return
  x.cd=max(0,x.cd-dt)
  if(!x.cd&&++x.left<x.limit)x.cd=A.skills[x.id][1]
 }
 let tipUntil=0
 bar.innerHTML=''
 for(const x of spells){
  const i=x.id-1,el=document.createElement('button'),thunder=x.id===11
  el.type='button';el.title=A.skills[x.id][0]+' · '+A.skills[x.id][2]
  el.setAttribute('aria-label',el.title)
  el.innerHTML=(window.LinhDesign?.icon('active',x.id,0,'eqArt')||'<i class="eqArt '+(thunder?'eqSword eqCrown':'')+'" style="background-position:'+(thunder?'100% 100%':i%5*25+'% '+Math.floor(i/5)*100/3+'%')+'"></i>')+'<b></b><span></span>'
  x.el=el;el.onclick=()=>cast(x);bar.append(el)
 }
 function hud(){
  if(s.t>tipUntil)bar.dataset.tip=''
  for(const x of spells){
   const text=x.cd?Math.ceil(x.cd)+'s':!x.left?'✓':''
   const key=text+'/'+x.left
   if(x.last===key)continue
   x.last=key;x.el.disabled=!x.left
   x.el.setAttribute('aria-label',A.skills[x.id][0]+' · '+x.left+'/'+x.limit+' lượt'+(x.cd?' · hồi sau '+text:''))
   x.el.querySelector('b').textContent=x.id===11?x.left+'/'+x.limit:''
   x.el.querySelector('span').textContent=text
  }
 }
 // Wind-up and flight use unpaused display time, including at 2× and 3×.
 function arrowStep(z){
  if(!z.landed&&z.victim.h<=0){
   z.victim=alive().filter(e=>!z.hit.has(e)).reduce((best,e)=>!best||best.max<e.max?e:best,null)
   if(!z.victim)return false
  }
  if(!z.landed){
   const m=z.victim
   if(!z.origin){
    z.angle=Math.atan2(m.y-h.y,m.x-h.x)
    const offset=min(38,dist(h,m)*.4)
    z.x=h.x+cos(z.angle)*offset;z.y=h.y+sin(z.angle)*offset
    if(z.age<1)return true
    z.origin=at(z)
    z.flight=min(.52,max(.31,dist(z,m)/855))
    z.d=1+z.flight+.57
    window.LS?.sound('cut')
   }
   const p=min(1,(z.age-1)/z.flight)
   z.angle=Math.atan2(m.y-z.origin.y,m.x-z.origin.x)
   z.x=z.origin.x+(m.x-z.origin.x)*p;z.y=z.origin.y+(m.y-z.origin.y)*p
   if(p>=1){
    z.landed=at(m)
    m.exposed=s.t+5;deal(m,240,4)
    if(!stillFX())s.shake=.105
    window.LS?.sound('boom')
   }
  }else{
   const d=min(1,(z.age-1-z.flight)/.27)*175
   z.x=z.landed.x+cos(z.angle)*d;z.y=z.landed.y+sin(z.angle)*d
  }
  // Sweep the segment so an arrow can pierce the line once per enemy.
  const a=z.last||z.origin,dx=z.x-a.x,dy=z.y-a.y
  for(const e of s.m){
   if(e===z.victim||e.h<=0||e.y<30||z.hit.has(e))continue
   const f=max(0,min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1)))
   if(hypot(a.x+f*dx-e.x,a.y+f*dy-e.y)<(e.b?37:23)){
    z.hit.add(e);deal(e,120,4);effect(0,e,.25,{tile:7})
   }
  }
  z.last=at(z)
  return true
 }
 function jumpFrom(from,seen){
  if(seen.size>=5)return
  const victim=alive().filter(e=>!seen.has(e)&&dist(e,from)<185)
   .sort((a,b)=>dist(a,from)-dist(b,from))[0]
  if(!victim)return
  seen.add(victim)
  effect(11,from,.54,{from,victim,to:at(victim),jump:true,seen})
 }
 function tick(dt,targets){
  for(const x of spells)recharge(x,dt)
  hud()
  satellites.forEach((o,i)=>{
   const a=s.t*1.65+i*tau/satellites.length
   o.x=h.x+cos(a)*51;o.y=h.y-52+sin(a)*13
   if(targets.length&&s.t>=(o.next||0)){
    o.next=s.t+1.65+o.id*.065;o.pulse=s.t
    fire(o.id,o,targets[0],30+o.id*3)
   }
  })
  for(let i=shots.length-1;i>=0;i--){
   const z=shots[i];z.age+=dt
   if(z.target.h<=0)z.target=targets.find(m=>m.h>0)
   if(!z.target||z.age>2){shots.splice(i,1);continue}
   const d=dist(z,z.target),v=dt*620
   if(d<=v){
    deal(z.target,z.power,4);effect(0,z.target,.26,{tile:[0,10,14,13,12,4,5,6,7,10][z.id]});shots.splice(i,1)
   }else{z.angle=Math.atan2(z.target.y-z.y,z.target.x-z.x);z.x+=cos(z.angle)*v;z.y+=sin(z.angle)*v}
  }
  for(let i=active.length-1;i>=0;i--){
   const z=active[i]
   z.age+=z.id===8||z.jump?dt/playRate():dt
   if(z.id===8&&!arrowStep(z)){active.splice(i,1);continue}
   const q=min(1,z.age/z.d)
   if(z.id===11&&!z.jump){
    // Frame 4 is the first ground contact. The next two strikes share the original damage budget.
    if(!z.beat&&z.victim.h<=0)z.victim=alive()[0]||z.victim
    if(z.victim.h>0)Object.assign(z,at(z.victim))
    while(z.beat<3&&q*16>=[4,9,12][z.beat]){
     const beat=z.beat++,m=z.victim
     if(!stillFX())s.shake=.13
     window.LS?.sound('thunder')
     if(m.h<=0)continue
     if(!beat)stun(m,.85)
     deal(m,[180,110,90][beat],4)
     if(beat)continue
     jumpFrom(m,new Set([m]))
    }
   }
   if(z.id===11&&z.jump){
    if(z.from.h>0)Object.assign(z,at(z.from))
    if(z.victim.h>0)z.to=at(z.victim)
    if(!z.landed&&q>=.25){
     z.landed=true
     if(z.victim.h>0){
      stun(z.victim,.85);deal(z.victim,140,4)
      jumpFrom(z.victim,z.seen)
     }else{
      z.seen.delete(z.victim)
      jumpFrom(z.from,z.seen)
     }
    }
   }
   if(z.id===1&&z.count<6&&z.age>=z.next){
    const m=alive()[0]
    if(m)fire(1,{x:h.x+(z.count%2?42:-42),y:h.y-32},m,89)
    z.count++;z.next+=.139
   }
   if(z.id===3){
    for(const e of targets)if(dist(e,z)<150){
     if(!e.b){e.x+=(z.x-e.x)*dt*2;e.y+=(z.y-e.y)*dt*2}
     if(z.age>=z.next)deal(e,32,4)
    }
    if(z.age>=z.next)z.next+=.5
   }
   if(z.id===4&&!z.landed&&z.age>=.39){
    z.landed=true
    for(const e of targets)if(dist(e,z)<128){stun(e,2);deal(e,205,4)}
   }
   if(z.id===5){
    const f=sin(PI*q)*z.range,hit=z.hit[q<.5?0:1]
    z.pos={x:z.x+z.dx*f,y:z.y+z.dy*f}
    for(const e of targets)if(!hit.has(e)&&dist(e,z.pos)<63){hit.add(e);deal(e,155,4)}
   }
   if(z.id===9&&z.age>=z.next&&z.count<8){
    for(const e of targets)if(dist(e,z)<145)deal(e,74,4)
    z.next+=.5;z.count++
   }
   if(q>=1)active.splice(i,1)
  }
 }
 function icon(id,x,y,size,angle=0){
  c.save();c.translate(x,y);c.rotate(angle)
  if(id===11)c.drawImage(pics[17],384,384,192,192,-size/2,-size/2,size,size)
  else c.drawImage(pics[18],(id-1)%5*128,Math.floor((id-1)/5)*128,128,128,-size/2,-size/2,size,size)
  c.restore()
 }
 // Atlas cells are sampled inside their gutters. All motion follows combat time.
 function art(i,x,y,w,a=0,alpha=1,height=w){
  if(alpha<=0||w<=0||height<=0)return
  const image=pics[19],cell=(image.naturalWidth||1254)/4
  c.save();c.translate(x,y);c.rotate(a);c.globalAlpha*=min(1,alpha)
  c.drawImage(image,(i%4+.023)*cell,(Math.floor(i/4)+.023)*cell,.954*cell,.954*cell,-w/2,-height/2,w,height)
  c.restore()
 }
 // Painted sequences use 4×4 cells. Phoenix has a second 16-frame fire layer.
 function cel(id,k,x,y,width,height=width,alpha=1){
  const cols=id===10?8:4,w=id===11?304:id===10?256:224,h=w
  const frame=min(id===10?31:15,max(0,Math.floor(k)))
  c.save();c.globalAlpha*=min(1,max(0,alpha))
  c.drawImage(pics[19+id],frame%cols*w,Math.floor(frame/cols)*h,w,h,x-width/2,y-height/2,width,height)
  c.restore()
 }
 function chain(z,low){
  const dx=z.to.x-z.x,dy=z.to.y-z.y,length=max(30,hypot(dx,dy))
  c.translate((z.x+z.to.x)/2,(z.y+z.to.y)/2)
  c.rotate(Math.atan2(dy,dx))
  if(!low&&window.LinhDesign){c.scale(1,Math.min(1,90/length));window.LinhDesign.effect(c,'relic-bamboo-arc',.319*z.age/z.d,0,0,length*1.14);return}
  cel(14,low?6:16*z.age/z.d,0,0,length*1.13,min(147,55+length*.56))
 }
 function drawArrow(z,low){
  const {x,y,angle,age}=z
  c.translate(x,y);c.rotate(angle)
  if(!low&&window.LinhDesign){
   if(age<1){window.LinhDesign.effect(c,'relic-shuttle-charge',age,0,0,151);return}
   if(!z.landed)window.LinhDesign.effect(c,'relic-shuttle-pierce',.359*(age-1)/z.flight,-40,0,122)
   else window.LinhDesign.effect(c,'relic-shuttle-impact',max(0,age-1-z.flight),0,0,130)
  }
  if(age<1){
   cel(12,low?9:age*16,0,0,151)
   return
  }
  const p=(age-1)/z.flight,after=age-1-z.flight
  if(!z.landed){
   cel(13,low?6:8*p,-32,0,79,64)
   return
  }
  const offset=-min(1,after/.27)*175
  if(after<.32)cel(13,low?10:8+8*after/.32,-30,0,91,79)
  const stage=min(15,8+Math.floor(after*8/.56))
  cel(8,low?10:stage,offset-(stage<12?75-(stage-8)*14:0),0,low?130:220)
 }
 function draw(){
  const low=stillFX(),t=s.t
  c.save()
  for(const o of satellites)if(o.x!=null)icon(o.id,o.x,o.y,27+max(0,1-(t-(o.pulse??-2))*4)*10,.14*sin(t*3))
  for(const z of shots){
   const a=z.angle||0,idx=[0,15,14,13,3,4,5,6,7,15][z.id]
   const angle=z.id===1||z.id===9?a-PI/2:z.id===5?t*9:a
   if(!low)for(let j=3;j>0;j--)art(idx,z.x-j*9*cos(a),z.y-j*9*sin(a),31-j*3,angle,.32/j)
   art(idx,z.x,z.y,z.id===1?58:37,angle)
  }
  for(const z of active){
   const {id,x,y,age:r}=z,q=min(1,r/z.d)
   const one=low?8:min(15,Math.floor(16*q))
   c.save();c.globalAlpha=min(1,(1-q)*(id===9?18:8));c.lineCap='round'
   switch(id){
    case 0:art(z.tile,x,y,25+q*36,q,1-q);break
    case 1:cel(1,one,h.x,h.y-86,148);break
    case 2:{
     const since=r-(z.reflected??-2)
     const k=low?3:r>2.64?12+Math.floor((r-2.64)*11):since<.5?4+Math.floor(since*16):min(3,Math.floor(r*16))
     cel(2,k,h.x,h.y-22,155,155,.89)
     break
    }
    case 3:{
     // Sustain the twisting funnel between the opening and dispersal frames.
     const k=low?7:r<.6?Math.floor(r*10):r<2.5?6+(Math.floor((r-.6)*13)%6):11+Math.floor((r-2.5)*10)
     cel(3,min(15,k),x,y-72,275,267)
     break
    }
    case 4:cel(4,low?8:min(15,Math.floor(r<.39?r*6/.39:6+(r-.39)*10/.49)),x,y-58,268);break
    case 5:
     if(z.pos){
      c.translate(z.pos.x,z.pos.y)
      if(!low)c.rotate(q*tau*2)
      cel(5,one,0,0,149)
     }
     break
    case 6:
     cel(6,one,h.x,h.y-15,185)
     for(const pet of s.pets)if(pet.h>0)cel(6,one,pet.x,pet.y,91)
     break
    case 7:{
     const k=low?8:Math.floor(r*16/2.5)%16
     cel(7,k,h.x,h.y-42,228,228,.86)
     break
    }
    case 8:drawArrow(z,low);break
    case 9:{
     const phase=(r+.04)%.5
     const k=low?9:r<.46?Math.floor(r*9/.46):r>=3.96?12+Math.floor((r-3.96)*4/.34):phase<.18?9+Math.floor(phase*3/.18):4+Math.floor((phase-.18)*5/.32)
     cel(9,min(15,k),x,y-68,315,285)
     break
    }
    case 10:{
     if(s.phoenix<=t)break
     const k=low?11:r<.84?Math.floor(r*16):8+Math.floor((r-.84)*12)%8
     cel(10,k,h.x,h.y-75,low?110:132+12*sin(r*3))
     break
    }
    case 11:{
     if(z.jump){chain(z,low);break}
     if(!low&&window.LinhDesign){
      if(q<.25)window.LinhDesign.effect(c,'relic-bamboo-charge',q*3.84,x,y-28,100)
      else window.LinhDesign.effect(c,'relic-bamboo-impact',(q-.25)*z.d,x,y,120)
     }
     const k=low?6:one,height=max(165,min(620,(y+14)/.91))
     cel(11,k,x,y-height*.41,low?208:min(395,height*1.19),height)
     break
    }
    case 12:{
     const k=low?10:min(15,Math.floor(r*14))
     cel(10,k+16,x,y,373)
     cel(10,k,x,y-(low?30:145*q*q),low?158:302)
     break
    }
    case 13:art(14,x,y,75+q*90,0,1-q);break
   }
   c.restore()
  }
  c.restore()
 }
 function intercept(m,damage){
  if(!(s.reflect>s.t))return false
  if(m?.h>0){
   const mirror=active.find(z=>z.id===2)
   if(mirror)mirror.reflected=mirror.age
   effect(13,m,.36);deal(m,damage*3,4)
  }
  return true
 }
 function rescue(){
  if(!(s.phoenix>s.t))return
  s.phoenix=0;s.life=lifeMax()*.5;s.immune=s.t+1
  effect(12,h,1.22)
  for(const e of alive())if(dist(e,h)<170)deal(e,265,4)
 }
 hud()
 return {tick,draw,intercept,rescue}
}
