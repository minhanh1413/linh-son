const window={},events={},button={setAttribute(){}},store={}
let track
class Audio{
 constructor(){track=this;this.paused=true}
 play(){this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
}
const document={hidden:false,getElementById:()=>({append(){}}),createElement:()=>button,addEventListener:(n,f)=>events[n]=f}
const localStorage={getItem:k=>store[k],setItem:(k,v)=>store[k]=v}
function addEventListener(n,f){f()}
load('js/music.js')
function check(v){if(!v)throw Error('music state')}
check(track.paused&&track.loop)
button.onclick();check(!track.paused)
button.onclick();check(track.paused)
button.onclick();check(!track.paused)
document.hidden=true;events.visibilitychange();check(track.paused)
document.hidden=false;events.visibilitychange();check(!track.paused)
button.onclick();events.click({target:{}})
check(track.paused&&store['linhson.music']==='off')
button.onclick();check(!track.paused)
print('music OK')
