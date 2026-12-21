// Twin Regent. Both hands are solved separately. The sun sword is nearest
// the camera, the moon sword thrusts over the far shoulder.
import { Atlas } from '../px.mjs';
import { INK } from '../palette.mjs';
import { bakeFamily, keepTones, frames } from './_garrison.mjs';
import { ENV } from '../palette.mjs';
import { plateRig, collapse, FG, HERO, f, add, sub, len, unit, perp, dir, snapU, clamp, fanOf, on, bayer } from './_plate.mjs';

const M = FG.black, S = FG.steel, G = FG.brass, W = FG.wine, I = FG.linen;
const F = FG.frost, E = FG.ember, O = FG.oath;
// the harness a step up the black ramp (a glint of steel at its crown), so the plate holds its shape against a dark wall
const PLATE = [M[1], ...M.slice(2), S[6]];
const helm = { at:[14,27], shear:.15, pal:{ k:INK, b:G[2], g:G[4], G:G[5], A:G[6], w:W[3] }, g:[
  '.............A...............',
  '...G.........AG.........G....',
  '...AG.......GAg........GA....',
  '...GAg......GAg.......GAg....',
  '....GAg....gGAg......GAg.....',
  '....gGAgg45GGAgg44..gAG......',
  '.....gGAG56GgGg5433gAGg......',
  '....345gGAGGwwGgggGAGg32.....',
  '...34543gGGgwwgGAGGgg4332....',
  '...354333bgGGGggg345655432...',
  '..24543332bGAgb233454333321..',
  '..2345gGAGAGAGAGAGAGGGGGGGgg.',
  '..134gGgggbGAgbbbbbbbbbbbbbb.',
  '...22g32kkbGAgkkkkkkkkkkkkk..',
  '...12g32kkbGGgkceeeeEEEeek...',
  '...12G43bbgGggbkkkccceekk....',
  '....1G5443gGgg34556655432....',
  '....12G443gGgb3434543432.....',
  '.....1gG43gGgb2323432321.....',
  '......1gG3gGgb232343232......',
  '.......1gGgGgb23234323.......',
  '........12GGgb3434543........',
  '.........12Ggg334543.........',
  '..........1gGgg3343..........',
  '...........1gGgg33...........',
  '............12gg3............',
  '.............122.............',
] };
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

const reach = 68;
function sword(layer,hand,u,p) {
  const moon = p.far, edge = moon ? F : S, trim = moon ? S : G;
  const gem = moon ? O : E, v = perp(u);
  const { fill,line,at } = pen(layer,hand,u,v);
  fill(M[1],[-15,0],[-10,-3],[9,-2],[9,2],[-10,3]);
  line(trim[4],-11,-1,8,-1);
  for (let i=-8;i<6;i+=4) line(trim[3],i,-2,i+2,1);
  fill(trim[5],[-15,0],[-11,-4],[-7,0],[-11,4]);
  line(gem[3],-12,0,-10,0);
  // Split quillons curl away from the blade. The facets trade light when
  // the rear blade turns through the vertical.
  for (const d of [-1,1]) {
    const lit = (v[1]+v[0]*.55)*d < 0;
    const face = (color,...pts) => fill(color,...pts.map(([x,y])=>[x,d*y]));
    face(edge[lit ? edge.length-2 : 2],[6,0],[11,5],[20,4],[51,3],[reach,0]);
    line(edge[lit ? edge.length-1 : edge.length-2],12,5*d,50,3*d);
    line(edge[lit ? edge.length-1 : 3],50,3*d,reach,0);
    face(trim[lit?5:3],[4,0],[7,8],[3,14],[10,11],[13,7],[11,4],[17,0]);
    face(trim[lit?6:4],[5,13],[10,6],[14,4],[10,10]);
    face(trim[lit?4:2],[10,0],[14,4],[25,0]);
  }
  line(M[2],15,0,57,0);
  line(moon ? O[3] : G[5],16,0,36,0);
  fill(trim[6],[3,0],[9,-5],[15,0],[9,5]);
  fill(gem[3],[5,0],[9,-4],[13,0],[9,4]);
  line(moon ? O[4] : G[6],8,-2,10,0);
  // A glint walks up each blade while he waits, the moon's a beat ahead of the sun's.
  if (p.sheen != null && !p.lying) {
    const s = 18 + ((p.sheen + (moon ? 0 : 2)) % 4) * 10;
    line(I[4],s,-2,s+4,2);
    line(moon ? F[5] : G[6],s+2,-2,s+6,2);
  }
  if (!p.lying && (moon ? p.cold : p.hot)) {
    const [x,y] = at(62,0);
    layer.line(x-7,y,x+7,y,moon ? O[3] : G[5]);
    layer.line(x,y-8,x,y+8,I[4]);
    layer.line(x-1,y-1,x+1,y+1,I[4]);
  }
}

// The light a blade leaves: a crescent about the fist that is full against the
// blade and thins to the point's own path at its tail. Hard bands, one dithered
// step at the tail; the sun sword burns gold, the moon sword cold.
const SUN = [G[3],G[4],G[5],G[6],I[4]], MOON = [F[1],F[2],F[3],F[4],F[5]];
function crescent(layer,fan,T,R) {
  const c=T(fan.c), { a0,a1,r0,r1 }=fan, ccw=a1<a0, tau=Math.PI*2;
  for (let y=Math.floor(c[1]-r1-1); y<=Math.ceil(c[1]+r1+1); y++) for (let x=Math.floor(c[0]-r1-1); x<=Math.ceil(c[0]+r1+1); x++) {
    const dx=x+.5-c[0], dy=y+.5-c[1], r=Math.hypot(dx,dy); if (r>r1) continue;
    let an=Math.atan2(dy,dx);
    if (ccw) { while (an>a0) an-=tau; while (an<a0-tau) an+=tau; } else { while (an<a0) an+=tau; while (an>a0+tau) an-=tau; }
    const t=(an-a0)/(a1-a0); if (t<0 || t>1) continue;
    const rin=r1-(r1-r0)*t**1.6; if (r<rin) continue;
    const d=(r-rin)/Math.max(1,r1-rin), edge=r1-r;
    let tone;
    if (edge<1.6) tone = t>.5 ? 4 : t>.22 ? 3 : 2;
    else if (t>.9) tone = d>.25 ? 4 : 3;
    else if (t>.74) tone = 3;
    else if (edge<4.2 && t>.3) tone = 2;
    else if (t>.5) tone = d>.45 ? 2 : 1;
    else if (t>.26) tone = bayer(x,y)<.5 ? 1 : d>.5 ? 1 : 0;
    else tone = bayer(x,y)<t*2.4 ? 0 : -1;
    if (tone>=0) layer.px(x,y,R[tone]);
  }
}

// Curved vane edges are hand-stepped in local space. The tips trail the
// neck and fan out as the torso accelerates into a strike.
function plume(layer,root,lag,lift,depth=1) {
  const { fill,line }=pen(layer,root,[1,0],[0,depth]);
  for (let i=2;i>=0;i--) {
    const x=-46+i*6-Math.round(lift*.5);
    const y=5+i*6+Math.round(lag*(.6+.3*i)-lift*(1-i*.28));
    const h=-11+i*5;
    fill(W[0],[3,2],[-9,h+2],[-18,h],[-28,h+3],[x,y+5],[x+12,y+1],[x+6,y+7],[-14,h+11]);
    fill(W[2],[2,2],[-9,h+3],[-19,h+1],[-27,h+4],[x+2,y+3],[x+15,y-2],[-16,h+8]);
    fill(W[3],[-3,0],[-11,h+2],[-19,h+1],[-26,h+3],[x+6,y],[-22,h+5],[-14,h+4]);
    line(W[4],-24,h+3,-16,h+1);
    line(W[4],-16,h+1,-10,h+2);
    line(W[1],x+8,y+1,x+16,y-4);
  }
}

const rig = plateRig({selout:"ramp",hardSmear:true,
  frame:[360,275,165,222], k:2, wide:2.28, armW:1.28, chest:1.2, pauldron:1.27,
  shN:-4, shF:4, neck:2, helm, sab, M:PLATE, mail:S, trim:G, pauldronTrim:G, smearUnder:true,
  weapon:sword, wlen:reach,
  stand:{ hip:[0,58], lean:5, fn:[16,0,0], ff:[-16,0,0],
    anT:[-12,59], afT:[31,68], w:-61, wf:128 },
  springs:{ tail:['neck',.06,.23,.37,.29] },
  // Gilt on the harness: a strap under each knee and over each ankle, a
  // rondel on the poleyn, a bracelet on each vambrace.
  leg(L,T,g,lg,far) {
    rig.limbs.leg(L,T,g,lg,far);
    const kn=T(lg.knee), an=T(lg.ankle), u=unit(kn,an), v=perp(u), l=len(sub(an,kn));
    const band=(a,c1,c2) => { for(let s=-9;s<=9;s+=.5) { on(L,add(add(kn,u,a),v,s),c1); on(L,add(add(kn,u,a+1),v,s),c2); } };
    band(11,G[far?3:5],G[far?2:3]);
    band(l-5,G[far?3:4],G[far?2:3]);
    const hi=T(lg.root), ax=unit(hi,kn), n0=perp(ax), n=n0[0]>0 ? n0 : [-n0[0],-n0[1]], c=add(kn,n,2);
    for(let y=-2;y<=2;y++) for(let x=-2;x<=2;x++) if(Math.abs(x)+Math.abs(y)<=2)
      on(L,[c[0]+x,c[1]+y],Math.abs(x)+Math.abs(y)===2 ? G[far?3:4] : x+y<0 ? G[far?4:6] : far ? G[3] : W[3]);
  },
  arm(L,T,a,g,far,o) {
    rig.limbs.arm(L,T,a,g,far,o);
    const el=T(a.el), hd=T(a.hand), u=unit(el,hd), v=perp(u), l=len(sub(hd,el));
    for(let s=-6;s<=6;s+=.5) { on(L,add(add(el,u,l*.48),v,s),G[far?4:5]); on(L,add(add(el,u,l*.48+1),v,s),G[far?2:3]); }
  },
  torso({u,v,df}) {
    const seam = u+Math.abs(v)*.65;
    if (u>7 && (Math.abs(seam-18)<.95 || Math.abs(seam-24)<.7)) return G[df<4?5:3];
  },
  back(layer,{T,g,p}) {
    if (p.heap) return;
    const { fill,line } = pen(layer,T(g.neck));
    // (p.lift: how far he is off the flags, so the cloak hangs free in a leap instead of reaching down to them)
    const x = -47 + clamp(p.tail || 0,-7,7) - (p.bill || 0), y = -g.neck[1]-6-(p.lift||0);
    fill(W[0],[-6,-3],[-18,6],[x,y-11],[x+20,y],[-2,y-10],[6,9]);
    // Three separately folded panels with a scalloped, gilt hem.
    for(let i=0;i<3;i++) {
      const a=x+12*i, b=y-[9,2,5][i], root=-11+i*6;
      fill(W[1],[root-6,4],[a-5,b-7],[a+4,b],[a+14,b-12],[root+7,9]);
      fill(W[2],[root-4,9],[a-4,b-9],[a+4,b-3],[root+1,24]);
      fill(W[3],[root-4,8],[a-3,b-11],[a+1,b-15],[root-2,25]);
      line(G[4],a-4,b-9,a+4,b-2);
      line(G[3],a+4,b-2,a+10,b-9);
    }
  },
  skirt(layer,{T,g,p}) {
    if (p.heap) return;
    const { fill,line } = pen(layer,T(g.hip));
    const t = -9 + Math.round(p.tail || 0);
    fill(W[1],[-14,-4],[11,0],[t+11,32],[t,43],[t-10,34]);
    fill(W[3],[-9,0],[5,0],[t,40],[t-7,31]);
    fill(W[2],[-5,1],[1,3],[t,37]);
    line(G[5],-10,3,t-8,32);
    line(G[5],t-8,32,t,40);
    line(G[4],t,40,t+9,31);
    fill(G[5],[t+4,9],[t+8,19],[t+3,30],[t-1,19]);
    line(W[2],t+4,14,t+3,25);
    line(G[5],t-3,18,t+10,18);
  },
  crest(layer,{head,p}) {
    const lag=clamp(p.tail||0,-5,5);
    plume(layer,[head.x+5,head.y+9],lag,(p.bill||0)/2);
  },
  looseCrest(layer,{at,hh,key}) {
    const x=at[0]+hh.at[0], y=at[1]+hh.at[1];
    if (key==='side') plume(layer,[x-6,y-19],-4,3,.62);
    else plume(layer,[x-6,y-18],key==='rest' ? 1 : -5,1,key==='rest' ? .68 : 1);
  },
  over(layer,{T,g,p}) {
    if (p.heap) return;
    const { fill,line }=pen(layer,T(g.neck));
    // Chain of office with alternating links.
    for(let i=-3;i<=4;i++) {
      const x=3+i*3, y=18-Math.round(i*i*.45);
      line(G[i%2 ? 5 : 4],x,y,x+2,y-Math.sign(i));
    }
    fill(G[5],[0,21],[5,15],[10,21],[5,28]);
    fill(W[3],[2,21],[5,17],[8,21],[5,25]);
    line(G[6],4,19,5,18);
  },
  front(layer,{T,g,p}) {
    if (p.moonArc) crescent(layer,p.moonArc,T,MOON);
    if (p.sunArc) crescent(layer,p.sunArc,T,SUN);
    if (p.heap) {
      sword(layer,T([p.slide ?? 35,-8]),[1,0],{far:1,lying:1});
      // The cloak slides off the empty harness and pools behind it.
      const h=Math.round(p.hip[1]*1.6+8), m=Math.round(h*.45), { fill,line }=pen(layer,T([0,0]));
      fill(W[0],[5,-1],[3,-h+3],[-6,-h-1],[-15,-h+4],[-23,-m-1],[-35,-7],[-45,-5],[-50,-1]);
      fill(W[1],[4,-1],[2,-h+4],[-6,-h],[-14,-h+5],[-22,-m],[-34,-6],[-44,-4],[-48,-1]);
      fill(W[2],[-1,-1],[-2,-h+5],[-7,-h+2],[-13,-h+7],[-17,-m+1],[-20,-1]);
      fill(W[3],[-4,-3],[-5,-h+6],[-8,-h+4],[-11,-m-2],[-10,-3]);
      line(W[4],-7,-h+3,-5,-h+6);
      line(W[0],-21,-m,-24,-2);
      line(W[0],-33,-6,-36,-2);
      line(W[2],-26,-m+4,-30,-3);
      line(G[5],-48,-1,-25,-1);
      line(G[4],-24,-1,-12,-1);
      line(G[5],-44,-4,-48,-1);
      return;
    }
    // Ivory wing of the near pauldron and a sunburst boss.
    const { fill,line }=pen(layer,T(g.shN));
    for(let i=0;i<4;i++) {
      const x=-24+i*2,y=-18+i*7;
      fill(M[1],[x,y],[x+12,y+5],[2,i*3],[-5,i*3+5],[x+4,y+9]);
      fill(I[2],[x,y],[x+13,y+6],[-4,i*3+2],[x+5,y+7]);
      fill(I[3],[x,y],[x+12,y+5],[-5,i*3+1],[x+6,y+5]);
      line(I[4],x,y,x+9,y+5);
      line(G[4],x+5,y+8,-6,i*3+4);
    }
    fill(G[3],[-11,1],[-2,-12],[7,1],[-2,15]);
    fill(G[5],[-10,1],[-2,-10],[3,1],[-2,10]);
    fill(M[2],[-7,1],[-2,-7],[4,1],[-2,9]);
    fill(W[3],[-6,1],[-2,-5],[2,1],[-2,7]);
    line(I[4],-4,0,-2,-4);
    for(const arm of [g.armF,g.armN]) {
      const hand=pen(layer,T(arm.hand));
      hand.fill(M[3],[-5,-3],[2,-4],[4,0],[2,4],[-4,3]);
      hand.line(S[5],-4,-3,1,-4);
      hand.line(G[5],-4,-2,-3,2);
      hand.line(S[4],0,-2,1,1);
      hand.line(S[4],2,-2,3,0);
    }
  }
});

const {P,solve,stepFoot} = rig;
const clip = (...frames) => ({loop:false,frames});
const key = (d,p={},o) => f(d,P(p),o);
const moonTip = p => add(solve(p).armF.hand,snapU(dir(p.wf)),reach);
function thrust(d,p) {
  const pose=P(p), [x,y]=moonTip(pose);
  pose.streak={ at:[x-4,y-6],u:[1,0],len:49 };
  return f(d,pose,{ hit:[19,Math.round(y)-6,Math.round(x)-19,13] });
}
function crossing(d,a,b,hit,sweep=1.25,r0=.3) {
  const g=solve(b);
  return f(d,{ ...b,
    sunArc:fanOf(g.armN.hand,rig.tipOf(a),rig.tipOf(b),-1,sweep,r0),
    moonArc:fanOf(g.armF.hand,moonTip(a),moonTip(b),1,sweep,r0),
  },{hit});
}
function clips() {
  const idle={ loop:true, frames:[
    key(14,{ tail:0,sheen:3 }),key(11,{ hy:1,anT:[-12,60],afT:[31,69],tail:2,bill:1,sheen:0 }),
    key(13,{ hy:1,anT:[-11,60],afT:[32,70],w:-59,eye:1,tail:3,bill:2,sheen:1 }),
    key(11,{ anT:[-11,59],afT:[32,69],tail:1,bill:1,sheen:2 })
  ] };
  const foot=i=>stepFoot(i,{adv:6,x0:12,lift:[4,8,4]});
  const walk={loop:true,frames:Array.from({length:8},(_,i)=>{
    const bob=[-2,0,1,0][i%4], roll=[4,3,0,-3,-4,-3,0,3][i];
    return f(8,P({ hip:[0,57+bob], lean:8, fn:foot(i),ff:foot(i+4),
      anT:[-9+roll,60+bob],afT:[32-roll,67+bob],w:-62+roll,wf:122-roll,tw:roll/5
    }),{adv:6});
  })};
  const point=clip(
    key(8,{ hip:[-2,56],lean:1,anT:[-15,60],afT:[26,62],wf:110 }),
    key(8,{ hip:[-6,51],lean:-6,anT:[-21,66],afT:[13,60],wf:93,w:-80 }),
    key(16,{ hip:[-9,49],lean:-11,anT:[-27,67],afT:[4,58],wf:90,w:-86,cold:1,eye:1 }),
    key(3,{ lean:14,hip:[2,51],afT:[34,55],wf:90,anT:[-12,59],w:-75,bill:9 }),
    thrust(5,{ hip:[8,47],lean:33,curl:5,tw:-1,afT:[54,52],wf:90,anT:[2,55],w:-65,bill:21 }),
    thrust(5,{ hip:[7,48],lean:31,tw:-1,afT:[50,52],wf:90,anT:[1,54],w:-58,bill:16 }),
    key(12,{ hip:[4,51],lean:23,afT:[39,54],wf:92,anT:[-6,55],w:-52,bill:8 }),
    key(10,{ lean:12,afT:[34,60],wf:108,anT:[-9,57] }),key(7)
  );
  const guard=P({ hip:[-4,53],lean:0,anT:[-16,58],afT:[29,84],w:-40,wf:149 });
  const wide=P({ hip:[-5,51],lean:-3,anT:[-13,71],afT:[29,85],w:-21,wf:156,hot:1,cold:1,eye:1 });
  const start=P({ hip:[1,50],lean:12,anT:[9,52],afT:[36,82],w:48,wf:126,bill:7 });
  const meet=P({ hip:[5,48],lean:24,tw:1,anT:[29,46],afT:[42,77],w:115,wf:65,bill:16 });
  const end=P({ hip:[5,50],lean:22,tw:1,anT:[30,53],afT:[37,76],w:131,wf:50,bill:11 });
  const cleave=clip(
    f(10,guard),f(18,wide),f(3,start),
    crossing(5,start,meet,[22,-88,82,70]),
    crossing(4,start,end,[26,-96,67,66],.8,.64),f(10,end),
    key(8,{ lean:15,anT:[18,55],afT:[37,70],w:78,wf:95 }),
    key(7,{ lean:9,anT:[5,61],afT:[34,67],w:42,wf:118 }),
    key(7,{ anT:[-8,64],w:-31 })
  );
  const reel=P({ hip:[-7,54],lean:-20,ht:-23,anT:[-24,65],afT:[8,79],w:-85,wf:113,eye:2 });
  const hurt=clip(f(5,reel),key(7,{ hip:[-5,51],lean:-12,anT:[-20,60],afT:[16,57],w:-58,wf:76 }),key(6,{ lean:0,w:-48,wf:101 }));
  const heap=P({ heap:1, wn:null,wf:undefined,hip:[0,10],lean:84,an:[-63,17],af:[70,11],
    fn:[-22,4,-72],ff:[-32,3,-70],floorW:[-5,8,-90] });
  const death=collapse({
    reel,stagger:P({ hip:[0,47],lean:11,anT:[-6,54],afT:[31,54],w:-51,wf:70 }),
    buckle:P({ hip:[0,30],lean:22,anT:[-3,36],afT:[34,38],w:-65,wf:67 }),
    kneel:P({ ...heap,hip:[0,22],lean:36,slide:29,floorW:[1,15,-83],helmOff:{x:12,h:73,k:'air'} }),
    sink:[{ ...heap,hip:[0,17],lean:55,slide:32 },{ ...heap,lean:70,slide:34 }],heap,
    helm:[[-16,44,'air'],[-31,15,'side'],[-49,0,'side'],[-54,6,'rest'],[-57,0,'rest']],
    wisp:[14,20],pts:[[1,-17],[41,-10]]
  });
  // The flurry: both blades raised (sun up behind, moon over the far shoulder, the sheen running on both), then four
  // cuts walking in, sun and moon in turn, the last a thrust of the moon.
  const fl0=P({ hip:[-4,54],lean:-2,anT:[-14,74],w:200,afT:[30,78],wf:150,eye:1 });
  const fl1=P({ hip:[-6,52],sq:.05,lean:-6,anT:[-16,80],w:212,afT:[26,84],wf:160,hot:1,cold:1,eye:1 });
  // (the feet: planted where they stood as the body is carried on, 4, 4 and 3 px, then the front foot steps out under
  // the thrust and the back one comes up after it)
  const c1=P({ hip:[3,52],lean:18,tw:1,anT:[24,56],w:64,afT:[30,78],wf:154,bill:8,fn:[16,0,0],ff:[-16,0,0] });
  const c2=P({ hip:[5,51],lean:22,anT:[10,58],w:96,afT:[44,62],wf:54,bill:12,fn:[12,0,0],ff:[-20,0,0] });
  const c3=P({ hip:[5,52],lean:14,tw:1,anT:[26,72],w:150,afT:[36,64],wf:70,bill:9,fn:[8,0,0],ff:[-24,0,0] });
  const c4=P({ hip:[8,48],lean:30,curl:4,tw:-1,anT:[6,58],w:120,afT:[54,54],wf:90,bill:18,fn:[18,6,20],ff:[-27,0,0] });
  const sunCut=(d,a,b,dirn,hit,adv,echo,ev)=>f(d,{ ...b,echo,sunArc:fanOf(solve(b).armN.hand,rig.tipOf(a),rig.tipOf(b),dirn,1.9,.3) },{ hit,adv,ev });
  const moonCut=(d,a,b,dirn,hit,adv,ev)=>f(d,{ ...b,moonArc:fanOf(solve(b).armF.hand,moonTip(a),moonTip(b),dirn,1.9,.3) },{ hit,adv,ev });
  const t4=moonTip(c4);
  const flurry=clip(
    f(8,fl0),f(14,fl1,{ ev:'tell' }),
    sunCut(4,fl1,c1,1,[20,-118,74,98],4,[150,106]),
    moonCut(4,c1,c2,1,[24,-104,76,84],4,'cut'),
    sunCut(4,c2,c3,-1,[18,-128,64,80],3,[92,122],'cut'),
    f(5,{ ...c4,streak:{ at:[t4[0]-4,t4[1]-6],u:[1,0],len:46 } },{ hit:[19,Math.round(t4[1])-6,Math.round(t4[0])-19,13],adv:5,ev:'cut' }),
    key(12,{ hip:[4,51],lean:20,afT:[40,56],wf:94,anT:[-4,56],w:-40,bill:7,fn:[16,0,0],ff:[-32,0,0] }),
    key(9,{ lean:10,anT:[-9,58],afT:[33,64],wf:112,fn:[16,0,0],ff:[-20,4,12] })
  );
  // The leap: he sinks, springs, both blades go up over the plume, and he comes down with them crossed into the flags;
  // the floor breaks both ways from where they bite.
  const crouch=P({ hip:[-4,44],sq:.12,lean:14,anT:[-18,48],afT:[22,50],w:-80,wf:100,eye:1,hot:1,cold:1,fn:[18,0,0],ff:[-18,0,0] });
  // (in the air the near knee is tucked up and the far leg trails; both blades go up over the plume)
  const apex=P({ hip:[4,84],lean:6,anT:[2,140],afT:[28,142],w:196,wf:178,fn:[16,40,40],ff:[-14,22,-20],tail:-5,lift:22 });
  const fall=P({ hip:[6,68],lean:20,anT:[20,96],afT:[40,98],w:150,wf:140,fn:[18,18,10],ff:[-10,12,-10],tail:4,lift:10 });
  const bite=P({ hip:[6,40],sq:.12,lean:34,curl:6,anT:[34,38],afT:[48,42],w:58,wf:54,bill:18,fn:[20,0,0],ff:[-16,0,0],ht:6 });
  const leap=clip(
    key(8,{ hip:[-3,52],sq:.06,lean:8,anT:[-14,54],afT:[26,58],w:-70,wf:110 }),
    f(14,crouch,{ ev:'tell' }),
    f(4,P({ hip:[2,72],sq:-.05,lean:0,anT:[-4,120],afT:[24,122],w:188,wf:168,fn:[14,26,30],ff:[-10,18,20],tail:-7,lift:10 }),{ adv:20 }),
    f(6,apex,{ adv:24 }),
    f(3,fall,{ adv:20 }),
    f(5,{ ...bite,sunArc:fanOf(solve(bite).armN.hand,rig.tipOf(fall),rig.tipOf(bite),1,1.6,.34),moonArc:fanOf(solve(bite).armF.hand,moonTip(fall),moonTip(bite),1,1.6,.34) },{ hit:[40,-96,78,96],ev:'quake',pt:[88,-1] }),
    f(14,{ ...bite,sq:.09 }),
    key(10,{ hip:[3,50],lean:16,anT:[16,52],afT:[38,60],w:30,wf:80,bill:8 }),
    key(8,{ lean:8,anT:[-6,58],afT:[32,66] })
  );
  return {idle,walk,thrust:point,cleave,flurry,leap,hurt,death};
}

const knight=rig.air(rig.kindOf(clips),{ tuck:.53,sq:.65 });
const tones=new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat()]);
export const twinregent={
  ...knight,
  draw(p,o) {
    const frame=knight.draw(p,o), pixels=frame.img.d;
    for(let i=0;i<pixels.length;i++) if(!tones.has(pixels[i])) pixels[i]=INK;
    return frame;
  },
};
// the floor breaking where the blades bite and running on both ways: a ridge of flags thrown up and falling back
const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
export function bake() {
  return keepTones(bakeFamily('rg',{twinregent},new Atlas(1024),{ shots:{ quake } }));
}
