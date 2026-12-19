// Verdigris Asp • hood struts open sideways. A travelling knot unspools up the cervical column.
import { forge } from './_print.mjs';
import { P, G, B, K, I, PI, sin, cos, abs, max, round, add, mix, local, ease, shade, groundArc } from './_engrave.mjs';
export const bake=()=>forge('approach',draw);

export function draw(g){
  const { t, w, M, E, pen, line, dot, jewel, rose, key, mark, bones, contact, cut, flash, arc }=g;
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.15],[10,0.58],[11,1],[14,1],[15,0.81],[17,0.25],[19,0]],
    drive:[[8,0],[9,0.21],[10,0.69],[11,1],[14,1],[15,0.77],[16,0.25],[19,0]]
  });

  const [reach,drop,flare]=key(3,{
    sweep:[[5,8,19,.31],[8,-37,-6,1],[10,14,31,.47],[13,88,93,-.56],[16,69,105,-.31]],
    drive:[[7,-45,39,.44],[9,-42,52,.12],[12,104,79,-.69],[15,111,83,-.39]],
    cast:[[8,-14,24,.63],[12,35,4,1.18]],
    idle:[[4,7,-8,0.29],[11,-6,12,0.08]],
    walk:[[5,4.48,4.56,0.186],[13,-2.73,-2.8,-0.113]],
    moult:[[5,-29,46,-0.43],[10,-44,9,1.15],[14,24,-12,0.73],[18,46,63,-0.52],[23,-32,26,-0.15],[27,-19,3,0.58]],
    venom:[[6,-32,18,0.9],[10,29,-6,1.08],[16,26,29,0.29]],
    coilrush:[[6,-36,31,0.7],[10,-22,5,1.14],[15,32,26,0.88],[20,-15,13,0.34]],
    signature:[[6,-19,31,.64],[9,-38,12,1],[13,16,-14,1.25],[17,35,38,.42],[21,-8,18,1]],
    arrival:[[0,-29,97,-.8]],
    spent:[[4,25,48,-.47]],
    hurt:[[1,-41,-7,-.73]],
    ascend:[[8,2,-12,.98]],
    fury:[[5,25,38,.26],[10,-9,-8,1.18]],
    death:[[4,-29,24,.62],[11,42,108,-.76],[18,54,129,-1]]
  });

  let base=[-16,-29],n=[27+reach+6*sin(w),-142+drop+4*cos(w)];
  if(lock){
    n=mix(n,add(contact(),-7,-4),lock)
  }
  let Q=local(n,.06+drop*.002),jaw=Q(36,11+flare*9),back=add(base,-40+reach*.61,drop*.36-55),bend=add(n,-94+reach*.59,-12-drop*.1),f=arc(base,back,bend,n);
  flash(add(n,-88,-64),Q(42,12),13,-23);
  for(let k=0;k<3;k++){
    let a=[-129+29*k,-11-k*10],b=[72-18*k,-13-k*8],path=arc(a,add(a,50,12),add(b,-43,-22),b);
    for(let j=0;j<24;j++){
      let q=path((j-g.travel/(201-47*k)*24%1)/24);
      q[1]+=sin(w+j*.55)*2;
      pen(add(q,-8,-7),add(q,7,16),k===0?9:12,k>0?shade(M):j%4?M:P.tide,-3,'plate',.52)
    }
    bones([base,a,path(.5),b])
  }
  for(let z of [-1,1]){
    let q=groundArc(n,PI-z*(.51+.34*flare),67,-17);
    for(let j=0;j<9;j++){
      let tip=groundArc(n,PI-z*(.24+.34*flare+j*.092),68+8*sin(j*.4),-14);
      pen(n,tip,8,z>0?shade(P.tide):j%3?P.tide:G,-4*z,'fold');
      jewel(mix(n,tip,.82),4,M)
    }
    bones([n,q]);
    rose(mix(n,q,.72),15,G,P.red,11)
  }
  let path=[];
  for(let j=0;j<23;j++){
    let t=j/23,q=f(t),r=25-6*t;
    pen(q,f(t+.071),r,M,0,'wire');
    pen(f(t,-r),f(t,r),8,j%4?M:G,-5,'plate',.4);
    jewel(f(t,-6),4,P.tide);
    jewel(f(t,7),6,B,4);
    path.push(q)
  }
  bones([...path,n],[n,jaw],[n,Q(46,0)]);
  pen(n,jaw,9,M,4,'plate',.62);
  cut(Q,M,-16,-12,8,-22,36,-16,47,-5,42,4,21,0,4,10,-21,2);
  for(let j=0;j<4;j++)pen(Q(2*j,-8),Q(-24+j*8,-32),5,G,4,'thorn');
  pen(Q(6,-6),Q(25,-12),6,K,2);
  jewel(Q(17,-9),5,P.sun);
  dot(I,Q(18,-9),2,6);
  for(let j of [23,34])pen(Q(j,-1),Q(j-1,19+4*flare),4,B,-4,'thorn');
  for(let z of [-1,1])line(P.red[4],jaw,add(jaw,17,3),add(jaw,26,6*z+5*sin(w*2)));
  g.inlay(n);
  mark(Q(17,-9),Q(45,4),-52,Math.max(33,n[0]+8),n[1]-13)
  // Shed skin
  if(g.p.name==='moult'){
    const u=g.i;
    if(u>=5&&u<=12)g.rule='shell';
    if(u>3&&u<26){
     const p=ease((u-4)/19),snout=[45+224*p,-117+98*ease((u-6)/8)];
     for(let j=0;j<=11;j++){
      let q=add(snout,-j*10,-7*sin(j*.56+u*.5)-11*j/11);
      g.ring(q,11,14-j*.55,j%2?P.jade:B,-.3)
     }
     g.cut(local(snout),B,-21,-10,5,-14,27,-3,24,5,-17,8);g.jewel(add(snout,6,-5),4,E);
     for(let z of [4,19])g.pen(add(snout,z,3),add(snout,z+2,16),4,B,1,'thorn');
     if(u>=12&&u<=24)g.hit(snout,44,25)
    }
  }
  // Venom skipping stones
  if(g.p.name==='venom'){
    const u=g.i;
    if(u>=7&&u<=22)for(let j=0;j<2;j++){
     let f=(u-7)/15,q=mix(g.muzzle,[287,-12],f);q[1]=-12-(81-j*26)*abs(sin(PI*(f*(j+2)+.5)))*(1-f*.42);
     g.rose(q,10,M,E,5,u*.4);if(u>=10)g.hit(q,22,20)
    }
  }
  // Sidewinder feint • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='coilrush'){
    const u=g.i,[dx,alt]=key(2,{coilrush:[[4,0,0],[8,-27,16],[12,48,31],[16,174,12],[20,137,18],[24,110,0]]});
    if(u>10&&u<18){g.hit(g.muzzle,42,34);g.spark(g.muzzle,12,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
