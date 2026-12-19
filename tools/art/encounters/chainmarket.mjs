// Debt Collector • eight weight-bearing knees and a retractable bailiff’s hook paid out from a winch.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, max, min, round, add, mix, lerp, dist, arg, local, ease, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('chainmarket',draw);

export function draw(g){
  const { w, M, A, E, pen, dot, jewel, ring, rose, chain, foot:strideFoot, key, mark, bones, contact, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='scales')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1.9+phase),[reach,tuck]=[h*11*cos(v+phase*9),h*(15+9*sin(v+phase*9))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.14],[10,0.59],[11,1],[14,1],[15,0.71],[17,0.21],[19,0]],
    drive:[[8,0],[9,0.29],[10,0.72],[11,1],[14,1],[15,0.67],[16,0.21],[19,0]]
  });

  const [pay,lift,hook]=key(3,{
    sweep:[[6,-18,2,-38],[9,-25,-11,-86],[11,6,-5,-32],[14,23,18,16],[17,12,12,26]],
    drive:[[8,-23,26,4],[10,-2,18,12],[12,38,13,2],[16,45,19,4]],
    idle:[[4,-7,3,-13],[11,8,-5,9]],
    walk:[[5,-4.48,-1.71,-8.32],[13,2.73,1.05,5.07]],
    auction:[[6,-24,19,-43],[11,17,-13,-82],[16,32,15,-12],[21,-17,6,-71],[26,23,21,13],[32,-8,22,8]],
    levy:[[8,-11,12,-41],[13,26,24,15],[18,-9,-9,-62]],
    scales:[[5,22,21,14],[10,-9,3,-41],[15,-6,-8,-62],[21,31,27,11]],
    signature:[[10,-15,24,-51],[14,18,-17,-71],[17,36,28,19],[21,-7,9,-14]],
    cast:[[7,-18,-4,-17],[12,9,1,-41]],
    arrival:[[0,-23,37,17]],
    ascend:[[7,6,-12,-59]],
    fury:[[6,8,26,19],[12,-12,-14,-67]],
    hurt:[[1,-36,9,-22]],
    spent:[[5,7,19,11]],
    death:[[3,-27,-9,-32],[12,-42,52,37],[18,-51,65,47]]
  });

  let bag=[-45+pay*.43,-86+lift*(g.p.death?1:.69)+5*sin(w)],thorax=add(bag,57+pay*.26,14),mask=add(thorax,29,7+lift*.41),winch=add(thorax,9,21),j=add(winch,67+pay*.69,-2+hook*.78),angle=-.83;
  if(lock){
    j=mix(j,contact(),lock);
    angle=lerp(angle,arg(contact(),contact(3)),lock)
  }
  j=clampTo(j,-17);
  let F=local(j,angle),bend=F(24),tip=F(37,22);
  bones([bag,thorax,mask],[thorax,winch,j,bend,tip]);
  flash(add(mask,-56,-82),tip,9,-36);
  pen(bag,thorax,28,M,0,'wire');
  for(let l=0;l<8;l++){
    let a=mix(bag,thorax,l/7),f=foot(-128+l*27,.65+.1*l,16),k=add(f,14-4*l,-96+5*(l%3)+lift*.57),shin=mix(k,f,.74);
    bones([a,k,shin,f]);
    pen(a,k,9,M,3,'wire');
    pen(k,shin,7,l%2?G:S,-4,'plate',.41);
    jewel(k,8,G);
    pen(shin,f,6,M,2,'thorn')
  }
  jewel(bag,49,M,54);
  for(let j=0;j<7;j++)for(let l=0;l<5;l++){
    let q=add(bag,(l-2)*14+4*sin(j),-35+j*12+2*cos(l));
    if(dist(q,bag)>43)continue;
    let rim=l===0||l===4||!j||j===6;
    jewel(q,10,shade(M),8);jewel(q,8,rim?shade(G):G,6);
    ring(q,6,5,P.copper);
    dot(G[1],q,2,6)
  }
  for(let l=-1;l<2;l++)chain(add(bag,-36+l*9,-34),add(bag,35+l*9,-31),71-l*9,S);
  pen(thorax,mask,22,M,3,'wire');
  for(let j=-2;j<=2;j++){
    let q=add(mask,j*7,-10+2*abs(j));
    jewel(q,7,G);
    jewel(q,4,E);
    pen(add(q,0,10),add(q,9,29),5,B,-5,'thorn')
  }
  let slack=min(28,max(2,(109-dist(winch,j))*.36),-9-max(winch[1],j[1]));
  jewel(winch,10,K);g.ring(winch,9,9,G);jewel(winch,5,S);
  chain(winch,j,slack,S,4);
  rose(winch,14,G,A);
  band(F(-14),bend,6,G);
  pen(bend,tip,7,S,-7,'thorn');
  rose(j,7,G,E);
  g.inlay(winch);
  mark(mask,tip,bag[0]-38,mask[0]+14,bag[1]-41)
  // Coin guillotine
  if(g.p.name==='auction'){
    const u=g.i;
    if(u>=5&&u<18)g.rule='shell';
    for(let [x,t] of [[77,16],[198,20],[131,25],[251,29]]){
     if(u<t-10||u>t+4)continue;
     let y=-17-163*(1-ease((u-t+5)/5)),q=[x,y];
     g.chain([x,-212],q,0,S);g.jewel(q,17,G);g.ring(q,13,13,K);g.rose(q,10,G,E);
     g.ring([x,-3],19,3,E);
     for(const side of [-1,1]){
       const a=[x+side*20,-12],b=[x+side*13,-4];
       g.line(K[0],add(a,0,1),add(b,0,1));g.line(G[4],a,b);
       g.line(G[3],b,[x+side*4,-4])
     }
     if(u>=t-3&&u<=t+2)g.hit(q,33,33)
    }
  }
  // Debt collector
  if(g.p.name==='levy'){
    const u=g.i;
    if(u>4&&u<22){
     let q=[302-232*ease((u-10)/10),-27];g.band(tip,q,4,G,15);g.rose(q,19,G,E,7,-u*.4);
     if(u>=10){g.hit(q,41,43);g.rule='drain'}
    }
  }
  // Scale exchange • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='scales'){
    const u=g.i,[dx,alt]=key(2,{scales:[[4,0,0],[8,-92,37],[12,-97,13],[16,-52,49],[20,35,21],[24,77,0]]});
    if(u>=7&&u<16)g.rule='shell'
    g.advance=round(dx);g.move(0,-alt)
  }
}
