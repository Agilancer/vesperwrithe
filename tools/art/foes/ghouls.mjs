// The ghouls of the Gallowswood (atlas foe_ghouls): grave-eaters. Every one of them comes up out of the earth, hands
// first, and goes about on all fours as often as not. Painted with the elements' kit (tools/art/foes/_elements.mjs).
//   Mire Ghoul   grey-green and bald, a mouth of needles; it crawls at him and springs from a crouch
//   Lank Ghast   a long white thing, all shins and forearms: it bounds across the clearing in great leaps
//   Root-Gnawer  stocky, earth-brown, roots grown through it: it sinks into the ground and comes up under him jaws first
import { biped, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, vlerp, ray, perp, unit, loc, S, Cc, INK, hash } from './_elements.mjs';
import { ZOMBIE as Z, FOES_BEASTS as BE, FOES_DEAD as D, ENV } from '../palette.mjs';

const CLAW = BE.claw, MAW = Z.rot, TOOTH = Z.bone, DIRT = Z.dirt, ROOT = BE.root;

// a bald head, long and low, the ears laid back to a point, the jaw dropping to the chest
function ghoulHead(k, q, deg, p, R, o = {}) {
  const L = loc(q, deg), jaw = p.jaw || 0, J = loc(L(0, 1.6), deg + jaw);
  k.poly([J(-2, -0.5), J(6.5, 0), J(6, 2.2), J(-1.5, 2.4)], R, { i: 2 });
  if (jaw > 6) { k.poly([L(-0.5, 1), L(7, 0.8), J(6, -0.2), J(-0.5, 0.6)], MAW, { i: 0, rim: false }); for (const x of [1, 2.5, 4, 5.5]) { k.px(L(x, 1.2), TOOTH[3]); k.px(J(x, -0.2), TOOTH[2]); } }
  k.ball(L(-0.5, -1.4), 4.6, 3.8, R, { a: deg, i: 3, hi: true });
  k.poly([L(0, -2.8), L(5, -2), L(7.4, 0), L(7, 1.4), L(0, 1.8)], R, { i: 3 });
  k.poly([L(-3, -2.2), L(-8.5, -4.2 - (o.ear || 0)), L(-2.5, -0.4)], R, { i: 3 });   // the ear laid back
  k.line(L(1.6, -2.6), L(4.4, -2), R[1]); k.dot(L(3, -1.4), o.eye || Z.bone[3], 2, 1); k.px(L(3.5, -1.4), INK);
  k.px(L(7, -0.4), R[0]);
  k.mark('fire', L(7, 1.4));
}
function claws(k, el, h, far, p, R, n = 3, l = 4.5) {
  const u = unit(el, h), nn = perp(u), s = far ? -1 : 0, open = p.claw || 0;
  k.ball(h, 2, 1.8, R, { i: 2 + s });
  for (let j = 0; j < n; j++) { const d = (j - (n - 1) / 2) * (1.3 + open); k.line(add(add(h, u, 1.2), nn, d), add(add(h, u, l + open), nn, d * 1.4), CLAW[3 + s]); }
}
function longFoot(k, a, pitch, far, R) {
  const u = ray(pitch || 0), n = perp(u), s = far ? -1 : 0;
  k.poly([add(a, n, -1.2), add(add(a, u, 5), n, 0), add(add(a, u, 6), n, 1.4), add(add(a, u, -1.5), n, 1.6)], R, { i: 2 + s });
  for (const x of [5.5, 7]) k.px(add(add(a, u, x), n, 1.2), CLAW[3 + s]);
}
// ribs showing through the skin, and the spine knuckled along the back
function ribs(k, g, R) { for (let j = 0; j < 4; j++) { const u = 7 + j * 2; k.line(g.at(u, -1), g.at(u - 1.2, 2.6), R[1]); } for (let j = 0; j < 6; j++) k.px(g.at(2 + j * 2.2, -4), R[4]); }
// earth thrown up round it as it comes out of the ground (p.dirt: how much)
function clods(k, p) {
  const n = Math.round((p.dirt || 0) * 6); for (let j = 0; j < n; j++) { const x = -10 + hash(j, 3, 9) * 20, y = -1 - hash(j, 5, 2) * (p.dirt || 0) * 9, r = 1 + hash(j, 7, 1) * 1.4;
    k.ball([x, y], r + 0.4, r, DIRT, { i: 3 }); }
  if (p.dirt) k.poly([[-12, 0], [-8, -2.5], [-3, -3.5], [3, -3.2], [9, -2], [12, 0]], DIRT, { i: 2 });   // the mound it broke
}
// a few roots grown through the root-gnawer's back and arms
function rootsOn(k, g) { for (let j = 0; j < 3; j++) { const b = g.at(4 + j * 4, -3.6), e = add(b, ray(-150 + j * 25), 5 + j); k.tube([b, vlerp(b, e, 0.5), e], [1.8, 1.4, 0.8], ROOT, { i: 3 }); } }

const ghoul = (R, sc, o = {}) => ({
  d: { T: 13 * sc, UA: (o.arm ?? 9) * sc, FA: (o.arm ?? 9) * sc, TH: (o.leg ?? 8.5) * sc, SH: (o.leg ?? 8.5) * sc, ANK: 2.5 * sc, NK: 3 * sc, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [(o.w ?? 6) * sc, (o.w ?? 6) * 0.8 * sc, (o.w ?? 6) * 1.25 * sc], aw: [2.8 * sc, 2.2 * sc, 1.8 * sc], lw: [3.6 * sc, 2.6 * sc, 2 * sc],
  R: { body: R, arm: R, leg: R }, sep: R[0],
  back: o.roots ? (k, g) => rootsOn(k, g) : undefined,
  lower: (k, g) => k.tube([g.at(-1.5, 0), g.at(2, 0)], [7 * sc, 7 * sc], Z.rag, { i: 1, flat: true, fn: (s, u, t, x, y) => ((x * 5 + y * 3) % 4 === 0 && u > 2.5 ? 0 : undefined) }),
  mid: (k, g) => ribs(k, g, R),
  head: (k, g, p) => ghoulHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0) - 44) * 0.4, p, R, o),
  hand: (k, el, h, far, p) => claws(k, el, h, far, p, R, 3, (o.claw ?? 4.5) * sc),
  foot: (k, a, pitch, far) => longFoot(k, a, pitch, far, R),
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, (o.arm ?? 9) * 2 * sc + 3); clods(k, p); },
});

// every ghoul's poses: up out of the earth, crawling, the rake, the spring; s scales the body, H the hip of its stance
function anims(H, s, o = {}) {
  const X = (v) => v * s;
  const crawl = (t) => {   // on hands and feet, low, the hands planted one after the other
    const f = (ph, x0) => { ph = ((ph % 1) + 1) % 1; return ph < 0.6 ? [x0 + X(5 - (ph / 0.6) * 10), 0] : [x0 + X(-5 + ((ph - 0.6) / 0.4) * 10), X(Math.sin(((ph - 0.6) / 0.4) * Math.PI) * 3)]; };
    const a = f(t, 0), b = f(t + 0.5, 0), c = f(t + 0.25, X(17)), d = f(t + 0.75, X(15));
    return { hip: [X(-1), X(H * 0.62 + S(t * 2) * 0.4)], lean: 76 + 3 * S(t), curl: 4, ha: -16, jaw: 6 + 4 * S(t), anT: [c[0], c[1], 1], afT: [d[0], d[1], 1], fn: [a[0], a[1], -20], ff: [b[0], b[1], -20] };
  };
  const rise = (h, a, x = {}) => ({ hip: [0, X(h)], lean: 8, curl: 10, ha: -20, jaw: 20, an: [170 - a, 10], af: [160 - a, 20], claw: 1, fn: [X(3), 0, 0], ff: [X(-3), 0, 0], dirt: 1, ...x });
  const crouch = { hip: [X(-2), X(H * 0.55)], lean: 64, curl: 14, ha: -18, jaw: 12, an: [20, 40], af: [10, 40], fn: [X(6), 0, -10], ff: [X(-6), 0, -10] };
  const leap = { hip: [0, X(H + 3)], lean: 58, curl: 4, ha: -10, jaw: 26, an: [110, -6], af: [96, 0], claw: 1.4, fn: [X(-8), X(5), 30], ff: [X(-11), X(3), 30] };
  const dn = down({ hip: [X(2), X(4)], ha: 14, jaw: 18, anT: [X(22), 1], afT: [X(18), 1], fn: [X(-13), 0.5, 0], ff: [X(-15), 0.5, 0] });
  return {
    idle: { loop: true, frames: [fr(14, { jaw: 4 }), fr(12, { hip: [0, X(H - 0.4)], jaw: 10, ha: -4 }), fr(14, { hip: [0, X(H - 0.5)], jaw: 6 }), fr(12, { jaw: 2, ha: 2 })] },
    move: { loop: true, speed: +(X(10) / (6 * 5 * 0.6)).toFixed(3), frames: cycle(6, 5, crawl) },
    // out of the earth: the hands first, clawing at the air, then the head, then it hauls itself out on to its knees
    rise: { frames: [fr(8, rise(-18, 0, { ha: -40 })), fr(8, rise(-13, 6, { ha: -40 })), fr(8, rise(-8, 24, { ha: -30 })), fr(8, rise(-3, 60, { ha: -20, an: [90, 30], af: [60, 40], lean: 30 })),
      fr(8, rise(-2, 90, { ha: -10, lean: 54, anT: [X(14), 0, 1], afT: [X(11), 0, 1], dirt: 0.7 })), fr(8, { ...crouch, dirt: 0.4 }), fr(8, { ...crouch, hip: [X(-1), X(H * 0.8)], lean: 50, dirt: 0.2 })] },
    // and back into it (the root-gnawer): the same, backwards
    sink: { frames: [fr(6, { ...crouch, dirt: 0.4 }), fr(6, rise(-2, 90, { ha: -10, lean: 54, anT: [X(14), 0, 1], afT: [X(11), 0, 1], dirt: 0.7 })), fr(6, rise(-8, 120, { ha: 10, lean: 60, an: [60, 40], af: [50, 40] })), fr(6, rise(-18, 120, { ha: 10, lean: 60 })), fr(10, rise(-60, 0, { dirt: 0.5 }))] },
    attack: { hit: [3, 4], box: [X(4), X(-34), X(26), X(32)], frames: [
      fr(8, { hip: [X(-1), X(H + 0.5)], lean: 20, curl: 6, ha: -12, jaw: 16, an: [150, 30], af: [130, 40], claw: 1 }),
      fr(12, { hip: [X(-2), X(H + 1)], lean: 8, curl: -2, ha: -18, jaw: 28, an: [172, 20], af: [160, 30], claw: 1.4, fn: [X(4), 0, 0], ff: [X(-7), 0, 0] }),
      fr(3, { hip: [X(1), X(H)], lean: 40, curl: 10, ha: -2, jaw: 30, an: [110, 10], af: [150, 20], claw: 1.4, fn: [X(8), 0, 0], ff: [X(-6), 0, 0], sm: [-100, -10] }),
      fr(3, { hip: [X(3), X(H - 1)], lean: 54, curl: 12, jaw: 30, an: [50, 10], af: [110, 10], claw: 1.4, fn: [X(10), 0, 0], ff: [X(-6), 0, 0], sm: [-40, 60] }),
      fr(4, { hip: [X(4), X(H - 1.5)], lean: 58, curl: 12, jaw: 18, an: [30, 10], af: [60, 10], fn: [X(10), 0, 0], ff: [X(-6), 0, 0], sm: [0, 80] }),
      fr(14, { hip: [X(3), X(H - 1)], lean: 50, curl: 10, jaw: 8, an: [20, 30], af: [40, 20], fn: [X(9), 0, 0], ff: [X(-6), 0, 0] }),
      fr(8, {}),
    ] },
    crouch: { frames: [fr(6, { ...crouch, hip: [X(-1), X(H * 0.7)], lean: 56 }), fr(o.coil ?? 12, crouch)] },
    air: { loop: true, hit: [0, 1], box: [X(-2), X(-30), X(28), X(28)], frames: [fr(5, leap), fr(5, { ...leap, an: [118, -12], af: [104, -6], jaw: 30 })] },
    land: { frames: [fr(4, { ...crouch, hip: [X(2), X(H * 0.45)], lean: 70, anT: [X(17), 0, 1], afT: [X(14), 0, 1] }), fr(8, { ...crouch, hip: [X(1), X(H * 0.65)] }), fr(6, {})] },
    hurt: { frames: [fr(3, { hip: [X(-1.5), X(H + 0.5)], lean: 10, curl: -8, ha: -24, jaw: 24, an: [80, 40], af: [60, 40] }), fr(8, { hip: [X(-2), X(H)], lean: 20, curl: -2, ha: -12, jaw: 12, an: [40, 40], af: [30, 40] }), fr(5, {})] },
    death: { frames: bipedDeath(X(H), dn, { a: { jaw: 30, ha: -30 } }) },
    ...(o.extra ? o.extra(X, H) : {}),
  };
}

const base = (H, s, x = {}) => ({ hip: [0, H * s], lean: 44, curl: 16, an: [30, 50], af: [16, 50], fn: [4 * s, 0, 0], ff: [-5 * s, 0, 0], ha: 0, jaw: 4, ...x });
export const KINDS = {
  mireghoul: { name: 'Mire Ghoul', cell: [112, 80, 48, 72], base: base(16, 1), draw: (k, p) => biped(k, ghoul(Z.flesh, 1), p), anims: () => anims(16, 1) },
  lankghast: { name: 'Lank Ghast', cell: [144, 112, 64, 104], base: base(20, 1.25, { lean: 30, curl: 14 }), draw: (k, p) => biped(k, ghoul(Z.fleshB, 1.25, { arm: 10.5, leg: 10, w: 5, claw: 6, ear: 2, eye: Z.eye }), p),
    anims: () => anims(20, 1.25, { coil: 16 }) },
  rootgnawer: { name: 'Root-Gnawer', cell: [112, 80, 48, 72], base: base(14, 1.05, { lean: 50 }), draw: (k, p) => biped(k, ghoul(Z.fleshC, 1.05, { w: 8, arm: 8, leg: 7.5, roots: true }), p),
    anims: () => anims(14, 1.05, { extra: (X, H) => ({
      // up out of the ground under him, jaws first, and the bite on the way up
      burst: { hit: [1, 2, 3], box: [X(-6), X(-40), X(24), X(40)], frames: [fr(4, { hip: [0, X(-10)], lean: 10, curl: 0, ha: -60, jaw: 34, an: [170, 0], af: [165, 0], dirt: 1.2 }), fr(4, { hip: [0, X(H + 2)], lean: 6, curl: -4, ha: -50, jaw: 34, an: [175, 0], af: [170, 0], claw: 1.4, dirt: 1.2 }),
        fr(5, { hip: [0, X(H + 3)], lean: 10, curl: 0, ha: -30, jaw: 6, an: [160, 10], af: [150, 10], dirt: 0.8 }), fr(5, { hip: [X(1), X(H)], lean: 30, curl: 10, ha: -10, jaw: 2, an: [90, 20], af: [70, 20], dirt: 0.4 }), fr(10, { dirt: 0.2 })] },
      under: { loop: true, frames: [fr(8, { hip: [0, X(-60)], dirt: 0.3 }), fr(8, { hip: [0, X(-60)], dirt: 0.5 })] },
    }) }) },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
