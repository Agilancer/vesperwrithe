// Roof Eater • a crouching strix whose facial disc counter-turns above a single kicking foot.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, max, min, round, add, mix, local, ease, hinge, polar, shade, clampTo, groundArc } from './_engrave.mjs';
export const bake=()=>forge('rookeries',draw);

export function draw(g){
  const { w, walk, M, E, pen, line, dot, jewel, foot:strideFoot, key, mark, bones, contact, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='bank')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(-11+15*sin(v)),h*(20+11*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.13],[10,0.52],[11,1],[14,1],[15,0.81],[17,0.34],[19,0]],
    drive:[[8,0],[9,0.28],[10,0.66],[11,1],[14,1],[15,0.77],[16,0.34],[19,0]]
  });

  const [pitch,wing,kick]=key(3,{
    sweep:[[6,-.13,-.27,31],[8,-.51,.66,87],[11,.38,1.04,44],[14,.86,-.19,2],[16,.74,-.53,6]],
    drive:[[8,-.47,-.76,33],[10,.04,-.34,41],[12,.93,.97,16],[15,1.07,.61,9]],
    idle:[[5,-0.08,0.3,19],[12,0.16,-0.17,4]],
    walk:[[6,-0.051,-0.171,12.16],[14,0.031,0.105,-7.41]],
    stoop:[[4,0.37,-0.68,4],[8,-0.37,1.16,77],[15,-0.15,0.31,64],[20,0.88,-0.42,36],[24,0.98,0.12,2],[27,-0.19,0.79,9]],
    mantle:[[6,-0.21,-0.73,22],[10,0.16,1.19,65],[16,0.61,-0.47,19]],
    bank:[[5,-0.17,-0.72,14],[9,0.12,1.1,49],[16,0.71,-0.47,76],[21,-0.16,0.65,29]],
    signature:[[9,-.21,-.83,27],[13,.21,1.31,86],[17,.81,-.51,18],[21,-.21,.69,41]],
    cast:[[8,-.34,-.49,42],[12,.61,.93,59]],
    arrival:[[0,.84,-.9,4]],
    spent:[[4,.71,-.52,8]],
    ascend:[[8,-.41,1,39]],
    fury:[[4,.47,-.67,3],[11,-.37,1.21,53]],
    hurt:[[2,-.88,.39,22]],
    death:[[4,-.41,.11,7],[12,1.5,-1.2,2],[18,1.87,-1.4,1]]
  });

  let pelvis=[-11+22*pitch,-58+3*cos(2*w)+pitch*9],heart=polar(pelvis,-1.41+pitch,39),mask=add(heart,9+19*pitch,-32+9*pitch+3*sin(w)),Q=local(mask,-pitch*.25);
  let prop=foot(-28,0,15),toe=foot(24,.5,15),claw=add(toe,49*pitch,-8-kick);
  if(lock){
    claw=mix(claw,contact(),lock)
  }
  if(g.p.name==='bank')claw[1]=max(claw[1],mask[1]+39);
  if(walk)claw=add(toe,0,-8);
  claw=clampTo(claw,-6);
  let knee=clampTo(hinge(pelvis,claw,44,43,-1,-.43),-19),heel=mix(knee,claw,.46);
  bones([prop,pelvis,heart,mask],[pelvis,knee,heel,claw]);
  flash(add(claw,-39,-91),add(claw,24,0),9,-21);
  const ankle=add(prop,-9,-16),hock=hinge(pelvis,ankle,34,30,-1,0);
  bones([pelvis,hock,ankle,prop]);
  for(let j=0;j<6;j++)pen(pelvis,add(pelvis,-74+j*7,-16+7*j+6*sin(w+j)),9,j%2?M:K,-7);
  pen(pelvis,heart,33,M,0,'wire');
  for(let z of [1,-1]){
    let a=z>0?0:PI;
    let joint=polar(heart,a-z*(.34+.61*wing),44),el=polar(joint,a-z*(.12+.44*wing+.14*sin(w)),33);
    const tip=groundArc(el,a+z*min(1.48,.7-.64*wing),62,-15);
    bones([heart,joint,el,tip],[heart,el]);
    pen(heart,joint,16,M,2,"plate",.51);
    pen(joint,el,15,M,1,'wire');
    for(let j=0;j<9;j++){
      let q=mix(el,heart,j/9),end=groundArc(q,a+z*min(1.48,.72+.07*j-.57*wing),64-j*.87,-13);
      pen(q,end,8,j%2?M:K,6*z);
      pen(q,mix(q,end,.61),7,B,5*z,'plate');
      line(K[2],mix(q,end,.35),mix(q,end,.54));
      bones([q,end])
    }
  }
  pen(heart,mask,24,B,1,'wire');
  jewel(mask,38,M,33);
  for(let z of [-1,1]){
    let q=Q(z*15,-1);
    pen(q,Q(z*41,-42),12,M,6*z,'thorn');
    for(let j=0;j<14;j++)pen(q,polar(q,j*TAU/14,21),6,B,4,'plate');
    jewel(q,13,K);
    jewel(add(q,3,1),9,G);
    jewel(add(q,4,0),5,K,8);
    dot(E[5],add(q,2,-3),3);
    pen(Q(0,-6),Q(z*39,-24),7,M,3*z,'thorn')
  }
  crystal(Q(0,4),Q(3,24),7,G);
  pen(pelvis,hock,13,shade(B),2,'plate',.63);pen(hock,ankle,8,P.bark,-2,'wire');
  band(ankle,prop,7,G,3);
  for(let j=-1;j<=1;j++)pen(add(prop,0,-5),add(prop,j*14+3,-1),4,B,-4*j,'thorn');
  pen(pelvis,knee,17,B,3,'plate',.47);
  band(knee,heel,9,G);
  pen(heel,claw,8,G,1,'wire');
  for(let j=-1;j<2;j++)pen(claw,clampTo(add(claw,26,4+j*7),-1),5,B,-6,'thorn');
  g.inlay(mask);
  mark(mask,claw,pelvis[0]-29,heart[0]+31,mask[1]-25)
  // Moonless stoop
  if(g.p.name==='stoop'){
    const u=g.t*30;
    g.move(0,-127*ease((u-3)/9)*ease((24-u)/8));
    if(u>7&&u<26)for(let z of [-1,1]){
     let root=add(claw,0,z*5),tip=add(root,42+z*10,-26+z*10);
     g.pen(root,tip,7,B,-15,'thorn');
     if(u>=17&&u<25)g.hit(mix(root,tip,.5),49,31)
    }
  }
  // Feather blind
  if(g.p.name==='mantle'){
    const u=g.i;
    for(let j=-3;j<=3;j++)if(u>5&&u<=20){
     let q=polar(mask,.45+j*.24,34+(u-6)*16);g.pen(q,add(q,-31,-8-j*5),6,j%2?B:E,4,'leaf');if(u>=9)g.hit(q,21,15)
    }
  }
  // Bank and rake • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='bank'){
    const u=g.i,[dx,alt]=key(2,{bank:[[4,0,0],[8,-31,78],[12,38,64],[16,144,11],[20,220,55],[24,220,0]]});
    if(u>12&&u<20){g.pen(claw,add(claw,33,26),7,E,8,'thorn');g.hit(add(claw,14,15),36,29)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
