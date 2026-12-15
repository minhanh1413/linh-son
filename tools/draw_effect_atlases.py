"""New FX atlas sheets. Each row is individually choreographed, no runtime deps."""
from pathlib import Path
from PIL import Image,ImageDraw
import math,json
T=128; SS=3
ROOT=Path(__file__).resolve().parents[1]
I=(30,50,43); J=(122,176,130); L=(224,232,185); R=(169,72,59); P=(244,224,178); D=(71,114,85)
GROUPS={
'fx_sword':['Kiếm lao','Phân quang','Trúc vũ','Tàng phong'],
'fx_paper':['Lôi phù','Định thân phù','Liên hỏa','Phong phù'],
'fx_puppet':['Kết giáp','Dẫn tuyến','Linh hạch','Thế thân'],
'fx_body':['Hộ thể','Tẩy tủy','Liên tâm','Địa chấn quyền'],
'world_fx':['pickup','sow','dew','ripe','brew','pillReady','forge','openHome'],
'ui_fx':['glint','learn','equip','salvage']}
def frame(group,row,k):
 im=Image.new('RGBA',(T*SS,T*SS));d=ImageDraw.Draw(im)
 q=k/7
 fade=[135,178,220,255,237,201,147,84][k]
 def col(c):return (*c,fade)
 def line(x,c=I,w=2):d.line([(round(a*SS),round(b*SS)) for a,b in x],fill=col(c),width=max(1,round(w*SS)),joint='curve')
 def poly(x,c):d.polygon([(round(a*SS),round(b*SS)) for a,b in x],fill=col(c))
 def arc(x,y,w,h,a,b,c,wid=2):
  th=[math.radians(a+(b-a)*i/25) for i in range(26)]
  line([(x+w*math.cos(t),y+h*math.sin(t)) for t in th],c,wid)
 def tile(x,y,r,c=J,theta=0):
  th=math.radians(theta)
  def vec(a,b):return (x+a*math.cos(th)-b*math.sin(th),y+a*math.sin(th)+b*math.cos(th))
  poly([vec(0,-r),vec(r*.7,0),vec(0,r),vec(-r*.7,0)],I)
  poly([vec(0,-r*.76),vec(r*.49,0),vec(0,r*.7),vec(-r*.49,0)],c)
  line([vec(0,-r*.68),vec(-r*.38,0)],L,.9)
 def petals(x,y,n,r,c=J):
  for j in range(n):
   th=j*math.tau/n+k*.12
   tile(x+r*math.cos(th),y+r*.62*math.sin(th),max(2,6-k*.37),c,math.degrees(th))
 def sword(x,y,deg,s=1):
  th=math.radians(deg)
  def v(coords):return [(x+s*(a*math.cos(th)-b*math.sin(th)),y+s*(a*math.sin(th)+b*math.cos(th))) for a,b in coords]
  poly(v([(-22,-2.5),(-13,-2.5),(-13,-7),(-9,-7),(-6,-4.5),(17,-4.5),(28,0),(17,4.5),(-6,4.5),(-9,7),(-13,7),(-13,2.5),(-22,2.5)]),I)
  poly(v([(-9,-2.5),(17,-3),(24,0),(16,2.5),(-9,2.5)]),J)
  line(v([(-7,-.5),(19,-.65)]),L,1.2)
  for t in (2,9,16):line(v([(t,-2.5),(t,2.5)]),D,.85)
 def leaf(x,y,a,s=1,c=J):
  t=math.radians(a)
  def v(xs): return [(x+s*(u*math.cos(t)-v*math.sin(t)),y+s*(u*math.sin(t)+v*math.cos(t))) for u,v in xs]
  poly(v([(-12,2),(-8,-5),(0,-7),(10,-6),(14,-1),(5,6),(-3,6)]),I)
  poly(v([(-9,1),(-5,-3),(2,-5),(12,-1),(5,4),(-3,4)]),c)
  line(v([(-11,3),(10,-1)]),L,1)
 def seal(x,y,s=1,turn=0):
  def v(a,b):return (x+s*(a*math.cos(turn)-b*math.sin(turn)),y+s*(a*math.sin(turn)+b*math.cos(turn)))
  poly([v(-12,-18),v(9,-21),v(13,-14),v(11,19),v(-11,21)],I)
  poly([v(-10,-16),v(8,-18),v(10,-12),v(9,17),v(-9,19)],P)
  line([v(-4,-11),v(5,-11),v(4,-4),v(-4,1),v(5,5),v(-3,13),v(4,12)],R,2.2)
 def flame(x,y,h,a=0):
  sgn=-1 if a<0 else 1
  poly([(x-10,y),(x-8,y-h*.45),(x-2,y-h*.76),(x+sgn*8,y-h),(x+4,y-h*.53),(x+12,y-h*.28),(x+11,y),(x+4,y+4)],I)
  poly([(x-7,y),(x-4,y-h*.5),(x+sgn*6,y-h*.83),(x+4,y-h*.43),(x+9,y-h*.22),(x+8,y+1)],R)
  poly([(x-3,y),(x+1,y-h*.47),(x+5,y-h*.22),(x+6,y+1)],P)
 if group=='fx_sword':
  if row==0:
   r=[35,28,21,15,21,27,37,44][k]
   for j,deg in enumerate((45,135,225,315)):
    th=math.radians(deg);sword(64+r*math.cos(th),64+r*math.sin(th),deg+180,.50)
   if k>=3:a0=26+k*2;arc(64,64,a0,a0*.8,k*12,300+k*12,J,2)
  elif row==1:
   for j in range(1 if k<2 else 3):sword(43+k*4,70+(j-1)*[0,0,4,9,12,15,19,21][k],[-26,0,26][j]+k*3,.77-j*.09)
   if k>=2:line([(22,77),(43,70),(50+k*4,68)],J,2)
  elif row==2:
   for j in range(3):
    x=42+j*21
    if k<5:
     arc(x,92,7+k//2,4,12+k*9,315,J if k<3 else P,1.6)
     line([(x,75),(x,85),(x-3,82),(x,85),(x+3,82)],D,1.2)
    if k>=2:sword(x,29+(k-2)*14-j*4,90,.63)
   if k>=4:petals(64,91,6,8+(k-4)*5)
  else:
   sword(46+k*5,78,-17+k*10,.72)
   if k>=2:
    arc(60,69,34+k*2,17+k,30+k*11,200+k*9,I,5.1)
    arc(60,69,32+k*2,15+k,41+k*11,188+k*9,J,2.1)
 elif group=='fx_paper':
  if row==0:
   seal(59,29+k*2,.75,.18*k)
   if k>=2:
    z=[(70,26),(59,48),(73,52),(55,74),(66,78),(55,80+k*4)]
    line(z,I,6);line(z,R,3);line(z[:4],P,1.3)
   if k>=4:petals(60,94,5,8+k)
  elif row==1:
   for j in (-1,1):seal(64+j*(6+k*3),60+k*.9,.72,j*(.21+k*.025))
   if k>=3:
    r=[0,0,0,22,18,14,12,10][k]
    pts=[(64-r,104-r*.50),(64+r,104-r*.50),(64+r,104+r*.29),(64-r,104+r*.29),(64-r,104-r*.50)]
    line(pts,I,4);line(pts,R,2)
  elif row==2:
   for j in range(1+min(2,k//2)):flame(32+22*j+k*3,81-j*5,14+3*(k+j)%19,(-1)**j)
   if k>1:arc(58,68,26+k*2,16,180,319,R,1.9)
  else:
   seal(65,45-k,1-k*.06,.35*k)
   for j in range(3):
    x=64+(j-1)*15;arc(x,72+j*5,22+k*2,12+j*2,95+j*36+k*16,279+j*36+k*16,D,2.5-j*.3)
    leaf(x+k*2-7,76-j*8,-20+j*80+k*23,.45)
 elif group=='fx_puppet':
  if row==0:
   for j,sgn in enumerate((-1,1)):
    x=64+sgn*(32-k*3);y=46+j*10+k
    poly([(x-10,y+10),(x-7,y-7),(x+1,y-13),(x+10,y-5),(x+9,y+12)],I)
    poly([(x-7,y+7),(x-5,y-5),(x+1,y-9),(x+7,y-4),(x+6,y+8)],J)
    line([(x-4,y-4),(x+3,y-6),(x+4,y+5)],L,1.7)
   if k>=3:arc(64,63,19+k,19+k,205,338,L,2)
  elif row==1:
   for j in range(3):arc(34,64,7+j*2,8+j*3,20+k*19,350+k*44,D,2)
   end=42+k*8;sam=[(x,68+math.sin(x*.13+k*.78)*(6-q*4)) for x in range(36,end+1,2)]
   line(sam,I,3);line(sam,L,1.2);tile(end,68,5)
  elif row==2:
   tile(64,64,[10,11,13,16,13,9,7,5][k],J,k*10)
   if k>=2:arc(64,64,9+k*5,8+k*4,k*12,315+k*12,D,3)
   if k>=3:petals(64,64,3,20+3*k)
  else:
   for j,x in enumerate((36,92)):
    arc(x,92,13,5,12+k*8,338+k*8,D,2)
    to=92 if j==0 else 36
    u=[0,0,.12,.31,.69,.88,1,1][k]
    z=x+(to-x)*u
    seq=(46,59,75) if j==0 else (59,70,81)
    for y in seq:tile(z,y+(k%3)*2,7+(y%3),J if j==0 else P,18*j+k*9)
    if k in (2,3,4,5):arc(64,57+j*18,29,12,10 if j else 190,165 if j else 344,J if j==0 else P,2.1)
 elif group=='fx_body':
  if row==0:
   arc(64,78,15+k*4,17+k*4,168+k*8,360+k*2,I,5)
   arc(64,78,14+k*4,16+k*4,171+k*8,352+k*2,J,2.6)
   if k>3:petals(64,75,5,14+k*3)
  elif row==1:
   y=100-k*10
   arc(64,y,20+k*2,7+k%3,10,355,I,4)
   arc(64,y-2,19+k*2,6,20,349,L,2.1)
   for j in range(4):tile(43+j*13,y+9+(j+k)%7,3+j%2,D,17*k)
  elif row==2:
   for j in (-1,1):
    x=64+j*(12+k*3);tile(x,63,9-q*4, J,j*k*12)
    arc(x,65,10+k,8+k,20+k*17,267+k*17,L,1.8)
   spread=12+k*3
   wave=[(64-spread+j,64+math.sin(j*.22-k*.9)*min(j,2*spread-j,6)) for j in range(2*spread+1)]
   line(wave,I,3.4);line(wave,L,1.2)
   for xx in (64-spread,64+spread):
    arc(xx,64,8+k//2,8+k//2,20+k*7,343+k*7,J,1.6)
  else:
   if k<3:petals(64,78-k*8,5,12+k*4,R)
   else:
    for j in (-1,0,1):
     end=9+(k-2)*5
     z=[(64,76),(64+j*8,81),(62+j*end*.7,85),(64+j*end,91)]
     line(z,I,4);line(z,R,1.9)
    arc(64,83,9+k*4,6+k,14,174,R,2)
 elif group=='world_fx':
  if row==0:
   arc(64,88,29-k*3,10-k*.65,5,352,D,2.7);leaf(61-k*4,81-k*4,-70-k*7,.5);leaf(64+k*4,81-k*3,-48+k*9,.61);petals(64,77,3,5+k*3)
  elif row==1:
   arc(64,90,17+k,8,12,340,D,2.5);line([(53,89),(60,86),(64,90),(76,87)],I,2)
   if k<4:tile(63,56+k*9,6,P,k*8)
   else:line([(64,90),(64,81-k)],D,2);leaf(67,80-k,k*7,.35+k*.045)
  elif row==2:
   if k<=3:
    y=36+k*15;poly([(64,y-11),(70,y),(69,y+5),(64,y+9),(59,y+4),(58,y)],I);poly([(64,y-7),(68,y+2),(65,y+6),(61,y+3)],J)
   else:arc(64,91,7+(k-3)*6,3+(k-3)*2,20,352,D,2)
   leaf(64,91,12,.6)
  elif row==3:
   leaf(60,72,-42,.65+k*.04);leaf(68,66,218,.58);petals(64,63-k*3,4,10+k*2,P)
  elif row==4:
   for j in range(3):
    u=(k+j*2)%8;y=90-u*6
    arc(59+j*7+math.sin(u)*7,y,8+u*.7,4+u*.6,123+u*9,339+u*9,D,2.2-j*.25)
  elif row==5:
   arc(64,83,22,10,1,179,I,3)
   y=83-min(k,5)*4;arc(64,y,22,7,181,359,D,3)
   if k>1:tile(64,83-k*8,5.2,J,k*10);arc(64,84,9+k*3,3+k,0,352,J,2)
  elif row==6:
   x=63+k*3;y=37+min(k,2)*14
   line([(x-17,y+21),(x+8,y-8)],I,5);poly([(x-1,y-15),(x+15,y-9),(x+12,y+1),(x-6,y-5)],D)
   if k>=2:petals(69,77,6,6+(k-2)*5,P)
  else:
   for j in range(2):arc(64,86-j*12-k*2,18+k*4,8+j*2,15+j*38+k*18,263+j*38+k*18,D,2.6)
   if k>1:tile(64,77-k*4,5+k*.65,J)
 else:
  if row==0:
   x=41+k*6;line([(x-5,82),(x+2,64),(x+5,48)],L,2);tile(x+4,62,[3,4,5,9,6,4,3,2][k],P)
  elif row==1:
   seal(62,69,.81, .64-k*.15);line([(64,79),(68+k*2,71),(60+k*3,61)],D,2)
   if k>=3:tile(74,79,4+k*.5,R)
  elif row==2:
   r=29-k*2
   for i in (-1,1):
    x=64+i*r;y=64+i*r
    line([(x-i*17,y),(x,y),(x,y-i*21)],I,4);line([(x-i*15,y),(x,y),(x,y-i*20)],J,2)
   if k>2:tile(65,64,2+k*1.15,J,k*8)
  else:
   for j in range(4):tile(64+(j-1.5)*(15-k*1.5),66+math.sin(j+k)*10,4+k*.3,D,21+j*30+k*8)
   if k>=4:tile(64,69,10+q*2,P,k*9)
 return im.resize((T,T),Image.Resampling.LANCZOS)
def main():
 out=ROOT/'assets/source'
 for name,clips in GROUPS.items():
  atlas=Image.new('RGBA',(T*8,T*len(clips)))
  for r in range(len(clips)):
   for k in range(8):atlas.paste(frame(name,r,k),(k*T,r*T))
  atlas.save(out/(name+'.png'),optimize=True)
 (out/'fx_manifest.json').write_text(json.dumps({
  g:{'cols':8,'rows':len(n),'tile':128,'anchor':[64,64],
  'clips':[{'id':s,'row':i,'fps':({'ripe':10,'brew':8,'forge':20,'openHome':10,'equip':20}.get(s,16)),'loop':s=='brew'} for i,s in enumerate(n)]} for g,n in GROUPS.items()},ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':main()
