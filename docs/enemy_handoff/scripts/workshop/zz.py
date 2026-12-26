# poses tried out before they are keyed: one pose a line on stdin, laid in a clip of their own, looked at, and the painter put back as it was
#   python3 shots/zz.py <folder> <kind> <out.png> <scale> < poses.txt      (its painter must have a "const TABLE = {")
import subprocess,sys
fam,k,out,scale=sys.argv[1:5]; f=f'tools/art/foes/redo/{fam}/{k}.mjs'; o=open(f).read(); V=[l for l in sys.stdin.read().split('\n') if l.strip()]
try:
    open(f,'w').write(o.replace("const TABLE = {","const TABLE = {\n  zz: { keys: ["+",\n".join('[9, '+v.strip().rstrip(',')+']' for v in V)+"] },",1))
    n=len(V); rows=[f"{k}:"+",".join(f"zz.{i}" for i in range(a,min(n,a+5))) for a in range(0,n,5)]
    r=subprocess.run(['python3','shots/keys.py',out,scale,fam,*rows],capture_output=True,text=True); print(r.stdout,r.stderr[-1500:])
finally: open(f,'w').write(o)
