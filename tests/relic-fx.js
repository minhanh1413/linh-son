eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
readFile('js/equipment.js')+';'+readFile('js/relic-battle.js')+";"+readFile('js/game.js').split('Promise.all(')[0]+
readFile('tests/armory-combat.js').split('`')[1].split('for(const n of [2,4,6,7,12])')[0]+`
const bar=nodes.relicBar
document.createElement=()=>{
 const tags={}
 return {...create(),setAttribute(){},querySelector(k){return tags[k]??={}}}
}
const spawn=()=>({x:260,y:240,h:100000,max:100000,b:true,lord:0,seed:1})
const fill=canvas.fillRect
canvas.fillRect=(x,y,w,h)=>{
 expect(w<540||h<760,'relic obscured battlefield')
 return fill.call(canvas,x,y,w,h)
}
const original=canvas.drawImage,ids=new Set(),framesUsed=new Map()
canvas.drawImage=(im,...a)=>{
 if(pics.indexOf(im)>=20){const id=pics.indexOf(im)-19
  ids.add(id)
  if(!framesUsed.has(id))framesUsed.set(id,new Set())
  framesUsed.get(id).add(a[0]+'-'+a[1])}
 return original(im,...a)
}
for(let i=1;i<=11;i++){
 bar.children=[];ids.clear();framesUsed.clear()
 launch(1,[i])
 S.m=[spawn(),{...spawn(),x:160,b:false}]
 bar.children[0].onclick()
 for(let j=0;j<650;j++){
  S.t+=.008
  if(j===80&&i===10)S.relicBattle.rescue()
  if(j===80&&i===2)S.relicBattle.intercept(S.m[0],20)
  S.relicBattle.tick(.008,S.m);S.relicBattle.draw()
 }
 for(const part of i===8?[8,12,13]:i===11?[11,14]:[i]){
  expect(ids.has(part)&&framesUsed.get(part).size===(part===10?32:part===8?8:16),'missing frames '+part)
 }
 print('B'+i+' sampled '+framesUsed.get(i).size+' frames')
 if(i===2)expect(S.m[0].h<99950,'mirror')
 if(i===10)expect(!S.phoenix,'phoenix')
 if(i===8)expect(S.m[0].exposed>5,'spear')
}
for(const speed of [1,2,3]){
 bar.children=[];launch(1,[8]);rate=speed
 const target={...spawn(),x:270,y:240},front={...spawn(),x:270,y:365,b:false},rear={...spawn(),x:270,y:133,b:false}
 S.m=[target,front,rear]
 bar.children[0].onclick()
 for(let j=1;j<=250;j++){
  S.t+=speed*.01;S.relicBattle.tick(speed*.01,S.m)
  if(j===99)expect(!target.exposed&&!front.flash,'early arrow')
  if(j===122)expect(!target.exposed&&front.flash,'arrow in flight')
 }
 expect(target.exposed&&rear.flash,'pierce behind')
}
bar.children=[];launch(1,[11])
S.m=Array.from({length:6},(_,j)=>({...spawn(),x:50+80*j,b:j===0}))
bar.children[0].onclick()
const times=[]
for(let j=0;j<180;j++){
 S.t+=.01;S.relicBattle.tick(.01,S.m)
 S.m.forEach((e,i)=>{if(e.stunned&&!times[i])times[i]=S.t})
}
expect(times.length===5&&times.every((t,j)=>!j||t>times[j-1]+.1),'timed chain and limit')
print('1x/2x/3x charge, two-sided pierce and four successive lightning jumps OK')
for(const count of [3,8,12]){
 const p={lv:29,chapter:8,herbs:Array(12).fill(0),active:Array(24).fill(false)}
 Armory.init(p);Armory.testKit(p)
 const e=p.equipmentV1
 for(const x of Armory.worn(p))if(x.b!==11)Armory.change(p,'off',x.id)
 for(const x of e.items.filter(x=>x.b===11).slice(0,count))if(!e.worn.includes(x.id))Armory.change(p,'wear',x.id)
 const kit=Armory.build(p)
 expect(kit.thunder===count&&kit.blades.length===count,'worn')
 bar.children=[]
 fieldEngine.run({kit,swordCount:count,scale:1,power:1,boss:true,lord:0},[2,0,0,0],Array(24).fill(0))
 S.m=[spawn()]
 const el=bar.children[0],label=()=>el.querySelector('b').textContent
 expect(label()===count+'/'+count,'initial charges')
 for(let i=0;i<count;i++)el.onclick()
 expect(el.disabled&&label()==='0/'+count,'empty')
 S.relicBattle.tick(2,S.m)
 expect(el.querySelector('span').textContent==='8s','cooldown label')
 S.relicBattle.tick(8,S.m)
 expect(!el.disabled&&label()==='1/'+count,'recharge')
}
print('11 active FX, mirror, phoenix and 3/8/12 sword charges OK')
})();`)
