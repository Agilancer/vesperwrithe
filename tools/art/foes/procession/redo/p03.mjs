// The Hanging Legionnaire (Black Procession 3, the Barbican of Phobos). A soldier of an old legion who comes down out of the
// vault on a rope like an acrobat, and proud of it: close-fitting blue steel in clean planes, gilt studs and clasps, a gilt
// band across the brow of an open helm, a pale stern face with a grey beard under it, a great sweeping crest of red
// horsehair edged with gold, a wide red cape and a pleated red kilt, a broad heavy sabre. Form 1 hangs in his harness (the
// rope is made fast to it behind the helm and runs on up to the vault at run time), one hand on the rope, his knees drawn
// up; the first blow that hurts him parts the rope and form 2 fights on foot. His cape, crest and kilt are painted here and
// swung by a simulation run through every clip from his own movement (_swing.mjs); the cut rope's end is runtime cloth (src/foes/procession_arts/p03.js).
// Faces right, soles on y = 0. Painted on the redo stage; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, rivets, engrave, drape, smear, angOf, ikp, add, sub, dir, at, mix, dim, grid, inlay, R, sin, cos, abs, min, max, hypot, PI, PAL, Img, clamp, lerp } from './_stage.mjs';

import { simulate, leans, along, curve, sameFight } from './_swing.mjs';
import { tube, limb, ball, band, light, over, wake } from './_market.mjs';
const { PHOBOS: PH, ENV, HERO, ZOMBIE: Z, PHOBOS_B2: PB, FOES_GARRISON: GA, FOES_DEAD: FD, ARMS } = PAL;
const ST = GA.steel, STF = dim(ST, 1), GOLD = ENV.gold, RED = [GA.wine[0], GA.wine[0], GA.wine[1], ARMS.crimson[2], GA.wine[3], GA.wine[4]], LEATH = PH.leather, ROPE = PH.rope, SMEAR = [ST[3], ST[4], ST[5], ST[6], ST[6]], FIRE = ENV.flame, D2R = PI / 180, FACE = PB.pale, GREY = ARMS.ray;
const KEEP = new Set([...SMEAR, GREY[4], FACE[5], FIRE[3], FIRE[4]]);

// ---------------------------------------------------------------- the build (px): a broad-shouldered man a little over Straker
const X = (v) => (v - 0.42) * 1.32 + 0.35;   // polished steel: its lights and darks pulled apart
const TORSO = 21, TH = 18.5, SHN = 17.5, UA = 12, FA = 11.5, PIV = 330, LROPE = 254, TALL = 34 / 33, STUB = 46, BLADE = 38;

export const plan = {
  classes: { noose: 'chant', gyre: 'heavy', riposte: 'snap' },
  distances: { pendulum: 0, saber: 0, riposte: 24, noose: 0, gyre: 0 },   // (the first one swung and chopped from where he hung or stood)
  stride: 3,
  clips(make) {
    make('drop', 9, [3, 3, 3, 4, 6, 4, 4, 4, 3], () => ({}));     // cut down: the fall, the landing, the rise to guard
    make('parry', 6, [2, 3, 5, 4, 3, 3], () => ({}));             // the blade thrown up across the body, then drawn back to thrust
  },
};

// ---------------------------------------------------------------- the head: hand-pixelled
// 1-7 blue steel, p-t gilt (the brow band, the cheek guard's rim), a-e his face, f-i the grey of brow and beard, K the dark
const LEVEL = [
  '......34566......',
  '....2334556676...',
  '...223345566677..',
  '..12233445566676.',
  '..12233444555666.',
  '..12pqqrrrsssttt.',
  '..1pqrrrsssstttus',
  '..1223qKKKKKKKK..',
  '..1223qbffbKffc..',
  '..1223qcbiKdKid..',
  '..1233qccccccddd.',
  '..1234qbccdccdded',
  '..12344qghhhigdd.',
  '.112344qhiKKKhg..',
  '.1123344qhihhii..',
  '.112233..ghiihh..',
  '.1122.....ghih...',
  '...........gg....'];
const tilt = (rows, sh) => { const lo = min(...sh), w = 17 + max(...sh) - lo, n = rows.length; return { rows: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), pivot: [7 + sh[n - 2] - lo, n - 2] }; };
const HEADS = { level: { rows: LEVEL, pivot: [7, 16] }, bow: tilt(LEVEL, [3, 3, 3, 2, 2, 2, 1, 1, 1, 0, 0, 0, 0, -1, -1, -1, -2, -2]), loll: tilt(LEVEL, [-4, -4, -3, -3, -2, -2, -2, -1, -1, 0, 0, 0, 0, 1, 1, 1, 1, 1]) };
const HEADPAL = { 1: ST[0], 2: ST[1], 3: ST[2], 4: ST[3], 5: ST[4], 6: ST[5], 7: ST[6], p: GOLD[1], q: GOLD[2], r: GOLD[3], s: GOLD[4], t: GOLD[5], u: GOLD[4], a: FACE[0], b: FACE[1], c: FACE[2], d: FACE[3], e: FACE[4], f: GREY[1], g: GREY[1], h: GREY[2], i: GREY[3], K: FD.marrow[0] };
for (const h of Object.values(HEADS)) { h.cold = grid(h.rows, HEADPAL); h.dark = grid(h.rows.map((r, i) => (i < 9 ? r.replace(/[^.]/g, '#') : r.replace(/./g, '.'))), { '#': ST[0] }); }
// laid down, his face to the floor and his crown before him: the same head on its side, its steel lit from above again
{ const n = LEVEL.length, rows = Array.from({ length: 17 }, (_, y) => Array.from({ length: n }, (_, x) => { const c = LEVEL[n - 1 - x][y]; return /[1-7]/.test(c) ? String(max(1, 6 - (y >> 1) + (x > 11 ? 1 : 0))) : c; }).join('')); HEADS.down = { rows, pivot: [1, 8], cold: grid(rows, HEADPAL), dark: grid(rows.map((r) => r.replace(/./g, '.')), {}) }; }
// from behind, as he comes round in the gyre: the dome, the brow band run on to its clasp, a guard of three lames down his nape
{ const rows = ['.....34566.....', '...233456667...', '..12334556677..', '.1223344556677.', '.1223344556667.', '.1ppqqrrsssttt.', '.1pqqrrrrsssst.', '.1223344555666.', '.1122334455566.', '..122334455566.', '..11223344556..', '.111222333445..', '.1223344556667.', '.111222333444..', '12233445566677.', '1ppqqrrrsssttt.', '.111222333444..']; HEADS.away = { rows, pivot: [7, 15], cold: grid(rows, HEADPAL), dark: grid(rows.map((r) => r.replace(/./g, '.')), {}) }; }
// the hands, in gauntlets: closed round a hilt, closed round a rope (four fingers one over another), open
const G7 = (R7) => ({ 1: R7[0], 2: R7[1], 3: R7[2], 4: R7[3], 5: R7[4], 6: R7[5], 7: R7[6] });
const FISTS = (R7) => ({ hilt: grid(['..4566.', '.456676', '3465656', '3354545', '2243434', '.223333', '..112..'], G7(R7)), rope: grid(['..4566.', '.345667', '.112222', '3456667', '.112222', '2345566', '.112222', '.234455', '..2333.'], G7(R7)), open: grid(['...5.6.', '.5.5.6.', '.4.4565', '5345656', '345555.', '.34445.', '..233..'], G7(R7)) });
const HN = FISTS(ST), HF = FISTS(STF), FIST = HN.hilt;

// ---------------------------------------------------------------- the skeleton
// p: hang (th the rope's angle, drop px fallen) or hip [x, y]; lean (deg, + forward); tw (-1..1, + turns his chest to
// us); legs fn / ff [x, y, pitch] ankle targets, or ln / lf [thigh, knee, pitch] angles; arms hn / hf hand targets from
// their shoulders (grip: the far hand holds the rope that far above the knot); w the sabre's rig angle; head, eye
function solve(p) {
  const up = dir(180 - p.lean), fw = [-up[1], up[0]], tw = p.tw || 0;
  let nb, hip, knot, ropeTop = null, ru = dir(p.th || 0);
  if (p.hang) { knot = [LROPE * ru[0], -PIV + LROPE * ru[1] + (p.drop || 0)]; const g = p.grip > 0.5 && !p.cut ? (p.gripAt || 27) + 8 : STUB; ropeTop = [knot[0] - ru[0] * g, knot[1] - ru[1] * g]; nb = at(knot, 3, 2); hip = add(nb, up, -TORSO); }
  else { hip = [p.hip[0], p.hip[1] * TALL]; nb = add(hip, up, TORSO); knot = add(add(nb, up, 1.2), fw, -4.5); }
  const grips = p.hang && p.grip > 0.5 && !p.cut, shN = add(add(hip, up, TORSO - 2.5 + (p.sh || 0)), fw, -2.5 - tw * 2.5), shF = grips ? add(add(hip, up, TORSO + 1), fw, -7) : add(add(hip, up, TORSO - 3), fw, 3 + tw * 2.5);
  const hpN = add(hip, fw, -1.5 - tw), hpF = add(hip, fw, 2 + tw);
  const legOf = (h, ik, an) => { if (an) { const kn = add(h, dir(an[0]), TH); return { h, k: kn, a: add(kn, dir(an[0] - an[1]), SHN), pitch: an[2] ?? 58 }; } const r = ikp(h, [ik[0], ik[1]], TH, SHN, -1); return { h, k: r.mid, a: r.end, pitch: ik[2] || 0 }; };
  const armOf = (s, t, b, x = 0) => { const r = ikp(s, add(s, t), UA + x, FA + x, b ?? (t[0] < -3 && t[1] > -5 ? -1 : 1)); return { s, e: r.mid, h: r.end }; };
  const grip = grips ? add(knot, ru, -(p.gripAt || 27)) : null;
  const aN = armOf(shN, p.hn, p.eb, (p.sh || 0) * 0.5), aF = grip ? (() => { const r = ikp(shF, grip, 13, 17.5, -1); return { s: shF, e: r.mid, h: r.end }; })() : armOf(shF, p.hf);
  const wu = dir(p.w), wn = [-wu[1], wu[0]], tip = add(add(aN.h, wu, BLADE + 3), wn, -5.5), edge = add(add(aN.h, wu, BLADE - 2), wn, 0.6), cut = add(add(aN.h, wu, (BLADE + 3) * 0.7), wn, -2.6);
  const hp = add(add(add(nb, up, 0), fw, 1), [p.hx || 0, p.hy || 0]);
  return { up, fw, tw, nb, hip, knot, ropeTop, ru, shN, shF, hpN, hpF, lN: legOf(hpN, p.fn, p.ln), lF: legOf(hpF, p.ff, p.lf), aN, aF, tip, edge, cut, hp, grip };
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
// the sabre in its own frame: s from the fist toward the point, the edge on the side a quarter turn clockwise of it. Broad, and broader toward the
// end, a dark fuller along its back, the edge ground white; a gilt cross with curled ends, a knuckle bow, a gilt pommel
function sabre(L, J) {
  const q0 = (s) => clamp((s - 3) / BLADE), cv = (s) => -4.2 * q0(s) ** 2, T = 0.72, back = (s) => { const q = q0(s), r = max(0, (q - T) / (1 - T)); return cv(s) + (r ? lerp(-2.7, -1.8, r) + 1.5 * sin(PI * r) : -2.1 - 0.6 * (q / T)); }, edge = (s) => { const q = q0(s), r = max(0, (q - T) / (1 - T)); return cv(s) + (r ? -1.8 + 7.6 * (1 - r ** 1.9) : 2.1 + 3.7 * (q / T) ** 1.6); }, poly = [], N = 26;
  for (let i = 0; i <= N; i++) { const s = 3 + (BLADE * i) / N; poly.push(J.at(s, back(s))); } for (let i = N; i >= 0; i--) { const s = 3 + (BLADE * i) / N; poly.push(J.at(s, edge(s))); }
  L.poly(poly, (x, y) => { const [s, t] = J.st(x, y), dE = edge(s) - t, dB = t - back(s); return dE < 1.2 ? ST[6] : dB < 1 ? ST[s > BLADE * 0.76 ? 5 : 4] : dB < 2.1 && s < BLADE * 0.74 ? ST[2] : dE < 2.6 ? ST[5] : ST[4]; });
  L.poly(J.pts([[-4.4, -1.5], [2.4, -1.5], [2.4, 1.5], [-4.4, 1.5]]), LEATH[4]);
  for (const [a, b, c] of [[2.2, 4.2, 3], [2.6, 3.8, 4]]) L.poly(J.pts([[a, -5.4], [b, -5.4], [b + 0.4, 0], [b, 5.4], [a, 5.4], [a - 0.2, 0]]), GOLD[c]);
  for (const t of [-5.6, 5.6]) { const q = J.at(4, t), x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 1, 3, 3, GOLD[3]); L.rect(x, y - 1, 2, 1, GOLD[5]); L.rect(x - 1, y + 1, 2, 1, GOLD[2]); }
  const pm = J.at(-5.6, 0); L.rect(R(pm[0]) - 1, R(pm[1]) - 1, 3, 3, GOLD[3]); L.rect(R(pm[0]), R(pm[1]) - 1, 2, 1, GOLD[5]);
}
function foot(L, st, a, pitch, far) {
  const c = st.P(a), M = far ? STF : ST, ps = R(pitch / 15) * 15, co = cos(ps * D2R), si = sin(ps * D2R), pt = ([x, y]) => [c[0] + x * co - y * si, c[1] + x * si + y * co];
  L.poly([[-4, 3], [-4, -0.6], [-2.8, -3], [2.6, -3], [5.6, -0.4], [9.4, 1.2], [10.4, 3]].map(pt), (px, py) => { const dx = px + 0.5 - c[0], dy = py + 0.5 - c[1], x = dx * co + dy * si, y = -dx * si + dy * co, top = x < 2.6 ? -3 : -3 + (x - 2.6) * 0.62; if (y > 2) return M[0]; if (abs(x - 1.6) < 0.5 || abs(x - 5.2) < 0.5) return M[2]; return M[y < top + 1.5 && x > -2 ? 6 : y < top + 3 ? 4 : x < -2 ? 2 : 3]; });
}
// a leg in steel: a cuisse, a round knee with a gilt stud, a greave with a keel down its shin, a pointed shoe
function leg(L, st, g, far) {
  const { P } = st, M = far ? STF : ST, h = P(g.h), k = P(g.k), a = P(g.a);
  limb(L, h, k, 4.8, 4.9, 3.6, M, { at: 0.3, fn: (s, q, v) => X(v) }); foot(L, st, g.a, g.pitch, far);
  const sh = limb(L, k, a, 3.4, 4, 2.5, M, { at: 0.34, fn: (s, kk, v) => (s > sh0 - 2.2 && s < sh0 - 1 ? { c: GOLD[far ? 2 : 3] } : kk * -1 > 0.2 && kk * -1 < 0.5 && s > 3 ? X(v) + 0.3 : X(v)) });
  ball(L, k[0], k[1], 4.1, 4.1, M, { fn: (u, w, v, d) => (d > 0.8 ? v - 0.4 : X(v)) }); L.rect(R(k[0]) - 1, R(k[1]) - 1, 2, 2, GOLD[far ? 3 : 4]);
}
const sh0 = SHN;
// a shoulder: a round guard over a lame, gilt along its foot, a stud on it
function pauldron(st, c, a, far) {
  const M = far ? STF : ST;
  over(st, (L) => { const J = joint(st.P(c), a, 5), q = J.at(4.6, 0), r = far ? 5.4 : 6.4, o = J.at(0, 0);
    ball(L, q[0], q[1], r - 0.6, r - 1.4, M, { lift: -0.1, fn: (u, w, v, d) => (d > 0.8 && w > 0 ? { c: GOLD[far ? 2 : 3] } : X(v)) });
    ball(L, o[0], o[1], r, r - 0.4, M, { fn: (u, w, v, d) => (d > 0.82 && w > 0.1 ? { c: GOLD[(u > 0 ? 4 : 3) - (far ? 1 : 0)] } : d > 0.7 && d < 0.78 && w > 0 ? v - 0.5 : X(v)) }); L.rect(R(o[0]) - 1, R(o[1]) - 2, 2, 2, GOLD[far ? 3 : 4]); if (!far) L.px(R(o[0]), R(o[1]) - 2, GOLD[5]); }, { sep: ST[0], dx: -1, dy: 2 });
}
function arm(st, g, far, hand) {
  const M = far ? STF : ST, H = far ? HF : HN, body = (L) => {
    const s = st.P(g.s), e = st.P(g.e), h = st.P(g.h); limb(L, s, e, 3.6, 3.8, 3, M, { fn: (q, k, v) => X(v) }); const f = limb(L, e, h, 3, 3.9, 2.8, M, { at: 0.34, fn: (q, k, v) => (q > FA - 3.6 && q < FA - 2.2 ? { c: GOLD[far ? 3 : 4] } : X(v)) });
    ball(L, e[0], e[1], 3.3, 3.3, M, { fn: (u, w, v, d) => (d > 0.8 ? v - 0.4 : X(v)) }); if (hand === 'rope') { L.rect(R(e[0]) - 1, R(e[1]) - 1, 3, 3, GOLD[3]); L.rect(R(e[0]), R(e[1]) - 1, 2, 1, GOLD[5]); L.rect(R(e[0]) - 1, R(e[1]) + 1, 2, 1, GOLD[2]); } else L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, GOLD[far ? 2 : 3]);
    if (hand) st.stamp(L, H[hand], hand === 'rope' ? [3, 4] : [3, 3], g.h); };
  if (far) st.part(body, { sep: ST[0] }); else over(st, body, { sep: ST[0], dx: -1, dy: 3 });
}
// the cuirass: a broad breast, a waist of two lames, gilt along the neck, gilt clasps down the front; the harness strap across it that he hangs by
function torso(L, st, S, p) {
  const { P } = st, h = P(S.hip), J = joint(h, angOf(h, P(S.nb)), 3), tw = S.tw, m = new Img(L.w, L.h);
  m.poly(J.pts([[-1, -6.6], [4, -6.4], [8, -7.8], [13, -10], [17.4, -10.4], [20.4, -8], [22, -3], [21.6, 4], [19.6, 8.6], [15.6, 11.4], [11, 11.2], [7.4, 9], [3, 7.4], [-1, 7.4]]), 0xffffffff); const b = m.bounds();
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), kt = clamp((t - 0.6) / 11.6, -1, 1), up = s > 9.6, ks = up ? clamp((s - 14.5) / 10, -1, 1) * 0.75 : 0.1;
    let v = light(J.n[0] * kt * 0.95 + J.u[0] * ks, J.n[1] * kt * 0.95 + J.u[1] * ks) - (up ? 0 : 0.14), c = null; const keel = 9.6 - 0.02 * (t - 3) ** 2;
    if (abs(s - keel) < 0.6) c = ST[1]; else if (s > keel && s < keel + 1.7) v -= 0.22; else if (!up) { const q = (((s - 1.4) % 3.9) + 3.9) % 3.9; if (q < 0.9) c = ST[1]; else if (q > 3) v += 0.24; }
    if (up && abs(t - 4.4 + tw * 3) < 0.5 && s < 19) v -= 0.34; if (s > 19.4 + abs(t - 1) * -0.12 && s < 20.9) c = GOLD[t > 1 ? 4 : 3]; if (s > 20.9) c = RED[t > 0 ? 3 : 2]; L.px(x, y, c ?? band(ST, X(v))); }
  { const a = J.at(20, -4), c = J.at(0, 8), q = joint(a, angOf(a, c), 3), n = hypot(c[0] - a[0], c[1] - a[1]); inlay(L, m, (T) => { T.poly(q.pts([[0, -1.7], [n, -1.7], [n, 1.7], [0, 1.7]]), (x, y) => LEATH[q.st(x, y)[1] * (q.n[1] < 0 ? 1 : -1) > 0.7 ? 5 : q.st(x, y)[1] * (q.n[1] < 0 ? 1 : -1) < -0.8 ? 2 : 4]); const z = q.at(n * 0.42, 0), x = R(z[0]), y = R(z[1]); T.rect(x - 2, y - 2, 4, 4, GOLD[3]); T.rect(x - 1, y - 2, 3, 1, GOLD[5]); T.rect(x - 1, y - 1, 2, 2, LEATH[1]); }); }
  for (const s of [16.4, 13, 6.6, 2.8]) { const q = J.at(s, 8 - (s < 9 ? 2.2 : 0) - tw), x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 1, 3, 2, GOLD[3]); L.rect(x, y - 1, 2, 1, GOLD[5]); L.rect(x - 1, y + 1, 2, 1, GOLD[1]); }
}
// the kilt under it, pleat by pleat, gilt at the hem; the belt and its great buckle
function skirt(L, st, S, p) {
  const { P } = st, h = P(S.hip), J = joint(h, angOf(h, P(S.nb)), 3), lag = clamp(-(p.sim?.kilt[0][0] ?? 0), -4, 6);
  const kn = max(S.lN.k[0] - S.hip[0], S.lF.k[0] - S.hip[0]), push = clamp((kn - 4) * 0.5, 0, 8), bk = clamp((-min(S.lN.k[0] - S.hip[0], S.lF.k[0] - S.hip[0]) - 5) * 0.35, 0, 5);
  const hem = [[-11 - lag - bk, 13], [-6 - lag * 0.8, 14.4], [0 - lag * 0.7, 14.8], [5.5 - lag * 0.6 + push * 0.6, 14 - push * 0.35], [10.5 - lag * 0.4 + push, 11.6 - push * 0.7]].map(([x, d]) => P(add(add(S.hip, S.fw, x), S.up, -d)));
  drape(L, [-6.8, -3.4, 0, 3.8, 7.6].map((t) => J.at(1, t)), hem, RED, { folds: 4, depth: 0.5, base: 0.6, lean: 0.08, phase: 0.1, turn: -0.2, trim: GOLD.slice(1, 6), trimW: 2 });
  const b = sculpt(L, J.pts([[-1.8, -7.4], [2, -7.4], [2, 8.2], [-1.8, 8.2]]), LEATH, { bevel: 1.4, base: 0.6, contrast: 0.4 });
  const q = J.at(0.2, 4 - S.tw * 2), x = R(q[0]), y = R(q[1]); ball(L, x, y, 3.8, 3.4, GOLD.slice(1)); L.rect(x - 1, y - 1, 2, 2, LEATH[1]);
  const r = J.at(0.2, -3); L.rect(R(r[0]) - 1, R(r[1]) - 1, 2, 2, GOLD[4]);
}
// where the crest is set and how its hair would lie if nothing moved him: up off the crown, back in a low arch and down behind his shoulders
const crestRoot = (S, p) => (p.head === 'away' ? at(S.hp, 1, -14) : p.head === 'down' ? at(S.hp, 14, -4) : p.head ? at(S.hp, p.head === 'bow' ? 3 : p.head === 'loll' ? -3 : 1, -14) : at(S.nb, 0, -8));
function crestRest(S, p) { const a = p.head === 'down' ? 0 : (p.head === 'loll' ? -24 : p.head === 'bow' ? 12 : 0) + clamp((p.lean || 0) * 0.35, -14, 22), c = cos(a * D2R), z = sin(a * D2R); return (p.head === 'down' ? [[5, 2], [11, 6], [17.4, 8.2], [23.4, 8.4], [29.4, 8.4]] : [[-6.4, -4.4], [-13.4, -5], [-19, -0.4], [-22, 6.4], [-23, 14]]).map(([x, y]) => [x * c - y * z, x * z + y * c]); }
// the crest: one long fall of red horsehair from the crown, back over his shoulders and down, in locks, gilt along both edges, its end frayed
function plume(L, st, S, p) {
  const { P } = st, H = crestRoot(S, p), n = 60, pts = curve(p.sim ? p.sim.crest : crestRest(S, p), n).map((q) => P(add(H, q))), q = pts;
  const xs = pts.map((a) => a[0]), ys = pts.map((a) => a[1]);
  for (let y = R(min(...ys) - 8); y <= max(...ys) + 8; y++) for (let x = R(min(...xs) - 8); x <= max(...xs) + 8; x++) {
    let bd = 99, bi = 0; for (let i = 0; i <= n; i++) { const d = hypot(x + 0.5 - pts[i][0], y + 0.5 - pts[i][1]); if (d < bd) { bd = d; bi = i; } }
    const t = bi / n, w = (p.head === 'away' ? 0.8 : 1) * (1.6 + 3.5 * min(1, t * 2.4)) * (1 - 0.3 * max(0, (t - 0.72) / 0.28)); if (bd > w || (bi === n && bd > 1.2)) continue;
    const b = pts[min(n, bi + 1)], a = pts[max(0, bi - 1)], k = (bd * Math.sign((b[0] - a[0]) * (y + 0.5 - pts[bi][1]) - (b[1] - a[1]) * (x + 0.5 - pts[bi][0]))) / w, kk = k + 0.13 * sin(t * 8.5 - 0.6);
    if (t > 0.9 && (abs(kk - 0.36) < 0.13 || abs(kk + 0.3) < 0.13)) continue; if (t > 0.95 && kk > 0.36) continue;
    L.px(x, y, k > 0.7 ? GOLD[t > 0.62 ? 3 : 4] : k < -0.76 ? GOLD[2] : kk > 0.4 ? RED[5] : kk > 0.28 ? RED[3] : kk > 0 ? RED[4] : kk > -0.18 ? RED[2] : kk > -0.5 ? RED[3] : RED[2]); }
  const r = q[0]; L.rect(R(r[0]) - 3, R(r[1]) - 1, 5, 2, GOLD[3]); L.rect(R(r[0]) - 1, R(r[1]) - 1, 3, 1, GOLD[5]);
}
const CAPE = 40, capeRoot = (S) => add(add(S.nb, S.fw, -4.2), S.up, -3.2), capeRest = (p) => { const a = (p.hang ? 12 : 5) * D2R; return [1, 2, 3, 4, 5].map((i) => [-sin(a) * 8 * i, cos(a) * 8 * i]); };
// (heavy cloth: no length of it bends off the one above by more than 26 degrees, or flies above the level)
const eased = (a) => a.reduce((o, v, i) => (o.push(clamp(i ? clamp(v, o[i - 1] - 26, o[i - 1] + 26) : v, -24, 86)), o), []);
// the cape: gathered at the nape, falling behind him in three big folds to a gilt hem. u runs across it (its outer edge to his back), s down it
function cape(L, st, S, p) {
  const { P } = st, lean = eased(leans(p.sim ? p.sim.cape : capeRest(p))), sp = p.hang ? 15 : 11, len = CAPE, A = add(add(S.nb, S.fw, -8.5), S.up, -2.5), B = add(add(S.nb, S.fw, 0), S.up, -4), n = 3.3, U = 220, fold = (u) => { const q = u * n + 0.12; return q - Math.floor(q); };
  for (let i = 0; i <= U; i++) { const u = i / U, f = fold(u), l = len * (1 - 0.1 * u) + 1.6 * cos((f - 0.3) * 2 * PI); let w = add(A, sub(B, A), u);
    for (let s = 0; s <= l; s += 0.4) { const v = s / len, a = (along(lean, v) + sp * (1 - 2 * u) * (0.4 + 0.6 * min(1, v * 2)) + 3 * sin(v * 5 + u * 2) * v) * D2R; w = w[1] > -2.4 && cos(a) > 0 ? [w[0] - (a < 0 ? -0.34 : 0.34), w[1]] : [w[0] - sin(a) * 0.4, w[1] + cos(a) * 0.4]; const q = P(w), x = R(q[0] - 0.5), y = R(q[1] - 0.5);
      let t = f < 0.2 ? 5 : f < 0.5 ? 4 : f < 0.74 ? 3 : f < 0.9 ? 2 : 1; if (v < 0.16) t = min(t, 3); if (u > 0.72) t = max(1, t - 1);
      L.px(x, y, s > l - 2.2 ? GOLD[t >= 4 ? 4 : t >= 3 ? 3 : 2] : s > l - 3.3 ? RED[1] : u < 0.035 && v > 0.06 ? GOLD[3] : RED[t]); } }
}
// ... and seen from behind, square across both shoulders, six folds of it, its hem swung out the way he has come from
const across = (S) => (x, u) => add(add(S.hip, S.fw, x), S.up, u);
function capeAway(L, st, S) {
  const { P } = st, T = across(S), U = 260, len = 39, n = 5.2;
  for (let i = 0; i <= U; i++) { const u = i / U, k = 2 * u - 1, q = u * n + 0.35, f = q - Math.floor(q), l = len * (1 - 0.05 * k * k) + 1.7 * cos((f - 0.3) * 2 * PI);
    for (let s = 0; s <= l; s += 0.4) { const v = s / len, w = P(T(k * (10.6 + 7.4 * v ** 0.8) - 9 * v ** 1.7, TORSO - 0.4 - 2.6 * k * k - s * (1 - 0.05 * v))), x = R(w[0]), y = R(w[1]);
      let t = f < 0.2 ? 5 : f < 0.5 ? 4 : f < 0.74 ? 3 : f < 0.9 ? 2 : 1; if (k < -0.45) t = max(1, t - 1); if (v < 0.1) t = min(t, 3);
      L.px(x, y, s > l - 2.2 ? GOLD[t >= 4 ? 4 : t >= 3 ? 3 : 2] : s > l - 3.3 ? RED[1] : (u < 0.02 || u > 0.98) && v > 0.08 ? GOLD[u < 0.5 ? 2 : 4] : RED[t]); } }
}
// ... and lying: it has come down over his back like a pall, its hem over his thighs
function pall(L, st, S) {
  const x0 = S.nb[0] + 1, x1 = S.hip[0] - 12.5, n = x0 - x1, top = [[0, -13], [0.16, -18.5], [0.4, -17.5], [0.62, -15.5], [0.82, -16], [1, -9]], low = [[0, -7], [0.3, -5], [0.6, -7], [1, -3]], tr = (K, t) => { for (let i = 0; i + 1 < K.length; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (t - K[i][0]) / (K[i + 1][0] - K[i][0])); return K[K.length - 1][1]; };
  for (let i = 0; i <= n * 2; i++) { const t = i / (n * 2), a = tr(top, t), b = tr(low, t) + 1.6 * sin(t * 15); for (let y = a; y <= b; y += 0.5) { const v = (y - a) / (b - a), q = t * 3.6 + v * 0.55, f = q - Math.floor(q), p = st.P([x0 - n * t + v * -3 * t, y]); L.px(R(p[0]), R(p[1]), t > 0.955 ? GOLD[f > 0.5 ? 3 : 4] : t > 0.925 ? RED[1] : v > 0.9 ? GOLD[2] : RED[v < 0.12 ? 5 : f < 0.35 ? 4 : f < 0.7 ? 3 : 2]); } }
}
// its gathers over the near shoulder and round the neck, and the gilt clasp that holds it
function mantle(L, st, S) {
  const pt = (x, y) => st.P(add(add(S.nb, S.fw, x), S.up, y)), a = pt(-9.5, -1), poly = [[-9.5, -4], [-7, 0.5], [-2, 2.4], [4, 2], [7.4, -1.4], [6.4, -4.4], [0, -5.4], [-6, -7.4]].map(([x, y]) => pt(x, y));
  L.poly(poly, (x, y) => { const q = ((x - a[0]) * 0.55 + (y - a[1]) * 1.5) / 5.4, f = q - Math.floor(q); return RED[f < 0.25 ? 5 : f < 0.6 ? 4 : f < 0.82 ? 3 : 2]; });
  const c = pt(6.6, -3); ball(L, c[0], c[1], 2.6, 2.6, GOLD.slice(1));
}
function head(L, st, S, p) { const H = HEADS[p.head] || HEADS.level, h = p.helm || S.hp; if (p.hang) { const m = new Img(L.w, L.h), f = st.frame.img; for (const d of [[-1, 0], [0, -1], [-1, -1], [0, -2]]) st.stamp(m, H.dark, H.pivot, at(h, ...d)); for (let i = 0; i < m.d.length; i++) if (m.d[i] && f.d[i]) L.d[i] = m.d[i]; } st.stamp(L, H.cold, H.pivot, h); }
// where the rope is made fast: a gilt ring in the harness behind the helm, the rope's end whipped round itself above it
function knot(L, st, S) {
  const a = st.P(S.knot), kx = R(a[0]) - 2, ky = R(a[1]) - 9; ball(L, kx + 2, ky + 11, 3, 3, GOLD.slice(0, 5)); for (let r = 0; r < 9; r++) { L.rect(kx - 1, ky + r, 6, 1, r % 3 === 2 ? ROPE[1] : ROPE[3]); L.rect(kx + 3, ky + r, 2, 1, r % 3 === 2 ? ROPE[2] : ROPE[4]); }
}

// ---------------------------------------------------------------- the whole man, back to front
function figure(st, p, S) {
  const { P } = st, oy = st.frame.oy, grips = p.grip > 0.5 && p.hang && !p.cut;
  if (!p.lie) st.part((L) => cape(L, st, S, p));
  const ropes = () => { if (p.hang && !p.cut) st.part((L) => rope(L, P(grips ? add(S.grip, S.ru, 7) : S.knot), P(S.ropeTop), oy), { sep: ROPE[0] }); if (p.hang && p.cut) st.part((L) => rope(L, P(S.knot), P(add(S.knot, S.ru, -p.cut)), oy), { sep: ROPE[0] }); if (p.hang) st.part((L) => knot(L, st, S)); };
  // the far arm (and the noose he whirls), the far shoulder, the far leg
  if (p.loop > 0) st.part((L) => { const h = S.aF.h, sp = R(p.spin || 0) % 3, c = p.loop < 0.9 ? at(h, 1, 5) : sp === 0 ? at(h, -10, -5) : sp === 1 ? at(h, 9, -6) : at(h, -3, -11);
    if (p.loop < 0.9) ring(L, P(c), 5, 5); else ring(L, P(c), sp === 2 ? 10 : 13, sp === 2 ? 8 : sp ? 5 : 4);
    const a = P(h), b = P(c); L.line(a[0], a[1], b[0], b[1] + (p.loop < 0.9 ? -3 : 2), ROPE[3]); });
  if (!grips) arm(st, S.aF, true, p.loop > 0 ? 'hilt' : 'open');
  pauldron(st, add(S.shF, S.up, 0), angOf(P(S.shF), P(S.aF.e)) * 0.3, true);
  st.part((L) => leg(L, st, S.lF, true), { sep: ST[0] });
  st.part((L) => torso(L, st, S, p), { sep: ST[0] });
  over(st, (L) => leg(L, st, S.lN, false), { sep: ST[0], dx: -1, dy: 2 });
  over(st, (L) => skirt(L, st, S, p), { sep: RED[0], dx: -1, dy: 3, by: 2 });
  if (p.lie) over(st, (L) => pall(L, st, S), { sep: RED[0], dx: 0, dy: 2 }); else if (p.head) over(st, (L) => mantle(L, st, S), { sep: RED[0], dx: 0, dy: 2 });
  if (p.head) over(st, (L) => plume(L, st, S, p), { sep: RED[0], dx: -1, dy: 3 });
  ropes(); if (grips) arm(st, S.aF, true, 'rope');
  if (p.head) over(st, (L) => head(L, st, S, p), { sep: ST[0], dx: -1, dy: 2 });
  if (p.back) st.under((L) => { const J = joint(P(S.aN.h), p.w, 5); sabre(L, J); });
  arm(st, S.aN, false, p.sab ? 'open' : null);
  pauldron(st, add(S.shN, S.up, 0), angOf(P(S.shN), P(S.aN.e)) * 0.35, false);
  if (!p.back && !p.sab) st.part((L) => { const J = joint(P(S.aN.h), p.w, 5); sabre(L, J); st.stamp(L, FIST, [3, 3], S.aN.h); }, { sep: ST[0] });
  if (p.sab) st.under((L) => sabre(L, joint(P(at(p.sab, 0, -5)), p.sabW ?? 0, 5)));                                               // let go: it stands in the floor
}

// his back to us, halfway round in the gyre: the cape square across his shoulders, the crest down the middle of it, no face
function figureAway(st, p, S) {
  const { P } = st, oy = st.frame.oy, T = across(S), grips = p.hang, two = (s, h, b) => { const r = ikp(s, h, UA, FA, b); return { s, e: r.mid, h: r.end }; };
  const sw = two(T(-7, TORSO - 4), S.aN.h, -1);
  if (!grips) arm(st, two(T(9, TORSO - 3), at(T(9, TORSO - 3), 15, 6), 1), true, 'open');
  st.part((L) => { arm({ part: (d) => d(L), P: st.P, stamp: st.stamp }, sw, true, null); sabre(L, joint(P(sw.h), p.w, 5)); st.stamp(L, FIST, [3, 3], sw.h); });
  st.part((L) => leg(L, st, S.lF, true), { sep: ST[0] }); st.part((L) => leg(L, st, S.lN, false), { sep: ST[0] });
  over(st, (L) => skirt(L, st, S, p), { sep: RED[0], dx: -1, dy: 3, by: 2 });
  over(st, (L) => capeAway(L, st, S), { sep: RED[0], dx: -1, dy: 3 });
  if (grips) st.part((L) => rope(L, P(add(S.grip, S.ru, 7)), P(S.ropeTop), oy), { sep: ROPE[0] });
  pauldron(st, T(-10.5, TORSO - 3), 12, true); pauldron(st, T(10.5, TORSO - 3), -12, false);
  if (grips) arm(st, S.aF, true, 'rope');
  over(st, (L) => head(L, st, S, { ...p, hang: false }), { sep: ST[0], dx: -1, dy: 2 });
  over(st, (L) => plume(L, st, S, p), { sep: RED[0], dx: -1, dy: 3 });
}

// ---------------------------------------------------------------- the poses
const HANG = { hang: true, th: 0, lean: 0, tw: 0, ln: [46, 66, 40], lf: [26, 66, 48], hn: [9, 13], hf: [-5, 18], w: 84, head: 'level', eye: 0, grip: 1 };
const STAND = { hang: false, hip: [0, -33], lean: 6, tw: 0.1, fn: [9, -3, 0], ff: [-8, -3, 0], hn: [11, 9], hf: [-4, 14], w: 118, head: 'level', eye: 0 };
const LIE = { hang: false, hip: [-2, -7.5], lean: 86, tw: 0, ln: [-82, -4, 165], lf: [-76, 6, 165], hn: [-13, 7], hf: [22, 8], w: 100, head: 'down', lie: 1, sab: [-64, -30], sabW: 6, coil: 0 };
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
    { th: -7, lean: 14, head: 'level', eye: 1, grip: 1, hn: [-16, 5], w: -84, ln: [38, 50, 45], lf: [26, 58, 50] },
    { th: -8.5, lean: 25, tw: -0.4, head: 'level', eye: 1, grip: 1, sh: 1, hn: [-22, -4], w: -112, ln: [50, 72, 40], lf: [38, 82, 45] },
    { th: -9, lean: 26, tw: -0.4, head: 'level', eye: 1, grip: 1, sh: 1, hn: [-22.5, -5], w: -115, ln: [54, 78, 40], lf: [42, 88, 45] },
    { th: -2.5, lean: 14, tw: -0.2, head: 'level', eye: 1, grip: 1, hn: [-12, 3], w: -62, ln: [12, 30, 58], lf: [-4, 36, 62] },
    // (the swing carries the blade level at the height of his chest: whoever crouches or slides has it pass over him, and it never rises past a jump)
    { th: 5.5, lean: 4, tw: 0.3, head: 'level', eye: 1, grip: 1, hn: [15, 13], w: 68, ln: [-11, 44, 62], lf: [-38, 28, 75], sm: 2, from: 5 },
    { th: 9.5, lean: -8, tw: 0.5, head: 'level', eye: 1, grip: 1, hn: [17, 11], w: 78, ln: [-4, 36, 62], lf: [-30, 22, 72] },
    { th: 10.5, lean: -12, tw: 0.6, head: 'level', eye: 1, grip: 1, hn: [16, 12], w: 70, ln: [-2, 10, 62], lf: [-14, 16, 66] },
    { th: 10, lean: -18, tw: 0.4, head: 'loll', eye: 1, grip: 1, hn: [16, 3], w: 100, ln: [22, 12, 52], lf: [10, 18, 56] },
    { th: 7, lean: -12, head: 'level', grip: 1, hn: [8, 10], w: 100, ln: [26, 16, 55], lf: [14, 20, 58] },
    { th: 0, lean: 4, head: 'bow', hn: [3, 18], w: 70, ln: [8, 14, 58], lf: [-4, 18, 62] },
    { th: -3.5, lean: 5, hn: [6, 16], w: 74 },
    { th: 1.2, lean: -2 },
  ],
  saber: [
    { th: -0.5, head: 'level', eye: 1, grip: 1, hn: [0, 18], w: 30 },
    { th: -1.5, lean: -3, head: 'level', eye: 1, grip: 1, hn: [-6, 10], w: -40 },
    { th: -2.5, lean: -6, head: 'level', eye: 1, grip: 1, sh: 1, hn: [-13, -4], w: -118, ln: [14, 24, 55], lf: [4, 30, 58] },
    { th: -3, lean: -9, tw: -0.3, head: 'level', eye: 1, grip: 1, sh: 3, hn: [-17, -15], w: -148, hx: 1, ln: [60, 84, 34], lf: [40, 84, 40] },
    { th: -3.2, lean: -10, tw: -0.3, head: 'level', eye: 1, grip: 1, sh: 3, hn: [-17.5, -16], w: -151, hx: 1, ln: [62, 88, 34], lf: [42, 88, 40] },
    { th: -1, lean: -2, head: 'level', eye: 1, grip: 1, hn: [5, -17], w: -205, ln: [14, 24, 55], lf: [2, 30, 58] },
    { th: 3, lean: 8, tw: 0.4, head: 'level', eye: 1, grip: 1, hn: [16, 1], w: -272, ln: [11, 32, 56], lf: [-16, 16, 66], sm: 2 },
    { th: 4.5, lean: 14, tw: 0.4, head: 'bow', eye: 1, grip: 1, hn: [15.5, 13], w: -286, ln: [6, 30, 58], lf: [-22, 14, 70] },
    { th: 4.5, lean: 14, tw: 0.4, head: 'bow', eye: 1, grip: 1, hn: [14.5, 15], w: -289, ln: [6, 30, 58], lf: [-22, 14, 70] },   // (it stops at the height of his chest: a crouch goes under)
    { th: 3, lean: 9, grip: 1, hn: [12, 15], w: -292 },
    { th: 0, lean: 2, hn: [7, 16], w: -288 },
    { th: -1, lean: -1, w: -280 }, { th: 0.5, w: -276 }, { w: -276 },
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
    { th: -1, lean: 2, hn: [6, 16], w: 70 }, { th: -2, lean: 2 }, { th: 0.6 },
  ],
  gyre: [
    { head: 'level', eye: 1, grip: 1, hn: [3, 17], w: 60 },
    { tw: -0.5, head: 'level', eye: 1, grip: 1, hn: [-4, 14], w: 10, ln: [20, 30, 52], lf: [10, 36, 56] },
    { tw: -1, head: 'bow', eye: 1, grip: 1, hn: [-10, 8], w: -60, ln: [36, 56, 46], lf: [24, 62, 50] },
    { tw: -1, lean: -4, head: 'bow', eye: 1, grip: 1, hn: [-13, 6], w: -92, ln: [50, 78, 40], lf: [38, 86, 45] },
    { tw: -1, lean: -5, head: 'bow', eye: 1, grip: 1, hn: [-14, 6], w: -94, ln: [54, 82, 40], lf: [42, 90, 45] },
    { tw: -0.5, lean: -2, head: 'level', eye: 1, grip: 1, hn: [-10, 9], w: -80, ln: [30, 50, 50], lf: [20, 56, 54] },
    { tw: 0.8, head: 'level', eye: 1, grip: 1, hn: [17, 7], w: 88, ln: [12, 30, 55], lf: [-4, 36, 58], gy: 1 },
    { tw: -1, head: 'away', grip: 1, hn: [-19, 7], w: -88, ln: [10, 26, 62], lf: [-6, 24, 66], back: 1, gy: 2 },
    { tw: 0.8, head: 'level', eye: 1, grip: 1, hn: [17, 8], w: 92, ln: [10, 26, 56], lf: [-4, 32, 60], gy: 3 },
    { tw: 0.4, lean: 4, head: 'loll', grip: 1, hn: [14, 12], w: 70, ln: [8, 20, 58], lf: [-6, 26, 62] },
    { th: 1, hn: [8, 16], w: 58, grip: 1 }, { th: -1, hn: [8, 14], w: 76 }, { th: 0.5 }, {},
  ],
  noose: [
    { head: 'level', eye: 1, hn: [1, 19], w: 40, hf: [-2, 17] },
    { grip: 0, head: 'level', eye: 1, lean: -2, hf: [4, 9], loop: 0.4, coil: 0 },
    { grip: 0, head: 'level', eye: 1, lean: -4, hf: [3, -8], loop: 0.7, coil: 0, hn: [0, 19], w: 30 },
    { grip: 0, head: 'level', eye: 1, lean: -6, tw: 0.3, hf: [5, -22], loop: 1, spin: 0, coil: 0, ln: [12, 20, 55], lf: [2, 26, 58], hn: [0, 19], w: 30 },
    { grip: 0, head: 'level', eye: 1, lean: -7, tw: 0.3, hf: [3, -23], loop: 1, spin: 1, coil: 0, ln: [14, 22, 55], lf: [4, 28, 58], hn: [0, 19], w: 30 },
    { grip: 0, head: 'level', eye: 1, lean: -2, hf: [10, -20], loop: 1, spin: 2, coil: 0, hn: [0, 19], w: 34 },
    { grip: 0, head: 'level', eye: 1, lean: 8, tw: 0.6, hf: [17, -4], coil: 0, hn: [-3, 18], w: 30, ln: [-8, 10, 62], lf: [-18, 16, 66] },
    { grip: 0, head: 'level', eye: 1, lean: 10, tw: 0.6, hf: [18, 2], coil: 0, hn: [-3, 18], w: 30, ln: [-10, 10, 62], lf: [-20, 16, 66] },
    { grip: 0, head: 'level', eye: 1, lean: 8, tw: 0.5, hf: [17, 4], coil: 0, hn: [-2, 18], w: 34 },
    { grip: 0, head: 'level', lean: 5, hf: [14, 6], coil: 0 }, { grip: 0, hf: [8, 10], coil: 0 }, { grip: 0, hf: [2, 15], coil: 0 }, { coil: 0 }, { coil: 0 },
  ],
};
const MOVES2 = {
  // ------------ on foot
  saber: [
    { hip: [-1, -33], lean: 6, hn: [8, 6], w: 130, head: 'level', eye: 1 },
    { hip: [-3, -32], lean: 2, hn: [2, -2], w: 160, hf: [4, 10], head: 'level', eye: 1 },
    { hip: [-4, -32], lean: -2, tw: -0.3, sh: 2, hn: [-14, -8], w: 214, hf: [10, 8], head: 'level', eye: 1 },
    { hip: [-5, -31], lean: -5, tw: -0.5, sh: 3, hn: [-18, -13], w: 222, hf: [14, 6], head: 'level', eye: 1 },
    { hip: [-5, -31], lean: -6, tw: -0.5, sh: 3, hn: [-18.5, -13.5], w: 226, hf: [15, 6], head: 'level', eye: 1 },
    { hip: [-2, -32], lean: 2, tw: 0, sh: 3, hn: [-9, -21], w: 194, hf: [8, 10], head: 'level', eye: 1 },
    { hip: [2, -31], lean: 14, tw: 0.5, hn: [14, -9], w: 118, hf: [-4, 12], head: 'level', eye: 1, sm: 2 },
    { hip: [4, -30], lean: 18, tw: 0.6, hn: [18.5, 2], w: 88, hf: [-8, 10], head: 'level', eye: 1 },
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
    { hip: [2, -28], lean: 20, tw: 0.3, hn: [7, 12], w: 52, hf: [0, 12], head: 'level', eye: 1, sm: 2, sparks: 1 },
    { hip: [4, -30], lean: 10, tw: 0.6, hn: [17, 6], w: 100, hf: [-8, 8], head: 'level', eye: 1, sm: 1 },
    { hip: [4, -32], lean: 2, tw: 0.6, hn: [13, -12], w: 150, hf: [-10, 10], head: 'level', eye: 1, sm: 1 },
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
    { hip: [0, -32], lean: 2, tw: -1, hn: [-19, 6], w: -88, hf: [9, 9], head: 'away', back: 1, gy: 2, fn: [8, -4, 20], ff: [-8, -3, 0] },
    { hip: [1, -31], lean: 8, tw: 0.8, hn: [17, 7], w: 92, hf: [-8, 10], head: 'level', eye: 1, gy: 3 },
    { hip: [2, -31], lean: 12, tw: 0.4, hn: [14, 11], w: 70, head: 'loll' },
    { hip: [1, -32], lean: 10, hn: [12, 10], w: 95 }, { hn: [11, 9], w: 110 }, {}, {},
  ],
  noose: [
    { head: 'level', eye: 1, hn: [9, 10], w: 100, hf: [2, 10] },
    { head: 'level', eye: 1, hf: [5, 6], loop: 0.4, coil: 0, hn: [8, 11], w: 90 },
    { head: 'level', eye: 1, hip: [-2, -33], lean: 4, hf: [3, -8], loop: 0.7, coil: 0, hn: [6, 12], w: 80 },
    { head: 'level', eye: 1, hip: [-3, -32], lean: 0, tw: 0.3, hf: [4, -22], loop: 1, spin: 0, coil: 0, hn: [4, 13], w: 70 },
    { head: 'level', eye: 1, hip: [-3, -32], lean: -1, tw: 0.3, hf: [2, -23], loop: 1, spin: 1, coil: 0, hn: [4, 13], w: 70 },
    { head: 'level', eye: 1, hip: [-1, -32], lean: 6, hf: [9, -20], loop: 1, spin: 2, coil: 0, hn: [3, 14], w: 66 },
    { head: 'level', eye: 1, hip: [2, -31], lean: 16, tw: 0.6, hf: [17, -5], coil: 0, hn: [-6, 13], w: 40 },
    { head: 'level', eye: 1, hip: [3, -31], lean: 18, tw: 0.6, hf: [18, 0], coil: 0, hn: [-7, 13], w: 36 },
    { head: 'level', eye: 1, hip: [3, -31], lean: 16, tw: 0.5, hf: [17, 2], coil: 0, hn: [-6, 13], w: 40 },
    { head: 'level', hip: [2, -32], lean: 12, hf: [13, 5], coil: 0, hn: [0, 13], w: 70 },
    { lean: 10, hf: [6, 10], coil: 0, hn: [6, 11], w: 95 }, { coil: 0 }, { coil: 0 }, { coil: 0 },
  ],
};
const DROP = [
  { ...HANG, th: 0.5, lean: -8, head: 'loll', eye: 1, hn: [15, 1], w: 138, hf: [-10, -6], ln: [24, 20, 50], lf: [-14, 30, 60], cut: 9, cord: 1 },
  { ...HANG, th: 0.3, drop: 7, lean: 4, head: 'loll', eye: 1, hn: [15, 3], w: 118, hf: [-12, 0], ln: [14, 30, 30], lf: [-4, 36, 35], cut: 5, cord: 1 },
  { ...HANG, th: 0, drop: 15, lean: 12, head: 'level', eye: 1, hn: [8, 6], w: 100, hf: [-8, 8], ln: [20, 44, 10], lf: [-2, 40, 10], cut: 1, cord: 1 },
  { ...STAND, hip: [0, -20], lean: 30, tw: -0.2, hn: [-13, 2], w: -72, hf: [13, 14], head: 'bow', eye: 1 },
  { ...STAND, hip: [0, -19], lean: 32, tw: -0.2, hn: [-14, 3], w: -76, hf: [13, 15], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -25], lean: 22, hn: [5, 12], w: 62, hf: [8, 14], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -30], lean: 14, hn: [7, 11], w: 84, hf: [0, 14], head: 'level', eye: 1 },
  { ...STAND, hip: [0, -33], lean: 9, hn: [11, 9], w: 112, head: 'level', eye: 1 },
  { ...STAND, head: 'level' },
];
const PARRY = [
  { hn: [15, 3], w: 160, hf: [13, 0], head: 'level', eye: 1, lean: 6 },
  { hip: [-2, -32], lean: 1, hn: [18, 0], w: 184, hf: [15, -10], head: 'level', eye: 1, tw: 0.3 },
  { hip: [-1, -32], lean: 3, hn: [18.5, 0.5], w: 181, hf: [15.5, -10], head: 'level', eye: 1, tw: 0.3 },
  { hip: [-1, -33], lean: 5, hn: [13, 5], w: 138, hf: [11, 2], head: 'level', eye: 1 },
  { hip: [-3, -33], lean: 4, hn: [-3, 8], w: 104, hf: [10, 2], head: 'level', eye: 1, tw: -0.3 },
  { hip: [-4, -32], lean: 3, hn: [-7, 7], w: 93, hf: [14, 0], head: 'level', eye: 1, tw: -0.4 },
];
const DEATH2 = [
  { hip: [-3, -32], lean: -16, tw: -0.4, head: 'loll', eye: 1, hn: [6, 13], w: 58, hf: [-12, 4] },
  { hip: [-6, -31], lean: -24, tw: -0.5, head: 'loll', eye: 1, hn: [-7, 13], w: -4, hf: [-13, 0], fn: [7, -3, 0], ff: [-12, -3, 0] },
  { hip: [-7, -27], lean: -14, head: 'loll', hn: [-2, 10], hf: [-8, 12], sab: [-45, -50], sabW: 34, fn: [7, -3, 0], ff: [-12, -3, 0] },
  { hip: [-6, -19.5], lean: -4, head: 'loll', hn: [6, 2], hf: [6, 1], sab: [-62, -35], sabW: 12, ln: [20, 110, 170], lf: [8, 98, 170], fn: null, ff: null },
  { hip: [-6, -19.5], lean: -10, head: 'loll', hn: [5, -3], hf: [6, -3], sab: [-64, -30], sabW: 6, ln: [20, 110, 170], lf: [8, 98, 170] },
  { hip: [-5, -19.5], lean: 22, head: 'bow', hn: [8, 4], hf: [9, 6], sab: [-64, -30], sabW: 6, ln: [20, 110, 170], lf: [8, 98, 170] },
  { hip: [-3, -14], lean: 58, head: 'bow', hn: [13, 8], hf: [12, 8], sab: [-64, -30], sabW: 6, ln: [-40, 60, 170], lf: [-52, 50, 170] },
  { ...LIE, hip: [-2, -9], sab: [-64, -30], sabW: 8, cord: 1 },
  { ...LIE, sab: [-64, -30], sabW: 5, cord: 1 },
  { ...LIE, sab: [-64, -30], cord: 1 },
];
const DEATH1 = [
  { ...HANG, th: -1, lean: -10, head: 'loll', eye: 1, hn: [15, 2], w: 122, hf: [-12, -8], ln: [34, 24, 40], lf: [-22, 34, 70] },
  { ...HANG, th: 1, lean: 8, head: 'loll', eye: 1, hn: [-15, 6], w: -46, hf: [12, 2], ln: [-18, 28, 70], lf: [28, 22, 40] },
  { ...HANG, th: 0.4, lean: -2, head: 'bow', hn: [2, 19], hf: [-3, 18.5], sab: [-44, -50], sabW: 38, ln: [6, 8, 66], lf: [-6, 10, 68] },
  { ...HANG, th: 0, drop: 1, lean: 3, head: 'bow', hn: [3, 19], hf: [-2, 18.5], sab: [-62, -36], sabW: 14, cut: 8, cord: 1, ln: [8, 14, 50], lf: [-6, 18, 55] },
  { ...HANG, th: 0, drop: 14, lean: 8, head: 'loll', hn: [-12, 0], hf: [14, 0], sab: [-64, -31], sabW: 4, cut: 2, cord: 1, ln: [4, 6, 30], lf: [-5, 9, 35] },
  { ...STAND, hip: [-2, -17], lean: 34, head: 'bow', hn: [12, 10], hf: [11, 10], sab: [-64, -31], sabW: 4, ln: [10, 100, 170], lf: [-4, 92, 170], fn: null, ff: null, cord: 1 },
  { ...LIE, hip: [-2, -9.5], sab: [-64, -31], sabW: 2, cord: 1 },
  { ...LIE, hip: [-2, -8], sab: [-64, -31], sabW: 5, cord: 1 },
  { ...LIE, sab: [-64, -31], sabW: 4, cord: 1 },
  { ...LIE, sab: [-64, -31], sabW: 4, cord: 1 },
];

function poseOf(f) {
  const { name, j, a, bob } = f, s = sin, two = f.second;
  if (name === 'drop') return DROP[j];
  if (name === 'parry') return seq(STAND, PARRY, j);
  if (name === 'death') return two ? seq(STAND, DEATH2, j) : DEATH1[j];
  if (!two) {
    if (MOVES[name]) return seq(HANG, MOVES[name], j);
    if (name === 'hurt') { const u = f.hurt; return { ...HANG, grip: u > 0.5 ? 0 : 1, th: -1.6 * u, lean: -14 * u, tw: -0.4 * u, head: u > 0.5 ? 'loll' : 'level', eye: 1, hn: [9 + 5 * u, 13 - 11 * u], w: 84 + 34 * u, hf: [-5 - 12 * u, 18 - 24 * u], ln: [46 - 12 * u, 66 - 36 * u, 40], lf: [26 - 46 * u, 66 - 30 * u, 48 + 10 * u] }; }
    if (name === 'dodge') { const z = f.dodge; return { ...HANG, th: -2.5 * z, lean: 6 * z, hn: [9 + 3 * z, 13 - 4 * z], w: 84 + 14 * z, ln: [46 + 16 * z, 66 + 18 * z, 40 - 6 * z], lf: [26 + 18 * z, 66 + 18 * z, 48 - 8 * z] }; }
    // the idle and its sway: dead weight on the rope, turning a little; the ember wakes for two keys of the eight
    const k = f.walk ? 1.6 : 1, look = !f.walk && (j === 5 || j === 6);
    const sw = (d) => s(a - d); return { ...HANG, th: 2.3 * k * sw(0), lean: -8 * k * sw(0.9) + 2.3 * k * sw(0), tw: 0.3 * s(a + 1), ln: [46 + 7 * k * sw(1.7), 66 + 5 * cos(a - 1.7), 40], lf: [26 + 7 * k * sw(2.1), 66 + 5 * cos(a - 2.1), 48], hn: [9 + 1.5 * sw(1.5), 13], w: 84 + 6 * k * sw(1.9), eye: look ? 1 : 0, hx: look ? 1 : 0 };
  }
  if (MOVES2[name]) return stepIn(f, seq(STAND, MOVES2[name], j));
  if (name === 'hurt') { const u = f.hurt; return { ...STAND, hip: [-4 * u, -33 + 3 * u], lean: 8 - 30 * u, tw: -0.5 * u, head: u > 0.3 ? 'loll' : 'bow', eye: 1, hn: [11 - 7 * u, 9 + 6 * u], w: 118 - 74 * u, hf: [-4 - 8 * u, 14 - 10 * u], lag: -3 * u }; }
  if (name === 'dodge') { const air = j >= 2 && j <= 5, z = f.dodge;
    return { ...STAND, hip: [j === 1 ? 2 : air ? -2 : 0, [-30, -29, -35, -38, -37, -34, -28, -31][j]], lean: [10, 14, 2, -2, 0, 4, 16, 10][j], head: 'level', eye: 1, hn: [11 + 4 * z, 9 - 5 * z], w: 118 - 22 * z, hf: [-4 - 6 * z, 14 - 6 * z],
      fn: air ? [10 - 2 * z, -3 - [0, 0, 5, 8, 7, 3][j], -10] : [9, -3, 0], ff: air ? [-6 + 2 * z, -3 - [0, 0, 4, 9, 9, 4][j], 20] : [-8, -3, 0], lag: air ? 3 : 0 }; }
  if (f.walk) { const fn = [5 + STEP[j] * 3, -3 - LIFT[j], LIFT[j] ? -10 : 0], q = (j + 4) % 8, ff = [-5 + STEP[q] * 3, -3 - LIFT[q], LIFT[q] ? 16 : 0];
    return { ...STAND, hip: [0, -33 + [0, 1, 1, 0, 0, 1, 1, 0][j]], lean: 10 + s(a * 2), fn: fn.map((v, i) => (i < 2 ? R(v) : v)), ff: ff.map((v, i) => (i < 2 ? R(v) : v)), hn: [11, 9 + (j % 4 === 1 ? 1 : 0)], w: 116 + 3 * s(a * 2 + 1), hf: [-4 + 2 * s(a), 14], head: 'bow', eye: 1, lag: 1.5 }; }
  const twitch = j === 5 || j === 6;
  return { ...STAND, hip: [0, -33 + (bob > 0.4 ? 1 : 0)], lean: 8 + (bob > 0.4 ? 1 : 0), hn: [11, 9 + (bob > 0.4 ? 1 : 0)], w: 118 + 4 * s(a + 1), hf: [-4, 14 + (bob < -0.4 ? -1 : 0)], head: 'level', eye: twitch ? 1 : 0 };
}

// ---------------------------------------------------------------- what hangs on him, run through every clip
const solved = (f) => { const p = poseOf(f); return [p, solve(p)]; }, SIM = simulate(plan, (name, all) => {
  if (/^idle/.test(name)) return null; const foot = /2$/.test(name), i = foot ? 'idle2' : 'idle';
  return { start: name === 'drop2' ? 'idle' : i, end: /^death/.test(name) || name === 'drop' ? null : i };
}, {
  cape: { key: (f) => { const [p, S] = solved(f), r = capeRoot(S), b = add(S.hip, S.fw, -6.5), m = (b[0] - r[0]) / max(6, b[1] - r[1]); return { p: r, r: capeRest(p), lim: [1, 2, 3, 4, 5].map((i) => clamp(m * 8 * i, -30, 26) + (i > 3 ? 3 : 0)), fl: -2 - r[1] }; }, o: { g: 0.46, drag: 0.84, k: (i) => [0.06, 0.045, 0.035, 0.03, 0.025][i] } },
  crest: { key: (f) => { const [p, S] = solved(f), r = crestRoot(S, p); return { p: r, r: crestRest(S, p), fl: -4 - r[1] }; }, o: { g: 0.02, drag: 0.76, k: (i) => [0.8, 0.6, 0.4, 0.27, 0.19][i] } },
  kilt: { key: (f) => { const [, S] = solved(f); return { p: S.hip, r: [[0, 14]] }; }, o: { g: 0.3, drag: 0.84, k: () => 0.05 } },
});

// ---------------------------------------------------------------- one key
export function draw(k, f, prev) {
  const st = stage(k, f), { P } = st, p = { ...poseOf(f), sim: SIM(k, f) }, S = solve(p), atk = f.atk >= 0;
  const q = prev ? poseOf(prev) : null, adv = f.adv || 0;
  // the path the point came by since the last key (in this key's space), for a smear
  const path = (at = 'cut', n = 10) => { const out = []; for (let i = 0; i <= n; i++) { const t = i / n, m = t >= 1 ? S : solve(blendP(q, p, t)); out.push([m[at][0] - (1 - t) * adv, m[at][1]]); } return out; };
  const turn = (pts) => { let c = 0; for (let i = 1; i + 1 < pts.length; i++) c += (pts[i][0] - pts[i - 1][0]) * (pts[i + 1][1] - pts[i][1]) - (pts[i][1] - pts[i - 1][1]) * (pts[i + 1][0] - pts[i][0]); return c > 0 ? -1 : 1; };
  // the gyre's ring: the blade goes all the way round him; half of it passes on our side, half behind him
  const ringPts = (a0, a1, ry = 11, n = 16) => { const c = add(S.shN, [1, 9]); return Array.from({ length: n + 1 }, (_, i) => { const t = (lerp(a0, a1, i / n)) * D2R; return [c[0] + 49 * cos(t), c[1] + ry * sin(t)]; }); };
  // (round he goes with it: on the way round his cape and crest stand out behind him, then his back is to us)
  const fly = (a, l) => { let q = [0, 0]; return a.map((d) => (q = [q[0] - sin(d * D2R) * l, q[1] + cos(d * D2R) * l])); };
  if (p.gy === 1) p.sim = { ...p.sim, cape: fly([40, 60, 72, 78, 74], 8), crest: fly([112, 100, 92, 84, 68], 7) };
  if (p.gy === 2) p.sim = { ...p.sim, crest: [[0.5, 7], [0.5, 14], [-1, 21], [-4, 27.5], [-8, 33.5]] };
  if (p.gy === 3) p.sim = { ...p.sim, cape: fly([34, 54, 68, 82, 84], 8), crest: fly([116, 106, 96, 78, 58], 7) };
  if (p.gy === 2) figureAway(st, p, S); else figure(st, p, S);
  const late = [], swoosh = (at, w, from = 0) => { const t = path(at, 14).slice(R(from * 1.4)); st.part((L) => smear(L, t.map(P), w, SMEAR, { side: turn(t), hard: true })); };
  if (p.gy === 1) late.push([ringPts(174, 104, 28), 2]); if (p.gy === 2) late.push([ringPts(-8, -90), 2]); if (p.gy === 3) late.push([ringPts(174, 108, 28), 1]);
  if (p.sm && q) { if (p.thrust) swoosh('tip', 2, p.from); else late.push([path('tip', 14).slice(R((p.from || 0) * 1.4)).map(([x, y]) => [x, min(y, -2)]), p.sm]); st.part((L) => {
    if (p.sparks) for (const [x, n] of [[6, 3], [13, 2], [21, 3], [27, 2]]) { L.rect(R(P([x, 0])[0]), st.frame.oy - 2 - (n & 1), n, 1, FIRE[3]); L.rect(R(P([x, 0])[0]) + 1, st.frame.oy - 3 - (n & 1), n - 1, 1, FIRE[4]); } }); }
  // (the blow's boxes, and where the tell's glint sits, are the first repaint's: sameFight)
  if (atk) {
    if (f.name === 'noose') st.aim(f.j < 6 && p.loop >= 0.9 ? at(S.aF.h, 0, -6) : S.aF.h);
  }
  // ---- what the fight reads
  const anch = {};
  if (p.hang && !p.cut) anch.rope = S.ropeTop;
  if (!p.hang || p.cord) anch.cord = at(S.knot, -1, 2);
  if (f.name === 'noose') anch.hand = S.aF.h;
  const F = st.done({ anch, keep: (c) => KEEP.has(c), crumbleK: p.crumble || 0, cell: 8, spread: 18 }); for (const [t, w] of late) wake(F.F.img, t.map(P), [ST[5], ST[6]], w);
  return sameFight(3, f, F);
}

// ---------------------------------------------------------------- the noose he throws: an open loop turning as it flies
export function props(atlas) {
  const mk = (rx, ry, tail) => { const g = new Img(40, 28); ring(g, [20, 14], rx, ry); for (let i = 0; i < tail; i++) { g.px(20 - rx - 1 - i, 14 + (i >> 1), i % 3 ? ROPE[3] : ROPE[1]); g.px(20 - rx - 1 - i, 15 + (i >> 1), ROPE[2]); } g.outline(PAL.INK); return g; };
  const fr = [mk(9, 6, 6), mk(10, 3, 5), mk(8, 7, 6), mk(10, 4, 5)];
  fr.forEach((g, i) => { atlas.add('noose' + i, g, { ox: 20, oy: 14 }); if (i < 3) atlas.add('shot' + i, g, { ox: 20, oy: 14 }); });
}
