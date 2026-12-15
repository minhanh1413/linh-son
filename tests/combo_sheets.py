"""The combo extension does not reuse old skill IDs or change existing sheets."""
import hashlib,json
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'assets/source'
SPR=ROOT/'assets/sprites'
pack=json.loads((SRC/'combo-skills.json').read_text())
catalog=(ROOT/'js/combo-skill-catalog.js').read_text().strip()
assert json.loads(catalog.split('=',1)[1].rstrip(';'))==pack
assert [p['id'] for p in pack]==[f'LS-COMB-{i:03d}' for i in range(1,51)]
groups={}
clip_hashes=set()
for p in pack:
 assert p['row'] in range(10) and p['rows']==10 and p['cols']==8
 assert p['frames']==list(range(8)) and p['pivot']==[64,64]
 assert sum(p['frameMs'])==p['ms'] and sum(p['frameMs'][:4])==p['releaseMs']
 assert p['loop'] is False and len(p['layers'])==2
 groups.setdefault(p['sheet'],[]).append(p)
assert len(groups)==5
for name,cs in groups.items():
 assert len(cs)==10 and sorted(p['row'] for p in cs)==list(range(10))
 with Image.open(SRC/f'{name}.png') as a, Image.open(SPR/f'{name}.png') as b:
  assert a.mode==b.mode=='RGBA' and a.size==b.size==(1024,1280)
  assert a.tobytes()==b.tobytes()
  for p in cs:
   y=128*p['row']; ds=[]
   for k in range(8):
    cell=a.crop((128*k,y,128*(k+1),y+128)); bb=cell.getchannel('A').getbbox()
    assert bb and min(bb[0],bb[1],128-bb[2],128-bb[3])>=4,(p['id'],k,bb)
    ds.append(hashlib.sha256(cell.tobytes()).digest())
   assert len(set(ds))==8
   clip_hashes.add(b''.join(ds))
assert len(clip_hashes)==50
print('50 distinct clips / 400 frames / 5 RGBA atlases; metadata and margin pass')
