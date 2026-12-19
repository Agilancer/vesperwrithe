// Gilded Goliath • two axle blocks, guided pistons, smokestacks and a segmented stamping trunk.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, min, round, add, mix, local, ease, hinge, shade, groundArc } from './_engrave.mjs';
export const bake=()=>forge('foundry',draw);

export function draw(g){
  const { t, w, walk, M, A, E, pen, jewel, ring, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='piston')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/12,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.5+phase),[reach,tuck]=[h*.13*-x,h*(16+6*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.23],[10,0.64],[11,1],[14,1],[15,0.94],[17,0.63],[19,0]],
    drive:[[8,0],[9,0.13],[10,0.57],[11,1],[14,1],[15,0.90],[16,0.63],[19,0]]
  });

  const [tilt,y,raise]=key(3,{
    sweep:[[5,.18,10,32],[8,-.25,4,-92],[11,.14,16,-36],[13,.4,31,27],[16,.35,35,31]],
    drive:[[8,-.17,24,8],[10,.11,19,3],[13,.27,15,-17],[16,.36,21,-10]],
    cast:[[7,.22,19,31],[12,-.16,-6,-77]],
    idle:[[6,0.04,9,12],[12,-0.07,-4,-16]],
    walk:[[7,0.026,-5.13,7.68],[15,-0.016,3.15,-4.68]],
    riveter:[[6,-0.18,8,-72],[11,0.28,24,24],[16,-0.12,5,-42],[20,0.4,32,21],[26,-0.23,-4,-73],[30,0.29,28,24],[36,0.04,19,8]],
    slag:[[9,-0.24,1,-64],[14,0.39,32,19],[19,0.32,29,14]],
    piston:[[5,0.17,34,17],[10,-0.21,-5,-64],[14,0.14,11,-22],[17,0.36,33,19]],
    signature:[[10,.14,34,20],[12,-.27,-5,-74],[16,.32,32,21],[18,.02,9,-23],[20,.42,32,21]],
    arrival:[[0,.36,39,24]],
    spent:[[6,.28,31,21]],
    ascend:[[8,-.24,-8,-67]],
    hurt:[[1,-.33,9,-52]],
    fury:[[6,.29,23,29],[12,-.22,-5,-87]],
    death:[[4,-.12,24,-14],[12,.55,69,22],[18,.67,82,39]]
  });

  const pivot=[tilt*41,-89+y*(g.p.death?1:.51)+3*cos(w*2)],F=local(pivot,tilt),front=F(41),rear=F(-48),n=F(76,-18),Q=local(n,tilt*.71),snout=Q(23,4);
  let hammer=groundArc(snout,min(1.43,1.03+raise*.017+tilt*.28),71,-14);
  if(lock){
    hammer=mix(hammer,contact(1),lock)
  }
  const bend=hinge(snout,hammer,42,39,-1,-.33);
  const f=arc(snout,mix(snout,bend,.94),mix(hammer,bend,.84),hammer);
  bones([rear,pivot,front,n,snout,f(.25),f(.5),f(.75),hammer]);
  flash(add(snout,-5,-21),add(hammer,26,0),13,-26,G);
  for(let j=0;j<4;j++){
    let a=j<2?rear:front,f=foot([-89,-37,19,74][j],[0,.5,.5,0][j],13,2),k=add(f,-2,-23),shaft=add(a,(j%2?14:-15),-14),far=j===0||j===2,metal=far?shade(G):G;
    bones([a,shaft,k,f]);
    band(shaft,k,11,far?shade(S):S,5);
    pen(shaft,mix(shaft,k,.57),15,far?shade(M):M,0,'wire');
    jewel(k,14,metal,6);
    pen(k,add(f,0,-9),16,metal,0,'wire');
    pen(add(f,-16,-3),add(f,17,-3),5,P.bark,0,"wire");
    for(let z=-1;z<2;z++)pen(add(f,z*9,-17),add(f,z*10,-3),7,z?(far?shade(M):M):metal,0,'plate',.55)
  }
  for(let j=-1;j<=1;j++){
    let a=F(-15+28*j,-18),b=F(-28+28*j,-92+16*abs(j));
    band(a,b,11,K,6);
    jewel(b,12,G,6);
    for(let l=-1;l<=1;l++)pen(b,add(b,l*6-4,-22+7*sin(2*w+j+l)),5,E,4,'leaf')
  }
  pen(rear,front,38,M,-8,'wire');
  for(let j=0;j<5;j++)pen(F(-32+j*13,-32),F(-32+j*13,29),10,j%2?G:A,-5,'plate',.5);
  for(let q of [rear,front]){
    jewel(q,31,M);
    ring(q,26,26,G);
    rose(q,20,G,E,10,walk?w:0)
  }
  pen(front,n,24,G,0,'wire');
  cut(Q,G,-24,-17,-8,-31,17,-29,33,-10,26,12,4,24,-24,18);
  pen(Q(-17,-9),Q(23,-13),8,M,-4,'plate');
  jewel(Q(14,-6),7,K);
  jewel(Q(15,-7),4,E);
  for(let j=0;j<15;j++){
    let t=j/15;
    pen(f(t),f(t+.08),12-4*t,j%3?M:S,0,'wire')
  }
  pen(Q(-7,9),Q(53,3),9,B,21,'thorn');
  band(add(hammer,-22,0),add(hammer,26,0),11,G,6);
  rose(hammer,11,A,E);
  g.inlay(pivot);
  mark(Q(14,-6),hammer,rear[0]-24,n[0]+14,pivot[1]-45)
  // Walking foundry
  if(g.p.name==='riveter'){
    const u=g.i;
    for(let [x,at] of [[91,12],[238,21],[166,30]]){
     let v=u-at;if(v< -9||v>6)continue;
     let q=[x,-16-192*(1-ease((v+5)/5)*ease((6-v)/4))];
     g.line(E[5],[x-23,-2],[x+23,-2]);g.band([x,-232],q,8,S,7);
     g.pen(add(q,-23,0),add(q,23,0),14,G,0,'wire');g.rose(q,11,K,E);
     if(v>=-3&&v<=3)g.hit(q,48,28)
    }
  }
  // Molten pour
  if(g.p.name==='slag'){
    const u=g.i;
    if(u>8&&u<22){
     let q=[114,-6];g.edge(hammer,q,7,E,u>=12);
     let r=102*ease((u-12)/8);if(r>0)for(let j=-8;j<=8;j++){
      let p=add(q,j*r/8,2*sin(u+j));g.jewel(p,11-abs(j)*.6,P.red,7);g.jewel(p,7,E,5);
      if(j%3===0)g.pen(p,add(p,4,-13-6*sin(u+j)),4,E,-4,'thorn');
      g.hit(p,15,13)
     }
    }
  }
  // Piston launch • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='piston'){
    const u=g.i,[dx,alt]=key(2,{piston:[[4,0,0],[8,0,53],[12,42,72],[16,87,3],[20,87,0],[24,87,0]]});
    if(u>=15&&u<20){g.hit(hammer,64,56);g.spark(hammer,21,E)}if(u>=20)g.rule='fragile'
    g.advance=round(dx);g.move(0,-alt)
  }
}
