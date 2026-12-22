# registers remade kinds in src/foes/redo/index.js, in alphabetical order: python docs/enemy_handoff/scripts/index_add.py <kind> ...
import re,sys
p='src/foes/redo/index.js'; s=open(p,encoding='utf8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'; new=sys.argv[1:]
names=re.findall(r"^import (\w+) from '\./\w+\.js';",s,re.M); allk=sorted(set(names+new)); head=s[:s.index('import ')]
out=[];line='  '
for k in allk:
    if len(line)+len(k)+2>118: out.append(line.rstrip()); line='  '
    line+=k+', '
out.append(line.rstrip())
open(p,'w',encoding='utf8',newline='').write(head+nl.join(f"import {k} from './{k}.js';" for k in allk)+nl+nl+"export const REDONE = ["+nl+nl.join(out)+nl+"];"+nl); print(len(names),'->',len(allk))
