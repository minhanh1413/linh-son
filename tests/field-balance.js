let seed=9527
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+
readFile('js/equipment.js')+";"+readFile('js/game.js').split('Promise.all(')[0]+`
bake()
window.journey={finish(){}}
for(const [n,lv,num,q] of [[-1,0,0,0],[0,0,0,0],[0,0,1,0],[0,0,2,0],[1,3,2,1],[3,10,4,2],[5,17,6,3],[7,25,8,3]]){
 let wins=0,duration=0,remaining=0
 for(let j=0;j<100;j++){
 seed=9527+j
 const p={active:Array(24).fill(false),lv,chapter:Math.max(n,0)}
 Armory.init(p)
 for(let i=0;i<num;i++){
  const x=Armory.grant(p,Armory.sword(Math.min(8,n+1+i%2),q))
  Armory.change(p,'wear',x.id)
 }
 const kit=Armory.build(p),a=Array(24).fill(0)
 if(num)for(const id of [0,2,18,21])a[id]=Math.min(3,n)
 if(num>=4)a[3]=1
 fieldEngine.run({kit,swordCount:num,scale:n<0?.55:(.55+n*.28+.095*n**3)*1.3,power:(1.35+.09*lv)*(1+kit.stats.atk/100),boss:n>=0,lord:n%4},[num?2:0,0,0,num?1:0],a)
 for(let i=0;i<12000&&S.mode==='play';i++)update(1/30)
 if(S.mode==='won'){wins++;duration+=S.t;remaining+=S.life}
 if(S.mode==='play')throw Error('stalled')
 }
 print('stage '+n+' blades '+num+' wins '+wins+'/100 · seconds '+(duration/(wins||1)).toFixed(1)+' HP '+Math.round(remaining/(wins||1)))
}
})();`)
