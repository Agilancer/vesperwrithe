// The Hedge-Knife: the tall one, all wire, and the vain one. The man of the old atlas: the long red cap whose tip falls
// behind him, a sharp face, a grey-green cloth at his neck and the red scarf end flying, grey quilted shoulders, a red
// jacket and red breeches, belts, brown boots, and the bright knife. He stands hunched, his
// chin down in the cloth and one eye on your purse, and turns the knife over in his fingers so that you shall see the light on it.
import { eyes } from '../_visage.mjs';
import { lay, face, bodyBox, puff, onFloor, quarter, bakeClips, missile, sweep, strip, bodyOf, frameAt, shape, tube, rag, leg, legOf, armTo, walkKey, finish, stamp, mk, add, sub, dir, len, clamp, R, INK, PAL, SKIN, RED, LEATHER, BOOT, JERKIN, PEWTER, FURG, GLOVE, STEEL, IRON, NIGHT, SLATE, GOLD } from './_men.mjs';
import { HEDGE as HEAD } from './_heads.mjs';
import { whip, strand } from '../servants/_springs.mjs';
import { angOf } from '../_kit.mjs';
export const K = { w: 8, h: 58 };
export const B = { TH: 15.4, SH: 14, UA: 10.4, FA: 10.2 };
const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean), RL = RED.slice(0, 5), NECK = PAL.FOES_GARRISON.ash, PAD = [NIGHT[1], NIGHT[2], NIGHT[3], NIGHT[4], NIGHT[5], SLATE[4]], WINE = [...PAL.FOES_GARRISON.wine, RED[5]], S = STEEL;
// gauntlets to the fingertips: black leather, the knuckles worn grey
const HP = { k: INK, 1: NIGHT[0], 2: NIGHT[1], 3: NIGHT[3], 4: NIGHT[4], 5: NIGHT[5], a: NIGHT[0], b: NIGHT[1], c: NIGHT[2], d: NIGHT[3], e: NIGHT[4] };
const HN = { ...HP, a: NIGHT[2], b: NIGHT[3], c: NIGHT[4], d: NIGHT[5], e: SLATE[4], 1: NIGHT[0], 2: NIGHT[2], 3: NIGHT[4], 4: NIGHT[5], 5: SLATE[4] };   // the near glove, in the light
const GAUNT = [NIGHT[0], NIGHT[2], NIGHT[4], NIGHT[5], SLATE[4]];
const HAND = {
  grip: mk(`
    .bcd4.
    bccd45
    bcc121
    acc345
    .b1212
    ..b34.`, HN, [2, 3]),
  bare: mk(`
    ...dd.ee
    .cddd.ee
    bccdddee
    bccddeee
    abccd...
    .abbdd..`, HN, [2, 3]),
  hip: mk(`
    .bcdd.
    bccded
    bccdd4
    abc343
    .a2121`, HP, [2, 2]),
  fgrip: mk(`
    .bcd4.
    bccd45
    bcc121
    acc345
    .b1212
    ..b34.`, HP, [2, 3]),
  point: mk(`
    .bcdd.....
    bccdee4455
    bcccd4..
    abc34...
    .a232...`, HP, [2, 2]),
  open: mk(`
    ...dd.44
    .bcdd.44
    bccddd44
    bccdd444
    abccd3..
    .abb3344`, HP, [2, 3]),
};
const TH = parse(`
  --..+...
  ---..++.
  .--...+.
  ..--....
  -..--.++
  --...++.`);
const SM = parse(`
  -.-.....
  --...+..
  .--..+..
  ..--....
  -..-....
  --....+.
  .--..+..`);
const SL = parse(`
  ..-...
  .--.+.
  ..--..
  -...+.
  --..-.`);
const LEG = {
  cloth: RED.slice(0, 5), ci: 2, thigh: [[0, 4, 4.4], [0.4, 4, 4], [0.76, 3.2, 3.2], [0.92, 3.8, 3.6], [1, 3.6, 3.4]], tmap: TH, kcap: 2.8,
  boot: BOOT, bi: 2, top: 0.18, shaft: [[0, 3.2, 3], [0.4, 3.4, 2.6], [0.85, 2.5, 2.3], [1, 2.6, 2.5]], smap: SM, cuff: 3, cuffW: 0.7,
};
export const IDLE = { hip: [-1, 30.4], lean: 3, curl: 9, head: 'level', hx: 0, hy: 0, an: [8.4, 35.6], knife: 148, hand: 'hip', af: [11.6, 26.6], fn: [7, 0, 0], ff: [-6.6, 0, 0], tw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-8.4 + p.tw, 12.8), SF = m(4.4 - p.tw, 15.6);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(0.6 + p.hx, 17.4 + p.hy);
  return { m, hip, SN, SF, aN, aF, nk, lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), crown: add(nk, p.hq === 3 ? [-10.4, -4.4] : [4.4, -10.4]), nape: m(-3.6, 17), waist: m(-4, 5), tilt: m.tilt, tip: add(aN.wr, dir(p.knife ?? 0), 14) };
}
// the knife: a leaf of bright steel, one side in shadow, a hard glint where p.gl (0..1) says along the blade
function knife(L, w, a, gl) {
  const u = dir(a), n = [u[1], -u[0]], q = (s, t = 0) => add(add(w, u, s), n, t), up = n[1] < 0 || (n[1] < 0.2 && n[0] > 0) ? 1 : -1;
  tube(L, q(-3.4), q(2.6), [[0, 1.4, 1.4], [1, 1.2, 1.2]], LEATHER, 2, { cap0: 0.6, cap1: 0 });
  L.poly([q(3.4, 0), q(5, 1.8), q(10, 1.7), q(14.6, 0), q(10, -1.7), q(5, -1.8)], (x, y) => { const d = [x + 0.5 - w[0], y + 0.5 - w[1]], s = d[0] * u[0] + d[1] * u[1], t = (d[0] * n[0] + d[1] * n[1]) * up; return gl !== undefined && Math.abs(s - 4 - gl * 9) < 1.4 ? S[4] : t > 0.2 ? S[4] : t > -0.8 ? S[3] : S[2]; });
  const a1 = q(3, 2.2), b1 = q(3, -2.2); L.line(R(a1[0]), Math.floor(a1[1]), R(b1[0]), Math.floor(b1[1]), IRON[4]);
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  // the scarf's end, and the split tails of the jacket
  lay(st, (L) => {
    const J = (x, y, da, n, w, fo) => strip(L, onFloor(st, strand(add(g.waist, [x, y]), tl[2].map((a) => a + da), n)), w, RED, fo);
    J(2, 0, 16, 5, 2.4, '011'); J(-1, -3, -14, 4.4, 2, '012'); J(0, -1, 2, 5.4, 2.4, '0122');
    strip(L, onFloor(st, strand(g.nape, tl[1].map((a, i) => a + 18 + i * 6), 4.4)), 1.9, WINE, '122'); strip(L, onFloor(st, strand(g.nape, tl[1].map((a, i) => a - 6 - i * 3), 4.8)), 2.2, WINE, '2343');
  });
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3.2, 3], [0.5, 3, 2.8], [1, 2.6, 2.6]], RED, 1, { cap0: 2, cap1: 2, map: SL }); tube(L, aF.el, aF.wr, [[0, 2.6, 2.4], [0.4, 2.4, 2.2], [0.46, 3.2, 3], [1, 2.3, 2.3]], RED, 1, { cap0: 2, mark: ({ s }) => (s > 0.4 ? [NIGHT, 2, s < 0.54 ? 2 : undefined] : 0) });
    shape(L, frameAt(aF.sh, m.tilt), [[-3, 2.4], [0, 3.8], [3.6, 2.4], [4.4, -1], [2.6, -3.6], [-2, -3]], PAD, 2, { under: -1 });
    if (p.k2 !== undefined) knife(L, add(aF.wr, [1, 0]), p.k2, p.gl2);
    stamp(L, HAND[p.k2 !== undefined ? 'fgrip' : p.hand], aF.wr);
  }, { sep: INK });
  if (p.loose) lay(st, (L) => knife(L, P([p.loose[0], -p.loose[1]]), p.loose[2], p.gl), { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    // the jacket: short, close, cut high over the hip
    shape(L, m, [[-4.6, 4], [5.4, 4, 1], [7, 0], [6.4, -3.4, 1], [1.6, -1.6], [-2.6, -4.6, 1], [-6, -3.6, 1], [-5.6, 0]], RED, 2, { planes: [[1, [[-7, 4], [-2.4, 4], [-2.6, -6], [-7, -6]]], [3, [[4.8, 3], [7, 3], [7.4, -4], [5.4, -3]]]], lines: [[1, [[0.6, 2], [1.4, -2]]]], under: -1 });
    shape(L, m, [[-4.6, 18], [-0.6, 19.4], [4.4, 18.6], [6.6, 15], [7, 10.6], [5.6, 6], [5.4, 3, 1], [-4.4, 3, 1], [-4.8, 7], [-6, 12.4]], RED, 2, { planes: [[1, [[-8, 19], [-2.4, 19], [-2, 9], [-2.4, 2], [-8, 2]]], [3, [[1.6, 19], [6.4, 17], [7, 10.6], [5.6, 6], [3, 5], [3, 11]]], [4, [[5.4, 17], [6.6, 14.6], [7, 11], [6, 11]]]], lines: [[1, [[2.6, 17], [3.6, 11], [2.8, 4]]], [2, [[-1, 9], [1.4, 7.4]]]] });
    // it is open down the breast over a brown leather front, drawn together with one thin lace, over and over
    shape(L, m, [[-1.4, 15, 1], [6, 15, 1], [6.8, 11], [6.2, 5, 1], [1, 5, 1], [-0.4, 10]], JERKIN, 3, { sharp: 1, planes: [[2, [[-2, 16], [1, 16], [2.4, 4], [-2, 4]]]], top: 0, under: -1, back: 0 });
    { const z = [[1.2, 13.4], [5.2, 10.4], [1.8, 7.6], [5.2, 5]].map((q) => m(...q)); for (let i = 0; i < 3; i++) L.line(R(z[i][0]), R(z[i][1]), R(z[i + 1][0]), R(z[i + 1][1]), JERKIN[5]); }
    shape(L, m, [[-4.6, 15, 1], [-2.2, 15.4, 1], [0.4, 9.4, 1], [-1.4, 8, 1]], JERKIN, 3, { sharp: 1, top: 1, under: -1, back: 0 });   // the strap from his shoulder
    // two belts, crossed, a silver buckle on each
    shape(L, m, [[-5.6, 4, 1], [7, -1.6, 1], [7, -4, 1], [-5.8, 1.6, 1]], JERKIN, 3, { sharp: 1, planes: [[4, [[1, 6], [8, 3], [8, -4], [1, -2]]]], top: 1, under: -1, back: 0 });
    shape(L, m, [[-6, 1, 1], [6.6, 2.8, 1], [6.6, 0.8, 1], [-6, -1, 1]], PEWTER, 3, { sharp: 1, planes: [[4, [[1, 7], [7, 7], [7, 0], [1, 0]]]], top: 0, under: -1, back: 0 });
    const sil = (x, y) => { const q = m(x, y), a = R(q[0]) - 1, b = R(q[1]) - 2; L.rect(a, b, 4, 4, PEWTER[3]); L.hline(a, a + 3, b, PEWTER[4]); L.rect(a + 1, b + 1, 2, 2, JERKIN[0]); };
    shape(L, m, [[-6.6, 0.6], [-1.4, 1], [0, -1.8], [-0.6, -5.4], [-3.6, -6.4], [-6.8, -5.4], [-7.6, -2]], JERKIN, 3, { planes: [[2, [[-8, -2.2], [-3.4, -3.2], [1, -2.2], [1, -8], [-8, -8]]]], lines: [[1, [[-7, -2], [-3.4, -3], [0, -2]]], [4, [[-6, 0], [-2, 0.2]]]], under: -1 }); const b = m(-3.8, -2.6); L.rect(R(b[0]), R(b[1]), 2, 2, PEWTER[3]); L.hline(R(b[0]), R(b[0]) + 1, R(b[1]) + 1, PEWTER[2]);
    sil(-1.4, 0.4); sil(3.4, -2.8);
  }, { sep: INK });
  // the cloth at his neck, wound high; his chin goes down into it
  lay(st, (L) => { shape(L, m, [[-5, 14.6], [-4.6, 17.6], [-1, 18.4], [4, 17.4], [7, 15.6], [6, 13.8], [2, 14], [-2, 13.4]], NECK, 2, { planes: [[3, [[0, 18.6], [7, 17], [7, 15.4], [1, 16.2]]]], lines: [[1, [[-4, 16], [1, 15.4], [6, 15]]]], under: -1 }); }, { sep: INK });
  if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => { const q = m(1.8, 14.2), x = R(q[0]) - 1, y = R(q[1]) - 1; L.rect(x, y, 4, 4, GOLD[2]); L.rect(x + 1, y, 3, 3, GOLD[3]); L.rect(x + 1, y, 2, 2, GOLD[5]); }, { sep: INK });
  // the cap goes up off the brow, turns over, and falls away behind him
  lay(st, (L) => rag(L, onFloor(st, strand(g.crown, tl[0], 4.6)), [3, 2.8, 2.6, 2.3, 2, 1.6, 0.6], RED, '34321', [1], { shade: (s, k) => { const u = s * 5.4 + k * 0.8, f = u - Math.floor(u); return s < 0.06 ? -1 : f < 0.13 ? -2 : f < 0.3 && k < 0.6 ? 1 : 0; } }), { sep: RED[0], cast: 0 });
  const kn = () => { if (p.knife !== undefined && p.knife !== null) lay(st, (L) => knife(L, add(aN.wr, p.kd || [0, 0]), p.knife, p.gl), { sep: INK }); };
  if (p.farOver) farArm();
  if (!p.kOver) kn();
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 2.8, 2.6], [0.44, 2.4, 2.2], [0.52, 2.8, 2.8], [1, 2.2, 2.2]], RL, 3, { cap0: 2.4, mark: ({ s, k }) => (s > 0.48 ? [GAUNT, 2, s < 0.62 ? 1 : k > 0 ? 1 : k > -0.6 ? 0 : -1] : 0) });
    tube(L, aN.sh, aN.el, [[0, 3.2, 3.2], [0.5, 2.9, 2.7], [1, 2.6, 2.6]], RL, 3, { cap0: 2, cap1: 2.4, map: SL });
    // the quilted shoulder: three rolls of it, stitched
    const an = (Math.atan2(aN.el[0] - aN.sh[0], aN.el[1] - aN.sh[1]) * 180) / Math.PI, F = frameAt(aN.sh, clamp(m.tilt * 0.4 - (an + 8) * 0.5, -120, 60));
    shape(L, F, [[-6.2, -1.4], [-5.4, 2.6], [-2.2, 5], [1.8, 4.8], [4.4, 2], [4.6, -1.6], [2, -4.6], [-2.4, -5.4], [-5.4, -4.4]], PAD, 2, { planes: [[1, [[-8, -1.4], [6, -2.2], [6, -6], [-8, -6]]], [3, [[-2, 6], [4, 5], [6, 1.4], [0.6, 2.4]]], [3, [[-0.6, 0.8], [6, 0], [6, -1.6], [0, -1]]]], lines: [[0, [[-6.4, 1.2], [-1, 2], [4.8, 1]]], [0, [[-6.4, -1.8], [-1, -1.2], [4.8, -2]]], [4, [[-4, 3.4], [1.6, 4]]], [5, [[-0.6, 3.8], [1.8, 3.4]]], [4, [[-3.4, 0.4], [2.6, 0]]], [2, [[-3.4, -3], [1.6, -3.4]]]], top: 1, under: -1 });
  }, { sep: INK });
  if (p.kOver) kn();
  lay(st, (L) => stamp(L, HAND[p.nh || 'grip'], aN.wr), { sep: INK });
  return finish(st, { foot: 60, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => eyes(c) || S.slice(2).includes(c) || SMEAR.includes(c), tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.fx ? (im) => p.fx(im, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
export const SMEAR = PAL.HERO.smear;
const DUST = [PAL.ENV.wood[3], PAL.FOES_GARRISON.birch[3], PAL.FOES_GARRISON.birch[4]];
const TAIL0 = [[206, 250, 268, 286, 306, 324], [-92, -94, -88, -84], [-26, -20, -14]];
const spring = (cl, loop) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), rt = (n) => gs.map((g) => ({ p: g[n], a: (g.tilt - 1) * 0.5 }));
  const a = whip(rt('crown'), dur, { rest: [-146, -106, -90, -72, -50, -32], k: 0.28, g: 0.05, c: 0.26, l: 9, loop, wind: (j, i) => 0.008 * Math.sin(j * 1.5 + i) }), b = whip(rt('nape'), dur, { rest: [-92, -96, -90, -86], k: 0.2, g: 0.08, c: 0.22, l: 8, loop, wind: (j, i) => 0.03 * Math.sin(j * 1.9 + i * 1.4) }), c = whip(rt('waist'), dur, { rest: [-26, -20, -14], k: 0.16, g: 0.2, c: 0.22, l: 8, loop });
  return cl.map((k, j) => ({ ...k, p: { tails: [a[j], b[j], c[j]], ...k.p } }));
};
const glint = (im, q) => { const x = R(q[0]), y = Math.floor(q[1]); im.rect(x - 4, y, 9, 1, SMEAR[2]); im.rect(x, y - 4, 1, 9, SMEAR[2]); im.rect(x - 1, y - 1, 3, 3, SMEAR[3]); };
const W = (j, x) => ({ dur: 9, p: { ...walkKey(j, 3, 1.4, -0.8), ...x } });
const k = (dur, p) => ({ dur, p }), gl = (n, s = 11) => (im, g) => glint(im, add(g[n].wr, dir(n === 'aN' ? g.kn : g.k2), s));
const wide = (a0, w, over = 14) => (L, st, g) => { const c = add(g.SN, [1, 1]), r = len(sub(g.aN.wr, c)) + 9; sweep(L, c, r + 1, a0, angOf(c, g.aN.wr) + over, w, [SMEAR[3], SMEAR[2], SMEAR[1]]); };
const LAID = (d) => [[246 + d, 258 + d, 270 + d, 282, 278, 268], [-92, -92, -90, -88], [-60, -76, -84]];   // the cap laid out along the road behind his head
export const clips = {
  // the knife goes over once in his fingers, and the light runs down it
  idle: { loop: 1, keys: spring([
    k(22, {}), k(14, { hip: [-1, 30.2], curl: 9.6, hy: 0.4, gl: 0.1 }), k(6, { hip: [-1, 30], curl: 9.6, gl: 0.6 }), k(10, { hip: [-1, 30], curl: 9.6, gl: 1 }),
    k(4, { an: [8.4, 34.6], knife: 124, nh: 'open', kd: [4, -4] }), k(4, { an: [8.4, 35.0], knife: 12, nh: 'open', kd: [6, -8], hy: 0.4 }), k(4, { an: [8.4, 34.4], knife: 206, nh: 'open', kd: [7, -2], hy: 0.4 }), k(8, { an: [8.4, 33.4], knife: 146 }),
  ], true) },
  walk: { loop: 1, adv: Array(8).fill(3), speed: 0.3333, keys: spring([
    W(0, { hip: [0, 30.2], lean: 3, tw: -0.8, an: [10, 36], af: [14, 31], knife: 128 }), W(1, { hip: [0, 29.6], lean: 4, tw: -0.4, an: [9, 35], af: [12, 30.4], knife: 124 }), W(2, { hip: [0, 31], lean: 3, an: [7, 35], af: [9.6, 30], knife: 120 }), W(3, { hip: [0, 31.6], lean: 2, tw: 0.6, an: [5, 35], af: [6, 30.4], knife: 118 }),
    W(4, { hip: [0, 30.2], lean: 3, tw: 0.8, an: [4, 34.6], af: [4, 31], knife: 118 }), W(5, { hip: [0, 29.6], lean: 4, tw: 0.4, an: [5, 34], af: [6, 30.4], knife: 122 }), W(6, { hip: [0, 31], lean: 3, an: [7, 35], af: [9.6, 30], knife: 126 }), W(7, { hip: [0, 31.6], lean: 2, tw: -0.4, an: [9, 36], af: [12, 30.4], knife: 130 }),
  ], true) },
  // overhand: the knife back past his ear by the point, the other hand telling you where it is going
  attack: { ev: { 3: 'knife' }, pt: { 3: [17, -41] }, keys: spring([
    k(5, { hip: [-2, 30], lean: -2, curl: 4, an: [-2, 47], bn: -1, knife: 186, hand: 'point', af: [15, 40], tw: -0.6 }),
    k(8, { hip: [-5, 29.4], lean: -9, curl: -3, tw: -1.4, an: [-14, 56], bn: -1, knife: 214, hand: 'point', af: [20, 45], fn: [10, 3, -16], ff: [-8, 0, 0], hx: 0.6, fx: (im, g) => glint(im, add(g.aN.wr, dir(214), 11)) }),
    k(8, { hip: [-5.4, 29.2], lean: -11, curl: -3, tw: -1.6, an: [-15, 56], bn: -1, knife: 218, hand: 'point', af: [20.4, 45.4], fn: [10.4, 4.4, -18], ff: [-8, 0, 2], hx: 0.6 }),
    k(3, { hip: [3, 28.6], lean: 15, curl: 10, tw: 1.8, an: [20, 41], bn: 1, knife: null, nh: 'open', hand: 'hip', af: [3, 31], fn: [12, 0, 0], ff: [-9, 1, 26], smear: wide(196, 5, 16), fx: (im, g) => fly(im, g) }),
    k(8, { hip: [4, 27.4], lean: 21, curl: 13, tw: 1.8, an: [19, 30], bn: 1, knife: null, nh: 'open', hand: 'hip', af: [1, 30], fn: [12, 0, 0], ff: [-9, 2, 32] }),
    k(6, { hip: [2, 29], lean: 11, curl: 10, tw: 0.8, an: [6, 24], bn: 1, knife: null, nh: 'grip', hand: 'hip', af: [6, 28], fn: [10, 0, 0], ff: [-8, 0, 6] }),
    k(6, { hip: [0, 30], lean: 4, curl: 10, tw: 0, an: [-6, 27], bn: -1, knife: null, nh: 'grip', af: [11, 27], fn: [8, 0, 0], ff: [-7, 0, 0] }),
    k(5, { hip: [-0.6, 30.2], lean: 3, curl: 9, an: [2, 33], knife: 120, gl: 0.8 }),
    k(5, { hip: [-1, 30.4], an: [7.6, 35.8], knife: 154 }),
  ]) },
  // new: two at once. Both arms wound across himself with a knife in each fist, and flung wide open
  volley: { ev: { 5: 'volley' }, pt: { 5: [20, -46] }, keys: spring([
    k(5, { hip: [-1, 29.6], lean: 6, curl: 12, an: [-3, 27], bn: -1, knife: 60, k2: 80, af: [10, 27], head: 'down' }),
    k(6, { hip: [-3, 28], lean: 2, curl: 12, an: [10, 38], bn: 1, knife: 140, k2: 222, af: [-8, 38], bf: 1, tw: 1.6, fn: [8, 0, 0], ff: [-9, 0, 0] }),
    k(9, { hip: [-4.4, 27], lean: -2, curl: 11, an: [9.4, 39], bn: 1, knife: 146, gl: 1, k2: 226, gl2: 1, af: [-12, 40], bf: 1, tw: 2, fn: [9, 1, -12], ff: [-10, 0, 0], fx: (im, g) => { glint(im, add(g.aN.wr, dir(146), 12)); glint(im, add(g.aF.wr, dir(226), 13)); } }),
    k(9, { hip: [-4.8, 26.6], lean: -4, curl: 11, an: [10, 43], bn: 1, knife: 122, gl: 0.6, k2: 242, gl2: 0.6, af: [-15, 45], bf: 1, tw: 2.2, fn: [9.4, 2.4, -16], ff: [-10.4, 0, 0] }),
    k(7, { hip: [-5.4, 26.6], lean: -6, curl: 11, an: [9.6, 44.6], bn: 1, knife: 116, gl: 0.9, k2: 248, gl2: 0.9, af: [-16, 47], bf: 1, tw: 2.6, fn: [10, 4, -18], ff: [-10.6, 0, 4] }),
    k(3, { hip: [2, 28.4], lean: 10, curl: 2, an: [19, 48], bn: 1, knife: null, nh: 'bare', hand: 'open', af: [20, 34], bf: 1, tw: 0, fn: [12, 0, 0], ff: [-10, 1, 22], smear: (L, st, g) => { const T = [SMEAR[3], SMEAR[2], SMEAR[1]]; sweep(L, add(g.SN, [0, 2]), len(sub(g.aN.wr, g.SN)) + 6, 196, 128, 5, T); sweep(L, add(g.SF, [-2, 0]), len(sub(g.aF.wr, g.SF)) + 6, -30, 62, 4, T); }, fx: (im, g) => { for (const w of [g.aN.wr, g.aF.wr]) { const q = add(w, [11, -1]); im.rect(R(q[0]) - 8, R(q[1]), 7, 1, SMEAR[2]); im.rect(R(q[0]) - 7, R(q[1]) + 1, 5, 1, SMEAR[1]); } knife(im, add(g.aN.wr, [12, -2]), 96); knife(im, add(g.aF.wr, [12, 0]), 84); } }),
    k(5, { hip: [3, 28.2], lean: 4, curl: -5, an: [18, 42.6], bn: 1, knife: null, nh: 'bare', hand: 'open', af: [21, 28], bf: 1, tw: 0.6, fn: [12, 0, 0], ff: [-10, 2, 28], head: 'up' }),
    k(8, { hip: [2.6, 28.4], lean: 1, curl: -4, an: [16.6, 40], bn: 1, knife: null, nh: 'bare', hand: 'open', af: [19, 26], bf: 1, tw: 0.6, fn: [12, 0, 0], ff: [-9.6, 1, 20], head: 'up' }),
    k(6, { hip: [1, 29.4], lean: 6, curl: 8, an: [-8, 27], bn: -1, knife: null, nh: 'grip', hand: 'hip', af: [12, 27], fn: [9.6, 0, 0], ff: [-8, 0, 0] }),
    k(5, { hip: [-0.6, 30.2], lean: 3, curl: 9, an: [2, 33], knife: 120, gl: 0.8 }),
    k(5, { hip: [-1, 30.4], an: [7.6, 35.8], knife: 154 }),
  ]) },
  // new, his guard: up on his toes like a fencing master, one hand in the small of his back, the point in your face
  parry: { keys: spring([
    k(2, { hip: [-1, 31], lean: -4, curl: 2, an: [11, 40], bn: 1, knife: 150, hand: 'hip', af: [-2, 32], bf: -1, fn: [9, 0, 0], ff: [-6, 0, 10] }),
    k(9, { hip: [-2.6, 30.6], lean: -8, curl: -3, an: [14, 42], bn: 1, knife: 166, gl: 0.9, hand: 'hip', af: [-6, 32], bf: -1, tw: 0.8, fn: [11, 0, 0], ff: [-6, 0, 16], head: 'up' }),
    k(5, { hip: [-2.4, 30.4], lean: -7, curl: -2, an: [14, 41], bn: 1, knife: 160, gl: 0.3, hand: 'hip', af: [-6, 31.6], bf: -1, tw: 0.8, fn: [11, 0, 0], ff: [-6, 0, 12], head: 'up' }),
    k(5, { hip: [-1.4, 30.4], lean: -1, curl: 5, an: [10, 37], knife: 150, hand: 'hip', af: [7, 27], fn: [8.4, 0, 0], ff: [-6.6, 0, 0] }),
  ]) },
  // steel on steel: the blow is flicked wide, and he bows you past it
  flick: { keys: spring([
    k(3, { hip: [-3.4, 30], lean: -11, curl: -5, an: [14.6, 56], bn: 1, knife: 136, hand: 'hip', af: [-8, 32], bf: -1, tw: 0.4, fn: [11, 2, -14], ff: [-7, 0, 0], head: 'up', smear: wide(74, 5, -6) }),
    k(6, { hip: [-3.6, 29.6], lean: -11, curl: -4, an: [13, 58], bn: 1, knife: 152, gl: 0.8, hand: 'hip', af: [-8, 32], bf: -1, tw: 0.2, fn: [11, 1, -10], ff: [-7, 0, 0], head: 'up' }),
    k(6, { hip: [-2, 29.8], lean: -1, curl: 5, an: [7, 41], knife: 166, hand: 'hip', af: [4, 28], fn: [9, 0, 0], ff: [-7, 0, 0] }),
  ]) },
  // crowded, he springs back out of it, the cap streaming after him
  hop: { keys: spring([
    k(4, { hip: [-2, 23.6], lean: 14, curl: 13, an: [6, 28], knife: 130, hand: 'open', af: [13, 24], fn: [8, 0, 0], ff: [-6, 0, 0], head: 'down' }),
    k(10, { hip: [-1, 31], lean: 10, curl: 7, an: [11, 40], knife: 128, hand: 'open', af: [17, 40], fn: [13, 9, -20], ff: [4, 5, 20], dust: [[12, 3]] }),
    k(5, { hip: [-1, 24], lean: 13, curl: 12, an: [8, 28], knife: 134, hand: 'open', af: [14, 25], fn: [8, 0, 0], ff: [-8, 0, 0], dust: [[-13, 3], [14, 3]] }),
  ]) },
  back: { loop: 1, keys: spring([4, 3, 2, 1, 0, 7, 6, 5].map((j, i) => ({ dur: 4, p: { ...walkKey(j, 3, 1.4, -0.8), hip: [-1, 29.2 + [0, 0.8, 0.4, -0.6][i % 4]], lean: -3, curl: 8, an: [11, 38 + Math.sin(i * 0.8)], knife: 144, hand: 'open', af: [15, 31 - Math.sin(i * 0.8)] } })), true) },
  hurt: { keys: spring([
    k(3, { hip: [-4, 29.4], lean: -15, curl: -8, head: 'shut', an: [11, 40], knife: 112, hand: 'open', af: [3, 61], bf: 1, fn: [9, 2, -16], ff: [-7, 0, 0] }),
    k(4, { hip: [-6, 26.4], lean: 7, curl: 16, head: 'shut', an: [5, 30], knife: 140, hand: 'hip', af: [8, 30], fn: [6, 0, 0], ff: [-10, 0, 0] }),
    k(4, { hip: [-4.4, 27.6], lean: 10, curl: 13, head: 'down', an: [5, 31], knife: 140, hand: 'hip', af: [9, 29], fn: [6, 0, 0], ff: [-9, 0, 0] }),
    k(4, { hip: [-2, 29.8], lean: 5, curl: 10, an: [7, 34], knife: 146, fn: [7, 0, 0], ff: [-7.6, 0, 0] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-1, 22.8], lean: 18, curl: 14, head: 'down', an: [3, 25], knife: 128, hand: 'open', af: [9, 21] }),
    k(8, { hip: [0, 33], lean: 7, curl: 3, head: 'up', an: [9, 38], knife: 132, hand: 'open', af: [15, 46], fn: [7, 10, 8], ff: [-7, 3, 48] }),
    k(8, { hip: [0, 32], lean: -2, curl: 7, head: 'down', an: [9, 38], knife: 136, hand: 'open', af: [16, 47], fn: [9, 6, -14], ff: [-4, 10, 16] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 20], lean: 23, curl: 15, head: 'down', an: [6, 22], knife: 124, hand: 'open', af: [14, 17], fn: [9, 0, 0], ff: [-10, 0, 0], dust: [[-14, 3], [16, 3]] }),
    k(6, { hip: [-0.6, 26], lean: 12, curl: 12, an: [7, 29], knife: 136, hand: 'open', af: [14, 25], fn: [8, 0, 0], ff: [-8.4, 0, 0] }),
  ]) },
  // his knife goes up out of his hand; he turns on his heel, folds at the knees, and is laid out with one knee up and the
  // cap over his eyes; and the knife comes down on its point beside him
  death: { ev: { 3: 'knees', 5: 'thud', 6: 'stick' }, keys: spring([
    k(4, { hip: [-4, 29.4], lean: -15, curl: -8, head: 'shut', an: [12, 41], knife: 118, hand: 'open', af: [3, 61], bf: 1, fn: [9, 2, -16], ff: [-7, 0, 0] }),
    k(5, { hip: [-6, 28], lean: -12, curl: 2, head: 'up', an: [13, 59], bn: 1, nh: 'bare', knife: null, loose: [14, 80, 160], hand: 'open', af: [12, 50], fn: [6, 0, 0], ff: [-12, 0, 6] }),
    k(5, { hip: [-9, 21], lean: -8, curl: 10, head: 'shut', an: [9, 51], bn: 1, nh: 'bare', knife: null, loose: [15, 90, 60], hand: 'open', af: [8, 40], fn: [3, 0, 0], ff: [-15, 0, 24] }),
    k(5, { hip: [-11, 13], lean: -16, curl: 8, head: 'up', an: [3, 25], bn: 1, nh: 'bare', knife: null, loose: [20, 88, -30], hand: 'open', af: [2, 30], fn: [3, 0, 0], ff: [-20, -1, 76], dust: [[-14, 4]] }),
    k(4, { hip: [-13, 7], lean: -54, curl: 0, head: 'up', an: [-34, 24], nh: 'bare', knife: null, loose: [23, 66, -110], hand: 'open', af: [-12, 32], fn: [2, 2, -10], ff: [5, 3, -40] }),
    k(4, { hip: [-14, 5.4], lean: -88, curl: 0, head: 'shut', hq: 3, an: [-20, 8], nh: 'bare', knife: null, loose: [26, 38, -160], hand: 'open', af: [-34, 14], fn: [2, 3, -8], ff: [12, 6, -70], dust: [[-44, 4], [-14, 4]] }),
    k(4, { hip: [-14, 5.4], lean: -88, curl: 0, head: 'out', hq: 3, an: [-15, 5], nh: 'bare', knife: null, loose: [27, 12.4, 6], tails: LAID(-14), hand: 'open', af: [-38, 6], fn: [0, 0, 0], ff: [14, 1, -84] }),
    k(4, { hip: [-14, 5], lean: -89, curl: 0, head: 'out', hq: 3, an: [-14, 3.4], nh: 'bare', knife: null, loose: [27, 12.4, -8], tails: LAID(-5), hand: 'open', af: [-38, 4.6], fn: [0, 0, 0], ff: [15, 0, -84] }),
    k(30, { hip: [-14, 5], lean: -89, curl: 0, head: 'out', hq: 3, an: [-14, 3], nh: 'bare', knife: null, loose: [27, 12.4, -3], tails: LAID(0), hand: 'open', af: [-38, 4.4], fn: [0.4, 0, 0], ff: [15, 0, -86] }),
  ]) },
};
// the knife, already gone: point first, with the light drawn out behind it
function fly(im, g) { const w = add(g.aN.wr, [13, -2]); const L = im; L.rect(R(w[0]) - 9, R(w[1]) - 1, 7, 1, SMEAR[1]); L.rect(R(w[0]) - 7, R(w[1]) + 1, 5, 1, SMEAR[0]); L.rect(R(w[0]) - 11, R(w[1]), 9, 1, SMEAR[2]); knife(L, w, 90); }
export const gate = { walk: [0, 3], oldTell: 1, oldBlow: 3 };
export const bakeKind = () => ({ clips: bakeClips(K, paint, clips), shots: { knife: missile(16, (L, c, a) => knife(L, add(c, dir(a), -5.6), a)) } });
