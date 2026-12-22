// The Blinker's figure: the sly little duellist of the old atlas, drawn again. A soft violet cap with a great swept plume,
// long dark hair, a face all nose and chin with a waxed moustache, a violet doublet with one great pink puffed sleeve, black
// cuffs, a short pink cape off the shoulder, a skirted coat with a chequered gore and a gold hem, brown boots, and the dagger
// held low and forward. Small, quick, pleased with himself.
//   rig(p, P)      the joints of a pose; paint(st, f, pose) one key; IDLE, POSES the keys painted so far
// He is built on the robbers' body (../rogues/_men.mjs): bones under the clothes, light from the upper front.
import { lay, face, bodyOf, frameAt, shape, tube, rag, leg, legOf, armTo, finish, stamp, mk, key, at, down, add, sub, dir, len, clamp, lerp, R, Img, INK, PAL, SKIN, STEEL, GOLD } from '../rogues/_men.mjs';
import { strand } from '../servants/_springs.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG } = PAL;
export const K = { w: 7, h: 46 }, B = { TH: 12, SH: 11, UA: 8.4, FA: 8.6 };
export const VIO = HERO.scarf, ROSE = PH.rune, JET = PH.black, HOSE = PH.violet, BROWN = PH.leather, S = STEEL;
const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const FC = { k: INK, w: S[4], o: SKIN[0], 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], ...key({ abcde: [VIO, 0], hijl: [JET, 1], qQRY: [GOLD, 1] }),  };
// the head: a soft cap pushed back on the crown, a gold band, the hair falling past the ear, one bright eye under a cocked
// brow, the nose, the moustache turned up at its end, a tuft on the chin
export const HEAD = {
  level: mk(`
    ....bcccb.......
    ..bccdddddcb....
    .bcccdddedddcb..
    .abbccccddddddb.
    ..aabbbcccccccb.
    ..qqQQQRRRRRQQ..
    ..hijih23kk44...
    .hijlih2344kk4..
    .hijlih2344wk4..
    .hiijih234444454
    .hijihh123444445
    .hijjih12h34h2..
    ..hijih.12hh43..
    ..hijih.1234431.
    ..hiijh..12344..
    ...hijh...1hh...
    ....hih....h....`, FC, [6, 15]),
};
const GR = { k: INK, 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4] };
const HAND = {
  grip: mk(`
    .344..
    344554
    234123
    123454
    .12123
    ..234.`, GR, [1, 3]),
  hip: mk(`
    .233..
    233443
    123412
    .12343
    ..121.`, { ...GR, 5: SKIN[3], 4: SKIN[2], 3: SKIN[2], 2: SKIN[1] }, [1, 2]),
  spread: mk(`
    ....44..
    .23.3445
    2334....
    23344455
    1233....
    .1233344
    ..12....`, { ...GR, 5: SKIN[4] }, [1, 3]),
};
const SM = parse(`
  -.......
  --...+..
  .--..+..
  ..--....
  -..-....
  --....+.`);
const LEG = { cloth: HOSE, ci: 2, thigh: [[0, 3.8, 4], [0.5, 3.4, 3.4], [1, 2.9, 2.9]], calf: [[0, 2.8, 2.6], [1, 2, 2]], boot: BROWN, bi: 3, top: 0.12, shaft: [[0, 3, 2.8], [0.45, 3, 2.4], [1, 2.4, 2.3]], cuff: 3, cuffW: 0.8 };
export const IDLE = { hip: [-1, 23.6], lean: 0, curl: 4, head: 'level', an: [12.4, 24.4], knife: 88, af: [2, 21.6], bf: -1, hand: 'hip', fn: [6.4, 0, 0], ff: [-6.6, 0, 0], sw: 0, tw: 0,
  plume: [200, 236, 258, 268, 280, 300, 326], cape: [-60, -52, -50, -54, -62], hair: [-20, -12, -34] };
export const POSES = { IDLE, TELL: { hip: [-3.4, 19.4], lean: 20, curl: 12, hx: 0.6, an: [-17.6, 27.6], bn: -1, knife: 281, af: [16.4, 27.6], hand: 'spread', bf: 1, fn: [8.6, 0, 0], ff: [-11, 0, 14], sw: -1.4, tw: 1.4,
  plume: [206, 240, 262, 272, 280, 292, 310], cape: [-84, -72, -56, -44, -40], hair: [-34, -26, -40] } };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8 - p.tw, 11.4), SF = m(4.6 + p.tw * 0.6, 12);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(0.8 + (p.hx || 0), 13.4 + (p.hy || 0));
  const H = P([p.hip[0], -p.hip[1]]), sk = (x, y) => [H[0] + x + (p.sw || 0) * Math.max(0, -y) / 6 + (y > 0 ? (p.lean || 0) * y * 0.017 : 0), H[1] - y];   // the coat's skirts hang plumb from the belt, whatever he leans
  return { m, sk, hip, SN, SF, aN, aF, nk, lN: legOf(P, hip, 0.6, p.fn, B), lF: legOf(P, hip, -0.6, p.ff, B), brooch: add(nk, [3.4, -11]), nape: add(nk, [-3.4, -1]), pin: m(-3.6, 12.6) };
}
// ---- the plume: an ostrich feather along a line; its outer edge catches the light, the quill runs pale through it, the barbs
// hang from its under side in broad locks with a nick between each two
function feather(L, pts, prof, M, Q, o = {}) {
  const T = new Img(L.w, L.h), n = pts.length - 1, N = 90; let q = [];
  const cr = (i, t, c) => { const g = (k) => pts[clamp(k, 0, n)][c], p0 = i ? g(i - 1) : 2 * g(0) - g(1), p1 = g(i), p2 = g(i + 1), p3 = i + 2 <= n ? g(i + 2) : 2 * g(n) - g(n - 1); return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
  for (let j = 0; j <= N; j++) { const u = (j / N) * n, i = Math.min(n - 1, Math.floor(u)); q.push([cr(i, u - i, 0), cr(i, u - i, 1)]); }
  const w = (s) => { for (let i = 0; i + 1 < prof.length; i++) { const a = prof[i], b = prof[i + 1]; if (s <= b[0]) { const t = (s - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; } } return prof[prof.length - 1].slice(1); }, locks = o.locks || 7;
  for (let j = 0; j <= N; j++) { const s = j / N, a = q[Math.max(0, j - 3)], b = q[Math.min(N, j + 3)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [-d[1], d[0]], [up, lo] = w(s);
    for (let t = -lo; t <= up; t += 0.25) { const k = t < 0 ? -t / lo : t / up, x = Math.floor(q[j][0] + nn[0] * t), y = Math.floor(q[j][1] + nn[1] * t); let v;
      if (t >= 0) v = k > 0.55 ? 4 : 3; else { const u = s * locks - k * 0.55, f = u - Math.floor(u); if (k > 0.5 && f < 0.3 && s > 0.2 && s < 0.92) continue; v = k < 0.4 ? 3 : 2; if (f < 0.24 && k > 0.2) v = 1; else if (k > 0.72) v = f > 0.6 ? 2 : 1; }
      if (s > 0.74) v -= 1; if (s > 0.93) v -= 1; v = clamp(v, 0, 4); T.px(x, y, at(M, v)); } }
  for (let j = 4; j < N * 0.84; j++) T.px(Math.floor(q[j][0]), Math.floor(q[j][1]), Q);
  L.blit(T, 0, 0);
}
// the dagger, its fist at w: pommel, a gold cross-guard clear of the fingers, a leaf of steel with a lit edge and a real point
export const dagger = (L, w, a) => {
  const u = dir(a), n = [u[1], -u[0]], q = (s, t = 0) => add(add(w, u, s), n, t), up = n[1] < 0 || (Math.abs(n[1]) < 0.1 && n[0] > 0) ? 1 : -1, c0 = [Math.floor(w[0]) + 0.5, Math.floor(w[1]) + 0.5];
  for (let y = Math.floor(w[1] - 22); y <= w[1] + 22; y++) for (let x = Math.floor(w[0] - 22); x <= w[0] + 22; x++) { const d = [x + 0.5 - c0[0], y + 0.5 - c0[1]], s = d[0] * u[0] + d[1] * u[1], t = (d[0] * n[0] + d[1] * n[1]) * up; if (s < 5 || s > 15.6) continue; const h = s < 10.6 ? 1.55 : 1.55 - (s - 10.6) * 0.24; if (Math.abs(t) > h) continue; L.px(x, y, t > 0.5 ? S[4] : t > -0.5 ? S[s > 10.6 ? 4 : 3] : S[2]); }
  for (let t = -3; t <= 3; t++) { const r = q(5.2, t * up); L.px(Math.floor(r[0]), Math.floor(r[1]), GOLD[t > 0 ? 4 : t < -1 ? 2 : 3]); if (Math.abs(t) < 3) { const r2 = q(4.3, t * up); L.px(Math.floor(r2[0]), Math.floor(r2[1]), GOLD[t > 0 ? 3 : 2]); } }
  const b = q(-3); L.rect(R(b[0]) - 1, R(b[1]) - 1, 2, 2, GOLD[3]); L.px(R(b[0]) - 1, R(b[1]) - 1, GOLD[4]);
};
// the skirts' gold hem, two pixels deep, following the folds
function goldHem(L, Kk, y0, tone) { for (let x = 0; x < Kk.w; x++) { let b = -1; for (let y = Kk.h - 1; y >= y0; y--) if (Kk.a(x, y)) { b = y; break; } if (b < 0) continue; const v = tone(x); L.px(x, b, GOLD[v - 1]); L.px(x, b - 1, GOLD[v]); } }
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy;
  // the cape, short and lined with night: off the near shoulder and away behind him
  lay(st, (L) => {
    const c = strand(add(g.pin, [1, 0]), p.cape, 4.7);
    rag(L, c.map((q, i) => add(q, [0.6 + i * 0.4, 1 + i * 0.5])), [1.6, 2.6, 3, 2.8, 2.2, 1], HOSE, '112', [1, 0.94, 0.82]);
    rag(L, c, [1.6, 2.5, 3, 3, 2.5, 1.7], ROSE, '221333', [1, 0.94, 0.8, 0.76, 0.86, 0.94], { shade: (s) => (s < 0.12 ? -1 : 0) });
  });
  // the far arm: hand at his belt, or out before him
  lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3, 3], [0.5, 3.4, 3.2], [1, 2.4, 2.4]], ROSE, 1, { cap0: 2, cap1: 2 }); tube(L, aF.el, aF.wr, [[0, 2.2, 2.1], [0.5, 2, 1.9], [0.56, 2.7, 2.6], [1, 2.2, 2.2]], VIO, 1, { cap0: 2, mark: ({ s }) => (s > 0.52 ? [JET, 3] : 0) });
    stamp(L, HAND[p.hand], aF.wr);
  }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the skirted coat: four broad folds from the belt, the chequered gore between two of them, the gold hem
  lay(st, (L) => {
    const Kk = shape(L, sk, [[-5, 2.4, 1], [5.6, 2.4, 1], [7.2, -3], [10, -11, 1], [7, -12.8], [3.4, -12.2], [0.4, -13.4], [-3.6, -12.4], [-6.4, -13.6], [-9.4, -12.2, 1], [-6.6, -3]], VIO, 2, {
      planes: [[1, [[-8, 3], [-3.6, 3], [-5.2, -4], [-5.6, -13], [-11, -13]]], [3, [[3.4, 3], [5, 3], [8.4, -5], [10.6, -11], [6.6, -13], [5.6, -6]]], [4, [[5, 1], [6.4, -1], [9.4, -9], [8, -10.6], [6.6, -5]]], [1, [[2.6, 1], [3.4, 1], [6, -6], [6.4, -13], [4.4, -13], [4.4, -6]]], [3, [[-3.4, 2], [-2.2, 2], [-3, -6], [-3, -13], [-5, -13], [-4.8, -5]]]], top: 0, front: 0, back: -1, under: 0 });
    // the gore: whole squares of three, each row of them shifted with the fold it lies on, never redrawn
    { const [, Y0] = sk(0, 1.4); for (let v = 0; v < 5; v++) for (let u = 0; u < 2; u++) { const a = sk(-2.6 - v * 0.24, 1.4 - v * 3), x = R(a[0]) + u * 3, y = R(Y0) + v * 3; for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if (Kk.a(x + c, y + b)) L.px(x + c, y + b, (u + v) & 1 ? ROSE[u ? 3 : 2] : VIO[u ? 1 : 0]); } }
    const X = R(g.hip[0]); goldHem(L, Kk, R(g.hip[1]) + 4, (x) => { const d = x - X; return d < -6 ? 2 : d < -3 ? 3 : d < 3 ? (d === 0 ? 2 : 3) : d < 6 ? 2 : 4; });
  }, { sep: INK });
  // the doublet: violet, buttoned in gold up the front, a rose facing where it folds open
  lay(st, (L) => {
    shape(L, m, [[-3.6, 13.4], [0, 14.6], [4.4, 13.4], [6.2, 9.8], [5.6, 5], [4.8, 1.6, 1], [-4.4, 1.6, 1], [-4.6, 6], [-4.8, 10]], VIO, 2, { planes: [[1, [[-7, 15], [-2, 15], [-2.6, 7], [-1.6, 0], [-7, 0]]], [3, [[2, 15], [6, 13], [7, 9], [6, 1], [3, 1], [3.6, 8]]], [4, [[5, 12], [6.8, 9.6], [6, 6], [5.2, 8]]]], lines: [[1, [[2.4, 13], [3.2, 8], [2.6, 2]]]] });
    for (const y of [9, 6.4, 3.8]) { const q = m(3.8, y); L.rect(R(q[0]), R(q[1]), 2, 1, GOLD[4]); L.px(R(q[0]), R(q[1]) + 1, GOLD[2]); }
    shape(L, m, [[-5.2, 2.8, 1], [6, 2.8, 1], [6.2, 0.2, 1], [-5.2, 0.2, 1]], BROWN, 3, { sharp: 1, top: 1, under: -1, back: -1 });
    const b = m(3, 1.6), x = R(b[0]) - 1, y = R(b[1]) - 2; L.rect(x, y, 4, 3, GOLD[3]); L.hline(x, x + 3, y, GOLD[4]); L.rect(x + 1, y + 1, 2, 1, BROWN[0]);
  }, { sep: INK });
  // a falling collar of lace
  lay(st, (L) => shape(L, m, [[-3.8, 13.6], [0, 15.4], [4.6, 14.8], [6.6, 12.4], [5.6, 9.6], [3.6, 11.2], [1.6, 10.6], [-1, 11.6]], ROSE, 3, { planes: [[4, [[1.6, 16], [6, 15], [7.4, 12], [5, 10], [3.6, 12.6]]], [2, [[-5, 14], [0, 13.4], [1, 9], [-5, 9]]]], top: 0, under: 0, back: 0 }), { sep: INK });
  // hair, face, cap; and the plume over all of it
  lay(st, (L) => rag(L, strand(g.nape, p.hair, 3.5), [2.3, 2.7, 2.4, 0.8], JET, '2345', [0.94, 1, 0.9]), { sep: INK });
  face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => { feather(L, strand(g.brooch, p.plume, 4.5), [[0, 0.7, 0.7], [0.14, 1.3, 1.2], [0.4, 1.9, 2.8], [0.66, 2, 3.4], [0.88, 1.4, 2.4], [1, 0.4, 0.5]], VIO, ROSE[3]); }, { sep: INK, cast: 0 });
  lay(st, (L) => { const x = R(g.brooch[0]) - 1, y = R(g.brooch[1]) - 1; L.rect(x, y, 3, 3, GOLD[3]); L.rect(x + 1, y, 2, 2, ROSE[3]); L.px(x + 2, y, ROSE[4]); }, { sep: INK });
  // the near arm: a great puff to the elbow, slashed; a tight sleeve, a black cuff, the hand on the dagger
  const near = () => {
    lay(st, (L) => { dagger(L, add(aN.wr, dir(p.knife), 1.4), p.knife); }, { sep: INK });
    lay(st, (L) => {
      tube(L, aN.el, aN.wr, [[0, 2.4, 2.3], [0.52, 2, 2], [0.62, 2.8, 2.7], [1, 2, 2]], VIO, 3, { cap0: 2, mark: ({ s }) => (s > 0.6 ? [JET, s < 0.74 ? 4 : 2] : 0) });
      const a = (Math.atan2(aN.el[0] - aN.sh[0], aN.el[1] - aN.sh[1]) * 180) / Math.PI, F = frameAt(aN.sh, -a);
      shape(L, F, [[-3.2, 1.4], [0, 2.8], [3.2, 1.6], [4.4, -2], [4, -5.6], [1.8, -7.6], [-1.8, -7.6], [-3.8, -5.6], [-4.2, -2]], ROSE, 2, { planes: [[3, [[0, 4], [3.4, 3], [5.4, -2], [4.2, -6.4], [1.4, -8.4], [1.6, -3]]], [4, [[1.8, 1.8], [3.6, 0.6], [4.6, -2.4], [3.6, -4], [2.4, -1.8]]], [1, [[-6, -1], [-2.8, -1], [-2.4, -5.4], [-1.2, -8.4], [-6, -8.4]]]], lines: [[1, [[-1, 2.2], [-1.4, -2.4], [-0.6, -7]], VIO]], top: 0, under: -1 });
      const c = F(-0.4, 2.2); L.rect(R(c[0]) - 1, R(c[1]) - 1, 2, 2, GOLD[3]); L.px(R(c[0]), R(c[1]) - 1, GOLD[4]);
    }, { sep: INK });
    lay(st, (L) => stamp(L, HAND.grip, aN.wr), { sep: INK });
  };
  near();
  const t = add(aN.wr, dir(p.knife), 16.6), W = (q) => [q[0] - ox, q[1] - oy];
  if (p.glint) lay(st, (L) => { const x = R(t[0]), y = R(t[1]); L.rect(x - 2, y, 5, 1, S[4]); L.rect(x, y - 2, 1, 5, S[4]); });
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => S.slice(2).includes(c), tip: W(t), anch: { tailN: W(g.pin), tailF: W(add(g.hip, [-5, -1])), hood: W(g.nape), charms: W(g.sk(4.5, 0)) } });
}
