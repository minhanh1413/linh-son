// Render in the same 360 x 640 space as the idle lane. Atlas pivots are in source pixels.
window.vanDaoArt=(ctx,quiet)=>{
 const dir='assets/sprites/vandao/',images={},url=id=>dir+id+'.png'
 const sheets=[
  'quake-wave quake-hit','armor-on armor-loop armor-break','claw-a claw-b claw-c',
  'fire-orb fire-hit fire-resist','summon-gate spirit-run spirit-hit spirit-dispel',
  'heal-root heal-pulse heal-burn','shield-segment shield-crack shield-break',
  'bolt-warning bolt-column bolt-hit','shadow-cut shadow-trail weak-loop',
  'demon-blade demon-spirit spirit-hit spirit-dispel mask-break rage-loop'
 ]
 const id=i=>'vd-'+String(i+1).padStart(2,'0')
 function prepare(index,done){
  const files=[...([4,5,7].includes(index)?['fire-orb']:[]),'vd-arena','vd-ambient',id(index),...sheets[index].split(' ')]
  for(const key of files){
   if(images[key])continue
   const img=images[key]=window.LinhLoad?.image(url(key))||new Image()
   if(!window.LinhLoad)img.src=url(key)
  }
  return window.LinhLoad?.ensure?.('Vào Vấn Đạo Đài',files.map(url),done)
 }
 function draw(key,age,x,y,size,progress){
  if(!(age>=0))return
  const [file,cols,row,w,h,ox,oy,ms,loop]=window.VanDaoAtlas[key],img=images[file]
  if(!img?.naturalWidth)return
  const i=Math.floor(progress==null?age*1000/ms:progress*8)
  if(!loop&&progress==null&&i>=8)return
  const n=quiet.matches?3:loop&&progress==null?i%8:Math.min(7,i),s=size/w
  ctx.drawImage(img,n%cols*w,row+Math.floor(n/cols)*h,w,h,x-ox*s,y-oy*s,size,h*s)
 }
 function arena(t){
  const bg=images['vd-arena']
  if(bg?.naturalWidth)ctx.drawImage(bg,0,0,360,640)
  draw('vd-ambient/cloud',t,77,206,165)
  draw('vd-ambient/cloud',t+.35,302,220,130)
  draw('vd-ambient/banner',t,27,230,84)
 }
 function actor(f,t,hx,hy,px,tank){
  const {m,kind,events}=f,u=t-f.start,dt=u-f.release
  const strike=events.find(e=>['smash','blink'].includes(e.type)&&u>=e.from&&u<e.end+.18)
  const lunge=quiet.matches||!strike?0:Math.sin((u-strike.from)*Math.PI/(strike.end-strike.from+.18))
  const x=m.x-(tank?38:128)*lunge,y=388,bodyY=345
  const wind=1+u-f.cast,weak=f.weak>u
  const state=f.shield||f.plate>u||f.regen||weak||m.phase||u<f.specialUntil
  let clip='idle',age=u
  if(f.dead){clip='death';age=t-f.killedAt}
  else if(dt<.4){clip='release';age=dt}
  else if(wind>=0){clip='windup';age=wind}
  else if(strike||t-m.attack<.48&&dt>=.48){clip='attack';age=strike?u-strike.from:t-m.attack}
  else if(t-m.flash<.16){clip='hit';age=(t-m.flash)*2}
  else if(m.x>(f.ranged?279:249)){clip='enter'}
  else if(state)clip='special'
  if(!f.dead){
   if(f.regen)draw('heal-root',dt,x,y,135,dt%1)
   if(kind==='summon')draw('summon-gate',dt,x,y,132)
   if(kind==='shadow'&&strike)draw('shadow-trail',u-strike.from,m.x,bodyY,124)
   if(kind==='bolt'&&wind>=0)draw('bolt-warning',wind,hx,388,116,wind)
  }
  draw(id(f.index)+'/'+clip,age,x,y,132,clip==='attack'?age/.48:undefined)
  if(f.dead)return
  if(f.plate>u)draw(dt<.48?'armor-on':'armor-loop',dt,x,bodyY,138)
  if(f.shield)for(let i=0;i<f.shield;i++){
   const angle=i*Math.PI/4+(quiet.matches?0:u*.65)
   draw('shield-segment',u,x+47*Math.cos(angle),bodyY+44*Math.sin(angle),32)
  }
  if(m.phase)draw('rage-loop',u,x,bodyY,144)
  if(weak)draw('weak-loop',dt,x,bodyY,135)
  for(const [key,start] of Object.entries(f.flashes))draw(key,u-start,x,bodyY,124)
  for(const e of events){
   const a=u-e.from
   if(a<0)continue
   const dx=tank&&e.type!=='lightning'?px:hx,v=Math.min(1,a/(e.end-e.from)),sx=m.x+(dx-m.x)*v,b=u-e.end
   if(e.dispelled){draw('spirit-dispel',b,e.dispelX??dx,hy,90);continue}
   if(e.type==='lightning'){
    if(!e.done)draw('bolt-column',a,hx,388,122,v)
    else draw('bolt-hit',b,hx,388,128)
   }else if(e.type==='spirit'){
    if(!e.done)draw(kind==='demon'?'demon-spirit':'spirit-run',a,sx,388,94,v)
    else draw('spirit-hit',b,dx,hy,90)
   }else if(e.type==='wave'){
    if(!e.done)draw('quake-wave',a,sx,388,105,v)
    else draw('quake-hit',b,dx,388,110)
   }else if(e.type==='blade'&&!e.done)draw('demon-blade',a,sx,hy,92,v)
   else if(e.type==='orb'&&!e.done)draw('fire-orb',a,sx,hy-20*Math.sin(v*Math.PI),64,v)
   else if(e.type==='blink')draw('shadow-cut',a,dx,hy,119)
   else if(e.claw)draw(e.claw,a,dx,hy,104)
   else if(e.done&&kind==='fire')draw('fire-hit',b,dx,hy,92)
   else if(e.done&&b<.22)drawImpact(dx,hy,b)
  }
 }
 function drawImpact(x,y,age){window.LinhDesign?.effect(ctx,'hit-normal-a',age,x,y,84)}
 return {prepare,arena,actor}
}
