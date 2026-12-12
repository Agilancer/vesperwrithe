// The lycans of the Gallowswood (atlas foe_lycans): men who go on four feet when the moon is up. A torn pair of breeches
// is all that is left of the man. They prowl upright, hunched, and drop on to their hands to run; they rear up to rake
// with both claws, crouch and spring, and throw their heads back to howl.
// Built as the hero is built (tools/art/foes/_elements.mjs kin: his skeleton and three-quarter view, his banded limbs,
// hands and head pixelled as grids), a head taller than he is and half again as broad, with what is the wolf's kept:
// the leg that stands on its toes (thigh, shin, the long foot up off the ground), the deep chest over a narrow waist,
// arms that hang to the knee, the muzzle, the mane and the tail.
import { E, kin, beastHead, bareFoot, fromBiped, planes, HB0, hband, chain, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, sub, len, vlerp, ray, perp, unit, loc, S, Cc, INK, VOID, clamp, lerp } from './_elements.mjs';
import { FOES_BEASTS as BE, ZOMBIE as Z } from '../palette.mjs';

const CLAW = BE.claw, RAG = Z.rag, EYE = Z.eye, MAW = Z.rot, TOOTH = Z.bone;

// ------------------------------------------------------------------------------------------------ the parts
// A wolf's head on a man's neck, on a grid of the hero's head's size with the muzzle run out ahead of it: E F the ears
// (rim, hollow), r the brow, y g the eye and its glint, n the nose, t T the teeth, q the dark of the mouth, U u the ruff.
const HEAD = {
  shut: [
    '......E...E.........',
    '.....EFE.EFE........',
    '.....EFEsEFE........',
    '....sEFmmEFl........',
    '...ssmmmmllLl.......',
    '..Usmmmmrrrrl.......',
    '.UssmmmmaygllLLl....',
    '..UssmmmmllllLLLnn..',
    '.UussmmmmmmllllllN..',
    '..UussmmmssaaaaTa...',
    '...Uusssmmssssss....',
    '....Uuussmsss.......',
    '.....Uusssms........'],
  open: [
    '......E...E.........',
    '.....EFE.EFE........',
    '.....EFEsEFE........',
    '....sEFmmEFl........',
    '...ssmmmmllLl.......',
    '..Usmmmmrrrrl.......',
    '.UssmmmmaygllLLl....',
    '..UssmmmmllllLLLnn..',
    '.UussmmmmmmllllllN..',
    '..UussmmmsTqTqtqT...',
    '...Uussmsqqqqqq.....',
    '...Uuussmqqqqq......',
    '....UuusssTqtqT.....',
    '.....Uusssmmmm......',
    '......usssms........'],
};
const tones = (R) => { const n = R.length; return { a: R[Math.max(0, n - 6)], s: R[n - 5], m: R[n - 4], l: R[n - 3], L: R[n - 2] }; };
const headOf = (R) => beastHead(HEAD, { ...tones(R), E: R[R.length - 3], F: R[0], r: R[0], y: EYE, g: Z.eyeGlow, n: VOID, N: R[1], t: TOOTH[1], T: TOOTH[3], q: MAW[0], U: R[R.length - 3], u: R[R.length - 5] }, { pivot: [9, 12], top: 4, jaw: 9 });
// the mane: tufts standing off the spine from the neck down the back, the hackles up when p.hack
function mane(k, g, p, R, wd) {
  const n = 9, hk = p.hack || 0, i0 = R.length - 5;
  for (let j = 0; j < n; j++) { const t = j / (n - 1), u = 17 - t * 13, v = -6.4 - wd * clamp(u / 9) + t * 0.4, b = g.at(u, v), dirn = unit(g.at(u, 0), b), back = unit(g.at(u + 1, 0), g.at(u, 0)), l = 3.4 - t * 1.4 + hk * (1 - t) * 1.5;
    k.poly([add(b, back, -2.4), add(add(b, dirn, l), back, 2.6), add(b, back, 2.6)], R, { i: j % 2 ? i0 : i0 + 1, rim: false }); }
}
function tail(k, g, p, R) {
  const a0 = g.at(1.5, -5), back = unit(g.at(4, 0), g.at(0, 0)), pts = [a0]; let a = Math.atan2(back[1], back[0]) * (180 / Math.PI) + 40 + (p.tl || 0);
  a += 8; for (const l of [5, 6, 6, 5, 4]) { a += 9 + (p.tl || 0) * 0.3; pts.push(add(pts[pts.length - 1], ray(a), l)); }
  k.tube(pts, [5, 7.4, 8, 6.4, 4, 1.4], R, { i: R.length - 4, fn: (s2, u, t, x, y) => (s2 < -0.55 && ((x + y) & 3) < 2 && u > 5 ? R[R.length - 6] ?? R[0] : undefined) });
}

// K for kin(): R the coat, BL the paler fur of the chest and belly, z the size of the whole beast
const lycan = (R, BL, z = 1, o = {}) => { const n = R.length, wd = 2.2; return {
  B: { ...HB0, torso: 20.4 * z, ua: 10.6 * z, fa: 11.4 * z, th: 14.5 * z, sh: 13.5 * z, shN: 5.8 * z, shF: 6.6 * z, shDrop: 2.6 * z, wd, k: 1.3 * z, tk: 1.2 * z },
  R: { skin: R, claw: CLAW, hand: R.slice(0, n - 1) }, si: n - 4, sep: R[0], leg: 'wolf', meta: 9.5, chest: true, hump: true, fore: 1.06, neckW: 7, neckUp: 3.6, neckFr: 1.6, fire: { level: [18, 10], up: [17, 10], down: [19, 10] },
  head: headOf(R), mouth: (p) => ((p.jaw || 0) > 13 ? 'open' : 'shut'), hand: () => 'paw', handOff: 2.2,
  foot: (k, T, l, far, p, i) => bareFoot(k, T, { ankle: add(l.ankle, [0, -1.8]), pitch: l.pitch }, far, R, i, { len: 5.4, claws: CLAW }),
  // the trunk: the coat in his planes, the pale fur down the breast, what is left of his breeches round the hips
  torso: (c) => {
    if (o.rags !== false && c.u < 4.2) return RAG[c.v < c.back + 1.8 ? 1 : c.v > c.e ? 3 : 2];
    if (c.v > c.e + 0.6 && c.u > 3 && c.u < 14.5) return BL[clamp(BL.length - 3 + (c.v > c.front - 1.2 ? -1 : c.u > 11 ? 1 : 0) - (c.u < 7 ? 1 : 0), 0, BL.length - 1)];
    if (c.v > c.e - 1.4 && c.u > 5 && c.u < 13 && (Math.floor(c.u * 0.8) & 1)) return R[n - 4];   // the breast fur breaks over the coat in tufts
    return planes(R, c, n - 4); },
  back: (k, g, p) => { tail(k, g, p, R); mane(k, g, p, R, wd); }, backSep: R[0],
  // the breeches: the near thigh in rags
  legOver: o.rags === false ? undefined : (k, l, far, p, T) => { if (far) return; const m = 1.3 * z, a = T(l.root), b = T(vlerp(l.root, l.knee, 0.62)); 
    k.tube([l.root, vlerp(l.root, l.knee, 0.62)], [8.8 * m, 7.6 * m], RAG, { i: 2, flat: true, fn: (s, u, t, x, y) => (u > 6 * z && ((x * 3 + y) % 5) < 2 ? 0 : s < -0.4 ? RAG[1] : s > 0.45 ? RAG[3] : RAG[2]) }); },
  // fur standing off the back of the forearm and the thigh
  armOver: (k, a, u, far, p, T) => { const nn = [-u[1], u[0]], bk = nn[0] <= 0 ? 1 : -1, i = n - 5 - (far ? 1 : 0); for (const t of [0.15, 0.5]) { const q = add(vlerp(a.el, a.hand, t), nn, bk * 2 * z); k.poly([add(q, u, -2.2), add(add(q, nn, bk * 2.4 * z), u, 1.6), add(q, u, 2.4)], R, { i, rim: false }); } },
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, 24 * z + 4); },
}; };

// ------------------------------------------------------------------------------------------------ the poses
// upright and hunched; on all fours; the swipe; the spring; the howl; all scaled by the body (s) of the kind
function anims(H, s, o = {}) {
  const X = (v) => v * s;
  const four = (t) => {   // a bounding run on four feet: hands and feet in pairs, the back flexing
    const fh = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.45 ? [X(9 - (ph / 0.45) * 16), 0] : [X(-7 + ((ph - 0.45) / 0.55) * 16), X(Math.sin(((ph - 0.45) / 0.55) * Math.PI) * 4.5)]; };
    const a = fh(t), b = fh(t + 0.08), c = fh(t + 0.5), d = fh(t + 0.58);
    return { hip: [X(-2), X(H * 0.7 + Math.abs(Cc(t)) * 1.6)], lean: 76 + 8 * S(t), curl: 8 - 6 * S(t), ha: -8, jaw: 10, ears: 2, hack: 1, tl: 10 + 8 * S(t),
      anT: [X(18) + c[0], c[1], 1], afT: [X(16) + d[0], d[1], 1], fn: [a[0], a[1], -20], ff: [b[0], b[1], -20] };
  };
  const walk = { loop: true, speed: +(X(10) / 24).toFixed(3), frames: cycle(8, o.step ?? 10, (t) => {
    const f = (ph) => { ph = ((ph % 1) + 1) % 1; return ph < 0.5 ? [X(5 - ph * 20), 0, 0] : [X(-5 + (ph - 0.5) * 20), X(Math.sin((ph - 0.5) * 2 * Math.PI) * 3), -14]; };
    return { hip: [0, X(H - 0.8 + Math.abs(Cc(t)) * 0.8)], fn: f(t), ff: f(t + 0.5), an: [30 - 26 * S(t), 50], af: [10 + 26 * S(t), 50], ha: 2 * S(t * 2), tl: 4 * S(t) };
  }) };
  const run = { loop: true, speed: 2.6, frames: cycle(6, 4, four) };
  const crouch = { hip: [X(-2), X(H * 0.62)], lean: 58, curl: 18, ha: -16, an: [10, 40], af: [0, 40], fn: [X(6), 0, -10], ff: [X(-6), 0, -10], hack: 1.6, ears: 2, jaw: 6, tl: 20 };
  const fly = { hip: [0, X(H + 4)], lean: 62, curl: 4, ha: -10, an: [110, -10], af: [96, -4], claw: 1.2, jaw: 26, ears: 3, fn: [X(-8), X(6), 30], ff: [X(-11), X(4), 30], hack: 1, tl: -10 };
  // the rake: it gathers, rears to its full height with the claw back over its shoulder (the tell, held), brings it down
  // across him in one smear, and hangs at the bottom of the blow with its weight over the front foot before it straightens
  const swipe = { hit: [2, 3], box: [X(4), X(-44), X(28), X(42)], frames: [
    fr(8, { hip: [X(-1), X(H + 1)], lean: 10, curl: 4, ha: -8, an: [150, 30], af: [120, 40], jaw: 14, hack: 1.6, ears: 2, claw: 1, ff: [X(-6), 0, 0] }),
    fr(14, { hip: [X(-2.4), X(H + 2.4)], lean: -4, curl: -6, ha: -14, an: [186, 24], af: [150, 40], jaw: 26, hack: 2, ears: 3, claw: 1.4, fn: [X(4), 0, 0], ff: [X(-8), 0, 0] }),
    fr(3, { hip: [X(2), X(H - 0.4)], lean: 36, curl: 12, ha: 2, an: [84, 8], af: [120, 16], jaw: 30, claw: 1.4, fn: [X(9), 0, 0], ff: [X(-6), 0, 0], sm: [-115, 25] }),
    fr(7, { hip: [X(4), X(H - 1.6)], lean: 50, curl: 14, ha: 4, an: [36, 8], af: [70, 10], jaw: 22, claw: 1.4, fn: [X(10), 0, 0], ff: [X(-6), 0, 0] }),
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

// the old keys are in the old lycan's own lengths: cs carries them on to the new body; bs sizes the blows' boxes to its arms
const CS = 1.74;
const ly = { hip: [0, 19], lean: 30, curl: 14, an: [24, 50], af: [10, 50], fn: [4, 0, 0], ff: [-5, 0, 0], ha: 0, jaw: 4, hack: 0.4, tl: 0 };
const big = (s) => ({ ...ly, hip: [0, 19 * s], fn: [4 * s, 0, 0], ff: [-5 * s, 0, 0] });
const sized = (A, bs) => { for (const an of Object.values(A)) if (an.box) an.box = an.box.map((v) => Math.round(v * bs)); return A; };
const draw = (K) => (k, p) => kin(k, K, fromBiped(p, CS, { ank: 1.2, level: 40, leg: 30, deep: -99 }));
const paced = (A) => { A.move = { ...A.move, frames: A.move.frames.map((q, i) => ({ ...q, dur: i & 1 ? 11 : 10 })) }; return A; };   // 84 ticks a cycle: the pads stay where they are set down at the old speed
export const KINDS = {
  lycan: { name: 'Gallowswood Lycan', cell: [224, 176, 96, 152], base: ly, draw: draw(lycan(BE.wolf, BE.wolf)), anims: () => paced(sized(anims(19, 1), 1.5)) },
  // the old one, black and half again his size: his howl brings the wolves
  moonhowler: { name: 'Moonhowler', cell: [272, 208, 120, 184], base: big(1.3), draw: draw(lycan(BE.hound, BE.wolf.slice(0, 6), 1.22)), anims: () => paced(sized(anims(19, 1.3), 1.4)) },
  // a cub that has not stood up yet: it runs on all fours and snaps
  lycanwhelp: { name: 'Lycan Whelp', cell: [160, 112, 72, 96], base: big(0.72), draw: draw(lycan(BE.bear, BE.bear, 0.6, { rags: false })),
    anims: () => { const A = anims(19, 0.72); A.move = A.run; A.run = { ...A.run, speed: 2.2 }; A.move = { ...A.run, speed: 2.2 };
      A.idle = { loop: true, frames: cycle(4, 10, (t) => ({ ...A.run.frames[0].p, hip: [-1.4, 19 * 0.72 * 0.8 + S(t) * 0.3], lean: 74, jaw: 6 + 4 * S(t), tl: 10 + 10 * S(t * 2) })) };
      A.attack = { hit: [2, 3], box: [8, -24, 30, 24], frames: [fr(8, { ...A.run.frames[0].p, hip: [-3, 11], lean: 70, jaw: 6, ha: -30 }), fr(4, { ...A.run.frames[1].p, hip: [0, 12], jaw: 20, ha: -30 }), fr(3, { ...A.run.frames[2].p, hip: [4, 12], jaw: 32, ha: -20 }), fr(5, { ...A.run.frames[2].p, hip: [5, 12], jaw: 4, ha: -20 }), fr(8, { ...A.run.frames[0].p, hip: [3, 11.5], jaw: 6 })] };
      return sized({ ...A, attack: A.attack }, 1); } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
