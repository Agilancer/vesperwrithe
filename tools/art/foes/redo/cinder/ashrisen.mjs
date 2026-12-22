// The Ash-risen: what the ash kept the shape of. Tall and thin and pale, a crust of it over a body with no weight in it; a rust-red
// shawl drawn over the head and a skirt in long torn points. The eyes are white and see nothing: the hands go first, held up at
// the breast with the wrists gone loose and the long fingers hanging, feeling the air.
import { lay, bodyBox, onFloor, bodyOf, frameAt, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, at, down, mk, cloth, pair, parse, Img, headOn, rag, strand, RUST, ASH, puff, springs, stride, k, finishTable, bakeClips, air } from './_cinder.mjs';
import { ASHEN as HEAD } from './_faces.mjs';
export const K = { w: 7, h: 50 };
export const B = { TH: 14, SH: 13.4, UA: 11, FA: 11.6 };
const pal = (M) => ({ 1: M[0], 2: M[1], 3: M[2], 4: M[3], 5: M[4], 6: M[5], 7: M[6], k: INK });
const NEAR = pal(ASH), FARP = pal([ASH[0], ASH[0], ASH[1], ASH[2], ASH[3], ASH[4], ASH[4]]);
const GR = {
  // the wrist gone loose, the fingers hanging. wrist at the top left
  hang: [`
    .4555...
    .345665.
    .3445566
    ..344.56
    ..34.4.5
    ..5..4.5
    ..5..5.4
    ..4..5.5
    .5...5.6
    .5..5..6
    .6..6..5
    ....6..6`, [1, 1]],
  // spread and hooked, high over the head. wrist at the foot
  hook: [`
    ....5566....
    ..445555566.
    .44455555.66
    .3444.55..56
    .344..55...6
    .344...5...6
    .344...6....
    ..344.......
    ..344.......
    ..344.......`, [3, 9]],
  rake: [`
    .344......
    344556....
    3444566...
    .3445.56..
    ..345..56.
    ..34.5..6.
    ...4.56..6
    ...5..6...
    ....5..6..
    ....6.....`, [1, 1]],
  reach: [`
    ..455.....
    .34556666.
    344555...6
    3444555666
    2344455...
    .23344.566
    ..23.45..6
    ......56..
    .......6..`, [0, 4]],
};
const HAND = Object.fromEntries(Object.entries(GR).map(([n, [g, p]]) => [n, mk(g, NEAR, p)])), FHAND = Object.fromEntries(Object.entries(GR).map(([n, [g, p]]) => [n, mk(g, FARP, p)]));
export const IDLE = { hip: [-3, 28.6], lean: 6, curl: 26, head: 'level', hx: 0, hy: 0, an: [13.4, 34], nh: 'hang', bn: 1, af: [20, 38.6], fh: 'hang', bf: 1, fn: [5, 0, 0], ff: [-6, 0, 0], tw: 0 };
export const TELL = { hip: [-3, 30.4], lean: -9, curl: 2, head: 'up', an: [-15, 64], nh: 'hook', bn: -1, af: [18, 35], fh: 'hang', bf: 1, fn: [8, 0, 0], ff: [-8, 0, 16], tw: -1.2, thick: 1 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.4 + p.tw, 13.4), SF = m(3.4 - p.tw, 13);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.4 + p.hx, 16.4 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4, 14), waist: m(-3, 2), tilt: m.tilt };
}
const TAIL0 = [[-34, -24, -16, -10, -6], [-10, -6, -3, 0, 0], [6, 6, 4, 2, 2], [-20, -14, -8, -4]];
const FOOT = [[-2.6, 2], [-0.6, 2.8], [1.8, 2.6], [3.4, 0], [5.8, -1.4], [7.6, -2.6], [7.8, -4, 1], [-2.6, -4, 1], [-3.4, -1.4]];
const CRUST = parse(`
  ..-..
  .+...
  -..+.
  ..-..
  .+..-
  -....`);
// a skirt or a shawl of old wool: rust, and grey where the ash lies along its foot
const DUSTED = [ASH[1], RUST[1], ASH[2], ASH[3]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0;
  const D = (far) => (far ? [ASH[0], ASH[0], ASH[1], ASH[2], ASH[2], ASH[3], ASH[4]] : ASH);
  const limb = (L, a, b, pr, far, o = {}) => tube(L, a, b, pr, D(far), o.i ?? 4, { cap0: 1.8, cap1: 1.6, map: CRUST, mark: ({ p, t, n }) => (Math.abs(t - 0.9 * Math.sin(p * 0.8)) < 0.5 && p > n * 0.3 && p < n * 0.62 ? -2 : 0), ...o });
  const shin = (l, far) => lay(st, (L) => { const fm = frameAt(l.an, l.pitch);
    shape(L, fm, FOOT, D(far), 3, { planes: [[4, [[2, 2], [6.8, -1.6], [5, -2.4], [1, -0.4]]]], top: 1, under: -2, back: -1 });
    limb(L, l.kn, l.an, [[0, 2.2, 2.2], [0.25, 2.7, 2], [0.7, 1.7, 1.6], [1, 1.7, 1.7]], far, { i: far ? 4 : 4 }); limb(L, l.r, l.kn, [[0, 3, 3], [1, 2.2, 2.4]], far, { i: 3 });
  }, { sep: INK });
  const arm = (a, far, h) => lay(st, (L) => {
    const w = !far && p.thick ? 0.5 : 0; limb(L, a.sh, a.el, [[0, 2.7 + w, 2.6 + w], [0.4, 2.3 + w, 2.2 + w], [0.8, 1.7 + w, 1.7 + w], [1, 2 + w, 2 + w]], far); limb(L, a.el, a.wr, [[0, 2 + w, 2 + w], [0.25, 2.3 + w, 1.9 + w], [1, 1.4 + w, 1.4 + w]], far);
    stamp(L, (far ? FHAND : HAND)[h], a.wr);
  }, { sep: INK });
  const skirt = (L, a, b, z, l, da, folds, ends, M, open = 0) => { const [A, Bb] = pair(a, b, z, l, da); if (open) { let q = b; for (let i = 0; i < z.length; i++) { q = add(q, dir(z[i] + da + open * (1 - i / z.length)), l); Bb[i + 1] = q; } } cloth(L, onFloor(st, A), onFloor(st, Bb), M, folds, { ends, hem: { M: DUSTED, t: '1212', w: 1.7 } }); };
  // the shawl's long back, and the skirt behind the legs
  if (!p.sunk) lay(st, (L) => skirt(L, add(g.waist, [-2, -1]), add(g.waist, [5, 0]), tl[0], 5.2, 8, ['121', '1210', '12120', '121021'], [0.66, 0.8, 0.94, 0.78, 0.68, 0.88, 1, 0.9, 0.74, 0.86], RUST), { sep: INK });
  if (!p.farOver) arm(aF, 1, p.fh);
  if (!p.sunk) { shin(g.lF, 1); shin(g.lN, 0); }
  if (!p.deep) lay(st, (L) => {   // the body in it: nothing but a rib or two under the crust
    shape(L, m, [[-4.4, 0], [-5, 6], [-5, 11], [-3, 15.4], [1, 16.6], [4.4, 14.6], [5.6, 11], [4.6, 6], [4, 1], [0, -2]], ASH, 2, { planes: [[1, [[-7, 16], [-2, 15], [-1.6, 6], [-2, -3], [-7, -3]]], [3, [[2.4, 15], [6, 12], [5, 7], [3, 8]]]], lines: [[1, [[0, 11], [3, 9.6], [5.4, 10]]], [1, [[0, 8.4], [3, 7], [5, 7.4]]], [1, [[0.6, 5.6], [4.4, 4.8]]]] });
  }, { sep: INK });
  if (!p.sunk) lay(st, (L) => {   // the skirt: gathered at the waist, in long torn points
    skirt(L, m(-4.8, 3), m(5.2, 3), tl[1], 4.4, 10, ['12321', '132132', '1321321', '13213210', '13213210'], [0.8, 0.94, 1, 0.84, 0.72, 0.9, 0.98, 0.86, 0.7, 0.82, 0.92, 0.78], RUST, 26);
    shape(L, m, [[-5.2, 4, 1], [5.2, 4.2, 1], [5.2, 2.2, 1], [-5.2, 1.8, 1]], RUST, 2, { sharp: 1, top: 1, under: -1, back: -1 });
  }, { sep: INK });
  if (!p.deep && !p.mound) headOn(st, HEAD, p, g.nk);
  if (!p.nearLast) arm(aN, 0, p.nh);
  if (!p.deep) lay(st, (L) => {   // the shawl over the shoulders, crossed on the breast; its end hangs down the back
    { const [A, Bb] = pair(add(g.nape, [-1.4, 0]), add(g.nape, [4, 1]), tl[3], 5, 5); cloth(L, onFloor(st, A), onFloor(st, Bb), RUST, ['231', '2321', '13221', '132210'], { ends: [0.62, 0.74, 0.9, 1, 0.86, 0.72, 0.88], hem: { M: DUSTED, t: '212', w: 1.4 } }); }
    shape(L, m, [[-5.6, 9.6, 1], [-6, 13], [-4, 16.4], [0, 18], [4, 17], [6, 14], [5.4, 11.4, 1], [3.4, 12.6, 1], [1.6, 8.8, 1], [0, 11.4, 1], [-2, 8, 1], [-3.4, 10.6, 1]], RUST, 2, { planes: [[1, [[-7, 17], [-3.4, 16.6], [-3, 7], [-7, 7]]], [3, [[-1, 18], [4, 17], [5.6, 14], [1, 14.4]]]], lines: [[1, [[-1.6, 16.6], [-2.4, 10]]], [2, [[1.4, 16.6], [1.6, 10.6]]]], under: -1 });
  }, { sep: INK });
  if (p.farOver) arm(aF, 1, p.fh);
  if (p.nearLast) arm(aN, 0, p.nh);
  if (p.mound) lay(st, (L) => stamp(L, HEAD.mound, [R(g.nk[0]) - 4, oy]), { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: () => false, tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.grey || p.dust || p.smear || p.ash !== undefined || p.runs || p.heap ? (im) => { if (p.ash !== undefined) { fallen(im, P, oy, p.ash); return; } if (p.grey) greyed(im, oy, p.grey); const L = new Img(im.w, im.h); for (const [x, r] of p.dust || []) puff(L, P([x, 0]), r, [ASH[1], ASH[2], ASH[3]]); if (p.smear) p.smear(L, st, g); im.blit(L, 0, 0, { under: true }); if (p.runs) streams(im, P, p.runs, p.bank || []); if (p.heap) heap(im, P, ...p.heap); } : 0 });
}
export const POSES = { IDLE, TELL };
// ---- she is ash. Struck in her guard she is only the shape of herself in it, and that comes down in columns from the crown: slip, how
// far they have come down; gone, the share of it that is in the air no longer; bank, what lies on the floor [w, h]
const grain = (x, s) => { const q = Math.sin(x * 12.9898 + s * 78.233) * 43758.5453; return q - Math.floor(q); }, BRIGHT = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
const FALL = [{ slip: 1, gone: 0 }, { slip: 9, gone: 0.2, bank: [30, 4] }, { slip: 22, gone: 0.45, bank: [38, 6] }, { slip: 34, gone: 0.6, bank: [44, 5] }, { slip: 60, gone: 1, bank: [48, 3] }];
function fallen(im, P, oy, n) {
  const { slip, gone, bank } = FALL[n], o = Img.from(im); im.clear();
  for (let x = 0; x < im.w; x++) { const c0 = x >> 1, d = Math.round(slip * (0.3 + 1.4 * grain(c0, 3))), cut = grain(c0, 5); for (let y = 0; y < im.h; y++) { const c = o.get(x, y), Y = y + d; if (!(c >>> 24) || Y >= oy || (gone && grain(c0 * 7 + ((y + Math.round(cut * 9)) >> 3), 11) < gone)) continue; const v = BRIGHT(c); im.px(x, Y, ASH[c === INK ? (n ? 1 : 0) : v > 150 ? 4 : v > 90 ? 3 : v > 40 ? 2 : 1]); } }
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (im.a(x, y) && !im.a(x - 1, y) && !im.a(x + 1, y) && !im.a(x, y - 1) && !im.a(x, y + 1)) im.px(x, y, 0);
  if (bank) heap(im, P, 2, ...bank);
}
// ash running off her in thin streams, and the little banks it makes: [x, from what height, how far down it has got]
const streams = (L, P, T, bank) => { for (const [x, y, l] of T) { const q = P([x, -y]), X = R(q[0]), Y = R(q[1]); L.rect(X, Y, 1, 3, ASH[2]); L.rect(X, Y + 3, 2, Math.max(1, l - 6), ASH[3]); L.rect(X + 1, Y + l - 3, 1, 3, ASH[4]); } for (const [x, w, h] of bank) heap(L, P, x, w, h); };
const heap = (L, P, x, w, h) => { const q = P([x, 0]), X = R(q[0]), Y = R(q[1]); for (let j = 0; j < h; j++) { const v = Math.round(w * (1 - (j / h) ** 1.4) / 2); L.rect(X - v, Y - 1 - j, v * 2, 1, ASH[j === h - 1 ? 4 : j > h - 3 ? 3 : 2]); if (v > 3) L.rect(X + v - Math.ceil(v * 0.6), Y - 1 - j, Math.ceil(v * 0.6), 1, ASH[j > h - 2 ? 3 : 1]); } };
// wool gone to ash from the hem up, h px of it, the edge of it ragged
const greyed = (im, oy, h) => { for (let x = 0; x < im.w; x++) { const n = Math.round(6 * grain(x >> 1, 9)); for (let y = Math.max(0, oy - h - n); y < oy; y++) { const i = RUST.indexOf(im.get(x, y)); if (i >= 0) im.px(x, y, ASH[Math.min(4, i + (y < oy - h + 3 ? 0 : 1))]); } } };
// the path of a hand in ash: 3 px at the hand, 1 at its tail; and the same laid along the floor behind a hand that sweeps it, n px
const thick = (t) => 1 + Math.round(2 * t);
const rake = (a0, gap = 3) => (L, st, g) => { const c = g.SN, T = add(g.aN.wr, [4, 0]), r = len(sub(T, c)), a1 = (Math.atan2(T[0] - c[0], T[1] - c[1]) * 180) / Math.PI, s = Math.sign(a1 - a0), n = (Math.abs(a1 - a0) / 57.3) * r - gap; for (let i = 0; i <= n * 2; i++) { const t = i / (n * 2), w = thick(t); for (let j = 0; j < w * 2; j++) { const q = add(c, dir(a0 + s * ((i / 2) / r) * 57.3), r - j / 2); L.px(Math.floor(q[0]), Math.floor(q[1]), ASH[j < 2 && t > 0.3 ? 5 : t > 0.35 ? 4 : 3]); } } };
const skim = (far, n = 30) => (L, st, g) => { const h = (far ? g.aF : g.aN).wr, oy = st.frame.oy; for (let i = 0; i < n; i++) { const t = 1 - i / n, w = thick(t), y = oy - 2 - Math.round(t); for (let j = 0; j < w; j++) L.px(R(h[0]) + 4 - i, y - j, ASH[j === w - 1 && t > 0.5 ? 4 : t > 0.35 ? 3 : 2]); } };
// ---- what she does
const spring = springs(rig, IDLE, [{ at: 'waist', rest: TAIL0[0], k: 0.13, g: 0.15, c: 0.2, l: 7, f: 0.5 }, { at: 'waist', rest: TAIL0[1], k: 0.15, g: 0.16, c: 0.22, l: 7, f: 0.4 }, { at: 'waist', rest: TAIL0[2], k: 0.2, g: 0.1, c: 0.2, l: 6, f: 0.3 }, { at: 'nape', rest: TAIL0[3], k: 0.18, g: 0.12, c: 0.2, l: 7, f: 0.6 }]);
const HURT = { hip: [-5, 28], lean: -22, curl: -6, head: 'shut', an: [-14, 34], nh: 'hang', bn: -1, af: [9, 50], fh: 'rake', fn: [6, 3, -14], ff: [-9, 0, 0], tw: -1.4 };
// both forearms crossed before her breast under the shawl she has pulled down over her eyes
const SHUT = { hip: [-3, 23], lean: 9, curl: 24, head: 'hood', an: [11, 32], nh: 'hang', bn: 1, af: [15, 27], fh: 'reach', bf: 1, farOver: 1, nearLast: 1 }, LOOSE = SHUT;
const KNEEL = { fn: [9, 0, 0], ff: [-19, 0.4, 150] };
const PRONE = { hq: 1, hx: -7, hy: 1, fn: [-32, 0.4, 96], ff: [-29, 0.4, 96], tails: [[-84, -88, -90, -90, -90], [-86, -88, -90, -90, -90], [-88, -90, -90, -90, -90], [-100, -96, -92, -90]] };
const clips = {
  // blind: the hands go first, one a little and then the other
  idle: { loop: 1, keys: spring([
    k(13, {}), k(9, { hip: [-3, 28.9], an: [13.8, 35], af: [20.4, 38] }), k(13, { hip: [-3, 29.2], lean: 5, curl: 25, an: [14.6, 36.4], af: [20, 37] }), k(9, { hip: [-3, 29], lean: 5, an: [14.2, 35.4], af: [20.6, 38.4] }), k(12, { head: 'level', lean: 7, curl: 26, an: [13, 33.4], af: [21.4, 40] }),
  ], true) },
  // she comes on as if the floor were not quite where she left it
  walk: { loop: 1, speed: 0.3571, keys: spring(stride(7, 2.5, 0.8, -1.4, 0.55, (j, a, b) => ({ hip: [-2, 28 + [0, -0.6, 0.5, 1.1][j % 4]], lean: 8 + a * 1.8, curl: 24, tw: -b * 1.2, an: [14 + a * 1.6, 34 + b * 1.6], af: [20.6 - a * 1.4, 38.4 - b * 1.8] })), true) },
  // one long arm straight up over her, held; and down it comes, raking
  attack: { tell: [1, 'glint', 16], hit: { 3: [2, -54, 26, 46], 4: [2, -44, 24, 40] }, keys: spring([
    k(6, { hip: [-4, 28], lean: -2, curl: 14, an: [-17, 40], nh: 'hang', bn: -1, af: [19, 37], thick: 1, tw: -0.8 }),
    k(17, { ...TELL }),
    k(4, { ...TELL, hip: [-4, 31], lean: -14, curl: -2, an: [-19, 63], af: [17, 33], ff: [-9, 0, 20] }),
    k(3, { hip: [4, 26.6], lean: 20, curl: 14, head: 'level', an: [27, 28], nh: 'rake', bn: 1, af: [-4, 24], fh: 'hang', bf: -1, fn: [13, 0, 0], ff: [-9, 1, 30], tw: 2, thick: 1, nearLast: 1, smear: rake(150) }),
    k(6, { hip: [5, 25.6], lean: 30, curl: 20, head: 'down', an: [22, 12], nh: 'rake', bn: -1, af: [-6, 22], fh: 'hang', bf: -1, fn: [13, 0, 0], ff: [-9, 1, 34], tw: 2, nearLast: 1, smear: rake(92) }),
    k(9, { hip: [4, 25.6], lean: 30, curl: 24, head: 'down', an: [10, 15], nh: 'hang', bn: -1, af: [2, 21], fh: 'hang', bf: -1, fn: [13, 0, 0], ff: [-9, 0.6, 26], tw: 1.4 }),
    k(8, { hip: [0, 27.6], lean: 16, curl: 26, an: [12, 27], nh: 'hang', af: [17, 32], fn: [10, 0, 0], ff: [-8, 0, 6] }),
  ]) },
  // down on her knees, both arms drawn back along the floor; the near one sweeps it, and then the far one
  sweep: { tell: [1, 'glint', 22], hit: { 3: [4, -15, 32, 15], 5: [4, -15, 32, 15] }, keys: spring([
    k(8, { hip: [-4, 23], lean: 16, curl: 22, head: 'down', an: [4, 20], af: [10, 22], fn: [8, 0, 0], ff: [-13, 0, 40] }),
    k(22, { hip: [-6, 16.4], lean: 22, curl: 20, an: [-25, 12], nh: 'reach', bn: -1, af: [-18, 20], fh: 'reach', bf: -1, ...KNEEL, tw: -2, nearLast: 1 }),
    k(4, { hip: [-7, 16], lean: 18, curl: 18, an: [-27, 15], nh: 'reach', bn: -1, af: [-20, 22], fh: 'reach', bf: -1, ...KNEEL, tw: -2.4, nearLast: 1 }),
    k(4, { hip: [-3, 15.6], lean: 36, curl: 24, an: [27, 8], nh: 'reach', bn: 1, af: [-13, 20], fh: 'reach', bf: -1, ...KNEEL, tw: 2.4, nearLast: 1, smear: skim(0) }),
    k(15, { hip: [-3, 15.6], lean: 34, curl: 24, an: [18, 6], nh: 'hang', bn: 1, af: [-25, 11], fh: 'reach', bf: -1, ...KNEEL, tw: 0, nearLast: 1 }),
    k(4, { hip: [-3, 15.6], lean: 38, curl: 26, an: [-6, 10], nh: 'reach', bn: -1, af: [28, 8], fh: 'reach', bf: 1, ...KNEEL, tw: -2.4, smear: skim(1) }),
    k(13, { hip: [-4, 15.6], lean: 40, curl: 32, head: 'down', an: [2, 6], nh: 'hang', bn: -1, af: [18, 5], fh: 'reach', bf: 1, ...KNEEL, tw: -1 }),
    k(9, { hip: [-4, 23], lean: 22, curl: 26, head: 'down', an: [9, 21], af: [15, 25], fn: [8, 0, 0], ff: [-12, 0, 30] }),
  ]) },
  // the guard: she lets herself go loose, head down and arms crossed low, and the ash begins to run off her
  veil: { keys: spring([
    k(10, { hip: [-3, 25.6], lean: 10, curl: 32, head: 'down', an: [13, 28], af: [10, 30], grey: 8, runs: [[-9, 22, 9], [9, 34, 7]] }),
    k(12, { ...SHUT, grey: 15, runs: [[-12, 18, 14], [-5, 31, 11], [16, 25, 9]], bank: [[-11, 8, 2], [14, 8, 2]] }),
    k(12, { ...SHUT, hip: [-3, 22.4], grey: 22, runs: [[-12, 11, 9], [-5, 22, 14], [15, 16, 10], [-9, 30, 9]], bank: [[-11, 13, 3], [15, 12, 3]] }),
    k(12, { ...SHUT, grey: 29, runs: [[-9, 21, 14], [-5, 12, 9], [16, 24, 10], [14, 9, 7]], bank: [[-11, 16, 4], [15, 15, 3]] }),
    k(7, { hip: [-3, 27.4], lean: 8, curl: 28, an: [12, 30], af: [17, 34], grey: 9, bank: [[-11, 14, 2], [14, 12, 2]], runs: [] }),
  ]) },
  // struck in it, there is only ash there; and she is standing a step further back
  scatter: { ev: { 1: 'back' }, keys: [0, 3, 1, 0].map((c, i) => k([5, 5, 6, 6][i], { box: [-7, -50, 14, 50], ...LOOSE, ash: c })).concat([k(9, { hip: [-3, 27.4], lean: 8, curl: 30, head: 'down', an: [11, 28], af: [16, 32], bank: [[-9, 14, 2], [12, 10, 2]], runs: [[-10, 24, 10], [14, 22, 9]] })]) },
  // and what is left where she was
  gone: { keys: [1, 2, 3, 4].map((c, i) => k([6, 6, 6, 8][i], { box: [-7, -50, 14, 50], ...LOOSE, ash: c })) },
  // up out of the ash: a hand, the other, and then all the rest of her
  rise: { keys: spring([
    k(8, { deep: 1, heap: [6, 22, 4], sunk: 1, hip: [-8, -31], lean: 0, curl: 0, an: [5, 9], nh: 'hook', bn: 1, af: [14, -12], thick: 1 }),
    k(6, { deep: 1, heap: [6, 28, 5], sunk: 1, hip: [-8, -27], lean: 4, curl: 4, an: [4, 12], nh: 'hook', bn: 1, af: [15, 5], fh: 'hook', thick: 1 }),
    k(6, { heap: [6, 36, 5], sunk: 1, hip: [-7, -17], lean: 8, curl: 16, head: 'down', an: [4, 5], nh: 'reach', bn: -1, af: [16, 5], fh: 'reach', bf: -1, nearLast: 1 }),
    k(8, { heap: [4, 40, 5], sunk: 1, hip: [-7, -9], lean: 12, curl: 20, head: 'down', an: [4, 4], nh: 'reach', bn: -1, af: [18, 4], fh: 'reach', bf: -1, nearLast: 1 }),
    k(8, { heap: [2, 40, 4], sunk: 1, hip: [-7, 1], lean: 16, curl: 22, head: 'level', an: [3, 4], nh: 'reach', bn: -1, af: [19, 5], fh: 'reach', bf: -1, nearLast: 1 }),
    k(8, { hip: [-7, 13], lean: 30, curl: 26, head: 'level', an: [9, 5], nh: 'reach', bn: -1, af: [18, 7], fh: 'reach', bf: -1, fn: [6, 0, 0], ff: [-20, 0.4, 150], dust: [[-14, 3], [14, 3]] }),
    k(8, { hip: [-5, 22], lean: 26, curl: 28, head: 'down', an: [9, 18], af: [17, 24], fn: [6, 0, 0], ff: [-12, 0, 40] }),
    k(6, { hip: [-3, 27.6], lean: 10, curl: 27, an: [12, 31], af: [19, 36], fn: [5, 0, 0], ff: [-7, 0, 8] }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { hip: [-6, 25.6], lean: 12, curl: 28, head: 'wince', an: [-3, 23], nh: 'hang', bn: -1, af: [6, 31], fh: 'hang', fn: [4, 0, 0], ff: [-13, 0, 0], tw: 1, dust: [[-15, 3]] }),
    k(5, { hip: [-4, 27.4], lean: 10, curl: 27, head: 'down', an: [9, 29], af: [16, 34], fn: [5, 0, 0], ff: [-9, 0, 4] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-2, 20], lean: 28, curl: 26, head: 'down', an: [9, 14], af: [16, 18], fn: [7, 0, 0], ff: [-9, 0, 24] }),
    k(8, { hip: [0, 32], lean: 10, curl: 14, head: 'up', an: [15, 33], af: [21, 38], fn: [6, 7, 20], ff: [-8, 3, 54] }),
    k(8, { hip: [0, 31.4], lean: 4, curl: 20, head: 'down', an: [15, 36], af: [21, 41], fn: [7, 6, 0], ff: [-6, 8, 26] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 18.6], lean: 32, curl: 30, head: 'down', an: [8, 11], af: [16, 13], fn: [8, 0, 0], ff: [-10, 0, 24], dust: [[-14, 3], [17, 3]] }),
    k(6, { hip: [-2, 25], lean: 18, curl: 28, an: [11, 25], af: [18, 30], fn: [6, 0, 0], ff: [-8, 0, 8] }),
  ]) },
  // what held her up lets go of her: to her knees, hands still out before her, and down along the floor on her face
  death: { ev: { 2: 'knees', 5: 'thud' }, keys: spring([
    k(4, HURT),
    k(6, { hip: [-5, 25], lean: -2, curl: 12, head: 'up', an: [8, 40], af: [16, 45], fn: [4, 0, 0], ff: [-10, 0, 10] }),
    k(6, { hip: [-7, 17], lean: 4, curl: 18, head: 'up', an: [8, 29], af: [16, 33], fn: [-19, 0.4, 152], ff: [-15, 0.4, 150], dust: [[-8, 4], [6, 3]] }),
    k(7, { hip: [-8, 16], lean: 22, curl: 28, head: 'down', an: [12, 19], af: [19, 22], fn: [-21, 0.4, 152], ff: [-17, 0.4, 150] }),
    k(4, { hip: [-8, 12], lean: 56, curl: 18, head: 'down', an: [23, 9], nh: 'reach', af: [30, 12], fh: 'reach', fn: [-24, 0.4, 130], ff: [-20, 0.4, 130] }),
    k(5, { hip: [-8, 7], lean: 84, curl: 4, head: 'shut', mound: 1, ...PRONE, an: [26, 5], nh: 'reach', af: [35, 6], fh: 'reach', dust: [[-24, 4], [2, 4], [26, 4]] }),
    k(6, { hip: [-8, 6], lean: 88, curl: 2, head: 'shut', mound: 1, ...PRONE, an: [27, 4], nh: 'hang', af: [36, 4], fh: 'reach' }),
    k(26, { hip: [-8, 5.6], lean: 89, curl: 0, head: 'shut', mound: 1, ...PRONE, an: [27, 4], nh: 'hang', af: [36, 4], fh: 'reach' }),
  ]) },
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p, n) => (n === 'sweep' ? [g.aN.wr[0] - 5, g.aN.wr[1] - 2] : [g.aN.wr[0] + 2, g.aN.wr[1] - 9]))) });
