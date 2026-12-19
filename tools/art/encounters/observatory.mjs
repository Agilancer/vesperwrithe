// Blind Comet • orbiting iris suspended on sun rays. An orbital satellite leaves its track to strike.
import { forge } from './_print.mjs';
import { G, B, K, S, PI, TAU, sin, cos, max, round, add, mix, local, ease, polar, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('observatory',draw);

export function draw(g){
  const { t, w, M, A, E, pen, dot, jewel, ring, rose, chain, foot:strideFoot, key, mark, bones, contact, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='transit')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(9*cos(v+phase*6)-.2*x),h*(11+9*sin(v+phase*7))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.26],[10,0.73],[11,1],[14,1],[15,0.94],[17,0.62],[19,0]],
    drive:[[8,0],[9,0.48],[10,0.87],[11,1],[14,1],[15,0.90],[16,0.62],[19,0]]
  });

  const [axis,sink,orbit]=key(3,{
    sweep:[[5,.32,12,-.41],[8,-.61,-17,-1.69],[10,.07,-4,-.71],[13,.92,42,.97],[16,1.12,36,1.54]],
    drive:[[7,-.41,31,1.84],[9,-.74,42,2.37],[12,.71,38,.57],[15,1,29,.29]],
    cast:[[8,-.47,16,-1.43],[12,.47,-16,-.41]],
    idle:[[7,0.19,9,0.31],[13,-0.12,-4,-0.14]],
    walk:[[8,0.122,-5.13,0.198],[16,-0.074,3.15,-0.121]],
    binary:[[6,-0.66,29,1.39],[10,0.18,-11,0.63],[18,0.44,16,-1.85],[26,-0.21,-5,-4.67],[32,0.19,12,-6.28],[39,0,0,-6.283]],
    zenith:[[8,-0.42,6,-1.1],[14,0.56,24,-2.9],[20,-0.18,-4,-1.4]],
    transit:[[4,-0.44,14,-0.71],[10,0.26,-7,-2.6],[16,0.66,24,-4.72],[24,0,0,-6.283]],
    signature:[[10,-.54,-8,-1.71],[14,.37,22,-3.16],[18,.79,31,-5.22],[22,.18,6,-6.28],[26,0,0,-6.28]],
    arrival:[[0,-.69,58,1.06]],
    spent:[[4,.38,38,.51]],
    hurt:[[1,-.87,11,-.69]],
    ascend:[[7,-.31,-24,-1.67]],
    fury:[[6,.36,31,-1.14],[12,-.41,-17,-3.41],[16,0,0,-6.28]],
    death:[[4,-.41,-19,1.71],[13,1.81,88,4.2],[18,2.7,111,6.24]]
  });

  let core=[24*axis,-111+sink*(g.p.death?1:.62)+7*sin(w)],Q=local(core,axis*.32),iris=Q(7+6*sin(orbit),1+3*axis),root=Q(0,34);
  let moon=clampTo(polar(core,orbit+.49+.18*sin(w),96),-17);
  if(lock){
    moon=mix(moon,contact(),lock)
  }
  let tether=clampTo(add(mix(core,moon,.59),-16*sin(orbit),21*cos(orbit)),-25);
  bones([iris,core,root],[root,tether,moon]);
  flash(add(core,-63,-19),moon,14,-71);
  for(let j=0;j<7;j++){
    let f=foot(j*25-75,.70+.1*j,12),el=clampTo(add(mix(root,f,.66),6*sin(w+j)+(j-3)*4,6+6*(j%2)),-18);
    pen(root,el,8,j%2?shade(M):M,-3,'wire');
    pen(el,f,6,j%2?shade(G):A,4*cos(j+w),'plate',.43);
    jewel(f,5,E);
    for(let k=1;k<5;k++)jewel(mix(root,el,k/5),4,G);
    bones([root,el,f])
  }
  for(let l=0;l<3;l++){
    let a=.47*axis+l*1.13+.12*sin(w),R=local(core,a),t=(g.p.name==='idle'||g.walk ? .24*sin(w) : .24*w)+2*l+(g.p.special||['fury','binary','transit'].includes(g.p.name)?orbit:.45*orbit),q=clampTo(R(90*cos(t),33*sin(t)),-11);
    ring(core,90,33,G,a);
    ring(core,89,32,A,a);
    jewel(q,10,G);
    jewel(q,6,E);
    bones([core,q])
  }
  for(let j=0;j<18;j++){
    let t=j*TAU/18+.13*orbit;
    crystal(polar(core,t,43),polar(core,t+.14,64+8*sin(j*3+w)),7,j%2?A:G)
  }
  jewel(core,56,M,51);
  jewel(core,44,K,27);
  jewel(iris,22,G,20);
  jewel(iris,10,K,17);
  jewel(iris,4,E,13);
  dot(B[5],add(iris,-8,-12),5);
  for(let z of [-1,1]){
    pen(Q(-53),Q(54),11,M,34*z,'plate');
    pen(Q(-41),Q(42),3,G,28*z,'leaf')
  }
  chain(root,tether,10,G,4);
  chain(tether,moon,5,G,4);
  rose(tether,8,G,E);
  rose(moon,15,G,E,9,w+orbit);
  for(let z of [-1,0,1]){
    let tip=add(moon,29,8*z);
    crystal(moon,tip,5,E);
    bones([moon,tip])
  }
  g.inlay(iris);
  mark(iris,moon,core[0]-48,core[0]+48,core[1]-46)
  // Binary orbit
  if(g.p.name==='binary'){
    const u=g.i;
    if(u>=4&&u<=36){
     let r=95*ease((u-4)/7)*ease((36-u)/6),pivot=[139,-82];
     g.ring(pivot,max(1,r),max(1,r*.69),K);
     for(let z of [-1,1]){
     let a=(u-11)*.29,p=add(pivot,z*r*cos(a),z*r*.69*sin(a));
     g.jewel(p,19,z>0?G:S);g.ring(p,23,7,E,a);g.jewel(p,9,K);
     if(u>=11&&u<31)g.hit(p,33,33)
     }
    }
  }
  // Zenith ray
  if(g.p.name==='zenith'){
    const u=g.i;
    if(u>4&&u<21){
     let q=[290-234*ease((u-10)/10),-5];
     if(u<10)g.line(E[4],iris,q);else g.edge(iris,q,7,E)
    }
  }
  // Retrograde transit • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='transit'){
    const u=g.i,[dx,alt]=key(2,{transit:[[4,0,0],[8,72,63],[12,156,81],[16,199,43],[20,152,12],[24,98,0]]});
    if(u>6&&u<21){g.ring(moon,26,24,E);g.hit(moon,36,36)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
