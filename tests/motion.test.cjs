const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const window={LinhLoad:{image:path=>({naturalWidth:1024,path})}}
for(const f of ['motion-catalog','motion'])vm.runInNewContext(fs.readFileSync('js/'+f+'.js','utf8'),{window})
const {LinhMotion:M,MotionClips:clips}=window
let count=0
for(const set of Object.values(clips))for(const c of Object.values(set)){
 const path='assets/sprites/motion/'+c.sheet+'.png'
 assert.ok(fs.existsSync(path)&&fs.readFileSync('js/asset-list.js','utf8').includes(path))
 let t=0
 c.frameMs.forEach((d,i)=>{assert.equal(M.frame(c,t+d/2),i);t+=d;count++})
 assert.equal(t,c.ms)
}
assert.equal(count,992)
const ctx={save(){},restore(){},globalAlpha:1,translate(){},scale(){},drawImage(img,x,y,w,h,...args){
 assert(x>=0&&x+w<=1024&&y>=0&&y+h<=512&&args.every(Number.isFinite))
}}
for(let r=0;r<=4;r++){
 let reference
 for(const fps of [30,60,120]){
  const ctrl=M.create(),seen=new Set(),timeline=[]
  let height=0,distance=0
  for(let i=0;i<30*fps;i++){
   const t=i/fps
   ctrl.update(t,r,275,null)
   const v=ctrl.sample(t)
   assert(v.x>=42&&v.x<=155&&v.ground>=369&&v.ground<=405&&v.hand.every(Number.isFinite))
   assert(ctrl.draw(ctx,v))
   if(r<2)assert(!v.hide)
   if(i%fps===0)timeline.push(v.id)
   height=Math.max(height,v.h);distance=Math.max(distance,v.x-42);seen.add(v.id)
  }
  assert.equal(height,0,'no unsolicited jumps at range')
  assert(distance>=28&&seen.has('guard')&&seen.has('sidestep'))
  const near=M.create()
  let airborne=false,jumps=0,prev=-Infinity
  for(let i=0;i<30*fps;i++){
   const t=i/fps
   near.update(t,r,100,null)
   const a=near.sample(t,52)
   if(!airborne&&a.h>0){assert(t-prev>=7.8);prev=t;jumps++}
   airborne=a.h>0
  }
  assert(jumps>0&&jumps<=4)
  const aim=M.create()
  aim.update(0,r,275,null)
  aim.sword(.71,.29)
  assert.equal(aim.sample(.71).i,0)
  for(const t of [1,1.12,1.24,1.53,1.82]){
   aim.update(t,r,275,{priority:3,start:t})
   aim.sword(t)
   const v=aim.sample(t)
   assert.equal(v.id,'sword')
   assert.equal(v.i,M.frame(v.c,v.c.releaseMs))
   assert.equal(aim.sample(t+.28).i,v.i)
   assert.equal(v.h,0)
  }
  assert(aim.sample(2.28).i>=6)
  assert.notEqual(aim.sample(2.34).id,'sword')
  if(reference)assert.deepEqual(timeline,reference)
  reference=timeline
 }
 console.log('R'+r+' 30/60/120 FPS OK')
}
