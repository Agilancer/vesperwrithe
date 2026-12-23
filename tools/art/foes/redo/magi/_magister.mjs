// The four magisters of the Rise (Rime Magus, Storm Magus, Ward-weaver, Blind Augur): the bones, the cloth and the hands they
// have in common, and nothing of what one knows them by. Each brings a suit S of his own (his head, mantle, front, hems, staff,
// colours, stance and light: rimemagus.mjs, stormmagus.mjs, wardweaver.mjs, blindaugur.mjs) and is drawn by robed(S).
//   rig(p, P)            the joints of a pose, the skirts' own space (sk) and the cape's (cp)
//   paint(st, f, pose)   one key: cape, far arm, boots, skirts, breast, belt, near arm, mantle, head, staff, hands, light
//   spring(keys, loop)   cape and skirts swung on springs through a clip
//   bake(table, clips)   the clips, held to the boxes, times and events the fight already has (table)
// Built on the robbers' body (../rogues/_men.mjs), as the Fire Adept and the Blood Acolyte are. The light is upper front.
import { lay, face, bodyOf, frameAt, shape, tube, leg, legOf, armTo, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, quarter, walkKey, puff, bakeClips, rows } from '../rogues/_men.mjs';
import { whip } from '../servants/_springs.mjs';
export { lay, face, bodyOf, frameAt, shape, tube, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, quarter, puff, bakeClips, rows, walkKey };
const RAD = Math.PI / 180;
export const DUST = [PAL.PHOBOS.ash[1], PAL.PHOBOS.ash[2], PAL.PHOBOS.ash[3]];

// ---- hands: M a ramp of five tones or more, i the place of its darkest
const GRIDS = {
  fist: [`
    .4554.
    345453
    345453
    234342
    .1221.`, [2, 2]],
  palm: [`
    .......5
    45...455
    .4555555
    .2344443
    ..12233.`, [2, 3]],
  halt: [`
    ..5.5..
    5.5.5.5
    5.5.5.5
    4545454
    3455554
    2344443
    .23443.
    ..222..`, [2, 6]],
  small: [`
    .5.5..
    .5.5.5
    .5.5.5
    .54545
    455554
    .34443
    ..222.`, [2, 5]],
  pinch: [`
    ...45.
    .45545
    345554
    .23445
    ..22..`, [1, 2]],
  open: [`
    ....5.5.
    .5..5.55
    .55.4545
    ..454554
    .3455455
    .234443.
    ..222...`, [2, 5]],
  limp: [`
    .3454..
    345555.
    2344454
    .233.45
    ..22..4`, [1, 1]],
  point: [`
    .4554...
    34554555
    2445444.
    .23443..
    ..122...`, [1, 2]],
  claw: [`
    ....45..
    .45..455
    .345..45
    .3445.4.
    23454455
    .2344444
    ..12233.`, [2, 4]],
  over: [`
    ..455...
    .345545.
    34545545
    3454.454
    .35..45.
    .4...4..`, [2, 2]],
};
export const hands = (M, i = 0) => Object.fromEntries(Object.entries(GRIDS).map(([n, [g, piv]]) => [n, mk(g, { k: INK, ...key({ 12345: [M, i] }) }, piv)]));

// ---- a round thing drawn in flat rings: [[radius share, dx, dy, colour], ...]
export function disc(L, q, r, rings) { for (const [k, dx, dy, c] of rings) { const e = r * k; for (let y = Math.floor(q[1] - r - 2); y <= q[1] + r + 2; y++) for (let x = Math.floor(q[0] - r - 2); x <= q[0] + r + 2; x++) if (Math.hypot(x + 0.5 - q[0] - dx * r, y + 0.5 - q[1] - dy * r) <= e) L.px(x, y, c); } }
// a thin ring, an oval if ry is given, broken in its gaps (degrees, 0 at the foot, 90 forward); near: which half (1 lower, -1 upper, 0 both)
export function hoop(L, q, rx, ry, T, { gap = [], turn = 0, half = 0, w = 1.1 } = {}) {
  for (let y = Math.floor(q[1] - ry - 2); y <= q[1] + ry + 2; y++) for (let x = Math.floor(q[0] - rx - 2); x <= q[0] + rx + 2; x++) {
    const dx = x + 0.5 - q[0], dy = y + 0.5 - q[1], d = Math.hypot(dx / rx, dy / ry), k = (Math.abs(d - 1) * rx * ry) / Math.hypot((dx / (d || 1) / rx) * ry, (dy / (d || 1) / ry) * rx); if (k > w / 2) continue; if (half && Math.sign(dy) !== half) continue;
    const a = ((Math.atan2(dx / rx, dy / ry) / RAD + 720 - turn) % 360); if (gap.some(([p, z]) => a > p && a < z)) continue; L.px(x, y, T[dy < -ry * 0.3 ? 2 : dy < ry * 0.45 ? 1 : 0]);
  }
}
// ---- a rod from its foot to its head in a staff's own space: s along it from the foot, t across (+ is before him as it
// stands); lit: which side of it the light is on
export function staffSpace(foot, a) { const u = dir(a), v = [-u[1], u[0]], m = (s, t = 0) => [foot[0] + u[0] * s + v[0] * t, foot[1] + u[1] * s + v[1] * t]; m.u = u; m.v = v; m.a = a; m.foot = foot; m.lit = v[0] * 0.48 - v[1] * 0.62 >= -0.02 ? 1 : -1; m.inv = (x, y) => { const e = [x - foot[0], y - foot[1]]; return [e[0] * u[0] + e[1] * u[1], e[0] * v[0] + e[1] * v[1]]; }; return m; }
// fn(s, t) -> a colour or nothing, asked of every pixel within r of the line s0..s1
export function along(L, m, s0, s1, r, fn) {
  const a = m(s0), b = m(s1); for (let y = Math.floor(Math.min(a[1], b[1]) - r - 1); y <= Math.max(a[1], b[1]) + r + 1; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - r - 1); x <= Math.max(a[0], b[0]) + r + 1; x++) { const [s, t] = m.inv(x + 0.5, y + 0.5); if (s < s0 || s > s1 || Math.abs(t) > r) continue; const c = fn(s, t); if (c) L.px(x, y, c); }
}
export const poly = (L, m, pts, c) => L.poly(pts.map(([s, t]) => m(s, t)), c);

// ---- hems: walk the foot of a skirt or cape (the lowest pixel of every column from y0 down), u its place across the cloth
export function hemOf(L, y0, x0, fn) { for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > y0; y--) if (L.a(x, y)) { b = y; break; } if (b >= 0) fn(x, b, x - x0); } }
// the pixels of a side edge, for cloth that lies along the ground (sg 1: its forward end, -1: its back end)
export function sideOf(L, x0, sg, fn) { for (let y = 0; y < L.h; y++) { let e = -1; for (let x = sg > 0 ? L.w - 1 : 0; sg > 0 ? x > x0 : x < x0; x -= sg) if (L.a(x, y)) { e = x; break; } if (e >= 0) fn(e, y); } }

// ---- the robe's skirts: the dark of the split, the far half falling away in the light, the near half in long folds no two
// alike. o: { n: the ramp's place of the middle tone, w: how much wider at the foot, split(L): what is laid down the join,
// hem(x, y, u, L): the foot of every column, y0 }
export function skirtOf(c, o) {
  const { st, sk, g, S } = c, M = o.M || S.ROBE, F = o.F || M, i = o.n ?? 3, w = o.w || 0, Z = -(S.len || 26), up = (c.p.toe ?? 2.4) + (S.toeUp || 0), Q = Z + up;
  lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [6, 2, 1], [9, Q + 1, 1], [0, Z + 1.6, 1]], M, i - 2, { sharp: 1, top: 0, under: 0, back: 0 });
    shape(L, sk, [[5, 2.4, 1], [6.8, 2, 1], [8.8, -5], [10.6 + w * 0.5, -15], [11.6 + w, Q - 0.4, 1], [9 + w, Q + 0.4], [7 + w * 0.5, Q - 0.8, 1], [6.8, -10]], F, i, { planes: [[i + 1, [[6.4, 3], [8.8, -4], [11 + w * 0.5, -15], [13 + w, Z - 2], [10 + w, Z - 2], [9.6, -14], [8, -6]]], [i - 1, [[4, 2], [5.8, 2], [7.4, -11], [8 + w * 0.6, Z - 2], [5, Z - 2]]]], top: 0, front: 1, under: 0, back: -1 });
    shape(L, sk, [[-5.8, 2.4, 1], [2.8, 2.4, 1], [3, -9], [3.8, Q - 1, 1], [0, lerp(Z, Q, 0.4) - 1], [-4.4, Z], [-7.6 - w * 0.6, Z - 0.8], [-10.4 - w, Z, 1], [-9, -16], [-7.2, -8]], M, i, { planes: [
      [i - 1, [[-7, 3], [-4.6, 3], [-5, -7], [-6.4, -15], [-6.8 - w * 0.5, Z - 2], [-13 - w, Z - 2], [-9, -10]]], [i - 2, [[-7.6, -9], [-6.6, -9], [-8 - w * 0.5, Z - 2], [-9.8 - w * 0.7, Z - 2]]], [i + 1, [[-4.2, 2], [-2.8, 2], [-3.4, -8], [-4.4, -16], [-4.8, Z - 2], [-6, Z - 2], [-5.6, -14], [-4.8, -6]]],
      [i - 1, [[-1.8, -4], [-1, -4], [-1, -14], [-0.4, Z - 2], [-3.4, Z - 2], [-2.4, -15]]], [i - 2, [[-1.4, -13], [-1, -13], [-1, Z - 2], [-2.2, Z - 2]]], [i + 1, [[1, 2], [2.4, 2], [2.6, -10], [2.6, Z - 2], [1.2, Z - 2], [1.4, -14]]]], top: 0, front: 0, under: 0, back: -1 });
    if (o.split) o.split(L);
    if (o.hem) { if (Math.abs(c.p.sa) < 34) hemOf(L, R(g.hip[1]) + 5, R(g.hip[0]), (x, y, u) => o.hem(x, y, u, L)); else { const q = c.p.sa < 0 ? 1 : -1, E = S.edge; sideOf(L, R(g.hip[0]) + q * 4, q, (x, y) => E.forEach((v, j) => L.px(x - q * j, y, v))); } }
  }, { sep: INK });
}
// down the join of a skirt: fn(L, q, s, k) at each px of its way from the belt to n px down (q the point, s the px from the belt)
export function downFront(L, c, x0, x1, n0, fn, a0 = 0) { const n = Math.min(n0, (c.S.len || 26) - (c.p.toe ?? 2.4) - (c.S.toeUp || 0) - 0.4), a = c.sk(x0, a0), b = c.sk(x1, -n), len = Math.max(1, Math.abs(Math.floor(b[1]) - Math.floor(a[1]))); for (let s = 0; s <= len; s++) { const q = c.sk(lerp(x0, x1, s / len), lerp(a0, -n, s / len)); fn(L, [R(q[0]), Math.floor(a[1]) + Math.sign(b[1] - a[1] || 1) * s], s, s / len); } }
// ---- the cape: its far half, all lining, seen past him; its near half in folds from the shoulder. o: { M, LIN, n, out: outline,
// planes, hem(x, y, u, L), line: the lining's outline }
export function capeOf(c, o) {
  const { st, cp, g } = c, M = o.M || c.S.CAPE, i = o.n ?? 2;
  if (o.line !== 0) lay(st, (L) => shape(L, cp, o.line || [[-3, 0], [4.4, 1], [4, 10], [2, 22], [0, 33, 1], [-8, 34], [-9, 20]], o.LIN || M, o.ln ?? 1, { top: 0, back: 0, under: 0, front: 0 }));
  lay(st, (L) => { shape(L, cp, o.out, M, i, { planes: o.planes, top: 0, back: o.back ?? 0, under: 0, front: 0 }); if (o.hem) { hemOf(L, R(g.top[1]) + 14, R(g.hip[0]), (x, y, u) => o.hem(x, y, u, L)); } tidy(L, 34); }, { sep: INK });
}
// scraps a cut hem leaves hanging by nothing are taken off
export function tidy(L, n) { const seen = new Uint8Array(L.w * L.h); for (let i = 0; i < seen.length; i++) { if (seen[i] || !(L.d[i] >>> 24)) continue; const run = [i]; seen[i] = 1; for (let j = 0; j < run.length; j++) { const x = run[j] % L.w, y = (run[j] / L.w) | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = (y + b) * L.w + x + a; if (x + a < 0 || x + a >= L.w || q < 0 || q >= seen.length || seen[q] || !(L.d[q] >>> 24)) continue; seen[q] = 1; run.push(q); } } if (run.length < n) for (const q of run) L.d[q] = 0; } }
// ---- on his back at his length: one knee up, the robe over it in one hard lit fold, its hem slanting to the floor. o: { n, hem(x, y, L) }
export function skirtDownOf(c, o) {
  const { st, p, g, S, ox, oy, F0 } = c, hx = p.hip[0], hy = p.hip[1], kx = g.lN.kn[0] - ox, ky = oy - g.lN.kn[1], i = o.n ?? 3, M = o.M || S.ROBE;
  if (p.knees) {
    const knee = (dx, dy, n) => lay(st, (L) => { const X = kx + dx, Y = ky + dy; shape(L, F0, [[hx - 3, 1, 1], [hx - 3, hy + 5.4, 1], [hx + 3, hy + 6], [X - 5.4, Y - 0.6], [X - 2.4, Y + 3.2], [X + 1.4, Y + 3.8], [X + 4.6, Y + 1.4], [X + 5.8, Y - 3], [X + 5, Y - 8], [X + 6, 7.4], [X + 7.4, 5, 1], [X + 1, 4.4, 1], [X - 5, 1.4], [hx + 3, 0, 1]], M, n, { planes: dx ? [] : [[n + 1, [[hx - 4, hy + 7], [hx + 3, hy + 7], [X - 5, Y + 1], [X - 2, Y + 4.4], [X + 3, Y + 4], [X + 1, Y + 1], [X - 3, Y], [hx + 3, hy + 3]]], [n + 1, [[X + 2.6, Y + 1], [X + 6.4, Y - 2], [X + 5, Y - 8], [X + 8, 4], [X + 5.6, 4], [X + 3, Y - 7]]], [n - 1, [[hx - 4, hy - 1], [hx + 5, hy - 1], [X - 3, Y - 7], [X - 1, 4], [hx - 4, 0]]], [n - 2, [[hx + 6, hy - 3], [X - 3, Y - 10], [X - 1.4, 5], [hx + 6, 2]]]], lines: dx ? [] : [[n - 1, [[X + 0.4, Y - 2], [X + 2.6, Y - 8], [X + 2, 6]]]], top: 1, front: 0, back: 0, under: 0 }); hemOf(L, 0, 0, (x, y) => { if (x > ox + X - 1 && y > oy - 10) S.edge.slice(0, 3).forEach((v, j) => L.px(x, y - j, v)); }); }, { sep: INK });
    knee(-4.4, 1.6, i - 1); knee(0, 0, i); return;
  }
  lay(st, (L) => {
    shape(L, F0, [[hx - 3, 1, 1], [hx - 3, hy + 5.8, 1], [hx + 4, hy + 5.2], [kx - 3, ky + 2.4], [kx, ky + 3.6], [kx + 3, ky + 2.4, 1], [kx + 6, ky - 5], [kx + 10, 3.4], [kx + 12, 0.6, 1], [hx, 0, 1]], M, i, { planes: [[i + 1, [[hx - 4, hy + 7], [hx + 4, hy + 6], [kx - 2, ky + 3.4], [kx + 3, ky + 3.4], [kx + 0.6, ky + 0.6], [kx - 4, ky - 0.6], [hx + 3, hy + 3]]], [i + 1, [[kx, ky + 1], [kx + 3.4, ky + 1], [kx + 13, 1], [kx + 8, 0], [kx + 4, ky * 0.4]]], [i - 1, [[hx - 4, hy - 1], [hx + 6, hy - 2], [kx - 1, ky - 5], [kx + 3, 0], [hx - 4, 0]]], [i - 2, [[hx + 5, hy - 4], [kx - 2, ky - 8], [kx, 0], [hx + 3, 0]]]], lines: [[i - 2, [[kx - 1, ky - 2], [kx + 2, ky - 9], [kx + 3, 0]]]], top: 1, front: 0, back: 0, under: 0 });
    for (let y = 0; y < ky + 2; y++) { let e = -1; for (let x = L.w - 1; x > ox + kx; x--) if (L.a(x, oy - 1 - y)) { e = x; break; } if (e >= 0) S.edge.forEach((v, j) => L.px(e - j, oy - 1 - y, v)); }
    if (o.front) o.front(L, (t) => [ox + lerp(hx + 2, kx - 2.6, t), oy - lerp(hy + 3.2, ky + 0.6, t)]);
  }, { sep: INK });
}
// the cape spread on the floor under him
export function capeDownOf(c, o = {}) { const { st, p, F0 } = c, hx = p.hip[0], M = o.M || c.S.CAPE, i = o.n ?? 2, z = p.spread ?? 1; lay(st, (L) => { shape(L, F0, [[-50, 0, 1], [-47.4, 1.8, 1], [-49.6, 3, 1], [-43, 4], [-30, 5], [-12, 4.4], [4, 3], [12, 2.4, 1], [14, 0, 1]].map(([x, y, q]) => [hx + 10 + (x < -30 ? -30 + (x + 30) * z : x), y, q]), M, i, { planes: [[i - 1, [[-52, 1.6], [16, 1.4], [16, -1], [-52, -1]]], [i + 1, [[-46, 4.4], [-32, 5.4], [-32, 3.8], [-45, 3]]]].map(([t, l]) => [t, l.map(([x, y]) => [hx + 10 + x, y])]), top: 0, under: 0, back: 0 }); sideOf(L, c.hx - 6, -1, (x, y) => (c.S.cedge || c.S.edge).forEach((v, j) => L.px(x + j, y, v))); }, { sep: INK }); }

const PACE = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
export function robed(S) {
  const K = S.K, B = S.B || { TH: 14.6, SH: 13, UA: 9.8, FA: 9.6 }, LEN = S.len || 26, HIP = S.IDLE.hip[1], CL = S.capeLen || 9;
  const BASE = { hip: [0, HIP], lean: 1, curl: 3, head: 'level', an: [14, 34], nh: 'fist', af: [12, 30], fh: 'limp', fn: [5.2, 0, 0], ff: [-3.8, 0, 0], sa: 0, cape: [0, 0, 0, 0], sw: 0, tw: 0, st: 180, ...S.IDLE };
  function rig(p, P = (q) => q) {
    const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.7 + p.tw, 11.8), SF = m(5 - p.tw * 0.8, 12.3 - (p.low || 0)), H = hip, r = p.sa * RAD, ca = Math.cos(r), sa = Math.sin(r), fy = H[1] + p.hip[1];
    const lng = (v) => (v ? { UA: B.UA * v, FA: B.FA * v } : B), aN = armTo(SN, P([p.an[0], -p.an[1]]), lng(p.rn), p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), lng(p.reach), p.bf ?? 1), nk = m((S.neck ?? 0.6) + p.tw * 0.3 + (p.hx || 0), 14.6 + (p.hy || 0));
    const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B), top = m(0, 12.8);
    // the skirts hang plumb from the belt (sa turns them with him when he is down), pushed out before by a knee, behind by a heel
    const kf = p.sa ? 0 : Math.max(0, Math.max(lN.kn[0], lF.kn[0]) + 3.8 - H[0] - 9.4), ft = p.sa ? 0 : Math.max(0, Math.max(lN.an[0], lF.an[0]) + 3 - H[0] - 11), kb = p.sa ? 0 : Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 6.4), sw = Math.tan(clamp(p.sw, -28, 28) * RAD), len0 = p.sa ? 1 : clamp((p.hip[1] - 2.8) / (HIP - 2.8), 0.34, 1.06), up = p.sa < -40 ? Math.max(0, H[1] - Math.min(lN.kn[1], lF.kn[1]) - 5) : 0;
    const sk = (x, y) => { const d = clamp(-y / LEN); let X = x + (x > 3 ? (d < 0.55 ? lerp(0, kf, d / 0.55) : lerp(kf, Math.max(ft, kf * 0.62), (d - 0.55) / 0.45)) : x < -2 ? -kb * d : 0) + sw * Math.max(0, -y); const Y = y < 0 ? y * len0 : y; if (!p.sa) return [H[0] + X, Math.min(H[1] - Y, fy - 1)];
      X *= 1 - (p.sa > 0 ? 0.3 : X > 0 ? 0.26 : 0.1) * d; if (up && x > 0) X += up * Math.min(1, x / 6) * (d < 0.6 ? d / 0.6 : Math.max(0, 1 - (d - 0.6) / 0.62)); return [H[0] + X * ca + Y * sa, Math.min(H[1] + X * sa - Y * ca, fy - 1)]; };
    // the cape: x forward, y DOWN its length from the shoulders, in four lengths each swung by its spring; what meets the floor
    // lies along it, and it is never longer nor shorter for it
    const tilt = m.tilt, bow = p.sa ? 1 : clamp((Math.abs(tilt) - 12) / 16), A = p.cape.map((a) => clamp(a, -300, 10));
    const cp = (x, y) => { if (y <= 0) return m(x, 12.8 - y); const f = lerp(clamp((4 - x) / 12, 0.12, 1), 1, bow); let q = [top[0], top[1]], a = 0;
      for (let s = 0; s < y; s++) { const d = Math.min(1, y - s); a = A[Math.min(3, Math.floor(s / CL))] * f; if (s < 13 && tilt > 6) a = Math.min(a, -tilt + 3); if (q[1] >= fy - 2.4 && Math.abs(a) < 88) a = -90; q = [q[0] + Math.sin(a * RAD) * d, q[1] + Math.cos(a * RAD) * d]; }
      const k = Math.max(bow, 1 - y / 5), t = (y < 5 ? -tilt * (1 - y / 5) + a * (y / 5) : a) * RAD; let n = [Math.cos(t * k), -Math.sin(t * k)]; if (q[1] >= fy - 6 && a < -50) n = [n[0], n[1] * 0.3]; return [q[0] + x * n[0], Math.min(q[1] + x * n[1], fy - 1)]; };
    // the staff goes through the hand that has it: planted (its foot on the floor under him) unless gr says how far up it he holds it
    const hq = p.stF ? aF.wr : aN.wr, hp = add(hq, [0.6, 0]), ft0 = p.stt ? P([p.stt[0], -p.stt[1]]) : p.ring ? (() => { const q = P([p.ring[0], -p.ring[1]]), d = sub(q, hp), n = Math.hypot(...d) || 1; return add(hp, [d[0] / n, d[1] / n], n - 64); })() : null, sa0 = ft0 ? Math.atan2(hp[0] - ft0[0], hp[1] - ft0[1]) / RAD : p.st, u = dir(sa0), gr0 = p.gr ?? Math.max(4, (fy - 0.6 - hp[1]) / Math.max(0.3, -u[1])), gr = ft0 ? Math.hypot(...sub(hp, ft0)) : gr0, foot = add(hp, u, -gr);
    return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk, cp, top, fy, staff: staffSpace(foot, sa0), gr };
  }

  // a sleeve in two lengths: the robe's to the elbow, wide; below it the close pale one with the bell of the robe's hanging off it
  const sleeve = (L, a, far, p, part = 0) => {
    const D = far ? (p.dim ?? 1) : 0, M = down(!far && S.NEAR ? S.NEAR : S.ROBE, D), W = S.SLEEVE, i = S.ri ?? 3, si = (S.si ?? 3) - D, v = sub(a.wr, a.el), flat = Math.abs(v[0]) / (Math.hypot(...v) || 1);
    if (part !== 2) tube(L, a.sh, a.el, [[0, 3.8, 3.7], [0.6, 3.6, 3.5], [1, 3.3, 3.2]], M, i, { cap0: 2.2, cap1: 2.8, map: ['.....', '..-..', '.....', '.-...', '..-..'] });
    const fore = () => tube(L, a.el, a.wr, [[0, 2.7, 2.6], [0.4, 2.7, 2.5], [1, 2, 1.9]], W, si, { cap0: 2.4, cap1: 0.4, map: ['.....', '..-..', '.....', '.-...', '.....'], mark: S.cuff ? ({ s, n, p: q, k }) => (q > n - 2.4 ? S.cuff(q > n - 1.2, k, D) : 0) : 0 }); if (!p.at) fore();
    // the bell: the robe's own wide sleeve ends a third down the forearm and hangs from there in a long point, plumb, dark inside
    if (part === 1) return; if (p.bell === 0) { fore(); return; }
    if (p.at) { fore(); tube(L, a.el, add(a.el, v, p.at), [[0, 3.2, 3.1], [1, 3.2, 3.2]], M, i, { cap0: 2.6, cap1: 0.4, map: ['.....', '.-...', '..-..'] }); }
    const bk = v[0] < -1 ? -1 : 1, c = add(a.el, v, p.at ?? 0.26), dr = (S.bell ?? 10) * (0.5 + 0.5 * flat) * (p.bell ?? 1), lag = p.lag || 0, T = [c[0] - lag - bk * 0.6, Math.max(c[1], a.el[1]) + dr], e = p.at ? [lerp(a.el[0], c[0], 0.5), lerp(a.el[1], c[1], 0.5)] : [a.el[0] - bk * 3, a.el[1] - 0.6], mid = [lerp(e[0], T[0], 0.4) - lag * 0.3, lerp(e[1], T[1], 0.62)];
    shape(L, (x, y) => [x, y], [[c[0] - bk * 0.6, c[1] - 3, 1], [c[0] + bk * 1.6, c[1] + 0.4], [T[0] + bk * 1.8, T[1] - 3], [T[0] + bk * 0.4, T[1] + 0.6, 1], [T[0] - bk * 2.4, T[1] - 0.8, 1], mid, e, p.at ? [c[0] - bk * 2.6, c[1] - 2.4] : [a.el[0] - bk * 1.6, a.el[1] - 3]], M, i, { planes: [[i - 1, [[e[0] - bk, e[1] - 3], [e[0] + bk * 2.4, e[1] + 1], [T[0] - bk * 0.6, T[1]], [T[0] - bk * 3, T[1] + 1], [mid[0] - bk * 2, mid[1] + 1]]], [i + 1, [[c[0] - bk * 2, c[1] - 4], [c[0] + bk * 0.6, c[1] - 1], [T[0] + bk * 0.8, T[1] - 3], [T[0] - bk * 0.2, T[1] - 1], [c[0] - bk * 1.4, c[1] + 2]]]], top: 1, back: 0, front: 0, under: 0 });
    const E = [[c[0] - bk * 0.4, c[1] - 2.4], [c[0] + bk * 1.4, c[1] + 0.8], [T[0] + bk * 1.6, T[1] - 2.6], [T[0] - bk * 0.4, T[1] + 0.2]]; for (let j = 0; j < 3; j++) { const q = E[j], w = E[j + 1], n = Math.ceil(Math.max(Math.abs(w[0] - q[0]), Math.abs(w[1] - q[1]))) || 1; for (let z = 0; z <= n; z++) { const x = R(lerp(q[0], w[0], z / n)), y = R(lerp(q[1], w[1], z / n)); L.px(x, y, S.TRIM[Math.max(1, (S.ti ?? 3) - D - (j === 2 ? 1 : 0))]); if (S.trimW > 1) L.px(x - bk, y, S.TRIM[Math.max(1, (S.ti ?? 3) - 1 - D)]); } }
  };
  const LEG = { cloth: S.HOSE || PAL.PHOBOS.black, ci: 2, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: S.BOOT || PAL.PHOBOS.leather, bi: 4, top: 0.24, shaft: [[0, 3, 2.8], [1, 2.6, 2.5]], cuff: 2, cuffW: 0.4 };
  const HN = S.HANDS, HF = S.HANDSF || S.HANDS;

  function paint(st, f, pose) {
    const p = { ...BASE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], flat = p.sa < -40, dead = flat && p.lie, i = S.ri ?? 3;
    const c = { st, f, p, g, m, sk, cp, ox, oy, P, W, flat, dead, hx: g.hip[0], S, K, F0: (a, b) => [ox + a, oy - b] };
    if (p.before) p.before(c); if (S.before) S.before(c);
    // ---- the cape
    if (flat) S.capeDown(c); else S.cape(c);
    const farArm = () => { lay(st, (L) => sleeve(L, aF, 1, { bell: p.bellF, lag: p.lagF, at: p.low ? 0.66 : undefined, dim: p.low ? 2 : 1 }), { sep: INK }); if (!p.stF) lay(st, (L) => stamp(L, HF[p.fh], aF.wr), { sep: INK }); };
    const staff = () => { if (S.staff && !p.nost) lay(st, (L) => S.staff(L, p.lost ? staffSpace(P([p.lost[0], -p.lost[1]]), p.lost[2]) : g.staff, p, c), { sep: INK }); };
    // what the far hand holds is behind the near arm and the face, whenever that arm is flung out before him
    const early = p.stBack || (p.stF && p.armOut); if (early && !p.stF) staff();
    if (!p.farOver) farArm(); if (early && p.stF) { staff(); lay(st, (L) => stamp(L, HF[p.fh], aF.wr), { sep: INK }); }
    lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
    // ---- the skirts, the breast, the belt
    if (dead) S.skirtDown(c); else S.skirt(c);
    lay(st, (L) => S.breast(L, c), { sep: INK });
    lay(st, (L) => S.belt(L, c), { sep: INK });
    if (p.farOver) farArm();
    // the upper arm is under the mantle, the forearm over it (all of the arm, when it is flung out)
    const near = (part) => lay(st, (L) => sleeve(L, aN, 0, { bell: p.bell, lag: p.lag }, part), { sep: INK });
    if (!p.armOut) near(1);
    S.mantle(c);
    if (p.armOut) { near(0); if (S.cap) S.cap(c); }
    // ---- the head
    const hd = S.HEAD[p.head]; if (S.nape) S.nape(c);
    if (p.hq) lay(st, (L) => stamp(L, quarter(hd, p.hq), g.nk), { sep: INK }); else face(st, hd, g.nk, { sep: INK });
    if (S.over) S.over(c); if (!p.armOut) near(2);
    // ---- the staff and the hands on it
    if (!early) staff();
    if (p.nh) lay(st, (L) => stamp(L, HN[p.nh], p.stF || p.lost || !S.staff ? aN.wr : add(aN.wr, [0, 0])), { sep: INK });
    if ((p.stF && !early) || p.fhOver) lay(st, (L) => stamp(L, HF[p.fh], aF.wr), { sep: INK });
    if (p.light) p.light(c); if (S.light) S.light(c);
    const tip = p.tip ? p.tip : S.tip ? W(S.tip(c)) : W(aN.wr);
    const anch = S.anch ? Object.fromEntries(Object.entries(S.anch(c)).map(([n, q]) => [n, W(q)])) : {};
    return { ...finish(st, { foot: S.foot ?? 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: S.keep, hold: S.hold, tip, after: (I) => { if (p.after) p.after(I, c); }, anch, air: p.dust || p.air ? (L) => { for (const [x, r] of p.dust || []) puff(L, [ox + x, oy], r, DUST); if (p.air) p.air(L, c); } : 0 }), hand: W(aN.wr), far: W(aF.wr) };
  }
  const spring = (cl, loop, o = {}) => {
    const gs = cl.map(({ p }) => rig({ ...BASE, ...p })), dur = cl.map((q) => q.dur), rt = (n, a) => gs.map((q, j) => ({ p: q[n], a: a(cl[j].p) })), wave = (k, w, u) => (j, n) => k * Math.sin(j * w + n * u);
    const a = whip(rt('top', (p) => (p.ca || 0) + (o.ca || 0)), dur, { rest: [0, 0, 0, 0], k: S.stiff ?? 0.13, g: 0.14, c: 0.2, l: 11, loop, wind: loop ? wave(0.006, (2 * Math.PI) / cl.length, -0.8) : null });
    const b = whip(rt('hip', (p) => p.sx || 0), dur, { rest: [0, 0], k: 0.16, g: 0.2, c: 0.24, l: 9, loop }), h = whip(gs.map((q) => ({ p: q.aN.wr, a: 0 })), dur, { rest: [0], k: 0.2, g: 0.3, c: 0.3, l: 8, loop }), hf = whip(gs.map((q) => ({ p: q.aF.wr, a: 0 })), dur, { rest: [0], k: 0.2, g: 0.3, c: 0.3, l: 8, loop });
    return cl.map((k, j) => ({ ...k, p: { cape: a[j], sw: b[j][1] * 0.7, lag: clamp(-h[j][0] * 0.12, -3, 3), lagF: clamp(-hf[j][0] * 0.12, -3, 3), ...k.p } }));
  };
  // struck down: he sags on what he holds, his knees go, he sits down backwards and is laid at his length on his own cape, one
  // knee up, the crown on him and his eyes shut. o[j]: what is this one's own in key j; dur: the times
  const fall = (dur, o = {}) => {
    // o.way: 0 on his back with a knee up; 1 stretched out flat, an arm flung past the head; 2 both knees drawn up, his hands folded on his breast
    const way = o.way || 0, D = { lean: -88, curl: 0, head: 'out', hq: 3, sa: -86, lie: 1, bell: 0.4, bellF: 0.4, bn: 1, bf: 1, hx: 1.4, nh: 'limp', lag: 0, lagF: 0 }, h = HIP - 30;
    const l = [
      { hip: [-2, HIP - 0.8], lean: -13, curl: -5, tw: -1, head: 'wince', af: [15, 43], fh: 'open', fn: [5.4, 2, -12], ff: [-7, 0, 0] },
      { hip: [-2.6, 26.4 + h], lean: 6, curl: 12, head: 'spent', af: [14.6, 38], fh: 'fist', fn: [5, 0, 0], ff: [-8, 0, 0] },
      { hip: [-4.6, 20], lean: 2, curl: 14, head: 'spent', af: [12, 27], fh: 'open', fn: [6.4, 0, 0], ff: [-7, 0, 24] },
      { hip: [-8, 12.6], lean: -26, curl: 4, head: 'wince', an: [6, 20], nh: 'open', af: [-19, 6], bf: -1, fh: 'limp', fn: [9, 0, 0], ff: [3, 2, -20], sa: -30, cape: [-14, -22, -62, -90] },
      { ...D, hip: [-10, 8.4], lean: -62, sa: -72, an: [-4, 15], nh: 'open', af: [-9, 24], fh: 'open', farOver: 1, fn: [9.4, 0, 0], ff: [14, 3, -40], hx: 1, spread: 0.7 },
      { ...D, hip: [-10, 7.6], an: [-3, 11], nh: 'open', af: [-12, 17], farOver: 1, fh: 'open', fn: [8.4, 0, 0], ff: [18.4, 0, -74], dust: [[-50, 4], [-56, 2.6]], spread: 0.9 },
      { ...D, hip: [-10, 8.8], lean: -87, an: [-2, 6], af: [-19, 14.8], fh: 'limp', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -74] },
      { ...D, hip: [-10, 8.2], an: [-2, 4.4], af: [-18.6, 14], fh: 'limp', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] },
      { ...D, hip: [-10, 7.9], an: [-2, 4], af: [-18.6, 13.6], fh: 'limp', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] },
      { ...D, hip: [-10, 7.6], an: [-2, 3.8], af: [-18.6, 13.4], fh: 'limp', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] }];
    if (way === 1) { Object.assign(l[4], { fn: [14, 1, -60], ff: [15, 4, -50], an: [-20, 21], bn: -1, af: [-6, 14], fh: 'limp' }); for (const j of [5, 6, 7, 8, 9]) Object.assign(l[j], { fn: [16.6, 0, -66], ff: [18.6, 0, -72], an: [[-37, 13], [-42, 4], [-42.4, 2.8], [-42.6, 2.4], [-42.6, 2.2]][j - 5], bn: -1, nh: 'limp', armOut: 1, bell: 0.3, af: [-13, 12.6 - (j > 5 ? 0.8 : 0)] }); }
    if (way === 2) { Object.assign(l[4], { fn: [9, 0, 0], ff: [5, 1, -10], knees: 1 }); for (const j of [5, 6, 7, 8, 9]) Object.assign(l[j], { lean: -87, hip: [-7, l[j].hip[1] + 0.2], fn: [9, 0, 0], ff: [4.4, 0, 0], knees: 1, an: [-14.6, 15.6 - (j > 5 ? 0.8 : 0)], nh: 'fist', af: [-12, 17 - (j > 5 ? 0.8 : 0)], fh: 'fist', farOver: 1 }); }
    return spring(l.map((p, j) => ({ dur: dur[j], p: { ...p, ...(o[j] || (j > 6 && o[6]) || {}) } })));
  };
  const step = (j, s, near = 0.8, far = -0.6, lift = 0.85) => { const c = PACE[j] / 2, q = (j + 4) % 8; return { toe: [5, 4.4, 2.6, 2, 5, 4.4, 2.6, 2][j], ...walkKey(j, s, near, far, lift), c, sx0: s * PACE[q], sy0: [0, 0, 0, 0, 1, 3, 3.4, 1.6][q], tw: -c * 1.2, hip: [0, HIP - 0.8 + [-0.6, 0, 0.7, 0.5, -0.6, 0, 0.7, 0.5][j]], hx: [0.4, 0.2, -0.3, 0, 0.4, 0.2, -0.3, 0][j], hy: [0, -0.9, -0.5, 0, 0, -0.9, -0.5, 0][j] }; };
  // table: { clip: { body, pt } }, the boxes and points the fight already reads; clips: { name: { keys, loop, ev, ... } }
  const bake = (clips) => bakeClips(K, paint, clips);
  return { rig: (p, P) => rig({ ...BASE, ...p }, P), paint, spring, step, fall, bake, K, BASE };
}
export const k = (dur, p) => ({ dur, p });
// the eyes shut (or the light in them out): every pixel of colour a becomes b, in rows from y0 down
export const recolour = (h, map, y0 = 0) => { const img = Img.from(h.img); for (let y = y0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (map.has(c)) img.px(x, y, map.get(c)); } return { img, piv: h.piv }; };
// a head tipped by whole pixels about its pivot: deg forward (minus: back). Its rows slide, then its columns sink a little toward
// the way it tips; every pixel stays the pixel it was. rows [y0, y1] (from the pivot, up is minus) keep together: a face, a mask
export function tipped(h, deg, keep = []) {
  const t = Math.tan(deg * RAD), [px, py] = h.piv, pad = 12, src = new Img(h.img.w + 2 * pad, h.img.h + 2 * pad), a = new Img(src.w, src.h), b = new Img(src.w, src.h), P = [px + pad, py + pad]; src.blit(h.img, pad, pad);
  const snap = (y) => { const d = y - P[1]; for (const [u, v] of keep) if (d >= u && d <= v) return P[1] + (u + v) / 2; return y; };
  for (let y = 0; y < src.h; y++) { const d = Math.round((P[1] - snap(y)) * t); for (let x = 0; x < src.w; x++) if (src.a(x, y)) a.px(x + d, y, src.get(x, y)); }
  const c0 = P[0] + Math.round(14 * t); for (let x = 0; x < src.w; x++) { const d = Math.round((x - c0) * Math.sin(deg * RAD) * 0.62); for (let y = 0; y < src.h; y++) if (a.a(x, y)) b.px(x, y + d, a.get(x, y)); }
  return { img: b, piv: P };
}
// pixels laid on a head: [[x, y, colour], ...] from its pivot (0 colour: taken away)
export const patched = (h, l) => { const img = Img.from(h.img); for (const [x, y, c] of l) { if (c) img.px(h.piv[0] + x, h.piv[1] + y, c); else img.d[(h.piv[1] + y) * img.w + h.piv[0] + x] = 0; } return { img, piv: h.piv }; };

// a thing blown, cracked or thrown up: hard splinters flying from q. l: [[angle, how far, length, half its width], ...], T [dark, light, glint]
export function splinters(L, q, l, T) { for (const [a, d, n, w] of l) { const u = dir(a), v = [u[1], -u[0]], b = add(q, u, d), m = add(b, u, n * 0.4), e = add(b, u, n); L.poly([b, add(m, v, w), e, add(m, v, -w)], T[0]); L.poly([b, add(m, v, w * (v[1] < 0 ? 1 : -1)), e], T[1]); L.px(R(m[0]), R(m[1]), T[2]); } }
// a stroke of w half-widths along points, hard-edged: the wind, a trail
export function stroke(L, pts, ws, cols) { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2)); for (let k = 0; k <= n; k++) { const t = k / n, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), h = lerp(ws[i], ws[i + 1] ?? ws[i], t); for (let Y = Math.floor(y - h); Y <= y + h; Y++) for (let X = Math.floor(x - h); X <= x + h; X++) if (Math.hypot(X + 0.5 - x, Y + 0.5 - y) <= h + 0.2) L.px(X, Y, cols[Y + 0.5 < y - h * 0.2 ? 1 : 0]); } } }
