// Leech Bishop • accordion gullet, rear adhesive pad, irising dental rings.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, abs, min, round, add, mix, local, ease, polar, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('undercroft',draw);

export function draw(g){
  const { t, w, M, A, E, pen, line, jewel, foot:strideFoot, key, mark, bones, contact, cut, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='siphon')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[9*h*cos(v*2+phase*7),h*(12+9*sin(v+phase*4))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.19],[10,0.56],[11,1],[14,1],[15,0.77],[17,0.23],[19,0]],
    drive:[[8,0],[9,0.33],[10,0.73],[11,1],[14,1],[15,0.73],[16,0.23],[19,0]]
  });

  const [x,y,iris]=key(3,{
    sweep:[[5,5,12,.35],[8,-21,-27,1],[10,-7,-8,.81],[12,56,53,.62],[15,66,58,-.32]],
    drive:[[7,-46,13,.28],[9,-34,27,.71],[13,84,52,.19],[16,77,48,.71]],
    cast:[[8,-24,14,-.4],[12,15,-9,1.2]],
    idle:[[7,6,-9,0.31],[13,-8,8,-0.25]],
    walk:[[8,3.84,5.13,0.198],[16,-2.34,-3.15,-0.121]],
    drain:[[7,-33,26,-0.55],[11,-15,-13,1.19],[17,46,34,1.28],[22,52,27,0.83],[28,-36,14,-0.34]],
    thirst:[[6,24,9,0.76],[11,-29,-18,1.11],[19,8,14,-0.22]],
    siphon:[[4,-24,14,0.43],[9,26,-16,0.9],[16,34,3,1.02],[21,-18,9,0.11]],
    signature:[[8,-27,8,.32],[12,19,-21,1.04],[15,40,8,1.11],[19,-38,-7,-.38]],
    hurt:[[2,-36,-27,-.47]],
    arrival:[[0,-41,29,-.31]],
    spent:[[5,11,36,.21]],
    fury:[[4,-19,21,-.25],[10,4,-20,1.04]],
    ascend:[[8,-14,-22,.7]],
    death:[[5,18,31,.9],[12,-18,57,-.71],[18,-62,73,-.9]]
  });

  let pad=[-52,-26],gut=[-15+x*.38,-42+y*.27+4*cos(w)],mouth=[45+x,-78+y+4*sin(w)];
  if(lock){
    mouth=mix(mouth,add(contact(),9,-8),lock)
  }
  mouth=clampTo(mouth,-35);
  let Q=local(mouth,y*.004),f=arc(pad,add(gut,-79,-48),add(mouth,-51,-6),mouth);
  flash(add(mouth,-53,-102),Q(28,4),14,-23,A);
  for(let j=0;j<5;j++){
    let q=foot(-81+29*j,.18*j,10,2);
    let knee=add(q,5*j-12,-18-4*sin(w+j));
    pen(gut,knee,11,M,6-j*3,'wire');pen(knee,q,10,shade(A),-3,'wire');
    pen(add(q,-16,-3),add(q,15,-3),7,P.wine,-3,'plate');
    bones([gut,knee,q])
  }
  let path=[gut];
  for(let j=0;j<18;j++){
    let t=j/18,r=21+12*sin(t*3)+3*sin(2*w-j*.77),q=f(t);
    pen(q,f(t+.07),r,M,1,'wire');
    pen(f(t,-r),f(t,r),9,j%3?A:M,-9,'plate',.56);
    pen(f(t,-r*.81),f(t-.12,-r*1.54),7,A,2,'thorn');
    jewel(f(t,-9),4,B);
    path.push(q)
  }
  let mitre=Q(-8,-68);
  bones([...path,mouth],[mouth,mitre]);
  cut(Q,P.wine,-25,-7,-37,-46,-12,-72,12,-53,17,-14);
  line(G[4],Q(-23,-11),Q(-33,-46),Q(-12,-70),Q(10,-53),Q(15,-14));
  pen(Q(-9,-62),Q(-10,-23),3,G,0,'wire');
  pen(Q(-22,-48),Q(4,-47),3,G,0,'wire');
  jewel(mouth,31,A,35);
  jewel(mouth,24,K,27);
  for(let j=0;j<24;j++){
    let t=j*TAU/24+.3*iris,a=Q(25*cos(t),28*sin(t)),r=9+3*(j%2)+iris*6+2*sin(w+j),b=Q(r*cos(t+.19),r*sin(t+.19));
    pen(a,b,4,j%2?B:E,2,'thorn');
    if(j%4===0)bones([mouth,a,b])
  }
  jewel(mouth,5+4*iris,P.wine);
  g.inlay(mouth);
  mark(Q(-11,-47),mouth,-65,mouth[0]+23,min(-49,mouth[1]-31))
  // Blood draw
  if(g.p.name==='drain'){
    const u=g.i;
    if(u>=4&&u<12)g.rule='fragile';
    if(u>=4&&u<=27){
     const v=ease((u-10)/6)*ease((28-u)/6),bite=add(mouth,v*132,v*12);
     for(let j=-1;j<=1;j++)g.pen(mouth,add(bite,0,8*j),7,P.wine,8*j,'wire');
     g.ring(bite,21,22,E);
     for(let j=0;j<12;j++){let a=j*PI/6;g.pen(polar(bite,a,22),polar(bite,a+.26,9),4,B,2,'thorn')}
     if(u>=13&&u<24){g.rule='drain';g.hit(bite,38,40);for(let j=0;j<4;j++)g.jewel(mix(bite,mouth,((u+j*3)%12)/12),4,P.red)}
    }
  }
  // Blood well
  if(g.p.name==='thirst'){
    const u=g.i;
    if(u>=4&&u<=20)for(let j=0;j<3;j++){
     let q=[(j-1)*74,-17-31*abs(sin(.55*u+j))];g.ring(q,18,18,E);
     if(u>9){g.rule='drain';g.rose(q,15,M,E,8,u*.25);g.hit(q,32,32)}
    }
  }
  // Leech vault • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='siphon'){
    const u=g.i,[dx,alt]=key(2,{siphon:[[4,0,0],[8,27,46],[12,92,88],[16,181,85],[20,218,22],[24,218,0]]});
    if(u>=12&&u<=21){g.rule='drain';g.edge(mouth,add(mouth,-23,47),8,P.red)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
