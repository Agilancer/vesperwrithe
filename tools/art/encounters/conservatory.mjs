// Vesper Orchid • kneeling rhizome, double-flexing pedicel and opposed sickle leaves.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, abs, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, brace } from './_engrave.mjs';
export const bake=()=>forge('conservatory',draw);

export function draw(g){
  const { t, w, M, A, E, pen, jewel, rose, foot:strideFoot, key, mark, bones, contact, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='rootwalk')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*2+phase),[reach,tuck]=[h*11*cos(v+phase*6),h*(9+8*sin(v+phase*6))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.22],[10,0.69],[11,1],[14,1],[15,0.82],[17,0.39],[19,0]],
    drive:[[8,0],[9,0.31],[10,0.75],[11,1],[14,1],[15,0.78],[16,0.39],[19,0]]
  });

  const [bend,bloom,fold]=key(3,{
    sweep:[[6,.12,-.43,-.61],[8,-.57,.08,-1.14],[11,.27,.91,-.24],[14,.91,.07,.87],[16,.72,-.28,.94]],
    drive:[[7,-.58,-.71,.45],[9,-.42,-.51,.74],[13,1.06,.49,.37],[15,.89,.77,.66]],
    idle:[[7,0.16,0.51,-0.14],[13,-0.19,-0.29,0.27]],
    walk:[[8,0.102,-0.291,-0.09],[16,-0.062,0.178,0.055]],
    germinate:[[7,-0.56,1.23,-0.91],[11,0.46,-0.62,0.63],[15,0.73,0.23,0.86],[20,0.22,1.12,-0.57],[27,-0.49,0.63,-0.82],[32,0.39,-0.51,0.52]],
    bramble:[[8,-0.39,-0.61,0.54],[12,0.42,1.09,-0.77],[18,0.49,0.86,0.16]],
    rootwalk:[[4,-0.29,-0.57,0.49],[9,0.31,0.81,-0.61],[15,-0.17,-0.41,0.67],[20,0.42,0.57,-0.26]],
    signature:[[10,-.41,-.92,.72],[13,.09,1.27,-1.04],[17,.51,1.18,-.28],[21,.37,.49,.41]],
    cast:[[8,.34,-.64,.14],[12,-.09,1.21,-.74]],
    hurt:[[2,-.81,-.47,-.81]],
    arrival:[[0,.84,-.84,.46]],
    spent:[[6,.58,-.31,.49]],
    ascend:[[8,-.26,.94,-.37]],
    fury:[[6,.33,-.91,.71],[12,-.15,1.16,-.74]],
    death:[[3,-.43,1,-.44],[12,1.64,-.57,.98],[18,1.86,-.84,1.21]]
  });

  let root=[-23+12*bend,-38+4*cos(w)],knot=polar(root,-1.87+bend,51),neck=polar(knot,-1.01+.56*bend,42),bud=add(neck,9,-21+7*bend);
  bones([root,knot,neck,bud]);
  let center=add(bud,6,1);
  for(let j=0;j<7;j++){
    let f=foot(-99+j*27,.70+.1*j,9),k=add(f,-8,-18-12*sin(j));
    bones([root,k,f]);
    pen(root,k,11,M,13-j*4,'plate',.37);
    pen(k,f,7,P.tide,-3,'thorn');
    jewel(k,6,A)
  }
  sickle(-1);
  band(root,knot,12,M);
  pen(knot,neck,10,M,-3,'wire');
  pen(neck,bud,11,K,-2,'wire');
  for(let j=0;j<7;j++){
    let q=mix(root,knot,j/7);
    pen(q,add(q,-101+j*11,9-j*8+9*sin(w-j)),14,M,17,'leaf')
  }
  for(let j=0;j<13;j++){
    let t=TAU*j/13+.36*bloom+.07*sin(w),q=polar(bud,t,33+17*bloom+6*(j%2));
    pen(bud,q,12,j%3?A:P.wine,10,'leaf');
    bones([bud,q])
  }
  rose(bud,22,P.wine,G,11);
  jewel(center,8,K,13);
  jewel(center,3,E,9);
  function sickle(z){
    let socket=mix(knot,neck,z>0?.3:.69),el=add(socket,29+z*8,5-14*fold*z),j=add(el,29+bend*12,41+35*fold*z),a=-1.23+fold*z;
    if(z>0&&lock){
      j=mix(j,contact(),lock);
      a=lerp(a,arg(contact(),contact(3)),lock)
    }
    if(z<0){j=add(j,-43,-10);a-=1.02}
    let rootJoint=brace(j,socket,108),bark=z>0?M:shade(M),edge=z>0?A:shade(A);
    el=hinge(rootJoint,j,47,63,-1,-.67);
    let F=local(j,a),hook=F(32),tip=F(59,18);
    bones([knot,socket,rootJoint,el,j,hook,tip]);
    if(z>0)flash(add(j,-19,-59),tip,9,-41);
    if(dist(socket,rootJoint)>1)pen(socket,rootJoint,10,M,0,'wire');
    pen(rootJoint,el,9,bark,3,'wire');
    pen(el,j,11,bark,7,'plate',.33);
    jewel(j,7,G);
    if(z>0){pen(j,hook,10,K,-3,'plate',.39);pen(hook,tip,8,K,-7,'thorn')}
    pen(j,hook,8,edge,-3,'plate',.34);
    pen(hook,tip,6,edge,-7,'thorn');
    for(let l=0;l<4;l++)pen(F(l*8),F(l*8+6,10),3,z>0?B:shade(B),1,'thorn')
  }
  sickle(1);
  g.inlay(bud);
  mark(bud,center,root[0]-33,neck[0]+39,min(-53,bud[1]-19))
  // Thorn nursery
  if(g.p.name==='germinate'){
    const u=g.i;
    if(u>4&&u<14)g.rule='fragile';
    for(let j=0;j<5;j++){
     let t=22-3*abs(j-2),q=[51+j*51,-9],h=53*ease((u-t+2)/5)*ease((32-u)/6);
     if(u<5+j||u>32)continue;
     let flower=add(q,0,-h);
     g.pen(q,flower,6,M,4,'wire');g.rose(flower,8+h*.19,A,E,7,u*.1);
     if(h>18)g.hit(flower,26,28)
    }
  }
  // Briar wheel
  if(g.p.name==='bramble'){
    const u=g.i;
    if(u>=5&&u<22)for(let j=0;j<5;j++){
     let q=polar([63,-106],j*TAU/5+u*.31,99*ease((u-5)/6));g.pen(center,q,5,M,12,'wire');
     g.rose(q,14,A,E,7,u*.4);if(u>9)g.hit(q,29,29)
     if(j===4){rose(bud,22,P.wine,G,11);jewel(center,8,K,13);jewel(center,3,E,9)}
    }
  }
  // Walking roots • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='rootwalk'){
    const u=g.i,[dx,alt]=key(2,{rootwalk:[[4,0,0],[8,24,24],[12,57,36],[16,89,22],[20,117,26],[24,132,0]]});
    for(let j=-1;j<=1;j++){
     let q=[j*51+24*cos(u*.52+j),alt];g.pen(root,q,8,M,15*j,'thorn')
     if(u>8&&u<20)g.hit(q,24,23)
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
