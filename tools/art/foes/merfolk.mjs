// The river folk of the Gallowswood (atlas foe_merfolk): what lives under the black water at the fords. Not the
// aqueduct's fish-men: these are old and of the wood, weed-haired and eel-skinned. Painted with the elements' kit.
//   River Nix     rises to the chest out of the river, its weed hair streaming, and spits a gob of river at him
//   Grindylow     a squat green imp with a frog's legs and arms too long: its eyes come up first (the tell), then it
//                 leaps out of the water in an arc on to the bank, fights there, and leaps back in
//   Weir Warden   tall, scaled like a pike, a crown of reeds: it stands up out of the deep and throws its leister
// The river ones (nix, warden) are drawn with the water's surface on y = 0: everything below it is cut away.
import { E, biped, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, sub, vlerp, ray, perp, unit, loc, S, Cc, INK, WHITE, HALF, hash } from './_elements.mjs';
import { ENV, ZOMBIE as Z, FOES_BEASTS as BE } from '../palette.mjs';

const KELP = E.kelp, EEL = E.eel, WAT = E.water, MAW = Z.rot, TOOTH = Z.bone, WOOD = ENV.wood, IRON = BE.claw;

// ------------------------------------------------------------------------------------------------ the parts
// a long head, the mouth wide and full of pike's teeth, a round black eye with a pale ring
function riverHead(k, q, deg, p, R, o = {}) {
  const L = loc(q, deg), jaw = p.jaw || 0, J = loc(L(-0.5, 1.4), deg + jaw);
  k.poly([J(-2, -0.4), J(6.8, 0), J(6.2, 1.8), J(-1.5, 2.2)], R, { i: 2 });
  if (jaw > 6) { k.poly([L(-0.5, 0.8), L(7, 0.6), J(6.4, -0.2), J(-0.5, 0.4)], MAW, { i: 0, rim: false }); for (const x of [1, 2.5, 4, 5.5]) { k.px(L(x, 1), TOOTH[3]); k.px(J(x, -0.3), TOOTH[3]); } }
  k.ball(L(0, -1.2), 4.6, 4, R, { a: deg, i: 3, hi: true });
  k.poly([L(0.5, -3), L(4.6, -2.2), L(7.4, -0.4), L(7.2, 1), L(0.5, 1.4)], R, { i: 3 });
  k.dot(L(3, -1.8), o.ring || TOOTH[2], 3, 3); k.dot(L(3, -1.8), INK, 2, 2); k.px(L(2.6, -2.4), WHITE);
  for (const x of [-2.6, -1.4]) k.line(L(x, -0.8), L(x + 0.4, 1.4), R[1]);   // gill slits
  k.mark('fire', L(7.2, 0.8));
}
// weed hair: long streaming strands from the crown over the back, swinging with p.hs
function weedHair(k, g, p, n = 6, l = 14) {
  const top = add(g.head, [-1, -4]);
  for (let j = 0; j < n; j++) { const a = 98 + j * 6 + (p.hs || 0) * 6, b = add(top, [-1.5 - j * 0.7, j * 0.5]), m = add(b, ray(a), l * 0.5), e = add(add(m, ray(a + 8 + (p.hs || 0) * 8), l * 0.5), [0, j * 0.6]);
    k.tube([b, m, e], [1.8, 1.5, 0.8], KELP, { i: j % 2 ? 2 : 3 }); }
}
function webHand(k, el, h, far, p, R) {
  const u = unit(el, h), n = perp(u), s = far ? -1 : 0, op = p.claw || 0;
  k.poly([add(h, n, -1.4), add(add(h, u, 3.6), n, -2.2 - op), add(add(h, u, 4.4), n, 0), add(add(h, u, 3.6), n, 2.2 + op), add(h, n, 1.4)], KELP, { i: 2 + s });
  k.ball(h, 1.8, 1.6, R, { i: 3 + s });
}
function frogFoot(k, a, pitch, far, R) {
  const u = ray(pitch || 0), n = perp(u), s = far ? -1 : 0;
  k.poly([add(a, n, -1), add(add(a, u, 5), n, -0.4), add(add(a, u, 7), n, 1.6), add(add(a, u, 3), n, 1.8), add(add(a, u, -1.5), n, 1.6)], R, { i: 2 + s });
  k.line(add(add(a, u, 3), n, 1.2), add(add(a, u, 6.5), n, 1.4), KELP[3 + s]);
}
// the leister: an eel-spear, a long ash shaft and a comb of barbed iron tines
function leister(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), butt = add(h, u, -(o.back ?? 16)), top = add(h, u, o.fwd ?? 18);
  k.shaft(butt, top, WOOD, { w: 2, i: 3 });
  k.shaft(add(top, n, -3.4), add(top, n, 3.4), IRON, { w: 1.6, i: 2 });
  for (const d of [-3, -1, 1, 3]) { const b = add(top, n, d), t = add(b, u, 7); k.shaft(b, t, IRON, { w: 1.2, i: 3 }); k.px(add(add(b, u, 5), n, d > 0 ? -1 : 1), IRON[3]); }
  return add(top, u, 7);
}
// a ring of water round it where it breaks the surface (p.ring: how wide), drawn on top
function surface(k, p) {
  const w = p.ring || 0; if (!w) return;
  k.poly([[-w, 0], [-w * 0.6, -1.6], [0, -2.2], [w * 0.6, -1.6], [w, 0]], WAT, { i: 2 });
  for (let j = 0; j < 4; j++) k.px([-w + 2 + j * (w / 2), -1 - (j & 1)], WAT[4]);
  if (p.drip) for (let j = 0; j < 5; j++) k.dot([-w * 0.8 + hash(j, 2, 5) * w * 1.6, -3 - hash(j, 4, 6) * p.drip * 10], WAT[3], 1, 2);
}

const river = (R, BL, sc, o = {}) => ({
  d: { T: 13 * sc, UA: 7.5 * sc, FA: 7.5 * sc, TH: 8 * sc, SH: 8 * sc, ANK: 2, NK: 2.6 * sc, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [7 * sc, 7 * sc, 9.5 * sc], aw: [3.2 * sc, 2.6 * sc, 2 * sc], lw: [3.8 * sc, 3 * sc, 2.4 * sc],
  R: { body: R, belly: BL, arm: R, leg: R }, belly: 0.35, sep: R[0],
  back: (k, g, p) => { if (o.hair) weedHair(k, g, p, o.hair, o.hairL || 14); if (o.leisterBack) o.leisterBack(k, g, p); },
  head: (k, g, p) => { riverHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0) - 20) * 0.4, p, R, o);
    if (o.crown) for (let j = 0; j < 5; j++) { const b = add(g.head, [-3 + j * 1.6, -4.6]); k.tube([b, add(b, ray(-100 + j * 6 - (p.hs || 0) * 4), 5 + (j % 2) * 2)], [1.4, 0.6], KELP, { i: 4 }); } },
  hand: (k, el, h, far, p) => webHand(k, el, h, far, p, R),
  foot: (k, a, pitch, far) => frogFoot(k, a, pitch, far, R),
  near: o.leister ? (k, g, p) => { if (p.wa !== undefined && p.hip[1] > -12) { const tip = leister(k, g.armN.hand, p.wa); k.mark('tip', tip); } } : undefined,
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, 18 * sc); surface(k, p); },
});

// up out of the water: hip below the surface (everything under y = 0 is cut away)
function riverAnims(s, o) {
  const X = (v) => v * s, H = o.H, up = (h, x = {}) => ({ hip: [0, X(h)], ring: X(9), ...x });
  const dn = { hip: [0, X(H - 8)], lean: 30, curl: 10, ha: 30, jaw: 20, an: [120, 30], af: [140, 30], ring: X(10), drip: 0.4 };
  return {
    under: { loop: true, frames: [fr(20, up(-30, { ring: 0 }))] },
    // 32 ticks: the tell is long enough to see coming and step back from
    rise: { frames: [fr(8, up(H - 22, { ring: X(5), drip: 1, ha: -30, hs: 1 })), fr(7, up(H - 16, { ring: X(8), drip: 1, ha: -24, hs: 1 })), fr(6, up(H - 8, { ring: X(10), drip: 0.8, ha: -10 })), fr(5, up(H + 1, { ring: X(10), drip: 0.4 })), fr(6, up(H, {}))] },
    idle: { loop: true, frames: cycle(4, 10, (t) => up(H + S(t) * 0.8, { hs: S(t), jaw: t < 0.5 ? 4 : 0 })) },
    sink: { frames: [fr(5, up(H + 1, { ha: -10 })), fr(5, up(H - 8, { ring: X(10), ha: -24, hs: -1 })), fr(5, up(H - 18, { ring: X(8), ha: -30, hs: -1, drip: 0.6 })), fr(6, up(H - 30, { ring: X(5) }))] },
    hurt: { frames: [fr(3, up(H + 1, { lean: -10, curl: -8, ha: -30, jaw: 24, an: [80, 40], af: [60, 40], drip: 0.6 })), fr(8, up(H - 2, { lean: 4, ha: -10, jaw: 10 }))] },
    death: { frames: [fr(5, up(H + 1, { lean: -14, curl: -10, ha: -40, jaw: 30, an: [150, 30], af: [130, 30], drip: 1 })), fr(8, { ...dn }), fr(8, { ...dn, hip: [0, X(H - 16)], ha: 40, ring: X(8) }), fr(8, { ...dn, hip: [0, X(H - 26)], ring: X(6) }), ...fade(fr(5, { ...dn, hip: [0, X(H - 34)], ring: X(4) }), 3, 5)] },
    ...o.extra(X, H, up),
  };
}

const splash = { n: 5, dur: 4, cell: [48, 40, 24, 32], draw: (k, a, f) => {
  const h = [6, 14, 18, 12, 6][f], w = 4 + f * 3;
  for (const sd of [-1, 0, 1]) { const b = [sd * w * 0.6, 0], t = [sd * (w + 2), -h * (sd ? 0.7 : 1)]; k.tube([b, vlerp(b, t, 0.6), t], [3 - f * 0.4, 2, 1], WAT, { i: f > 2 ? 2 : 3 }); }
  if (f > 1) for (let j = 0; j < 4 + f; j++) k.dot([(hash(j, f, 3) - 0.5) * w * 3, -h * hash(j, 7, f) - 2], WAT[j % 2 ? 4 : 3], 1, 2);
  k.poly([[-w - 3, 0], [-w, -2], [w, -2], [w + 3, 0]], WAT, { i: 3 }); } };
const glob = { n: 3, dur: 4, cell: [24, 24, 12, 12], draw: (k, a, f) => { k.ball([0, 0], 3.4 + (f === 1 ? 0.5 : 0), 3 - (f === 1 ? 0.5 : 0), WAT, { i: 2, hi: true }); k.ball([-2.6 + f, 1.6], 1.4, 1.2, KELP, { i: 3 }); k.px([1, -1], WAT[4]); } };
const spear = { angles: HALF, n: 1, cell: [64, 64, 32, 32], draw: (k, a) => { const u = ray(a); leister(k, add([0, 0], u, -6), a, { back: 16, fwd: 6 }); } };

export const KINDS = {
  nix: { name: 'River Nix', cell: [96, 80, 48, 64], base: { hip: [0, 1], lean: 8, curl: 6, an: [30, 60], af: [20, 60], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0 },
    draw: (k, p) => biped(k, river(EEL, E.belly, 1, { hair: 7, hairL: 15, ring: KELP[5] }), p),
    anims: () => riverAnims(1, { H: 1, extra: (X, H, up) => ({
      // the throat fills, the head goes back, and it spits: the gob leaves the open mouth
      attack: { hit: 3, frames: [fr(8, up(H, { ha: -10, jaw: 2, an: [60, 50], af: [40, 50] })), fr(10, up(H - 1, { lean: -4, curl: -8, ha: -30, jaw: 4, an: [80, 60], af: [70, 60], hs: -1 })),
        fr(4, up(H + 1, { lean: 16, curl: 12, ha: 4, jaw: 26, an: [40, 40], af: [30, 40], hs: 1 })), fr(4, up(H + 1, { lean: 20, curl: 14, ha: 6, jaw: 30, an: [30, 40], af: [20, 40], hs: 1 })), fr(12, up(H, { lean: 12, jaw: 8 })), fr(6, up(H))] },
    }) }),
    shots: { glob, splash } },
  grindylow: { name: 'Grindylow', cell: [112, 80, 52, 70], base: { hip: [0, 10], lean: 40, curl: 18, an: [40, 50], af: [26, 50], fn: [6, 0, 0], ff: [-6, 0, 0], ha: 0, jaw: 2 },
    draw: (k, p) => biped(k, { ...river(E.toad, E.toadB, 0.95, { ring: E.toadB[3] }), d: { T: 11, UA: 9, FA: 9, TH: 7, SH: 7.5, ANK: 2, NK: 2.4, shD: 2.5, shN: -0.5, shF: 1.6, kb: 1 }, tw: [8.5, 9, 9], lw: [4.6, 3.4, 2.4] }, p),
    anims() {
      const H = 10, crouch = { hip: [-1, 6], lean: 50, curl: 16, ha: -16, an: [20, 40], af: [10, 40], fn: [7, 0, -10], ff: [-6, 0, -10], jaw: 6 };
      const fly = { hip: [0, 14], lean: 40, curl: 4, ha: -8, jaw: 24, an: [100, -6], af: [86, 0], claw: 1.4, fn: [-7, 5, 30], ff: [-10, 3, 30], drip: 0.6 };
      const hop = { loop: true, speed: 1.4, frames: [fr(6, crouch), fr(5, { ...fly, hip: [1, 13], jaw: 6, claw: 0, an: [60, 30], af: [50, 30], drip: 0 }), fr(5, { ...fly, hip: [2, 12], jaw: 4, claw: 0, an: [40, 40], af: [30, 40], fn: [3, 1, 0], ff: [-4, 1, 0], drip: 0 }), fr(5, { hip: [1, 8], lean: 46, curl: 16 })] };
      return {
        idle: { loop: true, frames: cycle(4, 10, (t) => ({ hip: [0, H + S(t) * 0.4], jaw: t < 0.5 ? 6 : 2, ha: S(t) * 4 })) },
        move: hop,
        // only the eyes and the crown of the head above the water: the tell before it leaps
        lurk: { loop: true, frames: cycle(4, 8, (t) => ({ hip: [0, -9.5 + S(t) * 0.6], lean: 10, curl: 0, ha: -4, ring: 6 })) },
        under: { loop: true, frames: [fr(20, { hip: [0, -40] })] },
        crouch: { frames: [fr(6, { ...crouch, hip: [-1, 8] }), fr(8, crouch)] },
        air: { loop: true, hit: [0, 1], box: [-2, -26, 24, 24], frames: [fr(5, fly), fr(5, { ...fly, an: [108, -12], af: [94, -6], jaw: 30 })] },
        land: { frames: [fr(4, { ...crouch, hip: [1, 5], lean: 60, anT: [14, 0, 1], afT: [11, 0, 1] }), fr(8, { ...crouch, hip: [0, 7] }), fr(6, {})] },
        attack: { hit: [2, 3], box: [4, -28, 22, 28], frames: [fr(8, { lean: 20, curl: 6, ha: -12, jaw: 14, an: [160, 20], af: [140, 30], claw: 1 }), fr(10, { hip: [-1, 11], lean: 10, curl: 0, ha: -18, jaw: 26, an: [176, 10], af: [166, 20], claw: 1.4 }),
          fr(3, { hip: [2, 9], lean: 50, curl: 14, jaw: 30, an: [80, 10], af: [110, 10], claw: 1.4, fn: [9, 0, 0], sm: [-90, 20] }), fr(4, { hip: [3, 8], lean: 56, curl: 14, jaw: 20, an: [40, 10], af: [70, 10], fn: [9, 0, 0], sm: [-30, 70] }), fr(12, { hip: [2, 9], lean: 46, jaw: 6, fn: [8, 0, 0] }), fr(6, {})] },
        hurt: { frames: [fr(3, { hip: [-1.5, 10.5], lean: 14, curl: -8, ha: -24, jaw: 24, an: [80, 40], af: [60, 40] }), fr(8, { hip: [-2, 10], lean: 30, ha: -10, jaw: 10 }), fr(5, {})] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4], ha: 12, jaw: 20, anT: [20, 1], afT: [17, 1], fn: [-12, 0.5, 0], ff: [-14, 0.5, 0] }), { a: { jaw: 30, ha: -30 } }) },
      };
    },
    shots: { splash } },
  weirwarden: { name: 'Weir Warden', cell: [128, 112, 56, 88], base: { hip: [0, -2], lean: 4, curl: 4, anT: [8, 22], af: [20, 50], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0, wa: -80 },
    draw: (k, p) => biped(k, river(E.scale, E.scaleB, 1.3, { crown: true, hair: 3, hairL: 10, ring: E.scaleB[4], leister: true }), p),
    anims: () => riverAnims(1.3, { H: -1.5, extra: (X, H, up) => ({
      // the leister comes back over its shoulder (the tell, held), then the throw: the spear leaves the hand
      attack: { hit: 2, from: 'tip', frames: [fr(8, up(H, { anT: [2, X(24)], wa: -30, lean: 0 })), fr(16, up(H - 0.5, { anT: [-6, X(26)], wa: -18, lean: -10, curl: -6, ha: -6, jaw: 6 })),
        fr(3, up(H + 0.5, { anT: [8, X(28)], wa: -14, lean: 10, curl: 8, jaw: 20, sm: [-120, -40] })), fr(3, up(H + 0.5, { an: [100, 0], wa: undefined, lean: 18, curl: 12, jaw: 24 })), fr(16, up(H, { an: [80, 10], wa: undefined, lean: 12, jaw: 6 })), fr(10, up(H, { an: [40, 40], wa: undefined })), fr(8, up(H))] },
    }) }),
    shots: { spear, splash } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
