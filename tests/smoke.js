// JavaScriptCore smoke test with simulated DOM and frame clock.
const nodes={},frames=[];
let draws=0;
const canvas=new Proxy({drawImage(src,x,y,w,h,...args){draws++;if(!src||![x,y,w,h,...args].every(Number.isFinite)||(args.length===4&&(x<0||y<0)))throw Error('invalid source');if(args.length===4&&src.src){let dim=/relic-\d+/.test(src.src)?(src.src.endsWith("11.png")?1216:src.src.endsWith("10.png")?2048:896):src.src.includes("relic-fx")?1254:src.src.match(/seals|vandu|skill_proofs|battle_fx/)?1024:src.src.match(/hero|azure/)?2048:src.src.match(/arrow|shrine/)?128:768;if(x+w>dim||y+h>(src.src.endsWith("relic-11.png")?1216:src.src.endsWith("relic-10.png")?1024:/relic-\d+/.test(src.src)?896:src.src.match(/spirits2|beasts|lords|skill_proofs|battle_fx/)?512:dim))throw Error('frame outside '+src.src)}},createLinearGradient(){return canvas},createRadialGradient(){return canvas}},{get:(o,k)=>o[k]||(()=>{})});
function elem(){return {children:[],style:{setProperty(){}},getContext(){return canvas},append(b){this.children.push(b)},replaceChildren(){this.children=[]},querySelectorAll(){return []}}}
const window=globalThis;
const document={addEventListener(){},createElement:elem,getElementById(id){return nodes[id]??=elem()}};
class Image{get naturalWidth(){return /skill_proofs|battle_fx/.test(this.src)?1024:0}decode(){if(!readFile(this.src,'binary').byteLength)throw Error(this.src);return Promise.resolve()}}
function requestAnimationFrame(fn){frames.push(fn)}
load('js/systems.js');
load('js/game.js');
drainMicrotasks();
function check(t){if(!t)throw Error('Check failed '+nodes.title.textContent)}
let ms=0;
function step(n){for(let i=0;i<n;i++)frames.shift()(ms+=16)}
step(2);check(nodes.cards.children.length===4);
for(let i=0;i<4;i++){
 nodes.reset.onclick();nodes.cards.children[i].onclick();check(nodes.panel.hidden);
 step(90);nodes.pause.onclick();check(!nodes.panel.hidden);nodes.pause.onclick();
 nodes.bar.children[i].onclick();check(!nodes.drawer.hidden&&nodes.skills.children.length===6);
 nodes.skills.children[0].onclick();nodes.buy.onclick();check(nodes.coins.textContent===6);
 step(1000);check(nodes.wave.textContent==='Đợt 1 / 20');nodes.close.onclick();
 for(let j=0;j<3000&&nodes.wave.textContent!=='Đợt 2 / 20';j++)step(1);
 check(nodes.wave.textContent==='Đợt 2 / 20');check(nodes.energy.textContent==='50 / 100');
 nodes.labBtn.onclick();step(50);nodes.labBtn.onclick();step(2);
}
print('OK',draws);
