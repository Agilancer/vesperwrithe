// Marshal Onyx • siege harness. Ballast counter-rotates below a tower hammer.
import { forge } from './_print.mjs';
import { G, B, K, S, I, PI, TAU, sin, cos, atan2, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('barracks',draw);

export function draw(g){
  const { p, w, walk, M, A, E, pen, line, jewel, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='march')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*2.4+phase),[reach,tuck]=[h*18*cos(v),h*(13+12*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.26],[10,0.67],[11,1],[14,1],[15,0.83],[17,0.37],[19,0]],
    drive:[[8,0],[9,0.12],[10,0.59],[11,1],[14,1],[15,0.79],[16,0.37],[19,0]]
  });

  const [x,y,r,a,u,v]=key(6,{
    sweep:[[6,-13,19,-.21,-.9,-26,-25],[8,-25,7,-.46,-.91,-53,-52],[10,3,-5,.21,-.51,14,-68],[13,24,17,.53,1.1,29,7],[16,27,29,.71,1.23,13,22]],
    drive:[[4,0,-3,-.1,-.1,3,-17],[8,-23,12,-.37,.46,-27,11],[11,12,12,.36,.84,33,4],[15,27,21,.52,1,28,11]],
    idle:[[9,1,7,0.1,0.25,4,-4],[13,-4,0,-0.12,-0.21,-8,-7]],
    walk:[[9,0.64,-3.99,0.064,-0.142,2.56,2.28],[17,-0.39,2.45,-0.039,0.087,-1.56,-1.4]],
    winch:[[6,-7,6,-0.26,-0.41,-29,-24],[11,16,10,0.31,0.73,26,7],[15,19,18,0.43,1.01,21,15],[21,-8,3,-0.23,-0.37,-16,-30]],
    bulwark:[[10,8,23,0.49,0.91,16,14],[14,18,9,0.26,0.21,33,-19],[18,-8,3,-0.29,-0.56,-28,-26]],
    march:[[5,-7,4,-0.26,-0.41,-13,-31],[11,9,22,0.41,0.91,16,12],[18,17,18,0.43,1.01,23,16],[21,6,11,0.21,0.54,14,9]],
    signature:[[7,10,29,.58,1.12,19,18],[12,-10,0,-.34,-.73,-34,-50],[16,22,6,.23,.14,39,-28],[20,-4,8,-.28,-.7,-23,-10]],
    cast:[[7,-14,17,.3,.39,-8,16],[12,9,-6,-.18,-.39,16,-46]],
    arrival:[[0,0,44,.53,.91,0,22]],
    spent:[[4,9,22,.4,.97,0,14]],
    fury:[[7,6,16,.22,.22,9,4],[12,-9,-7,-.32,-1.08,-42,-60]],
    ascend:[[8,-6,-5,-.34,-.14,-17,-37]],
    hurt:[[1,-14,9,-.4,.3,-39,9]],
    death:[[5,3,35,.41,.92,6,21],[12,10,70,1.04,1.43,-4,12],[18,13,75,1.38,1.56,1,18]]
  });

  let root=[x,-83+y*(p.death?1:.79)+(walk?4*cos(2*w):sin(w))],stern=polar(root,-1.55+r,62),helm=add(stern,12,-32),Q=local(helm,r*.5);
  let th=-.76+a,grip=add(stern,68+.28*u+24*ease(-v/47),42+.77*v);
  if(lock){
    th=lerp(th,arg(contact(),contact(-1))-PI/2,lock);
    grip=mix(grip,polar(mix(contact(),contact(-1),.5),arg(contact(),contact(-1))-PI/2,-94),lock)
  }
  if(!p.death){
    grip=clampTo(grip,min(-43,56*sin(th)-10));
    th=min(th,Math.asin(min(1,(-8-grip[1])/113))-atan2(35,106));
  }
  let F=local(grip,th),head=F(94),ballast=polar(root,PI+.32-.33*r-.14*sin(w),83);
  bones([ballast,root,stern,helm,Q(15,0)],[F(-56),F(-31),grip,head,F(94,30)]);
  flash(F(5,p.name==="drive"?-14:-96),F(101,27),20,-36,G);
  chain(stern,ballast,31,S,5);
  rose(ballast,18,S,A,11);
  for(let k=0;k<4;k++)pen(add(stern,0,k*9),add(stern,-108-k*7,k*15-6+sin(w-k)*9-r*40),9,A,17,'fold');
  for(let z of [1,-1]){
    let f=foot(z*34,z<0?.5:0,16,2),a=add(f,-5,-13),socket=add(root,z*16,0),k=hinge(socket,a,44,39,-1,.31);
    bones([root,socket,k,a,f]);
    pen(socket,k,19,K,-3,'wire');
    pen(k,a,17,z<0?shade(M):M,1,'plate',.56);
    pen(add(f,-19,-8),add(f,26,-4),10,z<0?shade(M):M,-6,'plate',.48);
    line(K[1],add(f,-17,-1),add(f,23,-1));
    for(let j=0;j<3;j++)pen(add(k,-13,j*7),add(k,16,j*7-3),7,j===0?G:S,5,'plate');
    crystal(k,add(k,22,-11),7,S)
  }
  pen(root,stern,39,M,2,'fold',.47);
  for(let k=0;k<7;k++){
    let q=mix(root,stern,k/7);
    pen(add(q,-30,-3),add(q,32,-7),10,k===1?G:M,12,'plate');
    jewel(add(q,13,5),3,G)
  }
  pen(stern,helm,22,K,0,'wire');
  cut(Q,M,-20,-19,5,-26,22,-13,17,-4,20,17,4,27,-19,14);
  for(let k=0;k<6;k++)band(Q(2+3*k,-7),Q(3+3*k,13-k),1.5,K,2);
  line(I,Q(-6,-5),Q(18,-7));line(E[5],Q(4,-5),Q(18,-7));g.dot(B[5],Q(13,-6),4,2);
  pen(Q(-22,-12),Q(24,-11),7,G,2,'plate');
  for(let j=0;j<5;j++)pen(Q(-6,-18),Q(-54-j*6,-43+j*9+9*sin(w-j*.24)),8,A,12,'fold');
  band(F(-56),F(100),5,K,21);
  rose(F(-56),8,G,A);
  for(let z of [-1,1]){
    let j=z<0?F(-31):grip,shoulder=brace(j,add(stern,20*z-(z>0?13*ease((53-dist(add(stern,20,5),j))/27):0),z<0?18:5),94),
        k=clampTo(hinge(shoulder,j,50,46,1,z<0?2.42:2.19),-20);
    if(dist(stern,shoulder)>18)pen(stern,shoulder,17,K,0,'wire');
    bones([stern,shoulder,k,j]);
    pen(shoulder,k,17,K,2,'wire');
    pen(k,j,14,z<0?shade(M):M,-3,'plate',.45);
    for(let l=0;l<3;l++)pen(add(shoulder,-24,8*l-10),add(shoulder,19,8*l-6),z<0?8:11,z<0?shade(l===1?G:M):l===1?G:M,-9,'plate');
    rose(shoulder,z<0?8:12,z<0?shade(G):G,A);
    band(polar(j,th,-10),polar(j,th,10),9,z<0?shade(S):S,4);
    for(let k=-1;k<=1;k++){
      let q=F(94+12*k,z*35);
      pen(head,q,10,M,4*k,'plate',.63);
      band(F(94+12*k,z*23),q,7,G,2)
    }
    pen(F(73,z*28),F(115,z*28),4,M,0,'wire')
  }
  rose(head,17,G,A,9);
  g.inlay(stern);
  mark(helm,head,root[0]-36,stern[0]+39,helm[1]-18)
  // Chain winch
  if(g.p.name==='winch'){
    const u=g.i;
    if(u<8)g.rule='shell';
    if(u>=7&&u<=22){
     let f=sin(PI*(u-7)/15),q=mix(head,[285,-24],f);
     for(let j=0;j<dist(head,q);j+=9)g.ring(mix(head,q,j/dist(head,q)),6,3,G,arg(head,q));
     g.rose(q,19,M,E,9,u*.32);g.hit(q,38,39)
    }
  }
  function shield(x,y,tilt,live){
    let V=local([x,y],tilt);
    cut(V,G,-26,-46,-3,-62,22,-47,19,18,3,59,-22,22);
    cut(V,M,-22,-43,-3,-55,18,-45,15,17,2,52,-18,20);
    for(let z of [-1,1])for(let j=-2;j<=1;j++)g.jewel(V(z*15,j*13-9),2,G);
    g.pen(V(0,-48),V(2,44),5,A,1,'plate');g.rose(V(0,0),17,G,E,8);
    if(live)g.hit(V(2,-1),41,103)
  }
  // Shield reprisal
  if(g.p.name==='bulwark'){
    const u=g.i;
    if(u>=3&&u<19){
     let x=86+77*ease((u-10)/5);
     if(u<11)g.rule='parry';
     shield(x,-65,-.04,u>=12)
    }
  }
  // Shield charge • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='march'){
    const u=g.i,[dx,alt]=key(2,{march:[[4,0,0],[8,17,9],[12,89,14],[16,169,11],[20,215,0],[24,215,0]]});
    if(u>=5&&u<19){g.rule='shell';shield(86,-62,.17,u>=9)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
