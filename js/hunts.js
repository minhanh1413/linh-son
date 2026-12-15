/* Optional patrol encounters built from the six approved V5 art sets. */
(function (root) {
 "use strict";
 const tuning=[
  [0,0,55,1.05,8,'Đạp gần · ra đòn nhanh'],
  [2,2,119,.88,12,'Đánh tầm xa bằng lông vũ'],
  [4,4,55,1.34,16,'Dựng giáp đá khi xuất chiêu'],
  [6,1,69,1.08,20,'Hồi máu cho một đồng minh gần'],
  [9,5,93,1.14,24,'Vung roi trúc tầm trung'],
  [12,9,92,1.45,30,'Niệm lâu rồi giáng Băng Nham']
 ];
 const make=(row,rows,ms,pivot,frames)=>Object.freeze({cols:8,rows,row,ms,pivot,frames:Object.freeze(frames)});
 const catalog=Object.freeze((root.LinhCastPreviews||[]).slice(0,tuning.length).flatMap((a,i)=>{
  if(a.id!=='C0'+(i+1))return [];
  const [level,type,reach,health,bonus,tip]=tuning[i],all=[0,1,2,3,4,5,6,7];
  return [Object.freeze({...a,level,type,reach,health,bonus,tip,rounds:3,
   move:make(a.moveRow,12,640,a.pivot,all),attack:make(a.attackRow,12,a.durationMs,a.pivot,all),
   hurt:make(a.hurtRow,12,240,a.pivot,[0,1,2,3]),fall:make(a.hurtRow,12,550,a.pivot,[4,5,6,7]),
   fx:make(a.fxRow,6,a.durationMs,[64,64],all)
  })];
 }));
 const get=id=>catalog.find(h=>h.id===id);
 const encounter=(id,level)=>{
  const h=get(id);
  return !h||level<h.level?null:{id:'patrol-'+id,name:h.name,level:h.level,hunt:id};
 };
 root.LinhHunts=Object.freeze({catalog,get,encounter});
})(typeof globalThis==='undefined'?window:globalThis);
