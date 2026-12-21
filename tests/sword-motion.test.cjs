const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const window={LinhLoad:{image:()=>({naturalWidth:1920})}}
for(const f of ['motion-catalog','sword-catalog','motion'])vm.runInNewContext(fs.readFileSync('js/'+f+'.js','utf8'),{window})
const M=window.LinhMotion
const ids='cut point sweep guide orbit dance array seal remote converge recall burst'.split(' ')
const real=window.SwordClips
for(const batch of [false,true]){
 window.SwordClips={}
 for(let r=0;r<5;r++){
  if(batch){
   const rank=window.SwordClips['r'+r]=real['r'+r]
   assert.equal(Object.keys(rank).length,12)
   for(const id of ids){
    const clip=rank[id],file='assets/sprites/motion/'+clip.sheet+'.png'
    assert(fs.existsSync(file)&&fs.readFileSync('js/asset-list.js','utf8').includes(file))
    assert.equal(clip.hand.length,20)
    for(let i=0;i<20;i++)assert.equal(M.frame(clip,i*1000/30),i)
   }
  }
  for(const [path,id] of ids.entries()){
   const ctrl=M.create(true)
   ctrl.update(0,r,80,null)
   ctrl.sword(.76,.24,path)
   const wind=ctrl.sample(.76)
   assert.equal(wind.gesture,id)
   assert.equal(wind.release,null)
   ctrl.sword(1,0,path)
   const start=ctrl.sample(1)
   assert.equal(start.i,batch?8:3)
   assert.equal(start.release,1)
   ctrl.sword(1.12,0,2)
   const after=ctrl.sample(1.12)
   assert.equal(after.gesture,id)
   assert(after.i>start.i)
   assert.equal(after.release,1.12)
   assert.equal(after.x,70)
   assert.equal(after.h,0)
   assert(after.hand.every(Number.isFinite))
   if(batch){
    const ctx={save(){},restore(){},translate(){},scale(){},globalAlpha:1,drawImage(img,x,y,w,h){
     if(w===192){assert.equal(x,after.i%10*192);assert.equal(y,(after.c.row+1)*192);assert(y+h<=1536)}
    }}
    assert(ctrl.draw(ctx,after))
   }
   ctrl.update(1.7,r,65,null)
   assert.equal(ctrl.sample(1.7).id,'guard')
   if(batch){
    assert.equal(ctrl.sample(1.7).c.cell,192)
    assert.equal(ctrl.sample(1.7).i,0)
   }
  }
  for(const fps of [30,60,120]){
   const c=M.create(true),frames=new Set()
   for(let i=0;i<fps*8;i++){
    const t=i/fps
    c.update(t,r,72,null)
    if(i%(fps/10)===0)c.sword(t)
    const p=c.sample(t)
    assert(p.x===70&&p.y===387&&!p.h&&!p.hide)
    frames.add(p.i)
   }
   assert(frames.size>=4)
  }
 }
}
console.log('Sword motion OK, classic and 20-frame layouts')
