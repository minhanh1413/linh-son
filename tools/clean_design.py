"""Dry run by default. Only prune raw PNGs after verifying imported PNG + atlas pairs."""
from pathlib import Path
import json,re,argparse
parser=argparse.ArgumentParser()
parser.add_argument('folder',type=Path)
parser.add_argument('--apply',action='store_true')
args=parser.parse_args()
base=Path(__file__).resolve().parents[1]
src=args.folder.resolve()
out=base/'assets/sprites/design'
if src.parent!=base.parent/'design-work' or src==out: raise ValueError('Use a batch folder in design-work')
if json.loads((src/'qa.json').read_text()).get('overall_auto_status')!='PASS': raise ValueError('QA must PASS')
ids=set()
for item in json.loads((src/'manifest.json').read_text())['sheets']:
    name=item['id']
    if not re.fullmatch('[a-z0-9-]+',name): raise ValueError(name)
    for rel in (f'sprites/{name}.png',f'atlas/{name}.json'):
        if (src/rel).read_bytes()!=(out/rel).read_bytes(): break
    else: ids.add(name)
if (src/'source').is_symlink(): raise ValueError('Source symlink')
for f in (src/'source').glob('*.png'):
    if f.is_symlink() or re.sub(r'-part\d+$','',f.stem) not in ids:continue
    print('delete' if args.apply else 'would delete',f.name)
    if args.apply:f.unlink()
