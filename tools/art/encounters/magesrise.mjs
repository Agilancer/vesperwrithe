// Irielle • silk moth. A pair of spinnerets brace a hidden third pair of grasping limbs.
import { forge } from './_print.mjs';
import { P, G, B, K, I, PI, TAU, sin, cos, round, add, mix, local, hinge, polar, shade, clampTo, brace, groundArc } from './_engrave.mjs';
export const bake=()=>forge('magesrise',draw);

export function draw(g){
  const { w, M, A, E, pen, line, dot, jewel, rose, foot:strideFoot, key, mark, bones, contact, cut, band, flash }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='flutter')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/20,h=k<=0||k>=1?0:sin(k*PI);
    const v=TAU*(k*1+phase),[reach,tuck]=[h*(11*sin(v*1.5)-7),h*(18+7*cos(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.16],[10,0.48],[11,1],[14,1],[15,0.86],[17,0.36],[19,0]],
    drive:[[8,0],[9,0.32],[10,0.73],[11,1],[14,1],[15,0.82],[16,0.36],[19,0]]
  });

  const [bank,y,spread]=key(3,{
    sweep:[[6,.21,8,-.31],[8,-.43,-6,.84],[11,.31,14,.78],[14,.82,34,-.41],[17,.56,23,-.61]],
    drive:[[7,-.41,26,-.67],[9,-.47,14,-.74],[12,1.07,27,1.06],[15,1.14,41,.57]],
    idle:[[6,0.07,-8,0.49],[11,-0.09,9,-0.42]],
    walk:[[7,0.045,4.56,0.314],[15,-0.027,-2.8,-0.191]],
    hypnosis:[[5,-0.33,29,-0.94],[10,0.05,-24,1.13],[14,0.37,3,-0.37],[20,-0.23,-17,1.16],[25,0.19,13,-0.8],[30,0.32,-11,0.73],[36,-0.25,19,-0.38]],
    pollen:[[9,-0.29,12,-0.51],[14,0.21,-13,1.16],[20,0.41,6,0.44]],
    flutter:[[4,0.3,12,-0.57],[7,-0.25,-7,1.1],[12,0.21,3,-0.51],[16,-0.35,-9,0.93],[21,0.31,9,0.42]],
    signature:[[10,-.45,16,-.77],[13,.11,-17,1.2],[17,.51,9,.73],[21,-.42,7,-.17]],
    cast:[[8,-.24,24,-.53],[12,.37,-9,1.18]],
    arrival:[[0,-.38,65,-.91]],
    spent:[[4,.14,32,-.53]],
    ascend:[[7,-.23,-14,1]],
    hurt:[[1,-.79,11,-.61]],
    fury:[[5,.47,28,-.89],[12,-.34,-16,1.31]],
    death:[[5,-.51,8,.71],[12,.51,95,-1],[18,.74,117,-1.23]]
  });

  let cocoon=[20*bank-11,-78+y*.61+6*sin(w)],thorax=add(cocoon,14+34*bank,-49+y*.37),n=add(thorax,14,-22+11*bank),Q=local(n,bank*.41),hand=clampTo(add(thorax,69+21*bank,29-32*spread),-15);
  if(lock){
    hand=mix(hand,contact(),lock)
  }
  bones([cocoon,thorax,n]);
  flash(add(hand,-87,-71),add(hand,24,7),11,-35);
  for(let z of [1,-1]){
    let socket=add(thorax,z*9,-3),sweep=.52+.38*spread-.08*cos(w)+.08*z*bank,
        edge=polar(socket,z>0?-sweep:PI+sweep,151),lower=groundArc(socket,z>0?.39-.19*spread:PI-.39+.19*spread,104,-8);
    bones([thorax,socket,edge],[socket,lower]);
    for(let l=0;l<13;l++){
      let q=add(mix(edge,lower,l/12),z*21*sin(l*.69),-18*sin(l*.49));
      pen(socket,q,13,z>0?shade(l%3?M:P.violet):l%3?M:P.violet,z*9,"plate",.43);
      jewel(mix(socket,q,.91),4,A);
      line(A[2],socket,mix(socket,q,.86))
    }
    for(let q of [mix(socket,edge,.71),mix(socket,lower,.69)]){
      jewel(q,18,A,14);
      jewel(q,15,K,12);
      jewel(q,9,E);
      jewel(q,5,M);
      dot(B[5],add(q,-5,-4),4)
    }
    let spindle=foot(45*z,z>0?0:.5,12);
    pen(cocoon,spindle,15,M,-16*z,'fold');
    bones([cocoon,spindle]);
    for(let j=0;j<4;j++)pen(cocoon,add(spindle,z*(12*j-21),-8-7*sin(w+j)*z),10,j%2?M:K,21*z,'fold')
  }
  pen(cocoon,thorax,18,M,1,'wire');
  pen(thorax,n,13,A,1,'wire');
  for(let j=0;j<6;j++)rose(mix(thorax,cocoon,j/6),12-j*.77,M,E,6,w*.03);
  pen(Q(11,-8),Q(21,14),7,shade(A),-5,'plate');
  for(let z of [1,-1]){
    let a=Q(z*11,-8),b=Q(z*37+9*sin(w),-57);
    pen(a,b,4,G,z*13,'thorn');
    jewel(b,5,E);
    if(z<0)pen(a,Q(-18,17),8,A,4,'plate');
    let tip=add(n,39+z*6,35+z*10),k=clampTo(hinge(thorax,tip,z>0?38:29,z>0?31:24,1,1.5),-8);
    pen(thorax,k,6,M,3,'wire');
    pen(k,tip,5,z>0?A:shade(A),-3,'plate',.44);
    jewel(k,6,G);jewel(k,3,E);jewel(tip,4,A);
    bones([n,a,b],[thorax,k,tip])
  }
  cut(Q,P.skin,-14,-13,8,-17,16,-2,11,3,8,12,-8,8);
  pen(Q(-13,-6),Q(13,-6),4,K,-1,'plate');
  jewel(Q(8,-5),3,E);
  g.line(P.skin[4],Q(7,-1),Q(11,1),Q(8,2));
  g.line(I,Q(3,5),Q(10,4));g.dot(B[4],Q(6,6),4,1);
  let base=brace(hand,add(cocoon,7,-24),124),e=clampTo(hinge(base,hand,66,60,1,1.95),-11);
  pen(cocoon,base,11,K,1,'wire');jewel(base,10,A);
  pen(base,e,9,M,3,'wire');
  jewel(e,8,A);band(e,hand,5,A,5);jewel(hand,6,M);
  rose(hand,8,G,E);
  bones([cocoon,base,e,hand]);
  for(let j=0;j<3;j++)pen(hand,add(hand,29,9*j-6),5,A,-9,'thorn');
  g.inlay(thorax);
  mark(n,hand,cocoon[0]-23,thorax[0]+28,n[1]-15)
  // Slumber dust
  if(g.p.name==='hypnosis'){
    const u=g.i;
    if(u>5&&u<26)g.rule='fragile';
    if(u>4&&u<34)for(let j=0;j<8;j++){
     let v=(u-5-j*.73)/22;if(v<0||v>1)continue;
     let fly=[18+255*v,-65+(j%2?1:-1)*47*sin(v*PI*2+.37*j)];
     for(let z of [-1,1])g.pen(fly,add(fly,z*13,-5+9*cos(u*1.6+j)),7,j%2?P.violet:B,z*4,'plate');
     g.jewel(fly,4,G);if(v>.19)g.hit(fly,17,13)
    }
  }
  // Sleep dust
  if(g.p.name==='pollen'){
    const u=g.i;
    for(let j=0;j<16;j++){
     let f=(u-4-j%4)/15;if(f<0||f>1)continue;
     let q=mix(hand,[39+j*14,-8-(j%3)*17],f);
     q[0]+=16*sin(u*.6+j);g.jewel(q,5,E);if(f>.5)g.hit(q,12,12)
    }
  }
  // Lantern drift • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='flutter'){
    const u=g.i,[dx,alt]=key(2,{flutter:[[4,0,0],[8,-41,54],[12,-88,39],[16,-109,87],[20,-164,69],[24,-182,0]]});
    if(u>4&&u<20)g.rule='fragile'
    g.advance=round(dx);g.move(0,-alt)
  }
}
