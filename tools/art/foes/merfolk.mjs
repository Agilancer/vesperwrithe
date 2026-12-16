import {marshHead,shoulder} from './_wildfaces.mjs';
// The river folk of the Gallowswood (atlas foe_merfolk): what lives under the black water at the fords. Not the
// aqueduct's fish-men: these are old and of the wood, weed-haired and eel-skinned.
//   River Nix     rises to the chest out of the river, its weed hair streaming, and spits a gob of river at him
//   Grindylow     a squat imp the cold teal of deep water, weed on its head and shoulder, wet, with a frog's legs, great webbed hands and arms too long: its eyes come up first (the tell), then it
//                 leaps out of the water in an arc on to the bank, fights there, and leaps back in
//   Weir Warden   tall, scaled like a pike, a crown of reeds: it stands up out of the deep and throws its leister
// They are built as the hero is built (tools/art/foes/_elements.mjs kin: his trunk and shoulders in his three-quarter
// view, his banded limbs, heads on a grid of his head's size), a merman about his height, and keep what is the river's:
// a fish's face with no nose and a mouth to under the eye, gills, a crest, fins down the back and the forearm, webbed
// hands and feet. The Warden's throw is the hero's own throw, slowed, the leister held back at his ear to be read.
// The river ones (nix, warden) are drawn with the water's surface on y = 0: everything below it is cut away.
import { E, kin, beastHead, bareFoot, fromBiped, planes, HB0, fr, cycle, fade, bakeFamily, bipedDeath, down, arcSmear, add, sub, vlerp, ray, perp, unit, loc, S, Cc, INK, VOID, WHITE, HALF, hash, clamp, blend } from './_elements.mjs';
import { ENV, ZOMBIE as Z, FOES_BEASTS as BE } from '../palette.mjs';
import { heroAnim } from '../humanoid.mjs';

const KELP = E.kelp, EEL = E.eel, WAT = E.water, MAW = Z.rot, TOOTH = Z.bone, WOOD = ENV.wood, IRON = BE.claw, FIN = E.fin;

// ------------------------------------------------------------------------------------------------ the parts
// the head, on the hero's skull: C c the crest (ray, web); O the pale ring of the eye, e its black, W the glint;
// g the gill slits; t the lip; b the pale throat; T the pike's teeth; q the dark of the mouth
const HEAD = {
  shut: [
    '.......C.C......',
    '......CcCcC.....',
    '......csmmlLl...',
    '.....Ccsmmllll..',
    '.....csmmmlOOl..',
    '....CcsmmmOWeOL.',
    '.....asmmmlOOlLL',
    '.....agsmmmllLLL',
    '......agsmttttt.',
    '......aagsmmmml.',
    '.......aasbbbb..',
    '........asms....'],
  open: [
    '.......C.C......',
    '......CcCcC.....',
    '......csmmlLl...',
    '.....Ccsmmllll..',
    '.....csmmmlOOl..',
    '....CcsmmmOWeOL.',
    '.....asmmmlOOlLL',
    '.....agsmmmllLLL',
    '......agsmTtTtT.',
    '......aagqqqqq..',
    '.......aaqqqqq..',
    '.......aasTtTt..',
    '........asbbb...'],
};
const headOf = (R, BL, o = {}) => { const n = R.length; return beastHead(HEAD, { a: R[n - 6] ?? R[0], s: R[n - 5], m: R[n - 4], l: R[n - 3], L: R[n - 2], C: (o.fin || FIN)[4], c: (o.fin || FIN)[2], O: o.ring || TOOTH[2], e: VOID, W: WHITE, g: R[0], t: R[1], b: BL[BL.length - 2], T: TOOTH[3], q: MAW[0] }); };
// weed hair: long streaming strands from the crown over the back, swinging with p.hs
function weedHair(k, g, p, n = 6, l = 14) {
  const top = add(g.neck, add([0, 0], g.up, 11.5));
  for (let j = 0; j < n; j++) { const a = 98 + j * 6 + (p.hs || 0) * 6, b = add(top, [-2.5 - j * 0.8, j * 0.7]), m = add(b, ray(a), l * 0.5), e = add(add(m, ray(a + 8 + (p.hs || 0) * 8), l * 0.5), [0, j * 0.6]);
    k.tube([b, m, e], [2, 1.7, 0.8], KELP, { i: j % 2 ? 2 : 3 }); }
}
// the fin down the spine: rays with skin between them
function backFin(k, g, R2, wd, n = 5) {
  const pts = []; for (let j = 0; j <= n; j++) { const u = 15 - j * 2.4, b = g.at(u, -6.4 - wd); pts.push(b); }
  const out = pts.map((b, j) => add(b, sub(g.at(15 - j * 2.4, -6.4 - wd - (j % 2 ? 3 : 5.4) * (1 - j / (n + 2))), g.at(15 - j * 2.4, -6.4 - wd)), 1));
  k.poly([...pts, ...out.slice().reverse()], R2, { i: 2 });
  for (let j = 0; j <= n; j += 2) k.line(pts[j], out[j], R2[4]);
}
// the leister: an eel-spear, a long ash shaft bound with cord into an iron socket, and three tines springing from it, the
// outer two splayed, every one barbed back down its inner edge (a fork to hold what it sticks, not to dig with)
function leister(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), butt = add(h, u, -(o.back ?? 31)), top = add(h, u, o.fwd ?? 33);
  k.shaft(butt, top, WOOD, { w: 2, i: 3 });
  k.shaft(add(top, u, -5), add(top, u, 1), IRON, { w: 3.4, i: 2 });
  k.shaft(add(top, u, -7.4), add(top, u, -5.6), KELP, { w: 3, i: 3 });
  for (const d of [-1, 0, 1]) { const b = add(add(top, u, 0.6), n, d * 1.2), m = add(add(top, u, 5), n, d * 4.6), t = add(add(top, u, d ? 12 : 14), n, d * 4.6), s2 = d > 0 ? -1 : 1;
    k.shaft(b, m, IRON, { w: 1.6, i: 2 }); k.shaft(m, t, IRON, { w: 1.5, i: 3 });
    k.shaft(add(t, u, -0.6), add(add(t, u, -4.4), n, s2 * 2.6), IRON, { w: 1.2, i: 3 });   // the barb
    if (!d) k.shaft(add(t, u, -4), add(add(t, u, -7.4), n, -2.4), IRON, { w: 1.2, i: 3 }); }
  return add(top, u, 14);
}
// a ring of water round it where it breaks the surface (p.ring: how wide), drawn on top
function surface(k, p) {
  const w = p.ring || 0; if (!w) return;
  k.poly([[-w, 0], [-w * 0.6, -1.6], [0, -2.2], [w * 0.6, -1.6], [w, 0]], WAT, { i: 2 });
  for (let j = 0; j < 4; j++) k.dot([-w + 2 + j * (w / 2), -1 - (j & 1)], WAT[4], 2, 1);
  if (p.drip) for (let j = 0; j < 5; j++) k.dot([-w * 0.8 + hash(j, 2, 5) * w * 1.6, -3 - hash(j, 4, 6) * p.drip * 10], WAT[3], 1, 2);
}

// K for kin(). o: z (size), wd, lk (limb thickness), hair, crown, scales, leister, ring, build (overrides of B)
const river = (R, BL, o = {}) => { const z = o.z ?? 1, n = R.length, wd = o.wd ?? -0.4, F2 = o.fin || FIN, WB = o.web || F2, si = n - 4 + (o.lift || 0); return {
  B: { ...HB0, torso: 17 * z, ua: 8.5 * z, fa: 8 * z, th: 15 * z, sh: 14.5 * z, shN: 4.6 * z, shF: 5.2 * z, shDrop: 2.4 * z, wd, k: (o.lk ?? 0.9) * z, tk: z, ...(o.build || {}) },
  R: { skin: R, web: WB, claw: F2 }, si, sep: R[0], leg: 'man', neckW: 4.6, fire: { level: [15, 9], up: [14, 9], down: [16, 9] },
  mid: o.species ? (k,g)=>shoulder(k,g,o.species) : undefined,
  head: o.species ? marshHead(o.species) : headOf(R, BL, o), mouth: (p) => ((p.jaw || 0) > 13 ? 'open' : 'shut'), hand: () => 'web', handOff: 1.8,
  foot: (k, T, l, far, p, i) => bareFoot(k, T, l, far, R, i, { len: o.footL ?? 5.4, web: WB }),
  // the trunk: the hide in his planes, the pale belly down the front, a pike's scales in rows where it has them
  torso: (c) => {
    if (c.v > c.e + 0.4 && c.u < 15.2) return BL[clamp(BL.length - 3 + (c.v > c.front - 1.1 ? -1 : c.u > 11.5 ? 1 : 0), 0, BL.length - 1)];
    if (o.scales && c.u > 1 && c.u < 15 && c.v < c.e - 0.6 && c.v > c.back + 1.6 && (c.u % 3) < 1 && ((c.v + (Math.floor(c.u / 3) & 1) * 1.6) % 3.2) < 1.7) return R[n - 5];
    return planes(R, c, si); },
  back: (k, g, p) => { if (o.hair) weedHair(k, g, p, o.hair, o.hairL || 14); backFin(k, g, F2, wd); }, backSep: R[0],
  // a fin off the back of the forearm
  armOver: (k, a, u, far) => { const nn = [-u[1], u[0]], bk = nn[0] <= 0 ? 1 : -1, q = add(vlerp(a.el, a.hand, 0.2), nn, bk * 1.6 * z); k.poly([add(q, u, -2), add(add(q, nn, bk * 4.4 * z), u, 1), add(q, u, 5 * z)], F2, { i: far ? 1 : 2 });
    // a frog's hand: three long fingers splayed wide, the skin between them stretched pale (drawn under the pixelled palm)
    if (o.fan) { const h = add(a.hand, u, 1.2), L = o.fan, tips = [-1, 0, 1].map((d) => add(add(h, u, L * (d ? 0.82 : 1)), nn, d * L * 0.62));
      k.poly([add(h, nn, -1.6), tips[0], tips[1], tips[2], add(h, nn, 1.6)], WB, { i: WB.length - (far ? 4 : 3) });
      for (const t of tips) k.tube([h, t], [1.5, 1], R, { i: clamp(si + (far ? 0 : 1), 0, n - 2) }); } },
  near: o.leister ? (k, g, p) => { if (p.wa !== undefined && p.hip[1] > -14) { const tip = leister(k, g.armN.hand, p.wa); k.mark('tip', tip); } } : undefined,
  // river weed caught on it (a strand over the near shoulder, one off the hip) and the wet on its back and brow: short
  // bars of water-light on the lit side, a run of drops off the elbow
  over: o.wet ? (k, g, p) => { if (p.hip[1] < 0) return;
    if (o.weed) { const a = g.at(15.6, -3.4), b = g.at(16.4, 1.6), c = add(g.at(9.5, 4.2), [1 + (p.hs || 0), 0]); k.tube([a, b, vlerp(b, c, 0.5), c], [2.4, 2.6, 2.2, 1.2], KELP, { i: 4 }); const d = g.at(3, -5.2); k.tube([d, add(d, [-2.4, 3]), add(d, [-3 - (p.hs || 0), 7])], [2.2, 2, 1], KELP, { i: 4 }); }
    for (const [u, v, w] of [[14.6, -4.8, 3], [10.6, -5.6, 2], [6.4, -4.6, 2]]) k.dot(g.at(u, v - wd), WAT[4], w, 1);
    const e = g.armN.el; k.dot(add(e, [-1, 2.6]), WAT[3], 1, 2); if (p.drip || p.air) k.dot(add(e, [-2, 6]), WAT[4], 1, 2); } : undefined, overSep: 0,
  headOver: o.crown || o.wet ? (k, g, p, T, h) => { if (o.weed) for (let j = 0; j < 3; j++) { const b = add(h, [7 - j * 1.6, 1.6 + j * 0.8]), sw = (p.hs || 0) * 1.5; k.tube([b, add(b, [-3 - j - sw, 2]), add(b, [-4.4 - j * 1.4 - sw * 2, 8 + j * 2])], [2.2, 2, 1], KELP, { i: j === 1 ? 3 : 4 }); }
    if (o.wet) k.dot(add(h, [8, 2]), WAT[4], 3, 1); if (!o.crown) return; for (let j = 0; j < 5; j++) { const b = add(h, [5 + j * 1.8, 2]); k.tube([b, add(b, ray(-104 + j * 7 - (p.hs || 0) * 4), 6 + (j % 2) * 3)], [1.6, 0.7], KELP, { i: 4 }); } } : undefined,
  front: (k, g, p) => { if (p.sm) arcSmear(k, g.armN.sh, p.sm, 20 * z); surface(k, p); },
}; };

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
const spear = { angles: HALF, n: 1, cell: [96, 96, 48, 48], draw: (k, a) => { const u = ray(a); leister(k, add([0, 0], u, -8), a, { back: 27, fwd: 10 }); } };

const sized = (A, bs) => { for (const an of Object.values(A)) if (an.box) an.box = an.box.map((v) => Math.round(v * bs)); return A; };
const draw = (K, cs, o = {}) => (k, p) => kin(k, K, fromBiped(p, cs, { level: 20, nod: 0.4, leg: 26, ...o }));
// the hero's throw, for the Warden: his hand's keys from the shoulder (humanoid.mjs heroAnim), on the Warden's longer arm
const TH = heroAnim('throw_stand').map((h) => h.pose), thr = (i, z) => ({ hn: [TH[i].hn[0] * z, TH[i].hn[1] * z], heroIK: true, lean: TH[i].lean });
export const KINDS = {
  nix: { name: 'River Nix', cell: [128, 112, 64, 88], base: { hip: [0, 1], lean: 8, curl: 6, an: [16, 100], af: [6, 104], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0 },
    draw: draw(river(EEL, E.belly, { species:'nix', hair: 9, hairL: 17, ring: KELP[5], wd: -0.7, lk: 0.84, lift: 1, wet: true }), 1.3),
    anims: () => riverAnims(1, { H: 1, extra: (X, H, up) => ({
      // the throat fills, the head goes back, and it spits: the gob leaves the open mouth
      attack: { hit: 3, frames: [fr(8, up(H, { ha: -10, jaw: 2, an: [60, 50], af: [40, 50] })), fr(10, up(H - 1, { lean: -4, curl: -8, ha: -30, jaw: 4, an: [80, 60], af: [70, 60], hs: -1 })),
        fr(4, up(H + 1, { lean: 16, curl: 12, ha: 4, jaw: 26, an: [40, 40], af: [30, 40], hs: 1 })), fr(4, up(H + 1, { lean: 20, curl: 14, ha: 6, jaw: 30, an: [30, 40], af: [20, 40], hs: 1 })), fr(12, up(H, { lean: 12, jaw: 8 })), fr(6, up(H))] },
    }) }),
    shots: { glob, splash } },
  grindylow: { name: 'Grindylow', cell: [144, 112, 64, 96], base: { hip: [0, 10], lean: 40, curl: 18, an: [40, 50], af: [26, 50], fn: [6, 0, 0], ff: [-6, 0, 0], ha: 0, jaw: 2 },
    draw: draw(river(E.gill, E.belly, { species:'grind', z: 0.74, wd: 0.8, lk: 1.1, lift: 1, fin: E.merrow, web: E.belly, ring: E.lure[3], hair: 5, hairL: 11, fan: 6.4, wet: true, weed: true, footL: 6.6, build: { ua: 8.4, fa: 9.4, th: 9.6, sh: 9.4 } }), 1.25, { level: 46, nod: 0.5, deep: 4 }),
    anims() {
      const H = 10, crouch = { hip: [-1, 6], lean: 50, curl: 16, ha: -16, an: [20, 40], af: [10, 40], fn: [7, 0, -10], ff: [-6, 0, -10], jaw: 6 };
      const fly = { hip: [0, 14], lean: 40, curl: 4, ha: -8, jaw: 24, an: [100, -6], af: [86, 0], claw: 1.4, fn: [-7, 5, 30], ff: [-10, 3, 30], drip: 0.6, air: true };
      const hop = { loop: true, speed: 1.4, frames: [fr(6, crouch), fr(5, { ...fly, hip: [1, 13], jaw: 6, claw: 0, an: [60, 30], af: [50, 30], drip: 0 }), fr(5, { ...fly, hip: [2, 12], jaw: 4, claw: 0, an: [40, 40], af: [30, 40], fn: [3, 1, 0], ff: [-4, 1, 0], drip: 0 }), fr(5, { hip: [1, 8], lean: 46, curl: 16 })] };
      return sized({
        idle: { loop: true, frames: cycle(4, 10, (t) => ({ hip: [0, H + S(t) * 0.4], jaw: t < 0.5 ? 6 : 2, ha: S(t) * 4 })) },
        move: hop,
        // only the eyes and the crown of the head above the water: the tell before it leaps
        lurk: { loop: true, frames: cycle(4, 8, (t) => ({ hip: [0, -13.5 + S(t) * 0.5], lean: 10, curl: 0, ha: -4, ring: 7 })) },
        under: { loop: true, frames: [fr(20, { hip: [0, -40] })] },
        crouch: { frames: [fr(6, { ...crouch, hip: [-1, 8] }), fr(8, crouch)] },
        air: { loop: true, hit: [0, 1], box: [-2, -26, 24, 24], frames: [fr(5, fly), fr(5, { ...fly, an: [108, -12], af: [94, -6], jaw: 30 })] },
        pland: { frames: [fr(4, { ...crouch, hip: [1, 5], lean: 60, anT: [14, 0, 1], afT: [11, 0, 1] }), fr(8, { ...crouch, hip: [0, 7] }), fr(6, {})] },
        // the traversal leap, a frog's: down on its hocks, the arms back; up with the knees tucked and the webbed hands
        // before it; falling, arms up and the long feet reaching down. Landing: knuckles down, then up
        jump: { frames: [fr(6, { ...crouch, hip: [-1, 5.4], lean: 52, an: [-30, 40], af: [-20, 40] }), fr(6, { ...fly, hip: [0, 15], lean: 34, jaw: 10, claw: 0, an: [96, 10], af: [80, 16], fn: [4, 8, 50], ff: [-3, 6, 70], drip: 0.4 }),
          fr(6, { ...fly, hip: [0, 12.5], lean: 22, curl: 8, jaw: 8, claw: 0, an: [140, -20], af: [120, -10], fn: [5, 1, -12], ff: [-4, 3, 12], drip: 0.6 })] },
        land: { frames: [fr(4, { ...crouch, hip: [1, 5], lean: 60, anT: [14, 0, 1], afT: [11, 0, 1] }), fr(6, { ...crouch, hip: [0, 8], lean: 46 })] },
        // the spring-rake, the river imp's own: it gathers itself into a low coil, knees up, arms tucked to its chest, eyes on
        // him (the tell, held), then uncoils upward and the long arm rakes up from the ground in one smear; it hangs at the
        // top of the blow at full stretch before it drops back on to its knuckles. The ticks are the old ones.
        attack: { hit: [2, 3], box: [4, -28, 22, 28], frames: [fr(8, { hip: [-1, 8], lean: 46, curl: 18, ha: -10, jaw: 4, an: [-6, 124], af: [2, 120], fn: [7, 0, -6], ff: [-6, 0, -8] }), fr(10, { hip: [-3, 5.2], lean: 56, curl: 24, ha: -24, jaw: 8, an: [-18, 142], af: [-8, 136], fn: [7, 0, -10], ff: [-5, 0, -12] }),
          fr(3, { hip: [3, 12], lean: 30, curl: 2, ha: -6, jaw: 30, an: [112, 12], af: [60, 40], claw: 1.4, fn: [8, 0, 16], ff: [-5, 1, 30], sm: [70, -42] }), fr(6, { hip: [4.4, 12.8], lean: 24, curl: -4, ha: -8, jaw: 22, an: [136, 6], af: [50, 40], claw: 1.4, fn: [9, 0, 8], ff: [-4, 0.6, 24] }), fr(10, { hip: [2, 9], lean: 46, jaw: 6, an: [60, 30], fn: [8, 0, 0] }), fr(6, {})] },
        hurt: { frames: [fr(3, { hip: [-1.5, 10.5], lean: 14, curl: -8, ha: -24, jaw: 24, an: [80, 40], af: [60, 40] }), fr(8, { hip: [-2, 10], lean: 30, ha: -10, jaw: 10 }), fr(5, {})] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4], ha: 12, jaw: 20, anT: [20, 1], afT: [17, 1], fn: [-12, 0.5, 0], ff: [-14, 0.5, 0] }), { a: { jaw: 30, ha: -30 } }) },
      }, 1.3);
    },
    shots: { splash } },
  weirwarden: { name: 'Weir Warden', cell: [192, 176, 88, 128], base: { hip: [0, -2], lean: 4, curl: 4, anT: [8, 22], af: [8, 100], fn: [3, 0, 0], ff: [-3, 0, 0], ha: 0, jaw: 0, wa: -80 },
    draw: draw(river(E.scale, E.scaleB, { species: 'warden', z: 1.22, wd: 0.6, lk: 1, crown: true, hair: 3, hairL: 12, ring: E.scaleB[4], leister: true, scales: true }), 1.25),
    anims: () => riverAnims(1.3, { H: -1.5, extra: (X, H, up) => ({
      // the leister comes back to its ear (the tell, held), then the hero's throw: over, and the spear leaves the hand
      attack: { hit: 2, from: 'tip', frames: [fr(8, up(H, { anT: undefined, ...thr(1, 1.1), lean: 0, wa: -40 })), fr(16, up(H - 0.5, { anT: undefined, ...thr(0, 1.22), wa: -14, ha: -6, jaw: 6 })),
        fr(3, up(H + 0.5, { anT: undefined, ...thr(2, 1.22), wa: -4, jaw: 20, sm: [-150, -40] })), fr(3, up(H + 0.5, { anT: undefined, ...thr(3, 1.22), wa: undefined, jaw: 24 })), fr(14, up(H, { anT: undefined, ...thr(4, 1.22), wa: undefined, jaw: 6 })), fr(10, up(H, { anT: undefined, ...thr(5, 1.22), wa: undefined })), fr(8, up(H))] },
    }) }),
    shots: { spear, splash } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
