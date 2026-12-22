// The Hanging Legionnaire (Black Procession 3, the Barbican of Phobos). A soldier of a legion older than the city,
// hanged from the gate vault in his harness and never cut down: banded bronze gone to verdigris with the bare metal
// worn back along its edges, a crested helm bowed on a broken neck, drowned flesh, one ember in the dark of the socket,
// a heavy sabre. Form 1 hangs by the neck (the rope runs on up to the vault at run time); the first blow that hurts
// him parts the rope and form 2 fights on foot with the noose still round his neck. His cloak, the crest's tail, the
// belt straps and the cut rope's end are runtime cloth (src/foes/procession_arts/p03.js): only their hoists are here.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, rivets, engrave, drape, smear, angOf, ikp, add, sub, dir, at, mix, dim, grid, inlay, R, sin, cos, abs, min, max, hypot, PI, PAL, Img, clamp, lerp } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Legionnaire leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { PHOBOS: PH, ENV, HERO, ZOMBIE: Z } = PAL;
const VERD = [ENV.verdigris[0], ENV.bronze[2], ENV.bronze[3], ENV.bronze[4], ENV.bronze[5], ENV.bronze[6]];   // the patina, and the bare bronze on a worn edge
const BRONZE = ENV.bronze, RUST = Z.rust, LEATH = PH.leather, ROPE = PH.rope, STEEL = HERO.steel, TUNIC = PH.blood.slice(0, 5), SMEAR = PH.smear;
const FLESH = Z.fleshB;   // ash-lilac dead skin: nothing of the patina's green in it
const FIRE = ENV.flame, D2R = PI / 180;
const KEEP = new Set([FIRE[0], FIRE[1], FIRE[2], FIRE[3], FIRE[4], PH.bone[3], PH.bone[4], PH.drowned[0], Z.fleshB[4], ...SMEAR]);

// ---------------------------------------------------------------- the build (px): a gaunt man a little over Straker
const TORSO = 19, TH = 18.5, SHN = 17.5, UA = 10, FA = 9.5, PIV = 330, LROPE = 254, TALL = 36 / 33, STUB = 46, BLADE = 34;

export const plan = {
  classes: { noose: 'chant', gyre: 'heavy', riposte: 'snap' },
  distances: { pendulum: 0, saber: 0, riposte: 24, noose: 0, gyre: 0 },   // (the first one swung and chopped from where he hung or stood)
  stride: 3,
  clips(make) {
    make('drop', 9, [3, 3, 3, 4, 6, 4, 4, 4, 3], () => ({}));     // cut down: the fall, the landing, the rise to guard
    make('parry', 6, [2, 3, 5, 4, 3, 3], () => ({}));             // the blade thrown up across the body, then drawn back to thrust
  },
};

// ---------------------------------------------------------------- the head: hand-pixelled, three tilts
// a b c d e: the helm's patina dark to light; p q r s: its bronze (brow band, crest box, the cheek guard's rim);
// m n M N: the horsehair crest; f g h i: dead flesh; k K: teeth; x: the dark of a socket; o O: the ember in it
const LEVEL = [
  '..........NPN.PP....',
  '.......NNMNPMNPPN...',
  '.....NNMNNMNNMNPMPn.',
  '....MNMNNMNNMNNMNPn.',
  '...MNNMNNMNNMNNMNNn.',
  '..mMNMMNMMNMMNMMNMn.',
  '.mMnMnMMnMMnMMnMMn..',
  '.mmn.mpqqrrrrrrsq...',
  '......bccdddddeec...',
  '.....abccddddddeec..',
  '....abbccdddddddedc.',
  '....abccddddddddedc.',
  '...aabccdddddddddcb.',
  '...apqqrrrrrrrrrrsss',
  '..aabbbccqxxxxoOhhi.',
  '..aabbccdqfxxxghiii.',
  '..aabbccdqfghhxghi..',
  '...a.abccqgKkKkKki..',
  '......abcqfghhhhg...',
  '........bqffgggg....',
];
// a tilt is the same head set down row by row on a slant (never a turned bitmap), with the rows that change redrawn
const tilt = (rows, sh) => { const lo = min(...sh), w = 20 + max(...sh) - lo, n = rows.length; return { rows: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), pivot: [10 + sh[n - 1] - lo, n - 1], crest: [1 + sh[7] - lo, 8] }; };
const HEADS = {
  level: { rows: LEVEL, pivot: [10, 19], crest: [1, 8] },
  // bowed on the broken neck: the crown comes forward, the peak drops over the eye, the chin goes to the chest
  bow: tilt([...LEVEL.slice(0, 12),
    '...aabccddddddddddcb',
    '...apqqrrrrrrrrrrrss',
    '..aabbbccqqxxxxxpqss',
    '..aabbccdqfxxoOghi..',
    '..aabbccdqfghxghi...',
    '...a.abccqgKkKkK....',
    '......abcqfghhg.....',
    '........bqffgg......'], [6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -2, -2]),
  // thrown back: the crest goes behind, the jaw hangs open
  loll: tilt([...LEVEL.slice(0, 18),
    '......abcqfxxxxxx...',
    '.......abqgKkKkKg...',
    '........bqffgggg....'], [-7, -6, -6, -5, -5, -4, -4, -3, -3, -2, -2, -1, -1, 0, 0, 1, 1, 2, 2, 3, 3]),
};
const HEADPAL = (hot) => ({ a: VERD[0], b: VERD[1], c: VERD[2], d: VERD[3], e: VERD[4], p: BRONZE[3], q: BRONZE[4], r: BRONZE[5], s: BRONZE[6],
  m: PH.blood[1], n: PH.blood[2], M: PH.blood[3], N: PH.blood[4], P: PH.blood[5], f: FLESH[1], g: FLESH[2], h: FLESH[3], i: FLESH[4], k: PH.bone[3], K: PH.bone[4], x: PH.drowned[0],
  o: hot ? FIRE[2] : FIRE[0], O: hot ? FIRE[4] : FIRE[1] });
for (const h of Object.values(HEADS)) { h.cold = grid(h.rows, HEADPAL(false)); h.hot = grid(h.rows, HEADPAL(true)); }
const fistOf = (Fp) => grid(['.ih.', 'ihhg', 'hhgf', '.gf.'], { i: Fp[4], h: Fp[3], g: Fp[2], f: Fp[1] });
const FIST = fistOf(FLESH), FISTF = fistOf(dim(FLESH, 1));

// ---------------------------------------------------------------- the skeleton
// p: hang (th the rope's angle, drop px fallen) or hip [x, y]; lean (deg, + forward); tw (-1..1, + turns his chest to
// us); legs fn / ff [x, y, pitch] ankle targets, or ln / lf [thigh, knee, pitch] angles; arms hn / hf hand targets from
// their shoulders (grip: the far hand holds the rope that far above the knot); w the sabre's rig angle; head, eye
function solve(p) {
  const up = dir(180 - p.lean), fw = [-up[1], up[0]], tw = p.tw || 0;
  let nb, hip, knot, ropeTop = null, ru = dir(p.th || 0);
  if (p.hang) { knot = [LROPE * ru[0], -PIV + LROPE * ru[1] + (p.drop || 0)]; ropeTop = [knot[0] - ru[0] * STUB, knot[1] - ru[1] * STUB]; nb = at(knot, 3, 2); hip = add(nb, up, -TORSO); }
  else { hip = [p.hip[0], p.hip[1] * TALL]; nb = add(hip, up, TORSO); knot = add(add(nb, up, 1.2), fw, -4.5); }
  const shN = add(add(hip, up, TORSO - 2.5), fw, -2.5 - tw * 2.5), shF = add(add(hip, up, TORSO - 3), fw, 3 + tw * 2.5);
  const hpN = add(hip, fw, -1.5 - tw), hpF = add(hip, fw, 2 + tw);
  const legOf = (h, ik, an) => { if (an) { const kn = add(h, dir(an[0]), TH); return { h, k: kn, a: add(kn, dir(an[0] - an[1]), SHN), pitch: an[2] ?? 58 }; } const r = ikp(h, [ik[0], ik[1]], TH, SHN, -1); return { h, k: r.mid, a: r.end, pitch: ik[2] || 0 }; };
  const armOf = (s, t) => { const r = ikp(s, add(s, t), UA, FA, t[0] < -3 && t[1] > -5 ? -1 : 1); return { s, e: r.mid, h: r.end }; };
  const grip = p.hang && p.grip > 0.5 ? add(knot, ru, -(p.gripAt || 15)) : null;
  const aN = armOf(shN, p.hn), aF = armOf(shF, grip ? sub(grip, shF) : p.hf);
  const wu = dir(p.w), wn = [-wu[1], wu[0]], tip = add(add(aN.h, wu, BLADE + 3), wn, -5.5), cut = add(add(aN.h, wu, (BLADE + 3) * 0.7), wn, -2.6);
  const hp = add(add(add(nb, up, 4), fw, 1), [p.hx || 0, p.hy || 0]);
  return { up, fw, tw, nb, hip, knot, ropeTop, ru, shN, shF, hpN, hpF, lN: legOf(hpN, p.fn, p.ln), lF: legOf(hpF, p.ff, p.lf), aN, aF, tip, cut, hp, grip };
}
const blendP = (A, B, t) => { const o = {}; for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[k], b = B[k]; o[k] = a === undefined || a === null ? b : b === undefined || b === null ? a : typeof a === 'number' && typeof b === 'number' ? a + (b - a) * t : Array.isArray(a) && Array.isArray(b) ? a.map((v, i) => v + ((b[i] ?? v) - v) * t) : t < 0.5 ? a : b; } return o; };

// ---------------------------------------------------------------- the parts
// hemp, three strands: a lit strand, a mid one and a shaded one, the twist a dark tick that climbs across them. The
// tick is set by the height above the floor, so the rope the game draws on up to the vault carries on from this one.
function rope(L, a, b, oy) {
  const y0 = R(min(a[1], b[1])), y1 = R(max(a[1], b[1]));
  for (let y = y0; y <= y1; y++) { const t = (y - a[1]) / ((b[1] - a[1]) || 1), x = R(a[0] + (b[0] - a[0]) * clamp(t)), i = (((oy - y) % 4) + 4) % 4;
    L.px(x - 1, y, i === 0 ? ROPE[1] : ROPE[2]); L.px(x, y, i === 1 ? ROPE[1] : ROPE[3]); L.px(x + 1, y, i === 2 ? ROPE[1] : ROPE[4]); }
}
// a ring of rope (the noose he throws): rx, ry about c, two pixels thick
function ring(L, c, rx, ry, Rp = ROPE) {
  const cx = R(c[0]), cy = R(c[1]);
  for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) {
    const u = (x * x) / (rx * rx) + (y * y) / (ry * ry), ix = max(0.6, rx - 2.4), iy = max(0.6, ry - 2.2), v = (x * x) / (ix * ix) + (y * y) / (iy * iy);
    if (u > 1.05 || v <= 1) continue; const k = Math.floor(((Math.atan2(y, x) / PI) * 0.5 + 0.5) * (rx + ry) * 1.1);
    L.px(cx + x, cy + y, k % 3 === 0 ? Rp[1] : y < 0 ? Rp[4] : y > ry * 0.5 ? Rp[2] : Rp[3]); }
}
// the sabre in its own frame: s from the fist toward the point, the edge on the side a quarter turn clockwise of it
function sabre(L, J) {
  const cv = (s) => -5.5 * ((s - 3) / BLADE) ** 2, hw = (s) => { const q = (s - 3) / BLADE; return 1.7 + 0.9 * min(1, q / 0.7); };
  const ed = (s) => { const q = (s - 3) / BLADE; return q < 0.8 ? 1 : 1 - 2 * ((q - 0.8) / 0.2) ** 1.5; };
  const poly = []; const N = 16;
  for (let i = 0; i <= N; i++) { const s = 3 + (BLADE * i) / N; poly.push(J.at(s, cv(s) - hw(s))); }
  for (let i = N; i >= 0; i--) { const s = 3 + (BLADE * i) / N; poly.push(J.at(s, cv(s) + hw(s) * ed(s))); }
  L.poly(poly, (x, y) => { const [s, t] = J.st(x, y), dE = cv(s) + hw(s) * ed(s) - t, dS = t - (cv(s) - hw(s)); return dE < 1.15 ? STEEL[4] : dS < 1.05 ? STEEL[1] : dE < 2.3 ? STEEL[3] : STEEL[2]; });
  L.poly(J.pts([[-4, -1.2], [2.6, -1.2], [2.6, 1.2], [-4, 1.2]]), LEATH[2]);                                  // the grip
  L.poly(J.pts([[2.2, -3.2], [3.8, -3.4], [3.8, 3.8], [2.2, 3.6]]), (x, y) => (J.st(x, y)[1] > 1.5 ? BRONZE[6] : BRONZE[4]));   // the guard
  let q = J.at(3, 3.6); for (const [s, t] of [[0.5, 4.6], [-2.6, 4], [-4.6, 1.6]]) { const n = J.at(s, t); L.line(q[0], q[1], n[0], n[1], BRONZE[5]); q = n; }   // the knuckle bow
  const pm = J.at(-5, 0); L.rect(R(pm[0]) - 1, R(pm[1]) - 1, 2, 2, BRONZE[5]); L.px(R(pm[0]), R(pm[1]) - 1, BRONZE[6]);
}
function foot(L, st, a, pitch, far) {
  const c = st.P(a), Fl = far ? dim(FLESH, 1) : FLESH, Le = far ? dim(LEATH, 1) : LEATH, ps = R(pitch / 15) * 15, co = cos(ps * D2R), si = sin(ps * D2R);
  const pt = ([x, y]) => [c[0] + x * co - y * si, c[1] + x * si + y * co];
  sculpt(L, [[-3.2, 3], [-3.4, 0.4], [-2.3, -2.4], [2.2, -2.4], [4.6, 0.1], [7.6, 1.4], [8.3, 3]].map(pt), Fl, { bevel: 1.6, base: 0.5, contrast: 0.5 });
  L.poly([[-3.3, 3], [-3.3, 1.9], [8.4, 1.9], [8.4, 3]].map(pt), Le[1]);                                         // the sole
  for (const [p0, p1] of [[[-2.5, -1.2], [2.5, -1.2]], [[1.2, -2], [3.2, 1.6]], [[4.2, 0], [5.8, 1.6]]]) { const u = pt(p0), v = pt(p1); L.line(u[0], u[1] - 0.5, v[0], v[1] - 0.5, Le[3]); }   // the thongs
}
function leg(L, st, g, far) {
  const { P } = st, Fl = far ? dim(FLESH, 1) : FLESH, Ve = far ? dim(VERD, 1) : VERD;
  st.limb(L, g.h, g.k, 3.9, 2.9, Fl, { belly: 0.22, bevel: 2.4, base: 0.46 });
  st.limb(L, g.k, g.a, 2.8, 1.9, Fl, { belly: 0.34, bevel: 1.9, base: 0.4 });
  const A = P(g.k), B = P(g.a), J = joint(A, angOf(A, B), 3), n = hypot(B[0] - A[0], B[1] - A[1]);
  // the greave: its plate down the front of the shin, flared over the knee, a bronze rim under the flare
  const m = sculpt(L, J.pts([[-3.2, -0.4], [-2.2, -3.6], [1.6, -4], [5.5, -3.9], [10, -3.2], [n - 2, -2.5], [n - 2, 0.6], [6, 1.2], [1, 0.9]]), Ve, { bevel: 1.9, base: 0.48, contrast: 0.56, spec: true });
  inlay(L, m, (T) => { const u = J.at(1.8, -4.2), v = J.at(1.8, 1.2); T.line(u[0], u[1], v[0], v[1], far ? BRONZE[4] : BRONZE[5]); });
  foot(L, st, g.a, g.pitch, far);
}
// a shoulder guard: three lames, the upper over the lower
function pauldron(st, c, a, far) {
  const Ve = far ? dim(VERD, 1) : VERD;
  for (let i = far ? 2 : 1; i >= 0; i--) st.part((L) => { const J = joint(st.P(c), a, 5), s0 = -2.6 + i * 3.1, hw = 7.4 - i * 1;
    const m = sculpt(L, J.pts([[s0 - 2.4, 0], [s0 - 1.8, -hw * 0.6], [s0 - 0.2, -hw], [s0 + 2.4, -hw * 0.92], [s0 + 3.2, 0], [s0 + 2.4, hw * 0.92], [s0 - 0.2, hw], [s0 - 1.8, hw * 0.6]]), Ve, { bevel: 1.8, base: 0.56, contrast: 0.56, spec: true });
    if (i === 2) inlay(L, m, (T) => { let q = J.at(s0 + 2.6, -hw * 0.9); for (const t of [-0.45, 0, 0.45, 0.9]) { const n = J.at(s0 + (t === 0 ? 3.2 : 2.7), hw * t); T.line(q[0], q[1], n[0], n[1], far ? BRONZE[4] : BRONZE[5]); q = n; } }); }, { sep: VERD[0] });
}
function arm(st, g, far, hold) {
  const Fl = far ? dim(FLESH, 1) : FLESH, Le = far ? dim(LEATH, 1) : LEATH;
  st.part((L) => {
    st.limb(L, g.s, g.e, 3.1, 2.4, Fl, { belly: 0.24, bevel: 2, base: 0.46 });
    const fm = st.limb(L, g.e, g.h, 2.7, 1.9, Fl, { belly: 0.28, bevel: 1.8, base: 0.5 }).mask;
    const A = st.P(g.e), B = st.P(g.h), J = joint(A, angOf(A, B), 3);
    inlay(L, fm, (T) => { T.poly(J.pts([[4.4, -4], [8.2, -4], [8.2, 4], [4.4, 4]]), Le[far ? 2 : 3]); for (const s of [4.6, 7.6]) { const u = J.at(s, -4), v = J.at(s, 4); T.line(u[0], u[1], v[0], v[1], far ? BRONZE[3] : BRONZE[5]); } });   // the bracer and its bands
    if (!hold) st.stamp(L, far ? FISTF : FIST, [1.5, 1.5], g.h);
  }, far ? {} : { sep: PAL.INK, sepAll: true });
}
function torso(L, st, S, p) {
  const { P } = st, J = joint(P(S.hip), angOf(P(S.hip), P(S.nb)), 3), tw = S.tw;
  sculpt(L, J.pts([[17.2, -5.4], [20.8, -4], [22.4, -0.5], [21.2, 4.2], [17.4, 5.8]]), TUNIC, { bevel: 2, base: 0.6, contrast: 0.5 });   // the focale: a red scarf bunched at the neck, under the noose
  const m = sculpt(L, J.pts([[1.4, -5.6], [6, -6.6], [11, -8.4], [15, -9.4], [18.6, -7.4], [20, -3.6], [20, 3.2], [18.4, 7.2], [14, 10], [9, 8.4], [4.5, 6.2], [1.4, 5]]), VERD, { bevel: 3.6, base: 0.46, contrast: 0.62, dome: 0.3, spec: true,
    fn: (x, y, v) => { const sv = J.st(x, y)[0]; if (sv > 10.2) return v + 0.08; if (sv > 9.2) return { c: VERD[0] }; const ph = (((sv - 1) % 2.8) + 2.8) % 2.8; return ph < 0.95 ? { c: VERD[0] } : v; } });                              // the girth hoops
  rivets(L, [2.4, 5.2, 8].map((s) => J.at(s, 3.6 - tw * 3)), BRONZE, m);
  inlay(L, m, (T) => { const c = J.at(16.4, 3 - tw * 2), x = R(c[0]), y = R(c[1]); T.rect(x - 1, y - 2, 3, 4, BRONZE[4]); T.rect(x - 2, y - 1, 5, 2, BRONZE[4]); T.rect(x - 1, y - 1, 2, 2, BRONZE[6]); T.px(x + 1, y, BRONZE[3]); });   // a phalera on the breast                                                       // their bronze ties
}
// the tunic's skirt under the cuirass, a fringe of leather at its hem, then the belt and its plates
function skirt(L, st, S, p) {
  const { P } = st, J = joint(P(S.hip), angOf(P(S.hip), P(S.nb)), 3), lag = p.lag || 0;
  const kn = max(S.lN.k[0] - S.hip[0], S.lF.k[0] - S.hip[0]), push = clamp((kn - 4) * 0.45, 0, 7), bk = clamp((-min(S.lN.k[0] - S.hip[0], S.lF.k[0] - S.hip[0]) - 5) * 0.35, 0, 5);
  const hem = [[-8 - lag - bk, 11], [-3 - lag * 0.8, 13], [2.5 - lag * 0.6 + push * 0.6, 13 - push * 0.3], [8 - lag * 0.4 + push, 11 - push * 0.6]].map(([x, d]) => P(add(add(S.hip, S.fw, x), S.up, -d)));
  drape(L, [-6.4, -2, 2, 6].map((t) => J.at(1.6, t)), hem, TUNIC, { folds: 3, depth: 0.4, base: 0.62, lean: 0.2, trim: LEATH.slice(1), trimW: 3, fall: 0.12 });
  const b = sculpt(L, J.pts([[-0.8, -6.6], [2.2, -6.7], [2.2, 6.3], [-0.8, 6.2]]), LEATH, { bevel: 1.4, base: 0.42, contrast: 0.4 });
  rivets(L, [-4, -0.5, 3].map((t) => J.at(1.6, t - S.tw * 1.5)), BRONZE, b);
}
function head(L, st, S, p) {
  const H = HEADS[p.head] || HEADS.bow;
  st.stamp(L, p.eye > 0.5 ? H.hot : H.cold, H.pivot, p.helm || S.hp);
}
// the noose: a collar of rope from the nape to the throat, and the hangman's knot behind the ear
function noose(L, st, S, p) {
  const { P } = st, a = P(S.knot), b = P(add(add(S.nb, S.fw, 5), S.up, 0.6)), n = max(1, R(abs(b[0] - a[0])));
  for (let i = 0; i <= n; i++) { const x = R(a[0]) + i * Math.sign(b[0] - a[0] || 1), y = R(lerp(a[1], b[1], i / n)); L.px(x, y - 1, i % 3 === 0 ? ROPE[2] : ROPE[4]); L.px(x, y, i % 3 === 1 ? ROPE[1] : ROPE[3]); L.px(x, y + 1, i % 3 === 2 ? ROPE[1] : ROPE[2]); }
}
function knot(L, st, S) {
  const a = st.P(S.knot), kx = R(a[0]) - 2, ky = R(a[1]) - 4; for (let r = 0; r < 7; r++) { L.rect(kx, ky + r, 4, 1, r % 2 ? ROPE[1] : ROPE[3]); if (!(r % 2)) L.px(kx + 3, ky + r, ROPE[4]); }
}

// ---------------------------------------------------------------- the whole man, back to front
function figure(st, p, S) {
  const { P } = st, oy = st.frame.oy;
  if (p.hang && !p.cut) st.part((L) => rope(L, P(S.knot), P(S.ropeTop), oy));
  if (p.hang && p.cut) st.part((L) => rope(L, P(S.knot), P(add(S.knot, S.ru, -p.cut)), oy));
  // the far arm (and the noose he whirls), the far shoulder, the far leg
  if (p.loop > 0) st.part((L) => { const h = S.aF.h, sp = R(p.spin || 0) % 3, c = p.loop < 0.9 ? at(h, 1, 5) : sp === 0 ? at(h, -10, -5) : sp === 1 ? at(h, 9, -6) : at(h, -3, -11);
    if (p.loop < 0.9) ring(L, P(c), 5, 5); else ring(L, P(c), sp === 2 ? 10 : 13, sp === 2 ? 8 : sp ? 5 : 4);
    const a = P(h), b = P(c); L.line(a[0], a[1], b[0], b[1] + (p.loop < 0.9 ? -3 : 2), ROPE[3]); });
  arm(st, S.aF, true, false);
  pauldron(st, add(S.shF, S.up, 1), angOf(P(S.shF), P(S.aF.e)) * 0.4, true);
  st.part((L) => leg(L, st, S.lF, true));
  st.part((L) => { const J = joint(P(S.hip), angOf(P(S.hip), P(S.nb)), 3), lag = p.lag || 0;
    drape(L, [J.at(20, -2), J.at(19, -8), J.at(16.5, -11.5)], [J.at(9, -6), J.at(6, -10.5 - lag * 0.6), J.at(9.5, -13.5 - lag)], PH.blood.slice(1), { folds: 3, depth: 0.42, base: 0.56, lean: 0.2, fall: 0.25, rag: 3 }); });
  st.part((L) => torso(L, st, S, p), { sep: VERD[0] });
  st.part((L) => leg(L, st, S.lN, false), { sep: PH.drowned[0] });
  st.part((L) => skirt(L, st, S, p), { sep: TUNIC[0] });
  st.part((L) => knot(L, st, S), { sep: LEATH[0] });
  if (p.head) st.part((L) => head(L, st, S, p), { sep: VERD[0] });
  if (p.back) st.under((L) => { const J = joint(P(S.aN.h), p.w, 5); sabre(L, J); });
  arm(st, S.aN, false, false);
  pauldron(st, add(S.shN, S.up, 1), angOf(P(S.shN), P(S.aN.e)) * 0.45, false);
  st.part((L) => noose(L, st, S, p), { sep: LEATH[0] });
  if (!p.back && !p.sab) st.part((L) => { const J = joint(P(S.aN.h), p.w, 5); sabre(L, J); st.stamp(L, FIST, [1.5, 1.5], S.aN.h); const a = J.at(3, 3.6), b = J.at(0.5, 4.6); L.line(a[0], a[1], b[0], b[1], BRONZE[5]); });
  if (p.sab) st.under((L) => sabre(L, joint(P(p.sab), p.sabW ?? 0, 5)));                                               // let go: it stands in the floor
  if (p.helmOff) st.part((L) => st.stamp(L, HEADS.bow.cold, HEADS.bow.pivot, p.helmOff));
}

// ---------------------------------------------------------------- the poses
const HANG = { hang: true, th: 0, lean: 0, tw: 0, ln: [5, 12, 58], lf: [-7, 16, 62], hn: [11, 12.5], hf: [-5, 18], w: 58, head: 'bow', eye: 0 };
const STAND = { hang: false, hip: [0, -33], lean: 6, tw: 0.1, fn: [9, -3, 0], ff: [-8, -3, 0], hn: [11, 9], hf: [-4, 14], w: 118, head: 'bow', eye: 0 };
const LIE = { hang: false, hip: [-2, -7.5], lean: 86, tw: 0, ln: [-82, -4, 165], lf: [-76, 6, 165], hn: [14, 6], hf: [12, 4], w: 100, head: null, sab: [-24, -30], sabW: 6, coil: 0 };
const seq = (base, list, j) => ({ ...base, ...list[min(j, list.length - 1)] });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];
// a lunge's two plants (world), given back in the pose's own space: the lead boot goes out and lands on key 7, the
// rear one stays where it stood until the lead has landed and is brought up by key 9
function lunge(f, p) {
  const d = f.reach || 0, j = f.j; if (!d) return p; const A = R(d * clamp((j - 4) / 4)), lead = [0, 0, 0, 0, 0, 0.32, 0.81, 1][min(j, 7)], rear = j < 6 ? 0 : j === 6 ? 0.2 : j === 7 ? 0.45 : j === 8 ? 0.8 : 1;
  return { ...p, fn: [p.fn[0] + R(d * lead) - A, p.fn[1] - [0, 0, 0, 0, 0, 4, 5, 0][min(j, 7)], j === 5 || j === 6 ? -12 : 0], ff: [p.ff[0] + R(d * rear) - A, p.ff[1] - (j === 6 ? 1 : j === 7 ? 3 : j === 8 ? 4 : 0), j === 7 || j === 8 ? 25 : j === 6 ? 18 : 0] };
}

// on foot he steps into the chop and the pass and draws the foot back: the body itself is not carried (his first form hangs, and both go by one clock)
function stepIn(f, p) {
  const d = { saber: 9, pendulum: 11 }[f.name], j = f.j; if (!d) return lunge(f, p); const fn = p.fn || STAND.fn, up = [0, 0, 0, 0, 0, 4, 3, 0, 0, 0, 0, 3, 0, 0][j];
  return { ...p, hip: [p.hip[0] + R(d * [0, 0, 0, 0, 0, 0.3, 0.8, 1, 1, 0.9, 0.6, 0.3, 0, 0][j]), p.hip[1]], fn: [fn[0] + R(d * [0, 0, 0, 0, 0, 0.5, 1, 1, 1, 1, 1, 0.5, 0, 0][j]), fn[1] - up, j === 5 || j === 6 ? -12 : 0] };
}

const MOVES = {
  // ------------ hanging
  pendulum: [
    { th: -1, lean: -2, head: 'level', eye: 1, grip: 1, hn: [0, 19], w: 40, ln: [10, 14, 58], lf: [0, 18, 62] },
    { th: -4, lean: -6, head: 'level', eye: 1, grip: 1, hn: [-4, 17], w: 0, ln: [24, 20, 50], lf: [12, 26, 55] },
    { th: -7, lean: 14, head: 'level', eye: 1, grip: 1, hn: [-9, 4], w: -80, ln: [38, 50, 45], lf: [26, 58, 50] },
    { th: -8.5, lean: 25, tw: -0.4, head: 'level', eye: 1, grip: 1, hn: [-9, -10], w: -150, ln: [50, 72, 40], lf: [38, 82, 45] },
    { th: -9, lean: 26, tw: -0.4, head: 'level', eye: 1, grip: 1, hn: [-10, -11], w: -154, ln: [54, 78, 40], lf: [42, 88, 45] },
    { th: -2.5, lean: 14, tw: -0.2, head: 'level', eye: 1, grip: 1, hn: [-12, 3], w: -62, ln: [12, 30, 58], lf: [-4, 36, 62] },
    // (the swing carries the blade level at the height of his chest: whoever crouches or slides has it pass over him, and it never rises past a jump)
    { th: 5.5, lean: 4, tw: 0.3, head: 'level', eye: 1, grip: 1, hn: [15, 13], w: 68, ln: [-28, 22, 72], lf: [-38, 28, 75], sm: 13, from: 6 },
    { th: 9.5, lean: -8, tw: 0.5, head: 'level', eye: 1, grip: 1, hn: [17, 11], w: 78, ln: [-20, 14, 70], lf: [-30, 22, 72], sm: 9 },
    { th: 10.5, lean: -12, tw: 0.6, head: 'level', eye: 1, grip: 1, hn: [16, 12], w: 70, ln: [-2, 10, 62], lf: [-14, 16, 66] },
    { th: 10, lean: -18, tw: 0.4, head: 'loll', eye: 1, grip: 1, hn: [16, 3], w: 100, ln: [22, 12, 52], lf: [10, 18, 56] },
    { th: 7, lean: -12, head: 'level', grip: 1, hn: [8, 10], w: 100, ln: [26, 16, 55], lf: [14, 20, 58] },
    { th: 0, lean: 4, head: 'bow', hn: [3, 18], w: 70, ln: [8, 14, 58], lf: [-4, 18, 62] },
    { th: -3.5, lean: 5, hn: [1, 19], w: 55 },
    { th: 1.2, lean: -2 },
  ],
  saber: [
    { th: -0.5, head: 'level', eye: 1, grip: 1, hn: [0, 18], w: 30 },
    { th: -1.5, lean: -3, head: 'level', eye: 1, grip: 1, hn: [-6, 10], w: -40 },
    { th: -2.5, lean: -6, head: 'level', eye: 1, grip: 1, hn: [-8, -4], w: -120, ln: [14, 24, 55], lf: [4, 30, 58] },
    { th: -3, lean: -9, tw: -0.3, head: 'level', eye: 1, grip: 1, hn: [-5, -17], w: -172, ln: [24, 42, 50], lf: [10, 48, 55] },
    { th: -3.2, lean: -10, tw: -0.3, head: 'level', eye: 1, grip: 1, hn: [-5, -18], w: -175, ln: [26, 46, 50], lf: [12, 52, 55] },
    { th: -1, lean: -2, head: 'level', eye: 1, grip: 1, hn: [5, -17], w: -205, ln: [14, 24, 55], lf: [2, 30, 58] },
    { th: 3, lean: 8, tw: 0.4, head: 'level', eye: 1, grip: 1, hn: [16, 1], w: -272, ln: [-6, 10, 62], lf: [-16, 16, 66], sm: 17 },
    { th: 4.5, lean: 14, tw: 0.4, head: 'bow', eye: 1, grip: 1, hn: [15.5, 13], w: -286, ln: [-12, 8, 66], lf: [-22, 14, 70], sm: 8 },
    { th: 4.5, lean: 14, tw: 0.4, head: 'bow', eye: 1, grip: 1, hn: [14.5, 15], w: -289, ln: [-12, 8, 66], lf: [-22, 14, 70] },   // (it stops at the height of his chest: a crouch goes under)
    { th: 3, lean: 9, grip: 1, hn: [12, 15], w: -306 },
    { th: 0, lean: 2, hn: [5, 18], w: -318 },
    { th: -1, lean: -1, w: -312 }, { th: 0.5, w: -312 }, { w: -312 },
  ],
  riposte: [
    { head: 'level', eye: 1, grip: 1, hn: [0, 18], w: 50 },
    { th: -2, lean: 2, head: 'level', eye: 1, grip: 1, hn: [-5, 12], w: 58 },
    { th: -4, lean: 5, head: 'level', eye: 1, grip: 1, hn: [-9, 4], w: 62, ln: [20, 40, 50], lf: [8, 48, 55] },
    { th: -5, lean: 6, tw: -0.5, head: 'level', eye: 1, grip: 1, hn: [-11, 1], w: 63, ln: [30, 60, 45], lf: [16, 66, 50] },
    { th: -5.3, lean: 7, tw: -0.5, head: 'level', eye: 1, grip: 1, hn: [-12, 0], w: 63, ln: [33, 64, 45], lf: [19, 70, 50] },
    { th: -2, lean: 12, head: 'level', eye: 1, grip: 1, hn: [-4, 4], w: 62, ln: [10, 30, 58], lf: [-4, 36, 62] },
    { th: 5, lean: 22, tw: 0.5, head: 'level', eye: 1, grip: 1, hn: [15, 11], w: 62, ln: [-30, 14, 72], lf: [-42, 20, 75], sm: 5, thrust: 1 },
    { th: 9, lean: 16, tw: 0.5, head: 'level', eye: 1, grip: 1, hn: [16.5, 10], w: 62, ln: [-24, 10, 70], lf: [-36, 16, 72], sm: 4, thrust: 1 },
    { th: 10, lean: 8, tw: 0.5, head: 'level', eye: 1, grip: 1, hn: [16, 10], w: 64, ln: [-10, 10, 64], lf: [-22, 16, 68] },
    { th: 8, lean: -2, grip: 1, head: 'level', hn: [10, 13], w: 60, ln: [6, 10, 58], lf: [-6, 16, 62] },
    { th: 4, lean: -4, grip: 1, hn: [5, 16], w: 55 },
    { th: -1, lean: 2, hn: [2, 18], w: 50 }, { th: -2, lean: 2 }, { th: 0.6 },
  ],
  gyre: [
    { head: 'level', eye: 1, grip: 1, hn: [3, 17], w: 60 },
    { tw: -0.5, head: 'level', eye: 1, grip: 1, hn: [-4, 14], w: 10, ln: [20, 30, 52], lf: [10, 36, 56] },
    { tw: -1, head: 'bow', eye: 1, grip: 1, hn: [-10, 8], w: -60, ln: [36, 56, 46], lf: [24, 62, 50] },
    { tw: -1, lean: -4, head: 'bow', eye: 1, grip: 1, hn: [-13, 6], w: -92, ln: [50, 78, 40], lf: [38, 86, 45] },
    { tw: -1, lean: -5, head: 'bow', eye: 1, grip: 1, hn: [-14, 6], w: -94, ln: [54, 82, 40], lf: [42, 90, 45] },
    { tw: -0.5, lean: -2, head: 'level', eye: 1, grip: 1, hn: [-10, 9], w: -80, ln: [30, 50, 50], lf: [20, 56, 54] },
    { tw: 0.8, head: 'level', eye: 1, grip: 1, hn: [17, 7], w: 88, ln: [12, 30, 55], lf: [-4, 36, 58], gy: 1 },
    { tw: -1, head: 'bow', eye: 1, grip: 1, hn: [-17, 7], w: -88, ln: [16, 34, 55], lf: [0, 40, 58], back: 1, gy: 2 },
    { tw: 0.8, head: 'level', eye: 1, grip: 1, hn: [17, 8], w: 92, ln: [10, 26, 56], lf: [-4, 32, 60], gy: 3 },
    { tw: 0.4, lean: 4, head: 'loll', grip: 1, hn: [14, 12], w: 70, ln: [8, 20, 58], lf: [-6, 26, 62] },
    { th: 1, hn: [8, 16], w: 58, grip: 1 }, { th: -1, hn: [3, 18], w: 50 }, { th: 0.5 }, {},
  ],
  noose: [
    { head: 'level', eye: 1, hn: [1, 19], w: 40, hf: [-2, 17] },
    { head: 'level', eye: 1, lean: -2, hf: [4, 9], loop: 0.4, coil: 0 },
    { head: 'level', eye: 1, lean: -4, hf: [3, -8], loop: 0.7, coil: 0, hn: [0, 19], w: 30 },
    { head: 'level', eye: 1, lean: -6, tw: 0.3, hf: [-4, -17], loop: 1, spin: 0, coil: 0, ln: [12, 20, 55], lf: [2, 26, 58], hn: [0, 19], w: 30 },
    { head: 'level', eye: 1, lean: -7, tw: 0.3, hf: [-6, -17], loop: 1, spin: 1, coil: 0, ln: [14, 22, 55], lf: [4, 28, 58], hn: [0, 19], w: 30 },
    { head: 'level', eye: 1, lean: -2, hf: [6, -16], loop: 1, spin: 2, coil: 0, hn: [0, 19], w: 34 },
    { head: 'level', eye: 1, lean: 8, tw: 0.6, hf: [17, -4], coil: 0, hn: [-3, 18], w: 30, ln: [-8, 10, 62], lf: [-18, 16, 66] },
    { head: 'level', eye: 1, lean: 10, tw: 0.6, hf: [18, 2], coil: 0, hn: [-3, 18], w: 30, ln: [-10, 10, 62], lf: [-20, 16, 66] },
    { head: 'level', eye: 1, lean: 8, tw: 0.5, hf: [17, 4], coil: 0, hn: [-2, 18], w: 34 },
    { head: 'level', lean: 5, hf: [14, 6], coil: 0 }, { hf: [8, 10], coil: 0 }, { hf: [2, 15], coil: 0 }, { coil: 0 }, { coil: 0 },
  ],
};
const MOVES2 = {
  // ------------ on foot
  saber: [
    { hip: [-1, -33], lean: 6, hn: [8, 6], w: 130, head: 'level', eye: 1 },
    { hip: [-3, -32], lean: 2, hn: [2, -2], w: 160, hf: [4, 10], head: 'level', eye: 1 },
    { hip: [-4, -32], lean: -2, tw: -0.3, hn: [-5, -10], w: 200, hf: [10, 8], head: 'level', eye: 1 },
    { hip: [-5, -31], lean: -5, tw: -0.5, hn: [-8, -13], w: 222, hf: [14, 6], head: 'level', eye: 1 },
    { hip: [-5, -31], lean: -6, tw: -0.5, hn: [-9, -13], w: 226, hf: [15, 6], head: 'level', eye: 1 },
    { hip: [-2, -32], lean: 2, tw: 0, hn: [-2, -17], w: 188, hf: [8, 10], head: 'level', eye: 1 },
    { hip: [2, -31], lean: 14, tw: 0.5, hn: [14, -9], w: 118, hf: [-4, 12], head: 'level', eye: 1, sm: 17 },
    { hip: [4, -30], lean: 18, tw: 0.6, hn: [18.5, 2], w: 88, hf: [-8, 10], head: 'level', eye: 1, sm: 11 },
    { hip: [4, -30], lean: 18, tw: 0.6, hn: [18.5, 2.5], w: 86, hf: [-8, 10], head: 'level', eye: 1 },
    { hip: [3, -31], lean: 14, tw: 0.4, hn: [16, 6], w: 80, hf: [-6, 12], head: 'level' },
    { hip: [1, -32], lean: 11, hn: [13, 8], w: 95 }, { lean: 9, hn: [12, 9], w: 108 }, {}, {},
  ],
  pendulum: [
    { hip: [-1, -32], lean: 10, hn: [8, 10], w: 100, head: 'level', eye: 1 },
    { hip: [-3, -30], lean: 16, hn: [0, 14], w: 40, hf: [8, 6], head: 'level', eye: 1 },
    { hip: [-5, -28], lean: 22, tw: -0.3, hn: [-9, 12], w: -30, hf: [13, 4], head: 'level', eye: 1 },
    { hip: [-6, -26], lean: 28, tw: -0.5, hn: [-15, 8], w: -62, hf: [16, 2], head: 'level', eye: 1 },
    { hip: [-7, -26], lean: 29, tw: -0.5, hn: [-16, 7], w: -65, hf: [17, 2], head: 'level', eye: 1 },
    { hip: [-3, -27], lean: 24, tw: -0.2, hn: [-10, 14], w: -35, hf: [10, 6], head: 'level', eye: 1 },
    { hip: [2, -28], lean: 20, tw: 0.3, hn: [7, 12], w: 52, hf: [0, 12], head: 'level', eye: 1, sm: 16, sparks: 1 },
    { hip: [4, -30], lean: 10, tw: 0.6, hn: [17, 6], w: 100, hf: [-8, 8], head: 'level', eye: 1, sm: 14 },
    { hip: [4, -32], lean: 2, tw: 0.6, hn: [13, -12], w: 150, hf: [-10, 10], head: 'level', eye: 1, sm: 9 },
    { hip: [3, -33], lean: 0, tw: 0.4, hn: [10, -14], w: 165, hf: [-9, 11], head: 'loll' },
    { hip: [2, -33], lean: 4, hn: [11, -4], w: 150, head: 'level' }, { lean: 6, hn: [12, 4], w: 130 }, { hn: [11, 8], w: 120 }, {},
  ],
  riposte: [
    { hip: [-2, -33], lean: 6, hn: [4, 8], w: 100, head: 'level', eye: 1 },
    { hip: [-4, -32], lean: 3, hn: [-3, 8], w: 94, hf: [10, 2], head: 'level', eye: 1 },
    { hip: [-5, -32], lean: 1, tw: -0.4, hn: [-8, 7], w: 91, hf: [15, 0], head: 'level', eye: 1 },
    { hip: [-6, -31], lean: 0, tw: -0.6, hn: [-10, 6], w: 90, hf: [17, -1], head: 'level', eye: 1 },
    { hip: [-7, -31], lean: -1, tw: -0.6, hn: [-11, 6], w: 90, hf: [18, -1], head: 'level', eye: 1 },
    { hip: [-2, -31], lean: 8, tw: 0, hn: [2, 6], w: 90, hf: [8, 6], head: 'level', eye: 1 },
    { hip: [4, -29], lean: 20, tw: 0.7, hn: [19, 2], w: 90, hf: [-10, 8], head: 'level', eye: 1, sm: 5, thrust: 1 },
    { hip: [5, -29], lean: 22, tw: 0.7, hn: [19.3, 2], w: 90, hf: [-11, 8], head: 'level', eye: 1, sm: 3, thrust: 1 },
    { hip: [5, -29], lean: 21, tw: 0.7, hn: [19, 2], w: 91, hf: [-11, 8], head: 'level', eye: 1 },
    { hip: [3, -31], lean: 14, tw: 0.3, hn: [14, 5], w: 96, head: 'level' },
    { hip: [1, -32], lean: 10, hn: [12, 8], w: 108 }, { hn: [11, 9], w: 116 }, {}, {},
  ],
  gyre: [
    { hip: [0, -33], lean: 8, hn: [8, 8], w: 100, head: 'level', eye: 1 },
    { hip: [-1, -31], lean: 10, tw: -0.5, hn: [-2, 10], w: 30, hf: [8, 6], head: 'level', eye: 1 },
    { hip: [-2, -29], lean: 12, tw: -1, hn: [-10, 8], w: -60, hf: [10, 6], head: 'bow', eye: 1 },
    { hip: [-3, -28], lean: 14, tw: -1, hn: [-14, 5], w: -92, hf: [8, 10], head: 'bow', eye: 1 },
    { hip: [-3, -28], lean: 15, tw: -1, hn: [-15, 5], w: -94, hf: [8, 10], head: 'bow', eye: 1 },
    { hip: [-1, -29], lean: 10, tw: -0.5, hn: [-10, 8], w: -80, hf: [6, 10], head: 'level', eye: 1 },
    { hip: [1, -31], lean: 8, tw: 0.8, hn: [17, 6], w: 88, hf: [-8, 10], head: 'level', eye: 1, gy: 1, fn: [9, -3, 0], ff: [-8, -4, 20] },
    { hip: [0, -32], lean: 2, tw: -1, hn: [-17, 6], w: -88, hf: [9, 9], head: 'bow', eye: 1, back: 1, gy: 2, fn: [8, -4, 20], ff: [-8, -3, 0] },
    { hip: [1, -31], lean: 8, tw: 0.8, hn: [17, 7], w: 92, hf: [-8, 10], head: 'level', eye: 1, gy: 3 },
    { hip: [2, -31], lean: 12, tw: 0.4, hn: [14, 11], w: 70, head: 'loll' },
    { hip: [1, -32], lean: 10, hn: [12, 10], w: 95 }, { hn: [11, 9], w: 110 }, {}, {},
  ],
  noose: [
    { head: 'level', eye: 1, hn: [9, 10], w: 100, hf: [2, 10] },
    { head: 'level', eye: 1, hf: [5, 6], loop: 0.4, coil: 0, hn: [8, 11], w: 90 },
    { head: 'level', eye: 1, hip: [-2, -33], lean: 4, hf: [3, -8], loop: 0.7, coil: 0, hn: [6, 12], w: 80 },
    { head: 'level', eye: 1, hip: [-3, -32], lean: 0, tw: 0.3, hf: [-5, -17], loop: 1, spin: 0, coil: 0, hn: [4, 13], w: 70 },
    { head: 'level', eye: 1, hip: [-3, -32], lean: -1, tw: 0.3, hf: [-7, -16], loop: 1, spin: 1, coil: 0, hn: [4, 13], w: 70 },
    { head: 'level', eye: 1, hip: [-1, -32], lean: 6, hf: [6, -16], loop: 1, spin: 2, coil: 0, hn: [3, 14], w: 66 },
    { head: 'level', eye: 1, hip: [2, -31], lean: 16, tw: 0.6, hf: [17, -5], coil: 0, hn: [-6, 13], w: 40 },
    { head: 'level', eye: 1, hip: [3, -31], lean: 18, tw: 0.6, hf: [18, 0], coil: 0, hn: [-7, 13], w: 36 },
    { head: 'level', eye: 1, hip: [3, -31], lean: 16, tw: 0.5, hf: [17, 2], coil: 0, hn: [-6, 13], w: 40 },
    { head: 'level', hip: [2, -32], lean: 12, hf: [13, 5], coil: 0, hn: [0, 13], w: 70 },
    { lean: 10, hf: [6, 10], coil: 0, hn: [6, 11], w: 95 }, { coil: 0 }, { coil: 0 }, { coil: 0 },
  ],
};
const DROP = [
  { ...HANG, th: 0.5, lean: -8, head: 'loll', eye: 1, hn: [10, -8], w: 150, hf: [-10, -6], ln: [24, 20, 50], lf: [-14, 30, 60], cut: 9, cord: 1 },
  { ...HANG, th: 0.3, drop: 7, lean: 4, head: 'loll', eye: 1, hn: [12, -4], w: 130, hf: [-12, 0], ln: [14, 30, 30], lf: [-4, 36, 35], cut: 5, cord: 1 },
  { ...HANG, th: 0, drop: 15, lean: 12, head: 'level', eye: 1, hn: [8, 6], w: 100, hf: [-8, 8], ln: [20, 44, 10], lf: [-2, 40, 10], cut: 1, cord: 1 },
  { ...STAND, hip: [0, -20], lean: 30, tw: -0.2, hn: [-13, 2], w: -72, hf: [13, 14], head: 'bow', eye: 1 },
  { ...STAND, hip: [0, -19], lean: 32, tw: -0.2, hn: [-14, 3], w: -76, hf: [13, 15], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -25], lean: 22, hn: [-4, 13], w: 20, hf: [8, 14], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -30], lean: 14, hn: [7, 11], w: 84, hf: [0, 14], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -33], lean: 9, hn: [11, 9], w: 112, head: 'level', eye: 1 },
  { ...STAND, head: 'level' },
];
const PARRY = [
  { hn: [9, 3], w: 160, hf: [10, -2], head: 'level', eye: 1, lean: 6 },
  { hip: [-2, -32], lean: 1, hn: [7, 0], w: 182, hf: [9, -9], head: 'level', eye: 1, tw: 0.3 },
  { hip: [-1, -32], lean: 3, hn: [8, 0], w: 177, hf: [10, -9], head: 'level', eye: 1, tw: 0.3 },
  { hip: [-1, -33], lean: 5, hn: [5, 5], w: 138, hf: [8, 0], head: 'level', eye: 1 },
  { hip: [-3, -33], lean: 4, hn: [-3, 8], w: 104, hf: [10, 2], head: 'level', eye: 1, tw: -0.3 },
  { hip: [-4, -32], lean: 3, hn: [-7, 7], w: 93, hf: [14, 0], head: 'level', eye: 1, tw: -0.4 },
];
const DEATH2 = [
  { hip: [-3, -32], lean: -16, tw: -0.4, head: 'loll', eye: 1, hn: [0, -12], w: 190, hf: [-12, 4] },
  { hip: [-6, -31], lean: -24, tw: -0.5, head: 'loll', eye: 1, hn: [-6, -14], w: 230, hf: [-13, 0], fn: [7, -3, 0], ff: [-12, -3, 0] },
  { hip: [-7, -27], lean: -14, head: 'loll', hn: [-2, 10], hf: [-8, 12], sab: [-27, -44], sabW: 12, fn: [7, -3, 0], ff: [-12, -3, 0] },
  { hip: [-6, -19.5], lean: -4, head: 'loll', hn: [6, 2], hf: [6, 1], sab: [-25, -31], sabW: 6, ln: [20, 110, 170], lf: [8, 98, 170], fn: null, ff: null },
  { hip: [-6, -19.5], lean: -10, head: 'loll', hn: [5, -3], hf: [6, -3], sab: [-25, -30], sabW: 6, ln: [20, 110, 170], lf: [8, 98, 170] },
  { hip: [-5, -19.5], lean: 22, head: 'bow', hn: [8, 4], hf: [9, 6], sab: [-25, -30], sabW: 6, ln: [20, 110, 170], lf: [8, 98, 170] },
  { hip: [-3, -14], lean: 58, head: 'bow', hn: [13, 8], hf: [12, 8], sab: [-25, -30], sabW: 6, ln: [-40, 60, 170], lf: [-52, 50, 170] },
  { ...LIE, helmOff: [31, -1], sab: [-25, -30], cord: 1 },
  { ...LIE, helmOff: [36, -1], sab: [-25, -30], cord: 1, crumble: 0.38 },
  { ...LIE, helmOff: [36, -1], sab: [-25, -30], cord: 1, crumble: 0.92 },
];
const DEATH1 = [
  { ...HANG, th: -1, lean: -10, head: 'loll', eye: 1, hn: [12, -10], w: 160, hf: [-12, -8], ln: [34, 24, 40], lf: [-22, 34, 70] },
  { ...HANG, th: 1, lean: 8, head: 'loll', eye: 1, hn: [-8, -10], w: 230, hf: [10, -6], ln: [-18, 28, 70], lf: [28, 22, 40] },
  { ...HANG, th: 0.4, lean: -2, head: 'bow', hn: [2, 19], hf: [-3, 18.5], sab: [16, -40], sabW: 20, ln: [6, 8, 66], lf: [-6, 10, 68] },
  { ...HANG, th: 0, drop: 1, lean: 3, head: 'bow', hn: [3, 19], hf: [-2, 18.5], sab: [17, -32], sabW: 4, cut: 8, cord: 1, ln: [8, 14, 50], lf: [-6, 18, 55] },
  { ...HANG, th: 0, drop: 14, lean: 8, head: 'loll', hn: [-4, -14], hf: [6, -15], sab: [17, -31], sabW: 4, cut: 2, cord: 1, ln: [4, 6, 30], lf: [-5, 9, 35] },
  { ...STAND, hip: [-2, -17], lean: 34, head: 'bow', hn: [12, 10], hf: [11, 10], sab: [17, -31], sabW: 4, ln: [10, 100, 170], lf: [-4, 92, 170], fn: null, ff: null, cord: 1 },
  { ...LIE, helmOff: [30, -1], sab: [-30, -31], sabW: 4, cord: 1 },
  { ...LIE, helmOff: [35, -1], sab: [-30, -31], sabW: 4, cord: 1 },
  { ...LIE, helmOff: [35, -1], sab: [-30, -31], sabW: 4, cord: 1, crumble: 0.4 },
  { ...LIE, helmOff: [35, -1], sab: [-30, -31], sabW: 4, cord: 1, crumble: 0.92 },
];
DEATH1[6].sab = DEATH1[7].sab = DEATH1[8].sab = DEATH1[9].sab = [17, -31];

function poseOf(f) {
  const { name, j, a, bob } = f, s = sin, two = f.second;
  if (name === 'drop') return DROP[j];
  if (name === 'parry') return seq(STAND, PARRY, j);
  if (name === 'death') return two ? seq(STAND, DEATH2, j) : DEATH1[j];
  if (!two) {
    if (MOVES[name]) return seq(HANG, MOVES[name], j);
    if (name === 'hurt') { const u = f.hurt; return { ...HANG, th: -1.6 * u, lean: -14 * u, tw: -0.4 * u, head: u > 0.5 ? 'loll' : 'bow', eye: 1, hn: [7 + 6 * u, 17.5 - 22 * u], w: 48 + 70 * u, hf: [-5 - 7 * u, 18 - 16 * u], ln: [5 + 26 * u, 12 + 12 * u, 58 - 14 * u], lf: [-7 - 14 * u, 16 + 16 * u, 62] }; }
    if (name === 'dodge') { const z = f.dodge; return { ...HANG, th: -2.5 * z, lean: 6 * z, grip: z > 0.2 ? 1 : 0, head: z > 0.2 ? 'level' : 'bow', eye: z > 0.2 ? 1 : 0, hn: [7 + 5 * z, 17.5 - 8 * z], w: 48 + 50 * z, ln: [5 + 40 * z, 12 + 60 * z, 58 - 14 * z], lf: [-7 + 40 * z, 16 + 62 * z, 62 - 14 * z] }; }
    // the idle and its sway: dead weight on the rope, turning a little; the ember wakes for two keys of the eight
    const k = f.walk ? 1.6 : 1, look = !f.walk && (j === 5 || j === 6);
    const sw = (d) => s(a - d); return { ...HANG, th: 2.3 * k * sw(0), lean: -8 * k * sw(0.9) + 2.3 * k * sw(0), tw: 0.3 * s(a + 1), ln: [5 + 11 * k * sw(1.7), 14 + 5 * cos(a - 1.7), 58], lf: [-7 + 11 * k * sw(2.1), 18 + 5 * cos(a - 2.1), 62], hn: [11 + 2 * sw(1.5), 12.5], w: 58 + 12 * k * sw(1.9), eye: look ? 1 : 0, hx: look ? 1 : 0 };
  }
  if (MOVES2[name]) return stepIn(f, seq(STAND, MOVES2[name], j));
  if (name === 'hurt') { const u = f.hurt; return { ...STAND, hip: [-4 * u, -33 + 3 * u], lean: 8 - 30 * u, tw: -0.5 * u, head: u > 0.3 ? 'loll' : 'bow', eye: 1, hn: [11 - 13 * u, 9 - 14 * u], w: 118 + 60 * u, hf: [-4 - 8 * u, 14 - 10 * u], lag: -3 * u }; }
  if (name === 'dodge') { const air = j >= 2 && j <= 5, z = f.dodge;
    return { ...STAND, hip: [j === 1 ? 2 : air ? -2 : 0, [-30, -29, -35, -38, -37, -34, -28, -31][j]], lean: [10, 14, 2, -2, 0, 4, 16, 10][j], head: 'level', eye: 1, hn: [11 + 4 * z, 9 - 5 * z], w: 118 - 22 * z, hf: [-4 - 6 * z, 14 - 6 * z],
      fn: air ? [10 - 2 * z, -3 - [0, 0, 5, 8, 7, 3][j], -10] : [9, -3, 0], ff: air ? [-6 + 2 * z, -3 - [0, 0, 4, 9, 9, 4][j], 20] : [-8, -3, 0], lag: air ? 3 : 0 }; }
  if (f.walk) { const fn = [5 + STEP[j] * 3, -3 - LIFT[j], LIFT[j] ? -10 : 0], q = (j + 4) % 8, ff = [-5 + STEP[q] * 3, -3 - LIFT[q], LIFT[q] ? 16 : 0];
    return { ...STAND, hip: [0, -33 + [0, 1, 1, 0, 0, 1, 1, 0][j]], lean: 10 + s(a * 2), fn: fn.map((v, i) => (i < 2 ? R(v) : v)), ff: ff.map((v, i) => (i < 2 ? R(v) : v)), hn: [11, 9 + (j % 4 === 1 ? 1 : 0)], w: 116 + 3 * s(a * 2 + 1), hf: [-4 + 2 * s(a), 14], head: 'bow', eye: 1, lag: 1.5 }; }
  const twitch = j === 5 || j === 6;
  return { ...STAND, hip: [0, -33 + (bob > 0.4 ? 1 : 0)], lean: 8 + (bob > 0.4 ? 1 : 0), hn: [11, 9 + (bob > 0.4 ? 1 : 0)], w: 118 + 4 * s(a + 1), hf: [-4, 14 + (bob < -0.4 ? -1 : 0)], head: twitch ? 'level' : 'bow', eye: twitch ? 1 : 0 };
}

// ---------------------------------------------------------------- one key
export function draw(k, f, prev) {
  const st = stage(k, f), { P } = st, p = poseOf(f), S = solve(p), atk = f.atk >= 0;
  const q = prev ? poseOf(prev) : null, adv = f.adv || 0;
  // the path the point came by since the last key (in this key's space), for a smear
  const path = (at = 'cut', n = 10) => { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, m = t >= 1 ? S : solve(blendP(q, p, t)); out.push([m[at][0] - (1 - t) * adv, m[at][1]]); } return out; };
  const turn = (pts) => { let c = 0; for (let i = 1; i + 1 < pts.length; i++) c += (pts[i][0] - pts[i - 1][0]) * (pts[i + 1][1] - pts[i][1]) - (pts[i][1] - pts[i - 1][1]) * (pts[i + 1][0] - pts[i][0]); return c > 0 ? -1 : 1; };
  // the gyre's ring: the blade goes all the way round him; half of it passes on our side, half behind him
  const ringPts = (a0, a1, n = 12) => { const c = add(S.shN, [1, 9]); return Array.from({ length: n + 1 }, (_, i) => { const t = (lerp(a0, a1, i / n)) * D2R; return [c[0] + 49 * cos(t), c[1] + 11 * sin(t)]; }); };
  if (p.gy === 2) st.under((L) => smear(L, ringPts(-8, -172).map(P), 9, SMEAR, { side: -1 }));
  figure(st, p, S);
  if (p.gy === 1) st.part((L) => smear(L, ringPts(178, 4).map(P), 11, SMEAR, { side: -1 }));
  if (p.gy === 3) st.part((L) => smear(L, ringPts(178, 8, 10).map(P), 8, SMEAR, { side: -1 }));
  let trail = null;
  if (p.sm && q) { trail = path(p.thrust ? 'tip' : 'cut'); if (p.from) trail = trail.slice(p.from); st.part((L) => { smear(L, trail.map(P), p.sm, SMEAR, { side: turn(trail) });
    if (p.sparks) for (const [x, n] of [[6, 3], [13, 2], [21, 3], [27, 2]]) { L.rect(R(P([x, 0])[0]), st.frame.oy - 2 - (n & 1), n, 1, FIRE[3]); L.rect(R(P([x, 0])[0]) + 1, st.frame.oy - 3 - (n & 1), n - 1, 1, FIRE[4]); } }); }
  // ---- the blow, and where the tell's glint sits
  if (atk) {
    if (f.name === 'noose') st.aim(f.j < 6 && p.loop >= 0.9 ? at(S.aF.h, 0, -6) : S.aF.h);
    else if (p.gy) { const c = add(S.shN, [1, 9]); if (p.gy !== 2) st.hit(at(c, 10, 0), at(c, 50, 0), 7); else st.hit(at(c, -10, 0), at(c, -50, 0), 7); if (p.gy === 3) st.hit(at(c, -10, 0), at(c, -44, 0), 6); if (p.gy !== 2) st.hit(S.aN.h, S.tip, 4); }
    else { if (trail && f.live) for (let i = 4; i + 1 < trail.length; i++) st.hit(trail[i], trail[i + 1], 5); st.hit(S.aN.h, S.tip, 5);
      if (!f.second && (f.name === 'saber' || f.name === 'pendulum')) cutTo(st, f, f.name === 'saber' ? { top: -78, near: f.j === 6 ? 50 : 39 } : { top: -63, near: 46 });
      if (f.second && f.name === 'saber') cutTo(st, f, { top: -62, near: 24, far: 78 });       // (the arc is drawn higher than it bites: a jump clears it)
      if (f.second && f.name === 'pendulum') cutTo(st, f, { top: -62, near: 20, far: 74 }); }
  }
  // ---- what the fight reads
  const lying = p.lean > 70, top = S.nb[1] - 13;
  const lo = p.hang ? min(-4, max(S.lN.a[1], S.lF.a[1]) + 3) : 0;
  const body = lying ? [S.hip[0] - 12, -14, 40, 14] : [min(S.hip[0], S.nb[0]) - 8, top, 16 + abs(S.nb[0] - S.hip[0]), max(16, lo - top)];
  const H = HEADS[p.head] || HEADS.bow, anch = {
    cape: add(add(S.nb, S.up, -2), S.fw, -9), lining: add(add(S.nb, S.up, -4), S.fw, -7.5),
    strapA: add(add(S.hip, S.fw, 4), S.up, -0.5), strapB: add(add(S.hip, S.fw, 0.5), S.up, -0.5),
  };
  if (p.head) anch.crest = at(S.hp, H.crest[0] - H.pivot[0], H.crest[1] - H.pivot[1]); else if (p.helmOff) anch.crest = at(p.helmOff, -6, -11);
  if (p.hang && !p.cut) anch.rope = S.ropeTop;
  if (!p.hang || p.cord) anch.cord = at(S.knot, -1, 2);
  if (f.name === 'noose') anch.hand = S.aF.h;
  return st.done({ body, anch, keep: (c) => KEEP.has(c), crumbleK: p.crumble || 0, cell: 8, spread: 18 });
}

// ---------------------------------------------------------------- the noose he throws: an open loop turning as it flies
export function props(atlas) {
  const mk = (rx, ry, tail) => { const g = new Img(40, 28); ring(g, [20, 14], rx, ry); for (let i = 0; i < tail; i++) { g.px(20 - rx - 1 - i, 14 + (i >> 1), i % 3 ? ROPE[3] : ROPE[1]); g.px(20 - rx - 1 - i, 15 + (i >> 1), ROPE[2]); } g.outline(PAL.INK); return g; };
  const fr = [mk(9, 6, 6), mk(10, 3, 5), mk(8, 7, 6), mk(10, 4, 5)];
  fr.forEach((g, i) => { atlas.add('noose' + i, g, { ox: 20, oy: 14 }); if (i < 3) atlas.add('shot' + i, g, { ox: 20, oy: 14 }); });
}
