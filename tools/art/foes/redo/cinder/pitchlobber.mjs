// The Pitch-thrower: it is his trade. A blue leather beak and round glasses against the smoke, a grey hood, a long black coat, ochre
// gauntlets to the elbow; on his back a copper still of pitch in iron hoops, bunged with wood and dripping, its hose hooked at his
// belt; clay pots on a strap across him, and round his off wrist the slow match, its end alight.
import { lay, bodyBox, onFloor, bodyOf, frameAt, shape, tube, legOf, armTo, finish, stamp, add, sub, dir, len, clamp, R, INK, PAL, SKIN, LEATHER, BOOT, GOLD, NIGHT, OCHRE, HOSE, at, down, mk, cloth, pair, parse, Img, leg, hands, headOn, rag, strand, FLAME, FIRE, tongue, firelight, puff, springs, stride, k, finishTable, bakeClips, missile, air, TONGUES } from './_cinder.mjs';
import { BEAK as HEAD } from './_faces.mjs';
export const K = { w: 7, h: 50 };
export const B = { TH: 14, SH: 13, UA: 10, FA: 9.8 };
const { ENV, FOES_GARRISON: FG, PHOBOS: PH } = PAL;
const CU = FG.copper, CLAY = [PH.ember[0], PH.ember[1], PH.ember[2], PH.ember[3], PH.boil[2], PH.boil[3]], IRON = PH.plate, COAT = [PH.black[0], PH.black[1], PH.black[2], PH.black[3], PH.black[4], PH.black[5]], PITCH = [PH.black[0], PH.black[1], PH.black[4], PH.plate[4]], TAR = PAL.ENV.bronze, ROPE = PH.rope, CAPE = PH.plate;
const MITT = OCHRE, PALM = BOOT, HAND = hands(PALM, 2, PALM, 2), FHAND = hands(PALM, 2, PALM, 2);
const TH = parse(`
  --..+...
  ---..++.
  .--..++.
  -.--..+.
  --...++.`);
const SM = parse(`
  -.-.+.
  --..+.
  .--...
  ..--+.
  -..-..`);
const SLV = parse(`
  -.-.+.
  --..+.
  .--..+
  -..-+.
  .--.+.`);
const LEG = {
  cloth: HOSE, ci: 1, thigh: [[0, 4, 4.4], [0.4, 4, 4.2], [0.78, 3.4, 3.4], [1, 3.4, 3.4]], tmap: TH, kcap: 2.8, foot: 'heel',
  boot: BOOT, bi: 3, top: 0.2, shaft: [[0, 3.5, 3.4], [0.4, 3.6, 3], [0.85, 2.9, 2.7], [1, 3, 2.9]], smap: SM, cuff: { h: 3, w: 0.6, w1: 1.2, i: 4 },
  over: (L, g, fm, far) => { const a = fm(-3, 0.6), b = fm(4.4, -0.4); L.line(Math.floor(a[0]), Math.floor(a[1]), Math.floor(b[0]), Math.floor(b[1]), BOOT[1]); if (!far) { const q = fm(1.4, 0.4); L.rect(R(q[0]), R(q[1]) - 1, 2, 2, GOLD[3]); } },
};
export const IDLE = { hip: [-1, 28.4], lean: 6, curl: 15, head: 'level', hx: 0, hy: 0, an: [13, 27.4], nh: 'palm', bn: 1, pot: 0, hold: 1, af: [21, 42], fh: 'grip', bf: 1, fn: [8, 0, 0], ff: [-8, 0, 0], tw: 0 };
export const TELL = { hip: [-4, 25.6], lean: 16, curl: 10, head: 'level', an: [-21, 33], nh: 'grip', bn: -1, pot: 66, hold: 0, long: 5, lit: 1, af: [21, 44], fh: 'thumb', bf: 1, fn: [11, 2, -18], ff: [-11, 0, 0], tw: -1.6 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-3.6 + p.tw, 14), SF = m(4 - p.tw, 12.6);
  return { m, hip, SN, SF, aN: armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn), aF: armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf), nk: m(1.6 + p.hx, 17 + p.hy), lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nape: m(-4, 16), waist: m(-4, 3), tank: m(-11.6, 7.6), tilt: m.tilt };
}
// a pot of pitch by its cord: the hand has the loop, the clay hangs from it the way it is swung (a: 0 plumb). lit: its rag burns
export function pot(L, q, a, lit, i = 0, cord = 1, long = 0) {
  const H = frameAt(q, a), F = frameAt(H(0, -long), a), px = (x, y, c, w = 1, h = 1) => { const e = F(x, y); L.rect(Math.floor(e[0]), Math.floor(e[1]), w, h, c); };
  if (cord) for (const s of [-1, 1]) { const u = H(s * 0.6, 0), v = F(s * 3, -5.4); L.line(Math.floor(u[0]), Math.floor(u[1]), Math.floor(v[0]), Math.floor(v[1]), ROPE[3]); }
  shape(L, F, [[-2, -4.6, 1], [2, -4.6, 1], [2.2, -6.2], [4.8, -8.4], [5.2, -11], [3.4, -13.8], [0, -14.6], [-3.4, -13.8], [-5.2, -11], [-4.8, -8.4], [-2.2, -6.2]], CLAY, 3, { planes: [[2, [[-7, -7], [-2, -8], [-1.6, -12], [3, -15], [-7, -16]]], [4, [[1, -7], [4.6, -9], [4.6, -11], [1.6, -11]]], ...(lit ? [[5, [[-2, -6.4], [2, -6.4], [4.4, -8.6], [0, -8.4], [-4.4, -8.6]], FIRE]] : [])], lines: [[1, [[-4.6, -9.6], [0, -9], [4.8, -9.6]]]], under: -1, back: -1 });
  shape(L, F, [[-2.6, -4, 1], [2.6, -4, 1], [2.6, -5.6, 1], [-2.6, -5.6, 1]], CLAY, 4, { sharp: 1, under: -1 });
  shape(L, F, [[-1.4, -2.6, 1], [1.2, -2.2, 1], [1.6, -4.2, 1], [-1.6, -4.2, 1]], lit ? FLAME : FG.linen, lit ? 2 : 2, { sharp: 1, top: 1, under: -1 });
  { const u = F(-3.2, -8), v = F(-3.6, -11.4); L.line(Math.floor(u[0]), Math.floor(u[1]), Math.floor(v[0]), Math.floor(v[1]), PITCH[1]); px(-3, -8.6, PITCH[3]); }   // the pitch that ran over
  if (lit) tongue(L, F(0, -3.4), i);
}
const SMALL = mk(`
  .ww..
  .cc..
  bccd.
  bcddd
  bccdd
  bbccd
  .bbb.`, { w: FG.linen[2], b: CLAY[1], c: CLAY[2], d: CLAY[4] }, [2, 1]);
const TAIL0 = [[-12, -8, -4, -2], [-4, -2, 0, 0]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, tl = p.tails || TAIL0, T = frameAt(g.tank, clamp(m.tilt * 0.75, -60, 90));
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3.3, 3.1], [0.5, 3.2, 3], [1, 2.7, 2.7]], COAT, 2, { cap0: 2, cap1: 2, map: SLV });
    tube(L, aF.el, aF.wr, [[0, 3.4, 3.4], [0.2, 3, 2.9], [0.7, 2.3, 2.3], [1, 2.2, 2.2]], MITT, 2, { cap0: 1, cap1: 0.5, mark: ({ s }) => (s < 0.14 ? -1 : s > 0.42 && s < 0.86 ? [ROPE, Math.floor(s * 12) % 2 ? 3 : 2] : 0) });   // the match, wound three times about his wrist
    stamp(L, FHAND[p.fh], aF.wr);
    const q = add(aF.wr, p.fh === 'thumb' ? [2, -4] : [3, -3]); L.line(R(q[0]) - 1, R(q[1]) + 1, R(q[0]) + 1, R(q[1]) - 3, ROPE[3]); if (!p.dead) { const X = R(q[0]) + 1, Y = R(q[1]), z = (f?.j || 0) % 2; L.rect(X, Y - 5, 2, 2, FLAME[3]); L.rect(X + z, Y - 7 + z, 1, 2 - z, FLAME[2]); L.rect(X + 1 - z, Y - 6, 1, 1, FLAME[2]); L.rect(X, Y - 3, 1, 1, FLAME[1]); }
  }, { sep: INK });
  // the coat's back skirts, then the still over them
  lay(st, (L) => { const [A, Bb] = pair(add(g.waist, [-2, -1]), add(g.waist, [6, 1]), tl[0], 4.6, 6); cloth(L, onFloor(st, A), onFloor(st, Bb), COAT, ['121', '1321', '13212', '132121'], { ends: [0.96, 1, 0.98, 1], hem: { M: COAT, t: '2343', w: 1.2 } }); }, { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => {   // the still: copper, one long light down its front, two iron hoops, a domed head with a bung in it, a weep of pitch
    shape(L, T, [[-5.4, -9, 1], [-6.4, -6], [-6.6, 6], [-5.8, 10.6], [-2.6, 13.4], [2.6, 13.4], [5.8, 10.6], [6.6, 6], [6.4, -6], [5.4, -9, 1]], CU, 2, { planes: [[1, [[-9, 15], [-3.6, 14], [-3.8, -10], [-9, -10]]], [3, [[0, 14], [4.6, 12], [4.8, -9], [0, -9]]], [4, [[1.4, 12.4], [3.4, 11.6], [3.6, -8], [1.4, -8]]]], lines: [[1, [[-6, 9.8], [0, 9.2], [6, 9.8]]]], under: -1 });
    for (const y of [5.6, -5]) shape(L, T, [[-7, y + 1.2, 1], [7, y + 1.2, 1], [7, y - 1.4, 1], [-7, y - 1.4, 1]], IRON, 2, { sharp: 1, planes: [[3, [[0.6, y + 2], [4.4, y + 2], [4.4, y - 2], [0.6, y - 2]]], [1, [[-9, y + 2], [-3.6, y + 2], [-3.6, y - 2], [-9, y - 2]]]], top: 1, under: -1 });
    shape(L, T, [[-2, 16.6, 1], [2, 16.6, 1], [1.6, 12.8, 1], [-1.6, 12.8, 1]], ENV.wood, 3, { sharp: 1, planes: [[4, [[0, 17], [2, 17], [2, 12], [0, 12]]]], top: 1, under: -1 });
    L.poly([T(-0.6, 13.2), T(-3.6, 12.6), T(-4, 4), T(-3.2, 0.6), T(-2.2, 4), T(-1.8, 10)], PITCH[1]); { const c = T(-2.8, 10.4); L.rect(R(c[0]), R(c[1]), 1, 4, PITCH[2]); }
    { const c = T(1.4, -9.6); L.rect(R(c[0]) - 1, R(c[1]) - 1, 3, 2, GOLD[3]); L.rect(R(c[0]) - 1, R(c[1]) + 1, 3, 1, GOLD[1]); }
  }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  lay(st, (L) => {   // the coat: black, one lit front, the skirt open over the thigh
    { const [A, Bb] = pair(m(-5, 3), m(5.4, 2.6), tl[1], 4, 9); cloth(L, onFloor(st, A), onFloor(st, Bb), COAT, ['23212', '132313', '1323123'], { ends: [1, 0.98, 1, 0.96, 0.98, 0.9], hem: { M: COAT, t: '3454', w: 1.2 } }); }
    shape(L, m, [[-4.8, 14.6], [-1, 17.4], [3.8, 16.6], [6.4, 13.2], [6.8, 8.6], [5.8, 4.4], [5.8, 1, 1], [-4.8, 1, 1], [-5.2, 7]], COAT, 2, { planes: [[1, [[-8, 16], [-2.4, 16], [-2, 8], [-2.4, 0], [-8, 0]]], [3, [[3, 17], [7, 13], [7, 8], [6, 2], [4, 2], [4.4, 9]]], [4, [[5.4, 13], [7, 11], [7, 7.6], [6, 8]]]], lines: [[0, [[3, 16], [3.8, 9], [3.2, 1]]]] });
    for (const y of [6.8, 4]) { const q = m(4.8, y); L.rect(R(q[0]), R(q[1]), 1, 2, GOLD[3]); }
    shape(L, m, [[-5.4, 3.6, 1], [6.4, 3.6, 1], [6.4, 1.2, 1], [-5.4, 1.2, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1, back: -1 });
    { const b = m(4, 2.6); L.rect(R(b[0]) - 1, R(b[1]) - 1, 3, 3, GOLD[2]); L.px(R(b[0]), R(b[1]), LEATHER[0]); }
  }, { sep: INK });
  lay(st, (L) => {   // the strap across him and the pots on it
    shape(L, m, [[-3.4, 16.6, 1], [-0.6, 17.4, 1], [6.6, 6.4, 1], [5.6, 4, 1]], LEATHER, 3, { sharp: 1, top: 1, under: -1 });
  }, { sep: INK });
  for (const [x, y] of [[4.6, 9]]) lay(st, (L) => stamp(L, SMALL, m(x, y)), { sep: INK });
  for (const x of [-3.8, 0.6]) lay(st, (L) => stamp(L, SMALL, m(x, 1.6)), { sep: INK });
  // the hood's cape over his shoulders, then the beak
  lay(st, (L) => shape(L, m, [[-6.4, 11.4], [-6.4, 14.4], [-4, 17.4], [1, 18.8], [5.6, 16.8], [7.4, 13.8], [6, 12], [3, 13], [0.4, 11.6], [-3, 10.6]], CAPE, 3, { planes: [[2, [[-8, 18], [-3.4, 18], [-3, 9], [-8, 9]]], [4, [[1.4, 19], [6, 17], [7.4, 14], [3.4, 14.6]]]], lines: [[1, [[-1.4, 17], [-1, 11.6]]], [2, [[2.6, 17.4], [3.4, 13.4]]]], under: -1 }), { sep: INK });
  lay(st, (L) => shape(L, m, [[-4, 16.6, 1], [-1.6, 18.2, 1], [1.8, 13], [1.6, 7.4, 1], [-0.6, 7.4, 1], [-0.4, 12.4]], LEATHER, 3, { planes: [[4, [[-2, 18.4], [0, 18], [1, 14.6], [-1, 14.6]]]], lines: [[1, [[-3, 16.6], [0.4, 12.4], [0.4, 7.6]]]], under: -1 }), { sep: INK });
  if (p.farOver) farArm();
  headOn(st, HEAD, p, g.nk);
  if (p.hose) lay(st, (L) => {   // the hose from the foot of the still, under his arm, to the brass nose in his hand
    const u = dir(p.hose), a = T(3, -8), b = m(1, 2.6), c = add(aN.wr, u, -3), e = add(aN.wr, u, 10); rag(L, [a, add(b, [0, 3]), c, add(aN.wr, u, 4)], [1.4, 1.4, 1.4, 1.2], PALM, '134'); tube(L, add(aN.wr, u, 3), e, [[0, 1.7, 1.7], [0.6, 1.5, 1.5], [0.7, 2.1, 2.1], [1, 1.5, 1.5]], GOLD, 2, { cap0: 0, cap1: 0 });
    if (p.spurt) for (const [d, y, n] of [[2.5, 0, 2], [7, 1, 3], [13, 3, 4]]) gob(L, add(add(e, u, d + p.spurt - 1), [0, y + (p.spurt - 1) * 0.5]), n);
  }, { sep: INK });
  lay(st, (L) => { if (p.pot !== undefined && p.pot !== null) pot(L, add(aN.wr, p.hold ? [4.6, -16.4 - (p.up || 0)] : [1.4, 1]), p.pot, p.lit, p.li ?? 1, !p.hold, p.long || 0); }, { sep: INK });
  lay(st, (L) => {
    tube(L, aN.sh, aN.el, [[0, 3.6, 3.5], [0.5, 3.5, 3.3], [1, 2.8, 2.8]], COAT, 3, { cap0: 2.4, cap1: 2.2, map: SLV });
    tube(L, aN.el, aN.wr, [[0, 3.9, 3.8], [0.2, 3.4, 3.2], [0.7, 2.5, 2.4], [1, 2.4, 2.3]], MITT, 3, { cap0: 1.2, cap1: 0.5, mark: ({ s, k }) => (s < 0.12 ? 1 : s < 0.22 ? -2 : s > 0.8 ? [LEATHER, 2] : Math.abs(k - 0.1) < 0.18 && s < 0.8 ? -1 : 0) });
    stamp(L, HAND[p.nh], aN.wr);
  }, { sep: INK });
  if (p.loose) lay(st, (L) => { const [x, y, a] = p.loose; pot(L, frameAt(P([x, -y]), a)(0, 9.6), a, 0, 0, 0); }, { sep: INK });
  if (p.pot !== undefined && p.pot !== null && p.lit) firelight(st, frameAt(aN.wr, p.pot)(0, -6 - (p.long || 0)), 30, 1.1);
  return finish(st, { foot: 60, bright: 99, body: p.box || bodyBox(K, st, g.nk, HEAD[p.head]), keep: (c) => FLAME.includes(c) || c === GOLD[3] || c === PITCH[3], tip: [aN.wr[0] - ox, aN.wr[1] - oy], after: p.dust || p.smear ? (im) => { const L = new Img(im.w, im.h); for (const [x, r] of p.dust || []) puff(L, P([x, 0]), r, [ENV.stone[4], ENV.stone[5], ENV.stone[6]]); if (p.smear) p.smear(L, st, g); im.blit(L, 0, 0, { under: true }); } : 0 });
}
// a gob of pitch n px across: near-black, and the match's light along the top of it
function gob(L, q, n) { const x = R(q[0]), y = R(q[1]) - (n >> 1); L.rect(x, y, n, n, TAR[1]); if (n > 2) L.rect(x, y + n - 1, n - 1, 1, TAR[0]); L.rect(x + (n > 3 ? 1 : 0), y, n > 3 ? n - 1 : n, 1, TAR[4]); }
export const POSES = { IDLE, TELL };
// ---- what he does
const spring = springs(rig, IDLE, [{ at: 'waist', rest: TAIL0[0], k: 0.17, g: 0.17, c: 0.26, l: 7, f: 0.5 }, { at: 'waist', rest: TAIL0[1], k: 0.17, g: 0.17, c: 0.26, l: 7, f: 0.4 }]);
const HURT = { hip: [-4, 27.6], lean: -14, curl: -6, head: 'shut', an: [7, 24], nh: 'grip', bn: 1, hold: 0, pot: 26, af: [9, 50], fh: 'open', fn: [9, 4, -20], ff: [-9, 0, 0], tw: -1.2 };
const CARRY = { nh: 'grip', hold: 0, bn: 1 };
const HOSE_ = { hold: 0, pot: null, nh: 'grip', hose: 72 };
const PRONE = { hq: 1, hx: -7, hy: 0.6, fn: [-33, 0.4, 92], ff: [-28, 0.4, 94], tails: [[-86, -90, -90, -90], [-88, -90, -90, -90]], dead: 1 };
const clips = {
  // he weighs the pot in his palm, tosses it a hand's breadth and catches it, the match held well away
  idle: { loop: 1, keys: spring([
    k(15, {}), k(7, { hip: [-1, 28], an: [12.8, 25.8] }), k(5, { hip: [-1, 28.6], an: [13, 28.6], up: 2 }), k(6, { hip: [-1, 28.7], an: [13, 28.2], up: 4 }), k(5, { hip: [-1, 28.5], an: [13, 27.4], up: 2 }), k(6, { hip: [-1, 28], an: [12.8, 25.6] }), k(12, { hip: [-1, 28.2], an: [12.9, 26.6], af: [21.4, 42.6] }),
  ], true) },
  // a heavy man's walk, heels first; the pot swings by its cord, a beat behind the hand
  walk: { loop: 1, speed: 0.6, keys: spring(stride(5, 3, 1.4, -1.2, 0.9, (j, a, b) => ({ ...CARRY, hip: [0, 27.8 + [0, -0.7, 0.4, 1][j % 4]], lean: 7 + a * 1.4, curl: 15, tw: -b * 1.1, an: [6 + b * 4, 25.4 + Math.abs(b)], pot: 6 + b * 12 + a * 8, af: [19 - b * 2, 41 + a] })), true) },
  // the lit pot swung far back at the end of a straight arm, the off hand taking the measure of you; and up and over it goes
  attack: { tell: [1, 'glint', 16], ev: { 4: 'pot' }, pt: { 4: [24, -43] }, keys: spring([
    k(6, { ...CARRY, hip: [-1, 27], lean: 10, curl: 14, head: 'down', an: [3, 24], pot: 20, lit: 1, af: [12, 29], tw: 0.4 }),
    k(17, { ...TELL }),
    k(4, { ...TELL, hip: [-5, 25], lean: 18, an: [-23, 35], pot: 78, af: [21, 46], fn: [12, 4, -24], li: 0 }),
    k(2, { ...CARRY, hip: [1, 26], lean: 12, curl: 10, an: [6, 21], bn: -1, pot: -28, long: 4, lit: 1, af: [15, 34], fn: [14, 1, -10], ff: [-10, 0, 14], tw: 1 }),
    k(3, { hip: [4, 28], lean: 4, curl: 5, head: 'up', an: [22, 38], nh: 'open', bn: 1, pot: null, hold: 0, af: [-8, 30], fh: 'grip', bf: -1, fn: [14, 0, 0], ff: [-8, 1, 30], tw: 2 }),
    k(8, { hip: [4, 28.4], lean: -4, curl: 4, head: 'up', an: [21, 41], nh: 'open', bn: 1, pot: null, hold: 0, af: [-8, 29], fh: 'grip', bf: -1, fn: [14, 0, 0], ff: [-8, 1, 34], tw: 2 }),
    k(8, { ...CARRY, hip: [1, 28], lean: 5, curl: 14, an: [4, 26], pot: null, af: [13, 36], fn: [11, 0, 0], ff: [-8, 0, 6], head: 'down' }),
  ]) },
  // the hose: he wets the floor under you with pitch, black and harmless; then the match goes back over his shoulder, and after it
  fire: { tell: [1, 'glint', 20], ev: { 2: 'spout', 6: 'match' }, pt: { 2: [25, -18], 6: [24, -44] }, keys: spring([
    k(7, { ...HOSE_, hip: [-2, 27], lean: 10, curl: 14, head: 'down', an: [4, 23], af: [14, 34], tw: 0.6 }),
    k(20, { ...HOSE_, hip: [-5, 23.6], lean: 6, curl: 12, an: [11, 21], af: [19, 54], fh: 'thumb', bf: -1, fn: [11, 0, 0], ff: [-13, 0, 10], tw: -0.6 }),
    k(6, { ...HOSE_, hip: [-6, 23.4], lean: 4, curl: 12, an: [9, 21], af: [18, 54], fh: 'thumb', bf: -1, fn: [11, 0, 0], ff: [-13, 0, 10], tw: -0.6, spurt: 1 }),
    k(6, { ...HOSE_, hip: [-5.4, 23.6], lean: 5, curl: 12, an: [10, 21.4], af: [18, 54], fh: 'thumb', bf: -1, fn: [11, 0, 0], ff: [-13, 0, 10], tw: -0.6, hose: 75, spurt: 2 }),
    k(6, { ...HOSE_, hip: [-6, 23.4], lean: 4, curl: 12, an: [9, 20.6], af: [18, 54], fh: 'thumb', bf: -1, fn: [11, 0, 0], ff: [-13, 0, 10], tw: -0.6, hose: 70, spurt: 3 }),
    k(22, { ...HOSE_, hip: [-4, 27.4], lean: -10, curl: 4, head: 'level', an: [2, 23], hose: 22, af: [-19, 50], fh: 'thumb', bf: -1, fn: [12, 2, -16], ff: [-9, 0, 0], tw: 2.4 }),
    k(3, { ...HOSE_, hip: [3, 27.6], lean: 12, curl: 10, an: [2, 23], hose: 14, af: [21, 45], fh: 'open', dead: 1, fn: [14, 0, 0], ff: [-9, 1, 26], tw: -1.6 }),
    k(9, { ...HOSE_, hip: [3, 27], lean: 16, curl: 12, an: [2, 22.6], hose: 12, af: [20, 36], fh: 'open', dead: 1, fn: [14, 0, 0], ff: [-9, 1, 28], tw: -1.6 }),
    k(8, { hip: [0, 28], lean: 8, curl: 15, ...CARRY, an: [6, 25], pot: 8, af: [17, 38], fn: [10, 0, 0] }),
  ]) },
  // his guard: the big gauntlets shut like a door before his breast
  bar: { keys: spring([
    k(4, { ...CARRY, hip: [-2, 27], lean: 8, curl: 16, an: [6, 25], pot: null, af: [14, 36] }),
    k(17, { ...CARRY, hip: [-4, 25], lean: 12, curl: 22, head: 'down', an: [16, 30], nh: 'grip', pot: null, af: [24, 36], fh: 'grip', bf: 1, fn: [10, 0, 0], ff: [-11, 0, 0], tw: 1.6 }),
    k(7, { ...CARRY, hip: [-2, 27.6], lean: 8, curl: 16, an: [7, 27], pot: 6, af: [18, 38] }),
  ]) },
  shove: { keys: spring([
    k(4, { ...CARRY, hip: [0, 26], lean: 14, curl: 16, an: [20, 38], pot: null, af: [23, 31], fn: [12, 0, 0], ff: [-10, 0, 16], tw: 2 }),
    k(7, { ...CARRY, hip: [-3, 27], lean: 2, curl: 12, an: [14, 33], pot: null, af: [20, 34], fn: [11, 1, -10], ff: [-9, 0, 0], tw: 1 }),
  ]) },
  hurt: { keys: spring([
    k(3, HURT),
    k(5, { ...CARRY, hip: [-6, 25.4], lean: 14, curl: 22, head: 'wince', an: [2, 21], pot: -22, af: [12, 32], fn: [6, 0, 0], ff: [-12, 0, 0], tw: 1 }),
    k(5, { ...CARRY, hip: [-3, 27], lean: 10, curl: 18, head: 'down', an: [6, 24], pot: 12, af: [18, 37], fn: [8, 0, 0], ff: [-10, 0, 4] }),
  ]) },
  jump: { keys: spring([
    k(6, { ...CARRY, hip: [-2, 20], lean: 26, curl: 20, head: 'down', an: [2, 18], pot: -30, af: [16, 24], fn: [9, 0, 0], ff: [-9, 0, 22] }),
    k(8, { ...CARRY, hip: [0, 31], lean: 10, curl: 10, head: 'up', an: [6, 32], pot: -14, af: [19, 50], fn: [10, 9, 6], ff: [-9, 3, 52] }),
    k(8, { ...CARRY, hip: [0, 30.6], lean: 4, curl: 14, head: 'down', an: [9, 34], pot: 24, af: [18, 48], fn: [10, 6, -12], ff: [-6, 8, 16] }),
  ]) },
  land: { keys: spring([
    k(4, { ...CARRY, hip: [-1, 18.6], lean: 28, curl: 22, head: 'down', an: [7, 20], pot: 10, af: [17, 18], fn: [11, 0, 0], ff: [-10, 0, 24], dust: [[-14, 4], [18, 4]] }),
    k(6, { ...CARRY, hip: [-1, 25], lean: 14, curl: 18, an: [6, 22.6], pot: -8, af: [18, 32], fn: [9, 0, 0], ff: [-9, 0, 6] }),
  ]) },
  // the pot drops from his hand; to his knees under the weight of the still, and it carries him down on his face and lies on top
  death: { ev: { 3: 'knees', 5: 'thud' }, keys: spring([
    k(4, { ...HURT, pot: null, nh: 'open', loose: [13, 20, 10] }),
    k(6, { hip: [-4, 26], lean: 0, curl: 12, head: 'up', an: [6, 35], nh: 'open', pot: null, hold: 0, loose: [17, 8, 40], af: [13, 46], fh: 'open', fn: [6, 0, 0], ff: [-10, 0, 10] }),
    k(6, { hip: [-5, 21], lean: 10, curl: 16, head: 'level', an: [7, 26], nh: 'open', pot: null, hold: 0, loose: [20, 6, 70], af: [15, 33], fh: 'open', fn: [2, 0, 30], ff: [-15, 0.4, 110] }),
    k(7, { hip: [-6, 17], lean: 20, curl: 22, head: 'down', an: [9, 17], nh: 'open', pot: null, hold: 0, loose: [23, 6, 86], af: [15, 18], fh: 'open', fn: [-20, 0.4, 152], ff: [-16, 0.4, 150], dust: [[-10, 4], [6, 3]], dead: 1 }),
    k(4, { hip: [-6, 12], lean: 54, curl: 16, head: 'down', an: [18, 7], nh: 'open', pot: null, hold: 0, loose: [27, 5, 90], af: [24, 9], fh: 'open', fn: [-22, 0.4, 130], ff: [-18, 0.4, 130], dead: 1 }),
    k(5, { hip: [-6, 7], lean: 84, curl: 4, head: 'shut', ...PRONE, an: [20, 5], nh: 'open', pot: null, hold: 0, loose: [31, 5, 90], af: [30, 5], fh: 'open', dust: [[-24, 4], [0, 4], [28, 4]] }),
    k(6, { hip: [-6, 6], lean: 88, curl: 2, head: 'out', ...PRONE, an: [19, 4], nh: 'open', pot: null, hold: 0, loose: [33, 5, 92], af: [29, 4], fh: 'open' }),
    k(26, { hip: [-6, 5.8], lean: 89, curl: 0, head: 'out', ...PRONE, an: [19, 4], nh: 'open', pot: null, hold: 0, loose: [33, 5, 92], af: [29, 4], fh: 'open' }),
  ]) },
};
// ---- what he lets go. The lit pot as it turns over in the air, its rag's flame always upward; the pitch on the floor, spreading; the
// same pitch burning; a gout of it, and the match
const sq = (w, h, ox, oy, draw) => { const o = new Img(w, h); draw(o, (x, y) => [ox + x, oy - y]); return { img: o, ox, oy }; };
const lit = Array.from({ length: 8 }, (_, i) => sq(34, 38, 17, 21, (o, q) => { const a = i * 45, c = q(0, 0), F = frameAt(frameAt(c, a)(0, 9.6), a), L = new Img(34, 38); pot(L, frameAt(c, a)(0, 9.6), a, 0, 0, 0); const mouth = F(0, -3.2); tongue(o, [mouth[0], mouth[1] + 2], i % 2); const B = Img.from(L); for (let y = 0; y < 38; y++) for (let x = 0; x < 34; x++) if (!L.a(x, y) && (L.a(x + 1, y) || L.a(x - 1, y) || L.a(x, y + 1) || L.a(x, y - 1))) o.px(x, y, INK); o.blit(B, 0, 0); }));
// near-black, three px of it above the floor's edge and two over it, and the match's orange along its rim in broken runs
const RIM = { 6: [[-3, -3, 5], [1, -4, 6]], 12: [[-2, -11, 6], [-3, -2, 5], [-2, 6, 5], [1, -7, 5], [1, 2, 6]], 18: [[-2, -16, 7], [-3, -6, 5], [-3, 3, 6], [-2, 11, 5], [1, -12, 6], [1, -3, 8], [1, 8, 5]] };
const pool = (o, q, w) => { const c = q(0, 0), X = R(c[0]), Y = R(c[1]); [0.62, 0.9, 1, 0.94, 0.7].forEach((k, j) => o.rect(X - Math.round(w * k), Y - 3 + j, Math.round(w * k) * 2 + 1, 1, TAR[j === 1 || j === 2 ? 1 : 0])); for (const [y, x, n] of RIM[w]) o.rect(X + x, Y + y, n, 1, FLAME[2]); };
const wet = [6, 12, 18].map((w) => sq(44, 10, 22, 6, (o, q) => pool(o, q, w)));
const FIRES = [[[-14, 3], [-7, 1], [1, 2], [8, 0], [14, 3]], [[-13, 2], [-6, 0], [2, 3], [9, 1], [15, 3]], [[-14, 3], [-8, 2], [0, 0], [7, 3], [13, 2]], [[-15, 3], [-6, 3], [1, 1], [8, 2], [14, 3]]];
const burn = FIRES.map((T, i) => sq(44, 24, 22, 20, (o, q) => { pool(o, q, 18); const c = q(0, 0), y = R(c[1]); T.forEach(([x, k0]) => tongue(o, [c[0] + x, y - 2], k0, i % 2)); o.rect(c[0] - 16, y - 3, 33, 1, FLAME[2]); o.rect(c[0] - 12 + i, y - 3, 8, 1, FLAME[3]); o.rect(c[0] + 3 - i, y - 3, 9, 1, FLAME[3]); o.rect(c[0] - 17, y - 2, 35, 1, FLAME[1]); }));
const gout = [2, 3, 4].map((n) => sq(8, 8, 4, 4, (o) => gob(o, [2, 4], n)));
const match = [0, 1].map((z) => sq(8, 10, 4, 6, (o) => { o.rect(3, 4, 2, 2, FLAME[4]); o.rect(3, 2 + z, 2, 2, FLAME[3]); o.rect(2 + z, 1 + z, 1, 2, FLAME[2]); o.rect(3, 6, 1, 2, ROPE[3]); }));
export const bakeKind = () => ({ clips: bakeClips(K, paint, finishTable(clips, rig, IDLE, (g, p, n) => (n === 'attack' ? frameAt(g.aN.wr, p.pot)(0, -9) : [g.aF.wr[0] + 3, g.aF.wr[1] - 8]))), shots: { lit, wet, burn, gout, match } });
