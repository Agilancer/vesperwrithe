// The Black Reliquary • walking shrine with a hinged reliquary door and sliding sword carriage.
import { forge } from './_print.mjs';
import { P, G, B, K, S, PI, TAU, sin, cos, abs, min, round, add, mix, lerp, arg, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('armoury',draw);

export function draw(g){
  const { p, w, walk, M, A, E, pen, line, jewel, rose, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash, crystal }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='procession')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1.7+phase),[reach,tuck]=[h*(12*cos(v)-4),h*(9+6*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.27],[10,0.68],[11,1],[14,1],[15,0.87],[17,0.33],[19,0]],
    drive:[[8,0],[9,0.17],[10,0.48],[11,1],[14,1],[15,0.83],[16,0.33],[19,0]]
  });

  const [lean,sink,tilt,door]=key(4,{
    sweep:[[7,-.46,13,-1.6,.6],[9,-.18,-6,-1.1,1],[11,.44,12,.13,.5],[15,.73,24,.38,.2]],
    drive:[[8,-.2,23,.33,1],[10,.23,18,.07,.68],[12,.81,11,.02,.05],[16,.93,19,.26,.2]],
    cast:[[8,-.32,2,-1.83,1],[12,.37,8,.13,.91]],
    idle:[[10,-0.06,3,-0.26,0.28]],
    walk:[[9,-0.038,-1.71,-0.166,-0.16],[17,0.023,1.05,0.101,0.098]],
    arsenal:[[6,-0.21,2,-1.12,1.1],[11,-0.32,-6,-1.6,1.23],[18,0.11,1,-0.56,0.84],[24,0.34,13,0.16,0.01]],
    portcullis:[[9,-0.31,1,-1.42,1.14],[13,0.21,9,0.17,0.28],[20,0.16,11,-0.31,0.04]],
    procession:[[4,0,11,-0.21,0.41],[11,-0.3,2,-1.16,1.1],[18,0.11,2,-0.84,0.87],[22,0.18,7,0.09,0.17]],
    signature:[[6,0,13,-.23,.42],[10,-.39,1,-1.65,1],[14,.15,-8,-1.34,1.2],[20,.23,5,.16,.9]],
    arrival:[[0,.7,33,.42,.76]],
    hurt:[[1,-.54,3,-.69,.72]],
    spent:[[5,.41,21,.56,.72]],
    ascend:[[7,-.19,-6,-1.15,1]],
    fury:[[5,.24,12,.27,1],[11,-.31,-9,-2,1]],
    death:[[5,-.26,19,.24,1],[13,.94,72,.39,1.6],[18,1.1,77,.83,1.9]]
  });

  let base=[lean*22,-67+sink*(p.death?1:.72)+(walk?3*cos(2*w):1.6*sin(w))],crown=polar(base,-1.55+lean*.52,79),Q=local(crown,.52*lean),face=Q(5,-9),lid=Q(-39-35*min(1,door),44-21*door);
  let a=tilt+.22+.045*sin(w),j=add(crown,66+lean*16,49+min(0,tilt)*28);
  if(lock){
    a=lerp(a,arg(contact(),contact(-1)),lock);
    j=mix(j,polar(contact(),arg(contact(),contact(-1)),-21),lock)
  }
  if(!p.death){j=clampTo(j,-31);a=min(a,Math.asin(min(1,(-3-j[1])/110)))}
  let F=local(j,a),tip=F(110),socket=Q(16,18),hingePin=Q(-26,54);
  bones([base,crown,face,Q(4,-42)],[hingePin,lid],[base,hingePin,crown,socket,j,tip]);
  flash(F(-2,p.name==="drive"?3:-92),tip,14,p.name==="drive"?7:-39);
  for(let z of [1,-1]){
    let f=foot(z*26,z>0?.5:0,12,2),k=clampTo(hinge(base,f,39,37,-1,.37),-18);
    bones([base,k,f]);
    band(base,k,14,K);
    pen(k,add(f,-6,-7),16,M,1,'plate',.65);
    pen(add(f,-17,-5),add(f,23,-4),10,S,-4,'plate');
    rose(k,13,G,A)
  }
  for(let l=0;l<5;l++)pen(Q(-16,16+l*6),Q(-50-10*l-25*lean,110-l*11+9*sin(w+l)),9,P.wine,18,'fold');
  cut(Q,M,-32,27,-25,-4,0,-34,26,-9,35,34,20,80,-17,84,-34,58);
  for(let j=-3;j<=3;j++){
    let x=j*7;
    pen(Q(x,8+5*abs(j)),Q(x,75-3*abs(j)),4,j%2?G:S,-3*j,'plate');
    jewel(Q(x,39+3*abs(j)),3,E)
  }
  for(let y of [32,65])pen(Q(-30,y),Q(28,y),4,G,7,'wire');
  pen(hingePin,lid,24,M,0,'plate',.86);
  rose(lid,16,G,A);
  chain(lid,Q(-13,72),20,S);
  cut(Q,K,-18,-20,4,-44,19,-21,18,1,4,14,-13,5);
  pen(Q(-13,-17),Q(21,-18),4,G,-2,'plate');
  line(E[4],Q(-6,-10),Q(16,-14));line(E[5],Q(2,-9),Q(16,-13));g.dot(B[5],Q(10,-11),4,2);
  crystal(Q(1,-29),Q(4,-61),7,A);
  for(let z of [1,-1]){
    let b=F(z*11),s=brace(b,Q(z*24,20),89),el=clampTo(hinge(s,b,48,43,1,z>0?1.28:2.36),-17);
    bones([crown,s,el,b,j]);
    pen(s,el,14,z<0?shade(M):M,2,'wire');
    pen(el,b,14,z<0?shade(S):S,3,'plate',.4);
    rose(s,17,M,A);
    band(F(11*z-7),F(11*z+7),8,z<0?shade(S):S,4);
    pen(F(11*z-6,-6),F(11*z+4,2),4,G,2,'plate')
  }
  cut(F,S,19,-8,36,-13,87,-9,110,0,87,9,36,13,19,8);
  crystal(F(23),tip,6,S);
  for(let x=35;x<90;x+=9)jewel(F(x),2,E);
  for(let z of [-1,1])pen(F(21),F(11,z*28),6,G,5*z,'thorn');
  rose(F(20),11,G,A);
  g.inlay(lid);
  mark(face,tip,base[0]-31,crown[0]+31,face[1]-21)
  // Sword choir
  if(g.p.name==='arsenal'){
    const u=g.i;
    if(u<10&&u>3)g.rule='fragile';
    for(let j=0;j<4;j++){
     let f=u-j*3;if(f<2||f>17)continue;
     let x=66+61*j,q=[x,-4-160*(1-ease((f-9)/4))];
     g.line(E[4],[x-13,-2],[x+13,-2]);g.crystal(add(q,0,-56),q,8,E);g.pen(add(q,-15,-51),add(q,15,-51),4,G,0,'wire');
     if(f>=10)g.hit(add(q,0,-25),15,59)
    }
  }
  // Portcullis
  if(g.p.name==='portcullis'){
    const u=g.i;
    if(u>4&&u<=20)for(let j=-2;j<=2;j++){
     let q=[j*39+103,-6-124*(1-ease((u-10)/4))];
     g.crystal(add(q,0,-91),q,9,M);g.jewel(add(q,0,-25),5,E);if(u>=12&&u<=18)g.hit(add(q,0,-39),14,81)
    }
  }
  // Sword procession • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='procession'){
    const u=g.i,[dx,alt]=key(2,{procession:[[4,0,0],[8,11,19],[12,47,34],[16,102,38],[20,147,21],[24,148,0]]});
    if(u>5&&u<22){g.rule='shell';for(let j=-1;j<=1;j++)g.edge([j*42,-6],[j*42,alt-1],5,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
