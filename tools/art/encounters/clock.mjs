// Twelfth Hour • wheeled astronomical dial with an escapement, pendulum and bladed minute hand.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, max, min, round, add, mix, lerp, dist, arg, local, ease, polar, shade, groundArc } from './_engrave.mjs';
export const bake=()=>forge('clock',draw);

export function draw(g){
  const { t, w, walk, M, A, E, pen, line, jewel, ring, rose, key, mark, bones, contact, band, flash, crystal }=g;
  // Blend into the authored contact positions before the active frames.
  const [dx,alt]=key(2,{rewind:[[4,0,0],[8,61,12],[12,161,28],[16,178,32],[20,61,12],[24,0,0]]});
  if(g.p.name==='rewind')g.travel=dx;
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.27],[10,0.69],[11,1],[14,1],[15,0.84],[17,0.45],[19,0]],
    drive:[[8,0],[9,0.29],[10,0.64],[11,1],[14,1],[15,0.80],[16,0.45],[19,0]]
  });

  const [roll,hand,swing]=key(3,{
    sweep:[[6,.21,-.63,-.4],[8,-.31,-1.91,-.86],[10,-.07,-.8,-.24],[13,.54,.8,.84],[16,.63,1.01,.61]],
    drive:[[7,-.32,.71,.38],[9,-.43,.41,-.61],[13,.83,.51,-.34],[16,.72,.87,.44]],
    idle:[[7,0.08,-0.16,0.28],[13,-0.05,0.09,-0.31]],
    walk:[[8,0.051,0.091,0.179],[16,-0.031,-0.056,-0.109]],
    escapement:[[6,-0.32,-1.48,-0.47],[11,0.32,0.44,0.69],[15,0.58,0.92,0.43],[19,-0.11,-0.51,-0.68],[26,-0.43,-2.14,0.83],[30,0.14,-0.58,0.16]],
    pendulum:[[6,-0.24,-1.41,-0.82],[12,0.26,-3.06,0.71],[20,-0.19,-1.1,-0.66]],
    rewind:[[4,-0.21,-1.18,-0.83],[12,0.29,-3.04,0.81],[16,0.31,-3.17,0.81],[20,-0.21,-1.18,-0.83]],
    signature:[[8,-.31,-1.52,-.91],[12,-.09,-2.97,.14],[16,.11,-4.49,.91],[21,.34,-6.28,.43],[26,0,-6.28,0]],
    cast:[[8,-.26,-1.74,.74],[12,.28,-.53,-.43]],
    arrival:[[0,-.6,1.43,.61]],
    hurt:[[2,-.61,-.74,-.41]],
    spent:[[5,.24,1.09,.21]],
    ascend:[[7,-.21,-1.43,-.53]],
    fury:[[6,.32,.91,-.71],[12,-.24,-1.57,.61]],
    death:[[3,.21,-.81,.41],[12,1.61,1.01,-.91],[18,1.92,1.48,-1]]
  });

  let axle=[-16,-31],dial=polar(axle,-1.62+roll,72),bob=groundArc(dial,max(1.59,2.25+swing*.69+.2*sin(w)),73,-17),fork=add(dial,25,-8),j=polar(fork,.04+hand,71),a=hand+.13;
  if(lock){
    j=mix(j,contact(),lock);
    a=lerp(a,arg(contact(),contact(3)),lock)
  }
  // The bearing rides a rail across the dial. Raise it before
  // the long hand would strike the carriage, retaining the rigid shaft.
  const dy=max(0,j[1]+7,j[1]+49*sin(a)+21*cos(a)+3);
  j=add(j,0,-dy);
  fork=polar(j,PI+arg(fork,j),71);
  let F=local(j,a),tip=F(49,21),small=polar(dial,-2.16+(g.p.special||g.p.name==='fury'?hand:hand*.4),33);
  bones([axle,dial,small],[dial,bob],[dial,fork,j,F(26),tip]);
  flash(add(dial,-8,-36),tip,11,-32);
  for(let [q,r] of [[axle,31],[[47,-19],20],[[-73,-21],22]]){
    if(q!==axle)pen(axle,q,10,K,0,'wire');
    jewel(q,r,q===axle?A:shade(A));
    jewel(q,r-5,K);
    for(let l=0;l<10;l++){
      let t=l*TAU/10+g.travel/r;
      pen(q,polar(q,t,r),3,q===axle?G:shade(G),0,'wire')
    }
    rose(q,10,S,E,7,g.travel/r);
    if(q!==axle)bones([axle,q])
  }
  band(axle,dial,11,M);
  jewel(dial,56,G);
  jewel(dial,50,P.tide);
  for(let l=0;l<60;l++){
    let t=l*TAU/60;
    line(B[4],polar(dial,t,48),polar(dial,t,l%5?45:38));
    if(!(l%5))jewel(polar(dial,t,42),4,G)
  }
  pen(dial,bob,4,G,0,"wire");
  rose(bob,15,G,M);
  ring(dial,36,36,G);
  ring(dial,34,34,G);
  crystal(dial,small,7,G);
  rose(dial,12,G,E);
  for(let z of [-1,1]){
    let q=add(dial,54*z,-34+8*cos(w+z));
    band(dial,q,6,S);
    rose(q,18,G,M,10,w*z);
    bones([dial,q])
  }
  if(dist(dial,fork)>1)pen(dial,fork,6,shade(G),0,'plate',.4);
  band(fork,j,7,S,9);
  rose(fork,13,G,E,8,w);
  crystal(j,F(32),9,G);
  pen(F(26),tip,6,S,-5,'thorn');
  rose(j,9,G,E);
  g.inlay(dial);
  mark(dial,tip,min(-43,dial[0]-46),dial[0]+48,dial[1]-53)
  // Stopped time
  if(g.p.name==='escapement'){
    const u=g.i;
    if(u>=4&&u<=29){
     let face=[169,-82],a=1.84-2.5*ease((u-4)/11)+3.8*ease((u-15)/12);
     g.ring(face,77,77,G);g.rose(face,12,G,E);
     for(let j=0;j<12;j++)g.jewel(polar(face,j*PI/6,72),4,S);
     for(let z of [0,PI]){
      g.pen(face,polar(face,a+z,76),6,E,0,'plate');
      if(u>15&&u<28)for(let k=1;k<6;k++)g.hit(polar(face,a+z,k*14),13,13)
     }
    }
  }
  // Counterweight
  if(g.p.name==='pendulum'){
    const u=g.i;
    if(u>=5&&u<22){
     let a=[115,-144],q=polar(a,1.57+sin(g.t*24*.34)*1.15,127);
     g.band(dial,a,5,M,7);g.band(a,q,4,G,11);
     g.rose(a,16,G,E,10,-u*.31);g.jewel(a,7,K);g.jewel(a,4,E);g.rose(q,22,M,E,11,u*.5);if(u>=8)g.hit(q,46,46)
    }
  }
  // Rewind • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='rewind'){
    const u=g.i;
    if(u>6&&u<22){g.ring(dial,51,51,E);g.hit(tip,33,33)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
