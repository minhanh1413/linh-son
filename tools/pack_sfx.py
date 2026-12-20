"""Run from LinhSon. Inline short samples so AudioContext also works on file://."""
import base64,json,pathlib,shutil
src=pathlib.Path('../spritepilot-sound-effects')
sounds={}
for line in """tap interface/tap
open interface/menu-open
close interface/menu-close
buy interface/purchase
rise interface/level-up
loot pickups/coin-bell
pickup pickups/gem
chest pickups/chest-open
hit combat/armor-hit
cut combat/sword-draw
steel combat/sword-clash
swing combat/sword-swing
impact combat/dagger-stab
paw combat/punch
hurt combat/kick
fall combat/body-fall
forge combat/hammer-smash
paper pickups/scroll
cast magic/spell-cast
thunder magic/lightning
flame magic/fireball
brew magic/potion
summon magic/summon
assemble explosions/metal-impact
break explosions/rock-smash
bell pickups/coin-glockenspiel
boss creatures/boss-roar
boom explosions/heavy-thud
bowshot combat/bow-shot
equip pickups/item-equip
victory moments/victory
defeat moments/game-over
dash movement/dash
land movement/land""".splitlines():
    name,path=line.split()
    data=(src/'mp3'/(path+'.mp3')).read_bytes()
    assert data.startswith(b'ID3') or data[0]==255
    sounds[name]=base64.b64encode(data).decode()
out=pathlib.Path('assets/audio')
out.mkdir(exist_ok=True)
(out/'spritepilot.js').write_text('// SpritePilot CC0\nwindow.spritePilot='+json.dumps(sounds)+';\n')
shutil.copyfile(src/'LICENSE.txt',out/'SpritePilot-LICENSE.txt')
