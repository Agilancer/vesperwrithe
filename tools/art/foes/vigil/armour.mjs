// Silhouettes specified in pixels along the bone. Ramps are sampled directly
// from the master table, including the glints that break a dark visor.
import {plateRig, FG, ENV, HERO, GD, LE, add, dir, ribbon, clamp} from '../_plate.mjs';
import {PHOBOS, INK, FOES_BEASTS} from '../../palette.mjs';
import {joint, sculpt, blade, guard, pommel, grip, haft, drape, chain, hole} from '../../bosses/_forge.mjs';
const {steel:S,black:B,burnish:U,brass:G,oath:O,plume:P,teal:T}=FG;
const V=FOES_BEASTS.violet, R=[...PHOBOS.blood,ENV.flame[4]], I=ENV.ice, A=[...T,HERO.coat[5],S[6]], W=[...FG.porcelain,S[6]];
const F=ENV.flame;
// The shared ellipse primitive skips transparent ink. Actually cut through the layer.
export function ring(l,j,x,r,m){
  pommel(l,j,x,r,m);
  const [u,v]=j.at(x);hole(l,u,v,r-Math.min(3.6,r*.41),r-Math.min(3.6,r*.41));
}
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
const profiles=[[0,0],[1,1],[2,2],[3,4],[4,1],[3,2],[1,3],[0,4],[4,3],[2,1],[3,0],[2,4],[0,3],[4,0],[1,2]];
const plate=(L,J,pts,M,opts={})=>sculpt(L,J.pts(pts),M,{spec:true,bevel:2.2,base:.49,dome:.18,core:true,contrast:.52,...opts});
const barb=(L,J,a,b,c,M)=>plate(L,J,[a,b,c],M,{bevel:1.2});
// Weapon pieces in the same local coordinate system as the striking edge.
function forge(i,L,J,l,D,C,p){
  const h=l-13, steel=i===6?I:i===8?G:i===13?W:S, edge=p.lit?F:steel;
  const metal=(points,m=steel)=>plate(L,J,points,m);
  const pole=[2,3,5,6,7,9,10,11,14].includes(i);
  if(pole)haft(L,J,-16,h+4,2.2,B,{bands:[-13,7,h-4,h],bandR:D});
  grip(L,J,-12,4,2.1,LE,{wire:U,pitch:5});pommel(L,J,pole?-17:-13,3.1,D,{kind:i%2?'pear':'disc',gem:C});
  if(!pole)guard(L,J,i===0?9:5,i===0?15:8,D,{curl:i===0?6:-3,w:i===0?4:2.6});
  switch(i){
    case 0: // The Last Office. Bifurcated quillons, square tip with executioner's holes.
      blade(L,J,6,l,6.7,steel,{taper:1.14,tip:5,fuller:true,fullerW:1.6,notch:[[19,-1],[19,1],[24,-1],[24,1]]});
      for(const s of [-1,1]){
        metal([[9,2*s],[11,10*s],[21,16*s],[16,9*s],[26,6*s],[15,5*s]],D);
        metal([[8,s],[23,3*s],[16,s],[12,0]],R);
      }
      for(const d of [0,7,14,21,28])metal([[26+d,0],[28+d,-1.6],[30+d,0],[28+d,1.6]],p.lit?F:R);
      pommel(L,J,13,3.7,GD,{gem:R});ring(L,J,l-8,3.6,B);break;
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
function heraldry(L,J,style,M,D,C,swing){
  const art=(a,m=D)=>plate(L,J,a,m,{bevel:1.5});
  const line=(a,width,ramp)=>ribbon(L,J.pts(a),width,(s)=>ramp[s<-.45?ramp.length-2:s>.45?1:2],{flat:true});
  if(style==='wings'||style==='quill'||style==='veil'||style==='brush'){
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
 const i=k.index,[length,wide,pad,angle,cloak,crest,D,both]=cuts[i],M=metals[i],C=robes[i];
 const [cap,face]=profiles[i],rows=[...domes[cap],...visors[face]],K=(k.h-rows.length-2)/46.5;
 const H=Math.round(K*29.5+1), twin=!both;
 const stand={hip:[0,H],lean:3+i%4,tw:0,curl:0,ht:0,hy:0,w:angle,
  fn:[10,0,0],ff:[-9,0,0],anT:[12,H+10+(i%3)*3],wind:0,
  ...(twin?{afT:[17,H+17],wf:142}:{both})};
 const rig=plateRig({M,k:K,wide,shN:-3,shF:3.1,pauldron:pad,trim:D,pauldronTrim:D,armW:i===0?1.12:1,
   rim:5,helm:{at:[7,rows.length-1],g:rows,pal:{g:D[2],G:D[4],k:INK,...(i?{}:{c:F[2],e:F[3],E:F[4]})}},
   wlen:length,frame:[344,236,158,213],stand,
   weapon(L,h,u,p){forge(i,L,joint(h,Math.atan2(u[0],u[1])*180/Math.PI,0),length,D,C,p)},
   crest(L,{head,p}){heraldry(L,joint([head.x+7,head.y+1],90),crest,M,D,C,p.wind)},
   back(L,{T,g,p}){
     const a=T(g.at(14*K,-4)),s=p.wind||0,t=Math.min(cloak,Math.max(6,-g.neck[1]-6)),J=joint(a,90);
     const trail=clamp(s*1.4+Math.abs(p.lean)*.4,-7,20);
     drape(L,J.pts([[-6,0],[-4,-1],[0,-2],[4,0]]),
       J.pts([[-cloak*.62-trail,t*.83-s*.4],[-cloak*.52-trail,t-2],[-16-trail*.7,t-6+i%5],[-6-trail*.4,t-10]]),
       C,{folds:i%2?3:4,trim:i%3===0?D:null,phase:s*.04});
     if(i===2||i===5||i===14){
       const pole=J.sub(-10,9,111);
       haft(L,pole,-15,39,1.6,U,{bands:[32,37],bandR:D});
       blade(L,pole,37,47,3,D);
       drape(L,[pole.at(33),pole.at(25),pole.at(18)],J.pts([[-54-trail,-38+s],[-40-trail,-24+s],[-53-trail,-14+s]]),C,{folds:2,trim:D});
     }
   },
   skirt(L,{T,g,p}){
     const J=joint(T(g.hip),90),s=p.wind*.6;
     for(let d of [-1,1])drape(L,J.pts([[0,0],[6*d,0],[10*d,0]]),
       J.pts([[-s,15],[9*d-s,22+i%4],[15*d-s,13]]),C,{folds:2,trim:D,trimW:2});
   },
   over(L,{T,g,p}){
     const J=joint(T(g.mdl),90-p.lean);
     for(let a=0;a<3;a++)plate(L,J,[[0,a*3-3],[11,a*3-7],[9,a*3-3],[4,a*3]],a===0?D:M);
     chain(L,T(g.shN),T(g.at(13*K,8)),D,{sag:6});
   },
   front(L,{T,g,p}){
     const J=joint(T(g.shN),90-p.lean*.6),big=wide*pad;
     // Layered near shoulder, a different silhouette above each arm harness.
     const large=[0,3,7,10,14].includes(i);
     if(large||i===5||i===12){
       for(let n=2;n>=0;n--){
         const q=J.sub(-1-n,n*3,4*n),r=4*big;
         plate(L,q,[[-r-3,2],[-r,-5],[-3,-8],[4,-6],[r,0],[2,3],[-r,6]],M);
         plate(L,q,[[-r-3,2],[-r,4],[r,0],[0,4],[-r,6]],n===1?S:D);
       }
     }
     if([0,1,3,6,9,10,14].includes(i)){
       for(let n=0;n<(i===3?1:3);n++){
         const q=J.sub(-5-n*2,-6+n*4);
         plate(L,q,[[-3,3],[-(i===0?16:11)+n,-13+n*4],[2,-2],[4,2]],n%2?M:D);
       }
     }
     if(i===4||i===8||i===13)for(let n=0;n<3;n++)
       plate(L,J,[[-2,n*3],[-18+n*2,-7+4*n],[-9,3+3*n],[-1,4+n*3]],n%2?M:D);
     if(i===5||i===7||i===11||i===14){
       chain(L,J.at(-8,3),J.at(-13+p.wind*.3,19),D);
       pommel(L,J.sub(-13+p.wind*.3,20),0,4,D,{gem:O});
     }
     if(i===0||i===12||i===2){
       plate(L,J,[[-7,-4],[-2,-7],[4,-5],[5,1],[0,9],[-5,5]],D);
       plate(L,J,[[-5,-3],[-1,-5],[3,-4],[3,1],[0,6],[-4,3]],M);
       blade(L,J.sub(-1,-4,-90),0,9,1.7,D);
     }else pommel(L,J,-3,3.6,D,{gem:i%2?O:F});
     const knee=joint(T(g.legN.knee),90);
     plate(L,knee,[[-4,-4],[3,-5],[8,0],[0,6],[-4,3]],M);
     const shin=joint(T(g.legN.knee),Math.atan2(g.legN.ankle[0]-g.legN.knee[0],g.legN.ankle[1]-g.legN.knee[1])*180/Math.PI);
     for(const a of [5,9])plate(L,shin,[[a-2,-3],[a,1],[a-2,4],[a+1,4],[a+2,1],[a,-3]],a===5?D:M);
     plate(L,knee,[[-4,-3],[3,-5],[8,0],[3,-2]],D);
   }
 });
 return {rig,H,length,stand,twin};
}
