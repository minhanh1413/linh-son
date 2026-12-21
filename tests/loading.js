// JavaScriptCore integration smoke test, including an injected sprite failure.
eval(readFile('tests/smoke.js').split("load('js/game.js')")[0]+`
const panel={},realm={},requests=[]
function setTimeout(){}
function clearTimeout(){}
document.body={classList:{toggle(){}},append(root){panel.root=root}}
document.querySelectorAll=()=>[realm]
const create=document.createElement
document.createElement=()=>({...create(),querySelector:k=>panel[k]??={focus(){}}})
let fail='assets/sprites/relic-13.png'
const decode=Image.prototype.decode
Image.prototype.decode=function(){
 requests.push(this.src)
 if(this.src===fail)return Promise.reject(Error(fail))
 return decode.call(this)
}
eval(readFile('assets/audio/spritepilot.js'))
let samples=0
window.window=window
window.OfflineAudioContext=class OfflineAudioContext{decodeAudioData(bytes,ok){samples++;ok({})}}
window.atob=function(s){return 'mp3'}
const location={protocol:'file:'}
class Audio{constructor(){this.readyState=4}}
document.fonts={load:async()=>[{}]}
eval(readFile('js/asset-list.js'))
eval(readFile('js/loading.js'))
eval(readFile('js/game.js'))
function assert(ok,name){if(!ok)throw Error(name)}
assert(realm.inert&&LinhLoad.busy&&!panel.root.hidden,'boot blocks')
drainMicrotasks()
assert(!fieldEngine.ready()&&LinhLoad.busy&&realm.inert,'boot stays blocked')
assert(panel.small.textContent==='relic-13.png'&&!panel.button.hidden,'retry')
fail=''
panel.button.onclick()
drainMicrotasks()
assert(fieldEngine.ready()&&panel.b.textContent==='100%','ready')
frames.shift()(0)
assert(!realm.inert&&panel.root.hidden,'unblocked')
assert(samples===34&&LinhLoad.has('assets/audio/ascension-peak.wav')&&LinhLoad.has('assets/fonts/Philosopher-Bold.ttf'),'sound and font ready')
assert(LinhAssets.every(s=>LinhLoad.has(s)),'all screens')
assert(requests.filter(s=>s.endsWith('relic-13.png')).length===2,'retried failed sheet')
assert(requests.filter(s=>s.endsWith('item-idle-r2.png')).length===1,'kept good sprites')
assert(!fieldEngine.prepare({effects:{8:true},tools:[],thunder:1},()=>{}),'warm combat')
print('All screens cached, boot gate and isolated retry OK')
`)
