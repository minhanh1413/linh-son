"""Compose visual-only previews from existing V5 frame sequences and proof FX."""
from pathlib import Path
from PIL import Image,ImageDraw
from functools import lru_cache
import math,sys,json
from draw_approval_fx import fx
NAMES=['Kiếm ý','Kiếm thuẫn','Truy phong','Đại kiếm thuật','Hồi phong','Vạn kiếm quy tông',
'Hỏa phù','Dẫn hỏa','Liên phù','Hỏa điểu','Bạo viêm','Niết bàn','Thiết giáp','Tự sửa chữa',
'Cường kích','Bạo liệt','Tái tạo','Hộ chủ','Cường thân','Hồi xuân','Phản chấn','Hấp tinh','Kim cang','Cải tử hoàn sinh']
ROOT=Path(__file__).resolve().parents[1]
T=128
def main(art):
 @lru_cache(None)
 def sheet(n):return Image.open(art/f'{n}.png').convert('RGBA')
 def cell(n,r,c):
  return sheet(n).crop((c*T,r*T,(c+1)*T,(r+1)*T))
 def preview(i,k):
  im=Image.new('RGBA',(128,128)); d=ImageDraw.Draw(im)
  def put(n,r,c,x,y,s=64,w=255):
   sp=cell(n,r,c).resize((s,s),Image.Resampling.LANCZOS)
   if w<255:sp.putalpha(sp.getchannel('A').point(lambda a:a*w//255))
   bb=sp.getchannel("A").getbbox()
   if bb:
    sx=min(124-bb[2],max(4-bb[0],round(x-s/2)))
    sy=min(124-bb[3],max(4-bb[1],round(y-s/2)))
    im.alpha_composite(sp,(sx,sy))
  def overlay(f,size,x=64,y=64):
   sp=f.resize((size,size),Image.Resampling.LANCZOS); bb=sp.getchannel('A').getbbox()
   if bb:
    x=min(124-bb[2],max(4-bb[0],x-size//2));y=min(124-bb[3],max(4-bb[1],y-size//2))
    im.alpha_composite(sp,(x,y))
  def bar(x,y,width,value):
   d.rounded_rectangle((x,y,x+width,y+5),radius=2,fill='#2f4a41')
   d.rounded_rectangle((x+1,y+1,x+max(2,round(width*value)),y+4),radius=1,fill='#b4c89b')
  h,dad,ally=32,91,86
  cf=k*2; a=min(k,5); b=k
  caster=2 if i<6 else 4 if i<12 else 5 if i<18 else 0
  if i==23 and k<6:caster=7
  if i in (12,13,14,15,16,17):put('hero',5,cf,h,73,53,215)
  elif i==23:put('hero',caster,[6,12,15,15,15,15,0,2][k],h,75,62)
  else:put('hero',caster,cf,h,75,62)
  if i in (12,13,14,15,16,17):
   rr=1 if i==14 else 2 if (i==15 and k>=3) or(i==16 and k<3) else 0
   put('dolls',rr,a,ally,76,60)
  elif i not in (1,9,18,19,22,23):
   put('spirits',2 if (i in (11,21) and k>=3) else 0,a,dad,76,56,220)
  if i==0:
   put('jade',0,a,56+k*3,58,56)
   if k>=2:put('magic',4,a,83,72,78)
  elif i in (1,9,17,23):
   if i==1:
    overlay(fx(i,k),105,58,68)
   elif i==9:
    for j,x in enumerate((71,99)):
     impact=3+j*2
     put('spirits',2 if k==impact else 0,1 if k==impact else a,x+(3 if k==impact else 0),78,46,230)
     if k==impact:put('magic',2,1,x,74,39,220)
    overlay(fx(i,k),78,49+[0,3,9,14,21,31,36,39][k],70)
   elif i==17:
    overlay(fx(i,k),104,63,74)
    if k in (3,4,5):put('seals',7,k,ally,66,59,215)
   else:
    overlay(fx(i,k),92,33,72)
    bar(19,107,28,.60 if k>=6 else 0)
    if k>=6:d.text((51,102),'60%',fill='#26372f')
  elif i==2:
   for j in range(2,-1,-1):put('jade',0,a,47+k*7-j*11,62+j*2,48,255-68*j)
  elif i in (3,5):
   n=4 if i==3 else 5
   if i==5 or k<=2:
    for j in range(n):
     x=64+(j-(n-1)/2)*(10+k if i==5 else max(3,14-k*5))
     put('jade',0,a,x,44+j%2*9,36,225)
   if k>=3:put('jade' if i==3 else 'magic',1 if i==3 else 4,a,86,72,76)
   if i==3 and k>=5:put('jade',2,a,89,85,65)
  elif i==4:
   put('jade',0,a,[45,60,79,93,90,77,62,47][k],62,50)
   if k in (5,6):put('magic',4,a,70,69,65)
  elif i==6:
   put('magic' if k<3 or k>=6 else 'jade',1 if k<3 else 2 if k>=6 else 4,a,50+k*7,59,53)
  elif i in (7,10,11):
   if i==10 or k>=4:put('magic',3,a,91,79,73,206)
   if i!=11 and (k>=4 or i==7):put('magic',2,a,90,66,74)
  elif i==8:
   for j in range(min(3,1+k//2)):put('magic',1,max(0,a-j),48+k*7-j*11,59+j*4,42)
  elif i==12:
   put('ui_skills',2,0,84,53,24);bar(68,106,23+k*2,.9)
  elif i in (13,19):
   x=ally if i==13 else h
   put('seals',5,b,x,72,66)
   bar(x-13,105,26,[.36,.36,.42,.52,.62,.69,.78,.78][k])
  elif i==14 and k>=3:put('jade',2,a,102,77,46)
  elif i==15 and k>=3:put('magic',2,a,ally,80,75)
  elif i==16 and 1<=k<=5:put('magic',5,a,ally,80,72)
  elif i==18:bar(14,106,30+k*4,1)
  elif i==20:
   if k<4:put('seals',7,b,h,75,68)
   else:put('jade',2,a,94,75,69)
  elif i==21:
   put('seals',6,b,93-k*9,74,30)
   if k>=5:put('seals',5,b,h,73,62)
  elif i==22:
   bar(15,106,32,.30)
   if k>=2:put('seals',3,b,h,74,67)
  return im
 clips=[]
 for g in range(4):
  atlas=Image.new('RGBA',(T*8,T*6))
  for row in range(6):
   i=6*g+row
   for k in range(8):atlas.paste(preview(i,k),(k*T,row*T))
   clips.append({'id':i,'label':NAMES[i],'sheet':f'preview_{g+1:02}','row':row,'ms':2800 if i==11 else 1600,'frameMs':[200,200,200,200,500,500,500,500] if i==11 else None,'cols':8,'rows':6})
  atlas.save(ROOT/'assets/source'/f'preview_{g+1:02}.png',optimize=True)
 (ROOT/'js/skill-preview-catalog.js').write_text('window.LinhSkillPreviews = '+json.dumps(clips,ensure_ascii=False,indent=2)+';\n')
if __name__=='__main__': main(Path(sys.argv[1]))
