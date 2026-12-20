import {bench} from './_relics.mjs';
// The Burnt Chandler, boss of the Cinder Quarter (src/bosses/cinder.js): the chandler who would not leave his shop
// when the quarter burned, and came out of the fire grown into his own tallow. A hunched giant of melted wax over a
// charred frame, candles burning in his head and shoulders, wielding the great iron dipping-ladle of the chandlery.
// The charred frame is the body (body anims); the tallow over it is its own layer (wax_<anim>) so that when it melts
// off at half his life only the black frame with its ember cracks goes on. His candle flames are drawn by the game
// (flare frames at the head anchor) so they can flare. Also: tallow globs, burning pools, embers, the chandlery's
// vats, racks of hung candles and shelves.
import { C, clamp, lerp, Img, frame, finish, pillowPoly, pillowShapes, seg, rib, orb, glow, clusters,
  ikp, dir, add, unit, perp, rot, keyed, Pack, layered, HERO, ZOMBIE, ENV, PAL } from './_phobos.mjs';

const WAX = PAL.ARMS.ivory, CHAR = PAL.ARMS.ebony, IRON = ENV.iron, FL = ENV.flame, WOOD = ENV.wood, BRICK = ENV.hall, INK0 = C('#140d1f');
const EMB = [FL[0], FL[1], FL[2], FL[3]];
const W = 540, H = 411, OX = 204, OY = 399;
const L_TH = 66, L_SH = 62, A_UP = 52, A_FO = 48, POLE = 196;

// ---------------------------------------------------------------- the body
// hip, lean (deg forward), la: the ladle's angle (deg, 0 = straight out in front, 90 = down, -90 = up), lb: where the
// near hand grips it, fN / fF feet, head (tilt), jaw, melt (0..1: the tallow sliding off), glow (the bowl's heat)
const BASE = { hip: [0, -108], lean: 14, la: 18, lb: [40, -80], fN: [-20, 0], fF: [24, 0], liftN: 0, liftF: 0, head: 0, jaw: 0, melt: 0, glow: 0 };
const P = (o) => ({ ...BASE, ...o });
function skel(p) {
  const hip = [p.hip[0], p.hip[1] - 16], up = dir(180 - p.lean), fwd = [-up[1], up[0]];
  const neck = add(hip, up, 90), head = add(add(neck, up, 20), fwd, 20);
  const shN = add(add(neck, fwd, -26), up, -12), shF = add(add(neck, fwd, 26), up, -10);
  // The old resting angle buried the entire bowl below the floor.
  // Settle onto the lip, then raise it on the back swing.
  let g0 = [p.lb[0] + 6, p.lb[1] - 14];
  const limit=Math.asin(Math.min(1,Math.max(0,(-g0[1]-29)/194)))*180/Math.PI;
  const pitch=p.contactPitch ?? (p.la>90?Math.max(180-limit,p.la):Math.min(limit,p.la));
  const u = dir(90 - pitch);
  // Project the entire grip into the intersection of the two reach
  // circles. Moving only one hand here would stretch the iron shaft.
  for(let i=0;i<8;i++){
    g0=ikp(shN,g0,A_UP-1,A_FO).end;
    const far=ikp(shF,add(g0,u,34),A_UP-1,A_FO).end;
    g0=add(far,u,-34);
  }
  const g1=add(g0,u,34),bowl=add(g0,u,POLE-40),tail=add(g0,u,-40);
  const legN = ikp(add(hip, fwd, -10), [p.fN[0], p.fN[1] - 6 - p.liftN], L_TH, L_SH, -1), legF = ikp(add(hip, fwd, 12), [p.fF[0], p.fF[1] - 6 - p.liftF], L_TH, L_SH, -1);
  const armN = ikp(shN, g0, A_UP, A_FO, 1), armF = ikp(shF, g1, A_UP, A_FO, 1);
  return { hip, up, fwd, neck, head, shN, shF, u, g0, g1, bowl, tail, legN, legF, armN, armF };
}
// the charred frame: black, cracked, the cracks glowing
const cracks = (seed) => (x, y, c) => { const v = Math.sin(x * 0.31 + seed) + Math.sin(y * 0.23 - x * 0.11 + seed * 2); return Math.abs(v) < 0.09 ? FL[2] : Math.abs(v) < 0.2 ? FL[1] : c; };
function limb(L, a, b, c, w0, w1, w2, far) { const bb = far ? -0.18 : 0; seg(L, a, b, w0, w1, CHAR, bb); seg(L, b, c, w1, w2, CHAR, bb - 0.04);
 const t=Math.atan2(c[1]-b[1],c[0]-b[0])-Math.PI/2;
 const k=bench(L,b,t),w=w1*.39,h=Math.hypot(c[0]-b[0],c[1]-b[1]);
 k.line(IRON[3],-w,-2,-w+2,h*.55,-w+3,h-6);
 k.line(FL[2],w-1,3,1,h*.26,4,h*.42,-1,h*.58);
 for(let i of [4,9,h-9]){
  k.line(INK0,-w,i-2,0,i+1,w-1,i);
  k.line(far?IRON[2]:WAX[3],-w,i,0,i+3,w-1,i+2)
 }
 if(w0<34)k.jewel(0,1,4,FL);
 else {
  k.fill(CHAR[1],-15,-5,-6,-12,6,-11,15,-5,11,6,3,14,-7,11,-13,4);
  k.fill(CHAR[3],-14,-5,-6,-11,4,-10,-1,0,-9,6);
  k.line(IRON[3],-14,-4,-6,-10,2,-10);
  k.line(FL[1],-6,-5,-2,-2,2,-5,-1,4,4,10);
  k.line(FL[3],-1,0,1,-3)
 }
 if(w0>=34){
  const foot=bench(L,c);
  foot.fill(INK0,-10,-8,7,-8,10,-2,19,1,21,5,-10,5);
  foot.fill(CHAR[2],-8,-7,4,-7,9,-1,18,2,18,3,-8,3);
  foot.line(FL[2],-5,-4,4,-4,8,0,13,1);
  foot.line(IRON[3],-7,2,-3,0,2,2);
  foot.line(WAX[3],13,1,17,2)
 }
 }
function core(F, Q, s, p) {
  const far = (fn) => F.part((L) => fn(L), {});
  far((L) => limb(L, Q(s.shF), Q(s.armF.mid), Q(s.armF.end), 26, 21, 18, true));
  far((L) => limb(L, Q(add(s.hip, s.fwd, 12)), Q(s.legF.mid), Q(s.legF.end), 34, 25, 19, true));
  F.part((L) => limb(L, Q(add(s.hip, s.fwd, -10)), Q(s.legN.mid), Q(s.legN.end), 36, 27, 20, false), { sep: INK0 });
  // the trunk: a barrel of ribs, hunched
  F.part((L) => {
    const at = (b, a, c) => Q(add(add(b, s.fwd, a), s.up, c));
    pillowPoly(L, [at(s.neck, -36, 6), at(s.neck, 32, 2), at(s.hip, 38, 40), at(s.hip, 26, -6), at(s.hip, -28, -6), at(s.hip, -40, 40)], CHAR, { r: 16, bias: 0.08, fn: cracks(3) });
    for (let k = 0; k < 4; k++) { const a = at(s.hip, 30, 60 - k * 12), b = at(s.hip, -6, 56 - k * 12); L.line(a[0], a[1], b[0], b[1], CHAR[1]); }
    // the skull: long, black, the jaw hanging, ember eyes
    const h = Q(s.head), t = p.head, hd = (a, b) => { const v = rot([a * 1.25, b * 1.25], t); return [h[0] + v[0], h[1] + v[1]]; };
    pillowPoly(L, [hd(-16, -14), hd(4, -20), hd(16, -10), hd(18, 4), hd(8, 10), hd(-12, 8)], CHAR, { r: 7, bias: 0.12, fn: cracks(7) });
    pillowPoly(L, [hd(-4, 6), hd(16, 6 + p.jaw * 0.3), hd(14, 14 + p.jaw), hd(-2, 12 + p.jaw * 0.5)], CHAR, { r: 3, bias: 0.05 });
    for (const [a, b] of [[8, -4], [-2, -5]]) { const q = hd(a, b); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 1, 4, 3, FL[3]); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 2, 1, FL[4]); }
  }, { sep: INK0 });
  ladle(F, Q, s, p);
  F.part((L) => limb(L, Q(s.shN), Q(s.armN.mid), Q(s.armN.end), 28, 23, 19, false), { sep: INK0 });
  F.part((L) => { for (const g of [s.g0, s.g1]) { const q = Q(g); pillowShapes(L, [[q[0], q[1], 9, 8]], CHAR, { r: 4, bias: 0.1 });
    const fingers=bench(L,q,Math.atan2(s.u[1],s.u[0]));
    for(let j=-2;j<2;j++){
      fingers.line(INK0,j*4,-6,j*4+2,0,j*4,6);
      fingers.line(IRON[3],j*4+1,-5,j*4+3,-1)
    }
  } }, { sep: INK0 });
}
// the ladle: a long iron pole, a deep bowl at its end, the bowl's mouth facing along the pole's side
function ladle(F, Q, s, p) {
  F.part((L) => {
    rib(L, [Q(s.tail), Q(s.bowl)], [8, 8], IRON, 0.05, { flat: true });
    const b = Q(add(s.bowl, s.u, 18)), n = perp(s.u), at = (a, c) => [b[0] + s.u[0] * a + n[0] * c, b[1] + s.u[1] * a + n[1] * c];
    pillowShapes(L, [[...at(0, 0), 26, 25]], IRON, { r: 9, bias: 0.02 }); const rim = at(-14, 0); L.line(rim[0] - n[0] * 24, rim[1] - n[1] * 24, rim[0] + n[0] * 24, rim[1] + n[1] * 24, IRON[4]);
    if (p.glow > 0) { const m = at(-6, -10); for (let k = 0; k < 3; k++) L.ellipse(m[0], m[1], 12 - k * 4, 6 - k * 2, FL[clamp(Math.round(p.glow * 3) + k, 0, 5)]); }
  }, { sep: INK0 });
}
// the tallow over him: shoulders sagging in lumps, a belly of it, a melted face with one eye pulled down, drips
// hanging from every edge, candle stubs in his head and shoulders. melt: it slides down and off.
function waxLayer(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q), m = p.melt, drop = m * m * 150;
  const at = (b, a, c) => { const q = Q(add(add(b, s.fwd, a), s.up, c)); return [q[0], Math.min(OY - 2, q[1] + drop * (0.4 + (c > 0 ? c / 120 : 0)))]; };
  F.part((L) => {
    if (m >= 1) { pillowShapes(L, [[OX + p.hip[0], OY - 6, 70, 8]], WAX, { r: 5, bias: -0.1 }); return; }
    const sh = (k) => 1 - m * k;
    // the mass: from the crown over the shoulders and down the back and the belly
    const shapes = [[...at(s.neck, 2, 22), 28 * sh(0.3), 24 * sh(0.3)], [...at(s.neck, -24, -8), 32 * sh(0.3), 34 * sh(0.2)], [...at(s.neck, -32, -12), 22, 20], [...at(s.neck, 26, -6), 18 * sh(0.4), 16], [...at(s.hip, -30, 44), 22 * sh(0.3), 30]];
    pillowShapes(L, shapes, WAX, { r: 14, bias: -0.16, tex: clusters(6, 0.035, 2) });
    // drips: from the lower edge of the mass, down the back and over the shoulders, longer as it melts
    const dr = [[s.neck, -50, -14], [s.neck, -42, -32], [s.neck, -30, -40], [s.neck, -16, -36], [s.neck, -6, -24], [s.neck, 22, -18], [s.neck, 32, -14], [s.hip, -46, 26], [s.hip, -34, 16], [s.hip, -20, 20]];
    dr.forEach(([b, a, c], k) => { const q = at(b, a, c), len = 10 + ((k * 7) % 13) + m * 40; rib(L, [q, [q[0], q[1] + len]], [7, 4], WAX, -0.08); pillowShapes(L, [[q[0], q[1] + len, 3, 3]], WAX, { r: 2, bias: 0.05 }); });
    for(const [base,x,y,n,r] of [[s.neck,-45,4,23,5],[s.neck,-27,12,44,7],[s.neck,-15,-7,24,4],[s.hip,-38,61,31,5],[s.neck,20,-2,15,4]]){
     const k=bench(L,at(base,x,y)),d=n*(1+.35*m);
     k.fill(WAX[2],-r,-3,1,1,r,-6,r-1,d-6,r-2,d,0,d+2,-2,d-4,-1,d*.5);
     k.fill(WAX[3],-r,-3,0,1,r-1,-5,2,d-4,0,d,-2,d-6);
     k.line(WAX[4],-r,-3,-2,2,-1,d*.5,-2,d-7);
     k.line(WAX[1],r-1,d-8,r-2,d,0,d+2)
    }
    // the face: a wax mask sagging off the skull, one eye pulled down
    const h = Q(s.head), hd = (a, b) => { const v = rot([a, b], p.head); return [h[0] + v[0], h[1] + v[1] + drop * 0.6]; };
    pillowPoly(L, [hd(-14, -20), hd(6, -24), hd(18, -12), hd(20, 6), hd(12, 18 + m * 10), hd(-4, 20), hd(-14, 10)], WAX, { r: 8, bias: 0.06 });
    const e1 = hd(9, -6), e2 = hd(-2, -2); L.rect(Math.round(e1[0]) - 2, Math.round(e1[1]) - 1, 5, 3, WAX[0]); L.rect(Math.round(e1[0]), Math.round(e1[1]), 2, 2, FL[3]);
    L.rect(Math.round(e2[0]) - 2, Math.round(e2[1]), 4, 5, WAX[0]); L.rect(Math.round(e2[0]) - 1, Math.round(e2[1]) + 2, 2, 2, FL[2]);
    const mo = hd(6, 10); L.rect(Math.round(mo[0]) - 4, Math.round(mo[1]), 9, 2 + Math.round(p.jaw / 2), WAX[0]);
    // the candle stubs: in the crown and the shoulders (their flames are the game's)
    if (m < 0.5) for (const [b, a, c, hgt] of [[s.neck, -4, 34, 20], [s.neck, 8, 30, 16], [s.neck, -16, 28, 14], [s.neck, -34, 4, 16], [s.neck, 26, 6, 14]]) {
      const q = at(b, a, c); pillowPoly(L, [[q[0] - 3, q[1]], [q[0] + 3, q[1]], [q[0] + 3, q[1] - hgt], [q[0] - 3, q[1] - hgt]], WAX, { r: 3, bias: 0.12 }); L.rect(Math.round(q[0]), Math.round(q[1] - hgt) - 3, 1, 3, CHAR[0]);
    }
  });
  finish(F);
  return F;
}
function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  core(F, Q, s, p); finish(F);
  return { F, bowl: add(s.bowl, s.u, 18), wick: add(add(s.neck, s.fwd, -4), s.up, 56), skull: add(s.head, s.up, 18), hand: s.g0 };
}

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2; return P({ hip: [0, -108 + Math.sin(t) * 2], head: Math.sin(t) * 2, la: 18 + Math.sin(t) * 2, lb: [40, -80 + Math.sin(t) * 2] }); });
function walkPose(i) {
  const st = 40, ph = i / 8, q = (x) => { x = ((x % 1) + 1) % 1; return x < 0.62 ? [lerp(st / 2, -st / 2, x / 0.62), 0] : [lerp(-st / 2, st / 2, (x - 0.62) / 0.38), Math.sin(((x - 0.62) / 0.38) * Math.PI) * 14]; };
  const a = q(ph), b = q(ph + 0.5), bob = Math.abs(Math.sin(ph * Math.PI * 2)) * 4;
  return P({ hip: [2, -106 + bob], lean: 16, fN: [a[0] - 4, 0], liftN: a[1], fF: [b[0] + 6, 0], liftF: b[1], head: Math.sin(ph * Math.PI * 2) * 3, la: 16, lb: [42 - a[0] * 0.2, -78 + bob] });
}
// the fling: the bowl dipped down behind him (it glows), held (the tell), then swung up and over to throw
const FLING = keyed([
  [6, P({}), 'io'],
  [12, P({ hip: [-6, -102], lean: 8, la: -103, lb: [17, -113], glow: 0.4, fN: [-30, 0], fF: [24, 0], head: -4 }), 'out'],     // dipped behind
  [14, P({ hip: [-8, -100], lean: 6, la: -125, lb: [14, -121], glow: 1, fN: [-30, 0], fF: [24, 0], head: -6, jaw: 4 }), 'io'],   // held
  [6, P({ hip: [8, -110], lean: 18, la: -60, lb: [44, -120], glow: 0.6, fN: [-30, 0], fF: [30, 0], head: 4, jaw: 6 }), 'in'],    // up and over: away
  [10, P({ hip: [10, -108], lean: 22, la: -20, lb: [52, -110], glow: 0, fN: [-30, 0], fF: [30, 0], head: 6 }), 'out'],
  [12, P({}), 'io'],
]);
// the smash: the ladle up over his head and back, held, then down onto the floor in front of him
const SMASH = keyed([
  [6, P({}), 'io'],
  [12, P({ hip: [-6, -110], lean: -6, la: -120, lb: [0, -176], fN: [-26, 0], fF: [26, 0], head: -8 }), 'out'],
  [12, P({ hip: [-8, -112], lean: -10, la: -132, lb: [-6, -182], fN: [-26, 0], fF: [26, 0], head: -10, jaw: 4 }), 'io'],      // held: the tell
  [5, P({ hip: [14, -90], lean: 40, la: 12, lb: [70, -76], fN: [-30, 0], fF: [36, 0], head: 10, jaw: 6 }), 'in'],              // down
  [14, P({ hip: [14, -88], lean: 42, la: 16, lb: [72, -72], fN: [-30, 0], fF: [36, 0], head: 12, jaw: 3 }), 'io'],
  [12, P({}), 'io'],
]);
// the flare: he straightens, arms out, head back, and the candles in him flare (the game rains embers)
const FLARE = [
  P({ hip: [0, -110], lean: 4, la: 80, lb: [30, -70], head: -6 }),
  P({ hip: [-2, -114], lean: -6, la: 84, lb: [34, -66], head: -14, jaw: 6 }),
  P({ hip: [-2, -115], lean: -8, la: 86, lb: [34, -64], head: -16, jaw: 8 }),
];
// the melt: he reels, the tallow slides off him and pools at his feet
const MELT = [0, 0.15, 0.35, 0.6, 0.85, 1].map((m, i) => P({ hip: [0, -108 + (i & 1) * 3], lean: 18 + (i & 1) * 8, la: 80, lb: [36, -74], head: (i & 1 ? 8 : -6), jaw: 5, melt: m }));
const DEATH = [
  P({ hip: [-6, -104], lean: -4, la: 100, lb: [20, -60], head: -14, jaw: 8 }),
  P({ hip: [0, -84], lean: 20, la: 110, lb: [36, -36], head: 4, jaw: 6, fN: [-34, 0], fF: [30, 0] }),
  P({ hip: [0, -62], lean: 34, la: 120, lb: [50, -20], head: 10, jaw: 4, fN: [-40, 0], fF: [26, 0] }),
  P({ hip: [0, -40], lean: 60, la: 170, lb: [80, -10], head: 14, jaw: 3, fN: [-50, 0], fF: [-36, 0] }),
  P({ hip: [-4, -20], lean: 84, la: 178, lb: [100, -6], head: 8, jaw: 2, fN: [-76, 0], fF: [-64, 0] }),
];

// ---------------------------------------------------------------- the things round him
function props(pk) {
  // a glob of tallow in flight (4 turns, painted at each), a burning pool (3 flickers, 2 sizes), an ember, a splash
  for (let k = 0; k < 4; k++) { const img = new Img(20, 20), a = k * 45; const pts = [[-7, -5], [6, -7], [8, 3], [-2, 8], [-8, 4]].map((v) => { const q = rot(v, a); return [10 + q[0], 10 + q[1]]; }); pillowPoly(img, pts, WAX, { r: 4, bias: 0.1 }); img.rect(8, 7, 3, 3, FL[3]); img.outline(INK0); pk.put('glob' + k, img, 10, 10, 'fx'); }
  for (let k = 0; k < 3; k++) {
    const img = new Img(56, 24); pillowShapes(img, [[28, 20, 26, 4]], WAX, { r: 3, bias: -0.1 });
    for (let j = 0; j < 4; j++) { const x = 8 + j * 13 + ((k + j) % 3) * 2, h = 6 + ((j * 5 + k * 3) % 7); pillowPoly(img, [[x - 4, 19], [x + 4, 19], [x + 1, 19 - h], [x - 1, 19 - h - 2]], [FL[1], FL[2], FL[3], FL[4]], { r: 2 }); }
    pk.put('pool' + k, img, 28, 22, 'fx');
  }
  for (let k = 0; k < 2; k++) { const img = new Img(14, 18); glow(img, 7, 10, 6, [FL[1], FL[2], FL[3]], { ry: 8 }); img.rect(5, 8 + k, 4, 5, FL[4]); pk.put('ember' + k, img, 7, 10, 'fx'); }
  // his candle flames: from small (P1, burning) to the flare, 4 sizes x 2 flickers
  for (let s = 0; s < 4; s++) for (let k = 0; k < 2; k++) { const h = 8 + s * 8, img = new Img(16 + s * 6, h + 6), cx = img.w / 2; pillowPoly(img, [[cx - 3 - s, h + 4], [cx + 3 + s, h + 4], [cx + 2 + (k ? 1 : -1), 6 + s], [cx + (k ? 1 : -1), 1]], [FL[1], FL[2], FL[3], FL[4], FL[5]], { r: 3 + s, bias: 0.15 }); pk.put(`flame${s}_${k}`, img, Math.round(cx), h + 4, 'flames'); }
  // smoke where the tallow lands
  for (let k = 0; k < 3; k++) { const img = new Img(30, 26); for (let j = 0; j < 3; j++) img.ellipse(15 + (j - 1) * 6, 20 - j * 5 - k * 2, 5 + k, 4 + k, CHAR[clamp(4 - k - (j & 1), 1, 4)]); pk.put('smoke' + k, img, 15, 24, 'fx'); }
  // the pool of tallow he leaves when it melts off him, and what is left of him
  { const img = new Img(150, 16); pillowShapes(img, [[75, 10, 72, 5], [40, 9, 26, 6], [104, 9, 30, 6]], WAX, { r: 4, bias: -0.08 }); img.outline(INK0); pk.put('waxpool', img, 75, 15, 'fx'); }
  // the chandlery: a tallow vat on its brick hearth, a rack of candles hung up to dry, a shelf (a ledge) with candles
  { const img = new Img(110, 96);
    pillowPoly(img, [[6, 95], [6, 54], [104, 54], [104, 95]], BRICK, { r: 4, tex: (x, y) => ((y % 10 < 1) || ((x + (Math.floor(y / 10) & 1) * 8) % 16 < 1) ? -0.25 : 0) });
    img.rect(40, 72, 30, 18, CHAR[0]); for (let k = 0; k < 3; k++) img.rect(46 + k * 7, 80 - k * 2, 5, 10, FL[2 + (k & 1)]);
    pillowShapes(img, [[55, 40, 46, 20]], IRON, { r: 10, bias: -0.05 }); pillowShapes(img, [[55, 24, 42, 6]], WAX, { r: 3, bias: 0.15 });
    img.outline(INK0); pk.put('vat', img, 55, 95, 'set'); }
  { const img = new Img(120, 70); rib(img, [[2, 4], [117, 4]], [6, 6], WOOD, 0, { flat: true });
    for (let k = 0; k < 10; k++) { const x = 8 + k * 11, l = 30 + (k % 3) * 8; img.line(x, 6, x, 10 + l - 26, WOOD[1]); pillowPoly(img, [[x - 2, 10 + l - 26], [x + 2, 10 + l - 26], [x + 2, 10 + l], [x - 2, 10 + l]], WAX, { r: 2, bias: 0.05 }); }
    img.outline(INK0); pk.put('rack', img, 60, 0, 'set'); }
  { const img = new Img(68, 30); for (let k = 0; k < 6; k++) { const x = 8 + k * 10, h = 8 + (k % 3) * 4; pillowPoly(img, [[x - 3, 20], [x + 3, 20], [x + 3, 20 - h], [x - 3, 20 - h]], WAX, { r: 2, bias: 0.08 }); }
    rib(img, [[2, 22], [65, 22]], [6, 6], WOOD, 0.04, { flat: true }); for (const x of [10, 54]) rib(img, [[x, 24], [x + 5, 29]], [4, 3], IRON, 0); img.outline(INK0); pk.put('shelf', img, 2, 21, 'set'); }
}

export function pack() {
  const pk = new Pack('cinder'), keys = ['bowl', 'wick', 'skull', 'hand'];
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body, layers: [{ pre: 'wax', fn: waxLayer }], keys });
  put('idle', IDLE, [12, 10, 12, 10], true);
  put('walk', Array.from({ length: 8 }, (_, i) => walkPose(i)), 7, true);
  put('fling', [0, 8, 18, 30, 37, 44, 54].map((t) => FLING.at(t)), [6, 8, 12, 12, 3, 8, 12]);
  put('smash', [0, 8, 18, 28, 33, 40, 50].map(t => ({ ...SMASH.at(t), contactPitch: t===33 ? 20.7 : t===40 ? 23.8 : undefined })), [6, 8, 12, 12, 3, 12, 12]);
  put('flare', FLARE, [10, 12, 40]);
  put('melt', MELT, [10, 10, 10, 12, 12, 20]);
  put('death', DEATH, [10, 14, 14, 12, 60]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();
