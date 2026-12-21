// Visual controller. Combat alone decides hit times, costs and damage.
window.LinhMotion=(()=>{
 const sets=window.MotionClips
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
 function frame(c,ms){
  ms=c.loop?ms%c.ms:clamp(ms,0,c.ms)
  let i=0
  while(i<c.frames.length-1&&ms+1e-7>=c.frameMs[i])ms-=c.frameMs[i++]
  return i
 }
 // Keep the V15 silhouette at 64 logical pixels, anchored at the feet.
 const bodyScale=(c,i,size)=>c.bodyPx?size*64/(84*c.bodyPx[i]):size/(c.cell||128)
 function sprite(ctx,c,i,x,y,size,flip,alpha=1){
  const img=window.LinhLoad.image('assets/sprites/motion/'+c.sheet+'.png')
  if(!img.naturalWidth)return false
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y)
  const cell=c.cell||128,scale=bodyScale(c,i,size)
  ctx.scale(flip?-scale:scale,scale)
  const index=c.frames[i],cols=c.cols||8
  ctx.drawImage(img,index%cols*cell,(c.row+Math.floor(index/cols))*cell,cell,cell,-c.pivot[0],-c.pivot[1],cell,cell)
  ctx.restore()
  return true
 }
 // Paths follow the order of the twelve curves in road.js.
 const gestures=['cut','point','sweep','guide','orbit','dance','array','seal','remote','converge','recall','burst']
 function create(grounded=false){
  let volley=null,lastAir=-Infinity
  let rank=-1,move,turn=0,evade=0,nextEvade=0,nextSpecial=0,lastCast=-1,lastSkill=-1
  function reset(){volley=null;lastAir=-Infinity;rank=-1;move=null;turn=evade=nextEvade=nextSpecial=0;lastCast=lastSkill=-1}
  function start(id,t,x,lane,limit){
   const c=sets['r'+rank][id]
   const end=clamp(x+c.dx,42,limit)
   const side=id==='sidestep'||id==='escape'||id==='swap'||(end===x&&c.dx!==0)
   move={id,c,t,x,lane,end,to:side?(lane>=387?370:404):387,limit,until:t+c.ms/1000}
  }
  // Positive lead means a predicted launch. Only an actual launch commits the pose.
  function sword(t,lead=0,path=1){
   if(grounded){
    if(rank<0)return
    const id=gestures[path]||'point'
    const clip=window.SwordClips?.['r'+rank]?.[id]||sets['r'+rank].sword
    if(lead>clip.releaseMs/1000)return
    // One follow-through per short group. Each blade still emits a hand cue.
    if(volley?.released&&t-volley.at<Math.min(.34,(volley.clip.ms-volley.clip.releaseMs)/1000)){
     if(!lead)volley.last=t
     return
    }
    if(lead&&volley?.released)return
    volley={at:t+lead,last:t+lead,released:!lead,clip,id}
    return
   }
   if(rank<0)return
   const clip=sets['r'+rank].sword
   const at=t+lead
   if(volley&&volley.released&&t<volley.last+.34){
    if(!lead)volley.last=t
    return
   }
   if(lead>clip.releaseMs/1000)return
   volley={at,last:at,released:lead===0,clip}
  }
  function update(t,r,foe,cast,skill=null){
   if(grounded){
    if(rank!==r||!move||t<move.t){
     reset();rank=r;start('guard',t,70,387,155)
    }
    if(volley&&t>volley.at+(volley.released?(volley.clip.ms-volley.clip.releaseMs)/1000:.04))volley=null
    if(!volley&&cast?.priority===3&&cast.start!==lastCast&&t-cast.start<.08){
     start('charm',t,70,387,155);lastCast=cast.start
    }else if(!volley&&skill&&skill.time!==lastSkill&&t-skill.time<.08&&['relic','puppet'].includes(skill.id)){
     start(skill.id,t,70,387,155);lastSkill=skill.time
    }else if(move.id!=='guard'&&(volley||t>=move.until))start('guard',t,70,387,155)
    return
   }
   const limit=clamp(foe-48,42,155)
   if(r!==rank||!move||t<move.t-1e-8){
    reset();rank=r;start('entry',t,42,387,limit);nextSpecial=t+9
   }
   if(volley&&t>volley.last+(volley.released ? .49 : .04))volley=null
   if(t+1e-9<move.until)return
   const x=Math.min(limit,move.end),close=foe-x<94
   let id='guard'
   if(foe===Infinity)id=x<75?'advance':x>110?'brake':'guard'
   else if(close&&t>=nextEvade){
    const choices=x<62?['duck','sidestep','parry','escape']:['retreat','sidestep','parry','swap']
    id=choices[evade++%choices.length]
    if(id==='escape'&&t-lastAir<8)id='duck'
    nextEvade=t+2.6
   }else if(!volley&&skill&&skill.time!==lastSkill){
    id=skill.id;lastSkill=skill.time
    if(id==='finisher'&&t-lastAir<8)id='parry'
   }else if(!volley&&cast&&cast.start!==lastCast&&cast.priority===3){id='charm';lastCast=cast.start}
   else if(!volley&&close&&t>=nextSpecial&&t-lastAir>=8){
    id=['vault','signature','skyfold'][turn++%3];nextSpecial=t+10
   }else if(!close&&foe<Infinity&&x<70)id='advance'
   else if(!close&&foe<Infinity&&x>100)id='brake'
   else if(!volley&&foe<Infinity&&move.id==='guard')id='sidestep'
   if(['escape','vault','signature','skyfold','finisher'].includes(id))lastAir=t
   start(id,Math.max(move.until,t-.1),x,move.to,limit)
  }
  function sample(t,limit=155,still=false,anchor=null){
   if(!move)return null
   if(grounded){
    // Keep the same costume and empty hands between volleys, including support casts.
    const styles=window.SwordClips?.['r'+rank]
    const support={guard:'point',charm:'seal',relic:'burst',puppet:'remote'}[move.id]
    const c=volley?.clip||styles?.[support]||move.c
    const rest=!volley&&move.id==='guard'&&c.cell===192
    const elapsed=volley?clamp(c.releaseMs+(t-volley.at)*1000,0,c.ms):rest?0:(t-move.t)*1000
    const i=frame(c,still?0:elapsed),hand=c.hand[i],scale=bodyScale(c,i,84)
    const x=70,y=387
    return {time:t,id:volley?'sword':move.id,gesture:volley?.id,release:volley?.released?volley.last:null,c,i,x,y,ground:y,h:0,
     u:elapsed/c.ms,hand:[x+(hand[0]-c.pivot[0])*scale,y+(hand[1]-c.pivot[1])*scale]}
   }
   const {id,c,x,lane,end,to}=move
   const ms=Math.max(0,(t-move.t)*1000),u=clamp(ms/c.ms,0,1)
   const tele=rank>=2&&['blink','swap','skyfold','echo'].includes(id)
   let p=smooth((u-.1)/.76),xx=x+(end-x)*p
   if(id==='retreat')xx=x+(end-x)*smooth(u/.74)
   if(id==='rebound')xx=x+18*Math.sin(2*Math.PI*u)
   if(id==='echo')xx=x+34*(tele?Number(u>=.45&&u<.82):Math.sin(Math.PI*u))
   else if(tele)xx=u<.45?x:end
   if(id==='signature'){
    if(rank===0)xx-=26*Math.sin(Math.PI*u)
    if(rank===1)xx+=17*Math.sin(2*Math.PI*u)
    if(rank===2)xx+=26*Math.sin(2*Math.PI*u)
    if(rank>=3)xx=u<.32?x:u<.6?x+34:end
   }
   const v=clamp((u-.13)/.7,0,1)
   let h=c.height*4*v*(1-v)
   if(id==='signature'&&rank===1)h=c.height*Math.abs(Math.sin(2*Math.PI*v))
   if(tele&&id==='skyfold')h=u<.45?0:c.height*(1-smooth((u-.45)/.42))
   if(!['vault','skyfold','signature','finisher','escape'].includes(id))h=0
   else h*=.72
   if(still)h=0
   const ground=anchor?anchor.y:lane+(to-lane)*p
   xx=anchor?anchor.x:clamp(still?end:xx,42,Math.max(42,Math.min(limit,move.limit)))
   let pose=c,name=id,elapsed=ms
   if(volley&&t<=volley.last+.49){
    pose=volley.clip;name='sword'
    // Keep the extended hand through staggered blades, then recover once.
    const age=t-volley.last
    // Hold the pointing frame across gaps up to 290 ms between blades.
    elapsed=t<volley.at?Math.max(0,pose.releaseMs+1000*(t-volley.at)):
     pose.releaseMs+(pose.ms-pose.releaseMs)*clamp((age-.30)/.19,0,1)
   }
   const i=frame(pose,still?0:elapsed),y=ground-h,hand=pose.hand[i]
   const scale=(anchor?.size||84)/128
   const hide=pose===c&&!still&&tele&&u>=.39&&u<.49
   return {time:t,id:name,c:pose,u:pose===c?u:elapsed/pose.ms,i,x:xx,y,h,ground,hide,tele:pose===c&&tele,hand:[xx+(hand[0]-64)*scale*(anchor?.flip?-1:1),y+(hand[1]-111)*scale]}
  }
  function draw(ctx,s,size=84,flip=false,still=false,anchored=false){
   if(!s)return false
   const {id,c,u,i,x,y,ground,tele}=s
   const fx=(key,age,xx,yy,ratio=.88)=>{
    const clip=sets.fx[key]
    if(age>=0&&age<clip.ms)sprite(ctx,clip,frame(clip,age),xx,yy,size*ratio,flip)
   }
   if(!still){
    if(tele){
     if(!anchored)fx('dissolve',(u-.27)*c.ms,move.x,move.lane-size*.37)
     fx('condense',(u-.45)*c.ms,x,y-size*.37)
    }
    if(!anchored&&rank>=3&&u>.35&&u<.9&&(tele||id==='signature')){
     sprite(ctx,c,1,move.x,move.lane,size,flip,.23)
     if(rank===4&&id==='signature'&&u>.6)sprite(ctx,c,3,move.x+34,move.lane-40,size,flip,.17)
    }
    if(s.h>0||['vault','skyfold','signature','finisher','escape'].includes(id)){
     fx('dust',(u-.08)*c.ms,anchored?x:move.x,anchored?ground:move.lane)
     fx('ripple',(u-.8)*c.ms*2,x,ground)
    }
   }
   const drawn=s.hide||sprite(ctx,c,i,x,y,size,flip)
   if(!still&&!s.hide&&c.releaseMs!=null&&['sword','signature','charm','relic','finisher'].includes(id)){
    const elapsed=id==='sword'?(volley.released?(s.time-volley.last)*1000:-1):u*c.ms-c.releaseMs
    if(elapsed>=0&&elapsed<180)fx('condense',elapsed*1.3,...s.hand,.36)
   }
   return drawn
  }
  return {update,sample,draw,reset,sword}
 }
 return {create,frame}
})()
