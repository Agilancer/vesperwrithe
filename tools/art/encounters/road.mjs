// Saint Thorn • split-root satyr. The greenwood haft rolls between two hands.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, atan2, max, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('road',draw);

export function draw(g){
  const { p, w, walk, M, A, E, pen, jewel, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='vault')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.77+phase),[reach,tuck]=[h*(16*cos(v)-7),h*(14+10*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.2],[10,0.64],[11,1],[14,1],[15,0.85],[17,0.36],[19,0]],
    drive:[[8,0],[9,0.31],[10,0.69],[11,1],[14,1],[15,0.81],[16,0.36],[19,0]]
  });

  // Pelvis, sternum pitch, upper grip offset and sickle angle.
  const [x,y,r,u,v,a]=key(6,{
    sweep:[[5,-9,6,-.21,-12,-19,-.49],[8,-17,9,-.42,-33,-44,-.71],[10,2,-7,.09,16,-47,.37],[13,17,14,.55,19,10,1.72],[16,22,17,.67,4,19,1.89]],
    drive:[[8,-12,20,-.16,1,12,1.12],[10,4,13,.3,15,7,1.31],[13,23,10,.49,24,4,1.44],[16,12,15,.3,18,10,1.32]],
    idle:[[6,-2,4,-0.09,5,-4,0.24],[13,2,-3,0.06,0,3,-0.12]],
    walk:[[7,-1.28,-2.28,-0.058,-2.85,-2.56,-0.137],[15,0.78,1.4,0.035,1.75,1.56,0.084]],
    reap:[[6,-14,11,-0.35,4,-32,-0.59],[11,16,7,0.49,16,-12,1.11],[16,21,14,0.56,11,7,1.39],[23,-9,19,-0.1,3,6,1.22],[30,-8,5,-0.26,11,-24,0.34]],
    hook:[[7,-8,13,-0.31,-31,7,-0.37],[12,11,17,0.48,14,17,1.64],[17,4,11,0.18,-7,13,1.3]],
    vault:[[4,-9,17,-0.41,-33,11,-0.36],[9,2,-6,-0.12,-21,-37,-0.14],[16,11,14,0.46,12,14,1.55],[20,6,12,0.28,2,14,1.18]],
    signature:[[9,-12,20,-.51,-37,12,-.43],[12,0,-8,-.14,-25,-45,-.17],[15,14,17,.55,18,19,1.83],[20,5,12,.31,2,17,1.4]],
    cast:[[8,-6,6,-.31,-12,-16,-.5],[12,6,-5,.22,13,-21,.22],[15,9,3,.17,9,-17,.12]],
    arrival:[[0,4,39,.62,3,19,1]],
    spent:[[4,3,21,.49,6,8,.81]],
    ascend:[[8,-5,-9,-.32,-16,-25,-.45]],
    fury:[[6,-3,8,.55,15,0,1],[12,0,-6,-.4,-19,-34,-.4]],
    hurt:[[1,-13,6,-.61,-18,-8,-.4]],
    death:[[3,-12,4,-.44,-11,4,.3],[10,-21,48,.95,0,19,1.72],[18,-25,54,1.5,-6,33,1.94]]
  });

  const h=[x,-54+y*(p.death?1:.75)+(walk?3*cos(2*w):sin(w))],s=polar(h,-1.47+r,47),n=polar(s,-1.3+r*.7,18),Q=local(n,.06+r*.39);
  let angle=-1.26+a+.04*sin(w),j=add(s,max(38,38+.72*u)+10*ease(-v/35),24+.76*v);
  if(lock){
    angle=lerp(angle,arg(contact(),contact(2))-PI/2,lock);
    j=mix(j,polar(contact(),arg(contact(),contact(2))-PI/2,-68),lock)
  }
  if(!p.death){
    j=clampTo(j,min(-37,45*sin(angle)-7));
    angle=min(angle,Math.asin(min(1,(-3-j[1])/70))-atan2(52,47));
  }
  const F=local(j,angle),b=F(-24),edge=F(68),tip=F(47,52);
  bones([h,s,n,Q(26,3)],[F(-45),b,j,edge,F(68,26),tip]);
  flash(add(tip,-95,p.name==="drive"?-22:-87),tip,11,-31);
  for(let k=0;k<9;k++){
    let q=add(s,-4,3*k);
    pen(q,add(h,-80+k*8-13*r,(-16+5*k)+7*sin(w-k*.4)),10,k%3?P.tide:A,10-k,'fold')
  }
  for(let z=-1;z<=1;z+=2){
    let f=foot(z*21,z>0?.5:0,14),ank=add(f,-8,-13),k=clampTo(hinge(h,ank,30,27,-1,.2),-10);
    bones([h,k,ank,f]);
    pen(h,k,10,M,2,'plate',.44);
    pen(k,ank,6,P.bark,-3,'wire');
    jewel(k,7,G);
    for(let l=-1;l<2;l++)pen(ank,add(f,10*l,0),4,M,-3,'thorn');
    pen(k,add(k,9,-12),4,A,2,'thorn')
  }
  pen(h,s,15,M,4,'fold',.34);

  for(let k=0;k<6;k++){
    let q=mix(s,h,.17*k);
    pen(add(q,-12,-3),add(q,13,-3),6,k%2?M:G,7,'plate')
  }
  pen(s,n,9,B,1,'wire');
  for(let z of [-1,1]){
    let root=Q(-7*z,-8),end=Q(-22*z-14,-46+4*z);
    pen(root,end,5,M,-6*z,'thorn');
    for(let k=1;k<4;k++){
      let q=mix(root,end,k/5);
      pen(q,add(q,-15*z,-14),3,B,-2*z,'thorn')
    }
    bones([n,root,end])
  }
  band(F(-45),edge,3.2,M,17);
  rose(F(-45),6,G,E);
  pen(F(67,-11),F(45,54),9,A,-10);
  pen(edge,F(67,27),6,G,-4,'plate');
  for(let k=0;k<5;k++)pen(F(65-k*k*.48,k*8),F(53-k*k*.56,k*9+6),3,B,1,'thorn');
  rose(edge,8,G,E);
  chain(F(-40),clampTo(add(F(-40),-8*r,20),-5),3,G,2);
  for(let z of [1,-1]){
    let wrist=z===1?j:b,q=brace(wrist,add(s,z*11,3),64),el=clampTo(hinge(q,wrist,34,32,1,z===1?1.27:2.4),-10);
    bones([s,q,el,wrist]);
    if(dist(s,q)>10)pen(s,q,9,M,0,'wire');
    pen(q,el,8,z<0?M:shade(M),1,'plate',.46);
    pen(el,wrist,6,z<0?A:shade(A),-2,'plate',.37);
    rose(q,11,G,A);
    band(add(wrist,-5,-3),add(wrist,5,3),6,B,4)
  }
  cut(Q,B,-16,-6,0,-15,11,-9,14,-3,27,4,22,10,4,8,-9,15,-16,9);
  pen(Q(-6,-3),Q(15,-4),4,G,-3,'plate');
  jewel(Q(6,0),5,K,3);
  jewel(Q(8,0),2,E);
  for(let k=0;k<4;k++)pen(Q(k*3+3,7),Q(k*4,19-k),2,B,-1,'thorn');
  g.inlay(mix(h,s,.65));
  mark(n,tip,h[0]-19,s[0]+21,n[1]-11)
  // Returning sickle
  if(g.p.name==='reap'){
    const u=g.i;
    if(u>=9&&u<=30){
     let p=[103+162*sin((u-9)*PI/21),-83+62*ease((u-15)/7)];
     for(let j of [-1,1]){let F=local(p,u*.54);g.pen(F(-24*j),F(24*j),7,A,j*14,'thorn')}
     g.rose(p,9,G,E);if(u>=11&&u<=28)g.hit(p,37,29)
    }
  }
  // Heel hook
  if(g.p.name==='hook'){
    const u=g.i;
    if(u>=6&&u<=20){
     let q=[211-149*ease((u-10)/8),-16];g.band(tip,q,3,G,11);
     g.pen(q,add(q,-27,-31),9,S,26,'thorn');if(u>=10)g.hit(add(q,-6,-11),33,35)
    }
  }
  // Sickle vault • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='vault'){
    const u=g.i,[dx,alt]=key(2,{vault:[[4,0,0],[8,33,38],[12,83,77],[16,151,51],[20,191,0],[24,191,0]]});
    if(u>=12&&u<=19){g.hit(tip,37,41);g.spark(tip,9,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
