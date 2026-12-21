// Check every sprite crop and every boss with a cold, isolated image cache.
const window={}
eval(readFile('js/vandao-atlas.js')+readFile('js/vandao.js'))
const seen=new Set()
for(let i=0;i<10;i++){
 const loaded=new Set()
 window.LinhLoad={image(src){return {src,naturalWidth:1}},ensure(label,urls){urls.forEach(src=>loaded.add(src))}}
 const ctx={drawImage(img,...args){
  if(!loaded.has(img.src)||!args.every(Number.isFinite))throw Error('invalid draw '+img.src)
  seen.add(img.src.split('/').pop())
  if(args.length===8){
   const [x,y,w,h]=args
   if(x<0||y<0||x+w>(w===256?2048:img.src.includes('ambient')?1536:768)||y+h>(w===256?2048:h*2))throw Error('bounds '+img.src)
  }
 }}
 const quiet={matches:false},art=window.vanDaoArt(ctx,quiet)
 art.prepare(i)
 const kind=['quake','armor','claw','fire','summon','heal','shield','bolt','shadow','demon'][i]
 const f={start:0,index:i,kind,m:{x:249},events:[],release:-Infinity,cast:4,flashes:{}}
 const flashes=[[],['armor-break'],[],['fire-resist'],[],['heal-burn','heal-pulse'],['shield-break','shield-crack'],[],[],['mask-break']]
 const types=[['wave'],['smash'],['smash','smash','smash'],['orb'],['spirit','orb'],['orb'],['smash'],['lightning','orb'],['blink'],['blade','spirit']][i]
 for(let tick=0;tick<=400;tick++){
  const t=tick/60
  if(tick===240){
   f.release=t;f.cast=12
   f.events=types.map((type,k)=>({type,from:t,end:t+.6,claw:i===2?'claw-'+'abc'[k]:null}))
   f.shield=i===6?8:0;f.m.phase=i===9;f.weak=i===8?7:0;f.plate=i===1?7:0;f.regen=i===5?3:0
   for(const name of flashes[i])f.flashes[name]=t
  }
  if(tick===276)for(const e of f.events)e.done=true
  if(tick===283)for(const e of f.events)if(e.type==='spirit')e.dispelled=true
  if(tick===375){f.dead=true;f.killedAt=t}
  quiet.matches=tick===400
  art.arena(t);art.actor(f,t,76,355,150,false)
 }
}
if(seen.size!==43)throw Error('missing '+Object.values(window.VanDaoAtlas).filter(v=>!seen.has(v[0]+'.png')).map(v=>v[0]))
print('10 bosses, 31 FX, ambient and arena OK')
