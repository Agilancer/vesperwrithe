import {bench} from './_relics.mjs';
import {HERO} from '../palette.mjs';
// The Plague Rook, boss of the Rookeries (src/bosses/rookeries.js): the plague-doctor who walked the tenement roofs
// on stilts when the sickness came, and stayed up there with the rooks after the last house was shut. A towering
// figure on strapped stilts, a wide hat, a long pale beak, a black coat with a mantle of feathers, and a shepherd's
// crook with an iron hook. The coat is its own layer (coat_<anim>): at half his life he tears it off and what is
// under it is a gaunt grey thing in rags with feathers growing out of it. Also: rooks (in flight, four flaps), the
// roofs (slate ridges, dormers, a chimney skyline), the stilt-points' dust.
import { C, clamp, lerp, Img, frame, finish, pillowPoly, pillowShapes, seg, rib, orb, glow, clusters,
  ikp, dir, add, unit, perp, rot, keyed, Pack, layered, ZOMBIE, ENV, PAL } from './_phobos.mjs';

const COAT = PAL.ARMS.ebony, FEATH = PAL.ARMS.obsidian, BEAK = PAL.ARMS.linen, HAT = ENV.bark, WOOD = ENV.wood, IRON = ENV.iron;
const RAG = ZOMBIE.shroud, GAUNT = ZOMBIE.bone, SLATE = ENV.stone, INK0 = C('#140d1f'), EYE = ENV.glassR || ENV.flame;
const W = 496, H = 420, OX = 266, OY = 408;
const THIGH = 50, SHIN = 124, A_UP = 46, A_FO = 46, STAFF = 200;

// ---------------------------------------------------------------- the body
// hip, lean, fN / fF (stilt tips on the floor, [x, lift]), cg: where the near hand grips the crook, ca: the crook's
// angle (deg; 0 = the hook end straight out in front, -90 = straight up), hF: the free hand, head (tilt), open (the
// coat thrown open, 0..1), tear (0..1, the coat ripping away)
const BASE = { hip: [0, -170], lean: 6, fN: [-26, 0], fF: [24, 0], liftN: 0, liftF: 0, cg: [44, -150], ca: -80, hF: [-16, -130], head: 0, open: 0, tear: 0 };
const P = (o) => ({ ...BASE, ...o });
function skel(p) {
  const hip = p.hip, up = dir(180 - p.lean), fwd = [-up[1], up[0]];
  const neck = add(hip, up, 76), head = add(add(neck, up, 18), fwd, 6);
  const shN = add(add(neck, fwd, -12), up, -6), shF = add(add(neck, fwd, 12), up, -4);
  const legN = ikp(add(hip, fwd, -6), [p.fN[0], p.fN[1] - p.liftN], THIGH, SHIN, -1), legF = ikp(add(hip, fwd, 8), [p.fF[0], p.fF[1] - p.liftF], THIGH, SHIN, -1);
  const armN = ikp(shN, p.cg, A_UP, A_FO, 1), armF = ikp(shF, p.hF, A_UP, A_FO, 1);
  const u = dir(90 - p.ca), hook = add(armN.end, u, STAFF - 60), butt = add(armN.end, u, -60);
  return { hip, up, fwd, neck, head, shN, shF, legN, legF, u, hook, butt, armN, armF };
}
// a leg on its stilt: the thigh, the shin strapped to the pole, the pole down to its iron point
function leg(L, Q, root, ik, far) {
  const b = far ? -0.2 : 0, r = Q(root), k = Q(ik.mid), t = Q(ik.end), d = unit(k, t), ank = [k[0] + d[0] * 44, k[1] + d[1] * 44];
  seg(L, r, k, 16, 12, RAG, b - 0.1); seg(L, k, ank, 11, 9, RAG, b - 0.12);
  rib(L, [[k[0] + d[0] * 6 + 4, k[1] + d[1] * 6], [t[0], t[1] - 4]], [8, 6], WOOD, b - 0.05, { flat: true });
  for (const s of [14, 34, 46]) { const q = [k[0] + d[0] * s, k[1] + d[1] * s]; L.rect(Math.round(q[0]) - 5, Math.round(q[1]), 11, 3, HAT[1]); }
  pillowShapes(L, [[ank[0] + 4, ank[1] + 2, 9, 5]], HAT, { r: 3, bias: b });   // the boot on the footrest
  const socket=bench(L,k,Math.atan2(d[1],d[0])-Math.PI/2);
  for(let j of [16,38,56]){
    socket.line(HAT[1],-2,j,9,j-4,9,j+1,-1,j+4);
    socket.line(HERO.gold[3],-2,j+1,8,j-3);
    socket.jewel(3,j+1,2,HERO.steel)
  }
  socket.line(IRON[3],-4,56,-2,75,-1,88);
  L.rect(Math.round(t[0]) - 2, Math.round(t[1]) - 6, 4, 6, IRON[3]);
}
function crook(L, Q, s, p) {
  const h = Q(s.hook), bt = Q(s.butt), u = s.u, n = perp(u);
  rib(L, [bt, h], [6, 6], WOOD, 0.02, { flat: true });
  // the iron hook: on along the staff, then round and back down (toward his front)
  const at = (a, c) => [h[0] + u[0] * a + n[0] * c, h[1] + u[1] * a + n[1] * c];
  rib(L, [at(-4, 0), at(10, 0), at(22, 6), at(24, 18), at(16, 26), at(8, 24)], [6, 6, 6, 5, 4, 3], IRON, 0.05);
}
function torso(L, Q, s, p) {
  const at = (b, a, c) => Q(add(add(b, s.fwd, a), s.up, c));
  // the gaunt trunk in rags (under the coat): ribs, a rope belt
  pillowPoly(L, [at(s.neck, -16, 2), at(s.neck, 14, 0), at(s.hip, 16, 10), at(s.hip, 14, -6), at(s.hip, -14, -6), at(s.hip, -18, 14)], GAUNT, { r: 8, bias: -0.15 });
  for (let k = 0; k < 4; k++) { const a = at(s.neck, -10, -14 - k * 10), b = at(s.neck, 12, -12 - k * 10); L.line(a[0], a[1], b[0], b[1], GAUNT[0]); }
  pillowPoly(L, [at(s.hip, -20, 16), at(s.hip, 18, 14), at(s.hip, 24, -36), at(s.hip, -26, -34)], RAG, { r: 6, bias: -0.1, tex: (x) => (x % 9 < 2 ? -0.2 : 0) });
  // feathers pushing out of him
  for (let k = 0; k < 5; k++) { const q = at(s.neck, -18 + (k % 2) * 6, -10 - k * 11); rib(L, [q, [q[0] - 12, q[1] + 6]], [5, 2], FEATH, 0.1); }
}
function head(L, Q, s, p) {
  const c = Q(s.head), hd = (a, b) => { const v = rot([a * 1.3, b * 1.3], p.head); return [c[0] + v[0], c[1] + v[1]]; };
  // the hood under the hat, the mask's face with its round glass eye, the long curved beak
  pillowShapes(L, [[...hd(-2, 2), 14, 15]], COAT, { r: 6, bias: 0.1 });
  pillowPoly(L, [hd(2, -8), hd(14, -6), hd(46, 6), hd(54, 16), hd(40, 12), hd(12, 12), hd(0, 8)], BEAK, { r: 5, bias: -0.05 });
  for (let k = 0; k < 3; k++) { const a = hd(14 + k * 9, -4 + k * 3.4), b = hd(14 + k * 9, 10 + k * 0.8); L.line(a[0], a[1], b[0], b[1], BEAK[1]); }
  const e = hd(8, -2); pillowShapes(L, [[e[0], e[1], 5, 5]], IRON, { r: 3, bias: 0.1 }); L.rect(Math.round(e[0]) - 2, Math.round(e[1]) - 2, 4, 4, ENV.flame[2]); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 2, 2, ENV.flame[4]);
  // the hat: a wide brim, a tall crown with a band
  pillowPoly(L, [hd(-28, -8), hd(30, -10), hd(32, -6), hd(-26, -4)], HAT, { r: 3, bias: 0.1 });
  pillowPoly(L, [hd(-12, -8), hd(14, -9), hd(12, -40), hd(-10, -38)], HAT, { r: 6, bias: 0.05 });
  const b0 = hd(-11, -14), b1 = hd(13, -15); L.line(b0[0], b0[1], b1[0], b1[1], COAT[0]); L.line(b0[0], b0[1] + 1, b1[0], b1[1] + 1, COAT[0]);
}
function arm(L, Q, sh, ik, far) {
  const b = far ? -0.2 : 0, a = Q(sh), m = Q(ik.mid), e = Q(ik.end);
  seg(L, a, m, 12, 10, COAT, b + 0.05); seg(L, m, e, 10, 8, COAT, b);
  pillowShapes(L, [[e[0], e[1], 6, 6]], HAT, { r: 3, bias: b + 0.05 });   // a gloved hand
}
function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  F.part((L) => arm(L, Q, s.shF, s.armF, true), {});
  F.part((L) => leg(L, Q, add(s.hip, s.fwd, 8), s.legF, true), {});
  F.part((L) => leg(L, Q, add(s.hip, s.fwd, -6), s.legN, false), { sep: INK0 });
  F.part((L) => torso(L, Q, s, p), { sep: INK0 });
  F.part((L) => head(L, Q, s, p), { sep: INK0 });
  F.part((L) => crook(L, Q, s, p), { sep: INK0 });
  F.part((L) => arm(L, Q, s.shN, s.armN, false), { sep: INK0 });
  finish(F);
  return { F, hook: add(add(s.hook, s.u, 18), perp(s.u), 18), head: s.head, chest: add(s.neck, s.up, -26), hand: s.armF.end };
}
// the coat: from the collar of feathers down to below the knees, its skirts swinging, thrown open in the Flock
function coat(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q), op = p.open, tr = p.tear;
  const at = (b, a, c) => Q(add(add(b, s.fwd, a), s.up, c));
  F.part((L) => {
    if (tr >= 1) { const q = Q([s.hip[0] - 40, -4]); pillowShapes(L, [[q[0], q[1], 30, 5]], COAT, { r: 3 }); return; }
    const sw = (p.lean - 6) * 0.6, dropT = tr * 90;
    const hp = Q(s.hip), hem = [];
    for (let k = 0; k <= 8; k++) { const t = k / 8, x = lerp(hp[0] + 36 + op * 44 + sw, hp[0] - 40 - op * 34 + sw * 1.6, t); hem.push([x, hp[1] + 92 - op * 18 * (1 - Math.abs(t - 0.5) * 2) + (k & 1 ? -12 : 0) + Math.sin(t * 3) * 4]); }
    const pts = [at(s.neck, -14, 4), at(s.neck, 14, 2), at(s.hip, 20 + op * 30, 6), ...hem, at(s.hip, -24 - op * 30, 10)]
      .map(([x, y]) => [x, y + dropT * (y > Q(s.hip)[1] - 40 ? 1 : 0.5)]);
    pillowPoly(L, pts, COAT, { r: 12, bias: 0.04, tex: (x, y) => Math.sin(x * 0.28 + y * 0.03) * 0.06 + (tr > 0 && (x * 7 + y * 3) % 23 < 2 ? -0.3 : 0) });
    // where it opens: the lining, and rooks in it (when open)
    if (op > 0.3) { const a = at(s.neck, 4, -10), b = Q(s.hip); pillowPoly(L, [a, [a[0] + 14 * op, a[1] + 10], [b[0] + 18 * op, b[1] + 40], [b[0] - 10 * op, b[1] + 40]], RAG, { r: 4, bias: -0.25 });
      for (let k = 0; k < 3; k++) { const q = [lerp(a[0], b[0], 0.3 + k * 0.25) + 4, lerp(a[1], b[1] + 30, 0.3 + k * 0.25)]; pillowShapes(L, [[q[0], q[1], 5, 4]], FEATH, { r: 3, bias: 0.1 }); L.rect(Math.round(q[0]) + 2, Math.round(q[1]) - 2, 2, 2, BEAK[3]); } }
    // the mantle of feathers over the shoulders, in layers
    const fs = []; for (let r = 0; r < 3; r++) for (let k = -3 + r; k <= 3 - r; k++) { const q = at(s.neck, k * 7 - 2, 6 - r * 10 - Math.abs(k) * 3); fs.push([q[0], q[1] + dropT * 0.4, 7, 10]); }
    pillowShapes(L, fs, FEATH, { r: 4, bias: -0.18, tex: (x, y) => ((x + y * 2) % 7 < 2 ? -0.14 : 0) });
    // buttons down the front
    for (let k = 0; k < 4; k++) { const q = at(s.neck, 15, -14 - k * 14); L.rect(Math.round(q[0]), Math.round(q[1] + dropT * 0.5), 2, 2, IRON[4]); }
  });
  finish(F);
  return F;
}

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2; return P({ hip: [0, -170 + Math.sin(t) * 2], head: Math.sin(t) * 3, cg: [44, -150 + Math.sin(t) * 2], hF: [-16, -130 + Math.sin(t) * 2] }); });
function walkPose(i) {
  const st = 64, ph = i / 8, q = (x) => { x = ((x % 1) + 1) % 1; return x < 0.55 ? [lerp(st / 2, -st / 2, x / 0.55), 0] : [lerp(-st / 2, st / 2, (x - 0.55) / 0.45), Math.sin(((x - 0.55) / 0.45) * Math.PI) * 20]; };
  const a = q(ph), b = q(ph + 0.5), bob = Math.abs(Math.cos(ph * Math.PI * 2)) * 6;
  return P({ hip: [2, -164 - bob], lean: 8, fN: [a[0], 0], liftN: a[1], fF: [b[0], 0], liftF: b[1], ca: -84 + Math.sin(ph * Math.PI * 2) * 6, cg: [42, -148 - bob], hF: [-14 - a[0] * 0.3, -128 - bob], head: Math.sin(ph * Math.PI * 2) * 3 });
}
// the sweep: the crook drawn back behind him with the hook low (the tell), then swept along the floor in front
const SWEEP = keyed([
  [6, P({}), 'io'],
  [12, P({ hip: [-8, -164], lean: -6, ca: 200, cg: [-30, -110], hF: [-40, -120], head: -6, fN: [-34, 0], fF: [30, 0] }), 'out'],
  [14, P({ hip: [-10, -162], lean: -8, ca: 206, cg: [-36, -104], hF: [-46, -116], head: -8, fN: [-34, 0], fF: [30, 0] }), 'io'],
  [5, P({ hip: [12, -150], lean: 24, ca: 40, cg: [70, -96], hF: [40, -110], head: 8, fN: [-40, 0], fF: [40, 0] }), 'in'],
  [12, P({ hip: [14, -148], lean: 26, ca: 20, cg: [80, -104], hF: [46, -112], head: 10, fN: [-40, 0], fF: [40, 0] }), 'io'],
  [12, P({}), 'io'],
]);
// the flock: he throws the coat open, arms out (the tell), the rooks pour out of it
const FLOCK = [
  P({ open: 0.2, hF: [-40, -150], head: -4 }),
  P({ open: 0.7, hF: [-70, -176], cg: [60, -170], ca: -70, head: -10, lean: -4 }),
  P({ open: 1, hF: [-76, -190], cg: [64, -178], ca: -66, head: -14, lean: -8 }),
  P({ open: 1, hF: [-78, -192], cg: [66, -180], ca: -64, head: -16, lean: -8 }),
  P({ open: 0.4, hF: [-30, -140], head: -4 }),
];
// the leap: down on the stilts (the tell), up and away, in the air, and down on the points
const LEAP = [
  P({ hip: [-4, -140], lean: 14, fN: [-34, 0], fF: [30, 0], head: 6, cg: [40, -120], hF: [-30, -110] }),
  P({ hip: [-6, -126], lean: 20, fN: [-36, 0], fF: [32, 0], head: 10, cg: [40, -106], hF: [-36, -96] }),
  P({ hip: [0, -176], lean: 4, fN: [-50, 30], fF: [10, 40], head: -6, cg: [50, -190], ca: -100, hF: [-60, -200] }),     // up (in the air)
  P({ hip: [0, -168], lean: 10, fN: [-10, 20], fF: [30, 10], head: 4, cg: [50, -170], ca: -90, hF: [-50, -170] }),        // coming down
];
const LAND = [
  P({ hip: [0, -128], lean: 18, fN: [-34, 0], fF: [30, 0], head: 10, cg: [40, -110], hF: [-40, -100] }),
  P({ hip: [0, -150], lean: 12, fN: [-30, 0], fF: [28, 0], head: 6, cg: [44, -130], hF: [-24, -120] }),
];
// the tearing: he claws at the coat and rips it off
const TEAR = [
  P({ hF: [10, -200], cg: [50, -160], head: -10, open: 0.3 }),
  P({ hF: [30, -210], cg: [40, -180], head: -16, lean: -8, open: 0.6, tear: 0.2 }),
  P({ hF: [-60, -120], cg: [60, -140], head: 8, lean: 16, open: 0.8, tear: 0.6 }),
  P({ hF: [-70, -170], cg: [66, -178], head: -16, lean: -8, open: 1, tear: 1 }),
];
// the fall: the stilts give and he goes over like a felled tree
const DEATH = [
  P({ hip: [-6, -166], lean: -10, head: -16, hF: [-50, -190], cg: [40, -170] }),
  P({ hip: [-14, -150], lean: -26, head: -20, fN: [-30, 0], fF: [40, 6], hF: [-80, -160], cg: [20, -160], ca: -110 }),
  P({ hip: [-30, -110], lean: -50, head: -24, fN: [-20, 0], fF: [50, 30], hF: [-120, -110], cg: [-20, -120], ca: -150 }),
  P({ hip: [-50, -60], lean: -76, head: -20, fN: [10, 0], fF: [60, 50], hF: [-160, -50], cg: [-60, -60], ca: -170 }),
  P({ hip: [-60, -24], lean: -88, head: -10, fN: [40, 0], fF: [80, 10], hF: [-170, -10], cg: [-80, -14], ca: -178, liftF: 0 }),
];

// ---------------------------------------------------------------- the things round him
function props(pk) {
  // a rook in flight, four flaps, flying right
  for (let k = 0; k < 4; k++) {
    const img = new Img(36, 28), wy = [-10, -2, 6, -4][k];
    pillowShapes(img, [[18, 15, 9, 5], [26, 13, 4, 4]], FEATH, { r: 3, bias: 0.05 });
    pillowPoly(img, [[30, 13], [36, 15], [30, 16]], BEAK, { r: 1, bias: -0.2 });
    pillowPoly(img, [[10, 14], [2, 11], [2, 17]], FEATH, { r: 2 });
    pillowPoly(img, [[14, 13], [22, 13], [18 - wy * 0.2, 13 + wy], [12 - wy * 0.4, 14 + wy]], FEATH, { r: 2, bias: 0.12 });
    img.rect(27, 12, 1, 1, BEAK[4]); img.outline(INK0); pk.put('rook' + k, img, 18, 15, 'rooks');
  }
  // the roofs: a slate ridge (a ledge) on its gable, and a skyline of roofs and chimneys far behind
  { const img = new Img(68, 40); pillowPoly(img, [[0, 6], [68, 6], [62, 40], [6, 40]], SLATE.slice(1, 6), { r: 6, bias: -0.15, tex: (x, y) => ((y % 6 < 1) || ((x + (Math.floor(y / 6) & 1) * 5) % 10 < 1) ? -0.2 : 0) });
    rib(img, [[0, 4], [67, 4]], [7, 7], SLATE, 0.1, { flat: true }); img.outline(INK0); pk.put('ridge', img, 0, 2, 'set'); }
  { const img = new Img(200, 120); const S = [SLATE[1], SLATE[2], SLATE[1]];
    for (const [x0, w, h] of [[0, 60, 70], [50, 50, 90], [96, 70, 60], [150, 50, 84]]) { img.poly([[x0, 120], [x0, 120 - h + 20], [x0 + w / 2, 120 - h], [x0 + w, 120 - h + 20], [x0 + w, 120]], S[0]); img.rect(x0 + w * 0.7, 120 - h - 4, 8, 22, S[1]); }
    pk.put('skyline', img, 0, 120, 'set'); }
  // dust off the stilt points where he lands, and loose feathers
  for (let k = 0; k < 4; k++) { const img = new Img(60, 30); for (let j = 0; j < 5; j++) img.ellipse(30 + (j - 2) * (6 + k * 3), 26 - Math.abs(j - 2) * (2 + k) - k, 4 + k * 2, 3 + k, SLATE[clamp(6 - k, 2, 7)]); pk.put('dust' + k, img, 30, 28, 'fx'); }
  for (let k = 0; k < 3; k++) { const img = new Img(14, 10); rib(img, [[2, 2 + k * 2], [12, 8 - k * 2]], [3, 2], FEATH, 0.1); pk.put('feather' + k, img, 7, 5, 'fx'); }
  // the torn coat lying on the roof
  { const img = new Img(130, 26); pillowPoly(img, [[2, 24], [14, 8], [50, 4], [90, 10], [126, 22]], COAT, { r: 6 }); const fs = []; for (let k = 0; k < 6; k++) fs.push([20 + k * 8, 8 + (k & 1) * 2, 6, 5]); pillowShapes(img, fs, FEATH, { r: 3 }); img.outline(INK0); pk.put('coatlie', img, 65, 25, 'fx'); }
}

export function pack() {
  const pk = new Pack('rookeries'), keys = ['hook', 'head', 'chest', 'hand'];
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body, layers: [{ pre: 'coat', fn: coat }], keys });
  put('idle', IDLE, [12, 10, 12, 10], true);
  put('walk', Array.from({ length: 8 }, (_, i) => walkPose(i)), 6, true);
  put('sweep', [0, 8, 18, 30, 35, 42, 52].map(t => { const p = SWEEP.at(t); return t===30 || t===35 ? { ...p, ca: t===30 ? 44 : 42.5 } : p; }), [6, 8, 12, 12, 7, 6, 12]);
  put('flock', FLOCK, [8, 10, 26, 20, 10]);
  put('leap', LEAP, [10, 16, 8, 8]);
  put('land', LAND, [10, 14]);
  put('tear', TEAR, [10, 12, 12, 30]);
  put('death', DEATH, [10, 12, 10, 8, 60]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();
