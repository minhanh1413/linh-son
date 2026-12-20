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
eval(readFile('js/loading.js'))
eval(readFile('js/game.js'))
function assert(ok,name){if(!ok)throw Error(name)}
assert(realm.inert&&LinhLoad.busy&&!panel.root.hidden,'boot blocks')
drainMicrotasks()
assert(fieldEngine.ready()&&panel.b.textContent==='100%','ready')
frames.shift()(0)
assert(!realm.inert&&panel.root.hidden,'unblocked')
assert(!requests.some(url=>url.includes('relic-')),'deferred')
const kit={effects:{8:true},tools:[],thunder:0}
let runs=0
assert(fieldEngine.prepare(kit,()=>runs++),'cold start')
drainMicrotasks()
assert(panel.small.textContent==='relic-13.png'&&!panel.button.hidden&&!runs,'retry')
fail=''
panel.button.onclick()
drainMicrotasks()
assert(runs===1&&!LinhLoad.busy,'resume once')
assert(requests.filter(s=>s.endsWith('relic-13.png')).length===2,'retried failed sheet')
assert(requests.filter(s=>s.endsWith('relic-12.png')).length===1,'retained good sheet')
assert(!fieldEngine.prepare(kit,()=>runs++),'warm cache')
fieldEngine.prepare({...kit,thunder:1},()=>runs++)
drainMicrotasks()
assert(runs===2&&LinhLoad.has('assets/sprites/relic-14.png'),'chain dependency')
print('Boot, deferred loading, isolated retry, cached reentry and chain dependency OK')
`)
