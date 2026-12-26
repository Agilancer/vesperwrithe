def sub(p, prs):
    s=open(p).read()
    for a,b in prs:
        n=s.count(a)
        if n!=1: print('!!',n,p.split('/')[-1],a[:100]); continue
        s=s.replace(a,b)
    open(p,'w').write(s)
