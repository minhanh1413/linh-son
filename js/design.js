// Atlas data is bundled so the game can be opened directly from disk.
window.LinhDesign=(()=>{
 const catalog=window.LinhSheets,images={},base='assets/sprites/design/'
 for(const [id,a] of Object.entries(catalog)){
  const img=images[id]=window.LinhLoad?.image(base+a.image)||new Image()
  img.onload=()=>{
   if(id==='hud-cultivation')bar(document.querySelector('#road .cultivate canvas'))
   if(id.startsWith('item-r')&&[0,1,2,3,4].every(q=>images['item-r'+q]?.naturalWidth))document.documentElement.classList.add('frames-ready')
  }
  if(!window.LinhLoad)img.src=base+a.image
 }
 function damage(c,n,x,y,crit,u,width,kind='normal'){
  const id='digits-'+(kind==='mega'?kind:crit?'critical':kind),img=images[id],a=catalog[id]
  if(!img?.naturalWidth)return false
  const glyphs=Array.from(String(n).replace(/−/g,"-"),k=>a.glyphs[k])
  if(glyphs.some(g=>!g))return false
  const pulse=Math.sin(Math.min(1,u*3)*Math.PI)
  const size=kind==='mega'?30+4*pulse:crit?22+4*pulse:kind==='normal'?15:17
  const scale=size/82,w=glyphs.reduce((s,g)=>s+g.advance,0)*scale
  let left=Math.min(width-w-3,Math.max(3,x-w/2))
  const side=a.cell*scale
  c.save()
  c.shadowColor='#162120';c.shadowBlur=3;c.shadowOffsetY=1
  for(const g of glyphs){
   c.drawImage(img,g.col*a.cell,g.row*a.cell,a.cell,a.cell,left-(a.cell-g.advance)*scale/2,y-g.baseline*scale,side,side)
   left+=g.advance*scale
  }
  c.restore()
  return true
 }
 function effect(c,id,seconds,x,y,size){
  const img=images[id],a=catalog[id]
  if(!img?.naturalWidth)return false
  const clip=a.clips[0]
  let ms=seconds*1000
  if(a.loop)ms%=a.ms
  else if(ms>=a.ms)return true
  let i=0
  while(i<clip.frames.length-1&&ms>=clip.frameMs[i])ms-=clip.frameMs[i++]
  c.drawImage(img,clip.frames[i]*a.cell,clip.row*a.cell,a.cell,a.cell,x-size*a.pivot[0]/a.cell,y-size*a.pivot[1]/a.cell,size,size)
  return true
 }
 function hp(c,kind,x,y,w,h,fraction){
  const id=kind==='pity'||kind==='crafting'?'hud-'+kind:'hud-hp-'+kind,a=catalog[id],img=images[id]
  if(!img?.naturalWidth)return false
  const fill=Math.min(1,Math.max(0,fraction))
  function layer(name,f,height){
   if(!f)return
   const cell=a.cells[name],[sx,sy,sw,sh]=cell.bounds
   c.drawImage(img,cell.col*a.cell+sx,cell.row*a.cell+sy,sw*f,sh,x,y+(h-height)/2,w*f,height)
  }
  layer('rail',1,h);layer('fill',fill,h*.67)
  return true
 }
 function burst(id,target,size=92,at=null){
  const a=catalog[id]
  if(!target||!a||!images[id]?.naturalWidth||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const node=document.createElement('canvas'),rect=target.getBoundingClientRect()
  node.width=node.height=128
  const x=at?at[0]:rect.left+rect.width/2,y=at?at[1]:rect.top+rect.height*.46
  node.style.cssText='position:fixed;pointer-events:none;z-index:2147482000;width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px'
  const c=node.getContext('2d'),start=performance.now()
  document.body.append(node)
  function play(now){
   const ms=Math.max(0,now-start)
   if(ms>=a.ms||document.hidden||!target.isConnected){node.remove();return}
   c.clearRect(0,0,128,128);effect(c,id,ms/1000,64,64,128)
   requestAnimationFrame(play)
  }
  requestAnimationFrame(play)
 }
 function bar(canvas){
  const id='hud-cultivation',img=images[id],a=catalog[id]
  if(!canvas||!img?.naturalWidth||canvas.dataset.drawn)return
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
  const fraction=Math.max(0,Math.min(1,+canvas.dataset.xp/100))
  function stripe(name,left,width,top,height,pad){
   const g=a.cells[name],[x,y,b,bh]=g.bounds,sx=g.col*a.cell+x,sy=g.row*a.cell+y
   const end=Math.round(pad*height/bh)
   const part=(xx,sw,dx,dw)=>c.drawImage(img,sx+xx,sy,sw,bh,left+dx,top,dw,height)
   part(0,pad,0,end);part(pad,b-2*pad,end,width-2*end);part(b-pad,pad,width-end,end)
  }
  stripe('rail',0,w,6,h-12,20)
  const length=(w-64)*fraction
  if(length){
   c.save();c.beginPath();c.rect(32,0,length,h);c.clip()
   stripe('fill',32,w-64,19,h-38,8)
   c.restore()
   const g=a.cells.glow,[x,y,b,bh]=g.bounds
   c.drawImage(img,g.col*a.cell+x,y,b,bh,32+length-65,11,78,48)
  }
  canvas.dataset.drawn='yes'
  canvas.parentNode.classList.add('painted')
 }
 function frame(names,tier=2){
  const a=catalog['item-r'+tier]
  return names.map(name=>{
   const g=a.cells[name]
   return '<span aria-hidden="true" class="framePart '+name+'" style="background-position:'+g.col*100/(a.cols-1)+'% '+g.row*100/(a.rows-1)+'%"></span>'
  }).join('')
 }
 // Match the V3 preview: idle above badges, then aura only on selection.
 function overlay(tier,key,selected=false){
  const phase=Array.from(key).reduce((n,ch)=>(n*31+ch.charCodeAt(0))%7919,0)
  return '<canvas class="gearFx" aria-hidden="true" width="128" height="128" data-rank="'+tier+'" data-phase="'+phase*617%7919+'" data-selected="'+Number(selected)+'"></canvas>'
 }
 function paintSlot(node,now){
  const {rank,phase,selected}=node.dataset,ms=now+Number(phase)
  const active=selected==='1'||node.parentElement.classList.contains('inspect')
  const idle=Number(rank)>0?'item-idle-r'+rank:null
  function column(id){
   const a=catalog[id]
   return a&&images[id]?.naturalWidth?Math.floor((ms%a.ms)/a.ms*a.cols):-1
  }
  const i=idle?column(idle):-1,j=active?column('item-aura'):-1
  const key=i+':'+j
  if(node.lastFrame===key)return
  node.lastFrame=key
  const c=node.getContext('2d')
  c.clearRect(0,0,128,128)
  if(i>=0)c.drawImage(images[idle],128*i,0,128,128,0,0,128,128)
  if(j>=0)c.drawImage(images['item-aura'],128*j,0,128,128,0,0,128,128)
 }
 if(typeof document!=='undefined'&&document.getElementsByClassName){
  const ambient=document.getElementsByClassName('lsAmbient')
  const slots=document.getElementsByClassName('gearFx')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let last=-100
  function tick(now){
   requestAnimationFrame(tick)
   if(document.hidden||window.LinhLoad?.busy||(!slots.length&&!ambient.length)||now-last<30)return
   last=now
   for(const node of ambient)if(node.offsetWidth){
    const ctx=node.getContext('2d'),id=node.dataset.fx,a=catalog[id]
    if(!a||!images[id].naturalWidth)continue
    const frame=reduced.matches?0:Math.floor(now%a.ms/a.ms*a.cols)
    if(node.lastFrame===frame)continue
    node.lastFrame=frame
    ctx.clearRect(0,0,128,128)
    effect(ctx,id,reduced.matches?0:now/1000,a.pivot[0],a.pivot[1],128)
   }
   for(const node of slots)if(node.offsetWidth)paintSlot(node,reduced.matches?0:now)
  }
  requestAnimationFrame(tick)
 }
 function ready(){
  document.documentElement.classList.add('frames-ready')
  for(const [id,group,i] of [['wallet','material',0],['qi','road',9],['pill','consumable',0],['pot','consumable',1]]){
   const img=document.querySelector('#'+id+' img')
   if(img)img.outerHTML=icon(group,i,0,'stockArt')
  }
  bar(document.querySelector('#road .cultivate canvas'))
 }
 // Look up the semantic key: sword IDs start at 1, inlays at 2 and pets at 5.
 function icon(group,index,size=0,classes='',inside=''){
  const a=catalog['icon-'+group],key=group+'-'+String(index).padStart(2,'0')
  const cell=a?.cells?.[key]
  if(!cell)return ''
  const x=cell.col*100/Math.max(1,a.cols-1),y=cell.row*100/Math.max(1,a.rows-1)
  const dimensions=size?'--s:'+size+'px;width:'+size+'px;height:'+size+'px;':''
  return '<i aria-hidden="true" data-icon="'+key+'" class="lsIcon '+classes+'" style="'+dimensions+
   'background-image:url('+base+a.image+');background-position:'+x+'% '+y+'%!important;background-size:'+a.cols*100+'% '+a.rows*100+'%!important;background-repeat:no-repeat">'+inside+'</i>'
 }
 function puppet(c,id,row,time,x,ground,size,flip=false,alpha=1){
  const key='puppet-0'+id,a=catalog[key],img=images[key]
  if(!img?.naturalWidth)return false
  const clip=a.clips[row],n=Math.floor(Math.max(0,time)*clip.fps)
  const frame=clip.loop?n%8:Math.min(n,7)
  c.save();c.translate(x,ground);c.scale(flip?-1:1,1);c.globalAlpha=alpha
  c.drawImage(img,frame*a.cell,row*a.cell,a.cell,a.cell,-size/2,-size*a.pivot[1]/a.cell,size,size)
  c.restore();return true
 }
 function muzzle(id,x,ground,size,flip=false){
  const a=catalog['puppet-0'+id]
  return [x+(flip?-1:1)*(a.socket[0]-a.pivot[0])*size/a.cell,ground+(a.socket[1]-a.pivot[1])*size/a.cell]
 }
 return {puppet,muzzle,icon,damage,effect,hp,burst,bar,frame,overlay,paintSlot,ready}
})()
