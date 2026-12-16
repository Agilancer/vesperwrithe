// The Drowned (atlas foe_deep): what came up the aqueduct when the sluices failed. All of them walk dry stone.
import { Pen, E, ENV, HERO, GORE, INK, WHITE, VOID, biped, solveBiped, solveQuad, chain, wing, fr, tween, cycle, walkBiped, walkQuad, fade, bakeFamily, HALF,
  add, sub, vlerp, len, unit, perp, ray, loc, dir, mid, band, lerp, clamp } from './_elements.mjs';
import { bakePlatedAs, unplated } from './_plated.mjs';

const G = E.gill, B = E.belly, FN = E.fin, EYE = E.lure[3], PUP = VOID;

// ------------------------------------------------------------------------------------------------ Gill-Wretch
// Hunched and pot-bellied, a fish's head too big for it, a coral crest down the spine, webbed claws. It spits a
// glob of brine in an arc and springs at him from a crouch.
function fishHead(k, q, deg, o = {}) {
  const L = loc(q, deg), jaw = o.jaw || 0;
  // lower jaw first (it hinges open below the skull)
  const J = loc(L(-1, 1.5), deg + jaw);
  k.poly([J(-2, -1), J(7.5, -0.5), J(8, 1), J(5, 2.6), J(-1, 2.4)], B, { i: 2 });
  if (jaw > 6) { k.poly([L(0, 0.6), L(7.5, -0.2), J(7.5, -0.2), J(0, 0.6)], E.ink, { i: 1, rim: false }); for (const x of [2, 4, 6]) k.px(L(x, 0.4), E.barn[4]); for (const x of [3, 5]) k.px(J(x, -0.6), E.barn[3]); }
  // the skull: a broad low dome, the mouth running far back
  k.ball(L(1.6, -2.4), 6.4, 4.6, G, { a: deg, i: 3, hi: true, cut: (u, v) => v > 0.62 });
  k.ball(L(5.2, -0.6), 3.2, 2.4, G, { a: deg, i: 3, cut: (u, v) => v > 0.5 });
  k.line(L(-1.5, 0.5), L(8.2, 0.2), G[0]);
  // the eye: round, lidless, set high
  k.dot(L(3.6, -3.4), E.lure[2], 3, 3); k.dot(L(3.6, -3.4), EYE, 2, 2); k.px(L(4.1, -3.1), PUP); k.px(L(3.1, -3.9), WHITE);
  // gill slits behind the jaw
  for (const x of [-2.6, -1.2]) k.line(L(x, -1.6), L(x + 0.4, 0.6), FN[2]);
}
// a spined fin along a line: rays standing off it, a scalloped web between their tips, lit along the top
export function crest(k, pts, h, R = FN, o = {}) {
  const n = pts.length, top = [];
  for (let i = n - 1; i >= 0; i--) { const t = i / (n - 1), a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], u = unit(a, b), nn = [u[1], -u[0]], hh = h * Math.sin(Math.PI * (0.12 + 0.88 * t)) * (o.taper ? 1 - t * 0.3 : 1);
    top.push(add(add(pts[i], nn, hh), u, o.rake ?? -1)); if (i > 0) top.push(add(vlerp(pts[i], pts[i - 1], 0.5), nn, hh * 0.55)); }
  k.poly([...pts, ...top], R, { i: o.i ?? 2 });
  for (let i = 0; i < n; i++) k.line(pts[i], top[(n - 1 - i) * 2], R[(o.i ?? 2) + 1]);
}
function webHand(k, el, h, far, open = 0) {
  const u = unit(el, h), n = perp(u), R = far ? [FN[0], FN[1], FN[2], FN[3]] : FN, s = far ? -1 : 0;
  k.poly([add(h, n, -1.6), add(add(h, u, 3.5), n, -2.4 - open), add(add(h, u, 4.5), n, 0), add(add(h, u, 3.5), n, 2.4 + open), add(h, n, 1.6)], R, { i: 2 + s });
  k.ball(h, 1.8, 1.6, G, { i: 3 + s });
  for (const d of [-2.4 - open, 0, 2.4 + open]) k.px(add(add(h, u, 4.6), n, d), E.barn[3 + s]);
}
function webFoot(k, a, pitch, far) {
  const u = ray(pitch), n = perp(u), s = far ? -1 : 0;
  k.poly([add(a, u, -2), add(add(a, u, -1.5), n, -2), add(add(a, u, 4), n, -1), add(add(a, u, 6), n, 1.2), add(a, n, 1.6), add(add(a, u, -2.5), n, 1.6)], G, { i: 2 + s });
  k.line(add(add(a, u, 1), n, 1.4), add(add(a, u, 6), n, 1.2), FN[2 + s]);
}
const GILL = {
  d: { T: 14, UA: 7, FA: 7, TH: 8.5, SH: 8.5, ANK: 2, NK: 2.5, shD: 2.5, shN: -1, shF: 1.6 },
  tw: [8, 10, 9], aw: [3.6, 3, 2.6], lw: [4.6, 3.8, 2.8],
  R: { body: G, belly: B, arm: G, leg: G, skin: G }, belly: 0.25, sep: G[0],
  back: (k, g, p) => crest(k, [g.at(2, -4.4), g.at(5.5, -5.2), g.at(9, -5.4), g.at(12.5, -5), g.at(16, -3.6)], 4 + (p.flare || 0) * 0.7),
  head: (k, g, p) => fishHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0) - 50) * 0.5, { jaw: p.jaw }),
  hand: (k, el, h, far, p) => webHand(k, el, h, far, p.claw || 0),
  foot: (k, a, pitch, far) => webFoot(k, a, pitch, far),
  mid: (k, g, p) => { if (p.throat) k.ball(g.at(14, 3), 1.6 + p.throat * 0.8, 1.4 + p.throat * 0.5, B, { i: 2 }); },
};
const gillBase = { hip: [0, 15.5], lean: 34, curl: 16, an: [24, 40], af: [10, 46], fn: [3, 0, 0], ff: [-4, 0, 0], jaw: 0 };

// ------------------------------------------------------------------------------------------------ the kinds
export const KINDS = {
  gillwretch: {
    name: 'Gill-Wretch', cell: [96, 80, 44, 70], base: gillBase,
    draw: (k, p) => biped(k, GILL, p),
    anims() {
      const b = gillBase, H = b.hip[1];
      const walk = walkBiped(b, { stride: 9, lift: 3, bob: 1.2, swing: 18, n: 8, dur: 6, sway: 0.6, extra: (t) => ({ ha: 4 * Math.sin(t * Math.PI * 4), flare: 0.6 * Math.sin(t * Math.PI * 2) }) });
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(10, { hip: [0, H - 0.5], lean: 36, throat: 0.6, flare: 0.6 }), fr(12, { hip: [0, H - 0.7], lean: 37, throat: 1.2, jaw: 6, flare: 1 }), fr(10, { hip: [0, H - 0.3], lean: 35, throat: 0.4 })] },
        move: walk,
        // the throat swells, the head rears back, then whips forward and the glob leaves the open jaw
        spit: { hit: 5, from: 'fire', frames: [
          fr(6, { lean: 26, curl: 4, ha: -14, throat: 1, flare: 1, an: [0, 30], af: [-10, 30] }),
          fr(6, { hip: [-1, H + 0.6], lean: 24, curl: 0, ha: -18, throat: 2.2, flare: 2, an: [-12, 40], af: [-20, 40] }),
          fr(5, { hip: [-1.5, H + 0.8], lean: 22, curl: -2, ha: -22, throat: 2.8, flare: 2.4, jaw: 4, an: [-16, 44], af: [-24, 44] }),
          fr(3, { hip: [-1.5, H + 0.8], lean: 23, curl: -1, ha: -20, throat: 3, flare: 2.4, jaw: 2, an: [-16, 44], af: [-24, 44] }),
          fr(2, { hip: [1, H - 0.4], lean: 40, curl: 22, ha: 8, throat: 1, jaw: 22, an: [30, 30], af: [16, 30] }),
          fr(5, { hip: [2, H - 0.8], lean: 46, curl: 26, ha: 12, jaw: 30, flare: 0.5, an: [36, 26], af: [22, 30] }),
          fr(8, { hip: [1, H - 0.4], lean: 40, curl: 20, ha: 4, jaw: 12 }),
          fr(8, { jaw: 2 }),
        ] },
        // a squat, a spring with the claws thrown forward, the fall, and the slap of landing
        crouch: { frames: [fr(5, { hip: [-1, H - 3], lean: 48, curl: 20, an: [-10, 40], af: [-20, 40], fn: [4, 0, 0], ff: [-5, 0, 10] }), fr(7, { hip: [-2, H - 6], lean: 56, curl: 22, ha: -10, an: [-30, 30], af: [-40, 30], fn: [5, 0, 0], ff: [-6, 0, 14], flare: 2 })] },
        air: { loop: true, frames: [fr(5, { hip: [0, H + 2], lean: 50, curl: 10, ha: 10, jaw: 26, an: [100, 10], af: [88, 16], fn: [6, 6, -20], ff: [-6, 3, 20], claw: 1.2, flare: 2 }), fr(5, { hip: [0, H + 2], lean: 52, curl: 10, ha: 12, jaw: 30, an: [104, 6], af: [92, 12], fn: [7, 7, -24], ff: [-7, 4, 24], claw: 1.6, flare: 2.4 })] },
        land: { frames: [fr(4, { hip: [1, H - 5], lean: 60, curl: 20, an: [70, 30], af: [60, 30], fn: [6, 0, 0], ff: [-6, 0, 0], jaw: 10 }), fr(6, { hip: [0, H - 2], lean: 44, curl: 18 }), fr(4, {})] },
        hurt: { frames: [fr(3, { hip: [-1.5, H + 0.5], lean: 14, curl: -6, ha: -22, jaw: 18, an: [60, 40], af: [40, 40], flare: 2 }), fr(6, { hip: [-2.5, H], lean: 8, curl: -12, ha: -30, jaw: 22, an: [80, 50], af: [70, 40], fn: [4, 1, -10], ff: [-6, 0, 0], flare: 2.4 }), fr(6, { hip: [-1, H - 0.5], lean: 30, curl: 10, jaw: 6 })] },
        death: { frames: [
          fr(4, { hip: [-2, H], lean: 4, curl: -14, ha: -34, jaw: 26, an: [130, 30], af: [110, 30], flare: 3 }),
          fr(6, { hip: [-3, H - 2], lean: 0, curl: -10, ha: -30, jaw: 20, an: [60, 30], af: [40, 30], fn: [3, 0, -10], ff: [-6, 0, 0] }),
          fr(5, { hip: [-3, 9], lean: 30, curl: 10, ha: 0, jaw: 10, an: [30, 20], af: [20, 20], fn: [-4, 0, 0], ff: [-8, 0, 0] }),
          fr(4, { hip: [0, 6], lean: 68, curl: 14, ha: 10, jaw: 14, an: [70, 10], af: [60, 10], fn: [-10, 0, 0], ff: [-13, 0, 0] }),
          fr(4, { hip: [2, 4.5], lean: 88, curl: 0, ha: 10, jaw: 8, anT: [20, 1], afT: [22, 1], fn: [-14, 0.5, 0], ff: [-16, 0.5, 0] }),
          fr(30, { hip: [2, 4], lean: 90, curl: 0, ha: 12, jaw: 4, anT: [20, 1], afT: [22, 1], fn: [-14, 0.5, 0], ff: [-16, 0.5, 0] }),
          ...fade(fr(5, { hip: [2, 4], lean: 90, curl: 0, ha: 12, jaw: 4, anT: [20, 1], afT: [22, 1], fn: [-14, 0.5, 0], ff: [-16, 0.5, 0] })),
        ] },
      };
    },
    shots: {
      glob: { n: 3, dur: 4, cell: [24, 24, 12, 12], draw: (k, a, f) => { k.ball([0, 0], 3 + (f === 1 ? 0.5 : 0), 3 - (f === 1 ? 0.5 : 0), E.water, { i: 2, hi: true }); k.ball([-2.5 + f, 1.5], 1.4, 1.4, E.water, { i: 2 }); } },
    },
  },
};

// ------------------------------------------------------------------------------------------------ shared bits
const WOOD = ENV.wood, BRZ = ENV.bronze, VG = ENV.verdigris, IRON = HERO.iron, ZH = [C0('#161a2a'), C0('#2a3248'), C0('#465470'), C0('#6c7c98'), C0('#9aaac0'), C0('#d0dcea')];
function C0(h) { return parseInt(h.slice(5, 7) + h.slice(3, 5) + h.slice(1, 3), 16) | 0xff000000; }
const rad = (d) => (d * Math.PI) / 180;
// the far hand on the same pole as the near one, gap px back along it
const pole = (p, gap) => (p.anT && p.wa !== undefined && !p.afT ? { ...p, afT: [p.anT[0] - Math.cos(rad(p.wa)) * gap, p.anT[1] + Math.sin(rad(p.wa)) * gap] } : p);
const kelpStrip = (k, q, n, sw, R = E.kelp, w = 2) => k.tube([q, add(q, [-sw * 0.4, n * 0.5]), add(q, [-sw, n])], [w, w, w * 0.6], R, { i: 2 });
function trident(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), butt = add(h, u, -(o.back ?? 14)), top = add(h, u, o.fwd ?? 20);
  k.shaft(butt, top, WOOD, { w: 2.2, i: 3 });
  const cb = add(top, u, 1); k.tube([add(top, u, -2.5), cb], [3.2, 3.2], BRZ, { i: 4, flat: true }); k.shaft(add(cb, n, -4.2), add(cb, n, 4.2), BRZ, { w: 1.8, i: 4 });
  k.shaft(cb, add(cb, u, 9), BRZ, { w: 2, i: 5 }); k.px(add(add(cb, u, 6), n, -1.2), BRZ[5]);
  for (const sd of [-1, 1]) { const b = add(cb, n, 3.6 * sd), t = add(add(b, u, 6.5), n, 0.4 * sd); k.shaft(b, t, BRZ, { w: 1.6, i: 4 }); k.px(add(add(b, u, 4), n, -sd), BRZ[4]); }
  k.px(add(cb, n, 2), VG[2]); k.px(add(cb, n, -3), VG[1]);
  return add(cb, u, 9);
}

// ------------------------------------------------------------------------------------------------ Merrow Spearman
// Tall and upright, merrow-blue with a fanned frill for ears, a kelp kilt, a bronze trident gone green at the barbs.
// It holds its distance at the length of the trident and drives it home in one long, level thrust.
function merrowHead(k, q, deg, p) {
  const L = loc(q, deg), jaw = p.jaw || 0, J = loc(L(0.5, 1.2), deg + jaw), M = E.merrow;
  k.poly([L(-1, -3.4), L(-6, -7), L(-5, -4), L(-8, -2.6), L(-5.2, -0.8), L(-7, 1.6), L(-1, 2)], FN, { i: 2 });
  k.line(L(-1.5, -2.4), L(-5.6, -6.2), FN[1]); k.line(L(-1.5, -0.4), L(-7.2, -2.2), FN[1]); k.line(L(-1.5, 1), L(-6.4, 1.4), FN[1]);
  k.poly([J(-1, -0.6), J(7.2, -0.2), J(6.6, 1.6), J(0, 2.2)], B, { i: 2 });
  k.ball(L(1.2, -2.2), 4.4, 3.8, M, { a: deg, i: 3, hi: true });
  k.poly([L(1.5, -4.6), L(5, -3.6), L(8.4, -1.2), L(8.6, 0.4), L(1.5, 1)], M, { i: 3 });
  if (jaw > 5) { k.poly([L(1.5, 0.6), L(8, 0.2), J(7, -0.2), J(0.5, 0.4)], E.ink, { i: 1, rim: false }); for (const x of [3, 5, 7]) k.px(L(x, 0.6), E.barn[4]); }
  k.line(L(1, 0.4), L(8.4, 0.2), M[0]);
  k.dot(L(3.4, -2.2), EYE, 2, 1); k.px(L(3.9, -2.2), PUP); k.px(L(2.9, -2.9), M[1]); k.px(L(3.9, -2.9), M[1]);
  crest(k, [L(-3.5, -3.6), L(-1, -4.8), L(1.5, -5), L(3.5, -4.4)], 2.6, FN, { i: 3 });
}
function finArm(k, el, h, far, R) { const u = unit(el, h), n = perp(u), m = vlerp(el, h, 0.4); k.poly([m, add(add(m, u, -3), n, 3.4), add(add(m, u, 2), n, 2.2), add(m, u, 3)], FN, { i: far ? 1 : 2 }); k.ball(h, 1.9, 1.9, R, { i: far ? 2 : 3 }); }
const MERROW = {
  d: { T: 18, UA: 9, FA: 8.5, TH: 12, SH: 12, ANK: 2.5, NK: 3, shD: 2.5, shN: -0.5, shF: 2 },
  tw: [9, 8.5, 11.5], aw: [4.4, 3.4, 3], lw: [5.6, 4.4, 3.2],
  R: { body: E.merrow, belly: B, arm: E.merrow, leg: E.merrow, skin: E.merrow }, belly: 0.3, sep: E.merrow[0],
  head: (k, g, p) => merrowHead(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.5, p),
  hand: (k, el, h, far) => finArm(k, el, h, far, E.merrow),
  foot: (k, a, pitch, far) => webFoot(k, a, pitch, far),
  lower: (k, g, p) => { for (const [v, n] of [[-3.5, 9], [-0.5, 11], [2.5, 10], [4.2, 8]]) kelpStrip(k, g.at(0.5, v), n, (p.sw || 0) + v * 0.2, E.kelp, 2.4); k.tube([g.at(1.5, -5), g.at(1.5, 5)], [2, 2], E.kelp, { i: 3 }); },
  weaponBack: (k, g, p) => { if (p.drop) { trident(k, [p.drop, -1.5], 182, { back: 10, fwd: 18 }); return; } const tip = trident(k, g.armN.hand, p.wa ?? -60); if (p.smear) k.smear([add(tip, ray(p.wa), -22), add(tip, ray(p.wa), -10), add(tip, ray(p.wa), 2)], [1, 3, 4]); },
};
const merBase = { hip: [0, 24], lean: 4, curl: 2, anT: [8, 26], wa: -62, fn: [4, 0, 0], ff: [-4, 0, 0] };
const MERROW_DRAW = (k, p) => biped(k, MERROW, pole(p, 9));

// ------------------------------------------------------------------------------------------------ Sluice Crab
// Wide as a doorstep, boiled red, the near claw a club. It runs sideways at him, raises both claws over its eyes when
// he swings (blows ring off them from the front) and snaps the big claw down like a gate.
function crabLeg(k, root, tip, R, i0, lift) { const kn = [lerp(root[0], tip[0], 0.45), Math.min(root[1], tip[1]) - 5 - lift]; k.tube([root, kn, tip], [2.6, 2.2, 1], R, { i: i0 }); }
function claw(k, sh, ca, open, R, i0, sz = 1) {
  const u = ray(ca), el = add(sh, ray(ca - 40), 5 * sz), wr = add(el, u, 5 * sz), n = perp(u);
  k.tube([sh, el, wr], [3 * sz, 3.2 * sz, 3.6 * sz], R, { i: i0 });
  const palm = add(wr, u, 3 * sz); k.ball(palm, 4.4 * sz, 3.4 * sz, R, { a: ca, i: i0 + 1, hi: i0 > 2 });
  const fx = add(palm, u, 3 * sz); k.poly([add(fx, n, 0.4), add(add(fx, u, 6 * sz), n, 1.4), add(add(fx, u, 5 * sz), n, 2.8), add(fx, n, 2.8)], R, { i: i0 + 1 });
  const d = ray(ca - open), dn = perp(d), hb = add(add(palm, u, 1), n, -2 * sz);
  k.poly([add(hb, dn, 0.2), add(add(hb, d, 7 * sz), dn, 0.2), add(add(hb, d, 6.4 * sz), dn, -1.8), add(hb, dn, -2.4)], R, { i: i0 + 1 });
  k.px(add(add(hb, d, 3), dn, 0.4), E.barn[4]); k.px(add(add(fx, u, 3), n, 0.6), E.barn[3]);
  return add(fx, u, 6 * sz);
}
function crabDraw(k, p) {
  const R = E.crab, cy = -(p.h ?? 9), x0 = p.x || 0, ph = p.ph || 0;
  const tipX = (i, far) => x0 - 14 + i * 7.6 + (far ? 2 : 0) + Math.sin((ph + i * 0.25 + (far ? 0.5 : 0)) * Math.PI * 2) * 2.2, lift = (i, far) => Math.max(0, Math.cos((ph + i * 0.25 + (far ? 0.5 : 0)) * Math.PI * 2)) * (p.step ?? 0) * 3;
  if (p.back) { // on its back: the shell's dome to the floor, the pale underside up, the legs folding in over it
    const c = p.curl || 0;
    k.part(() => { k.ball([x0, -5.5], 11.5, 6, R, { i: 3, cut: (u, v) => v < -0.15 }); k.poly([[x0 - 10.5, -6], [x0 + 10.5, -6], [x0 + 8, -8.2], [x0 - 8, -8.2]], E.belly, { i: 2 }); k.line([x0 - 6, -7], [x0 + 6, -7], E.belly[1]); }, { sep: R[0], sepAll: true });
    k.part(() => { for (let i = 0; i < 4; i++) { const r = [x0 - 7 + i * 4.4, -8], t = [x0 - 9 + i * 6 + c * (i < 2 ? 0.8 : -0.8), -17 + c * 1.2 - (i % 2) * 2]; k.tube([r, [lerp(r[0], t[0], 0.4) + (i < 2 ? -3 : 3), -14 + c * 0.6], t], [2.4, 2, 1], R, { i: 2 }); } }, { sep: R[0] });
    k.part(() => { claw(k, [x0 + 8, -8], -70 + c * 6, 24 - c * 3, R, 2, 1); k.line([x0 + 10, -8], [x0 + 11, -11], R[2]); k.dot([x0 + 11, -11.5], VOID, 2, 2); }, { sep: R[0], sepAll: true });
    return;
  }
  k.part(() => { for (let i = 0; i < 4; i++) crabLeg(k, [x0 - 5 + i * 3.4, cy + 2], [tipX(i, true), -lift(i, true)], R, 1, 0); claw(k, [x0 + 6, cy - 1], (p.caF ?? p.ca ?? 10) - 6, (p.openF ?? p.open ?? 0) * 0.7, R, 1, 0.8); }, { sep: R[0] });
  k.part(() => {
    k.ball([x0, cy], 11.5, 6.2, R, { i: 3, hi: true, cut: (u, v) => v > 0.58 });
    k.poly([[x0 - 10.5, cy + 2.4], [x0 + 10.5, cy + 2.4], [x0 + 8, cy + 4.6], [x0 - 8, cy + 4.6]], E.belly, { i: 1 });
    for (let j = 0; j < 5; j++) { const a = -150 + j * 26, q = [x0 + Math.cos(rad(a)) * 11.2, cy + Math.sin(rad(a)) * 6]; k.poly([add(q, [-1.4, 0.8]), add(q, ray(a), 2.6), add(q, [1.4, 0.8])], R, { i: 4 }); }
    k.poly([[x0 - 4, cy - 4.5], [x0 + 2, cy - 5.6], [x0 + 5, cy - 3], [x0 - 1, cy - 2.6]], R, { i: 4, rim: false }); k.line([x0 - 7, cy - 1], [x0 + 6, cy - 2], R[2]);
  }, { sep: R[0], sepAll: true });
  k.part(() => { const ey = p.eye ?? 6; for (const [dx, sh] of [[5, 0], [8, -1]]) { const b = [x0 + dx, cy - 4], t = [x0 + dx + 0.5, cy - 4 - ey + sh]; k.line(b, t, R[2]); k.dot(t, VOID, 2, 2); k.px(add(t, [0.5, -0.5]), E.lure[3]); }
    k.line([x0 + 10, cy + 1], [x0 + 12, cy + 2.5], R[1]); }, { sep: R[0] });
  k.part(() => { for (let i = 0; i < 4; i++) crabLeg(k, [x0 - 6 + i * 3.4, cy + 3], [tipX(i, false), -lift(i, false)], R, 2, 0); }, { sep: R[0], sepAll: true });
  k.part(() => { const t = claw(k, [x0 + 8, cy + 1], p.ca ?? 10, p.open ?? 0, R, 2, 1.15); if (p.smear) k.smear([add(t, [-6, -14]), add(t, [-2, -7]), add(t, [1, 0])], [1, 3, 4]); }, { sep: R[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Lashtongue Toad
// Squat as a millstone, olive and warted, a throat like a bellows. It hops in heavy arcs and from across the room
// throws out a tongue twice its length.
function toadDraw(k, p) {
  const T = E.toad, TB = E.toadB, x = p.x || 0, h = p.h ?? 8, cr = p.cr || 0, tl = p.tl || 0, mo = p.mo || 0, leg = p.leg || 0, tilt = p.tilt || 0;
  const hd = [x + 8 - cr * 0.5, -h - 2.5 + cr * 0.3 - tilt * 0.12], mouth = add(hd, [7.5, 1.5]);
  // far legs
  k.part(() => { k.tube([[x + 6, -h + 2], [x + 8.5, -3], [x + 10, -0.5]], [2.8, 2.2, 1.8], T, { i: 2 }); k.poly([[x + 9, -1], [x + 13, -0.5], [x + 13, 0], [x + 8.5, 0]], T, { i: 1 });
    if (leg > 0.3) k.tube([[x - 6, -h + 1], [x - 12 - leg * 6, -h + 3 + leg * 4], [x - 17 - leg * 9, -h + 8 + leg * 3]], [4, 3, 2], T, { i: 1 }); }, { sep: T[0] });
  k.part(() => {
    k.ball([x - 2, -h], 11.5 + cr, 7.2 - cr * 0.6 + (p.puff || 0) * 0.3, T, { a: -tilt, i: 3, hi: true, fn: (u, v, t) => (v > 0.45 ? band(TB, t, 2) : undefined) });
    k.ball(hd, 7.4, 5.6, T, { a: -tilt * 0.5, i: 3, hi: true, fn: (u, v, t) => (v > 0.5 ? band(TB, t, 2) : undefined) });
    for (const [wx, wy] of [[-7, -5], [-2, -6.4], [3, -5.6], [-9, -2], [-4, -3]]) { k.dot([x + wx, -h + wy + cr * 0.4], T[4], 2, 1); k.px([x + wx, -h + wy + 1 + cr * 0.4], T[2]); }
    if (p.throat) k.ball(add(hd, [3, 4.5]), 2.4 + p.throat * 2.2, 1.8 + p.throat * 1.6, TB, { i: 3, hi: true });
    // the mouth: a long hinge line; open, a pink gape with the jaw dropped
    if (mo > 0) { k.poly([add(hd, [0, 1.4]), add(mouth, [0.5, -0.6]), add(mouth, [0, 1.5 + mo * 3]), add(hd, [1, 2.2 + mo * 2.4])], FN, { i: 1, rim: false }); k.poly([add(hd, [1, 2.4 + mo * 2.4]), add(mouth, [0, 1.6 + mo * 3]), add(mouth, [-1, 3.4 + mo * 3]), add(hd, [1, 4 + mo * 2.6])], TB, { i: 2 }); }
    k.line(add(hd, [-0.5, 1.3]), add(mouth, [0, -0.5]), T[0]);
    const ey = add(hd, [1.5, -4.6]); k.ball(ey, 2.8, 2.4, T, { i: 3 }); k.dot(add(ey, [0.5, -0.4]), E.frill[4], 3, 2); k.dot(add(ey, [0.5, -0.4]), VOID, 2, 1); k.px(add(ey, [-0.5, -1.4]), WHITE);
  }, { sep: T[0], sepAll: true });
  if (tl > 0) k.part(() => { const end = add(mouth, [tl, (p.droop || 0) + Math.sin(tl * 0.12) * 1.2]); k.tube([add(mouth, [-1, 1]), vlerp(mouth, end, 0.5), end], [2.8, 2.2, 2.2], FN, { i: 3 }); k.ball(end, 2.8, 2.4, FN, { i: 3, hi: true }); }, { sep: FN[0] });
  k.part(() => { // near hind leg: the haunch folded under, or thrown out behind in the jump
    if (leg > 0.3) { k.ball([x - 5, -h + 1], 5, 4.4, T, { i: 3 }); k.tube([[x - 7, -h + 2], [x - 13 - leg * 6, -h + 4 + leg * 4], [x - 19 - leg * 9, -h + 9 + leg * 3]], [4.4, 3.4, 2.4], T, { i: 2 }); k.poly([[x - 19 - leg * 9, -h + 8 + leg * 3], [x - 25 - leg * 10, -h + 9 + leg * 4], [x - 24 - leg * 10, -h + 11 + leg * 4], [x - 18 - leg * 9, -h + 10.5 + leg * 3]], T, { i: 2 }); }
    else { k.ball([x - 6, -h + 2 - cr * 0.3], 5.6, 5 - cr * 0.3, T, { i: 3, hi: true }); k.tube([[x - 2, -2.5], [x - 9, -1.6]], [3.4, 2.6], T, { i: 2 }); k.poly([[x - 3, -2], [x + 3, -1], [x + 4, 0], [x - 3, 0]], T, { i: 2 }); }
    k.tube([[x + 8, -h + 2.5], [x + 10.5 + cr * 0.5, -3], [x + 11, -0.6]], [3, 2.4, 2], T, { i: 2 }); k.poly([[x + 10, -1.4], [x + 15, -0.6], [x + 15, 0], [x + 9.5, 0]], T, { i: 2 });
  }, { sep: T[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Drowned Bosun
// A sailor the sea gave back: bloated blue-white, a knit cap, a striped jersey under a sodden coat, kelp in the
// buttonholes. He hurls barbed harpoons in long arcs and draws another from the bundle on his back.
function harpoon(k, a, u, n0 = 7, n1 = 19, smear = false) {
  const n = perp(u), b = add(a, u, -n0), t = add(a, u, n1);
  k.shaft(b, t, WOOD, { w: 2, i: 3 });
  const s = add(t, u, -1); k.tube([add(s, u, -2), s], [2.6, 2.6], IRON, { i: 3, flat: true });
  k.poly([add(s, n, -1.2), add(s, u, 6), add(s, n, 1.2)], IRON, { i: 4 }); k.poly([add(add(s, u, 1), n, -1), add(add(s, u, -1.5), n, -3), add(s, n, -1)], IRON, { i: 3 }); k.poly([add(add(s, u, 1), n, 1), add(add(s, u, -1.5), n, 3), add(s, n, 1)], IRON, { i: 3 });
  for (let j = 0; j < 3; j++) k.px(add(add(b, u, 1 + j * 1.5), n, 0), ZOMBIE_ROPE[2 + (j % 2)]);
  return add(s, u, 6);
}
const ZOMBIE_ROPE = E.barn;
function bosunHead(k, q, deg, p) {
  const L = loc(q, deg), D = E.drown, W = E.wool, jaw = p.jaw ?? 8, J = loc(L(1, 2), deg + jaw);
  k.poly([J(-2, -0.5), J(3.6, 0), J(3.2, 2.2), J(-1.5, 2)], D, { i: 3 });
  k.ball(L(0.6, -1), 4.2, 4.4, D, { a: deg, i: 3, hi: true });
  k.ball(L(3, 0.4), 1.8, 1.6, D, { i: 3 });                                            // swollen cheek and nose
  k.poly([L(0.5, 1.6), L(4, 1.4), J(3.4, 0.2), J(0, 0.4)], E.ink, { i: 1, rim: false }); // the slack mouth
  k.dot(L(2.2, -1.2), D[0], 2, 2); k.px(L(2.6, -1.2), D[4]);                            // a sunk eye, filmed white
  k.ball(L(-0.4, -3.4), 4.6, 2.8, W, { a: deg, i: 2, hi: true, cut: (u, v) => v > 0.55 }); k.tube([L(-4.6, -2), L(4, -2.4)], [2, 2], W, { i: 3 });
  k.dot(L(-4, -5.8), W[3], 2, 2);
  kelpStrip(k, L(-3.5, -1.4), 7, 1.5, E.kelp, 1.6); kelpStrip(k, L(-1, -1.6), 4, -1, E.kelp, 1.4);
}
const BOSUN = {
  d: { T: 17, UA: 9, FA: 8.5, TH: 11.5, SH: 11.5, ANK: 2.5, NK: 2.8, shD: 2.2, shN: -0.5, shF: 2 },
  tw: [8.6, 8.2, 10.4], aw: [3.8, 3.2, 2.6], lw: [4.6, 3.8, 3],
  R: { body: E.wool, arm: E.wool, leg: E.wool, skin: E.drown, hand: E.drown, foot: E.drown }, sep: E.wool[0],
  torsoFn: (s, u, t) => (s > 0.28 ? ((u | 0) % 3 === 0 ? E.wool[1] : band(E.barn, t, 3)) : undefined),
  back: (k, g, p) => { for (let j = 0; j < 3; j++) { const q = g.at(13, -5 + j * 1.4); k.shaft(add(q, g.u2, -11), add(add(q, g.u2, 11), g.f2, -2), WOOD, { w: 1.6, i: 2 }); k.px(add(add(q, g.u2, 11.5), g.f2, -2), IRON[4]); } k.tube([add(g.at(15, -4), [0, 0]), g.at(6, 4)], [1.6, 1.6], E.barn, { i: 2 }); },
  lower: (k, g, p) => { const a = g.at(1, -3.5), sw = p.sw || 0; k.poly([g.at(3, -5), a, add(a, [-3 - sw, 12]), add(a, [1 - sw * 0.6, 12.5]), g.at(1, 1)], E.wool, { i: 2 }); for (let j = 0; j < 3; j++) k.px(add(a, [-2 - sw + j * 1.3, 12 + (j % 2)]), E.wool[1]); },
  head: (k, g, p) => bosunHead(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.4, p),
  mid: (k, g, p) => { kelpStrip(k, g.at(13, 2), 6, 1, E.kelp, 1.6); k.tube([g.at(1.5, -4.3), g.at(1.5, 4.3)], [1.8, 1.8], E.barn, { i: 2 }); },
  weaponBack: (k, g, p) => { if (!p.hp) return; const u = ray(p.wa ?? -60), t = harpoon(k, g.armN.hand, u, 8, 18); k.mark('fire', t); },
  near: (k, g, p) => { if (p.smear) k.smear(p.smear, [1, 3, 4.4]); },
};
const bosBase = { hip: [0, 22], lean: 8, curl: 6, an: [14, 26], af: [-8, 18], hp: 1, wa: -64, fn: [3, 0, 0], ff: [-4, 0, 0], jaw: 8 };

// ------------------------------------------------------------------------------------------------ Lamprey
// A grey-violet length of gristle that humps along the floor like a caterpillar, rears up on itself and strikes
// with the round sucking mouth, a ring of hooked teeth, seven gill holes in a row behind it.
function lampreyDraw(k, p) {
  const R = E.eel, N = 14, ph = p.ph || 0, amp = p.amp ?? 2.5, rear = p.rear || 0, reach = p.reach || 0, pts = [];
  for (let i = 0; i < N; i++) { const t = i / (N - 1), hump = Math.max(0, Math.sin(Math.PI * 2 * (t * 1.6 - ph))) * amp * (1 - t * 0.7), r = t > 0.55 ? Math.pow((t - 0.55) / 0.45, 1.6) : 0;
    pts.push([lerp(-26, 10, t) + reach * Math.pow(t, 4) - rear * r * 0.35, -2.6 - hump - rear * r]); }
  const ws = pts.map((_, i) => { const t = i / (N - 1); return t < 0.2 ? lerp(1.6, 5, t / 0.2) : t > 0.9 ? 5.6 : lerp(5, 5.6, t); });
  k.part(() => { crest(k, pts.slice(1, 8).reverse().map((q) => add(q, [0, -2])).reverse(), 2.2, E.eel, { i: 2 }); }, { sep: R[0] });
  k.part(() => { k.tube(pts, ws, R, { i: 3, hi: true, fn: (s, u, t) => (s > 0.45 ? band(E.belly, t - 0.1, 1) : undefined) });
    for (let j = 0; j < 7; j++) { const q = vlerp(pts[N - 4], pts[N - 2], j / 6); k.px(add(q, [0, -0.5]), R[0]); }
  }, { sep: R[0], sepAll: true });
  k.part(() => { const hd = pts[N - 1], u = unit(pts[N - 2], hd), mo = p.mo || 0; const m = add(hd, u, 1.5);
    k.ball(m, 2 + mo, 3.4 + mo * 1.2, FN, { a: Math.atan2(u[1], u[0]) * 180 / Math.PI, i: 2 });
    if (mo > 0.2) { k.ball(m, 1 + mo * 0.6, 2 + mo * 0.8, E.ink, { a: Math.atan2(u[1], u[0]) * 180 / Math.PI, i: 1 }); for (let j = 0; j < 6; j++) k.px(add(m, rot([Math.cos(j) * (1.4 + mo), Math.sin(j) * (2.6 + mo)], 0)), E.barn[4]); }
    k.px(add(add(hd, u, -3), perp(u), -2), E.lure[2]); if (p.smear) k.smear([add(m, u, -16), add(m, u, -8), add(m, u, 1)], [1, 3, 4]); }, { sep: INK });
}
const rot = (v, d) => { const a = rad(d), c = Math.cos(a), s2 = Math.sin(a); return [v[0] * c - v[1] * s2, v[0] * s2 + v[1] * c]; };

// ------------------------------------------------------------------------------------------------ Bloat
// A pufferfish gone up into the damp air of the vaults, paddling along on little fins. Close to him it swells
// round as a bell and throws its spines out in every direction.
function bloatDraw(k, p) {
  const r = p.r ?? 6, cy = -r - 1, sp = p.sp ?? 1, ph = p.ph || 0, Y = E.scaleB, Sp = E.shell;
  k.part(() => { k.poly([[-r + 1, cy], [-r - 5, cy - 4 - Math.sin(ph * 6.28) * 1.5], [-r - 3.5, cy], [-r - 5, cy + 4 + Math.sin(ph * 6.28) * 1.5]], FN, { i: 2 }); }, { sep: FN[0] });
  k.part(() => {
    k.ball([0, cy], r, r * 0.9, Y, { i: 3, hi: true, fn: (u, v, t) => (v > 0.4 ? band(E.belly, t, 3) : (Math.floor((u + 1) * 3.2) + Math.floor((v + 1) * 2.6)) % 3 === 0 && v < 0.2 && t < 0.8 ? Sp[3] : undefined) });
    for (let j = 0; j < 14; j++) { const a = -180 + j * (360 / 14) + 6, d = ray(a), b = add([0, cy], [d[0] * r * 0.92, d[1] * r * 0.82]); if (a > -40 && a < 40 && j % 2) continue; k.line(b, add(b, d, sp), j % 2 ? E.barn[3] : E.barn[4]); }
    const ey = [r * 0.45, cy - r * 0.3]; k.dot(ey, WHITE, 3, 3); k.dot(add(ey, [0.5, 0.5]), VOID, 2, 2);
    k.dot([r - 0.5, cy + r * 0.2], FN[2], 2, 2); k.px([r, cy + r * 0.2], E.ink[0]);
    k.poly([[r * 0.1, cy + r * 0.2], [-r * 0.3 - 3, cy + r * 0.25 + Math.sin(ph * 6.28) * 2.5], [-r * 0.2, cy + r * 0.45]], FN, { i: 3 });
  }, { sep: Y[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Bell Hermit
// A crab that crawled into a cracked bronze bell (the castle's own device) and stayed. Blows ring off the bronze
// while it is shut in; it comes out to drum on the lip, and the toll rolls along the floor at him.
function bellShape(k, p) {
  const sh = p.shake || 0, R = BRZ, X = (x) => x + sh;
  // profile of a bell on its side: rounded crown at the back, the waist, the flare and a thick lip at the mouth
  const top = [[X(-13), -6], [X(-12), -9.6], [X(-9), -11], [X(-4), -11.2], [X(0), -12], [X(3), -13.6], [X(5.4), -15.6], [X(7.4), -16.4]];
  const pts = [...top, [X(7.6), 0], [X(-12), 0], [X(-13.4), -2.6]];
  k.poly(pts, R, { fn: (x, y, e) => { const Y = y - k.F.oy, Xp = x - k.F.ox - sh; const v = 1 - (-Y) / 16; let i0 = v < 0.22 ? 5 : v < 0.45 ? 4 : v < 0.8 ? 3 : 2; if (e > 0) i0 = 6; if (e < 0) i0 = 1;
    if ((Xp > -8 && Xp < -4 && Y > -8 && Y < -5) || (Xp > 1 && Xp < 3.5 && Y > -5 && Y < -2)) return VG[clamp(i0 - 2, 0, 2)]; return R[i0]; } });
  for (const bx of [-9.5, -3.5]) k.line([X(bx), -10.6], [X(bx), -0.6], R[2]);
  k.line([X(-9), -10.6], [X(-9), -1], R[5]); k.line([X(-3), -11], [X(-3), -1], R[5]);
  k.tube([[X(5.6), -15.8], [X(5.6), -0.4]], [3.2, 3.2], R, { i: 4, flat: true });                     // the lip
  k.ball([X(-14), -5.6], 2.6, 3, R, { i: 3 }); k.ball([X(-16), -5.6], 1.6, 2.2, R, { i: 2, cut: (u, v) => u * u + v * v < 0.2 }); // the crown and its loop
  k.line([X(-1), -11.6], [X(1), -7], R[0]); k.line([X(1), -7], [X(-0.5), -4], R[0]);
}
function hermitDraw(k, p) {
  const out = p.out || 0, R = E.crab, sh = p.shake || 0, mx = 6 + sh;
  if (out > 0) k.part(() => { for (let i = 0; i < 3; i++) { const r = [mx - 1, -3 - i * 2.4], tp = [mx + 3 + out * (5 + i * 2.5) + Math.sin((p.ph || 0) * 6.28 + i) * 1.5 * (p.step || 0), -Math.max(0, Math.cos((p.ph || 0) * 6.28 + i * 2)) * 2 * (p.step || 0)]; crabLeg(k, r, tp, R, 1, -1); } }, { sep: R[0] });
  k.part(() => bellShape(k, p), { sep: BRZ[0], sepAll: true });
  k.part(() => { k.poly([[mx + 0.8, -15], [mx + 2.6, -14], [mx + 2.6, -0.6], [mx + 0.8, -0.6]], E.ink, { i: 1, rim: false }); }, {});
  if (out > 0) k.part(() => {
    const ex = mx + 1 + out * 2; for (const [dy, l] of [[-10, 6], [-8, 7]]) { const t = [ex + out * 2, dy - l * out]; k.line([ex - 1, dy], t, R[3]); k.dot(t, VOID, 2, 2); k.px(add(t, [0.5, -0.5]), E.lure[3]); }
    for (let i = 0; i < 3; i++) { const r = [mx, -2.6 - i * 2.6], tp = [mx + 4 + out * (6 + i * 2.5) + Math.sin((p.ph || 0) * 6.28 + i + 3) * 1.5 * (p.step || 0), -Math.max(0, Math.cos((p.ph || 0) * 6.28 + i * 2 + 3)) * 2 * (p.step || 0)]; crabLeg(k, r, tp, R, 2, -1); }
    const t = claw(k, [mx + 1, -7], p.ca ?? 0, p.open ?? 10, R, 2, 0.8 * out + 0.2); if (p.smear) k.smear([add(t, [-3, -10]), add(t, [-1, -5]), add(t, [0.5, 0])], [1, 2.6, 3.4]);
  }, { sep: R[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Storm Eel
// Long and flat, nearly black, a row of pale spots down its side that brighten as it gathers a charge. It swims the
// wet air of the aqueduct in waves and lets the charge go all round itself.
function eelDraw(k, p) {
  const R = E.eel, N = 16, ph = p.ph || 0, ch = p.ch || 0, amp = p.amp ?? 3, pts = [];
  for (let i = 0; i < N; i++) { const t = i / (N - 1); pts.push([lerp(-24, 16, t), -7 + Math.sin((t * 1.3 - ph) * Math.PI * 2) * amp * (0.35 + (1 - t) * 0.65)]); }
  const ws = pts.map((_, i) => { const t = i / (N - 1); return t < 0.15 ? lerp(1.2, 4.4, t / 0.15) : lerp(4.4, 5, t); });
  k.part(() => { const top = pts.slice(2, N - 3).map((q) => add(q, [0, -2])), bot = pts.slice(2, N - 3).map((q) => add(q, [0, 2])).reverse();
    k.poly([...top, ...top.slice().reverse().map((q, j) => add(q, [0, -2.2 - Math.sin(j * 1.7) * 0.6]))], R, { i: 1 }); k.poly([...bot, ...bot.slice().reverse().map((q) => add(q, [0, 2.2]))], R, { i: 1 }); }, { sep: R[0] });
  k.part(() => { k.tube(pts, ws, R, { i: 3, hi: true, fn: (s, u, t) => (s > 0.5 ? E.belly[2] : undefined) });
    for (let j = 3; j < N - 2; j += 2) { const q = pts[j]; k.dot(q, ch > 0.5 ? E.bolt[3] : ch > 0 ? E.bolt[2] : E.bolt[1], j % 4 === 1 ? 2 : 1, 1); } }, { sep: R[0], sepAll: true });
  k.part(() => { const hd = pts[N - 1], u = unit(pts[N - 3], hd); k.ball(add(hd, u, 1), 3.4, 2.6, R, { a: Math.atan2(u[1], u[0]) * 180 / Math.PI, i: 3, hi: true }); k.line(add(hd, u, 1), add(hd, u, 4.2), R[0]); k.px(add(add(hd, u, 1.5), perp(u), -1), ch > 0 ? E.bolt[3] : E.lure[2]);
    if (ch > 0.3) for (let j = 0; j < 4 + ch * 4; j++) { const q = pts[(j * 5 + Math.round(ph * 7)) % N], a = j * 77 + ph * 360, d = ray(a), m = add(q, d, 4 + ch * 4), e = add(m, ray(a + 50), 3 + ch * 3); k.line(add(q, d, 2.5), m, E.bolt[2]); k.line(m, e, E.bolt[ch > 0.8 ? 3 : 2]); } }, { sep: INK });
}

// ------------------------------------------------------------------------------------------------ Lure Angler
// A deep-water angler walking the dry stone on two stumps of fin, the lantern on its brow swaying to draw him in.
// Up close the jaw drops open like a trapdoor of needles and it throws itself forward.
function anglerDraw(k, p) {
  const R = E.eel, hy = p.hy ?? 14, x = p.x || 0, jaw = p.jaw || 0, tilt = p.tilt || 0, c = [x, -hy], L = loc(c, -tilt);
  const lw = 2.6, legN = p.fn || [3, 0], legF = p.ff || [-3, 0];
  k.part(() => { k.tube([L(-2, 6), [legF[0], -legF[1] - 2]], [3.6, 3], R, { i: 1 }); k.poly([[legF[0] - 2, -legF[1]], [legF[0] + 4, -legF[1]], [legF[0] + 3, -legF[1] - 2.4]], R, { i: 1 }); k.poly([L(-10, -1), L(-17, -7), L(-15, 0), L(-17, 6)], FN, { i: 1 }); }, { sep: R[0] });
  k.part(() => { // the lower jaw hinged far back, swinging down
    const J = loc(L(-4, 3), -tilt + jaw); k.poly([J(0, -1), J(15, -2), J(15.5, 0), J(12, 4), J(0, 4)], R, { i: 2 });
    for (let j = 0; j < 5; j++) k.line(J(3 + j * 2.6, -1.4), J(3.4 + j * 2.6, -4 - (j % 2) * 1.5), E.barn[j % 2 ? 3 : 4]);
    if (jaw > 8) k.poly([L(-4, 2), L(11, 1.5), J(14, -1.5), J(0, -0.5)], E.ink, { i: 1, rim: false });
  }, { sep: R[0] });
  k.part(() => { k.ball(L(0, -1), 11, 8.4, R, { a: -tilt, i: 3, hi: true, cut: (u, v) => jaw > 8 && v > 0.35 && u > -0.3, fn: (u, v, t) => (v > 0.55 ? band(E.belly, t - 0.2, 1) : undefined) });
    if (jaw <= 8) k.line(L(-4, 2.6), L(10.5, 1.4), R[0]);
    for (let j = 0; j < 5; j++) k.line(L(1 + j * 2.4, 1.4), L(1.4 + j * 2.4, 3.6 - (j % 2) * 0.6), E.barn[4]);
    const ey = L(4, -4.6); k.dot(ey, E.lure[2], 2, 2); k.px(ey, VOID); k.poly([L(-5, 2), L(-8, 6), L(-3, 4)], FN, { i: 2 });
  }, { sep: R[0], sepAll: true });
  k.part(() => { const a = p.lure ?? -30, root = L(2, -8.6), m = add(root, ray(a - 40 - tilt), 7), bulb = add(m, ray(a + 30 - tilt), 6 + (p.lb || 0)); k.tube([root, m, bulb], [1.6, 1.4, 1.2], R, { i: 2 });
    k.glow(bulb, 5 + (p.lg || 0) * 2, E.lure[1], 0.6 + (p.lg || 0) * 0.2); k.ball(bulb, 2, 2, E.lure, { i: 2, hi: true }); k.mark('lure', bulb); }, { sep: INK });
  k.part(() => { k.tube([L(-1, 6.5), [legN[0], -legN[1] - 2]], [4, 3.2], R, { i: 2 }); k.poly([[legN[0] - 2, -legN[1]], [legN[0] + 5, -legN[1]], [legN[0] + 3, -legN[1] - 2.6]], R, { i: 2 }); if (p.smear) k.smear([L(-2, 14), L(10, 10), L(17, 2)], [1, 3, 4]); }, { sep: R[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Cistern Octopus
// It clings to the vault of the cistern with half its arms and lets the other two hang; it squirts ink down at him
// and whips a hanging arm across. Knocked down, it walks the floor on its arms and slaps.
function tentacle(k, pts, w0, R, i0, suck = true) { k.tube(pts, pts.map((_, j) => lerp(w0, 1, j / (pts.length - 1))), R, { i: i0 }); if (suck) for (let j = 1; j < pts.length - 1; j++) k.px(add(pts[j], [0, 1]), E.belly[3]); }
function curl(a, d0, n, len0, bend) { const pts = [a]; let ang = d0; for (let j = 0; j < n; j++) { ang += bend * (j / n); pts.push(add(pts[pts.length - 1], ray(ang), len0)); } return pts; }
function octoDraw(k, p) {
  const R = E.fin, ph = p.ph || 0, sq = p.sq || 0;
  if (p.floor) {
    const top = -(p.hy ?? 14);
    k.part(() => { for (const [d0, b] of [[200, 30], [-20, -30], [170, 50]]) tentacle(k, curl([0, top + 8], d0 + Math.sin(ph * 6.28) * 6, 6, 3, b), 3, R, 1, false); }, { sep: R[0] });
    k.part(() => { k.ball([-1, top], 7 - sq, 8 + sq, R, { a: -14, i: 3, hi: true }); k.dot([4, top + 4], E.lure[3], 2, 1); k.px([5, top + 4], VOID); k.tube([[-6, top + 3], [-9, top + 5]], [2, 1.6], R, { i: 2 }); }, { sep: R[0], sepAll: true });
    k.part(() => { for (const [x0, d0, b] of [[3, 30 + Math.sin(ph * 6.28) * 10, -40], [-4, 160 - Math.sin(ph * 6.28) * 10, 40]]) tentacle(k, curl([x0, top + 9], d0, 6, 2.8, b), 3.4, R, 2); if (p.slap) tentacle(k, curl([4, top + 6], p.slap, 7, 3.4, 18), 3.6, R, 3); if (p.smear) k.smear(p.smear, [1, 3, 4]); }, { sep: R[0], sepAll: true });
    return;
  }
  const H = 30;
  k.part(() => { for (const [x0, d0, b] of [[-3, 190, -60], [3, -10, 60], [-1, 220, 70], [1, -40, -70]]) tentacle(k, curl([x0, -H + 4], d0 + Math.sin((ph + x0 * 0.1) * 6.28) * 5, 5, 2.6, b), 2.8, R, 1, false); }, { sep: R[0] });
  k.part(() => { k.ball([0, -H + 13 + sq], 6.2 - sq * 0.6, 8.6 + sq, R, { i: 3, hi: true }); for (const sd of [-1, 1]) { k.dot([sd * 3.6, -H + 7], E.lure[3], 2, 1); k.px([sd * 3.6 + 0.5 * sd, -H + 7], VOID); } k.tube([[5, -H + 10], [8, -H + 13 + (p.siph || 0)]], [2.2, 1.8], R, { i: 2 }); k.mark('fire', [8, -H + 14 + (p.siph || 0)]); }, { sep: R[0], sepAll: true });
  k.part(() => { const s1 = Math.sin(ph * 6.28) * 10; tentacle(k, p.lash ? curl([3, -H + 6], p.lash, 8, 3.6, -20) : curl([3, -H + 6], 80 + s1, 8, 2.6, 60), 3.2, R, 2); tentacle(k, curl([-3, -H + 6], 100 - s1, 8, 2.6, -50), 3.2, R, 2); if (p.smear) k.smear(p.smear, [1, 3, 4]); }, { sep: R[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Tide Priest
// A catfish-headed priest of the cistern in a robe hung with net and kelp, long barbels swinging, a staff of
// driftwood crowned with a conch. He drives the staff into the stone and the water comes up under him.
function priestHead(k, q, deg, p) {
  const L = loc(q, deg), R = E.gill;
  k.ball(L(0, -1), 4.6, 4, R, { a: deg, i: 2, hi: true }); k.poly([L(1, -3.6), L(7, -1.4), L(7, 1), L(1, 1.6)], R, { i: 2 });
  k.line(L(2, 0.6), L(7, 0.4), R[0]); k.dot(L(3, -2.4), E.lure[3], 2, 1); k.px(L(3.5, -2.4), VOID);
  const sw = p.sw || 0; k.tube([L(6, 0.8), L(8 - sw * 0.3, 5), L(7 - sw, 10)], [1.2, 1, 0.8], FN, { i: 3 }); k.tube([L(4, 1.2), L(4.5 - sw * 0.3, 6), L(3 - sw, 9)], [1.2, 1, 0.8], FN, { i: 2 });
  k.ball(L(-1.5, -2.8), 5.6, 4.6, E.kelp, { a: deg, i: 2, hi: true, cut: (u, v) => u > 0.35 && v > -0.4 }); for (let j = 0; j < 4; j++) k.px(L(-4 + j * 2, -4 + (j % 2)), E.barn[2]);
}
function staff(k, h, wa, o = {}) { const u = ray(wa), n = perp(u), b = add(h, u, -(o.back ?? 18)), t = add(h, u, o.fwd ?? 14);
  k.tube([b, vlerp(b, t, 0.5), t], [2.2, 2.4, 2.4], WOOD, { i: 3 });
  // a crown of branching coral bound on with cord, a shell hanging off it
  const c = add(t, u, 2); for (const [a, l, br] of [[0, 7, 18], [-28, 6, -20], [26, 6, 22]]) { const d = ray(wa + a), e = add(c, d, l); k.tube([add(t, u, -1), e], [2, 1.4], FN, { i: 3 }); k.tube([add(c, d, l * 0.5), add(add(c, d, l * 0.5), ray(wa + a + br * 2), 3)], [1.4, 1], FN, { i: 4 }); k.px(e, FN[5]); }
  k.tube([add(t, u, -3), add(t, u, -1)], [3.2, 3.2], E.barn, { i: 2, flat: true });
  k.line(add(t, n, 1.5), add(add(t, n, 1.5), [0, 4]), E.barn[2]); k.ball(add(add(t, n, 1.5), [0, 5.5]), 1.6, 1.4, E.barn, { i: 3 }); return add(c, u, 4); }
const PRIEST = {
  d: { T: 18, UA: 9, FA: 8.5, TH: 12, SH: 12, ANK: 2, NK: 2.5, shD: 2.5 },
  tw: [10, 9, 11], aw: [4.4, 3.6, 2.4], lw: [5, 4, 3], legs: false,
  R: { body: E.kelp, arm: E.kelp, fore: E.kelp, skin: E.gill, hand: E.gill }, sep: E.kelp[0],
  torsoFn: (s, u, t, x, y) => ((x + y) % 5 === 0 && t > 0.3 ? E.barn[1] : undefined),
  lower: (k, g, p) => { const sw = p.sw || 0, a = g.at(3, 0); k.poly([g.at(4, -5.2), g.at(4, 5.4), [a[0] + 9 + sw * 0.3, -0.5], [a[0] - 9 - sw, -0.5]], E.kelp, { i: 2, fn: (x, y, e) => ((x * 3 + y) % 7 === 0 ? E.barn[1] : e > 0 ? E.kelp[3] : e < 0 ? E.kelp[1] : ((x - y) % 6 === 0 ? E.kelp[1] : E.kelp[2])) }); for (let j = 0; j < 6; j++) kelpStrip(k, [a[0] - 8 + j * 3.2 - sw, -1.5], 2 + (j % 3), sw * 0.3, E.kelp, 1.6); },
  head: (k, g, p) => priestHead(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.4, p),
  weaponBack: (k, g, p) => { const c = staff(k, g.armN.hand, p.wa ?? -80); k.mark('fire', c); if (p.glow) { k.glow(c, 6 + p.glow * 2, E.water[3], 0.6); k.ball(c, 1.6 + p.glow, 1.6 + p.glow, E.water, { i: 3, hi: true }); } },
};
const priBase = { hip: [0, 24], lean: 4, curl: 4, anT: [8, 20], wa: -84, af: [-10, 30], fn: [3, 0, 0], ff: [-3, 0, 0] };

// ------------------------------------------------------------------------------------------------ Barnacle Knight
// A knight who went down with the sluice gates and came up crusted: a great helm grown over with barnacles, mail gone
// to rust, kelp for a surcoat, and the anchor of the cistern barge carried on his shoulder. He brings it down over
// his head onto the stone in front of him, and the floor shakes.
function anchor(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), ring = add(h, u, -8), crown = add(h, u, 24);
  k.tube([ring, crown], [4.4, 5], IRON, { i: 2, flat: true, hi: true });
  k.shaft(add(add(h, u, -5), n, -7), add(add(h, u, -5), n, 7), IRON, { w: 3, i: 2 }); for (const sd of [-1, 1]) k.dot(add(add(h, u, -5), n, 7.5 * sd), IRON[3], 2, 2);
  k.ball(add(ring, u, -2.5), 3, 3, IRON, { i: 3, cut: (a, b) => a * a + b * b < 0.22 });
  for (const sd of [-1, 1]) { const a = [add(crown, n, 0), add(add(crown, u, -0.5), n, 7 * sd), add(add(crown, u, -8), n, 12 * sd)]; k.tube(a, [5, 4.2, 3.2], IRON, { i: 2, hi: true }); const f = a[2];
    k.poly([add(add(f, u, 3), n, 0.5 * sd), add(add(f, u, -5), n, 3.6 * sd), add(add(f, u, -2), n, -2.6 * sd)], IRON, { i: 3 }); }
  k.ball(add(crown, u, 1.5), 2.6, 2.6, IRON, { i: 3 });
  for (const t of [0.25, 0.5, 0.78]) k.dot(add(vlerp(ring, crown, t), n, 1), ZOMBIE_RUST[2], 2, 2);
  for (const sd of [-1, 1]) { const q = add(add(crown, u, -3), n, 9 * sd); k.dot(q, E.barn[3], 2, 2); k.px(add(q, [0.5, -0.5]), E.barn[4]); }
  return crown;
}
const ZOMBIE_RUST = [C0('#2e1612'), C0('#5a2c18'), C0('#8a4a22'), C0('#b86c2c'), C0('#dc9a48')];
function helm(k, q, deg) { const L = loc(q, deg);
  k.poly([L(-5, 2), L(-5.4, -6), L(-3, -9), L(3, -9.4), L(6, -7), L(6.4, 2.4), L(-4, 3)], ZH, { i: 3, fn: (x, y, e) => e > 0 ? ZH[4] : e < 0 ? ZH[1] : undefined });
  k.line(L(1, -3.2), L(6, -3.2), VOID); k.line(L(1, -2.2), L(5.6, -2.2), ZH[1]); for (const x of [3, 5]) k.px(L(x, 0.4), VOID);
  for (const [x, y] of [[-4, -8], [-1, -9.6], [2, -9.6], [-5, -4], [4.4, -8.2]]) { k.dot(L(x, y), E.barn[3], 2, 2); k.px(L(x + 0.5, y - 0.5), E.barn[4]); k.px(L(x, y + 0.5), E.barn[1]); }
  k.dot(L(-3, 0), ZOMBIE_RUST[2], 2, 2); kelpStrip(k, L(-5, -5), 9, 2, E.kelp, 1.8);
}
const KNIGHT = {
  d: { T: 19, UA: 10, FA: 9.5, TH: 13, SH: 13, ANK: 3, NK: 1.5, shD: 3, shN: -0.5, shF: 2.5 },
  tw: [13, 12, 15.5], aw: [6, 5, 4.4], lw: [7, 5.8, 4.8],
  R: { body: ZH, arm: ZH, leg: ZH, skin: ZH, hand: ZH, foot: ZH }, sep: ZH[0],
  torsoFn: (s, u, t, x, y) => ((x * 7 + y * 3) % 11 === 0 ? ZOMBIE_RUST[2] : (y % 4 === 0 && s < 0.2 ? ZH[1] : undefined)),
  lower: (k, g, p) => { const a = g.at(1, 0), sw = p.sw || 0; k.poly([g.at(2.5, -6.4), g.at(2.5, 6.6), [a[0] + 6, a[1] + 10], [a[0] - 6 - sw, a[1] + 11]], E.kelp, { i: 2 }); for (let j = 0; j < 4; j++) kelpStrip(k, [a[0] - 5 + j * 3.4 - sw, a[1] + 10], 3 + (j % 2) * 2, sw * 0.4, E.kelp, 1.8); },
  mid: (k, g, p) => { for (const [u, v] of [[16, -4], [17.5, 2], [12, -5.4]]) { const q = g.at(u, v); k.dot(q, E.barn[3], 2, 2); k.px(add(q, [0.5, -0.5]), E.barn[4]); } },
  head: (k, g, p) => helm(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.3),
  foot: (k, a, pitch, far) => { const u = ray(pitch), n = perp(u); k.poly([add(a, u, -3), add(add(a, u, -3), n, -2), add(add(a, u, 4), n, -1), add(add(a, u, 6), n, 1.8), add(add(a, u, -3), n, 1.8)], ZH, { i: far ? 1 : 2 }); },
  weaponBack: (k, g, p) => { if (p.drop !== undefined) { anchor(k, [p.drop, -2], 178); return; } const c = anchor(k, g.armN.hand, p.wa ?? 200); k.mark('fire', c); if (p.smear) k.smear(p.smear, [1, 4, 6]); },
};
const kniBase = { hip: [0, 27], lean: 3, curl: 2, anT: [11, 30], wa: 78, fn: [5, 0, 0], ff: [-5, 0, 0] };

Object.assign(KINDS, {
  merrow: {
    name: 'Merrow Spearman', cell: [128, 96, 56, 84], base: merBase, draw: MERROW_DRAW,
    anims() {
      const b = merBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: tween([fr(14, {}), fr(14, { hip: [0, H - 0.6], lean: 5, anT: [8, 25.6], ha: 4, sw: 1 }), fr(14, { hip: [0, H - 0.4], anT: [8.4, 25.8], ha: 2, jaw: 6 }), fr(14, { hip: [0, H - 0.1], sw: -1 })], 0, true) },
        move: walkBiped({ ...b, wa: -40, anT: [10, 26] }, { stride: 11, lift: 3.5, bob: 1, swing: 0, n: 8, dur: 6, extra: (t) => ({ wa: -40 + 3 * Math.sin(t * 12.56), anT: [10, 26 - Math.abs(Math.cos(t * 6.28))], sw: 2 * Math.sin(t * 6.28) }) }),
        attack: { hit: [4, 5], box: [12, -34, 40, 10], frames: [
          fr(6, { lean: 6, anT: [8, 27], wa: -8, sw: 1 }),
          fr(8, { hip: [-3, H - 1], lean: -6, curl: -2, anT: [-3, 28], wa: -2, fn: [5, 0, 0], ff: [-7, 0, 0], ha: -6, sw: 3 }),
          fr(5, { hip: [-3.5, H - 1.5], lean: -8, curl: -3, anT: [-5, 28.5], wa: -3, fn: [5, 0, 0], ff: [-7.5, 0, 0], ha: -8, jaw: 10, sw: 3 }),
          fr(3, { hip: [-3.5, H - 1.5], lean: -8, curl: -3, anT: [-5.5, 28.5], wa: -3, fn: [5, 0, 0], ff: [-7.5, 0, 0], ha: -8, jaw: 12, sw: 3, hx: -0.5 }),
          fr(2, { hip: [5, H - 2], lean: 16, curl: 4, anT: [21, 29], wa: 0, fn: [14, 0, 0], ff: [-5, 0, 18], jaw: 14, smear: 1, sw: -3 }),
          fr(8, { hip: [7, H - 2.5], lean: 20, curl: 4, anT: [25, 28.5], wa: 2, fn: [15, 0, 0], ff: [-5, 0, 22], jaw: 10, sw: -4 }),
          fr(8, { hip: [4, H - 1], lean: 10, anT: [14, 27.5], wa: -16, fn: [11, 0, 0], ff: [-4, 0, 0], sw: -1 }),
          fr(8, { hip: [1, H], lean: 5, anT: [9, 26.5], wa: -50, fn: [6, 0, 0], ff: [-4, 0, 0] }),
        ] },
        hurt: { frames: [fr(3, { hip: [-2, H], lean: -10, curl: -6, ha: -16, jaw: 14, anT: [4, 28], wa: -70 }), fr(7, { hip: [-3, H - 0.5], lean: -14, curl: -8, ha: -20, jaw: 18, anT: [2, 29], wa: -76, fn: [4, 1, -10], ff: [-6, 0, 0] }), fr(6, { hip: [-1, H], lean: 2, ha: -4 })] },
        death: { frames: [
          fr(4, { hip: [-2, H], lean: -14, curl: -10, ha: -24, jaw: 18, anT: [2, 30], wa: -80 }),
          fr(6, { hip: [-3, H - 4], lean: 4, curl: 10, ha: 10, jaw: 10, an: [20, 20], af: [10, 20], anT: null, fn: [3, 0, 0], ff: [-6, 0, 0], drop: 10 }),
          fr(6, { hip: [-3, 11], lean: 26, curl: 14, ha: 16, jaw: 6, an: [30, 20], af: [24, 20], anT: null, fn: [-6, 0, 0], ff: [-9, 0, 0], drop: 10 }),
          fr(4, { hip: [-6, 5], lean: -60, curl: -10, ha: -20, jaw: 12, an: [150, 20], af: [130, 20], anT: null, fn: [8, 1, 0], ff: [5, 1, 0], drop: 10 }),
          fr(4, { hip: [-8, 4], lean: -88, curl: 0, ha: -30, jaw: 16, an: [170, 10], af: [150, 10], anT: null, fn: [12, 0.5, -10], ff: [9, 0.5, -10], drop: 10 }),
          fr(30, { hip: [-8, 4], lean: -90, curl: 0, ha: -32, jaw: 14, an: [172, 10], af: [152, 10], anT: null, fn: [13, 0.5, -10], ff: [10, 0.5, -10], drop: 10 }),
          ...fade(fr(5, { hip: [-8, 4], lean: -90, curl: 0, ha: -32, jaw: 14, an: [172, 10], af: [152, 10], anT: null, fn: [13, 0.5, -10], ff: [10, 0.5, -10], drop: 10 })),
        ] },
      };
    },
  },
  sluicecrab: {
    name: 'Sluice Crab', cell: [80, 56, 40, 46], base: { h: 9, ca: 12, open: 0, eye: 6, step: 0 }, draw: crabDraw,
    anims() {
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(8, { h: 8.6, open: 14, eye: 6.5 }), fr(10, { h: 8.8, open: 4, ca: 8, eye: 6 }), fr(12, { h: 9.2, eye: 5.6, caF: 16 })] },
        move: { loop: true, speed: 1.1, frames: cycle(6, 4, (t) => ({ ph: t, step: 1, h: 9 + Math.sin(t * 12.56) * 0.5, ca: 14 + Math.sin(t * 6.28) * 6, open: 6 })) },
        guard: { loop: true, frames: [fr(4, { ca: -40, caF: -36, open: 4, h: 8, eye: 3 }), fr(30, { ca: -58, caF: -50, open: 0, h: 7.6, eye: 2 })] },
        attack: { hit: [4, 5], box: [6, -22, 26, 22], frames: [
          fr(5, { ca: -30, open: 20, h: 9.5, eye: 7 }), fr(8, { ca: -78, open: 46, h: 10.5, eye: 7, x: -1.5 }), fr(4, { ca: -82, open: 50, h: 10.8, eye: 7.5, x: -2 }),
          fr(3, { ca: -84, open: 52, h: 10.8, eye: 7.5, x: -2.5 }), fr(2, { ca: 24, open: 0, h: 8, eye: 5, x: 2, smear: 1 }), fr(8, { ca: 30, open: 0, h: 7.8, eye: 5, x: 2 }), fr(8, { ca: 16, open: 8, h: 8.6 }),
        ] },
        hurt: { frames: [fr(3, { h: 10, ca: -10, open: 30, eye: 2, x: -2 }), fr(7, { h: 9.4, ca: 0, open: 20, eye: 1, x: -3 }), fr(5, { h: 9, eye: 4 })] },
        death: { frames: [fr(4, { h: 11, ca: -40, open: 40, eye: 2, x: -2 }), fr(3, { h: 13, ca: -60, open: 40, eye: 1, x: -3 }), fr(5, { back: 1, curl: 0 }), fr(5, { back: 1, curl: 1.5 }), fr(5, { back: 1, curl: 3 }), fr(5, { back: 1, curl: 4.5 }), fr(24, { back: 1, curl: 6 }), ...fade(fr(5, { back: 1, curl: 6 }))] },
      };
    },
  },
  lashtoad: {
    name: 'Lashtongue Toad', cell: [128, 56, 40, 48], base: { h: 8 }, draw: toadDraw,
    anims() {
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(8, { throat: 0.6 }), fr(8, { throat: 1 }), fr(10, { throat: 0.3, h: 7.8 })] },
        crouch: { frames: [fr(5, { cr: 1.5, h: 6.6 }), fr(6, { cr: 2.5, h: 5.6, tilt: -6 })] },
        air: { loop: true, frames: [fr(6, { h: 10, tilt: 14, leg: 1, mo: 0.1 }), fr(6, { h: 10, tilt: 6, leg: 0.6 })] },
        land: { frames: [fr(4, { h: 5.4, cr: 2.6, tilt: -4 }), fr(6, { h: 7, cr: 1 }), fr(4, {})] },
        attack: { hit: [5, 6, 7], box: [14, -16, 58, 10], frames: [
          fr(6, { throat: 1, h: 8.4, tilt: -4 }), fr(8, { throat: 1.6, h: 9, tilt: -10, mo: 0.2 }), fr(4, { throat: 1.8, h: 9.2, tilt: -12, mo: 0.4 }),
          fr(2, { throat: 0.6, h: 8.4, tilt: -2, mo: 1, tl: 14 }), fr(2, { throat: 0.2, h: 8, tilt: 2, mo: 1, tl: 34, droop: 1 }), fr(3, { h: 8, tilt: 3, mo: 1, tl: 56, droop: 2 }), fr(5, { h: 8, tilt: 3, mo: 1, tl: 62, droop: 3 }),
          fr(3, { h: 8, tilt: 2, mo: 1, tl: 44, droop: 3 }), fr(3, { h: 8, mo: 0.8, tl: 20, droop: 2 }), fr(6, { mo: 0.4, tl: 4 }), fr(8, { throat: 0.4 }),
        ] },
        hurt: { frames: [fr(3, { h: 9, tilt: -16, mo: 0.6, x: -1 }), fr(7, { h: 8.6, tilt: -10, mo: 0.4, x: -2, throat: 0.6 }), fr(5, {})] },
        death: { frames: [fr(4, { h: 10, tilt: -20, mo: 1 }), fr(5, { h: 6, tilt: -4, mo: 0.8, cr: 2 }), fr(6, { h: 4.4, tilt: 0, mo: 0.6, cr: 3.4, tl: 8, droop: 4 }), fr(30, { h: 4.2, cr: 3.6, mo: 0.5, tl: 9, droop: 5 }), ...fade(fr(5, { h: 4.2, cr: 3.6, mo: 0.5, tl: 9, droop: 5 }))] },
      };
    },
  },
  bosun: {
    name: 'Drowned Bosun', cell: [112, 96, 48, 84], base: bosBase, draw: (k, p) => biped(k, BOSUN, p),
    anims() {
      const b = bosBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(14, { lean: 10, ha: 8, jaw: 10, sw: 1, an: [16, 24] }), fr(14, { lean: 9, ha: 4, jaw: 12, sw: 2 }), fr(14, { lean: 7, ha: -2, sw: 0, an: [12, 26] })] },
        move: walkBiped(b, { stride: 8, lift: 2, bob: 1.4, swing: 8, n: 8, dur: 7, sway: 0.5, extra: (t) => ({ sw: 2.5 * Math.sin(t * 6.28), ha: 6 * Math.sin(t * 12.56 + 1), wa: -64 + 5 * Math.sin(t * 6.28) }) }),
        attack: { hit: 3, from: 'fire', frames: [
          fr(6, { lean: 2, curl: 0, an: [120, -10], af: [60, 20], wa: -30, ha: -4 }),
          fr(8, { hip: [-2, H + 0.5], lean: -10, curl: -6, an: [168, -34], af: [86, 6], wa: -16, ha: -10, ff: [-7, 0, 0], fn: [4, 0, 0], sw: 3 }),
          fr(5, { hip: [-2.5, H + 0.5], lean: -13, curl: -8, an: [174, -38], af: [90, 4], wa: -14, ha: -12, ff: [-8, 0, 0], fn: [4, 0, 0], sw: 3 }),
          fr(2, { hip: [2, H - 0.5], lean: 12, curl: 8, an: [108, 4], af: [30, 20], wa: -8, ha: 4, ff: [-6, 0, 20], fn: [7, 0, 0], sw: -2, smear: [[-6, -52], [4, -50], [14, -42]] }),
          fr(5, { hip: [3, H - 1.5], lean: 24, curl: 10, an: [64, 10], af: [-10, 20], hp: 0, ha: 8, ff: [-6, 0, 24], fn: [8, 0, 0], sw: -3 }),
          fr(8, { hip: [2, H - 1], lean: 16, curl: 6, an: [40, 20], hp: 0, ha: 6, fn: [7, 0, 0], ff: [-4, 0, 0] }),
          fr(8, { lean: 4, an: [176, 30], hp: 0, ha: -4 }),
          fr(6, { lean: 6, an: [150, -50], wa: -80, ha: 0 }),
          fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { hip: [-2, H], lean: -6, curl: -8, ha: -18, jaw: 16, an: [60, 40] }), fr(7, { hip: [-3, H - 0.5], lean: -10, curl: -10, ha: -22, jaw: 18, an: [80, 40], af: [60, 30], fn: [4, 1, -10], ff: [-6, 0, 0], sw: 3 }), fr(6, { hip: [-1, H], lean: 6 })] },
        death: { frames: [
          fr(4, { hip: [-2, H], lean: -8, curl: -10, ha: -20, jaw: 18, an: [90, 40], af: [70, 30], sw: 3 }),
          fr(6, { hip: [-1, H - 6], lean: 14, curl: 14, ha: 14, jaw: 12, an: [20, 10], af: [10, 10], fn: [3, 0, 0], ff: [-5, 0, 0], hp: 0, sw: 1 }),
          fr(6, { hip: [0, 11], lean: 30, curl: 20, ha: 20, jaw: 10, an: [10, 10], af: [4, 10], fn: [-7, 0, 0], ff: [-9, 0, 0], hp: 0 }),
          fr(4, { hip: [3, 6], lean: 66, curl: 14, ha: 24, jaw: 12, an: [80, 10], af: [70, 10], fn: [-12, 0, 0], ff: [-14, 0, 0], hp: 0 }),
          fr(4, { hip: [5, 4.5], lean: 88, curl: 0, ha: 30, jaw: 10, anT: [24, 1], afT: [22, 1], fn: [-15, 0.5, 0], ff: [-17, 0.5, 0], hp: 0 }),
          fr(30, { hip: [5, 4], lean: 90, curl: 0, ha: 32, jaw: 8, anT: [24, 1], afT: [22, 1], fn: [-15, 0.5, 0], ff: [-17, 0.5, 0], hp: 0 }),
          ...fade(fr(5, { hip: [5, 4], lean: 90, curl: 0, ha: 32, jaw: 8, anT: [24, 1], afT: [22, 1], fn: [-15, 0.5, 0], ff: [-17, 0.5, 0], hp: 0 })),
        ] },
      };
    },
    shots: { harpoon: { angles: HALF, cell: [56, 56, 28, 28], draw: (k, a) => { const u = ray(a); harpoon(k, add([0, 0], u, -8), u, 6, 18); } } },
  },
  lamprey: {
    name: 'Lamprey Thing', cell: [96, 56, 48, 46], base: { amp: 2.5, ph: 0 }, draw: lampreyDraw,
    anims() {
      return {
        idle: { loop: true, frames: cycle(6, 8, (t) => ({ ph: t * 0.5, amp: 2, rear: 4 + Math.sin(t * 6.28) * 1.5, mo: 0.1 })) },
        move: { loop: true, speed: 0.9, frames: cycle(8, 5, (t) => ({ ph: t, amp: 4, rear: 2 })) },
        attack: { hit: [4, 5], box: [6, -16, 26, 14], frames: [
          fr(6, { rear: 10, reach: -2, amp: 1, mo: 0.2 }), fr(8, { rear: 17, reach: -6, amp: 0.5, mo: 0.5 }), fr(4, { rear: 18, reach: -7, amp: 0.5, mo: 0.7 }), fr(3, { rear: 18.5, reach: -7.5, amp: 0.5, mo: 0.8 }),
          fr(2, { rear: 6, reach: 14, amp: 1, mo: 1, smear: 1 }), fr(8, { rear: 3, reach: 18, amp: 1, mo: 1 }), fr(6, { rear: 4, reach: 10, amp: 2, mo: 0.6 }), fr(6, { rear: 4, reach: 2, amp: 2.5, mo: 0.2 }),
        ] },
        hurt: { frames: [fr(3, { rear: 10, reach: -4, amp: 5, ph: 0.3, mo: 0.8 }), fr(6, { rear: 6, reach: -6, amp: 6, ph: 0.6, mo: 0.6 }), fr(5, { rear: 4, amp: 3 })] },
        death: { frames: [fr(4, { rear: 14, reach: -4, amp: 6, ph: 0.2, mo: 1 }), fr(5, { rear: 8, amp: 7, ph: 0.5, mo: 1 }), fr(5, { rear: 3, amp: 5, ph: 0.8, mo: 0.8 }), fr(6, { rear: 0, amp: 2, ph: 1, mo: 0.6 }), fr(26, { rear: 0, amp: 1, ph: 1.1, mo: 0.5 }), ...fade(fr(5, { rear: 0, amp: 1, ph: 1.1, mo: 0.5 }))] },
      };
    },
  },
  bloat: {
    name: 'Bloat', cell: [56, 56, 28, 40], base: { r: 6, sp: 1 }, draw: bloatDraw,
    anims() {
      return {
        idle: { loop: true, frames: cycle(4, 7, (t) => ({ ph: t, r: 6 + Math.sin(t * 6.28) * 0.3 })) },
        inflate: { frames: [fr(4, { r: 7, sp: 1.5, ph: 0.2 }), fr(4, { r: 8.5, sp: 2.5, ph: 0.4 }), fr(4, { r: 10, sp: 3.6, ph: 0.6 }), fr(8, { r: 11, sp: 4.4, ph: 0.8 }), fr(3, { r: 11.4, sp: 4.6, ph: 0.9 }), fr(3, { r: 11, sp: 4.4, ph: 1 })] },
        burst: { hit: 1, frames: [fr(3, { r: 11.8, sp: 5 }), fr(3, { r: 11, sp: 0.5 }), fr(10, { r: 10.6, sp: 0.5 })] },
        deflate: { frames: [fr(5, { r: 9, sp: 0.5, ph: 0.3 }), fr(5, { r: 7.5, sp: 0.8, ph: 0.6 }), fr(5, { r: 6.4, sp: 1, ph: 0.9 })] },
        hurt: { frames: [fr(3, { r: 7, sp: 2, ph: 0.5 }), fr(6, { r: 6.6, sp: 1.6, ph: 0.8 })] },
        death: { frames: [fr(3, { r: 9, sp: 3 }), fr(4, { r: 6, sp: 0.5 }), fr(5, { r: 4.6, sp: 0.4, ph: 0.3 }), fr(20, { r: 4.4, sp: 0.4, ph: 0.5 }), ...fade(fr(4, { r: 4.4, sp: 0.4, ph: 0.5 }))] },
      };
    },
    shots: { spine: { angles: HALF, cell: [24, 24, 12, 12], draw: (k, a) => { const u = ray(a); k.shaft(add([0, 0], u, -3.5), add([0, 0], u, 3.5), E.barn, { w: 1.4, i: 3 }); k.px(add([0, 0], u, 3.5), E.barn[4]); } } },
  },
  bellhermit: {
    name: 'Bell Hermit', cell: [80, 48, 40, 40], base: { out: 0 }, draw: hermitDraw,
    anims() {
      return {
        idle: { loop: true, frames: [fr(30, { out: 0 }), fr(10, { out: 0.25 }), fr(14, { out: 0 })] },
        emerge: { frames: [fr(4, { out: 0.3 }), fr(4, { out: 0.6 }), fr(4, { out: 0.9, ca: -20 }), fr(4, { out: 1, ca: -10 })] },
        hide: { frames: [fr(3, { out: 0.6 }), fr(3, { out: 0.2 }), fr(3, { out: 0, shake: -1 }), fr(4, { out: 0 })] },
        move: { loop: true, speed: 0.45, frames: cycle(6, 6, (t) => ({ out: 1, ph: t, step: 1, ca: -6 })) },
        attack: { hit: 4, frames: [fr(6, { out: 1, ca: -50, open: 30 }), fr(8, { out: 1, ca: -90, open: 20 }), fr(4, { out: 1, ca: -96, open: 20, shake: -0.5 }), fr(2, { out: 1, ca: -30, open: 0, smear: 1 }), fr(4, { out: 1, ca: 10, open: 0, shake: 1 }), fr(4, { out: 1, ca: 4, shake: -1 }), fr(4, { out: 1, ca: 0, shake: 0.5 }), fr(8, { out: 1, ca: -10 })] },
        hurt: { frames: [fr(3, { out: 0.7, shake: -1 }), fr(6, { out: 0.5, shake: 1 })] },
        death: { frames: [fr(4, { out: 1, ca: -60, open: 40, shake: 1 }), fr(5, { out: 1.2, ca: -20, open: 30, shake: -1 }), fr(6, { out: 1.3, ca: 20, open: 10 }), fr(26, { out: 1.3, ca: 30, open: 4 }), ...fade(fr(5, { out: 1.3, ca: 30, open: 4 }))] },
      };
    },
    shots: { toll: { n: 4, dur: 4, cell: [40, 40, 20, 34], draw: (k, a, f) => { for (let j = 0; j < 3; j++) { const r = 4 + j * 4 + f, c = j === 0 ? BRZ[6] : j === 1 ? BRZ[5] : BRZ[4]; for (let t = -55; t <= 55; t += 6) { const q = [Math.cos(rad(t)) * r - 6, -10 + Math.sin(rad(t)) * r * 1.3]; if ((t + f * 6 + j * 3) % 18 !== 0) k.px(q, c); } } } } },
  },
  stormeel: {
    name: 'Storm Eel', cell: [72, 48, 36, 36], base: { ph: 0 }, draw: eelDraw,
    anims() {
      return {
        move: { loop: true, frames: cycle(8, 5, (t) => ({ ph: t, amp: 3 })) },
        idle: { loop: true, frames: cycle(8, 6, (t) => ({ ph: t, amp: 2.4 })) },
        charge: { frames: cycle(6, 5, (t, i) => ({ ph: t * 0.5, amp: 1.5, ch: 0.3 + i * 0.12 })) },
        attack: { hit: [0, 1, 2], frames: [fr(3, { ph: 0.1, amp: 4, ch: 1 }), fr(3, { ph: 0.3, amp: 4.5, ch: 1 }), fr(3, { ph: 0.5, amp: 4, ch: 0.9 }), fr(6, { ph: 0.6, amp: 3, ch: 0.2 })] },
        hurt: { frames: [fr(3, { ph: 0.2, amp: 6, ch: 0.4 }), fr(6, { ph: 0.5, amp: 5 })] },
        death: { frames: [fr(4, { ph: 0.2, amp: 7, ch: 1 }), fr(5, { ph: 0.4, amp: 5 }), fr(5, { ph: 0.5, amp: 2 }), fr(14, { ph: 0.5, amp: 1 }), ...fade(fr(4, { ph: 0.5, amp: 1 }))] },
      };
    },
  },
  angler: {
    name: 'Lure Angler', cell: [80, 64, 36, 56], base: { hy: 14, lure: -30, fn: [3, 0], ff: [-3, 0] }, draw: anglerDraw,
    anims() {
      return {
        idle: { loop: true, frames: cycle(6, 8, (t) => ({ lure: -30 + Math.sin(t * 6.28) * 12, lg: 0.5 + 0.5 * Math.sin(t * 6.28), lb: Math.sin(t * 12.56) * 0.6, hy: 14 + Math.sin(t * 6.28) * 0.4 })) },
        move: { loop: true, speed: 0.55, frames: cycle(6, 7, (t) => ({ fn: [3 + Math.cos(t * 6.28) * 3, Math.max(0, Math.sin(t * 6.28)) * 2], ff: [-3 - Math.cos(t * 6.28) * 3, Math.max(0, -Math.sin(t * 6.28)) * 2], tilt: Math.sin(t * 6.28) * 4, hy: 14 + Math.abs(Math.sin(t * 6.28)) * 0.8, lure: -30 + Math.sin(t * 6.28 + 1) * 10 })) },
        attack: { hit: [4, 5], box: [4, -30, 28, 30], frames: [
          fr(6, { lure: -60, lg: 1, tilt: -6, jaw: 10 }), fr(8, { lure: -80, lg: 1, tilt: -14, jaw: 30, x: -2, fn: [2, 0], ff: [-5, 0] }), fr(4, { lure: -86, lg: 1, tilt: -16, jaw: 44, x: -3, fn: [2, 0], ff: [-5, 0] }), fr(3, { lure: -88, lg: 1, tilt: -17, jaw: 46, x: -3.5, fn: [2, 0], ff: [-5, 0] }),
          fr(2, { lure: -10, tilt: 14, jaw: 20, x: 7, hy: 15, fn: [10, 0], ff: [-1, 0], smear: 1 }), fr(4, { lure: 0, tilt: 16, jaw: 0, x: 9, hy: 13, fn: [11, 0], ff: [0, 0] }), fr(10, { lure: -10, tilt: 10, jaw: 0, x: 8, hy: 13, fn: [10, 0], ff: [0, 0] }), fr(8, { lure: -24, tilt: 2, x: 3, fn: [5, 0], ff: [-2, 0] }),
        ] },
        hurt: { frames: [fr(3, { tilt: -16, jaw: 24, x: -2, lure: -70 }), fr(7, { tilt: -10, jaw: 14, x: -3, lure: -60 }), fr(5, { tilt: -2 })] },
        death: { frames: [fr(4, { tilt: -20, jaw: 40, lure: -90, x: -2 }), fr(5, { tilt: -40, jaw: 30, hy: 12, lure: -120, x: -4, fn: [6, 4], ff: [2, 6] }), fr(5, { tilt: -70, jaw: 20, hy: 9, lure: -150, x: -6, fn: [8, 8], ff: [5, 9] }), fr(30, { tilt: -80, jaw: 24, hy: 8.6, lure: -160, x: -7, fn: [9, 9], ff: [6, 10], lg: -1 }), ...fade(fr(5, { tilt: -80, jaw: 24, hy: 8.6, lure: -160, x: -7, fn: [9, 9], ff: [6, 10], lg: -1 }))] },
      };
    },
  },
  cistocto: {
    name: 'Cistern Octopus', cell: [72, 72, 36, 56], base: {}, draw: octoDraw,
    anims() {
      return {
        hang: { loop: true, frames: cycle(6, 8, (t) => ({ ph: t })) },
        spit: { hit: 4, frames: [fr(6, { sq: 1, ph: 0.2 }), fr(8, { sq: 2, ph: 0.3, siph: 1 }), fr(4, { sq: 2.4, ph: 0.35, siph: 1.5 }), fr(3, { sq: 2.6, ph: 0.4, siph: 1.6 }), fr(3, { sq: -1, ph: 0.5, siph: 0 }), fr(10, { sq: 0, ph: 0.6 })] },
        lash: { hit: [3, 4], box: [0, -14, 30, 16], frames: [fr(6, { ph: 0.2, lash: 140 }), fr(8, { ph: 0.3, lash: 170 }), fr(4, { ph: 0.3, lash: 176 }), fr(2, { ph: 0.4, lash: 60, smear: [[-6, -22], [8, -12], [24, -6]] }), fr(6, { ph: 0.5, lash: 20 }), fr(8, { ph: 0.6, lash: 50 })] },
        hurtH: { frames: [fr(3, { sq: 2, ph: 0.4 }), fr(6, { sq: -1, ph: 0.7 })] },
        drop: { loop: true, frames: [fr(4, { floor: 1, hy: 16, sq: -1.5, ph: 0.2 }), fr(4, { floor: 1, hy: 16, sq: -1.5, ph: 0.4 })] },
        land: { frames: [fr(4, { floor: 1, hy: 10, sq: 2.5 }), fr(6, { floor: 1, hy: 13, sq: 0.5 })] },
        idle: { loop: true, frames: cycle(4, 8, (t) => ({ floor: 1, hy: 14 + Math.sin(t * 6.28) * 0.6, ph: t })) },
        move: { loop: true, speed: 0.7, frames: cycle(6, 6, (t) => ({ floor: 1, hy: 14 + Math.sin(t * 12.56) * 1, ph: t * 2, sq: Math.sin(t * 6.28) })) },
        attack: { hit: [3, 4], box: [4, -14, 24, 14], frames: [fr(6, { floor: 1, slap: -80, hy: 15 }), fr(8, { floor: 1, slap: -110, hy: 16, sq: -1 }), fr(4, { floor: 1, slap: -116, hy: 16.4, sq: -1 }), fr(2, { floor: 1, slap: 10, hy: 13, sq: 1, smear: [[0, -30], [14, -22], [24, -6]] }), fr(6, { floor: 1, slap: 30, hy: 12, sq: 1.5 }), fr(8, { floor: 1, hy: 14 })] },
        hurt: { frames: [fr(3, { floor: 1, hy: 12, sq: 2 }), fr(6, { floor: 1, hy: 15, sq: -1 })] },
        death: { frames: [fr(4, { floor: 1, hy: 13, sq: 2.5 }), fr(5, { floor: 1, hy: 10, sq: 3 }), fr(6, { floor: 1, hy: 8, sq: 3.6, ph: 0.5 }), fr(24, { floor: 1, hy: 7.4, sq: 3.8, ph: 0.6 }), ...fade(fr(5, { floor: 1, hy: 7.4, sq: 3.8, ph: 0.6 }))] },
      };
    },
    shots: { ink: { n: 3, dur: 4, cell: [24, 24, 12, 12], draw: (k, a, f) => { k.ball([0, 0], 4.2 - (f === 1 ? 0.6 : 0), 4.2 + (f === 1 ? 0.6 : 0), E.ink, { i: 2, hi: true }); k.dot([-1.5, -1.5], E.ink[3], 2, 1); k.ball([-3 + f, 3.5], 1.8, 1.8, E.ink, { i: 1 }); } } },
  },
  tidepriest: {
    name: 'Tide Priest', cell: [112, 96, 48, 84], base: priBase, draw: (k, p) => biped(k, PRIEST, p),
    anims() {
      const b = priBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(14, { hip: [0, H - 0.6], sw: 1.5, ha: 4 }), fr(14, { hip: [0, H - 0.8], sw: 2.5, ha: 6 }), fr(14, { hip: [0, H - 0.3], sw: 1 })] },
        move: { loop: true, speed: 0.5, frames: cycle(8, 7, (t) => ({ hip: [0, H + Math.sin(t * 12.56) * 0.5], sw: 3 * Math.sin(t * 6.28), lean: 6, anT: [9, 26 + Math.sin(t * 6.28)], wa: -84 + 4 * Math.sin(t * 6.28), af: [-10 + 10 * Math.sin(t * 6.28), 30] })) },
        attack: { hit: 5, frames: [
          fr(6, { anT: [6, 34], wa: -86, af: [100, 40], ha: -6, glow: 0.3 }), fr(8, { anT: [4, 44], wa: -88, af: [150, 10], lean: -6, ha: -14, glow: 0.7, sw: -2 }),
          fr(6, { anT: [3, 47], wa: -88, af: [160, 6], lean: -8, ha: -16, glow: 1, sw: -2 }), fr(4, { anT: [3, 47.5], wa: -88, af: [162, 6], lean: -8, ha: -16, glow: 1.2, sw: -3 }),
          fr(2, { anT: [10, 18], wa: -96, af: [60, 20], lean: 16, ha: 8, glow: 0.5, sw: 3, hip: [1, H - 1.5] }), fr(10, { anT: [11, 14], wa: -98, af: [40, 20], lean: 20, ha: 10, sw: 4, hip: [1, H - 2.5] }), fr(10, { anT: [9, 22], wa: -90, lean: 10, ha: 4, sw: 2 }), fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { lean: -8, ha: -16, sw: -3, anT: [6, 28] }), fr(7, { lean: -12, ha: -20, sw: -4, anT: [4, 29], hip: [-2, H] }), fr(6, { lean: 0 })] },
        death: { frames: [fr(4, { lean: -10, ha: -20, sw: -3, glow: 1 }), fr(6, { lean: 10, ha: 20, hip: [0, H - 6], sw: 2, anT: [12, 14], wa: -60 }), fr(6, { lean: 24, ha: 26, hip: [0, 12], sw: 1, anT: [14, 6], wa: -20 }), fr(6, { lean: 60, ha: 30, hip: [3, 6], anT: [20, 2], wa: 0 }), fr(30, { lean: 84, ha: 34, hip: [5, 4.5], anT: [24, 1.5], wa: 4 }), ...fade(fr(5, { lean: 84, ha: 34, hip: [5, 4.5], anT: [24, 1.5], wa: 4 }))] },
      };
    },
    shots: { geyser: { n: 8, dur: 4, cell: [40, 96, 20, 88], draw: (k, a, f) => {
      const H = [0, 3, 14, 36, 56, 60, 46, 22][f], W = E.water;
      if (f < 2) { for (let j = -1; j <= 1; j += 2) for (let x = 2; x < 9 + f * 4; x += 2) k.px([j * x, -1 - (x % 4 === 0 ? 1 : 0)], W[3]); k.dot([0, -1], W[2], 5 + f * 4, 1); return; }
      k.tube([[0, 0], [0, -H * 0.5], [0, -H]], [13, 11, 10], W, { i: 2, fn: (s, u, t, x, y) => ((y + f * 2) % 6 < 2 && Math.abs(s) < 0.5 ? W[4] : undefined) });
      for (let j = 0; j < 5; j++) k.ball([(j - 2) * 3.4, -H - 1 + Math.abs(j - 2) * 1.2], 3, 2.4, W, { i: 3, hi: true }); for (const sd of [-1, 1]) { k.dot([sd * 9, -3 - f], W[3], 2, 2); k.dot([sd * 11, -H * 0.8], W[4], 2, 2); k.dot([sd * 8, -H - 4], W[3], 2, 2); }
    } } },
  },
  barnacleknight: {
    name: 'Barnacle Knight', cell: [144, 112, 64, 98], base: kniBase, draw: (k, p) => biped(k, KNIGHT, pole(p, 7)),
    anims() {
      const b = kniBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(16, { hip: [0, H - 0.6], anT: [11, 29.4], sw: 1 }), fr(16, { hip: [0, H - 0.8], anT: [11, 29.2], ha: 3, sw: 1 }), fr(16, { hip: [0, H - 0.3] })] },
        move: walkBiped(b, { stride: 9, lift: 2.5, bob: 1.4, swing: 0, n: 8, dur: 8, extra: (t) => ({ anT: [11, 30 - Math.abs(Math.cos(t * 6.28)) * 1.4], wa: 76 + 4 * Math.sin(t * 6.28), sw: 2 * Math.sin(t * 6.28), ha: 2 * Math.sin(t * 12.56) }) }),
        attack: { hit: [5, 6], box: [6, -50, 44, 50], slam: 6, frames: [
          fr(8, { anT: [8, 44], wa: 200, lean: -2, ha: -4 }),
          fr(10, { hip: [-2, H + 0.5], anT: [0, 58], wa: 150, lean: -10, curl: -6, ha: -8, fn: [5, 0, 0], ff: [-7, 0, 0] }),
          fr(8, { hip: [-3, H + 0.6], anT: [-2, 59], wa: 140, lean: -14, curl: -8, ha: -10, fn: [5, 0, 0], ff: [-8, 0, 0] }),
          fr(4, { hip: [-3, H + 0.6], anT: [-2.5, 59], wa: 138, lean: -15, curl: -8, ha: -10, hx: -0.5, fn: [5, 0, 0], ff: [-8, 0, 0] }),
          fr(3, { hip: [1, H - 1], anT: [10, 52], wa: -40, lean: 8, curl: 4, ha: 0, fn: [9, 0, 0], ff: [-6, 0, 10], smear: [[-14, -72], [6, -82], [26, -64]] }),
          fr(3, { hip: [4, H - 5], anT: [17, 24], wa: 64, lean: 30, curl: 10, ha: 8, fn: [12, 0, 0], ff: [-6, 0, 20], smear: [[18, -78], [34, -48], [30, -4]] }),
          fr(14, { hip: [4, H - 6], anT: [17, 22], wa: 70, lean: 32, curl: 12, ha: 10, fn: [12, 0, 0], ff: [-6, 0, 22] }),
          fr(10, { hip: [2, H - 3], anT: [12, 28], wa: 40, lean: 18, ha: 4, fn: [10, 0, 0], ff: [-5, 0, 0] }),
          fr(10, { hip: [1, H - 1], anT: [11, 32], wa: 100, lean: 6 }),
          fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { lean: -4, ha: -8, hip: [-1, H] }), fr(6, { lean: -2, ha: -4 })] },
        death: { frames: [
          fr(5, { lean: -8, curl: -4, ha: -12, anT: [6, 34], wa: 110 }),
          fr(8, { hip: [0, H - 8], lean: 10, curl: 10, ha: 10, an: [20, 20], af: [10, 20], anT: null, drop: 16, fn: [4, 0, 0], ff: [-6, 0, 0] }),
          fr(8, { hip: [-1, 13], lean: 20, curl: 12, ha: 14, an: [20, 20], af: [14, 20], anT: null, drop: 16, fn: [-8, 0, 0], ff: [-11, 0, 0] }),
          fr(4, { hip: [2, 9], lean: 56, curl: 14, ha: 20, an: [60, 10], af: [50, 10], anT: null, drop: 16, fn: [-13, 0, 0], ff: [-15, 0, 0] }),
          fr(5, { hip: [5, 7.5], lean: 86, curl: 2, ha: 24, anT: [30, 1], afT: [28, 1], drop: 16, fn: [-17, 0.5, 0], ff: [-19, 0.5, 0] }),
          fr(36, { hip: [5, 7], lean: 88, curl: 2, ha: 26, anT: [30, 1], afT: [28, 1], drop: 16, fn: [-17, 0.5, 0], ff: [-19, 0.5, 0] }),
          ...fade(fr(6, { hip: [5, 7], lean: 88, curl: 2, ha: 26, anT: [30, 1], afT: [28, 1], drop: 16, fn: [-17, 0.5, 0], ff: [-19, 0.5, 0] })),
        ] },
      };
    },
  },
});

// kinds painted on the plate rig, their clips in this family's form (see bakePlatedAs in _plated.mjs)
export const PLATE = {};
export function bake() { const { atlas, meta } = bakeFamily(unplated(KINDS, PLATE)); bakePlatedAs('dp', PLATE, atlas, meta); return { atlas, meta }; }
