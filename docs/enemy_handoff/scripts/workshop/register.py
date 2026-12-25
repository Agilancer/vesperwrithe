# put new kinds into src/foes/redo/index.js, in their alphabetical places: python3 shots/register.py kind ...
import re,sys
f='src/foes/redo/index.js'; s=open(f).read(); L=s.split('\n'); new=sys.argv[1:]
import os
for k in new: assert os.path.exists(f'src/foes/redo/{k}.js'), 'no controller: '+k
imp=[i for i,l in enumerate(L) if l.startswith("import ")]
I=sorted(set([L[i] for i in imp]+[f"import {k} from './{k}.js';" for k in new])); L[imp[0]:imp[-1]+1]=I
s='\n'.join(L); m=re.search(r"export const REDONE = \[(.*?)\];",s,re.S); names=[x.strip() for x in m[1].split(',') if x.strip()]
alln=sorted(set(names+new)); assert names==sorted(names), 'not alphabetical'
out='export const REDONE = [\n'; line=' '
for n in alln:
    if len(line)+len(n)+2>116: out+=line+'\n'; line=' '
    line+=' '+n+','
s=s[:m.start()]+out+line+'\n];'+s[m.end():]; open(f,'w').write(s); print(len(names),'->',len(alln))
