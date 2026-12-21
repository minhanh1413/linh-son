const window={LinhLoad:{image:()=>({naturalWidth:1920})}}
for(const file of ['motion-catalog','sword-catalog','motion'])eval(readFile('js/'+file+'.js'))
let sy,count=0
const ctx={save(){},restore(){},scale(x,y){sy=y},translate(){},drawImage(){}}
for(let rank=0;rank<5;rank++)for(let path=0;path<12;path++){
 const ctrl=window.LinhMotion.create(true)
 ctrl.update(0,rank,80,null)
 ctrl.sword(1,0,path)
 for(let i=0;i<20;i++){
  const pose=ctrl.sample(1+(i-8)/30),c=pose.c
  ctrl.draw(ctx,pose,84,false,true)
  if(pose.i!==i||Math.abs(sy*c.bodyPx[i]-64)>.001||Math.abs(pose.hand[1]-pose.y-(c.hand[i][1]-166)*sy)>.001)throw Error(rank+'/'+path+'/'+i)
  count++
 }
}
print(count+' frames OK')
