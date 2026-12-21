// Pestwarden. The haft defines the second grip and the hooked edge's path.
import { Atlas } from '../px.mjs';
import { INK, FOES_BEASTS, ZOMBIE } from '../palette.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { plateRig, collapse, FG, HERO, f, add, sub, len, lerp, bayer, unit, perp, clamp, arcOf } from './_plate.mjs';

const G=FG.burnish, S=FG.steel, A=FOES_BEASTS.acid, W=FG.wine;
const M=[FG.black[0],FG.black[1],...ZOMBIE.flesh.slice(1),HERO.coat[5]];
// Ridged sallet with a swept neck guard, narrow sight and a separate pointed bevor.
// Keep the whole helm on one grid so the tail follows it when knocked loose.
const helm={ at:[15,29], shear:.13, pal:{
  k:INK, b:G[2],g:G[4],G:G[5],a:G[6],e:A[5],E:A[6],c:A[3],
  s:S[3],t:S[4],u:S[5],v:S[6]
},g:[
  '.............a.................',
  '............aGg................',
  '...........uGGg3...............',
  '..........uvGgg43..............',
  '.........utuGgg543.............',
  '.......suttsGgb5433............',
  '......suts33Ggb344332..........',
  '.....stss233Ggb23344332........',
  '....stss23s4Ggg3333444332......',
  '...ss332suuvGGGggg444555432....',
  '..ss32sugGGaaGGGGGGGGGGGgggg...',
  '.s322sggbkkkGgbbbbbbbbbbbbbbb..',
  's322gb32kkkgGgbkkkkkkkkkkkkk...',
  '223b3321kkkGggbkcceeeEEEeek....',
  '12233221kkgGgbkkkccceeeek......',
  '..11221ssgGgb22sstuuvvuuutts...',
  '....11stgGgb23sttuuttss332.....',
  '.....sugGgb23stttss33s32.......',
  '......gGgb23sstss32s32s........',
  '.......gb223sss32s322s.........',
  '........1223332ss22ss..........',
  '.........123323322ss...........',
  '..........1223322ss............',
  '...........12g32ss.............',
  '............1Gg3s..............',
  '.............1Gg3..............',
  '..............1g3..............',
  '...............12..............',
  '................1..............',
]};
const sab = {
  flat:{ at:[5,3], g:['..23455432.......','..234455543......','.12233455443.....','.1233234556542...','12333223445655543','01111122233344432'] },
  tip:{ at:[5,3], g:['..245543........','..2345543.......','..12345554......','...123345564....','....123344565...','......123344555.','........12333443','..........112222'] },
  heel:{ at:[5,3], g:['..2345543...4556','..2345543456543.','.12344555443....','.123344433......','12333321........','011111..........'] },
};
function pen(layer,q,u=[1,0],v=[0,1]) {
  const at = (x,y) => add(add(q,u,x),v,y);
  const fill = (color,...points) => layer.poly(points.map(a => at(...a)),color);
  const line = (color,x,y,a,b) => layer.line(...at(x,y),...at(a,b),color);
  return { at,fill,line };
}

// The hooked blade rolls onto its flat as the haft hits the floor.
// The path the hook cut since the last frame: a band of bile as wide as the blade is deep, behind its
// spine. A pale rim where the point went, a bright band against the steel, the body, a broken tail.
function sweep(L,q,sw) {
  const {a0,a1,a2,ra,rb,w}=sw,R=Math.max(ra,rb)+2,TAU=Math.PI*2;
  for(let y=Math.floor(q[1]-R);y<=Math.ceil(q[1]+R);y++)for(let x=Math.floor(q[0]-R);x<=Math.ceil(q[0]+R);x++){
    const dx=x+.5-q[0],dy=y+.5-q[1],r=Math.hypot(dx,dy);
    let an=Math.atan2(dy,dx);
    while(an<a0)an+=TAU;
    while(an>=a0+TAU)an-=TAU;
    if(an>a2)continue;
    const t=Math.min(1,(an-a0)/(a1-a0));
    const ro=lerp(ra,rb,t),wide=w*Math.min(1,.18+t*1.1),d=ro-r;
    if(d<0||d>wide)continue;
    // hard bands of the acid ramp, no dither: a lit rim on the point's path, a pale band against the blade, the body
    const k=d/wide,v=t*(1-k*.55);
    let c=0;
    if(d<1.6)c=t>.5?A[6]:t>.24?A[5]:t>.1?A[4]:0;
    else if(t>.84&&k<.8)c=A[5];
    else if(v>.56)c=A[4];
    else if(v>.3)c=A[3];
    else if(v>.14)c=A[2];
    if(c)L.px(x,y,c);
  }
}
function scythe(L,q,u,p) {
  const depth=p.lying ? p.roll ?? .08 : 1;
  if(p.sweep&&!p.lying)sweep(L,q,p.sweep);
  const {fill,line}=pen(L,q,u,perp(u));
  fill(G[1],[-56,0],[-45,-3],[84,-3],[84,3],[-45,3]);
  line(G[4],-45,-2,81,-2);
  line(G[3],-45,0,80,0);
  for(let i=-37;i<62;i+=5) line(G[2],i,-2,i+3,2);
  for(const x of [-45,-13,35,59,68]){
    fill(G[4],[x-2,-4],[x+2,-4],[x+3,3],[x-2,4]);
    line(G[6],x-1,-3,x+1,-3);
    line(G[2],x+2,-1,x+2,3);
  }
  fill(S[4],[-60,0],[-46,-5],[-42,0],[-46,5]);
  line(S[6],-60,0,-46,-4);
  const blade=pen(L,q,u,perp(u).map(k=>k*depth));
  const face=blade.fill, edge=blade.line;
  face(M[1],[73,-5],[78,-17],[80,-10],[90,-5],[95,15],[92,31],[89,33],[90,36],[81,51],[66,64],[48,74],[30,78],[51,64],[63,50],[71,31],[72,17],[67,9]);
  face(S[3],[79,-7],[88,-4],[93,15],[90,29],[86,32],[88,35],[78,50],[62,63],[30,78],[56,59],[72,37],[76,18]);
  face(M[3],[83,1],[90,15],[88,26],[81,36],[83,28],[78,31],[81,17],[76,9]);
  face(S[5],[68,8],[76,13],[79,27],[76,34],[74,33],[73,41],[61,58],[46,70],[30,78],[51,63],[63,48],[70,30],[72,17]);
  face(A[3],[76,14],[76,28],[68,44],[74,26]);
  for (const [x,y,a,b] of [[68,9,72,17],[72,17,70,30],[70,30,63,48],[63,48,51,63],[51,63,30,78]]) edge(p.flare?A[6]:S[6],x,y,a,b);
  edge(S[5],89,-4,94,15);
  edge(S[4],94,15,91,29);
  for(const [x,y] of [[85,19],[87,11],[78,40],[72,47]]){
    edge(INK,x,y,x-2,y+2);edge(A[4],x,y+2,x-1,y+3);
  }
  fill(G[3],[60,0],[76,-8],[91,-6],[87,1],[80,8],[72,7]);
  fill(G[5],[64,0],[78,-7],[86,-3],[82,4],[75,6]);
  fill(INK,[70,0],[79,-5],[84,0],[78,5]);
  fill(A[4],[72,0],[79,-3],[82,0],[78,3]);
  line(A[6],75,0,79,-2);
  if(p.ferr) {
    // the tell of the butt-stab: a star on the iron ferrule
    const [x,y]=blade.at(-56,0);
    L.line(x-7,y,x+7,y,S[6]); L.line(x,y-7,x,y+7,S[6]); L.line(x-1,y,x+1,y,A[6]);
  }
  if(p.flare) {
    const [x,y]=blade.at(68,36);
    L.line(x-9,y,x+9,y,A[6]); L.line(x,y-10,x,y+10,A[6]);L.line(x-2,y-2,x+2,y+2,S[6]);
  }
}

function sore(L,q,r){
  const {fill,line}=pen(L,q);
  fill(A[1],[-r,1],[-r+1,-r+1],[1,-r],[r,-1],[r-1,r],[0,r]);
  fill(A[4],[-r+1,0],[-1,-r],[r-1,-1],[0,r-1]);
  line(A[6],-r+1,0,0,-r+1);
}
const rig=plateRig({selout:"ramp",smearUnder:true,hardSmear:true,
  frame:[400,290,180,235],k:2.22,wide:3,armW:1.48,chest:1.4,pauldron:.94,farPauldron:.88,
  shN:-5,shF:5,neck:1,helm,sab,M,mail:FG.black,trim:G,pauldronTrim:G,
  stand:{ hip:[0,62],lean:12,hx:4,fn:[17,0,0],ff:[-17,0,0],anT:[14,69],both:23,w:153 },
  weapon:scythe, springs:{rag:['hip',.055,.23,.48,.25],chain:['neck',.07,.21,.31,.16]},
  back(L,{T,g,p}){
    if(p.heap){
      const {fill,line}=pen(L,T([g.shN[0],-2]));
      const y=g.shN[1]+2;
      fill(W[0],[5,y],[-27,y+3],[-61,-5],[-38,-7],[-44,0],[0,0]);
      fill(W[2],[-7,y],[-27,y+6],[-58,-6],[-25,-12],[-34,-3],[-12,-7]);
      line(W[4],-26,y+6,-49,-7);
      return;
    }
    const {fill,line}=pen(L,T(g.neck));
    // Fold the mantle under the overlapping shoulder plates. Its hem trails the hips and the collar.
    const r=clamp(p.rag??0,-9,9)*.8+clamp(p.chain??0,-8,8)*.4;
    const m=(x,y)=>[Math.round(x+r*clamp((y-8)/44,0,1.15)),y];
    fill(W[1],[-5,-7],[-24,-9],[-39,4],m(-49,34),m(-45,31),m(-53,58),m(-44,51),m(-40,60),m(-33,47),m(-27,52),m(-20,40),[0,26]);
    // Three flutes: each a lit face and the shadow it throws into the next.
    fill(W[2],[-7,-5],[-25,-8],[-37,4],m(-45,30),m(-41,28),m(-47,52),m(-38,44),m(-30,26),[-17,18]);
    fill(W[0],[-27,6],m(-33,24),m(-39,47),m(-36,49),m(-29,27),[-23,12]);
    fill(W[0],[-15,10],m(-22,28),m(-28,47),m(-24,44),m(-17,28),[-10,16]);
    fill(W[3],[-31,0],[-36,6],m(-43,27),m(-39,25),[-30,8]);
    line(W[3],...m(-21,14),...m(-31,42));
    line(W[4],-25,-8,-37,3);
    line(W[4],...m(-38,6),...m(-45,27));
    line(W[3],...m(-47,36),...m(-52,56));
  },
  arm(L,T,a,g,far,o){
    rig.limbs.arm(L,T,a,g,far,o);
    // A gilt-rimmed steel couter on the point of the elbow and a gilt band where the cuff closes.
    const i=far?1:0,el=pen(L,T(a.el));
    el.fill(G[2-i],[-5,-1],[-2,-5],[3,-5],[6,-1],[4,4],[-3,5]);
    el.fill(S[3-i],[-4,-1],[-2,-4],[3,-4],[5,-1],[3,3],[-3,4]);
    el.fill(S[5-i],[-3,-2],[-1,-4],[2,-4],[1,-1]);
    el.line(G[5-i],-2,-5,3,-5);
    el.line(G[4-i],-3,5,4,4);
    const uf=unit(a.el,a.hand),w=pen(L,T(add(a.hand,uf,-6)),uf,perp(uf));
    w.fill(G[2-i],[-1,-5],[2,-5],[2,5],[-1,5]);
    w.line(G[5-i],0,-4,0,1);
    w.line(G[3-i],0,2,0,4);
  },
  leg(L,T,g,leg,far,p){
    rig.limbs.leg(L,T,g,leg,far,p);
    if(p.heap)return;
    const {fill,line}=pen(L,T(leg.knee));
    const i=far?1:0;
    fill(G[3-i],[-7,-5],[2,-9],[8,-4],[7,3],[2,10],[-6,4]);
    fill(M[3-i],[-6,-4],[2,-7],[7,-3],[5,3],[2,8],[-4,3]);
    line(G[5-i],-7,-5,2,-9);
    line(M[6-i],-4,-4,1,-6);
    line(G[4-i],-4,3,2,8);
    line(M[2-i],0,-2,3,3);
    // A gilt band closes the greave over the sabaton.
    const us=unit(leg.knee,leg.ankle),an=pen(L,T(add(leg.ankle,us,-4)),perp(us),us);
    an.fill(G[2-i],[-6,-1],[6,-1],[6,2],[-6,2]);
    an.line(G[5-i],-1,0,5,0);
    an.line(G[3-i],-5,0,-2,0);
  },
  skirt(L,{T,g,p}){
    if(p.heap)return;
    const {fill,line,at}=pen(L,T(g.hip));
    const r=clamp(p.rag,-9,9);
    for(let i=0;i<3;i++){
      const x=-21+12*i,a=x+r-6,h=[27,44,34][i];
      fill(W[0],[x,-7],[x+16,-4],[a+10,h-6],[a+7,h-12],[a+3,h],[a+1,h-8],[a-4,h-3]);
      fill(W[2],[x+1,-4],[x+10,1],[a+3,h-5],[a+2,h-16],[a-2,h-7]);
      line(G[4],x+1,3,a-1,h-10);
    }
    // A swinging bronze passing bell.
    const x=12+clamp(p.chain,-8,8);
    for(let i=0;i<5;i++)line(G[i%2?5:3],12+(x-12)*i/5,2+i*3,13+(x-12)*(i+1)/5,5+i*3);
    const bell=pen(L,at(x,17));
    bell.fill(G[3],[-7,11],[-4,7],[-3,0],[2,-1],[4,6],[8,11]);
    bell.line(G[5],-3,2,-4,8);bell.line(G[5],-7,11,7,11);bell.line(G[4],0,12,0,14);
  },
  over(L,{T,g,p}){
    if(p.heap)return;
    const {fill,line,at}=pen(L,T(g.hip),g.f1,g.u1);
    fill(M[1],[-19,16],[-10,28],[12,30],[22,22],[24,9],[17,1],[0,-3],[-16,3]);
    // Three lames of the belly, each lapping the one below: lit on its roll, dark where it tucks under.
    for(let j=0;j<3;j++){
      const y=3+j*8,a=-17+j*3,b=23-j;
      fill(M[2],[a,y+2],[a+4,y-2],[b-5,y-3],[b,y+1],[b,y+7],[b-6,y+9],[a+3,y+8]);
      fill(M[3],[a+3,y+4],[b-6,y+3],[b-1,y+5],[b-6,y+8],[a+4,y+7]);
      fill(M[4],[2,y+5],[b-6,y+4],[b-2,y+6],[b-7,y+8],[4,y+8]);
      line(M[5],6,y+8,b-6,y+8);
      line(M[6],b-11,y+8,b-7,y+8);
    }
    line(G[4],-13,7,3,1);line(G[5],3,1,19,6);
    line(G[6],13,5,19,7);
    line(G[3],-12,6,3,0);line(G[3],3,0,19,5);
    for(const [x,y,r] of [[16,14,4],[10,11,2],[17,20,2]])sore(L,at(x,y),r);
  },
  crest(L,{T,g}){
    // Nested gorget rings bridge the neck to the breastplate below the movable bevor.
    const {fill,line}=pen(L,T(g.neck),g.f2,[-g.u2[0],-g.u2[1]]);
    fill(M[1],[-14,-13],[6,-11],[12,1],[17,5],[6,11],[-11,5]);
    fill(S[2],[-11,-12],[3,-12],[9,-2],[2,2],[-9,-3]);
    line(S[4],-10,-8,0,-4);
    line(G[4],-11,-3,3,3);
    line(G[3],3,3,10,-1);
    line(M[4],-9,1,5,8);
    line(S[4],5,8,14,4);
  },
  front(L,{T,g,p}){
    const {fill,line}=pen(L,T(g.shN));
    if(p.splash){
      // The narrow tip throws a sheet of bile inward only on damaging frames.
      const [x]=tip(p),d=p.splash,{fill:jet,line:spark}=pen(L,T([x,-3]));
      jet(A[3],[5,0],[-d,0],[-d+7,-3],[-d+1,-12],[-8,-5],[-13,-16],[-3,-7],[2,-10]);
      jet(A[6],[3,0],[-d+5,0],[-8,-2],[-d+6,-8],[-4,-3],[-7,-9]);
      spark(A[5],-d,-17,-d+2,-14);spark(A[6],-11,-20,-10,-18);
      spark(A[4],5,-1,16,-3);
    }
    // Three fluted lames. Pivot the outer tips with the upper arm.
    const lift=clamp(Math.round((g.armN.el[1]-g.shN[1]-14)/6),-4,1);
    for(let i=2;i>=0;i--){
      const x=-28+i*3,y=-14+i*9+lift,z=i*7;
      fill(INK,[x,y],[-6,z-9],[5,z-10],[12,z-2],[3,z+7],[-12,z+4],[x+4,y+10]);
      fill(S[2],[x+1,y+1],[-6,z-8],[4,z-9],[11,z-2],[3,z+5],[-12,z+2],[x+5,y+9]);
      fill(M[4],[x+2,y+2],[-6,z-7],[2,z-7],[-11,z],[x+6,y+7]);
      fill(M[2],[x+6,y+8],[-12,z],[-1,z-5],[-6,z+3]);
      line(G[5],x,y,-9,z-8);
      line(S[5],x+4,y+3,-10,z-5);
      line(G[4],x+5,y+9,-9,z+3);
      line(G[6],x,y,x+4,y+7);
    }
    // A narrow escutcheon with a gilt ear of blighted wheat.
    fill(G[3],[-12,-7],[-2,-15],[9,-9],[9,1],[5,8],[-1,13],[-10,5]);
    fill(G[5],[-12,-7],[-2,-15],[8,-9],[0,11],[-9,4]);
    fill(M[1],[-10,-6],[-2,-12],[7,-8],[7,0],[4,6],[-1,10],[-8,3]);
    fill(M[3],[-10,-6],[-2,-12],[-1,9],[-8,3]);
    line(G[6],-11,-7,-2,-14);
    line(G[4],-1,-7,-1,7);
    for(let j=-4;j<=2;j+=3){
      line(G[5],-5,j-2,-2,j+1);
      line(G[4],2,j-2,0,j);
    }
    line(G[6],-2,-8,-1,-5);
    if(p.heap){
      const h=-g.shN[1]-2;
      fill(W[1],[-16,9],[-33,h-9],[-50,h-5],[-44,h],[-15,h],[-7,14]);
      fill(W[3],[-17,10],[-30,h-8],[-46,h-5],[-29,h-4]);
      line(W[4],-22,13,-37,h-6);
      return;
    }
    // Wrap the articulated fingers across the haft at each solved grip.
    // The thumbs oppose each other along the shaft.
    for(const a of [g.armF,g.armN]){
      const side=a===g.armF?-1:1;
      const h=pen(L,T(a.hand),g.wu,perp(g.wu));
      const d=a===g.armF?1:0;
      h.fill(S[1],[-6,-3],[-4,-6],[4,-6],[6,-2],[5,5],[-4,6],[-6,2]);
      h.fill(S[4-d],[-5,-2],[-4,-5],[4,-5],[5,0],[4,4],[-4,4]);
      h.fill(S[3-d],[-5,1],[5,1],[4,4],[-4,4]);
      h.line(S[6-d],-3,-4,2,-4);
      h.line(S[5-d],-4,-3,3,-3);
      for(const i of [-2,1,4])h.line(S[2-d],i,-2,i-side,3);
      h.line(G[5],-4,-5,3,-5);
      h.line(S[1],5*side,-1,side,4);
      h.line(S[4],5*side,0,2*side,3);
    }
  }
});

const {P,solve,stepFoot}=rig;
const key=(d,p={},o)=>f(d,P(p),o);
const clip=(...frames)=>({loop:false,frames});
function tip(p){
  const {armN,wu}=solve(p);
  return add(add(armN.hand,wu,30),perp(wu),78);
}
// A place on the weapon in a pose: along the haft from the near fist, and out along the blade.
function on(p,a,b){
  const {armN,wu}=solve(p);
  return add(add(armN.hand,wu,a),perp(wu),b);
}
const CORNER=[93,12];
function reap(d,from,to,hit,extra={}){
  // From where the blade's spine stood to where its point is, about the fist as it is now.
  const c=solve(to).armN.hand,k0=sub(on(from,...CORNER),c),k1=sub(on(to,...CORNER),c),t1=sub(tip(to),c);
  let a0=Math.atan2(k0[1],k0[0]),a1=Math.atan2(k1[1],k1[0]),a2=Math.atan2(t1[1],t1[0]);
  while(a1<a0)a1+=Math.PI*2;
  while(a2<a1)a2+=Math.PI*2;
  a0=clamp(a0,a1-1.5,a1-.95);
  return f(d,{...to,sweep:{a0,a1,a2,ra:len(k0)+1,rb:len(k1)+1,w:24}},{hit,...extra});
}
function clips(){
  const idle={loop:true,frames:[key(16),key(12,{hy:1,anT:[14,70]}),
    key(14,{hy:2,anT:[14,71],lean:11}),key(9,{hy:1,anT:[14,70]})]};
  const foot=i=>stepFoot(i,{adv:6,x0:12,lift:[4,8,4]});
  const walk={loop:true,frames:Array.from({length:8},(_,i)=>{
    const h=[-3,-1,1,0][i%4],s=[2,2,1,0,-2,-2,-1,0][i];
    return f(9,P({hip:[0,61+h],lean:15,fn:foot(i),ff:foot(i+4),
      anT:[15+s,67+h],tw:s/4,w:146+s}),{adv:6});
  })};
  const draw=P({hip:[-5,58],lean:2,anT:[18,80],w:180,both:18});
  const high=P({hip:[-6,56],lean:-8,anT:[14,86],hx:0,w:194,both:16,eye:1,flare:1});
  const start=P({hip:[-1,56],lean:8,anT:[20,85],w:162,both:19});
  const cut=P({hip:[4,55],lean:23,tw:1,anT:[31,78],w:134,both:23});
  const hook=P({hip:[7,52],lean:31,tw:1,anT:[37,71],w:104,both:24});
  const drag=P({hip:[2,49],lean:24,anT:[13,71],w:104,both:20});
  const harvest=clip(key(8,{lean:6,anT:[12,64],w:143}),f(9,draw),f(22,high),f(4,start),
    reap(4,start,cut,[78,-88,39,45]),reap(5,cut,hook,[83,-57,42,55],{ev:'thud',pt:[85,-2]}),
    f(8,hook),f(9,drag),key(9,{lean:16,anT:[12,65],w:121}),key(10));
  // On the short cut, pull the socket back over the knee.
  const coil=P({hip:[-7,52],lean:-4,anT:[10,72],w:164,flare:1,eye:1});
  const mid=P({hip:[-3,51],lean:8,anT:[-5,66],w:135});
  const low=P({hip:[0,48],lean:12,anT:[-8,59],w:119,splash:25});
  const pull=P({hip:[-6,48],lean:3,anT:[-22,59],w:119});
  const sickle=clip(key(8,{lean:3,anT:[2,60],w:143}),f(21,coil),
    reap(4,coil,mid,[65,-80,28,49]),reap(5,mid,low,[29,-51,46,49]),
    f(5,{...pull,splash:20},{hit:[20,-24,37,22]}),f(10,pull),key(11,{lean:3,anT:[-6,59],w:134}),key(9));
  const reel=P({hip:[-7,57],lean:-16,ht:-17,anT:[-3,76],w:144,eye:2});
  const hurt=clip(f(5,reel),key(7,{hip:[-3,55],lean:-5,anT:[0,62],w:127}),key(7));
  const heap=P({heap:1,wn:null,both:undefined,hip:[0,10],lean:85,an:[-67,18],af:[69,12],
    fn:[-21,4,-71],ff:[-32,3,-68],floorW:[9,8,90]});
  const death=collapse({
    reel,stagger:P({hip:[0,49],lean:10,anT:[8,60],w:122}),
    buckle:P({hip:[0,32],lean:24,anT:[9,40],w:136}),
    kneel:P({...heap,hip:[0,21],lean:40,floorW:[12,23,108],roll:.4,helmOff:{x:14,h:72,k:'air'}}),
    sink:[{...heap,hip:[0,17],lean:57,floorW:[10,14,90],roll:.15},{...heap,lean:72}],heap,
    helm:[[-16,44,'air'],[-33,16,'side'],[-48,0,'side'],[-53,6,'rest'],[-56,0,'rest']],
    wisp:[13,21],pts:[[1,-17],[42,-8]]
  });
  // The blight: the blade hangs low before him, dripping (his sight flares), then he flings it up through the air and
  // the rot on it flies off the point in gobbets that come down on you.
  const hang=P({hip:[-6,54],sq:.06,lean:16,anT:[4,84],w:104,both:22,eye:1,flare:1});
  const lift=P({hip:[-2,56],lean:4,anT:[19,86],w:140,both:22});
  const fling=P({hip:[2,60],sq:-.04,lean:-8,anT:[26,92],w:196,both:20});
  const ft=tip(fling);
  const blight=clip(key(8,{hip:[-2,58],lean:6,anT:[8,72],w:130}),f(16,hang,{ev:'tell'}),f(3,lift),
    f(5,{...fling,smear:{...arcOf(solve(fling).armN.hand,tip(hang),ft,8,.25,-1),pal:[A[1],A[3],A[4],A[5]]}},{ev:'blight',pt:[Math.round(ft[0]),Math.round(ft[1])],hit:[40,-150,70,90]}),
    f(10,fling),key(10,{hip:[0,60],lean:8,anT:[12,70],w:160}),key(9));
  // The ferrule: a man slipping behind him gets the iron butt of the haft driven back into him, without a turn.
  // (the butt comes back at the height of a man's belt, not over his head, and the star is on the ferrule)
  const ready=P({hip:[3,58],lean:12,anT:[24,56],w:106,both:20,ht:-6,ferr:1,eye:1});
  const back=P({hip:[-5,58],lean:-7,anT:[-6,52],w:106,both:20});
  const butt=add(solve(back).armN.hand,solve(back).wu,-56);
  const ferrule=clip(key(5,{hip:[1,60],lean:8,anT:[14,62],w:110,eye:1}),f(10,ready,{ev:'tell'}),
    f(4,{...back,streak:{at:butt,u:[-1,0],len:26}},{hit:[-72,Math.round(butt[1])-11,62,22]}),
    f(6,back,{hit:[-70,Math.round(butt[1])-11,58,22]}),key(12,{hip:[-1,60],lean:4,anT:[6,66],w:126}),key(8));
  return {idle,walk,harvest,sickle,blight,ferrule,hurt,death};
}

const base=rig.air(rig.kindOf(clips),{tuck:.5,sq:.66});
const tones=new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat(),...A,...M]);
const bile=new Map([...FG.oath.map((v,i)=>[v,A[i+2]]),...HERO.smear.map((v,i)=>[v,A[i+3]])]);
export const pestwarden={
  ...base,
  draw(p,o){
    const frame=base.draw(p,o),pixels=frame.img.d;
    for(let i=0;i<pixels.length;i++){
      const v=pixels[i];
      if(bile.has(v))pixels[i]=bile.get(v);
      else if(!tones.has(v))pixels[i]=INK;
    }
    return frame;
  }
};
// a gobbet of the rot, turning as it flies: a lit crust over a darker core, a bead of bile on its trailing side
const spore=frames(4,(L,c,i)=>{
  const ox=[0,1,0,-1][i],oy=[0,0,1,0][i];
  for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.hypot(x+.5,y+.5*1.1);if(r>4.2-(i&1)*.4)continue;const v=-(x+y)/6;L.px(c[0]+x,c[1]+y,r>3.2?A[1]:v>.25?A[5]:v>-.2?A[4]:A[2]);}
  L.rect(c[0]-2+ox,c[1]-2+oy,2,1,A[6]);
  L.rect(c[0]+3-ox,c[1]+3,2,2,A[3]);
},20);
export function bake(){
  return keepTones(bakeFamily('pw',{pestwarden},new Atlas(1536),{shots:{spore}}));
}
