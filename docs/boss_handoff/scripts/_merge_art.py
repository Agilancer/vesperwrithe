# three-way merge of assets/art.json, entry by entry: base, ours (workshop), theirs (main)
import json,sys
b,o,m=[json.load(open(p,encoding='utf8')) for p in sys.argv[1:4]]
rep=[]
def merge(b,o,m,path):
    if o==m: return o
    if o==b: return m
    if m==b: return o
    if isinstance(o,dict) and isinstance(m,dict) and len(path)<2:
        b=b if isinstance(b,dict) else {}; out={}
        N=object()
        for k in list(m)+[k for k in o if k not in m]:
            vb,vo,vm=b.get(k,N),o.get(k,N),m.get(k,N)
            if vo is N: 
                if vb is N or vb!=vm: out[k]=vm
                else: rep.append(('ours dropped',path+[k]))
            elif vm is N:
                if vb is N or vb!=vo: out[k]=vo
                else: rep.append(('main dropped',path+[k]))
            else: out[k]=merge(None if vb is N else vb,vo,vm,path+[k])
        return out
    rep.append(('BOTH changed, main taken',path)); return m
r=merge(b,o,m,[]); json.dump(r,open(sys.argv[4],'w',encoding='utf8',newline=''),ensure_ascii=False,separators=(',',':'))
for x in rep: print(x[0],'.'.join(map(str,x[1])))
print('top keys',len(r))
