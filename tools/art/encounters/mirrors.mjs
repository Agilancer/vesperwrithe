// False Bride • glass palanquin. Folding legs carry the floating bust and a hinged looking glass.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('mirrors',draw);

export function draw(g){
  const { w, M, A, E, pen, dot, jewel, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='exchange')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.5+phase),[reach,tuck]=[h*(-x*.16+7*sin(v)),h*(19+12*cos(v+phase*5))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.23],[10,0.61],[11,1],[14,1],[15,0.8],[17,0.29],[19,0]],
    drive:[[8,0],[9,0.34],[10,0.71],[11,1],[14,1],[15,0.76],[16,0.29],[19,0]]
  });

  const [turn,drop,reach]=key(3,{
    sweep:[[5,.16,18,-19],[8,-.51,-4,-63],[11,.23,11,-13],[14,.79,21,14],[16,.64,26,21]],
    drive:[[7,-.16,23,13],[9,-.61,31,5],[12,.91,14,2],[15,1.02,18,9]],
    idle:[[6,0.12,4,-8],[13,-0.15,-3,7]],
    walk:[[7,0.077,-2.28,-5.12],[15,-0.047,1.4,3.12]],
    parallax:[[6,-0.46,17,-51],[10,0.25,-6,-42],[14,0.73,14,9],[20,-0.61,12,-36],[26,1.04,26,8],[30,0.54,16,1]],
    reflection:[[8,-0.27,11,-37],[11,0.54,23,14],[18,-0.13,-7,-64]],
    exchange:[[5,-0.23,17,-29],[10,0.16,-6,-64],[16,0.41,18,9],[20,-0.17,6,-39]],
    signature:[[9,-.32,19,-47],[12,.16,-9,-71],[15,-.14,9,-31],[18,.68,24,16],[21,-.28,13,-43]],
    cast:[[8,-.29,18,-17],[12,.14,-7,-53]],
    arrival:[[0,.29,36,11]],
    hurt:[[1,-.59,8,-34]],
    spent:[[5,.41,26,17]],
    ascend:[[8,-.28,-8,-54]],
    fury:[[7,.34,25,18],[12,-.22,-11,-62]],
    death:[[4,-.52,14,-16],[13,.97,69,31],[18,1.2,82,34]]
  });

  let dais=[turn*16-13,-54+drop*.61+3*cos(w)],bodice=add(dais,17,-12),s=polar(bodice,-1.46+turn*.59,41),n=add(s,7,-21),Q=local(n,.38*turn),comb=Q(-9,-16),mirror=clampTo(add(s,-52,21+reach*.31),-26),back=hinge(s,mirror,35,32,-1,1.2);
  bones([dais,bodice,s,n,comb],[s,back,mirror]);
  let prev=dais;
  for(let k=0;k<10;k++){
    let q=add(dais,-136+12*k,-13+11*sin(.39*k+w));
    pen(comb,q,11,k%3?shade(S):A,19,'fold');
    chain(q,prev,8,M,2);
    prev=q;
    bones([comb,q])
  }
  for(let k=0;k<6;k++){
    let a=add(dais,k*13-33,0),f=foot(-98+k*34,.75+.1*k,12),knee=add(f,-14+5*k,-67+drop*.45+5*cos(w+k)),ankle=add(f,-7,-22);
    bones([dais,a,knee,ankle,f]);
    crystal(a,knee,10,k%2?A:shade(A));
    crystal(knee,ankle,7,k%2?M:shade(M));
    pen(ankle,f,5,E,4,'thorn');
    rose(knee,8,G,E)
  }
  pen(add(dais,-57,-2),add(dais,45,-1),19,A,6,'plate');
  pen(bodice,s,16,A,-3,'fold',.41);
  pen(s,n,9,M,0,'wire');

  pen(s,back,8,shade(A),1,'wire');pen(back,mirror,6,S,1,'wire');
  jewel(mirror,17,G,24);
  jewel(mirror,14,E,21);
  crystal(add(mirror,-9,7),add(mirror,7,-17),5,M);
  cut(Q,B,-13,-12,9,-13,15,-1,10,4,8,12,-9,8);
  pen(Q(-12,-4),Q(13,-6),4,K,-1,'wire');
  jewel(Q(7,-4),2,E);
  g.line(B[4],Q(6,-1),Q(11,2),Q(8,3));
  g.line(B[1],Q(-7,6),Q(4,10),Q(8,10));
  dot(P.wine[4],Q(7,6),5,2);dot(B[5],Q(4,2),3,1);
  for(let j=-2;j<3;j++)rose(Q(j*6,-14-3*cos(j)),7,M,E,5);
  let j=add(s,43+12*turn,41+reach),a=-.53+.014*reach;
  if(lock){
    j=mix(j,contact(),lock);
    a=lerp(a,arg(contact(),contact(3)),lock)
  }
  let shoulder=brace(j,s,81),F=local(j,a),tip=F(45,17),e=hinge(shoulder,j,44,39,1,1.74);
  if(dist(s,shoulder)>1)pen(s,shoulder,10,A,-2,'wire');
  bones([s,shoulder,e,j,F(23),tip]);
  flash(add(s,26,-36),tip,9,-23);
  pen(shoulder,e,11,M,1,'plate',.49);
  rose(s,13,M,A);
  band(e,j,6,S);
  jewel(j,7,E);
  crystal(j,F(28),8,E);
  crystal(F(23),tip,6,M);
  for(let l=0;l<3;l++)crystal(F(l*6),F(l*8+10,-14),4,S);
  g.inlay(mirror);
  mark(n,tip,dais[0]-39,s[0]+18,n[1]-12)
  // False reflection
  if(g.p.name==='parallax'){
    const u=g.i;
    for(let z of [-1,1]){
     let k=u-(z>0?9:20);if(k< -5||k>10)continue;
     for(let side of [-1,1]){
      let p=[157+side*(82-67*ease(k/6)),-56],C=side===z?E:K;
      g.jewel(p,22,K,50);g.ring(p,22,50,C);g.crystal(add(p,-10,19),add(p,11,-23),7,C);
      if(side===z&&k>=2&&k<9){g.hit(p,32,91);g.spark(p,13,B)}
     }
    }
  }
  // Reflected thrust
  if(g.p.name==='reflection'){
    const u=g.i;
    if(u>3&&u<21){
     let x=243-115*ease((u-10)/6);
     g.ring([262,-79],28,72,E);g.crystal([263,-37],[x,-37],10,E);if(u>=12)g.edge([258,-37],[x,-37],6,E)
     if(u>6&&u<=12)g.rule='parry'
    }
  }
  // Through the glass • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='exchange'){
    const u=g.i,[dx,alt]=key(2,{exchange:[[4,0,0],[8,0,16],[12,103,28],[16,263,16],[20,263,0],[24,263,0]]});
    if(u>4&&u<20){g.ring(n,36,47,E);g.rule='shell';g.line(E[4],tip,add(tip,-54,0))}
    g.advance=round(dx);g.move(0,-alt)
  }
}
