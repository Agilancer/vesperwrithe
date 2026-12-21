// Knellwarden, Iron Garrison. A split bell for a visor and two crescent
// cutting edges. The hands share one haft axis throughout the swing.
// A passing bell hangs under the axe head on a short chain: it swings on a
// pendulum driven by the haft's real path through each clip (`toll` below).
import { plateRig, collapse, scaled, scaleNow, fanOf, snapU, FG, HERO, f, add, perp, clamp, ribbon, local, L2 } from './_plate.mjs';
import { inPoly } from './_garrison.mjs';
import { forgeHelm, profile } from './_helmforge.mjs';
import { armiger, CHAINS } from './_armiger.mjs';
import { INK, BOSSES_3, PHOBOS } from '../palette.mjs';

const M = FG.black, S = FG.steel, B = FG.copper, G = FG.brass, Hr = BOSSES_3.horn;
const V = FG.witch, H = FG.hide, E = FG.ember, L = FG.linen;
// The bell helm: cast like the bell it is named for, a crown loop on top, the shoulder, the waist with its sight, and the
// lip flaring out to the sound-bow in a gilt band; the bell is split down the front, the oath burning in the split.
const helm = forgeHelm({ w: 24, rows: 22, at: [11, 21], shear: .17,
  pal: { k: INK, b: B[3], g: B[5], A: G[6], d: B[2], r: E[5], R: G[6], s: M[2], t: M[3], u: M[5], o: B[1] },
  edge: profile([[3,9,14.5],[4,7.5,16],[5,6.8,16.8],[7,6.3,17.3],[10,5.8,17.8],[12,5,18.6],[13,4.2,19.4],[14,3,20.6],[15,1.8,21.8],[16,.8,22.8],[17,.6,23],[18,5,17.5],[20,6,16],[21,7.5,14.5]]),
  bulge: (y) => y < 6 ? (6 - y) / 3.5 : y > 12 && y < 17 ? -(y - 12) / 6 : y >= 18 ? -.5 : 0,
  feat(x, y, q) {
    const cx = x + .5;
    // the crown loop: a copper arch standing on the crown, open in the middle
    if (y < 4) { const d = Math.hypot((cx - 11.8) / 1.25, y + .5 - 3.6); if (d < 3.4 && d > 1.4 && y + .5 < 3.8) return cx > 11.8 ? (d > 2.6 ? 'A' : 'g') : (d > 2.6 ? 'g' : 'b'); }
    if (q.out) return null;
    // the shoulder of the bell: a lit band
    if (y === 6) return cx > 13 ? 'A' : cx > 9 ? 'g' : 'b';
    // the sight across the waist, the oath burning in it
    if (y === 9 && cx > 9.5) return 'k';
    if (y === 10 && cx > 9.5) return cx < 11 ? 'k' : cx < 15 ? 'r' : cx < 17 ? 'R' : 'k';
    // the sound-bow: a lit band over a shadow line at the lip
    if (y === 16) return cx > 12 ? 'A' : cx > 6 ? 'g' : 'b';
    if (y === 17) return 'o';
    // under the lip, the steel bevor in two lames
    if (y >= 18) return y === 19 ? 's' : cx > 12 ? 'u' : 't';
    return null;
  } });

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
// where the bell hangs: from the hook the beard curls into, 23 along the haft and 9 out on the blade's side
const PIVOT = 23, HOOK = 9;
const pivotAt = (hand, u) => add(add(hand, u, PIVOT), perp(u), HOOK);
// The axe: a single broad bit of bell-metal, its toe high, its edge a long curve, its beard running down the haft and
// curling back into a hook that the passing bell hangs from; a copper socket with the ember set in it, a back spike,
// a copper finial on the haft's end.
const BIT = [[38,3],[48,3],[54,7],[60,12],[64,18],[63,23],[58,27],[50,29],[41,29],[33,27],[27,24],[22,20],[19,15],[20,11],[23,8],[26,10],[25,14],[28,18],[33,20],[38,19],[40,12]];
// its cutting edge, toe to heel, and the rest of its outline (the back of the bit, the hook's inner curve)
const EDGE = [[64,18],[63,23],[58,27],[50,29],[41,29],[33,27],[27,24],[22,20],[19,15]];
const BACK = [[64,18],[60,12],[54,7],[48,3],[38,3],[40,12],[38,19],[33,20],[28,18],[25,14],[26,10],[23,8],[20,11],[19,15]];
const near = (x, y, line) => { let m = 1e9; for (let i = 0; i + 1 < line.length; i++) { const [ax, ay] = line[i], [bx, by] = line[i + 1], dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); m = Math.min(m, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return m; };
// The bit is ground, not flat: every pixel of it is toned by how far it lies from the edge and from the back, so the
// bands follow the curve at whatever angle the axe is drawn: the edge itself, the broad polished bevel behind it, the
// dark line where the grinding stops, the cheek with one hard sheen across it, the shade under the thick back.
function bit(layer, hand, u, v, p, up) {
  const k = p.lying ? .28 : 1, c0 = add(add(hand, u, 44), v, 15 * k);   // (fallen, it lies flat on its cheek: its depth closes up)
  local(layer, add(add(hand, u, 41), v, 16 * k), u, [v[0] / k, v[1] / k], 30, (a0, b0, X, Y) => {
    const a = a0 + 41, b = b0 + 16; if (!inPoly(a, b, BIT)) return 0;
    const de = near(a, b, EDGE), dk = near(a, b, BACK);
    if (dk < 1.3 && de > 2) return M[2];
    if (de < 1.2) return S[up ? 6 : 5];
    if (de < 4.4) return S[up ? 5 : 4];
    if (de < 5.4) return S[2];
    if (dk < 3.4) return S[up ? 3 : 2];
    const s = (X + .5 - c0[0]) * L2[0] + (Y + .5 - c0[1]) * L2[1];
    return S[(s > -1.5 && s < 2 ? 4 : 3) + (up ? 1 : 0)];
  });
}
function axe(layer, hand, u, p) {
  // (p.slide: the haft let run down through his fists, as when he drives its butt into the floor)
  if (p.slide) hand = add(hand, u, -p.slide);
  const v = perp(u), { fill,line } = pen(layer, hand, u, v);
  fill(M[1], [-22,0], [-18,-3], [50,-2], [53,0], [50,2], [-18,3]);
  line(B[4],-18,-1,48,-1);
  line(H[2],-18,0,48,0);
  for (let i=-13; i<28; i+=4) line(H[4],i,-1,i+2,1);
  for (const x of [-17,-9,22,27]) { line(B[3],x,-2,x,2); line(G[5],x+1,-2,x+1,0); }
  fill(G[4],[-24,0],[-19,-3],[-16,0],[-19,3]);
  line(G[6],-23,0,-19,-2);
  // The fallen axe rolls flat on its cheek. Compress the blade in depth only.
  const bl = pen(layer, hand, u, p.lying ? v.map(n => n*.28) : v), up = v[1] < .12;
  bit(layer, hand, u, v, p, up);
  // the back spike and the socket's cheek with the ember
  fill(S[3],[40,-3],[47,-3],[44,-11]); line(S[5],41,-4,44,-10);
  fill(B[3],[36,-4],[48,-4],[48,5],[36,5]); fill(B[5],[37,-3],[47,-3],[47,0],[37,0]); line(G[6],38,-3,46,-3); line(B[1],36,5,48,5);
  fill(M[1],[40,-2],[44,-2],[44,3],[40,3]); fill(p.flareEdge ? G[6] : E[5],[41,-1],[43,-1],[43,2],[41,2]);
  fill(B[3],[52,-3],[56,-2],[57,0],[56,2],[52,3]); line(B[5],53,-2,56,-1); line(G[6],54,-2,55,-2);
  if (p.lying) bell(layer, add(add(hand,u,PIVOT),v,v[1] < 0 ? 3 : -3), snapU([-u[0],-u[1]]));
  else bell(layer, pivotAt(hand,u), p.knell || [0,1]);
  if (p.flareEdge) {
    const [x,y] = bl.at ? bl.at(58,22) : add(add(hand,u,58),v,22);
    // the tell: a white star on the steel of the edge (copper and ember are the socket's, not the edge's)
    layer.line(x-7,y,x+7,y,S[6]);
    layer.line(x,y-8,x,y+8,S[6]);
    layer.line(x-2,y,x+2,y,L[4]); layer.line(x,y-2,x,y+2,L[4]);
  }
}

// A ram's horn from the side of the bell: thick at its root, sweeping back, curling down round the ear and forward
// again to a point; ridged across every few pixels, a step darker, and lit along its upper front.
// o: where the curl centres; d: 1 the near horn, -1 the far one.
function horns(layer, o, d = 1, dim = 0) {
  // from the temple it sweeps back over the ear, down behind it and forward under it, thinning to its point
  const pts = [], ws = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12, a = -Math.PI / 2 + .35 - t * 1.75 * Math.PI, r = 7.5 - t * 5; pts.push([o[0] + Math.cos(a) * r * d, o[1] + Math.sin(a) * r]); ws.push(5.4 - t * 3.8); }
  const tone = (v, along) => { const k = (v > .45 ? 4 : v > -.1 ? 3 : v > -.6 ? 2 : 1) - dim - (along % 3.4 < 1 ? 1 : 0); return Hr[Math.max(0, k)]; };
  ribbon(layer, pts, ws, tone, { flat: true });
}

export const rig = plateRig({selout:"ramp",hardSmear:true,fine:true,
  k:1.46, wide:1.75, chest:1.25, armW:1.32, pauldron:1.34, shN:-3.4, shF:3.6,
  neck:2, helm, trim:B, pauldronTrim:B, M:S, mail:M, wlen:61, weapon:axe,
  stand:{ hip:[0,42], lean:6, fn:[12,0,0], ff:[-12,0,0], anT:[9,45], w:122, both:14 },
  springs:{ sway:['neck',.055,.25,.34,.27] },
  // (the violet cloak and the tabard are the armiger's, simulated: tools/art/foes/_drape.mjs)
  // The copper bell embroidered on the tabard, the ember for its clapper. The tabard is laid just before this hook: the
  // bell is painted along the same simulated chain, so it rides the cloth as it swings.
  over(layer,{ T,g,p,R }) {
    const offs = p.sim && p.sim.tabard; if (!offs || Math.abs(p.lean || 0) > 60) return;
    const A = CHAINS.tabard.anchor(g,R), P2 = offs.map(o => T([A[0]+o[0],A[1]+o[1]]));
    let tot = 0, acc = 0; for (let i = 1; i < P2.length; i++) tot += Math.hypot(P2[i][0]-P2[i-1][0],P2[i][1]-P2[i-1][1]);
    scaled(1, () => { for (let i = 0; i+1 < P2.length; i++) {
      const a = P2[i], b = P2[i+1], l = Math.hypot(b[0]-a[0],b[1]-a[1]) || 1, u = [(b[0]-a[0])/l,(b[1]-a[1])/l], n0 = perp(u), fr = n0[0] >= 0 ? n0 : [-n0[0],-n0[1]], a0 = acc; acc += l;
      local(layer,a,u,fr,l+2,(t,s0) => {
        if (t < -.5 || t > l+.5) return 0; const d = a0 + clamp(t,0,l) - tot*.26, s = s0 + .4;
        if (d < 0 || d > 12.5) return 0;
        const hw = d < 1.6 ? 1.1 : d < 7.5 ? 1.6 + (d-1.6)*.42 : d < 9.6 ? 4.6 : d > 10.4 && d < 12.5 ? 1 : 0;
        if (Math.abs(s) >= hw) return 0;
        if (d > 10.4) return E[5];
        return d > 8.4 ? B[s > 0 ? 5 : 4] : B[s > hw-1.3 ? 5 : s < 1-hw ? 2 : 3];
      });
    } });
  },
  looseCrest(layer,{ at }) { horns(layer,[at[0]+5,at[1]+13],1,1); },
  // laid on after the outline pass, so its thin rings keep their own tones (the rig lays it at the size of the
  // pixels: it is given the man's scale here)
  glow(layer,{ T,g,p,R }) {
    if (p.shock) scaled(R.Z, () => {
      // The knell's blow on the flags: a flat flash where the butt went in, and the shock standing up off the floor
      // either side of his feet in two hard crests, chips of the flags thrown over them; on the frame after, the crests
      // further out and lower, the flash spread thin along the floor.
      const z = scaleNow(), fl = T([0, 0])[1], bx = Math.round(T(add(g.armN.hand, g.wu, -38 - (p.slide || 0)))[0]);
      const k = p.shock === 1 ? 0 : 1, o = [16, 28][k] * z, h = Math.round([7, 5][k] * z), w = [18, 16][k] * z;
      for (const d of [-1, 1]) {
        const X = (x) => bx + d * (o + x);
        // each crest leans out, a wave breaking away from him: a long back, a steep face, its lip lit white
        layer.poly([[X(0), fl], [X(w * .5), fl - h + 2], [X(w * .78), fl - h], [X(w * .86), fl - h + 1], [X(w), fl]], k ? S[3] : S[4]);
        layer.poly([[X(w * .25), fl - 1], [X(w * .55), fl - h + 3], [X(w * .76), fl - h + 1], [X(w * .8), fl - 2]], k ? S[4] : S[5]);
        layer.line(X(w * .5), fl - h + 2, X(w * .8), fl - h, k ? S[5] : S[6]);
        for (const [x, y] of k ? [[w * .9, -h - 3]] : [[w * .2, -h - 4], [w * .7, -h - 6]]) { layer.rect(Math.round(X(x)), fl + y, 2, 2, M[3]); layer.px(Math.round(X(x)) + 2 * d, fl + y + 1, M[2]); }
      }
      const r = (v) => Math.round(v * z);
      if (k) { layer.line(bx - r(22), fl - 1, bx + r(22), fl - 1, S[4]); layer.line(bx - r(8), fl - 2, bx + r(8), fl - 2, S[5]); }
      else { layer.line(bx - r(13), fl - 1, bx + r(13), fl - 1, S[5]); layer.line(bx - r(8), fl - 2, bx + r(8), fl - 2, S[6]); layer.line(bx - r(3), fl - 3, bx + r(3), fl - 3, L[4]); }
    });
  },
  front(layer,{ T,g,p,head }) {
    if (p.fallen) {
      // The cloak comes down over the empty harness and pools behind it.
      const z = scaleNow(), fill = (c,...pts) => layer.poly(pts,c), line = (c,x,y,a,b) => layer.line(x,y,a,b,c), W = (q,a=0,b=0) => T([q[0]+a*z,q[1]+b*z]);
      const top = add(add(g.neck,g.f2,-13),g.u2,-4), rump = add(g.hip,g.f1,-12);
      const hem = [g.hip[0]-29*z,-1], sag = [(rump[0]+hem[0])/2+2,Math.min(-3,rump[1]*.45)];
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
    const { fill,line } = pen(layer,T(g.shN));
    if (p.both) {
      // Catch a thin rim of light on the fingers wrapped around the grip.
      for (const arm of [g.armF,g.armN]) {
        const hand = pen(layer,T(arm.hand));
        hand.line(S[5],-2,-2,1,-2);
        hand.line(S[4],-2,-1,-2,1);
      }
    }
    // the ram's horn, curled round the side of the bell over the ear
    if (head) horns(layer,[head.x+5,head.y+13],1);
  },
  // The armiger's harness in his own design: steel edged in copper, pauldrons domed like bells, the passing bell let
  // into the breast in copper with the ember for its clapper, the violet cloak and tabard hung on him with real weight.
  ...armiger({ id:'knellwarden', Z:1.1, M:S, trim:B, cloth:V, chest:1.1, pauld:{ k:'dome', s:1.1 },
    // (u up the spine from the belt at 6.3 to the neck at 18, v forward: tools/art/foes/_armiger.mjs)
    breast:({ u,v }) => {
      const c = 3.4;
      if (u > 14.5 || u < 9.3) return undefined;
      const bw = u > 13.7 ? .75 : u > 11.5 ? .85 + (13.7 - u) * .6 : u > 10.6 ? 2.7 : 0;
      if (bw && Math.abs(v - c) < bw) return B[v > c + .4 ? 5 : u < 11.5 ? 3 : 4];
      if (u > 9.5 && u < 10.6 && Math.abs(v - c) < .7) return E[5];
      return undefined;
    },
    cape:{ ramp:V, len:40, w:18, n:7, hem:B, scallop:.09 }, tabard:{ ramp:V, len:18, w:9, hem:B },
    drop:[] })
});

const { P, stepFoot, solve, tipOf } = rig;
const ZR = rig.Z;   // (he stands taller than his clips were keyed: what is measured off the solved skeleton is grown, or brought back to the clips' numbers, by it)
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
  // (the fists are carried clear of the visor and the near pauldron tucked, so the bell and its sight read under the raised axe)
  const high = P({ hip:[-4,42], lean:-10, ht:-6, anT:[11,75], w:214, both:10, anB:-1, flareEdge:1, pz:.85 });
  const crown = P({ hip:[0,42], lean:4, anT:[14,74], w:166, both:10, anB:-1, bill:6, pz:.92 });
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
  const heap = P({ wn:null, both:undefined, fallen:1, noCloak:1, pz:.8, hip:[0,7], lean:84, an:[-67,18], af:[70,13],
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
    f(5,{ ...plant, slide:16, shock:1 },{ ev:'toll', pt:[33,-1], hit:[4,-44,46,44] }),
    f(4,{ ...plant, slide:16, shock:2, sq:.08, hip:[3,36] }),
    f(10,{ ...plant, slide:12, sq:.06, hip:[3,37] }),
    key(9,{ hip:[1,39], lean:8, anT:[22,42], w:158, both:13 }),
    key(8,{ lean:6, anT:[12,44], w:130 })
  );
  // The lunge: the haft level at his hip, two long strides behind the spike on the axe's crown.
  // The feet carry the whole of it: the front foot steps out while the body is carried 14 px, the back foot is dragged
  // up behind the blow, the stance is held through the recovery, and the back foot comes on into his stand.
  const coil2 = { hip:[-6,38], sq:.05, lean:-8, anT:[-14,44], w:90, both:16 };
  const stab = (d, pose, adv) => { const p = P(pose), t = tipOf(p), [tx, ty] = t.map((v) => v / ZR); return f(d,{ ...p, streak:{ at:t, u:[1,0], len:30 } },{ adv, hit:[12,Math.round(ty)-7,Math.round(tx)-8,38] }); };
  // (the box runs down from the haft to hold the bearded bit that hangs under it)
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
    const at = an.frames.map(fr => { if (fr.p.wn === null) return null; const g = solve(fr.p); return scaled(ZR, () => pivotAt(g.armN.hand,g.wu)); });
    const ROPE = 9 * ZR; let x0 = 0, from = at[0], bob = from && [from[0],from[1]+ROPE], was = bob;
    for (let cycle = an.loop ? 3 : 1; cycle--;) an.frames.forEach((fr,i) => {
      const to = at[i], adv = (fr.adv || 0) * ZR;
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
const tones = new Set([0,INK,...Object.values(FG).flat(),...Object.values(HERO).flat(),...Hr,...PHOBOS.leather]);
export const knellwarden = {
  ...base,
  draw(p,o) {
    const frame = base.draw(p,o), pixels = frame.img.d;
    for (let i=0; i<pixels.length; i++) if (!tones.has(pixels[i])) pixels[i] = INK;
    return frame;
  },
};
