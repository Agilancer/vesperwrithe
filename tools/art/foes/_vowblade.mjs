// Vowblade. A reliquary of swords with a burning oath in place of a face.
import {plateRig, collapse, FG, f, add, perp, dir, clamp, local, litSide, ribbon, O, HERO, fanOf} from './_plate.mjs';
import {INK} from '../palette.mjs';
import {angles} from './_garrison.mjs';
import {forgeHelm, profile} from './_helmforge.mjs';
// Steel plate under a white surcoat; a night-blue cloak with a gilt border; brass for the hilts, the rims and the
// scabbards; the vows themselves on strips of linen sealed with wine-red wax; the oath (O) burning blue in the visor.
const S=FG.steel, G=FG.brass, H=FG.holy, C=FG.wine, Li=FG.linen, N=FG.nightblue;
// A great helm, flat-crowned and barrel-sided, a gilt crown band about its top and a finial for the vows to hang
// from; a gilt cross down the face, the oath burning in the slit either side of its upright; breaths below it pierced
// as little crosses; the back of the skull plain steel, riveted.
const helm=forgeHelm({w:21,rows:20,at:[10,19],shear:.14,pal:{g:G[3],G:G[5],A:G[6],d:G[2],k:INK,w:C[2],W:C[3]},
 edge:profile([[1,6,14.5],[2,4,16],[4,3,17],[8,2.5,17.5],[12,2.5,18],[15,3,18],[17,4,17],[18,5,16],[19,6.5,14]]),
 bulge:(y)=>y<4?(4-y)/3:y>16?-.6:y>13?-.15:0,
 feat(x,y,q){
  const cx=x+.5;
  // the finial: a gilt knob on the crown that the vows hang from
  if(y===0)return cx>8&&cx<11?(cx>9.5?'A':'g'):null;
  if(q.out)return null;
  // the crown band
  if(y===3||y===4)return y===3?(cx>10?'A':cx>6?'G':'g'):(cx>8?'G':'d');
  // the cross: its upright down the face, its arms along the brow and the slit
  const up=cx>14.5&&cx<16.5;
  if(up&&y>4&&y<17)return y<8?'A':cx>15.5?'G':'g';
  if(y===7&&cx>8)return cx>12?'G':'g';
  // the slit, the oath burning in it either side of the upright
  if(y===8||y===9){ if(cx<8.5)return null; if(y===8)return 'k'; return cx<10?'k':cx<14.5?(cx<12?'c':'e'):cx>16.5?'E':'k'; }
  // breaths cut as little crosses below the slit, on the front of the face
  for(const [bx,by] of [[12,12],[12,15]]) if((x===bx&&Math.abs(y-by)<=1)||(y===by&&Math.abs(x-bx)<=1)) return x===bx&&y===by?'k':(x>bx||y<by)?'k':'2';
  // rivets down the back
  if(x===4&&(y===6||y===12))return '6';
  if(x===4&&(y===7||y===13))return '3';
  // the lower lip where the helm rests on the gorget
  if(y===17)return cx>12?'g':'d';
  return null;
 }});
const shift=(a,x,y)=>[a[0]+x,a[1]+y];
// The vow-sword, hilt in the fist at h, point along u. Every pixel is placed in the blade's own frame (a along it,
// b across): a ring pommel with an oath-stone in it, a linen grip wound with brass wire, a straight cross-guard with
// a brass ring about the cross, and a broad blade tapering straight to its point, one bevel lit and one shadowed,
// the oath running down its fuller in a broken line of runes.
// o.hot: 2 a blade still being forged out of the oath (all light), 1 cooling (steel on its lit bevel only).
const LEN=32;
function blade(L,h,u,o={}){
 const n=perp(u),lit=litSide(n),hot=o.hot||0;
 const B=hot>1?[O[1],O[1],O[2],O[2],O[3],O[3],O[4]]:hot?[O[0],O[1],O[1],O[2],S[4],S[5],S[6]]:S;
 const M=hot>1?[O[1],O[1],O[2],O[2],O[3],O[3],O[4]]:o.dim?[G[0],G[1],G[2],G[3],G[4],G[4],G[5]]:G;
 local(L,add(h,u,11),u,n,23,(a0,b)=>{
  const a=a0+11,ab=Math.abs(b),s=b*lit;
  if(a<-10||a>LEN)return 0;
  // the ring pommel, the oath-stone in its eye
  if(a<-5){const r=Math.hypot(a+7.6,b);if(r>2.7)return 0;if(r<1.1)return O[hot>1?4:3];return s>0||a<-8.5?M[r>2.1?6:5]:M[3];}
  // the grip: linen wound with brass wire
  if(a<3){if(ab>=1.3)return 0;if(hot>1)return O[1];return Math.floor(a+6)%3===0?M[s>0?5:3]:Li[s>0?3:1];}
  // the guard: straight quillons with knobbed ends, and a brass ring about the cross
  const ring=Math.hypot(a-6,b);
  if(ring>3.3&&ring<4.6&&a>3)return ring>4?M[s>0?6:4]:M[2];
  if(ab<7.2&&a>=3&&a<5){
   if(ab<1.2)return O[3];
   return ab>6?M[6]:s>0?M[5]:M[3];
  }
  if(a<5)return 0;
  // the blade, broad at the shoulder, straight down to the point
  const hw=3.1*(1-(a-5)/(LEN-5))**.85+.25;
  if(ab>=hw)return 0;
  if(ab<.6&&a<LEN-8){const r=(a-6)%5;return r<2.6?O[a<14?4:3]:B[s>0?4:2];}
  if(s>0)return B[ab>hw-1.05||a>LEN-4?6:5];
  return B[ab>hw-1.05?2:3];
 });
}
// a scabbard over a blade sheathed point-down on his back: dark leather on a brass frame, a locket at the mouth and a
// chape at the point; while the oath forges the blade in it the light spills from the mouth and down its seam
function scabbard(L,h,u,hot){
 const n=perp(u),lit=litSide(n);
 local(L,add(h,u,19),u,n,18,(a0,b)=>{
  const a=a0+19,ab=Math.abs(b),s=b*lit;
  if(a<5.5||a>LEN+1.5)return 0;
  const hw=3.9*(1-(a-5.5)/(LEN-3))**.7+.9;
  if(ab>=hw)return 0;
  if(a<8.5)return ab>hw-1?G[s>0?6:3]:G[s>0?5:4];
  if(a>LEN-3)return G[s>0?5:3];
  if(ab>hw-1)return G[s>0?5:2];
  if(hot&&ab<.7)return O[hot>1?4:3];
  if(Math.abs(a-19)<1)return G[s>0?4:2];
  return HERO.leather[s>0?3:1];
 });
 if(hot>1){const m=add(h,u,5.5);for(const [x,y] of [[0,-4],[-3,-2],[3,-2]])L.line(Math.round(m[0]),Math.round(m[1]),Math.round(m[0]+x),Math.round(m[1]+y),O[4]);}
}
// the vows: three strips of linen hanging from a seal of wine-red wax at the crown, down the back of the helm, each
// written over in close lines and cut to a swallow-tail. The linen is a step under the surcoat's so a blade reads
// across it; its white is kept for the one place each strip turns over.
function vows(L,at,dim){
 for(const [i,l] of [[0,26],[1,22],[2,17]]){
  const pts=[at(0,0),at(-6-i,1+i),at(-11-i*2,5+i*1.5),at(-14-i*2.5,11+i),at(-15-i*3,l)];
  let tot=0;for(let k=1;k<pts.length;k++)tot+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);
  const curl=tot*(.5+i*.08);
  ribbon(L,pts,[2.6,3,3,3,3],(v,d)=>{
   if(d>tot-2.4&&Math.abs(v)<.5)return null;                       // the swallow-tail
   if(Math.abs(d-curl)<1.4)return v>0?Li[dim?3:4]:Li[3];           // where it turns over
   if(v<-.45)return Li[1];
   if(Math.floor(d)%4===2&&Math.abs(v)<.5&&d>3&&d<tot-3)return Li[1]; // the writing
   return v>.5?Li[3]:Li[2];
  },{flat:true});
 }
 const [x,y]=at(-1,1).map(Math.round);
 L.rect(x-2,y-1,5,4,C[2]);L.rect(x-1,y-2,3,6,C[2]);L.rect(x-1,y-1,2,1,C[4]);L.rect(x+1,y+2,1,1,C[1]);L.rect(x-2,y+2,1,1,C[1]);
}
export const spinning=angles(12,(L,c,u)=>blade(L,add(c,u,-11),u),52);
export const rig=plateRig({selout:"ramp",smearUnder:true,hardSmear:true,fine:true,
 k:1.36,wide:1.58,armW:1.15,chest:1.18,pauldron:1.26,shN:-4,shF:4,neck:2,
 pauldronTrim:G,trim:G,helm,M:S,mail:FG.black,wlen:LEN-1,
 stand:{hip:[0,40],lean:4,fn:[10,0,0],ff:[-10,0,0],anT:[10,42],afT:[16,48],w:128},
 springs:{sway:['neck',.06,.24,.35,.28]},
 weapon:(L,h,u)=>blade(L,h,u),
 // the surcoat over the breast, white linen lit from the front, a wine cross on it, the plate showing above it
 torso:({u,v,df,db,bl})=>{
  if(u>12.6||u<.9)return undefined;
  if(u>bl-.8&&u<bl+.9)return undefined;
  if(Math.abs(v-1.2)<.75&&u>4.2&&u<11.6||Math.abs(u-8.6)<.7&&v>-1.4&&v<3.8)return C[df<2?4:3];
  if(u>11.6)return Li[df<2?4:2];
  return Li[df<1.5?4:db<1.4?1:df<4?3:2];
 },
 back(L,{T,g,p}){
  const a=T(g.neck),s=clamp(p.sway||0,-5,5),end=-(p.lean>40?g.neck[1]+4:g.neck[1]+9);
  const at=(x,y)=>shift(a,x+s*y/60,y);
  if(p.heap){
   // The cloak pools on the flags behind the fallen plates.
   const fl=(x,h)=>T([x,-h]);
   L.poly([fl(-44,0),fl(-40,4),fl(-31,7),fl(-23,5),fl(-14,10),fl(-4,8),fl(3,0)],N[2]);
   L.poly([fl(-38,0),fl(-31,5),fl(-24,2),fl(-15,7),fl(-8,3),fl(-3,0)],N[1]);
   L.line(...fl(-39,5),...fl(-32,8),N[3]);L.line(...fl(-14,11),...fl(-6,9),N[3]);
   L.line(...fl(-44,1),...fl(-41,4),G[5]);
  }else{
   // The night-blue cloak, falling straight from the shoulders to the calves in two folds, a 2 px linen trim down its
   // back edge, a brass border along the hem.
   const x0=-30-(p.flare||0)*.8,y0=end;
   L.poly([at(-6,0),at(-13,6),at(x0-4,y0+2),at(x0+6,y0-1),at(x0+14,y0+1),at(-2,16),at(4,9)],N[1]);
   L.poly([at(-8,3),at(-12,9),at(x0+1,y0),at(x0+8,y0-2),at(-6,15)],N[2]);
   L.poly([at(-12,6),at(x0-3,y0+1),at(x0,y0),at(-10,12)],N[3]);
   L.line(...at(-13,6),...at(x0-4,y0+1),Li[2]);L.line(...at(-12,6),...at(x0-3,y0+1),Li[3]);
   L.line(...at(-14,7),...at(x0-5,y0+2),N[0]);
   L.line(...at(x0-4,y0+2),...at(x0+14,y0+1),G[5]);
   L.line(...at(x0-3,y0+3),...at(x0+13,y0+2),G[3]);
  }
  if(p.heap&&p.lean>=70){
   // The reliquary spills: its blades stand where they fell, points in the floor.
   for(const [x,w,d] of [[-16,10,3],[2,-8,8],[20,5,1]]){const u=dir(w);blade(L,add(T([x,d]),u,-LEN),u);}
   return;
  }
  if(p.heap)return;
  // Three blades sheathed points-down on his back, their hilts standing over his shoulder. The outermost is the one he
  // draws after a throw: p.forge 0 its scabbard is empty, 2 the oath is forging the next in it, 1 it cools to steel.
  // p.spent: how many have flown (the outermost first); p.glowAll: the oath filling all three before they fly;
  // p.forgeAll: all three forging again at once
  for(let i=0;i<3;i++){
   const h=at(-12-7*i,9+i*3),u=dir(26+i*9);
   const gone=(p.spent&&i>=3-p.spent)||(i>1&&p.forge===0);
   const hot=gone?0:p.glowAll??p.forgeAll??(i>1?p.forge:0);
   if(!gone)blade(L,h,u,{hot,dim:!hot});
   scabbard(L,h,u,hot);
  }
 },
 skirt(L,{T,g,p}){
  const a=T(g.hip),sw=p.sway||0,tip=shift(a,-7+sw,30);
  if(p.heap)return;
  // The surcoat's skirt: white linen to the knee, split at the front, a brass hem, the wine cross on it.
  L.poly([shift(a,-11,-2),shift(a,7,0),shift(tip,9,-1),shift(tip,1,1),shift(tip,-8,0)],Li[2]);
  L.poly([shift(a,-8,0),shift(a,5,1),shift(tip,7,-2),shift(tip,-4,-1)],Li[3]);
  L.poly([shift(a,0,1),shift(a,5,1),shift(tip,7,-2),shift(tip,3,-1)],Li[4]);
  L.line(...shift(a,-1,4),...shift(tip,1,-2),Li[1]);
  L.line(...shift(tip,-8,0),...shift(tip,1,1),G[3]);L.line(...shift(tip,1,1),...shift(tip,9,-1),G[5]);
  const c=t=>shift(a,-5+Math.round((sw-4)*t/30),t);
  L.line(...c(7),...c(20),C[3]);L.line(...shift(c(7),1,0),...shift(c(20),1,0),C[4]);
  L.line(...shift(c(11),-3,0),...shift(c(11),4,0),C[3]);
 },
 crest(L,{head,p}){
  // The vows: strips of linen written close and sealed in wine-red wax, streaming back from the finial.
  const a=[head.x+9,head.y],s=clamp(p.sway||0,-4,4)+(p.whip||0);
  vows(L,(x,y)=>shift(a,x-s*y/14,y),0);
 },
 // Knocked loose, the helm keeps its vows: streaming up off it in the air, laid out behind it on the flags.
 looseCrest(L,{at,hh,key}){
  const x=at[0]+9,y=at[1];
  if(key==='air')vows(L,(a,b)=>shift([x,y],a*.9+b*.25,-b*.5),1);
  else vows(L,(a,b)=>shift([at[0]+4,y+hh.g.length-2],a*.4-b*.9,-b*.08),1);
 },
 front(L,{T,g,p}){
  const a=T(g.shN);
  // The pauldron's lames, each edged in gilt.
  for(const [y0,y1] of [[1,4],[5,8]]){L.line(...shift(a,-6,y0),...shift(a,5,y1),G[3]);L.line(...shift(a,-6,y0-1),...shift(a,5,y1-1),G[5]);}
  // A vow on the breast: a wine-red seal on the surcoat, a short strip of linen hanging from it.
  if(!p.heap){
   const b=T(add(add(g.neck,g.u2,-6),g.f2,3)),[x,y]=b.map(Math.round);
   L.poly([shift(b,-2,1),shift(b,1,1),shift(b,1,13),shift(b,-1,11),shift(b,-3,12)],Li[2]);
   L.line(...shift(b,1,2),...shift(b,1,12),Li[3]);for(const y of [5,8])L.line(...shift(b,-2,y),...shift(b,0,y),Li[1]);
   L.rect(x-2,y-2,4,4,C[2]);L.rect(x-1,y-2,2,1,C[4]);L.rect(x+1,y-1,1,1,C[4]);L.rect(x-2,y+1,2,1,C[1]);
  }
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
