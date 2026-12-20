// Sister of Salt • stranded siren. One arm winds her net and the other slashes with a coral comb.
import { forge } from './_print.mjs';
import { P, G, S, I, sin, cos, abs, round, add, mix, dist, local, ease, hinge, polar, shade, clampTo, brace } from './_engrave.mjs';
export const bake=()=>forge('oubliette',draw);

export function draw(g){
  const { t, w, M, A, E, pen, line, jewel, rose, chain, key, mark, bones, contact, cut, band, flash, crystal, arc }=g;
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.07],[10,0.5],[11,1],[14,1],[15,0.84],[17,0.31],[19,0]],
    drive:[[8,0],[9,0.32],[10,0.71],[11,1],[14,1],[15,0.80],[16,0.31],[19,0]]
  });

  const [r,lift,crook]=key(3,{
    sweep:[[6,-.16,18,.7],[8,-.58,-7,1.19],[11,.52,11,.32],[14,1.02,32,-.6],[17,.8,37,-.35]],
    drive:[[8,-.71,23,-.41],[10,.09,19,-.45],[12,1.16,8,-.31],[15,1.07,18,-.61]],
    idle:[[5,0.09,9,0.24],[10,-0.11,-6,-0.11]],
    walk:[[6,0.058,-5.13,0.154],[14,-0.035,3.15,-0.094]],
    trammel:[[6,-0.59,19,0.46],[10,0.16,-9,1.07],[16,0.71,32,-0.41],[20,0.29,12,0.09],[25,-0.43,-9,1.13],[29,-0.21,11,0.55]],
    stocks:[[8,-0.52,18,0.72],[13,0.59,22,-0.32],[17,-0.21,-8,1.01]],
    shackle:[[5,-0.52,22,-0.16],[11,0.52,19,0.74],[16,0.24,11,-0.34],[20,-0.41,-8,0.94]],
    signature:[[9,-.71,31,-.16],[12,-.28,-14,1.04],[16,.64,21,-.47],[20,-.15,1,.9]],
    cast:[[7,.21,16,.16],[12,.22,-10,.67]],
    ascend:[[7,-.36,-12,.56]],
    fury:[[6,.39,26,-.36],[13,-.35,-8,1.11]],
    arrival:[[0,.52,62,-.68]],
    hurt:[[1,-.63,7,.81]],
    spent:[[5,.59,27,-.51]],
    death:[[4,-.28,29,.69],[13,1.24,78,-.85],[18,1.6,84,-.64]]
  });

  let pelvis=[12*r,-55+3*sin(w)+lift*.44],s=polar(pelvis,-1.52+r*.8,67-lift*.42),n=add(s,11,-20+7*r),Q=local(n,.47*r);
  let f=arc(pelvis,[-31,-14+6*sin(w)],[-83,-15-8*sin(w)],[-118+9*sin(w),-31+14*cos(w)]),hand=add(s,49+21*r,34-62*crook);
  if(lock){
    hand=mix(hand,contact(),lock)
  }
  hand=clampTo(hand,-14);
  let comb=add(hand,32,3),socket=brace(hand,s,76),el=hinge(socket,hand,42,36,1,1.78),net=brace(s,add(s,-42-21*r,37+21*crook),59),far=hinge(s,net,34,30,-1,2.45);
  bones([f(1),f(.66),f(.33),pelvis,s,n],[s,socket,el,hand,comb],[s,far,net]);
  flash(net,comb,10,-69);
  for(let j=0;j<21;j++){
    let t=j/21,r=26-20*t;
    pen(f(t),f(t+.06),r,M,1,'wire');
    for(let z of [-1,0,1])pen(f(t,r*z*.6),f(t+.12,r*z*.38),r*.43,z?M:A,-3,'plate')
  }
  for(let j=0;j<6;j++)pen(f(1),add(f(1),-44+j*9,-17-j*6+13*sin(w-j*.38)),8,j%2?A:M,-7);
  pen(pelvis,s,19,M,-4,'fold',.24);
  pen(s,n,9,P.ash,0,'wire');
  pen(s,far,8,shade(A),-2,'wire');pen(far,net,7,A,-2,'plate',.5);
  for(let j=0;j<6;j++){
    let q=add(pelvis,19+j*10,54-lift*.44-3*sin(w));
    chain(net,q,15,j%2?S:M);
    jewel(q,4,A)
  }
  for(let j=0;j<11;j++)pen(Q(-9,-9),add(s,-104+7*j-13*r,14+6*j+14*sin(w-j*.38)+9*cos(j*4)),9,j%3?M:shade(P.tide),17,'leaf');
  cut(Q,P.ash,-15,-14,8,-17,13,-4,18,0,12,3,9,12,-10,10);
  line(I,Q(2,-3),Q(11,-5));
  jewel(Q(8,-4),2,E);
  jewel(Q(9,6),3,P.wine,4);
  for(let j=-3;j<=2;j++)crystal(Q(j*4,-9),Q(j*9,-34+4*abs(j)),5,A);
  for(let j=0;j<6;j++){
    let q=mix(s,pelvis,j/6);
    pen(add(q,-12,-3),add(q,18,-6),7,A,8,'plate');
    jewel(q,4,E)
  }
  if(dist(socket,s)>2)pen(s,socket,10,A,1,"wire");
  pen(socket,el,10,P.ash,1,'plate',.56);
  pen(el,hand,8,P.ash,-3,'plate',.6);
  rose(s,11,S,E);
  band(hand,comb,6,A,6);
  for(let j=0;j<5;j++){
    let q=mix(hand,comb,j/5);
    pen(q,add(q,8,-19+j),4,E,3,'thorn')
  }
  pen(add(hand,-4,-5),add(hand,8,1),4,A,2,"plate",.45);
  g.inlay(s);
  mark(n,comb,-24,s[0]+23,n[1]-14)
  // Cast net
  if(g.p.name==='trammel'){
    const u=g.i;
    if(u>4&&u<31){
     let v=ease((u-5)/12)*ease((31-u)/12),q=[27+211*v,-30-62*ease((u-16)/5)],width=11+v*40;
     for(let j=-3;j<=3;j++){
      let p=add(q,width*j/3,7*cos(j));
      g.line(S[4],net,p);g.jewel(p,6,G);
      if(u>=10&&u<=26)g.hit(p,14,14)
     }
     for(let j=1;j<6;j++)g.chain(mix(net,add(q,-width,0),j/6),mix(net,add(q,width,0),j/6),6,A,2)
    }
  }
  // Closing stocks
  if(g.p.name==='stocks'){
    const u=g.i;
    if(u>4&&u<20){
     let f=ease((u-9)/5);
     for(let z of [-1,1]){
      let q=[105,-73+z*(65-56*f)];
      g.edge(add(q,-55,0),add(q,55,0),7,M,false);
      for(let j=-2;j<=2;j++)g.edge(add(q,23*j,0),add(q,23*j,-14*z),4,E,u>10)
     }
    }
  }
  // Manacle recoil • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='shackle'){
    const u=g.i,[dx,alt]=key(2,{shackle:[[4,0,0],[8,42,29],[12,118,9],[16,116,5],[20,54,31],[24,21,0]]});
    if(u>=9&&u<19){g.ring(comb,29,26,E);g.hit(comb,46,41)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
