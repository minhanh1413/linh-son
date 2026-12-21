// Coordinates are measured in unzoomed viewport widths. Keep item IDs in world.js.
window.LinhTravel=({$,get,rank,stage,need,avatar,save,act,btn,modal,close,note,go,chapters,bosses,herbs,reduced,ui,ripeCount})=>{
 const scenes=new Set(['worldland','sea','meadow','ocean','retreat','home'])
 const L=window.LinhLoad,A=window.Armory,src=n=>'assets/sprites/'+n+(scenes.has(n)?'.jpg':'.png')
 const {sin,cos,PI,max,min,hypot,floor,atan2}=Math,tau=PI*2,clamp=(n,a,b)=>max(a,min(b,n))
 const canvas=$('journey'),ctx=canvas.getContext('2d'),controls=$('pilot'),map=$('atlas'),mini=$('compass'),pad=$('stick'),boost=$('surge')
 const regions=['Thiên Nam','Loạn Tinh Hải'],sizes=[[18,24],[28,32]],land=['worldland','sea']
 const mounts=['Thanh Phong Kiếm','Bích Vân Kiếm','Xích Diễm Kiếm','Hàn Sương Kiếm','Tử Điện Kiếm','Thanh Trúc Phi Kiếm','Thần Phong Chu','Bạch Ngọc Hồ Lô','Bạch Hạc','Phong Lôi Sí']
 const modes=['Chạy','Khinh công','Tăng tốc','Độn thuật','Độn thuật','Súc địa']
 const realm=()=>get().travelV1
 const player=get()
 player.travelV1??={region:0,x:9,y:12,mount:0,marks:[],home:[0,8.28,11.46]}
 if(player.marks.length){player.travelV1.marks.push(...player.marks.map(m=>[0,9+m.x,12+m.y]));player.marks=[]}
 const D=()=>sizes[realm().region],sea=()=>realm().region===1
 const landmarks=[
 [[3,20,0],[3,5,1],[9.03,10.75,2],[14,5,3],[9,2,4],[15,17,7],[5,17,'Thanh Ngưu Trấn'],[9,18,'Linh Thạch Sơn'],[15,21,'Cổ Truyền Tống Trận']],
 [[14,16,5],[23,4,6],[13,12,'Thiên Tinh Thành'],[9,20,'Tiểu Hoàn Đảo'],[6,9,'Khôi Tinh Đảo'],[21,19,'Bích Linh Đảo'],[23,26,'Ngoại Tinh Hải'],[9,28,'Vô Danh Đảo'],[4,21,'Biển sương mù'],[14,17,'Cổ Truyền Tống Trận']]
 ]
 const spread=[[.16,-.27],[.34,.02],[-.29,.21],[0,0],[.68,-.85],[-1.3,-1.5],[4,3],[1.8,1],[-.29,-.35],[-3,3],[4,-5],[-2,-4],[-3,5],[5,-4],[-5,-3]]
 let spots=[],blades=[],target=null,look=null,zoom=1,z=1,cx=realm().x,cy=realm().y,w=0,h=0,unit=0,t=0,last=0,raf=0,active=false
 let stick=[0,0],facing=1,dir=0,held=false,fly=0,fast=0,moving=false,rest=2,walk=0,burst=0,pressed=0,blink=0
 let autoStyle=0,opening=1,work=null,scan=-10,nextEvent=22,event=null,warp=-2
 let zen=false,start=0,ritual=null,style=0,phase='',fx=null,added=new Map(),vanish=[],weather=0
 const keys=new Set(),pointers=new Map()
 const build=()=>{
  const p=get(),r=realm(),[W,H]=D(),s=[]
  function put(x,y,name,cmd,art,cell,cols=4,rows=cols,size=70,small=false){
   s.push({x,y,name,cmd,art,cell,cols,rows,size,small})
  }
  for(const [x,y,n] of landmarks[r.region]){
   const gate=typeof n==='number'
   put(x,y,gate?chapters[n]:n,gate?'area:'+n:n.startsWith('Cổ')?'cross':'visit:'+s.length,'terrain',gate?[8,9,8,6,10,12,8,11][n]:n.startsWith('Cổ')?10:9,4,4,103)
  }
  if(r.home[0]===r.region)put(r.home[1],r.home[2],'Động phủ','tab:0','world',0,6,6,82)
  put(W/2-.34,H/2-.08,'Dược viên'+(ripeCount()?' ◆':''),'garden','garden',14)
  for(const m of p.area.items){
   const {type,i,h:herb,at}=m
   if(type==='gate'||at>Date.now())continue
   const wild=type==='mob'||type==='boss'
   if(p.filter===(wild?1:2))continue
   const [x,y]=spread[i]||[m.x,m.y],id=rank()%4
   const name=type==='boss'?bosses[id]:type==='mob'?'Rừng yêu thú':m.m?A.mats[m.m]:type==='ore'?'Linh quặng':herbs[herb]
   const tracked=ui.mark(m,rank())||type==='herb'&&p.target===herb
   put(W/2+x,H/2+y,(tracked?'◆ ':'')+name,'pick:'+i,wild?'spirits':'design/sprites/icon-'+(type==='herb'?'herb':'material'),wild?(type==='boss'?12:0):type==='herb'?herb:m.m||1,wild?6:4,wild?6:3,wild?65:44,!wild&&!tracked)
  }
  for(let i=0;i<4;i++)if(p.filter!==1&&!(p.bossAt>Date.now()))put(W*[.17,.8,.27,.81][i],H*[.53,.37,.68,.82][i],bosses[i],'lord:'+i,'terrain',6,4,4,85)
  r.marks.forEach(([region,x,y],i)=>{if(region===r.region)put(x,y,'Đã đánh dấu','erase:'+i,'world',28,6,6,38)})
  if(event)put(event.x,event.y,event.name,'omen','terrain',event.id,4,4,68)
  cacheKey='';lastMini=-1
  spots=s
  const next=window.roadBridge?.blades?.()||A.build(p).blades
  if(next.some(x=>x.k===9)&&!L.image(src('relic-14')).src){
   L.image(src('relic-14')).src=src('relic-14')
  }
  if(zen){
   vanish=vanish.filter(v=>!next.some(b=>b.id===v.b.id))
   next.forEach(b=>{if(!blades.some(x=>x.id===b.id)){added.set(b.id,t);cue()}})
   blades.forEach((b,i)=>{if(!next.some(x=>x.id===b.id))vanish.push({b,i,n:blades.length,at:t})})
  }
  blades=next
  boost.textContent=modes[rank()]
  $('regionName').textContent=regions[r.region]
 }
 function cell(c,n,id,x,y,size,cols=4,rows=cols,angle=0,flip=1,alpha=1,height=size){
  const im=L.image(src(n))
  if(!im.naturalWidth||alpha<=0||size<=0)return
  const sw=im.naturalWidth/cols,sh=im.naturalHeight/rows
  c.save();c.translate(x,y);c.rotate(angle);c.scale(flip,1);c.globalAlpha*=min(1,alpha)
  c.drawImage(im,id%cols*sw,floor(id/cols)*sh,sw,sh,-size/2,-height/2,size,height);c.restore()
 }
 function asset(names,fn){
  if(!L.ensure('Đang mở '+regions[realm().region],names.map(src),fn))fn()
 }
 function center(){target=null;look=null;cx=realm().x;cy=realm().y;zoom=z=1}
 function stop(){$('realm').classList.toggle('roaming',false);opening=1;work=null;burst=0;stick=[0,0];pad.style.transform='';keys.clear();held=false;target=null;pointers.clear();moving=false;fast=fly=0;rest=2}
 function route(i){
  const m=spots[i];if(!m)return
  close();look=null;target=m;zoom=1
 }
 // A passing omen reveals an existing resource or encounter, without minting extra rewards.
 function advance(dt){
  const p=realm(),[W,H]=D(),r=rank()
  if(event&&t>event.until&&!target&&$('shade').hidden){event=null;build()}
  if(!quiet&&t>=nextEvent&&!event&&!target&&!moving&&!look){
   const id=floor(Math.random()*3)
   event={x:clamp(p.x+(Math.random()>.5?.29:-.29),0,W),y:clamp(p.y+.38,0,H),
    id:[7,14,11][id],name:['Thiên thạch','Bạch hạc dẫn đường','Di tích cổ'][id],until:t+36}
   nextEvent=t+80+Math.random()*45;build();note(event.name+' · Chạm để khám phá')
  }
  let dx=stick[0]+Number(keys.has('d'))-Number(keys.has('a')),dy=stick[1]+Number(keys.has('s'))-Number(keys.has('w'))
  if(dx||dy){target=null;work=null}
  if(work&&t-work.at>.83)work=null
  if(target){dx=target.x-p.x;dy=target.y-p.y}
  const d=hypot(dx,dy),prev=moving
  moving=d>.015
  if(moving){
   if(!prev){walk=0;$('realm').classList.toggle('roaming',true)}
   walk+=dt;rest=0;look=null;dir=atan2(dy,dx);if(Math.abs(dx)>.001)facing=dx>0?1:-1
  }else{rest+=dt;if(prev)$('realm').classList.toggle('roaming',false)}
  const speed=held||keys.has(' ')||burst>0
  burst=max(0,burst-dt);blink=max(0,blink-dt)
  fly=clamp(fly+(moving?1:-1)*dt*2.35,0,1)
  fast=clamp(fast+(moving&&speed?1:-1)*dt*3.6,0,1)
  const v=.36*([.7,1,2.5,4,6,8][r]+fast*[.5,.8,1.6,4,6,10][r])
  if(moving){
   const step=min(v*dt*(target?1:min(1,d)),target?d:Infinity)
   p.x=clamp(p.x+step*dx/d,0,W);p.y=clamp(p.y+step*dy/d,0,H)
  }
  opening=clamp(opening+(moving?-1:rest>.58?1:0)*dt*1.4,0,1)
  const follow=1-Math.exp(-dt*12),ahead=(.095+.34*fast)*fly
  z+=(zoom*(1-fly*(r<2?.1:.25)-fast*(r<3?.09:.29))-z)*follow
  cx+=((look?.x??p.x+cos(dir)*ahead)-cx)*follow
  cy+=((look?.y??p.y+sin(dir)*ahead)-cy)*follow
  if(target&&hypot(p.x-target.x,p.y-target.y)<.018){
   const m=target;target=null;save()
   const item=m.cmd.startsWith('pick:')&&get().area.items[+m.cmd.slice(5)]
   if(item&&['herb','mineral','ore'].includes(item.type)){
    work={at:t,row:item.type==='herb'?0:1};fx={at:t+.42,art:'world_fx',row:0}
   }
   act(m.cmd)
  }
 }
 const X=x=>w/2+(x-cx)*unit,Y=y=>h*.49+(y-cy)*unit
 function dot(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function label(c,x,y,name,red=false){
  c.font='700 13px Philosopher,serif';c.textAlign='center'
  const a=c.measureText(name).width/2+8
  c.fillStyle=red?'#902f24ee':'#153c36e6';c.fillRect(x-a,y-13,a*2,20)
  c.strokeStyle='#d8b779';c.strokeRect(x-a,y-13,a*2,20)
  c.fillStyle='#fff3cb';c.fillText(name,x,y+1)
 }
 function overview(c,W,H,big){
  const [a,b]=D()
  c.clearRect(0,0,W,H)
  const im=L.image(src(land[realm().region]))
  if(im.naturalWidth)c.drawImage(im,0,0,W,H)
  for(const m of spots){
   if(m.small&&!big)continue
   const x=m.x/a*W,y=m.y/b*H
   if(big&&!m.small&&!m.cmd.startsWith('pick'))cell(c,m.art,m.cell,x,y,30,m.cols,m.rows)
   else dot(c,x,y,big?3:1.6,m.small?'#1a6856':'#994630')
  }
  const x=realm().x/a*W,y=realm().y/b*H
  dot(c,x,y,big?7:4,'#fff6d6');dot(c,x,y,big?5:3,'#e33e20')
  if(target){c.strokeStyle='#9d2714';c.beginPath();c.moveTo(x,y);c.lineTo(target.x/a*W,target.y/b*H);c.stroke()}
 }
 // Reuse just the stationary ink landscape. Sea ripples, markers, paths
 // and combat stay live. Keep at most one screen-sized backing store.
 let backdrop=null,cacheKey=''
 function cached(c,key,paint){
  if(!key||typeof OffscreenCanvas!=='function'){paint(c);return}
  if(!backdrop||backdrop.width!==canvas.width||backdrop.height!==canvas.height){
   backdrop=new OffscreenCanvas(canvas.width,canvas.height);cacheKey=''
  }
  if(key!==cacheKey){
   const layer=backdrop.getContext('2d')
   if(!layer){paint(c);return}
   layer.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
   paint(layer);cacheKey=key
  }
  c.drawImage(backdrop,0,0,w,h)
 }
 function ground(c){
  const [W,H]=D(),im=L.image(src(land[realm().region]))
  c.fillStyle=sea()?'#a6cfca':'#eee2c6';c.fillRect(0,0,w,h)
  const surface=L.image(src(sea()?'ocean':'meadow'))
  if(surface.naturalWidth){
   const k=max(.85*unit,215),x0=X(0)%k-k,y0=Y(0)%k-k
   for(let y=y0;y<h;y+=k)for(let x=x0;x<w;x+=k)c.drawImage(surface,x,y,k+1,k+1)
  }
  // The overview provides broad color variation; retain the fine grain at walking zoom.
  if(im.naturalWidth){
   c.save();c.globalAlpha=clamp(.22/z,.13,.54)
   c.drawImage(im,X(-2),Y(-3),(W+4)*unit,(H+6)*unit);c.restore()
  }
  c.fillStyle='#fff4d535';c.fillRect(0,0,w,h)
  // Deterministic chunks, only iterate those intersecting the camera.
  const step=z<.48?.84:.42
  for(let j=floor((cy-h/unit/2)/step)-1;j<(cy+h/unit/2)/step+1;j++)
   for(let i=floor((cx-w/unit/2)/step)-1;i<(cx+w/unit/2)/step+1;i++){
    const hash=Math.abs(Math.sin(i*37+j*191)*38123),a=hash%1,b=(hash*173)%1
    const x=(i+a*.72)*step,y=(j+b*.72)*step
    if(hypot(x-realm().x,y-realm().y)<.22||spots.some(m=>(m.x-x)**2+(m.y-y)**2<.04))continue
    if(sea()&&b<.64){
     if(a>.86)cell(c,'terrain',13,X(x)+sin(t*.7)*6,Y(y),unit*.15,4,4,sin(t)*.05)
     else{c.beginPath();c.ellipse(X(x),Y(y),unit*.05,unit*.008,0,.2,2.9);c.strokeStyle='rgba(255,255,244,'+(.32+.22*sin(t*2+i+j))+')';c.stroke()}
    }else cell(c,'terrain',sea()?12:floor((hash*5)%8),X(x),Y(y),unit*(.22+a*.32),4,4,0,b>.5?1:-1,clamp(hypot(x-realm().x,y-realm().y)*3.7,.25,.86))
   }
 }
 function landscape(c){
  const p=realm()
  const key=!sea()&&!moving&&rest>.7&&!L.busy?
   [p.x,p.y,cx.toFixed(5),cy.toFixed(5),z.toFixed(5),L.image(src('meadow')).naturalWidth,L.image(src('worldland')).naturalWidth].join('/'):''
  cached(c,key,ground)
  if(target){
   c.save();c.strokeStyle='#17544e';c.setLineDash([3,8]);c.lineDashOffset=-t*24;c.lineWidth=2;c.beginPath();c.moveTo(X(realm().x),Y(realm().y));c.lineTo(X(target.x),Y(target.y));c.stroke();c.restore()
   dot(c,X(target.x),Y(target.y),7,'#b64831')
  }
  for(const m of spots){
   const x=X(m.x),y=Y(m.y)
   if(x< -90||x>w+90||y< -90||y>h+90||m.small&&z<.52)continue
   const s=m.size*clamp(z,.55,1.3)
   cell(c,m.art,m.cell+(m.art==='spirits'?floor(t*6)%6:0),x,y,s,m.cols,m.rows)
   if((!m.small||scan+3>t)&&z>.32&&hypot(x-X(realm().x),y-Y(realm().y))>44)label(c,x,y+s*.44,m.name,/^(pick|lord)/.test(m.cmd))
  }
 }
 const orbitPose=new Map()
 function orbit(c,x,y,r,back,open){
  const n=blades.length,split=n>9?6:n,points=[]
  function blade(b,i,count,f){
   if(f<=0)return
   const outer=i>=split,k=outer?i-split:i,len=outer?count-split:min(count,split)
   const a=(outer?-1:1)*t*(outer?.8:1.12)+tau*k/max(1,len),s=sin(a)
   const radius=outer?1:count>9?.68:1,dx=cos(a)*radius
   let px=dx,py=.36*s*radius,angle=.64+dx*.42
   const mode=zen?style||autoStyle:0
   if(!mode){
    if(count===1){px=.64+.06*sin(t);py=-.46+.09*cos(t);angle=.95}
    if(count===2){
     const side=i?1:-1
     px=side*(.89+.055*cos(t*1.3))
     py=(zen?-.48:0)+.115*sin(t*1.7+i*PI)
     angle=side*(.21+.09*cos(t*1.3))
    }
    if(count===4){px=Math.sign(dx)*Math.pow(Math.abs(dx),.6);py=.46*Math.sign(s)*Math.pow(Math.abs(s),.6)}
    if(count===5)py+=.22*sin(a*2)
    if(count===6)py+=.26*(i%2?1:-1)
    if(count===7){
     const [u,v]=[[-1,.23],[-.73,-.06],[-.46,-.14],[-.17,-.4],[.15,-.23],[.43,-.58],[0,-.8]][i]
     px=u*cos(t*.37)-v*sin(t*.37);py=(v*cos(t*.37)+u*sin(t*.37))*.65
    }
    if(count===8){px*=i%2?.67:1;py*=i%2?1.48:1}
    if(count===9&&i===8){px=0;py=-.84;angle=.76}
   }
   if(mode===1){const u=(i-(count-1)/2)/max(1,count-1);px=sin(u*2.5);py=-cos(u*2.5)-.15;angle=.72+u*2.5}
   if(mode===2){py=s*radius;angle=a+2.25}
   if(mode===3){py=sin(a*2)*.55;angle=.72+cos(a)}
   if(mode===4){px=(i-(count-1)/2)*.07;py=-.75+sin(a)*.08;angle=.72}
   if(mode===5){py=-1.5+1.6*((t*.52+i/count)%1);angle=3.8}
   if(mode===6){px=dx*.94;py=.72+sin(a)*.08;angle=3.8}
   if(mode===7){px=(i%2?1:-1)*(.27+.67*i/count);py=-.45+.5*i/count;angle=.8+(i%2?1:-1)*1.08}
   if(zen&&added.has(b.id)){
    const age=clamp((t-added.get(b.id))/1.08,0,1)
    px=px*age+sin(age*tau)*(1-age);py=py*age+1.2*(1-age)**3
   }
   // Both depth passes must sample the same eased position.
   if(zen&&!quiet){
    const prev=orbitPose.get(b.id)
    if(prev){
     const k=1-Math.exp(-8*(t-prev.at))
     px=prev.px+(px-prev.px)*k
     py=prev.py+(py-prev.py)*k
     const delta=angle-prev.angle
     angle=prev.angle+atan2(sin(delta),cos(delta))*k
    }
    if(back)orbitPose.set(b.id,{px,py,angle,at:t})
   }
   const q=1-f,xx=x+r*(px*f+sin(q*4)*q*.52),yy=y+r*(py*f-q*.24)
   const rear=py<0&&!(count===2&&!mode)
   if(rear!==back)return
   const size=(zen?r*.52:r*.83)*f*(1+s*.1)
   c.save()
   if(!quiet&&(rank()>1||ritual)){
    c.shadowColor=['#fff','#8eeda2','#4fcbff','#cb8cff','#ffcc64','#ffde74'][b.q];c.shadowBlur=b.k===9?10:4
    if(f<1)cell(c,'ride',13,xx,yy,size*1.4,4,4,atan2(yy-y,xx-x)+(moving?PI:0))
   }
   cell(c,'swords',b.k-1,xx,yy,size,3,3,angle+q*4,1,b.ghost?.6:1)
   if(b.k===9)points.push([xx,yy])
   c.restore()
  }
  blades.forEach((b,i)=>blade(b,i,n,clamp(min(open*1.45-i*.035,(t-(added.get(b.id)??-10))*1.6),0,1)))
  if(back&&vanish.length)vanish=vanish.filter(v=>t-v.at<.52)
  for(const v of vanish)blade(v.b,v.i,v.n,1-(t-v.at)/.52)
  if(!quiet&&points.length&&t%4<.65){
   const im=L.image(src('relic-14'))
   if(im.naturalWidth)for(let i=0;i<points.length;i++){
    const [a,b]=points[i],[u,v]=points[i+1]||[x,y]
    cell(c,'relic-14',floor(t*24)%16,(a+u)/2,(b+v)/2,hypot(a-u,b-v),4,4,atan2(b-v,a-u),1,.9,r*.35)
   }
  }
 }
 function hero(c){
  const r=rank(),x=X(realm().x),y=Y(realm().y),size=80*clamp(z,.69,1.3),mount=realm().mount
  const open=opening
  const lift=r>=2?fly*(.33+.045*sin(t*4)):fast*.31*Math.abs(sin(walk*5))
  const yy=y-size*lift,air=r>=2&&fly>0,riding=r===2||realm().ride
  orbit(c,x,y,size*.72,true,open)
  c.beginPath();c.ellipse(x,y+size*.35,size*.24,size*.055,0,0,tau);c.fillStyle='#17382e50';c.fill()
  if(air&&riding&&!(r>=3&&fast>.65)){
   if(!quiet){
    const tint=['#f7ffff','#88ffd9','#ff773c','#bceaff','#c283ff','#c1e871','#f6df95','#e9ffd9','#fffbd6','#a7dbff'][mount]
    for(let j=1;j<=12;j++){
     const phase=(t*1.7+j/12)%1
     dot(c,x-cos(dir)*size*phase*(.75+fast),yy+size*.38-sin(dir)*size*phase*(.75+fast)+sin(j*9+phase*6)*7,2.6*(1-phase),tint)
    }
   }
   const index=mount===8?8+floor(t*7)%4:mount
   if(mount===9){
    for(const f of [-1,1])cell(c,'ride',8+floor(t*7)%4,x+f*size*.28,yy-size*.12,size*.9*fly,4,4,f*.55,f)
   }else cell(c,'ride',index,x,yy+size*.38,size*1.45*fly,4,4,0,facing)
  }
  if(fast>.05&&r>=2)cell(c,'ride',12+floor(t*14)%4,x-cos(dir)*size*.45,yy-sin(dir)*size*.45,size*2,4,4,dir,1,fast)
  const opacity=r>=3?1-fast:1
  if(!moving&&rest>12&&rest%24>20&&!quiet){
   cell(c,'work',12+min(3,floor((rest%24-20)*4)),x,y,size,4,4,0,facing)
  }else if(work){
   cell(c,'work',4*work.row+min(3,floor((t-work.at)*5)),x,y,size,4,4,0,facing)
  }else if(air){
   const frame=!moving?12+min(3,floor(rest*9)):walk<.34?floor(walk*11):riding?4+floor(t*6)%3:8+floor(t*7)%4
   cell(c,'flight',frame,x,yy,size,4,4,sin(dir)*fly*facing*.17,facing,opacity)
  }else cell(c,avatar(),(moving?16:0)+floor(t*(moving?18:7))%16,x,yy,size,16,16,0,facing)
  if(r>=3&&fast>.02)cell(c,'ride',12+floor(t*14)%4,x,yy,size*1.45,4,4,dir,1,fast)
  if(scan+1.45>t){
   const q=(t-scan)/1.45
   c.strokeStyle='rgba(255,248,177,'+(1-q)+')';c.lineWidth=4
   c.beginPath();c.arc(x,y,q*h*.8,0,tau);c.stroke();c.lineWidth=1
  }
  if(blink>0)cell(c,'world_fx',floor((.4-blink)*19),x,yy,size*2,8,8)
  if(fx&&t>=fx.at&&t-fx.at<.55)cell(c,fx.art,fx.row*8+floor((t-fx.at)*14),x,yy,size*1.6,8,8)
  orbit(c,x,y,size*.72,false,open)
 }
 function airFX(c){
  if(quiet)return
  const time=t+weather
  for(const i of [0,2])cell(c,'terrain',15,((time*(9+i)+i*270)%(w+350))-175,h*(.13+.36*i),260,4,4,0,1,.17)
  if(!zen&&event&&event.until-t>34){
   const q=(event.until-t-34)/2
   cell(c,'ride',12+floor(t*14)%4,X(event.x)+q*w*.55,Y(event.y)-q*h*.8,150,4,4,2.15)
  }
  if(!zen&&t-warp<1)cell(c,'world_fx',48+floor((t-warp)*8),w/2,h*.49,w,8,8)
  if(time%24<10)cell(c,'terrain',14,(time%24)*.135*w-.1*w,h*(.24+.06*sin(time*.6)),54,4,4,sin(time*3)*.12)
  const rain=!zen&&time%100>84
  for(let i=0;i<(rain?78:22);i++){
   const x=(i*87+time*(rain?54:12)+sin(t+i)*14)%(w+30),y=(time*(rain?390:13+i%5)+i*119)%h
   if(rain){c.strokeStyle='#f0ffffa0';c.beginPath();c.moveTo(x,y);c.lineTo(x+2,y+12);c.stroke()}
   else{c.save();c.translate(x,y);c.rotate(t+i);c.fillStyle=zen?'#ffe19acf':'#ac562f95';c.fillRect(-2,-1,5,2);c.restore()}
  }
  if(!zen){c.fillStyle='rgba(24,43,90,'+(.12-.12*cos(time*.025))+')';c.fillRect(0,0,w,h)}
 }
 // Joint coordinates in the original 418px seal cells. The seat never moves.
 let gesture=-100,drawer=0,armLift=0,armSweep=0,lastPose=0
 function cue(){
  if(t<gesture||t-gesture>=3.5)gesture=t
 }
 const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
 function drawMonk(c,x,y,size,u,age,still){
  const sheet=L.image(src('seal'))
  if(still||!sheet.naturalWidth){cell(c,'seal',7,x,y,size,3,3);return}
  const a=ritual?age*3.5:t-gesture<3.5?t-gesture:(u+8)%17
  const follow=1-Math.exp(-min(.06,t-lastPose)*19)
  lastPose=t
  armLift+=(ease(a/.92)*ease((3.5-a)/1.12)-armLift)*follow
  armSweep+=(ease((a-.94)/.58)*ease((2.36-a)/.68)-armSweep)*follow
  const lift=armLift,sweep=armSweep
  const breath=sin(u*1.26-.55)+.14*sin(u*2.52)
  const rise=2.35*breath+1.75*lift
  const sw=sheet.naturalWidth/3,sh=sheet.naturalHeight/3
  function part(id){
   c.drawImage(sheet,id%3*sw,floor(id/3)*sh,sw,sh,0,0,418,418)
  }
  function pivot(x,y,r){
   c.translate(x,y);c.rotate(r);c.translate(-x,-y)
  }
  function mask(points){
   c.beginPath();c.moveTo(points[0],points[1])
   for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
   c.closePath();c.clip()
  }
  c.save();c.translate(x-size/2,y-size/2);c.scale(size/418,size/418)
  // Fixed knees and hem, overlapping the moving jacket inside the dark belt.
  c.save();c.beginPath();c.rect(0,252,418,166);c.clip();part(7);c.restore()
  c.save();c.translate(0,-rise)
  c.save()
  pivot(248,102,.049*sin(u*1.74)+.024*sin(u*2.8-.9)-.055*sweep)
  mask([243,73,407,73,407,201,322,201,286,141,243,112])
  part(7);c.restore()
  c.save()
  mask([0,0,255,0,244,108,290,136,326,192,418,196,418,257,0,257])
  part(7);c.restore()
  c.restore()
  // Fill the lap under the moving wrist with the matching unobstructed robe.
  c.save()
  mask([126,231,178,228,202,249,205,281,148,278,126,268])
  part(2);c.restore()
  const ex=109,ey=238-rise,wx=138+34*lift-6*sweep,wy=256-rise-59*lift-13*sweep
  const dx=wx-ex,dy=wy-ey
  c.save();c.translate(ex,ey);c.rotate(atan2(dy,dx));c.scale(hypot(dx,dy)/76,1)
  c.rotate(.56);c.translate(-108,-237)
  mask([86,227,110,206,144,194,169,185,179,203,146,227,117,249,86,257])
  part(2);c.restore()
  // Match the palm and sword fingers at the wrist. Only the fingers change
  // during the turn, leaving the face and the silhouette at full opacity.
  const turn=ease((lift-.21)/.63)
  if(turn<.5){
   c.save();c.translate(wx,wy);c.rotate(-1.48*turn);c.translate(-138,-256)
   mask([133,247,151,239,182,239,182,250,160,251,181,262,204,262,204,277,174,278,137,265])
   part(7);c.restore()
  }
  else{
   c.save();c.translate(wx,wy);c.rotate(1.44*(1-turn)-.46*sweep);c.translate(-172,-197)
   mask([167,196,175,162,188,149,194,129,199,130,200,154,206,168,196,189,174,205])
   part(2);c.restore()
  }
  c.restore()
 }
 function ripple(c,x,y,r,v){
  c.save();c.strokeStyle='rgba(255,251,220,'+((1-v)*.78)+')';c.lineWidth=1.1
  c.beginPath();c.ellipse(x,y,r*v,r*v*.21,0,0,tau);c.stroke();c.restore()
 }
 function gardenAir(c,u,front){
  if(quiet)return
  if(!front){
   // Stagger three cranes. Keep the clear area around the face free of clouds.
   for(let i=0;i<3;i++){
    const q=((u+4)%31-i*.85)/10
    if(q<0||q>1)continue
    cell(c,'pond',floor(u*5+i)%4,(-.12+1.24*q)*w,h*(.185+i*.029-.047*sin(q*PI)),w*(.17-i*.027),4,4,-.12,1,.87)
   }
   for(let i=0;i<3;i++)cell(c,'terrain',15,((u*(8+i*4)+i*w*.71)%(w*2))-w*.5,h*(.27+.2*i),w,4,4,0,1,.19)
   cell(c,'pond',12+floor((sin(u*1.2)+1)*1.99),w*.11,h*.105,w*.52,4,4,sin(u*.83)*.038)
   return
  }
  if(zen!=='home'){
   for(let i=0;i<2;i++){
    const q=((u*(i?1.15:1)+i*12)%23)/23
    const px=w*(i?1.13-1.26*q:1.26*q-.13),py=h*(.81+i*.049+.021*sin(q*tau))
    cell(c,'pond',4+floor(u*6+i)%4,px,py,w*(i?.115:.14),4,4,cos(q*tau)*.29,i?-1:1,.86)
    ripple(c,px+(i?1:-1)*w*.048,py,w*.089,(u*.91+i*.45)%1)
   }
   for(let i=0;i<23;i++){
    const q=u*.5+i*9.14
    c.fillStyle='rgba(255,250,207,'+(.29+.26*sin(3*q))+')'
    c.fillRect(w*(.49+.48*sin(q*.36+i*3)),h*(.785+.105*(i%9)/9),w*(.018+.013*cos(q)),1)
   }
   for(const f of [-1,1]){
    const q=u+f*4
    cell(c,'pond',8+min(3,floor((1-cos(q*.22))*2.4)),w*(.5+f*.426),h*.862+sin(q)*3,w*.23,4,4,.05*sin(q),-f)
   }
  }
  for(let i=0;i<16;i++){
   const v=(u*(.038+.006*(i%4))+i*.618)%1,a=i*37+u*.96
   const px=w*(.5+.46*sin(i*12)+.078*sin(a)),py=v*h
   if(Math.abs(px-w*.5)<w*.16&&v>.19&&v<.55)continue
   c.save();c.translate(px,py);c.rotate(a)
   c.fillStyle=i%3?'#eb9991c7':'#ffe8d6e6'
   c.beginPath();c.ellipse(0,0,2+1.6*cos(2*a),3+i%4,0,0,tau);c.fill();c.restore()
  }
 }
 function currents(c,x,y,sz,u){
  if(quiet)return
  c.save()
  const count=ritual?68:28
  const hand=armLift*armLift
  for(let i=0;i<count;i++){
   const q=(u*(ritual?.55:.14)+i*.618)%1,side=i%2?1:-1,a=q*4+i*31
   const px=x-sz*(.037+.08*armSweep)*hand*q+side*sz*(1-q)*(.62+.14*cos(a)),py=y+sz*(.15-.34*hand*q+(1-q)*(.37*sin(a)+.12))
   const radius=(1+i%3)*sin(q*PI)
   dot(c,px,py,radius*2.1,i%3?'#64fbe029':'#ffe68829')
   dot(c,px,py,radius,i%3?'#b4fff1':'#fff6c9')
  }
  c.restore()
 }
 function meditate(c){
  const elapsed=t-start,r=rank(),age=ritual?(t-ritual.at)/ritual.duration:0
  const x=w/2,y=h*(.495-.146*drawer),sz=min(w*.975,h*(.49-.083*drawer)),base=y+sz*.42
  const bg=L.image(src(zen==='home'?'home':sea()?'sea':'retreat'))
  if(bg.naturalWidth){
   const k=max(w/bg.naturalWidth,h/bg.naturalHeight)*(1+(quiet?0:.1)*ease(elapsed/2))
   cached(c,quiet||elapsed>=2?bg.src+k:'',layer=>layer.drawImage(bg,x-bg.naturalWidth*k/2,h*.5-bg.naturalHeight*k*.5,bg.naturalWidth*k,bg.naturalHeight*k))
  }
  gardenAir(c,elapsed,false)
  if(!quiet&&window.LinhDesign){
   c.save();c.globalAlpha=.58
   const fx=window.LinhDesign.effect
   fx(c,'env-mist',elapsed,w*.23,h*.27,w*.72)
   fx(c,'env-breeze',elapsed,w*.82,h*.68,w*.31)
   fx(c,'env-ripple',elapsed,w*.24,h*.8,w*.32)
   fx(c,'env-dust',elapsed,w*.76,h*.36,w*.37)
   fx(c,'env-firefly',elapsed,w*.18,h*.53,w*.31)
   fx(c,'env-leaf',elapsed,w*.83-elapsed%3.2*w*.12,h*(.12+.13*(elapsed%3.2)),w*.16)
   fx(c,ritual?'zen-gather':'zen-breath',elapsed,x,y,sz*1.12)
   if(r>=2)fx(c,'zen-orbit',elapsed,x,y,sz*1.2)
   c.restore()
  }
  const R=min(w*.386,sz*.52)
  c.save();c.translate(x,base);c.scale(1,.32)
  if(r>=2||ritual)cell(c,'aura',0,0,0,sz*1.18,4,4,quiet?0:t*.35,1,ritual?.75:.44)
  c.restore()
  if(!quiet)for(let i=0;i<2;i++)ripple(c,x,base,sz*.64,(elapsed*.26+i/2)%1)
  const opened=quiet?1:ease(elapsed*.65)
  orbit(c,x,y+sz*.09,R,true,opened)
  drawMonk(c,x,y,sz,elapsed,age,quiet)
  const level=ritual?ritual.level:r
  if(level>=3&&!ritual)cell(c,'aura',level===3?7:11,x+sin(t*.85)*sz*.4,y-sz*.44+cos(t)*8,sz*.24)
  currents(c,x,y,sz,elapsed)
  orbit(c,x,y+sz*.09,R,false,opened)
  gardenAir(c,elapsed,true)
  if(!ritual){
   autoStyle=!quiet&&elapsed%15>10?1+floor(elapsed/15)%7:0
   return
  }
  const row=ritual.major?clamp(level-2,0,3):0
  const f=age<.32?0:row,step=clamp(floor((age<.32?age/.32:(age-.32)/.48)*4),0,3)
  const cy=y+sz*(.16-(level>=4?1.02:.28)*min(1,age*1.6))
  cell(c,'aura',4*f+step,x,cy,sz*(age<.32?1.25-age*2:level===5?.74:.46),4,4,0,1,min(1,(1-age)*5))
  if(age>.72&&age<.92)cell(c,'world_fx',32+floor((age-.72)*39),x,y,sz*1.7,8,8)
  const msg=age<.32?'Dẫn khí nhập thể':age<.8?ritual.name:ritual.result
  if(phase!==msg){phase=msg;$('verse').textContent=msg}
  if(age>=1)finish()
 }
 let lastMini=-1,quiet=false
 function frame(ms){
  raf=0
  if(!active)return
  quiet=!!reduced()
  const dt=min(.06,max(0,(ms-last)/1000))
  if(document.hidden||L.busy)last=ms
  else if(unit>0&&h>0&&(!quiet||ms-last>=49)){
   last=ms;t+=dt
   if(!zen&&$('shade').hidden)advance(dt)
   if(!active)return
   if(zen){
    drawer+=((!$('shade').hidden?1:0)-drawer)*(quiet?1:1-Math.exp(-dt*11))
    meditate(ctx)
   }
   else{
    unit=w*z
    landscape(ctx);airFX(ctx);hero(ctx)
    if(t-lastMini>=.1){overview(mini.getContext('2d'),mini.width,mini.height,false);lastMini=t}
   }
  }
  if(active&&!raf)raf=requestAnimationFrame(frame)
 }
 function zenUI(){
  $('realm').classList.toggle('sitting',!!zen)
  $('sanctum').hidden=!zen
  if(!zen)return
  $('verse').textContent=ritual?'Dẫn khí nhập thể':stage()
  $('zenTools').innerHTML=ritual?btn('skipRite','Bỏ qua'):
   btn('leaveZen','Xuất định')+btn('blades','Ngự kiếm · '+blades.length)+btn('pattern','Kiếm trận')+btn('profile',get().xp>=need()?'Đột phá':'Cảnh giới')
 }
 function enter(where,rite=null){
  asset(['seal','pond','aura',where==='home'?'home':sea()?'sea':'retreat',...(blades.some(b=>b.k===9)?['relic-14']:[])],()=>{
   go(2);stop();orbitPose.clear();added.clear();vanish=[];autoStyle=0;zen=where;gesture=t+1.15;armLift=armSweep=0;lastPose=t;drawer=0;start=t;phase='';ritual=rite
   if(rite)rite.at=t
   zenUI()
  })
 }
 function finish(){
  ritual=null;zenUI()
 }
 function breakthrough(level=rank(),major=true,result=stage()){
  enter(zen||'field',{level,major,result,name:major?['','','Ngưng tụ linh dịch','Kết Kim Đan','Nguyên Anh xuất thế','Thiên địa cộng hưởng'][level]:'Khai thông kinh mạch',duration:reduced()?.8:major?[2,2,6,8,10,12][level]:2.5})
 }
 function scroll(){
  modal('regions','<h2>'+regions[realm().region]+'</h2><small>Chạm bản đồ để di chuyển · Chọn địa danh để tự tìm đường</small><canvas id="worldScroll" width="340" height="360"></canvas>'+
   btn('cross',sea()?'Trở về Thiên Nam':'Loạn Tinh Hải · Kết Đan','solid')+
   '<div class="waylist">'+spots.map((m,i)=>btn('route:'+i,m.name,'plain')).join('')+'</div>'+btn('settleHome','Đặt động phủ tại đây','plain')+btn('gate','Các ải đã mở','plain'))
  const big=$('worldScroll');overview(big.getContext('2d'),340,360,true)
  big.onclick=e=>{
   const rect=big.getBoundingClientRect(),[a,b]=D()
   close();look=null;target={x:a*(e.clientX-rect.left)/rect.width,y:b*(e.clientY-rect.top)/rect.height,cmd:'arrive'}
  }
 }
 function rideMenu(){
  const r=realm()
  modal('rides','<h2>Pháp khí phi hành</h2><small>Trúc Cơ mở phi hành · Kết Đan mở độn thuật</small>'+
   '<div class="waylist">'+mounts.map((name,i)=>btn('ride:'+i,(window.LinhDesign?.icon('mount',i,0,'mountArt')||'')+name,i===r.mount&&(r.ride||rank()===2)?'chosen':'plain',rank()<2)).join('')+'</div>'+
   btn('ride:10','Ngự không','plain',rank()<3))
 }
 function dispatch(a,i){
  const r=realm(),p=get()
  switch(a){
   case 'pilotMenu':stop();return modal('pilgrim','<h2>Hàn Lập</h2><small>'+stage()+'</small>'+btn('zen','Nhập định','solid')+btn('rides','Phi hành','plain')+btn('profile','Cảnh giới','plain')+btn('eq:stats','Ngự kiếm','plain')+btn('tab:1','Công pháp','plain')+btn('sense','Thần thức','plain')+btn('regions','Địa đồ','plain'))
   case 'sense':close();center();zoom=.65;scan=t;get().filter=0;build();return
   case 'rides':return rideMenu()
   case 'ride':if(rank()<2||i===10&&rank()<3)return;r.ride=i<10;if(r.ride)r.mount=i;save();return close()
   case 'blades':{
    const items=p.equipmentV1.items.filter(x=>x.k||x.b===11)
    return modal('orbits','<h2>Ngự kiếm</h2><small>Thần thức · '+A.used(p)+' / '+A.capacity(p)+'</small>'+
     (items.length?'<div class="bagGrid">'+items.map(x=>ui.slot('eq:item:'+x.id,A.name(x),ui.icon((x.k||9)-1,56,true),1,x.q,p.equipmentV1.worn.includes(x.id))).join('')+'</div>':btn('hunt','Đến Rừng yêu thú nhận kiếm','solid')))
   }
   case 'pattern':cue();style=(style+1)%8;return note(['Tuần hoàn','Khai phiến','Luân chuyển','Âm dương','Quy tông','Xuyên vân','Trấn địa','Song dực'][style])
   case 'zen':return enter('field')
   case 'homeZen':return enter('home')
   case 'leaveZen':zen=false;ritual=null;style=0;zenUI();if(window.roadBridge?.leaveVisit)return window.roadBridge.leaveVisit();center();return
   case 'skipRite':return finish()
   case 'revisit':return breakthrough(i,true,['','','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần'][i])
   case 'regions':return scroll()
   case 'settleHome':r.home=[r.region,clamp(r.x+.14,0,D()[0]),clamp(r.y-.12,0,D()[1])];build();save();close();return note('Đã đặt động phủ')
   case 'erase':r.marks.splice(i,1);save();return build()
   case 'visit':{
    const name=spots[i]?.name||regions[r.region]
    return modal('place','<h2>'+name+'</h2><small>'+regions[r.region]+'</small>'+btn('zen','Nhập định','solid')+btn('settleHome','Đặt động phủ','plain')+btn('sense','Thần thức','plain')+btn('regions','Địa đồ','plain'))
   }
   case 'omen':{
    if(!event)return
    const {id,name}=event
    event=null;p.filter=0;build()
    const choices=spots.map((m,index)=>({m,index,item:p.area.items[+m.cmd.split(':')[1]]}))
     .filter(({m,item})=>m.cmd.startsWith('pick:')&&(id===7?item.type==='ore'||item.m:id===14?item.type==='herb':item.type==='mob'))
    const match=choices[floor(Math.random()*choices.length)]
    return modal('omen','<h2>'+name+'</h2>'+ (match?btn('route:'+match.index,'Đi tới '+match.m.name,'solid'):'Linh khí đã tan.'))
   }
   case 'route':return route(i)
   case 'area':return i<=p.chapter?act('stage:'+i):note('Cần vượt '+chapters[p.chapter])
   case 'arrive':return
   case 'hunt':zen=false;zenUI();go(2);p.filter=0;build();return route(spots.findIndex(m=>m.cmd==='pick:1'))
   case 'quest':{
    const k=min(7,p.chapter),other=sea()!==(k===5||k===6)
    if(k<p.chapter)return act('gate')
    if(other)return modal('portal','<h2>'+chapters[k]+'</h2>'+btn('cross','Đến '+regions[1-r.region],'solid')+(k<p.chapter?btn('stage:'+k,'Đánh lại','plain'):''))
    return route(spots.findIndex(m=>m.cmd==='area:'+k))
   }
   case 'cross':{
    if(!sea()&&rank()<3)return note('Đạt Kết Đan để vượt biển')
    const region=1-r.region
    return asset([land[region],region?'ocean':'meadow'],()=>{
     stop();close();event=null;warp=t;r.region=region;r.x=D()[0]/2;r.y=D()[1]/2
     center();build();save();note(regions[region])
    })
   }
   case 'center':center();return
   case 'zoom':zoom=clamp(zoom*(i?1.35:1/1.35),.25,1.7);return
   default:return false
  }
 }
 function speedOn(){
  const ms=performance.now()
  if(rank()>=4&&pressed&&ms-pressed<310){
   const [W,H]=D(),r=realm()
   r.x=clamp(r.x+cos(dir)*.75,0,W);r.y=clamp(r.y+sin(dir)*.75,0,H);blink=.4
  }
  pressed=ms;burst=.22
 }
 function input(){return active&&!zen&&$('shade').hidden&&!L.busy}
 const base=$('joystick')
 function steer(e){
  const rect=base.getBoundingClientRect(),a=rect.width*.34
  const dx=e.clientX-rect.left-rect.width/2,dy=e.clientY-rect.top-rect.height/2,d=hypot(dx,dy)
  stick=d<5?[0,0]:[dx/max(a,d),dy/max(a,d)]
  pad.style.transform='translate('+stick[0]*a+'px,'+stick[1]*a+'px)'
 }
 base.onpointerdown=e=>{base.setPointerCapture(e.pointerId);steer(e)}
 base.onpointermove=e=>{if(base.hasPointerCapture(e.pointerId))steer(e)}
 base.onlostpointercapture=()=>{stick=[0,0];pad.style.transform=''}
 boost.onpointerdown=e=>{boost.setPointerCapture(e.pointerId);held=true;speedOn()}
 boost.onlostpointercapture=()=>held=false
 addEventListener('keydown',e=>{
  const k=e.key.toLowerCase()
  if(!input()||!['w','a','s','d',' '].includes(k)||e.metaKey||e.ctrlKey||e.altKey)return
  e.preventDefault();keys.add(k);if(k===' '&&!e.repeat)speedOn()
 })
 addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
 addEventListener('blur',stop)
 let dragged=false
 map.onwheel=e=>{if(input()){e.preventDefault();dispatch('zoom',e.deltaY<0?1:0)}}
 map.onpointerdown=e=>{
  if(!input())return
  map.setPointerCapture(e.pointerId)
  dragged=!!pointers.size
  pointers.set(e.pointerId,[e.clientX,e.clientY,performance.now()])
 }
 map.onpointermove=e=>{
  const a=pointers.get(e.pointerId);if(!a||!input())return
  const dx=e.clientX-a[0],dy=e.clientY-a[1]
  if(!dragged&&hypot(dx,dy)<6)return
  dragged=true;target=null
  if(pointers.size===2){
   const b=Array.from(pointers.values()).find(q=>q!==a)
   zoom=clamp(zoom*hypot(e.clientX-b[0],e.clientY-b[1])/max(1,hypot(a[0]-b[0],a[1]-b[1])),.25,1.7)
  }else{
   const [W,H]=D()
   look??={x:cx,y:cy};look.x=clamp(look.x-dx/unit,0,W);look.y=clamp(look.y-dy/unit,0,H)
  }
  a[0]=e.clientX;a[1]=e.clientY
 }
 map.onpointercancel=e=>pointers.delete(e.pointerId)
 map.onpointerup=e=>{
  const a=pointers.get(e.pointerId);pointers.delete(e.pointerId)
  if(!a||dragged||!input())return
  const rect=map.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top,[W,H]=D(),r=realm()
  const dest={x:clamp(cx+(x-w/2)/unit,0,W),y:clamp(cy+(y-h*.49)/unit,0,H),cmd:'arrive'}
  if(performance.now()-a[2]>520){
   r.marks.push([r.region,dest.x,dest.y]);if(r.marks.length>8)r.marks.shift()
   build();save();return note('Đã đánh dấu')
  }
  if(hypot(x-X(r.x),y-Y(r.y))<31)return dispatch('pilotMenu')
  const dist=m=>hypot(x-X(m.x),y-Y(m.y))
  const m=spots.filter(m=>dist(m)<max(21,m.size*z*.56)).sort((a,b)=>dist(a)-dist(b))[0]
  look=null;target=m||dest
 }
 function show(on,battle=false){
  if(!on){stop();zen=false;ritual=null;style=0;autoStyle=0;zenUI()}
  if(on&&!active){last=performance.now();lastMini=-1}
  active=on;controls.hidden=!on;canvas.hidden=!on&&!battle
  if(battle&&w&&h)landscape(ctx)
  if(!on){backdrop=null;cacheKey='';return}
  w=map.clientWidth;h=map.clientHeight;unit=w*z
  const dpr=min(2,window.devicePixelRatio||1)
  if(canvas.width!==floor(w*dpr)||canvas.height!==floor(h*dpr)){
   canvas.width=floor(w*dpr);canvas.height=floor(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  build();zenUI();$('realm').classList.toggle('roaming',moving&&!zen)
  if(!raf)raf=requestAnimationFrame(frame)
 }
 if(sea())asset(['sea','ocean'],build)
 return {show,dispatch,build,breakthrough,center,stop}
}

// One-shot non-combat sequences never own the inventory mutation or reward.
window.lifeAnimation=(name,anchor,still=false)=>{
 if(still||document.hidden)return
 const root=document.getElementById('realm'),rect=root.getBoundingClientRect()
 const at=anchor?.getBoundingClientRect()||rect
 const clips={herb:['work',0,4,840],water:['work',8,4,900],book:['work',12,4,880],charge:['craft',0,8,1550],pill:['craft',8,4,1100],forge:['craft',12,4,1050]}
 const [sheet,start,count,ms]=clips[name]
 const el=document.createElement('i')
 el.className='lifeSprite '+sheet
 el.style.left=(at.left+at.width/2-rect.left)+'px'
 el.style.top=(at.top+at.height/2-rect.top)+'px'
 el.style.backgroundImage='url(assets/sprites/'+sheet+'.png)'
 root.append(el)
 const frames=Array.from({length:count},(_,i)=>({backgroundPosition:((start+i)%4*100/3)+'% '+(Math.floor((start+i)/4)*100/3)+'%',offset:i/count,easing:'steps(1,end)'}))
 el.animate([...frames,{...frames.at(-1),offset:1}],ms).onfinish=()=>el.remove()
}
