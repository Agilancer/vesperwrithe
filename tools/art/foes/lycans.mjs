// The lycans of the Gallowswood (atlas foe_lycans): men who go on four feet when the moon is up. A torn pair of breeches
// is all that is left of the man. They prowl upright, hunched, and drop on to their hands to run; they rear up to rake
// with both claws, crouch and spring, and throw their heads back to howl.
// Painted with the elements' kit (tools/art/foes/_elements.mjs): the biped rig, its hand targets put on the ground for
// the run on all fours.
import { E, biped, chain, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, vlerp, ray, perp, unit, loc, S, Cc, INK } from './_elements.mjs';
import { FOES_BEASTS as BE, ZOMBIE as Z } from '../palette.mjs';

const CLAW = BE.claw, RAG = Z.rag, EYE = Z.eye, MAW = Z.rot, TOOTH = Z.bone;

// ------------------------------------------------------------------------------------------------ the parts
// a wolf's head on a man's neck: long muzzle, ears laid back or pricked, a yellow eye under a heavy brow
function wolfHead(k, q, deg, p, R) {
  const L = loc(q, deg), jaw = p.jaw || 0, J = loc(L(1, 1.4), deg + jaw);
  k.poly([L(-3.6, -2.4), L(-5.5 - (p.ears || 0), -8.5 + (p.ears || 0) * 1.5), L(-0.8, -3.8)], R, { i: 2 });    // far ear
  k.poly([J(-1.5, -0.6), J(8.6, 0.1), J(7.6, 2.1), J(0, 2.6)], R, { i: 3 });
  if (jaw > 8) { k.poly([L(0.5, 0.7), L(9.6, 0.4), J(8.2, -0.1), J(0.5, 0.5)], MAW, { i: 0, rim: false }); for (const x of [3, 6, 8.6]) k.px(L(x, 0.9), TOOTH[3]); for (const x of [4.5, 7.4]) k.px(J(x, -0.4), TOOTH[2]); }
  k.ball(L(0, -0.8), 5, 4.2, R, { a: deg, i: 4, hi: true });
  k.poly([L(0.6, -3.2), L(5.2, -2.4), L(10, -0.8), L(10.2, 0.9), L(0.6, 1.5)], R, { i: 4 });
  k.dot(L(10.1, -0.3), INK, 2, 2);                                                                        // the nose
  k.line(L(1.8, -2.9), L(4.6, -2.4), R[1]); k.dot(L(3.2, -1.6), EYE, 2, 1); k.px(L(3.8, -1.6), Z.eyeGlow);   // brow and eye
  k.poly([L(-2.4, -2.8), L(-4 - (p.ears || 0), -9.5 + (p.ears || 0) * 1.5), L(0.2, -4.2)], R, { i: 4 });     // near ear
  k.px(L(-2.4, -5.2), R[2]);
  for (let j = 0; j < 4; j++) k.poly([L(-3 + j * 0.8, -1 + j * 1.4), L(-7.5 + j * 0.6, 0.5 + j * 1.6), L(-2.2 + j * 0.8, 0.6 + j * 1.4)], R, { i: 3 - (j & 1) });   // the ruff
  k.mark('fire', L(10, 1.2));
}
// a hand gone to a paw with hooks on it
function clawHand(k, el, h, far, p, R) {
  const u = unit(el, h), n = perp(u), s = far ? -1 : 0, open = p.claw || 0;
  k.ball(h, 2.4, 2.1, R, { i: 3 + s });
  for (const d of [-1.4 - open, 0, 1.4 + open]) k.line(add(add(h, u, 1.6), n, d), add(add(h, u, 4.2 + open), n, d * 1.3), CLAW[3 + s]);
}
// a long wolf's foot, up on its toes
function pawFoot(k, a, pitch, far, R) {
  const u = ray(pitch || 0), n = perp(u), s = far ? -1 : 0;
  k.poly([add(a, n, -1.4), add(add(a, u, 4.5), n, -0.6), add(add(a, u, 5.5), n, 1.4), add(add(a, u, -1.5), n, 1.6)], R, { i: 3 + s });
  for (const x of [4.5, 6]) k.px(add(add(a, u, x), n, 1.2), CLAW[3 + s]);
}
// the mane: tufts standing off the spine from the neck down the back, the hackles up when p.hack
function mane(k, g, p, R) {
  const n = 7, hk = p.hack || 0;
  for (let j = 0; j < n; j++) { const t = j / (n - 1), u = 15 - t * 14, b = g.at(u, -3.6 + t * 0.6), dir = unit(g.at(u, 0), b), back = unit(g.at(u + 1, 0), g.at(u, 0)), l = 4.4 - t * 2 + hk * (1 - t) * 1.4;
    k.poly([add(b, back, -1.6), add(add(b, dir, l), back, 2.4), add(b, back, 1.8)], R, { i: j % 2 ? 2 : 3 }); }
}
function tail(k, g, p, R) {
  const a0 = g.at(1, -3), back = unit(g.at(4, 0), g.at(0, 0)), pts = [a0]; let a = Math.atan2(back[1], back[0]) * (180 / Math.PI) + 40 + (p.tl || 0);
  for (const l of [4, 4, 4, 3]) { a += 6 + (p.tl || 0) * 0.3; pts.push(add(pts[pts.length - 1], ray(a), l)); }
  chain(k, pts, 4, 1.4, R, { i: 3 });
}
// what is left of his breeches: a band round the hips and the near thigh in rags
function breeches(k, g, p) {
  const l = g.legN; k.tube([l.root, vlerp(l.root, l.knee, 0.6)], [6.5, 5.5], RAG, { i: 2, fn: (s, u, t, x, y) => ((x * 7 + y * 3) % 5 === 0 && u > 4 ? 0 : undefined) });
  k.tube([g.at(-1.5, 0), g.at(3, 0)], [9.5, 9.5], RAG, { i: 2, flat: true });
}

const lycan = (R, BL, sc = 1, o = {}) => ({
  d: { T: 15 * sc, UA: 9 * sc, FA: 9 * sc, TH: 9 * sc, SH: 9.5 * sc, ANK: 3.5 * sc, NK: 3 * sc, shD: 2.5, shN: -0.5, shF: 1.8 },
  tw: [8.5 * sc, 9 * sc, 13 * sc], aw: [4.4 * sc, 3.6 * sc, 2.8 * sc], lw: [5.6 * sc, 4.2 * sc, 2.8 * sc],
  R: { body: R, belly: BL, arm: R, leg: R }, belly: 0.42, sep: R[0],
  back: (k, g, p) => { tail(k, g, p, R); mane(k, g, p, R); },
  mid: o.rags === false ? undefined : (k, g, p) => breeches(k, g, p),
  head: (k, g, p) => wolfHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0) - 44) * 0.35, p, R),
  hand: (k, el, h, far, p) => clawHand(k, el, h, far, p, R),
  foot: (k, a, pitch, far) => pawFoot(k, a, pitch, far, R),
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, (9 + 9) * sc + 3); },
});

// ------------------------------------------------------------------------------------------------ the poses
// upright and hunched; on all fours; the swipe; the spring; the howl; all scaled by the body (s) of the kind
function anims(H, s, o = {}) {
  const X = (v) => v * s;
  const four = (t) => {   // a bounding run on four feet: hands and feet in pairs, the back flexing
    const fh = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.45 ? [X(9 - (ph / 0.45) * 16), 0] : [X(-7 + ((ph - 0.45) / 0.55) * 16), X(Math.sin(((ph - 0.45) / 0.55) * Math.PI) * 4.5)]; };
    const a = fh(t), b = fh(t + 0.08), c = fh(t + 0.5), d = fh(t + 0.58);
    return { hip: [X(-2), X(H * 0.82 + Math.abs(Cc(t)) * 1.6)], lean: 74 + 8 * S(t), curl: 8 - 6 * S(t), ha: -8, jaw: 10, ears: 2, hack: 1, tl: 10 + 8 * S(t),
      anT: [X(18) + c[0], c[1], 1], afT: [X(16) + d[0], d[1], 1], fn: [a[0], a[1], -20], ff: [b[0], b[1], -20] };
  };
  const walk = { loop: true, speed: +(X(10) / 24).toFixed(3), frames: cycle(8, 6, (t) => {
    const f = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.5 ? [X(5 - ph * 20), 0, 0] : [X(-5 + (ph - 0.5) * 20), X(Math.sin((ph - 0.5) * 2 * Math.PI) * 3), -14]; };
    return { hip: [0, X(H - 0.8 + Math.abs(Cc(t)) * 0.8)], fn: f(t), ff: f(t + 0.5), an: [30 - 26 * S(t), 50], af: [10 + 26 * S(t), 50], ha: 2 * S(t * 2), tl: 4 * S(t) };
  }) };
  const run = { loop: true, speed: 2.6, frames: cycle(6, 4, four) };
  const crouch = { hip: [X(-2), X(H * 0.62)], lean: 58, curl: 18, ha: -16, an: [10, 40], af: [0, 40], fn: [X(6), 0, -10], ff: [X(-6), 0, -10], hack: 1.6, ears: 2, jaw: 6, tl: 20 };
  const fly = { hip: [0, X(H + 4)], lean: 62, curl: 4, ha: -10, an: [110, -10], af: [96, -4], claw: 1.2, jaw: 26, ears: 3, fn: [X(-8), X(6), 30], ff: [X(-11), X(4), 30], hack: 1, tl: -10 };
  const swipe = { hit: [3, 4], box: [X(4), X(-44), X(28), X(42)], frames: [
    fr(8, { hip: [X(-1), X(H + 1)], lean: 10, curl: 4, ha: -8, an: [150, 30], af: [120, 40], jaw: 14, hack: 1.6, ears: 2, claw: 1, ff: [X(-6), 0, 0] }),
    fr(12, { hip: [X(-2), X(H + 2)], lean: -2, curl: -4, ha: -14, an: [178, 20], af: [160, 30], jaw: 26, hack: 2, ears: 3, claw: 1.4, fn: [X(4), 0, 0], ff: [X(-8), 0, 0] }),   // reared up: the tell
    fr(3, { hip: [X(1), X(H)], lean: 30, curl: 10, ha: 0, an: [120, 10], af: [150, 20], jaw: 30, claw: 1.4, fn: [X(8), 0, 0], ff: [X(-6), 0, 0], sm: [-100, -20] }),
    fr(3, { hip: [X(3), X(H - 1)], lean: 44, curl: 14, ha: 4, an: [60, 10], af: [120, 10], jaw: 30, claw: 1.4, fn: [X(10), 0, 0], ff: [X(-6), 0, 0], sm: [-40, 50] }),
    fr(4, { hip: [X(4), X(H - 1.5)], lean: 50, curl: 14, ha: 4, an: [40, 10], af: [70, 10], jaw: 20, fn: [X(10), 0, 0], ff: [X(-6), 0, 0], sm: [-10, 70] }),
    fr(12, { hip: [X(3), X(H - 1)], lean: 40, curl: 12, an: [20, 30], af: [50, 20], jaw: 8, fn: [X(9), 0, 0], ff: [X(-6), 0, 0] }),
    fr(8, {}),
  ] };
  const howl = { hit: 2, frames: [
    fr(10, { lean: 14, curl: -4, ha: -30, jaw: 4, an: [0, 30], af: [-6, 30], hack: 1 }),
    fr(8, { hip: [0, X(H + 1)], lean: 2, curl: -16, ha: -60, jaw: 18, an: [-10, 30], af: [-20, 30], hack: 2, ears: 1 }),
    fr(40, { hip: [0, X(H + 1.5)], lean: -2, curl: -18, ha: -70, jaw: 30, an: [-14, 26], af: [-24, 26], hack: 2.4, ears: 1, tl: -14 }),
    fr(10, { lean: 16, curl: 4, ha: -20, jaw: 10, hack: 1 }),
  ] };
  const dn = down({ hip: [X(2), X(5)], ha: 10, jaw: 16, anT: [X(24), 1], afT: [X(20), 1], fn: [X(-14), 0.5, 0], ff: [X(-16), 0.5, 0], tl: -30 });
  return {
    idle: { loop: true, frames: [fr(14, { hack: 0.4 }), fr(10, { hip: [0, X(H - 0.4)], jaw: 6, hack: 0.6 }), fr(14, { hip: [0, X(H - 0.6)], jaw: 10, hack: 0.8, tl: 4 }), fr(10, { hip: [0, X(H - 0.2)], jaw: 4, tl: 2 })] },
    move: walk, run, attack: swipe, howl,
    crouch: { frames: [fr(6, { ...crouch, hip: [X(-1), X(H * 0.75)], lean: 48 }), fr(10, crouch)] },
    air: { loop: true, hit: [0, 1], box: [X(-2), X(-36), X(30), X(30)], frames: [fr(5, fly), fr(5, { ...fly, an: [118, -16], af: [104, -8], jaw: 30 })] },
    land: { frames: [fr(4, { ...crouch, hip: [X(2), X(H * 0.55)], lean: 66, anT: [X(18), 0, 1], afT: [X(15), 0, 1] }), fr(8, { ...crouch, hip: [X(1), X(H * 0.7)], lean: 50 }), fr(6, {})] },
    hurt: { frames: [fr(3, { hip: [X(-1.5), X(H + 0.5)], lean: 8, curl: -10, ha: -26, jaw: 24, an: [80, 40], af: [60, 40], hack: 2, ears: 3 }), fr(8, { hip: [X(-2), X(H)], lean: 16, curl: -4, ha: -14, jaw: 12, an: [40, 40], af: [30, 40] }), fr(5, {})] },
    death: { frames: bipedDeath(X(H), dn, { a: { jaw: 30, ha: -40 } }) },
    ...(o.extra ? o.extra(X, H) : {}),
  };
}

const ly = { hip: [0, 19], lean: 30, curl: 14, an: [24, 50], af: [10, 50], fn: [4, 0, 0], ff: [-5, 0, 0], ha: 0, jaw: 4, hack: 0.4, tl: 0 };
const big = (s) => ({ ...ly, hip: [0, 19 * s], fn: [4 * s, 0, 0], ff: [-5 * s, 0, 0] });
export const KINDS = {
  lycan: { name: 'Gallowswood Lycan', cell: [128, 88, 56, 80], base: ly, draw: (k, p) => biped(k, lycan(BE.wolf, E.barn), p), anims: () => anims(19, 1) },
  // the old one, black and half again his size: his howl brings the wolves
  moonhowler: { name: 'Moonhowler', cell: [160, 112, 72, 104], base: big(1.3), draw: (k, p) => biped(k, lycan(BE.hound, BE.wolf, 1.3), p), anims: () => anims(19, 1.3) },
  // a cub that has not stood up yet: it runs on all fours and snaps
  lycanwhelp: { name: 'Lycan Whelp', cell: [96, 64, 44, 58], base: big(0.72), draw: (k, p) => biped(k, lycan(BE.bear, E.toadB, 0.72, { rags: false }), p),
    anims: () => { const A = anims(19, 0.72); A.move = A.run; A.run = { ...A.run, speed: 2.2 }; A.move = { ...A.run, speed: 2.2 };
      A.idle = { loop: true, frames: cycle(4, 10, (t) => ({ ...A.run.frames[0].p, hip: [-1.4, 19 * 0.72 * 0.8 + S(t) * 0.3], lean: 74, jaw: 6 + 4 * S(t), tl: 10 + 10 * S(t * 2) })) };
      A.attack = { hit: [2, 3], box: [6, -16, 22, 16], frames: [fr(8, { ...A.run.frames[0].p, hip: [-3, 11], lean: 70, jaw: 6, ha: -30 }), fr(4, { ...A.run.frames[1].p, hip: [0, 12], jaw: 20, ha: -30 }), fr(3, { ...A.run.frames[2].p, hip: [4, 12], jaw: 32, ha: -20 }), fr(5, { ...A.run.frames[2].p, hip: [5, 12], jaw: 4, ha: -20 }), fr(8, { ...A.run.frames[0].p, hip: [3, 11.5], jaw: 6 })] };
      return A; } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
