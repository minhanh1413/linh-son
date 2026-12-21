// Frame player shared by Thanh Van Son, its arena, and the isolated art preview.
// No combat clock, resource mutation or random rolls here.
window.RealmArt=(()=>{
 'use strict'
 const ranks=['Luyện Khí','Trúc Cơ','Kết Đan','Nguyên Anh','Hóa Thần']
 const weapons=['Thanh Trúc','Tùng Văn','Hàn Thiết','Bạch Lộ','Xích Sa','Lưu Vân','Tử Điện','Trọng Nhạc','Thanh Trúc Phong Vân']
 const poses=['Thở','Chưởng lực','Kiếm chỉ','Giáng kiếm','Liêu trảm','Hồi phong','Dẫn lôi','Trấn áp','Hỏa Cầu · trực','Hỏa Cầu · ngưỡng','Liên Châu · quạt','Liên Châu · vòng','Song kiếm','Phân kiếm','Khai trận','Hợp trận']
 // Each pair selects a body row and one of the existing twelve flight paths.
 const styles=[
  [[2,1],[5,2],[4,5]], [[5,2],[2,8],[4,10]], [[1,1],[3,0],[7,3]],
  [[2,1],[6,9],[5,10]], [[1,4],[5,7],[7,9]], [[5,4],[4,8],[2,2]],
  [[2,11],[6,0],[3,11]], [[6,7],[7,0],[3,3]], [[14,6],[15,9],[6,11]]
 ]
 const arrays=[
  [12,13,15], [13,15,14], [14,13,15], [15,14,13]
 ]
 function strike(k,count,turn){
  const move=turn%3
  const [row,path]=(styles[k-1]||styles[0])[move]
  const group=count<2?-1:count===2?0:count<=4?1:count<=8?2:3
  return {row:group<0?row:arrays[group][move],path,kind:k-1,group}
 }
 const spell=(id,turn)=>8+(id===2?2:0)+turn%2
 const sets=new Map(),fx=[]
 function image(file){
  if(window.LinhLoad)return window.LinhLoad.image('assets/sprites/van-'+file+'.png')
  const img=new Image()
  img.src='assets/sprites/van-'+file+'.png'
  return img
 }
 function load(rank){
  rank=Math.min(3,rank) // legacy fallback only
  if(!sets.has(rank)){
   const sheets=['a','b','c','d'].map(key=>image('rank'+rank+key))
   sets.set(rank,sheets)
   if(sets.size>2&&!window.realmPreview)sets.delete(sets.keys().next().value)
  }
  if(!fx.length)for(let i=0;i<4;i++)fx.push(image('arts'+i))
  return sets.get(rank)
 }
 function draw(ctx,img,row,frame,x,y,w,flip){
  if(!img?.naturalWidth)return false
  ctx.save()
  ctx.translate(x,y)
  if(flip)ctx.scale(-1,1)
  ctx.drawImage(img,frame*128,row%4*128,128,128,-w/2,-w/2,w,w)
  ctx.restore()
  return true
 }
 function effect(ctx,id,u,x,y,w,flip=false){
  if(u<0||u>=1)return
  draw(ctx,fx[id>>2],id,Math.floor(u*4),x,y,w,flip)
 }
 function body(ctx,rank,row,u,x,y,size,flip=false,still=false){
  const sheets=load(rank)
  const idle=row===0
  const index=idle?(still?0:Math.floor(u*4)%4):u<.18?0:u<.41?1:u<.77?2:3
  const img=sheets[row>>2]
  if(!img?.naturalWidth)return draw(ctx,sheets[0],0,0,x,y,size,flip)
  return draw(ctx,img,row,index,x,y,size,flip)
 }
 // A cast owns the body until it finishes. A charm can interrupt a sword,
 // while later blades still fire independently and never restart the pose.
 function controller(){
  let pose=null
  const next=new Map()
  function turn(id){const n=next.get(id)||0;next.set(id,n+1);return n}
  function start(time,row,priority,duration,kind,group){
   if(pose&&time<pose.start+pose.duration&&priority<=pose.priority)return
   pose={start:time,row,priority,duration,kind,group}
  }
  return {
   clear(){pose=null;next.clear()},
   hand(time,rank=0){
    const n=turn('hand')%3
    start(time,[[1,2,5],[4,5,2],[3,7,6],[6,2,7],[7,5,6]][rank][n],1,.48)
    return [1,5,2][n]
   },
   nextPath(k){return strike(k,1,next.get(k)||0).path},
   sword(time,k,count){
    const n=turn(k),move=strike(k,1,n)
    if(!pose||time>=pose.start+pose.duration||pose.priority<2){
     const set=count>1?strike(k,count,turn('set')):move
     start(time,set.row,2,.61,move.kind,set.group)
    }
    return move.path
   },
   charm(time,id){start(time,spell(id,turn('spell'+id)),3,.56,id===2?10:9)},
   current(time){return pose&&time>=pose.start&&time<pose.start+pose.duration?pose:null},
   paint(ctx,rank,time,x,y,size,flip,still){
    const p=this.current(time),u=p?(time-p.start)/p.duration:time/1.65
    const yy=y-(rank>=2?size*.09:0)
    if(p?.group>=0&&!still)effect(ctx,15,u,x,yy+size*.12,size*(.85+p.group*.11),flip)
    const drawn=body(ctx,rank,p?.row||0,u,x,yy,size,flip,still)
    if(p?.priority===3&&u<.48)effect(ctx,p.kind,u/.48,x+(flip?-1:1)*size*.31,yy-size*.05,size*.42,flip)
    return drawn
   }
  }
 }
 return {ranks,weapons,poses,strike,spell,load,body,effect,controller}
})()
