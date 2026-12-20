eval(readFile('tests/world-preview.js').split("click('tab:1')")[0].replace(/load\('([^']+)'\)/g,(_,path)=>";"+readFile(path)+";")+`
function ok(v,msg){if(!v)throw Error(msg)}
let last
Object.assign(fieldEngine,{ready:()=>true,wave:()=>1,leave(){},run(f){last=f}})
function startSave(data){localStorage.getItem=()=>JSON.stringify(data);events.DOMContentLoaded()}
startSave({lv:12,gold:500,herbs:Array(12).fill(8),ore:12})
for(let i=1;i<=3;i++){
 click('pick:1');journey.finish(true,10);journey.finish(true,10)
}
ok(saved.runs===3&&saved.equipmentV1.forest===3,'duplicate')
for(let i of [4,8,12,13,14])click('pick:'+i)
ok(saved.equipmentV1.m[3]===2&&saved.equipmentV1.m[6]===1,'mines')
click('eq:wear:1');click('tab:2');click('pick:1');click('minimize')
const second=saved.equipmentV1.items.at(-1).id
click('eq:wear:'+second)
ok(last.kit.blades.length===1&&saved.swordCount===2,'snapshot')
click('rest');click('learn:1')
click('eq:off:'+second)
ok(saved.active[1]&&saved.swordCount===2,'confirm first')
click(nodes.popup.innerHTML.match(/eq:yes:[0-9]+/)[0])
ok(!saved.active[1]&&saved.learn[1]&&saved.swordCount===1,'deactivate')
click('eq:tab:3')
for(let i=0;i<=20;i++)click('eq:read:'+i)
ok(saved.equipmentV1.seen.length===21,'book')
startSave(saved)
click('eq:tab:3')
ok(nodes.screen.innerHTML.includes('eq:read:20'),'bookmark')
click('eq:forge:1')
const craft=()=>nodes.popup.innerHTML.match(/eq:craft:[0-9:]+/)[0]
let cmd=craft()
const save=localStorage.setItem,before=JSON.stringify(saved)
localStorage.setItem=()=>{throw Error('quota')}
click(cmd);localStorage.setItem=save;click('close')
ok(JSON.stringify(saved)===before,'rollback')
click('eq:forge:1');cmd=craft();click(cmd);click(cmd)
const x=saved.equipmentV1.items.at(-1)
ok(x.b===1&&x.lines.hp===60&&x.lines.atk===5&&saved.equipmentV1.m[7]===0&&saved.equipmentV1.m[3]===0,'forge')
click('eq:wear:'+x.id);ok(saved.swordCount===2,'phantom')
click('eq:stats');click('eq:tab:2')
startSave({chapter:7})
click('gate');journey.finish(true,10)
ok(saved.equipmentV1.items[0].b===11,'final clear')
startSave(saved);click('pick:3');click('stage:0');journey.finish(true,10)
ok(saved.chapter===8&&saved.equipmentV1.m[8]===1&&saved.equipmentV1.items.filter(x=>x.b===11).length===1,'replay')
startSave({chapter:8});ok(saved.equipmentV1.items[0].b===11,'old save')
print('World loot, swaps, forging rollback, book, boss replay and crown OK')
`)
