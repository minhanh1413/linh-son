const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const window={},files=new Set()
class Image{
 set src(f){
  const buf=fs.readFileSync(f)
  assert.equal(buf.readUInt32BE(16),512)
  assert.equal(buf.readUInt32BE(20),512)
  this.naturalWidth=512
  files.add(f)
 }
}
vm.runInNewContext(fs.readFileSync('js/realm-art.js','utf8'),{window,Image})
const A=window.RealmArt
const ctx={save(){},restore(){},translate(x,y){assert.equal(x,70);assert.equal(y,356)},scale(){},
 drawImage(img,sx,sy,w,h,x,y,dw,dh){
  assert.ok([0,128,256,384].includes(sx)&&[0,128,256,384].includes(sy))
  assert.deepEqual([w,h,x,y,dw,dh],[128,128,-42,-42,84,84])
 }}
for(let rank=0;rank<4;rank++)for(let row=0;row<16;row++)
 for(let u of [0,.2,.5,.9])assert.ok(A.body(ctx,rank,row,u,70,356,84))
assert.equal(files.size,20)
for(let k=1;k<=9;k++){
 const ctrl=A.controller(),moves=new Set()
 for(let j=0;j<3;j++){
  const path=ctrl.sword(j,k,1)
  assert.ok(path>=0&&path<12)
  moves.add(ctrl.current(j).row+','+path)
 }
 assert.equal(moves.size,3)
}
for(const n of [2,3,4,5,8,9,12]){
 const m=A.controller()
 m.sword(0,2,n)
 assert.equal(m.current(0).group,n===2?0:n<=4?1:n<=8?2:3)
 m.charm(.1,2);m.hand(.2);m.sword(.3,1,n)
 assert.equal(m.current(.4).row,10)
 assert.equal(m.current(.8),null)
 m.charm(1,2);assert.equal(m.current(1).row,11)
 m.charm(2,1);assert.equal(m.current(2).row,8)
 m.charm(3,1);assert.equal(m.current(3).row,9)
}
console.log('realm-art OK')
