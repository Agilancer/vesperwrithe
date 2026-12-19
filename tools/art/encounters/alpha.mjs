// Glassfang • stalking snow cat. The scapula slides before the canines close onto the floor.
import { forge } from './_print.mjs';
import { B, K, S, PI, TAU, sin, cos, atan2, abs, min, round, add, mix, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('alpha',draw);

export function draw(g){
  const { w, M, A, E, pen, jewel, foot:strideFoot, key, mark, bones, contact, cut, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='bound')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:abs(sin(PI*(g.t*24-4)/(g.t*24<12?8:8)));
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(x>0?18:-14)*cos(v-.8),h*(13+11*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.08],[10,0.49],[11,1],[14,1],[15,0.89],[17,0.27],[19,0]],
    drive:[[8,0],[9,0.19],[10,0.58],[11,1],[14,1],[15,0.85],[16,0.27],[19,0]]
  });

  const [wind,drop,open]=key(3,{
    sweep:[[5,-.13,16,.33],[8,-.68,-14,.62],[10,.11,5,1],[13,.96,72,.05],[16,.91,69,.21]],
    drive:[[6,-.4,27,.38],[8,-.79,31,.91],[11,.72,24,.73],[14,1.16,52,.16],[16,1,57,.29]],
    idle:[[5,-0.18,9,0.15],[12,0.16,-6,0.28]],
    walk:[[6,-0.115,-5.13,0.096],[14,0.07,3.15,-0.058]],
    pounce:[[6,-0.79,41,0.37],[10,0.49,-10,0.96],[15,1.17,13,1.13],[19,0.92,56,0.12],[24,-0.32,26,-0.12],[28,-0.18,2,0.43]],
    howl:[[7,-0.69,31,0.32],[12,0.13,-9,0.86],[18,0.49,11,0.79]],
    bound:[[4,-0.56,33,0.31],[8,0.59,-7,0.78],[12,-0.43,36,0.14],[17,0.86,-4,0.74],[20,0.87,29,0.49]],
    signature:[[10,-.81,43,.47],[13,.15,-12,.91],[16,1.2,35,.66],[20,.37,12,.29]],
    cast:[[6,-.53,25,.51],[12,.48,-11,1.12]],
    arrival:[[0,-.61,28,.46]],
    hurt:[[2,-.77,-14,.26]],
    spent:[[6,.28,25,.47]],
    ascend:[[8,-.41,-17,.85]],
    fury:[[6,-.44,31,.38],[12,.16,-17,1.09]],
    death:[[4,-.19,-9,.7],[12,.36,68,.02],[18,.16,87,.18]]
  });

  let loin=[-53+13*wind,-63+4*cos(w)+drop*.2],rib=add(loin,57,drop*.33-12+4*sin(2*w)),scap=add(rib,19+17*wind,-12+7*sin(w)),n=add(scap,28+17*wind,-7+drop*.48);
  if(lock){
    n=mix(n,add(contact(),1,-21),lock)
  }
  if(!g.p.death)n=clampTo(n,-34-12*open);
  let shoulder=polar(n,PI+atan2(drop*.48-7,34),36);
  loin=brace(shoulder,loin,101);
  rib=brace(shoulder,mix(loin,shoulder,.69),34);
  scap=shoulder;
  let Q=local(n,drop*.003),jaw=polar(n,drop*.003+.33+.36*open,37),tail=arc(loin,add(loin,-89,58),[-154,-137+39*wind],[-183,-73+27*sin(w)]);
  bones([tail(1),tail(.8),tail(.6),tail(.4),tail(.2),loin,rib,scap,n,jaw]);
  flash(add(scap,-52,-36),Q(40,23),8,-19);
  for(let j=0;j<15;j++){
    let q=j/15;
    pen(tail(q),tail(q+.09),8-2*q,j%3?M:K,1,'wire')
  }
  for(let k=0;k<5;k++)pen(tail(1),add(tail(1),-23+k*6,-31+5*k),7,M,6);
  for(let z of [-1,1]){
    const fur=z===1?M:shade(M);
    let f=foot(-54+z*22,z>0?0:.5,15,2),heel=add(f,-13,-21),k=hinge(loin,heel,43,40,-1,.05);
    pen(loin,k,21,fur,-6,'plate',.6);
    pen(k,heel,11,fur,3,'wire');
    pen(heel,f,9,fur,4,'wire');
    bones([loin,k,heel,f]);
    let paw=foot(34+z*24,z>0?.5:0,16,2),root=add(scap,z===1?0:-22,-2),e=clampTo(hinge(root,paw,53,50,1,2.66),-19);
    pen(root,e,15,fur,-4,'wire');
    pen(e,paw,11,fur,2,'plate',.71);
    bones([scap,root,e,paw]);
    for(let a of [paw,f])for(let l=0;l<3;l++)pen(add(a,l*5-7,-9),add(a,l*6+3,-1),5,z===1?B:shade(B),-3,'wire')
  }
  pen(loin,rib,27,M,4,'wire');
  pen(rib,scap,32,M,-3,'wire');
  pen(scap,n,21,B,0,'wire');
  for(let j=0;j<10;j++){
    let q=mix(scap,loin,j/10);
    pen(add(q,8,6),add(q,-16,-39+12*sin(j*.6)),9,j%2?S:M,-2,'thorn');
    pen(add(q,1,-16),add(q,-12,19),4,K,4,'thorn')
  }
  for(let j=0;j<8;j++)pen(add(n,-9,4),add(scap,-31+j*5,5+j*6),9,M,-7,'thorn');
  pen(n,jaw,10,M,4,'plate');
  cut(Q,M,-22,-13,-16,-37,0,-20,18,-17,24,-9,39,-4,36,8,15,9,1,16,-21,8);
  g.poly(K[2],Q(-18,-17),Q(-15,-31),Q(-7,-19));g.line(S[4],Q(-18,-20),Q(-16,-33));
  pen(Q(-10,-4),Q(22,-10),7,K,1);
  jewel(Q(12,-7),4,E,3);
  jewel(Q(35,-2),6,K,4);
  for(let j of [16,29])pen(Q(j,4),Q(j-3,32+4*open),5,B,-4,'thorn');
  g.inlay(mix(rib,scap,.45));
  mark(Q(12,-7),jaw,loin[0]-19,scap[0]+23,min(n[1]-18,rib[1]-23))
  // Glacier bound
  if(g.p.name==='pounce'){
    const u=g.t*30;
    g.move(0,-83*ease((u-6)/6)*ease((19-u)/7));
    if(u>=12&&u<=20){g.hit(jaw,54,38);g.pen(n,add(jaw,17,-7),6,E,9,'thorn')}
    if(u>=18&&u<26)for(let j=0;j<3;j++){
     let q=[-83-(u-18)*12+j*24,-3],tip=add(q,-13,-34+j*6);
     g.crystal(q,tip,10,A);g.hit(mix(q,tip,.5),19,29)
    }
  }
  // Frost howl
  if(g.p.name==='howl'){
    const u=g.i;
    if(u>3&&u<10)g.rule='fragile';
    if(u>8&&u<21)for(let z of [-1,1]){
     let q=[z*(40+18*(u-9)),-10];g.crystal(q,add(q,-z*21,-54),10,E);g.hit(add(q,0,-24),22,59)
    }
  }
  // Wolf bounds • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='bound'){
    const u=g.i,[dx,alt]=key(2,{bound:[[4,0,0],[8,89,33],[12,132,0],[16,202,28],[20,287,0],[24,287,0]]});
    if(u>=9&&u<=20){g.hit(jaw,45,32);g.spark(jaw,7,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
