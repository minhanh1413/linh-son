// Herb totals remain compatible with world. Only older specimens need extra counters.
window.LinhCraft=(()=>{
 const herbs=['Thanh Linh Thảo','Huyết Linh Chi','Tụ Khí Thảo','Tử Hầu Hoa','Thiên Linh Quả','Ngọc Tủy Chi','Thanh Trúc','Bạch Liên','Liên Ngẫu','Chu Lan','Tùng Chi','Bạch Mai']
 const years=[10,50,100,500,1000,3000],minutes=[10,60,240,720,1440,4320]
 const age=(g,t)=>years.filter((_,i)=>t-g.end>=(minutes[i]-10)*60000).pop()||0
 // Stable indices 0–5 preserve old books, inventory and queued batches.
 const names=['Tụ Khí Đan','Bồi Nguyên Đan','Trúc Cơ Đan','Kết Kim Đan','Ngưng Anh Đan','Hóa Thần Đan','Hoàng Long Đan','Kim Tủy Đan','Dưỡng Nguyên Đan']
 const pages=[0,3,5,12,20,10,8,15,18],xp=[10,18,0,0,0,0,24,32,40],realm=[0,0,0,1,2,3,1,2,3]
 const plants=[
  [[0,3],[2,2]],[[1,2],[2,3]],[[5,1,100],[3,3],[4,2]],
  [[7,2,500],[8,3],[5,2]],[[9,2,1000],[10,4],[5,3]],
  [[11,1,3000],[4,4],[10,4]],[[3,2,50],[1,2]],[[5,2,100],[7,3]],[[9,2,500],[4,2]]
 ]
 const cores={2:[7,2],3:[8,3],4:[11,5],5:[10,5]}
 const relics=[[],[[6,5]],[[5,1]],[[6,8]],[[10,2]],[[11,2]],[[7,2,500]],[[2,4]],[[10,3]],[[6,5,100]],[[8,3]],[[6,12,1000]]]
 function init(p){
  for(const key of ['books','pages','pills']){
   p[key]??=[]
   while(p[key].length<names.length)p[key].push(0)
  }
  p.herbs??=herbs.map(()=>0);p.seeds??=herbs.map(()=>1)
  p.queue??=[];p.aged??={};p.equipmentV1.m??=herbs.map(()=>0)
  p.books[0]=1
 }
 function count(p,id,min=10){
  if(min<=10)return p.herbs[id]
  return years.reduce((n,y)=>n+(y>=min?p.aged?.[id]?.[y]||0:0),0)
 }
 const plain=(p,id)=>count(p,id)-count(p,id,50)
 function add(p,id,y,n=1){
  p.herbs[id]+=n
  if(y>10){const row=p.aged[id]??={};row[y]=(row[y]||0)+n}
 }
 // Resolve all requirements before debiting. The same plant can be both an
 // affinity material and a main ingredient, so reserve older requirements first.
 const usable=(p,id,min=10)=>count(p,id,min)-(p.unlockAncient||min>=500?0:count(p,id,500))
 function enough(p,rows,ordinary=false){
  return rows.every(([id,,min=10])=>{
   const required=rows.reduce((sum,[h,n,y=10])=>sum+(h===id&&y>=min?n:0),0)
   const available=ordinary?(min===10?plain(p,id):0):usable(p,id,min)
   if(available<rows.reduce((sum,[h,n,y=10])=>sum+(h===id&&y>=min&&(p.unlockAncient||min>=500||y<500)?n:0),0))return false
   return count(p,id,min)>=required
  })
 }
 function take(p,rows,ordinary=false){
  if(!enough(p,rows,ordinary))return false
  for(const [id,n,min=10] of rows.slice().sort((a,b)=>(b[2]||10)-(a[2]||10))){
   let left=min===10?Math.max(0,n-plain(p,id)):n
   for(const y of years.slice(1)){
    if(!left||y<min)continue
    const used=Math.min(left,p.aged[id]?.[y]||0)
    if(used){p.aged[id][y]-=used;left-=used}
   }
   p.herbs[id]-=n
  }
  return true
 }
 const fee=i=>10*(realm[i]+1),duration=i=>[2,4,6,8,10,12,6,8,10][i]
 const batches=(p,i)=>Math.min(...plants[i].map(([id,n,y])=>Math.floor(usable(p,id,y)/n)),cores[i]?Math.floor(p.equipmentV1.m[cores[i][0]]/cores[i][1]):Infinity,Math.floor(p.gold/fee(i)))
 function learn(p,i){
  if(!names[i]||p.books[i]||p.pages[i]<pages[i])return false
  p.pages[i]-=pages[i];p.books[i]=1;return true
 }
 function brew(p,i,t){
  if(!names[i]||!p.books[i]||p.queue.length>=3||!(batches(p,i)>0))return false
  if(!take(p,plants[i]))return false
  p.gold-=fee(i)
  if(cores[i])p.equipmentV1.m[cores[i][0]]-=cores[i][1]
  p.queue.push({id:i,n:Math.random()<.15?2:1,end:Math.max(t,p.queue.at(-1)?.end||0)+duration(i)*60000})
  return true
 }
 function settle(p,t,notify){
  while(p.queue.length&&p.queue[0].end<=t){
   const {id,n}=p.queue.shift()
   p.pills[id]+=n;notify?.(id,n)
  }
 }
 function reward(p,level,cores=true){
  const pool=[1,2,6,3,7,4,8,5].filter(i=>!p.books[i]&&p.pages[i]<pages[i])
  const i=pool.includes(p.tracked)?p.tracked:pool[0]
  if(i!=null)p.pages[i]=Math.random()<.01?pages[i]:p.pages[i]+1
  if(!cores)return
  p.equipmentV1.m[7]++
  if(level>=2)p.equipmentV1.m[8]++
  if(level>=3)p.equipmentV1.m[11]++
  if(level>=4)p.equipmentV1.m[10]++
 }
 const gain=(i,r)=>Math.floor(xp[i]/(1+Math.max(0,r-realm[i])*2))
 return {herbs,years,minutes,age,names,pages,xp,realm,plants,cores,relics,init,count,plain,usable,enough,add,take,fee,duration,batches,learn,brew,settle,reward,gain}
})()
