// Malphas • kiln drake. Tail ballast and a folding sail oppose the weight of the furnace crescent.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace, groundArc } from './_engrave.mjs';
export const bake=()=>forge('cinder',draw);

export function draw(g){
  const { line, t, w, M, A, E, pen, poly, jewel, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='overfly')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.58+phase),[reach,tuck]=[-h*(14+11*cos(v)),h*(23+9*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.11],[10,0.53],[11,1],[14,1],[15,0.94],[17,0.54],[19,0]],
    drive:[[8,0],[9,0.38],[10,0.79],[11,1],[14,1],[15,0.90],[16,0.54],[19,0]]
  });

  const [coil,dive,sail,sickle]=key(4,{
    sweep:[[7,-.52,8,.78,-38],[9,-.51,-8,1,-91],[11,.41,9,.68,-52],[14,.77,31,-.42,11],[16,.86,38,-.76,13]],
    drive:[[8,-.84,41,-.69,13],[10,.14,29,.22,-4],[13,1.13,26,1,5],[16,1.02,38,.51,17]],
    idle:[[5,-0.12,8,-0.24,9],[12,0.07,-5,0.32,-11]],
    walk:[[6,-0.077,-4.56,-0.154,-5.13],[14,0.047,2.8,0.094,3.15]],
    bellows:[[6,-0.39,-13,1.15,-49],[11,-0.25,-19,0.87,-37],[15,0.19,14,0.35,0],[23,0.77,50,-0.55,12],[27,0.59,43,-0.22,17],[31,-0.17,21,-0.6,29]],
    kiln:[[8,-0.49,24,0.7,-29],[12,-0.31,-15,1.16,-53],[19,0.67,21,-0.43,8]],
    overfly:[[4,-0.32,34,-0.69,12],[11,0.06,-17,1.19,-51],[17,0.74,19,-0.52,24],[20,0.5,32,-0.21,7]],
    signature:[[9,-.61,39,-.66,24],[13,-.13,-21,1.27,-71],[17,.82,34,-.57,12],[21,.41,23,-.31,-18]],
    cast:[[7,-.47,26,.18,-39],[12,.51,-13,.81,-27]],
    arrival:[[0,-.57,61,-.83,31]],
    hurt:[[2,-.79,-18,.91,-51]],
    spent:[[6,.47,32,-.4,21]],
    ascend:[[8,-.31,-14,1,-54]],
    fury:[[5,-.41,32,-.71,14],[12,-.16,-19,1.14,-81]],
    death:[[5,-.32,19,.51,-47],[12,.92,91,-1,21],[18,1,132,-1.2,36]]
  });

  let hips=[-51+21*coil,-89+dive*.39+4*sin(w*2)],chest=add(hips,64,-25+dive*.39),neck=add(chest,14+coil*23,-36+4*cos(w)),n=add(neck,41,4+dive*.18),Q=local(n,.19+.004*dive);
  let root=add(chest,-11,-18),elbow=add(root,-39,3-26*sail),wrist=polar(elbow,-2.08+.49*sail+.09*sin(w),66);
  let hand=add(chest,52+35*coil,51+sickle);
  if(lock){
    hand=mix(hand,contact(),lock)
  }
  hand=clampTo(hand,-48);
  const scapula=brace(hand,chest,94),far=add(chest,19,-4),hook=add(far,30,37+8*cos(w)),rearEl=hinge(far,hook,40,36,1,2.2);
  let k=hinge(scapula,hand,50,47,1,2.17),tail=arc(hips,add(hips,-87,42),[-141,-139+31*coil],[-227,-84+21*cos(w)]),jaw=Q(46,14+9*sail);
  bones([tail(1),tail(.83),tail(.67),tail(.5),tail(.33),tail(.17),hips,chest,neck,n,jaw],[chest,root,elbow,wrist],[chest,scapula,k,hand],[chest,far,rearEl,hook]);
  flash(add(hand,-96,-97),add(hand,24,39),18,-44);
  for(let j=0;j<23;j++){
    let t=j/23,q=tail(t);
    pen(q,tail(t+.065),21-15*t,M,1,'wire');
    jewel(add(q,0,9-5*t),8-4*t,M);
    pen(q,add(q,-11,-37+18*t+6*cos(w+j)),8,A,4,'thorn');
    jewel(q,6,M)
  }
  pen(far,rearEl,12,K,0,"wire");pen(rearEl,hook,11,shade(S),3,"plate",.55);
  for(let j=0;j<3;j++)pen(hook,add(hook,21+j*4,13+j*6),5,shade(B),-6,"thorn");
  for(let z of [1,-1]){
    let f=foot(-47+z*36,z>0?0:.5,18),heel=add(f,-19,-26),knee=hinge(hips,heel,51,47,-1,-.14);
    bones([hips,knee,heel,f]);
    pen(hips,knee,25,z>0?shade(M):M,-4,'plate',.62);
    pen(knee,heel,15,M,3,'wire');
    band(heel,f,11,S);
    rose(knee,12,M,A);
    for(let j=0;j<4;j++)pen(add(f,j*6-7,-9),add(f,j*8+2,-1),5,B,-4,'thorn')
  }
  pen(hips,chest,34,M,5,'wire');
  pen(chest,neck,25,M,2,'wire');
  pen(neck,n,19,A,-4,'wire');
  for(let j=0;j<10;j++){
    let q=mix(chest,hips,j/10);
    pen(add(q,-13,-23),add(q,4,28),10,j%2?K:M,-7,'plate');
    pen(add(q,-7,-12),add(q,1,21),3,E,-5,'leaf')
  }
  let prev=wrist;
  for(let j=0;j<7;j++){
    let q=groundArc(wrist,3.14-j*.202+.11*sail+.045*cos(w-j*.32),123-6.7*j,-19);
    if(j)poly(P.wine[2],wrist,prev,mix(q,prev,.5),q,elbow);
    pen(wrist,q,6,A,8,'thorn');
    line(B[1],mix(wrist,q,.92),q);
    pen(q,add(q,-5,14),4,B,-2,'thorn');
    bones([wrist,q]);
    prev=q
  }
  pen(root,elbow,14,M,3,'wire');
  pen(elbow,wrist,11,A,3,'plate',.52);
  pen(wrist,add(wrist,12,-39),7,B,-4,'thorn');
  rose(wrist,10,G,E);
  pen(n,jaw,9,K,8,'plate',.6);
  cut(Q,M,-26,-13,-6,-28,18,-20,28,-10,52,-13,58,2,49,6,17,2,2,16,-23,11);
  for(let j=0;j<4;j++)pen(Q(-5-j*4,-11),Q(-36-j*11,-52+j*15),9,j%2?A:S,-6,'thorn');
  pen(Q(-7,-7),Q(23,-12),6,K,3);
  jewel(Q(13,-8),5,E,3);
  jewel(Q(49,-6),4,K);
  for(let j=0;j<7;j++)pen(Q(17+j*5,3),Q(18+j*5,11+j%2*6),3,B,1,'thorn');
  if(dist(chest,scapula)>2)pen(chest,scapula,17,M,1,"wire");
  pen(scapula,k,19,M,-4,'plate',.45);
  pen(k,hand,13,M,-3,'wire');
  rose(hand,14,G,E);
  for(let j=0;j<3;j++){
    let angle=lerp(1.34-.24*j,arg(contact(),contact(4))-.1*j,lock);
    let tip=groundArc(hand,angle,48-3*j+lock*7);
    pen(hand,tip,9,j?A:B,-12,'thorn');
    bones([hand,tip])
  }
  g.inlay(mix(chest,neck,.32));
  mark(Q(13,-8),jaw,hips[0]-21,neck[0]+23,n[1]-23)
  // Furnace breath
  if(g.p.name==='bellows'){
    const u=g.i;
    const nozzle=Q(38,7),heat=ease(u/10)*ease((30-u)/5);
    if(heat>0)g.jewel(nozzle,3+9*heat,E);
    for(let j=0;j<5;j++){
     let ember=add(nozzle,22+j*10,-20+9*j);
     if(u>1&&u<12)g.pen(ember,nozzle,3,E,j*4-7,'leaf')
    }
    if(u>=11&&u<=28){
     let reach=ease((u-10)/5)*ease((29-u)/4),end=[281,-93+74*ease((u-12)/10)];
     let jet=mix(nozzle,end,reach);
     for(let z=-2;z<=2;z++)g.pen(nozzle,add(jet,z*7,7*z+5*sin(u+z)),10-abs(z),z?P.red:E,-6+z*3,'leaf');
     for(let j=1;j<=8;j++){let q=mix(nozzle,jet,j/8);g.jewel(q,8,E);g.hit(q,22,18)}
    }
  }
  // Cinder rain
  if(g.p.name==='kiln'){
    const u=g.i;
    for(let j=0;j<5;j++){
     let v=u-j*2;if(v<3||v>16)continue;
     let q=[63+j*54,-9-195*(1-ease((v-7)/7))];
     g.ring([q[0],-4],14,3,E);g.pen(q,add(q,11,-32),8,E,5,'leaf');g.jewel(q,8,G);
     if(v>8)g.hit(q,18,21)
    }
  }
  // Scythe flyover • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='overfly'){
    const u=g.i,[dx,alt]=key(2,{overfly:[[4,0,0],[8,31,76],[12,127,124],[16,230,61],[20,263,0],[24,263,0]]});
    if(u>11&&u<20)g.edge(jaw,add(jaw,-43,37),8,E)
    g.advance=round(dx);g.move(0,-alt)
  }
}
