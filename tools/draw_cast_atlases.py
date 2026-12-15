"""Cast01 visual candidates. All poses recompose articulated, keyed silhouettes."""
from pathlib import Path
from PIL import Image,ImageDraw
from draw_effect_atlases import frame
import math,json
OUT=Path(__file__).resolve().parents[1]/'assets/source'
names=['Thỏ Mực','Quạ Bút','Rùa Rêu','Tiểu Dược Đồng','Trúc Khôi','Sơn Viên Vương']
skills=['Đạp Trúc','Mặc Vũ','Thạch Giáp','Hồi Diệp','Trúc Tiên','Băng Nham']
notes=[(640,64,112),(800,96,60),(960,64,64),(960,92,68),(800,92,68),(1440,64,112)]
I='#263a36'; W='#e6ddc4'; J='#9bb18a'; D='#567263'; P='#ccab77'; G='#71837d'; R='#aa5a4e'; H='#ba8b69'
# Independent keys: foot lead, centre lift, head tilt, forearm reach.
KEY=[
 [(1,0,0,1),(4,1,0,3),(8,4,-2,5),(11,2,1,0),(0,0,3,-5),(-10,1,1,-2),(-8,4,-3,1),(-4,2,-1,2)],
 [(0,0,0,1),(-3,-2,-3,-7),(-5,-4,-5,-12),(-3,-5,-5,-13),(12,5,2,18),(9,3,5,12),(4,1,2,6),(1,0,0,1)],
 [(0,1,-3,-4),(-3,3,-5,-5),(-5,2,-5,-7),(-3,0,-1,-2),(-8,-6,-7,-4),(-12,-14,-12,-7),(-8,-23,-15,-3),(0,-28,-19,0)],
 [(0,1,-4,-5),(2,3,-2,-2),(1,2,-1,1),(0,0,0,1),(1,2,1,3),(3,1,4,6),(-2,1,-2,-2),(0,0,0,1)]]
def pose(n,r,k):
 f,bob,tilt,reach=KEY[r][k]
 im=Image.new('RGBA',(128,128));d=ImageDraw.Draw(im)
 def poly(v,c,w=3):d.polygon(v,fill=c);d.line(v+[v[0]],I,w,joint='curve')
 def ell(v,c,w=3):d.ellipse(v,fill=c,outline=I,width=w)
 def l(v,c=I,w=3):d.line(v,c,w,joint='curve')
 if r==2 and k>=4:return fall_pose(n,k-4)
 if n==0: # squat ink rabbit, ragged brush tips
  y=86-bob;h=73-bob-tilt//2; x=57+f//4
  ell((33,y-5,71,y+22),D);ell((x-19,y-17,x+16,y+13),W)
  ell((41-f//2,101,60-f//2,111),D);ell((61+f//2,99-bob//2,83+f//2,111-bob//2),G)
  ell((22,y-7,38,y+7),W)
  e=(reach//2 if r==1 else tilt)
  poly([(x-12,h-4),(x-21+e,h-25),(x-17+e,h-38),(x-9+e,h-33),(x-5,h-7)],W)
  poly([(x+1,h-7),(x+6-e,h-40),(x+13-e,h-41),(x+15-e,h-32),(x+11,h-6)],W)
  poly([(x+6-e,h-39),(x+13-e,h-41),(x+15-e,h-33),(x+7-e,h-31)],I,1)
  ell((x-16,h-10,x+22,h+19),W)
  ell((x+10,h+1,x+13,h+5),I,1);l([(x+18,h+8),(x+24,h+9)],I,2)
 elif n==1: # beak, streaked wing and long brush-tail
  y=64-bob; x=62+f//4
  poly([(x-22,y+10),(x-40,y+21+tilt),(x-27,y+22),(x-43,y+30),(x-23,y+25),(x-15,y+17)],D)
  ell((x-24,y-13,x+13,y+18),G)
  wing=[-23,-28,-34,-14,2,13,4,-12][k] if r==0 else reach
  poly([(x-11,y-6),(x-36,y-12+wing),(x-32,y+4+wing//3),(x-20,y+7),(x-11,y+14),(x+1,y+9)],D)
  l([(x-9,y),(x-20,y-4),(x-30,y-9+wing//2)],W,2)
  ell((x-2,y-25,x+25,y-2),G);poly([(x+21,y-16),(x+37,y-11),(x+23,y-7)],P)
  ell((x+13,y-17,x+19,y-11),R,2)
 elif n==2: # moss turtle, travelling head and staggered feet
  y=86-bob//2;x=59+f//5
  ell((24+f//2,99,48+f//2,111),G);ell((65-f//2,97,89-f//2,111),G)
  ell((x+15,y-10,x+42+reach//2,y+13),J)
  poly([(x-30,y+2),(x-34,y-11),(x-17,y-31),(x+12,y-32),(x+30,y-14),(x+29,y+7),(x-21,y+9)],D)
  poly([(x-30,y-12),(x-17,y-27),(x+8,y-28),(x+26,y-13),(x+11,y-8),(x-8,y-9)],J,2)
  l([(x-13,y-28),(x-5,y-18),(x-9,y+6)],I,2);l([(x+11,y-29),(x+9,y-14),(x+17,y+6)],I,2)
  l([(x-11,y-31),(x-13+tilt,y-42),(x-8+tilt,y-49)],D,3)
  poly([(x-13+tilt,y-42),(x-23+tilt,y-47),(x-19+tilt,y-51),(x-9+tilt,y-46)],J,2)
  ell((x+30+reach//2,y-4,x+34+reach//2,y),I,1)
 elif n==3: # hand reaches out independently; high wicker basket and double buns
  x=60+f//5;y=67-bob
  poly([(x-23,y-15),(x-31,y-9),(x-28,y+21),(x-12,y+26),(x-11,y-14)],P)
  for z in (0,7,14):l([(x-28,y+z),(x-15,y+z-3)],I,1)
  ell((x-20-f//2,100,x-4-f//2,112),D);ell((x+2+f//2,99-bob//2,x+20+f//2,112-bob//2),D)
  poly([(x-12,y-7),(x+11,y-10),(x+26,y+24),(x+22,y+36),(x-21,y+36),(x-18,y+18)],D)
  l([(x-7,y-6),(x+6,y+7),(x+14,y-6)],W,3)
  poly([(x+8,y-5),(x+18,y-6),(x+20+reach,y+9-tilt),(x+14+reach,y+17-tilt),(x+8,y+10)],J)
  ell((x+17+reach,y+7-tilt,x+26+reach,y+16-tilt),H,2)
  xx=x+tilt//3
  ell((xx-15,y-34,xx+17,y-7),W)
  ell((xx-13,y-44,xx,y-30),I);ell((xx+3,y-47,xx+17,y-32),I)
  poly([(xx-15,y-23),(xx-12,y-39),(xx+11,y-39),(xx+17,y-27),(xx+6,y-31),(xx-2,y-25)],I)
  ell((xx+8,y-24,xx+11,y-21),I,1);l([(xx+9,y-15),(xx+13,y-15)],R,2)
 elif n==4: # tall three-jointed bamboo puppet, asymmetrical arm
  x=61+f//5;y=60-bob
  for j,sgn in enumerate((-1,1)):
   toe=x+sgn*15+sgn*f//2
   l([(x+sgn*8,y+24),(toe-3,96),(toe,107)],I,10)
   l([(x+sgn*8,y+24),(toe-3,96),(toe,107)],D,5)
   ell((toe-4,104,toe+13,112),D)
  poly([(x-13,y-12),(x+12,y-10),(x+14,y+21),(x+8,y+35),(x-10,y+31)],J)
  for j in (0,10,21):l([(x-11,y+j),(x+11,y+j+1)],I,2)
  l([(x+9,y-5),(x+23+reach//2,y+6),(x+28+reach,y+17-tilt)],I,10)
  l([(x+9,y-5),(x+23+reach//2,y+6),(x+28+reach,y+17-tilt)],D,5)
  l([(x-12,y-4),(x-22,y+14),(x-18,y+22)],I,7)
  ell((x+23+reach,y+12-tilt,x+34+reach,y+22-tilt),P,2)
  poly([(x-14,y-11),(x-12+tilt,y-38),(x+13+tilt,y-42),(x+15,y-15)],D)
  l([(x-8,y-28),(x+9,y-29)],W,3);l([(x-3,y-21),(x+12,y-20)],I,3)
 else: # ape boss, blocky shoulders, white brow and stone gorget
  x=59+f//5;y=62-bob
  ell((32-f//2,95,60-f//2,112),G);ell((66+f//2,95-bob//2,94+f//2,112-bob//2),G)
  poly([(x-27,y-9),(x-13,y-17),(x+20,y-17),(x+33,y-3),(x+25,y+32),(x-18,y+36)],D)
  pl=[(x+22,y-11),(x+35,y-11),(x+39+reach//2,y+20-abs(reach)),(x+30+reach//2,y+29-abs(reach)),(x+20,y+18)]
  poly(pl,G);ell((x+30+reach//2,y+18-abs(reach),x+47+reach//2,y+34-abs(reach)),D)
  poly([(x-25,y-12),(x-38,y-5),(x-39,y+27),(x-21,y+31),(x-13,y+11)],G)
  for j in range(4):ell((x-19+11*j,y+5-abs(j-2),x-9+11*j,y+16-abs(j-2)),P,2)
  xx=x+tilt//3
  ell((xx-18,y-39,xx+28,y+6),G)
  poly([(xx-12,y-29),(xx+22,y-26),(xx+20,y-19),(xx+8,y-18),(xx+3,y-22),(xx-10,y-21)],W,2)
  ell((xx+4,y-20,xx+8,y-15),I,1);ell((xx+17,y-19,xx+21,y-14),I,1)
  ell((xx+4,y-9,xx+25,y+5),P,2);l([(xx+9,y-2),(xx+19,y-2)],I,2)
 if r==3 and k<3:im.putalpha(im.getchannel('A').point(lambda a:a*[.45,.62,.83][k]))
 return im

def fall_pose(n,k):
 # Four separately articulated loss-of-balance, kneel, contact, and rest keys.
 im=Image.new('RGBA',(128,128));d=ImageDraw.Draw(im)
 def shape(a,c):
  d.polygon(a,fill=c)
  d.line(a+[a[0]],I,3,joint='curve')
 def ellipse(b,c,w=3):d.ellipse(b,fill=c,outline=I,width=w)
 def line(a,c=I,w=3):d.line(a,c,w,joint='curve')
 # head centre, torso endpoints, far limb elbow/foot, near limb elbow/foot.
 keys=[
 [(62,67),(49,86),(78,85),(45,94),(35,108),(70,94),(77,109)],
 [(70,78),(50,81),(71,97),(43,97),(31,108),(76,99),(92,110)],
 [(84,91),(45,92),(70,98),(40,96),(27,108),(77,103),(111,109)],
 [(94,99),(48,96),(65,101),(31,98),(20,108),(80,109),(113,109)]]
 (x,y),(bx,by),(ex,ey),el1,end1,el2,end2=keys[k]
 W0=[15,16,25,15,14,24][n]; H0=[13,11,10,14,13,17][n]
 col=[W,G,J,W,D,G][n]; body=[W,D,D,D,J,D][n]
 # Grounded contact stays at 109–113. Endpoints are individualized per species.
 if n in (3,4,5):
  line([(bx,by+3),el1,end1],I,12 if n==5 else 7)
  line([(bx,by+3),el1,end1],G,6 if n==5 else 3)
  line([(ex,ey+3),el2,end2],I,12 if n==5 else 8)
  line([(ex,ey+3),el2,end2],J,6 if n==5 else 4)
  ellipse((end1[0]-6,end1[1]-4,end1[0]+7,end1[1]+3),D,2)
  shape([(bx-11,by-9),(ex+13,ey-9),(ex+12,ey+9),(bx-12,by+12)],body)
  line([(bx-3,by-3),(bx+4,by+4),(ex+6,ey-5)],W,2)
 else:
  ellipse((bx-17,by-13,ex+17,min(110,ey+14)),body)
  ellipse((end1[0]-8,101,end1[0]+9,112),G,2)
  if n==0:
   ellipse((bx-22,by,bx-9,by+10),W,2)
  if n==1:
   tip=[(25,89),(22,93),(19,97),(16,103)][k]
   shape([(bx+6,by-6),tip,(tip[0]+11,tip[1]+10),(ex-6,ey+7),(ex+3,ey-2)],G)
   line([(bx+7,by),(tip[0]+5,tip[1]+5)],W,2)
  if n==2:
   line([(bx-5,by-9),(bx+3,by),(ex-6,ey-6)],J,3)
   line([(bx-2,by-10),(bx-6-k*4,by-21),(bx-3-k*4,by-26)],D,3)
 exr=min(x+W0,120)
 ellipse((x-W0,y-H0,exr,min(113,y+H0)),col)
 if n==0:
  ears=[[(49,59),(38,30),(43,26),(52,39),(55,61)],[(59,71),(43,48),(48,42),(58,48),(66,71)],[(68,88),(47,72),(50,65),(61,69),(76,87)],[(76,96),(49,85),(47,77),(58,78),(83,96)]]
  shape(ears[k],W)
  e=ears[k][2]
  ellipse((e[0]-3,e[1]-2,e[0]+6,e[1]+4),I,1)
 elif n==1:
  shape([(x+12,y-4),(min(121,x+27),y+2),(x+10,y+6)],P)
 elif n==3:
  ellipse((x-15,y-19,x-2,y-7),I,2);ellipse((x+2,y-20,x+15,y-8),I,2)
  shape([(bx-19,by-8),(bx-7,by-13),(bx+1,by+5),(bx-17,by+10)],P)
  line([(bx-17,by),(bx-7,by-4)],D,2)
 elif n==4:
  line([(x-9,y-7),(x+10,y-10)],W,3)
  line([(x-9,y+1),(x+10,y-2)],I,2)
 elif n==5:
  line([(x-13,y-5),(x+16,y-6)],W,4)
  for j in range(3):ellipse((bx-5+j*8,by+5,bx+2+j*8,by+12),P,2)
 expt=min(114,x+6)
 if k<3:ellipse((expt,y-1,expt+4,y+3),R if n==1 else I,1)
 else:line([(expt-2,y),(expt+3,y+2)],I,2)
 return im

def cast_fx(i,k):
 im=Image.new('RGBA',(128,128));d=ImageDraw.Draw(im)
 alpha=[88,124,162,211,255,201,150,88][k]
 dark=(35,56,47,alpha);leaf=(119,170,111,alpha);light=(233,224,170,alpha);rust=(162,91,69,alpha)
 def wave(p,c,w=3):d.line(p,fill=c,width=w,joint='curve')
 def poly(p,c):d.polygon(p,fill=c);wave(p+[p[0]],dark,2)
 def ellipse(bb,c,w=2):d.ellipse(bb,outline=c,width=w)
 def arc(bb,l,h,c,w=2):d.arc(bb,l,h,c,w)
 if i==0: # landing sends two real bamboo leaves away from contact
  r=7+3*k
  arc((64-r,91-r*.30,64+r,91+r*.30),21,336,dark,2)
  for j in (-1,1):
   x=64+j*(4+4*k); y=90-(k-2 if k<4 else 8-k)*5
   poly([(x-2*j,y+6),(x+6*j,y-7),(x+15*j,y-10),(x+10*j,y+2)],leaf)
   wave([(x-3*j,y+6),(x+12*j,y-8)],light,1)
 elif i==1: # feather flies from beak, impact is not visible until arrival
  x=22+12*k;y=65-2*k
  if k<6:
   poly([(x-14,y+7),(x-6,y-3),(x+11,y-8),(x+18,y-5),(x+5,y+3)],dark)
   wave([(x-15,y+9),(x+14,y-6)],light,1)
  else:
   for j in (-1,0,1):
    z=102+j*(5+3*(k-6));h=58+abs(j)*9+4*(k-6)
    poly([(z,h-6),(z-3,h+2),(z,h+7),(z+4,h+2)],dark)
 elif i==2: # distinct stone plates close around shell
  r=[29,25,21,17,12,13,15,18][k]
  for j,a in enumerate((205,270,335)):
   t=math.radians(a)
   x=64+math.cos(t)*r;y=77+math.sin(t)*r*1.08
   poly([(x-12,y-3),(x-6,y-11),(x+9,y-9),(x+13,y+5),(x+4,y+10),(x-10,y+6)],leaf if j==1 else light)
   wave([(x-5,y-7),(x-1,y-2),(x+5,y-3)],dark,1)
 elif i==3: # leaf delivery opens as ring at the recipient
  x=36+8*k;y=62-int(math.sin(k*.54)*17)
  if k<5:poly([(x-12,y+4),(x-4,y-9),(x+7,y-8),(x+13,y-2),(x+5,y+4)],leaf)
  else:
   r=9+(k-5)*6;ellipse((x-r,y-r*.6,x+r,y+r*.6),leaf,3)
   for j in range(4):
    a=j*math.pi/2+k*.14
    u=x+r*math.cos(a);v=y+r*.55*math.sin(a)
    poly([(u-4,v+3),(u,v-4),(u+5,v-2),(u+1,v+4)],light)
 elif i==4: # segmented bamboo lash follows a sweep
  t0=210+k*12
  for j in range(5):
   aa=math.radians(t0+11*j);bb=math.radians(t0+11*j+9)
   r=27+k*3
   x,y=55+r*math.cos(aa),79+r*.7*math.sin(aa)
   u,v=55+r*math.cos(bb),79+r*.7*math.sin(bb)
   wave([(x,y),(u,v)],dark,7);wave([(x,y-1),(u,v-1)],leaf,3)
  arc((19,45,105,103),t0-10,t0+58,light,1)
 else: # two fists converge on ground, then three fan-shaped fault lines
  if k<4:
   for j in (-1,1):
    x=64+j*(24-k*4);y=40+k*14
    poly([(x-7,y-8),(x+5,y-10),(x+9,y-3),(x+5,y+6),(x-7,y+5)],light)
  else:
   for j in (-1,0,1):
    r=8+6*(k-4);cx=64+j*r
    wave([(64+j*3,86),(64+j*(5+r//3),91),(cx-2,96),(cx,99+r//3)],rust,4)
    wave([(64+j*3,85),(64+j*(5+r//3),90),(cx-2,95),(cx,98+r//3)],light,1)
   arc((34-k,79,94+k,108),14,167,dark,2)
 return im

def main():
 for bs in range(2):
  im=Image.new('RGBA',(1024,1536))
  for i in range(3):
   for row in range(4):
    for k in range(8):im.paste(pose(bs*3+i,row,k),(k*128,(i*4+row)*128))
  im.save(OUT/f'cast01_{"ab"[bs]}.png',optimize=True)
 im=Image.new('RGBA',(1024,768))
 for i in range(6):
  for k in range(8):im.paste(cast_fx(i,k),(k*128,i*128))
 im.save(OUT/'cast01_fx.png',optimize=True)
 meta=[{'id':f'C{i+1:02}','name':names[i],'skillId':f'K{i+1:02}','skill':skills[i],'durationMs':p[0],'releaseMs':p[0]//2,'emitter':list(p[1:]),'pivot':[64,64 if i==1 else 112],'sheet':f'cast01_{"ab"[i//3]}','moveRow':4*(i%3),'attackRow':4*(i%3)+1,'hurtRow':4*(i%3)+2,'specialRow':4*(i%3)+3,'fxRow':i} for i,p in enumerate(notes)]
 (OUT/'cast01_manifest.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':main()
