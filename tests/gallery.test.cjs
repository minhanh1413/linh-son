const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
const html=fs.readFileSync('animation-preview.html','utf8');
const frames=[];
const ctx={save(){},restore(){},translate(){},scale(){},drawImage(...a){frames.push(a)},clearRect(){this.cleared=true;},beginPath(){},moveTo(){},lineTo(){},stroke(){},fillRect(){},fillText(){}};
const ids=new Map();
for(const m of html.matchAll(/id="([^"]+)"/g)){
 const el={value:'0',disabled:false,setAttribute(){},classList:{toggle(){return true}},replaceChildren(...o){this.options=o;this.value='0';},getContext(){return ctx;}};
 ids.set(m[1],el);
}
class Image {set src(v){this.url=v;queueMicrotask(()=>{if(fs.existsSync(v))this.onload();else this.onerror();});}}
const s={console,Image,performance:{now:()=>0},window:null,document:{getElementById:i=>ids.get(i),addEventListener(){},hidden:false},matchMedia:()=>({matches:false}),Option:class{constructor(text,value){this.text=text;this.value=value}},requestAnimationFrame(f){this.fn=f;}};
s.window=s;const c=vm.createContext(s);
const ran=[];
for(const name of ['js/animation.js','js/skill-preview-catalog.js','js/cast-preview-catalog.js','js/combo-skill-catalog.js'])vm.runInContext(fs.readFileSync(name,'utf8'),c);
s.requestAnimationFrame=f=>ran.push(f);
vm.runInContext(html.match(/<script>\s*([\s\S]+?)<\/script>/)[1],c);
(async()=>{
 await new Promise(r=>setImmediate(r));
 assert.equal(ids.get('action').options.length,24);
 ran.pop()(16);
 assert.equal(ids.get('log').value,'1/8');
 ids.get('step').onclick();
 ran.pop()(32);
 assert.equal(ids.get('log').value,'2/8');
 ids.get('flip').onclick();
 ids.get('pivot').onclick();
 ids.get('bg').onclick();
 const catalog=ids.get('catalog');
 catalog.value=String(catalog.options.findIndex(x=>x.text==='Vật phẩm'));
 catalog.onchange();
 assert.equal(ctx.cleared,true);
 await new Promise(r=>setImmediate(r));
 assert.equal(ids.get('action').options[0].text,'Phi kiếm');
 catalog.value=String(catalog.options.findIndex(x=>x.text==='Sáu nhân vật'));
 catalog.onchange();ids.get('action').value='1';ids.get('action').onchange();
 await new Promise(r=>setImmediate(r));
 ids.get('combine').onclick();
 assert.equal(ids.get('combine').disabled,false);
 ran.pop()(48);
 assert(frames.length>=3);
 assert.equal(catalog.options.filter(x=>x.text.startsWith('Phối hợp')).length,5);
 catalog.value=String(catalog.options.findIndex(x=>x.text==='Phối hợp · Kiếm và phù'));
 catalog.onchange();await new Promise(r=>setImmediate(r));
 assert.equal(ids.get('action').options.length,10);
 assert.match(ids.get('action').options[0].text,/LS-COMB-001/);
 assert.equal(ids.get('combo-detail').hidden,false);
 console.log('Gallery smoke test passed (simulated Canvas/DOM; not mobile browser QA)');
})().catch(e=>{console.error(e);process.exitCode=1});
