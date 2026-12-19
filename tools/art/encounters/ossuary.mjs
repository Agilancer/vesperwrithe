// The Saint Beneath • an ossified wheel lifts a cathedral arch. The ribs fan as the skull pitches down.
import { forge } from './_print.mjs';
import { P, B, K, PI, sin, cos, round, add, mix, local, ease, polar, shade, groundArc } from './_engrave.mjs';
export const bake=()=>forge('ossuary',draw);

export function draw(g){
  const { t, w, walk, M, E, pen, jewel, rose, key, mark, bones, contact, cut, flash, crystal, arc }=g;
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.12],[10,0.61],[11,1],[14,1],[15,0.84],[17,0.49],[19,0]],
    drive:[[8,0],[9,0.26],[10,0.72],[11,1],[14,1],[15,0.80],[16,0.49],[19,0]]
  });

  const [r,y,gape]=key(3,{
    sweep:[[5,.27,19,.41],[8,-.86,3,.84],[10,-.34,-7,1.11],[13,.94,104,.12],[16,.84,112,-.1]],
    drive:[[7,-.58,53,.7],[9,-1.04,68,1],[12,1.15,89,.43],[15,1.22,97,.24]],
    idle:[[8,0.11,17,0.22],[13,-0.07,6,-0.05]],
    walk:[[9,0.07,-9.69,0.141],[17,-0.043,5.95,-0.086]],
    cage:[[7,-0.47,69,0.2],[12,0.4,88,1],[16,0.79,24,0.8],[22,-0.11,-5,-0.18],[30,0.35,41,0.82],[33,0.15,52,0.53]],
    interment:[[7,0.16,37,0.29],[14,0.64,61,1.11],[18,-0.39,-7,0.17]],
    exhume:[[4,-0.37,47,0.32],[10,-0.24,21,0.81],[18,0.49,27,0.74],[22,0.4,52,0.32]],
    signature:[[9,-.5,64,.42],[12,-.17,33,.77],[15,.35,-11,1.16],[19,.71,37,.88]],
    cast:[[8,-.46,21,.71],[13,.51,0,1.27]],
    arrival:[[0,-.75,116,.1]],
    hurt:[[2,-.78,-7,.41]],
    spent:[[4,.33,49,.5]],
    ascend:[[7,-.04,-13,1.13]],
    fury:[[6,.38,38,.18],[10,-.44,-9,1.37]],
    death:[[3,-.22,3,1],[11,.26,122,.14],[18,.4,149,.42]]
  });

  let sacrum=[-37,-42],axis=[-47+r*41,-129+4*cos(w)+.48*y],n=[43+89*r,-167+y+4*sin(w)];
  if(lock){
    n=mix(n,add(contact(),-6,-10),lock)
  }
  let Q=local(n,.19*y/100),chin=groundArc(n,.28+.38*gape+.0019*y,54,-8),f=arc(sacrum,add(axis,-32,21),add(axis,5,-72),n);
  let path=[];
  flash(add(n,-118,-57),chin,19,-46);
  for(let l=0;l<16;l++){
    let t=l*PI/8+g.travel/43,a=polar(sacrum,t,38);
    pen(sacrum,a,9,M,4,'plate',.55);
    jewel(a,7,M)
  }
  rose(sacrum,20,K,E);
  for(let j=0;j<9;j++){
    let a=add(sacrum,-j*12,16+8*sin(w+j*.4));
    pen(a,add(a,-22,6),14-j,M,3,'plate');
    crystal(a,add(a,-8,-39+j*3),7,M)
  }
  for(let j=0;j<16;j++){
    let t=j/16,q=f(t),k=f(t,-26-9*sin(t*3)),end=groundArc(q,.82-.45*t-.27*gape+.09*sin(w-j*.26),28+27*sin(t*3.4),-8);
    path.push(q);
    pen(q,f(t+.09),15,K,0,'wire');
    pen(q,k,10,M,4,'thorn');
    if(j<13){
      pen(q,end,9-j*.27,j<4?shade(M):M,-11-6*sin(t*3.4)-3*gape,'thorn');
      bones([q,end])
    }
    jewel(q,12,M,10);
    jewel(q,5,E)
  }
  bones([...path,n],[n,Q(58,1)],[n,chin]);
  pen(n,chin,11,M,13,'plate',.65);
  cut(Q,M,-27,-13,-2,-31,23,-22,27,-11,56,-8,61,5,54,11,28,5,14,16,-10,16,-28,7);
  for(let j=0;j<3;j++)pen(Q(-8-j*6,-14),Q(-28-17*j,-62+17*j),10,B,-11,'thorn');
  pen(Q(-14,-6),Q(21,-10),10,K,5,'plate');
  jewel(Q(9,-5),5,E);
  jewel(Q(47,-1),5,K,3);
  for(let j=0;j<7;j++){
    let q=Q(25+j*5,4+j*.61);
    pen(q,add(q,-2,9+7*(j%3===0)),3,B,-1,'thorn');
    jewel(mix(n,chin,.5+j*.07),3,B)
  }
  g.inlay(sacrum);
  mark(Q(9,-5),Q(55,11),-68,n[0]+18,n[1]-19)
  // Bone gaol
  if(g.p.name==='cage'){
    const u=g.i;
    for(let z of [-1,1])for(let k=0;k<3;k++){
     const start=10+3*k,base=[143+z*(119-k*32),-2],rise=ease((u-start)/5)*ease((35-u)/6);
     if(u>=start-8&&u<34)g.ring(base,10,3,P.violet);
     if(!rise)continue;
     let spur=add(base,-z*13*rise,-(125-26*k)*rise);
     g.pen(base,spur,12,B,-z*13,'thorn');g.jewel(add(base,0,-5),9,M);
     if(rise>.32)for(let j=1;j<=5;j++)g.hit(add(mix(base,spur,j/5),-z*13*sin(PI*j/5),0),17,23)
    }
  }
  // Grave swallow
  if(g.p.name==='interment'){
    const u=g.i;
    if(u>5&&u<20){
     let span=68*(1-ease((u-11)/5));
     for(let z of [-1,1]){
      let a=[91+z*span,-5],b=add(a,z*13,-79);
      g.pen(a,b,12,B,-z*14,'thorn');if(u>=11)g.edge(a,b,6,E)
     }
    }
  }
  // Coffin procession • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='exhume'){
    const u=g.i,[dx,alt]=key(2,{exhume:[[4,0,0],[8,21,26],[12,55,26],[16,94,26],[20,139,26],[24,139,0]]});
    if(u>4&&u<24)for(let j=-2;j<=2;j++){
     let q=[j*27,-2];g.pen(q,add(q,-17,-28),9,B,4,'thorn')
    }
    if(u>=8&&u<20)g.rule='shell'
    g.advance=round(dx);g.move(0,-alt)
  }
}
