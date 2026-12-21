const window={}
class Image{constructor(){this.naturalWidth=128}}
load('js/design-catalog.js')
load('js/design.js')
const D=window.LinhDesign
const draws=[],c={save(){},restore(){},drawImage(...p){draws.push(p)},beginPath(){},rect(){},clip(){}}
function check(x){if(!x)throw Error('design check failed')}
for(const [id,a] of Object.entries(window.LinhSheets)){
 if(!a.clips.length)continue
 let time=0
 for(const [i,ms] of a.clips[0].frameMs.entries()){
  D.effect(c,id,(time+ms/2)/1000,100,100,128)
  const last=draws[draws.length-1]
  check(last[0].src===a.image.replace('sprites/','assets/sprites/design/sprites/')&&last[1]===a.clips[0].frames[i]*a.cell&&last[6]===100-a.pivot[1])
  time+=ms
 }
 const count=draws.length
 D.effect(c,id,(time+1)/1000,100,100,128)
 check(draws.length===count+Number(a.loop))
}
for(const crit of [true,false]){
 draws.length=0
 check(D.damage(c,1234567890,170,90,crit,.1,360))
 check(draws.length===10&&draws.every(p=>p[0].src.includes(crit?'critical':'normal')))
}
for(const kind of ['sword','fire','thunder','puppet','hurt','heal','block','mega']){
 draws.length=0
 check(D.damage(c,'−123+4',170,90,kind==='mega',.1,360,kind))
 check(draws.length===6&&draws.every(p=>p[0].src.endsWith('digits-'+kind+'.png')&&p.slice(1).every(Number.isFinite)))
}
for(const xp of [0,50,100]){
 draws.length=0
 D.bar({dataset:{xp},width:640,height:80,getContext:()=>c,parentNode:{classList:{add(){}}}})
 check(draws.length===(xp?7:3))
}
check(D.frame(['base','rim','lock','equipped']).split('framePart').length===5)
print('design OK')

c.clearRect=()=>{}
for(let rank=0;rank<=7;rank++){
 const node={dataset:{rank:String(rank),phase:'137',selected:'0'},parentElement:{classList:{contains:()=>false}},getContext:()=>c}
 const a=window.LinhSheets['item-idle-r'+rank]
 for(let i=0;i<32;i++){
  draws.length=0
  D.paintSlot(node,(i+.5)*(a?.ms||3200)/32+(a?.ms||3200)-137)
  check(rank?draws.length===1&&draws[0][1]===128*i&&draws[0][0].src.endsWith('item-idle-r'+rank+'.png'):!draws.length)
 }
 node.dataset.selected='1'
 D.paintSlot(node,250)
 check(draws[draws.length-1][0].src.endsWith('item-aura.png'))
}
print('V3 idle, phase, selected aura OK')
for(const type of ['hero','mob','elite','boss','pity','crafting']){
 for(const f of [0,.5,1]){
  draws.length=0
  check(D.hp(c,type,10,10,100,10,f))
  check(draws.length===(f?2:1)&&draws.flatMap(d=>d.slice(1)).every(Number.isFinite))
  if(f)check(draws[1][7]===100*f)
 }
}
print('HP, pity and crafting meters OK')
