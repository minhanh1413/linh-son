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
    pl([(17,109),(20,89),(32,77),(29,69),(36,62),(45,64),(91,17),(109,15),(106,33),(58,80),(59,89),(51,96),(41,88),(28,105)],J)
    ln([(43,77),(102,19)],W,4);ln([(58,61),(65,68)],D,3);ln([(71,48),(78,55)],D,3)
    ln([(30,94),(16,80),(14,67),(22,64),(29,74)],R,5)
   elif k==1:
    pl([(47,32),(30,24),(37,16),(76,17),(92,26),(79,42),(98,64),(105,92),(91,109),(63,113),(37,105),(23,90),(28,66)],W)
    ln([(38,42),(82,43),(90,34),(96,42),(87,49)],R,5)
    pl([(49,60),(77,58),(82,89),(55,93)],S,None);ln([(53,65),(74,65),(67,78),(59,85)],R,3)
   elif k==2:
    pl([(15,78),(76,72),(111,87),(109,107),(48,116),(15,102)],R)
    pl([(15,77),(76,69),(111,87),(47,97)],S)
    pl([(47,78),(43,55),(52,45),(48,28),(56,16),(74,20),(80,34),(73,47),(82,58),(78,76)],J)
    ln([(21,88),(45,101),(106,92)],W,3)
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
   if idx%3==0: leaf(70,43,tint,.94,1 if idx<6 else -1)
   elif idx%3==1:
    leaf(63,39,tint,.69,-1);leaf(85,47,tint,.63,1)
   else:
    ln([(65,69),(67,30),(84,17)],I,5);el((68,19,83,37),tint);el((80,15,97,31),tint);el((75,36,93,52),tint)
   for n in range(idx//3+1):el((38+10*n,88+(n%2)*5,44+10*n,96+(n%2)*5),tint,None)
  else:
   tint=[R,B,J,D,S,'#9e879b'][k]
   pl([(27,15),(100,18),(105,36),(94,51),(101,67),(96,84),(104,101),(87,109),(72,105),(62,114),(47,106),(32,111),(24,91),(30,78),(21,64),(27,49),(18,32)],W)
   ln([(32,31),(85,34)],S,3);ln([(36,89),(73,91)],S,3)
   if k in (0,2,5):leaf(65,58,tint,.9,k-2 if k==5 else 1)
   else:
    el((48,47,78,78),tint);ln([(59,49),(67,37),(75,44)],I,3)
    ln([(50,60),(75,67)],L if 'L' in globals() else W,3)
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
def main():
 for g,cols,rows in [('items',6,4),('controls',4,2),('meditate',8,4),('battle_fx',8,4)]:
  out=Image.new('RGBA',(cols*T,rows*T))
  for r in range(rows):
   for k in range(cols):out.paste(art(g,r,k),(k*T,r*T))
  out.save(ROOT/'assets/source'/f'{g}.png',optimize=True)
if __name__=='__main__': main()
