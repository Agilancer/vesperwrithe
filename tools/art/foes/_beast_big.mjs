// The big game of the Pack (tools/art/foes/beasts.mjs): the tusk boar, the cave bear and the menagerie leopard, on the
// quadruped skeleton of tools/art/foes/_beast_quad.mjs.
import { C, clamp, lerp, hash, add, sub, mid, unit, perp, dv, vlen, line, ribbon, tween, blend } from './_wild.mjs';
import { quadruped, headSet, gaitCycle, lockTri, shade, R2, profAt, stock, facing } from './_beast_quad.mjs';
import { FOES_BEASTS as P, ENV, GORE, PACK } from '../palette.mjs';
import { ball } from './_wild.mjs';

const VOID = C('#0e0814'), TOOTH = P.tusk[3], TOOTH2 = P.tusk[2], RED = GORE.blood, TAU = Math.PI * 2;
const pad = (rows, w) => rows.map((r) => r.padEnd(w, '.'));
const headPal = (R, eye, more = {}) => (p) => { const shut = (p.eye ?? 1) <= 0.5, o = { k: VOID, e: shut ? R[1] : eye[1], E: shut ? R[0] : eye[0], t: TOOTH, T: TOOTH2, m: RED[1], M: RED[3], ...more }; R.forEach((c, i) => (o[i] = c)); return o; };

// ------------------------------------------------------------------------------------------------ the tusk boar
// A wedge: a third of it is head, the shoulders stand a hand higher than the rump under a crest of bristle, the legs
// are short and end in cloven hooves, and two tusks hook up out of the lower jaw.
const BOAR_SHUT = pad([
  '', '',
  '.....44555',
  '...445555555',
  '..4455555555555',
  '..445555500555555...T',
  '.3445555eE4555555555TT',
  '.344555544455555555TTppp',
  '.3344555444444555TTtppqp',
  '.3344554444444444TT4pppp',
  '.2334454433kkkkkTTtkkpp',
  '.2334444333333TTt33',
  '..23344433322222222',
  '..223344433222',
  '...222333322',
  '....22.222',
], 24);
const BOAR_EARS = { up: { at: [3, 0], g: ['..3', '.34', '.345', '3445', '34455'] }, back: { at: [0, 2], g: ['33', '.344', '..3445'] } };
const boarHead = headSet({ shut: BOAR_SHUT, jaws: { hinge: [10, 10], slope: 0.22, wide: 0.34, ut: [12, 14], lt: [13], tongue: [12, 16] }, ears: BOAR_EARS, pivot: [4, 8], max: 0.7, pal: headPal(PACK.boar, [P.ember[3], P.ember[5]], { p: P.pink[2], q: P.pink[0], T: TOOTH, t: TOOTH2 }) });
export const boar = {
  size: [170, 110, 84, 92], R: PACK.boar, tone: 3, crestR: P.wolf, crestTone: 5, hoof: P.claw, furW: 5, furA: 0.05, len: 26, rest: [13, -16],
  prof: [[-0.15, 3, 4], [0, 6, 7.5], [0.3, 7, 8.5], [0.6, 9, 10.5], [0.88, 11.5, 12], [1, 12, 12], [1.12, 10, 9.5]],
  fore: { root: [0, 4], blade: [-4, -8], l: [7.5, 9, 4], past: [6, -90], w: [6, 11, 7.5, 5, 3.6, 3.4], paw: [5, 3.4], far: [3, -1] },
  hind: { root: [0, 0], blade: [0, -3], l: [8.5, 9, 6.5], past: [12, -45], w: [6, 12.5, 10, 6.5, 4.6, 3.4, 3.2], paw: [5, 3.4], far: [3, -1], hock: 1 },
  neck: { root: [2, 0], len: 5, w: [22, 21, 19, 17] },
  tail: { len: 9, w: [2, 1.6, 1.4, 1.4, 3], hang: 30, curl: -40, wave: 14, fur: 0, up: 0.5 },
  form: (t, s) => (s > 0.35 && t < 0.5 ? -0.07 : 0),
  // the crest: bristles standing off the spine from the rump to the poll, tallest over the shoulder
  locks: [['top', 0.1, 2.6, 1.4, 50, -2], ['top', 0.26, 3.2, 1.4, 46, -1], ['top', 0.42, 3.8, 1.5, 42, -2], ['top', 0.58, 4.6, 1.6, 38, -1], ['top', 0.72, 5.4, 1.6, 34, -2], ['top', 0.86, 6, 1.7, 30, -1], ['top', 1, 6.4, 1.7, 26, -2], ['top', 1.12, 5.6, 1.6, 24, -1], ['nt', 0.5, 4.6, 1.5, 22, -2], ['nt', 1, 3.6, 1.4, 20, -1],
    ['bot', 0.9, 3, 1.6, 50, -2], ['bot', 0.66, 2.6, 1.5, 56, -2], ['nb', 0.7, 3.4, 1.6, 40, -2]],
  head: boarHead,
  extra: (F, J, p, K) => { if (p.dust) F.part((L, T) => { for (let i = 0; i < 3; i++) { const q = T([J.fn.pad[0] - 6 - i * 5 * p.dust, -2 - i * 2.4 * p.dust]); ball(L, q, 3.4 - i * 0.6, 2.6 - i * 0.4, ENV.earth, { bias: 0.35, plain: true }); } }); },
  base: { hip: [-13, -20.5], sp: 5, arch: 0, nk: -10, hd: -14, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fluff: 0, fn: [13, 0, 0], ff: [10, 0, 0], bn: [-16, 0, 0], bf: [-12, 0, 0] },
};
boar.draw = (F, p) => quadruped(F, p, boar);
{
  const B = boar.base, S = stock(boar, { z: 0.75 });
  // head down, hackles up, a forefoot raking the floor
  const rake = (n) => ({ hip: [-14, -20], sp: 0, arch: 1.5, nk: -22, hd: -26, fluff: 1, ear: 1, tl: 30, jaw: n ? 0.5 : 0, fn: n ? [17, -4, 0.7] : [9, 0, 0.2], ff: [10, 0, 0] });
  const sat = { hip: [-15, -12], sp: 26, nk: 10, eye: 0, ear: 1, bn: [-10, 0, 0], bf: [-6, 0, 0], fn: [11, 0, 0], ff: [8, 0, 0] };
  boar.anims = {
    idle: { loop: true, frames: [[10, {}], [8, { br: 1 }], [6, { br: 1, nk: -16, hd: -24 }], [5, { nk: -18, hd: -28, jaw: 0.5 }], [6, { nk: -16, hd: -22, br: 0.5 }], [12, { sw: 2, tl: 20 }]] },
    walk: S.walk({ dur: 4, stride: 15, lift: [3.4, 3], nk: -12, hd: -18, bob: 0.7 }),
    // the wind-up: head down, hackles up, a forefoot raking the floor twice, then it goes
    attack: { loop: false, hit: 5, frames: [[6, { ...rake(0), fn: [18, -6, 0.6] }], [5, { ...rake(0), fn: [7, 0, 0.3], dust: 1 }],
      [5, { hip: [-15, -20.5], sp: 12, arch: 1, nk: 24, hd: 30, jaw: 1, fluff: 1, ear: 1, tl: 40, fn: [15, -5, 0.5], ff: [10, 0, 0], dust: 1.8 }],   // the head tossed, tusks hooked up
      [5, { ...rake(1), fn: [18, -6, 0.6] }], [5, { ...rake(0), fn: [7, 0, 0.3], dust: 1 }], [4, { ...rake(0), hip: [-17, -18], sp: -6, arch: 3, nk: -28, hd: -20, dust: 1.8 }]] },
    // the charge: low and driving, the snout on the floor, the hind feet throwing it forward
    charge: S.run({ stride: 18, pitch: 0.45, arch: 0.6, lift: [7, 7], nk: -22, hd: -20, jaw: 0, tl: 50, air: [0, 0, 0, 2, 0, 0, 0, 2], pose: () => ({ fluff: 1 }) }),
    // into the wall: it sits back on its rump, its head lolling, and shakes it
    stun: { loop: true, frames: [[7, { ...sat, hd: 18, jaw: 0.5 }], [5, { ...sat, nk: 4, hd: 4, jaw: 0.5 }], [7, { ...sat, nk: 14, hd: -8 }], [5, { ...sat, nk: 4, hd: 8, jaw: 0.5 }]] },
    hurt: { loop: false, frames: [[3, { ...S.flinch, fluff: 1 }], [6, { ...S.hurt.frames[1][1], fluff: 0.5 }]] }, death: S.death,
  };
}

// ------------------------------------------------------------------------------------------------ the cave bear
// It towers. On all fours its hump stands at his shoulder; reared, it is half again his height. A heavy coat in locks,
// feet that tread flat, claws as long as fingers.
const BEAR_SHUT = pad([
  '', '',
  '......44555555',
  '....4455555555555',
  '...445555555555555',
  '..44555555555555555',
  '..3455555555000555555',
  '.33455555555eE0555555544',
  '.3345555555444455555555kk',
  '.3344555554444445555555kkk',
  '.33445555444444444555555k',
  '.233445544444kkkkkkkkkkk',
  '.2334444444333333t3333t',
  '..233444443333333333333',
  '..2233444433322222222',
  '...22333443322',
  '....222333322',
  '.....22.222',
], 26);
const BEAR_EARS = { up: { at: [4, 0], g: ['..455', '.45345', '.453345', '4455555'] }, back: { at: [2, 1], g: ['.44', '4534', '.4555', '..455'] } };
const bearHead = headSet({ shut: BEAR_SHUT, jaws: { hinge: [12, 11], slope: 0.34, wide: 0.6, ut: [14, 16, 18], fang: [21, 13], lt: [15, 17, 19], lfang: [20], tongue: [14, 19] }, ears: BEAR_EARS, pivot: [5, 9], pal: headPal(P.bear, [P.ember[3], P.ember[5]]) });
const bearClaws = (L, T, J, p, K) => { for (const g of [J.fn, J.bn]) { const q = T(g.pad), d = dv(g.toe), n = [-d[1], d[0]], pw = g.front ? K.fore.paw : K.hind.paw; for (let i = 0; i < 3; i++) { const a = add(add(q, d, pw[0] - 3.5 + i * 0.6), [0, -pw[1] / 2 + i * 1.5]); line(L, a, add(add(a, d, 3.4), n, 1.2), P.tusk[i === 0 ? 3 : 2]); } } };
export const bear = {
  size: [230, 210, 112, 180], R: P.bear, tone: 3, furW: 7, len: 44, rest: [23, -24],
  prof: [[-0.12, 5, 8], [0, 9.5, 13], [0.3, 10, 15], [0.6, 12.5, 15.5], [0.88, 17.5, 15], [1, 18, 14.5], [1.1, 13, 11]],
  fore: { root: [1, 5], blade: [-7, -13], l: [15, 16, 6], past: [4, -80], w: [10, 19, 14, 11.5, 9.5, 9], paw: [11, 5.4], far: [4, -1], elbow: 4, toe: -40 },
  hind: { root: [0, 0], blade: [0, -5], l: [19, 17, 5], past: [5, -40], w: [12, 26, 21, 15, 11, 9, 8.5], paw: [13, 5.4], far: [4, -1], britch: 3 },
  neck: { root: [3, 0], len: 10, w: [32, 29, 24, 20] },
  tail: { len: 6, w: [6, 5, 3.4], hang: 50, fur: 4, up: 0.3 },
  furA: 0.07,
  form: (t, s) => (s > 0.4 ? -0.06 : 0) + (t > 0.75 && s < -0.2 ? 0.05 : 0),
  // the shag: short dark strokes of hanging coat over the flank and haunch
  mark: (t, s, u, a) => (s > -0.85 && s < 0.9 && ((u + a * 0.5) % 9 + 9) % 9 < 2 && (a % 7) < 3.4 && hash(Math.floor((u + a * 0.5) / 9), Math.floor(a / 7), 5) > 0.35 ? -1 : 0),
  locks: [['top', 0.05, 4, 2.6, 60, 0], ['top', 0.3, 3.6, 2.6, 62, 1], ['top', 0.62, 4, 2.6, 58, 0], ['top', 0.84, 5, 2.8, 50, 1], ['top', 1, 5.4, 2.8, 44, 0], ['nt', 0.3, 5, 2.6, 46, 1], ['nt', 0.75, 4, 2.4, 46, 0],
    ['bot', 0.2, 4.4, 2.4, 54, -2], ['bot', 0.42, 5, 2.6, 56, -2], ['bot', 0.62, 5, 2.6, 56, -2], ['bot', 0.82, 4.6, 2.4, 54, -2], ['bot', 1.04, 5, 2.4, 40, -2], ['nb', 0.3, 5.4, 2.6, 42, -2], ['nb', 0.75, 4.6, 2.4, 46, -1]],
  over: bearClaws, head: bearHead,
  base: { hip: [-22, -38], sp: -1, arch: 0, nk: -8, hd: -16, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fluff: 0, fn: [23, 0, 0], ff: [17, 0, 0], bn: [-26, 0, 0], bf: [-19, 0, 0] },
};
bear.draw = (F, p) => quadruped(F, p, bear);
{
  const B = bear.base, S = stock(bear, { lie: 50 });
  // reared to its full height on its hind feet, the paws high
  const rear = { hip: [-10, -37], sp: 74, arch: 2, nk: 14, hd: -4, jaw: 1, ear: 1, fn: [14, -116, 0.1], ff: [-14, -110, 0.2], farD: 1, bn: [-13, 0, 0], bf: [-5, 0, 0] };
  const slam = { hip: [-16, -36], sp: -8, arch: -1, nk: -14, hd: -20, jaw: 0.5, ear: 1, fn: [38, 0, 0], ff: [31, 0, 0], bn: [-22, 0, 0], bf: [-15, 0, 0] };
  bear.anims = {
    idle: { loop: true, frames: [[12, {}], [10, { br: 1, nk: -6 }], [12, { br: 1.5, nk: -2, hd: -8 }], [10, { br: 0.6, nk: -4, hd: -12, jaw: 0.5 }], [10, { nk: -10, hd: -20 }]] },
    // the roll: each side's feet fall nearly together and the shoulders rock over them, the head swinging low
    walk: S.walk({ dur: 6, stride: 25, ph: [0.88, 0.38, 0, 0.5], lift: [7, 5], bob: 1.2, rock: 2.2, nk: -10, hd: -16, pose: (t) => ({ scn: 3.4 * Math.max(0, Math.cos(TAU * (t - 0.44))), scf: 3.4 * Math.max(0, Math.cos(TAU * (t - 0.94))), nk: -10 + 4 * Math.cos(TAU * (t - 0.2)) }) }),
    // it heaves itself up (two frames), stands over him roaring with the paws high (held), draws them back, and brings
    // both down together
    attack: { loop: false, hit: 4, frames: [[5, { hip: [-18, -39], sp: 28, arch: 2, nk: 26, hd: 0, jaw: 0.5, fn: [26, -22, 0.6], ff: [21, -18, 0.6], bn: [-22, 0, 0], bf: [-14, 0, 0] }], [5, { ...rear, sp: 58, fn: [38, -48, 0.3], ff: [30, -70, 0.4], nk: 40, hip: [-13, -38] }], [12, { ...rear }], [4, { ...rear, hip: [-11, -37.5], sp: 80, nk: 24, hd: 4, fn: [4, -118, 0.2], ff: [-20, -106, 0.3], br: 1.5 }], [3, { hip: [-14, -37], sp: 30, arch: -2, nk: 0, hd: -16, jaw: 1, ear: 1, fn: [40, -22, 0.2], ff: [34, -18, 0.2], bn: [-18, 0, 0], bf: [-10, 0, 0], arc: [[22, -104], [40, -98], [54, -78], [58, -52], [54, -34]] }], [10, { ...slam }], [8, { hip: [-19, -39], sp: -3, nk: 0, hd: -16, fn: [30, 0, 0], ff: [24, 0, 0] }]] },
    hurt: S.hurt,
    death: S.death,
  };
}

// ------------------------------------------------------------------------------------------------ the menagerie leopard
// Long and low and loose in its skin: shoulder blades that work above the spine as it stalks, a coat of rosettes, a
// rope of a tail with a black tip that never stops moving.
const CAT_SHUT = pad([
  '', '',
  '.....4555666',
  '...445522666666',
  '..4455662266666',
  '..44556k00666665',
  '.34556k0eE066666kk',
  '.3455666k556666kkk',
  '.34455666k6666666k',
  '.3345566WkkkkkkkT',
  '.23345WWWWtWWWt',
  '..2334WWWWWWW',
  '..223344',
], 19);
const CAT_EARS = { up: { at: [4, 0], g: ['.66', '6kk6', '6k56'] }, back: { at: [2, 1], g: ['.66', '6k56', '.6k556'] } };
const catHead = headSet({ shut: CAT_SHUT, jaws: { hinge: [8, 9], slope: 0.4, wide: 0.7, ut: [10, 12], fang: [14, 9], lt: [11, 13], lfang: [13], tongue: [10, 13] }, ears: CAT_EARS, pivot: [4, 7], pal: headPal(PACK.dun, [P.mantis[4], P.mantis[6]], { W: P.moth[6], T: TOOTH }) });
// rosettes: on a grid over the coat, each cell holds a small ring or a solid spot (a cluster, never a lone pixel)
const ROS = [['.###.', '#...#', '#..#.', '.##..'], ['.##..', '#..#.', '#...#', '.###.'], ['##.#.', '#...#', '.#.##', '.....'], ['.##..', '###..', '.##..', '.....']];
const rosette = (u, a, cw = 8, ch = 6, seed = 3) => { const cx = Math.floor(u / cw), cy = Math.floor(a / ch), h = hash(cx, cy, seed), jx = Math.floor(hash(cx, cy, seed + 1) * (cw - 5)), jy = Math.floor(hash(cx, cy, seed + 2) * (ch - 4)), lx = Math.floor(u - cx * cw) - jx, ly = Math.floor(a - cy * ch) - jy; if (h < 0.1 || lx < 0 || lx > 4 || ly < 0 || ly > 3) return 0; return ROS[Math.floor(h * 97) % ROS.length][ly][lx] === '#' ? -2 : 0; };
// on the legs, the neck and the tail the rosettes close up into solid spots, two pixels square
const spot = (u, a, cw = 5, ch = 4, seed = 9) => { const cx = Math.floor(u / cw), cy = Math.floor(a / ch), h = hash(cx, cy, seed); if (h < 0.3) return 0; const lx = Math.floor(u - cx * cw) - Math.floor(h * 3), ly = Math.floor(a - cy * ch) - Math.floor(hash(cx, cy, seed + 1) * 2); return lx >= 0 && lx < 2 && ly >= 0 && ly < 2 ? -2 : 0; };
export const cat = {
  size: [190, 120, 94, 100], R: PACK.dun, tone: 4, furW: 9, furA: 0.02, len: 34, rest: [16, -21],
  prof: [[-0.12, 3, 4], [0, 5.5, 6.5], [0.3, 5, 5.5], [0.6, 5.5, 7.5], [0.88, 7, 8.5], [1, 7.5, 8.5], [1.1, 5.5, 6]],
  fore: { root: [1, 3], blade: [-4, -6.5], l: [8.5, 10, 4.5], past: [8, -100], w: [5, 10, 7.5, 6, 4.6, 4.4], paw: [7, 4], far: [3, -1], pat: (s, u) => spot(u, (s + 1) * 4, 5, 4, 9) },
  hind: { root: [0, 0], blade: [0, -2.5], l: [10.5, 11, 8], past: [14, -45], w: [6, 13, 10.5, 7.5, 5.4, 4, 3.8], paw: [7, 4], far: [3, -1], hock: 1, pat: (s, u) => spot(u, (s + 1) * 5, 5, 4, 11) },
  neck: { root: [1, -1], len: 8, w: [15.5, 14, 12, 11], mark: (s, u) => (Math.abs(s) < 0.8 ? spot(u + 40, (s + 1) * 6, 6, 4, 5) : 0) },
  tail: { len: 40, w: [4, 4, 3.8, 3.6, 3.4, 3.4, 3.2, 3], hang: 62, curl: 96, wave: 16, fur: 0, up: 0.3, bias: 0, pat: (s, u) => (u > 33 ? -3 : spot(u, (s + 1) * 2, 5, 4, 7)) },
  form: (t, s) => (s > 0.3 && t > 0.15 && t < 0.5 ? -0.06 : 0),
  mark: (t, s, u, a) => (s > 0.62 ? 0 : rosette(u, a)),
  head: catHead,
  base: { hip: [-18, -24], sp: -3, arch: 0, nk: 20, hd: -6, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fn: [17, 0, 0], ff: [13, 0, 0], bn: [-22, 0, 0], bf: [-17, 0, 0] },
};
cat.draw = (F, p) => quadruped(F, p, cat);
{
  const B = cat.base, S = stock(cat);
  const low = { hip: [-20, -17], sp: -2, arch: 1.5, nk: 4, hd: 0, ear: 1, tl: -10, fn: [17, 0, 0], ff: [13, 0, 0], bn: [-19, 0, 0], bf: [-14, 0, 0] };
  const wig = (a, sw) => ({ ...low, hip: [-21 + a * 2, a > 0 ? -22 : -16], arch: a > 0 ? 3.5 : 2, sp: a > 0 ? -20 : -8, nk: a > 0 ? 14 : 4, sw, tl: a > 0 ? 30 : -20, tc: 120 });
  const fly = { hip: [-10, -30], sp: 14, arch: -3, nk: 0, hd: -12, ear: 1, jaw: 1, tl: 50, tc: 20, fn: [34, -24, 0.1], ff: [31, -20, 0.2], bn: [-40, -12, 0.7], bf: [-36, -9, 0.6] };
  const claw = (x, y, fo) => ({ fn: [x, y, fo] });
  cat.anims = {
    idle: { loop: true, frames: [[8, { sw: 0 }], [8, { sw: 1.2, tc: 110, br: 1 }], [8, { sw: 2.4, tc: 84, br: 1 }], [8, { sw: 3.6, tc: 110, nk: 24, hd: 0 }], [8, { sw: 4.8, tc: 90, nk: 24, hd: 0, br: 1 }], [6, { eye: 0, sw: 5.6, tc: 100 }]] },
    // the stalk: belly to the floor, each paw set down as if the ground might break, the blades working over the spine
    walk: S.walk({ nk: 2, hd: 2, bob: 0.5, rock: 1, lift: [4, 3], pose: (t) => ({ hip: [-18, -19 - 0.5 * Math.cos(2 * TAU * (t - 0.31))], ear: 1, tl: -6, tc: 80, scn: 3 * Math.max(0, Math.cos(TAU * (t - 0.56))), scf: 3 * Math.max(0, Math.cos(TAU * (t - 0.06))) }) }),
    run: S.run({ stride: 18, arch: 1.3, tl: 44, jaw: 0 }),
    // the leap: it gathers, the rump wiggles twice (held, the tail lashing), and it goes up and over in a long arc
    attack: { loop: false, spring: 4, hit: 4, frames: [[4, { ...low }], [4, wig(1, 1)], [3, wig(-1, 2.5)], [7, { ...wig(1, 4), jaw: 1, hd: 6 }], [4, { hip: [-12, -27], sp: 26, arch: -2, nk: 0, hd: -20, ear: 1, jaw: 1, tl: 20, fn: [26, -16, 0.3], ff: [23, -12, 0.4], bn: [-26, 0, 0.5], bf: [-21, 0, 0.4], sm: [[[-40, -16], [-22, -22], 2.4], [[-36, -6], [-20, -12], 2]] }]] },
    leap: { loop: true, frames: [[4, { ...fly }], [4, { ...fly, sp: 4, nk: -6, hd: -8, tl: 58, fn: [35, -16, 0], ff: [32, -12, 0.1], bn: [-38, -16, 0.8], bf: [-34, -13, 0.7] }]] },
    land: { loop: false, frames: [[4, { hip: [-13, -17], sp: -14, arch: 3, nk: 0, hd: 0, ear: 1, tl: 40, fn: [21, 0, 0], ff: [17, 0, 0], bn: [-13, 0, 0], bf: [-8, 0, 0] }], [6, { ...low }]] },
    // a raking swipe, close in: it sits back and lifts the paw (held), rakes down and across, and holds at full reach
    swipe: { loop: false, hit: 2, frames: [[3, { hip: [-20, -21], sp: 8, nk: 26, hd: -4, ear: 1, jaw: 0.5, ...claw(16, -14, 0.5) }], [7, { hip: [-21, -20], sp: 14, nk: 34, hd: 2, ear: 1, jaw: 1, ...claw(22, -14, 0.7), bn: [-19, 0, 0], bf: [-14, 0, 0] }], [3, { hip: [-12, -23], sp: -2, arch: -1.5, nk: 22, hd: 0, ear: 1, jaw: 1, ...claw(44, -17, 0), arc: [[26, -10], [36, -8], [44, -12], [48, -20]] }], [8, { hip: [-14, -23], sp: -8, arch: -1, nk: 8, hd: -6, ear: 1, jaw: 0.5, ...claw(38, -2, 0), hip: [-12, -23], nk: 16 }], [5, { hip: [-16, -24], sp: -4, nk: 16, ...claw(22, 0, 0) }]] },
    hurt: S.hurt, death: S.death,
  };
}
