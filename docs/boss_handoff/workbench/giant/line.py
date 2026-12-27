# python3 shots/giant/line.py <out dir> : the old lord, the new one (his face with the little man before it), the little man alone and Straker on one ground line, from the baked atlases -> line1.png, line3.png; and silhouettes.png, his wind-ups in black
import json,sys; from PIL import Image
D=sys.argv[1]; BG=(52,48,78); J=json.load(open('assets/art.json'))['atlases']; IM={}
def fr(a,n):
    if a not in IM: IM[a]=Image.open('assets/packs/%s.png'%a).convert('RGBA')
    f=J[a]['frames'][n]; return IM[a].crop((f['x'],f['y'],f['x']+f['w'],f['y']+f['h'])),f['ox'],f['oy']
def put(o,a,n,x,FL): c,ox,oy=fr(a,n); t=Image.new('RGBA',o.size,(0,0,0,0)); t.paste(c,(x-ox,FL-oy)); o.alpha_composite(t)
def clip(o,a,k,c,i,x,FL,under=1):
    m=J[a]['meta']['kinds'][k][c] if 'meta' in J[a] and 'kinds' in J[a]['meta'] else J[a]['kinds'][k][c]
    if under and m.get('under') and m['under'][i]: [put(o,a,n,x,FL) for n in m['under'][i]]
    for n in [m['frames'][i]]+((m.get('more') or [[]]*99)[i] or []): put(o,a,n,x,FL)
o=Image.new('RGBA',(1010,300),BG+(255,)); FL=290; K='procession_39'
put(o,'foe_procession_39','set0',200,FL); put(o,'foe_procession_39','idle_0',200,FL)
T='boss_procession_39_two'; H='boss_procession_39'; clip(o,T,K,'f_calm',0,520,FL); put(o,T,'eyes_01',520,FL); clip(o,H,K,'idle',0,640,FL); clip(o,H,K,'idle',0,810,FL)
s=Image.open('shots/straker.png').convert('RGBA'); s=s.crop(s.getbbox()); o.alpha_composite(s,(920,FL-s.height)); o.convert('RGB').save(D+'/line1.png'); o.resize((3030,900),0).convert('RGB').save(D+'/line3.png')
W=[('kickHold',0),('snapHold',0),('peckHold',0),('patHold',0),('loHold',0),('hiHold',0),('thumpHold',0),('scoopWind',1),('count',1),('hid',0),('grip',0)]; o=Image.new('RGBA',(300*6,230*2),(236,228,206,255))
for q,(c,i) in enumerate(W):
    t=Image.new('RGBA',o.size,(0,0,0,0)); clip(t,H,K,c,i,300*(q%6)+130,230*(q//6)+215); b=Image.new('RGBA',o.size,(20,13,31,255)); o.paste(b,(0,0),t.getchannel('A').point(lambda v:255 if v>60 else 0))
    for u in (0,):
        z=Image.new('RGBA',s.size,(20,13,31,255)); o.paste(z,(300*(q%6)+262,230*(q//6)+215-s.height),s.getchannel('A').point(lambda v:255 if v>60 else 0))
o.convert('RGB').save(D+'/silhouettes.png')
