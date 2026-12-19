// Fish anatomy on the river folk's articulated bodies. Head coordinates are
// relative to the neck so a bite, a spit and a spear cast all follow its lean.
import { INK, WHITE, add } from './_elements.mjs';
import { ramp } from '../px.mjs';

const coral=ramp('#361633','#6c2547','#b9394a','#df5740','#ff9962','#ffe49b');
const gold=ramp('#3b2640','#723847','#b66b46','#edac4b','#ffe76a','#ffffcb');
const pearl=ramp('#282343','#44496a','#64829a','#91c3c4','#c4efe0','#f3ffdb');
const blue=ramp('#141334','#1e2451','#384685','#437ab5','#68bacc','#a4ffed');
const violet=ramp('#18122d','#372055','#623779','#945598','#d684ba','#ffddda');
const lagoon=ramp('#11152c','#113344','#125057','#23817b','#4fc0a5','#9cf6c7');
const mouth=ramp('#100c20','#3a132b','#762440','#bd3c55','#ff9775','#ffefae');

export const shoal={
  grind:{skin:lagoon,fin:coral,light:gold,snout:12},
  nix:{skin:violet,fin:lagoon,light:lagoon,snout:11},
  warden:{skin:blue,fin:gold,light:coral,snout:17},
};

function rays(k,root,tips,R) {
  k.poly([root,...tips],R,{i:2});
  for(let i=0;i<tips.length;i+=2) k.tube([root,tips[i]],[2,1],R,{i:4});
}

export function dorsal(k,g,p,id) {
  const {skin,fin}=shoal[id], w=id==='warden'?2:0;
  if(id==='grind'){
    const a=g.hip,b=add(a,[-10,1]),c=add(a,[-18,-3-(p.air?4:0)]);
    k.tube([a,b,c],[9,6,2],skin,{i:2});
    rays(k,c,[add(c,[-6,-6]),add(c,[-6,0]),add(c,[-9,3])],fin);
  }
  const end=g.at(6,-6-w);
  rays(k,end,[g.at(3,-11-w),g.at(6,-10-w),g.at(8,-15-w),g.at(10,-12-w),
    g.at(15,-16-w),g.at(15,-7-w),g.at(17,-6-w)],fin);
  k.tube([g.at(3,-4),g.at(12,-5),g.at(15,-4)],[5,6,4],skin,{i:2});
}

export function fishHead(k,g,p,id) {
  const {skin:R,fin,light,snout:L}=shoal[id], nix=id==='nix', warden=id==='warden';
  const h=add(g.neck,[warden?4:3,-4]);
  const pitch=Math.max(-.55,Math.min(.52,(p.hd||0)*Math.PI/180));
  const c=Math.cos(pitch),s=Math.sin(pitch);
  const a=(x,y)=>add(h,[x*c-y*s,x*s+y*c]);
  const jaw=Math.min(6,Math.max(0,Math.round((p.jaw||0)/5)));
  k.tube([g.neck,h],[11,13],R);
  // Wide rayed operculum and a spined dorsal crest, separate from the pupil.
  rays(k,a(-3,1),[a(-15,-6),a(-12,-1),a(-17,2),a(-11,3),a(-12,8)],fin);
  if(!nix) rays(k,a(3,-4),[a(-10,-7),a(-7,-9),a(-9,-13),a(-2,-10),a(-2,warden?-17:-12),
    a(2,-10),a(4,warden?-14:-9)],fin);
  k.ball(h,9,8,R,{i:3,hi:true});
  k.poly([a(-5,-6),a(2,-9),a(8,-5),a(L,-3),a(L+1,0),a(8,3),a(-2,4)],R,{i:4});
  // Broad hinged lower jaw, dark gape, two staggered rows of inward-facing teeth.
  k.poly([a(-3,2),a(L-2,-1),a(L+1,1+jaw),a(L-3,4+jaw),a(3,7+jaw*.5),a(-3,5)],pearl,{i:3});
  k.poly([a(-2,2),a(L,-2),a(L,1+jaw),a(3,4+jaw*.7)],mouth,{i:0,rim:false});
  if(jaw>2) k.line(a(3,3+jaw*.7),a(L-3,jaw),mouth[3]);
  for(let x=3;x<L;x+=3) {
    const y=1-Math.round(3*(x-3)/(L-3));
    k.line(a(x,y),a(x,y+1+(jaw>2?1:0)),pearl[5]);
    if(jaw>1) k.px(a(x+1,y+1+jaw),pearl[4]);
  }
  k.line(a(1,0),a(L,-3),R[5]); k.px(a(L-2,-4),INK);
  for(let j=0;j<3;j++){
    const x=-6+j*2;
    k.line(a(x,-3),a(x-1,1),R[0]); k.line(a(x-1,1),a(x+1,4),R[1]);
    k.px(a(x,2),fin[4]);
  }
  k.ball(a(4,-4),4,3.6,R,{i:0});
  k.ball(a(4,-4),2.8,2.6,light,{i:4,hi:true});
  k.line(a(5,-5),a(5,-3),INK); k.px(a(4,-5),WHITE);
  k.line(a(0,-9),a(7,-6),R[5]);
  if(nix) {
    // An angler's glowing esca. Its arc bends toward the jaw on the spit.
    const end=a(13+(p.hs||0),-12+jaw*.4);
    k.tube([a(-2,-7),a(0,-14),a(5,-18),a(11,-17),end],[3,2,2,1.5,1.5],R,{i:4});
    k.ball(end,3,3,light,{i:4}); k.dot(end,pearl[5],2,2);
    k.ball(a(2,6),4+jaw*.4,3+jaw*.4,light,{i:jaw?4:2});
  }
  k.mark('fire',a(L,1+jaw*.5));
}
