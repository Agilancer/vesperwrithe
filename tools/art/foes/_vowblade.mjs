// Vowblade. A reliquary of swords with a burning oath in place of a face.
import {plateRig, collapse, FG, f, add, perp, dir, clamp, O, HERO} from './_plate.mjs';
import {INK} from '../palette.mjs';
import {angles} from './_garrison.mjs';
const S=FG.steel, G=FG.burnish, C=FG.wine, P=FG.plume;
const helm={at:[10,19],shear:.14,pal:{g:G[3],G:G[5],A:G[6],k:INK},g:[
 '..G........G.........',
 '..AG......GA....G....',
 '..gAG.455.GA...G.....',
 '...gAG654gGA44Gg.....',
 '...3gGA43GAg3Gg43....',
 '..154gG33GAgGg3321...',
 '..2543gggGAGg344321..',
 '..2343323GAg34565432.',
 '..1gGAGGAGAGGGGGGGGg.',
 '...22kkkgGAkkkkkkkk..',
 '...123kkkGgceeeEEek..',
 '...1gG333gG44554gG3..',
 '....2G423gG343gG43...',
 '....13G32gG32gG32....',
 '.....2gG2gG32G32.....',
 '.....123GgG3G32......',
 '......123GGG32.......',
 '.......122G32........',
 '........1121.........']};
const shift=(a,x,y)=>[a[0]+x,a[1]+y];
function blade(L,h,u){
 const n=perp(u),at=(x,y=0)=>add(add(h,u,x),n,y);
 const fill=(col,...ps)=>L.poly(ps.map(([x,y])=>at(x,y)),col);
 fill(G[3],[-6,-1],[6,-1],[6,1],[-6,1]);
 fill(G[5],[-7,0],[-5,-2],[-3,0],[-5,2]);
 for(const s of [-1,1]){
  fill(s>0?S[3]:S[6],[3,0],[6,s*3],[19,s*2],[26,0]);
  fill(G[s>0?3:5],[2,0],[1,s*5],[4,s*8],[4,s*5],[7,s*2],[6,0]);
 }
 L.line(...at(6),...at(21),O[2]);L.line(...at(7),...at(15),O[4]);
 fill(O[3],[2,0],[4,-2],[6,0],[4,2]);
}
export const spinning=angles(12,(L,c,u)=>blade(L,add(c,u,-9),u),46);
const rig=plateRig({
 k:1.36,wide:1.58,armW:1.15,chest:1.18,pauldron:1.26,shN:-4,shF:4,neck:2,
 pauldronTrim:G,trim:G,helm,M:S,mail:FG.black,wlen:26,
 stand:{hip:[0,40],lean:4,fn:[10,0,0],ff:[-10,0,0],anT:[10,42],afT:[16,48],w:128},
 springs:{sway:['neck',.06,.24,.35,.28]},
 weapon:blade,
 torso:({u,v,df})=>u>6&&u<15&&Math.abs(u-10+Math.abs(v)*.65)<1?G[df<3?5:3]:undefined,
 back(L,{T,g,p}){
  if(p.heap)return;
  const a=T(g.neck),s=clamp(p.sway||0,-5,5),end=-(p.lean>40?g.neck[1]+4:g.neck[1]+9);
  const at=(x,y)=>shift(a,x+s*y/60,y);
  for(let i=0;i<4;i++){
   const x=-41+i*11-(p.flare||0),y=end-[9,2,0,6][i];
   L.poly([at(-7,0),at(-14,12),at(x-3,y),at(x+4,y-5),at(x+8,y+1),at(4,10)],C[i%2?2:1]);
   L.poly([at(-9,9),at(x-2,y-1),at(x+3,y-6),at(-8,19)],C[i?3:4]);
   L.line(...at(x-2,y-4),...at(x+4,y-8),G[4]);
  }
  // Three blades fan out behind the mantle, points down.
  for(let i=0;i<3;i++)blade(L,at(-14-8*i,2+i*5),dir(16+i*11));
 },
 skirt(L,{T,g,p}){
  const a=T(g.hip),tip=shift(a,-7+(p.sway||0),27);
  if(p.heap)return;
  L.poly([shift(a,-9,-2),shift(a,6,0),shift(tip,6,-5),tip,shift(tip,-6,-5)],C[2]);
  L.poly([shift(a,-6,0),shift(a,2,1),tip,shift(tip,-4,-6)],C[3]);
  L.line(...shift(a,-1,6),...shift(tip,0,-6),G[5]);
  L.line(...shift(a,-5,10),...shift(a,2,10),G[4]);
 },
 crest(L,{head,p}){
  const a=[head.x+7,head.y+5],s=clamp(p.sway||0,-4,4);
  const at=(x,y)=>shift(a,x,y+s*x/32);
  for(let i=0;i<3;i++){
   const y=i*3;
   L.poly([a,at(-9,-11+y),at(-19,-11+y),at(-37+i*4,-3+y),at(-24,-4+y),at(-30,1+y),at(-13,-4+y)],P[2+i%2]);
   L.line(...at(-23,-8+y),...at(-12,-10+y),P[4]);
  }
 },
 front(L,{T,g,p}){
  const a=T(g.shN);
  // Gilded wing on the shoulder, with a lozenge of trapped light.
  for(let i=0;i<3;i++){
   const b=shift(a,-6,-2+i*3),t=shift(b,-10+i*2,-8+i);
   L.poly([t,shift(b,5,0),shift(b,3,4),shift(b,-4,2)],G[3]);
   L.line(...t,...shift(b,4,0),G[5]);
  }
  L.poly([shift(a,0,-5),shift(a,4,0),shift(a,0,5),shift(a,-4,0)],G[2]);
  L.line(...shift(a,-3,0),...shift(a,0,-4),G[6]);
  L.line(...shift(a,0,-2),...shift(a,0,2),O[3]);
  if(p.shine){
   const t=T(add(g.armN.hand,g.wu,23));
   for(const [x,y] of [[5,0],[0,5]])L.line(...shift(t,-x,-y),...shift(t,x,y),O[3]);
   L.line(...shift(t,-1,0),...shift(t,1,0),O[4]);
  }
 }
});
const {P:pose,stepFoot}=rig;
const key=(d,o={},more)=>f(d,pose(o),more);
function clips(){
 const idle={loop:true,frames:[key(13),key(10,{hy:1,anT:[10,43],eye:1}),key(12,{hy:1,w:131}),key(11,{ht:2})]};
 const foot=i=>stepFoot(i,{adv:4,x0:8,lift:[3,6,3]});
 const walk={loop:true,frames:Array.from({length:8},(_,i)=>key(6,{
  hip:[0,[39,40,41,40][i%4]],fn:foot(i),ff:foot(i+4),lean:7,
  anT:[10+Math.round(4*Math.cos(i*Math.PI/4)),43],w:124+[0,3,6,3,0,-3,-6,-3][i]
 },{adv:4}))};
 const open={wn:null,hn:'open'};
 const cast={loop:false,frames:[
  key(7,{hip:[-2,38],anT:[-8,44],w:72,lean:0}),
  key(7,{hip:[-4,39],lean:-6,anT:[-27,62],w:196,anB:-1,afT:[18,59]}),
  key(16,{hip:[-4,39],lean:-8,anT:[-26,71],w:218,anB:-1,afT:[18,59],eye:1,shine:1}),
  key(3,{lean:7,anT:[-4,81],w:153,anB:-1,flare:4}),
  key(4,{...open,lean:26,hip:[4,37],anT:[31,55],afT:[-5,42],tw:1,flare:9,
    smear:{c:[4,-57],ra:44,rb:42,a0:-1.37,a1:-.08,w:6}},{ev:'cast',pt:'hand'}),
  key(9,{...open,lean:24,hip:[3,37],anT:[23,34],afT:[-5,40],flare:6}),
  key(6,{...open,anT:[0,44],lean:9}),
  key(8,{anT:[-17,62],anB:-1,w:202}),key(7,{anT:[-4,76],w:146}),key(6,{anT:[15,53],w:121})
 ]};
 const poke={loop:false,frames:[
  key(8,{hip:[-3,38],lean:0,anT:[-12,38],w:90}),
  key(11,{hip:[-4,37],lean:-3,anT:[-14,38],w:90,shine:1,eye:1}),
  key(3,{lean:12,anT:[12,39],w:90}),
  key(5,{lean:28,hip:[4,36],tw:1,anT:[26,39],w:90,flare:7},{hit:[6,-44,46,10]}),
  key(5,{lean:22,hip:[3,37],tw:1,anT:[22,39],w:90},{hit:[6,-44,42,10]}),
  key(10,{lean:12,anT:[13,40],w:104})]};
 const reel=pose({lean:-15,hip:[-3,38],ht:-12,anT:[-15,39],w:45,eye:2});
 const hurt={loop:false,frames:[f(4,reel),key(6,{lean:-8,anT:[-7,35],w:61}),key(5,{lean:2,w:95})]};
 const heap=pose({...open,heap:1,hip:[0,7],lean:85,an:[-68,18],af:[70,12],fn:[-18,3,-66],ff:[-29,2,-70],floorW:[32,4,90]});
 const death=collapse({reel,stagger:pose({lean:8,hip:[0,32],w:41}),buckle:pose({lean:25,hip:[0,22],w:70}),
  kneel:pose({...open,lean:38,hip:[0,15],floorW:[27,4,90],helmOff:{x:9,h:48,k:'air'}}),
  sink:[{...heap,lean:61,hip:[0,12]},{...heap,lean:73}],heap,
  helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']],wisp:[13,12],pts:[[0,-15],[23,-8]]});
 return {idle,walk,throw:cast,poke,hurt,death};
}
const knight=rig.air(rig.kindOf(clips),{tuck:.55});

// Keep the plate rig's blended edge and empty-helm shadows in master ink.
const tones = new Set([0, INK, ...Object.values(FG).flat(), ...Object.values(HERO).flat()]);
export const vowblade = {
  ...knight,
  draw(p, o) {
    const frame = knight.draw(p, o), pixels = frame.img.d;
    for (let i = 0; i < pixels.length; i++) if (!tones.has(pixels[i])) pixels[i] = INK;
    return frame;
  },
};
