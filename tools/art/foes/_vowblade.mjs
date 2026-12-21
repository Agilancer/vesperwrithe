// Vowblade. A reliquary of swords with a burning oath in place of a face.
import {plateRig, collapse, FG, f, add, perp, dir, clamp, local, litSide, ribbon, O, HERO, fanOf} from './_plate.mjs';
import {INK} from '../palette.mjs';
import {angles} from './_garrison.mjs';
const S=FG.steel, G=FG.burnish, C=FG.wine, P=FG.plume;
// A great bascinet, lit from the front: a gilt brow band over the face and a gilt cross down the visor, the oath
// burning in the slit either side of its upright, breaths cut in the bevor ahead of it; the back of the skull plain steel.
const helm={at:[10,18],shear:.14,pal:{g:G[3],G:G[5],A:G[6],k:INK},g:[
 '.........123........',
 '.......1234555......',
 '.....123344566A.....',
 '....12334456665A5...',
 '...1233445566665A4..',
 '...1233444556655A43.',
 '..12233444555554A43.',
 '..1223344455gGGGAGg.',
 '..123344kkkkkkgAkkk.',
 '..123344kcceeeGAEEe.',
 '..1223344445553GA44.',
 '...12334444553GA4k2.',
 '...1223344445gA44k2.',
 '....122334443gA3kk2.',
 '....1223333332gA32..',
 '.....12223332gA21...',
 '......1122222gA1....',
 '........1111gg......']};
const shift=(a,x,y)=>[a[0]+x,a[1]+y];
// The vow-sword, hilt in the fist at h, point along u. Every pixel is placed in the blade's own frame (a along it,
// b across): a faceted pommel, a wine-leather grip wound with wire, quillons swept toward the point about a lozenge of
// oath-light, and a tapering blade with one lit and one shadowed bevel and the oath running down its fuller.
// o.hot: 2 a blade still being forged out of the oath (all light), 1 cooling (steel on its lit bevel only).
const LEN=32;
function blade(L,h,u,o={}){
 const n=perp(u),lit=litSide(n),hot=o.hot||0;
 const B=hot>1?[O[1],O[1],O[2],O[2],O[3],O[3],O[4]]:hot?[O[0],O[1],O[1],O[2],S[4],S[5],S[6]]:S;
 const M=hot>1?[O[1],O[1],O[2],O[2],O[3],O[3],O[4]]:o.dim?[G[0],G[0],G[1],G[2],G[3],G[3],G[4]]:G;
 local(L,add(h,u,11),u,n,23,(a0,b)=>{
  const a=a0+11,ab=Math.abs(b),s=b*lit;
  if(a<-9.6||a>LEN)return 0;
  if(a<-5.4){const d=Math.abs(a+7.5)+ab;return d<2.5?(d<1?M[6]:s>0?M[5]:M[3]):0;}
  if(a<3){if(ab>=1.3)return 0;return Math.floor(a+6)%2?(hot>1?O[1]:C[1]):s>0?M[4]:M[2];}
  const q=a-(ab>2.4?(ab-2.4)*.6:0);
  if(ab<7.3&&q>=3&&q<5.7){
   if(Math.abs(a-4.4)+ab<1.8)return O[ab<.6?4:3];
   return ab>5.9?M[6]:s>0?M[5]:M[3];
  }
  if(a<5.7)return 0;
  const hw=a<LEN-9?2.7-(a-5.7)*.02:2.35*(LEN-a)/9+.2;
  if(ab>=hw)return 0;
  if(ab<.55&&a<LEN-10)return O[a<12?4:3];
  if(s>0)return B[ab>hw-1.05||a>LEN-4?6:5];
  return B[ab>hw-1.05?2:3];
 });
}
export const spinning=angles(12,(L,c,u)=>blade(L,add(c,u,-11),u),52);
export const rig=plateRig({selout:"ramp",smearUnder:true,hardSmear:true,
 k:1.36,wide:1.58,armW:1.15,chest:1.18,pauldron:1.26,shN:-4,shF:4,neck:2,
 pauldronTrim:G,trim:G,helm,M:S,mail:FG.black,wlen:LEN-1,
 stand:{hip:[0,40],lean:4,fn:[10,0,0],ff:[-10,0,0],anT:[10,42],afT:[16,48],w:128},
 springs:{sway:['neck',.06,.24,.35,.28]},
 weapon:(L,h,u)=>blade(L,h,u),
 torso:({u,v,df})=>u>6&&u<15&&Math.abs(u-10+Math.abs(v)*.65)<1?G[df<3?5:3]:undefined,
 back(L,{T,g,p}){
  const a=T(g.neck),s=clamp(p.sway||0,-5,5),end=-(p.lean>40?g.neck[1]+4:g.neck[1]+9);
  const at=(x,y)=>shift(a,x+s*y/60,y);
  if(p.heap){
   // The mantle pools on the flags behind the fallen plates.
   const fl=(x,h)=>T([x,-h]);
   L.poly([fl(-44,0),fl(-40,4),fl(-31,7),fl(-23,5),fl(-14,10),fl(-4,8),fl(3,0)],C[2]);
   L.poly([fl(-38,0),fl(-31,5),fl(-24,2),fl(-15,7),fl(-8,3),fl(-3,0)],C[1]);
   L.line(...fl(-39,5),...fl(-32,8),C[3]);L.line(...fl(-14,11),...fl(-6,9),C[3]);
   L.line(...fl(-44,1),...fl(-41,4),G[4]);
  }else for(let i=0;i<4;i++){
   const x=-41+i*11-(p.flare||0),y=end-[9,2,0,6][i];
   L.poly([at(-7,0),at(-14,12),at(x-3,y),at(x+4,y-5),at(x+8,y+1),at(4,10)],C[i%2?2:1]);
   L.poly([at(-9,9),at(x-2,y-1),at(x+3,y-6),at(-8,19)],C[i?3:4]);
   L.line(...at(x-2,y-4),...at(x+4,y-8),G[4]);
  }
  if(p.heap&&p.lean>=70){
   // The reliquary spills: its blades stand where they fell, points in the floor.
   for(const [x,w,d] of [[-16,10,3],[2,-8,8],[20,5,1]]){const u=dir(w);blade(L,add(T([x,d]),u,-LEN),u);}
   return;
  }
  // Three blades fan out behind the mantle, points down. The outermost is the one he draws after a throw:
  // p.forge 0 its place is empty, 2 the oath is forging the next, 1 it cools to steel.
  // p.spent: how many have flown (the outermost first); p.glowAll: the oath filling all three before they fly;
  // p.forgeAll: all three forging again at once
  for(let i=0;i<3;i++){
   if(p.spent&&i>=3-p.spent)continue;
   if(i>1&&p.forge===0)continue;
   const hot=p.glowAll??p.forgeAll??(i>1?p.forge:0);
   blade(L,at(-12-7*i,9+i*3),dir(26+i*9),{hot,dim:!hot});
  }
 },
 skirt(L,{T,g,p}){
  const a=T(g.hip),sw=p.sway||0,tip=shift(a,-7+sw,27);
  if(p.heap)return;
  L.poly([shift(a,-9,-2),shift(a,6,0),shift(tip,6,-5),tip,shift(tip,-6,-5)],C[2]);
  L.poly([shift(a,-6,0),shift(a,2,1),tip,shift(tip,-4,-6)],C[3]);
  // A lit leading edge, a gilt hem to the point, and the vow's sword worked down the middle.
  L.line(...shift(a,5,2),...shift(tip,5,-6),C[4]);
  L.line(...shift(tip,-6,-5),...tip,G[3]);L.line(...tip,...shift(tip,6,-5),G[5]);
  const c=t=>shift(a,-1+Math.round((-6+sw)*t/27),t);
  L.line(...c(8),...c(20),G[5]);
  L.line(...shift(c(10),-3,0),...shift(c(10),3,0),G[4]);
  L.rect(c(6)[0]-1,c(6)[1]-1,2,2,G[6]);
 },
 crest(L,{head,p}){
  // A mane of horsehair from the crown, arched back over the mantle and breaking into tails: lit along its top, its
  // underside in shadow, every strand a clean run of one tone.
  const a=[head.x+7,head.y+2],s=clamp(p.sway||0,-4,4)+(p.whip||0);
  const at=(x,y)=>shift(a,x,y+s*x/30);
  const tone=v=>v>.5?P[4]:v>-.05?P[3]:v>-.6?P[2]:P[1];
  ribbon(L,[at(0,1),at(-5,-5),at(-13,-7),at(-21,-5),at(-27,0)],[4,7,8,7,4],tone,{flat:true});
  for(const [i,w] of [[0,2.6],[1,2.2],[2,1.8]])ribbon(L,[at(-23,-3+i*2),at(-29-i,2+i*2),at(-33-i*2,7+i*2)],[w,w*.8,1.2],v=>i===1?P[2]:v>.2?P[3]:P[2],{flat:true});
  L.line(...at(-6,-5),...at(-14,-7),P[4]);
 },
 // Knocked loose, the helm keeps its plume: streaming over it in the air, crushed under it on the flags.
 looseCrest(L,{at,hh,key}){
  const x=at[0],y=at[1]+hh.g.length-1;
  const pts=key==='air'?[[x+8,at[1]+6],[x-2,at[1]],[x-13,at[1]-3]]:[[x+5,y-3.5],[x-5,y-3],[x-14,y-2]];
  ribbon(L,pts,key==='air'?[4,5.5,3]:[3.5,5,2.6],v=>P[v<-.55?4:v>.3?2:3],{flat:true});
 },
 front(L,{T,g,p}){
  const a=T(g.shN);
  // Gilded wing on the shoulder, with a lozenge of trapped light.
  L.poly([shift(a,0,-5),shift(a,4,0),shift(a,0,5),shift(a,-4,0)],G[2]);
  L.line(...shift(a,-3,0),...shift(a,0,-4),G[6]);
  L.line(...shift(a,0,-2),...shift(a,0,2),O[3]);
  if(p.shine){
   const t=T(add(g.armN.hand,g.wu,LEN-4));
   for(const [x,y] of [[5,0],[0,5]])L.line(...shift(t,-x,-y),...shift(t,x,y),O[3]);
   L.line(...shift(t,-1,0),...shift(t,1,0),O[4]);
  }
 }
});
const {P:pose,stepFoot,tipOf}=rig;
// the blade's smear from the pose before to this one, about the fist
const fanTo=(a,b,dirn,sweep=1.9)=>{const pa=pose(a),pb=pose(b),g=rig.solve(pb);return fanOf(g.armN.hand,tipOf(pa),tipOf(pb),dirn,sweep,.3);};
const key=(d,o={},more)=>f(d,pose(o),more);
// A thrust leaves hard streaks laid back from the point.
const thrust=(d,o,more)=>{const p=pose(o);return f(d,{...p,streak:{at:rig.tipOf(p),u:[1,0],len:28}},more);};
function clips(){
 // The mantle and the plume breathe with him (a set sway is left alone by the springs).
 const idle={loop:true,frames:[key(13,{sway:0}),key(10,{hy:1,anT:[10,43],eye:1,sway:1}),key(12,{hy:1,w:131,sway:2}),key(11,{ht:2,sway:1})]};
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
    smear:{c:[4,-57],ra:49,rb:47,a0:-1.37,a1:-.08,w:6}},{ev:'cast',pt:'hand'}),
  key(9,{...open,lean:24,hip:[3,37],anT:[23,34],afT:[-5,40],flare:6}),
  key(6,{...open,anT:[0,44],lean:9}),
  // He draws the next from his back; the oath forges another in its place.
  key(8,{anT:[-17,62],anB:-1,w:202,forge:0}),key(7,{anT:[-4,76],w:146,forge:2}),key(6,{anT:[15,53],w:121,forge:1})
 ]};
 const poke={loop:false,frames:[
  key(8,{hip:[-4,37],lean:-2,anT:[-13,38],afT:[22,47],hf:'open',w:90}),
  key(11,{hip:[-6,35],lean:-6,anT:[-17,38],afT:[25,45],hf:'open',w:90,shine:1,eye:1}),
  key(3,{lean:12,anT:[12,39],w:90}),
  thrust(5,{lean:28,hip:[4,36],tw:1,anT:[21,39],w:90,flare:7,whip:3},{hit:[6,-44,46,10]}),
  key(5,{lean:22,hip:[3,37],tw:1,anT:[17,39],w:90},{hit:[6,-44,42,10]}),
  key(10,{lean:12,anT:[13,40],w:104})]};
 // Struck: the breast goes back over the heels, the sword arm is thrown wide, mantle and plume whip forward after it.
 const reel=pose({lean:-21,hip:[-6,37],ht:-14,anT:[-22,36],afT:[13,66],hf:'open',w:38,eye:2,flare:-7,whip:8,fn:[12,0,0],ff:[-13,0,0]});
 const hurt={loop:false,frames:[f(4,reel),key(6,{lean:-10,hip:[-3,38],anT:[-10,35],w:61,flare:-3,whip:-3}),key(5,{lean:2,w:95})]};
 const heap=pose({...open,heap:1,hip:[0,7],lean:85,an:[-68,18],af:[70,12],fn:[-18,3,-66],ff:[-29,2,-70],floorW:[32,4,90]});
 const death=collapse({reel,stagger:pose({lean:8,hip:[0,32],w:41}),buckle:pose({lean:25,hip:[0,22],w:70}),
  kneel:pose({...open,lean:38,hip:[0,15],floorW:[27,4,90],helmOff:{x:9,h:48,k:'air'}}),
  sink:[{...heap,lean:61,hip:[0,12]},{...heap,lean:73}],heap,
  helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']],wisp:[13,12],pts:[[0,-15],[23,-8]]});
 // The fan: the oath fills the three blades on his back (they blaze), and as his own sword sweeps forward they fly
 // out together, high, level and low; then all three forge again at once.
 const fW={hip:[-4,36],sq:.07,lean:-10,anT:[-24,60],w:205,anB:-1,afT:[20,58],hf:'open',eye:1};
 const fS={lean:24,hip:[4,37],anT:[30,52],w:95,tw:1,flare:8,whip:4};
 const fan={loop:false,frames:[
  key(8,{hip:[-2,37],sq:.04,lean:-4,anT:[-6,50],w:140,eye:1,glowAll:1}),
  key(16,{...fW,glowAll:2,shine:1},{ev:'tell'}),
  key(3,{lean:6,anT:[0,78],w:160,anB:-1,glowAll:2}),
  key(4,{...fS,spent:3,smear:fanTo({lean:6,anT:[0,78],w:160,anB:-1},fS,1,2.2)},{ev:'fan',pt:[-14,-64],hit:[22,-84,40,46]}),
  key(10,{lean:20,hip:[3,37],anT:[26,44],w:100,flare:5,spent:3}),
  key(8,{lean:8,anT:[14,44],w:115,spent:3}),
  key(7,{forgeAll:2}),key(7,{forgeAll:1})]};
 // The rising cut: he sinks under a man in the air, the blade trailing low behind him, and comes up through him on his
 // toes, the sword to the zenith.
 const rC={hip:[-3,31],sq:.1,lean:14,anT:[-8,26],anB:-1,w:282,afT:[16,40],hf:'open',fn:[12,0,0],ff:[-12,0,0]};
 const rA={hip:[3,46],sq:-.05,lean:-10,anT:[17,84],w:172,tw:1,fn:[10,4,22],ff:[-8,0,0],flare:-4,whip:5};
 const rise={loop:false,frames:[
  key(6,{...rC,sq:.06,hip:[-2,34],lean:8}),
  key(8,{...rC,eye:1,shine:1}),
  key(3,{hip:[1,40],lean:2,anT:[12,46],w:105,fn:[11,1,10],ff:[-11,0,0]}),
  key(4,{...rA,echo:[118,146],smear:fanTo({hip:[1,40],lean:2,anT:[12,46],w:105},rA,-1,2)},{hit:[2,-124,40,66]}),
  key(5,{...rA,sq:0,hip:[3,44],anT:[15,86],w:184},{hit:[10,-126,16,44]}),
  key(10,{hip:[1,39],lean:2,anT:[12,54],w:140}),
  key(8,{lean:4,anT:[10,46],w:130})]};
 return {idle,walk,throw:cast,poke,fan,rise,hurt,death};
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
