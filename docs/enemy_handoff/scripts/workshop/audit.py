# an enemy measured against the owner's directive, from its baked pictures: palette, outline, lone pixels, values, warnings told from standing, blow boxes against what is drawn,
# keys that repeat. A finding is a thing to look at, not always a fault. python3 shots/audit.py <kind> ...
import json,re,sys,os,subprocess,numpy as np
from PIL import Image
A=json.load(open('assets/art.json'))['atlases']
MINE=[]   # the kinds asked for
if __name__=='__main__' and len(sys.argv)>1: MINE=sys.argv[1:]
PAL=set(); INK=0x140d1f
for v in json.loads(subprocess.run(['node','--input-type=module','-e',"const m=await import('./tools/art/palette.mjs'),o=new Set(),g=(v)=>{if(typeof v==='number')o.add(v);else if(v&&typeof v==='object')Object.values(v).forEach(g)};g({...m});console.log(JSON.stringify([...o]))"],capture_output=True,text=True,check=True).stdout): PAL|={v&0xffffff,((v&255)<<16)|(v&0xff00)|((v>>16)&255)}
S={}
FLY=set('bellhead chatterskull emberskull gazehead duskbat imp folio clockowl flitter shade lanternghost merrow stormharpy kiterider gorgon crownhead inkshade harpy icewraith sleetsprite cherub retortimp chorister'.split())
def sheet(src):
    if src not in S: S[src]=np.array(Image.open('assets/'+src).convert('RGBA'))
    return S[src]
def frame(a,n):
    f=a['frames'][n]; return sheet(a['src'])[f['y']:f['y']+f['h'],f['x']:f['x']+f['w']],f['ox'],f['oy']
def rgb(im): return (im[...,0].astype(int)<<16)|(im[...,1].astype(int)<<8)|im[...,2]
def lum(im): return .2126*im[...,0]+.7152*im[...,1]+.0722*im[...,2]
def pad(m): return np.pad(m,1)
def edge(on): p=pad(on); n=p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:]; return on&~n
def lone(im,on):   # a pixel none of whose eight neighbours is its colour
    c=np.where(on,rgb(im),-1); p=np.pad(c,1,constant_values=-2); s=np.zeros_like(on)
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            if dy or dx: s|=p[1+dy:p.shape[0]-1+dy,1+dx:p.shape[1]-1+dx]==c
    return on&~s
def place(im,ox,oy,W=260,H=240):   # laid on one board about its feet
    b=np.zeros((H,W),bool); on=im[...,3]>0; y0=190-oy; x0=W//2-ox; h,w=on.shape; ys=slice(max(0,y0),min(H,y0+h)); xs=slice(max(0,x0),min(W,x0+w)); b[ys,xs]=on[ys.start-y0:ys.stop-y0,xs.start-x0:xs.stop-x0]; return b
def iou(a,b): u=(a|b).sum(); return (a&b).sum()/u if u else 0
def look(im):
    on=im[...,3]>0; L=lum(im)[on]; e=edge(on); ln=lone(im,on); return dict(n=int(on.sum()),p10=np.percentile(L,10),p50=np.percentile(L,50),p90=np.percentile(L,90),ink=float((lum(im)[e]<34).mean()),lone=1000*ln.sum()/max(1,on.sum()),cols=len(set(rgb(im)[on].tolist())))
if __name__=='__main__':
    h,ox,oy=frame(A['hero'],'idle_0'); q=look(h); print('STRAKER',{k:round(float(v),2) for k,v in q.items()},'high',oy)
    allf={}
    for k in MINE:
        a=A['foe_rd_'+k]; C=a['kinds'][k]; F={c:[frame(a,n) for n in v['frames']] for c,v in C.items() if isinstance(v,dict) and v.get('frames')}
        out=[]; off=set(); soft=0
        for c,fs in F.items():
            for im,_,_ in fs:
                al=im[...,3]; soft+=int(((al>0)&(al<255)).sum()); off|=set(rgb(im)[al>0].tolist())-PAL
        if soft: out.append(f'soft pixels {soft}')
        if off: out.append('off palette '+' '.join('%06x'%c for c in list(off)[:6]))
        stand='idle' if 'idle' in F else next((c for c in F if c.startswith('idle') or c.startswith('hang')),list(F)[0]); im,ox,oy=F[stand][0]; q=look(im); ys=np.where((im[...,3]>0).any(1))[0]; xs=np.where((im[...,3]>0).any(0))[0]; high=int(ys[-1]-ys[0]+1); wide=int(xs[-1]-xs[0]+1)
        on=im[...,3]>0; cx=float(np.where(on)[1].mean()-ox)
        base=[place(*f) for f in F[stand]]; row=dict(high=high,wide=wide,p10=q['p10'],p50=q['p50'],p90=q['p90'],ink=q['ink'],lone=np.mean([look(f[0])['lone'] for f in F[stand]]),cols=q['cols'],cx=cx)
        if q['ink']<0.8: out.append(f"outline dark on {q['ink']:.0%} only")
        if row['lone']>14: out.append(f"lone pixels {row['lone']:.0f}/1000")
        if q['p90']-q['p10']<70: out.append(f"flat values {q['p10']:.0f}..{q['p90']:.0f}")
        if q['p90']<95: out.append(f"dark: lightest tenth {q['p90']:.0f}")
        if abs(cx)>8: out.append(f'stands {cx:.0f} px off its own axis (jumps {2*abs(cx):.0f} when it turns)')
        tells={}
        for c,v in C.items():
            if c not in F: continue
            fs=F[c]; d=v['dur'] if isinstance(v['dur'],list) else [v['dur']]*len(fs); hit=v.get('hit') or {}; ev=v.get('ev') or {}
            live=sorted(int(i) for i in hit); shots=sorted(int(i) for i,e in ev.items())
            first=min(live+shots) if live+shots else None
            if first is not None and not re.match('idle|walk|hurt|death|jolt',c):
                pre=sum(d[:first]); held=v['tell'][2] if v.get('tell') else 0
                if first>0:
                    kb=v['tell'][0] if v.get('tell') and v['tell'][2]>0 else first-1; m=place(*fs[kb]); tells[c]=m; s=max(iou(m,b) for b in base)
                    if s>0.78: out.append(f'{c}: warning key {kb} is {s:.0%} the shape of standing')
                
            for i in live:
                im,ox,oy=fs[i]; on=im[...,3]>0; bx=hit[str(i)]
                if not bx or isinstance(bx[0],list): continue
                x0,y0,w,h=bx; Y,X=np.where(on); X=X-ox; Y=Y-oy; band=(Y>=y0)&(Y<y0+h)
                if not band.any(): out.append(f'{c} {i}: nothing drawn in the blow'); continue
                over=x0+w-1-X[band].max(); under=X[band].min()-x0; inn=band&(X>=x0)&(X<x0+w); top=Y[inn].min()-y0 if inn.any() else 99; fill=inn.sum()/(w*h)
                if over>5: out.append(f'{c} {i}: blow reaches {over} px past the drawing')
                if top>8: out.append(f'{c} {i}: blow {top} px higher than the drawing')
                if fill<0.12: out.append(f'{c} {i}: blow box only {fill:.0%} filled')
            for i in range(1,len(fs)):
                a1,b1=fs[i-1],fs[i]
                if a1[0].shape==b1[0].shape and a1[1:]==b1[1:] and (a1[0]==b1[0]).all() and not(c=='death' and i>=len(fs)-1): out.append(f'{c}: keys {i-1} and {i} the same picture')
            body=v.get('body')
            if body and c in(stand,'walk'):
                for i in (0,):
                    im,ox,oy=fs[i]; Y,X=np.where(im[...,3]>0); X=X-ox; Y=Y-oy; x0,y0,w,h=body[i]; inn=(X>=x0)&(X<x0+w)&(Y>=y0)&(Y<y0+h); 
                    if inn.mean()<0.62: out.append(f'{c}: body box holds {inn.mean():.0%} of the drawing')
                    if inn.sum()/(w*h)<0.45: out.append(f'{c}: body box {inn.sum()/(w*h):.0%} filled')
        if k not in FLY:
            for c in F:
                if not re.match('idle|walk|move|run|guard|attack|death',c): continue
                bad=[i for i,(im,ox,oy) in enumerate(F[c]) if np.where((im[...,3]>0).any(1))[0][-1]+1-oy>0]
                if bad: out.append(f"{c}: feet {max(np.where((F[c][i][0][...,3]>0).any(1))[0][-1]+1-F[c][i][2] for i in bad)} px under the floor in keys {bad}")
        t=list(tells.items())
        for i in range(len(t)):
            for j in range(i): 
                s=iou(t[i][1],t[j][1])
                if s>0.74: out.append(f'warnings of {t[j][0]} and {t[i][0]} share {s:.0%}')
        n0=[int((f[0][...,3]>0).sum()) for f in F[stand]]
        for c in('walk','hurt'):
            if c in F:
                n1=[int((f[0][...,3]>0).sum()) for f in F[c]]; r=min(n1)/np.mean(n0),max(n1)/np.mean(n0)
                if r[0]<0.75 or r[1]>1.3: out.append(f'{c}: its bulk goes {r[0]:.2f}..{r[1]:.2f} of standing')
        if 'death' in F:
            fs=F['death']; n1=int((fs[-1][0][...,3]>0).sum())
            if n1<0.45*np.mean(n0): out.append(f'death: {n1/np.mean(n0):.0%} of it left lying')
            cs=[(np.where(f[0][...,3]>0)[1].mean()-f[1],np.where(f[0][...,3]>0)[0].mean()-f[2]) for f in fs]
            for i in range(max(1,len(fs)-2),len(fs)):
                j=np.hypot(cs[i][0]-cs[i-1][0],cs[i][1]-cs[i-1][1])
                if j>9: out.append(f'death: jumps {j:.0f} px into key {i}')
        else: out.append('no death')
        for c in('hurt','guard','jolt','walk'):
            if c not in F and c+'2' not in F: out.append('no '+c)
        allf[k]=out; print(f"{k:13s} {high:3d}x{wide:<3d} light {q['p10']:3.0f}/{q['p50']:3.0f}/{q['p90']:3.0f} ink {q['ink']:.2f} lone {row['lone']:4.1f} cols {q['cols']:2d} cx {cx:5.1f}  {len(out)}"); 
        for o in out: print('      -',o)
