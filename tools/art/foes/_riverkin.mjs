// The three Sallowrun profiles. Coordinates follow the neck and the jaw hinge.
// The planes, cheek plates and teeth are inked at the final pixel density.
import { add } from './_elements.mjs';
import { INK, FOES_BEASTS as B, FOES_ELEMENTS as E, FOES_GARRISON as G } from '../palette.mjs';

const pearl=B.quill, coral=E.fin, gold=G.brass, brine=E.aurora;
export const shoal={
  grind:{skin:[E.gill[0],E.gill[1],E.gill[2],E.gill[3],brine[3],brine[4]],fin:coral,eye:B.ember,snout:12},
  nix:{skin:B.violet,fin:brine,eye:brine,snout:11},
  warden:{skin:E.merrow,fin:gold,eye:B.ember,snout:17},
};

function web(k,R,root,tips) {
  k.poly([root,...tips],R,{i:2});
  for(let i=0;i<tips.length;i+=2) {
    const t=tips[i];
    k.line(root,t,R[4]); k.line(add(root,[0,1]),add(t,[1,1]),R[2]);
    k.px(t,R[5]);
  }
}

export function dorsal(k,g,p,id) {
  const {skin:R,fin}=shoal[id], a=g.at;
  if(id==='grind'){
    // Flex the tail at two vertebrae. The caudal fin trails the hips in the hop.
    const curl=p.fluke??(p.lie?0:p.air?5:Math.round(2+(p.ha||0)*.15));
    const q=(x,y)=>add(g.hip,[x,y]),end=q(-18,-3-curl);
    k.tube([g.hip,q(-8,1),q(-14,-1),end],[9,7,4,2],R,{i:2});
    k.line(q(-4,-3),q(-11,-2),R[4]);k.line(q(-12,-2),end,R[4]);
    web(k,fin,end,[q(-21,-11-curl),q(-23,-7-curl),q(-22,-4-curl),q(-24,-3-curl),q(-28,-1-curl)]);
    k.line(q(-18,-2-curl),q(-20,-5-curl),fin[4]);
    web(k,fin,a(6,-4),[a(0,-13),a(5,-10),a(3,-17),a(9,-13),a(9,-19),a(15,-11),a(15,-7)]);
  } else if(id==='nix'){
    // Two long, soft fin rays slip past one another as the Nix breathes in.
    const bend=(p.hs||0)*3;
    for(const j of [0,1]){
      const b=a(13-j*6,-5), c=add(b,[-9,-3+j*6]), d=add(c,[-4,-6+bend+j*4]);
      k.tube([b,c,d,add(d,[-5,-2+j*5+bend])],[6,4,2,1],R,{i:3});
      k.line(b,c,fin[2]);k.line(c,d,fin[3]);k.px(d,fin[4]);
    }
  } else {
    // The Warden's mantle is made from overlapping brass-bound scales.
    for(let j=0;j<3;j++){
      const b=3+j*4;
      k.poly([a(b,-5),a(b-5,-12-j),a(b+3,-11),a(b+7,-6)],R,{i:2});
      k.line(a(b-5,-12-j),a(b+3,-11),fin[4]);
      k.line(a(b-5,-12-j),a(b,-7),fin[2]);k.px(a(b+1,-11),fin[6]);
    }
  }
}

export function fishHead(k,g,p,id) {
  const {skin:R,fin,eye,snout:L}=shoal[id], nix=id==='nix', warden=id==='warden';
  const h=add(g.neck,[warden?4:3,-4]);
  const pitch=Math.max(-.55,Math.min(.52,(p.hd||0)*Math.PI/180));
  const c=Math.cos(pitch),s=Math.sin(pitch);
  const a=(x,y)=>add(h,[x*c-y*s,x*s+y*c]);
  const fill=(color,...pts)=>k.L.poly(pts.map(q=>k.P(a(...q))),color);
  const line=(col,x,y,u,v)=>k.line(a(x,y),a(u,v),col);
  const dot=(col,x,y)=>k.px(a(x,y),col);
  const jaw=Math.min(6,Math.max(0,Math.round((p.jaw||0)/5)));
  k.tube([g.neck,h],[10,9],R,{i:2});
  if(warden){
    // Ragged pennant and a low, swept casque, clear of the casting hand.
    web(k,fin,a(-1,-5),[a(-20,-12),a(-12,-11),a(-15,-16),a(-6,-12),a(-6,-16),a(2,-8)]);
    fill(gold[2],[-12,-10],[-4,-9],[1,-11],[7,-6],[-5,-3]);
    line(gold[5],-10,-10,-4,-9);line(gold[6],-3,-9,1,-11);line(gold[4],1,-11,6,-7);
  } else if(nix){
    web(k,fin,a(-3,1),[a(-15,-8),a(-11,-3),a(-17,0),a(-10,1),a(-13,5)]);
    const bend=(p.hs||0)*2, tip=a(13+bend,-12+jaw*.65+bend);
    const stem=[a(-5,-5),a(-3,-13),a(2,-18),a(8+bend,-18),a(12+bend,-16),tip];
    k.tube(stem,[3,2.6,2,2,1.4,1],R,{i:4});
    k.line(stem[2],stem[3],pearl[4]);k.line(stem[1],stem[2],R[6]);
    const q=(x,y)=>add(tip,[x,y]);
    k.poly([q(0,-2),q(3,1),q(2,4),q(-1,5),q(-3,2)],brine,{i:4});
    k.line(q(-1,0),q(-1,3),brine[5]);k.dot(q(0,2),brine[5],2,2);
    const b=jaw>3?2:p.inhale?6:1;
    fill(brine[2],[-4,2],[4,2],[7,6],[4,8+b],[0,8+b],[-4,6]);
    fill(brine[p.inhale?5:3],[0,4],[6,5],[4,7+b],[1,6+b]);
    line(brine[4],-1,6,1,7+b);
    if(p.inhale){
      fill(brine[3],[-3,6],[7,4],[8,9],[4,14],[0,12]);
      fill(brine[4],[-1,7],[6,5],[6,9],[4,13],[2,12]);
      fill(brine[5],[0,7],[5,6],[3,11]);
    }
  } else {
    web(k,fin,a(-2,-3),[a(-13,-6),a(-8,-7),a(-11,-12),a(-4,-10),a(-6,-16),a(0,-12),a(2,-14),a(4,-6)]);
    line(fin[4],-7,-9,-4,-7);
  }
  // Tooth beds rotate down about the back of the mouth. A pike's narrow
  // lower jaw projects beyond the upper. The angler has a deep, black gape.
  const gape=jaw+(nix?2:0), tip=L+(warden?1:0)-Math.round(jaw*.25);
  const chin=3+gape, lip=warden?-1:nix?-2:0;
  fill(R[1],[-5,1],[L-2,0],[tip+1,chin-3],[tip-1,chin+1],[4,chin+2],[-3,5]);
  fill(pearl[3],[-2,3],[tip+1,chin-4],[tip,chin],[6,chin+1],[1,5]);
  line(pearl[4],tip-4,chin,tip,chin-1);dot(pearl[5],tip,chin-2);
  fill(INK,[-1,1],[L,lip-2],[tip,chin-3],[tip-3,chin-1],[4,2+gape*.8],[-2,2]);
  if(gape>2)line(coral[2],3,2+gape*.6,tip-3,chin-2);
  for(let x=5;x<tip;x+=nix?4:3){
    const y=2+gape*.8;
    line(pearl[4],x,y,x+1,y-(nix?3:1));dot(pearl[5],x+1,y-(nix?3:1));
  }
  // Crown, receding cheek and flat nose bridge. Each species has a different bite line.
  fill(R[1],[-8,-2],[-5,-7],[2,-8],[7,-5],[L,lip-3],[L+1,lip],[5,1],[-3,4],[-8,3]);
  fill(R[3],[-7,-3],[-5,-7],[1,-8],[7,-5],[L,lip-3],[L,lip],[4,-1],[-3,2]);
  fill(R[4],[-6,-5],[-3,-8],[2,-8],[5,-6],[-2,-5],[-6,-1]);
  line(R[5],-5,-7,-1,-8);line(pearl[5],-3,-8,-1,-8);
  line(R[4],6,-5,L,lip-3);line(R[5],L-4,lip-3,L-1,lip-3);dot(INK,L-2,lip-2);
  line(R[5],3,0,L,lip);
  for(let x=4;x<L;x+=nix?3:4){
    const y=Math.round(lip*(x-3)/(L-3));
    line(pearl[5],x,y+1,x,y+(nix?3:jaw>2?2:1));
  }
  // Gill cover and the crescent of exposed membrane.
  fill(R[2],[-10,-4],[-3,-6],[0,-2],[-2,4],[-7,6],[-5,2]);
  line(R[4],-10,-4,-4,-5);line(R[5],-8,-4,-5,-5);
  for(const x of [-5,-2]){
    line(R[0],x,-3,x-2,0);line(R[0],x-2,0,x,3);
    line(fin[3],x-1,0,x,2);dot(fin[4],x-1,0);
  }
  fill(INK,[-2,-6],[4,-5],[7,-4],[5,-1],[1,-1]);
  const e=a(3,-3);
  k.line(add(e,[-1,0]),add(e,[2,0]),eye[4]);k.px(add(e,[1,1]),eye[3]);
  k.px(e,eye[5]);k.px(add(e,[1,0]),INK);
  line(warden?gold[5]:R[5],-2,-6,5,-4);
  if(warden)line(gold[3],-5,-8,1,-7);
  k.mark('fire',a(L,1+jaw*.5));
}
