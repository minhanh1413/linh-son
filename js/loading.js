// One decoded image per URL, shared by the map, combat and preview players.
window.LinhLoad=(()=>{
 const root=document.createElement('div')
 root.id='lsLoad'
 root.innerHTML=`<div class="lsPanel">
 <svg aria-hidden="true" viewBox="0 0 100 100" width="84" height="84" fill="none">
 <circle cx="50" cy="50" r="44" stroke="#b6cbb5" opacity=".42"/>
 <g class="lsWheel" stroke="#edce8d"><path d="M50 2a48 48 0 0 1 48 48M50 98A48 48 0 0 1 2 50" stroke-width="2"/><path d="m50 2 4 5-4 5-4-5zM50 98l4-5-4-5-4 5z" fill="#edce8d"/></g>
 <path d="M50 15 56 29 53 63H47L44 29Z" fill="#c8f0d2"/><path d="M50 15V62L44 29Z" fill="#66b098"/>
 <path d="M34 58 50 64 66 58 62 65 53 68 53 80 50 85 47 80 47 68 38 65Z" fill="#edce8d"/>
 </svg>
 <strong>Linh Sơn</strong><div class="lsRow" role="status"><span>Đang khởi động</span><b>0%</b></div>
 <progress max="1" value="0" aria-label="Tiến độ tải"></progress>
 <small></small><button type="button" hidden>Thử lại</button></div>`
 document.body.append(root)
 const label=root.querySelector('span'),pct=root.querySelector('b'),bar=root.querySelector('progress')
 const info=root.querySelector('small'),retry=root.querySelector('button')
 const cache=new Map(),ready=new Set(),pending=new Map()
 const audioPath='assets/audio/ascension-peak.wav'
 const music=typeof Audio==='function'?new Audio():null
 const font='assets/fonts/Philosopher-Bold.ttf'
 const extras=new Map()
 if(document.fonts)extras.set(font,async()=>{
  const faces=await document.fonts.load('700 16px Philosopher')
  if(!faces.length)throw Error(font)
 })
 if(music)extras.set(audioPath,async()=>{
  music.preload='auto'
  if(location.protocol!=='file:'){
   const controller=new AbortController()
   const timer=setTimeout(()=>controller.abort(),90000)
   try{
    const response=await fetch(audioPath,{signal:controller.signal})
    if(!response.ok)throw Error(audioPath)
    const blob=await response.blob()
    if(!blob.size)throw Error(audioPath)
    music.src=URL.createObjectURL(blob)
   }finally{clearTimeout(timer)}
  }else music.src=audioPath
  if(music.readyState>=4)return
  await new Promise((resolve,reject)=>{
   const timer=setTimeout(fail,45000)
   function finish(){clearTimeout(timer);music.removeEventListener('canplaythrough',finish);music.removeEventListener('error',fail);resolve()}
   function fail(){reject(Error(audioPath));finish()}
   music.addEventListener('canplaythrough',finish)
   music.addEventListener('error',fail)
   music.load()
  })
 })
 let busy=0,epoch=0
 function image(src){
  if(!cache.has(src))cache.set(src,new Image())
  return cache.get(src)
 }
 function decode(src){
  if(ready.has(src))return Promise.resolve(cache.get(src))
  if(pending.has(src))return pending.get(src)
  if(extras.has(src)){
   const job=extras.get(src)().then(()=>ready.add(src)).catch(()=>{throw Error(src)}).finally(()=>pending.delete(src))
   pending.set(src,job)
   return job
  }
  const img=image(src)
  const task=new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error(src)),30000)
   const finish=()=>{clearTimeout(timer);resolve(img)}
   const fail=()=>{clearTimeout(timer);reject(Error(src))}
   if(!img.decode){img.onload=finish;img.onerror=fail}
   img.src=src
   if(img.decode)img.decode().then(finish,fail)
  }).then(result=>{ready.add(src);return result}).finally(()=>pending.delete(src))
  pending.set(src,task)
  return task
 }
 function block(show){
  root.hidden=!show
  for(const el of document.querySelectorAll('body > main,body > #realm,#road,#roadBack'))el.inert=show
 }
 function load(title,urls,boot=false){
  if(boot&&typeof OfflineAudioContext==='function'&&window.LS?.preloadSample){
   for(const name of Object.keys(window.spritePilot||{}))extras.set('SFX/'+name,()=>window.LS.preloadSample(name))
  }
  const list=[...new Set(boot?[...extras.keys(),...(window.LinhAssets||[]),...urls]:urls)]
  if(!boot&&list.every(url=>ready.has(url)))return Promise.resolve(list.map(image))
  busy++
  const token=++epoch
  block(true)
  return new Promise(resolve=>{
   async function attempt(){
    let completed=0,failed=false
    function progress(){
     if(token!==epoch||failed)return
     bar.max=list.length||1;bar.value=completed
     pct.textContent=Math.floor(completed/bar.max*100)+'%'
     info.textContent=completed+' / '+list.length+' tài nguyên'
    }
    label.textContent=title;retry.disabled=true;retry.hidden=true;progress()
    try{
     const result=[]
     let next=0,problem
     async function worker(){
      while(next<list.length){
       const i=next++
       try{result[i]=await decode(list[i]);completed++;progress()}
       catch(err){problem??=err}
      }
     }
     await Promise.all(Array.from({length:Math.min(list.length,8)},worker))
     if(problem)throw problem
     if(boot)window.LinhDesign?.ready?.()
     busy--;resolve(result)
     requestAnimationFrame(()=>{if(!busy)block(false)})
    }catch(e){
     failed=true;label.textContent='Không tải được tài nguyên'
     info.textContent=e.message.split('/').pop()
     pct.textContent='';retry.hidden=false;retry.disabled=false;retry.onclick=attempt;retry.focus()
    }
   }
   attempt()
  })
 }
 function ensure(title,urls,resume){
  if(urls.every(url=>ready.has(url)))return false
  load(title,urls).then(resume)
  return true
 }
 function relics(ids){
  const sheets=new Set(ids)
  if(sheets.has(8)){sheets.add(12);sheets.add(13)}
  if(sheets.has(11))sheets.add(14)
  return [...sheets].map(i=>'assets/sprites/relic-'+String(i).padStart(2,'0')+'.png')
 }
 return {music,image,load,ensure,relics,has:src=>ready.has(src),get busy(){return busy>0}}
})()
