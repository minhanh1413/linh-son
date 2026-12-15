"""Linh Sơn inventory, controls, hostile FX and seated costume assets."""
from pathlib import Path
from PIL import Image,ImageDraw
import math
from draw_effect_atlases import T,ROOT,frame
I='#273a34';D='#547263';J='#9cb68b';W='#efdfb8';R='#a75c50';S='#d1ae6e';B='#6b94ab'
def art(group,r,k):
 im=Image.new('RGBA',(128,128));d=ImageDraw.Draw(im)
 def pl(v,c,outline=I,w=4):
  d.polygon(v,fill=c)
  if outline:d.line(v+[v[0]],outline,w,joint='curve')
 def box(b,c,w=4):d.rounded_rectangle(b,5,fill=c,outline=I,width=w)
 def el(b,c,stroke=I,w=4):d.ellipse(b,fill=c,outline=stroke,width=w)
 def ln(v,c=I,w=5):d.line(v,c,w,joint='curve')
 def arc(b,a,z,c=I,w=4):d.arc(b,a,z,c,w)
 def leaf(x,y,col=J,s=1,side=1):
  v=[(x+round(side*s*a),y+round(s*b)) for a,b in [(0,13),(-15,6),(-20,-4),(-12,-16),(5,-19),(18,-17),(15,-2),(9,8)]]
  pl(v,col,I,max(2,round(4*s)));ln([(x-12*s*side,y+7*s),(x+12*s*side,y-12*s)],W,max(1,round(2*s)))
 if group=='items':
  if r==0:
   if k==0:
    pl([(54,113),(54,91),(42,91),(42,82),(54,81),(55,33),(64,14),(73,33),(74,81),(86,82),(86,91),(74,91),(74,113)],J)
    ln([(62,77),(64,24)],W,4)
    for z in (43,57,71):ln([(57,z),(72,z)],D,3)
    ln([(61,104),(47,108),(30,96),(31,82),(38,82),(40,94)],R,4)
   elif k==1:
    pl([(37,25),(85,20),(91,33),(83,44),(96,58),(101,96),(88,110),(59,113),(35,105),(25,89),(30,61),(41,43)],W)
    ln([(38,42),(83,43),(89,36),(95,45),(86,51),(77,49)],R,5)
    pl([(48,54),(78,56),(82,92),(49,95)],'#f4e7ca',None)
    ln([(55,62),(75,62),(69,70),(56,75),(72,78),(62,86)],R,3)
   elif k==2:
    pl([(25,73),(80,73),(105,89),(105,106),(50,115),(25,100)],D)
    pl([(25,73),(80,73),(105,89),(50,99)],J)
    pl([(50,74),(47,59),(51,46),(55,39),(53,29),(59,18),(71,16),(79,22),(82,32),(75,42),(80,51),(81,68),(75,77)],J)
    pl([(51,101),(89,94),(89,105),(51,113)],R,None)
    ln([(55,106),(59,100),(63,105),(68,98),(72,103),(77,97),(82,99),(85,96)],W,1)
   elif k==3:
    arc((41,16,86,73),180,361,I,12);arc((46,22,81,65),180,355,W,3)
    box((28,56,99,107),S);el((55,68,73,86),I,None);ln([(64,80),(64,95)],I,5)
   elif k==4:
    ln([(20,69),(52,101),(108,26)],I,17);ln([(20,69),(52,101),(108,26)],J,8)
    ln([(25,67),(51,93),(100,31)],W,2)
   else:
    leaf(42,56,J,.92,1);leaf(82,56,D,.93,-1);ln([(64,45),(63,104)],I,5)
    el((51,69,76,95),S);el((32,59,47,74),S);el((80,59,95,74),S)
    arc((25,20,104,78),190,335,J,3)
  elif r in (1,2):
   idx=6*(r-1)+k; tint=[J,D,S,R,B,'#9e879b','#a6886e','#78a580','#b3a64b','#639896','#929f66','#ce8f73'][idx]
   pl([(20,89),(27,63),(49,51),(71,54),(81,65),(90,91),(75,108),(46,112),(26,106)],W)
   ln([(32,89),(42,71),(63,65),(82,86)],S,5)
   if idx==0:leaf(68,40,tint,.87)
   elif idx==1:
    pl([(45,50),(48,39),(63,29),(86,28),(97,40),(88,51),(72,48),(71,67),(63,69),(65,50)],R)
   elif idx==2:
    for q in range(3):leaf(58+q*9,43-abs(1-q)*6,tint,.36+q*.09,(-1)**q)
   elif idx==3:
    for x,y in [(67,32),(56,40),(65,50),(77,44),(80,33)]:ellipse0=(x-7,y-7,x+7,y+7);el(ellipse0,tint,I,2)
    el((62,36,72,46),W,I,2)
   elif idx==4:
    el((53,32,87,64),S,I,4);leaf(78,31,J,.48)
   elif idx==5:
    ln([(67,64),(67,35),(55,25),(50,28),(59,43),(82,28),(89,34),(70,49)],J,6)
   elif idx==6:
    pl([(60,64),(68,22),(74,24),(68,65)],tint)
    ln([(63,47),(71,48)],I,2);ln([(65,35),(73,36)],I,2);leaf(79,36,J,.43)
   elif idx==7:
    for j in range(5):leaf(68+(j-2)*6,42+abs(j-2)*4,W,.45,(-1)**j)
   elif idx==8:
    for j in range(3):el((49+j*13,34+j*3,65+j*13,53+j*3),S,I,2)
    ln([(57,50),(68,54),(86,54)],D,3)
   elif idx==9:
    leaf(63,43,J,.52,-1);leaf(79,43,tint,.52)
    el((63,31,74,42),R,I,2)
   elif idx==10:
    ln([(59,63),(69,25)],I,3)
    for j in range(4):ln([(65+j,48-j*5),(52+j*3,39-j*4),(81-j,33-j)],D,2)
   else:
    ln([(59,64),(67,45),(82,29)],I,3)
    for x,y in [(59,48),(78,32),(82,50)]:el((x-6,y-6,x+6,y+6),W,I,2)
   for n in range(idx//3+1):el((38+10*n,88+(n%2)*5,44+10*n,96+(n%2)*5),tint,None)
  else:
   tint=[R,B,J,D,S,'#9e879b'][k]
   pl([(27,15),(100,18),(105,36),(94,51),(101,67),(96,84),(104,101),(87,109),(72,105),(62,114),(47,106),(32,111),(24,91),(30,78),(21,64),(27,49),(18,32)],W)
   ln([(32,31),(85,34)],S,3);ln([(36,89),(73,91)],S,3)
   if k in (0,2,5):leaf(65,58,tint,.9,-1 if k==5 else 1)
   else:
    el((48,47,78,78),tint);ln([(59,49),(67,37),(75,44)],I,3)
    ln([(50,60),(75,67)],W,3)
 elif group=='controls':
  if r==0 and k==0:
   for y in (34,63,92):ln([(24,y),(98,y-1)],I,9);ln([(29,y-2),(91,y-2)],J,2)
  elif r==0 and k==1:
   pl([(64,109),(34,66),(32,41),(48,22),(79,20),(96,40),(94,66)],J)
   el((53,40,75,62),W,I,3)
  elif r==0 and k==2:
   el((27,27,101,101),None,I,6);el((50,50,78,78),J)
   for a in ((64,12,64,38),(64,90,64,116),(12,64,38,64),(90,64,116,64)):ln([(a[0],a[1]),(a[2],a[3])],I,6)
  elif r==0:
   pl([(19,27),(109,27),(77,62),(76,96),(52,109),(52,63)],J)
  elif k==0:
   leaf(65,37,J,1.18);leaf(56,63,D,.98,-1);ln([(69,34),(57,108)],I,7)
  elif k==1:
   arc((22,22,106,106),28,188,I,8);arc((22,22,106,106),209,367,D,8)
   pl([(97,37),(104,62),(87,56)],J);pl([(24,89),(21,65),(41,73)],J)
  elif k==2:
   el((48,20,81,50),W);pl([(46,52),(82,52),(107,94),(85,109),(45,109),(21,94)],D)
   ln([(37,86),(63,94),(91,86)],J,5)
  else:box((31,31,97,97),R);box((47,47,81,81),W,3)
 elif group=='meditate':
  y=([0,1,1,2,2,1,1,0][k])
  if r==3:
   for j in range(3):
    rr=12+j*9+k;arc((64-rr,81-rr,64+rr,81+rr),173+k*14+j*22,345+k*14+j*22,J,2)
   leaf(42+k*4,68-k*4,J,.34)
  else:
   robes=[W,B,J];c=robes[r]
   el((49,28-y,77,54-y),'#d6ab87')
   pl([(46,42-y),(44,34-y),(53,21-y),(65,17-y),(80,27-y),(77,36-y),(68,30-y),(59,34-y)],I)
   el((61,11-y,77,24-y),I,None)
   pl([(49,53-y),(74,53-y),(82,59-y),(87,79),(105,95),(101,107),(66,112),(32,108),(21,98),(40,79)],c)
   ln([(49,56-y),(67,77),(76,54-y)],I,4);ln([(41,81),(64,88),(85,81)],W if r!=0 else J,4)
   ln([(33,98),(62,94),(94,102)],D,3);ln([(52,43-y),(57,45-y),(62,43-y)],I,2);ln([(67,43-y),(72,43-y)],I,2)
 elif group=='battle_fx':
  if r==0:
   rad=10+k*4
   arc((64-rad,85-rad//2,64+rad,85+rad//2),12+k*5,325+k*5,R,4)
   for j in (-1,1):leaf(64+j*(4+k*3),73-k*5,R,.38)
  elif r==1:
   rad=15+k*4
   for j in range(10):
    a=math.tau*j/10+k*.2;x=64+math.cos(a)*rad;y=75+math.sin(a)*rad*.6
    pl([(x-4,y),(x,y-6),(x+5,y+1),(x+1,y+4)],D,I,2)
   arc((64-rad,75-rad*.6,64+rad,75+rad*.6),0,360,D,2)
  elif r==2:
   for j in range(6):
    a=math.tau*j/6;rad=8+k*4;x=64+math.cos(a)*rad;y=63+math.sin(a)*rad
    pl([(x,y-7),(x+7,y),(x+1,y+9),(x-6,y+3)],R,I,2)
   if k<5:ln([(43+k*3,66),(59,58-k*2),(65,72),(82-k,61)],W,2)
  else:
   for j in range(4):
    t=j*math.tau/4+.4*k;x=64+29*math.cos(t);y=60+12*math.sin(t)
    pl([(x,y-6),(x+2,y-2),(x+6,y),(x+2,y+2),(x,y+6),(x-2,y+2),(x-6,y),(x-2,y-2)],S,I,2)
   arc((32,47,96,73),35+k*13,295+k*13,S,2)
 return im
def main(art_src=None):
 art_src=Path(art_src) if art_src else ROOT/'assets/sprites'
 originals=[Image.open(art_src/f'{n}.png').convert('RGBA') for n in ('hero','azure','vandu')]
 for g,cols,rows in [('items',6,4),('controls',4,2),('meditate',8,4),('battle_fx',8,4)]:
  out=Image.new('RGBA',(cols*T,rows*T))
  for r in range(rows):
   for k in range(cols):
    if g=='meditate' and r<3:
     # Keep exact V5 idle; seated alternative is pending art approval.
     col=k*2 if r<2 else k
     cell=originals[r].crop((col*T,0,(col+1)*T,T))
     # Same inset/offset across all eight frames, only to satisfy the transparent margin.
     b=Image.new('RGBA',(T,T));b.paste(cell.resize((116,116),Image.Resampling.LANCZOS),(6,6));cell=b
    else:cell=art(g,r,k)
    out.paste(cell,(k*T,r*T))
  out.save(ROOT/'assets/source'/f'{g}.png',optimize=True)
if __name__=='__main__':
 import sys
 main(sys.argv[1] if len(sys.argv)>1 else None)
