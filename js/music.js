addEventListener('DOMContentLoaded',()=>{
 const road=document.getElementById('road')
 if(!road)return
 const music=window.LinhLoad?.music||new Audio(),toggle=document.createElement('button')
 music.preload='auto'
 music.loop=true
 music.volume=.78
 if(!window.LinhLoad?.music)music.src='assets/audio/ascension-peak.wav'
 let enabled=localStorage.getItem('linhson.music')!=='off'
 toggle.className='music'
 road.append(toggle)
 if(window.LS){
  const fx=document.createElement('button')
  fx.className='music effects'
  fx.textContent='SFX'
  const sync=()=>{
   fx.setAttribute('aria-pressed',String(LS.meta.sound))
   fx.title=LS.meta.sound?'Tắt hiệu ứng âm thanh':'Bật hiệu ứng âm thanh'
   fx.setAttribute('aria-label',fx.title)
  }
  fx.onclick=()=>{LS.meta.sound=!LS.meta.sound;if(!LS.meta.sound)LS.silence();LS.enable();LS.persist();sync()}
  sync();road.append(fx)
 }
 function display(){
  const active=enabled&&!music.paused
  const label=active?'Tắt nhạc nền':'Phát nhạc nền'
  toggle.title=label+' · Ascension Peak'
  toggle.setAttribute('aria-label',label)
  toggle.setAttribute('aria-pressed',String(active))
  toggle.textContent=active?'♫':'▶'
 }
 function play(){
  if(window.LinhLoad?.busy||!enabled||document.hidden||!music.paused)return
  music.play().then(display).catch(e=>{
   display()
   if(e.name==='NotSupportedError')toggle.title='Không tải được Ascension Peak'
  })
 }
 music.onplaying=music.onpause=display
 music.onerror=()=>{display();toggle.textContent='!';toggle.title='Không tải được Ascension Peak'}
 toggle.onclick=()=>{
  enabled=music.paused||!enabled
  localStorage.setItem('linhson.music',enabled?'on':'off')
  if(enabled)play();else music.pause()
  display()
 }
 for(const event of ['pointerdown','touchend','click','keydown'])document.addEventListener(event,e=>{
  if(e.target!==toggle&&!toggle.contains?.(e.target))play()
 },true)
 document.addEventListener('visibilitychange',()=>document.hidden?music.pause():play())
 display()
})
