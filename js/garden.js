// Ambient layer in the painted valley's 350 × 622 coordinate system.
(()=>{
 const canvas=document.getElementById('gardenAir'),ctx=canvas.getContext('2d')
 const {sin,cos,PI}=Math
 const pond=window.LinhLoad?.image('assets/sprites/garden-valley.jpg')||new Image()
 if(!window.LinhLoad)pond.src='assets/sprites/garden-valley.jpg'
 let running=false,frame=0,last=0
 function stroke(color,width){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function leaf(x,y,angle,length,width,color){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle)
  ctx.beginPath();ctx.moveTo(0,0)
  ctx.quadraticCurveTo(length*.42,-width,length,0)
  ctx.quadraticCurveTo(length*.62,width*.84,0,0)
  ctx.fillStyle=color;ctx.fill();ctx.restore()
 }
 // Successive joints inherit their parent's orientation. Leaf tips lag the gust.
 function bamboo(t,x,y,angle,segments,length,phase,mirror){
  ctx.save();ctx.translate(x,y);ctx.scale(mirror,1);ctx.rotate(angle)
  for(let i=0;i<segments;i++){
   const wind=sin(t*1.27+phase-i*.38)+.43*sin(t*2.51-i*.42)
   ctx.rotate(.075+wind*.023)
   ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(length*.65,-1,length,0)
   stroke('#384528',1.9-i*.23);ctx.translate(length,0)
   for(let j=0;j<3;j++){
    const tilt=[-.83,.72,1.3][j]+wind*.09+.09*sin(t*3-i*.9-j)
    leaf(0,0,tilt,13+6*sin(i*3+j)+j*3,3+j*.8,['#55713d','#304b32','#648449'][j])
   }
  }
  ctx.restore()
 }
 function wisteria(t){
  // The vines hang from the edge of the roof, moving progressively more at the tip.
  for(let i=0;i<7;i++){
   ctx.save();ctx.translate(291+i*9,58+6*cos(i))
   for(let j=0;j<6+i%4;j++){
    ctx.rotate(.03+.047*sin(t*1.5+i*.56-j*.24)+.019*cos(3*t-j*.33))
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,4);stroke('#6e754a',.65)
    ctx.translate(0,4)
    const size=5.3-j*.36
    leaf(0,0,1.1,size,2.7,j<2?'#71934b':'#956b9e')
    leaf(0,0,2.3,size,2.4,j<2?'#adba58':'#d0a3ce')
   }
   ctx.restore()
  }
 }
 function water(t){
  if(!pond.naturalWidth)return
  ctx.save()
  // Keep the bridge, shoreline and lotus pads fixed.
  ctx.beginPath();ctx.moveTo(69,546);ctx.lineTo(214,524);ctx.lineTo(280,531)
  ctx.lineTo(243,552);ctx.lineTo(266,565);ctx.lineTo(246,584);ctx.lineTo(231,581)
  ctx.lineTo(210,612);ctx.lineTo(93,612);ctx.lineTo(101,594);ctx.lineTo(66,576)
  ctx.lineTo(88,552);ctx.closePath();ctx.clip()
  const sx=pond.naturalWidth/350,sy=pond.naturalHeight/622
  for(let y=524;y<614;y+=2){
   const dx=1.4*sin(.6*y+t*2.4)+.8*sin(.23*y-t*1.5)
   const dy=.63*sin(y*.26+t*1.9)
   ctx.drawImage(pond,(55+dx)*sx,(y+dy)*sy,240*sx,2.08*sy,55,y,240,2.08)
  }
  for(let i=0;i<26;i++){
   const x=69+i*59%197+sin(t+i)*3,y=531+i*29%79
   const a=Math.max(0,sin(t*2.1+i*14))
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+a*9,y)
   stroke('rgba(255,252,202,'+a*.72+')',.86)
  }
  for(let i=0;i<4;i++){
   const f=(t*.36+i*.27)%1
   ctx.beginPath();ctx.ellipse([130,191,212,151][i],[579,594,555,563][i],2+f*23,1+f*6,0,0,PI*2)
   stroke('rgba(255,255,221,'+.84*(1-f)+')',.85)
  }
  ctx.restore()
  for(let i=0;i<18;i++){
   const f=(t*1.25+i*.37)%1,x=57+i%7+f*8
   ctx.beginPath();ctx.moveTo(x,109+f*32);ctx.lineTo(x+1,113+f*32)
   stroke('rgba(249,255,244,'+sin(f*PI)*.55+')',.9)
  }
 }
 function flock(t){
  for(let i=0;i<5;i++){
   const u=((t+3)%23-i*.49)/13
   if(u<0||u>1)continue
   const x=-17+u*368,y=81-u*43+4*sin(t*.9+i*.7)+(i%2?1:-1)*i*3
   const beat=sin(t*9.7+i*2.5)*(.6+.4*sin(t*1.5+i))
   ctx.save();ctx.translate(x,y);ctx.rotate(-.14+.1*sin(t+i))
   const size=(1.2-u*.62)*(1-i*.07)
   ctx.scale(size,size)
   leaf(-4,0,0,9,1.85,'#333d35')
   for(const side of [-1,1]){
    const tip=beat*6
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(side*3,-4+tip*.5,side*9,tip-2)
    ctx.quadraticCurveTo(side*5,tip*.55-1,0,1)
    ctx.fillStyle='#283835';ctx.fill()
   }
   ctx.restore()
  }
 }
 function draw(ms){
  if(!running)return
  frame=requestAnimationFrame(draw)
  if(ms-last<1000/30-1)return
  last=ms
  const t=ms/1000
  const d=Math.min(2,window.devicePixelRatio||1)
  const w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
  if(!w||!h)return
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.setTransform(w/350,0,0,h/622,0,0);ctx.clearRect(0,0,350,622)
  water(t);flock(t);wisteria(t)
  bamboo(t,-10,3,.17,6,14,0,1)
  bamboo(t,-8,42,.56,4,12,2,1)
  bamboo(t,362,3,.18,5,12,1,-1)
  bamboo(t,355,256,-.26,3,9,3,-1)
  bamboo(t,-10,478,-.96,4,11,2,1)
  for(let i=0;i<16;i++){
   const f=(i*.351+t*(.049+i%4*.008))%1
   const x=(i*117+43+f*78+sin(i+t*.9)*14)%350
   leaf(x,73+f*424,t*1.6+i,4+2*sin(i+t),2.6,i%2?'#fff4e3dd':'#dfa1acbb')
  }
 }
 window.gardenAirFX=enable=>{
  if(running===enable)return
  running=enable
  if(enable)frame=requestAnimationFrame(draw)
  else{cancelAnimationFrame(frame);ctx.clearRect(0,0,350,622)}
 }
})()
