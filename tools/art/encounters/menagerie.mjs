// Mordant • four-jointed ram hocks, head-first charge, twin crescent poll.
import { forge } from './_print.mjs';
import { P, G, B, K, S, I, PI, TAU, sin, cos, atan2, abs, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('menagerie',draw);

export function draw(g){
  const { p, t, w, walk, M, E, pen, jewel, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='ram')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*2.1+phase),[reach,tuck]=[h*21*sin(v),h*(17-14*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.19],[10,0.65],[11,1],[14,1],[15,0.92],[17,0.51],[19,0]],
    drive:[[8,0],[9,0.24],[10,0.66],[11,1],[14,1],[15,0.88],[16,0.51],[19,0]]
  });

  const [r,y,a]=key(3,{
    sweep:[[6,-.5,13,-.46],[8,-.84,4,-.99],[10,-.1,-6,-.72],[13,.85,22,1.03],[16,.99,25,1.13]],
    drive:[[5,.12,15,.61],[8,-.52,32,1.15],[11,.59,19,.95],[14,1.14,12,1.04],[17,.69,23,1.2]],
    idle:[[5,0.21,8,0.24],[12,-0.12,2,-0.27]],
    walk:[[6,0.134,-4.56,0.154],[14,-0.082,2.8,-0.094]],
    gore:[[5,-0.31,24,1.06],[9,1.12,24,1.33],[12,0.69,4,0.19],[15,-0.39,-4,-0.81],[18,-0.47,2,-0.47]],
    rend:[[7,-0.42,19,-0.79],[11,0.91,19,1.13],[17,-0.23,11,-0.76]],
    ram:[[6,-0.39,21,0.83],[10,0.31,31,1.04],[16,1.21,21,1.27],[21,0.68,28,1.14]],
    signature:[[10,-.36,21,1.1],[13,1.27,20,1.3],[16,.51,-3,.08],[21,-.36,6,-1.14]],
    cast:[[6,.23,13,.62],[11,-.46,-5,-.8],[13,.38,-8,-.53]],
    hurt:[[2,-.96,11,.32]],
    arrival:[[0,1,38,1.14]],
    spent:[[4,.88,24,1.35]],
    ascend:[[9,-.56,-6,-.64]],
    fury:[[6,.61,23,1.2],[11,-.47,2,-1.06]],
    death:[[4,-.42,4,.24],[11,1.45,62,1.02],[18,1.7,69,1.6]]
  });

  let hip=[r*21,-75+y*(p.death?1:.81)+(walk?4*sin(w*2):sin(w)*2)],hump=polar(hip,-1.57+.7*r,59),n=add(hump,23,-12+12*r),Q=local(n,.58*r);
  let theta=-.69+a,hand=add(hump,59+12*r+21*ease(-a),33+30*min(a,0));
  if(lock){
    theta=lerp(theta,arg(contact(),contact(4)),lock);
    hand=mix(hand,local(mix(contact(),contact(4),.5),theta)(-83,30),lock)
  }
  if(!p.death){
    hand=clampTo(hand,-47);
    theta=min(theta,Math.asin(min(1,(-6-hand[1])/114))-atan2(27,110));
  }
  let F=local(hand,theta),poll=F(83);
  bones([hip,hump,n,Q(27,16)],[F(-26),F(-13),hand,F(13),poll],[F(83,-31),poll,F(83,31)]);
  for(let z of [1,-1]){
    let f=foot(z*31,z<0?0:.5,21),heel=add(f,-14,-20),k=clampTo(hinge(hip,heel,44,38,-1,.22),-19),toe=add(f,9,0);
    bones([hip,k,heel,f,toe]);
    pen(hip,k,20,z<0?shade(M):M,6,'plate',.52);
    pen(k,heel,11,z<0?shade(M):M,-4,'plate',.57);
    band(heel,f,8,G);
    jewel(k,10,P.bark);
    for(let j=0;j<2;j++)pen(add(f,-5+j*9,-12),add(f,-2+j*15,-2),6,z<0?K:P.bark,-1,'wire');
    g.line(I,add(f,3,-11),add(f,6,-1))
  }
  pen(hip,hump,32,M,-4,'fold',.59);
  pen(hump,n,21,K,0,'wire');
  for(let j=0;j<12;j++){
    let q=add(hump,18-j*4,-15+sin(j)*6);
    pen(q,add(q,-42-21*r+cos(j)*7,10+5*j+5*sin(w+j)),10,j%3?K:P.bark,9,'thorn')
  }
  band(F(-41),F(101),5,M,21);
  for(let z of [-1,1]){
    let j=F(z*13),s=brace(j,add(hump,14*z,9),86),k=clampTo(hinge(s,j,46,42,1,z<0?2.37:1.36),-17);
    bones([hump,s,k,j]);
    if(dist(s,hump)>15)pen(hump,s,16,K,0,'wire');
    pen(s,k,13,z<0?shade(M):M,0,'wire');
    pen(k,j,12,z<0?shade(M):M,3,'plate',.64);
    band(mix(k,j,.42),j,11,G);
    band(F(z*13-8),F(z*13+8),9,K,4);
    flash(F(15,(p.name==="drive"?-8:-71)+z*27),F(104,z*30),11,-27);
    pen(poll,F(83,z*30),13,P.copper,2,'plate',.78);
    pen(F(49,z*16),F(112,z*19),12,G,16*z,'leaf');
    for(let m=0;m<5;m++)jewel(F(67+m*8,z*(27-abs(m-2)*2)),2,P.red)
  }
  rose(poll,13,S,E);
  crystal(F(91),F(120),9,G);
  cut(Q,M,-19,-14,13,-20,25,2,36,13,26,24,12,18,-14,14);
  for(let j=0;j<8;j++)pen(Q(-12+4*j,9),Q(5*j-13,39+9*cos(j*.6)),5,K,-5,'thorn');
  pen(Q(7,-11),Q(24,-8),5,G,2);
  jewel(Q(19,-4),5,K);
  jewel(Q(20,-4),3,E,2);
  pen(Q(21,14),Q(36,7),4,B,5,"thorn");
  let end=Q(-17,1);
  for(let j=0;j<22;j++){
    let l=j/21,t=1.4+6.2*l,q=Q(-16+cos(t)*(28-l*19),-10+sin(t)*(28-l*20));
    if(j)pen(end,q,11-7*l,G,0,'wire');
    end=q
  }
  g.inlay(mix(hip,hump,.61));
  mark(n,poll,hip[0]-32,hump[0]+36,n[1]-26)
  // Horn toss
  if(g.p.name==='gore'){
    const u=g.i;
    if(u>6&&u<16){
     let q=Q(54,18);pen(Q(6,13),q,11,B,13,'thorn');g.hit(q,40,37);
     g.hit(poll,54,56);g.spark(poll,16,E)
    }
  }
  // Cleaving volley
  if(g.p.name==='rend'){
    const u=g.i;
    for(let j=0;j<2;j++){
     let f=(u-6-j*6)/10;if(f<0||f>1)continue;
     let q=mix(poll,[314,j?-89:-27],f);g.pen(add(q,0,-31),add(q,0,31),11,E,34,'leaf');if(f>.19)for(let k=-2;k<=2;k++)g.hit(add(q,-34*(1-(.4*k)**2),12*k),19,15)
    }
  }
  // Headlong ram • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='ram'){
    const u=g.i,[dx,alt]=key(2,{ram:[[4,0,0],[8,-34,11],[12,21,20],[16,151,13],[20,274,8],[24,274,0]]});
    if(u>10&&u<=20){g.hit(n,64,63);g.hit(poll,47,55);g.spark(n,11,E)}if(u>20)g.rule='fragile'
    g.advance=round(dx);g.move(0,-alt)
  }
}
