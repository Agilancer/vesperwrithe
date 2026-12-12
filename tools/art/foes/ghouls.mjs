// The ghouls of the Gallowswood (atlas foe_ghouls): grave-eaters. Every one of them comes up out of the earth, hands
// first, and goes about on all fours as often as not. They were men: each stands on the hero's own skeleton
// (tools/art/foes/_elements.mjs kin), gone gaunt and slack, the forearms grown long, the head (pixelled on his skull)
// bald, the nose a hollow, the mouth a row of needles.
//   Mire Ghoul   grey-green and bald; it crawls at him and springs from a crouch
//   Lank Ghast   a long white thing, all shins and forearms: it bounds across the clearing in great leaps
//   Root-Gnawer  stocky, earth-brown, roots grown through it: it sinks into the ground and comes up under him jaws first
import { kin, beastHead, bareFoot, fromBiped, planes, HB0, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, vlerp, ray, perp, unit, loc, S, Cc, INK, VOID, hash, clamp } from './_elements.mjs';
import { ZOMBIE as Z, FOES_BEASTS as BE, FOES_DEAD as D, ENV } from '../palette.mjs';

const CLAW = BE.claw, MAW = Z.rot, TOOTH = Z.bone, DIRT = Z.dirt, ROOT = BE.root;

// the head: a man's skull with the flesh drawn tight on it. E F the ear laid back to a point; r the brow's ridge; o the
// socket and the hollow of the nose; e the glint in it; t T the needles; q the dark of the mouth
const HEAD = {
  shut: [
    '........smmll...',
    '.......smmlLLl..',
    '......smmmlLLLl.',
    '..E...ssmmmllLL.',
    '..FEEassmmmrrrr.',
    '...FEEslLsaoeo..',
    '......aaslsaml..',
    '......aaasaoll..',
    '.......aastTtTt.',
    '.......aaasssm..',
    '........aaasm...',
    '........aasms...'],
  open: [
    '........smmll...',
    '.......smmlLLl..',
    '......smmmlLLLl.',
    '..E...ssmmmllLL.',
    '..FEEassmmmrrrr.',
    '...FEEslLsaoeo..',
    '......aaslsaml..',
    '......aaasaoll..',
    '.......aastTtTt.',
    '.......aasqqqqq.',
    '.......aasqqqq..',
    '........aatTtT..',
    '........aassm...'],
};
const headOf = (R, eye) => beastHead(HEAD, { a: R[0], s: R[1], m: R[2], l: R[3], L: R[4], E: R[3], F: R[1], r: R[0], o: VOID, e: eye, t: TOOTH[1], T: TOOTH[3], q: MAW[0] });
// earth thrown up round it as it comes out of the ground (p.dirt: how much)
function clods(k, p) {
  const n = Math.round((p.dirt || 0) * 6); for (let j = 0; j < n; j++) { const x = -10 + hash(j, 3, 9) * 20, y = -1 - hash(j, 5, 2) * (p.dirt || 0) * 9, r = 1 + hash(j, 7, 1) * 1.4;
    k.ball([x * 1.5, y * 1.3], r + 0.5, r, DIRT, { i: 3 }); }
  if (p.dirt) k.poly([[-17, 0], [-11, -3], [-4, -4.5], [4, -4.2], [12, -2.6], [17, 0]], DIRT, { i: 2 });   // the mound it broke
}
// a few roots grown through the root-gnawer's back and arms
function rootsOn(k, g) { for (let j = 0; j < 3; j++) { const b = g.at(4 + j * 4, -4.6), e = add(b, ray(-150 + j * 25), 5 + j); k.tube([b, vlerp(b, e, 0.5), e], [1.8, 1.4, 0.8], ROOT, { i: 3 }); } }

// K for kin(): a gaunt man. o: t (the trunk's and the legs' scale), arm (the arms'), wd (the trunk's depth), k (the limbs'
// thickness), roots, eye
const ghoul = (R, o = {}) => { const t = o.t ?? 1, a = o.arm ?? 1; return {
  B: { ...HB0, torso: 17 * t, ua: 8.8 * a, fa: 9.8 * a, th: 15 * t * (o.leg ?? 1), sh: 14.5 * t * (o.leg ?? 1), shN: 4.6 * t, shF: 5.2 * t, shDrop: 2.4 * t, wd: o.wd ?? -0.9, k: o.k ?? 0.8, tk: t },
  R: { skin: R, claw: CLAW }, si: 2, sep: R[0], fore: 0.92, neckW: 4.4, fire: { level: [14, 9], up: [13, 9], down: [15, 9] },
  head: headOf(R, o.eye || TOOTH[3]), mouth: (p) => ((p.jaw || 0) > 13 ? 'open' : 'shut'), hand: (p) => (p.claw ? 'rake' : 'claw'), leg: 'man', calf: 0.86,
  foot: (k, T, l, far, p, i) => bareFoot(k, T, l, far, R, i, { len: 7, claws: CLAW }),
  // the trunk: a rag knotted round the hips, the belly sunk, the ribs standing on the flank, the spine knuckled
  torso: (c) => {
    if (c.u < 4.4) return Z.rag[c.v < c.back + 1.6 ? 1 : c.v > c.e ? 3 : 2];
    if (c.u < 5.2) return R[1];
    if (c.v < c.back + 1.2 && c.u < 15) return R[(c.u % 2.6) < 1.3 ? 3 : 1];
    if (c.u > 6.6 && c.u < 13.4 && c.v < c.e - 0.6 && c.v > c.back + 2.2 && ((c.u + c.v * 0.4) % 2.3) < 0.8) return R[1];
    if (c.u < 8.4 && c.v > c.front - 2) return R[1];
    return planes(R, c, 2); },
  back: o.roots ? (k, g) => rootsOn(k, g) : undefined,
  // what is left of his shirt hangs from the knot in tatters
  lower: (k, g, p) => { if (Math.abs(p.lean || 0) > 70) return; const a0 = g.at(3.6, -3.6), b0 = g.at(3.6, 3.4); k.poly([a0, b0, add(b0, [-0.5, 6]), add(vlerp(a0, b0, 0.66), [0, 3.4]), add(vlerp(a0, b0, 0.4), [-0.6, 7.4]), add(a0, [-0.4, 4])], Z.rag, { i: 2 }); }, lowerSep: Z.rag[0],
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, 20 * a + 4); clods(k, p); },
}; };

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
    move: { loop: true, speed: +(X(10) / (6 * 5 * 0.6)).toFixed(3), frames: cycle(6, o.step ?? 8, crawl) },
    // out of the earth: the hands first, clawing at the air, then the head, then it hauls itself out on to its knees
    rise: { frames: [fr(8, rise(-18, 0, { ha: -40 })), fr(8, rise(-13, 6, { ha: -40 })), fr(8, rise(-8, 24, { ha: -30 })), fr(8, rise(-3, 60, { ha: -20, an: [90, 30], af: [60, 40], lean: 30 })),
      fr(8, rise(-2, 90, { ha: -10, lean: 54, anT: [X(14), 0, 1], afT: [X(11), 0, 1], dirt: 0.7 })), fr(8, { ...crouch, dirt: 0.4 }), fr(8, { ...crouch, hip: [X(-1), X(H * 0.8)], lean: 50, dirt: 0.2 })] },
    // and back into it (the root-gnawer): the same, backwards
    sink: { frames: [fr(6, { ...crouch, dirt: 0.4 }), fr(6, rise(-2, 90, { ha: -10, lean: 54, anT: [X(14), 0, 1], afT: [X(11), 0, 1], dirt: 0.7 })), fr(6, rise(-8, 120, { ha: 10, lean: 60, an: [60, 40], af: [50, 40] })), fr(6, rise(-18, 120, { ha: 10, lean: 60 })), fr(10, rise(-60, 0, { dirt: 0.5 }))] },
    // the rake: it gathers itself, rears with both hands back over its head and the jaw wide (the tell, held), brings
    // them down in one smear, and hangs at the bottom of the blow with its weight on the front foot before it gathers again
    attack: { hit: [2, 3], box: [X(4), X(-34), X(26), X(32)], frames: [
      fr(8, { hip: [X(-1), X(H + 0.5)], lean: 20, curl: 6, ha: -12, jaw: 16, an: [150, 30], af: [130, 40], claw: 1 }),
      fr(14, { hip: [X(-2.4), X(H + 1.4)], lean: 4, curl: -4, ha: -18, jaw: 28, an: [176, 24], af: [160, 34], claw: 1.4, fn: [X(4), 0, 0], ff: [X(-7), 0, 0] }),
      fr(3, { hip: [X(2), X(H - 0.4)], lean: 44, curl: 10, ha: -2, jaw: 30, an: [78, 8], af: [120, 16], claw: 1.4, fn: [X(9), 0, 0], ff: [X(-6), 0, 0], sm: [-110, 30] }),
      fr(7, { hip: [X(4), X(H - 1.6)], lean: 58, curl: 12, jaw: 22, an: [34, 8], af: [60, 10], claw: 1.4, fn: [X(10), 0, 0], ff: [X(-6), 0, 0] }),
      fr(12, { hip: [X(3), X(H - 1)], lean: 50, curl: 10, jaw: 8, an: [20, 30], af: [40, 20], fn: [X(9), 0, 0], ff: [X(-6), 0, 0] }),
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

// the old keys are in the old ghoul's own lengths: cs carries them on to the hero's; bs sizes the blows' boxes to the new arms
const base = (H, s, x = {}) => ({ hip: [0, H * s], lean: 44, curl: 16, an: [30, 50], af: [16, 50], fn: [4 * s, 0, 0], ff: [-5 * s, 0, 0], ha: 0, jaw: 4, ...x });
const sized = (A, bs) => { for (const an of Object.values(A)) if (an.box) an.box = an.box.map((v) => Math.round(v * bs)); return A; };
const kind = (name, cell, K, H, s, cs, bs, bx, o = {}) => ({ name, cell, base: base(H, s, bx), draw: (k, p) => kin(k, K, fromBiped(p, cs, { level: 46, leg: 26 })), anims: () => sized(anims(H, s, o), bs) });
export const KINDS = {
  mireghoul: kind('Mire Ghoul', [160, 128, 72, 112], ghoul(Z.flesh), 16, 1, 1.6, 1.5, {}, { step: 8 }),
  lankghast: kind('Lank Ghast', [192, 160, 88, 140], ghoul(Z.fleshB, { t: 1.14, arm: 1.26, k: 0.74, wd: -1.2, eye: Z.eye }), 20, 1.25, 1.36, 1.55, { lean: 30, curl: 14 }, { coil: 16, step: 7 }),
  rootgnawer: kind('Root-Gnawer', [160, 128, 72, 112], ghoul(Z.fleshC, { t: 0.94, wd: 0.6, k: 0.96, roots: true }), 14, 1.05, 1.62, 1.5, { lean: 50 }, { step: 8, extra: (X, H) => ({
    // up out of the ground under him, jaws first, and the bite on the way up
    burst: { hit: [1, 2, 3], box: [X(-6), X(-40), X(24), X(40)], frames: [fr(4, { hip: [0, X(-10)], lean: 10, curl: 0, ha: -60, jaw: 34, an: [170, 0], af: [165, 0], dirt: 1.2 }), fr(4, { hip: [0, X(H + 2)], lean: 6, curl: -4, ha: -50, jaw: 34, an: [175, 0], af: [170, 0], claw: 1.4, dirt: 1.2 }),
      fr(5, { hip: [0, X(H + 3)], lean: 10, curl: 0, ha: -30, jaw: 6, an: [160, 10], af: [150, 10], dirt: 0.8 }), fr(5, { hip: [X(1), X(H)], lean: 30, curl: 10, ha: -10, jaw: 2, an: [90, 20], af: [70, 20], dirt: 0.4 }), fr(10, { dirt: 0.2 })] },
    under: { loop: true, frames: [fr(8, { hip: [0, X(-60)], dirt: 0.3 }), fr(8, { hip: [0, X(-60)], dirt: 0.5 })] },
  }) }),
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
