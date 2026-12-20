// Prismback • six splayed limbs. A telescoping tongue fires as the dorsal geodes turn.
import { forge } from './_print.mjs';
import { P, K, I, PI, TAU, sin, cos, max, round, add, mix, local, ease, hinge, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('lab',draw);

export function draw(g){
  const { w, M, A, E, pen, line, dot, jewel, foot:strideFoot, key, mark, bones, contact, cut, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='squirt')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(9+12*cos(v+phase*5)),h*(12+8*sin(v+phase*5))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.16],[10,0.53],[11,1],[14,1],[15,0.71],[17,0.16],[19,0]],
    drive:[[8,0],[9,0.21],[10,0.61],[11,1],[14,1],[15,0.67],[16,0.16],[19,0]]
  });

  const [press,spit,fan]=key(3,{
    sweep:[[6,-4,-21,.24],[9,-13,8,1],[11,4,43,.72],[14,23,71,-.24],[16,19,54,-.49]],
    drive:[[5,12,-9,-.46],[8,21,-26,-.79],[12,8,72,1.06],[15,14,74,.87]],
    idle:[[8,4,7,0.39],[12,-5,-2,-0.21]],
    walk:[[9,2.56,-3.99,0.25],[17,-1.56,2.45,-0.152]],
    splitter:[[5,15,-11,-0.54],[10,-11,12,1.14],[14,14,34,0.67],[18,6,46,0.89],[25,-9,9,1.15],[31,21,-11,-0.78]],
    retort:[[6,18,-9,-0.61],[11,-6,23,1.13],[19,2,33,0.64]],
    squirt:[[4,19,-6,-0.69],[7,-7,19,1.12],[14,2,31,0.71],[19,14,-3,-0.41]],
    signature:[[10,22,-10,-.81],[13,-9,21,1.24],[18,1,37,.79]],
    cast:[[6,21,2,-.21],[12,-7,19,.9]],
    hurt:[[1,-12,-24,-.76]],
    arrival:[[0,29,-9,-.86]],
    spent:[[4,21,11,-.52]],
    ascend:[[8,-14,7,1.1]],
    fury:[[7,17,-11,-.79],[11,-11,25,1.26]],
    death:[[4,9,28,.67],[11,34,-12,-1],[18,44,-22,-1.4]]
  });

  let belly=[spit*.12,-50+press*(g.p.death?1:.22)+2*sin(w)],n=add(belly,40-spit*.13,3+press*.12),Q=local(n,press*.011),palate=Q(22,7),bud=add(palate,max(12,spit*.72),6-14*fan);
  if(lock){
    bud=mix(bud,contact(-1),lock)
  }
  bud=clampTo(bud,-10);
  let tail=add(belly,-133,5+13*sin(w));
  bones([tail,belly,n,palate,bud]);
  flash(add(n,-8,-30),bud,9,10);
  pen(belly,tail,23,A,18,'thorn');
  for(let l=0;l<6;l++){
    if(l===3)pen(add(belly,-49,1),n,23,A,-3,'wire');
    let z=l%3,far=l<3,a=add(belly,-41+z*35+(far?-7:8),-2),
        f=foot(-81+z*55+(far?0:27),.775+z*.2+(far?0:.1),10),
        k=clampTo(hinge(a,f,35,33,z===2?1:-1,z===2?2.56:.58),-14);
    pen(a,k,9,far?shade(A):A,-3,'wire');
    pen(k,f,7,far?shade(M):M,3,'wire');
    jewel(k,7,far?shade(A):A);if(!far)jewel(k,4,M);
    bones([belly,a,k,f]);
    for(let j=0;j<3;j++)pen(f,add(f,j*7-4,-1-j%2*3),3,far?shade(E):E,-3,'thorn')
  }

  for(let j=0;j<17;j++){
    let q=mix(tail,belly,.15+j*.063),tip=add(q,-14+j*.79+fan*(j-9)*2,-(18+48*Math.exp(-((j-12)**2)/17)+8*cos(j*3))*(1+.22*fan));
    crystal(q,tip,6+(j%3===1?5:1)+j*.22,j%3?E:M);
    jewel(q,7,A);
    bones([q,tip])
  }
  for(let j=0;j<6;j++){
    let q=Q(-16,1),end=Q(-36-j*3,-38+j*9+7*sin(w+j));
    pen(q,end,5,E,6,'leaf');
    for(let l=0;l<5;l++){
      let b=mix(q,end,l*.19);
      pen(b,add(b,-2,-8),2,M,1,'thorn')
    }
  }
  pen(palate,bud,5,E,4,'wire');
  crystal(add(bud,-16,1),bud,8,E);
  cut(Q,M,-19,-11,4,-19,23,-10,33,4,14,5,26,14,4,19,-18,12);
  jewel(Q(9,-7),9,A);
  jewel(Q(10,-8),6,E);
  dot(I,Q(11,-8),2,8);
  line(K[1],Q(11,4),Q(30,4));
  g.inlay(belly);
  mark(Q(9,-7),bud,belly[0]-51,n[0]+18,belly[1]-47)
  // Crystal prism
  if(g.p.name==='splitter'){
    const u=g.i;
    if(u>=4&&u<=29){
     let prism=[145,-76],s=17*ease((u-3)/6);
     g.crystal(add(prism,0,s),add(prism,0,-s),s,E);
     g.pen(bud,prism,3,P.rose,0,'wire');
     if(u<14)g.rule='fragile';
     for(let z of [-1,1]){
      let edge=[271,-74+z*(33+23*sin((u-13)*.28))];
      g.line(E[2],prism,edge);
      if(u>=14&&u<27){g.pen(prism,edge,5,E,0,'wire');for(let j=1;j<=10;j++)g.hit(mix(prism,edge,j/10),12,10)}
     }
    }
  }
  // Alchemical reflux
  if(g.p.name==='retort'){
    const u=g.i;
    if(u>4&&u<=20)for(let j=0;j<3;j++){
     let f=ease((u-5-j*2)/8);
     let q=mix(bud,[42+j*88,-6],f);q[1]-=sin(f*PI)*66;g.jewel(q,11,E);
     if(f>.94){g.ring(q,34,7,E);g.hit(q,65,13)}else if(f>.35)g.hit(q,20,21)
    }
  }
  // Jet recoil • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='squirt'){
    const u=g.i,[dx,alt]=key(2,{squirt:[[4,0,0],[8,-73,34],[12,-121,23],[16,-148,5],[20,-167,19],[24,-182,0]]});
    if(u>=5&&u<15)g.edge(bud,add(bud,69,21),7,E)
    g.advance=round(dx);g.move(0,-alt)
  }
}
