// Shared by the game, standalone player and offline exporter. The only input is a recorded cut.
export function treatment(id, clips, hz) {
  const [mode, key] = id.includes('_') ? id.split('_') : ['',id];
  const a = clips(key);
  if (!mode) return a;
  const frames = seconds => Math.round(seconds * hz);
  const cut = {tip:.105, short:.23, scrap:.36, beat:.52, inhale:.49}[mode];
  let x;
  if (cut) {
    x = a.slice(0,frames(cut));
    if (mode === 'inhale') {
      x.reverse();
      for (let i=0;i<x.length;i++) x[i]*=(.14+.86*i/x.length)**.72;
    }
    const n = Math.min(x.length >> 1,frames(mode==='inhale'?.005:.058));
    for (let i=0;i<n;i++) x[x.length-1-i]*=(i/n)**1.6;
  } else if (mode === 'echo') {
    x = new Float32Array(a.length+frames(.25));
    for (const [s,g] of [[0,1],[.091,-.41],[.179,.22],[.25,-.13]]) {
      const off=frames(s);
      for (let i=0;i<a.length;i++) x[i+off]+=g*a[i];
    }
  } else {
    // Parallel damped combs and two all-pass diffusers. Each room has its own decay.
    const [rt,wet,pre] = {crypt:[.91,.44,.017],tower:[1.62,.59,.034],pit:[.63,.32,.012]}[mode];
    const delay=frames(pre);
    x = new Float32Array(a.length+frames(rt));
    for (const ms of [29.7,32.1,35.3,38.9,41.1,43.7,47.9,51.3]) {
      const n=frames(ms/1000)|1, line=new Float32Array(n), decay=10**(-3*n/hz/rt);
      let last=0,j=0;
      for(let i=0;i<x.length-delay;i++) {
        const tap=line[j];
        last+=.68*(tap-last);
        line[j]=(i<a.length?a[i]:0)+last*decay;
        x[i+delay]+=tap;
        if (++j===n) j=0;
      }
    }
    for(const width of [.0049,.0017]) {
      const n=frames(width)|1, line=new Float32Array(n);
      let j=0;
      for(let i=0;i<x.length;i++) {
        const v=line[j]-.55*x[i];line[j]=x[i]+.55*v;x[i]=v;
        if(++j===n) j=0;
      }
    }
    let lp=0;
    for(let i=0;i<x.length;i++) {
      x[i]=x[i]*wet*.26+(i<a.length?a[i]:0);
      if(mode==='pit') {lp+=.32*(x[i]-lp);x[i]=lp}
    }
  }
  for(let i=0,n=frames(.0015);i<n;i++) {x[i]*=i/n;x[x.length-i-1]*=i/n}
  let peak=0;
  for(let i=0;i<x.length;i++) peak=Math.max(peak,Math.abs(x[i]));
  const gain=Math.min(3,.92/Math.max(.003,peak));
  for(let i=0;i<x.length;i++) x[i]*=gain;
  return x;
}
