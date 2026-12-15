"""Render the reviewed candidate for existing skill 01, Kiếm Thuẫn (FX only)."""
from pathlib import Path
from PIL import Image, ImageDraw
import math
T=128; SS=3
root=Path(__file__).resolve().parents[1]
def cell(i):
    img=Image.new('RGBA',(T*SS,T*SS)); d=ImageDraw.Draw(img)
    def line(points,color,w=1):
        d.line([(round(x*SS),round(y*SS)) for x,y in points],fill=color,width=round(w*SS),joint='curve')
    def poly(points,color):
        d.polygon([(round(x*SS),round(y*SS)) for x,y in points],fill=color)
    def arc(cx,cy,rx,ry,a,b,color,w,dx=0):
        ts=[(a+(b-a)*j/36)*math.pi/180 for j in range(37)]
        line([(cx+rx*math.cos(t)+dx,cy+ry*math.sin(t)) for t in ts],color,w)
    def blade(x,y,angle,n,opacity):
        th=math.radians(angle); u=(math.cos(th),math.sin(th)); v=(-u[1],u[0])
        def tr(shape):
            return [(x+(a*u[0]+b*v[0])*n,y+(a*u[1]+b*v[1])*n) for a,b in shape]
        def shape(seq,c): poly(tr(seq),(*c,opacity))
        shape([(-16,-2),(-10,-3),(-10,-6),(-7,-6),(-5,-4),(10,-4),(19,0),(10,4),(-5,4),(-7,6),(-10,6),(-10,3),(-16,2)],(27,46,41))
        shape([(-6,-2),(10,-2.8),(16,0),(10,2.2),(-6,2)],(119,173,132))
        shape([(-5,-1),(11,-1.4),(16,0),(5,.9),(-5,.9)],(237,247,202))
        line(tr([(3,-2.3),(3,2.1)]),(38,82,61,opacity),1.1)
        line(tr([(9,-2.5),(9,2.4)]),(38,82,61,opacity),1.1)
        line(tr([(-14,0),(-10,0)]),(183,137,74,opacity),1.5)
    rings=[(14,31,169,236,0),(23,37,150,257,0),(33,42,128,278,0),(40,46,112,309,0),(42,46,104,328,1),(43,44,102,341,1),(45,43,108,335,0),(48,42,120,320,0)]
    rx,ry,a,b,hit=rings[i]
    opa=[115,181,222,255,238,197,132,73][i]
    arc(63,65,rx,ry,a,b,(35,68,57,opa),3.8)
    arc(63,65,rx-1,ry-1,a+5,b-6,(129,190,129,opa),2)
    arc(63,65,rx-4,ry-3,a+12,b-20,(226,240,183,opa),1.1)
    for j in range((2,3,4,5,5,4,3,2)[i]):
        center=206-(i*7); t=math.radians(center+(j-2)*27)
        x=64+rx*.87*math.cos(t); y=63+ry*.78*math.sin(t)
        blade(x,y,math.degrees(t)+78+i*3,0.50+i*.025,opa)
    if hit:
        for j,t in enumerate((-1.08,-.47,.19,.76,1.32)):
            ra=40+(j%2)*4; x=64+ra*math.cos(t);y=63+ra*math.sin(t)
            s=4+(j%3)*2+(1 if i==4 else 0)
            poly([(x-s,y-1),(x,y-s),(x+s+2,y-1),(x+1,y+3)],(250,245,196,opa))
        arc(67,64,39,37,-64,86,(239,224,155,opa),2.6)
    if i>=4:
        for j in range(8):
            a0=j*.82+i*.36;r=38+(j%3)*4
            x=64+math.cos(a0)*r;y=64+math.sin(a0)*r
            poly([(x-2,y),(x+2,y-2),(x+1,y+2)],(109,165,112,opa))
    return img.resize((T,T),Image.Resampling.LANCZOS)
if __name__=='__main__':
    out=root/'assets/source/kiem_thuan_fx.png'
    out.parent.mkdir(parents=True,exist_ok=True)
    atlas=Image.new('RGBA',(T*8,T))
    for i in range(8): atlas.paste(cell(i),(T*i,0))
    atlas.save(out,optimize=True)
