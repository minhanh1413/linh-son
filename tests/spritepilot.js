const window={},played=[]
load('assets/audio/spritepilot.js')
let decoded=0
function atob(s){if(!s.length)throw Error('empty sample');return 'MP3'}
class AudioContext{
 constructor(){this.currentTime=2;this.state='running'}
 decodeAudioData(bytes,ok){ok({id:decoded++})}
 createBufferSource(){return {connect(){},start(){played.push(this.buffer.id)},stop(){}}}
 createGain(){return {gain:{},connect(){}}}
}
load('js/systems.js')
LS.enable()
const keys=Object.keys(window.spritePilot)
keys.forEach((k,i)=>{
 LS.sound(k);LS.sound(k)
 if(played.length!==i+1||played[i]!==i)throw Error(k)
})
LS.silence();LS.enable()
if(decoded!==34)throw Error('sample count')
print('SpritePilot OK')
