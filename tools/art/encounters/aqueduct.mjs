// King of the Weir • belly drag, paddle tail, independently hinged palate and mandible.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, abs, max, min, round, add, mix, local, ease, hinge, shade, clampTo } from './_engrave.mjs';
export const bake=()=>forge('aqueduct',draw);

export function draw(g){
  const { t, w, M, A, E, pen, jewel, foot:strideFoot, key, mark, bones, contact, cut, flash, crystal, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='surf')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(14*sin(v)-5),h*(10+6*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.11],[10,0.51],[11,1],[14,1],[15,0.85],[17,0.42],[19,0]],
    drive:[[8,0],[9,0.21],[10,0.65],[11,1],[14,1],[15,0.81],[16,0.42],[19,0]]
  });

  const [surge,pitch,bite]=key(3,{
    sweep:[[4,-11,9,.26],[8,-25,-14,.92],[10,8,-13,1.1],[13,28,26,-.05],[16,21,28,.01]],
    drive:[[6,-19,16,.34],[9,-29,19,.69],[12,41,14,.11],[15,43,19,.02]],
    idle:[[5,-4,-5,0.24],[13,7,4,0.08]],
    walk:[[6,-2.56,2.85,0.154],[14,1.56,-1.75,-0.094]],
    undertow:[[7,-19,-13,1.08],[12,39,16,0.92],[17,27,24,0.03],[21,-21,8,0.14],[27,-11,-16,1.13],[32,26,18,0.1]],
    deluge:[[9,-11,19,0.21],[13,22,-8,1.04],[20,29,13,0.17]],
    surf:[[6,-11,21,0.31],[10,12,-7,0.98],[17,31,21,0.21],[22,-7,14,0.79]],
    signature:[[9,-12,24,.18],[12,8,-11,1.06],[15,23,21,0],[17,-9,-4,.8],[20,35,22,-.03]],
    cast:[[8,-14,13,.51],[12,13,-9,.87]],
    hurt:[[2,-29,-13,.5]],
    arrival:[[0,-31,23,.12]],
    spent:[[6,4,17,.11]],
    ascend:[[7,-9,-17,.92]],
    fury:[[6,25,19,.14],[11,-11,-13,1.16]],
    death:[[3,-16,-13,1],[11,4,37,.19],[18,8,45,.25]]
  });

  let keel=[surge*.4,-40+3*cos(w*2)+pitch*.33],pelvis=add(keel,-54,6),neck=add(keel,34+surge*.35,pitch*.42-12),n=add(neck,13,pitch*.3);
  if(lock){
    n=mix(n,add(contact(),-19,-13),lock)
  }
  let thrust=add(n,-20,-pitch*.21);
  keel=mix(keel,add(thrust,-44,10),.54);
  neck=thrust;
  const close=min(.005*pitch+.37*bite,Math.asin(min(1,max(-1,(-16-n[1])/65))));
  let Q=local(n,.005*pitch-.51*bite),L=local(n,close),beak=Q(67,1),jaw=L(64,10),tail=arc(pelvis,add(pelvis,-36,24),[-126,-13],[-179,-35+23*sin(w)]);
  bones([tail(1),tail(.75),tail(.5),tail(.25),pelvis,keel,neck,n,beak],[n,jaw]);
  flash(add(n,-11,-77),jaw,13,-17,A);
  for(let j=0;j<20;j++){
    let t=j*.05,q=tail(t);
    pen(q,tail(t+.07),21-17*t,A,1,'wire');
    crystal(q,add(q,-8,-39+21*t),7-j*.2,B)
  }
  for(let j=0;j<4;j++){
    let a=j<2?pelvis:neck,f=foot([-87,-42,10,55][j],[0,.5,.53,.03][j],11,2),k=clampTo(hinge(a,f,34,j<2?33:41,j<2?-1:1,j<2?.37:2.7),-12);
    pen(a,k,13,j%2?B:shade(B),-4,'wire');
    pen(k,f,9,j%2?A:shade(A),-3,'plate',.59);
    bones([a,k,f]);
    for(let l=0;l<3;l++)pen(add(f,-6+l*6,-9),add(f,7+7*l,-1),5,M,-4,'thorn')
  }
  pen(pelvis,neck,28,P.bark,-6,'wire');
  pen(neck,n,22,A,0,'wire');
  for(let j=0;j<12;j++){
    let q=mix(pelvis,neck,j/12);
    pen(add(q,-5,-22),add(q,2,18),8,j%2?B:shade(A),-3,'plate');
    crystal(add(q,0,-19),add(q,-11,-42-14*sin(j*.32)+(j%2)*8),j%2?6:8,j%2?shade(B):B)
  }
  for(let p of [pelvis,neck]){jewel(add(p,0,3),12,shade(A),10);pen(add(p,-9,3),add(p,8,9),7,M,-6,'plate');}
  cut(L,B,-7,-2,65,3,60,15,7,20,-10,9);
  cut(Q,M,-19,-15,-3,-27,14,-17,21,-11,58,-8,65,-14,72,-7,66,4,-9,3);
  for(let j=0;j<11;j++){
    let R=j%2?L:Q,v=j%2?-1:1;
    pen(R(9+j*5,4),R(12+j*5,4+v*(7+j%4)),3,B,0,'thorn')
  }
  for(let j=0;j<5;j++)crystal(Q(j*6-17,-12),Q(j*9-23,-38-(j%2)*11),6,G);
  jewel(Q(4,-11),7,K);
  jewel(Q(6,-12),4,E);
  jewel(Q(60,-6),3,K);
  g.inlay(mix(pelvis,neck,.56));
  mark(Q(6,-12),beak,pelvis[0]-16,n[0]+16,keel[1]-35)
  // Flash flood
  if(g.p.name==='undertow'){
    const u=g.i;
    if(u>=7&&u<31){
     let v=ease((u-7)/11)*ease((31-u)/11),p=[64+204*v,-6];
     for(let k=0;k<7;k++){
      let q=add(p,(u<19?-1:1)*k*8,0),a=add(q,(u<19?1:-1)*16,-(u<19?54:31)+3*k);
      g.pen(q,a,9,P.tide,-10,'plate');g.jewel(a,5,B);
      if(u>9&&k<5)g.hit(mix(q,a,.5),14,abs(q[1]-a[1]))
     }
    }
  }
  // Waterfall
  if(g.p.name==='deluge'){
    const u=g.i;
    if(u>4&&u<21){
     let x=243-171*ease((u-10)/10);g.ring([x,-6],27,5,E);
     if(u>=10)for(let z of [-1,1])g.edge([x+z*11,-184],[x+z*7,-6],9,E)
    }
  }
  // Undertow ride • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='surf'){
    const u=g.i,[dx,alt]=key(2,{surf:[[4,0,0],[8,-18,21],[12,53,61],[16,181,33],[20,252,18],[24,252,0]]});
    if(u>4&&u<24){
     g.pen([-74,-3],[62,-7],13,A,-5,'leaf');g.pen([-55,-2],[69,-18],8,E,-6,'leaf');
     g.pen([48,-8],[39,-32],7,B,17,'thorn');
     for(let j=0;j<8;j++){
      const q=[-51+j*16,-7-3*sin(u+j)];g.jewel(q,4,E);
      if(u>11)g.hit(q,18,14);
      if(j<4)g.jewel(add(q,-22,-14-6*sin(u+j)),2+j%2,B)
     }
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
