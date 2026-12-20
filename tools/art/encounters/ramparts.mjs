// Tempest Matriarch • storm eagle. The near wing folds at two joints and spears with three primary feathers.
import { forge } from './_print.mjs';
import { G, B, K, S, PI, TAU, sin, cos, round, add, mix, local, ease, hinge, polar, shade, clampTo, groundArc } from './_engrave.mjs';
export const bake=()=>forge('ramparts',draw);

export function draw(g){
  const { w, M, A, E, pen, jewel, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='talons')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1.7+phase),[reach,tuck]=[h*14*cos(v),h*(21+13*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.21],[10,0.65],[11,1],[14,1],[15,0.93],[17,0.51],[19,0]],
    drive:[[8,0],[9,0.37],[10,0.74],[11,1],[14,1],[15,0.89],[16,0.51],[19,0]]
  });

  const [bank,press,fan]=key(3,{
    sweep:[[6,-.39,15,.33],[8,-.47,-9,1.06],[10,.11,-3,.73],[13,.97,34,-.51],[16,1.14,39,-.83]],
    drive:[[6,-.23,19,-.81],[9,-.63,37,-.41],[12,1.16,23,.27],[15,1.26,31,.18]],
    idle:[[5,0.11,6,0.29],[12,-0.14,-4,-0.33]],
    walk:[[6,0.07,-3.42,0.186],[14,-0.043,2.1,-0.113]],
    shear:[[5,-0.44,26,-0.64],[10,-0.53,-12,1.21],[14,1.01,31,-0.51],[20,-0.23,-12,1.17],[24,0.48,3,-0.19],[30,0.33,23,-0.49]],
    quills:[[6,0.22,27,-0.84],[10,-0.41,-14,1.08],[17,0.52,19,-0.36]],
    talons:[[4,0.23,29,-0.89],[8,-0.42,-12,1.04],[14,0.56,17,-0.29],[19,-0.34,-9,1.11],[22,0.27,17,-0.46]],
    signature:[[9,.26,32,-.93],[12,-.46,-17,1.21],[16,.63,19,-.38],[19,-.17,-6,.91]],
    cast:[[7,-.27,23,-.71],[12,.6,-14,.89]],
    hurt:[[2,-.81,11,.67]],
    arrival:[[0,.73,46,-.9]],
    spent:[[6,.51,26,-.52]],
    ascend:[[7,-.21,-19,1.18]],
    fury:[[6,.38,29,-1],[12,-.21,-16,1.26]],
    death:[[4,-.57,3,.81],[12,1.29,79,-.96],[18,1.61,93,-1.24]]
  });

  let pelvis=[-17+bank*23,-68+press*.57+3*sin(2*w)],keel=polar(pelvis,-1.27+.69*bank,53),n=add(keel,24,-23+press*.34+4*sin(w)),Q=local(n,bank*.34),far=polar(keel,PI+.67+.48*fan-.09*cos(w),78);
  let wrist=clampTo(add(keel,36+20*bank,38-23*fan),-25);
  let jab=groundArc(wrist,.35+.16*bank,44,-13);
  if(lock)jab=mix(jab,contact(),lock);
  wrist=polar(jab,PI+.35+.16*bank-.12*lock,44);
  let e=clampTo(hinge(keel,wrist,47,51,1,2.18),-13);
  bones([pelvis,keel,n,Q(37,9)],[keel,far],[keel,e,wrist,jab]);
  flash(add(keel,-14,-64),add(jab,32,4),13,-47);
  for(let j=0;j<10;j++){
    let q=mix(far,keel,j/10),tip=groundArc(q,PI+.53-j*.14+.07*cos(w-j*.27),123-3*j,-5);
    pen(q,tip,12,shade(M),-16);
    pen(q,mix(q,tip,.64),10,shade(A),-14,'plate');
    crystal(q,mix(q,tip,.31),7,S);
    bones([q,tip])
  }
  pen(keel,far,12,A,7,'wire');
  rose(far,11,G,E);
  for(let j=0;j<8;j++)pen(pelvis,add(pelvis,-93-j*3,-8+9*j+12*sin(w-j*.18)),11,j%2?M:A,-11);
  for(let z of [1,-1]){
    let f=foot(31*z,z>0?0:.5,15,2),socket=add(pelvis,12*z,-1),
        k=polar(f,-2.11-.24*bank+.09*z,29),heel=clampTo(hinge(socket,k,38,32,-1,.1),-16);
    bones([pelvis,socket,heel,k,f]);
    pen(socket,heel,15,z<0?shade(M):M,-5,'plate',.45);
    pen(heel,k,8,z<0?shade(A):A,1,'wire');
    const nail=z>0?G:shade(G);
    band(k,f,7,nail);
    // Three weight-bearing toes and an opposed hallux. Fold inward on lift.
    const fold=ease((-f[1]-1)/19);
    const pad=add(f,0,-4);
    jewel(pad,6,nail,4);
    for(let l=-1;l<=1;l++){
      const base=add(pad,l*3,-1),knuckle=add(base,10+l*4-5*fold,-3+2*l),
            end=clampTo(add(knuckle,5-7*fold,7-2*l+fold*3),-1);
      bones([pad,base,knuckle,end]);
      pen(base,knuckle,4,nail,-2,'wire');jewel(knuckle,3,nail);
      pen(knuckle,end,3,K,-3,'thorn');g.line(B[4],knuckle,add(knuckle,2,1))
    }
    const spur=add(pad,-10,2);
    pen(pad,spur,4,nail,3,'thorn');pen(spur,add(spur,-4,2),2,K,1,'thorn')
  }
  pen(pelvis,keel,27,M,0,'wire');
  pen(keel,n,21,A,4,'wire');

  for(let j=0;j<6;j++)pen(mix(keel,e,j/6),add(wrist,-41+j*7,26-j*5),9,M,7);
  pen(keel,e,16,M,3,'wire');
  pen(e,wrist,14,A,-3,'plate',.5);
  rose(e,11,G,E);
  pen(wrist,jab,9,M,1,'wire');
  for(let l=0;l<3;l++){
    const flex=ease(.22+.69*bank+.28*fan),joint=add(jab,11-l,9*l-9),
          tip=clampTo(add(joint,18-l*2-6*flex,6+flex*7),-1);
    pen(wrist,joint,6,A,l*5-7,'leaf');jewel(joint,4,S);
    pen(joint,tip,5,B,-6,'thorn');
    bones([jab,joint,tip])
  }
  for(let j=0;j<9;j++)pen(Q(-11,-4),Q(-51-j*6-13*bank,-48+11*j+6*sin(w+j)),10,j%2?M:A,-7,'thorn');
  cut(Q,A,-19,-13,2,-24,24,-14,18,7,-6,19,-22,4);
  pen(Q(9,8),Q(29,15),6,G,2,'plate');
  pen(Q(16,-4),Q(35,13),10,G,-12,'thorn');
  pen(Q(-8,-13),Q(19,-9),5,K,2,'leaf');
  jewel(Q(10,-9),3,E);
  g.inlay(keel);
  mark(Q(10,-9),jab,pelvis[0]-31,keel[0]+33,n[1]-17)
  // Wind shear
  if(g.p.name==='shear'){
    const u=g.i;
    for(let j of [0,1]){
     let t=u-10-10*j;if(t<0||t>10)continue;
     let a=[20+24*t,j?-89:-22];for(let z of [-1,1]){
     let b=add(a,-37,19*z);
     g.pen(a,b,6,z>0?B:A,z*8,'thorn');g.pen(add(a,-12,0),add(b,-19,0),3,M,z*9,'thorn')
     }if(t>1)g.hit(a,34,29)
    }
  }
  // Quill barricade
  if(g.p.name==='quills'){
    const u=g.i;
    for(let j=0;j<4;j++){
     let f=u-j*2;if(f<3||f>17)continue;
     let q=mix(jab,[79+j*53,-5],ease((f-5)/6));if(f<=6){g.spark(q,6,E);continue}
     const barb=add(q,-15,-49);
     g.pen(barb,q,6,B,2,'leaf');g.line(E[5],barb,q);
     for(let z of [-1,1])for(let k=0;k<4;k++){
      let v=mix(q,barb,.34+.12*k);
      g.pen(v,add(v,z*6-4,-10),3,z===1?B:A,1,'thorn')
     }
     if(f>7)for(let j=0;j<=4;j++)g.hit(mix(q,barb,j/4),10,13)
    }
  }
  // Talon snatch • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='talons'){
    const u=g.i,[dx,alt]=key(2,{talons:[[4,0,0],[8,39,76],[12,126,21],[16,175,9],[20,194,94],[24,207,0]]});
    if(u>10&&u<18){g.spark(jab,11,E);g.hit(jab,48,39)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
