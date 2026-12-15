/* Liên kích data and gates; no saved fight state, network or DOM dependencies. */
(function(root){
 'use strict'
 const groups=['Kiếm và phù','Kiếm và khôi lỗi','Phù và thể tu','Khôi lỗi và thể tu','Tam hệ và trận pháp']
 const rules=Object.freeze({
  '01':Object.freeze({group:groups[0],label:'Kiếm · Phù',effect:'Đánh lan, để lại cháy',damage:1,radius:100,burn:2}),
  '02':Object.freeze({group:groups[1],label:'Kiếm · Khôi lỗi',effect:'Ưu tiên mục tiêu chính, sửa khôi lỗi',damage:1.20,radius:80,repair:.18}),
  '03':Object.freeze({group:groups[4],label:'Kiếm · Luyện thể',effect:'Chấn động cự ly gần và choáng ngắn',damage:1.05,radius:108,stun:.60}),
  '12':Object.freeze({group:groups[4],label:'Phù · Khôi lỗi',effect:'Đánh lan rộng và sửa khôi lỗi',damage:.82,radius:122,repair:.13}),
  '13':Object.freeze({group:groups[2],label:'Phù · Luyện thể',effect:'Đánh lan và hồi sinh lực',damage:.82,radius:95,heal:.08}),
  '23':Object.freeze({group:groups[3],label:'Khôi lỗi · Luyện thể',effect:'Hồi sinh lực, sửa khôi lỗi và choáng ngắn',damage:.72,radius:90,heal:.10,repair:.22,stun:.35})
 });
 function pair(levels){const n=[];for(let i=0;i<4;i++)if(Number(levels?.[i])>0)n.push(i);return n.length===2?n.join(''):''}
 function options(levels,catalog){const rule=rules[pair(levels)];return rule&&Array.isArray(catalog)?catalog.filter(c=>c.group===rule.group):[]}
 function resolve(levels,id,catalog){
  const key=pair(levels),rule=rules[key],clip=options(levels,catalog).find(c=>c.id===id);
  return clip?{key,rule,clip}:null;
 }
 function gain(meter,amount){return Math.max(0,Math.min(100,(Number(meter)||0)+(Number(amount)||0)))}
 function canCast(state,hasTarget){
  return !!state&&state.meter>=100&&!state.used&&!state.pending&&!!hasTarget;
 }
 function capture(clip,x,y,clock){
  return {x,y,at:clock+clip.releaseMs/1000,started:clock,done:false};
 }
 function takeImpact(pending,clock){
  if(!pending||pending.done||clock+1e-9<pending.at)return false;
  pending.done=true;return true;
 }
 function power(levels,wave,rule){return Math.round((22+6*Math.min(...levels.filter(x=>x>0))+2*Math.min(wave,8))*rule.damage)}
 const api=Object.freeze({rules,pair,options,resolve,gain,canCast,capture,takeImpact,power});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LinhResonance=api;
})(typeof globalThis!=='undefined'?globalThis:this);
