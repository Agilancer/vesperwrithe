// Griswold • back-slung cleaver and an independent hooking hand.
import { forge } from './_print.mjs';
import { P, G, B, K, S, I, PI, TAU, sin, cos, atan2, abs, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('tanners',draw);

export function draw(g){
  const { p, w, walk, M, A, E, pen, line, dot, jewel, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='belly')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/12,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.7+phase),[reach,tuck]=[h*(-10+8*cos(v)),h*(13+7*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.33],[10,0.74],[11,1],[14,1],[15,0.94],[17,0.41],[19,0]],
    drive:[[8,0],[9,0.16],[10,0.61],[11,1],[14,1],[15,0.90],[16,0.41],[19,0]]
  });

  const [x,y,r,u,v,a]=key(6,{
    sweep:[[4,3,8,.12,8,14,.2],[7,-17,3,-.53,-74,-75,-1.36],[10,-4,-8,-.19,4,-73,-.25],[12,21,17,.58,21,4,1.28],[15,25,25,.77,17,22,1.65]],
    drive:[[7,-24,29,.18,-17,7,.57],[10,2,22,.43,19,3,1.05],[13,29,16,.49,31,8,1.22],[16,31,25,.63,11,27,1.49]],
    cast:[[9,-9,15,-.45,-46,-34,-.69],[12,16,0,.33,22,-19,-.09]],
    idle:[[6,3,9,0.18,5,6,0.21],[11,-3,3,-0.11,-4,-7,-0.16]],
    walk:[[7,1.92,-5.13,0.115,-2.85,3.84,-0.12],[15,-1.17,3.15,-0.07,1.75,-2.34,0.073]],
    block:[[6,-9,1,-0.4,-39,-74,-1.44],[10,24,24,0.65,20,16,1.41],[18,21,27,0.7,14,17,1.32],[21,7,17,-0.1,11,16,1.2],[23,-7,-1,-0.21,-16,-24,-0.51]],
    butcher:[[9,-8,4,-0.29,-31,-48,-0.86],[13,22,21,0.51,17,13,1.11],[19,-7,3,-0.34,-26,-41,-0.56]],
    belly:[[4,7,22,0.27,4,18,0.86],[10,-11,-1,-0.46,-34,-63,-1.22],[16,26,27,0.67,18,14,1.26],[21,19,23,0.49,17,15,1.12]],
    signature:[[6,8,28,.3,0,22,1.1],[10,-14,-4,-.5,-44,-83,-1.46],[14,28,23,.72,23,14,1.48],[17,12,11,.28,-16,-18,.61],[20,23,27,.68,18,17,1.33]],
    hurt:[[2,-19,8,-.64,-22,-11,.39]],
    death:[[4,-11,8,-.5,-29,-47,-.5],[12,18,64,1.1,8,21,1.45],[18,19,65,1.4,0,20,1.66]],
    arrival:[[0,-8,44,.5,-21,10,.9]],
    spent:[[6,6,25,.65,3,13,.7]],
    ascend:[[9,-4,-7,-.53,16,-25,.48]],
    fury:[[4,0,17,.3,0,9,1],[11,-6,-8,-.37,-40,-69,-1]]
  });

  const hip=[x,-68+y*(p.death?1:.73)+(walk?5*cos(w*2):2*sin(w))],gut=add(hip,9,-23),back=polar(gut,-1.61+r,40),neck=add(back,22,-16),Q=local(neck,r*.61);
  let hand=add(back,59+u*.29+27*ease(-v/55),35+v*.88),theta=a-.87;
  if(lock){
    theta=lerp(theta,arg(contact(),contact(-1)),lock);
    hand=mix(hand,local(mix(contact(),contact(-1),.5),theta)(-83,-29),lock)
  }
  if(!p.death){
    hand=clampTo(hand,-39);
    theta=min(theta,Math.asin(min(1,(-4-hand[1])/114))-atan2(29,110));
  }
  const F=local(hand,theta),socket=brace(hand,add(back,2,7),82),
        el=clampTo(hinge(socket,hand,44,40,1,1.92),-17),
        knuckle=clampTo(add(neck,27-18*r,60+u*.18),-28),far=hinge(back,knuckle,33,34,-1,.06);
  if(dist(socket,back)>1)pen(back,socket,18,M,0,'wire');
  bones([hip,gut,back,neck,Q(36,6)],[back,socket,el,hand,F(83),F(85,29)],[F(59,28),F(85,29),F(110,29)],[back,far,knuckle]);
  flash(F(-4,p.name==="drive"?12:-78),F(105,26),18,-47,A);
  pen(back,far,16,shade(M),0,'wire');
  pen(far,knuckle,13,shade(P.bark),-6,'plate',.5);
  for(let k=0;k<3;k++)pen(add(knuckle,k*6,0),add(knuckle,21-k,13+k*6),4,B,-7,'thorn');
  for(let z of [1,-1]){
    let f=foot(29*z,z>0?.5:0,17),ank=add(f,-9,-12),k=clampTo(hinge(add(hip,z*14,0),ank,36,34,-1,.33),-16);
    bones([hip,k,ank,f]);
    pen(hip,k,18,z>0?M:shade(M),0,'plate',.46);
    pen(k,ank,13,M,4,'wire');
    band(k,mix(k,ank,.67),13,P.leather);
    pen(add(f,-14,-4),add(f,17,-2),8,K,-4,'plate');
    jewel(k,8,G)
  }
  pen(hip,back,36,M,1,'fold',.44);
  jewel(gut,39,M,34);
  for(let k=0;k<3;k++){
    let a=add(gut,-25+k*7,-24),b=add(gut,25+k*4,9-k*7);
    pen(a,b,k===1?7:3,P.leather,7);
    jewel(mix(a,b,.6),3,G)
  }pen(add(back,-24,6),add(hip,-19,1),17,A,14,'fold');
  for(let k=0;k<7;k++){
    let q=add(gut,k*9-28,8-abs(k-3)*2);
    pen(q,add(q,-13-18*r,51-abs(3-k)*5+5*cos(w-k)),8,k%2?P.leather:P.wine,4,'fold');
    jewel(q,3,G)
  }
  chain(add(gut,-24,9),add(gut,27,8),15,G);
  pen(back,neck,20,M,1,'wire');
  band(F(-26),F(92),5,P.bark,14);
  rose(F(-25),8,G,A);
  cut(F,S,65,-8,101,-11,111,-3,110,29,91,35,59,28,67,19,73,6);
  pen(F(65,21),F(109,22),11,S,5,'plate');
  line(B[5],F(59,28),F(91,35),F(110,29));
  jewel(F(101,0),4,K);
  rose(F(83),10,G,A);
  pen(socket,el,19,M,-4,'plate',.57);
  band(socket,mix(socket,el,.4),18,P.leather);
  jewel(el,13,M);
  pen(el,hand,14,M,-3,'plate',.5);
  band(mix(el,hand,.52),hand,10,K);
  band(F(-9),F(10),10,M,4);
  pen(F(8,-8),F(-3,0),5,M,2,'plate');
  cut(Q,M,-23,-10,-9,-24,13,-18,24,-3,39,-6,40,10,22,13,13,23,-9,19,-21,4);
  for(let k=0;k<6;k++)pen(Q(3-k*4,-12),Q(-24-k*4,-34+k*6),7,P.wine,-3,'thorn');
  pen(Q(-12,-12),Q(-34,-20),8,M,-4);
  jewel(Q(33,1),8,P.wine,10);
  dot(I,Q(35,-2),3,5);
  pen(Q(4,-6),Q(20,-4),5,K,1);
  jewel(Q(13,-4),3,E,2);
  pen(Q(2,11),Q(31,10),5,P.wine,5);
  pen(Q(13,14),Q(28,-6),5,B,6,'thorn');
  g.inlay(gut);
  mark(Q(14,-4),F(107,28),hip[0]-32,gut[0]+38,neck[1]-14)
  // Chopping block
  if(g.p.name==='block'){
    const u=g.i;
    if(u>=9&&u<=12)g.hit(g.muzzle,54,62);
    if(u>=10&&u<=19){
     g.rule='fragile';
     for(let j=0;j<3;j++){
      let f=(u-10)/9,q=[108+f*(j?51+j*53:-76),-9-sin(PI*f)*(30+27*j)];
      g.pen(add(q,-9,3),add(q,9,-3),5,B,2,'wire');g.jewel(q,4,E);g.hit(q,18,11)
     }
    }
  }
  // Butcher hooks
  if(g.p.name==='butcher'){
    const u=g.i;
    if(u>5&&u<22)for(let j=0;j<2;j++){
     let q=[41+(j?1:0)*112+142*sin(PI*(u-6)/15),-18-j*68];g.band(g.muzzle,q,3,G,10);
     g.pen(q,add(q,-24,-21),8,S,23,'thorn');if(u>9)g.hit(q,31,31)
    }
  }
  // Belly flop • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='belly'){
    const u=g.i,[dx,alt]=key(2,{belly:[[4,0,0],[8,16,57],[12,79,74],[16,130,0],[20,130,0],[24,130,0]]});
    if(u>=13&&u<=17)g.hit(gut,84,76);if(u>=16&&u<=19)for(let j=-5;j<=7;j++){
      let p=[j*13,-4];g.pen(p,add(p,j*2,-11-8*sin(u+j)),9,j%2?G:E,3,'thorn');g.hit(p,15,17)
    }if(u>=19)g.rule='fragile'
    g.advance=round(dx);g.move(0,-alt)
  }
}
