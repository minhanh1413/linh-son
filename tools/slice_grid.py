"""Cut a validated Linh Sơn RGBA grid; never replace an existing export."""
import argparse
from pathlib import Path
from tempfile import TemporaryDirectory
from PIL import Image

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', type=Path)
    p.add_argument('cols', type=int)
    p.add_argument('rows', type=int)
    p.add_argument('--out', type=Path, required=True)
    p.add_argument('--margin', type=int, default=0)
    p.add_argument('--gap', type=int, default=0)
    a = p.parse_args()
    t=128
    c,r,m,g=a.cols,a.rows,a.margin,a.gap
    if min(c,r)<1 or min(m,g)<0: p.error('invalid grid or spacing')
    size=(c*t+(c-1)*g+2*m,r*t+(r-1)*g+2*m)
    with Image.open(a.source) as src:
        if src.format!='PNG' or src.mode!='RGBA' or src.size!=size:
            p.error(f'expected PNG RGBA {size}; got {src.format} {src.mode} {src.size}')
        atlas=Image.new('RGBA',(c*t,r*t))
        frames=[]
        for row in range(r):
            for col in range(c):
                x,y=m+col*(t+g),m+row*(t+g)
                cell=src.crop((x,y,x+t,y+t))
                key=f'{row+1:02d}-{col+1:02d}.png'
                b=cell.getchannel('A').getbbox()
                if b is None: p.error(f'{key}: empty frame')
                if min(b[0],b[1],t-b[2],t-b[3])<4: p.error(f'{key}: less than 4 px transparent edge')
                atlas.paste(cell,(col*t,row*t))
                frames.append((key,cell))
        if m==g==0 and src.tobytes()!=atlas.tobytes(): p.error('RGBA round-trip mismatch')
    name=a.source.stem
    target=a.out/name
    if target.exists(): p.error(f'refusing to overwrite {target}')
    a.out.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=a.out,prefix='.slice-') as tmp:
        d=Path(tmp)/name
        f=d/'frames'/name
        f.mkdir(parents=True)
        (d/'sprites').mkdir()
        for key,cell in frames: cell.save(f/key)
        atlas.save(d/'sprites'/f'{name}.png')
        if target.exists(): p.error(f'refusing to overwrite {target}')
        d.rename(target)
    print(f'{target}: {len(frames)} frames, atlas {atlas.width}×{atlas.height}')

if __name__=='__main__': main()
