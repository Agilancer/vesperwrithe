// Last Hieroglyph • two scroll rollers lift a folding lectern. An ibis nib strikes from its pivot.
import { forge } from './_print.mjs';
import { P, G, B, K, sin, round, add, mix, local, ease, polar, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('stacks',draw);

export function draw(g){
  const { w, walk, M, E, pen, jewel, ring, rose, key, mark, bones, contact, cut, band, flash, crystal }=g;
  // Blend into the authored contact positions before the active frames.
  const [dx,alt]=key(2,{page:[[4,0,0],[8,-10,53],[12,-76,78],[16,-132,38],[20,-137,14],[24,-137,0]]});
  if(g.p.name==='page')g.travel=dx;
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.26],[10,0.6],[11,1],[14,1],[15,0.94],[17,0.56],[19,0]],
    drive:[[8,0],[9,0.13],[10,0.52],[11,1],[14,1],[15,0.90],[16,0.56],[19,0]]
  });

  const [fold,bow,nib]=key(3,{
    sweep:[[6,.43,-.18,-.6],[9,.23,-.46,-1.07],[12,.72,.7,.33],[15,1,.85,.6]],
    drive:[[7,.73,-.63,.12],[10,.62,.18,.09],[13,.77,1.25,.19],[16,.8,1.14,.26]],
    idle:[[6,0.14,-0.11,0.31],[11,-0.04,0.12,-0.29]],
    walk:[[7,0.09,0.063,0.198],[15,-0.055,-0.038,-0.121]],
    palimpsest:[[4,0.29,0.1,0.88],[7,-0.08,0.38,-0.35],[10,0.46,0.51,0.69],[13,0.03,0.65,-0.9],[16,0.43,1,0.4],[21,-0.27,-0.3,-1.04],[28,0.33,-0.32,0.4],[34,0.65,0.24,0.19]],
    redact:[[9,0.84,-0.27,0.91],[13,-0.12,0.28,-0.7],[20,0.61,0.56,0.41]],
    page:[[4,0.83,0.17,0.87],[11,0.23,-0.34,-0.82],[15,-0.13,0.56,0.54],[20,0.46,0.24,-0.26]],
    signature:[[10,.91,-.39,1.1],[13,-.19,.14,-.94],[16,.52,.72,.5],[19,.29,-.12,-.27]],
    cast:[[7,.33,-.41,.33],[12,.01,.44,-.64]],
    arrival:[[0,1,-.48,.27]],
    spent:[[5,.58,.28,.3]],
    hurt:[[2,.28,-.63,-.5]],
    ascend:[[6,-.18,-.12,-.44]],
    fury:[[6,.62,.21,.43],[11,-.26,-.32,-.71]],
    death:[[4,.34,-.42,-.51],[11,1.4,.15,.67],[18,1.61,.33,1.2]]
  });

  let rear=[-69,-25],front=[29,-25],k=[-49+bow*25,-76+fold*32],desk=[-7+bow*51,-108+fold*61+3*sin(w)],n=add(desk,28+bow*30,-28+23*fold);
  if(lock){
    n=mix(n,add(contact(),-19,-12),lock)
  }
  n=clampTo(n,-39);
  desk=brace(n,desk,48);k=brace(desk,k,68);
  let Q=local(n,.06+.42*nib),point=Q(54,19);
  bones([rear,k,desk,n,point],[front,k]);
  flash(add(n,-31,-87),point,8,-29,G);
  pen(rear,front,23,M,1,'wire');
  for(let q of [rear,front]){
    jewel(q,27,P.bark);
    for(let r=7;r<=25;r+=6)ring(q,r,r,G);
    for(let l=0;l<6;l++)crystal(q,polar(q,l*1.047+g.travel/26,20),4,G);
    jewel(q,6,E);
    pen(q,k,16,M,3,'plate',.52)
  }
  const seam=mix(k,front,.56);
  band(k,seam,10,P.tide,6);
  band(seam,front,9,M,4);
  rose(seam,9,G,E);
  for(let [a,b] of [[rear,k],[k,desk],[desk,n]]){
    band(a,b,17,K,9);
    for(let j=0;j<5;j++)jewel(mix(a,b,j*.2),3,G);
    rose(a,11,G,P.tide)
  }
  for(let j=0;j<11;j++){
    let q=polar(desk,2.7+j*.18+bow*.3,67+8*sin(w+j));
    pen(desk,q,8,j%3?M:G,7,'fold');
    jewel(mix(q,desk,.23),4,P.tide);
    bones([desk,q])
  }
  pen(desk,n,14,G,3,'wire');
  cut(Q,M,-15,-15,2,-24,21,-13,24,4,-3,22,-19,13);
  for(let j=0;j<7;j++)pen(Q(-18+4*j,2),Q(-29+7*j,35-j),6,j%2?G:P.tide,4,'fold');
  pen(Q(6,-1),point,9,G,-9,'thorn');
  pen(Q(9,6),Q(48,18+6*fold),5,P.copper,-5,'thorn');
  jewel(Q(8,-7),8,G);
  jewel(Q(8,-7),5,K);
  jewel(Q(10,-8),3,E);
  ring(Q(-3,-29),16,16,G);
  jewel(Q(-3,-29),12,G);
  crystal(Q(-6,-17),Q(-28,-58),7,P.tide);
  g.inlay(desk);
  mark(Q(8,-7),point,-63,desk[0]+39,n[1]-15)
  // Crossed script
  if(g.p.name==='palimpsest'){
    const u=g.i;
    for(let j=0;j<3;j++){
     let a=[71+j*75,-29],birth=4+j*5,fire=20+(2-j)*5;
     if(u<birth||u>fire+4)continue;
     let R=local(a,j*.75),ink=u>=fire?E:G;
     if(u<birth+4)g.pen(point,a,3,P.tide,13,'wire');
     g.line(ink[5],R(-15,12),R(-8,-16),R(12,15),R(15,-11),R(-15,12));
     g.ring(a,20,20,ink);
     if(u>=fire){g.crystal(add(a,0,27),add(a,0,-106),15,E);g.hit(add(a,0,-33),24,125)}
    }
  }
  // Redaction
  if(g.p.name==='redact'){
    const u=g.i;
    if(u>=6&&u<=21){
     let y=u<15?-80:-21,stop=62+228*ease((u-(u<15?7:14))/5);
     g.line(E[3],[58,y],[290,y]);g.edge([58,y],[stop,y],7,E,u>=9);g.jewel([stop,y],9,G)
    }
  }
  // Page turn • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='page'){
    const u=g.i;
    if(u>4&&u<22)for(let j=0;j<5;j++){
     let q=[57+j*14,-27-j*19+9*sin(u+j)];g.pen(q,add(q,16,-13),8,B,3,'plate')
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
