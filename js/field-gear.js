/* World-only equipment: preserve flat power on old saves, add slot-specific traits. */
(function(root){
 "use strict";
 const rewards=Object.freeze([
  ['C01',0,'Mặc Trúc Kiếm',5],['C02',2,'Mặc Vũ Ấn',8],
  ['C03',1,'Thạch Giáp Phù',13],['C04',1,'Hồi Diệp Phù',17],
  ['C05',0,'Thanh Trúc Kiếm',23],['C06',2,'Băng Nham Ấn',29]
 ].map(([id,type,name,power])=>Object.freeze({id,type,name,power})));
 const traits=Object.freeze([
  Object.freeze({key:'crit',name:'Kiếm tâm',desc:'+6 điểm % chí mạng',amount:.06}),
  Object.freeze({key:'guard',name:'Hộ thân',desc:'−8% sát thương lên Hàn Lập',amount:.08}),
  Object.freeze({key:'charge',name:'Tụ linh',desc:'+25% tốc độ tích Liên kích',amount:.25})
 ]);
 const find=id=>rewards.find(r=>r.id===id);
 const valid=(item,r=find(item?.relic))=>!!r&&r.type===item.type;
 const trait=item=>valid(item)?traits[item.type]:null;
 const named=id=>{const r=find(id);return r?{type:r.type,power:r.power,relic:r.id}:null};
 const protectedItem=g=>!!g?.locked||!!trait(g);
 const weaker=(g,worn)=>!protectedItem(g)&&g.power<=(worn?.power||0);
 function stats(worn){
  const total={crit:0,guard:0,charge:0};
  for(let i=0;i<3;i++){const g=worn[i],t=g?.type===i?trait(g):null;if(t)total[t.key]=t.amount}
  return total;
 }
 root.LinhFieldGear=Object.freeze({find,trait,named,protectedItem,weaker,stats});
})(typeof globalThis==='undefined'?window:globalThis);
