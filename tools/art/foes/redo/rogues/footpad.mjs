// The Gallows Footpad: the broad one of the four, and the slow one. The man of the old atlas: green cloth wound round his
// head and over his mouth, a leather piece on the shoulder that carries the club, a white shirt sleeve, a brown jerkin
// with a strap across it, green breeches, tall boots, and what is left of a blue and teal cloak behind him. The club lies
// on his shoulder and he pats it there while he decides.
import { eyes } from '../_visage.mjs';
import { lay, bodyBox, puff, onFloor, quarter, bakeClips, sweep, strip, bodyOf, frameAt, shape, tube, rag, leg, legOf, armTo, walkKey, finish, stamp, mk, key, grid, add, sub, dir, len, lerp, clamp, R, INK, PAL, SKIN, GREEN, LEATHER, BOOT, JERKIN, WOOD, LINEN, BRASS, SATCHEL, PEWTER, BLUE, TEAL, GLOVE, SLATE, BIRCH, GOLD, down } from './_men.mjs';
import { FOOTPAD as HEAD } from './_heads.mjs';
import { whip, strand } from '../servants/_springs.mjs';
import { arc, angOf } from '../_kit.mjs';
export const K = { w: 8, h: 58 };
export const B = { TH: 15.4, SH: 13.6, UA: 10.6, FA: 10 };
const G = [...GREEN, PAL.FOES_BEASTS.leaf[6]];
const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);

// ---- hands: fists closed on a haft, four fingers told apart, in half gloves (the leather over the knuckles' back)
const HP = { k: INK, 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], a: GLOVE[1], b: GLOVE[2], c: GLOVE[3], d: GLOVE[4], e: GLOVE[5] };
const HF = { ...HP, a: SLATE[0], b: SLATE[1], c: SLATE[2], d: SLATE[3], e: SLATE[4], 1: SLATE[0], 2: SLATE[1], 3: SLATE[2], 4: SLATE[3], 5: SLATE[4] }, TL = PAL.FOES_GARRISON.teal;   // the far glove whole; the cloak's own blue-to-teal
const HAND = {
  grip: mk(`
    .bcd44.
    bccd354
    bcc2121
    acc3454
    abb1212
    .ab2343
    ...121.`, HP, [2, 3]),
  open: mk(`
    ...4..4
    .b34.34
    bccd34.
    bccd444
    abcc3..
    .abb344`, HP, [2, 3]),
  fist: mk(`
    .bcdd..
    bccded.
    bcccdd4
    abcc434
    .a13232
    ..23121
    ...12..`, HF, [2, 2]),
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
export const LEG = {
  cloth: GREEN.slice(0, 5), ci: 2, thigh: [[0, 4.6, 4.8], [0.35, 4.7, 4.4], [0.72, 3.8, 3.6], [0.9, 4.2, 4], [1, 4, 3.8]], tmap: TH, kcap: 3.4,
  boot: BOOT, bi: 2, top: 0.2, shaft: [[0, 3.6, 3.4], [0.4, 3.9, 3], [0.85, 2.9, 2.6], [1, 3, 2.7]], smap: SM, cuff: 3, cuffW: 0.7,
};
const SLEEVE = parse(`
  ..-...
  .--.+.
  ..--..
  -...+.
  --..-.
  ..--..`);

export const IDLE = { hip: [-1, 31], lean: 0, curl: 0, head: 'level', hx: 0, hy: 0, gr: [-1.6, 5.6], club: 199, af: [14, 29.6], fn: [7.5, 0, 0], ff: [-8, 0, 0], tw: 0, slide: 0 };
export const LEN = 32;   // the club, from the hand to its end

// the bones of a pose in his own space (no picture), for the springs and the blow's path
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-4.6 + p.tw, 14.4), SF = m(5.4 - p.tw, 14), wn = p.gw ? P([p.gw[0], -p.gw[1]]) : m(...p.gr);
  const aN = armTo(SN, wn, B, p.bn ?? 1), aF = p.ag ? armTo(SF, add(aN.wr, dir(p.club), p.ag), B, p.bf ?? 1) : armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1);
  return { m, hip, SN, SF, aN, aF, lN: legOf(P, hip, 1.4, p.fn, B), lF: legOf(P, hip, -1.4, p.ff, B), tip: p.loose ? add(P([p.loose[0], -p.loose[1]]), dir(p.loose[2]), LEN / 2) : add(aN.wr, dir(p.club), LEN - (p.slide || 0)), butt: add(aN.wr, dir(p.club), -5 - (p.slide || 0)), root: m(-6.5, 13), tilt: m.tilt };
}
// the club: blackthorn, thick as a calf at the end, the bark rubbed off where it has been used; bound where it is held
function club(L, w, a, slide = 0) {
  const u = dir(a), q = (s) => add(w, u, s - slide);
  tube(L, q(-5), q(LEN), [[0, 2.1, 2.1], [0.05, 1.7, 1.7], [0.24, 1.6, 1.6], [0.45, 2.2, 2.1], [0.62, 2.7, 2.6], [0.78, 3.5, 3.3], [0.92, 3.9, 3.7], [1, 3.1, 3.1]], WOOD, 3, { cap0: 1, cap1: 1.6, th: [0.4, 0.74, 0.9],
    mark: ({ p, t, k, v }) => {
      if (p < 10.5) return [LEATHER, 2, (Math.floor(p + t * 0.6) % 3 === 0 ? -2 : k > 0.1 ? 1 : 0)];
      const n = (s, y, r) => Math.hypot((p - s) / 1.5, t - y) < r;   // knots where the thorns were cut
      if (n(20, -0.6, 1.2) || n(27.5, 1.8, 1.3) || n(31, -2.2, 1.2)) return [WOOD, 2, 0]; if (n(20, -0.6, 2) || n(27.5, 1.8, 2.1) || n(31, -2.2, 2)) return 1;
      if (p > 13 && Math.abs(t - (p > 24 ? 0.4 : -0.2)) < 0.5 && Math.floor(p / 5) % 2) return -1;
    } });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, oy = st.frame.oy;
  // what is left of the cloak: a blue one over a teal one, torn to tails
  const tails = p.tails || TAIL0, rt = (x, y) => m(x, y);
  lay(st, (L) => {
    const T = (r, k, da, n, ws, fo, ends = [1], shade) => rag(L, onFloor(st, strand(rt(...r), tails[k].map((a, i) => a + da * (i > 0 ? 1 : 0.4)), n)), ws, TL, fo, ends, { shade }), lit = (a, b) => (s, k) => (k > 0.86 && s > a && s < b ? 1 : 0);   // (its lightest tone only ever a line along one edge)
    T([-3.6, 9], 1, 12, 4.6, [2.6, 2.6, 2.2, 1.6, 0.6], '112', [0.8, 1]); T([-5, 12], 0, 16, 5, [2.4, 2.8, 2.4, 1.6, 0.6], '1121', [0.84, 1, 0.7]);
    T([-5.4, 11], 1, -4, 6.7, [2.2, 2.6, 2.3, 1.5, 0.5], '1233', [0.88, 0.94, 1], lit(0.12, 0.7)); T([-5.4, 12.6], 1, -13, 5.9, [2, 2.4, 2, 1.4, 0.5], '1233', [0.8, 1, 0.9], lit(0.3, 0.68)); T([-5.6, 13.6], 0, -8, 6.5, [2.6, 3.2, 2.7, 1.7, 0.5], '32112', [1, 0.94, 0.8]);
  });
  const lc = p.loose && (() => lay(st, (L) => { const q = P([p.loose[0], -p.loose[1]]); club(L, add(q, dir(p.loose[2]), -13), p.loose[2]); }, { sep: INK }));
  if (lc && !p.near) lc();
  const farArm = () => lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 4.2, 4], [0.5, 4, 3.6], [1, 3.2, 3.2]], G, 2, { cap0: 2, cap1: 2, map: SLEEVE }); tube(L, aF.el, aF.wr, [[0, 3.4, 3.2], [0.6, 3, 2.8], [1, 2.6, 2.6]], G, 2, { cap0: 2, mark: ({ s }) => (s > 0.74 ? [SLATE, 2] : s > 0.5 ? [PEWTER, 3, s < 0.6 ? 1 : s > 0.68 ? -1 : undefined] : -1) });
    if (!p.ag) stamp(L, HAND.fist, aF.wr); else stamp(L, HAND.grip, aF.wr);
  }, { sep: INK });
  if (!p.ag) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the jerkin: one brown mass, lit down the breast
  lay(st, (L) => {
    shape(L, m, [[-6, 4], [8.4, 4, 1], [9.2, 1.6], [8.8, -1, 1], [5.4, -0.4, 1], [4.4, -2.4, 1], [-1, -2.8], [-7, -1.2, 1], [-7, 1.4]], JERKIN, 3, { planes: [[1, [[-9, 4], [-3.4, 4], [-3.6, -6], [-9, -6]]], [4, [[6, 4], [9, 4], [9.4, -3], [6.4, -2]]]], lines: [[1, [[5, 3], [4.8, -2.6]]], [2, [[0, 3], [-0.6, -2.6]]]], under: -2 });
    shape(L, m, [[-6, 16.4], [-1, 18.4], [5, 17.6], [8.6, 14], [9.6, 10], [8.8, 6.4], [8.2, 4, 1], [-5.8, 4, 1], [-6.6, 7], [-8, 11], [-7.8, 14.4]], JERKIN, 3, { planes: [[1, [[-10, 17], [-4.4, 17], [-3.6, 10], [-4, 3], [-10, 3]]], [2, [[-4.6, 9], [1.6, 8.4], [2.4, 3], [-4.6, 3]]], [4, [[4.8, 17.4], [8, 14.4], [9.2, 10.4], [8.2, 7.6], [6, 8], [6, 11], [4.4, 13.4]]]], lines: [[1, [[1, 8.2], [4, 6.8], [8.6, 7.2]]]] });
    // open at the breast over his shirt, and the shirt laced
    shape(L, m, [[1.4, 15.6, 1], [8.4, 14.6, 1], [9, 6, 1], [2.6, 6, 1]], PEWTER, 3, { sharp: 1, planes: [[4, [[2.6, 17], [4.6, 17], [5, 5], [3.4, 5]]]], top: 0, under: -1, back: 0 }); for (const y of [12, 9.4, 7]) { const a = m(1.8, y + 0.8), b = m(9, y - 0.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), LEATHER[1]); }
    // the strap across his breast: a gold bar and a gold buckle at the head of it, and holes punched down it
    shape(L, m, [[3.4, 17.6, 1], [7.4, 17.4, 1], [7.4, 5, 1], [4.4, 5, 1]], JERKIN, 3, { sharp: 1, planes: [[4, [[6, 18], [8, 18], [8, 4], [6.2, 4]]]], top: 1, under: -1, back: -1 });
    const q = m(5.6, 11.8), qx = R(q[0]) - 2, qy = R(q[1]) - 2; L.rect(qx - 1, qy - 1, 6, 1, GOLD[3]); L.rect(qx, qy, 4, 4, GOLD[2]); L.rect(qx + 1, qy, 3, 3, GOLD[3]); L.rect(qx + 1, qy, 2, 2, GOLD[5]); const pq = m(6, 8.6); L.rect(R(pq[0]), R(pq[1]), 1, 2, LEATHER[0]);
    // the belt, gold along its edge, a pale buckle under it
    shape(L, m, [[-6.6, 6.2, 1], [8.6, 6.2, 1], [8.7, 2.8, 1], [-6.6, 2.8, 1]], LEATHER, 1, { sharp: 1, top: 1, under: -1, back: 0 });
    shape(L, m, [[-6.6, 6.4, 1], [8.8, 6.4, 1], [8.8, 5, 1], [-6.6, 5, 1]], PAL.FOES_GARRISON.mustard, 3, { sharp: 1, planes: [[2, [[-8, 8], [0, 8], [0, 4], [-8, 4]]]], top: 0, under: 0, back: 0 });
    const bk = m(5.8, 3.6), bx = R(bk[0]) - 2, by = R(bk[1]) - 1; L.rect(bx, by, 5, 3, PEWTER[3]); L.rect(bx, by, 5, 1, PEWTER[4]); L.rect(bx + 1, by + 1, 2, 1, LEATHER[0]);
    shape(L, m, [[-6.4, 4.2], [-1, 4.4], [0.2, 1.6], [-0.6, -2.4], [-3.6, -3.6], [-6.6, -2.4], [-7.4, 1.2]], SATCHEL, 3, { planes: [[2, [[-9, 0.8], [-3.6, -0.6], [1.6, 0.8], [1, -7], [-9, -7]]]], lines: [[1, [[-7.4, 1], [-3.6, -0.4], [0.4, 1]]]], under: -1 }); const b = m(-3.4, 0.2); L.rect(R(b[0]), R(b[1]), 2, 1, PEWTER[3]);   // his pouch
  }, { sep: INK });
  // the end of the head-cloth round his neck and down his back
  lay(st, (L) => shape(L, m, [[-10, 13], [-9, 17], [-5, 19.6], [2, 20.4], [8, 19.4], [9.2, 16.6], [6, 14.8], [1, 15.4], [-3, 13.4], [-7, 11.4]], G, 3, { planes: [[2, [[-11, 18], [-6, 18], [-5, 12], [-11, 12]]], [4, [[2, 21.6], [8.6, 20.6], [8, 18.6], [2.4, 19.6]]]], lines: [[1, [[-6, 18.4], [0, 18], [5, 17.6], [9, 18.4]]]], under: -1 }), { sep: INK });
  const nk = m(3.4 + p.hx, 17.2 + p.hy);
  if (p.ag) farArm();
  lay(st, (L) => stamp(L, p.hq ? quarter(HEAD[p.head], p.hq) : HEAD[p.head], nk), { sep: INK });
  const clb = () => { if (!p.loose) lay(st, (L) => club(L, aN.wr, p.club, p.slide), { sep: INK }); };
  if (!p.over) clb();
  // the arm that has it: a shirt sleeve full at the elbow, a bracer laced to the wrist, and the leather on the shoulder
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 3.4, 3.2], [0.3, 3.2, 3], [0.42, 2.8, 2.8], [1, 2.4, 2.4]], LINEN, 2, { cap0: 3, th: [0.46, 0.84, 1.1], mark: ({ s }) => (s > 0.4 ? [LEATHER, 3, s < 0.52 ? 1 : Math.abs(s - 0.76) < 0.06 ? -1 : undefined] : undefined) });
    tube(L, aN.sh, aN.el, [[0, 3.6, 3.6], [0.5, 3.8, 3.4], [0.85, 3.8, 3.6], [1, 3, 3]], LINEN, 2, { th: [0.46, 0.84, 1.1], cap0: 2, cap1: 2.6, map: SLEEVE });
    const ang = (Math.atan2(aN.el[0] - aN.sh[0], aN.el[1] - aN.sh[1]) * 180) / Math.PI, F = frameAt(aN.sh, clamp(m.tilt * 0.4 - (ang + 14) * 0.55, -120, 60));
    shape(L, F, [[-9.4, -3], [-8.8, 1], [-6.4, 4.4], [-3, 6.2], [1, 6], [2, 2], [-4, -2], [-7, -5]], G, 3, { planes: [[2, [[-10, 1], [-6, 1], [-5, -6], [-10, -6]]], [4, [[-6.4, 5], [-2, 6.6], [2, 6], [0, 4], [-4, 4]]]] });   // his hood's cape, under the leather
    shape(L, F, [[-6.8, -1], [-5.8, 2.6], [-2.6, 4.8], [1.2, 4.6], [3.8, 2.2], [4.4, -1], [2.8, -3.8], [-1.4, -4.6], [-5.2, -3.8]], BIRCH, 2, { planes: [[1, [[-8, 1.4], [-4.6, 1], [-3, -5.6], [-8, -5.6]]], [3, [[-3.6, 5.4], [1.6, 5], [4.6, 2.4], [4.6, -0.4], [1.6, 0.6], [-1, 2]]]], lines: [[4, [[-1.4, 3.6], [1.6, 3.2]]], [3, [[-4.6, -3], [-1.2, -3.6], [2.4, -2.8]]], [0, [[-5.4, -2], [-1.4, -2.6], [2.6, -1.8], [3.6, -0.6]]]], under: -1 });
    const s1 = F(2.4, -1); L.rect(R(s1[0]), R(s1[1]), 1, 2, GOLD[4]); 
  }, { sep: INK });
  if (p.over) clb();
  lay(st, (L) => stamp(L, HAND[p.nh || 'grip'], aN.wr), { sep: INK });
  if (lc && p.near) lc();
  const T = [g.tip[0] - st.frame.ox, g.tip[1] - oy];
  return finish(st, { body: p.box || bodyBox(K, st, nk, HEAD[p.head]), keep: (c) => eyes(c) || c === PAL.HERO.steel[4] || SMEAR.includes(c), hold: (c) => WOOD.includes(c) || BLUE.includes(c) || TEAL.includes(c) || TL.includes(c), tip: T, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [st.frame.ox + x, st.frame.oy], r, DUST); } : 0 });
}
export const DUST = [WOOD[3], PAL.FOES_GARRISON.birch[3], PAL.FOES_GARRISON.birch[4]];
export const SMEAR = [PAL.ENV.moon[2], PAL.FOES_GARRISON.birch[5], WOOD[5]];
const TAIL0 = [[-62, -56, -50, -42], [-42, -40, -34, -26]];

// the air the club has just come through: a crescent in the wood's own lights, from where it was to its end
function chop(L, st, g, a0, w) {
  const c = add(g.SN, [1, 0]), r = len(sub(g.tip, c)) - 1.5, path = arc(c, r - 3, a0, angOf(c, g.tip) + 5, 14);
  sweep(L, c, r + 1.5, a0, angOf(c, g.tip) + 3, w, SMEAR);
  const ox = st.frame.ox, oy = st.frame.oy; for (let i = 2; i < path.length; i += 3) { const a = path[i], b = path[Math.min(path.length - 1, i + 3)]; st.hit([a[0] - ox, a[1] - oy], [b[0] - ox, b[1] - oy], 3); }
}
// ---- the clips. a pose table, then the tails run tick by tick behind it
const spring = (cl, loop) => {
  const roots = cl.map(({ p }) => { const g = rig({ ...IDLE, ...p }); return { p: g.root, a: g.tilt * 0.5 }; }), dur = cl.map((c) => c.dur);
  const a = whip(roots, dur, { rest: [-56, -60, -58, -52], k: 0.16, g: 0.16, c: 0.24, l: 9, loop, wind: (j, i) => 0.012 * Math.sin(j * 1.6 + i) }), b = whip(roots, dur, { rest: [-40, -42, -38, -30], k: 0.14, g: 0.18, c: 0.22, l: 8, loop, wind: (j, i) => 0.012 * Math.sin(j * 1.6 + i + 1) });
  return cl.map((c, j) => ({ ...c, p: { tails: [a[j], b[j]], ...c.p } }));
};
const W = (j, x) => ({ dur: 9, p: { ...walkKey(j, 3.38, 1.6, -0.6), ...x } });
const k = (dur, p) => ({ dur, p });
// the butt of the club driven straight: one slim wedge of air lying along the top of the haft, and the blow along it
const jab = (L, st, g, n) => { const a = angOf(g.aN.wr, g.butt), u = dir(a), w = [u[1], -u[0]], q = g.butt, m = Math.sign(-w[1]), z = (s, t) => add(add(q, u, s), w, t * m); L.poly([z(2, 1.2), z(1, 4.2), z(-n, 2.2), z(-n, 1.2)], (x, y) => ((x + 0.5 - q[0]) * w[0] + (y + 0.5 - q[1]) * w[1]) * m > 3.2 + ((x + 0.5 - q[0]) * u[0] + (y + 0.5 - q[1]) * u[1]) * (2 / n) - 0.3 ? SMEAR[0] : SMEAR[1]); const X = q[0] - st.frame.ox, Y = q[1] - st.frame.oy; st.hit([X - n * 0.7, Y], [X - 3, Y], 4); };
const BK = { ag: 6, bf: 1, bn: 1 }, UP = { ag: 6, bf: -1, bn: -1 };
export const clips = {
  // he breathes, shifts his weight, lifts the club off his shoulder and lets it fall there again: pat, pat
  idle: { loop: 1, keys: spring([
    k(18, {}), k(14, { hip: [-1, 30.4], curl: 1, hy: 0.6, gr: [-1.6, 6.0] }), k(16, { hip: [-1.4, 30.2], curl: 2, hy: 1, gr: [-1.6, 6.2], af: [13.6, 29.4] }), k(8, { hip: [-1.4, 30.4], curl: 1, gr: [-0.6, 6.6], club: 187, af: [13.8, 29.6] }),
    k(5, { hip: [-1, 30.4], club: 199, gr: [-1.6, 5.4] }), k(8, { gr: [-0.6, 6.6], club: 188 }), k(5, { hip: [-1, 30.4], club: 199, gr: [-1.6, 5.4], hy: -0.4 }),
  ], true) },
  walk: { loop: 1, adv: Array(8).fill(3.38), speed: 0.3756, keys: spring([
    W(0, { hip: [0, 29.4], lean: 5, tw: -1, af: [6, 30.0], club: 199 }), W(1, { hip: [0, 27.8], lean: 6, tw: -0.6, af: [8, 29.0], club: 201, hy: -0.6 }), W(2, { hip: [0, 30.0], lean: 5, tw: 0, af: [11, 28.4], club: 197 }), W(3, { hip: [0, 30.6], lean: 4, tw: 0.8, af: [15, 29.0], club: 195, hy: 0.4 }),
    W(4, { hip: [0, 29.4], lean: 5, tw: 1.2, af: [17, 30.4], club: 198 }), W(5, { hip: [0, 27.8], lean: 6, tw: 0.8, af: [15, 29.4], club: 201, hy: -0.6 }), W(6, { hip: [0, 30.0], lean: 5, tw: 0, af: [11, 28.4], club: 197 }), W(7, { hip: [0, 30.6], lean: 4, tw: -0.6, af: [8, 29.0], club: 195, hy: 0.4 }),
  ], true) },
  // giving ground, the club off his shoulder and his free hand out to you: easy, now
  back: { loop: 1, keys: spring([4, 3, 2, 1, 0, 7, 6, 5].map((j, i) => ({ dur: 5, p: { ...walkKey(j, 3.38, 1.6, -0.6), hip: [-1, 28.6 + [0, 0.8, 0.4, -0.6][i % 4]], lean: -3, curl: 3, gr: [-0.6, 7.4 + 0.5 * Math.sin(i * 0.8)], club: 208, af: [16, 37 - Math.sin(i * 0.8)] } })), true) },
  // the club goes up in both fists behind his head, all of his weight over the far leg, and hangs there; then he steps in
  // under it and drops his chest after it, into the road
  attack: { ev: { 6: 'thud' }, hit: { 5: [8, -78, 38, 45], 6: [15, -42, 34, 30] }, keys: spring([
    k(4, { hip: [-2, 30], lean: -3, gr: [0, 8], club: 192, af: [13, 36], hy: 0.4 }),
    k(8, { hip: [-3.6, 28.8], lean: -7, curl: -2, gw: [-5, 57], ...UP, bf: 1, club: 214, head: 'up', fn: [8.6, 0, -8], ff: [-10, 0, 0], tw: -0.6 }),
    k(8, { hip: [-5, 27.6], lean: -11, curl: -5, gw: [-9.6, 60], ...UP, club: 234, fn: [10, 2, -18], ff: [-11, 0, 0], tw: -1, hx: 1.4, hy: -1.4 }),
    k(7, { hip: [-5.6, 27], lean: -12, curl: -5, gw: [-10.6, 60], ...UP, club: 240, fn: [10.4, 3.4, -20], ff: [-11, 0, 0], tw: -1.2, hx: 1.4, hy: -1.4 }),
    k(7, { hip: [-5.4, 27.8], lean: -14, curl: -4, gw: [-11, 61.4], ...UP, club: 244, fn: [11, 5.4, -20], ff: [-11, 0, 4], tw: -1.4, hx: 1.6, hy: -1 }),
    k(3, { hip: [3, 26.4], lean: 16, curl: 10, gw: [16.6, 31.6], ...BK, club: 108, slide: 2, over: 1, fn: [12, 0, 0], ff: [-11, 1, 20], tw: 1.6, hy: -1, smear: (L, st, g) => chop(L, st, g, 178, 7) }),
    k(3, { hip: [4, 24.6], lean: 24, curl: 12, gw: [15, 25], ...BK, club: 72, over: 1, fn: [12, 0, 0], ff: [-11, 2, 28], tw: 1.8, head: 'down', dust: [[44, 4]], smear: (L, st, g) => chop(L, st, g, 112, 4) }),
    k(9, { hip: [4, 23.4], lean: 28, curl: 14, gw: [15.4, 19.6], ...BK, club: 66, over: 1, fn: [12, 0, 0], ff: [-11, 2, 28], tw: 1.8, head: 'down', dust: [[40, 6], [52, 4]] }),
    k(6, { hip: [3, 24.6], lean: 22, curl: 11, gw: [14, 23], ...BK, club: 62, over: 1, fn: [12, 0, 0], ff: [-10.6, 1, 14], tw: 1, head: 'down' }),
    k(5, { hip: [1, 27.6], lean: 10, curl: 5, gw: [9, 32], ...BK, club: 104, over: 1, fn: [10.4, 0, 0], ff: [-9.6, 0, 0], tw: 0.4 }),
    k(4, { hip: [-1, 30], lean: 3, curl: 2, gw: [1.6, 41], club: 162, bn: 1, af: [15, 33], fn: [9, 0, 0], ff: [-9, 0, 0] }),
    k(5, { hip: [-1, 30.6], curl: 1, gr: [-1.4, 6.6], club: 194, af: [14.6, 30.4], fn: [8, 0, 0], ff: [-8.4, 0, 0] }),
  ]) },
  // new: he slides his hands down it, goes down behind it with the butt laid at your belt like a pike, and steps in after it.
  jab: { hit: { 5: [6, -45, 30, 9], 6: [6, -45, 31, 9] }, adv: [0, 0, 0, 0, 7, 3, 0, 0, 0, 0], keys: spring([
    k(5, { hip: [-2, 29.6], lean: 2, gw: [2, 42], club: 214, slide: 6, ag: -7, bn: 1 }),
    k(5, { hip: [-4, 26.6], lean: 8, curl: 3, gw: [-7, 37], bn: -1, club: 254, slide: 13, ag: -13, fn: [9, 0, 0], ff: [-12, 0, 0], tw: -0.8 }),
    k(9, { hip: [-6, 24.4], lean: 12, curl: 4, gw: [-12, 35], bn: -1, club: 266, slide: 14, ag: -14, fn: [11, 0, 0], ff: [-14, 0, 6], tw: -1.6, hx: 0.6 }),
    k(9, { hip: [-6.6, 23.6], lean: 12, curl: 5, gw: [-13, 34.4], bn: -1, club: 268, slide: 14, ag: -14, fn: [11, 0, 0], ff: [-14.4, 0, 8], tw: -1.8, hx: 0.6, hy: -0.4 }),
    k(8, { hip: [-7.4, 24], lean: 9, curl: 6, gw: [-14.6, 35], bn: -1, club: 269, slide: 14, ag: -14, fn: [11, 3, -14], ff: [-14.6, 0, 10], tw: -2, hx: 0.6, hy: -0.4 }),
    k(3, { hip: [4, 25.6], lean: 17, curl: 5, gw: [17.4, 31.8], bn: 1, club: 291, slide: 11.6, ag: -8.6, over: 1, fn: [13, 0, 0], ff: [-13, 2, 30], tw: 2, smear: (L, st, g) => jab(L, st, g, 26) }),
    k(3, { hip: [5, 25.2], lean: 18, curl: 5, gw: [18.8, 31.6], bn: 1, club: 291, slide: 11.6, ag: -8.6, over: 1, fn: [13, 0, 0], ff: [-13, 3, 34], tw: 2.2, smear: (L, st, g) => jab(L, st, g, 16) }),
    k(8, { hip: [4, 25.6], lean: 13, curl: 5, gw: [14.6, 31], bn: 1, club: 285, slide: 11.6, ag: -8.6, over: 1, fn: [13, 0, 0], ff: [-12, 1, 20], tw: 1.4 }),
    k(6, { hip: [1, 28], lean: 6, curl: 3, gw: [4, 34], club: 246, slide: 9, ag: -8, bn: 1, fn: [10.6, 0, 0], ff: [-10, 0, 0], tw: 0.4 }),
    k(6, { hip: [-1, 30.4], lean: 1, curl: 1, gr: [-1, 7], club: 208, slide: 3, af: [13, 34], fn: [8.6, 0, 0], ff: [-8.6, 0, 0] }),
  ]) },
  // new, his guard: the club across him in both hands, his chin down behind it
  guard: { keys: spring([
    k(3, { hip: [-2, 29.4], lean: -2, gw: [4, 40], club: 170, slide: 5, ag: 13, bn: 1, over: 1, tw: 0.4 }),
    k(12, { hip: [-3, 27.6], lean: -3, curl: 4, gw: [11.6, 32.6], club: 168, slide: 8, ag: 17, bn: 1, over: 1, fn: [9.6, 0, 0], ff: [-11.4, 0, 0], tw: 1, head: 'down' }),
    k(10, { hip: [-3, 27.2], lean: -3, curl: 5, gw: [11.8, 32.2], club: 170, slide: 8, ag: 17, bn: 1, over: 1, fn: [9.6, 0, 0], ff: [-11.4, 0, 0], tw: 1, head: 'down' }),
    k(6, { hip: [-2, 29], lean: 0, curl: 2, gw: [6, 37], club: 184, slide: 4, ag: 10, bn: 1, over: 1, fn: [8.6, 0, 0], ff: [-9.6, 0, 0], tw: 0.4 }),
  ]) },
  // it lands on the club: he is jolted back on his heels and the club springs
  jolt: { keys: spring([
    k(3, { hip: [-6, 26.6], lean: -9, curl: 6, gw: [6.4, 35], club: 160, slide: 8, ag: 17, bn: 1, over: 1, fn: [7.6, 0, -10], ff: [-13, 0, 0], tw: 1, head: 'down' }),
    k(6, { hip: [-5, 26.8], lean: -5, curl: 6, gw: [8.6, 33.6], club: 174, slide: 8, ag: 17, bn: 1, over: 1, fn: [8.4, 0, 0], ff: [-12.6, 0, 0], tw: 1, head: 'down' }),
    k(9, { hip: [-3, 28], lean: 0, curl: 3, gw: [6, 35.6], club: 184, slide: 5, ag: 11, bn: 1, over: 1, fn: [8.4, 0, 0], ff: [-10.6, 0, 0], tw: 0.6 }),
  ]) },
  // struck: the wind out of him, the club off his shoulder
  hurt: { keys: spring([
    k(3, { hip: [-4, 28.4], lean: -14, curl: -8, head: 'shut', gr: [2, 9], club: 226, af: [13, 45], fn: [8.6, 1, -14], ff: [-9, 0, 0] }),
    k(4, { hip: [-5, 26.6], lean: 6, curl: 12, head: 'down', gr: [2.6, 7], club: 216, af: [7, 33], fn: [7, 0, 0], ff: [-11, 0, 0] }),
    k(4, { hip: [-3.6, 27.4], lean: 10, curl: 9, head: 'down', gr: [1, 6.4], club: 208, af: [8, 32], fn: [7, 0, 0], ff: [-10, 0, 0] }),
    k(4, { hip: [-2, 29.6], lean: 4, curl: 4, gr: [-1, 6], club: 202, af: [12, 30], fn: [7.4, 0, 0], ff: [-8.6, 0, 0] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-1, 23], lean: 18, curl: 9, gr: [-1.6, 6], club: 206, af: [3, 26], head: 'down' }),
    k(8, { hip: [0, 33], lean: 6, gr: [-1.6, 5.6], club: 202, af: [14, 42], head: 'up', fn: [7, 9, 8], ff: [-8, 3, 46] }),
    k(8, { hip: [0, 32], lean: -2, curl: 4, gr: [-0.6, 8], club: 186, af: [16, 48], fn: [9, 6, -12], ff: [-5, 9, 16] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 20.4], lean: 22, curl: 12, gr: [-1.6, 5.4], club: 208, af: [12, 19], head: 'down', fn: [9, 0, 0], ff: [-9.6, 0, 0], dust: [[-14, 3], [16, 3]] }),
    k(6, { hip: [-0.6, 26], lean: 11, curl: 6, gr: [-1.6, 5.6], club: 202, af: [13, 25], fn: [8.4, 0, 0], ff: [-9, 0, 0] }),
  ]) },
  // he sits down in the road, hard, goes over on his back, and his own club comes down after him
  death: { ev: { 4: 'sit', 6: 'thud', 8: 'clonk' }, keys: spring([
    k(4, { hip: [-4, 28.4], lean: -14, curl: -8, head: 'shut', gr: [4, 13], club: 210, af: [13, 45], fn: [8.6, 1, -14], ff: [-9, 0, 0] }),
    k(4, { hip: [-8, 27], lean: -10, curl: 4, head: 'shut', gw: [2, 58], nh: 'open', loose: [4, 74, 150], af: [10, 48], fn: [4, 2, -16], ff: [-17, 0, 0] }),
    k(5, { hip: [-12, 21], lean: -14, curl: 8, head: 'up', gw: [0, 50], nh: 'open', loose: [8, 84, 96], af: [6, 44], fn: [4, 0, 0], ff: [-16, 0, 0] }),
    k(4, { hip: [-15, 13], lean: -20, curl: 14, head: 'up', gw: [-4, 34], nh: 'open', loose: [12, 84, 50], af: [2, 36], fn: [5, 0, -10], ff: [-8, 0, 0] }),
    k(4, { hip: [-17, 6.4], lean: -26, curl: 16, head: 'down', gw: [-30, 6], nh: 'open', loose: [16, 72, 10], af: [0, 22], fn: [8, 4, -46], ff: [3, 3, -40], dust: [[-24, 4], [-6, 3]] }),
    k(4, { hip: [-17, 6.4], lean: -56, curl: 4, head: 'shut', gw: [-38, 10], nh: 'open', loose: [20, 48, -30], af: [-14, 30], fn: [6, 14, -66], ff: [2, 9, -58] }),
    k(5, { hip: [-17, 5.8], lean: -86, curl: -4, head: 'shut', hq: 3, gw: [-22, 9], nh: 'open', loose: [24, 24, -64], af: [-28, 18], fn: [5, 17, -84], ff: [6, 8, -70], dust: [[-46, 4]] }),
    k(4, { hip: [-17, 5.6], lean: -88, curl: -2, head: 'out', hq: 3, gw: [-18, 5], nh: 'open', loose: [28, 9, -84], af: [-24, 14], fn: [8, 5, -80], ff: [10, 2, -76] }),
    k(4, { hip: [-17, 5.6], lean: -88, curl: -2, head: 'out', hq: 3, gw: [-17, 6], nh: 'open', loose: [30, 14, -74], af: [-22, 11], fn: [10, 2, -84], ff: [12, 0.4, -82] }),
    k(6, { hip: [-17, 5.4], lean: -88, curl: -2, head: 'out', hq: 3, gw: [-16, 3.6], nh: 'open', loose: [29, 5, -88], af: [-20, 9], fn: [10, 0.4, -86], ff: [12, 0.4, -84] }),
    k(30, { hip: [-17, 5], lean: -89, curl: -2, head: 'out', hq: 3, gw: [-15.6, 3], nh: 'open', loose: [29, 3.6, -90], af: [-19, 8], fn: [10, 0, -86], ff: [12, 0, -84] }),
  ]) },
};
export const gate = { walk: [0, 3], oldTell: 2, oldBlow: 3 };
export const bakeKind = () => ({ clips: bakeClips(K, paint, clips) });
