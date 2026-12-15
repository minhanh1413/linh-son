from pathlib import Path
from PIL import Image
import subprocess,sys,tempfile
root=Path(__file__).resolve().parents[1]
layout={'battle_fx':(8,4),'cast01_a':(8,12),'cast01_b':(8,12),'cast01_fx':(8,6),'controls':(4,2),'fx_body':(8,4),'fx_paper':(8,4),'fx_puppet':(8,4),'fx_sword':(8,4),'items':(6,4),'kiem_thuan_fx':(8,1),'meditate':(8,4),'preview_01':(8,6),'preview_02':(8,6),'preview_03':(8,6),'preview_04':(8,6),'skill_proofs':(8,4),'ui_fx':(8,4),'world_fx':(8,8)}
with tempfile.TemporaryDirectory() as tmp:
 for n,(c,r) in layout.items():
  a=root/'assets/source'/f'{n}.png'
  b=root/'assets/sprites'/f'{n}.png'
  cmd=[sys.executable,str(root/'tools/slice_grid.py'),str(a),str(c),str(r),'--out',tmp]
  subprocess.run(cmd,check=True,capture_output=True)
  cut=Path(tmp)/n
  files=list((cut/'frames'/n).glob('*.png'))
  assert len(files)==c*r
  assert (cut/'frames'/n/f'{r:02d}-{c:02d}.png').is_file()
  with Image.open(a) as src, Image.open(b) as dest, Image.open(cut/'sprites'/f'{n}.png') as rebuilt:
   assert src.mode==dest.mode==rebuilt.mode=='RGBA'
   assert src.size==dest.size==rebuilt.size==(128*c,128*r)
   assert src.tobytes()==dest.tobytes()==rebuilt.tobytes()
  assert subprocess.run(cmd,capture_output=True).returncode!=0
 blank=Path(tmp)/'blank.png';Image.new('RGBA',(128,128)).save(blank)
 assert subprocess.run([sys.executable,str(root/'tools/slice_grid.py'),str(blank),'1','1','--out',tmp],capture_output=True).returncode!=0
print(f'{len(layout)} atlas, {sum(c*r for c,r in layout.values())} ô và kiểm tra từ chối ghi đè/ô trống đạt')
