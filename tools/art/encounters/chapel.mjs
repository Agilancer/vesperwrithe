// Chimes at Midnight • knuckle-walking bat. The bell clapper swings past the weight-bearing wing.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, round, add, mix, local, hinge, polar, shade, clampTo, groundArc } from './_engrave.mjs';
export const bake=()=>forge('chapel',draw);

export function draw(g){
  const { w, M, A, E, pen, poly, jewel, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='vespers')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(-14+9*cos(v)),h*(23+15*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.19],[10,0.53],[11,1],[14,1],[15,0.76],[17,0.44],[19,0]],
    drive:[[8,0],[9,0.14],[10,0.64],[11,1],[14,1],[15,0.72],[16,0.44],[19,0]]
  });

  const [tilt,flap,swing]=key(3,{
    sweep:[[6,.21,-.52,-.21],[8,-.64,.53,-1.13],[11,.37,1,.61],[14,.93,-.39,1.09],[17,.68,-.51,.43]],
    drive:[[6,-.11,-.61,.41],[9,-.71,-.46,-.86],[12,.99,.71,1.41],[16,1.12,.31,.79]],
    cast:[[8,-.43,-.7,-.61],[12,.61,.94,.34]],
    idle:[[7,0.1,0.23,0.44],[13,-0.07,-0.19,-0.47]],
    walk:[[8,0.064,-0.131,0.282],[16,-0.039,0.081,-0.172]],
    echoes:[[6,-0.52,0.42,-1.1],[10,0.39,-0.78,1.3],[15,-0.34,0.68,-1.12],[19,0.59,-0.43,1.26],[24,-0.53,0.52,-1.16],[28,0.42,-0.91,1.28],[34,0.23,0.32,-0.48]],
    censer:[[8,-0.34,-0.49,-0.87],[12,0.46,0.7,1.02],[19,-0.47,0.32,-1.01]],
    vespers:[[4,0.29,-0.53,-0.9],[10,-0.39,0.78,0.92],[16,0.51,-0.31,-0.61],[21,0.63,0.76,1.05]],
    signature:[[9,-.39,-.58,-1],[12,.43,.81,1.14],[15,-.51,.31,-1.07],[18,.7,.97,1.18],[21,-.21,.04,-.53]],
    arrival:[[0,.43,-1,.42]],
    hurt:[[2,-.81,.52,-.86]],
    spent:[[5,.44,-.66,.43]],
    ascend:[[7,-.31,1.13,-.21]],
    fury:[[5,.34,-.81,.47],[11,-.14,1.2,-.66]],
    death:[[4,-.47,.34,-.81],[12,1.43,-1.21,.67],[18,1.91,-1.6,.71]]
  });

  let h=[-25+22*tilt,-67+5*sin(w)+15*tilt],s=polar(h,-.96+tilt*.76,59),n=add(s,18,-16+12*tilt),Q=local(n,tilt*.26),bell=groundArc(h,1.05-swing*.49+.15*sin(w),40,-25);
  let talon=clampTo(add(s,65+12*tilt,59+23*swing),-11);
  if(lock){
    talon=mix(talon,contact(),lock)
  }
  let wrist=hinge(s,talon,64,64,-1,-.58);
  bones([h,s,n],[h,bell],[s,wrist,talon]);
  flash(add(s,-16,-52),add(talon,23,3),9,-43,A);
  let rear=foot(-50,0,12),prop=foot(-118,.5,17),hock=hinge(h,rear,42,44,1,2.3);
  pen(h,hock,14,M,4,'plate',.5);pen(hock,rear,8,A,-4,'wire');pen(rear,add(rear,19,-2),6,B,-3,'thorn');
  band(add(rear,-6,-11),rear,8,A);
  for(let z of [1,-1]){
    let e=add(s,z*21,-7),j=z>0?wrist:polar(e,PI+.35+.52*flap-.08*sin(w),66),last=j;
    let points=[];
    for(let l=0;l<5;l++)points.push(clampTo(add(j,z*(63-10*l),-28+22*l+10*sin(w-l*.31)),-12));
    poly(P.wine[2],s,j,...points);
    for(let b of points){
      pen(j,b,4,A,-6*z,'thorn');
      pen(b,add(b,z*6,9),3,B,-2,'thorn');
      bones([j,b]);
      last=b
    }
    pen(s,e,11,M,1,'wire');
    pen(e,j,9,M,-2,'wire');
    jewel(j,8,S);
    bones([s,e,j]);
    if(z<0){
      let crook=clampTo(hinge(j,prop,104,108,1,2.42),-23);
      pen(j,crook,9,shade(M),-3,'plate',.5);
      jewel(crook,8,A);pen(crook,prop,8,K,5,"plate",.54);
      band(mix(crook,prop,.49),mix(crook,prop,.69),7,G,4);
      for(let k=-1;k<=1;k++)pen(add(prop,0,-17),add(prop,k*9,-1),4,B,k*2,"thorn");
      bones([rear,hock,h],[j,crook,prop])
    }
  }
  pen(h,s,21,K,4,"wire");
  for(let l=0;l<6;l++){
    let q=mix(h,s,l/6);
    pen(add(q,-14,-5),add(q,16,-3),6,l%2?K:P.wine,9,"plate")
  }pen(s,n,18,A,1,'wire');
  chain(h,bell,7,G,4);
  let F=local(bell,-swing*.42);
  cut(F,G,-18,10,-12,1,-9,-14,0,-21,10,-14,13,2,20,11,7,15,-6,15);
  pen(F(0,7),F(4+7*swing,17),3,K,0,'wire');jewel(F(4+7*swing,17),5,G);
  cut(Q,M,-17,-11,0,-21,21,-11,19,11,7,21,-16,11);
  for(let z of [-1,1]){
    pen(Q(10*z,-4),Q(31*z,-46),12,M,-6*z,'thorn');
    pen(Q(11*z,-7),Q(28*z,-37),6,A,-5*z,'thorn');
    jewel(Q(8*z+3,-2),4,E);
    pen(Q(8*z+3,7),Q(6*z+4,23),4,B,2*z,'thorn')
  }
  jewel(Q(5,4),6,P.wine);
  pen(wrist,talon,9,A,-11,'plate',.57);
  for(let k=0;k<3;k++)pen(talon,add(talon,26,k*7-6),5,B,-6,'thorn');
  g.inlay(s);
  mark(n,talon,h[0]-23,s[0]+23,n[1]-18)
  // Three tolls
  if(g.p.name==='echoes'){
    const u=g.i;
    for(let j=0;j<3;j++){
     let a=u-8-j*9;if(a<0||a>12)continue;
     let p=[24+a*21,j===1?-92:-21];g.ring(p,9+a*.45,18,G);
     g.ring(add(p,-6,0),7,14,E);
     if(a<4)g.line(G[4],bell,p);
     if(a>=2)g.hit(p,20,33)
    }
  }
  // Censer pendulum
  if(g.p.name==='censer'){
    const u=g.i;
    if(u>=4&&u<22){
     let q=polar([80,-181],1.46+1.07*cos((u-4)*.55),164);
     let crown=[80,-181];
     for(let i=1;i<15;i++)g.jewel(mix(bell,crown,i/15),i%3?1:2,E);
     g.band(crown,q,3,G,15);g.rose(crown,13,K,E,7,u*.12);g.ring(crown,9,9,G);g.rose(q,21,M,E,8,u*.3);if(u>7)g.hit(q,43,43)
    }
  }
  // Bell tower ascent • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='vespers'){
    const u=g.i,[dx,alt]=key(2,{vespers:[[4,0,0],[8,11,63],[12,23,127],[16,34,124],[20,95,33],[24,99,0]]});
    if(u>=17&&u<=22)g.edge(talon,add(talon,12,41),10,E)
    g.advance=round(dx);g.move(0,-alt)
  }
}
