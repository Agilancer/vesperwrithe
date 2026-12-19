// The Widow of Opals • fencing line, fan wrist, train anchored to the rear slipper.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, abs, max, min, round, add, mix, lerp, dist, arg, local, ease, hinge, polar, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('dukesrow',draw);

export function draw(g){
  const { p, w, M, E, pen, line, dot, jewel, ring, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='fleche')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*0.5+phase),[reach,tuck]=[h*(x>0?18:-21)*sin(PI*h*.72),h*(12+9*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.31],[10,0.71],[11,1],[14,1],[15,0.78],[17,0.24],[19,0]],
    drive:[[8,0],[9,0.14],[10,0.56],[11,1],[14,1],[15,0.74],[16,0.24],[19,0]]
  });

  const [r,y,a,f]=key(4,{
    sweep:[[4,.23,7,.2,.37],[8,-.61,4,-1.18,.9],[10,-.1,1,-.74,.8],[13,.88,26,.39,.16],[16,.59,30,.69,.54]],
    drive:[[6,-.37,19,.44,.61],[9,-.7,28,.26,.95],[11,.11,20,.16,.65],[14,1,32,.34,-.26],[17,.53,14,.13,-.12]],
    idle:[[7,-0.13,6,-0.27,0.44],[12,0.18,9,0.14,0.09]],
    walk:[[8,-0.083,-3.42,-0.173,-0.251],[16,0.051,2.1,0.105,0.154]],
    pinwheel:[[5,-0.38,5,-0.6,1],[9,0.75,21,0.11,0.11],[13,-0.21,7,-0.34,0.63],[16,0.72,12,0.28,0.1],[20,-0.31,0,-0.56,0.78]],
    salute:[[8,-0.47,11,-0.68,0.92],[11,0.89,18,0.13,0.09],[17,0.86,14,0.09,0.17]],
    fleche:[[6,-0.41,12,-0.62,0.91],[11,0.33,6,-0.11,0.39],[15,0.91,17,0.14,0.21],[21,0.71,19,0.27,0.15]],
    signature:[[8,-.51,12,-.71,1],[12,.86,14,.04,.27],[14,.02,9,-.56,.78],[16,.93,20,.18,.25],[18,-.05,14,-.4,.51],[20,.94,25,.28,.06]],
    cast:[[8,-.4,11,-.91,1.3],[13,.5,-4,-.01,-.37]],
    arrival:[[0,-.12,39,.57,1]],
    spent:[[6,.44,21,.44,.6]],
    ascend:[[7,-.21,-8,-.7,.9]],
    fury:[[7,-.29,-3,-1.25,1.42],[12,.42,8,-.31,-.15]],
    hurt:[[2,-.91,11,.4,-.58]],
    death:[[3,-.53,12,-.65,1],[10,.54,78,.63,.19],[18,1,93,1,-.32]]
  });

  let h=[r*25,-84+y+2*sin(w)],waist=add(h,0,-17),s=polar(waist,-1.59+r*.61,36),n=add(s,6,-24),Q=local(n,r*.24),toe=foot(29,0,14),heel=foot(-23,.5,11),fan=add(s,-58+15*f,20-f*44),fanBase=add(s,-13,3),wrist=hinge(fanBase,fan,36,32,-1,1.93);
  let j=add(s,48+9*r,22+25*a),angle=a-.1;
  if(lock){
    angle=lerp(angle,arg(contact(),contact(-1)),lock);
    j=mix(j,polar(contact(),arg(contact(),contact(-1)),-17),lock)
  }
  if(!p.death)angle=min(angle,Math.asin(min(1,max(-1,(-2-j[1])/99))));
  const socket=brace(j,s,69),F=local(j,angle),el=hinge(socket,j,36,35,1,1.77),tip=F(99);
  const knee=clampTo(hinge(h,toe,47,43,-1,.54),-11),backKnee=clampTo(hinge(h,heel,46,43,-1,.31),-12);
  bones([heel,backKnee,h,waist,s,n],[h,knee,toe],[s,socket,el,j,tip],[s,fanBase,wrist,fan]);
  flash(F(-24,p.name==='drive'?0:-78),tip,6,p.name==='drive'?6:-34);
  pen(h,knee,9,K,-3,'wire');pen(knee,toe,8,M,-3,'wire');
  pen(h,backKnee,10,M,4,'wire');pen(backKnee,heel,8,K,2,'wire');
  for(let k=0;k<12;k++){
    let q=add(heel,-98+11*k,Math.min(0,5*sin(w-k*.42)-k*1.94)),l=add(h,-17+k*3,0);
    pen(l,q,14,k%3?M:P.ink,13+6*cos(w-k*.46),'fold');
    rose(mix(q,l,.12),5,G,E);
    bones([h,l,q])
  }
  pen(add(toe,-9,-4),add(toe,15,-1),6,G,-4);
  pen(waist,s,15,M,3,'plate',.49);
  pen(h,waist,16,K,1,'wire');
  band(h,s,10,M,9);
  pen(fanBase,wrist,8,M,0,'wire');pen(wrist,fan,6,P.pearl,-2,'plate',.53);
  for(let k=0;k<10;k++){
    let q=polar(fan,2.96+k*.18+.61*f,42);
    pen(fan,q,5,k%3?P.plum:E,2,'fold');
    jewel(q,3,G)
  }
  for(let k=0;k<8;k++)pen(s,add(n,-32+k*6,2-13*sin(k*.5)),5,P.pearl,4,'fold');
  for(let k=0;k<6;k++)pen(Q(-6,-12),Q(-27-6*k-30*r,34+6*k+6*sin(w-k)),6,P.wine,-12,'fold');
  cut(Q,P.skin,-10,-10,9,-12,12,-2,16,2,12,4,9,12,-9,7);
  line(K[0],Q(3,-3),Q(10,-3));
  dot(E[4],Q(8,-2),3,2);dot(B[5],Q(9,-2));
  line(P.skin[4],Q(6,1),Q(10,0),Q(11,2));line(P.skin[1],Q(-5,7),Q(6,10));
  line(P.wine[2],Q(8,6),Q(12,6));
  for(let k=-2;k<=2;k++){
    let q=Q(8*k,-28+5*abs(k));
    crystal(Q(5*k,-7),q,5,G);
    jewel(q,3,E)
  }
  if(dist(s,socket)>1)pen(s,socket,10,M,-1,'wire');
  pen(socket,el,11,M,1,'plate',.55);
  rose(s,12,G,E);
  pen(el,j,7,P.pearl,-2,'wire');
  band(F(-9),F(8),7,K,4);
  crystal(F(14),tip,3.5,P.frost);
  for(let k=-2;k<=2;k++)ring(F(4,k*4),16,9,G,angle+.27*k);
  rose(F(16),8,G,E);
  g.inlay(waist);
  mark(n,tip,h[0]-25,s[0]+17,n[1]-13)
  // Fan of pins
  if(g.p.name==='pinwheel'){
    const u=g.i;
    if(u>=6&&u<=21)for(let j=0;j<3;j++){
     let f=(u-6)/15,q=mix(tip,[242,-86],sin(f*PI)),k=u*.47+j*TAU/3,end=polar(q,k,53);
     crystal(q,end,6,E);g.rose(q,8,G,E);g.hit(end,21,21)
    }
  }
  // Dueling salute
  if(g.p.name==='salute'){
    const u=g.i;
    if(u>=4&&u<10)g.rule='parry';
    if(u>=9&&u<=19){
     let q=u>=14?mix(tip,[55,-26],ease((u-14)/3)):F(99+79*abs(sin((u-9)*PI/5)));crystal(tip,q,6,E);g.spark(q,8,G);
     for(let k=0;k<=12;k++)g.hit(mix(tip,q,k/12),14,12)
    }
  }
  // Passing lunge • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='fleche'){
    const u=g.i,[dx,alt]=key(2,{fleche:[[4,0,0],[8,-32,13],[12,49,31],[16,183,18],[20,242,0],[24,242,0]]});
    if(u>9&&u<18){crystal(tip,F(136),6,E);g.hit(F(116),31,11)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
