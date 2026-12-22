// The Pall Moth of the Gallowswood: a moth as wide as he is tall is long, pale as old linen, with a great violet eye on each
// wing. It flies turned three-quarters to us, the way it is going: the near wing full in the light, the far one behind
// its head. The wings are heavy with powder: they bend, and their tips and hems come after. Hand-pixelled head and ruff.
import { clip, R } from '../_kit.mjs';
import { Img } from '../../../px.mjs';
import { Z, mk, stamp, sheet, sac, round, body, line, curveAt, tone, INK } from './_bugs.mjs';
export const K = { w: 12, h: 30 };
const M = Z.moth, V = Z.violet, S = Z.silk;
const P = { a: M[0], b: M[1], c: M[2], d: M[3], e: M[4], f: M[5], g: M[6], h: S[3], k: INK, v: V[4], w: S[3] };
// the head and the ruff under it, one piece: a round dark eye with a violet light in it, a small blunt face, deep fur
const HEAD = {
  level: mk([5, 11], `
    ........cdde....
    .......deffgd...
    ......deggkkkf..
    ......dfgkkvwkf.
    ...g..dfgkkkvke.
    .g.hhgeefgkkkfd.
    .fghhhgeeffffed.
    fhhghhhgfeeedc..
    .ehgghhgghffe...
    fghhgfghghfgd...
    .eggfeghgfefg...
    dfgfdefggedfd...
    .cdedcefedcd....
    ..c.bcd.dc......`, P),
  // pitched forward, its eye on what is under it
  down: mk([5, 9], `
    ...g............
    .g.hhg.ddd......
    .fghhhgeefdd....
    fhhghhhgffgge...
    .ehgghhggdkkkf..
    fghhgfghdkkvwke.
    .eggfeghdkkkvkf.
    dfgfdefgekkkkff.
    .cdedcefdeffffe.
    ..c.bcd.ddeefed.
    .........cddcc..`, P),
  // thrown back, the eye screwed shut
  wince: mk([5, 11], `
    .......cddde....
    ......degggff...
    .....defggffge..
    .....dfgdfgdfe..
    ...g.dfffkkkge..
    .g.hhgeffggffd..
    .fghhhgeefffc...
    fhhghhhgfeedc...
    .ehgghhgghffe...
    fghhgfghghfgd...
    .eggfeghgfefg...
    dfgfdefggedfd...
    .cdedcefedcd....
    ..c.bcd.dc......`, P),
  // lying down: the lid is over the eye
  dead: mk([5, 8], `
    ...g............
    .g.hhg.cdd......
    .fghhhgeefdd....
    fhhghhhgffgfe...
    .ehgghhgfgggfe..
    fghhgfghgdddfe..
    .eggfeghdkkkkd..
    dfgfdefgefffed..
    .cdedcefdeedc...
    ..c.bcd..cc.....`, P),
  // turned full on you: two great dark eyes at the sides of a small blunt face, and the fur of its breast hanging to a point
  stare: mk([8, 9], `
    .....cdeedc.....
    ...kkkeffekkk...
    ..kkvvkffkvvkk..
    ..kkvwkffkvwkk..
    ..kkkkkefkkkkk..
    .fdkkkedfekkkdf.
    ffeddddeedddd.ff
    gfeefedccdefeefg
    fgfedefeefedefgf
    .fgfefgffgfefgf.
    ..efefgffgfefe..
    ..d.efeffefe.d..
    ....defeefed....
    ....d.effe.d....
    ......deed......
    .......dd.......`, P),
};
// the wings, flat: a is out from the body, b back from the leading edge
const FORE = round([[0, -2], [9, -5.6], [19, -8.4], [28, -9], [32.4, -6.6], [30, -1.4], [27, 3.4], [25.6, 9], [21, 12], [12, 9.6], [5, 6], [0, 3]]);
const HIND = round([[0, 2], [8, 3], [15, 5.6], [20.6, 9.6], [20, 13], [21.4, 16.4], [18, 18.6], [16, 22.4], [12, 21.6], [9, 23.6], [5, 18], [1.6, 9]], 4);
const EYE = [18.4, 1.6];
const spot = (d, x, y, r) => (d < r * 0.42 ? (x > -0.6 && x < r * 0.32 && y < -0.1 * r && y > -r * 0.42 ? S[3] : INK) : d < r * 0.62 ? V[2] : d < r * 0.84 ? V[4] : d < r * 1.06 ? M[6] : d < r * 1.24 ? M[1] : 0);
const wave = (b) => Math.sin(b * 0.95 + 0.6) * 1.3;
const fore = (far) => (a, b, f) => {
  const s = spot(Math.hypot(a - EYE[0], b - EYE[1]), a - EYE[0], b - EYE[1], 5.7); if (s) return s;
  const hem = a + b * 0.36, sh = far + (f < 0.18 ? 1 : 0), c = (i) => M[Math.max(1, i - sh)];
  if (b < -3.6 - a * 0.16 + (a > 28 ? (a - 28) * 0.9 : 0)) return sh > 1 ? S[1] : sh ? S[2] : S[3];           // the pale rib along the front
  if (hem > 29.2) return c(2); if (hem > 27.8) return c(6); if (hem > 26.2 + wave(b) * 0.6) return c(3);        // the hem: brown, a pale line, a brown one
  const w = a + wave(b); if (w < 5.4) return c(2); if (w < 7.2) return c(3); if (w < 8.8) return c(6);          // dark at the root, to a wavy pale bar
  if (w > 10.4 && w < 11.8 && (b > 6 || b < -4.4)) return c(3);
  return c(b > 7 || a < 11.5 ? 4 : 5);
};
const hind = (far) => (a, b, f) => {
  const x = a - 12, y = b - 13, s = spot(Math.hypot(x, y), x, y, 3.7); if (s) return s;
  const e = Math.hypot(a - 8, b - 9), sh = far + (f < 0.18 ? 1 : 0), c = (i) => M[Math.max(1, i - sh)];
  return e > 12.4 ? c(5) : e > 11 ? c(2) : e > 9.6 ? c(4) : e > 5.4 ? c(3) : c(4);
};
// p: { at [x, y] the root of its wings, pitch, yaw, up (near), upF (far), bend, lag (how far the hind wings are behind), curl, tail (degrees the
//      abdomen hangs from the line of the body), head, ant (degrees the feelers are laid back), legs, dust [[x, y, size]] }
function paint(st, p) {
  const B = body(p.pitch, p.yaw ?? 34), O = p.at, r = (p.pitch * Math.PI) / 180, fw = [Math.cos(r), -Math.sin(r)], q = (a, b) => [O[0] + fw[0] * a - fw[1] * b, O[1] + fw[1] * a + fw[0] * b];
  const wing = (L, side) => {
    const up = side > 0 ? p.up : p.upF ?? p.up, far = side < 0, root = p.cross ? [O[0] + side * p.cross, O[1] - 7] : p.head === 'stare' ? [O[0] + side * -3, O[1]] : far ? [O[0] + 2, O[1] - 1] : O, o = { root, B: (!far && p.hang) || B, side, bend: p.bend, curl: p.curl, sweep: p.sweep ?? 8 };
    const dk = far ? p.dimF ?? 1 : 0;
    sheet(st, L, HIND, { ...o, up: up - (p.lag || 0), bend: (p.bend || 0) * 1.3 }, hind(dk)); sheet(st, L, FORE, { ...o, up }, fore(dk));
  };
  if (p.smear) st.part((L) => p.smear.forEach((c) => fan(st, L, c)));
  if (!p.cross && !p.noF) st.part((L) => wing(L, -1));
  feelers(st, p, q, true);
  // the abdomen: plump, in rings, hanging a little behind the turn of the body
  const t = ((180 - p.pitch + (p.tail || 0)) * Math.PI) / 180, d = [Math.cos(t), Math.sin(t)], c = [O, [O[0] + d[0] * 6, O[1] + d[1] * 6 + 1], [O[0] + d[0] * 12 + (p.tuck || 0) * 2, O[1] + d[1] * 12 + 3], [O[0] + d[0] * 15.5 + (p.tuck || 0) * 5, O[1] + d[1] * 15.5 + 5.6]];
  for (const [x, y, l] of [[2, 3, 6], [-1, 4, 6]]) st.part((L) => line(st, L, [q(x, y), q(x + 1.4 + (p.legs || 0), y + 3), q(x - 1.6 + (p.legs || 0), y + l)], [M[3], M[2]]));
  const tail = () => st.part((L) => sac(st, L, c, (k) => (k < 0.5 ? 4 + k * 1.6 : 4.8 * Math.sqrt(Math.max(0.02, 1 - ((k - 0.5) / 0.5) ** 2.2))), (k, u, v, s) => { const band = (s + 1) % 4 < 1.1; return tone(M, v * 0.98 - (band ? 0.3 : 0), 2, 6); }), { sep: M[0] });
  if (p.head !== 'stare' && !p.cross) tail();
  if (p.cross) { tail(); st.part((L) => stamp(st, L, HEAD.stare, [O[0], O[1] + 1 + (p.hy || 0)]), { sep: M[0] }); feelers(st, p, q, false); st.part((L) => wing(L, -1), { sep: M[0] }); }
  st.part((L) => wing(L, 1), { sep: M[0] }); if (p.head === 'stare' && !p.cross) tail();
  if (!p.cross) st.part((L) => stamp(st, L, HEAD[p.head || 'level'], [O[0] + (p.head === 'stare' ? 0 : 1) + (p.hx || 0), O[1] + 1 + (p.hy || 0)]), { sep: M[0] });
  if (!p.cross) feelers(st, p, q, false);
  if (p.dust) st.part((L) => p.dust.forEach(([x, y, n]) => { const [X, Y] = st.P([x, y]).map(R); for (const [i, j, c] of [[[0, 0, 5], [1, 0, 5], [0, 1, 4]], [[0, 0, 6], [1, 0, 5], [0, 1, 5], [1, 1, 4], [-1, 1, 4]], [[0, -1, 6], [1, -1, 6], [-1, 0, 5], [0, 0, 6], [1, 0, 5], [2, 0, 4], [0, 1, 4], [1, 1, 4]]][n]) L.px(X + i, Y + j, M[c]); }));
  if (p.hit) st.hit(...p.hit);
  return st.done({ body: [O[0] - 12, O[1] - 14, 24, 30], keep: (c) => c === S[3] || c === V[4] || c === V[2] });
}
// the air a wing has thrown: a slim crescent along the way its tip has come, hard-edged, in its own powder. c: [curve, widest px]
function fan(st, L, [C, w]) { sac(st, L, C, (t) => 0.3 + (w / 2) * Math.sin(Math.PI * Math.min(1, t * 0.98 + 0.02) ** 0.7), (t, u) => M[u > 0.3 ? 6 : u > -0.4 ? 5 : 4]); }
// the feelers: a single pale rib each, rising off the brow and curving back over it, with one row of short teeth on its
// outer edge. p.ant: how far they are blown back (1) or flung forward (-1)
function feelers(st, p, q, far) {
  if (p.ant === null) return; const h = HEAD[p.head || 'level'], stare = p.head === 'stare', low = p.head === 'down', hx = p.at[0] + (stare ? 0 : 1) + (p.hx || 0) - h.pivot[0], hy = p.at[1] + 1 + (p.hy || 0) - h.pivot[1], a = p.ant || 0, s = far ? 1 : -1;
  if (stare) return st.part((L) => {
    const b = [hx + (far ? 10 : 5), hy + 0.5], C = [b, [b[0] + s * 2, b[1] - 8], [b[0] + s * 10, b[1] - 13]], n = 26;
    for (const [w0, col] of [[1, 2], [0.62, 3]]) for (let i = 4; i < n; i++) { const t = i / n, w = curveAt(C, t), v = curveAt(C, Math.min(1, t + 0.08)), u = curveAt(C, t - 0.08), d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, m = [-(v[1] - u[1]) / d, (v[0] - u[0]) / d], l = w0 * (i % 4 < 2 ? 2.5 : 1.4) * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.7; for (const z of [-1, 1]) line(st, L, [w, [w[0] + m[0] * l * z, w[1] + m[1] * l * z]], M[col]); }
    line(st, L, [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => curveAt(C, t)), M[6]);
  });
  const b = low ? [hx + (far ? 11 : 9), hy + 2.4] : [hx + (far ? 12.4 : 9.6), hy + 0.6], C = [b, [b[0] + 3.6 - a * 2, b[1] - 3.4], [b[0] + 4.4 - a * 5, b[1] - 8], [b[0] + 1.6 - a * 7.6, b[1] - 11.6 + a * a * 2]];
  st.part((L) => {
    const Q = [], seen = new Set(); for (let i = 0; i <= 60; i++) { const [x, y] = st.P(curveAt(C, i / 60)).map(R), k = x + ',' + y; if (!seen.has(k)) { seen.add(k); Q.push([x, y]); } }
    Q.forEach(([x, y], i) => { if (i < 2 || i % 2 || i > Q.length - 2) return; const u = Q[Math.max(0, i - 2)], v = Q[Math.min(Q.length - 1, i + 2)], dx = v[0] - u[0], dy = v[1] - u[1], steep = Math.abs(dy) > Math.abs(dx); L.px(x + (steep ? 1 : 0), y - (steep ? 0 : 1), M[far ? 2 : 3]); if (i > 3 && i < Q.length - 3) L.px(x + (steep ? 2 : 0), y - (steep ? 1 : 2), M[far ? 2 : 3]); });
    Q.forEach(([x, y]) => L.px(x, y, M[far ? 4 : 6]));
  }, { sep: far ? 0 : M[0] });
}
// the beat: the wing comes down broad and slow, its tip after it; it goes up edge-on and quicker. The body falls as it rises.
// At the foot of it the near wing hangs over the belly, its tip below its root and its eye still open, and the far one is
// gone behind the head: a far wing edge-on there reads as a horn
const TAU = Math.PI * 2;
// (hung: a near wing held by where its tip and its hem lie to us: [x, up] of the way out along it, [x, up] of the way back to front)
const hung = ([nx, ny], [fx, fy]) => { const nz = Math.sqrt(1 - nx * nx - ny * ny), z = -(nx * fx + ny * fy) / nz, k = Math.hypot(fx, fy, z), F = [fx / k, fy / k, z / k], N = [nx, ny, nz]; return { F, N, U: [N[2] * F[1] - N[1] * F[2], N[0] * F[2] - N[2] * F[0], N[1] * F[0] - N[0] * F[1]].map((v) => -v) }; };
const HANGS = { 2: hung([-0.8, 0.2], [0.36, 0.8]), 3: hung([-0.74, -0.2], [0.24, 0.8]), 4: hung([-0.68, -0.34], [0.12, 0.8]), 5: hung([-0.78, -0.06], [0.3, 0.8]) };
const hover = (st, f) => { const c = Math.cos(f.a), s = Math.sin(f.a), j = f.j, low = Math.max(0, -c), h = HANGS[j]; return paint(st, { at: [0, -35 - c * 2.2], pitch: 42 + s * 4 + low * 8, hang: h, noF: !!h, up: h ? 0 : 34 + c * 28, upF: 46 + c * 32, bend: h ? [0, 0, 10, 14, -6, -16][j] : -s * 22 - 2, lag: h ? [0, 0, -6, -8, 4, 8][j] : 8 + s * 10, curl: h ? 0 : s * 2.4, tail: -s * 7, legs: s > 0 ? 1 : 0, ant: s * 0.5 }); };
// the coil of its wingbeat: it turns full on you and hangs there, both wings thrown wide and high, every eye on them open,
// the feelers up, the ruff on end; and the powder already coming off the hems
const COIL = { at: [0, -35], pitch: 58, yaw: 80, up: 40, upF: 40, bend: 8, lag: 2, curl: -1, tail: -36, tuck: -0.6, head: 'stare', sweep: -4, dimF: 0 };
const OPEN = { at: [0, -34], pitch: 58, yaw: 78, tail: -36, tuck: -0.6, head: 'stare', dimF: 0 };
const beat = (st, f) => paint(st, [
  { at: [0, -35], pitch: 50, yaw: 48, up: 20, noF: true, bend: 14, lag: 14, tail: -6 },
  { ...COIL, at: [0, -34], yaw: 74, up: 26, upF: 26, bend: 18, lag: 10 },
  { ...COIL, dust: [[-25, -27, 1], [23, -24, 0]] },
  { ...COIL, at: [0, -36], up: 46, upF: 46, bend: 4, dust: [[-27, -21, 0], [-20, -16, 1], [24, -17, 1], [18, -12, 0]] },
  // down: both wings are thrown flat and under, their tips still coming; the body is lifted by it, and the powder is off them
  { ...OPEN, at: [0, -39], up: -16, upF: -16, bend: 34, lag: -14, curl: 3, sweep: 4, smear: [[[[-31, -51], [-36, -42], [-32, -31]], 3.8], [[[29, -31], [33, -42], [28, -51]], 3.8]], dust: [[-12, -13, 2], [0, -9, 2], [12, -13, 2], [-22, -18, 1], [21, -19, 1]] },
  { ...OPEN, at: [0, -38], up: -30, upF: -30, bend: 10, lag: -4, curl: 1, sweep: 6, dust: [[-9, -7, 1], [8, -6, 1], [-19, -10, 0], [18, -11, 0]] },
  { ...OPEN, at: [0, -36], yaw: 66, up: -6, upF: -2, bend: -14, lag: 10 },
  { at: [0, -35], pitch: 50, yaw: 48, up: 24, noF: true, bend: -12, lag: 16, tail: -4, ant: 0.3 }][f.j]);
// low beside his shins: it rears, draws both wings up and back behind it, head tucked, and claps them forward along the floor
const roll = (st, f) => paint(st, [
  { at: [-1, -33], pitch: 52, up: 46, upF: 50, bend: 6, lag: 10, tail: 0, head: 'down' },
  { at: [-3, -32], pitch: 74, up: 70, upF: 66, bend: 10, lag: 4, sweep: 24, tail: -30, tuck: 0.6, head: 'down', ant: 0.8, legs: 2 },
  { at: [-5, -32], pitch: 82, up: 78, upF: 72, bend: 4, lag: 2, sweep: 30, tail: -42, tuck: 1, head: 'down', ant: 1, legs: 3 },
  { at: [-5, -33], pitch: 84, up: 82, upF: 76, bend: 0, lag: 0, sweep: 32, tail: -44, tuck: 1, head: 'down', ant: 1, legs: 3, dust: [[-20, -44, 0], [-15, -30, 1]] },
  { at: [0, -34], pitch: 80, yaw: 30, up: -40, upF: -52, bend: 44, lag: -26, curl: 4, sweep: -6, tail: -40, tuck: 0.4, head: 'down', ant: -0.5, smear: [[[[14, -58], [25, -51], [31, -39], [31, -26]], 4.6]], dust: [[27, -13, 2], [33, -19, 1]] },
  { at: [1, -34], pitch: 76, yaw: 30, up: -68, upF: -74, bend: 8, lag: -6, curl: 1, sweep: -10, tail: -34, head: 'down', ant: -0.2, dust: [[31, -11, 1], [36, -16, 0]] },
  { at: [0, -35], pitch: 62, yaw: 32, up: -26, upF: -20, bend: -24, lag: 14, tail: -18 },
  { at: [0, -35], pitch: 42, up: 30, noF: true, bend: -14, lag: 14 }][f.j]);
// down to his shins: nose first, the wings held up and back
const stoop = (st, f) => paint(st, { at: [0, -34], pitch: 8 + f.j * 3, up: 58 + f.j * 8, upF: 62 + f.j * 6, bend: -10 + f.j * 6, lag: 6, sweep: -16, tail: 6, head: 'down', ant: 0.7, legs: 1 });
// THE FALL ON HIM. It shuts its wings together over its back, tips its nose at him and hangs there like a dropped leaf; then
// it comes, wings swept to a blade; and opens them all at once to stop itself
const NOSE = { at: [0, -30], head: 'down', yaw: 18, tail: 10, tuck: 0.2, legs: 0 };
const poise = (st, f) => paint(st, [
  { ...NOSE, at: [0, -34], pitch: 14, up: 60, upF: 64, bend: 0, lag: 8, sweep: 0, ant: 0.4 },
  { ...NOSE, at: [-1, -34], pitch: -14, up: 80, upF: 84, bend: 0, lag: 4, sweep: -14, ant: 0.8 },
  { ...NOSE, at: [-3, -35], pitch: -30, up: 86, upF: 90, lag: 1, sweep: -24, ant: 1, dust: [[-30, -42, 0]] },
  { ...NOSE, at: [-4, -36], pitch: -32, up: 84, upF: 90, lag: 2, sweep: -22, ant: 1, dust: [[-32, -36, 1], [-24, -30, 0]] },
  { ...NOSE, at: [-5, -37], pitch: -34, up: 88, upF: 90, lag: 0, sweep: -28, ant: 1, dust: [[-34, -30, 0], [-27, -25, 1]] }][f.j]);
const dive = (st, f) => paint(st, { ...NOSE, at: [0, -28], pitch: -24, up: 66 + (f.j & 1) * 10, upF: 76, bend: f.j & 1 ? -6 : 6, lag: 4, sweep: -46, ant: 1, tail: -4, hit: [[3, -27], [9, -22], 7] });
const brake = (st, f) => paint(st, [{ at: [0, -32], pitch: 66, up: 8, upF: 20, bend: 44, lag: -10, tail: -20, head: 'wince', ant: -0.8, legs: 2 }, { at: [0, -34], pitch: 60, up: -4, noF: true, bend: 20, lag: 4, tail: -10, ant: -0.3, legs: 1 }, { at: [0, -35], pitch: 48, up: 22, noF: true, bend: -14, lag: 14 }][f.j]);
// THE GUARD: it hangs upright and shuts its wings over its own front, one across the other; all that is left of it is four eyes, wide open
const SHUT = { at: [0, -40], pitch: 88, yaw: 84, tail: 0, cross: 4, head: 'stare', dimF: 0, sweep: 0 };
const guard = (st, f) => paint(st, [
  { ...COIL, pitch: 70, up: 4, upF: 4, bend: 10, tail: -44 }, { ...SHUT, up: -22, upF: -24, bend: -8 }, { ...SHUT, up: -42, upF: -43, bend: -6 }, { ...SHUT, at: [0, -39.4], up: -46, upF: -47, bend: -4 },
  { ...SHUT, at: [0, -40.4], up: -43, upF: -44, bend: -6 }, { ...SHUT, at: [0, -40], up: -41, upF: -42, bend: -5 }][f.j]);
// a blow on the shut wings: they buckle where it fell, and the powder bursts off them
const puff = (st, f) => paint(st, [{ ...SHUT, at: [-3, -39], up: -44, upF: -66, bend: -10, dust: [[14, -36, 2], [16, -28, 1], [11, -44, 1], [18, -34, 0]] }, { ...SHUT, at: [-2, -39.6], up: -34, upF: -36, bend: 4, dust: [[19, -40, 1], [21, -27, 1], [15, -20, 0], [22, -34, 0]] }, { ...SHUT, up: -44, upF: -45, bend: -6, dust: [[20, -16, 0]] }][f.j]);
// knocked open: it hangs from its own wings, head down, and finds itself
const daze = (st, f) => paint(st, [{ at: [-2, -33], pitch: 76, yaw: 40, up: 56, upF: 64, bend: 34, lag: 10, tail: -30, head: 'wince', ant: -1, legs: 3 }, { at: [-1, -30], pitch: 62, yaw: 40, up: 66, upF: 70, bend: -20, lag: -6, tail: -20, head: 'down', ant: -0.4, legs: 1 }, { at: [0, -29], pitch: 56, yaw: 38, up: 50, upF: 58, bend: -26, lag: 4, tail: -14, head: 'down', ant: 0.2 }, { at: [0, -32], pitch: 50, up: 34, upF: 46, bend: 20, lag: 14, tail: -8 }][f.j]);
const hurt = (st, f) => paint(st, [{ at: [-3, -36], pitch: 86, yaw: 26, up: 12, upF: 34, bend: 50, lag: -24, curl: -3, tail: -46, tuck: 1, head: 'wince', ant: -1, legs: 4, dust: [[8, -46, 1], [15, -34, 0]] }, { at: [-4, -35], pitch: 78, yaw: 28, up: 34, upF: 50, bend: 34, lag: -8, tail: -34, tuck: 0.6, head: 'wince', ant: -0.8, legs: 3, dust: [[13, -28, 1], [6, -20, 0]] }, { at: [-1, -34], pitch: 56, up: 44, upF: 58, bend: -10, lag: 14, tail: -10, ant: 0 }][f.j]);
// it comes down nose first, turning over the leaf of its own wings, which are dragged up behind it
const fall = (st, f) => { const s = Math.sin(f.a), c = Math.cos(f.a); return paint(st, { at: [s * 1.6, -13], pitch: -30 + s * 14, yaw: 30 + c * 14, up: 62 + c * 16, upF: 74 - c * 12, bend: 18 * s, lag: -6 + s * 8, sweep: -20, tail: 8 - s * 10, head: 'dead', ant: 1, legs: 2 }); };
// on the ground: the nose and the breast come down, the wings fall open to the two sides of it, and there it lies as a
// moth lies: low in the middle, a wing laid out flat to left and right of it, seen from the edge
const LIE = { at: [0, -5], pitch: -4, yaw: 38, head: 'dead', hy: 4, ant: 0.4, legs: 1, tail: 4, sweep: -4 };
// one wing lying: from its root on the back down to the ground and out along it. Its pale rib, its cloth, its brown hem; the
// great eye on it squashed to a dash. lift: how far the tip is off the ground still; a ragged end, torn a little
function laid(st, L, s, { lift = 0, rise = 0, far = 0, len = 25 }) {
  const c = (i) => M[Math.max(1, i - far)], RAG = [0, 1, 0, 0, 1, 0, 1, 1, 0, 0];
  for (let i = 0; i <= len; i++) {
    const t = i / len, low = -1 - lift * t ** 1.6 - rise * Math.sin(Math.PI * t), h = Math.max(6.6 - i * 0.16, 0) * (t > 0.6 ? 1 - (t - 0.6) * 1.05 : 1) + 0.6, top = low - h + 1, x = s * (3 + i), b = R(low) - (t > 0.24 && RAG[i % 10] ? 1 : 0);
    for (let y = R(top); y <= b; y++) L.px(...st.P([x, y]).map(R), y === R(top) ? (far ? S[2] : t < 0.8 ? S[3] : M[6]) : y >= R(low) || i >= len - 1 ? c(2) : y === R(low) - 1 && t > 0.2 && h > 3.4 ? c(6) : t < 0.2 || (i === 9 && h > 4) ? c(3) : c(y === R(top) + 1 ? 5 : 4));
    if (i > 11 && i < 18) { const y = R(top) + 1, e = i === 12 || i === 17; L.px(...st.P([x, y]).map(R), e ? M[6] : V[4]); L.px(...st.P([x, y + 1]).map(R), e ? M[6] : i === 13 || i === 16 ? V[2] : INK); }
  }
}
// the body between them: three rings of the belly behind, the ruff, the head on its chin
function heap(st, p) {
  const y = p.y || 0; st.part((L) => laid(st, L, 1, { ...p.right, far: 1 })); st.part((L) => laid(st, L, -1, p.left), { sep: M[0] });
  st.part((L) => sac(st, L, [[-3, -4 + y], [-7, -4 + y], [-11, -3.4], [-14, -2.6]], (k) => 3 * Math.sqrt(Math.max(0.05, 1 - (Math.max(0, k - 0.45) / 0.56) ** 2)), (k, u, v, l) => tone(M, v * 0.96 - ((l + 1) % 4 < 1.1 ? 0.3 : 0), 2, 6)), { sep: M[0] });
  st.part((L) => stamp(st, L, HEAD.dead, [0, -2 + y]), { sep: M[0] });
  const b = [6, -8 + y], C = [b, [b[0] + 2.4, b[1] - 3], [b[0] + 2.8, b[1] - 6.4 + (p.droop || 0) * 0.5], [b[0] + 0.6 - (p.droop || 0) * 0.6, b[1] - 9.4 + (p.droop || 0)]];
  st.part((L) => { const Q = [], seen = new Set(); for (let i = 0; i <= 40; i++) { const [x, z] = st.P(curveAt(C, i / 40)).map(R); if (!seen.has(x + ',' + z)) { seen.add(x + ',' + z); Q.push([x, z]); } } Q.forEach(([x, z], i) => { if (i > 1 && !(i % 2) && i < Q.length - 1) { L.px(x + 1, z, M[3]); L.px(x + 2, z - 1, M[3]); } }); Q.forEach(([x, z]) => L.px(x, z, M[6])); }, { sep: M[0] });
  if (p.dust) st.part((L) => p.dust.forEach(([x, z]) => { const [X, Y] = st.P([x, z]).map(R); L.px(X, Y, M[6]); L.px(X + 1, Y, M[5]); L.px(X, Y + 1, M[4]); }));
  return st.done({ body: [-12, -10, 24, 10], keep: (c) => c === S[3] || c === V[4] || c === V[2] });
}
const death = (st, f) => (f.j < 2 ? paint(st, [
  { ...LIE, at: [0, -8], pitch: -22, up: 74, upF: 80, bend: -20, lag: -14, tail: -16, ant: -0.8, dust: [[14, -3, 1], [-12, -3, 0]] },
  { ...LIE, at: [0, -6], pitch: -10, up: 56, upF: 62, bend: -34, lag: 6, tail: -6, ant: -0.4, dust: [[19, -5, 1], [-18, -6, 1], [8, -10, 0]] }][f.j])
  : heap(st, [
    { y: 1, left: { lift: 9, rise: 2 }, right: { lift: 11, rise: 2 }, dust: [[25, -8], [-26, -9], [12, -14]] },
    { left: { lift: 2, rise: 1 }, right: { lift: 4, rise: 1.4 }, droop: 1, dust: [[28, -7], [-28, -5]] },
    { left: { lift: 0 }, right: { lift: 1 }, droop: 1 },
    { left: { lift: 2 }, right: { lift: 0 }, droop: 1.6 },
    { left: { lift: 0 }, right: { lift: 0 }, droop: 2 }][f.j - 2]));
// ---- what it sheds: a cloud of powder, thick and lit on top, that opens, holes, and thins to a few flakes
function cloud(i, n) {
  const t = i / (n - 1), im = new Img(34, 30), cx = 17, cy = 15, r = 6 + t * 5.4, B = [[0, -0.18, 0.62], [-0.52, 0.12, 0.5], [0.5, 0.06, 0.52], [-0.1, 0.42, 0.46], [0.36, -0.42, 0.34], [-0.4, -0.38, 0.34]].map(([x, y, w], k) => [cx + (x + Math.sin(k * 2.1 + t * 2.4) * 0.12) * r, cy + (y + Math.cos(k * 1.7 + t * 2) * 0.1) * r * 0.86, w * r * (1 - Math.max(0, t - 0.45) * (0.5 + (k % 3) * 0.35))]);
  for (let y = 0; y < 30; y++) for (let x = 0; x < 34; x++) { let best = 0; for (const [a, b, w] of B.slice().sort((p, q) => q[1] - p[1])) { const u = (x + 0.5 - a) / w, v = (y + 0.5 - b) / w, d = u * u + v * v; if (d < 1 && !best) best = (u * 0.48 - v * 0.62 + Math.sqrt(1 - d) * 0.62 + 0.4) / 1.4; } if (best) im.px(x, y, M[best > 0.9 ? 6 : best > 0.68 ? 5 : best > 0.4 ? 4 : best > 0.16 ? 3 : 2]); }
  if (t > 0.3) for (const [x, y] of [[-10, 3], [9, -7], [11, 5], [-7, -9]].slice(0, 1 + R(t * 3))) { const X = R(cx + x * (0.7 + t * 0.4)), Y = R(cy + y * (0.7 + t * 0.4) + t * 2); im.px(X, Y, M[5]); im.px(X + 1, Y, M[4]); im.px(X, Y + 1, M[4]); }
  return { img: im, ox: cx, oy: cy };
}
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 8, [4, 4, 3, 3, 4, 4, 3, 3], hover, { loop: true }), attack: c('attack', 8, [4, 5, 7, 8, 3, 4, 6, 6], beat, { ev: { 4: 'puff' } }),
    stoop: c('stoop', 2, 5, stoop, { loop: true }), roll: c('roll', 8, [4, 6, 10, 12, 3, 4, 6, 6], roll, { ev: { 4: 'puff' } }),
    poise: c('poise', 5, [5, 6, 6, 6, 5], poise), dive: c('dive', 2, 3, dive, { loop: true, live: [0, 1] }), brake: c('brake', 3, [6, 8, 8], brake),
    guard: c('guard', 6, [3, 3, 8, 14, 14, 10], guard), puff: c('puff', 3, [3, 4, 6], puff), daze: c('daze', 4, [6, 12, 12, 10], daze),
    hurt: c('hurt', 3, [3, 5, 5], hurt), fall: c('fall', 4, 4, fall, { loop: true }), death: c('death', 7, [3, 4, 4, 5, 6, 5, 22], death),
  }, shots: { scale: Array.from({ length: 8 }, (_, i) => cloud(i, 8)) } };
}
