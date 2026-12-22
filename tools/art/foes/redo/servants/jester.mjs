// The Jester (the Household), redrawn from scratch. A lean, bent-kneed fool in scarlet and ivory motley, everything
// about him counter-changed: a mask half ivory, half scarlet with lit yellow eyes and a stitched grin, under a cap
// parted the other way with two long horns and a gold bell on each; a pleated ruff; a scarlet doublet with one sleeve in
// lozenges; a ragged skirt of points, each with its bell; one leg ivory, one scarlet, and slippers that curl. In his
// fist a marotte: his own head on a stick, small, grinning, in a cap of its own. The horns, the skirt and the bells are
// run tick by tick between the keys (_springs.mjs, hang() in _body.mjs), so they fly, droop and settle after him.
// He faces right, soles on y = 0.
import { clip, stage, joint, sculpt, add, mix, dir, angOf, ikp, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, hang, sheet, surface, swept, swivel } from './_body.mjs';
import { bones, turned, rolled, whip, strand, unballed, smoothed, streaks, stretch } from './_springs.mjs';
import { ribbon } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, ENV, PHOBOS: PH, HERO } = PAL;
const IV = PH.bone, SC = PH.blood, GOLD = ENV.gold, SKIN = HERO.skin, STEEL = G.steel, WOOD = PH.leather;
const down = (Rp, n) => Rp.map((_, i) => Rp[Math.max(0, i - n)]), SC_F = down(SC, 1), IV_F = down(IV, 1), SKIN_F = down(SKIN, 1), SHOE_F = down(SC, 2);
const TL = 19, LEG = 14;   // his trunk, hip to neck

// ---------------------------------------------------------------- the mask and the crown of the cap, by hand, at each tilt
const HP = { K: INK, W: IV[5], w: IV[4], v: IV[3], u: IV[2], t: IV[1], H: SC[5], R: SC[4], r: SC[3], q: SC[2], p: SC[1], o: SC[0], Y: GOLD[5], y: GOLD[4], g: GOLD[3], G: GOLD[2], h: GOLD[1] };
const LEVEL = grid(`
....qrRwv.....
..qrrRRWWwv...
.qrrRRRWWWwv..
.qrrRRRWWWWv..
.GgyyYYyyYyG..
.vwwWWWRRRRr..
uKKwWWRRRrKKq.
uKKKKvWRqKKKq.
uvKyyKWRKyyKr.
.vwKKwWRrKKrrr
.vwwwWWRrrrRHR
..uwwWWRRrrqq.
..uKKwWRRqKK..
..tuKWKRKYKp..
...tuKWKYKp...
....tuKKKp....
.....uwRq.....`, HP);
const LAUGH = grid(`
....qrRwv.....
..qrrRRWWwv...
.qrrRRRWWWwv..
.qrrRRRWWWWv..
.GgyyYYyyYyG..
.vwwWWWRRRRr..
uwKKwWRRRKKrq.
uKKyKKWRKKyKq.
uvKKKvWRqKKKr.
.vwwwwWRrrrrrr
.vwwwWWRrrrRHR
.uKKwWWRRrrKK.
.uKWKWKRKYKYK.
..tKpqqqqqpKp.
..tuKWKWKYKp..
...tuKKKKKp...
.....uwRq.....`, HP);
const BACK = grid(`
....qrrRwu......
..qrrRRRWWwu....
.qrrRRRRWWWwu...
qrrRRRGgYyWWwv..
qrRRGgyyWRRrwv..
.qGgyyWWWRRrKKq.
.hgwwWWWRRqKyKr.
..uwKKwWRRrKKrrR
..uKKyKWWRRrrrHH
..uvKyKwWRRrrqq.
..uvwKwwWRRrqK..
...uvwwKWWRrKK..
....uvKWKWKYKp..
.....utKKKKKp...
......tuvwRrq...
........uwRq....`, HP);
const DOWN = grid(`
...qrrRRwwv.....
.qrrRRRRWWWwv...
qrrRRRRRWWWWwv..
qrrRRRRWWWWWWwv.
GgqrRRRWWWWWWwv.
uwGgyyRWWWWWwgG.
uvwwWWGYyyYYyrr.
uvKKWWWWRRRRRrq.
.uvKKKwWRRRKKKq.
.uvwKyyKWRqKyyK.
..uvwKKKWRqKKKr.
.KwwwwwWWRRrrrrr
.uKWKwwWWRRrrRHR
..tuKWKKWRRrrqq.
...ttuKWKRRrKK..
.....ttuKKYKKp..
.......tuvKKp...
.........uRq....`, HP);
// tilt: how far thrown back; piv: the foot of the neck; horns: where they leave the crown (px from the pivot)
const face = (g, piv, tilt, horns) => ({ g, piv, tilt, horns });
const HEADS = {
  level: face(LEVEL, [7, 16], 0, [[-4, -13.4], [2.6, -13.6]]), laugh: face(LAUGH, [7, 16], 0, [[-4, -13.4], [2.6, -13.6]]),
  nodF: face(rolled(LEVEL, 1), [8, 16], -8, [[-3, -13.4], [3.6, -13.6]]), nodB: face(rolled(LAUGH, -1), [8, 16], 8, [[-5, -13.4], [1.6, -13.6]]),
  back: face(BACK, [10, 15], 26, [[-8, -10.4], [-1.4, -13.6]]), down: face(DOWN, [10, 17], -30, [[-7, -13], [1.4, -15]]),
  lie: face(turned(LAUGH, 3), [16, 7], 90, [[-13.2, 4], [-13.4, -2.6]]), over: face(turned(LEVEL, 2), [7, 0], 180, [[4, 13.4], [-2.6, 13.6]]),
};
// his own head on a stick
const MINI = grid(`
.y.......y.
yRr.....wwy
.rRr...wWv.
..rRr.wWw..
..qRRRWWw..
..GgyyYyg..
..vWWWRRr..
..wKKWKKr..
..vWWWRrrR.
..vKYKYKr..
...uWKRr...
....uvq....`, HP);
const FIST_ = `
.LSL.
SDLDL
SDSDS
SdSdS
.sds.`, OPEN_ = `
..L.....
..S..SL.
.SSSSS..
SSSSSSSL
SDSSs...
.SSSSSS.
..s.....
`, SKP = (Q) => ({ L: Q[4], S: Q[3], D: Q[1], d: Q[1], s: Q[2] });
const FIST = grid(FIST_, SKP(SKIN)), FIST_F = grid(FIST_, SKP(SKIN_F)), OPEN = grid(OPEN_, SKP(SKIN)), OPEN_F = grid(OPEN_, SKP(SKIN_F));
// a hand at the end of an arm: shut on something, or open, the fingers the way the arm points
function hand(L, J, open, far) {
  if (!open) return L.blit(far ? FIST_F : FIST, J.o[0] - 2, J.o[1] - 2);
  const g = far ? OPEN_F : OPEN, a = ((J.a % 360) + 360) % 360, q = a > 45 && a <= 135 ? 0 : a > 135 && a <= 225 ? 3 : a > 225 && a <= 315 ? -1 : 1;
  if (q === -1) L.blit(g, J.o[0] - 6, J.o[1] - 3, { flip: true }); else L.blit(turned(g, q), J.o[0] - [1, 3, 0, 3][q], J.o[1] - [3, 1, 0, 6][q]);
}
export const GRIDS = { ...Object.fromEntries(Object.entries(HEADS).map(([n, h]) => [n, h.g])), MINI, MINIF: turned(MINI, 1), FIST, OPEN };

// ---------------------------------------------------------------- what he is dressed in
const bell = (L, q, big) => { const x = R(q[0]), y = R(q[1]); if (big) { L.rect(x - 1, y - 2, 3, 4, GOLD[3]); L.rect(x - 2, y - 1, 5, 2, GOLD[3]); L.rect(x - 1, y - 2, 2, 1, GOLD[4]); L.rect(x, y - 1, 2, 1, GOLD[5]); L.px(x + 2, y - 1, GOLD[4]); L.px(x - 2, y, GOLD[2]); L.rect(x, y, 1, 2, INK); L.rect(x - 1, y + 1, 1, 1, GOLD[1]); L.px(x + 1, y + 1, GOLD[2]); } else { L.rect(x - 1, y - 1, 2, 3, GOLD[3]); L.rect(x, y - 1, 1, 2, GOLD[5]); L.rect(x - 1, y + 1, 2, 1, GOLD[1]); } };
// a limb in lozenges: the pattern rides the limb's own frame, its light is the limb's own
function lozenges(L, lm, w, from, to, off = 0, len = 5.6) { const m = lm.mask; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { if (!m.a(x, y)) continue; const i = from.indexOf(L.get(x, y)); if (i < 0) continue; const [s, t] = lm.J.st(x, y); if (Math.abs((((s + off) / len) % 1 + 1) % 1 - 0.5) * 2 + Math.abs(t) / w < 0.98) L.px(x, y, to[Math.min(5, i + (i < 4 ? 1 : 0))]); } }
function sleeve(st, L, S, H, bend, far) {
  const { P } = st, el = ikp(S, H, 9.6, 9.4, bend).mid, Rp = far ? SC_F : SC, o = { belly: 0.12, bevel: 1.8, base: 0.6, contrast: 0.62 };
  const u = st.limb(L, S, el, 3.7, 3, Rp, { ...o, belly: 0.24 }), f = st.limb(L, el, mix(el, H, 0.8), 3.1, 2.5, Rp, o);
  if (!far) { lozenges(L, u, 3.6, Rp, IV, 1.4); lozenges(L, f, 3.2, Rp, IV, 1.4); }
  const J = joint(P(H), angOf(P(el), P(H)), 5), F = far ? IV_F : IV;   // the frill at his wrist
  L.poly(J.pts([[-4.4, -2.4], [-2.4, -3.4], [-1.4, 0], [-2.4, 3.4], [-4.4, 2.4]]), (x, y) => F[J.st(x, y)[1] % 2 > 0.6 ? 3 : 5]);
  return J;
}
function hose(st, L, h, fx, up, turn, far, kb = -1) {
  const { P } = st, A = [fx, -4 - up], Kn = ikp(h, A, LEG, LEG, kb).mid, Rp = far ? SC_F : IV, q = P(A), V = swivel(q, turn);
  st.limb(L, h, Kn, 4, 3.1, Rp, { belly: 0.1, bevel: 2, base: far ? 0.6 : 0.7, contrast: 0.62 }); st.limb(L, Kn, add(A, [0, -1]), 3.1, 2, Rp, { belly: 0.26, at: 0.36, bevel: 1.8, base: far ? 0.6 : 0.7, contrast: 0.62 });
  const Sh = far ? SHOE_F : SC, tp = up * 0.3 * (turn ? 0 : 1);   // the slipper, its toe curled right over, and its bell
  sculpt(L, [V(-3, -2.4), V(2.2, -2.8), V(4.6, 0.6 - tp), V(8.6, 1.6 - tp), V(9.4, 3.4 - tp), V(8, 4), V(-3, 4)], Sh, { bevel: 1.5, base: 0.56, contrast: 0.7 });
  tube(L, [V(8, 2.6 - tp), V(10.6, 1.4 - tp), V(11, -1 - tp), V(9.6, -2.4 - tp)], [2.6, 2.2, 1.8, 1.4], Sh, 3); bell(L, V(8.6, -2.6 - tp));
  const c0 = V(-2.8, -2.6).map(R), c1 = V(2, -3).map(R); L.line(c0[0], c0[1], c1[0], c1[1], GOLD[far ? 2 : 4]);
}
// the doublet: three planes of scarlet, a dark seam and gold buttons down the front, an ivory sash and its buckle
function doublet(L, c) {
  const { wT, P } = c, secs = [[wT(19.4, -3.4), wT(19.2, 3.4)], [wT(14.6, -5.8), wT(13.6, 5.4)], [wT(8, -5.2), wT(7.4, 5.4)], [wT(2.4, -4.2), wT(2, 4.4)], [wT(-1.6, -5), wT(-2, 5)]];
  const at = surface(secs.map(([b, f]) => [0, 0.5, 1].map((u) => mix(b, f, u))));
  sheet(L, (u, v) => P(at(u, v)), (u, v) => {
    if (v > 0.8) return u > 0.7 && u < 0.92 ? GOLD[v < 0.86 ? 5 : 3] : IV[(u < 0.2 ? 2 : u < 0.45 ? 3 : u < 0.9 ? 4 : 3) - (v > 0.93 ? 1 : 0)];
    if (u > 0.62 && u < 0.7) return SC[1];
    const y = v * 5.2; if (u > 0.74 && u < 0.9 && v > 0.2 && y % 1 < 0.42) return GOLD[y % 1 < 0.22 ? 5 : 3];
    const fold = v > 0.55 && Math.abs(u - 0.3 - (v - 0.55) * 0.5) < 0.05 ? -1 : 0;
    return SC[Math.max(1, (u < 0.16 ? 1 : u < 0.42 ? 2 : u < 0.62 ? 3 : u < 0.95 ? 3 : 4) + fold)];
  }, { nu: 60, nv: 80 });
}
// the skirt: five points, scarlet and ivory by turns, each creased down its middle, a bell on every tip
const DAGS = 5, waist = (p) => { const b = bones(p, TL); return Array.from({ length: DAGS }, (_, i) => b.at(-0.4, -4.6 + i * 2.3)); };
function skirt(L, c) {
  const thr = c.p.skirt.map((t, i) => t.map((q, k) => [q[0] + (i - 1.8) * k * 0.62, q[1]])), n = thr[0].length - 1;
  const at = (x, v) => { const a = Math.max(0, Math.min(DAGS - 2, Math.floor(x - 0.5))), s = x - 0.5 - a, y = Math.min(n - 1e-6, v * n), r = Math.floor(y), k = y - r; return mix(mix(thr[a][r], thr[a][r + 1], k), mix(thr[a + 1][r], thr[a + 1][r + 1], k), s); };
  for (const i of [0, 4, 2, 1, 3]) { const Rp = i & 1 ? IV : SC;
    sheet(L, (u, v) => { const w = v < 0.5 ? 1.14 : 1.14 * (1 - v) / 0.5; return c.P(at(i + 0.5 + (u - 0.5) * w, v)); }, (u, v) => Rp[Math.max(1, (u < 0.52 ? 2 : i > 2 ? 4 : 3) + (i & 1 ? 1 : 0) - (v < 0.16 ? 1 : 0) - (i === 0 ? 1 : 0))], { nu: 16, nv: 60 }); }
  for (let i = 0; i < DAGS; i++) bell(L, c.P(add(at(i + 0.5, 1), [0, 0.6])));
}
// the ruff: starched pleats in two rows round his neck
function ruff(L, c) {
  const o = c.wT(19, 0.4).map((v, i) => v), J = joint(c.P(o), 180 - c.p.lean * (Math.abs(c.p.lean) > 40 ? 1 : 0.7), 5);
  for (let y = J.o[1] - 14; y < J.o[1] + 14; y++) for (let x = J.o[0] - 14; x < J.o[0] + 14; x++) {
    const [s, t] = J.st(x, y), e = Math.sqrt(Math.max(0, 1 - (t / 10.4) ** 2)), k = (((t + 40) % 3.4) / 3.4), scal = k > 0.2 && k < 0.8 ? 0.7 : 0; if (Math.abs(t) > 10.4 || s > e * 2.6 + scal || s < -e * 4 - scal) continue;
    const low = s < -0.6, kk = low ? k : (k + 0.5) % 1; L.px(x, y, IV[Math.max(1, (kk < 0.24 ? 2 : kk < 0.5 ? 4 : 5) - (low ? 0 : 1) - (t < -6 ? 1 : 0))]);
  }
}
const horn = (L, c, i) => { const h = HEADS[c.p.hd], q = strand(add(c.hN, h.horns[i]), c.p.horns[i], 2.5).map((p) => c.P([p[0], Math.min(p[1], -2)])), Rp = i ? IV : SC; ribbon(L, q, [6.4, 6.2, 5.4, 4.6, 3.8, 3, 2.4, 1.8], (s, u, x, y, nx, ny) => { const k = s * (nx * 0.61 - ny * 0.79); return Rp[k > 0.34 ? 4 : k < -0.4 ? 2 : 3 + (i ? 1 : 0)]; }); smoothed(L, Rp); bell(L, add(q[q.length - 1], [0, 1]), 1); };
function marotte(L, c, H, hand) {
  const ba = c.p.ba, J = joint(c.P(H), ba, 2), a = ((ba % 360) + 360) % 360;
  for (let s = -5; s < 13; s += 0.5) { const q = J.at(s, 0).map(R), b = Math.floor((s + 20) / 3) & 1; L.rect(q[0] - (Math.abs(J.u[0]) < 0.7 ? 1 : 0), q[1] - (Math.abs(J.u[0]) < 0.7 ? 0 : 1), Math.abs(J.u[0]) < 0.7 ? 2 : 1, Math.abs(J.u[0]) < 0.7 ? 1 : 2, b ? WOOD[4] : WOOD[2]); }
  const e = J.at(-5, 0).map(R); L.rect(e[0] - 1, e[1] - 1, 2, 2, GOLD[3]);
  const q = a > 112 && a < 245 ? 0 : a <= 112 && a > 45 ? 1 : a >= 245 && a < 315 ? 3 : 2, g = turned(MINI, q), piv = [[5, 11], [0, 5], [5, 0], [11, 5]][q], n = J.at(12, 0).map(R);
  L.rect(n[0] - 1, n[1] - 1, 3, 3, GOLD[4]); const nd = c.p.mini || [0, 0]; L.blit(g, n[0] - piv[0] + nd[0], n[1] - piv[1] + nd[1]);
  L.blit(hand, J.o[0] - 2, J.o[1] - 2);
  c.bHand = c.W(J.at(4, 0)); c.bTip = c.W(J.at(23, 0)); c.bHead = c.W(J.at(18, 0));
}
function knives(L, J, a0) { for (let k = 0; k < 3; k++) { const Jk = joint(J.o, a0 + (k - 1) * 30, 5), w = (s, t) => Jk.at(s, t); L.poly([w(2, -0.9), w(5, -0.9), w(5, 0.9), w(2, 0.9)], WOOD[3]); L.poly([w(5, -1.8), w(6, -1.8), w(6, 1.8), w(5, 1.8)], GOLD[4]); L.poly([w(6, -1.6), w(12, -1.2), w(15, 0), w(12, 1.2), w(6, 1.6)], (x, y) => STEEL[Jk.st(x, y)[1] * (Jk.n[0] * 0.6 - Jk.n[1] * 0.8) > 0 ? 6 : 4]); } }

// ---------------------------------------------------------------- one pose
function paint(st, f, p) {
  const { P } = st, b = bones(p, TL), h = HEADS[p.hd], W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy];
  const c = { st, f, p, P, W, wT: b.at, hN: add(b.N, add([1.4, 0.6], p.nod || [0, 0])) };
  st.part((L) => { const J = sleeve(st, L, b.SF, b.TF, p.bendF ?? 1, true); if (p.knives) knives(L, J, p.knives); hand(L, J, !p.knives && p.open !== 0, true); c.fHand = c.W(J.o); });
  st.part((L) => hose(st, L, b.hF, p.feet[2], p.feet[3], p.turnF || 0, true, p.kneeB));
  st.part((L) => hose(st, L, b.hN, p.feet[0], p.feet[1], p.turnN || 0, false, p.kneeB), { sep: SC[0] });
  st.part((L) => { skirt(L, c); doublet(L, c); }, { sep: SC[0] });
  const arm = () => st.part((L) => { const J = sleeve(st, L, b.SN, b.TN, p.bendN ?? 1, false); if (p.ba !== undefined) marotte(L, c, b.TN, FIST); else hand(L, J, true); }, { sep: SC[0] });
  if (!p.armOver) arm();
  st.part((L) => ruff(L, c), { sep: SC[0] });
  st.part((L) => { horn(L, c, 0); horn(L, c, 1); });
  st.part((L) => L.blit(h.g, ...((q) => [R(q[0]) - h.piv[0], R(q[1]) - h.piv[1]])(P(c.hN))), { sep: IV[0] });
  if (p.armOver) arm();   // flung up behind him it passes before the cap
  if (f.live) st.boxes.push(p.box);   // from his wrist to the marotte's cap
  st.aim(p.aim || (p.knives ? c.fHand : c.bTip || add(c.hN, [8, -6])));
  const d = st.done({ keep: (x) => x === HP.y || x === HP.Y || x === INK });
  if (p.arc) { const [a, m, z] = p.arcC; streaks(st, [[stretch(p.arc, 8, 18, 0), a, 2], [stretch(p.arc, 21, 28, 0), m], [stretch(p.arc, 12, 23, 3.4), m], [stretch(p.arc, 26, 31, 3.4), z], [stretch(p.arc, 10, 16, -3.4), z]]); }
  return d;
}

const base = () => ({ hip: [-1, -28], lean: 10, near: [15, 8], ba: 124, far: [-6, 10], bendF: 1, feet: [6, 0, -7, 0], hd: 'level', nod: [0, 0] });
const STRIDE = 2.9;
const DUR = { fan: [4, 4, 7, 7, 3, 5, 8, 6], flip: [4, 4, 4, 2, 2, 5, 6], bauble: [3, 4, 4, 4, 4, 4, 3, 3, 5, 6, 5], hurt: [3, 6, 6], death: [4, 4, 4, 4, 4, 3, 4, 5, 6, 13] };
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // springing on his bent knees, his head rolling from side to side, tittering; the little head nods after his
    const b = k([0, 0, 1, 2, 2, 1, 1, 0]); p.hip = [-1, -28 + b]; p.near = [15, 8 + b * 0.5]; p.ba = k([124, 122, 122, 124, 130, 130, 128, 126]); p.mini = k([[0, 0], [0, 0], [0, 1], [0, 1], [0, 0], [-1, 0], [-1, 0], [0, 0]]); p.far = [-6, 10 + b * 0.4];
    p.hd = k(['level', 'nodF', 'nodF', 'level', 'nodB', 'nodB', 'laugh', 'level']); p.nod = [0, k([0, 0, 0, 1, 1, 0, 0, 0])]; p.lean = 10 + b;
  } else if (name === 'walk') {   // a prowl on his toes: the shoulders turning against the hips, the head sinking between them on each step
    const b = k([0, 1, 0, -1, 0, 1, 0, -1]), tw = k([-1.2, -0.8, 0, 0.8, 1.2, 0.8, 0, -0.8]); p.hip = [-1, -27.6 + b]; p.lean = 15 + k([2, 1, 0, 0, 2, 1, 0, 0]); p.turn = tw; p.feet = walkFeet(j, STRIDE, 2, -2, 2); p.near = [15 + tw, 8 + k([1, 1, 0, 0, 0, 1, 1, 0])]; p.ba = 124 + k([2, 0, -4, -4, 0, 2, 2, 2]); p.mini = [k([0, 0, 1, 0, 0, 0, -1, 0]), k([0, 1, 0, 0, 0, 1, 0, 0])]; p.far = [-5 - tw * 4, 10 - Math.abs(tw)];
    p.hd = k(['nodF', 'nodF', 'level', 'level', 'nodB', 'nodB', 'level', 'level']); p.nod = [0, k([0, 1, 1, 0, 0, 1, 1, 0])];
  } else if (name === 'fan') {   // three knives out of his belt, fanned like cards at arm's length before you, the marotte let hang behind (held); and flicked
    p.far = k([[4, 9], [14, 3], [18.6, -2], [18.6, -3], [17, 6], [14, 10], [6, 11], [-3, 11]]); p.knives = k([0, 116, 124, 130, 0, 0, 0, 0]); p.bendF = 1;
    p.lean = k([14, 4, -7, -9, 26, 22, 16, 12]); p.hip = k([[-1, -27], [-2, -27], [-4, -26], [-4, -25.6], [4, -24], [3, -24], [1, -26], [-1, -28]]); p.feet = k([[6, 0, -7, 0], [6, 0, -8, 0], [7, 2, -9, 0], [7, 3, -9, 0], [13, 0, -8, 0], [13, 0, -8, 0], [9, 0, -8, 0], [6, 0, -7, 0]]);
    p.near = k([[11, 9], [2, 14], [-8, 13], [-9, 12], [-14, 4], [-12, 8], [-1, 15], [11, 9]]); p.ba = k([92, 20, -30, -36, -80, -66, 4, 96]); p.hd = k(['level', 'laugh', 'laugh', 'nodB', 'down', 'down', 'level', 'level']); p.bendN = k([1, 1, 1, 1, 1, 1, 1, 1]);
    if (j === 4) { p.arc = [[20, -66], [29, -62], [34, -54], [35, -44], [31, -36]]; p.arcC = [STEEL[6], STEEL[5], STEEL[4]]; p.aim = [16, -44]; }
  } else if (name === 'flip') {   // down, off his toes backward, right over with his knees at his chin, his legs coming round after him, and down again
    p.hip = k([[-1, -20], [-5, -38], [-1, -57], [-7, -46], [-3, -36], [-1, -20], [-1, -24]]); p.lean = k([24, -38, -196, 84, 22, 26, 16]); p.hd = k(['down', 'back', 'over', 'down', 'level', 'down', 'laugh']);
    p.feet = k([[6, 0, -7, 0], [9, 9, 4, 13], [-13, 53, -9, 57], [-19, 24, -13, 17], [2, 4, -8, 8], [8, 0, -8, 0], [6, 0, -7, 0]]); p.turnN = k([0, 0, 150, -60, 0, 0, 0]); p.turnF = k([0, -20, 150, -60, -20, 0, 0]);
    p.near = k([[-6, 12], [16, -8], [-12, -4], [11, 8], [14, -4], [13, 8], [13, 8]]); p.far = k([[-10, 8], [16, 6], [-10, -6], [8, 12], [12, -8], [-9, 8], [-6, 9]]); p.ba = k([60, 150, 262, 110, 150, 112, 126]); p.bendN = k([1, 1, -1, 1, 1, 1, 1]); if (j >= 3) p.round = 360; if (j === 2) p.nod = [-3, -2]; if (j === 3) p.nod = [1, 2];
  } else if (name === 'bauble') {   // right down on his haunches, one arm thrown wide, the marotte rattled high behind him (held); a spring, and it comes down over his head
    p.hip = k([[-1, -24], [-3, -19], [-4, -16], [-4, -16], [-4, -16], [-4, -15], [3, -35], [8, -25], [8, -21], [4, -24], [0, -27]]); p.lean = k([16, 10, 3, 5, 2, 0, 4, 32, 38, 26, 14]);
    p.near = k([[-15.5, -8], [-15.5, -10], [-17, -8], [-17.6, -6], [-17, -8], [-17.6, -6], [-18, -5], [15, 4], [13, 9], [12, 8], [13, 7]]); p.ba = k([196, 202, 206, 222, 204, 220, 188, 82, 62, 92, 124]); p.bendN = k([-1, -1, -1, -1, -1, -1, -1, 1, 1, 1, 1]); p.armOver = j < 7;
    p.far = k([[8, 8], [15, 4], [17, -1], [18, 0], [17, -2], [18, 0], [16, 4], [-9, 8], [-9, 8], [-7, 10], [-6, 10]]); p.feet = k([[7, 0, -8, 0], [9, 0, -9, 0], [10, 0, -10, 0], [10, 0, -10, 0], [10, 0, -10, 0], [10, 0, -10, 0], [9, 7, -3, 9], [17, 0, -3, 0], [17, 0, -3, 0], [12, 0, -5, 0], [6, 0, -7, 0]]);
    p.hd = k(['level', 'laugh', 'laugh', 'nodB', 'laugh', 'nodB', 'laugh', 'down', 'down', 'level', 'level']); p.mini = k([[0, 0], [0, 0], [-1, 0], [1, 0], [-1, 0], [1, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]);
  } else if (name === 'hurt') { p.hip = k([[-3, -28], [-5, -27], [-3, -27]]); p.lean = k([-14, -24, -8]); p.near = k([[16.5, -5], [15.5, -9], [14, 1]]); p.ba = k([128, 118, 130]); p.far = k([[-17, 5], [-18, 3], [-13, 9]]); p.feet = k([[8, 5, -9, 0], [7, 3, -11, 0], [6, 0, -10, 0]]); p.hd = k(['back', 'back', 'level']); }
  else if (name === 'death') {   // a pratfall, his last: his heels go from under him, he sits down on nothing, rolls onto his back with his legs in the air, and they flop
    p.hip = k([[-2, -27], [-6, -25], [-9, -21], [-12, -14], [-14, -6.6], [-15, -6], [-15, -5.4], [-15, -5.8], [-15, -5.4], [-15, -5.4]]); p.lean = k([-10, -24, -38, -46, -52, -72, -90, -88, -90, -90]);
    p.feet = k([[7, 1, -5, 0], [11, 7, -1, 1], [12, 15, 5, 7], [9, 20, 6, 13], [6, 18, 6, 11], [0, 23, 4, 18], [1, 21, 5, 14], [8, 12, 9, 6], [9, 0, 10, 1], [9, 0, 10, 0]]); p.turnN = k([10, 40, 62, 74, 70, 84, 80, 60, 24, 24]); p.turnF = k([0, 12, 44, 62, 64, 80, 80, 76, 60, 60]);
    p.near = k([[14, -9], [14, -11], [13, -12], [14, -10], [14, -6], [12, -8], [12, -4], [12, -2], [12, -1], [12, -1]]); p.ba = k([160, 150, 146, 136, 144, 160, 170, 150, 158, 152]); p.far = k([[-9, -6], [-10, -2], [-10, 2], [-10, 5], [-8, 5], [3, -10], [10, -3], [10, -2], [10, 1], [10, 1]]); p.bendF = k([-1, -1, 1, 1, 1, 1, 1, 1, 1, 1]);
    p.hd = k(['back', 'back', 'back', 'back', 'back', 'lie', 'lie', 'lie', 'lie', 'lie']); p.nod = k([[0, 0], [0, 0], [-1, 0], [-1, 1], [-1, 1], [-1, 1], [-1, -2], [-1, -2.6], [-1, -2], [-1, -2]]);
  } else if (name === 'jump') { p.hip = [-1, k([-21, -32, -30])]; p.lean = k([24, 2, 12]); p.feet = k([[7, 0, -8, 0], [4, 6, -4, 3], [8, 2, -6, 7]]); p.near = k([[10, 8], [17.5, -5], [15, 3]]); p.ba = k([112, 140, 122]); p.far = k([[-9, 9], [-17.5, 4], [-14, 7]]); p.hd = k(['down', 'laugh', 'level']); }
  else if (name === 'land') { p.hip = [-1, k([-20, -25])]; p.lean = k([28, 16]); p.feet = [8, 0, -8, 0]; p.near = k([[13, 9], [15, 8]]); p.ba = k([106, 116]); p.far = k([[-10, 6], [-7, 9]]); p.hd = k(['down', 'nodF']); }
  return p;
}
// heels over head the horns are flung faster than a spring can follow: set by hand, streaming after the turn, thrown up as he drops, slapped down as he lands
const FLUNG = [[2, [10, 0, -12, -24, -36, -46, -54], [-10, -30, -50, -66, -80, -88, -94]], [3, [232, 244, 254, 262, 268, 274, 280], [190, 204, 218, 232, 244, 254, 262]], [4, [214, 208, 204, 204, 208, 216, 226], [146, 152, 156, 156, 152, 146, 138]],
  [5, [240, 270, 300, 324, 340, 350, 356], [130, 100, 66, 40, 22, 10, 4]], [6, [200, 216, 236, 262, 290, 316, 338], [160, 146, 126, 100, 72, 48, 28]]];
// on his back they lie where they fell: the scarlet one along the floor, the ivory one over it
const FALLEN = [[5, [246, 258, 268, 276, 282, 286, 288], [212, 224, 238, 254, 270, 284, 296]], [6, [260, 266, 270, 272, 274, 274, 274], [230, 250, 270, 288, 304, 316, 324]], [7, [268, 270, 272, 272, 272, 270, 268], [240, 262, 284, 304, 320, 330, 336]], [8, [266, 268, 270, 272, 272, 272, 270], [236, 258, 282, 304, 322, 332, 338]], [9, [268, 270, 272, 272, 272, 270, 268], [240, 262, 284, 304, 320, 330, 336]]];
const miniOf = (p) => add(bones(p, TL).TN, dir(p.ba), 19);
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0);
  const root = (i) => (p) => { const b = bones(p, TL), h = HEADS[p.hd]; return { p: add(add(b.N, add([1.4, 0.6], p.nod || [0, 0])), h.horns[i]), a: h.tilt + (p.round || 0) }; };
  const horns = [[206, 226, 252, 278, 302, 322, 338], [154, 134, 108, 82, 58, 38, 22]].map((r, i) => whip(ps.map(root(i)), dur, { rest: r, loop, start: loop ? undefined : root(i)(rest), g: 0.34, k: 0.15, limp: name === 'death' ? (j) => (j < 5 ? 1 : 0.12) : undefined }));
  const sk = hang(ps.map(waist), dur, { n: 5, seg: 2.2, loop, start: loop ? undefined : waist(rest), g: 0.42, drag: 0.82, gap: 2.6, floor: -3 });
  if (name === 'bauble') { ps[7].arc = swept(miniOf, ps[6], ps[7], 0.12, 14); ps[7].arcC = [SC[4], SC[3], SC[2]]; ps[7].box = [18, -40, 36, 14]; ps[8].box = [18, -30, 34, 18]; }
  for (const [j, h0, h1] of { flip: FLUNG, death: FALLEN }[name] || []) { horns[0][j] = h0; horns[1][j] = h1; }
  ps.forEach((p, j) => { const h = HEADS[p.hd], a = h.tilt + (p.round || 0), free = name === 'flip' && j > 1 || name === 'death' && j > 4; p.horns = [horns[0][j], horns[1][j]]; if (!free) p.horns = [unballed(p.horns[0], 206 + a, 1), unballed(p.horns[1], 154 + a, -1)]; p.skirt = sk[j]; });
  return ps;
}
// a thrown knife, drawn as it lies at each of sixteen angles
function knifeShot(i) {
  const im = new Img(15, 15), a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], at = (s, t) => [7.5 + u[0] * s + n[0] * t, 7.5 + u[1] * s + n[1] * t];
  im.poly([at(-1, -1.3), at(6.4, 0), at(-1, 1.3)], (x, y) => ((x + 0.5 - 7.5) * n[0] + (y + 0.5 - 7.5) * n[1] < 0 === n[1] > 0 ? STEEL[6] : STEEL[4]));
  im.poly([at(-5.6, -0.9), at(-1, -0.9), at(-1, 0.9), at(-5.6, 0.9)], WOOD[3]); const g = at(-1.4, 0).map((v) => Math.floor(v)); im.px(g[0], g[1], GOLD[4]);
  im.outline(INK); return { img: im, ox: 7, oy: 7 };
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => { const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 8, 6, { loop: true }),
      walk: make('walk', 8, 4, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      fan: make('fan', 8, DUR.fan, { ev: { 4: 'fan' } }),
      flip: make('flip', 7, DUR.flip, { ev: { 5: 'land' } }),
      bauble: make('bauble', 11, DUR.bauble, { live: [7, 8] }),
      hurt: make('hurt', 3, DUR.hurt),
      death: make('death', 10, DUR.death),
    },
    shots: { knife: Array.from({ length: 16 }, (_, i) => knifeShot(i)) },
  };
}
