eval(readFile('tests/world-preview.js').split("click('tab:1')")[0].replace(/load\('([^']+)'\)/g,(_,path)=>";"+readFile(path)+";")+`
let last
window.location={hash:'#test-relics',protocol:'file:'}
Object.assign(fieldEngine,{ready:()=>true,wave:()=>1,leave(){},run(f){last=f}})
events.DOMContentLoaded()
click('eq:tab:1')
const ids=saved.equipmentV1.items.filter(x=>x.b===11).map(x=>x.id)
for(const x of saved.equipmentV1.items.filter(x=>x.b)){
 click('eq:item:'+x.id)
 if(!nodes.popup.innerHTML.includes('trial:'+x.id))throw Error('trial '+x.b)
 click('close')
}
for(const i of ids.slice(3,8))click('eq:wear:'+i)
click('trial:0')
if(last.kit.thunder!==8)throw Error('full set')
click('rest');click('trial:'+ids[0])
if(last.kit.thunder!==1)throw Error('single sword')
print('Equipment detail, 3 to 8, trial snapshot OK')
`)
