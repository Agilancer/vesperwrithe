// The Waylayer: the smallest of the four and the quickest. The man of the old atlas: a teal hood pushed back off a brown
// thatch, a big nose, a grin; grey fur on his shoulders, a teal tunic with a blue hem, the tails of a teal cloak, a
// satchel, brown boots, a short cudgel. He stands on the balls of his feet with his free hand already out in front of him,
// and spins a silver piece off his thumb while he looks you over.
import { eyes } from '../_visage.mjs';
import { lay, face, bodyBox, puff, onFloor, quarter, mirrored, bakeClips, missile, sweep, pelt, strip, hem, bodyOf, frameAt, shape, tube, leg, legOf, armTo, walkKey, finish, stamp, mk, add, sub, dir, len, clamp, R, INK, PAL, SKIN, TEAL, LEATHER, BOOT, WOOD, PEWTER, BLUE, FURG, GLOVE, STEEL, SATCHEL, SLATE, GOLD } from './_men.mjs';
import { WAYLAYER as HEAD } from './_heads.mjs';
import { whip, strand } from '../servants/_springs.mjs';
import { arc, angOf } from '../_kit.mjs';
export const K = { w: 7, h: 50 };
export const B = { TH: 13.6, SH: 11.8, UA: 9.4, FA: 9 };
const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const HP = { k: INK, 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], a: SLATE[0], b: SLATE[1], c: SLATE[2], d: SLATE[3], e: SLATE[4] };
const HAND = {
  grip: mk(`
    .344..
    23344.
    233545
    122121
    .13454
    ..1212`, HP, [2, 2]),
  bare: mk(`
    ...4..4
    .334.34
    2334535
    233454.
    12234..
    .1233..`, HP, [2, 3]),
  // the free hand in its grey glove: a fist with the thumb up under the coin; the coin gone; and open, to take
  thumb: mk(`
    ...de..
    .bcde..
    bcdded.
    bccddd4
    abcc434
    .ab3232`, HP, [2, 3]),
  flick: mk(`
    .bcdde.
    bcddeed
    bccddd4
    abcc434
    .ab3232`, HP, [2, 2]),
  open: mk(`
    ...dd....
    .bcdd.444
    bcdddd44.
    bccddd.44
    abccc3444
    .abb3.33.`, HP, [2, 3]),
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
  cloth: TEAL.slice(0, 5), ci: 2, thigh: [[0, 4.4, 4.4], [0.4, 4.6, 4.2], [0.78, 3.8, 3.6], [0.92, 4.2, 4], [1, 4, 3.8]], tmap: TH, kcap: 3,
  boot: BOOT, bi: 2, top: 0.24, shaft: [[0, 3.4, 3.1], [0.4, 3.6, 2.7], [0.85, 2.7, 2.4], [1, 2.8, 2.6]], smap: SM, cuff: 2.6, cuffW: 0.6,
};
export const IDLE = { hip: [-1.6, 25], lean: 6, curl: 8, head: 'level', hx: 0, hy: 0, an: [2, 27.4], club: 62, hand: 'thumb', af: [15, 31], coin: 0, fn: [8, 0, 0], ff: [-9, 0, 0], tw: 0, sk: 0 };
export const LEN = 16;
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.6 + p.tw, 13.6), SF = m(4 - p.tw, 13.4), wn = P([p.an[0], -p.an[1]]);
  const aN = armTo(SN, wn, B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1);
  return { m, hip, SN, SF, aN, aF, lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), tip: add(aN.wr, dir(p.club), LEN), root: m(-5.6, 12.6), tilt: m.tilt };
}
function cudgel(L, w, a) {
  const u = dir(a), q = (s) => add(w, u, s);
  tube(L, q(-4.4), q(LEN), [[0, 2, 2], [0.08, 1.6, 1.6], [0.36, 1.7, 1.7], [0.6, 2.6, 2.4], [0.86, 3.4, 3.2], [1, 2.8, 2.8]], WOOD, 3, { cap0: 1, cap1: 1.2, th: [0.34, 0.66, 0.84], mark: ({ p, t, k }) => (p < 7 ? [LEATHER, 2, Math.floor(p + t * 0.6) % 3 === 0 ? -1 : k > 0.1 ? 1 : 0] : Math.hypot((p - 15) / 1.5, t - 0.8) < 1.1 ? -2 : p > 10 && Math.abs(t + 0.6) < 0.5 && Math.floor(p / 4) % 2 ? -1 : 0) });
}
function fur(L, m, near) {
  if (near) pelt(L, m, FURG, 4, { c: [-3.8, 15.6], tiers: [[4.6, 6, 44, 14], [8.2, 9.8, 30, 6]], a1: 92, sx: 0.8, sy: 0.8, up: 0.34, sway: -0.2 });
  else pelt(L, m, FURG, 2, { c: [3.4, 15.8], tiers: [[3, 4.4, 40, 0], [5.2, 7, 30, 12]], a0: -40, a1: 104, sx: 0.8, sway: -0.3 });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, sk = p.sk, ox = st.frame.ox, oy = st.frame.oy;
  const tails = p.tails || TAIL0;
  lay(st, (L) => {
    const T = (x, y, k, da, n, w, fo) => strip(L, onFloor(st, strand(m(x, y), tails[k].map((a, i) => a + da * (i > 0 ? 1 : 0.4)), n)), w, TEAL, fo);
    T(-4, 8, 1, 22, 4.6, 2.2, '011'); T(-5.4, 13, 0, 22, 3.6, 1.7, '012'); T(-4.6, 9, 1, 8, 5.4, 2, '0112'); T(-5, 11, 1, -10, 5.2, 2, '0122'); T(-5.4, 13, 1, -24, 4.4, 1.7, '1232'); T(-5.6, 14, 0, -6, 4.2, 1.7, '1234');
  });
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3.6, 3.4], [0.5, 3.4, 3], [1, 2.8, 2.8]], TEAL, 1, { cap0: 2, cap1: 2, map: SL }); tube(L, aF.el, aF.wr, [[0, 2.9, 2.7], [1, 2.2, 2.2]], TEAL, 2, { cap0: 2, mark: ({ s }) => (s > 0.52 ? [SLATE, 1, s < 0.66 ? 2 : undefined] : 0) });
    if (p.purse) { const b = frameAt(add(aF.wr, [2, 1]), p.purse); shape(L, b, [[-1.6, 1, 1], [1.8, 1, 1], [2.4, -1.4], [4.6, -5], [3.4, -8.4], [-2.6, -8.6], [-4.4, -5.4], [-2, -1.4]], SATCHEL, 3, { planes: [[2, [[-6, -5.4], [6, -6], [6, -10], [-6, -10]]]], lines: [[1, [[-2, -1], [2.2, -1]]]], top: 1, under: -1 }); }
    const h = HAND[p.hand]; stamp(L, h, aF.wr);
    if (p.coin) { const x = R(aF.wr[0]) + 2, y = R(aF.wr[1]) - 4 - R(p.coin); if (p.edge) L.rect(x, y - 1, 1, 3, STEEL[4]); else { L.rect(x - 1, y, 3, 2, PEWTER[3]); L.hline(x - 1, x + 1, y, STEEL[4]); } }
  }, { sep: INK });
  const lc = p.loose && (() => lay(st, (L) => { const q = P([p.loose[0], -p.loose[1]]); cudgel(L, add(q, dir(p.loose[2]), -6), p.loose[2]); }, { sep: INK }));
  if (lc && !p.near) lc();
  if (!p.farOver) farArm();
  if (p.back) lay(st, (L) => { cudgel(L, aN.wr, p.club); }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {
    const kn = sub(g.lN.kn, g.hip), fk = clamp(kn[0] * 0.3, -1, 4), X = (x, y, k = 1) => [x + sk * k * ((3 - y) / 12), y];
    // the tunic: gathered at the belt, its skirt in three folds over the thighs, and the blue band along the hem
    const SK = shape(L, m, [X(-5.4, 4, 0), X(6, 4, 0), X(7.6 + fk * 0.6, -2), X(8 + fk, -7.6), X(3, -9.8), X(-3, -11), X(-9.8, -10.8), X(-8.4, -3)].map((q, i) => ([3, 6].includes(i) ? [...q, 1] : q)), TEAL, 2, {
      planes: [[0, [X(-11, 2), X(-5, 3), X(-7, -12), X(-12, -12)]], [1, [X(0, 0), X(1.6, 0), X(2.2, -12), X(-1, -12)]], [3, [X(3.6, 3), X(6.4, 3), X(9 + fk, -8), X(5, -10)]], [3, [X(-2.6, 0), X(-1.4, 0), X(-1.8, -12), X(-4, -12)]]],
      lines: [[0, [X(-3.4, 1), X(-5.4, -11)]], [0, [X(1.4, 1), X(2.2, -10)]]], under: 0 });
    hem(L, SK, BLUE, [3, 3, 4, 4, 3, 4, 4], g.hip[1] + 3);
    shape(L, m, [[-5.4, 15], [-1, 17], [4, 16.4], [6.8, 12.6], [7.2, 8], [6.2, 4.4], [6, 3, 1], [-5.4, 3, 1], [-6, 6.6], [-6.8, 11]], TEAL, 2, { planes: [[1, [[-8, 16], [-2.6, 16], [-2.6, 9], [-3, 2], [-8, 2]]], [3, [[3.6, 16], [6.6, 12], [7.2, 8], [6.2, 5], [4.4, 5], [4.8, 10]]]], lines: [[0, [[2, 9], [4, 7], [7, 7]]]] });
    shape(L, m, [[-2.6, 16.6, 1], [0.2, 16.6, 1], [6.8, 7.2, 1], [6.4, 4.4, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: 0 });
    // the tunic's throat, laced over his shirt
    shape(L, m, [[2.2, 14, 1], [6.8, 13, 1], [6.8, 6.4, 1], [4.6, 6.4, 1]], PEWTER, 3, { sharp: 1, planes: [[4, [[4.4, 15], [8, 14], [8, 6], [5.4, 6]]]], top: 0, under: -1, back: 0 }); for (const y of [10.8, 8]) { const a = m(3.2 + (13 - y) * 0.2, y + 0.8), b = m(7, y - 0.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), LEATHER[1]); }
    shape(L, m, [[-5.8, 5, 1], [6.4, 5, 1], [6.4, 2.4, 1], [-5.8, 2.4, 1]], LEATHER, 2, { sharp: 1, top: 1, under: -1, back: 0 });
    const bk = m(3.8, 4); L.rect(R(bk[0]) - 1, R(bk[1]) - 1, 3, 3, PEWTER[3]); L.px(R(bk[0]), R(bk[1]), LEATHER[1]);
    // a satchel too full to shut
    shape(L, m, [[-6.6, 3], [0, 3.4], [1.6, 0], [1, -4.4], [-2.6, -5.8], [-6.8, -4.8], [-7.8, -0.6]], SATCHEL, 3, { planes: [[2, [[-9, -1.2], [-3, -2.2], [2.4, -0.6], [2, -7], [-9, -7]]]], lines: [[1, [[-7.4, -0.8], [-3, -2], [1.4, -0.4]]]], under: -1 }); const b = m(-3.2, -1.4); L.rect(R(b[0]), R(b[1]), 2, 1, PEWTER[3]);
  }, { sep: INK });
  lay(st, (L) => fur(L, m, 0), { sep: INK });
  lay(st, (L) => shape(L, m, [[-3, 15], [-2, 18.6], [3, 19], [7.6, 17], [8.8, 13.6], [6, 10.8], [1, 11.4]], TEAL, 2, { planes: [[3, [[2, 15], [9.4, 15], [9.4, 12.6], [2.6, 12.8]]]], lines: [[0, [[0, 12.6], [4, 12], [8.4, 12.8]]]], under: -1 }), { sep: INK });
  if (p.mir) lay(st, (L) => fur(L, m, 1), { sep: INK });
  const nk = m(2.4 + p.hx, 16.6 + p.hy);
  { const h = p.mir ? mirrored(HEAD[p.head]) : HEAD[p.head]; face(st, p.hq ? quarter(h, p.hq) : h, nk, { sep: INK }); }
  lay(st, (L) => { const q = m(4.8, 11.6), x = R(q[0]) - 1, y = R(q[1]) - 1; L.rect(x, y, 3, 3, GOLD[2]); L.rect(x + 1, y, 2, 2, GOLD[4]); }, { sep: INK });
  if (p.farOver) farArm();
  if (!p.back && !p.loose) lay(st, (L) => cudgel(L, aN.wr, p.club), { sep: INK });
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 2.9, 2.7], [0.3, 2.9, 2.6], [1, 2.1, 2.1]], SKIN, 2, { cap0: 2.4, mark: ({ s, p: q }) => (s < 0.34 ? [TEAL, 2, s > 0.22 ? 1 : undefined] : s > 0.74 ? [LEATHER, 3] : 0) });
    tube(L, aN.sh, aN.el, [[0, 3.6, 3.6], [0.5, 3.6, 3.2], [1, 3.1, 3.1]], TEAL, 2, { cap0: 2, cap1: 2.4, map: SL });
  }, { sep: INK });
  if (!p.mir) lay(st, (L) => fur(L, m, 1), { sep: INK });
  lay(st, (L) => stamp(L, p.loose ? HAND.bare : HAND.grip, aN.wr), { sep: INK });
  if (lc && p.near) lc();
  return finish(st, { foot: 60, body: p.box || bodyBox(K, st, nk, p.mir ? mirrored(HEAD[p.head]) : HEAD[p.head]), keep: (c) => eyes(c) || c === STEEL[4] || SMEAR.includes(c), hold: (c) => WOOD.includes(c) || BLUE.includes(c), tip: [g.tip[0] - ox, g.tip[1] - oy], after: p.fx ? (im) => p.fx(im, st, g) : 0, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const DUST = [WOOD[3], PAL.FOES_GARRISON.birch[3], PAL.FOES_GARRISON.birch[4]];
export const SMEAR = [PAL.ENV.moon[2], PAL.FOES_GARRISON.birch[5], WOOD[5]];
const TAIL0 = [[-78, -74, -70, -66], [-40, -34, -28, -24]];
const spring = (cl, loop, run = 0) => {
  const roots = cl.map(({ p }) => { const g = rig({ ...IDLE, ...p }); return { p: g.root, a: (g.tilt - 18) * 0.4 }; }), dur = cl.map((c) => c.dur);
  const a = whip(roots, dur, { rest: [-80, -80, -78, -76], k: 0.18, g: 0.12, c: 0.24, l: 8, loop, wind: (j, i) => 0.014 * Math.sin(j * 1.7 + i) - run }), b = whip(roots, dur, { rest: [-40, -36, -32, -28], k: 0.14, g: 0.18, c: 0.22, l: 8, loop, wind: (j, i) => 0.012 * Math.sin(j * 1.7 + i + 1) - run });
  return cl.map((c, j) => ({ ...c, p: { tails: [a[j], b[j]], ...c.p } }));
};
// the air behind the cudgel from a0 round to where it is now; the blow is laid along it from the third slice on
function swat(L, st, g, a0, w) {
  const c = add(g.SN, [1, 0]), v = sub(g.tip, c), r = len(v) - 1, a1 = angOf(c, g.tip), path = arc(c, r, a0, a1, 14), ox = st.frame.ox, oy = st.frame.oy;
  sweep(L, c, r + 1, a0, a1 + (a1 > a0 ? 4 : -4), w, SMEAR);
  for (let i = 2; i < path.length; i += 3) { const a = path[i], b = path[Math.min(path.length - 1, i + 3)]; st.hit([a[0] - ox, a[1] - oy], [b[0] - ox, b[1] - oy], 3); }
}
// a blow swung round flat at the height of a shin: the near half of a lying ring, widest in front where the cudgel is
const scythe = (im, st, x0, y0, rx, ry, w) => {
  const cx = st.frame.ox + x0, cy = st.frame.oy - y0;
  for (let y = Math.floor(cy - 2); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v), t = (u + 1) / 2; if (d > 1 || v < -0.16 * t || y >= st.frame.oy) continue; const h = w * (0.1 + t * 0.9), k = (1 - d) * Math.hypot(u * rx, v * ry) / (d || 1); if (k > h) continue;
    if (t < 0.5 && Math.floor(k) === 1 && Math.floor(x / 3) % 3 === 0) continue; im.px(x, y, k < 1 ? SMEAR[0] : k < h * 0.55 ? SMEAR[1] : SMEAR[2]); }
};
// his run: bent low, three keys on the ground and one in the air to a step (6.9 px a key: what the road goes back)
const PACE = [1.1, 0.1, -0.9, -1.9, -2.2, -1.2, 0.6, 1.7], UP = [0, 0, 0, 1, 7, 8.5, 6, 3], TURN = [-8, 0, 0, 30, 58, 50, 10, -14];
const W = (j, x, s = 6.9) => { const q = (j + 4) % 8; return { dur: 3, p: { fn: [1 + s * PACE[j], UP[j], TURN[j]], ff: [-1 + s * PACE[q], UP[q], TURN[q]], hand: 'open', bf: 1, ...x } }; };
const k = (dur, p) => ({ dur, p });
// off with it: up on his toes, the purse hugged to his ribs, and his face turned back over his shoulder at you
const FL = (j, x) => W(j, { mir: 1, hx: 0.4, hy: 2.4, hand: 'thumb', purse: 20 + 24 * Math.sin((j * Math.PI) / 2), ...x }, 7.4);
export const clips = {
  // up goes the piece off his thumb, turns over once, and comes down in the glove
  idle: { loop: 1, keys: spring([
    k(20, { coin: 1 }),
    k(14, { coin: 1, hip: [-1.6, 24.6], hy: -0.4, an: [2, 27] }),
    k(5, { hand: 'flick', coin: 6, edge: 1, af: [15, 32.4], hy: 0.4 }),
    k(6, { hand: 'flick', coin: 12, af: [15, 32.0], hip: [-1.6, 25.4], hy: 0.6, hx: 0.4 }),
    k(5, { hand: 'flick', coin: 11, edge: 1, af: [15, 31.6], hip: [-1.6, 25.4], hy: 0.4, hx: 0.4 }),
    k(5, { hand: 'thumb', coin: 5, af: [15, 30.8] }),
    k(7, { hand: 'thumb', coin: 1, af: [15, 29.8], hip: [-1.6, 24.6], an: [2, 26.8] }),
  ], true) },
  walk: { loop: 1, keys: spring([
    W(0, { hip: [0, 22.6], lean: 22, tw: -1.6, af: [12, 24], an: [2, 21], club: 40, sk: 0.4 }), W(1, { hip: [0, 21.8], lean: 24, tw: -1, af: [14, 25], an: [-1, 20], club: 20, sk: -0.6 }), W(2, { hip: [0, 23], lean: 22, tw: 0, af: [17, 27], an: [-5, 20], club: -6, sk: -1.4 }), W(3, { hip: [0, 24.6], lean: 20, tw: 1, af: [20, 30], an: [-9, 21], club: -30, sk: -2 }),
    W(4, { hip: [0, 22.6], lean: 22, tw: 1.6, af: [21, 30], an: [-10, 22], club: -40, sk: -1 }), W(5, { hip: [0, 21.8], lean: 24, tw: 1, af: [19, 28], an: [-7, 21], club: -20, sk: 0.4 }), W(6, { hip: [0, 23], lean: 22, tw: 0, af: [15, 26], an: [-2, 20], club: 6, sk: 1.4 }), W(7, { hip: [0, 24.6], lean: 20, tw: -1, af: [12, 25], an: [2, 21], club: 30, sk: 1.6 }),
  ], true, 0.02) },
  flee: { loop: 1, keys: spring([
    FL(0, { hip: [0, 23.6], lean: 12, tw: -1.4, af: [12, 27], an: [3, 24], club: 30, sk: 0.4 }), FL(1, { hip: [0, 22.8], lean: 14, tw: -1, af: [12, 26], an: [0, 23], club: 10, sk: -0.8 }), FL(2, { hip: [0, 24.2], lean: 12, tw: 0, af: [12, 27.4], an: [-5, 23], club: -16, sk: -1.6 }), FL(3, { hip: [0, 26], lean: 10, tw: 1, af: [12, 29.4], an: [-10, 25], club: -40, sk: -2.2 }),
    FL(4, { hip: [0, 23.6], lean: 12, tw: 1.4, af: [12, 27], an: [-11, 26], club: -52, sk: -1 }), FL(5, { hip: [0, 22.8], lean: 14, tw: 1, af: [12, 26], an: [-8, 24], club: -30, sk: 0.4 }), FL(6, { hip: [0, 24.2], lean: 12, tw: 0, af: [12, 27.4], an: [-2, 23], club: -4, sk: 1.4 }), FL(7, { hip: [0, 26], lean: 10, tw: -1, af: [12, 29.4], an: [2, 24], club: 20, sk: 1.8 }),
  ], true, 0.03) },
  // a clip round the ear on his way past, the open glove already at your purse
  attack: { hit: { 3: [6, -64, 24, 27] }, adv: [0, 0, 0, 6, 0, 0], keys: spring([
    k(4, { hip: [-2, 23.6], lean: 10, curl: 8, an: [-6, 32], bn: -1, club: 190, hand: 'open', af: [15, 31], tw: -0.8 }),
    k(8, { hip: [-5, 22], lean: 4, curl: 4, an: [-9, 45], bn: -1, club: 226, hand: 'open', af: [16, 34], tw: -1.6, fn: [7, 0, 0], ff: [-11, 0, 10], hy: -0.6, sk: -1 }),
    k(8, { hip: [-5.6, 21.6], lean: 2, curl: 4, an: [-10, 46], bn: -1, club: 234, hand: 'open', af: [17, 34.6], tw: -1.8, fn: [7.4, 2, -14], ff: [-11.4, 0, 12], hy: -0.6, sk: -1.4 }),
    k(3, { hip: [2, 23], lean: 14, curl: 9, an: [17, 31.4], bn: 1, club: 119, hand: 'open', af: [10, 22], tw: 1.8, fn: [10, 0, 0], ff: [-10, 2, 30], hy: 0.4, sk: 1.6, smear: (L, st, g) => swat(L, st, g, 194, 5) }),
    k(5, { hip: [3, 22], lean: 18, curl: 11, an: [13, 27], bn: 1, club: 58, hand: 'open', af: [6, 20], tw: 1.6, fn: [10, 0, 0], ff: [-10, 2, 30], sk: 1 }),
    k(4, { hip: [0, 23.4], lean: 11, curl: 9, an: [6, 26], club: 58, hand: 'open', af: [12, 27], tw: 0.4, fn: [8.6, 0, 0], ff: [-9, 0, 0] }),
  ]) },
  // new: the coin. He weighs it on his thumb with his arm run out at your face, sends it at your eyes, and while you blink
  // he comes in under it on his knees and cracks you across the shins
  strike: { hit: { 8: [6, -18, 26, 16] }, ev: { 5: 'coin', 6: 'dash' }, pt: { 5: [24, -46] }, adv: [0, 0, 0, 0, 0, 0, 14, 16, 6, 0, 0, 0], keys: spring([
    k(5, { hip: [-2, 25], lean: 2, curl: 6, hand: 'thumb', coin: 1, af: [15, 37], an: [-1, 27], club: 40 }),
    k(6, { hip: [-4, 24], lean: -4, curl: 3, hand: 'thumb', coin: 1, af: [17, 44], an: [-9, 26], club: -40, tw: -1, fn: [8, 0, 0], ff: [-10.6, 0, 0], head: 'up' }),
    k(9, { hip: [-5, 23.4], lean: -7, curl: 2, hand: 'thumb', coin: 1, af: [17, 46], an: [-11, 27], club: -62, tw: -1.4, fn: [8.6, 1, -12], ff: [-11, 0, 0], head: 'up' }),
    k(9, { hip: [-5.4, 23], lean: -8, curl: 2, hand: 'thumb', coin: 2, edge: 1, af: [17, 46.6], an: [-11.4, 27.4], club: -66, tw: -1.6, fn: [9, 2, -14], ff: [-11.4, 0, 0], head: 'up' }),
    k(7, { hip: [-5.8, 22.6], lean: -9, curl: 2, hand: 'thumb', coin: 1, af: [16, 46], an: [-12, 27.6], club: -70, tw: -1.8, fn: [9.4, 3, -16], ff: [-11.6, 0, 4], head: 'up' }),
    k(4, { hip: [-4, 23.4], lean: -2, curl: 4, hand: 'flick', af: [20, 45], an: [-11, 26], club: -70, tw: 0.4, fn: [10, 0, 0], ff: [-11, 0, 14] }),
    k(6, { hip: [0, 18.6], lean: 28, curl: 14, hand: 'open', af: [19, 24], an: [-12, 20], club: -78, tw: 1, fn: [11, 1, -10], ff: [-13, 4, 48], sk: -2, dust: [[-16, 4]] }),
    k(7, { hip: [0, 15], lean: 34, curl: 16, hand: 'open', af: [16, 18], an: [-14, 17], bn: -1, club: -86, tw: -0.6, fn: [12, 0, -10], ff: [-15, 0, 60], sk: -2.4, dust: [[-22, 3]] }),
    k(3, { hip: [2, 14], lean: 30, curl: 14, hand: 'open', af: [6, 14], an: [13, 13], bn: 1, club: 80, tw: 1.8, fn: [12, 0, 0], ff: [-15, 0, 62], sk: 1.8, dust: [[24, 3]], fx: (im, st) => scythe(im, st, 2, 11, 29, 10, 6) }),
    k(8, { hip: [2, 14.4], lean: 26, curl: 14, hand: 'open', af: [4, 15], an: [14, 17], bn: 1, club: 112, tw: 2, fn: [12, 0, 0], ff: [-15, 0, 62], sk: 1 }),
    k(6, { hip: [1, 19], lean: 18, curl: 11, hand: 'open', af: [10, 23], an: [9, 23], club: 84, tw: 0.8, fn: [10, 0, 0], ff: [-11, 0, 26] }),
    k(5, { hip: [-1, 23.6], lean: 9, curl: 9, hand: 'open', af: [14, 29], an: [3, 26.6], club: 66, fn: [8.4, 0, 0], ff: [-9.4, 0, 0] }),
  ]) },
  // new, his guard: down he goes under it, one hand clapped to his hood
  duck: { keys: spring([
    k(2, { hip: [-2, 19], lean: 24, curl: 14, hand: 'open', af: [13, 36], an: [-3, 22], club: 30, box: [-7, -38, 14, 38] }),
    k(13, { hip: [-9, 6.6], lean: 84, curl: 4, head: 'level', hx: -2.4, hy: 3, hand: 'open', af: [9, 20.4], bf: -1, an: [7, 2.6], bn: -1, club: 90, fn: [-22, 0, 80], ff: [-29, 0, 84], box: [-8, -28, 18, 28], sk: -1, dust: [[-14, 3], [14, 3]] }),
    k(5, { hip: [-6, 12.6], lean: 42, curl: 16, head: 'level', hand: 'open', af: [14, 22], an: [0, 11], club: 66, fn: [6, 0, 0], ff: [-14, 0, 40], box: [-8, -32, 18, 32] }),
    k(4, { hip: [-2, 20], lean: 16, curl: 11, hand: 'open', af: [14, 28], an: [0, 22], club: 56, fn: [8, 0, 0], ff: [-9, 0, 0], box: [-7, -40, 14, 40] }),
  ]) },
  hurt: { keys: spring([
    k(3, { hip: [-5, 24], lean: -18, curl: -8, head: 'shut', hand: 'open', af: [14, 42], an: [-4, 34], club: 140, fn: [8, 4, -20], ff: [-9, 0, 0], sk: 1.6 }),
    k(4, { hip: [-6, 21.6], lean: 8, curl: 16, head: 'shut', hand: 'open', af: [6, 25], an: [-4, 24], club: 30, fn: [5, 0, 0], ff: [-11, 0, 0], sk: -1 }),
    k(4, { hip: [-4, 22.6], lean: 12, curl: 13, head: 'down', hand: 'open', af: [8, 25], an: [-2, 24], club: 44, fn: [6, 0, 0], ff: [-10, 0, 0], sk: -0.4 }),
    k(4, { hip: [-2, 24.4], lean: 7, curl: 9, hand: 'thumb', af: [13, 29], an: [1, 26.6], club: 58, fn: [7.4, 0, 0], ff: [-9, 0, 0] }),
  ]) },
  jump: { keys: spring([
    k(5, { hip: [-1, 17.6], lean: 26, curl: 13, hand: 'open', af: [8, 16], an: [-8, 18], club: -20, head: 'down' }),
    k(8, { hip: [0, 27], lean: 10, curl: 4, hand: 'open', af: [15, 43], an: [-8, 32], club: 160, head: 'up', fn: [7, 12, 6], ff: [-9, 3, 50], sk: -1 }),
    k(8, { hip: [0, 26.6], lean: 2, curl: 8, hand: 'open', af: [16, 40], an: [-9, 36], club: 170, head: 'down', fn: [9, 6, -14], ff: [-3, 9, 14], sk: 1 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 15], lean: 28, curl: 14, hand: 'open', af: [14, 13], an: [-8, 15], club: 20, head: 'down', fn: [9, 0, 0], ff: [-10, 0, 14], sk: 1, dust: [[-13, 3], [15, 3]] }),
    k(6, { hip: [-0.8, 21], lean: 15, curl: 10, hand: 'open', af: [14, 24], an: [-1, 22], club: 44, fn: [8, 0, 0], ff: [-9, 0, 0] }),
  ]) },
  // his feet go from under him: up they go, down he comes flat on his back, and his heels last
  death: { ev: { 2: 'whoop', 4: 'thud', 6: 'heels' }, keys: spring([
    k(4, { hip: [-4, 24.6], lean: -18, curl: -8, head: 'shut', hand: 'open', af: [15, 43], an: [-3, 38], club: 150, fn: [9, 6, -26], ff: [-7, 0, 0], sk: 1.6 }),
    k(4, { hip: [-8, 25], lean: -44, curl: -8, head: 'up', hand: 'open', af: [8, 46], an: [-14, 44], loose: [-26, 60, 210], fn: [14, 20, -60], ff: [2, 8, -40], sk: 2 }),
    k(4, { hip: [-11, 22], lean: -74, curl: -6, head: 'up', hq: 3, hand: 'open', af: [-10, 42], an: [-26, 36], loose: [-40, 57, 262], fn: [8, 40, -96], ff: [5, 30, -84], sk: 2 }),
    k(4, { hip: [-13, 13], lean: -88, curl: -2, head: 'shut', hq: 3, hand: 'open', af: [-24, 26], an: [-34, 22], loose: [-52, 40, 308], fn: [0, 36, -100], ff: [-2, 32, -92], sk: 1.6 }),
    k(4, { hip: [-14, 6], lean: -92, curl: 2, head: 'shut', hq: 3, hand: 'open', af: [-34, 13], an: [-17, 6], loose: [-60, 14, 400], fn: [-2, 31, -108], ff: [-6, 30, -100], dust: [[-38, 4], [-12, 5]] }),
    k(4, { hip: [-14, 7.4], lean: -86, curl: 0, head: 'out', hq: 3, hand: 'open', af: [-36, 8], an: [-16, 4], loose: [-63, 9, 440], fn: [6, 18, -90], ff: [1, 20, -92] }),
    k(4, { hip: [-14, 5.4], lean: -89, curl: 0, head: 'out', hq: 3, hand: 'open', af: [-37, 5], an: [-15, 3], loose: [-64, 4, 455], fn: [12, 0.6, -84], ff: [8, 3, -80], dust: [[14, 3]] }),
    k(5, { hip: [-14, 5.4], lean: -88, curl: 0, head: 'out', hq: 3, hand: 'open', af: [-37, 4.6], an: [-14.6, 3], loose: [-65, 5, 446], fn: [12, 2.4, -88], ff: [9, 0.6, -80] }),
    k(32, { hip: [-14, 5], lean: -89, curl: 0, head: 'out', hq: 3, hand: 'open', af: [-37, 4.4], an: [-14.4, 2.8], loose: [-65, 3.4, 450], fn: [12.4, 0, -84], ff: [9, 0, -76] }),
  ]) },
};
export const gate = { walk: [0, 3], oldTell: 0, oldBlow: 1 };
// the silver piece, turning over: flat, three-quarters, on its edge, three-quarters
const piece = (L, c, a, i) => {
  const w = [3.4, 2.4, 0.8, 2.4][i], x0 = Math.floor(c[0]), y0 = Math.floor(c[1]);
  for (let y = -4; y <= 3; y++) for (let x = -4; x <= 3; x++) { const X = x + 0.5, Y = y + 0.5, d = Math.hypot(X / w, Y / 3.4); if (d > 1) continue; L.px(x0 + x, y0 + y, d > 0.72 && X + Y > 0 ? PEWTER[2] : X + Y < -1.4 ? STEEL[4] : i === 0 && Math.abs(X) < 1 && Math.abs(Y) < 1.6 ? PEWTER[3] : PEWTER[4]); }
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, clips), shots: { coin: missile(4, piece) } });
