"""Four existing-skill visual proofs, no gameplay or atlas replacement."""
from pathlib import Path
from PIL import Image, ImageDraw
import math, json
from draw_kiem_thuan import cell as sword
S=3; T=128
root=Path(__file__).resolve().parents[1]
names=[(1,'Kiếm Thuẫn'),(9,'Hỏa Điểu'),(17,'Hộ Chủ'),(23,'Cải Tử Hoàn Sinh')]
def fx(which,k):
 if which==1:return sword(k)
 im=Image.new('RGBA',(T*S,T*S)); d=ImageDraw.Draw(im)
 power=[.46,.68,.87,1,.97,.8,.58,.35][k]
 ink=(29,49,43); jade=(136,188,133); dark=(49,100,77); cream=(235,236,186); cinn=(173,70,55); paper=(246,218,171)
 def c(a):return (*a,round(255*power))
 def p(coords,color): d.polygon([(round(x*S),round(y*S)) for x,y in coords],fill=c(color))
 def l(coords,color,w):d.line([(round(x*S),round(y*S)) for x,y in coords],fill=c(color),width=max(1,round(w*S)),joint='curve')
 def a(x,y,rx,ry,start,end,col,w):
  l([(x+rx*math.cos(math.radians(start+(end-start)*j/40)),y+ry*math.sin(math.radians(start+(end-start)*j/40))) for j in range(41)],col,w)
 def leaf(x,y,ang,z=1,col=jade):
  a0=math.radians(ang)
  def shape(seq):
   return [(x+z*(m*math.cos(a0)-n*math.sin(a0)),y+z*(m*math.sin(a0)+n*math.cos(a0))) for m,n in seq]
  p(shape([(-8,0),(-3,-5),(4,-5),(10,0),(4,4),(-4,3)]),ink)
  p(shape([(-6,0),(-2,-3),(4,-3),(8,0),(3,3),(-3,2)]),col)
  l(shape([(-7,1),(6,-1)]),cream,.8)
 if which==9:
  # Individually keyed wing silhouette, not a scaled standing picture.
  up=[-7,-19,-30,-17,2,13,0,-12][k]
  x=[49,52,56,64,69,73,77,80][k]
  outline=[(x+29,62),(x+20,58),(x+13,59),(x+2,56),(x-10,61),
    (x-25,48+up),(x-17,61+up*.5),(x-32,66),(x-20,73),(x-38,86),
    (x-11,77),(x-18,88+up*.3),(x-1,80+up*.6),(x+7,68),(x+17,67)]
  p(outline,ink)
  p([(x+25,62),(x+17,60),(x+11,63),(x+2,59),(x-9,64),(x-20,53+up),(x-11,65+up*.34),(x-27,67),(x-16,73),(x-32,83),(x-9,74),(x-15,83+up*.35),(x-1,77+up*.48),(x+8,66),(x+16,65)],cinn)
  p([(x+20,62),(x+10,63),(x+1,62),(x-12,69),(x-2,69),(x-20,77),(x+2,72),(x+10,65)],paper)
  l([(x-7,64),(x-20,54+up),(x-18,60+up)],cream,1.9)
  for j in range(3+k//2):leaf(max(11,x-37-j*5),79-2*j+(3*j+k*2)%8,10+j*16,.28,cinn if j%2 else paper)
 elif which==17:
  # Two anchors with a tether and a shield that closes on the receiver.
  for j,x in enumerate((31,92)):
   rr=12+k//2+j
   a(x,70,rr,rr+7,125-k*7,373+k*7,ink,3.1)
   a(x,70,rr-1,rr+6,130-k*7,368+k*7,jade,1.9)
   leaf(x,70,[-45,0,45,90,135,180,225,270][k],.58+j*.1)
  path=[(34+j,70+math.sin(j*.095+k*.7)*5) for j in range(0,57,2)]
  l(path[:min(len(path),8+6*k)],ink,3.4);l(path[:min(len(path),8+6*k)],cream,1.4)
  if k>=3:
   a(92,70,18,25,228-k*12,390+k*10,dark,3.2)
   a(92,70,17,24,239-k*12,379+k*10,jade,1.7)
   leaf(87+(k-3)*2,46-(k-3)*2,90,.45)
 else:
  # Low seal transitions to a pillar, then leaves return toward the centre.
  y=93; spread=[12,20,29,37,36,31,28,21][k]
  a(64,y,spread,9,12+k*3,341+k*2,ink,3.7)
  a(64,y-1,spread-2,7,13+k*3,336+k*3,jade,1.7)
  lift=[5,12,32,57,62,45,35,18][k]
  for j,v in enumerate((-.6,-.24,.25,.62)):
   x=64+v*spread
   p([(x-2,y-5),(x+v*9,y-lift+j*3),(x+3,y-lift*.60),(x+1,y-7)],cream if j%2 else jade)
   leaf(x+v*9,y-lift+j*4-2,-65+27*j+k*11,.38+j*.08)
  if 2<=k<=6:
   p([(64,y-lift-10),(70,y-lift+1),(64,y-lift+12),(58,y-lift+1)],ink)
   p([(64,y-lift-6),(68,y-lift+1),(64,y-lift+9),(60,y-lift+1)],cream)
 return im.resize((T,T),Image.Resampling.LANCZOS)
def main():
 atlas=Image.new('RGBA',(T*8,T*4))
 for r,(sid,_) in enumerate(names):
  for k in range(8):atlas.paste(fx(sid,k),(k*T,r*T))
 out=root/'assets/source'
 atlas.save(out/'skill_proofs.png',optimize=True)
 man={'sheet':'skill_proofs.png','cols':8,'rows':4,'size':128,'clips':[{'id':sid,'name':label,'row':i,'fps':16,'frames':list(range(8)),'loop':False,'anchor':[64,64]} for i,(sid,label) in enumerate(names)]}
 (out/'skill_proofs.json').write_text(json.dumps(man,ensure_ascii=False,indent=2)+'\n')
 demo=[]
 for k in range(8):
  b=Image.new('RGBA',(4*T,128),'#233b33')
  for j in range(4):b.alpha_composite(atlas.crop((k*T,j*T,(k+1)*T,(j+1)*T)),(j*T,0))
  demo.append(b.convert('RGB'))
 demo[0].save(root/'xem-4-chiêu.gif',save_all=True,append_images=demo[1:],duration=[70]*7+[120],loop=0)
if __name__=='__main__':main()
