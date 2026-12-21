// Silhouettes specified in pixels along the bone. Ramps are sampled directly
// from the master table, including the glints that break a dark visor.
import {plateRig, FG, ENV, HERO, GD, LE, add, dir, ribbon, clamp} from '../_plate.mjs';
import {PHOBOS, INK, FOES_BEASTS} from '../../palette.mjs';
import {BOLD} from './looks.mjs';
import {joint, sculpt, blade, guard, pommel, grip, haft, drape, chain, hole, smear, ON} from '../../bosses/_forge.mjs';
import {Img} from '../../px.mjs';
import {LIGHT} from '../../rig.mjs';
const {steel:S,black:B,burnish:U,brass:G,oath:O,plume:P,teal:T}=FG;
const V=FOES_BEASTS.violet, R=[...PHOBOS.blood,ENV.flame[4]], I=ENV.ice, A=[...T,HERO.coat[5],S[6]], W=[...FG.porcelain,S[6]];
const F=ENV.flame;
// The shared ellipse primitive skips transparent ink. Actually cut through the layer.
export function ring(l,j,x,r,m){
  pommel(l,j,x,r,m);
  const [u,v]=j.at(x);hole(l,u,v,r-Math.min(3.6,r*.41),r-Math.min(3.6,r*.41));
}
// The knights repainted to Caldris's standard (the Red Vow is the reference: a clean sight that flares on the tell, one
// haute-piece instead of a fan of spikes, a cloak a step under the skirt with a whole hem, a hard-banded crescent for a
// blow); the rest keep their first painting until their turn
export const DONE=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]);
// the knights rebuilt whole after him (tools/art/foes/vigil/looks.mjs)
export const REBUILT=new Set(Object.keys(BOLD).map(Number));
// the light each repainted kind's blows leave (four tones, dim to white-hot)
const FO=PHOBOS.forest;
const TRAIL={0:[R[3],F[2],F[3],F[4]],1:[FO[3],FO[4],FO[5],GD[5]],2:HERO.smear,4:PHOBOS.spark.slice(1),5:PHOBOS.rune.slice(1),3:[GD[2],F[2],GD[4],GD[5]],6:[...I.slice(-4)],10:[R[3],F[2],F[3],F[4]],7:[R[3],F[2],F[3],F[4]],8:[G[3],G[4],G[5],G[6]],9:[T[3],T[4],S[5],S[6]],11:[GD[2],GD[3],GD[4],GD[5]],12:PHOBOS.bone.slice(2),13:[FG.rose[3],FG.rose[4],FG.rose[5],W[5]],14:[PHOBOS.violet[3],PHOBOS.violet[4],PHOBOS.violet[5],GD[5]]};
// a visor's breaths: no checker of single holes under the sight, the plate shut and plain
const shut=(rows)=>{const at=rows.findIndex(r=>/[eE]/.test(r));return rows.map((r,y)=>y>at?r.replace(/(\d|[gG])k(?=\d|[gG])/g,'$1$1'):r)};
// a repainted kind's own metal where its first one read wrong (sable is near black, bronze is warm and dark)
const CLOAK={6:{base:.17,trim:I}},SKIRT={6:.62};
// a dark kind's rim one step brighter, so it holds against the castle's stone
const RIMS={5:6};
const MET={2:[B[0],B[0],B[1],B[2],B[3],B[5],B[6]],3:ENV.bronze};
export const metals=[R,A,B,U,I,B,I,W,G,A,B,U,W,V,B];
export const robes=[FG.wine,FG.moss,FG.nightblue,P,FG.rose,V,FG.nightblue,FG.wine,T,U,P,T,FG.nightblue,FG.rose,V];
// weapon length, mass, shoulder, guard angle, cape length, crest, trim, hand spacing
const cuts=[
 [68,1.62,1.26,127,59,'wings',GD,-9],
 [47,1.32,.93,125,24,'thorn',U,-6],
 [73,1.31,1.04,108,34,'brush',S,-8],
 [48,1.67,1.3,133,16,'ox',G,-7],
 [37,1.23,.91,66,41,'quill',W,0],
 [59,1.52,1.06,138,49,'cage',U,-8],
 [65,1.34,1.12,121,46,'shards',S,-7],
 [49,1.56,1.07,132,38,'candles',GD,-6],
 [41,1.24,.91,100,19,'cobra',A,0],
 [62,1.52,1.15,126,27,'fins',U,-7],
 [49,1.76,1.25,133,30,'furnace',G,-7],
 [47,1.34,1.08,107,14,'wheel',GD,-6],
 [56,1.4,1.04,146,45,'hart',G,-7],
 [39,1.26,.95,57,53,'veil',W,0],
 [66,1.69,1.15,113,55,'spire',GD,-8]
];
// The shell, eye slit, respirator and bevor are separate cut patterns.
// Crown-to-brow rows, cheek + visor, then jaw. k=ink, e/E=oath fire.
const domes=[
 ['......ggG','....g4566Gg','...g345565Gg','..g23445665Gg','.g2334455665Gg','.123334455566Gg','1122ggGGGGGGGGGG'],
 ['.....G6','....G56g','...G3456g','..G234556g','.G12334556g','.1233445566g','1222344555666g'],
 ['.....3456','..234556655','..3334455665','.122223344556','.112233344556','01112223344556','ggggggGGGGGGGGG'],
 ['....gGGGGGGg','..gg23445566gg','.g222334456655g','g12233334455556g','0122233344455566','0112223334445555','122gggGGGGGGGGGG'],
 ['.........gG','.......gG56','.....gG3456','..ggG234556','.g2333445566','1222334455666','12223344455666']
];
const visors=[
 ['11223gg33kkkkceEek','12222334gk23445G666','11223g23445556G65556','.1223gg345566G5k6k5','.11223344556G55k5k4','..112233445G544k4k3','...1122334G5544433','....12233G4444332','......223334433'],
 ['12222kkkkkkeeEkk','1122gg34445555666','.122g2334455665556','.1122233445566544455','..1222233445566332226','...1122333455562....2','....11222334445','.....011223344'],
 ['1223334445gkkceE','12222kkkkeEkkkkk','1122333445G45556','0122333445G45556','.1223g4455G5k5k5','.122334445G5k5k4','..12233344G4k4k3','..02233344G44443','...11gggggGgggg'],
 ['1122223gkkkkeEEkk','11222233ggkkkEEek','11223gg34455G5566','.122g3334455G55k5','.122g223344G54k54','..112g23344G4454','...012gg34G4343','.....012gG433','........g43'],
 ['1222G34kkkkkeEkk','122g23344Gk45566','.12g23345G56k56k6','.11223345G55k55k5','..1223234G54k54k4','..122g334G444444','...12g334G43333','....1gg34G4332','.......2gG42','.........g']
];
// Caldris's own helm: a gothic sallet, its tail swept back over the nape, one burning sight, a bevor with breaths.
// Its crown is plain red, lit in a band along its upper front edge, never a pale spot ringed in gilt (that reads as an eye).
const VOW=[
 '..........3344.......',
 '.......122334455.....',
 '.....112233445565....',
 '....g2233344455654g..',
 '...g233344455566555..',
 '..g2233445556665554g.',
 '.g12233445555655544G.',
 '.1122334455555554443G',
 '0122gG34kkkkkkkceEEkk',
 '01122gG4666666666654.',
 '.0112g3445566665554..',
 '..012g3445k5k5k4443..',
 '...01g2344k4k4k4332..',
 '....0g23344555443g...',
 '.....g2233444433g....',
 '.....gG2233443gg.....',
 '......ggGGGGGg.......'
];
// his crest: a gilt comb and a horsehair plume thrown back off it, heavy, lagging the head. The hair falls in three
// locks that part at its end, the longest outermost; a bright strand runs along its crown where the light takes it,
// and a dark seam between each lock.
function vowCrest(L,J,D,wind){
  const w=clamp(wind,-9,12),path=[[0,1],[-4,-3],[-11,-4],[-18,1+w*.2],[-23,10+w*.6],[-25,21+w]];
  const lay=(pts,width,fn)=>ribbon(L,J.pts(pts),width,fn,{flat:true});
  lay(path.map(([a,b])=>[a-1,b+2]),[4,8,10,10,7,2],()=>P[0]);
  lay(path,[4,8,10,9,7,1.5],(s)=>P[s<-.5?2:1]);
  // the three locks parting at the end of the fall
  const root=path[3],locks=[[[-24,9+w*.6],[-28,17+w*.9],[-29,24+w]],[[-21,10+w*.6],[-23,18+w*.9],[-22,25+w]],[[-18,9+w*.5],[-18,16+w*.8],[-16,21+w*.9]]];
  locks.forEach((lk,n)=>{
    lay([[root[0]-n,root[1]+2],...lk],[6,5,3.4,1.2],(s)=>P[s<-.45?1:n===0?2:s>.4?3:2]);
    lay([[root[0]-n+1,root[1]+3],...lk.map(([a,b])=>[a+1.4,b-.4])],[1,1.2,1,.6],()=>P[0]);
  });
  lay(path.slice(1).map(([a,b],n)=>[a+1,b-1.6-n*.3]),[1,1.6,1.6,1.2,1],()=>P[3]);
  lay(path.slice(1,4).map(([a,b],n)=>[a+1.4,b-2-n*.3]),[1,1.2,1],()=>P[4]);
  lay(path.slice(2).map(([a,b])=>[a+2,b+2.4]),[1,1.4,1.4,1],()=>P[0]);
  sculpt(L,J.pts([[-8,3],[-7,0],[-3,-2],[1,0],[2,3]]),D,{bevel:1.2,base:.42});
}
// Caldris's cloak is bordered in gilt the whole way round its trailing edge and its top, two pixels deep: the dark side
// of the outer row, and the inner row lit where the edge faces up into the light. Without it the violet melts into a
// dark room just where his silhouette is widest.
function gildEdge(L,D){
  const {w,h,d}=L,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&(d[y*w+x]>>>24),one=new Set();
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(x,y)&&(!A(x-1,y)||!A(x,y-1)))one.add(y*w+x);
  const two=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=y*w+x;if(!A(x,y)||one.has(q))continue;
    if(one.has(q-w))two.push([q,D[4]]);else if(x&&one.has(q-1))two.push([q,D[3]]);}
  for(const q of one)d[q]=D[2];
  for(const [q,c] of two)d[q]=c;
}
const profiles=[[0,0],[1,1],[2,2],[3,4],[4,1],[3,2],[1,3],[0,4],[4,3],[2,1],[3,0],[2,4],[0,3],[4,0],[1,2]];
const plate=(L,J,pts,M,opts={})=>sculpt(L,J.pts(pts),M,{spec:true,bevel:2.2,base:.49,dome:.18,core:true,contrast:.52,...opts});
const barb=(L,J,a,b,c,M)=>plate(L,J,[a,b,c],M,{bevel:1.2});
// Caldris's crescent: hard bands with no dither anywhere. The tail is the point's own path, a line one band deep that
// thickens to the full crescent at the blade; inside, the dim band; along the outside, the hot one; on the outer rim
// of the last half, white-hot. pts run from the tail to the blade; side: which side of the path is the arc's outside.
export function vowSmear(L,pts,w,R,side=1){
  const n=pts.length-1;let tot=0;const acc=[0];for(let i=0;i<n;i++){tot+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);acc.push(tot);}
  const wAt=(t)=>Math.max(1.6,w*Math.min(1,t*1.25)**1.15*(t>.94?.55+.45*(1-t)/.06:1));
  ribbon(L,pts,pts.map((_,i)=>wAt(acc[i]/tot)),(sv,u)=>{
    const t=u/tot,o=sv*side;
    if(t<.22)return R[o>.2?1:0];
    if(o>.55)return R[t>.5?3:2];
    if(o>.05)return R[t>.38?2:1];
    if(o>-.5)return R[1];
    return R[0];
  },{flat:true});
}
// The Last Office, Caldris's executioner's sword: a blunt ricasso with two parrying lugs at its head, then shoulders out
// to a broad blade that flares a little to a square end with rounded corners, pierced near the end as such blades are.
// Its edges are ground in two bevels, bright on the side toward the light; a fuller runs most of its length with the vow
// let into it in red-hot inlay; one polished streak and a thin echo of it cross the flat on a slant. Lit for the
// vesper, the whole of it goes over to fire.
function lastOffice(L,J,l,p){
  const c=(i)=>p.lit?F[clamp(i-1,0,F.length-1)]:S[clamp(i,0,S.length-1)];
  const end=l, W0=3.4, W1=5.4, W2=6.2, r=3;
  const hw=(s)=>s<15?W0:s<17?W0+(W1-W0)*(s-15)/2:s<end-r?W1+(W2-W1)*(s-17)/(end-r-17):W2-r+Math.sqrt(Math.max(0,r*r-(s-(end-r))**2));
  // the lugs, under the blade's edge where they leave it
  for(const d of [-1,1])plate(L,J,[[12.4,d*3],[13.4,d*6.8],[15.4,d*7.4],[14.8,d*3]],S,{bevel:1.2,base:.55});
  const litSide=J.n[0]*LIGHT[0]+J.n[1]*LIGHT[1]>0?1:-1,N=24,poly=[];
  for(let n=0;n<=N;n++){const s=8+(end-8)*n/N;poly.push(J.at(s,-hw(s)));}
  for(let n=N;n>=0;n--){const s=8+(end-8)*n/N;poly.push(J.at(s,hw(s)));}
  const m=new Img(L.w,L.h);m.poly(poly,ON);const b=m.bounds();if(!b)return;
  const glint=end*.6;
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){
    if(!m.a(x,y))continue;
    const [s,t]=J.st(x,y),h=hw(s)||1,k=t/h,side=Math.sign(t)*litSide,e=h-Math.abs(t),ricasso=s<15;
    // the pierced hole near the end
    const dh=Math.hypot(s-(end-6.5),t);
    if(dh<1.7)continue;
    let i;
    if(dh<2.7)i=side>0?1:5;
    else if(e<1.25||s>end-1.1)i=side>0?6:2;                                       // the edge itself
    else if(e<2.3)i=side>0?5:3;                                                    // the bevel
    else if(!ricasso&&s>17.5&&s<end-12&&Math.abs(t)<1.5)i=1;                       // the fuller
    else if(!ricasso&&s>17.5&&s<end-12&&Math.abs(t)<2.3&&t*litSide<0)i=5;          // its far wall, catching the light
    else i=ricasso?(side>0?3:2):(side>0?4:3);                                      // the two flats
    if(i>=3&&i<=4&&!ricasso){const g=s-t*1.3*litSide;if(Math.abs(g-glint)<1.5||Math.abs(g-glint-4.5)<.6)i++;}
    L.px(x,y,c(i));
  }
  // the vow, let into the fuller: bars and chevrons in turn, red-hot (white-hot when the blade is lit)
  const H=p.lit?[F[3],F[4],F[5]]:[R[3],R[4],R[5]];
  for(let s0=20,n=0;s0<end-15;s0+=5,n++){
    if(n%2===0){L.poly(J.pts([[s0,-1.2],[s0+1.8,-1.2],[s0+1.8,1.2],[s0,1.2]]),H[0]);L.poly(J.pts([[s0+.4,-.6],[s0+1.4,-.6],[s0+1.4,.6],[s0+.4,.6]]),H[2]);}
    else{const q=J.pts([[s0,-1.3],[s0+1.8,0],[s0,1.3]]).map(v=>v.map(Math.round));L.line(...q[0],...q[1],H[1]);L.line(...q[1],...q[2],H[1]);}
  }
  // a gilt collar where the ricasso meets the guard
  plate(L,J,[[8,-4.2],[10.5,-4.2],[10.5,4.2],[8,4.2]],GD,{bevel:1,base:.5});
}
// Weapon pieces in the same local coordinate system as the striking edge.
function forge(i,L,J,l,D,C,p){
  if(BOLD[i]?.weapon)return BOLD[i].weapon(L,J,l,p);
  const h=l-13, steel=i===6?I:i===8?G:i===13?W:S, edge=p.lit?F:steel;
  const metal=(points,m=steel)=>plate(L,J,points,m);
  const pole=[2,3,5,6,7,9,10,11,14].includes(i);
  if(pole)haft(L,J,-16,h+4,2.2,B,{bands:[-13,7,h-4,h],bandR:D});
  grip(L,J,-12,4,2.1,LE,{wire:U,pitch:5});pommel(L,J,pole?-17:-13,3.1,D,{kind:i%2?'pear':'disc',gem:C});
  if(!pole)guard(L,J,i===0?8:5,i===0?12:i===4&&DONE.has(4)?5:8,i===4&&DONE.has(4)?GD:D,{curl:i===0?1.5:i===4&&DONE.has(4)?0:-3,w:i===0?3.4:2.6});
  switch(i){
    case 0: lastOffice(L,J,l,p);pommel(L,J,9,3.4,GD,{gem:R});break;
    case 1: // thorn bill
      metal([[4,-3],[26,-4],[l,-12],[l-4,-1],[28,5],[15,6],[8,4]],edge);
      metal([[5,-1],[33,-4],[22,2],[7,3]],A);
      for(const d of [9,17,26])barb(L,J,[d,1],[d-4,11],[d+6,2],D);break;
    case 2: // raven ranseur
      blade(L,J,h-10,l,4,edge,{fuller:true});
      for(const s of [-1,1])metal([[h-8,0],[h-2,8*s],[l-3,s*9],[h,5*s],[h-5,0]],D);
      break;
    case 3: // bell with a visible captive clapper
      metal([[h-5,-7],[h-3,-11],[h+7,-10],[l,0],[h+6,9],[h-6,11]],D);
      metal([[h-8,4],[h+7,4],[h+8,12],[h+12,17],[h-14,17],[h-9,12]],U);
      metal([[h-13,17],[h+12,17],[h+9,20],[h-11,20]],G);
      pommel(L,J.sub(h,19),0,3,S);break;
    case 4: // two swept falchions
      if(DONE.has(4)){
        plate(L,J,[[4,-2],[23,-2],[l,-10],[l-3,-1],[l-9,4],[8,3]],p.lit?F:S,{base:.74,contrast:.3});
        L.line(...J.at(7,0).map(Math.round),...J.at(l-9,-3).map(Math.round),S[1]);break;
      }
      metal([[4,-2],[23,-2],[l,-10],[l-3,-1],[l-9,4],[8,3]],edge);
      metal([[6,0],[21,-1],[l-6,-4],[22,2]],I);break;
    case 5:
      ring(L,J,h-5,9,U);
      metal([[h-9,2],[h-9,19],[h-4,19],[h-4,13],[h,13],[h,20],[h+6,20],[h+4,1]],edge);
      blade(L,J,h,l,4,B);break;
    case 6: // crystal partisan
      for(const s of [-1,1])blade(L,J.sub(h-13,0,s*24),0,22,3.4,I);
      blade(L,J,h-17,l,5,edge,{tip:17,fuller:true});pommel(L,J,h-9,4,D,{gem:O});break;
    case 7: // censer mace
      for(const s of [-1,1])metal([[h-10,0],[h-5,9*s],[h+4,12*s],[h+10,8*s],[h+11,0]],W);
      for(const t of [-7,0,7])blade(L,J.sub(h-7,t),0,19,2.7,G,{fuller:true});
      pommel(L,J,h+1,4,U,{gem:F});break;
    case 8: // snake swords
      for(const s of [-1,1])metal([[4,0],[14,4*s],[25,0],[33,-2*s],[l,0],[31,-5*s],[21,-3*s],[15,s],[8,-3*s]],s===1?G:W);
      break;
    case 9: // ship breaker
      metal([[h-11,-3],[h+7,-4],[l,1],[l-3,9],[h-3,20],[h-15,22],[h-2,11],[h+1,4],[h-9,3]],edge);
      barb(L,J,[h-7,0],[h+6,-17],[h+4,2],U);break;
    case 10:
      metal([[h-10,-6],[h,-15],[h+6,-16],[h+3,-5],[l,0],[h+4,3],[h+9,18],[h-14,18],[h-9,10]],B);
      for(const t of [-5,6,15])metal([[h-10,t],[h+8,t],[h+9,t+3],[h-11,t+3]],t===6?F:G);
      break;
    case 11:
      for(const s of [-1,1])metal([[h-15,19*s],[h-5,8*s],[h-5,0],[h+3,0],[h+8,8*s],[l,16*s],[h+3,20*s],[h-6,21*s]],edge);
      pommel(L,J,h,6,U,{gem:T});break;
    case 12:
      blade(L,J,5,l,4.5,W,{fuller:true,tip:15});
      for(const s of [-1,1])metal([[4,5*s],[17,7*s],[24,12*s],[19,6*s],[6,2*s]],D);
      break;
    case 13:
      metal([[4,-2],[16,-5],[35,-5],[l,0],[31,10],[23,13],[30,3],[13,3],[4,2]],W);
      metal([[5,1],[31,-3],[21,1]],V);break;
    case 14:
      metal([[h-14,0],[h-9,-7],[h+3,-13],[h-2,-4],[l,0],[h+4,3],[h+10,17],[h,14],[h-14,18],[h-17,13],[h-9,8]],edge);
      blade(L,J,h-12,l,4,G,{fuller:true});break;
  }
  if(i===3||i===11||i===10){
    haft(L,J,h-5,h+3,3,B,{bands:[h-4,h+1],bandR:U});
    pommel(L,J,h,3,D,{gem:O});
    if(i===3)haft(L,J.sub(h,0,-90),6,14,1.6,B);
    else if(i===11)for(const s of [-1,1])metal([[h-9,17*s],[h+5,15*s],[h,18*s]],U);
  }
  if(p.lit)pommel(L,J,l-6,2.6,F,{gem:W});
}
function heraldry(L,J,style,M,D,C,swing,nu){
  const art=(a,m=D)=>plate(L,J,a,m,{bevel:1.5});
  const line=(a,width,ramp)=>ribbon(L,J.pts(a),width,(s)=>ramp[s<-.45?ramp.length-2:s>.45?1:2],{flat:true});
  if(style==='quill'&&nu){
    const wind=clamp(swing,-9,12);
    for(let q=3;q>=0;q--){
      const len=16+q*6,y=2+q*4,tail=[-len,y+3+wind*.35+q];
      line([[1,0],[-len*.35,y-3],[-len*.7,y-1],[tail[0],tail[1]-1]],[1.6,2.6,2,.4],W);
    }
  }else if(style==='wings'||style==='quill'||style==='veil'||style==='brush'){
    const wind=clamp(swing,-9,12);
    for(let n=2;n>=0;n--){
      const length=(style==='wings'?39:style==='veil'?44:30)-n*5;
      line([[1,3],[-5,-4+n*2],[-15,-5+n*4],[-24,n*5+wind*.4],[-length,9+n*5+wind]], [2,6,7,5,0.4],style==='quill'?W:style==='wings'?P:C);
    }
    if(style==='wings'||style==='quill')for(let a=0;a<3;a++){
      art([[-4,10-a*3],[-11,7-a*4],[-17+a*3,-5-a*4],[-7,1-a*3],[0,4-a*2]],a===1?M:D);
    }
    if(style==='wings')art([[3,4],[8,-10],[10,-2],[7,5]]);
  }else if(['ox','cobra','thorn','hart'].includes(style)){
    for(const d of [1,-1]){
      const t=style==='hart'?1.2:style==='thorn'?.9:.72;
      if(style==='cobra'){
        art([[2*d,6],[11*d,-6],[17*d,-4],[15*d,8],[5*d,18]],A);
        art([[5*d,3],[13*d,-4],[11*d,5],[6*d,10]],D);continue;
      }
      line([[d*3,6],[d*10,3],[d*14,-4*t],[d*13,-13*t],[d*10,-18*t]],[6,5,4,2.8,.3],style==='ox'?W:D);
      if(style!=='ox')for(let a=0;a<2;a++)art([[d*12,-a*7],[d*(19+a),-a*6-5],[d*(21-a),-a*7-11],[d*14,-a*7-5]]);
    }
  }else if(style==='wheel'){
    ring(L,J,-4,14,G);
    for(let a=0;a<12;a++)blade(L,J.sub(-4,0,a*30),13,18,2.5,D);
  }else if(style==='shards'&&nu){
    art([[-3,5],[-2,-10],[1,-19],[3,-9],[4,5]],M);
    art([[1,-19],[3,-9],[4,5],[1,4]],D);
  }else if(style==='fins'||style==='shards'){
    for(let n=0;n<5;n++)art([[3,6+n*2],[-12-n*2,-14+n*7],[-6,6+n*2]],n%2?D:M);
  }else if(style==='furnace'){
    art([[-9,8],[-10,-7],[-5,-6],[0,5]],B);art([[-9,-5],[-11,-14],[-6,-9],[-4,-16],[-5,-4]],F);
  }else{
    for(const x of [-6,0,6]){
      const h=x?7:15;
      art([[x-3,6],[x-2,-h],[x,-h-4],[x+2,-h],[x+3,5]],style==='candles'?W:D);
      if(style==='candles')art([[x,-h],[x-2,-h-5],[x+1,-h-11+swing*.3],[x+2,-h-4]],F);
    }
    if(style==='cage')ring(L,J.sub(0,-6),0,9,D);
    if(style==='spire')guard(L,J.sub(0,-12),0,6,D);
  }
}
export function suit(k){
 const i=k.index,nu=DONE.has(i),bo=BOLD[i],[length,wide,pad,angle,cut,crest,D0,both]=cuts[i],D=bo?.D||D0,M=bo?.M||nu&&MET[i]||metals[i],C=bo?.C||robes[i];
 const cloak=bo?.cloak??cut,[cap,face]=profiles[i],old=[...domes[cap],...visors[face]],rows=bo?bo.helm:i?(nu?shut:(r)=>r)(old):VOW,K=(k.h-(i?old.length:16)-2)/46.5;
 const H=Math.round(K*29.5+1), twin=!both, lead=(g,y)=>g[y].search(/[^.]/)-rows[y].search(/[^.]/);
 const stand={hip:[0,H],lean:3+i%4,tw:0,curl:0,ht:0,hy:0,w:angle,
  fn:[10,0,0],ff:[-9,0,0],anT:[12,H+10+(i%3)*3],wind:0,
  ...(twin?{afT:[17,H+17],wf:142}:{both})};
 const rig=plateRig({M,k:K,wide,shN:-3,shF:3.1,pauldron:bo?.pad??pad,trim:bo?.bare?null:D,pauldronTrim:D,armW:i===0?1.12:1,
   // Caldris is finished as the five great knights are: lamed pauldron and tassets, winged couters and poleyns, gilt
   // cuffs, a roped breastplate, and the sel-out taken from each part's own ramp
   ...(i===0?{fine:true,selout:'ramp',hardSmear:true}:{}),
   rim:nu&&RIMS[i]||5,helm:{at:[bo?bo.at:i?7:9,rows.length-1],g:rows,pal:bo?bo.pal:{g:D[2],G:D[4],k:INK,...(i?{}:{c:F[2],e:F[3],E:F[4]})}},
   wlen:length,frame:[344,236,158,213],stand,
   // a knight kept off gilt (the V and T rule) buckles his belt in his own trim
   ...(bo?.noGilt?{torso:({u,v,bl})=>u>bl-.8&&u<bl+.9&&v>1.4&&v<3.4?D[u>bl?4:2]:undefined}:{}),
   weapon(L,h,u,p){forge(i,L,joint(h,Math.atan2(u[0],u[1])*180/Math.PI,0),length,D,C,p)},
   crest(L,{head,p}){const cr=bo?.crest;if(bo&&!cr)return;if(cr){const [ax,ay]=cr.at,J=joint([head.x+ax+lead(head.H.g,ay),head.y+ay],90);
       return cr.draw?cr.draw(L,J,p,(y)=>lead(head.H.g,y)-lead(head.H.g,ay)):heraldry(L,J,cr.style,M,cr.R??D,C,p.wind,nu)}
     i?heraldry(L,joint([head.x+7,head.y+1],90),crest,M,D,C,p.wind,nu):vowCrest(L,joint([head.x+11,head.y+1],90),D,p.wind)},
   // a rebuilt kind's crest stays on its helm when the helm is struck off: flying, and lying on its side
   ...(bo?.crest?{looseCrest(L,{at,hh,key}){const cr=bo.crest,[ax,ay]=cr.at,w=Math.max(...rows.map(r=>r.length));
     const J=key==='side'?joint([at[0]+ay,at[1]+w-1-ax],180):joint([at[0]+ax+lead(hh.g,ay),at[1]+ay],90);
     if(cr.draw)return cr.draw(L,J,{},key==='side'?()=>0:(y)=>lead(hh.g,y)-lead(hh.g,ay));
     heraldry(L,J,cr.style,M,cr.R??D,C,0,nu)}}:{}),
   ...(!nu?{}:{glow(L,{T,p,head,F:fr}){
     const TR=TRAIL[i]||PHOBOS.smear,eyeY=rows.findIndex(r=>r.includes('E')),eyeX=rows[eyeY].search(/[eE]/);
     // the blow's crescent in the foes' warm light, hard-banded like Straker's own; the sight flaring on the tell
     if(p.vow){
       const z=p.vow,c=T(z.c),d=Math.sign(z.a1-z.a0),w=i?10:13,r=z.r1-w*.55,a1=z.a1-d*.05,a0=a1-d*Math.max(1.15,Math.abs(z.a1-z.a0));
       const path=Array.from({length:17},(_,n)=>{const a=a0+(a1-a0)*n/16;return [c[0]+Math.cos(a)*r,z.sy?fr.oy-4-(1-Math.sin(a))*r*z.sy:c[1]+Math.sin(a)*r]});
       if(i)smear(L,path,w,TR,{side:-d});else vowSmear(L,path,w,TR,-d);
     }
     if(p.vowStreak){
       const {at,u}=p.vowStreak,q=T(at),n=[-u[1],u[0]];
       for(const [off,a,b,c] of [[0,3,34,3],[-2,7,27,2],[2,9,24,2],[-4,13,21,1],[4,15,19,1]])
         for(let t=a;t<b;t+=.5)L.px(Math.floor(q[0]-u[0]*t+n[0]*off),Math.floor(q[1]-u[1]*t+n[1]*off),TR[c]);
     }
     if(p.blaze&&head){
       const x=head.x+eyeX,y=head.y+eyeY,E=bo?.sight||(i&&![4,6].includes(i)&&!bo?.flame?[O[2],O[3],O[4]]:[F[3],F[4],F[5]]);
       L.rect(x-3,y,7,2,E[0]);L.rect(x-1,y-1,4,4,E[1]);L.rect(x,y,2,2,E[2]);L.rect(x+3,y-2,2,2,E[0]);
     }
     if(!p.air)for(let y=fr.oy;y<fr.h;y++)for(let x=0;x<fr.w;x++)L.px(x,y,0);
   }}),
   back(L,{T,g,p}){
     const a=T(g.at(14*K,-4)),s=p.wind||0,t=Math.min(cloak,Math.max(6,-g.neck[1]-6)),J=joint(a,90);
     const trail=clamp(s*1.4+Math.abs(p.lean)*.4,-7,20);
     // a cloak too short to sweep is cut, not left as a strip behind the shoulder
     if(!nu||cloak>=30)drape(L,J.pts([[-6,0],[-4,-1],[0,-2],[4,0]]),
       J.pts([[-cloak*.62-trail,t*.83-s*.4],[-cloak*.52-trail,t-2],[-16-trail*.7,t-6+i%5],[-6-trail*.4,t-10]]),
       C,{folds:i%2?3:4,trim:i%3===0?D:null,phase:s*.04,...(nu?{depth:.4,base:.25,folds:3,lean:.4,trim:D,...CLOAK[i]}:{}),...bo?.cape});
     if(i===0)gildEdge(L,D);
     if(i===2||i===5||i===14){
       const pole=J.sub(-10,9,111);
       haft(L,pole,-15,39,1.6,U,{bands:[32,37],bandR:D});
       blade(L,pole,37,47,3,D);
       drape(L,[pole.at(33),pole.at(25),pole.at(18)],J.pts([[-54-trail,-38+s],[-40-trail,-24+s],[-53-trail,-14+s]]),C,{folds:2,trim:D});
     }
   },
   skirt(L,{T,g,p}){
     const J=joint(T(g.hip),90),s=p.wind*.6;
     // Caldris: plate before (the lamed tassets and cuisses bare), the cloth hung behind as a half-skirt to the knee
     if(i===0){drape(L,J.pts([[1,0],[-6,0],[-11,0]]),J.pts([[-1-s,21],[-9-s,25],[-16-s,17]]),C,{folds:2,trim:D,trimW:2,...(SKIRT[0]?{base:SKIRT[0]}:{})});return;}
     for(let d of [-1,1])drape(L,J.pts([[0,0],[6*d,0],[10*d,0]]),
       J.pts([[-s,15],[9*d-s,22+i%4],[15*d-s,13]]),C,{folds:2,trim:D,trimW:2,...(nu&&SKIRT[i]?{base:SKIRT[i]}:{})});
   },
   over(L,{T,g,p}){
     const J=joint(T(g.mdl),90-p.lean);
     for(let a=0;a<3;a++)plate(L,J,[[0,a*3-3],[11,a*3-7],[9,a*3-3],[4,a*3]],a===0&&!bo?.bare?D:M);
     if(!nu)chain(L,T(g.shN),T(g.at(13*K,8)),D,{sag:6});
   },
   front(L,{T,g,p}){
     const J=joint(T(g.shN),90-p.lean*.6),big=wide*pad;
     // Layered near shoulder, a different silhouette above each arm harness.
     const large=[0,3,7,10,14].includes(i);
     if(bo?bo.stack:(large||i===5||i===12)&&!(nu&&i)){
       for(let n=2;n>=0;n--){
         const q=J.sub(-1-n,n*3,4*n),r=4*big;
         plate(L,q,[[-r-3,2],[-r,-5],[-3,-8],[4,-6],[r,0],[2,3],[-r,6]],M,bo?.stackBase?{base:bo.stackBase}:{});
         if(!nu||!n)plate(L,q,[[-r-3,2],[-r,4],[r,0],[0,4],[-r,6]],n===1?S:D);
       }
     }
     if(bo?bo.haute:nu&&pad>=1&&[1,3,6,9,10,14].includes(i)){
       // a haute-piece: the upright guard of the neck, gilt along its lip
       plate(L,J,[[-10,-3],[-12,-11],[-8,-15],[-4,-10],[-2,-4]],M);
       plate(L,J,[[-12,-11],[-8,-15],[-5,-11],[-7,-10],[-9,-12],[-11,-9]],D,{bevel:1.2});
     }else if(!nu&&[1,3,6,9,10,14].includes(i)){
       for(let n=0;n<(i===3?1:3);n++){
         const q=J.sub(-5-n*2,-6+n*4);
         plate(L,q,[[-3,3],[-(i===0?16:11)+n,-13+n*4],[2,-2],[4,2]],n%2?M:D);
       }
     }
     if(!nu&&(i===4||i===8||i===13))for(let n=0;n<3;n++)
       plate(L,J,[[-2,n*3],[-18+n*2,-7+4*n],[-9,3+3*n],[-1,4+n*3]],n%2?M:D);
     if(i===5||i===7||i===11||i===14){
       chain(L,J.at(-8,3),J.at(-13+p.wind*.3,19),nu?G:D);
       pommel(L,J.sub(-13+p.wind*.3,20),0,4,D,{gem:bo?.gem??O});
     }
     if(bo?bo.besagew:i===12||i===2){
       plate(L,J,[[-7,-4],[-2,-7],[4,-5],[5,1],[0,9],[-5,5]],D);
       plate(L,J,[[-5,-3],[-1,-5],[3,-4],[3,1],[0,6],[-4,3]],M);
       if(!nu)blade(L,J.sub(-1,-4,-90),0,9,1.7,D);
     }else if(!nu)pommel(L,J,-3,3.6,D,{gem:i%2?O:F});
     if(i===0)return;
     const knee=joint(T(g.legN.knee),90);
     plate(L,knee,[[-4,-4],[3,-5],[8,0],[0,6],[-4,3]],M);
     const shin=joint(T(g.legN.knee),Math.atan2(g.legN.ankle[0]-g.legN.knee[0],g.legN.ankle[1]-g.legN.knee[1])*180/Math.PI);
     for(const a of [5,9])plate(L,shin,[[a-2,-3],[a,1],[a-2,4],[a+1,4],[a+2,1],[a,-3]],a===5?D:M);
     plate(L,knee,[[-4,-3],[3,-5],[8,0],[3,-2]],D);
   }
 });
 return {rig,H,length,stand,twin};
}
