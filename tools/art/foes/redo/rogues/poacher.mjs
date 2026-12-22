// The Poacher: the lean one, and the still one. The man of the old atlas: the deep green hood with his face lost in it and
// one eye lit, the red-brown fur about his shoulders, the green coat with its pale hem, gold fletching over his shoulder,
// the satchel, the leather over his knee, the crossbow. He stands as men stand who wait for deer: nothing moves but the breath and,
// now and then, the hood, an inch, toward a sound. To shoot he goes down on one knee.
import { lay, bodyBox, sweep, rag, puff, onFloor, quarter, bakeClips, missile, down, pelt, hem, bodyOf, frameAt, shape, tube, leg, legOf, armTo, walkKey, finish, stamp, mk, add, sub, dir, len, clamp, R, INK, PAL, SKIN, GREEN, LEATHER, BOOT, JERKIN, WOOD, IRON, PEWTER, BRASS, CREAM, GOLD, GLOVE, STEEL, BIRCH, SATCHEL } from './_men.mjs';
import { POACHER as HEAD } from './_heads.mjs';
import { whip, strand } from '../servants/_springs.mjs';
import { arc, angOf } from '../_kit.mjs';
export const K = { w: 8, h: 58 };
export const B = { TH: 15, SH: 13.6, UA: 10.4, FA: 10 };
const G = GREEN, FUR = PAL.FOES_GARRISON.hide, parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const HP = { k: INK, 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], a: LEATHER[0], b: LEATHER[1], c: LEATHER[2], d: LEATHER[3], e: LEATHER[4] };
const HAND = {
  // the near one on the lock, a finger laid along the stock; the far one under the tiller, its fingers coming up over it
  lock: mk(`
    .ddc...
    bccd44.
    bccc3455
    abc221..
    .ab343.
    ...12..`, HP, [2, 2]),
  open: mk(`
    ...4..4
    .d34.34
    bcddd4.
    bcddd44
    abcc3..
    .abb344`, HP, [2, 3]),
  under: mk(`
    .4.4.4
    .3.3.3
    b21213
    bcddcc
    .bcdc.`, HP, [2, 2]),
};
// three bolts out of the mouth of the quiver, no two of a height, each a shaft and its own two vanes, with the dark between
const MU = PAL.FOES_GARRISON.mustard, FLETCH = mk(`
  ....w......
  ...gwm.....
  ...gwm.....
  w..gwm...w.
  gwm.gwm.gwm
  gwm..w..gwm
  .gwm.w..gwm
  .gwm.q...w.
  ...w..w..w.
  ...w..w..q.
  ....q.w..w.
  ....w..w.w.
  .....w.w.w.`, { m: MU[3], g: MU[4], w: WOOD[4], q: WOOD[2] }, [11, 9]);
// the cloak at his back, gone to tatters: every end of it a different length. It sways by whole rows
const CLOAK = parse(`
  .....bcc....
  ....bccbb...
  ....bcbaa...
  ...bcbbaaa..
  ...bcbaaaa..
  ...cbbaaoo..
  ..bcbaaaoo..
  ..bcbaabao..
  ..cbbaabao..
  ..cbaabbaoo.
  ..cbaabaaoo.
  ...baacbaoo.
  ...bacbbaoo.
  ..b.bcbaaoo.
  ..cbbcbaaoo.
  .bcbacbabao.
  .bc.abbabao.
  .cb.aabbbao.
  bcb..abcbao.
  bc...bcbbao.
  cb...bcbaao.
  b...bcb.abo.
  ....bcb.abo.
  ....cb...ba.
  ...bcb...ba.
  ...cb.....a.
  ...b........`), CK = { o: GREEN[0], a: GREEN[1], b: GREEN[2], c: GREEN[3] };
const cloak = (L, q, sway) => CLOAK.forEach((r, j) => { const t = j / CLOAK.length, dx = Math.round(sway * t * t); for (let i = 0; i < r.length; i++) if (CK[r[i]]) L.px(R(q[0]) - 9 + i + dx, R(q[1]) - 4 + j, CK[r[i]]); });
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
  cloth: G.slice(0, 5), ci: 2, thigh: [[0, 4.4, 4.6], [0.4, 4.2, 4.2], [0.8, 3.6, 3.6], [1, 3.6, 3.6]], tmap: TH, kcap: 3,
  boot: BOOT, bi: 2, top: 0.34, shaft: [[0, 3.3, 3.1], [0.4, 3.5, 2.7], [0.85, 2.6, 2.4], [1, 2.7, 2.5]], smap: SM, cuff: 2, cuffW: 0.6,
  // a leather patch over the near thigh and knee: red-brown, worn pale down the front, thonged on above and below
  knee: (L, g, far) => { if (far) return; const a = add(g.kn, sub(g.r, g.kn), 0.52), b = add(g.kn, sub(g.an, g.kn), 0.42), mk = ({ p, t, k }) => (k < -0.5 && Math.floor(p) % 3 === 0 ? -1 : 0);
    tube(L, g.kn, b, [[0, 3.8, 3.7], [0.7, 3.5, 3.1], [1, 2.8, 2.6]], BIRCH, 2, { cap0: 2, cap1: 1, th: [0.46, 0.8, 1.2], mark: mk }); tube(L, a, g.kn, [[0, 3.8, 3.9], [1, 3.9, 3.8]], BIRCH, 2, { cap0: 1, cap1: 2.6, th: [0.46, 0.8, 1.2], mark: ({ p, t, k }) => (p < 1 ? [LEATHER, 3, k > 0 ? 1 : 0] : p < 2 ? -1 : mk({ p, t, k })) });
  },
};
export const IDLE = { hip: [-0.6, 30.2], lean: 2, curl: 8, head: 'level', hx: 0, hy: 0, gn: [1.6, 34], bow: 82, fn: [6.4, 0, 0], ff: [-7, 0, 0], tw: 0, sk: 0, spent: 0, kick: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-4.6 + p.tw, 15.8), SF = m(4.4 - p.tw, 15), wn = P([p.gn[0], -p.gn[1]]), u = dir(p.bow), n = [u[1], -u[0]];
  const aN = armTo(SN, wn, B, p.bn ?? 1), aF = armTo(SF, p.af ? P([p.af[0], -p.af[1]]) : add(add(aN.wr, u, p.fs ?? 7.4), n, -1.4), B, p.bf ?? 1);
  return { m, hip, SN, SF, aN, aF, u, n, lN: legOf(P, hip, 1, p.fn, B), lF: legOf(P, hip, -1, p.ff, B), nose: add(add(aN.wr, u, 20), n, 3.8), butt: add(aN.wr, u, -11 - (p.rev || 0)), root: m(-8, 15), tilt: m.tilt };
}
// the crossbow, about the hand on its lock: a walnut stock worn pale along the top, a steel prod across the nose, the
// string back on the nut and a bolt in the groove (spent: the string forward, the prod straight again)
function crossbow(L, o, u, n, spent) {
  const q = (s, t) => add(add(o, u, s), n, t + 1.6), I = PAL.PHOBOS.plate;
  const nose = q(15, 0.4), tip = (k) => q(15 - (spent ? 1.4 : 4.6), 0.4 + k * (spent ? 8.6 : 7.4)), midl = (k) => q(15.4 - (spent ? 0 : 0.9), 0.4 + k * 4.4), nut = q(spent ? 13 : 4, 1.4);
  for (const k of [-1, 1]) { const a = nose, b = midl(k), c = tip(k); tube(L, a, b, [[0, 1.4, 1.4], [1, 1.2, 1.2]], I, 1, { cap0: 0.4, cap1: 0.6 }); tube(L, b, c, [[0, 1.2, 1.2], [1, 1, 1]], I, 2, { cap0: 0.4, cap1: 0.8 }); }
  tube(L, q(-10, -2.4), q(-2, -0.4), [[0, 3.2, 2.8], [0.5, 2.6, 2.4], [1, 2, 2.2]], WOOD, 2, { cap0: 0.6, cap1: 1, mark: ({ p, t }) => (p < 1.4 ? [IRON, 3] : Math.abs(t + 0.4) < 0.5 && p > 3 && p < 7 ? -1 : 0) });
  tube(L, q(-3, -0.2), q(15.5, 0.4), [[0, 2.2, 2], [0.5, 2, 1.8], [1, 1.8, 1.8]], WOOD, 3, { cap0: 0, cap1: 0.6, th: [0.5, 0.8, 1.2], mark: ({ p }) => (p > 17 ? [IRON, 3] : 0) });
  for (const k of [-1, 1]) { const t = tip(k); L.line(Math.floor(t[0]), Math.floor(t[1]), Math.floor(nut[0]), Math.floor(nut[1]), k > 0 ? CREAM[4] : CREAM[3]); }
  const lk = q(2.6, 1.4); L.rect(R(lk[0]) - 1, R(lk[1]) - 1, 2, 2, PEWTER[3]);
  if (!spent) { const a = q(5, 2.4), b = q(18, 2.2), c = q(19.4, 2.2); L.line(R(a[0]), Math.floor(a[1]), R(b[0]), Math.floor(b[1]), WOOD[5]); L.line(R(b[0]), Math.floor(b[1]), R(c[0]), Math.floor(c[1]), STEEL[4]); }
}
// a fur mantle: locks from the neck out over the shoulders, each over the one behind it
function fur(L, m) {
  pelt(L, m, FUR, 3, { c: [-7.8, 13.8], tiers: [[4.6, 6.6, 52, 10], [8.4, 10.8, 34, 4]], a1: 100, sx: 0.78, sy: 0.8, up: 0.3, sway: -0.3 });
}
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, aN, aF } = g, sk = p.sk;
  if (p.ball !== undefined) return ball(st, p);
  // the quiver behind his shoulder, three bolts fletched with gold
  lay(st, (L) => {
    const b = m(-4, 8), t = m(-11.8, 18.8), u = sub(t, b), n = len(u), v = [u[0] / n, u[1] / n], w = [v[1], -v[0]];
    stamp(L, FLETCH, t, 0, 1);
    tube(L, b, t, [[0, 2.4, 2.4], [1, 3.4, 3.2]], LEATHER, 2, { cap0: 1, cap1: 0.6, mark: ({ p: q, n: N }) => (q > N - 2 ? 1 : q > N - 3 ? -1 : 0) });
  });
  // the cloak behind him, gone to strips
  if (p.tails) lay(st, (L) => { const T = (x, y, k, da, n, w, fo, ends) => rag(L, onFloor(st, strand(m(x, y), p.tails[k].map((a, i) => a + da * (i > 0 ? 1 : 0.4)), n)), [w, w * 1.15, w, w * 0.62, 0.6], G, fo, ends);
    T(-4.6, 9, 1, 10, 5, 2.6, '001', [0.8, 1]); T(-6, 12, 0, 12, 5.6, 2.8, '1012', [1, 0.8]); T(-6.4, 12, 1, -6, 6.6, 2.6, '2132', [0.86, 1, 0.92]); T(-7, 15, 0, -6, 6.8, 3, '23213', [1, 0.9, 0.78]); });
  else lay(st, (L) => cloak(L, m(-7.6, 15.6), -sk * 3 - (m.tilt - 10) * 0.12));
  const lc = p.loose && (() => lay(st, (L) => { const u = dir(p.loose[2]); crossbow(L, P([p.loose[0], -p.loose[1]]), u, [u[1], -u[0]], 1); }, { sep: INK }));
  if (lc && !p.near) lc();
  const farArm = () => lay(st, (L) => { tube(L, aF.sh, aF.el, [[0, 3.8, 3.6], [0.5, 3.6, 3.2], [1, 3, 3]], G, 2, { cap0: 2, cap1: 2, map: SL }); tube(L, aF.el, aF.wr, [[0, 3, 2.8], [1, 2.2, 2.2]], G, 2, { cap0: 2, mark: ({ s }) => (s > 0.42 && s < 0.62 ? [PEWTER, 3, s < 0.52 ? 0 : -1] : s > 0.62 ? [LEATHER, 2] : 0) }); }, { sep: INK });
  farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the coat: close to the waist, then a skirt to the middle of the thigh, bound along its hem with something pale
  lay(st, (L) => {
    const kn = sub(g.lN.kn, g.hip), fk = p.kneel ? 3 : clamp(kn[0] * 0.25, -1, 3), X = (x, y, k = 1) => [x + sk * k * ((3 - y) / 12), y], H = p.kneel ? 1.5 : 0;
    const SK = shape(L, m, [X(-5, 4, 0), X(6, 4, 0), X(7.4 + fk * 0.6, -3), X(8 + fk, -8.6 + H * 2, 1), X(2, -10.4 + H), X(-4, -10.8), X(-9, -9.8, 1), X(-7.6, -3)].map((q, i) => ([3, 6].includes(i) ? [...q, 1] : q)), G, 3, {
      planes: [[1, [X(-10, 2), X(-5, 3), X(-6.6, -12), X(-11, -12)]], [2, [X(-5, 3), X(-3.4, 3), X(-4.4, -12), X(-6.6, -12)]], [2, [X(0.4, 0), X(1.8, 0), X(2.4, -11), X(-0.6, -11)]], [4, [X(-2.4, 0), X(-1.6, 0), X(-2, -11), X(-3.2, -11)]], [4, [X(4.8, 3), X(6.4, 3), X(8.4 + fk, -9), X(6, -10)]]],
      lines: [[1, [X(-3.6, 1), X(-4.8, -10)]], [1, [X(1.6, 1), X(2.4, -10)]]], under: 0 });
    hem(L, SK, PEWTER, [3, 3, 4, 4, 4, 3, 4], g.hip[1] + 3);   // the hem, a thin pale edge
    shape(L, m, [[-5, 17.4], [-1, 19], [4.4, 18.2], [6.8, 14.4], [7.4, 9.6], [6.4, 5], [6, 3, 1], [-5, 3, 1], [-5.6, 7], [-6.4, 12]], G, 3, { planes: [[1, [[-8, 18], [-2.6, 18], [-2.4, 9], [-3, 2], [-8, 2]]], [4, [[4, 18], [6.6, 14], [7.4, 9.6], [6.4, 5], [4.6, 5], [5, 11]]]], lines: [[1, [[2.4, 12], [3, 4]]]] });
    // the breast strap and its gold buckle, the shirt's edge beside it
    shape(L, m, [[0.2, 18, 1], [5.6, 18, 1], [5.2, 3, 1], [1, 3, 1]], JERKIN, 3, { sharp: 1, planes: [[4, [[3, 19], [6, 19], [6, 2], [3.2, 2]]]], top: 0, under: 0, back: -1 });
    const q = m(3.4, 13), qx = R(q[0]) - 2, qy = R(q[1]) - 2; L.rect(qx, qy, 4, 4, GOLD[2]); L.rect(qx + 1, qy, 3, 3, GOLD[3]); L.rect(qx + 1, qy, 2, 2, GOLD[5]); L.rect(qx, qy + 4, 4, 1, LEATHER[0]);
    const e0 = m(1, 9.4); L.rect(R(e0[0]) - 1, R(e0[1]) - 2, 2, 4, PEWTER[3]); L.rect(R(e0[0]), R(e0[1]) - 2, 1, 3, PEWTER[4]);
    // the belt: a pale strap, its buckle, a dagger thrust through it behind, and the satchel
    shape(L, m, [[-6.4, 3.6, 1], [7, 1, 1], [7, -1, 1], [-6.4, 1.8, 1]], PEWTER, 3, { sharp: 1, planes: [[4, [[1, 6], [8, 6], [8, -3], [1, -3]]]], top: 1, under: -1, back: 0 });
    const bk = m(4.6, 0.4); L.rect(R(bk[0]) - 1, R(bk[1]) - 2, 4, 4, PEWTER[3]); L.rect(R(bk[0]) - 1, R(bk[1]) - 2, 4, 1, PEWTER[4]); L.rect(R(bk[0]), R(bk[1]) - 1, 2, 2, LEATHER[0]);
    shape(L, m, [[-6, 0.4], [0.4, 0.6], [1.6, -2], [0.8, -5.8], [-2.6, -6.8], [-6.2, -5.8], [-7, -2.2]], JERKIN, 3, { planes: [[2, [[-8, -2.2], [-2.8, -3.4], [2.2, -2], [1.8, -8], [-8, -8]]]], lines: [[1, [[-6.8, -2.6], [-2.8, -3.8], [1.4, -2.4]]], [4, [[-5.4, -0.2], [-1, 0]]]], under: -1 }); const b = m(-3, -3.2); L.rect(R(b[0]), R(b[1]), 2, 2, PEWTER[3]); L.hline(R(b[0]), R(b[0]) + 1, R(b[1]) + 1, PEWTER[2]);
  }, { sep: INK });
  const nk = m(-1.4 + p.hx, 18.6 + p.hy), O = add(aN.wr, g.u, -p.kick - (p.rev || 0));
  const hd = () => lay(st, (L) => stamp(L, p.hq ? quarter(HEAD[p.head], p.hq) : HEAD[p.head], nk), { sep: INK });
  if (!p.aim) hd();
  if (!p.loose) lay(st, (L) => crossbow(L, O, g.u, g.n, p.spent), { sep: INK });
  lay(st, (L) => stamp(L, p.af ? HAND.open : HAND.under, add(aF.wr, g.n, p.af ? 0 : 1)), { sep: INK });
  if (p.aim) hd();
  lay(st, (L) => {
    tube(L, aN.el, aN.wr, [[0, 3.2, 3], [0.3, 3, 2.8], [1, 2.3, 2.3]], G, 3, { cap0: 2.4, mark: ({ s }) => (s > 0.4 ? [LEATHER, 3, s < 0.52 ? 1 : Math.abs(s - 0.76) < 0.06 ? -1 : undefined] : 0) });
    tube(L, aN.sh, aN.el, [[0, 4, 4], [0.5, 3.8, 3.4], [1, 3.2, 3.2]], G, 3, { cap0: 2, cap1: 2.4, map: SL });
  }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-7, 3, 1], [-1.2, 2.2, 1], [-1.2, 0.4, 1], [-7, 1.2, 1]], PEWTER, 3, { sharp: 1, top: 0, under: -1, back: 0 }); const a = m(-2.6, 4), b = m(-7, 4.6), c = m(-11.4, 5.6); tube(L, b, c, [[0, 1.2, 1.2], [1, 1.4, 1.4]], SATCHEL, 3, { cap0: 0, cap1: 0.8, mark: ({ p: q, n }) => (q > n - 1.2 ? 1 : Math.floor(q) % 2 ? -1 : 0) }); tube(L, a, b, [[0, 1.2, 1.2], [1, 1.2, 1.2]], PAL.PHOBOS.plate, 1, { cap0: 0, cap1: 0 }); const t = sub(c, b), n = len(t), w = [t[1] / n, -t[0] / n], p0 = add(b, w, -1.8), p1 = add(b, w, 1.8); L.line(R(p0[0]), R(p0[1]), R(p1[0]), R(p1[1]), PEWTER[3]); }, { sep: INK });
  // the cowl of the hood, out over his shoulders, and the fur on top of it
  lay(st, (L) => shape(L, m, [[-4, 17.4], [-2, 12], [-8, 8], [-14.4, 6.8, 1], [-17, 9.4], [-16.4, 14], [-13.4, 17.4], [-9, 19]], G, 3, { planes: [[2, [[-19, 13], [-12.6, 13], [-12, 5], [-19, 5]]]], top: 0, under: -1 }), { sep: INK });
  lay(st, (L) => fur(L, m), { sep: GREEN[0] });
  lay(st, (L) => stamp(L, HAND[p.nh || 'lock'], aN.wr), { sep: INK });
  if (lc && p.near) lc();
  const ox = st.frame.ox, oy = st.frame.oy, T = [g.nose[0] - ox, g.nose[1] - oy];
  return finish(st, { foot: 60, body: p.box || bodyBox(K, st, nk, HEAD[p.head]), keep: (c) => c === GOLD[5] || c === STEEL[4], hold: (c) => WOOD.includes(c) || GOLD.includes(c) || MU.includes(c) || CREAM.includes(c) || PAL.PHOBOS.plate.includes(c) || SMEAR.includes(c), tip: T, air: p.smear || p.dust ? (L) => { if (p.smear) p.smear(L, st, g); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0, after: p.fx ? (im) => p.fx(im, add(add(O, g.u, 20), g.n, 3.8), g.u, g.n) : 0 });
}
// ---- the string goes: a hard white crack at the nose, and the line the bolt has already gone down
const loose = (im, q, u, n) => {
  const S = PAL.HERO.smear, ln = (a, b, t, c) => { const x = add(add(q, u, a), n, t), y = add(add(q, u, b), n, t); im.line(R(x[0]), Math.floor(x[1]), R(y[0]), Math.floor(y[1]), c); };
  ln(3, 20, 0, S[2]); ln(9, 26, 0, S[3]); ln(4, 14, -1, S[1]); ln(6, 11, 1, S[1]); ln(0, 5, 4, S[2]); ln(0, 5, -4, S[2]); ln(-3, 0, 7, S[1]); ln(-3, 0, -7, S[1]);
};
const glint = (im, q) => { const x = R(q[0]), y = Math.floor(q[1]), S = PAL.HERO.smear; im.rect(x - 3, y, 7, 1, S[2]); im.rect(x, y - 3, 1, 7, S[2]); im.rect(x - 1, y - 1, 3, 3, S[3]); };
const SMEAR = [PAL.ENV.moon[2], PAL.FOES_GARRISON.birch[5], WOOD[5]], DUST = [WOOD[3], PAL.FOES_GARRISON.birch[3], PAL.FOES_GARRISON.birch[4]];
// over he goes backward, the cloak wound about him: a green bundle with a hood in it, two boots and the end of a crossbow.
// ball: how far round he has gone (degrees); at: its middle
function ball(st, p) {
  const c = st.P([p.at[0], -p.at[1]]), s = p.ball, ox = st.frame.ox, oy = st.frame.oy, q = (a, r) => add(c, dir(a + s), r);
  lay(st, (L) => { const u = dir(200 + s), o = q(120, 6); crossbow(L, o, u, [u[1], -u[0]], 1); });
  // the ends of his bolts, standing out of the bundle: two shafts, a gold vane to each
  if (p.gold) lay(st, (L) => { const u = dir(p.gold), w = [u[1], -u[0]]; for (const [t, r] of [[-1.4, 14.6], [1.8, 15.8]]) { const a = add(add(c, u, r - 4), w, t), b = add(add(c, u, r), w, t), x = R(b[0]), y = R(b[1]); L.line(R(a[0]), R(a[1]), x, y, WOOD[4]); L.rect(x, y, 2, 1, MU[4]); L.rect(x, y + 1, 2, 1, MU[3]); } }, { sep: INK });
  const boots = () => { for (const [a, r, d] of [[-30, 11, 1], [4, 12.6, 0]]) lay(st, (L) => shape(L, frameAt(q(a, r), -(a + s)), [[-3.4, 9, 1], [3, 9, 1], [3.4, 0.4], [6.2, -0.8], [7.8, -2.2], [8, -4, 1], [-3.2, -4, 1]], d ? down(BOOT, 1) : BOOT, 2, { planes: [[1, [[-5, 10], [-1.4, 10], [-1.8, -1], [-1, -4], [-5, -4]]], [3, [[3, 4], [6.8, -0.4], [8.6, -2], [5, -2]]]], lines: [[0, [[-3.6, -3.4], [8.4, -3.4]]], [4, [[-3, 8.6], [3, 8.6]]]], top: 1, under: -1 }), { sep: INK }); };
  lay(st, (L) => {
    const W = (a) => 13 * (1 + 0.05 * Math.sin((a * Math.PI) / 60)), out = Array.from({ length: 12 }, (_, i) => { const e = q(i * 30, W(i * 30)); return [e[0] - c[0], c[1] - e[1]]; }), m = (x, y) => [c[0] + x, c[1] - y], pt = (a, r) => { const e = q(a, r); return [e[0] - c[0], c[1] - e[1]]; };
    shape(L, m, out, G, 2, { planes: [[3, [[-7, 13], [4, 14], [13, 6], [11, 0], [5, 6], [-5, 8]]], [1, [[-14, 2], [-6, -3], [4, -7], [12, -4], [8, -14], [-10, -13], [-15, -4]]]],
      lines: [[0, [pt(30, 12), pt(60, 8), pt(110, 5), pt(170, 6)]], [0, [pt(150, 12), pt(190, 8), pt(240, 4)]], [0, [pt(262, 12), pt(300, 8), pt(350, 5)]], [4, [pt(200, 11), pt(230, 8), pt(270, 6)]], [3, [pt(40, 11), pt(80, 7), pt(120, 4)]]], top: 1, under: -1 });
    for (let a = 250; a < 330; a += 4) { const e = q(a, W(a) - 1); L.px(Math.floor(e[0]), Math.floor(e[1]), PEWTER[a < 290 ? 3 : 4]); }   // the pale hem, wound round with it
  }, { sep: INK });
  lay(st, (L) => pelt(L, frameAt(q(196, 6.4), -s), FUR, 3, { c: [0, 0], tiers: [[2.6, 4.4, 60, 0], [4.8, 7.4, 45, 9]], a0: -180, a1: 180 }), { sep: GREEN[0] });
  lay(st, (L) => stamp(L, quarter(HEAD.shut, (4 - Math.round(s / 90)) & 3), q(146, 8)), { sep: INK });
  boots();
  return finish(st, { foot: 60, body: [p.at[0] - 13, -R(p.at[1]) - 13, 26, 26], keep: (e) => e === STEEL[4] || e === MU[4], hold: (e) => WOOD.includes(e) || PEWTER.includes(e) || MU.includes(e), tip: [c[0] - ox, c[1] - oy], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
const W = (j, x) => ({ dur: 9, p: { ...walkKey(j, 3, 1.2, -0.8, 0.9), ...x } });
const k = (dur, p) => ({ dur, p });
// the cloak when he is thrown about: strips that lag him
const spring = (cl) => {
  const roots = cl.map(({ p }) => { const g = rig({ ...IDLE, ...p }); return { p: g.root, a: g.tilt * 0.4 }; }), dur = cl.map((c) => c.dur), S0 = { p: rig(IDLE).root, a: 3 };
  const a = whip(roots, dur, { rest: [-24, -14, -8, -4], k: 0.12, g: 0.22, c: 0.24, l: 9, start: S0 }), b = whip(roots, dur, { rest: [-10, -4, 0, 2], k: 0.11, g: 0.24, c: 0.22, l: 8, start: S0 });
  return cl.map((c, j) => ({ ...c, p: { tails: [a[j], b[j]], ...c.p } }));
};
// the crossbow brought round by the nose, its butt first: the air behind the butt, and the blow along it
function swipe(L, st, g, a0, w) {
  const c = add(g.SN, [1, 0]), r = len(sub(g.butt, c)), a1 = angOf(c, g.butt), path = arc(c, r - 1, a0, a1, 14), ox = st.frame.ox, oy = st.frame.oy;
  sweep(L, c, r + 1, a0, a1 + 4, w, SMEAR); for (let i = 3; i < path.length; i += 3) { const a = path[i], b = path[Math.min(path.length - 1, i + 3)]; st.hit([a[0] - ox, a[1] - oy], [b[0] - ox, b[1] - oy], 4); }
}
const KN = { kneel: 1, fn: [9, 0, 0], ff: [-15, -1, 62] };
export const clips = {
  idle: { loop: 1, keys: [
    k(26, {}), k(18, { curl: 9, hy: 0.4, gn: [1.6, 33.6] }), k(24, { hip: [-0.6, 29.8], curl: 9, gn: [1.6, 33.2], sk: -0.4 }),
    k(9, { curl: 8, hx: 1, hy: -0.6, gn: [2, 34.0], bow: 84 }),     // a sound: the hood comes round to it, and the bow
    k(26, { curl: 7, hx: 1.4, hy: -0.6, gn: [2.4, 35.0], bow: 87, sk: 0.4 }), k(10, { curl: 8, hx: 0.6, gn: [2, 34.4], bow: 84 }),
  ] },
  walk: { loop: 1, adv: Array(8).fill(3), speed: 0.3333, keys: [
    W(0, { hip: [0, 29.6], lean: 6, tw: -0.6, gn: [2, 32.6], sk: 0.8 }), W(1, { hip: [0, 28.6], lean: 8, tw: -0.4, gn: [2, 31.4], sk: 0.2, hx: 0.4 }), W(2, { hip: [0, 30.2], lean: 6, gn: [2, 32.8], sk: -0.6 }), W(3, { hip: [0, 30.8], lean: 5, tw: 0.4, gn: [2, 33.6], sk: -1 }),
    W(4, { hip: [0, 29.6], lean: 6, tw: 0.6, gn: [2, 32.6], sk: -0.4 }), W(5, { hip: [0, 28.6], lean: 8, tw: 0.4, gn: [2, 31.4], sk: 0.4, hx: 0.4 }), W(6, { hip: [0, 30.2], lean: 6, gn: [2, 32.8], sk: 1 }), W(7, { hip: [0, 30.8], lean: 5, tw: -0.4, gn: [2, 33.6], sk: 1.2 }),
  ] },
  // down on one knee, the stock to his cheek, the light on the bolt's head; and when it has gone he looks where it went
  attack: { ev: { 4: 'bolt' }, pt: { 4: [24, -28] }, keys: [
    k(5, { hip: [-2, 24.6], lean: 8, curl: 8, gn: [3, 29], bow: 84, fn: [8.4, 0, 0], ff: [-11, 0, 30], sk: 0.8 }),
    k(7, { ...KN, hip: [-3.6, 17.8], lean: 9, curl: 7, hy: -1, gn: [3.4, 24], bow: 88, sk: 0.4 }),
    k(9, { ...KN, hip: [-4, 17.4], lean: 10, curl: 4, hx: 2, hy: -2.4, gn: [4, 24.6], bow: 90, sk: -0.6, fx: glint }),
    k(9, { ...KN, hip: [-4.4, 17.2], lean: 10, curl: 4, hx: 2, hy: -2.6, gn: [3.6, 24.4], bow: 90, sk: -1 }),
    k(3, { ...KN, hip: [-5, 17.2], lean: 4, curl: 2, hx: 1, hy: -1.4, gn: [3, 25.6], bow: 98, spent: 1, kick: 1, sk: 1.4, fx: loose }),
    k(6, { ...KN, hip: [-5.4, 17], lean: 1, curl: 2, hx: 0.6, gn: [2, 28], bow: 112, spent: 1, sk: 1.8, head: 'up' }),
    k(12, { ...KN, hip: [-4.4, 17.2], lean: 5, curl: 6, hx: 0.6, gn: [3, 26.4], bow: 92, spent: 1, sk: 0.4, head: 'up' }),
    k(6, { hip: [-3, 22], lean: 14, curl: 9, gn: [3, 27], bow: 70, spent: 1, fn: [8, 0, 0], ff: [-13, 0, 34], sk: -0.6, head: 'down' }),
    k(6, { hip: [-1.6, 27], lean: 9, curl: 9, gn: [3, 30], bow: 56, spent: 1, fn: [7, 0, 0], ff: [-9, 0, 10], sk: -0.4 }),
  ] },
  // its nose in the road under his boot, and his back into it until the string goes over the nut
  reload: { keys: [
    k(8, { hip: [-2, 27.4], lean: 20, curl: 12, head: 'down', gn: [9, 27], bow: 14, spent: 1, fs: 3, fn: [8, 0, 0], ff: [-8, 0, 0], sk: -0.4 }),
    k(8, { hip: [-3.6, 23.6], lean: 32, curl: 14, head: 'down', gn: [10, 23.6], bow: 6, spent: 1, fs: 5, fn: [9, 0, 0], ff: [-9, 0, 0], sk: -1 }),
    k(6, { hip: [-4, 27.4], lean: 4, curl: 8, head: 'up', gn: [8, 30], bow: 8, fs: 4, fn: [9, 0, 0], ff: [-9, 0, 0], sk: 1.4 }),
    k(4, { hip: [-1.6, 29], lean: 4, curl: 9, gn: [4, 31.6], bow: 52, fs: 6, sk: 0.4 }),
    k(4, { hip: [-0.8, 30], lean: 3, curl: 8.6, gn: [2, 33.2], bow: 76 }),
  ] },
  // new: crowded, he takes it by the nose, stands up tall with it over his shoulder, and brings the stock round at your ear
  swipe: { hit: { 5: [7, -74, 32, 36], 6: [12, -58, 28, 21] }, adv: [0, 0, 0, 0, 5, 2, 0, 0, 0, 0], keys: spring([
    k(5, { hip: [-2, 29], lean: 0, curl: 6, gn: [3, 38], bow: 66, spent: 1, rev: 6, af: [10, 38] }),
    k(6, { hip: [-4, 29], lean: -8, curl: 0, gn: [-4, 52], bn: -1, bow: 14, spent: 1, rev: 11, af: [8, 47], tw: -1, fn: [8, 0, -6], ff: [-9.6, 0, 0], head: 'up' }),
    k(9, { hip: [-5, 28.4], lean: -12, curl: -3, gn: [-10, 56], bn: -1, bow: 42, spent: 1, rev: 12, af: [13, 45], tw: -1.6, fn: [9.6, 1, -12], ff: [-10.4, 0, 0], hx: 1 }),
    k(9, { hip: [-5.6, 28], lean: -13, curl: -3, gn: [-11.4, 56.4], bn: -1, bow: 48, spent: 1, rev: 12, af: [14, 46], tw: -1.8, fn: [10, 2.4, -14], ff: [-10.6, 0, 0], hx: 1 }),
    k(8, { hip: [-5.8, 28.4], lean: -15, curl: -2, gn: [-12, 57.6], bn: -1, bow: 53, spent: 1, rev: 12, af: [14, 47], tw: -2, fn: [10.4, 4, -16], ff: [-10.6, 0, 4], hx: 1.2 }),
    k(3, { hip: [3, 27], lean: 12, curl: 8, gn: [15.6, 38.4], bow: -59, spent: 1, rev: 11, af: [2, 30], tw: 2, fn: [12, 0, 0], ff: [-11, 1, 22], hx: -1, near: 1, smear: (L, st, g) => swipe(L, st, g, 188, 6) }),
    k(3, { hip: [4, 26.4], lean: 16, curl: 9, gn: [17, 34.6], bow: -74, spent: 1, rev: 9, af: [0, 29], tw: 2.4, fn: [12, 0, 0], ff: [-11, 2, 28], hx: -1, smear: (L, st, g) => swipe(L, st, g, 122, 4) }),
    k(7, { hip: [4, 25.6], lean: 20, curl: 11, gn: [11, 32], bow: -120, spent: 1, rev: 12, af: [1, 26], tw: 2, fn: [12, 0, 0], ff: [-10.6, 1, 16], head: 'down' }),
    k(6, { hip: [1.4, 28], lean: 10, curl: 9, gn: [8, 31], bow: 130, rev: 5, af: [9, 34], fn: [9.6, 0, 0], ff: [-9, 0, 0] }),
    k(5, { hip: [0, 29.8], lean: 4, curl: 8.6, gn: [2.6, 33], bow: 100, fs: 5, fn: [7, 0, 0], ff: [-7.6, 0, 0] }),
  ]) },
  // new, his guard: over backward behind his cloak, and up on one knee out of your reach
  roll: { adv: [-4, -12, -13, -13, -8, 0, 0], keys: [
    ...spring([k(3, { hip: [-4, 20], lean: 10, curl: 18, head: 'down', gn: [2, 26], bow: 120, fs: 5, fn: [6, 0, -14], ff: [-6, 0, 0], box: [-8, -36, 16, 36] })]),
    k(3, { ball: 60, gold: 290, at: [-5, 14.6], dust: [[8, 3]] }), k(3, { ball: 145, gold: 232, at: [-5, 16] }), k(3, { ball: 225, at: [-5, 18.4], dust: [[12, 3]] }), k(3, { ball: 310, gold: 200, at: [-4, 15] }),
    ...spring([k(4, { ...KN, hip: [-5, 17], lean: 14, curl: 16, head: 'down', gn: [3, 21], bow: 60, fs: 6, dust: [[-14, 4], [12, 3]] }), k(5, { ...KN, hip: [-4, 17.4], lean: 9, curl: 8, gn: [3.4, 23.6], bow: 82 })]),
  ] },
  hurt: { keys: spring([
    k(3, { hip: [-4, 28], lean: -14, curl: -6, head: 'shut', gn: [4, 40], bow: 124, af: [15, 45], fn: [8, 1, -14], ff: [-8.6, 0, 0] }),
    k(4, { hip: [-5, 26], lean: 8, curl: 16, head: 'down', gn: [3, 28], bow: 66, fn: [6.4, 0, 0], ff: [-11, 0, 0] }),
    k(4, { hip: [-3.6, 27], lean: 10, curl: 13, head: 'down', gn: [3, 29], bow: 70, fn: [6.4, 0, 0], ff: [-10, 0, 0] }),
    k(4, { hip: [-1.6, 29.4], lean: 4, curl: 9, gn: [2, 32], bow: 78, fn: [6.4, 0, 0], ff: [-8, 0, 0] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-1, 22.6], lean: 16, curl: 13, gn: [4, 26], bow: 70, head: 'down' }),
    k(8, { hip: [0, 32.4], lean: 8, curl: 5, gn: [3, 37], bow: 96, head: 'up', fn: [7, 9, 8], ff: [-7, 3, 46] }),
    k(8, { hip: [0, 31.6], lean: 0, curl: 9, gn: [3, 34], bow: 64, head: 'down', fn: [9, 6, -12], ff: [-4, 9, 16] }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 19.6], lean: 20, curl: 15, gn: [4, 21], bow: 78, head: 'down', fn: [9, 0, 0], ff: [-9.6, 0, 0], dust: [[-14, 3], [16, 3]] }),
    k(6, { hip: [-0.8, 25.6], lean: 10, curl: 11, gn: [3, 28], bow: 80, fn: [8, 0, 0], ff: [-8.4, 0, 0] }),
  ]) },
  // he goes down on his knees, sits back on his heels a moment as if to think about it, and lies down under his cloak
  death: { ev: { 2: 'drop', 3: 'knees', 6: 'thud' }, keys: spring([
    k(4, { hip: [-4, 28], lean: -14, curl: -6, head: 'shut', gn: [6, 42], bow: 130, af: [15, 45], fn: [8, 1, -14], ff: [-8.6, 0, 0] }),
    k(5, { hip: [-5, 26], lean: 2, curl: 14, head: 'down', gn: [2, 30], nh: 'open', loose: [16, 26, 40], near: 1, af: [6, 32], fn: [6, 0, 0], ff: [-10, 0, 6] }),
    k(5, { hip: [-5, 20.6], lean: 2, curl: 16, head: 'down', gn: [0, 25], nh: 'open', loose: [21, 9, 62], near: 1, af: [7, 26], fn: [5, 0, 10], ff: [-12, 0, 34] }),
    k(5, { hip: [-6, 13], lean: 4, curl: 18, head: 'down', gn: [-1, 17], nh: 'open', loose: [22, 4, 88], near: 1, af: [7, 19], fn: [-8, -1, 78], ff: [-19, -1, 78], kneel: 1, dust: [[4, 4], [-20, 3]] }),
    k(9, { hip: [-8, 11.6], lean: -6, curl: 16, head: 'up', gn: [-5, 13], nh: 'open', loose: [22, 3.6, 90], near: 1, af: [5, 15], fn: [-7, -1, 82], ff: [-18, -1, 82], kneel: 1 }),
    k(5, { hip: [-8, 11.4], lean: 26, curl: 22, head: 'out', gn: [6, 10], nh: 'open', loose: [22, 3.6, 90], near: 1, af: [12, 10], fn: [-8, -1, 82], ff: [-19, -1, 82], kneel: 1 }),
    k(5, { hip: [-9, 8.4], lean: 66, curl: 14, head: 'out', gn: [16, 3], nh: 'open', loose: [24, 3.6, 90], near: 0, af: [22, 4], fn: [-14, -1, 86], ff: [-24, -1, 86], dust: [[14, 4], [-2, 3]] }),
    k(5, { hip: [-10, 6.4], lean: 84, curl: 4, head: 'out', hq: 1, gn: [20, 2], nh: 'open', loose: [26, 3.6, 90], near: 0, af: [24, 3], fn: [-20, -1, 88], ff: [-30, -1, 88] }),
    k(30, { hip: [-10, 5.4], lean: 87, curl: 2, head: 'out', hq: 1, gn: [20, 2], nh: 'open', loose: [26, 3.6, 90], near: 0, af: [24, 2.4], fn: [-21, -1, 88], ff: [-31, -1, 88] }),
  ]) },
};
export const gate = { walk: [0, 3], oldTell: 2, oldBlow: 3 };
// the bolt: a hard-wood shaft, a steel head with the light on it, two gold vanes
const bolt = (L, c, a) => {
  const u = dir(a), n = [u[1], -u[0]], q = (s, t = 0) => add(add(c, u, s), n, t), ln = (a1, b1, col) => L.line(Math.floor(a1[0]), Math.floor(a1[1]), Math.floor(b1[0]), Math.floor(b1[1]), col);
  ln(q(-8), q(5), WOOD[4]); ln(q(-8, 1), q(5, 1), WOOD[2]);
  for (const t of [-2, 2.6]) { ln(q(-9, t), q(-5, t * 0.6), MU[4]); ln(q(-8, t * 0.7), q(-4, t * 0.4), MU[3]); }
  L.poly([q(5, -1.8), q(10, 0.4), q(5, 2.4)], (x, y) => ((x + 0.5 - c[0]) * n[0] + (y + 0.5 - c[1]) * n[1] < 0.6 ? STEEL[4] : STEEL[3]));
};
export const bakeKind = () => ({ clips: bakeClips(K, paint, clips), shots: { bolt: missile(16, bolt) } });
