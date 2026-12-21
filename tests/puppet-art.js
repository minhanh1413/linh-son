const window={}
class Image {constructor(){this.naturalWidth=128}}
load('js/asset-list.js')
load('js/design-catalog.js')
load('js/puppet-catalog.js')
load('js/design.js')
function check(ok,msg){if(!ok)throw Error(msg)}
const D=window.LinhDesign,draws=[]
const ctx={save(){},restore(){},translate(){},scale(){},drawImage(...a){draws.push(a)}}
const files=window.LinhAssets.filter(f=>f.includes('/puppets/'))
check(files.length===31,'preload')
for(const file of files)check(readFile(file,'binary').length>0,file)
for(const [k,id] of [6,4,5,7,8].entries()){
 for(const group of ['puppet','puppet-plan','puppet-part'])check(D.icon(group,id).includes('background-position:'+k*25+'%'),group+id)
 const a=window.LinhSheets['puppet-0'+id]
 for(const [r,clip] of a.clips.entries())for(let f=0;f<8;f++){
  D.puppet(ctx,id,r,(f+.1)/clip.fps,100,150,192)
  const [img,x,y]=draws.pop()
  check(img.src.endsWith(a.image)&&x===192*f&&y===192*r,'frame '+id)
 }
 const [x,y]=D.muzzle(id,96,156,192)
 check(x===a.socket[0]&&y===a.socket[1],'socket')
 for(const key of ['pu-impact-0'+id,'pu-reveal-r'+k])check(D.effect(ctx,key,.25,0,0,100),'fx '+key)
}
for(const id of ['pu-summon-back','pu-summon-front','pu-proj-05','pu-proj-07','pu-fx-repair','pu-fx-upgrade','pu-fx-forge'])check(D.effect(ctx,id,.1,0,0,100),id)
print('Batch 14 OK')
