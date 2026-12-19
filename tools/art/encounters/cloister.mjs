// Orison • a kneeling lance rest. Wings fold at the carpus before the point descends.
import { forge } from './_print.mjs';
import { P, G, K, S, PI, TAU, sin, cos, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('cloister',draw);

export function draw(g){
  const { p, w, M, A, E, pen, line, jewel, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='pilgrim')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(x<0?-23:15)*cos(2.9*g.t),h*(19+15*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.13],[10,0.54],[11,1],[14,1],[15,0.92],[17,0.56],[19,0]],
    drive:[[8,0],[9,0.34],[10,0.77],[11,1],[14,1],[15,0.88],[16,0.56],[19,0]]
  });

  const [r,y,a,l]=key(4,{
    sweep:[[8,-.46,18,-1.1,.76],[10,.08,-3,-.14,1],[12,.64,17,.81,.36],[15,.89,32,1.17,-.31]],
    drive:[[5,-.55,5,.52,-.35],[8,-.64,27,.71,-.51],[11,.37,12,.53,.96],[14,1,25,.91,.61],[16,.75,29,.86,.14]],
    idle:[[8,-0.09,5,-0.22,0.16],[13,0.16,11,0.14,-0.11]],
    walk:[[9,-0.058,-2.85,-0.141,-0.091],[17,0.035,1.75,0.086,0.056]],
    plummet:[[5,0.48,34,0.91,-0.31],[10,-0.34,-3,-0.93,0.98],[14,-0.18,-4,-0.58,1.2],[18,0.55,39,1.22,-0.39],[22,0.42,31,0.91,-0.22]],
    litany:[[6,-0.34,1,-0.82,0.93],[11,0.46,31,0.91,-0.31],[19,-0.24,1,-0.69,0.84]],
    pilgrim:[[4,0.37,31,0.91,-0.28],[10,-0.31,-3,-0.78,1.02],[15,-0.19,-2,-0.52,0.97],[21,0.44,29,0.96,-0.37]],
    signature:[[9,.54,39,1.14,-.44],[13,-.24,-5,-.73,1.21],[16,-.46,2,-1.02,.84],[23,.41,22,.82,-.04]],
    cast:[[8,.14,17,.43,-.51],[12,-.29,-6,-.64,1.31]],
    arrival:[[0,.91,56,.91,-.55]],
    ascend:[[7,-.37,-8,-.59,1.08]],
    fury:[[6,.37,26,.57,-.48],[12,-.31,-7,-1.18,1.03]],
    spent:[[4,.69,36,1.02,-.41]],
    hurt:[[1,-.65,13,-.64,-.55]],
    death:[[4,.51,42,.63,.33],[12,1.2,73,1.06,-.6],[18,1.45,77,1.4,-.55]]
  });

  let root=[24*r,-78+y*(p.death?1:.61)+2*sin(w)],sp=polar(root,-1.56+.53*r,57),n=add(sp,7,-23),Q=local(n,.26*r),rear=foot(-35,.5,12),footing=foot(25,0,19);
  let j=add(sp,56+9*r,36+20*min(0,a)),theta=-.69+a;
  if(lock){
    theta=lerp(theta,arg(contact(),contact(-1)),lock);
    j=mix(j,polar(contact(),arg(contact(),contact(-1)),-80),lock)
  }
  if(!p.death){
    j=clampTo(j,min(-34,63*sin(theta)-5));
    theta=min(theta,Math.asin(min(1,(-3-j[1])/122)));
  }
  let F=local(j,theta),tip=F(122),k=clampTo(hinge(root,footing,46,39,-1,.35),-17),
      k2=clampTo(hinge(root,rear,48,44,-1,.22),-16);
  bones([rear,k2,root,k,footing],[root,sp,n],[F(-61),F(-32),j,tip]);
  flash(F(24,p.name==="drive"?-1:-66+30*r),tip,9,-28,A);
  for(let z of [1,-1]){
    let elbow=add(sp,-33+20*z,10-24*l-6*z),wrist=polar(elbow,-2.13+l*.55+z*.27+.13*sin(w),70);
    bones([sp,elbow,wrist]);
    let C=z===1?shade(S):M;
    for(let k=0;k<12;k++){
      let base=mix(wrist,elbow,k/11),q=clampTo(add(base,-83+2*k+z*20,(-54+11*k)*(1-.17*l)+7*cos(w-k*.21)),-7);
      pen(base,q,10,C,-16,'leaf');
      pen(base,mix(base,q,.65),8,k%3?C:A,-12,'plate');
      bones([base,q])
    }
    pen(sp,elbow,12,C,0,'wire');
    pen(elbow,wrist,10,G,-7,'plate');
    rose(wrist,11,G,A)
  }
  for(let [f,m] of [[rear,k2],[footing,k]]){
    pen(root,m,15,P.tide,4,'wire');
    pen(m,add(f,0,-5),13,S,3,'plate',.5);
    rose(m,10,G,A);
    pen(add(f,-11,-3),add(f,19,-2),7,M,-4)
  }
  pen(root,sp,24,M,0,'fold',.4);
  for(let k=0;k<6;k++){
    let q=add(root,-19+6*k,0);
    pen(q,add(rear,-47+11*k,-11-k*3),10,k%2?P.tide:A,11,'fold')
  }
  pen(sp,n,13,K,0,'wire');
  cut(Q,M,-18,-13,2,-23,16,-12,13,2,6,14,-13,9);
  pen(Q(-15,-2),Q(17,-7),5,G,0,'plate');
  line(K[1],Q(1,-1),Q(13,-4));g.line(E[4],Q(5,0),Q(12,-2));
  jewel(Q(8,-2),2,E);
  for(let k=0;k<5;k++)pen(Q(-5,-13),Q(-29-k*6,-45+k*7),6,A,-4);
  band(F(-63),F(86),4,G,25);
  for(let z of [1,-1]){
    let b=F(z>0?0:-32),s=brace(b,add(sp,14*z,6),73),e=clampTo(hinge(s,b,39,36,1,z>0?1.14:2.43),-14);
    bones([sp,s,e,b]);
    if(dist(sp,s)>13)pen(sp,s,12,M,0,'wire');
    pen(s,e,11,z>0?S:shade(S),2,'wire');
    pen(e,b,10,z>0?M:shade(M),1,'plate',.53);
    rose(s,15,G,A);
    band(polar(b,theta,-7),polar(b,theta,7),7,S,4);
    pen(F(73),F(90,21*z),4,G,4*z,'thorn');
    pen(F(81),tip,6,M,z*7)
  }
  rose(F(80),8,G,E);
  g.inlay(mix(root,sp,.65));
  mark(n,tip,root[0]-22,sp[0]+24,n[1]-17)
  // Vow of silence
  if(g.p.name==='plummet'){
    const u=g.i;
    let sample=g.t*26,f=ease((sample-4)/6)*(1-ease((sample-14)/4));g.move(0,-110*f);
    if(u>=14&&u<=20){g.hit(tip,43,61);g.hit(mix(tip,sp,.26),45,48)}
    if(u>=18&&u<=23)for(let s of [-1,1]){
     let q=[129+s*(u-18)*25,-6];g.crystal(q,add(q,-s*16,-39),9,E);g.hit(add(q,0,-16),22,40)
    }
  }
  // Lance litany
  if(g.p.name==='litany'){
    const u=g.i;
    for(let j=0;j<3;j++){
     let f=u-j*4;if(f<4||f>13)continue;
     let q=[96+j*62,-4];g.ring(q,16,4,E);if(f>=8)g.edge(q,add(q,-59,-113),6,E)
    }
  }
  // Pilgrim pole vault • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='pilgrim'){
    const u=g.i,[dx,alt]=key(2,{pilgrim:[[4,0,0],[8,21,57],[12,104,119],[16,189,95],[20,264,38],[24,287,0]]});
    if(u>4&&u<20){
      const heel=[102-dx,alt-2];
      g.edge(tip,heel,2,E,u<12);
      for(const z of [-1,1]){
        g.line(G[4],add(tip,3*z,0),heel);
        g.line(E[3],add(tip,6*z,0),mix(tip,heel,.55))
      }
      g.ring(heel,12,2,E)
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
