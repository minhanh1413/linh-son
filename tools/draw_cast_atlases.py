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
 fall=max(0,4-k)*0 if r!=2 else max(0,k-3)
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
 if fall:
  # Spin about a grounded contact zone, not individual-frame trimming.
  z=im.rotate(fall*19,resample=Image.Resampling.BICUBIC,center=(64,83))
  b=z.getchannel('A').getbbox(); shift=112-b[3]
  im=Image.new('RGBA',(128,128));im.paste(z,(0,shift))
  # Explicit shrinking ink fleck stays above fixed floor.
  ImageDraw.Draw(im).line([(16+fall*4,111),(23+fall*4,111)],D,2)
 # Padding is by fixed tile, never a per-frame resize. Mask extreme spin overshoot.
 cropped=im.crop((4,4,124,124)); result=Image.new('RGBA',(128,128));result.paste(cropped,(4,4))
 if r==3 and k<3:result.putalpha(result.getchannel('A').point(lambda a:a*[.45,.62,.83][k]))
 return result
def main():
 for bs in range(2):
  im=Image.new('RGBA',(1024,1536))
  for i in range(3):
   for row in range(4):
    for k in range(8):im.paste(pose(bs*3+i,row,k),(k*128,(i*4+row)*128))
  im.save(OUT/f'cast01_{"ab"[bs]}.png',optimize=True)
 im=Image.new('RGBA',(1024,768))
 refs=[('fx_sword',2),('fx_paper',0),('fx_puppet',0),('world_fx',3),('fx_puppet',1),('fx_body',3)]
 for i,(g,r) in enumerate(refs):
  for k in range(8):im.paste(frame(g,r,k),(k*128,i*128))
 im.save(OUT/'cast01_fx.png',optimize=True)
 meta=[{'id':f'C{i+1:02}','name':names[i],'skillId':f'K{i+1:02}','skill':skills[i],'durationMs':p[0],'releaseMs':p[0]//2,'emitter':list(p[1:]),'pivot':[64,64 if i==1 else 112],'sheet':f'cast01_{"ab"[i//3]}','moveRow':4*(i%3),'attackRow':4*(i%3)+1,'hurtRow':4*(i%3)+2,'specialRow':4*(i%3)+3,'fxRow':i} for i,p in enumerate(notes)]
 (OUT/'cast01_manifest.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':main()
