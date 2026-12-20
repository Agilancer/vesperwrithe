// Admiral Brine • rolling ammonite with a harpoon tentacle unfurling below the eye.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, max, round, add, mix, lerp, local, ease, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('wharf',draw);

export function draw(g){
  const { t, w, M, A, E, pen, jewel, rose, foot:strideFoot, key, mark, bones, contact, band, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='keel')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1.9+phase),[reach,tuck]=[h*6*sin(v*2+phase*11),h*(6+6*cos(v*2+phase*11))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.1],[10,0.47],[11,1],[14,1],[15,0.89],[17,0.47],[19,0]],
    drive:[[8,0],[9,0.19],[10,0.61],[11,1],[14,1],[15,0.85],[16,0.47],[19,0]]
  });

  const [roll,pitch,whip]=key(3,{
    sweep:[[6,.31,6,31],[8,-.39,-7,-102],[11,.1,11,-22],[14,.52,19,5],[16,.68,24,11]],
    drive:[[6,-.35,13,-5],[9,-.48,25,18],[13,.71,7,17],[16,.43,18,9]],
    idle:[[6,-0.13,6,-18],[13,0.08,-3,5]],
    walk:[[7,-0.083,-3.42,-11.52],[15,0.051,2.1,7.02]],
    dredge:[[6,-0.53,14,-92],[10,0.49,-8,-45],[14,0.69,16,10],[19,0.32,23,0],[28,-0.43,-7,-66],[32,-0.17,5,3]],
    broadside:[[7,-0.42,11,-63],[11,0.49,16,-9],[18,-0.33,6,-37]],
    keel:[[6,0.39,16,-15],[11,-0.39,11,-54],[19,0.51,8,-23],[22,0.17,14,-16]],
    signature:[[9,-.55,12,-76],[12,.37,-7,-43],[16,.52,14,-10],[20,-.47,19,-57]],
    cast:[[7,-.24,16,14],[12,.26,-8,-79]],
    arrival:[[0,-.66,33,7]],
    spent:[[4,.29,21,23]],
    hurt:[[1,-.56,-7,-19]],
    ascend:[[8,-.1,-11,-87]],
    fury:[[7,.3,-4,-99],[13,-.29,16,-6]],
    death:[[4,-.23,19,10],[13,-1.4,51,37],[18,-1.68,61,41]]
  });

  let pivot=[-18+25*roll,-88+pitch+3*sin(w)],Q=local(pivot,roll),eye=add(Q(55,-4),14,-9-41*max(0,roll)),nozzle=add(eye,23,14),hand=add(nozzle,21+45*roll,39+whip+29*max(0,roll));
  if(lock){
    hand=mix(hand,contact(1),lock)
  }
  hand=clampTo(hand,-13);
  let tip=add(hand,34,2),pit=add(pivot,6,38);
  flash(add(hand,-107,-70),tip,13,-38,A);
  for(let l=0;l<7;l++){
    let f=foot(-106+l*29,.70+.1*l,9),k=add(f,(l>3?1:-1)*(17+6*cos(w-l)),-21-l%3*5),q=add(pit,l*6-20,0);
    pen(q,k,12,l%2?shade(A):A,10-l*4,'plate',.48);
    pen(k,f,8,l%2?shade(A):A,l-4,'wire');
    pen(f,add(f,l<3?-19-3*l:14+l,-15-8*sin(w+l)),6,M,7,'thorn');
    bones([pit,q,k,f])
  }
  let prev=pivot;
  for(let j=1;j<=62;j++){
    let t=j*.21,r=7+.92*j,q=Q(r*cos(t),r*sin(t));
    pen(prev,q,5+.24*j,j%4?M:P.wine,0,'wire');
    if(j%2===0)pen(q,mix(q,pivot,.39),3,G,-2,'thorn');
    prev=q
  }
  rose(pivot,13,G,E,9);
  for(let j=0;j<4;j++)pen(Q(2+j*9,-48),Q(-12+13*j,-89+6*j),8,M,5,'thorn');
  pen(pit,eye,21,A,-7,'wire');
  pen(eye,nozzle,14,G,3,'plate');
  jewel(eye,18,G);
  jewel(eye,13,K);
  jewel(add(eye,4,-3),8,E,11);
  let f=arc(pit,add(pit,-9,-73+whip*.24),add(hand,-37,-4),hand);
  bones([pivot,pit,f(.27),f(.5),f(.75),hand,tip],[pivot,eye,nozzle]);
  for(let k=0;k<21;k++){
    let a=k/21;
    pen(f(a),f(a+.061),16-7*a,A,1,'wire');
    jewel(f(a,10-4*a),5,B,4);
    jewel(f(a,10-4*a),2,M)
  }
  band(add(hand,-15,0),hand,12,G);
  pen(hand,tip,10,S,-7,'plate');
  pen(tip,add(tip,-17,-19),6,B,6,'thorn');
  if(['dredge','broadside','keel'].includes(g.p.name)){
    jewel(eye,18,G);jewel(eye,13,K);jewel(add(eye,4,-3),8,E,11)
  }
  g.inlay(pivot);
  mark(eye,nozzle,pivot[0]-55,pivot[0]+63,pivot[1]-59)
  // Anchor retrieval
  if(g.p.name==='dredge'){
    const u=g.i;
    if(u>2&&u<34){
     let x=lerp(65,239,ease((u-3)/10)*ease((32-u)/13)),q=[x,-22-121*sin(PI*ease((u-3)/11))-41*ease((u-27)/5)];
     if(u<14)g.ring([239,-3],24,5,E);
     g.chain(hand,q,15,S,4);g.ring(add(q,0,-23),7,7,G);
     g.pen(add(q,0,-20),add(q,0,12),5,S,0,'wire');
     for(let z of [-1,1])g.pen(add(q,0,13),add(q,z*24,-11),8,A,z*6,'thorn');
     if(u>=12&&u<=29)g.hit(q,47,34)
    }
  }
  // Deck broadside
  if(g.p.name==='broadside'){
    const u=g.i;
    for(let j=0;j<3;j++){
     let v=u-j*4;if(v<5||v>15)continue;
     let q=mix(nozzle,[337,-19-j*39],ease((v-6)/9));g.jewel(q,13,M);g.jewel(q,8,P.red);g.jewel(add(q,-3,-3),3,B);
     if(v>7)g.hit(q,28,28)
    }
  }
  // Keel haul • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='keel'){
    const u=g.i,[dx,alt]=key(2,{keel:[[4,0,0],[8,4,12],[12,26,15],[16,100,11],[20,181,6],[24,181,0]]});
    if(u>4&&u<23){
     let q=[231-round(dx),-9];g.band(nozzle,q,3,G,12);g.rose(q,12,M,E);
     if(u<13)g.hit(q,25,22)
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
