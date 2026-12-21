const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const window={}
const ctx=vm.createContext({window,Image:class{}})
for(const file of ['design-catalog','design','equipment','armory-ui'])vm.runInContext(fs.readFileSync('js/'+file+'.js','utf8'),ctx)
const preload=fs.readFileSync('js/asset-list.js','utf8')
const {icon}=window.LinhDesign
const groups=JSON.parse(fs.readFileSync('docs/Art-Batch13/catalog.json')).sheets
const seen=new Set()
for(const g of groups){
 const a=window.LinhSheets[g.id]
 assert(preload.includes('assets/sprites/design/'+a.image))
 assert.equal(a.cols,g.cols);assert.equal(a.rows,g.rows)
 for(const i of g.items){
  const html=icon(g.id.slice(5),i.index,36)
  assert(html.includes('data-icon="'+i.key+'"')&&html.includes(a.image))
  assert(!/NaN|undefined|Infinity/.test(html))
  assert.equal(a.cells[i.key].row,i.row);assert.equal(a.cells[i.key].col,i.col)
  seen.add(i.key)
 }
}
assert.equal(seen.size,246)
const eq={items:[],worn:[],pending:[]},get=()=>({equipmentV1:eq})
const ui=window.armoryUI({get,title:()=>'',btn:()=>''})
for(let b=1;b<=10;b++)for(let a=2;a<=6;a++)for(let c=2;c<=6;c++)if(a!==c){
 const item=window.Armory.recipe(b,a,c).item
 const out=ui.slot('test','test',icon('relic',b,64),1,item.q)
 assert(out.includes('relic-'+String(b).padStart(2,'0'))&&out.includes('gearFx'))
 assert(icon('inlay',item.a)&&icon('inlay',item.c))
}
console.log('246 catalog cells, preload paths and 200 recipe inputs OK')
