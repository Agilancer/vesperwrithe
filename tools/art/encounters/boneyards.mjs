// Vulture Saint • S-neck scavenger. The bare neck unfolds into a descending beak rake.
import { forge } from './_print.mjs';
import { P, G, B, K, PI, TAU, sin, cos, abs, min, round, add, mix, local, ease, hinge, polar, shade, clampTo, brace, groundArc } from './_engrave.mjs';
export const bake=()=>forge('boneyards',draw);

export function draw(g){
  const { w, M, E, pen, jewel, chain, foot:strideFoot, key, mark, bones, contact, cut, band, flash, arc }=g;
  function foot(x,phase,lift,cycles){
    if(g.p.name!=='hop')return strideFoot(x,phase,lift,cycles);
    const k=(g.t*24-4)/16,h=k<=0||k>=1?0:abs(sin(PI*(g.t*24-4)/(g.t*24<12?8:8)));
    const v=TAU*(k*1+phase),[reach,tuck]=[h*18*cos(v),h*(16+10*sin(v))];
    return [x+reach,-1-tuck]
  }
  // Blend into the authored contact positions before the active frames.
  const [lock]=key(1,{
    sweep:[[8,0],[9,0.24],[10,0.62],[11,1],[14,1],[15,0.87],[17,0.56],[19,0]],
    drive:[[8,0],[9,0.27],[10,0.71],[11,1],[14,1],[15,0.83],[16,0.56],[19,0]]
  });

  const [hunch,stretch,span]=key(3,{
    sweep:[[5,11,-12,-.24],[8,-14,-61,.87],[10,3,-7,1],[13,47,49,-.13],[16,51,29,-.67]],
    drive:[[7,23,-39,-.61],[9,31,-54,-.27],[12,34,71,.96],[16,39,84,.33]],
    cast:[[7,11,-33,-.23],[12,-11,33,.73]],
    idle:[[4,8,11,-0.09],[12,-7,-17,0.19]],
    walk:[[5,5.12,-6.27,-0.058],[13,-3.12,3.85,0.035]],
    carrion:[[6,-15,-28,0.63],[10,49,29,-0.53],[14,3,32,0.32],[18,48,66,-0.18],[22,-3,18,0.38],[26,51,-14,-0.5],[31,9,-23,-0.24]],
    marrow:[[7,22,-37,-0.48],[13,-11,28,0.92],[19,34,48,0.21]],
    hop:[[4,29,-36,-0.41],[8,-9,16,1],[12,33,37,-0.52],[16,-13,8,1.07],[20,36,49,0.61]],
    signature:[[9,34,-47,-.7],[12,-17,11,1.12],[16,38,53,.49],[19,11,9,-.5]],
    arrival:[[0,56,-41,-.7]],
    hurt:[[1,-18,-58,.41]],
    spent:[[5,29,-6,-.31]],
    fury:[[7,28,-29,-.67],[11,-18,21,1.09]],
    ascend:[[8,-13,8,1]],
    death:[[4,4,-41,.4],[12,79,-17,-.93],[18,108,11,-1.12]]
  });

  let hip=[-27+stretch*.29,-69+hunch*.58+4*sin(w*2)],hump=add(hip,12,-46+hunch*.31),crook=add(hump,24,-37+23*sin(w)*.21+hunch*.4),n=add(crook,51+stretch*.59,28+hunch*.85);
  if(lock){
    n=mix(n,add(contact(),-6,-5),lock)
  }
  n=clampTo(n,-28);
  hump=brace(n,hump,107);crook=mix(crook,mix(hump,n,.52),.32);
  let Q=local(n,.21+hunch*.006),beak=Q(32,9),f=arc(hump,add(crook,-24,-21),add(n,-16,-41),n),wrist=polar(hump,3.8+.66*span-.13*sin(w),71);
  bones([hip,hump,f(.32),f(.67),n,beak],[hump,wrist]);
  flash(add(n,-43,-108),beak,13,-22);
  for(let z of [-1,1]){
    let footpad=foot(23*z,z>0?.5:0,14,2),socket=add(hip,z*11,0),k=clampTo(hinge(socket,footpad,44,42,1,2.57),-16);
    bones([hip,socket,k,footpad]);
    pen(socket,k,13,z<0?shade(M):M,-7,'plate',.53);
    band(k,footpad,7,shade(P.bark),7);
    pen(add(footpad,2,-8),add(footpad,-13,-1),4,B,3,"thorn");
    for(let j=0;j<3;j++)pen(add(footpad,-7,-3),add(footpad,8+j*6,-1),4,B,-5,'thorn')
  }
  pen(hip,hump,34,M,5,'wire');
  chain(hump,add(hip,16,9),16,G,4);
  for(let j=0;j<12;j++){
    let q=mix(wrist,hump,j/11),b=groundArc(q,PI-.27-.055*j+.4*span+.05*sin(w-j*.42),103-2*j,-21);
    pen(q,b,12,j%3?M:K,-17);
    pen(q,mix(q,b,.6),9,j%2?P.bark:M,-11,'plate');
    bones([q,b])
  }
  pen(hump,wrist,14,M,6,'plate',.53);
  for(let j=0;j<18;j++)pen(f(j/18),f((j+1.46)/18),12-j*.26,j%4?P.hide:P.wine,0,'wire');
  for(let j=0;j<9;j++)pen(hump,polar(hump,j*.42,36),11,B,-6,'leaf');
  cut(Q,B,-17,-9,-7,-19,10,-16,21,-6,12,12,-8,14,-19,7);
  pen(Q(1,9),Q(24,16),7,P.bark,4,'plate');
  pen(Q(12,-3),beak,9,G,-6,'plate',.38);
  pen(beak,Q(26,22),5,B,-4,'thorn');
  jewel(Q(6,-4),6,K);
  jewel(Q(8,-5),3,E);
  g.inlay(mix(hip,hump,.62));
  mark(Q(8,-5),beak,hip[0]-27,hump[0]+33,min(hump[1]-24,crook[1]))
  // Carrion drill
  if(g.p.name==='carrion'){
    const u=g.i;
    for(let [i,x] of [[10,140],[18,205],[26,83]]){
     let v=abs(u-i);if(v>6)continue;
     let pit=[x,-6];if(u<=i)g.ring(pit,21,5,G);
     if(v<=3){let tooth=mix(beak,pit,1-ease(v/3));g.pen(beak,tooth,13,B,9,'thorn');g.hit(tooth,36,27)}
    }
  }
  // Bone mill
  if(g.p.name==='marrow'){
    const u=g.i;
    if(u>5&&u<22){
     let f=ease((u-7)/13),q=mix(beak,[292,-26],f);
     for(let j=0;j<6;j++)g.edge(q,polar(q,j*PI/3-u*.66,32),5,j%2?B:E,u>=9)
    }
  }
  // Carrion double hop • horizontal displacement from takeoff and floor clearance
  if(g.p.name==='hop'){
    const u=g.i,[dx,alt]=key(2,{hop:[[4,0,0],[8,64,47],[12,99,0],[16,146,64],[20,194,0],[24,194,0]]});
    if(abs(u-12)<2||abs(u-20)<2){g.hit(beak,38,34);g.spark(beak,15,E)}
    g.advance=round(dx);g.move(0,-alt)
  }
}
