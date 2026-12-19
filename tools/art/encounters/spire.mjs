// Velscour • four arms. The upper pair part the eclipse while the lower pair draw and cast down the blade.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, min, round, add, mix, lerp, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('spire',draw);

export function draw(g){
  const { p, t, w, M, A, E, pen, line, jewel, ring, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='syzygy')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.6+phase),[reach,tuck]=[h*(11*sin(v)-16),h*(24+13*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.41],[10,0.81],[11,1],[14,1],[15,0.93],[17,0.58],[19,0]],
    drive:[[8,0],[9,0.19],[10,0.57],[11,1],[14,1],[15,0.89],[16,0.58],[19,0]]
  });

  const [x,y,r,a,b]=key(5,{
    sweep:[[4,0,11,.13,-.42,.34],[7,-26,-6,-.5,-1.98,1],[9,3,-10,.04,-1.4,1.2],[12,22,28,.46,.13,.34],[15,34,34,.73,.35,-.61]],
    drive:[[8,-39,26,-.13,-.18,-.82],[10,-9,20,.09,-.14,-.53],[13,41,31,.52,.02,1.02],[16,33,36,.56,.21,.46]],
    cast:[[8,-18,19,-.27,-1.86,.64],[12,16,23,.31,.04,-1]],
    idle:[[7,-6,7,-0.09,-0.29,0.24],[12,5,11,0.16,0.25,-0.21]],
    walk:[[8,-3.84,-3.99,-0.058,0.165,0.154],[16,2.34,2.45,0.035,-0.101,-0.094]],
    eclipse:[[7,-15,4,-0.3,-1.72,1.18],[12,-2,-10,-0.16,-1.41,1.46],[19,21,27,0.51,0.3,-0.89],[23,-9,6,-0.24,-1.17,0.81],[26,14,29,0.51,0.41,-0.73],[30,8,19,0.23,0.11,-0.34]],
    judgment:[[8,-16,4,-0.28,-1.69,1.21],[12,18,23,0.44,0.25,-0.74],[19,-7,3,-0.19,-1.24,1.1]],
    syzygy:[[4,0,19,0.21,0.14,-0.61],[9,-16,4,-0.28,-1.68,1.17],[13,-2,-9,-0.14,-1.43,1.34],[18,22,31,0.49,0.31,-0.87],[21,12,21,0.23,0.11,-0.54]],
    signature:[[6,0,25,.31,.21,-.82],[10,-18,7,-.32,-1.84,1.29],[12,0,-12,-.18,-1.51,1.51],[19,25,37,.54,.38,-.93],[21,11,28,.41,.12,-.61]],
    arrival:[[0,-6,58,.46,.62,-1]],
    spent:[[5,8,39,.46,.44,-.53]],
    fury:[[5,4,19,.31,.36,-1],[10,-9,-7,-.34,-1.88,1.36]],
    ascend:[[8,0,-9,-.22,-.72,1.19]],
    hurt:[[2,-27,15,-.45,-.31,.81]],
    death:[[3,-27,11,-.46,-1,.77],[10,3,76,.66,.41,-.86],[18,12,101,1,.71,-1]]
  });

  const h=[x,-94+y*(p.death?1:.71)+3*sin(w)],waist=add(h,0,-26),s=polar(waist,-1.57+r,57),n=add(s,9,-21),Q=local(n,r*.65),moon=add(n,-27,-13-16*b);
  let grip=add(s,65+17*r+17*ease(-a-.45),54+19*min(a,0)),theta=.26+a;
  if(lock){
    theta=lerp(theta,arg(contact(),contact(-1)),lock);
    grip=mix(grip,polar(contact(),arg(contact(),contact(-1)),-29),lock)
  }
  if(!p.death){grip=clampTo(grip,-47);theta=min(theta,Math.asin(min(1,(-4-grip[1])/144)))}
  let F=local(grip,theta),tip=F(144);
  bones([h,waist,s,n,moon],[F(-41),F(-26),grip,tip]);
  for(let l=0;l<3;l++)flash(F(-14,p.name==="drive"?-32+17*l:-108+27*l),F(145,-9*l),16-4*l,p.name==="drive"?-8:-46);
  jewel(moon,54,K);
  jewel(moon,51,[K[0],K[0],K[1],K[1],K[2],K[2]]);
  for(let l=0;l<4;l++)ring(moon,53+l,53+l,l?G:E);
  for(let j=0;j<18;j++){
    let t=TAU*j/18+.26*b;
    crystal(polar(moon,t,53),polar(moon,t,62+j%2*9),4,G)
  }
  for(let z of [1,-1]){
    let elbow=add(s,z*70,-24-17*b),wrist=add(elbow,40*z,-25-19*b+9*cos(w)),finger=add(wrist,62*z,-13+17*b);
    bones([s,elbow,wrist,finger]);
    pen(s,elbow,16,K,-8,'wire');
    pen(elbow,wrist,14,A,6,'plate',.58);
    pen(wrist,finger,8,G,-7,'thorn');
    for(let j=0;j<10;j++){
      let q=mix(wrist,elbow,j/9),end=clampTo(add(q,z*(87-2*j),-36+14*j-4*b+9*sin(w-j*.47)),-7);
      pen(q,end,12,j%2?K:shade(A),17*z);
      pen(q,mix(q,end,.64),9,K,10*z,'plate');
      jewel(q,5,G);
      bones([q,end])
    }
    let f=foot(37*z,z>0?0:.5,21),k=clampTo(hinge(h,f,52,49,-1,.2),-20);
    bones([h,k,f]);
    pen(h,k,18,A,0,'wire');
    pen(k,add(f,-4,-10),17,M,0,'plate',.65);
    pen(add(f,-13,-6),add(f,24,-4),10,z<0?shade(S):S,-6);
    pen(add(f,-12,-2),add(f,19,-2),3,K,0,"wire");
    rose(k,13,G,E)
  }
  for(let k=0;k<10;k++){
    let q=add(h,k*6-33,0);
    let end=clampTo(add(q,-137+13*k-43*r,-39+k*9+25*sin(w+.56*k)),-4);
    pen(q,end,11,k%2?A:K,23,'thorn');
    jewel(mix(q,end,.22),4,G);
    bones([h,q,end])
  }
  pen(h,s,33,K,3,'fold',.57);
  for(let j=0;j<8;j++){
    let q=mix(h,s,j/8);
    for(let z of [-1,1])pen(add(q,32*z,-8),add(q,0,10),8,j%3?A:S,6*z,'plate');
    jewel(q,4,G)
  }
  pen(s,n,17,G,1,'wire');
  cut(Q,P.skin,-14,-17,12,-16,18,1,14,3,10,16,-11,8);
  for(let k=0;k<7;k++)pen(Q(-10,-9),Q(-37-k*6-15*r,28+6*k+10*sin(w-k)),8,P.pearl,-13,'fold');
  for(let k=-3;k<=3;k++)crystal(Q(5*k,-7),Q(k*10,-36+5*abs(k)),6,G);
  pen(Q(-12,-8),Q(20,-9),5,G,2,'wire');
  line(K[1],Q(2,-2),Q(14,-4));
  jewel(Q(10,-3),3,E,2);g.dot(B[5],Q(11,-4),2,1);
  line(P.skin[4],Q(9,0),Q(13,2),Q(10,3));line(P.wine[2],Q(4,7),Q(13,6));line(P.skin[1],Q(-6,9),Q(8,14));
  band(F(-41),F(34),6,G,13);
  for(let z of [1,-1]){
    let wrist=F(z>0?0:-26),low=brace(wrist,add(waist,19*z,-26),86),
        el=clampTo(hinge(low,wrist,45,42,1,z>0?1.46:2.28),-18);
    pen(waist,low,16,K,0,'wire');
    bones([waist,low,el,wrist]);
    pen(low,el,15,K,1,'wire');
    pen(el,wrist,14,A,3,'plate',.58);
    rose(low,16,G,E);g.inlay(low);
    band(polar(wrist,theta,-10),polar(wrist,theta,10),11,S,4);
    pen(F(28),F(4,33*z),7,G,8*z,'thorn')
  }
  cut(F,A,22,-9,45,-18,56,-13,126,-8,144,0,126,8,56,13,45,18,22,9);
  crystal(F(31),tip,9,E);
  for(let j=0;j<8;j++)jewel(F(48+10*j),3,K);
  rose(F(26),14,G,E);
  for(let z of [1,-1]){
    let hand=add(s,z>0?69-13*ease(b):-61+18*ease(b),13-42*b+z*3);
    // Fold the sword-side wrist inside the guard while the blade rises.
    if(z>0)hand[0]-=5*ease(-theta-.28);
    let socket=brace(hand,add(s,26*z,6),78),k=hinge(socket,hand,43,38,z,1.52);
    bones([s,socket,k,hand]);
    pen(socket,k,10,A,3,'wire');
    pen(k,hand,11,S,-4,'plate',.4);
    jewel(hand,11,K);jewel(hand,8,G);jewel(hand,5,E);
    for(let j=-2;j<=2;j++){
      const curl=ease(.32-b*.44+.12*sin(w+j*.4)),root=add(hand,z*j*3,-4+abs(j)),
            knuckle=polar(root,-PI/2+z*(j*.22+curl*.26),10-abs(j)),
            tip=polar(knuckle,-PI/2+z*(j*.17+1.54*curl),8-abs(j));
      bones([hand,root,knuckle,tip]);
      pen(root,knuckle,3.3,K,0,'wire');pen(knuckle,tip,3,K,0,'thorn');
      pen(root,knuckle,2,G,0,'wire');pen(knuckle,tip,2,G,0,'thorn');
      g.dot(B[5],knuckle,2,1)
    }
  }
  mark(n,tip,h[0]-39,s[0]+37,n[1]-16)
  // Eclipse decree
  if(g.p.name==='eclipse'){
    const u=g.i;
    if(u>4&&u<28){
     let r=115*(1-ease((u-11)/10)),c=[164,-66];g.ring(c,21,21,E);
     for(let z of [-1,1]){
      let q=add(c,z*r,0);
      pen(add(q,0,-60),add(q,0,60),11,E,z*29,'leaf');
      if(u>=12&&u<22)for(let k=-2;k<=2;k++)g.hit(add(q,-z*29*(1-(k*.4)**2),k*24),19,23);
      if(u>=24){
       crystal(add(c,-68,-57*z),add(c,68,57*z),12,E);
       for(let j=-2;j<=2;j++)g.hit(add(c,29*j,24*j*z),30,25)
      }
     }
    }
  }
  // Fivefold judgment
  if(g.p.name==='judgment'){
    const u=g.i;
    for(let j=0;j<5;j++){
     let f=u-j*2;if(f<1||f>16)continue;
     let q=[57+j*55,-4];g.ring(q,19,4,E);if(f<10)g.line(B[4],add(q,-3,-8),add(q,-3,-6-4*f));let h=156*ease((f-9)/3)*ease((16-f)/3);
     if(h>0){g.crystal(q,add(q,-17,-h),13,E);g.hit(add(q,-7,-h/2),20,h)}
    }
  }
  // Eclipse crossing • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='syzygy'){
    const u=g.i,[dx,alt]=key(2,{syzygy:[[4,0,0],[8,-16,71],[12,89,97],[16,211,65],[20,272,18],[24,272,0]]});
    if(u>=6&&u<=21){
     let q=[92-dx,alt-67];g.ring(q,42,42,E);
     if(u<16)for(const z of [-1,1])for(const side of [-1,1]){
      const r=35-2*(u-6);
      g.line(B[4],add(q,r*side,r*side*z),add(q,side*(r-12),side*(r-12)*z))
     }
     if(u>=16)for(let z of [-1,1])g.edge(add(q,-47,48*z),add(q,47,-48*z),7,E)
    }
    g.advance=round(dx);g.move(0,-alt)
  }
}
