load('js/path.js')
function check(ok,msg){if(!ok)throw Error(msg)}
const old=cultivate().s
delete old.puppet
old.owned=[4,5];old.pets=[4];old.sets[0].pet=4;old.parts[5]=17
const migrated=cultivate(readRoadSave(JSON.stringify(old)))
check(migrated.petStats(5).plan&&migrated.petStats(5).parts===17&&migrated.build().pet===4,'legacy')
for(const [i,r] of [.1,.6,.9,.96,.995].entries()){
 const p=cultivate({tickets:2},()=>r),s=p.s,m=p.models[i]
 check(!p.drawPlans(10).length&&s.tickets===2,'atomic')
 check(p.drawPlans(1)[0].id===m.id&&!p.maintain(m.id,'forge'),'plan only')
 check(p.drawPlans(1)[0].dup&&s.puppet[i].parts===2,'duplicate')
 s.ore.fill(100);s.puppet[i].parts=20
 check(p.maintain(m.id,'forge')&&!p.maintain(m.id,'forge')&&!s.puppet[i].plan,'unique')
 for(const b of s.sets)b.pet=m.id
 const rating=p.rating()
 for(let j=1;j<10;j++)check(p.maintain(m.id,'level'),'upgrade')
 check(p.rating()>rating&&!p.maintain(m.id,'level'),'max')
 check(readRoadSave(JSON.stringify(s)),'save')
 p.wear(100);check(s.sets.every(b=>!b.pet)&&p.maintain(m.id,'fix')&&p.petStats(m.id).hp===100,'repair')
 s.puppet[i].lv=11;check(!readRoadSave(JSON.stringify(s)),'corrupt')
}
const g=cultivate({tickets:50},()=>0)
for(let i=0;i<4;i++)g.drawPlans(10)
check(g.drawPlans(10)[9].tier===4&&!g.s.pity[1],'pity')
print('puppets OK')
