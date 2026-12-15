// Run with JavaScriptCore in the repository root. No browser save is read.
const window=globalThis, navigator={}, events={},nodes={},frames=[]
let calls=0,saved
const localStorage={getItem:()=>null,setItem:(key,v)=>saved=JSON.parse(v)}
const performance={now:()=>0}
function addEventListener(k,fn){events[k]=fn}
function requestAnimationFrame(f){frames.push(f)}
function setInterval(){}
function setTimeout(){}
function clearTimeout(){}
function node(){
 return {clientWidth:390,clientHeight:844,isConnected:true,hidden:true,
  addEventListener, getContext:()=>ctx,style:{},innerHTML:''}
}
const document={getElementById:id=>nodes[id]??=node(),querySelector:()=>node(),addEventListener}
const ctx={save(){},translate(){},restore(){},clearRect(){},drawImage(img,x,y,w,h){
 if(x+w>img.width||y+h>img.height)throw Error('Invalid frame '+img.src)
 calls++
}}
class Image{
 set src(path){
  const data=new DataView(readFile(path,'binary').buffer)
  this.width=data.getUint32(16);this.height=data.getUint32(20);this.onload()
 }
}
load('js/animation.js')
load('js/skill-preview-catalog.js')
window.fieldEngine={names:['A','B','C','D'],glyph:()=>'',arts:LinhSkillPreviews.map(c=>[c.label,1,10,()=>c.label])}
load('js/world.js')
events.DOMContentLoaded()
function click(cmd){events.click({target:{closest:()=>({dataset:{do:cmd}})}})}
function check(cmd){
 const before=calls
 click(cmd);drainMicrotasks()
 for(let t=1;frames.length&&t<=10;t++)frames.shift()(t*250)
 if(calls-before<2||frames.length)throw Error('Failed playback '+cmd)
}
click('tab:1')
const initial=JSON.stringify(saved)
for(let i=0;i<4;i++){
 click('branch:'+i)
 for(let j=0;j<6;j++){check('skill:'+(i*6+j));check('replay');click('close')}
 for(let j=0;j<4;j++){check('experiment:'+j);click('close')}
}
if(JSON.stringify(saved)!==initial)throw Error('Preview mutated save')
click('skill:0');click('close');drainMicrotasks()
if(frames.length)throw Error('Orphaned playback')
print('24 skill previews, replay, 16 experimental clips, close, save isolation OK')
