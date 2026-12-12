// The Capstan Bull, boss of the Barbican (src/bosses/barbican.js): the great war-ox the gate-wardens yoked to the
// drawbridge capstan, kept in the winch-house and fed on what came through the gate. A brown ox the size of a cart,
// its yoke still on its neck and a length of broken chain hanging from it, horns swept forward, and an iron mask
// riveted over its face (its own layer, mask_<anim>, so that when the mask is struck off at half its life it is
// simply not drawn). Under the mask the eyes are embers. Also here: the mask flying and lying, dust, stones, steam.
import { C, clamp, lerp, Img, frame, finish, pillowPoly, pillowShapes, seg, rib, orb, plate, glow, clusters, chainAlong,
  ikp, add, unit, perp, rot, keyed, Pack, layered, HERO, ZOMBIE, ENV, PAL } from './_phobos.mjs';

const HIDE = ZOMBIE.dirt, HORN = PAL.ARMS.ash, HOOF = PAL.ARMS.ebony, IRON = ENV.iron, WOOD = ENV.wood, FL = ENV.flame;
const LINK = [IRON[1], IRON[2], IRON[3], IRON[4], IRON[5], HERO.steel[3]], INK0 = C('#140d1f');
const W = 400, H = 290, OX = 180, OY = 280;

// ---------------------------------------------------------------- the body
// pose: b = barrel centre, pitch (deg, + = front down), nk (head angle, + = lowered), feet [x, lift] for front near /
// front far / back near / back far, tail (swing), jaw, mudN (front near hoof scraping back)
const BASE = { b: [0, -104], pitch: 0, nk: 18, fN: [62, 0], fF: [44, 0], bN: [-70, 0], bF: [-88, 0], tail: 0, jaw: 0, ear: 0 };
const P = (o) => ({ ...BASE, ...o });
function skel(p) {
  const B = (q) => add(p.b, rot(q, p.pitch));
  const shN = B([60, 4]), shF = B([48, 2]), hpN = B([-74, 2]), hpF = B([-88, 0]), neck = B([92, -18]);
  const u = rot([1, 0], p.nk + p.pitch), n = perp(u);
  const head = add(neck, u, 40), poll = add(head, u, -14), snout = add(head, u, 34), horn = add(add(poll, n, -12), u, 4);
  const foot = (f) => [f[0], -f[1] - 4];
  const legF = ikp(shN, foot(p.fN), 52, 50, 1), legFF = ikp(shF, foot(p.fF), 52, 50, 1);
  const legB = ikp(hpN, foot(p.bN), 56, 50, -1), legBF = ikp(hpF, foot(p.bF), 56, 50, -1);
  return { B, shN, shF, hpN, hpF, neck, u, n, head, poll, snout, horn, legF, legFF, legB, legBF };
}
function leg(L, Q, root, ik, back, far) {
  const b = far ? -0.2 : 0, r = Q(root), k = Q(ik.mid), e = Q(ik.end);
  if (back) { seg(L, r, k, 36, 18, HIDE, b - 0.04); seg(L, k, e, 15, 12, HIDE, b - 0.08); }
  else { seg(L, r, k, 36, 19, HIDE, b - 0.02); seg(L, k, e, 15, 12, HIDE, b - 0.08); orb(L, k[0], k[1], 8, 7, HIDE, b); }
  // the fetlock's shag and the cloven hoof
  pillowShapes(L, [[e[0], e[1] - 3, 9, 6]], HIDE, { r: 4, bias: b - 0.12, tex: clusters(2, 0.2, 5) });
  pillowPoly(L, [[e[0] - 9, e[1] + 4], [e[0] - 8, e[1] - 3], [e[0] + 8, e[1] - 3], [e[0] + 12, e[1] + 4]], HOOF, { r: 3, bias: b + 0.1 });
  L.rect(Math.round(e[0]) + 1, Math.round(e[1]) - 2, 1, 6, HOOF[0]);
}
function barrel(L, Q, s, p) {
  const at = (x, y) => Q(s.B([x, y]));
  const E = (x, y, rx, ry) => { const c = at(x, y); return [c[0], c[1], rx, ry]; };
  // chest and hump, belly, haunch: one hide
  pillowShapes(L, [E(54, -2, 56, 48), E(44, -36, 46, 34), E(-10, 4, 74, 44), E(-76, -2, 44, 44), E(76, 30, 20, 22)], HIDE,
    { r: 22, bias: -0.02, tex: (x, y) => clusters(5, 0.07, 3)(x, y) + (y > at(0, 30)[1] ? -0.08 : 0) });
  // the shag of the hump and the dewlap, in tufts
  const tufts = []; for (let k = 0; k < 7; k++) { const c = at(26 + k * 9, -60 + Math.abs(k - 3) * 3); tufts.push([c[0], c[1], 9, 7]); }
  pillowShapes(L, tufts, HIDE, { r: 5, bias: 0.1, tex: clusters(2.5, 0.2, 7) });
  // old scars across the flank
  // the thick neck, from under the hump to the poll
  rib(L, [Q(s.B([62, -14])), Q(s.neck), Q(s.poll)], [70, 56, 40], HIDE, 0);
  for (const [x0, y0, x1, y1] of [[-30, -20, 4, -6], [-50, 6, -22, 16], [10, 10, 30, 22]]) { const a = at(x0, y0), b = at(x1, y1); L.line(a[0], a[1], b[0], b[1], HIDE[3]); L.line(a[0], a[1] + 1, b[0], b[1] + 1, HIDE[1]); }
}
function tail(L, Q, s, p) {
  const r = Q(s.B([-112, -24])), sw = p.tail;
  const pts = [r, [r[0] - 10, r[1] + 20], [r[0] - 14 + sw * 6, r[1] + 46], [r[0] - 12 + sw * 14, r[1] + 70]];
  rib(L, pts, [8, 6, 5, 4], HIDE, -0.1);
  pillowShapes(L, [[pts[3][0], pts[3][1] + 6, 6, 10]], HIDE, { r: 4, bias: -0.06, tex: clusters(2, 0.2, 2) });
}
function neckHead(L, Q, s, p) {
  const nk = Q(s.neck), hd = Q(s.head), u = s.u, n = s.n;
  // the head: a long wedge, broad at the brow, the muzzle square; the lower jaw drops with p.jaw
  const at = (a, b) => [hd[0] + u[0] * a + n[0] * b, hd[1] + u[1] * a + n[1] * b];
  pillowPoly(L, [at(-22, -18), at(8, -20), at(30, -14), at(38, -6), at(38, 8), at(26, 12), at(-4, 18), at(-24, 14)], HIDE, { r: 10, bias: 0.02, tex: clusters(3, 0.08, 4) });
  pillowPoly(L, [at(-4, 12), at(30, 10 + p.jaw * 0.4), at(30, 16 + p.jaw), at(0, 20 + p.jaw * 0.5)], HIDE, { r: 4, bias: -0.1 });
  // the wet muzzle and the nostril, the eye (an ember), the ear
  pillowShapes(L, [[...at(34, 2), 8, 9]], HOOF, { r: 4, bias: 0.25 });
  const ns = at(37, 0); L.rect(Math.round(ns[0]) - 1, Math.round(ns[1]) - 1, 3, 3, HOOF[0]);
  const ey = at(2, -8); L.rect(Math.round(ey[0]) - 2, Math.round(ey[1]) - 1, 4, 3, HOOF[0]); L.rect(Math.round(ey[0]), Math.round(ey[1]) - 1, 2, 2, FL[3]);
  const er = at(-16, -12 - p.ear); pillowPoly(L, [er, at(-30, -24 - p.ear), at(-12, -18)], HIDE, { r: 3, bias: -0.05 });
}
// the horns: from the poll, out sideways (seen side on: a short root), then forward and up to the points
function horns(L, Q, s, p, far) {
  const h = Q(s.horn), u = s.u, n = s.n, sg = far ? 0.75 : 1, at = (a, b) => [h[0] + u[0] * a * sg + n[0] * b * sg, h[1] + u[1] * a * sg + n[1] * b * sg];
  rib(L, [at(-4, 6), at(-14, -4), at(-10, -18), at(4, -27), at(22, -27)], [20, 18, 14, 9, 4], HORN, far ? -0.25 : 0.02);
  for (let k = 0; k < 3; k++) { const q = at(-12 + k * 2, -2 - k * 5); L.line(q[0] - 5, q[1], q[0] + 5, q[1] - 2, HORN[1]); }
}
// the yoke: a beam of oak across the neck in front of the hump, bound with iron, a ring with the broken chain
function yoke(L, Q, s, p) {
  const a = Q(s.B([78, -62])), b = Q(s.B([96, 4]));
  rib(L, [a, b], [18, 16], WOOD, 0.04);
  for (const t of [0.2, 0.7]) { const q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; pillowShapes(L, [[q[0], q[1], 10, 3]], IRON, { r: 2 }); }
  const r = [lerp(a[0], b[0], 0.9), lerp(a[1], b[1], 0.9)];
  chainAlong(L, [r, [r[0] - 6, r[1] + 16], [r[0] - 2, r[1] + 34]], 7, LINK);
}
function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  F.part((L) => leg(L, Q, s.shF, s.legFF, false, true), {});
  F.part((L) => leg(L, Q, s.hpF, s.legBF, true, true), {});
  F.part((L) => horns(L, Q, s, p, true), {});
  F.part((L) => tail(L, Q, s, p), { sep: HIDE[0] });
  F.part((L) => barrel(L, Q, s, p), { sep: INK0 });
  F.part((L) => leg(L, Q, s.hpN, s.legB, true, false), { sep: HIDE[0] });
  F.part((L) => leg(L, Q, s.shN, s.legF, false, false), { sep: HIDE[0] });
  F.part((L) => neckHead(L, Q, s, p), { sep: HIDE[0] });
  F.part((L) => yoke(L, Q, s, p), { sep: INK0 });
  F.part((L) => horns(L, Q, s, p, false), { sep: INK0 });
  finish(F);
  const at = (a, b) => add(add(s.head, s.u, a), s.n, b);
  return { F, snout: at(40, 2), horn: add(add(s.horn, s.u, 22), s.n, -27), head: s.head };
}
// the iron mask: a plate riveted from the brow to the muzzle, eye slits, a spike on the brow
function mask(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q), hd = Q(s.head), u = s.u, n = s.n;
  const at = (a, b) => [hd[0] + u[0] * a + n[0] * b, hd[1] + u[1] * a + n[1] * b];
  F.part((L) => {
    pillowPoly(L, [at(-20, -20), at(6, -22), at(30, -15), at(32, -2), at(28, 8), at(10, 10), at(-16, 6)], IRON, { r: 6, bias: 0.04, tex: clusters(3, 0.06, 8) });
    for (const [a, b] of [[-14, -14], [-14, 2], [24, -10], [24, 4], [6, -16]]) { const q = at(a, b); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, IRON[5]); }
    const e0 = at(-2, -8), e1 = at(8, -9); L.line(e0[0], e0[1], e1[0], e1[1], IRON[0]); L.line(e0[0], e0[1] + 1, e1[0], e1[1] + 1, IRON[0]);
    pillowPoly(L, [at(-8, -20), at(-2, -34), at(4, -21)], IRON, { r: 2, bias: 0.1 });
  });
  finish(F);
  return F;
}

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2; return P({ b: [0, -104 + Math.sin(t) * 1.5], nk: 18 + Math.sin(t) * 2, tail: Math.sin(t) * 1.2, ear: k === 2 ? 3 : 0 }); });
// the walk: a four-beat amble, eight frames, the planted feet slide back 4 px a frame
function walkPose(i) {
  const st = 32, q = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.7 ? [lerp(st / 2, -st / 2, ph / 0.7), 0] : [lerp(-st / 2, st / 2, (ph - 0.7) / 0.3), Math.sin(((ph - 0.7) / 0.3) * Math.PI) * 14]; };
  const ph = i / 8, a = q(ph), b = q(ph + 0.5), c = q(ph + 0.25), d = q(ph + 0.75);
  return P({ b: [0, -104 + Math.abs(Math.sin(ph * Math.PI * 2)) * 2], fN: [62 + a[0], a[1]], fF: [44 + b[0], b[1]], bN: [-70 + c[0], c[1]], bF: [-88 + d[0], d[1]], nk: 20 + Math.sin(ph * Math.PI * 4) * 3, tail: Math.sin(ph * Math.PI * 2) * 1.5 });
}
// the paw: head down, the near forefoot scrapes back along the ground twice, a snort (the tell for the charge)
const PAW = [
  P({ nk: 30, b: [-4, -102] }),
  P({ nk: 40, b: [-8, -98], pitch: 4, fN: [76, 12], ear: 4 }),
  P({ nk: 42, b: [-8, -98], pitch: 4, fN: [36, 2], ear: 4, jaw: 2 }),
  P({ nk: 42, b: [-8, -98], pitch: 4, fN: [76, 12], ear: 4 }),
  P({ nk: 44, b: [-10, -96], pitch: 5, fN: [34, 2], ear: 4, jaw: 3 }),
  P({ nk: 44, b: [-10, -96], pitch: 5, fN: [76, 12], ear: 4 }),
  P({ nk: 46, b: [-12, -95], pitch: 6, fN: [34, 2], ear: 5, jaw: 3 }),
  P({ nk: 50, b: [-14, -92], pitch: 8, fN: [56, 0], bN: [-80, 0], ear: 6, tail: 2 }),   // set: horns level at him
];
// the gallop: six frames, head low, horns forward
function gallop(i) {
  const ph = i / 6, s = Math.sin(ph * Math.PI * 2), c = Math.cos(ph * Math.PI * 2);
  return P({ b: [0, -98 - Math.abs(s) * 6], pitch: 6 + s * 5, nk: 52 + c * 4, fN: [62 + c * 34, Math.max(0, s) * 26], fF: [50 + Math.cos(ph * Math.PI * 2 + 0.6) * 34, Math.max(0, Math.sin(ph * Math.PI * 2 + 0.6)) * 26],
    bN: [-66 + Math.cos(ph * Math.PI * 2 + 2.8) * 36, Math.max(0, Math.sin(ph * Math.PI * 2 + 2.8)) * 22], bF: [-82 + Math.cos(ph * Math.PI * 2 + 3.4) * 36, Math.max(0, Math.sin(ph * Math.PI * 2 + 3.4)) * 22], tail: 3 + s, ear: 6 });
}
// the wall: it hits head first, rocks back, stands dazed shaking its head
const STUN = [
  P({ b: [-14, -94], pitch: -8, nk: 4, fN: [70, 10], fF: [52, 0], ear: 8, jaw: 4, tail: -2 }),
  P({ b: [-10, -100], pitch: 2, nk: 30, ear: 2, jaw: 3 }),
  P({ b: [-10, -100], pitch: 2, nk: 26, ear: 0, jaw: 1, tail: 1 }),
];
// the toss: head right down, then the horns sweep up through the space in front, and back
const TOSS = keyed([
  [6, P({}), 'io'],
  [12, P({ nk: 64, b: [-10, -94], pitch: 10, fN: [54, 0], bN: [-78, 0], ear: 6 }), 'out'],   // down: the tell
  [5, P({ nk: -38, b: [10, -112], pitch: -14, fN: [74, 0], ear: 2, jaw: 5 }), 'in'],          // up and through
  [10, P({ nk: -44, b: [12, -114], pitch: -16, fN: [74, 0], jaw: 6 }), 'io'],
  [12, P({}), 'io'],
]);
// the rear: up on the hind legs, forefeet high, then down on them with all its weight
const REAR = keyed([
  [6, P({}), 'io'],
  [14, P({ b: [-30, -128], pitch: -32, nk: -2, fN: [40, 80], fF: [26, 70], bN: [-62, 0], bF: [-80, 0], tail: -2, ear: 4, jaw: 4 }), 'out'],   // up
  [10, P({ b: [-34, -132], pitch: -36, nk: -6, fN: [32, 90], fF: [18, 80], bN: [-62, 0], bF: [-80, 0], tail: -3, ear: 5, jaw: 6 }), 'io'],      // held: the tell
  [5, P({ b: [8, -92], pitch: 12, nk: 40, fN: [76, 0], fF: [58, 0], bN: [-62, 0], bF: [-80, 0], tail: 3, ear: 6 }), 'in'],                   // down
  [14, P({ b: [6, -94], pitch: 10, nk: 36, fN: [76, 0], fF: [58, 0], bN: [-62, 0], bF: [-80, 0], tail: 2, ear: 3 }), 'io'],
  [12, P({}), 'io'],
]);
// the mask comes off: it throws its head about, the mask flies (the game takes the mask layer away), it bellows
const BREAK = [
  P({ nk: 50, b: [-6, -100], pitch: 6, ear: 6 }),
  P({ nk: -30, b: [6, -108], pitch: -10, ear: 2, jaw: 4 }),
  P({ nk: 46, b: [-4, -100], pitch: 6, ear: 6, jaw: 2 }),
  P({ nk: -36, b: [8, -110], pitch: -14, ear: 0, jaw: 8, fN: [74, 6] }),
  P({ nk: -36, b: [8, -110], pitch: -14, ear: 0, jaw: 8, fN: [70, 0] }),
];
// death: the forelegs give, it goes down on its knees, then the hind end, then the head on the flagstones
const DEATH = [
  P({ b: [-6, -100], pitch: -6, nk: -10, jaw: 6, ear: 6 }),
  P({ b: [0, -80], pitch: 14, nk: 30, fN: [56, 0], fF: [40, 0], jaw: 4 }),
  P({ b: [0, -66], pitch: 18, nk: 40, fN: [40, 0], fF: [26, 0], jaw: 3 }),
  P({ b: [-4, -54], pitch: 4, nk: 50, fN: [38, 0], fF: [24, 0], bN: [-50, 0], bF: [-66, 0], jaw: 2 }),
  P({ b: [-4, -46], pitch: 2, nk: 70, fN: [40, 0], fF: [26, 0], bN: [-44, 0], bF: [-60, 0], jaw: 1, tail: 2, ear: -2 }),
];

// ---------------------------------------------------------------- the things round it
function props(pk) {
  // the mask struck off, turning in the air (4 frames: it is painted again at each angle), and lying on the stones
  const mk = (a) => { const img = new Img(48, 48), c = [24, 24], at = (x, y) => { const v = rot([x, y], a); return [c[0] + v[0], c[1] + v[1]]; };
    pillowPoly(img, [at(-20, -12), at(6, -14), at(20, -8), at(20, 6), at(6, 10), at(-18, 8)], IRON, { r: 5, bias: 0.04 });
    const e0 = at(-4, -2), e1 = at(6, -3); img.line(e0[0], e0[1], e1[0], e1[1], IRON[0]); pillowPoly(img, [at(-10, -12), at(-4, -24), at(2, -13)], IRON, { r: 2 });
    img.outline(INK0); return img; };
  for (let k = 0; k < 4; k++) pk.put('maskfly' + k, mk(k * 90), 24, 24, 'mask');
  pk.put('masklie', mk(180 + 12), 24, 34, 'mask');
  // steam from the nostrils (the tell), and fire from them once the mask is off
  for (let k = 0; k < 4; k++) { const img = new Img(32, 20); for (let j = 0; j < 3; j++) { const x = 6 + j * (5 + k * 2), r = 3 + j + k; img.ellipse(x, 10 - j, r, Math.max(2, r - 1), ZOMBIE.bone[clamp(3 - k + (j & 1) - 1, 0, 3)]); } pk.put('steam' + k, img, 2, 10, 'fx'); }
  for (let k = 0; k < 4; k++) { const img = new Img(36, 22); glow(img, 14 + k * 3, 11, 10 + k * 2, [FL[1], FL[2], FL[3], FL[4], FL[5]], { ry: 6 + (k & 1) * 2 }); pk.put('fire' + k, img, 2, 11, 'fx'); }
  // dust rolling out along the floor from a stomp (the shock), and stones that fall from the vault
  for (let k = 0; k < 4; k++) { const img = new Img(72, 44); for (let j = 0; j < 7; j++) { const x = 36 + (j - 3) * (6 + k * 3), y = 40 - Math.abs(j - 3) * (2 + k) - k * 2; img.ellipse(x, y, 5 + k * 2, 4 + k, ENV.stone[clamp(6 - k, 2, 7)]); } pk.put('dust' + k, img, 36, 42, 'fx'); }
  for (let k = 0; k < 3; k++) { const img = new Img(30, 26); pillowPoly(img, [[3 + k, 8], [12, 2 + k], [26, 5], [27 - k, 19], [14, 24], [4, 18]], ENV.stone.slice(2), { r: 6, tex: clusters(3, 0.08, k) }); img.outline(INK0); pk.put('stone' + k, img, 15, 13, 'fx'); }
  // the stones of the vault where one will fall: a crack, opening (3 frames)
  for (let k = 0; k < 3; k++) { const img = new Img(30, 12); for (let j = -1; j <= 1; j++) img.line(15, 1, 15 + j * (4 + k * 4), 4 + k * 3, ENV.stone[0]); pk.put('crack' + k, img, 15, 0, 'fx'); }
  // the capstan: the drum and its bars, seen side on (behind the arena's middle; its top is a ledge)
  { const img = new Img(132, 132), c = [66, 70];
    pillowPoly(img, [[c[0] - 34, c[1] - 58], [c[0] + 34, c[1] - 58], [c[0] + 40, c[1]], [c[0] + 34, c[1] + 60], [c[0] - 34, c[1] + 60], [c[0] - 40, c[1]]], WOOD, { r: 14, bias: -0.12, tex: (x) => (x % 12 < 2 ? -0.18 : 0) });
    for (const y of [c[1] - 44, c[1] + 40]) img.rect(c[0] - 37, y, 74, 4, IRON[2]);
    for (const [a, b] of [[-64, -6], [64, -6]]) rib(img, [[c[0], c[1] + b], [c[0] + a, c[1] + b - 2]], [9, 8], WOOD, 0.05);
    pillowShapes(img, [[c[0], c[1] - 62, 46, 6]], WOOD, { r: 3, bias: 0.06 });
    img.outline(INK0); pk.put('capstan', img, 66, 130, 'set'); }
  // a gun-loop ledge: an oak beam on iron brackets, flush with the arena's ledges
  { const img = new Img(68, 22); rib(img, [[2, 5], [65, 5]], [8, 8], WOOD, 0.04, { flat: true }); for (const x of [12, 50]) rib(img, [[x, 7], [x + 6, 20]], [5, 4], IRON, 0); img.outline(INK0); pk.put('beam', img, 2, 1, 'set'); }
}

export function pack() {
  const pk = new Pack('barbican'), L = [{ pre: 'mask', fn: mask }], keys = ['snout', 'horn', 'head'];
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body, layers: L, keys });
  put('idle', IDLE, [12, 10, 12, 10], true);
  put('walk', Array.from({ length: 8 }, (_, i) => walkPose(i)), 6, true);
  put('paw', PAW, [10, 9, 9, 9, 9, 9, 9, 18]);
  put('charge', Array.from({ length: 6 }, (_, i) => gallop(i)), 4, true);
  put('stun', STUN, [8, 14, 14]);
  put('toss', [0, 8, 18, 21, 26, 34, 42].map((t) => TOSS.at(t)), [6, 8, 12, 3, 8, 8, 10]);
  put('rear', [0, 8, 16, 26, 31, 36, 46, 56].map((t) => REAR.at(t)), [6, 8, 10, 12, 3, 14, 8, 10]);
  put('break', BREAK, [8, 8, 8, 10, 30]);
  put('death', DEATH, [10, 12, 14, 14, 60]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();
