// Pestwarden. The haft defines the second grip and the hooked edge's path.
import { Atlas } from '../px.mjs';
import { INK, FOES_BEASTS, FOES_DEAD, ENV, PHOBOS } from '../palette.mjs';
import { forgeHelm, profile } from './_helmforge.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { plateRig, collapse, FG, HERO, f, add, sub, len, lerp, bayer, unit, perp, clamp, arcOf } from './_plate.mjs';

const S=FG.steel, A=FOES_BEASTS.acid, B=ENV.bronze, G=B, K=FOES_DEAD.sack, L8=PHOBOS.leather, R=HERO.rust;
// The plate is plague-bronze gone to olive under the rot; its trim dark bronze; the cowl and cape burlap; the coat oilskin.
const M=[FG.black[0],FG.black[1],...PHOBOS.plague.slice(1)];
const W=K;
// The beaked hounskull under a burlap cowl. A domed skull with a long snout visor that hooks down to a bronze-capped
// point, pierced for breath along its side; one round lens of acid glass in a bronze ring for a sight. The cowl comes
// down over the crown and the back of the helm to a ragged hem, its rim turned back about the face, its peak pulled
// back off the crown. Grid digits are the plate; the cowl and bronze take their own letters.
const hoodE = profile([[0,1,3.5],[1,1.2,7.5],[2,1.4,10.5],[4,1,13.5],[7,.5,15],[10,.5,15.5],[13,.5,15],[17,1,13.5],[20,2,11],[23,3.5,8]]);
const RAG = [0,2,3,1,0,2,3,2,0,1];
const helm = forgeHelm({ w: 40, rows: 26, at: [11, 25], shear: .13,
  pal: { k: INK, b: B[2], g: B[4], G: B[6], A: B[5], e: A[5], E: A[6], c: A[3], w: K[0], x: K[1], y: K[2], z: K[3], Z: K[4], Y: K[5] },
  edge: profile([[3,7,15],[5,4,17.5],[8,3,19.5],[11,3,21],[12,3,22.5],[13,3,24.8],[14,3.5,27.4],[15,3.5,29.8],[16,4,31.9],[17,4,33.8],[18,4.5,35.4],[19,5,36.7],[20,5.5,37.6],[21,7,22],[22,8.5,18],[24,9.5,15],[25,10,13]]),
  bulge: (y) => y < 8 ? (8 - y) / 6 : y > 12 && y < 18 ? .35 : y >= 19 ? -.55 : 0,
  feat(x, y, q) {
    const cx = x + .5, cy = y + .5, he = hoodE(y);
    // the bronze cap of the beak hooks down past its underside
    if (q.out && ((y === 21 && x >= 35 && x <= 37) || (y === 22 && (x === 36 || x === 37)))) return x === 37 || y === 22 ? 'b' : 'g';
    // the cowl: inside its outline (cut to a ragged hem at the back), shaded as cloth on a round head
    if (he && cx > he[0] && cx < he[1] && y < 21 + RAG[x % RAG.length]) {
      const nx = (cx - 8) / 8, ny = (cy - 11) / 12, lit = nx * .62 - ny * .55 + .1;
      if (cx > he[1] - 1.2) return y < 4 ? 'Z' : 'Y';                            // the rim turned back about the face
      if (cx > he[1] - 2.2) return 'x';                                           // the rim's underside
      if (Math.abs(cx - (5.5 + y * .22)) < .6 && y > 6) return 'w';               // a fold down the back of the cowl
      if (Math.abs(cx - (10.5 + y * .1)) < .6 && y > 9 && y < 19) return 'x';     // and one over the ear
      return lit > .45 ? 'Z' : lit > .12 ? 'z' : lit > -.25 ? 'y' : 'x';
    }
    if (q.out) return null;
    // the cowl's shadow on the steel just ahead of its rim
    if (he && cx >= he[1] && cx < he[1] + 1.2 && y > 2 && y < 18) return '2';
    // the sight: a round lens of acid glass in a bronze ring
    const dl = Math.hypot(cx - 18.5, cy - 10);
    if (dl < 1.25) return cx > 18.6 && cy < 10 ? 'E' : 'e';
    if (dl < 2.05) return cx < 18 && cy > 10 ? 'c' : 'e';
    if (dl < 3.05) return cx + cy > 28.6 ? 'b' : cx > 18 ? 'A' : 'g';
    // the snout: a bronze band where it meets the face, two rows of breaths along its side, a bronze cap on the hook
    if (cx > 20 && cx < 21.6 && y > 10 && y < 21) return y < 13 ? 'A' : 'g';
    if (q.out) return null;
    // two breaths at the root of the snout, and the beak's ridge catching the light all down its back
    if ((x === 23 && y === 16) || (x === 26 && y === 17) || (x === 29 && y === 18)) return 'k';
    if ((x === 23 && y === 17) || (x === 26 && y === 18) || (x === 29 && y === 19)) return '4';
    if (cx > 21.6 && cx < 34.5 && cx > q.f - 1.1 && cy < 20) return cx > 30 ? '5' : '6';
    if (cx > 34.5) return y < 19 ? 'G' : y < 20 ? 'A' : 'b';
    // the seam under the snout where the visor shuts on the bevor
    if (y === 20 && cx > 12 && cx < 34) return '1';
    // rivets at the pivot of the visor
    if (x === 13 && (y === 13 || y === 14)) return y === 13 ? 'A' : 'b';
    return null;
  } });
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
// The war-scythe: a haft of blackened ash bound in iron and burlap, and on it a long straight-backed blade of pitted
// steel set out from the haft at a slant, saw-toothed along its back, its belly a long hollow-ground edge to a needle
// point; a hooked spur standing back off the socket; the socket itself a bronze censer-cage with an acid lens burning
// in it. Rust in the pits; three diamond piercings down its middle where the rot weeps out.
const OUT=[[30,78],[47,61],[64,43],[80,25],[93,10],[97,2],[93,-5]];
const IN=[[66,6],[67,16],[63,28],[57,40],[50,52],[41,65],[30,78]];
function scythe(L,q,u,p) {
  const depth=p.lying ? p.roll ?? .08 : 1;
  if(p.sweep&&!p.lying)sweep(L,q,p.sweep);
  const {fill,line,at}=pen(L,q,u,perp(u));
  // the haft: ash gone black, a lit grain down its upper side, iron bands at the grips and below the socket
  fill(L8[1],[-56,0],[-45,-3],[84,-3],[84,3],[-45,3]);
  line(B[3],-45,-2,70,-2);
  line(L8[2],-45,0,70,0);
  for(let i=-40;i<60;i+=9) line(L8[0],i,1,i+4,1);
  for(const x of [-45,-14,34,62]){
    fill(S[2],[x-2,-4],[x+2,-4],[x+2,4],[x-2,4]);
    line(S[5],x-1,-3,x+1,-3);
    line(S[1],x+1,-1,x+1,3);
  }
  // a strip of burlap wound under the socket
  for(let i=0;i<3;i++){ const x=44+i*4; fill(i%2?K[3]:K[4],[x,-4],[x+3,-4],[x+5,4],[x+2,4]); line(K[5],x,-3,x+2,-3); }
  // the ferrule: a three-flanged iron spike
  fill(S[2],[-61,0],[-47,-5],[-43,0],[-47,5]);
  fill(S[4],[-61,0],[-47,-4],[-44,0]);
  line(S[6],-60,0,-48,-3);
  line(S[1],-47,4,-44,1);
  const blade=pen(L,q,u,perp(u).map(k=>k*depth));
  const face=blade.fill, edge=blade.line;
  // the hooked spur standing back off the socket
  face(S[2],[84,-4],[80,-14],[73,-21],[66,-21],[71,-17],[75,-11],[76,-4]);
  edge(S[5],80,-14,73,-20); edge(S[4],84,-4,80,-13);
  // the blade: a dark body, the flat a step lighter, the back a band of shadow, the hollow-ground edge bright
  face(S[1],...OUT,[76,-4],[72,2],...IN.slice(0,-1));
  face(S[3],[71,6],[90,6],[92,10],[79,26],[63,44],[46,62],[34,74],[42,62],[51,50],[58,38],[64,26],[69,14]);
  face(S[2],[90,4],[94,4],[92,10],[79,26],[63,44],[46,62],[60,44],[76,26]);
  face(S[4],[66,6],[69,6],[70,16],[66,28],[60,40],[53,52],[44,64],[34,74],[41,65],[50,52],[57,40],[63,28],[67,16]);
  for(let i=0;i<IN.length-1;i++) edge(p.flare?A[6]:S[6],...IN[i],...IN[i+1]);
  edge(S[4],93,-5,97,2); edge(S[5],97,2,93,10);
  // saw teeth along the back, raked toward the point
  for(let i=1;i<4;i++){
    const [a0,b0]=OUT[i],[a1,b1]=OUT[i+1],du=a1-a0,dv=b1-b0,l=Math.hypot(du,dv),tu=du/l,tv=dv/l,nu=dv/l,nv=-du/l;
    for(const t of [.3,.75]){
      const mu=a0+du*t,mv=b0+dv*t;
      face(S[3],[mu-tu*2.5,mv-tv*2.5],[mu+tu*2.5,mv+tv*2.5],[mu+nu*4-tu*3,mv+nv*4-tv*3]);
      edge(S[5],mu+tu*2.5,mv+tv*2.5,mu+nu*3.8-tu*2.8,mv+nv*3.8-tv*2.8);
    }
  }
  // rust in the pits along the back, three diamond piercings down its middle weeping bile
  for(const [x,y,r] of [[86,10,2.5],[72,32,2.5],[54,58,2]]){
    face(R[1],[x-r,y],[x,y-r+.5],[x+r,y-.5],[x+.5,y+r]);
    face(R[2],[x-r+1,y-.5],[x,y-r+1],[x+r-1,y-.5]);
  }
  for(const [x,y] of [[78,14],[67,30],[56,46]]){
    face(INK,[x,y-2],[x+1.5,y],[x,y+2],[x-1.5,y]);
    edge(S[5],x,y+2,x+1,y+1);
    edge(A[4],x-2,y+2,x-4,y+5);edge(A[2],x-4,y+5,x-5,y+7);
  }
  // the socket: a bronze censer-cage, its bars about an acid lens burning inside
  const C0=[78,0];
  for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){
    const r=Math.hypot(i+.5,j+.5); if(r>7.6)continue;
    const [x,y]=at(C0[0]+i,C0[1]+j).map(Math.round);
    let c;
    if(r>6.3)c=(i-j)>3?G[5]:(i-j)>-4?G[3]:G[2];
    else if(Math.abs(i+.5)<1.1||Math.abs(j+.5)<1.1)c=r<2.4?(i+j<0?A[6]:A[5]):G[i>0?4:2];
    else c=r<3.6?A[3]:INK;
    L.px(x,y,c);
  }
  fill(G[4],[86,-2],[90,-1],[90,1],[86,2]); line(G[6],87,-1,89,-1);
  if(p.ferr) {
    // the tell of the butt-stab: a star on the iron ferrule
    const [x,y]=blade.at(-56,0);
    L.line(x-7,y,x+7,y,S[6]); L.line(x,y-7,x,y+7,S[6]); L.line(x-1,y,x+1,y,A[6]);
  }
  if(p.flare) {
    const [x,y]=blade.at(60,36);
    L.line(x-9,y,x+9,y,A[6]); L.line(x,y-10,x,y+10,A[6]);L.line(x-2,y-2,x+2,y+2,S[6]);
  }
}
function censer(L,c){
  const [x,y]=c.map(Math.round);
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
    const r=Math.hypot(i+.5,j+.5*1.15); if(r>4.3)continue;
    const v=(i*.62-j*.55)/4;
    L.px(x+i,y+j,r>3.4?B[1]:v>.3?B[5]:v>-.15?B[4]:B[2]);
  }
  L.rect(x-1,y-6,3,2,B[3]); L.px(x,y-6,B[6]);
  // its piercings, the fire in it showing through
  L.rect(x-2,y,2,1,INK); L.rect(x+1,y+1,2,1,INK); L.rect(x-1,y+2,2,1,A[5]); L.px(x+1,y-1,A[4]);
  L.rect(x-4,y-1,9,1,B[3]);
}
const rig=plateRig({selout:"ramp",smearUnder:true,hardSmear:true,fine:true,
  frame:[400,290,180,235],k:2.22,wide:3,armW:1.48,chest:1.4,pauldron:.94,farPauldron:.88,
  shN:-5,shF:5,neck:1,helm,sab,M,mail:FG.black,trim:G,pauldronTrim:G,
  stand:{ hip:[0,62],lean:12,hx:4,fn:[17,0,0],ff:[-17,0,0],anT:[14,69],both:23,w:153 },
  weapon:scythe, springs:{rag:['hip',.055,.23,.48,.25],chain:['neck',.07,.21,.31,.16]},
  back(L,{T,g,p}){
    if(p.heap){
      const {fill,line}=pen(L,T([g.shN[0],-2]));
      const y=g.shN[1]+2;
      fill(K[1],[5,y],[-27,y+3],[-61,-5],[-38,-7],[-44,0],[0,0]);
      fill(K[3],[-7,y],[-27,y+6],[-58,-6],[-25,-12],[-34,-3],[-12,-7]);
      line(K[4],-26,y+6,-49,-7);
      for(const [x,yy] of [[-40,-4],[-22,y+3]]) fill(INK,[x,yy],[x+2,yy],[x+2,yy+2],[x,yy+2]);
      return;
    }
    const {fill,line}=pen(L,T(g.neck));
    // The burlap cape the cowl runs down into: to the calves, worn through in holes, its hem torn to tongues that
    // trail the hips and the collar. Three broad folds, each a lit face and the shadow it throws into the next.
    const r=clamp(p.rag??0,-9,9)*.8+clamp(p.chain??0,-8,8)*.4;
    const m=(x,y)=>[Math.round(x+r*clamp((y-8)/44,0,1.15)),y];
    fill(K[2],[-5,-7],[-24,-9],[-39,4],m(-50,36),m(-46,33),m(-53,60),m(-47,52),m(-44,63),m(-39,50),m(-34,58),m(-29,46),m(-24,54),m(-19,40),[0,26]);
    fill(K[3],[-7,-5],[-25,-8],[-37,4],m(-46,31),m(-42,29),m(-48,54),m(-40,45),m(-31,27),[-17,18]);
    fill(K[0],[-27,6],m(-33,24),m(-40,48),m(-37,51),m(-29,27),[-23,12]);
    fill(K[0],[-15,10],m(-22,28),m(-27,49),m(-23,45),m(-17,28),[-10,16]);
    fill(K[4],[-31,0],[-36,6],m(-43,27),m(-39,25),[-30,8]);
    fill(K[4],[-12,-6],[-22,-8],[-25,-2],[-14,4]);
    line(K[5],-25,-8,-37,3);
    line(K[4],...m(-38,6),...m(-45,27));
    line(K[4],...m(-21,14),...m(-31,42));
    line(K[4],...m(-47,36),...m(-52,57));
    // holes worn through it
    for(const [x,y] of [[-41,38],[-30,33],[-36,16]]){ const [a,b]=m(x,y); fill(INK,[a,b],[a+2,b],[a+2,b+2],[a,b+2]); line(K[3],a,b+3,a+2,b+3); }
  },
  arm(L,T,a,g,far,o){
    rig.limbs.arm(L,T,a,g,far,o);
    // A bronze-rimmed couter on the point of the elbow, and the forearm bound in strips of burlap.
    const i=far?1:0,el=pen(L,T(a.el));
    el.fill(G[2-i],[-5,-1],[-2,-5],[3,-5],[6,-1],[4,4],[-3,5]);
    el.fill(M[3-i],[-4,-1],[-2,-4],[3,-4],[5,-1],[3,3],[-3,4]);
    el.fill(M[5-i],[-3,-2],[-1,-4],[2,-4],[1,-1]);
    el.line(G[5-i],-2,-5,3,-5);
    const uf=unit(a.el,a.hand),w=pen(L,T(a.el),uf,perp(uf));
    for(const t of [7,12]){ w.fill(K[2-i],[t,-4],[t+3,-4],[t+1,4],[t-2,4]); w.line(K[4-i],t,-3,t+2,-3); }
    const c=pen(L,T(add(a.hand,uf,-6)),uf,perp(uf));
    c.fill(G[2-i],[-1,-5],[2,-5],[2,5],[-1,5]);
    c.line(G[5-i],0,-4,0,1);
  },
  leg(L,T,g,leg,far,p){
    rig.limbs.leg(L,T,g,leg,far,p);
    if(p.heap)return;
    const {fill,line}=pen(L,T(leg.knee));
    const i=far?1:0;
    // a bronze poleyn with a short spike, its wing flaring to the side
    fill(M[1],[-7,-5],[2,-9],[8,-4],[7,3],[2,10],[-6,4]);
    fill(M[4-i],[-6,-4],[2,-7],[7,-3],[5,3],[2,8],[-4,3]);
    fill(M[6-i],[-3,-4],[2,-6],[5,-3],[1,-1]);
    line(G[4-i],-7,-5,2,-9);
    fill(S[3-i],[5,-2],[11,0],[5,3]);
    line(S[6-i],6,-1,10,0);
    line(M[2],-4,3,2,8);
    // the shin bound in burlap like a wound, two turns, and a bronze band closing the greave over the sabaton
    const us=unit(leg.knee,leg.ankle),sh=pen(L,T(leg.knee),perp(us),us);
    for(const t of [11,17]){ sh.fill(K[2-i],[-6,t],[6,t-3],[6,t],[-6,t+3]); sh.line(K[4-i],-5,t,5,t-3); }
    const an=pen(L,T(add(leg.ankle,us,-4)),perp(us),us);
    an.fill(G[2-i],[-6,-1],[6,-1],[6,2],[-6,2]);
    an.line(G[5-i],-1,0,5,0);
  },
  skirt(L,{T,g,p}){
    if(p.heap)return;
    const {fill,line,at}=pen(L,T(g.hip));
    const r=clamp(p.rag,-9,9);
    // the skirts of the oilskin coat, split front and back and torn at the hem, falling to the shin
    for(let i=0;i<3;i++){
      const x=-21+12*i,a=x+r-6,h=[34,48,40][i];
      fill(L8[1],[x,-7],[x+16,-4],[a+12,h-5],[a+8,h-10],[a+5,h],[a+1,h-6],[a-4,h-2]);
      fill(L8[2],[x+1,-4],[x+11,1],[a+5,h-6],[a+3,h-14],[a-2,h-6]);
      fill(L8[3],[x+7,-2],[x+11,1],[a+5,h-6],[a+4,h-10]);
      line(L8[4],x+9,0,a+5,h-8);
      line(L8[0],a-3,h-3,a+5,h-1);
    }
    // the censer, hung from the belt on a chain, swinging and smoking
    const x=-14+clamp(p.chain,-8,8);
    for(let i=0;i<6;i++)line(G[i%2?5:2],-14+(x+14)*i/6,3+i*3,-14+(x+14)*(i+1)/6,6+i*3);
    const c=at(x,26);
    censer(L,c);
    const k=Math.round(clamp(p.chain,-8,8)/3);
    L.rect(Math.round(c[0])-4-k,Math.round(c[1])-10,3,2,A[3]);L.rect(Math.round(c[0])-3-k,Math.round(c[1])-11,2,1,A[2]);
    L.rect(Math.round(c[0])+1-k*2,Math.round(c[1])-15,2,2,A[2]);L.rect(Math.round(c[0])-k*2,Math.round(c[1])-14,1,2,A[3]);
  },
  over(L,{T,g,p}){
    if(p.heap)return;
    const {fill,line,at}=pen(L,T(g.hip),g.f1,g.u1);
    // the oilskin coat over the belly, its sheen down the lit side, buckled shut down the front
    fill(L8[0],[-19,16],[-10,28],[12,30],[22,22],[24,9],[17,1],[0,-3],[-16,3]);
    fill(L8[1],[-16,14],[-8,26],[10,28],[20,21],[22,10],[16,3],[0,0],[-13,5]);
    fill(L8[2],[6,2],[16,4],[21,11],[19,20],[11,26],[13,14]);
    line(L8[3],15,6,18,18);
    line(L8[4],17,8,18,13);
    for(const y of [9,17,24]){ fill(G[3],[19,y-1],[23,y-1],[23,y+2],[19,y+2]); line(G[6],20,y-1,22,y-1); line(INK,20,y+1,22,y+1); }
    // the belt, a bronze buckle on it
    fill(L8[0],[-17,2],[0,-2],[18,2],[18,6],[0,2],[-17,6]);
    line(L8[3],-15,3,0,0);line(L8[3],0,0,17,3);
    fill(G[4],[4,0],[10,1],[10,6],[4,5]); fill(INK,[6,2],[8,2],[8,4],[6,4]); line(G[6],4,0,9,1);
    // a bandolier slung across him, three vials of bile in it, corked in bronze
    fill(L8[3],[-17,24],[-13,28],[21,8],[18,5]);
    line(L8[4],-16,25,19,6);
    for(const t of [.22,.5,.78]){
      const [x,y]=[lerp(-15,19,t),lerp(26,7,t)];
      fill(A[1],[x-2,y-4],[x+2,y-4],[x+2,y+4],[x-2,y+4]);
      fill(A[4],[x-1,y-3],[x+1,y-3],[x+1,y+1],[x-1,y+1]);
      fill(A[5],[x-1,y-3],[x+1,y-3],[x+1,y-2],[x-1,y-2]);
      fill(G[4],[x-2,y+4],[x+2,y+4],[x+2,y+6],[x-2,y+6]);
      line(A[6],x+1,y-2,x+1,y);
    }
  },
  crest(L,{T,g}){
    // The cowl falls about the neck onto the shoulders, a collar of burlap over the gorget.
    const {fill,line}=pen(L,T(g.neck),g.f2,[-g.u2[0],-g.u2[1]]);
    fill(K[1],[-15,-13],[6,-11],[12,1],[17,5],[6,12],[-3,8],[-12,6]);
    fill(K[3],[-12,-12],[3,-12],[9,-2],[2,2],[-9,-3]);
    fill(K[2],[-9,1],[4,6],[12,5],[6,10],[-3,7]);
    line(K[4],-11,-9,1,-4);
    line(K[4],3,3,11,1);
    line(K[0],-8,-1,5,4);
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
    if(p.heap){
      // the cowl's capelet and cape come down over his back as he falls, the burlap draped over the plates
      const h=-g.shN[1]-2;
      fill(K[2],[-14,-8],[-4,-12],[8,-8],[10,4],[-7,14],[-33,h-9],[-50,h-5],[-44,h],[-15,h]);
      fill(K[3],[-12,-7],[-4,-10],[6,-7],[6,2],[-8,10],[-30,h-8],[-46,h-5],[-29,h-4]);
      fill(K[4],[-11,-7],[-4,-9],[4,-6],[-6,-3]);
      line(K[5],-10,-7,-4,-9); line(K[1],-8,6,-30,h-6);
      for(const [x,y] of [[-24,h-6],[-38,h-5]]) fill(INK,[x,y],[x+2,y],[x+2,y+2],[x,y+2]);
      return;
    }
    // The cowl's capelet over the near pauldron, rising with the arm: lit on the shoulder's crown, its hem torn to
    // tongues, each fold a crease of shadow down to a tongue's point; a bronze clasp with an acid stone pins it.
    const lift=clamp(Math.round((g.armN.el[1]-g.shN[1]-14)/6),-4,1);
    const hem=[[-27,3],[-24,1],[-22,9],[-18,3],[-14,11],[-10,4],[-6,9],[-2,3],[2,7],[5,1],[9,2],[12,-2]].map(([x,y])=>[x,y+lift]);
    fill(K[2],[10,-8],[3,-13],[-9,-13],[-21,-8],[-27,-2],...hem);
    // three angular falls of cloth from the shoulder's crown, each lit on its upper face
    fill(K[3],[8,-7],[3,-11],[-3,-11],[-2,4+lift],[5,1+lift],[9,0+lift]);
    fill(K[4],[-4,-11],[-9,-11],[-20,-7],[-24,-2],[-21,5+lift],[-14,7+lift],[-8,4+lift]);
    fill(K[5],[-5,-11],[-9,-11],[-18,-7],[-13,-6]);
    fill(K[4],[2,-11],[6,-8],[4,-6],[0,-8]);
    line(K[1],-3,-10,-3,4+lift); line(K[1],-12,-7,-16,9+lift); line(K[2],-4,-10,-1,4+lift);
    // a plain bronze buckle at the throat of it
    fill(G[2],[4,-9],[8,-9],[8,-5],[4,-5]); fill(G[4],[5,-8],[7,-8],[7,-7],[5,-7]); line(G[6],5,-9,7,-9);
    // Wrap the articulated fingers across the haft at each solved grip.
    // The thumbs oppose each other along the shaft.
    for(const a of [g.armF,g.armN]){
      const side=a===g.armF?-1:1;
      const h=pen(L,T(a.hand),g.wu,perp(g.wu));
      const d=a===g.armF?1:0;
      h.fill(S[1],[-5,-2],[-3,-5],[3,-5],[5,-2],[4,4],[-3,5],[-5,2]);
      h.fill(S[3-d],[-4,-2],[-3,-4],[3,-4],[4,0],[3,3],[-3,3]);
      h.fill(S[2-d],[-4,1],[4,1],[3,3],[-3,3]);
      h.line(S[5-d],-2,-4,2,-4);
      for(const i of [-2,1])h.line(S[2-d],i,-2,i-side,2);
      h.line(G[4],-3,-5,2,-5);
      h.line(S[1],4*side,-1,side,3);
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
  // Each cut's box holds the hooked edge where it stands at that tick and the path it swept to get there.
  const harvest=clip(key(8,{lean:6,anT:[12,64],w:143}),f(9,draw),f(22,high),f(4,start),
    reap(4,start,cut,[78,-112,39,69]),reap(5,cut,hook,[83,-81,42,79],{ev:'thud',pt:[85,-2]}),
    f(8,hook),f(9,drag),key(9,{lean:16,anT:[12,65],w:121}),key(10));
  // On the short cut, pull the socket back over the knee.
  const coil=P({hip:[-7,52],lean:-4,anT:[10,72],w:164,flare:1,eye:1});
  const mid=P({hip:[-3,51],lean:8,anT:[-5,66],w:135});
  const low=P({hip:[0,48],lean:12,anT:[-8,59],w:119,splash:25});
  const pull=P({hip:[-6,48],lean:3,anT:[-22,59],w:119});
  const sickle=clip(key(8,{lean:3,anT:[2,60],w:143}),f(21,coil),
    reap(4,coil,mid,[46,-104,47,73]),reap(5,mid,low,[29,-83,46,81]),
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
    f(5,{...fling,smear:{...arcOf(solve(fling).armN.hand,tip(hang),ft,13,.25,-1),pal:[A[1],A[3],A[4],A[5]]}},{ev:'blight',pt:[Math.round(ft[0]),Math.round(ft[1])],hit:[40,-150,70,90]}),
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
const tones=new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat(),...A,...M,...B,...K,...L8]);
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
