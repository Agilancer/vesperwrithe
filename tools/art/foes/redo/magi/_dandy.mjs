// The Blinker's figure: the sly little duellist of the old atlas, drawn again. A soft violet cap with a great swept plume,
// long dark hair, a face all nose and chin with a waxed moustache, a violet doublet with one great pink puffed sleeve, black
// cuffs, a short pink cape off the shoulder, a skirted coat with a chequered gore and a gold hem, brown boots, and the dagger
// held low and forward. Small, quick, pleased with himself.
//   rig(p, P)      the joints of a pose; paint(st, f, pose) one key of him; blink(st, f, pose) one key of his blink; clips: every
//                  key of every clip, the plume, the cape, the hair and the skirts run on springs between them
// He is built on the robbers' body (../rogues/_men.mjs): bones under the clothes, light from the upper front.
import { lay, face, bodyOf, frameAt, shape, tube, rag, leg, legOf, armTo, finish, stamp, mk, key, at, down, add, sub, dir, len, clamp, lerp, R, Img, INK, PAL, SKIN, STEEL, GOLD, onFloor, quarter, walkKey, puff, mirrored } from '../rogues/_men.mjs';
import { strand, whip } from '../servants/_springs.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG } = PAL;
export const K = { w: 7, h: 46 }, B = { TH: 12, SH: 11, UA: 8.4, FA: 8.6 };
export const VIO = HERO.scarf, ROSE = PH.rune, JET = PH.black, HOSE = PH.violet, BROWN = PH.leather, S = STEEL;
const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const FC = { k: INK, w: S[4], o: SKIN[0], 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], ...key({ abcde: [VIO, 0], hijl: [JET, 1], qQRY: [GOLD, 1] }),  };
// the head: a soft cap pushed back on the crown, a gold band, the hair falling past the ear, one bright eye under a cocked
// brow, the nose, the moustache turned up at its end, a tuft on the chin
const FACE = `
    .hijh23kk44...
    hijlh2344kk...
    hijlh2344wk4..
    hiijh23444454.
    hijih1234445..
    hijjh1h34h2...
    .hijih12hh4...
    .hijih.12344..
    .hiijh..1234..
    ..hijh...1h...`;
export const HEAD = {
  level: mk(`
    ...bcccb......
    .bccddddcb....
    bcccddeddcb...
    abbcccdddddb..
    .aabbbccccccb.
    .qqQQRRRRRQQ..` + FACE, FC, [4, 14]),
  // the cap gone: the hair lies flat to the skull
  bare: mk(`
    ...hiijih.....
    ..hijlljiih...
    .hijllljjiih..
    .hijljjiijih..
    .hijjih234h...` + FACE, FC, [4, 13]),
  up: mk(`
    ...bccb........
    .bccdddcb......
    bccddeddcQ.....
    bbccddddRQ.....
    abbcccdRR3.....
    .abbbcRR2kk4...
    .abqQQR2344kk..
    ..qqh2344wk454.
    .hiih23444445..
    .hijih2344h4...
    hijlih12hh43...
    hijlih124434...
    hijjih.123344..
    .hijih..12h4...
    ..hijh...1h....`, FC, [6, 13]),
  down: mk(`
    ...bcccb......
    .bccddddcb....
    bcccddeddccb..
    bbccccddddddb.
    hhbbbbccccccb.
    hiqqQQRRRRRQQ.
    hijhq12344R...
    hijlh1234kkk..
    hijlh12344wk..
    hiijh1234444..
    .hijih1234445.
    .hijjh1h33445.
    ..hijih12hh...
    ...hijh.1234..
    ....hih..1h...`, FC, [5, 13]),
};
// the same faces with the eye screwed shut
const shut = (h, y, x) => { const img = Img.from(h.img); img.px(x, y, SKIN[2]); img.px(x + 1, y, INK); img.px(x - 1, y, INK); return { img, piv: h.piv }; };
HEAD.lid = shut(HEAD.level, 8, 9); HEAD.wince = shut(HEAD.up, 7, 9); HEAD.wincing = shut(HEAD.down, 8, 10); HEAD.gone = shut(HEAD.bare, 7, 9); HEAD.lost = shut(HEAD.bare, 7, 9);
// the cap by itself, when it has left him
const CAP = mk(`
    ...bcccb......
    .bccddddcb....
    bcccddeddcb...
    abbcccdddddb..
    .aabbbccccccb.
    .qqQQRRRRRQQ..`, FC, [6, 5]);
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
  open: mk(`
    ..44.4.
    .344.44
    2344344
    2334444
    1233...
    .1233..`, GR, [1, 3]),
  spread: mk(`
    ...44..
    .23.344
    2334...
    2334455
    1233...
    .123344
    ..12...`, { ...GR, 5: SKIN[4] }, [1, 3]),
};
const SM = parse(`
  -.......
  --...+..
  .--..+..
  ..--....
  -..-....
  --....+.`);
const LEG = { cloth: HOSE, ci: 2, thigh: [[0, 3.8, 4], [0.5, 3.4, 3.4], [1, 2.9, 2.9]], calf: [[0, 2.8, 2.6], [1, 2, 2]], boot: BROWN, bi: 3, top: 0.12, shaft: [[0, 3, 2.8], [0.45, 3, 2.4], [1, 2.4, 2.3]], cuff: 3, cuffW: 0.8 };
export const IDLE = { hip: [-1, 23.6], lean: 0, curl: 4, head: 'level', an: [12.4, 24.4], knife: 88, af: [0, 21.6], bf: -1, hand: 'hip', fn: [6.4, 0, 0], ff: [-6.6, 0, 0], tw: 0, sa: 0, plume: [200, 236, 258, 268, 280, 300, 326], cape: [-60, -52, -50, -54, -62], hair: [-20, -12, -34], sw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.8 - p.tw, 11.4), SF = m(4.4 + p.tw * 0.6, 12);
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), B, p.bf ?? 1), nk = m(0.6 + (p.hx || 0), 13.4 + (p.hy || 0));
  const lN = legOf(P, hip, 0.6 + (p.hw || 0), p.fn, B), lF = legOf(P, hip, -0.6 - (p.hw || 0), p.ff, B), a = (p.sa * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a), sw = Math.tan((clamp(p.sw, -34, 34) * Math.PI) / 180);
  // the coat's skirts hang plumb from the belt whatever he leans (sa turns them with him when he is down), pushed out by the knees
  const kf = p.sa ? 1 : clamp((Math.max(lN.kn[0], lF.kn[0]) - hip[0] + 2.6) / 9.6, 1, 1.5), kb = p.sa ? 1 : clamp((hip[0] - Math.min(lN.an[0], lF.an[0]) + 1) / 11, 1, 1.35);
  const sk = (x, y) => { const d = clamp(-y / 12), X = x * (p.pinch || 1) * (1 + ((x > 0 ? kf : kb) - 1) * d) + sw * Math.max(0, -y) + (y > 0 && !p.sa ? p.lean * y * 0.017 : 0); return p.sa ? [hip[0] + X * ca + y * sa, hip[1] + X * sa - y * ca] : [hip[0] + X, hip[1] - y]; };
  const cap = p.cap && P([p.cap[0], -p.cap[1]]), up = p.head === 'up' || p.head === 'wince', dn = p.head === 'down' || p.head === 'wincing';
  return { m, sk, hip, SN, SF, aN, aF, nk, lN, lF, cap, brooch: cap ? add(cap, [2, -1.4]) : add(nk, up ? [2.6, -10.4] : dn ? [3.6, -10.4] : [3.6, -10.2]), nape: p.hq ? add(nk, [-1, -3]) : add(nk, [-3, -1]), pin: m(-3.6, 12.6), nod: up ? 20 : dn ? -16 : 0 };
}
// ---- the plume: an ostrich feather along a line; its outer edge catches the light, the quill runs pale through it, the barbs
// hang from its under side in broad locks with three nicks between them
// a feather is one clean thing: no speck of one tone inside another, no nub of a pixel or two on its crest
function tidy(T) {
  for (let n = 0; n < 2; n++) { const W = Img.from(T); for (let y = 1; y < T.h - 1; y++) for (let x = 1; x < T.w - 1; x++) { if (!W.a(x, y)) continue; const c = W.get(x, y), l = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([i, j]) => W.get(x + i, y + j)).filter((v) => v >>> 24); if (l.length > 2 && !l.includes(c) && ![[1, 1], [-1, 1], [1, -1], [-1, -1]].some(([i, j]) => W.get(x + i, y + j) === c)) T.px(x, y, l.sort((a, b) => l.filter((v) => v === b).length - l.filter((v) => v === a).length)[0]); } }
  for (let y = 1; y < T.h - 1; y++) for (let x = 1; x < T.w - 1; x++) { if (!T.a(x, y) || T.a(x, y - 1) || T.a(x - 1, y)) continue; let n = 1; while (T.a(x + n, y) && !T.a(x + n, y - 1)) n++; if (n < 3 && !T.a(x + n, y) && T.a(x - 1, y + 1) && T.a(x + n, y + 1)) for (let i = 0; i < n; i++) T.px(x + i, y, 0); }
}
const NOTCH = [0.4, 0.57, 0.72];   // three nicks between its barbs, at fixed places along the quill
function feather(L, pts, prof, M, Q, o = {}) {
  const T = new Img(L.w, L.h), n = pts.length - 1, N = 90; let q = [];
  const cr = (i, t, c) => { const g = (k) => pts[clamp(k, 0, n)][c], p0 = i ? g(i - 1) : 2 * g(0) - g(1), p1 = g(i), p2 = g(i + 1), p3 = i + 2 <= n ? g(i + 2) : 2 * g(n) - g(n - 1); return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
  for (let j = 0; j <= N; j++) { const u = (j / N) * n, i = Math.min(n - 1, Math.floor(u)); q.push([cr(i, u - i, 0), cr(i, u - i, 1)]); }
  const w = (s) => { for (let i = 0; i + 1 < prof.length; i++) { const a = prof[i], b = prof[i + 1]; if (s <= b[0]) { const t = (s - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; } } return prof[prof.length - 1].slice(1); }, thin = o.thin || 1;
  for (let j = 0; j <= N; j++) { const s = j / N, a = q[Math.max(0, j - 3)], b = q[Math.min(N, j + 3)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn = [-d[1], d[0]], [up, lo] = w(s).map((v) => v * thin);
    for (let t = -lo; t <= up; t += 0.25) { const e = lo + t, x = Math.floor(q[j][0] + nn[0] * t), y = Math.floor(q[j][1] + nn[1] * t); let v;
      if (t < 0 && lo > 2 && NOTCH.some((c) => Math.abs(s - c + e * 0.008) < 0.045 * (1 - e / 3.2))) continue;
      v = t >= 0 ? (t > up * 0.5 ? 4 : 3) : -t < lo * 0.42 ? 3 : e < 0.8 ? 1 : 2; if (s > 0.76) v -= 1; if (s > 0.93) v -= 1; T.px(x, y, at(M, clamp(v, 0, 4))); } }
  for (let j = 4; j < N * 0.8; j++) T.px(Math.floor(q[j][0]), Math.floor(q[j][1]), Q);
  tidy(T);
  L.blit(T, 0, 0);
}
// the dagger, its fist at w: pommel, a gold cross-guard clear of the fingers, a leaf of steel with a lit edge and a real point
export const dagger = (L, w, a, whole) => {
  const u = dir(a), n = [u[1], -u[0]], q = (s, t = 0) => add(add(w, u, s), n, t), up = n[1] < 0 || (Math.abs(n[1]) < 0.1 && n[0] > 0) ? 1 : -1, c0 = [Math.floor(w[0]) + 0.5, Math.floor(w[1]) + 0.5];
  for (let y = Math.floor(w[1] - 22); y <= w[1] + 22; y++) for (let x = Math.floor(w[0] - 22); x <= w[0] + 22; x++) { const d = [x + 0.5 - c0[0], y + 0.5 - c0[1]], s = d[0] * u[0] + d[1] * u[1], t = (d[0] * n[0] + d[1] * n[1]) * up; if (s < 5 || s > 12.8) continue; const h = s < 8.4 ? 1.55 : 1.55 - (s - 8.4) * 0.27; if (Math.abs(t) > h) continue; L.px(x, y, t > 0.5 ? S[4] : t > -0.5 ? S[s > 8.6 ? 4 : 3] : S[2]); }
  for (let t = -3; t <= 3; t++) { const r = q(5.2, t * up); L.px(Math.floor(r[0]), Math.floor(r[1]), GOLD[t > 0 ? 4 : t < -1 ? 2 : 3]); if (Math.abs(t) < 3) { const r2 = q(4.3, t * up); L.px(Math.floor(r2[0]), Math.floor(r2[1]), GOLD[t > 0 ? 3 : 2]); } }
  if (whole) L.poly([q(-3, 1.1), q(4, 1.1), q(4, -1.1), q(-3, -1.1)], BROWN[3]);
  const b = q(-3); L.rect(R(b[0]) - 1, R(b[1]) - 1, 2, 2, GOLD[3]); L.px(R(b[0]) - 1, R(b[1]) - 1, GOLD[4]);
};
// the skirts' gold hem, two pixels deep, following the folds
function goldHem(L, Kk, y0, tone) { for (let x = 0; x < Kk.w; x++) { let b = -1; for (let y = Kk.h - 1; y >= y0; y--) if (Kk.a(x, y)) { b = y; break; } if (b < 0) continue; const v = tone(x); L.px(x, b, GOLD[v - 1]); L.px(x, b - 1, GOLD[v]); } }
// a thin hard arc of air about c: two px where the point is, falling to one
const arc = (L, c, r, a0, a1) => { const n = Math.ceil(Math.abs(a1 - a0) * r * 0.03); for (let i = 0; i <= n; i++) { const t = i / n, q = add(c, dir(lerp(a0, a1, t)), r), x = Math.floor(q[0]), y = Math.floor(q[1]); L.px(x, y, HERO.smear[t > 0.4 ? 3 : 2]); if (t > 0.5) L.px(x, y + 1, HERO.smear[2]); } };
const DUST = [FG.birch[2], FG.birch[3], FG.birch[4]];
// the cape: one tail of rose cloth off the shoulder to one point, a fold down it that dies five pixels short of the hem
const capeOf = (st, L, root, a, upto = 1) => {
  const c = onFloor(st, strand(root, a, 4.9), 2.6), cl = (l) => l.map((e) => Math.min(e, upto));
  if (upto === 1) rag(L, onFloor(st, c.map((q, i) => add(q, [0.4 + i * 0.3, 1.2 + i * 0.3])), 1), [1.6, 2.6, 3, 2.6, 1.6, 0.3], HOSE, '112', [0.97]);
  rag(L, c, [2, 3, 3.4, 2.7, 1.4, 0.2], ROSE, '22333332', cl([1, 1, 1, 1]), { shade: (s, k) => (s < 0.1 ? -1 : k > 0.36 && k < 0.54 && s > 0.3 && s < 0.78 ? -2 : 0) });
};
const plumeOf = (st, L, q, a, l = 4.5) => feather(L, onFloor(st, strand(q, a, l), 1.5), [[0, 0.7, 0.7], [0.14, 1.3, 1.2], [0.4, 1.9, 2.8], [0.66, 2, 3.4], [0.88, 1.4, 2.4], [1, 0.4, 0.5]], VIO, ROSE[3], { thin: l < 4 ? 0.7 : 1 });
const pinOf = (L, q) => { const x = R(q[0]) - 1, y = R(q[1]) - 1; L.rect(x, y, 3, 3, GOLD[3]); L.rect(x + 1, y, 2, 2, ROSE[3]); L.px(x + 2, y, ROSE[4]); };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy;
  // the cape, short and lined with night: off the near shoulder and away behind him
  let CM = null; if (!p.wrap) lay(st, (L) => { capeOf(st, L, add(g.pin, [1, 0]), p.cape); CM = Img.from(L); });
  if (p.cap) { lay(st, (L) => stamp(L, CAP, g.cap)); lay(st, (L) => plumeOf(st, L, g.brooch, p.plume, p.pl), { sep: INK, cast: 0 }); lay(st, (L) => pinOf(L, g.brooch), { sep: INK }); }
  // the far arm: hand at his belt, or out before him
  if (!p.farless) lay(st, (L) => {
    tube(L, aF.sh, aF.el, [[0, 3, 3], [0.5, 3.4, 3.2], [1, 2.4, 2.4]], ROSE, 1, { cap0: 2, cap1: 2 }); tube(L, aF.el, aF.wr, [[0, 2.2, 2.1], [0.5, 2, 1.9], [0.56, 2.7, 2.6], [1, 2.2, 2.2]], VIO, 1, { cap0: 2, mark: ({ s }) => (s > 0.52 ? [JET, 3] : 0) });
    stamp(L, HAND[p.hand], aF.wr);
  }, { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the skirted coat: four broad folds from the belt, the chequered gore between two of them, the gold hem
  lay(st, (L) => {
    const Kk = shape(L, sk, [[-4.4, 2.4, 1], [4.8, 2.4, 1], [6.8, -3], [10, -11, 1], [7, -12.8], [3.4, -12.2], [0.4, -13.4], [-3.6, -12.4], [-6.4, -13.6], [-9.4, -12.2, 1], [-6.6, -3]], VIO, 2, {
      planes: [[1, [[-8, 3], [-3.6, 3], [-5.2, -4], [-5.6, -13], [-11, -13]]], [3, [[3.4, 3], [5, 3], [8.4, -5], [10.6, -11], [6.6, -13], [5.6, -6]]], [4, [[5, 1], [6.4, -1], [9.4, -9], [8, -10.6], [6.6, -5]]], [1, [[2.6, 1], [3.4, 1], [6, -6], [6.4, -13], [4.4, -13], [4.4, -6]]], [3, [[-3.4, 2], [-2.2, 2], [-3, -6], [-3, -13], [-5, -13], [-4.8, -5]]]], top: 0, front: 0, back: -1, under: 0 });
    // the gore: whole squares of three, each row of them shifted with the fold it lies on, never redrawn
    if (!p.sa) { const [, Y0] = sk(0, 1.4); for (let v = 0; v < 5; v++) for (let u = 0; u < 2; u++) { const a = sk(-2.6 - v * 0.24, 1.4 - v * 3), x = R(a[0]) + u * 3, y = R(Y0) + v * 3; for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if (Kk.a(x + c, y + b)) L.px(x + c, y + b, (u + v) & 1 ? ROSE[u ? 3 : 2] : VIO[u ? 1 : 0]); } }
    if (p.sa) { for (let v = 0; v < 4; v++) for (let u = 0; u < 2; u++) { const q = sk(-2 + u * 3, 0.4 - v * 3), x = R(q[0]), y = R(q[1]); for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if (Kk.a(x + b, y - c)) L.px(x + b, y - c, (u + v) & 1 ? ROSE[u ? 3 : 2] : VIO[u ? 1 : 0]); } for (let y = 0; y < Kk.h; y++) { let e = -1; for (let x = Kk.w - 1; x > g.hip[0] + 5; x--) if (Kk.a(x, y)) { e = x; break; } if (e > 0) { L.px(e, y, GOLD[2]); L.px(e - 1, y, GOLD[y & 2 ? 3 : 4]); } } }
    const X = R(g.hip[0]); if (!p.sa) goldHem(L, Kk, R(g.hip[1]) + 4, (x) => { const d = x - X; return d < -6 ? 2 : d < -3 ? 3 : d < 3 ? (d === 0 ? 2 : 3) : d < 6 ? 2 : 4; });
  }, { sep: INK });
  // the doublet: violet, buttoned in gold up the front, a rose facing where it folds open
  lay(st, (L) => {
    shape(L, m, [[-3.6, 13.4], [0, 14.6], [4.4, 13.4], [6.2, 9.8], [5, 5], [4.2, 1.6, 1], [-4, 1.6, 1], [-4.2, 6], [-4.8, 10]], VIO, 2, { planes: [[1, [[-7, 15], [-2, 15], [-2.6, 7], [-1.6, 0], [-7, 0]]], [3, [[2, 15], [6, 13], [7, 9], [6, 1], [3, 1], [3.6, 8]]], [4, [[5, 12], [6.8, 9.6], [6, 6], [5.2, 8]]]], lines: [[1, [[2.4, 13], [3.2, 8], [2.6, 2]]]] });
    for (const y of [9, 6.4, 3.8]) { const q = m(3.8, y); L.rect(R(q[0]), R(q[1]), 2, 1, GOLD[4]); L.px(R(q[0]), R(q[1]) + 1, GOLD[2]); }
    shape(L, m, [[-4.6, 2.8, 1], [5.2, 2.8, 1], [5.4, 0.2, 1], [-4.6, 0.2, 1]], BROWN, 3, { sharp: 1, top: 1, under: -1, back: -1 });
    const b = m(2.4, 1.6), x = R(b[0]) - 1, y = R(b[1]) - 2; L.rect(x, y, 4, 3, GOLD[3]); L.hline(x, x + 3, y, GOLD[4]); L.rect(x + 1, y + 1, 2, 1, BROWN[0]);
  }, { sep: INK });
  // a falling collar of lace
  lay(st, (L) => shape(L, m, [[-3.8, 13.6], [0, 15.4], [4.6, 14.8], [6.6, 12.4], [5.6, 9.6], [3.6, 11.2], [1.6, 10.6], [-1, 11.6]], ROSE, 3, { planes: [[4, [[1.6, 16], [6, 15], [7.4, 12], [5, 10], [3.6, 12.6]]], [2, [[-5, 14], [0, 13.4], [1, 9], [-5, 9]]]], top: 0, under: 0, back: 0 }), { sep: INK });
  // hair, face, cap; and the plume over all of it
  if (!p.headless) lay(st, (L) => rag(L, onFloor(st, strand(g.nape, p.hair, 3.5), 1.5), [2.1, 2.5, 2.2, 0.8], JET, '1232', [0.94, 1, 0.9]), { sep: INK });
  if (p.headless) ; else if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  if (!p.cap && !p.headless) { lay(st, (L) => plumeOf(st, L, g.brooch, p.plume, p.pl), { sep: INK, cast: 0 }); lay(st, (L) => pinOf(L, g.brooch), { sep: INK }); }
  // the cape's root runs on over the hair and his back to its clasp
  if (!p.wrap && !p.sa) lay(st, (L) => capeOf(st, L, add(g.pin, [1, 0]), p.cape, 0.29));
  // a hand thrown back over it stays before it
  if (!p.wrap && !p.sa && aF.wr[0] < g.pin[0] - 1 && aF.wr[1] < g.pin[1] - 1.5) lay(st, (L) => stamp(L, HAND[p.hand], aF.wr), { sep: INK });
  if (p.mid) p.mid(st, g);
  // the near arm: a great puff to the elbow, slashed; a tight sleeve, a black cuff, the hand on the dagger
  if (p.loose) lay(st, (L) => dagger(L, P([p.loose[0], -p.loose[1]]), p.loose[2], 1), { sep: INK });
  const near = () => {
    if (p.knife !== null) lay(st, (L) => { const u = dir(p.knife); dagger(L, add(aN.wr, u, 1.4 - 2.6 * (1 - Math.abs(u[0]))), p.knife, 1); }, { sep: INK });
    lay(st, (L) => {
      tube(L, aN.el, aN.wr, [[0, 2.4, 2.3], [0.52, 2, 2], [0.62, 2.8, 2.7], [1, 2, 2]], VIO, 3, { cap0: 2, mark: ({ s }) => (s > 0.6 ? [JET, s < 0.74 ? 4 : 2] : 0) });
      const a = (Math.atan2(aN.el[0] - aN.sh[0], aN.el[1] - aN.sh[1]) * 180) / Math.PI, F = frameAt(aN.sh, -a);
      shape(L, F, [[-3.2, 1.4], [0, 2.8], [3.2, 1.6], [4.4, -2], [4, -5.6], [1.8, -7.6], [-1.8, -7.6], [-3.8, -5.6], [-4.2, -2]], ROSE, 2, { planes: [[3, [[0, 4], [3.4, 3], [5.4, -2], [4.2, -6.4], [1.4, -8.4], [1.6, -3]]], [4, [[1.8, 1.8], [3.6, 0.6], [4.6, -2.4], [3.6, -4], [2.4, -1.8]]], [1, [[-6, -1], [-2.8, -1], [-2.4, -5.4], [-1.2, -8.4], [-6, -8.4]]]], lines: [[1, [[-1, 2.2], [-1.4, -2.4], [-0.6, -7]], VIO]], top: 0, under: -1 });
      const c = F(-0.4, 2.2); L.rect(R(c[0]) - 1, R(c[1]) - 1, 2, 2, GOLD[3]); L.px(R(c[0]), R(c[1]) - 1, GOLD[4]);
    }, { sep: INK });
    lay(st, (L) => stamp(L, p.knife !== null && dir(p.knife)[0] < -0.4 ? mirrored(HAND.grip) : HAND[p.nh || 'grip'], aN.wr), { sep: INK });
  };
  if (!p.armless) near();
  if (p.over) p.over(st, g);
  const W = (q) => [q[0] - ox, q[1] - oy], t = p.knife === null ? aN.wr : add(aN.wr, dir(p.knife), 14);
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => S.slice(2).includes(c) || c === HERO.smear[3], tip: W(t), anch: { tailN: W(add(g.pin, [-1, 1])), tailF: W(p.sa ? sk(-2, 0) : add(g.hip, [-4, -1])), hood: W(add(g.nape, [-1, 1])), charms: W(sk(4, 0.5)) },
    after: (I) => { if (CM) for (let i = 0; i < I.d.length; i++) if (I.d[i] === ROSE[4] && CM.d[i] && i % I.w < g.pin[0] - 1) I.d[i] = ROSE[3]; },
    air: p.arc || p.dust ? (L) => { if (p.arc) arc(L, P([p.arc[0], -p.arc[1]]), ...p.arc.slice(2)); if (p.dust) for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}

// ---------------------------------------------------------------- his blink: the cape swept round him, wound tight, drawn to a point; stars
export function starAt(L, q, r) { const X = Math.floor(q[0]), Y = Math.floor(q[1]), e = 0.62; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.pow(Math.abs(x), e) + Math.pow(Math.abs(y), e); if (d <= Math.pow(r, e) + 0.02) L.px(X + x, Y + y, d <= Math.pow(r * 0.42, e) + 0.02 ? ROSE[4] : d <= Math.pow(r * 0.8, e) ? ROSE[3] : ROSE[2]); } }
// the wound cape: turn over turn of it round him, each turn a lit face, a body and the dark under its edge, no two of one
// depth, curving round the form; the outline steps where one turn goes under the next, and a corner flies loose at the foot
const TURN = [[3, 2, 1, 0], [2, 1, 1, -1], [4, 2, 2, 0.8], [2, 2, 1, -0.7], [5, 2, 1, 0.4], [2, 1, 2, -0.9], [3, 2, 1, 0.3], [4, 2, 2, -0.6], [3, 2, 1, 0]];
function wound(L, c, h, w, lean = 0, o = {}) {
  const H = h / 2, z = clamp(h / 34, 0.62, 1), T = []; for (const [i, t] of TURN.entries()) for (const [n, v] of [[t[0], 3], [t[1], 2], [t[2], 1]]) for (let j = 0; j < Math.max(1, Math.round(n * z)); j++) T.push([v, t[3] * Math.min(1, w / 14), i]);
  const at2 = (d) => T[clamp(Math.floor(d), 0, T.length - 1)], W2 = w / 2, tilt = w * 0.17, bow = w * 0.15, prof = o.prof || [[0, 0.1], [0.2, 0.66], [0.42, 1], [0.66, 0.92], [0.86, 0.56], [1, 0.12]], wide = (v) => { for (let i = 0; i + 1 < prof.length; i++) if (v <= prof[i + 1][0]) return lerp(prof[i][1], prof[i + 1][1], (v - prof[i][0]) / (prof[i + 1][0] - prof[i][0])); return prof[prof.length - 1][1]; };
  if (o.corner) { const y = c[1] + H, x = c[0] - lean / 2; L.poly([[x - W2 * 0.7, y - h * 0.26], [x - W2 * 0.9 - o.corner, y - 1.5], [x - W2 * 0.4 - o.corner * 0.5, y - 2.5], [x + 1, y]], ROSE[2]); L.poly([[x - W2 * 0.7, y - h * 0.2], [x - W2 * 0.9 - o.corner + 1, y - 2], [x - W2 * 0.7, y - 4]], ROSE[1]); }
  for (let y = 0; y < h; y++) { const v = y / h, hw = wide(v) * W2, l = hw + at2(y - tilt)[1], r = hw + at2(y + tilt)[1], cx = c[0] + lean * (0.5 - v), Y = Math.floor(c[1] - H + y); for (let x = Math.ceil(cx - l - 0.5); x <= cx + r - 0.5; x++) { const u = clamp((x + 0.5 - cx) / (hw || 1), -1, 1); let t = at2(y + u * tilt - bow * (1 - u * u) + bow)[0]; if (u < -0.5) t = Math.max(1, t - 1); L.px(x, Y, ROSE[t]); } }
}
const STARS = { 3: [[-9, 40, 2], [10, 18, 2]], 4: [[0, 28, 7], [-11, 37, 3], [12, 33, 2], [7, 16, 3]], 5: [[-14, 41, 2], [15, 36, 3], [-9, 15, 3], [9, 11, 2]] };
export function blink(st, f, pose, v, late) {
  const P = st.P, off = [0, -300], gone = { tailN: off, tailF: off, hood: off, charms: off }, box = [-K.w, -K.h, 2 * K.w, K.h];
  // 0: out, the edge of it in his fist, thrown across and round; in, thrown open again behind him, the point already at you
  if (v === 0 && late) return paint(st, f, { ...IDLE, ...REST, hip: [-1, 22.6], lean: 3, curl: 6, an: [10.4, 24], knife: 90, wrap: 1, sw: 9, plume: [196, 226, 250, 264, 282, 306, 334], mid: (s2, g) => lay(s2, (L) => {
    const [x, y] = [g.pin[0] - s2.frame.ox, s2.frame.oy - g.pin[1]], F = (a, b) => P([x + a, -(b * (y / 35))]); shape(L, F, [[2.6, 36.4], [1.4, 32], [0, 24], [0.6, 15], [-1.6, 7.6, 1], [-6, 9], [-10.6, 6.4], [-19.6, 9.6, 1], [-15.4, 17], [-10.6, 27], [-3.4, 36]], ROSE, 2, { planes: [[3, [[3, 37], [1.6, 32], [0.4, 24], [1, 15], [-1.4, 7], [-4.6, 8], [-3, 17], [-2.4, 28]]], [1, [[-3, 30], [-1.8, 30], [-3.6, 18], [-5, 7], [-8, 7], [-5.6, 19]]], [3, [[-6, 30], [-4.6, 31], [-8.6, 17], [-11.4, 6], [-15.4, 7], [-10.6, 19]]], [1, [[-12, 24], [-9.6, 28], [-13.6, 17], [-17.6, 9], [-21, 9], [-16, 18]]]], top: 0, front: 0, back: -1, under: 0 });
    for (let X = 0; X < L.w; X++) for (let Y = L.h - 2; Y > g.pin[1] + 18; Y--) if (L.a(X, Y)) { if (!L.a(X, Y + 1)) L.px(X, Y, ROSE[1]); break; } }, { sep: INK }) });
  if (v === 0) return paint(st, f, { ...pose, wrap: 1, pinch: 0.72, over: (s2, g) => { lay(s2, (L) => {
    const F = (x, y) => P([x, -y]), h = pose.an; shape(L, F, [[-5.4, 35.6, 1], [0, 38], [h[0] - 1, h[1] + 2, 1], [h[0] + 1.6, 26], [h[0] - 1.6, 15], [6.4, 6.4, 1], [1.4, 7.6], [-4, 5.6], [-13.4, 8.6, 1], [-9.4, 14], [-8.6, 25]], ROSE, 2, { planes: [
      [3, [[1, 38.6], [h[0], h[1] + 2.4], [h[0] + 2.4, 26], [h[0] - 1, 15], [7, 6], [4, 6], [6.4, 17], [7.4, 27]]], [1, [[h[0] - 2, h[1]], [6.4, 27], [4.6, 17], [2.6, 6], [0.6, 6], [2.6, 18], [4.4, 28]]], [3, [[h[0] - 3, h[1] + 1], [1.6, 30], [-1.6, 18], [-3.4, 5], [-6.6, 5.6], [-3.6, 19], [-1.4, 32]]], [1, [[-6, 36], [-3.6, 36], [-5.4, 22], [-8.4, 6.6], [-14, 8], [-10, 15], [-9.4, 26]]]], top: 0, back: -1, under: 0 });
    for (let X = 0; X < L.w; X++) for (let Y = L.h - 2; Y > g.hip[1]; Y--) if (L.a(X, Y)) { L.px(X, Y, ROSE[1]); if (L.a(X, Y - 1)) L.px(X, Y - 1, ROSE[3]); break; } }, { sep: INK }); lay(s2, (L) => stamp(L, HAND.grip, g.aN.wr), { sep: INK }); } });
  const BODY = [[0, 0.5], [0.14, 0.78], [0.36, 1], [0.62, 0.94], [0.84, 0.66], [1, 0.4]];
  if (v === 1) return paint(st, f, { ...pose, wrap: 1, pinch: 0.6, armless: 1, ...(late ? { farless: 1, plume: [186, 206, 236, 272, 312, 350, 384], pl: 2.9 } : {}), over: (s2) => { lay(s2, (L) => wound(L, P([1, late ? -23.4 : -20.6]), late ? 37 : 31, 18, 2, { corner: late ? 4 : 6, prof: BODY }), { sep: INK }); } });
  const stars = STARS[v]; lay(st, (L) => { if (v === 2) wound(L, P([0, -26]), 38, 12, 3, { corner: 4 }); if (v === 3) wound(L, P([0, -28]), 21, 8, 2, { corner: 2.5 }); });
  if (v === 2 && !late) lay(st, (L) => plumeOf(st, L, P([2, -42]), [226, 262, 288, 316, 344]), { sep: INK, cast: 0 });
  if (stars) lay(st, (L) => { for (const [x, y, r] of stars) starAt(L, P([x, -y]), r); });
  return finish(st, { foot: 60, body: box, keep: () => true, tip: [0, -28], anch: gone });
}

// ---------------------------------------------------------------- the springs, and every clip key by key
const REST = { plume: [200, 236, 258, 268, 280, 300, 326], cape: [-60, -52, -50, -54, -62], hair: [-20, -12, -34] };
const spring = (cl, loop, o = {}) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), rt = (n, a) => gs.map((g, j) => ({ p: g[n], a: a(cl[j].p, g) })), wave = (k, w, u) => (j, i) => k * Math.sin(j * w + i * u);
  const a = whip(rt('brooch', (p, g) => g.nod + (p.pa || 0)), dur, { rest: REST.plume, k: 0.3, g: 0.06, c: 0.26, l: 11, loop, wind: loop ? wave(0.012, (2 * Math.PI) / cl.length, -0.7) : null });
  const b = whip(rt('pin', (p) => (p.ca || 0) + (o.ca || 0)), dur, { rest: REST.cape, k: 0.17, g: 0.06, c: 0.2, l: 9, loop, wind: loop ? wave(0.016, (2 * Math.PI) / cl.length, -0.8) : null });
  const c = whip(rt('nape', (p, g) => g.nod * 0.5 + (p.ha || 0)), dur, { rest: REST.hair, k: 0.2, g: 0.12, c: 0.24, l: 8, loop });
  const d = whip(rt('hip', () => 0), dur, { rest: [0, 0], k: 0.16, g: 0.16, c: 0.22, l: 7, loop });
  // the cape is one short cloth: it bends a little along its length and droops at its end when it flies, it never doubles back on itself or swings before him
  const one = (q) => { const o = [], sag = clamp((-q[0] - 60) / 4, 0, 6); for (const [i, v] of q.entries()) o.push(i ? clamp(Math.min(v, -12), o[i - 1] + (sag > 1 ? sag : -7), o[i - 1] + 12) : clamp(v, -94, -26)); return o; };
  return cl.map((k, j) => ({ ...k, p: { plume: a[j], cape: one(b[j]), hair: c[j], sw: d[j][1] + (k.p.sx || 0), ...k.p } }));
};
const k = (dur, p) => ({ dur, p }), WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
const step = (j, x) => { const w = walkKey(j, 4.4, 0.4, -0.4, 0.9), c = WK[j] / 2; return { ...w, tw: -c * 0.9, hip: [0, 22.6 + [-0.6, 0, 0.9, 0.6, -0.6, 0, 0.9, 0.6][j]], hy: [0.5, 0, -0.5, 0, 0.5, 0, -0.5, 0][j], ...x(c, j) }; };
const COIL = { hip: [-3.4, 19.4], lean: 20, curl: 12, hx: 0.6, an: [-17, 27.4], bn: -1, knife: 281, af: [16.4, 27.6], hand: 'spread', bf: 1, fn: [8.6, 0, 0], ff: [-11, 0, 14], tw: 1.4, ca: -14, hair: [-64, -48, -42] };
const CAST = { hip: [-1.4, 18.4], lean: 8, curl: 14, head: 'down', an: [16, 26.6], bn: 1, knife: 8, af: [-9, 36], bf: -1, hand: 'open', fn: [8, 0, 0], ff: [-8.6, 0, 10], ca: -52, hair: [-48, -36, -36] };
export const clips = {
  // he breathes, turns the point of the dagger over, and lets one eyelid drop
  idle: { loop: 1, keys: spring([0, 1, 2, 3, 4, 5, 6, 7].map((j) => { const b = [0, 0.3, 0.8, 1, 0.9, 0.5, 0.1, 0][j]; return k(6, { hip: [-1 + b * 0.3, 23.6 - b], curl: 4 + b * 2, hy: [0, 0, -0.4, -0.7, -0.5, 0, 0.3, 0.2][j], an: [12.4 + [0, 0.2, 0.6, 0.8, 0.4, 0, -0.2, -0.2][j], 24.4 - b * 0.9 + [0, 0, 0.6, 1.2, 1, 0.4, 0, 0][j]], knife: 88 + [0, 5, 12, 15, 9, 0, -5, -3][j], af: [0, 21.6 - b], head: j === 6 ? 'lid' : 'level' }); }), true) },
  // a quick low scuttle, the point always at you
  walk: { loop: 1, keys: spring([0, 1, 2, 3, 4, 5, 6, 7].map((j) => k(4, step(j, (c) => ({ lean: 9, curl: 7, an: [13.6 - c * 1.6, 25.6], knife: 90 + c * 5, af: [1 + c * 5, 22.4], bf: -1 })))), true, { ca: -20 }) },
  back: { loop: 1, keys: spring([0, 7, 6, 5, 4, 3, 2, 1].map((j) => k(4, step(j, (c) => ({ lean: -5, curl: 8, an: [14.4 - c, 28], knife: 104 + c * 3, af: [-1 - c * 3, 22], bf: -1 })))), true, { ca: 22 }) },
  jump: { keys: spring([
    k(4, { hip: [-1, 17], lean: 16, curl: 14, head: 'down', an: [10, 18], knife: 74, af: [9, 17], bf: 1, hand: 'open', fn: [6.4, 0, 0], ff: [-7, 0, 12] }),
    k(4, { hip: [0, 26.6], lean: 3, curl: 2, head: 'up', an: [13, 32], knife: 104, af: [-9, 36], bf: -1, hand: 'open', fn: [6, 8, 6], ff: [-6, 3, 44], ca: 34 }),
    k(4, { hip: [0, 25], lean: 4, curl: 8, head: 'level', an: [12, 33], knife: 110, af: [-10, 38], bf: -1, hand: 'open', fn: [8, 5, -12], ff: [-4, 9, 18], ca: -50, pa: 14 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 15.6], lean: 20, curl: 15, head: 'down', an: [12, 15], knife: 76, af: [12, 12], bf: 1, hand: 'open', fn: [8.4, 0, 0], ff: [-9, 0, 10], ca: -40, dust: [[-14, 2.6], [15, 2.6]] }),
    k(5, { hip: [-0.6, 20.4], lean: 9, curl: 10, an: [12.4, 21.4], knife: 82, af: [6, 19], fn: [7.4, 0, 0], ff: [-7.6, 0, 0] }),
  ]) },
  // the dagger drawn back low behind him, the empty hand taking your measure (held); a lunge off the back foot, and through
  attack: { live: [4, 5], keys: spring([
    k(3, { hip: [-2, 22.4], lean: 5, curl: 7, an: [6, 22], knife: 40, af: [9, 24], bf: 1, hand: 'open', tw: 0.4 }),
    k(3, { hip: [-3, 20.6], lean: 14, curl: 10, an: [-10, 21], bn: -1, knife: -42, af: [14, 26.4], bf: 1, hand: 'spread', tw: 1.2, fn: [7.8, 0, 0], ff: [-9.4, 0, 6], hair: [-58, -44, -40] }),
    k(5, { ...COIL, hip: [-3, 19.8], an: [-16.4, 26.6], knife: 283 }), k(5, { ...COIL, hip: [-4, 19], an: [-18, 28], af: [16.8, 28.2], hy: -0.5 }),
    k(3, { hip: [4, 20], lean: 22, curl: 9, an: [24.4, 29.6], bn: 1, knife: 90, af: [-6, 26], bf: -1, hand: 'hip', tw: -2, fn: [15, 0, 0], ff: [-10, 0, 26] }),
    k(4, { hip: [6.4, 18.8], lean: 28, curl: 9, an: [30.4, 27], bn: 1, knife: 89, af: [-7, 27], bf: -1, hand: 'hip', tw: -2.4, fn: [16, 0, 0], ff: [-10, 0, 34] }),
    k(5, { hip: [-2.6, 20.6], lean: 9, curl: 10, an: [16.4, 25.4], knife: 84, af: [2, 21], tw: -0.6, fn: [10, 4.2, -16], ff: [-9, 0, 0] }),
    k(5, { hip: [0.6, 22.6], lean: 6, curl: 6, an: [14.6, 24.4], knife: 86, fn: [8, 0, 0], ff: [-7.6, 0, 0], plume: [196, 228, 254, 270, 286, 306, 332] }),
  ]) },
  // the dagger tossed over and caught point down, the cape flung wide behind him (held): he is about to be somewhere else
  feint: { keys: spring([
    k(3, { hip: [-1, 22], lean: 3, curl: 8, an: [13, 28], knife: null, nh: 'open', loose: [14, 41, 40], af: [-4, 28], bf: -1, hand: 'open', ca: -20 }),
    k(4, { hip: [-1.2, 20], lean: 6, curl: 11, an: [14, 32], knife: null, nh: 'open', loose: [16, 47, 200], af: [-8, 33], bf: -1, hand: 'open', fn: [7, 0, 0], ff: [-8, 0, 6], ca: -42 }),
    k(7, { ...CAST }), k(7, { ...CAST, hip: [-1.6, 17.8], an: [16.6, 27.6], knife: 2, af: [-10, 37.4], hy: -0.4 }),
    k(4, { hip: [-1, 18.6], lean: 6, curl: 12, head: 'level', an: [14.6, 25.6], knife: 24, af: [-6, 34], bf: -1, hand: 'open', fn: [6, 0, 0], ff: [-7, 0, 4], ca: -30 }),
  ]) },
  hurt: { keys: spring([
    k(4, { hip: [-3, 23], lean: -13, curl: -8, head: 'wince', an: [13, 29], knife: 128, af: [-9, 34], bf: -1, hand: 'open', fn: [7, 3, -18], ff: [-7, 0, 0], tw: -0.6 }),
    k(4, { hip: [-5.4, 20.8], lean: -19, curl: -7, head: 'wince', an: [11, 32], knife: 152, af: [-13, 37], bf: -1, hand: 'open', fn: [5, 4, -26], ff: [-10, 0, 0], tw: -0.8 }),
    k(4, { hip: [-5, 19.6], lean: 10, curl: 18, head: 'wincing', an: [10, 20], knife: 60, af: [4, 23], bf: 1, hand: 'hip', fn: [4, 0, 0], ff: [-10.6, 0, 0], tw: 0.6 }),
    k(4, { hip: [-3.4, 21.6], lean: 7, curl: 12, head: 'down', an: [11.4, 22.4], knife: 74, af: [0, 21], fn: [5, 0, 0], ff: [-9, 0, 0], plume: [180, 196, 226, 252, 274, 300, 330] }),
    k(4, { hip: [-1.6, 23.2], plume: [186, 220, 250, 268, 286, 308, 334], lean: 2, curl: 6, an: [12.2, 24], knife: 84, fn: [6, 0, 0], ff: [-7.4, 0, 0] }),
  ]) },
  // the blow takes the cap off him; he goes over backward and lies at his length, the cap come down beside his head
  death: { keys: spring([
    k(4, { hip: [-3, 23], lean: -14, curl: -8, head: 'wince', an: [13, 30], knife: 130, af: [-9, 35], bf: -1, hand: 'open', fn: [7, 3, -18], ff: [-7, 0, 0] }),
    k(4, { hip: [-5, 21.4], lean: -22, curl: -6, head: 'gone', cap: [-15, 48], pa: 20, an: [10, 36], knife: null, nh: 'open', loose: [17, 46, 170], af: [-13, 38], bf: -1, hand: 'open', fn: [6, 5, -28], ff: [-10, 0, 0] }),
    k(5, { hip: [-7, 15.4], lean: -34, curl: -2, head: 'gone', cap: [-24, 52], pa: 30, an: [6, 31], knife: null, nh: 'open', loose: [21, 38, 60], af: [-14, 34], bf: -1, hand: 'open', fn: [8, 5, -30], ff: [-7, 0, 20] }),
    k(5, { hip: [-8, 8.6], lean: -56, curl: 0, head: 'gone', hq: 0, cap: [-31, 46], pa: 34, an: [-2, 26], knife: null, nh: 'open', loose: [26, 19, -20], af: [-4, 30], bf: 1, hand: 'open', fn: [12, 6, -40], ff: [6, 3, -20], sa: -50 }),
    k(5, { hip: [-8, 6.6], lean: -84, curl: 0, head: 'gone', hq: 3, cape: [40, 80, 90, 92, 90], cap: [-38, 30], pa: 20, an: [-12, 22], knife: null, nh: 'open', loose: [29, 3.4, 96], af: [-24, 21], bf: 1, hand: 'open', fn: [14, 9, -60], ff: [11, 5, -60], sa: -80, dust: [[-30, 3], [-4, 2.6]] }),
    k(5, { hip: [-8, 6], lean: -88, curl: 0, head: 'gone', hq: 3, cape: [40, 80, 90, 92, 90], cap: [-42, 12], pa: 0, an: [-10, 9], knife: null, nh: 'open', loose: [30, 2, 92], af: [-30, 12], bf: 1, hand: 'open', fn: [15, 4, -78], ff: [14, 2, -80], sa: -88 }),
    ...[[5, 6], [6, 5], [7, 5], [17, 5]].map(([d, y], i) => k(d, { hip: [-8, 5.6], lean: -89, curl: 0, head: 'gone', hq: 3, cape: [40, 80, 90, 92, 90], cap: [-43, 1.4 + (i ? 0 : 1.6)], pa: [-6, 4, 0, 0][i], an: [-6, y - 2], knife: null, nh: 'open', loose: [30, 2, 92], af: [-33, y - 0.6], bf: 1, hand: 'open', fn: [15, 1, -84], ff: [15.6, 0, -86], sa: -89 })),
  ]) },
};
export const FOLD = { hip: [-0.6, 21], lean: 3, curl: 9, an: [12, 33], knife: null, af: [2, 20], fn: [3.4, 0, 0], ff: [-3.8, 0, 0], tw: -0.8, ...REST };
