"""Paper proof for S01. Renders the actual gallery frames, 390 px wide."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import subprocess,sys
ROOT=Path(__file__).resolve().parents[1]
W,H=390,500
V=[(1,'Kiếm Thuẫn'),(9,'Hỏa Điểu'),(17,'Hộ Chủ'),(23,'Cải Tử Hoàn Sinh')]
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',n)
def box(n,c,si,k):
 im=Image.new('RGB',(W,H),'#e7dfc7');d=ImageDraw.Draw(im)
 d.text((26,27),'LINH SƠN  /  DUYỆT HOẠT ẢNH',font=F(14),fill='#476353')
 d.text((25,62),n,font=F(29),fill='#172f27')
 d.rounded_rectangle((15,130,375,429),radius=12,fill='#f2ead3',outline='#b7ad88',width=2)
 d.line((32,383,358,383), fill='#d3c6a8',width=1)
 spr=c.resize((272,272),Image.Resampling.NEAREST)
 im.paste(spr,(59,143),spr)
 d.text((24,453),f'{si}     •     Khung {k+1}/8',font=F(16),fill='#3a5143')
 return im
def main(out):
 ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pixel_format','rgb24','-video_size',f'{W}x{H}','-framerate','20','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
 for sid,name in V:
  a=Image.open(ROOT/'assets/sprites'/f'preview_{sid//6+1:02d}.png')
  r=sid%6
  for speed in (1,2):
   for k in range(8):
    tile=a.crop((k*128,r*128,(k+1)*128,(r+1)*128))
    data=box(name,tile,'TỐC ĐỘ THẬT' if speed==1 else 'TỐC ĐỘ 0,5×',k).tobytes()
    for _ in range(4*speed):ff.stdin.write(data)
 ff.stdin.close()
 if ff.wait():raise SystemExit('ffmpeg failed')
if __name__=='__main__':main(sys.argv[1])
