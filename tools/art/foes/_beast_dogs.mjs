// The dog kin of the Pack (tools/art/foes/beasts.mjs): the grey wolf, the gaunt hound, the chained mastiff and the
// twin-headed dog. One skeleton (tools/art/foes/_beast_quad.mjs), four builds: thick-coated and deep-chested; all rib
// and tendon; a slab of shoulder on bowed legs; and the brute with two necks.
import { C, clamp, lerp, hash, add, sub, mid, unit, perp, dv, vlen, line, ribbon, tween, blend } from './_wild.mjs';
import { quadruped, headSet, gaitCycle, lockTri, shade, R2, profAt, stock, facing } from './_beast_quad.mjs';
import { FOES_BEASTS as P, ENV, GORE, PACK } from '../palette.mjs';

const VOID = C('#0e0814'), TOOTH = P.tusk[3], TOOTH2 = P.tusk[2], RED = GORE.blood;
const TAU = Math.PI * 2;
const pad = (rows, w) => rows.map((r) => r.padEnd(w, '.'));
// the colours of a head grid: '0'..'6' the coat's ramp, k black (lips, nose), e E the eye, t T teeth, m M the mouth
const headPal = (R, eye) => (p) => { const shut = (p.eye ?? 1) <= 0.5, o = { k: VOID, e: shut ? R[1] : eye[1], E: shut ? R[0] : eye[0], t: TOOTH, T: TOOTH2, m: RED[1], M: RED[3], n: R[2] }; R.forEach((c, i) => (o[i] = c)); return o; };

// ------------------------------------------------------------------------------------------------ the grey wolf
// Thick-coated, deep in the chest, high at the withers: a ruff that stands off the neck, a brush of a tail.
const WOLF_SHUT = pad([
  '', '', '',
  '........5566666',
  '......445566666665',
  '.....4455566666666',
  '....44555666666666',
  '...3445556000666665',
  '...3445556eE056666666666kk',
  '..334455564445556666666kkk',
  '..3344555555555555666665kk',
  '.233445555555555555555554k',
  '.23344555444kkkkkkkkkktkk',
  '..233445544433333333t3332',
  '..22334444443333333333322',
  '...223344443322222222',
  '...22.2333432',
  '....2..22.33',
], 27);
const WOLF_EARS = {
  up: { at: [3, -1], g: ['........6', '.3.....56', '.34...5516', '334...5116', '3345.55116', '33455551166', '.34555511665'] },
  back: { at: [0, 2], g: ['.56', '5516', '.55116', '..5551166', '...4555566'] },
};
const wolfHead = headSet({ shut: WOLF_SHUT, jaws: { hinge: [11, 12], slope: 0.28, wide: 0.44, ut: [14, 16, 18, 20], fang: [22, 13], lt: [15, 17, 19], lfang: [21], tongue: [14, 20] }, ears: WOLF_EARS, pivot: [5, 10], pal: headPal(P.wolf, [P.ember[3], P.ember[5]]), max: 0.9 });

export const wolf = {
  size: [170, 120, 84, 100], R: P.wolf, tone: 4, claw: P.claw, len: 28, rest: [13, -18],
  prof: [[-0.14, 3.5, 4.5], [0, 6, 7.5], [0.3, 5.5, 5], [0.62, 6.5, 8], [0.88, 8.5, 9.5], [1, 9.5, 9], [1.1, 6.5, 6.5]],
  fore: { root: [1, 2], blade: [-4, -7], l: [9, 11, 5], past: [10, -100], w: [5, 10.5, 7.6, 6, 4.3, 3.8], paw: [7, 3.4], far: [3, -1], elbow: 3 },
  hind: { root: [0, 0], blade: [0, -3], l: [11, 11.5, 8], past: [14, -45], w: [6, 13, 10.5, 7.6, 5.6, 4.1, 3.7], paw: [7, 3.4], far: [3, -1], hock: 1, britch: 2 },
  neck: { root: [1, -2.5], len: 9, w: [20, 19.5, 17, 14.5] },
  tail: { len: 25, w: [4.5, 7, 8, 7, 5, 2.4], hang: 40, curl: 8, wave: 10, locks: 3, fur: 4, up: 0.2 },
  // the dark saddle down the back, the pale flank
  furW: 6,
  form: (t, s) => (s > 0.2 && t > 0.12 && t < 0.5 ? -0.1 : 0) + (s > 0.5 ? -0.14 : 0),
  locks: [['top', 0.62, 3, 2, 62, 1], ['top', 0.8, 3.6, 2.2, 58, 0], ['top', 0.96, 4, 2.2, 52, 1], ['nt', 0.2, 4, 2.4, 50, 0], ['nt', 0.6, 3.4, 2, 50, 1],
    ['nb', 0.55, 5, 2.4, 50, -1], ['nb', 0.95, 4.4, 2.2, 56, -2], ['bot', 1.1, 4.6, 2.2, 30, -2], ['bot', 1.0, 4.6, 2.2, 40, -2], ['bot', 0.78, 3, 2, 56, -2], ['bot', 0.56, 2.6, 1.8, 60, -2]],
  head: wolfHead,
  base: { hip: [-15, -27], sp: -6, arch: 0, nk: 32, hd: -4, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fluff: 0, fn: [13, 0, 0], ff: [9, 0, 0], bn: [-19, 0, 0], bf: [-15, 0, 0] },
};
wolf.draw = (F, p) => quadruped(F, p, wolf);
{
  const B = wolf.base, K = wolf, S = stock(K);
  const crouch = { hip: [-20, -21], sp: -9, arch: 3, nk: 2, hd: -6, ear: 1, jaw: 0.5, fluff: 1, tl: -10, fn: [12, 0, 0], ff: [8, 0, 0], bn: [-18, 0, 0], bf: [-14, 0, 0] };
  const reach = { hip: [-7, -25], sp: -10, arch: -2.5, nk: 4, hd: -4, ear: 1, tl: 40, fn: [24, 0, 0], ff: [19, 0, 0], bn: [-19, 0, 0.5], bf: [-15, 0, 0.3] };
  const sit = { bn: [-10, 0, 0], bf: [-6, 0, 0] };
  wolf.anims = {
    idle: { loop: true, frames: [[12, {}], [9, { br: 0.6, nk: 33 }], [12, { br: 1, nk: 33.5, sw: 0.8 }], [9, { br: 0.5, nk: 33, sw: 1.6 }], [10, { nk: 38, hd: 6, sw: 2.4 }], [14, { nk: 39, hd: 8, br: 0.8, sw: 3.2 }], [8, { nk: 35, hd: 0, sw: 4, eye: 0 }]] },
    walk: S.walk(),
    run: S.run(),
    // the howl that calls the pack: it sits back on its haunches and throws its head up
    howl: { loop: false, frames: [[5, { hip: [-14, -20], sp: 8, nk: 50, hd: 20, tl: -20, bn: [-13, 0, 0], bf: [-9, 0, 0] }], [5, { hip: [-13, -15], sp: 18, nk: 66, hd: 40, jaw: 0.5, tl: -30, ...sit }], [14, { hip: [-13, -14], sp: 21, nk: 70, hd: 42, jaw: 1, ear: 1, tl: -34, br: 1, ...sit }], [12, { hip: [-13, -14], sp: 22, nk: 73, hd: 42, jaw: 0.5, ear: 1, tl: -34, ...sit }], [6, { hip: [-14, -20], sp: 6, nk: 44, hd: 14, jaw: 0.3 }]] },
    // the bite: it sinks back with its hackles up and its lips off its teeth (held), goes in one stretch, and the jaws
    // shut at the full reach of the neck (held)
    attack: { loop: false, hit: 2, frames: [[4, blend(B, crouch, 0.6)], [11, { ...crouch }], [3, { ...reach, jaw: 1, nk: 8, hd: 2, hip: [-10, -24], sm: [[[-34, -37], [-8, -36], 3], [[-40, -30], [-22, -30], 2.4], [[-30, -15], [-12, -16], 2.4]] }], [8, { ...reach, jaw: 0, hd: -8 }], [5, { hip: [-11, -26], sp: -8, nk: 16, hd: -8, ear: 1, fn: [19, 0, 0], ff: [14, 0, 0], bn: [-19, 0, 0], bf: [-15, 0, 0] }], [5, { nk: 26, hd: -6 }]] },
    hurt: S.hurt, death: S.death,
  };
}

// ------------------------------------------------------------------------------------------------ the gaunt hound
// A kennel hound gone feral in the dark: black, all rib and tendon, a long narrow skull, ember eyes, a whip of a tail,
// the iron collar it broke its chain in still on its neck. (Its head was the first of the Pack's pixelled by hand.)
const HOUND_SHUT = pad([
  '', '', '', '', '',
  '..34555433',
  '.3445511555443',
  '.34455eE555555443',
  '.33445545555555540',
  '.133444444455555400',
  '..13333333344444330',
  '..1110000t0000t001',
  '...233333333333332',
  '....2222233333322',
  '.....2222222222',
], 20);
const HOUND_EARS = {
  up: { at: [3, 0], g: ['..4', '.45', '.455', '4555', '35554'] },
  back: { at: [0, 2], g: ['44', '.455', '..4555', '...35554'] },
};
const houndHead = headSet({ shut: HOUND_SHUT, jaws: { hinge: [5, 11], slope: 0.3, wide: 0.46, ut: [8, 10, 12, 14], fang: [16, 7], lt: [9, 11, 13], lfang: [15], tongue: [8, 14] }, ears: HOUND_EARS, pivot: [4, 8], pal: (p) => ({ ...headPal(P.hound, [P.ember[3], P.ember[5]])(p), 0: VOID }) });
// ribs you could count, each a dark groove with its lit edge; the knuckles of the spine; the point of the hip
function houndBones(L, T, J, p, K) {
  const R = K.R, top = R.length - 1;
  for (let i = 0; i < 5; i++) { const t = 0.5 + i * 0.105, st = profAt(K.prof, t), n = J.nrm(t), g = J.tan(t), c = J.Q(t), q0 = add(add(c, n, -st[0] * 0.3), g, -1.2), q1 = add(add(c, n, st[1] * 0.3), g, 0.6), q2 = add(add(c, n, st[1] * 0.78), g, -1.4); line(L, T(q0), T(q1), R[0]); line(L, T(q1), T(q2), R[0]); line(L, T(add(q0, g, 1)), T(add(q1, g, 1)), R[top - 1]); }
  for (let i = 0; i < 6; i++) { const t = 0.08 + i * 0.15, st = profAt(K.prof, t), q = T(add(J.Q(t), J.nrm(t), -st[0] + 0.6)); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 1, R[top]); }
  const hb = T(add(add(J.hip, J.d0, -3.4), J.f0, 1.5)); L.rect(Math.round(hb[0]), Math.round(hb[1]), 2, 2, R[top]); L.rect(Math.round(hb[0]) - 1, Math.round(hb[1]) + 2, 3, 1, R[0]);
}
// what is left of the kennel: an iron collar gone to rust and four links of the chain it snapped, swinging as it moves
function houndCollar(F, J, p, K) {
  const IR = ENV.iron, d = unit(J.N0, J.Hd), n = [-d[1], d[0]], c = mid(J.N0, J.Hd, 0.62), w = K.neck.w[2] * 0.52;
  F.part((L, T) => {
    const a = T(add(c, n, -w)), b = T(add(c, n, w));
    line(L, a, b, IR[2], 3); line(L, add(a, [1, 0]), mid(add(a, [1, 0]), add(b, [1, 0]), 0.6), IR[IR.length - 1]); L.rect(Math.round(a[0]), Math.round(a[1]), 2, 1, IR[IR.length - 1]);
    const sw = Math.sin(p.sw || 0) * 1.2; let q = add(b, [0, 1]);
    for (let i = 0; i < 4; i++) { const x = Math.round(q[0] + sw * (i + 1) * 0.5), y = Math.round(q[1]); if (i & 1) L.rect(x, y, 1, 2, IR[3]); else { L.rect(x - 1, y, 3, 2, IR[2]); L.rect(x, y, 1, 1, IR[IR.length - 1]); } q = add(q, [0, 2]); }
  });
}
export const hound = {
  size: [170, 120, 84, 100], R: P.hound, tone: 3, claw: P.claw, furW: 9, furA: 0.02, len: 27, rest: [13, -17],
  prof: [[-0.13, 2.5, 3.5], [0, 4.5, 6], [0.3, 4, 2.6], [0.6, 5, 6.5], [0.88, 6.5, 9.5], [1, 7, 10], [1.1, 5, 6.5]],
  fore: { root: [1, 3], blade: [-4, -5.5], l: [9, 11.5, 5], past: [10, -100], w: [4, 8, 5.4, 4.2, 3.2, 3], paw: [6, 3], far: [3, -1] },
  hind: { root: [0, 0], blade: [0, -2.5], l: [11, 12, 8.5], past: [14, -45], w: [5, 10.5, 8, 5.6, 4, 3.2, 3], paw: [6, 3], far: [3, -1], hock: 1 },
  neck: { root: [1, -1.5], len: 10, w: [15, 12.5, 9.5, 8], over: 2 },
  tail: { len: 22, w: [2.8, 2.4, 2.2, 1.8, 1.2], hang: 50, curl: 26, wave: 8, fur: 0, up: 0.3 },
  form: (t, s) => (s > 0.1 && t > 0.1 && t < 0.48 ? -0.16 : 0),   // the tucked belly: a hollow behind the ribs
  trunkOver: houndBones, extra: houndCollar, head: houndHead,
  base: { hip: [-14, -26], sp: -4, arch: 0, nk: 8, hd: -14, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fn: [14, 0, 0], ff: [10, 0, 0], bn: [-18, 0, 0], bf: [-14, 0, 0] },
};
hound.draw = (F, p) => quadruped(F, p, hound);
{
  const B = hound.base, S = stock(hound);
  // it flattens to the floor, haunches wound, ears pinned, and springs
  const flat = { hip: [-19, -15], sp: -4, arch: 2, nk: 6, hd: 4, ear: 1, jaw: 0.5, tl: -24, fn: [14, 0, 0], ff: [10, 0, 0], bn: [-15, 0, 0], bf: [-11, 0, 0] };
  const fly = { hip: [-8, -30], sp: 14, arch: -3, nk: 2, hd: -14, ear: 1, jaw: 1, tl: 44, fn: [30, -24, 0.1], ff: [27, -20, 0.2], bn: [-34, -12, 0.7], bf: [-30, -9, 0.6] };
  hound.anims = {
    jump: S.jump, land: S.land,
    idle: { loop: true, frames: [[7, { jaw: 0.5 }], [7, { jaw: 0.5, br: 1, nk: 9 }], [7, { jaw: 0.5, sw: 1 }], [7, { jaw: 0.5, br: 1, nk: 9, sw: 2 }], [12, { nk: 24, hd: 2, jaw: 0, sw: 3 }], [8, { nk: 0, hd: -20, jaw: 0.5, sw: 4 }]] },
    walk: S.walk({ nk: -2, hd: -18, pose: () => ({ jaw: 0.5 }) }),
    run: S.run(),
    attack: { loop: false, spring: 3, hit: 3, frames: [[4, blend(B, flat, 0.55)], [9, { ...flat }], [4, { ...flat, hip: [-20, -14], tl: -32, jaw: 1 }], [3, { hip: [-10, -24], sp: 22, arch: -2, nk: 0, hd: -18, ear: 1, jaw: 1, tl: 30, fn: [24, -14, 0.3], ff: [21, -10, 0.4], bn: [-22, 0, 0.5], bf: [-18, 0, 0.4], sm: [[[-34, -18], [-16, -22], 2.4], [[-30, -8], [-14, -12], 2]] }]] },
    pounce: { loop: true, frames: [[4, { ...fly }], [4, { ...fly, sp: 6, nk: -4, hd: -10, tl: 50, fn: [31, -18, 0], ff: [28, -14, 0.1], bn: [-32, -16, 0.8], bf: [-28, -13, 0.7] }]] },
    land: { loop: false, frames: [[4, { hip: [-10, -20], sp: -16, arch: 3, nk: 0, hd: -4, jaw: 0.5, ear: 1, tl: 30, fn: [18, 0, 0], ff: [14, 0, 0], bn: [-10, 0, 0], bf: [-6, 0, 0] }], [8, { hip: [-13, -23], sp: -8, arch: 1, nk: 14, hd: -8, jaw: 0.5, tl: 10 }]] },
    hurt: S.hurt, death: S.death,
  };
}

// ------------------------------------------------------------------------------------------------ the chained mastiff
// A slab of a guard dog: a head like an anvil with a black mask and hanging flews, a neck in folds, a barrel chest on
// bowed legs, a spiked collar. Its chain runs back to a ring in the floor (drawn by the game).
const MAST_SHUT = pad([
  '', '',
  '.....44555555',
  '...4455555555555',
  '..445555555555555',
  '..3455555550005555',
  '.33455554beE055aaa',
  '.3345554bbb44baaaaakk',
  '.334554bbbbbbbaaaaakk',
  '.33445bbbbbbbbbaaaaa',
  '.2334bbbbkkkkkkkkkka',
  '.23344bbbbbbtbbbbtb',
  '..2334bbbbaaaaaaaab',
  '..22344bbbaaaaaaa',
  '...2233444bbaa',
  '....22233332',
], 21);
const MAST_EARS = { up: { at: [3, 3], g: ['.bbb', 'bbbba', 'abbba', '.abba', '..aa'] }, back: { at: [0, 4], g: ['abbb', '.abbbb', '...aab'] } };
const mastJaws = { hinge: [8, 10], slope: 0.34, wide: 0.55, ut: [10, 12, 14, 16], fang: [18, 9], lt: [11, 13, 15], lfang: [17], tongue: [10, 16] };
const mastPal = (p) => ({ ...headPal(P.cat.slice(0, 6), [P.ember[3], P.ember[5]])(p), a: P.hound[1], b: P.hound[3] });
const mastHead = headSet({ shut: MAST_SHUT, jaws: mastJaws, ears: MAST_EARS, pivot: [4, 8], pal: mastPal });
function spikedCollar(F, J, p, K) {
  const d = unit(J.N0, J.Hd), n = [-d[1], d[0]], c = mid(J.N0, J.Hd, 0.5), w = K.neck.w[2] * 0.5;
  F.part((L, T) => { const a = T(add(c, n, -w)), b = T(add(c, n, w)); line(L, a, b, P.hound[1], 4); line(L, add(a, d, 1), mid(add(a, d, 1), add(b, d, 1), 0.5), P.hound[3]);
    for (let i = 0; i < 4; i++) { const q = mid(a, b, 0.1 + i * 0.27); lockTri(L, add(q, d, -1.5), Math.atan2(-d[0], -d[1]) * 180 / Math.PI, 3.4, 1.3, P.chain[i === 0 ? 5 : 4]); }
    lockTri(L, add(a, n, -0.5), Math.atan2(-n[0], -n[1]) * 180 / Math.PI, 3, 1.3, P.chain[5]); });
}
export const mastiff = {
  size: [170, 120, 84, 100], R: P.cat.slice(0, 6), tone: 3, claw: P.claw, furW: 10, furA: 0.015, len: 26, rest: [13, -16],
  prof: [[-0.14, 4, 5], [0, 7, 8.5], [0.3, 6.5, 7.5], [0.62, 7.5, 10], [0.88, 9, 11.5], [1, 9.5, 11.5], [1.12, 7, 8]],
  fore: { root: [1, 3], blade: [-4, -7], l: [8, 9.5, 4.5], past: [8, -95], w: [6, 12.5, 9, 7, 5.4, 5], paw: [7, 4], far: [3, -1] },
  hind: { root: [0, 0], blade: [0, -3], l: [10, 10.5, 7], past: [12, -45], w: [7, 15, 12, 9, 6.5, 5, 4.6], paw: [7, 4], far: [3, -1], hock: 1 },
  neck: { root: [1, -1], len: 7, w: [22, 20.5, 18, 16] },
  tail: { len: 15, w: [4, 3.6, 3, 2.2, 1.4], hang: 46, curl: 20, wave: 6, fur: 0, up: 0.3 },
  form: (t, s) => (s > 0.3 && t > 0.15 && t < 0.45 ? -0.07 : 0),
  // a black saddle over the back, its edge in locks
  mark: (t, s, u, a, x, y, k) => (t > 0.08 && t < 0.9 && s < -0.12 + 0.14 * Math.sin(u * 1.1) ? shade(P.hound, 3, k) : 0),
  // the loose skin of the neck hangs in two folds
  trunkOver: (L, T, J, p, K) => { for (const t of [0.35, 0.72]) { const d = unit(J.N0, J.Hd), n = [-d[1], d[0]], c = mid(J.N0, J.Hd, t), w = lerp(K.neck.w[1], K.neck.w[3], t) / 2; line(L, T(add(c, n, w * 0.15)), T(add(add(c, n, w * 0.95), d, -1.5)), K.R[1]); } },
  extra: spikedCollar, head: mastHead,
  base: { hip: [-13, -25], sp: -4, arch: 0, nk: 20, hd: -8, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fn: [14, 0, 0], ff: [10, 0, 0], bn: [-17, 0, 0], bf: [-12, 0, 0] },
};
mastiff.draw = (F, p) => quadruped(F, p, mastiff);
{
  const B = mastiff.base, S = stock(mastiff);
  const sit = { hip: [-12, -11], sp: 30, nk: 44, hd: -2, tl: -20, tc: -30, bn: [-8, 0, 0], bf: [-4, 0, 0], fn: [13, 0, 0], ff: [10, 0, 0] };
  // hauling at the end of the chain: braced on its forelegs, the collar dragging its head back, barking
  const brace = { hip: [-16, -22], sp: 10, arch: 1, nk: 34, hd: 6, jaw: 1, ear: 1, tl: -10, fn: [17, 0, 0], ff: [13, 0, 0], bn: [-21, 0, 0.3], bf: [-16, 0, 0.2] };
  const coil = { hip: [-17, -21], sp: -8, arch: 2.5, nk: 8, hd: -2, jaw: 0.5, ear: 1, tl: -10, fn: [13, 0, 0], ff: [9, 0, 0], bn: [-16, 0, 0], bf: [-12, 0, 0] };
  const lunge = { hip: [-5, -24], sp: -6, arch: -2, nk: 6, hd: 0, jaw: 1, ear: 1, tl: 30, fn: [23, 0, 0], ff: [18, 0, 0], bn: [-17, 0, 0.5], bf: [-12, 0, 0.3] };
  mastiff.anims = {
    jump: S.jump, land: S.land,
    idle: { loop: true, frames: [[12, { ...sit }], [10, { ...sit, br: 1, nk: 45 }], [12, { ...sit, br: 1, hd: -8, jaw: 0.5 }], [10, { ...sit, hd: -6 }]] },
    walk: S.walk({ dur: 4, stride: 15, lift: [4, 3.4], nk: 12, hd: -10 }),
    strain: { loop: true, frames: [[4, { ...brace }], [8, { ...brace, hip: [-17, -21.5], sp: 13, nk: 40, hd: 14, fn: [17, -3, 0.3] }], [3, { ...brace, hip: [-15, -22], sp: 8, nk: 26, hd: -4, jaw: 0.5 }]] },
    // a bark that rocks it back, the shoulders drop (held), then the whole weight goes down the chain
    attack: { loop: false, hit: 3, frames: [[5, { ...brace, hip: [-17, -22], nk: 40, hd: 12 }], [4, blend({ ...B, ...brace }, { ...B, ...coil }, 0.6)], [9, { ...coil }], [3, { ...lunge, hip: [-8, -23], sm: [[[-36, -34], [-12, -33], 3], [[-40, -26], [-24, -26], 2.4], [[-32, -12], [-16, -13], 2.4]] }], [8, { ...lunge, jaw: 0, hd: -6 }], [6, { hip: [-10, -24], sp: -5, nk: 14, hd: -8, fn: [19, 0, 0], ff: [14, 0, 0] }]] },
    hurt: S.hurt, death: S.death,
  };
}

// ------------------------------------------------------------------------------------------------ the twin-headed dog
// A brindled kennel brute, bigger than a wolf, with two heads on two necks that never agree: the near head carried low
// to take his legs, the far one high for his throat.
const TWIN_EARS = { up: { at: [5, 0], g: ['....5', '...45', '..445', '.3445', '.34455'] }, back: { at: [1, 2], g: ['.45', '3455', '.34455', '..34455'] } };
// the wolf's skull on a heavier neck, the ears cropped to points; the far head a step darker
const twinPal = (d) => (p) => { const R = d ? P.ape : PACK.oxblood, o = headPal(R, [P.ember[3], P.ember[5]])(p); for (let i = 0; i <= 6; i++) o[i] = R[clamp(i - 1, 0, R.length - 1)]; return o; };
const twinJaws = { hinge: [11, 12], slope: 0.28, wide: 0.44, ut: [14, 16, 18, 20], fang: [22, 13], lt: [15, 17, 19], lfang: [21], tongue: [14, 20] };
const twinHeadN = headSet({ shut: WOLF_SHUT, jaws: twinJaws, ears: TWIN_EARS, pivot: [5, 10], pal: twinPal(0) });
const twinHeadF = headSet({ shut: WOLF_SHUT, jaws: twinJaws, ears: TWIN_EARS, pivot: [5, 10], pal: twinPal(1) });
export const twin = {
  size: [180, 130, 88, 108], R: PACK.oxblood, tone: 3, claw: P.claw, furW: 8, furA: 0.03, len: 28, rest: [14, -18],
  prof: [[-0.14, 4, 5], [0, 6.5, 8], [0.3, 6, 6], [0.62, 7.5, 9.5], [0.88, 9.5, 11.5], [1, 10.5, 11.5], [1.12, 8, 8]],
  fore: { root: [1, 3], blade: [-4, -8], l: [9.5, 12, 5], past: [9, -100], w: [6, 12, 8.6, 6.6, 5, 4.4], paw: [7, 3.6], far: [3, -1] },
  hind: { root: [0, 0], blade: [0, -3], l: [12, 12.5, 8.5], past: [13, -45], w: [7, 14.5, 11.5, 8.4, 6, 4.6, 4.2], paw: [7, 3.6], far: [3, -1], hock: 1 },
  neck: { root: [2, 2], len: 9, w: [17, 15, 12.5, 11.5] },
  tail: { len: 13, w: [3.6, 3.2, 2.6, 1.8, 1.2], hang: 40, curl: 30, wave: 8, fur: 0, up: 0.3 },
  form: (t, s) => (s > 0.3 && t > 0.15 && t < 0.45 ? -0.07 : 0),
  // brindle: dark bars that run down and back across the ribs and the haunch
  mark: (t, s, u, a) => (s > -0.8 && s < 0.6 && (((u - a * 0.8) % 7) + 7) % 7 < 2.4 && hash(Math.floor((u - a * 0.8) / 7), Math.floor(a / 7), 3) > 0.2 ? -1 : 0),
  // the second neck and head rise from behind the first, above it
  under: (F, J, p, K) => { const N0 = add(add(J.S, J.f1, -1), J.d1, -6), Hd = add(N0, dv(90 + (p.nk2 ?? (p.nk || 0) + 22)), K.neck.len + 3), R = K.R, m = mid(N0, Hd);
    F.part((L, T) => { ribbon(L, [T(add(J.S, J.f1, -4)), T(N0), T(m), T(add(Hd, unit(N0, Hd), 1))], [15, 14, 12, 11], (s, u, x, y, nx, ny) => shade(R, K.tone - 1, facing(nx, ny, s))); });
    F.part((L, T) => { twinHeadF(L, T(Hd), { ...p, hd: p.hd2 ?? (p.hd || 0) + 8, jaw: p.jaw2 ?? (p.jaw || 0) * 0.5, ear: p.ear2 ?? p.ear }, K); const q = T(mid(N0, Hd, 0.78)), d = unit(N0, Hd), n = [-d[1], d[0]]; for (let i = -2; i <= 2; i++) { const c = add(q, n, i * 2.4); L.rect(Math.round(c[0] + (i & 1)), Math.round(c[1]), 1, 2, GORE.blood[1]); } }, { sep: R[0] });   // the seam where the grey head was sewn on
    studs(F, N0, Hd, 13, 1); },
  extra: (F, J, p, K) => studs(F, J.N0, J.Hd, K.neck.w[2], 0),
  head: twinHeadN,
  base: { hip: [-15, -29], sp: -3, arch: 0, nk: 14, hd: -10, nk2: 44, hd2: 2, jaw: 0, jaw2: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fn: [15, 0, 0], ff: [11, 0, 0], bn: [-19, 0, 0], bf: [-14, 0, 0] },
};
// a studded leather collar round a neck
function studs(F, N0, Hd, w, far) { const d = unit(N0, Hd), n = [-d[1], d[0]], c = mid(N0, Hd, 0.56); F.part((L, T) => { const a = T(add(c, n, -w * 0.5)), b = T(add(c, n, w * 0.5)); line(L, a, b, P.hound[far ? 0 : 1], 3); for (let i = 0; i < 3; i++) { const q = mid(a, b, 0.14 + i * 0.3); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 2, 2, P.chain[far ? 3 : 5 - (i ? 1 : 0)]); } }); }
twin.draw = (F, p) => quadruped(F, p, twin);
{
  const B = twin.base, S = stock(twin);
  const snarl = { hip: [-19, -25], sp: -6, arch: 2.5, nk: 6, hd: -2, nk2: 56, hd2: 16, jaw: 0.5, jaw2: 0.5, ear: 1, fluff: 1, tl: -10, fn: [14, 0, 0], ff: [10, 0, 0], bn: [-18, 0, 0], bf: [-13, 0, 0] };
  const low = { hip: [-8, -26], sp: -12, arch: -2, nk: -16, hd: -10, nk2: 44, hd2: 8, jaw: 1, jaw2: 1, ear: 1, tl: 30, fn: [24, 0, 0], ff: [19, 0, 0], bn: [-18, 0, 0.4], bf: [-13, 0, 0.3] };
  const high = { hip: [-6, -29], sp: 4, arch: -1, nk: -6, hd: -16, nk2: 22, hd2: 4, jaw: 0, jaw2: 1, ear: 1, tl: 34, fn: [26, 0, 0], ff: [21, 0, 0], bn: [-17, 0, 0.5], bf: [-12, 0, 0.3] };
  twin.anims = {
    jump: S.jump, land: S.land,
    idle: { loop: true, frames: [[8, {}], [7, { br: 1, nk2: 52, hd2: 14, jaw2: 1 }], [5, { br: 1, nk2: 48, hd2: 6, jaw2: 0 }], [7, { br: 0.5, nk: 6, hd: -20, jaw: 0.5, nk2: 46, hd2: 10 }], [6, { nk: 2, hd: -14, jaw: 1, nk2: 34, hd2: -10, jaw2: 0.5 }], [8, { br: 1, nk2: 30, hd2: -12, jaw2: 1, nk: 20, hd: 2, sw: 1 }], [7, { nk2: 40, hd2: -2, nk: 16, hd: -6, sw: 2 }]] },
    walk: S.walk({ nk: 10, hd: -12, pose: (t) => ({ nk2: 38 - Math.sin(t * TAU) * 5, hd2: 2 + Math.sin(t * TAU * 2) * 4, jaw2: 0.5 }) }),
    run: S.run({ stride: 15, nk: 2, hd: -8, pose: (t, i) => ({ nk2: 26 + (i & 1) * 4, hd2: 0, jaw2: 1 }) }),
    // both heads draw back snarling (held); the low head goes for his legs and shuts, then the high one for his throat
    attack: { loop: false, hit: 2, hit2: 4, frames: [[4, blend(B, snarl, 0.6)], [8, { ...snarl }], [3, { ...low, sm: [[[-36, -32], [-12, -30], 3], [[-34, -14], [-16, -14], 2.4]] }], [4, { ...low, jaw: 0, hd: -14, nk2: 58, hd2: 20 }], [3, { ...high, sm: [[[-10, -52], [10, -48], 2.6]] }], [7, { ...high, jaw2: 0, hd2: -2 }], [6, { hip: [-11, -28], nk: 10, nk2: 40, fn: [20, 0, 0], ff: [15, 0, 0] }]] },
    hurt: { loop: false, frames: [[3, { ...S.flinch, nk2: 70, hd2: 40, jaw2: 1 }], [6, { ...S.hurt.frames[1][1], nk2: 52, hd2: 14, jaw2: 0.5 }]] },
    death: { loop: false, frames: S.death.frames.map(([d, q], i) => [d, { ...q, nk2: i < 3 ? 60 - i * 20 : 6, hd2: i < 3 ? 30 - i * 16 : -8, jaw2: i < 2 ? 1 : 0.5 }]) },
  };
}
