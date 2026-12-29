"""Build from the extracted Vesperwrithe_SFX masters with Python, scipy and ffmpeg."""
import csv, hashlib, json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy.signal import resample_poly, butter, sosfilt

root = Path(__file__).resolve().parents[1]
out = root/'assets'/'sfx'
out.mkdir(exist_ok=True, parents=True)
src = Path(sys.argv[1])
def rows(name):
    with (src/(name+'.csv')).open(encoding='utf-8-sig') as f:
        return list(csv.DictReader(f))
audio = {r['Cue']:r['WAV'] for r in rows('Audio_index')}
def read(k):
    with wave.open(str(src/audio[k])) as f:
        assert f.getframerate()==48000 and f.getnchannels()==1
        return np.frombuffer(f.readframes(f.getnframes()), '<i2') / 32768.

# Cut alternate takes from the approved cloth, air, chain, timber, storm and water reels.
# Source, gain, speed, start in mix (ms), in-point (ms), length (ms).
edits = {}
for i, speed in enumerate([1., .932, 1.087], 1):
    def mix(name, *layers):
        bus = np.zeros(48000*2)
        for key,gain,rate,at,cue,length in layers:
            x = read(key)[cue*48:(cue+length)*48]
            x = resample_poly(x,100,round(100*rate*speed))
            x *= np.minimum(1,np.arange(len(x))/72) * np.minimum(1,np.arange(len(x))[::-1]/min(2400,len(x)*.32))
            bus[at*48:at*48+len(x)] += gain*x/max(1e-5,abs(x).max())
        y = sosfilt(butter(2,48,'high',fs=48000,output='sos'), bus[:np.flatnonzero(bus)[-1]+1])
        y = np.tanh(y * 1.38/abs(y).max())
        edits[name+str(i)] = np.round(y*22900).astype('<i2').tobytes()
    sw = ['wing','wing2','wing'][i-1]
    snap = ['snap','snap2','snap3'][i-1]
    mud = ['mud','mud2','mud4'][i-1]
    mix('swing',('wind',.88,1.72,0,438,490),(sw,.47,1.22,5,0,241),('pipe',.115,1.65,86,0,340))
    mix('swingHeavy',('wind',.88,.95,0,466,540),('dashAir',.48,.74,13,0,320),('mass',.45,1,87,18,290),('chain',.24,1.09,48,16,334))
    mix('stab',('cloak',.88,2.02,0,114,346),('dashAir',.67,1.82,0,12,217),('smith',.19,1.53,29,36,252))
    mix('shot',('thunder',1,1.38,0,0,967),('ign',.61,1.5,4,43,697),('branch',.63,1.64,0,25,184),('ratchet',.25,.96,202,25,202))
    mix('hit',('pound',.83,.81,0,0,255),('branch',.46,1.37,2,31,209),(snap,.59,1,0,9,194),('tile'+str(i),.29,1.14,22,10,252))
    mix('squelch',('splut',.92,.81,0,55,361),('mass',.7,.78,0,43,258),(mud,.62,1.32,43,111,436),('branch',.38,1.11,3,21,143))
    mix('gore',('burst',.89,1.48,21,75,720),('splut',.88,.69,0,59,270),('stomp'+str(i),.78,.78,0,15,420),(mud,.63,1.06,113,100,650),('bones',.31,.93,0,15,443))
    mix('bow',('cloak',.75,1.83,4,143,360),('snap',.65,1.51,0,12,211),('pipe',.26,1.31,2,0,404))
    mix('bolt',('ratchet',.81,1.32,0,59,205),('wing',.56,1.47,6,0,175),('plate',.46,1.64,12,10,358))
    mix('lash',('wind',.83,1.54,0,453,442),(snap,1,1.28,88,23,170),('chain',.55,1.14,49,21,314))
    mix('shield',('smith',.8,.96,0,60,491),('plate',.7,.83,2,11,375),('pipe',.36,1.05,22,13,661))
    mix('hardHit',('clankPlate',.8,.88,0,5,412),('pound',.9,.9,0,10,235),('dry'+str(i),.46,1.2,14,37,211))
events = {r['Event']:r['Candidate'] for r in rows('Event_status') if r['Candidate']}
takes = {k[:-1]:3 for k in edits}
takes.update(dict.fromkeys('leaf earth stone board wet armour paw shamble dry stomp tile'.split(),4))
events.update({k:k+'1' for k in takes})
sets = {}
for file in ['Enemies','Bosses']:
    for r in rows(file):
        data = [r[k] for k in ['Movement','Alert','Attack','Hurt','Death','Detail','Signature']]
        # Telegraph sounds are reserved for the warning frame, never the strike.
        if data[2]=='heavyTell': data[2]='swingHeavy1'
        data += [float(r['PlaybackRate']), r.get('Arrival','')]
        sets.setdefault(r['Registry'],{})[r['ID']] = data
creatures = {k:v for reg,group in sets.items() if reg not in ('bosses','vespers') for k,v in group.items()}
maps = dict(events=events, takes=takes, creatures=creatures, bosses=sets['bosses'], vespers=sets['vespers'],
            areas={r['Room']:r['Cue'] for r in rows('Areas')},
            spells={r['Spell']:[r['Cast'],r['Resolve']] for r in rows('Spells')},
            familiars={r['ID']:r['Detail'] for r in rows('Familiars')})
for group, key in [('status','statuses'),('technique accent','techniques')]:
    maps[key]={r['ID']:r['Cue'] for r in rows('Ability_layers') if r['Group']==group}
maps['techniques']['volley']='flutter'
# Independent MP3 streams, grouped by use. Decode a single slice, never the whole file.
groups = [['menuMove','menuYes','menuNo','bronze','warning','heavyTell','coinTake','leap','dashAir','landStone','damage','candleBreak','sidestep','staggered'],
          list(edits),[f'{k}{i}' for k in ('leaf','earth','stone','board','wet') for i in range(1,5)],
          list(events.values()),[k for v in creatures.values() for k in v[:7] if k],
          [k for v in maps['spells'].values() for k in v],list(audio)]
def encode(k):
    if k in edits:
        args, data = ['-f','s16le','-ar','48000','-ac','1','-i','-'], edits[k]
    else:
        args, data = ['-i',str(src/audio[k])], None
    # A seekable output lets LAME write gapless trim metadata.
    subprocess.run(['ffmpeg','-y','-loglevel','error',*args,'-ar','44100','-codec:a','libmp3lame',
                    '-b:a','160k' if k.startswith('room_') else '112k','-map_metadata','-1',str(tmp)],input=data,check=True)
    return tmp.read_bytes()
packs, slices = [], {}
def flush():
    if not buf: return
    name = hashlib.sha256(buf).hexdigest()[:16]+'.bin'
    (out/name).write_bytes(buf)
    packs.append(name)
    buf.clear()
import tempfile
with tempfile.TemporaryDirectory() as d:
    tmp = Path(d)/'take.mp3'
    buf = bytearray()
    for group in groups:
        for k in group:
            if k in slices: continue
            payload = encode(k)
            if len(buf)+len(payload)>215000: flush()
            slices[k]=[len(packs),len(buf),len(payload)]
            buf.extend(payload)
        flush()
for old in out.glob('*.bin'):
    if old.name not in packs: old.unlink()
maps['slices']=slices
def js(x): return json.dumps(x,separators=(',',':'))
with (root/'src/sfxData.js').open('w') as f:
    f.write('// Generated by tools/build_sfx.py. Slice = pack, byte offset, length.\n')
    f.write('// Creature = movement, alert, attack, hurt, death, detail, signature, rate, arrival.\n')
    f.write('export const packs = '+js(packs)+';\n')
    for name,m in maps.items():
        f.write('export const '+name+' = {\n')
        for k,v in m.items(): f.write('  '+js(k)+': '+js(v)+',\n')
        f.write('};\n')
print(len(packs),len(slices),len(creatures))
