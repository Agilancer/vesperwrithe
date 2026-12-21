// Knellwarden, Iron Garrison. A split bell for a visor and two crescent
// cutting edges. The hands share one haft axis throughout the swing.
// A passing bell hangs under the axe head on a short chain: it swings on a
// pendulum driven by the haft's real path through each clip (`toll` below).
import { plateRig, collapse, fanOf, snapU, FG, HERO, f, add, perp, clamp } from './_plate.mjs';
import { INK } from '../palette.mjs';

const M = FG.black, S = FG.steel, B = FG.copper, G = FG.brass;
const V = FG.witch, H = FG.hide, E = FG.ember, L = FG.linen;
const helm = { at:[11,20], shear:.17, pal:{ k:INK, b:B[3], g:B[5], A:G[6], r:E[5], R:G[6] }, g:[
  '........ggg............',
  '......45gAb43..........',
  '.....564gAb4332........',
  '....5643ggb33222.......',
  '...45433ggb322332......',
  '...35332ggb33345432....',
  '..23543bggbbgAAgggbb...',
  '..23bggAbgAggbbbb2222..',
  '..12bg32kbgkkkkkkkkkk..',
  '..12bb22kbgrrrRRrrrk...',
  '..12gb33kbg45565543....',
  '...2gb44kbg43323332....',
  '...13g53kbg33k2k2k2....',
  '...123g32bg33k2k2k2....',
  '....123g2bg33k2k2k2....',
  '.....12g3bg23k2k2k2....',
  '......123bgb3k2k2k21...',
  '.......12bg443334432...',
  '........1bggbbbbbbb....',
  '.........12221.........',
] };

function pen(layer, q, axis = [1,0], cross = [0,1]) {
  const at = (x,y) => add(add(q,axis,x),cross,y);
  const fill = (color,...pts) => layer.poly(pts.map(a => at(...a)),color);
  const line = (color,x,y,a,b) => layer.line(...at(x,y),...at(a,b),color);
  return { fill,line,at };
}

// The passing bell, drawn afresh along a clean direction d (crown to mouth).
function bell(layer, at, d) {
  const c = perp(d), s = -c[0]-c[1] >= 0 ? 1 : -1, { fill,line } = pen(layer, at, d, c);
  line(M[1],0,0,3,0);
  line(B[4],1,0,2,0);
  fill(G[3],[3,-1.5],[4,-2.5],[8,-3],[11,-4.5],[12.5,-5.5],[12.5,5.5],[11,4.5],[8,3],[4,2.5],[3,1.5]);
  fill(G[2],[4,-s*1],[8,-s*1.5],[11.5,-s*3],[11.5,-s*5],[8,-s*3],[4,-s*2.5]);
  fill(G[5],[4,s*.5],[8,s*1],[11,s*2.5],[11,s*4.5],[8,s*3],[4,s*2.5]);
  line(G[6],5,s*2,9,s*3);
  line(G[4],11.5,-5,11.5,5);
  line(G[6],11.5,s*2,11.5,s*5);
  line(B[2],12.5,-4,12.5,4);
  line(S[5],13.5,0,14.5,0);
}
const PIVOT = 19, ROPE = 9;

function axe(layer, hand, u, p) {
  const v = perp(u), { fill,line } = pen(layer, hand, u, v);
  fill(M[1], [-22,0], [-18,-3], [46,-2], [49,2], [-18,3]);
  line(B[4],-18,-1,42,-1);
  line(H[2],-18,0,42,0);
  for (let i=-13; i<28; i+=4) line(H[4],i,-1,i+2,1);
  for (const x of [-17,-9,22,27,34]) {
    line(B[3],x,-2,x,2);
    line(G[5],x+1,-2,x+1,0);
  }
  fill(G[4],[-24,0],[-19,-3],[-16,0],[-19,3]);
  line(G[6],-23,0,-19,-2);
  // The fallen axe rolls flat on its cheek. Compress the blades in depth only.
  const blades = pen(layer, hand, u, p.lying ? v.map(n => n*.28) : v);
  for (const d of [-1,1]) {
    const face = (c,...pts) => blades.fill(c,...pts.map(([x,y]) => [x,y*d]));
    const lit = v[1]*d < -.12 || (Math.abs(v[1]) <= .12 && v[0]*d < 0);
    face(M[2],[36,0],[36,8],[32,14],[22,17],[29,21],[39,24],[49,23],[58,19],
      [64,12],[55,14],[49,11],[45,4],[45,0]);
    face(S[lit?5:4],[22,17],[31,19],[43,20],[53,18],[64,12],[58,20],[48,24],[38,25],[29,22]);
    face(S[lit?6:5],[22,17],[32,22],[44,23],[54,20],[64,12],[58,20],[48,24],[38,25],[29,22]);
    face(S[lit?4:3],[36,5],[43,5],[48,13],[56,16],[44,18],[32,17],[37,12]);
    face(M[2],[39,7],[45,14],[52,16],[39,16],[34,17]);
    face(B[4],[36,3],[40,9],[38,14],[32,16],[36,12]);
    face(B[5],[42,4],[45,5],[47,12],[53,15],[46,13]);
    face(p.flareEdge ? G[6] : E[5],[42,10],[45,14],[42,17],[40,14]);
    blades.line(lit ? S[6] : S[4], 38,25*d,48,24*d);
  }
  fill(S[4],[42,-4],[60,0],[42,4]);
  fill(M[3],[43,0],[58,0],[43,4]);
  fill(B[3],[30,0],[40,-7],[50,0],[40,7]);
  line(G[6],31,0,40,-7);
  line(B[5],40,-7,49,0);
  fill(M[1],[34,0],[40,-5],[46,0],[40,5]);
  fill(E[5],[36,0],[40,-4],[44,0],[40,4]);
  line(G[6],38,0,40,-3);
  if (p.lying) bell(layer, add(add(hand,u,PIVOT),v,v[1] < 0 ? 3 : -3), snapU([-u[0],-u[1]]));
  else bell(layer, add(hand,u,PIVOT), p.knell || [0,1]);
  if (p.flareEdge) {
    const [x,y] = add(hand,u,40);
    layer.line(x-7,y,x+7,y,G[6]);
    layer.line(x,y-8,x,y+8,L[4]);
  }
}

function horns({ fill,line }) {
  for (const d of [1,-1]) {
    const x = d > 0 ? 9 : 0;
    fill(B[2],[x,4],[x+d*11,-6],[x+d*16,-21],[x+d*8,-12],[x-d*2,-4]);
    fill(B[4],[x,-1],[x+d*10,-8],[x+d*15,-20],[x+d*6,-10],[x-d*3,-4]);
    fill(G[6],[x+d*10,-11],[x+d*16,-21],[x+d*12,-11]);
    line(G[5],x+d*5,-9,x+d*9,-5);
  }
}

export const rig = plateRig({selout:"ramp",hardSmear:true,
  k:1.46, wide:1.75, chest:1.25, armW:1.32, pauldron:1.34, shN:-3.4, shF:3.6,
  neck:2, helm, trim:B, pauldronTrim:B, M:S, mail:M, wlen:61, weapon:axe,
  stand:{ hip:[0,42], lean:6, fn:[12,0,0], ff:[-12,0,0], anT:[9,45], w:122, both:14 },
  springs:{ sway:['neck',.055,.25,.34,.27] },
  back(layer,{ T,g,p }) {
    if (p.fallen) return;
    const { fill,line } = pen(layer,T(g.neck));
    const x = -36 + clamp(p.sway || 0,-5,5) - (p.bill || 0), y = -g.neck[1]-4;
    fill(V[1],[-8,-1],[-18,12],[x-4,y-5],[x+5,y-10],[x+6,y],[x+19,y-9],[-1,y-5],[6,7]);
    fill(V[3],[-12,3],[-19,19],[x-3,y-7],[x+5,y-13],[-7,17]);
    fill(V[4],[-15,10],[-17,25],[x+1,y-14],[-18,28]);
    fill(V[4],[-7,6],[x+6,y-2],[x+15,y-12],[-2,12]);
    line(B[5],x+7,y-5,x+15,y-14);
    line(V[5],-11,12,x+9,y-18);
  },
  skirt(layer,{ T,g,p }) {
    if (p.fallen) return;
    const { fill,line } = pen(layer,T(g.hip));
    const x = -2 + Math.round(p.sway || 0);
    fill(V[2],[-11,-2],[9,0],[x+9,23],[x,31],[x-9,24]);
    fill(V[4],[-8,0],[1,0],[x,28],[x-6,22]);
    line(B[5],x-8,22,x,29);
    line(B[4],x,29,x+8,22);
    fill(G[5],[x,8],[x+3,15],[x,21],[x-3,15]);
    line(V[2],x,12,x,18);
  },
  crest(layer,{ head }) {
    horns(pen(layer,[head.x+6,head.y+9]));
  },
  looseCrest(layer,{ at,hh,key }) {
    const center = [at[0]+hh.at[0],at[1]+hh.at[1]-11];
    // The horns rotate with the tumbling helm. The lower one skims the floor.
    const u = key === 'side' ? [0,-1] : key === 'air' ? [.89,-.45] : [.8,-.6];
    horns(pen(layer,add(center,u,-5),u,perp(u)));
  },
  front(layer,{ T,g,p,head }) {
    if (p.fallen) {
      // The cloak comes down over the empty harness and pools behind it.
      const { fill,line } = pen(layer,[0,0]), W = (q,a=0,b=0) => T([q[0]+a,q[1]+b]);
      const top = add(add(g.neck,g.f2,-13),g.u2,-4), rump = add(g.hip,g.f1,-12);
      const hem = [g.hip[0]-29,-1], sag = [(rump[0]+hem[0])/2+2,Math.min(-3,rump[1]*.45)];
      fill(V[2],W(top),W(rump),W(sag),W(hem),W([g.hip[0]+5,-1]),W(g.hip,3,3),W(top,-1,7));
      fill(V[3],W(top,-1,2),W(rump,1,2),W(sag,2,1),W(sag,5,5),W(rump,3,7),W(top,-2,6));
      fill(V[4],W(top,-2,1),W(rump,0,1),W(rump,-3,4),W(top,-4,4));
      line(V[5],...W(top,-1,0),...W(rump,0,0));
      line(V[5],...W(rump,-1,1),...W(sag,0,0));
      line(V[1],...W(rump,2,5),...W(hem,12,-1));
      line(V[1],...W(rump,6,6),...W(hem,20,-1));
      line(B[5],...W(hem,0,0),...W(hem,9,0));
      line(B[4],...W(sag,-2,2),...W(hem,1,-1));
      return;
    }
    // Fur mantle, hooked copper lames and iron boss on the near shoulder.
    const { fill,line } = pen(layer,T(g.shN));
    for (let i=0; i<3; i++) {
      const y=i*4;
      fill(M[2],[-16,y-6],[-9,y-6],[5,y],[-4,y+4],[-14,y+1]);
      line(B[4],-16,y-6,-6,y+2);
      line(B[5],-6,y+2,3,y);
    }
    fill(H[2],[-21,-4],[-10,-12],[2,-10],[9,-3],[3,-4],[-3,-1],[-8,-5],[-16,-1],[-14,-5]);
    fill(H[4],[-20,-5],[-10,-12],[0,-10],[-4,-7],[-9,-8],[-14,-4],[-13,-7]);
    line(L[3],-17,-7,-10,-12);
    line(L[2],-9,-12,-2,-11);
    fill(B[3],[-9,1],[-4,-6],[2,1],[-4,8]);
    line(G[6],-9,1,-4,-6);
    line(G[5],-4,-6,1,0);
    line(E[5],-4,-2,-4,3);
    if (p.both) {
      // Catch a thin rim of light on the fingers wrapped around the grip.
      for (const arm of [g.armF,g.armN]) {
        const hand = pen(layer,T(arm.hand));
        hand.line(S[5],-2,-2,1,-2);
        hand.line(S[4],-2,-1,-2,1);
      }
    }
    if (head) {
      const h = pen(layer,[head.x+4,head.y+9]);
      h.fill(B[4],[-4,-4],[3,-4],[4,2],[0,5],[-4,1]);
      h.line(G[6],-4,-4,2,-4);
      h.line(M[2],-2,-2,1,1);
    }
  }
});

const { P, stepFoot, solve, tipOf } = rig;
const clip = (...frames) => ({ loop:false, frames });
const key = (d,p={},o) => f(d,P(p),o);
function swing(d,from,to,dir,hit,extra={}) {
  const smear = fanOf(solve(to).armN.hand,tipOf(from),tipOf(to),dir,1.75,.46);
  return f(d,{ ...to,smear },{ hit,...extra });
}
function clips() {
  const idle = { loop:true, frames:[
    key(14), key(12,{ hy:1, anT:[9,46] }), key(13,{ hy:1, anT:[9,46], w:124 }), key(11,{ ht:3 })
  ] };
  const foot = i => stepFoot(i,{ adv:4,x0:8,lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({length:8},(_,i) => f(7,P({
    hip:[[1,0,0,0,-1,0,0,0][i],[41,42,43,42][i%4]], lean:[11,10,8,8,10,9,7,8][i],
    tw:[.7,.4,0,-.4,-.7,-.4,0,.4][i], ht:[4,1,-2,0][i%4], fn:foot(i), ff:foot(i+4),
    // The cloak and tabard trail the march and swing back on each footfall.
    sway:[-1,-3,-5,-4,-2,-4,-5,-3][i],
    anT:[10+[3,2,0,-2,-3,-2,0,2][i],[43,45,47,45][i%4]], w:[117,119,120,120,119,117,116,116][i]
  }),{ adv:4 })) };

  // Draw the head behind the crown, plant, then let the shoulders lead the edge.
  const high = P({ hip:[-4,42], lean:-10, ht:-6, anT:[4,75], w:214, both:10, anB:-1, flareEdge:1 });
  const crown = P({ hip:[0,42], lean:4, anT:[14,74], w:166, both:10, anB:-1, bill:6 });
  const down = P({ hip:[4,39], lean:19, tw:1, anT:[21,54], w:118, both:11, bill:11 });
  const slam = P({ hip:[6,34], lean:33, curl:6, tw:1, anT:[22,36], w:76, both:12, bill:16, ht:7 });
  const chop = clip(
    key(7,{ hip:[-2,39], lean:1, anT:[2,43], w:119 }),
    key(7,{ lean:-3, anT:[11,60], w:155, both:11 }),
    key(6,{ ...high, w:198, flareEdge:0 }),
    f(17,high), f(3,crown),
    swing(3,crown,down,1,[25,-112,62,61]),
    swing(4,down,slam,1,[26,-65,61,63],{ ev:'thud',pt:[67,-1] }),
    f(14,{ ...slam, bill:3 }),
    key(8,{ hip:[2,37], lean:20, anT:[16,38], both:11, w:86 }),
    key(9,{ lean:12, anT:[9,42], w:108 })
  );
  // A short rising cut from under the guard, then catch the head above the visor.
  const coil = P({ hip:[-4,37], lean:-2, anT:[-12,39], w:75, both:13, flareEdge:1 });
  const low = P({ hip:[1,37], lean:14, tw:1, anT:[6,40], w:96, both:12, bill:10 });
  const rise = P({ hip:[3,41], lean:9, tw:1, anT:[10,56], w:145, both:12, bill:7 });
  const sweep = clip(
    key(6,{ anT:[-4,43], w:100 }), key(6,{ ...coil, w:82, flareEdge:0 }), f(13,coil),
    // The head comes up off the flags: the fan starts where the edge left them.
    swing(4,{ ...low, w:56 },low,-1,[9,-61,61,48]),
    swing(4,low,rise,-1,[13,-110,57,69]),
    key(8,{ lean:-4, anT:[12,63], w:161, both:10 }),
    key(8,{ lean:-3, anT:[9,55], w:145 }), key(7)
  );
  const reel = P({ hip:[-6,39], lean:-24, curl:-6, hx:-3, anT:[-7,52], w:108, ht:-24, bill:-8 });
  const hurt = clip(f(5,reel),key(6,{ hip:[-4,36], lean:-16, ht:-15, anT:[-11,39], w:81 }),key(5,{ lean:-4, anT:[1,43], w:99 }));
  const heap = P({ wn:null, both:undefined, fallen:1, hip:[0,7], lean:84, an:[-67,18], af:[70,13],
    fn:[-18,3,-66], ff:[-29,2,-70], floorW:[24,7,90] });
  const death = collapse({
    reel, stagger:P({ hip:[0,35], lean:6, anT:[1,39], w:91 }),
    buckle:P({ hip:[0,25], lean:21, anT:[6,30], w:85 }),
    kneel:P({ ...heap, hip:[0,16], lean:38, floorW:[18,14,81], helmOff:{x:10,h:52,k:'air'} }),
    sink:[{ ...heap, hip:[0,13], lean:57, floorW:[23,10,89] },{ ...heap, lean:74 }], heap,
    helm:[[-8,32,'air'],[-23,11,'side'],[-34,0,'side'],[-37,4,'rest'],[-39,0,'rest']],
    wisp:[11,15], pts:[[0,-16],[41,-8]]
  });
  // The knell: he stands the axe on its butt, lifts it to the height of his helm and drives it into the flags; the
  // passing bell under the head rings, and the toll goes out along the floor.
  const plant = P({ hip:[3,35], sq:.1, lean:16, curl:4, anT:[31,27], w:160, both:12, ht:6, bill:8 });
  const knell = clip(
    key(7,{ hip:[-1,41], lean:2, anT:[20,50], w:166, both:12 }),
    key(12,{ hip:[-2,45], sq:-.04, lean:-4, anT:[26,68], w:168, both:12, eye:1, flareEdge:1, ht:-4 },{ ev:'tell' }),
    key(3,{ hip:[2,40], lean:10, anT:[29,46], w:163, both:12, bill:4 }),
    f(5,plant,{ ev:'toll', pt:[33,-1], hit:[14,-44,36,44] }),
    f(14,{ ...plant, sq:.06, hip:[3,37] }),
    key(9,{ hip:[1,39], lean:8, anT:[22,42], w:158, both:13 }),
    key(8,{ lean:6, anT:[12,44], w:130 })
  );
  // The lunge: the haft level at his hip, two long strides behind the spike on the axe's crown.
  // The feet carry the whole of it: the front foot steps out while the body is carried 14 px, the back foot is dragged
  // up behind the blow, the stance is held through the recovery, and the back foot comes on into his stand.
  const coil2 = { hip:[-6,38], sq:.05, lean:-8, anT:[-14,44], w:90, both:16 };
  const stab = (d, pose, adv) => { const p = P(pose), t = tipOf(p); return f(d,{ ...p, streak:{ at:t, u:[1,0], len:30 } },{ adv, hit:[12,Math.round(t[1])-7,Math.round(t[0])-8,14] }); };
  const lunge = clip(
    key(7,{ hip:[-3,40], lean:-4, anT:[-6,44], w:92, both:16 }),
    key(11,{ ...coil2, eye:1, flareEdge:1 },{ ev:'tell' }),
    f(3,P({ hip:[2,38], lean:12, anT:[10,45], w:90, both:16, fn:[16,2,10], ff:[-12,0,0] }),{ adv:14 }),
    stab(5,{ hip:[8,37], lean:26, tw:1, anT:[36,46], w:90, both:16, fn:[22,0,0], ff:[-16,3,16], bill:12, eye:1 },0),
    stab(6,{ hip:[7,37], lean:24, tw:1, anT:[33,46], w:90, both:16, fn:[22,0,0], ff:[-10,0,0], bill:9 },0),
    f(12,P({ hip:[4,39], lean:14, anT:[16,44], w:100, fn:[22,0,0], ff:[-10,0,0], bill:4 }),{ adv:10 }),
    key(8,{ lean:7, anT:[9,45], w:118, fn:[12,0,0], ff:[-16,3,12] })
  );
  return toll({ idle,walk,chop,sweep,knell,lunge,hurt,death });
}
// Hang the bell: a bob on a short chain under the haft, carried tick by tick
// along the path the haft really takes (root motion included), so it lags a
// swing, flies out on the turn and settles after. Each frame keeps the clean
// direction nearest the bob's at its middle tick.
function toll(A) {
  for (const an of Object.values(A)) {
    const at = an.frames.map(fr => { if (fr.p.wn === null) return null; const g = solve(fr.p); return add(g.armN.hand,g.wu,PIVOT); });
    let x0 = 0, from = at[0], bob = from && [from[0],from[1]+ROPE], was = bob;
    for (let cycle = an.loop ? 3 : 1; cycle--;) an.frames.forEach((fr,i) => {
      const to = at[i], adv = fr.adv || 0;
      if (!to || !from) { x0 += adv; return; }
      const mid = fr.dur >> 1; let dirn = [0,1];
      for (let t = 0; t < fr.dur; t++) {
        const k = Math.min(1,(t+1)/3), x = x0 + adv*t/fr.dur;
        const pv = [from[0]+(to[0]-from[0])*k+x, from[1]+(to[1]-from[1])*k];
        const next = [bob[0]+(bob[0]-was[0])*.9, bob[1]+(bob[1]-was[1])*.9+.55];
        const d = [next[0]-pv[0],next[1]-pv[1]], l = Math.hypot(d[0],d[1]) || 1;
        was = bob; bob = [pv[0]+d[0]/l*ROPE, pv[1]+d[1]/l*ROPE];
        if (t === mid) dirn = snapU([d[0]/l,d[1]/l]);
      }
      // The eased pivot ends at `to` plus this frame's travel; carry on from there.
      x0 += adv; from = [to[0],to[1]];
      if (!cycle) fr.p = { ...fr.p, knell:dirn };
    });
  }
  return A;
}

const base = rig.air(rig.kindOf(clips),{ tuck:.52, sq:.72 });
const tones = new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat()]);
export const knellwarden = {
  ...base,
  draw(p,o) {
    const frame = base.draw(p,o), pixels = frame.img.d;
    for (let i=0; i<pixels.length; i++) if (!tones.has(pixels[i])) pixels[i] = INK;
    return frame;
  },
};
