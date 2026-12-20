let count=0
const param={setValueAtTime(){},exponentialRampToValueAtTime(){}}
function node(){return {frequency:param,Q:{},gain:param,connect(){},start(){count++},stop(){}}}
class AudioContext{
 constructor(){this.state='running';this.currentTime=1;this.sampleRate=48000}
 createBuffer(c,n){return {getChannelData:()=>new Float32Array(n)}}
 createOscillator(){return node()}
 createBufferSource(){return node()}
 createBiquadFilter(){return node()}
 createGain(){return node()}
}
load('js/systems.js')
LS.enable()
for(const id of 'cast swing impact steel paw hurt fall pickup flame forge paper brew assemble break bell summon thunder'.split(' ')){
 const before=count
 LS.sound(id)
 if(count===before)throw Error(id)
 LS.sound(id)
}
LS.meta.sound=false
const before=count
LS.sound('boss')
if(count!==before)throw Error('mute')
print('sfx OK')
