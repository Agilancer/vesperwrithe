// Hounds Below • yoked necks trade the lead. The higher muzzle guards while its twin seizes.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, max, min, round, add, mix, dist, local, ease, hinge, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('keep',draw);

export function draw(g){
  const { p, w, M, A, E, pen, jewel, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='chase')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*2.65+phase),[reach,tuck]=[h*10*cos(v),h*(14+12*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.12],[10,0.52],[11,1],[14,1],[15,0.93],[17,0.48],[19,0]],
    drive:[[8,0],[9,0.24],[10,0.68],[11,1],[14,1],[15,0.89],[16,0.48],[19,0]]
  });

  const [push,dip,high]=key(3,{
    sweep:[[5,.08,14,-12],[8,-.62,-17,17],[11,.39,22,31],[14,.94,71,-22],[17,.8,56,-11]],
    drive:[[6,-.61,27,16],[9,-.42,32,39],[12,1.01,7,99],[15,1.19,22,104],[17,.87,8,61]],
    idle:[[5,0.14,8,-4],[12,-0.08,-4,13]],
    walk:[[6,0.09,-4.56,-2.56],[14,-0.055,2.8,1.56]],
    crossbite:[[6,-0.57,18,43],[10,0.97,0,79],[13,0.78,-6,36],[17,-0.25,29,-7],[21,1.17,69,1],[25,0.75,49,-14],[30,-0.44,6,-9]],
    tug:[[5,-0.56,16,17],[10,0.83,48,82],[17,1.08,41,13]],
    chase:[[4,-0.57,31,18],[9,0.85,55,31],[13,0.24,17,81],[17,1.01,42,4],[21,0.39,19,49]],
    signature:[[9,-.61,21,14],[13,.86,61,4],[15,.04,26,43],[18,1.14,12,99],[21,.65,11,21]],
    cast:[[7,-.29,19,19],[12,.54,1,-13]],
    arrival:[[0,-.46,42,59]],
    hurt:[[2,-.73,-17,-11]],
    spent:[[6,.23,27,34]],
    fury:[[6,-.12,31,36],[11,.27,-18,-21]],
    ascend:[[8,-.31,-15,-12]],
    death:[[3,-.41,14,-8],[11,.71,65,96],[18,.32,86,127]]
  });

  let hind=[-63+push*18,-73+5*sin(w*2)+dip*.19],withers=add(hind,76+push*12,-11+dip*.4+high*.13),fork=add(withers,19,-13),tail=add(hind,-89,6+21*cos(w));
  bones([tail,hind,withers,fork]);
  pen(hind,tail,16,K,13,'thorn');
  for(let j=0;j<7;j++)pen(mix(hind,tail,j/7),add(tail,-19+j*4,-34+j*3),7,P.wine,-7);
  for(let j=0;j<4;j++){
    let a=j<2?hind:withers,f=foot([-85,-44,5,54][j],[.965,.465,.45,.95][j],15,2),heel=add(f,j<2?-17:6,-18),k=hinge(a,heel,39,37,j<2?-1:1,j<2?.18:2.89),far=j%2===0;
    bones([a,k,heel,f]);
    pen(a,k,17,far?shade(M):M,-6,'plate',.54);
    pen(k,heel,9,far?shade(S):S,4,'wire');
    band(heel,f,8,far?shade(A):A,4);
    for(let l=0;l<3;l++)pen(add(f,5*l-8,-7),add(f,8+l*6,-1),5,K,-4,'thorn')
  }
  pen(hind,withers,28,M,4,'wire');
  pen(withers,fork,28,M,3,'wire');
  for(let j=0;j<9;j++){
    let q=mix(withers,hind,j/9);
    pen(add(q,4,9),add(q,-16,-49+j*3),11,j%3?M:A,5,'thorn')
  }
  let eyes=[],mouths=[];
  for(let j of [1,0]){
    let n=j?[36+56*push,-141+high*.67+3*cos(w)-14*max(0,-push)]:[55+42*push,-78+dip*.61+4*sin(w)+20*max(0,-push)],active=(p.name==='drive')===!!j;
    if(lock&&active){
      n=mix(n,add(contact(),-3,-13),lock)
    }
    if(!p.death)n=clampTo(n,-33);
    if(p.name==='drive'&&!j)n=add(n,-46*lock,-39*lock);
    if(j&&p.name!=='drive')n=clampTo(n,-128+min(0,dip*.44));
    let root=brace(n,fork,79),elbow=add(mix(root,n,.48),j?-13:4,j?-14:12),Q=local(n,j?.04+high*.002:dip*.003),mouth=Q(40,10+6*cos(w+j)),C=j?A:S;
    if(active)flash(add(n,-83,j?9:-77),mouth,11,j?13:-19,A);
    bones([fork,root,elbow,n,mouth]);
    if(dist(fork,root)>1)pen(fork,root,20,M,0,'wire');
    pen(root,elbow,20,C,-4,'wire');
    pen(elbow,n,17,C,2,'wire');
    band(mix(elbow,n,.16),mix(elbow,n,.54),15,G,4);
    pen(n,mouth,8,C,6,'plate',.52);
    cut(Q,C,-19,-6,-26,-34,-4,-19,18,-17,27,-7,46,-4,41,7,6,5,-15,12);
    pen(Q(0,-6),Q(19,-8),5,K,1);
    jewel(Q(13,-8),3,E);
    jewel(Q(42,-3),5,K);
    for(let l=0;l<6;l++)pen(Q(12+l*5,4),Q(11+l*5,11+5*(l%2)),2.7,B,1,'thorn');
    eyes.push(Q(13,-8));
    mouths.push(mouth)
  }
  chain(hind,fork,33,S,4);
  g.inlay(fork);
  mark(eyes[0],mouths[1],hind[0]-15,fork[0]+26,min(eyes[0][1],withers[1]-23))
  // Twin pursuit
  if(g.p.name==='crossbite'){
    const u=g.i;
    for(let j of [0,1]){
     let t=abs(u-(j?21:10)),q=mouths[j];
     if(t<6)for(let z of [-1,1]){
      let tooth=j?[47+t*6,-33+z*(6+t*5)]:add(q,45-5*t,z*(4+t*5));
      g.pen(q,tooth,8,j?S:P.red,z*11,'thorn');if(j)g.jewel(tooth,5,E);if(t<=2)g.hit(tooth,32,24)
     }
    }
  }
  // Scissor lock
  if(g.p.name==='tug'){
    const u=g.i;
    if(u>5&&u<=20)for(let j=0;j<2;j++){
     let q=[146,-62+(j?1:-1)*53*(1-ease((u-10)/6))];
     g.edge(mouths[j],q,7,E,u>=11);g.rose(q,14,G,E);if(u>=11)g.hit(q,31,31)
    }
  }
  // Pack pursuit • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='chase'){
    const u=g.i,[dx,alt]=key(2,{chase:[[4,0,0],[8,45,17],[12,118,10],[16,212,22],[20,288,7],[24,312,0]]});
    if(u>=8&&u<21){let q=mouths[u<14?0:1];g.hit(q,46,47);g.spark(q,16,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
