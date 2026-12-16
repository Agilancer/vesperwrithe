import {marshHead,shoulder} from './_wildfaces.mjs';
// The ghouls of the Gallowswood (atlas foe_ghouls): grave-eaters. Every one of them comes up out of the earth, hands
// first, and goes about on all fours as often as not. They were men: each stands on the hero's own skeleton
// (tools/art/foes/_elements.mjs kin), gone gaunt and slack, the forearms grown long, the head (pixelled on his skull)
// bald, the nose a hollow, the mouth a row of needles.
//   Mire Ghoul   squat, bloated, mud grey-brown, hung with pond weed; it crawls at him and springs from a crouch
//   Lank Ghast   a long white thing, stooped, all shins and forearms, a long narrow skull: it bounds across the clearing in great leaps
//   Root-Gnawer  low, hunched, earth-brown, most of its head a jaw, roots grown through its hump: it sinks into the ground and comes up under him jaws first
import { kin, beastHead, bareFoot, fromBiped, planes, HB0, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, vlerp, ray, perp, unit, loc, S, Cc, INK, VOID, hash, clamp } from './_elements.mjs';
import { ZOMBIE as Z, FOES_BEASTS as BE, FOES_DEAD as D, FOES_GARRISON as FG, PHOBOS_B2 as P2, ENV } from '../palette.mjs';

const CLAW = BE.claw, MAW = Z.rot, TOOTH = Z.bone, DIRT = Z.dirt, ROOT = BE.root, WEED = FG.moss;
// the mire ghoul's skin: grave flesh gone to clay, grey-brown mud (no green: that is the grindylow's)
const MUD = P2.grave.slice(1, 6);

// the heads, each its own skull pixelled on his: a s m l L the skin from its darkest; r the brow's ridge; o the socket
// and the hollow of the nose; e the glint in it; t T the needles; q the dark of the mouth; w W weed; b B root
const HEADS = {
  // the mire ghoul: bloated and earless, a round wet skull, jowls hung under a slack lip, pond weed draped over the crown
  mire: {
    shut: [
      '......Wsmmll....',
      '.....wWmmmlLLl..',
      '....wWsmmmlLLLl.',
      '....wWsmmmmllLL.',
      '...wWsssmmrrrrr.',
      '...wW.smlLsaoeo.',
      '...w..asmllsaml.',
      '..wW..aassmlloll',
      '..w..aaasstTtTt.',
      '.....aaassmmmll.',
      '......aaassmmm..',
      '.......aaasss...'],
    open: [
      '......Wsmmll....',
      '.....wWmmmlLLl..',
      '....wWsmmmlLLLl.',
      '....wWsmmmmllLL.',
      '...wWsssmmrrrrr.',
      '...wW.smlLsaoeo.',
      '...w..asmllsaml.',
      '..wW..aassmlloll',
      '..w..aaasstTtTt.',
      '.....aaasqqqqqq.',
      '.....aaasqqqqq..',
      '.....aaasstTtT..',
      '......aaassmml..',
      '.......aaasss...'] },
  // the lank ghast: a long narrow skull drawn out behind, the cheeks fallen in, a long lip and a long chin
  lank: {
    shut: [
      '....smmmll......',
      '..ssmmmmllLl....',
      '.ssmmmmmmlLLLl..',
      '.asmmmmmmmllLLl.',
      '.aassmmmmmrrrrr.',
      '..aaasslLsaoeo..',
      '.....aaslsaml...',
      '......aasaolll..',
      '......aaslllm...',
      '......aastTtTt..',
      '.......aasssm...',
      '.......aaasm....',
      '........aasm....'],
    open: [
      '....smmmll......',
      '..ssmmmmllLl....',
      '.ssmmmmmmlLLLl..',
      '.asmmmmmmmllLLl.',
      '.aassmmmmmrrrrr.',
      '..aaasslLsaoeo..',
      '.....aaslsaml...',
      '......aasaolll..',
      '......aaslllm...',
      '......aastTtTt..',
      '.......aasqqqq..',
      '.......aasqqqq..',
      '.......aasqqq...',
      '........atTtT...',
      '........aassm...'] },
  // the root-gnawer: a low small skull under a heavy brow, and most of the head a jaw that juts past the face, tusked;
  // two shoots of root growing out of the crown
  gnaw: {
    shut: [
      '.....bB..bB.....',
      '......bB.bB.....',
      '.......smmlll...',
      '......smmmlLLl..',
      '.....ssmmrrrrrr.',
      '.....assmsaoeo..',
      '....aassmlsaml..',
      '....aasmmllollT.',
      '....aasstTtTtTTl',
      '....aassmmmmllLl',
      '.....aassmmmmll.',
      '......aaasssmm..'],
    open: [
      '.....bB..bB.....',
      '......bB.bB.....',
      '.......smmlll...',
      '......smmmlLLl..',
      '.....ssmmrrrrrr.',
      '.....assmsaoeo..',
      '....aassmlsaml..',
      '....aasmmllollT.',
      '....aasqqqqqqq.T',
      '....aasqqqqqqqTT',
      '....aastTtTtTtTl',
      '....aassmmmmllLl',
      '.....aassmmmmll.',
      '......aaasssmm..'] },
};
const headOf = (R, eye, set) => beastHead(HEADS[set], { a: R[0], s: R[1], m: R[2], l: R[3], L: R[4], r: R[0], o: VOID, e: eye, t: TOOTH[1], T: TOOTH[3], q: MAW[0], w: WEED[1], W: WEED[3], b: ROOT[2], B: ROOT[4] });
// earth thrown up round it as it comes out of the ground (p.dirt: how much)
function clods(k, p) {
  const n = Math.round((p.dirt || 0) * 6); for (let j = 0; j < n; j++) { const x = -10 + hash(j, 3, 9) * 20, y = -1 - hash(j, 5, 2) * (p.dirt || 0) * 9, r = 1 + hash(j, 7, 1) * 1.4;
    k.ball([x * 1.5, y * 1.3], r + 0.5, r, DIRT, { i: 3 }); }
  if (p.dirt) k.poly([[-17, 0], [-11, -3], [-4, -4.5], [4, -4.2], [12, -2.6], [17, 0]], DIRT, { i: 2 });   // the mound it broke
}
// roots grown through the root-gnawer's hump, standing off its back
function rootsOn(k, g) { for (let j = 0; j < 4; j++) { const b = g.at(5 + j * 3.4, -5.6), e = add(b, ray(-160 + j * 24), 7 + (j & 1) * 3); k.tube([b, add(vlerp(b, e, 0.5), [0, -1.2]), e], [2.6, 2, 1.2], ROOT, { i: 3 }); } }
// pond weed hung off the mire ghoul's shoulders and back: strands that fall straight down
function weedsOn(k, g) { for (const [u, v, l, i] of [[15.5, -5.4, 9, 2], [12, -6.2, 7, 3], [8, -5.8, 8, 2], [15, 3.4, 6, 3]]) { const b = g.at(u, v); k.tube([b, add(b, [-0.6, l * 0.5]), add(b, [0.4, l])], [2.4, 2, 1.4], WEED, { i }); } }

// K for kin(): a gaunt man. o: t (the trunk's and the legs' scale), arm (the arms'), wd (the trunk's depth), k (the limbs'
// thickness), roots, eye, head (which of HEADS), fat (a bloated trunk: no ribs, a hung belly), weeds, hump, neck
const ghoul = (R, o = {}) => { const t = o.t ?? 1, a = o.arm ?? 1; return {
  B: { ...HB0, torso: 17 * t, ua: 8.8 * a, fa: 9.8 * a, th: 15 * t * (o.leg ?? 1), sh: 14.5 * t * (o.leg ?? 1), shN: 4.6 * t, shF: 5.2 * t, shDrop: 2.4 * t, wd: o.wd ?? -0.9, k: o.k ?? 0.8, tk: t, belly: o.belly || 0 },
  R: { skin: R, claw: CLAW }, si: 2, sep: R[0], fore: 0.92, neckW: o.neck ?? 4.4, hump: o.hump, fire: { level: [14, 9], up: [13, 9], down: [15, 9] },
  mid: ['gnaw','lank'].includes(o.head) ? (k,g)=>shoulder(k,g,o.head) : undefined,
  head: ['gnaw','lank'].includes(o.head) ? marshHead(o.head) : headOf(R, o.eye || TOOTH[3], o.head), mouth: (p) => ((p.jaw || 0) > 13 ? 'open' : 'shut'), hand: (p) => (p.claw ? 'rake' : 'claw'), leg: 'man', calf: 0.86,
  foot: (k, T, l, far, p, i) => bareFoot(k, T, l, far, R, i, { len: 7, claws: CLAW }),
  // the trunk: a rag knotted round the hips, the belly sunk, the ribs standing on the flank, the spine knuckled
  torso: (c) => {
    if (c.u < 4.4) return Z.rag[c.v < c.back + 1.6 ? 1 : c.v > c.e ? 3 : 2];
    if (c.u < 5.2) return R[1];
    if (o.fat) return c.v > c.front - 1.6 && c.u < 9 ? R[1] : c.v > 1.5 && c.u > 6 && c.u < 11.5 && c.v < c.front - 2.4 ? R[3] : planes(R, c, 2);   // the belly: a lit swell, a shadow under its hang
    if (c.v < c.back + 1.2 && c.u < 15) return R[(c.u % 2.6) < 1.3 ? 3 : 1];
    if (c.u > 6.6 && c.u < 13.4 && c.v < c.e - 0.6 && c.v > c.back + 2.2 && ((c.u + c.v * 0.4) % 2.3) < 0.8) return R[1];
    if (c.u < 8.4 && c.v > c.front - 2) return R[1];
    return planes(R, c, 2); },
  back: o.roots ? (k, g) => rootsOn(k, g) : undefined, backSep: ROOT[0],
  over: o.weeds ? (k, g) => weedsOn(k, g) : undefined, overSep: WEED[0],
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
    // the pounce's own landing, claws in the ground (a long recovery, his to punish)
    pland: { frames: [fr(4, { ...crouch, hip: [X(2), X(H * 0.45)], lean: 70, anT: [X(17), 0, 1], afT: [X(14), 0, 1] }), fr(8, { ...crouch, hip: [X(1), X(H * 0.65)] }), fr(6, {})] },
    // the traversal leap: down on its haunches with the arms flung back; up with the knees drawn to its belly and the
    // claws carried out before it; falling, the arms up and the feet reaching for the ground. Landing: the knees give and
    // the knuckles go down, then it comes up into its stoop
    jump: { frames: [
      fr(6, { ...crouch, hip: [X(-1), X(H * 0.58)], lean: 50, curl: 16, ha: -22, jaw: 10, an: [-34, 44], af: [-22, 44] }),
      fr(6, { hip: [0, X(H + 5)], lean: 40, curl: 6, ha: -12, jaw: 22, an: [108, -8], af: [90, 0], claw: 1, fn: [X(5), X(9), 50], ff: [X(-3), X(7), 70] }),
      fr(6, { hip: [0, X(H + 2)], lean: 24, curl: 8, ha: -4, jaw: 16, an: [146, -24], af: [124, -12], claw: 1, fn: [X(6), X(1), -12], ff: [X(-4), X(3), 12] })] },
    land: { frames: [fr(4, { ...crouch, hip: [X(1), X(H * 0.48)], lean: 64, anT: [X(15), 0, 1], afT: [X(12), 0, 1] }), fr(6, { hip: [0, X(H * 0.86)], lean: 50, curl: 14, jaw: 8 })] },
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
  // squat and bloated: short thick legs under a hung belly, a fat neck, weed off its shoulders
  mireghoul: kind('Mire Ghoul', [160, 128, 72, 112], ghoul(MUD, { head: 'mire', t: 0.92, leg: 0.78, arm: 0.94, wd: 1.2, belly: 3.4, k: 1.12, neck: 6.2, fat: true, weeds: true }), 13, 1, 1.6, 1.5, { lean: 26, curl: 10, an: [24, 40], af: [8, 44] }, { step: 8 }),
  // tall and stooped: long shanks, the trunk hung forward off them, arms to its knees
  lankghast: kind('Lank Ghast', [192, 160, 88, 140], ghoul(Z.fleshB, { head: 'lank', t: 1.1, leg: 1.15, arm: 1.5, k: 0.7, wd: -1.4, neck: 3.6, eye: Z.eye }), 20, 1.25, 1.36, 1.55, { lean: 50, curl: 26, an: [6, 16], af: [-4, 22] }, { coil: 16, step: 7 }),
  // low and hunched: its hump higher than its head, short bowed legs, the jaw carried out in front
  rootgnawer: kind('Root-Gnawer', [160, 128, 72, 112], ghoul(Z.fleshC, { head: 'gnaw', t: 0.94, leg: 0.7, arm: 1.1, wd: 1.4, hump: true, k: 1.04, neck: 5.4, roots: true }), 11, 1.05, 1.62, 1.5, { lean: 62, curl: 20, an: [16, 14], af: [2, 18], ha: -22 }, { step: 8, extra: (X, H) => ({
    // up out of the ground under him, jaws first, and the bite on the way up
    burst: { hit: [1, 2, 3], box: [X(-6), X(-40), X(24), X(40)], frames: [fr(4, { hip: [0, X(-10)], lean: 10, curl: 0, ha: -60, jaw: 34, an: [170, 0], af: [165, 0], dirt: 1.2 }), fr(4, { hip: [0, X(H + 2)], lean: 6, curl: -4, ha: -50, jaw: 34, an: [175, 0], af: [170, 0], claw: 1.4, dirt: 1.2 }),
      fr(5, { hip: [0, X(H + 3)], lean: 10, curl: 0, ha: -30, jaw: 6, an: [160, 10], af: [150, 10], dirt: 0.8 }), fr(5, { hip: [X(1), X(H)], lean: 30, curl: 10, ha: -10, jaw: 2, an: [90, 20], af: [70, 20], dirt: 0.4 }), fr(10, { dirt: 0.2 })] },
    under: { loop: true, frames: [fr(8, { hip: [0, X(-60)], dirt: 0.3 }), fr(8, { hip: [0, X(-60)], dirt: 0.5 })] },
  }) }),
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
