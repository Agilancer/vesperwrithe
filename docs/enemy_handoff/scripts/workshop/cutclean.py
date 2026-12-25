import sys,glob,os; from PIL import Image
D=sys.argv[1]
for f in glob.glob(D+'/clean_*.png'):
    import re
    if re.search(r"(procession_\d+|[a-z])_\d$", f[:-4]) and not re.search(r"clean_procession_\d+$", f[:-4]): continue
    I=Image.open(f).convert('RGB'); w,h=I.size
    if h<=1500: continue
    # cut only at a row of one flat colour across
    y=0;n=1
    while y<h:
        e=min(h,y+1500)
        if e<h:
            for q in range(e,y+500,-1):
                r=I.crop((0,q,w,q+1)).getcolors(4)
                if r and len(r)<=2: e=q;break
        I.crop((0,y,w,e)).save(f"{f[:-4]}_{n}.png"); y=e;n+=1
    os.remove(f)
