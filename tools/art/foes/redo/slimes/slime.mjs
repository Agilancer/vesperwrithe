// The Cellar Slime, remade: a heavy dome of green jelly with the cellar still in it, a bottle it swallowed whole and the wine's last
// bubbles. It is one thing in three sizes; the middle one keeps the cork, the least only a bubble. What floats in it lags behind.
import { ball, egg, bar, join, cut, both, rope, clay, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp } from '../small/_small.mjs';
const P = PAL.FOES_BEASTS, JL = P.slime.slice(1), GL = P.leaf, CK = P.root, WN = PAL.FOES_GARRISON.wine, IV = P.tusk;
export const K = { w: 13, h: 22, back: -90 };
const GLN = P.slime[7], eye0 = (p) => p.eye !== null;
const SIZE = [[7.4, 11.4], [10.8, 16.4], [15.6, 23]];
// p: z size; q squash (1 as it stands; under 1 flat and wide, over 1 tall and narrow); sh its head pushed ahead (px); cx, up; rip a ripple's phase; in [x, y, turn] where its keepsake has drifted;
// eye 1 open 0.5 half 0 shut 2 wide; mo mouth 0..1; lay how far it is laid out ahead along the floor (0..1); dent; drops; sp spread of the skirt
export const paint = (st, f, p) => {
  const c = clay(st), z = p.z, [r0, h0] = SIZE[z], q = p.q ?? 1, H = h0 * q, W = r0 * Math.pow(q, -0.55) * (p.sp ? 1 : 1), u = r0 / 15.6, up = p.up || 0, sh = p.sh || 0, lay = p.lay || 0, X = p.cx || 0;
  const bend = (y) => sh * Math.pow(clamp(-y / H, 0, 1.2), 1.7), air = up > 0, rp = p.rip;
  const F = [egg([0, -H * 0.46, 0], [W * 0.86, H * 0.55, W * 0.76])];
  if (!air) { F.push(egg([0, -H * 0.13, 0], [W * 1.02, H * 0.21 + 0.6, W * 0.86])); for (const [a, r] of [[-0.86, 2.6], [-0.3, 2.9], [0.32, 2.6], [0.84, 3]]) F.push(egg([a * W * 1.04, -0.7 * u, W * 0.62 * (1 - Math.abs(a) * 0.7)], [r * u * 1.5, r * u * 0.72, r * u])); }
  else F.push(egg([-(p.lag || 0), -H * 0.16, 0], [W * 0.5, H * 0.26, W * 0.46]));
  if (lay) F.push(egg([W * 0.9 * lay + 4 * u, -H * 0.32, 0], [W * 1.02, H * 0.42, W * 0.72]));
  if (p.dish) for (const s of [-1, 1]) F.push(egg([s * W * 0.72, -H * 0.5, 0], [W * 0.42, H * 0.46, W * 0.62]));
  let form = join(4.4 * u, ...F); if (p.dish) form = cut(2.4 * u, form, egg([0.6 * u, -H * 1.04, 0], [6.6 * u, 5.4 * u * p.dish, W * 1.4])); if (p.dent) form = cut(3 * u, form, egg([p.dent[0], p.dent[1], W * 0.3], [p.dent[2], p.dent[3], W]));
  const wob = (x, y) => (rp === undefined ? 0 : S(y * 0.5 / u + rp) * 0.5 * u), G = (x, y, zz) => form(x - bend(y) - wob(x, y), y, zz) * 0.86;
  const inn = p.in || [0, 0, 0], a = ((inn[2] || 0) - (z === 2 ? 122 : 30)) * Math.PI / 180, ix = (z === 2 ? -4.6 : -2.6) * u + inn[0], iy = -H * (z === 2 ? 0.4 : 0.32) + inn[1], ca = Math.cos(a), sa = S(a), GB = JL[0], LB = P.quill[4];
  const keep = (x, y) => { if (p.left) return 0; const X2 = x - bend(y) - ix, Y2 = y - iy, m = X2 * ca + Y2 * sa, n = -X2 * sa + Y2 * ca;   // the thing it carries, in its own turn: m along, n across
    if (z === 2) { const half = m < -5.4 ? 2.1 : m < 0.8 ? 2.8 : m < 3 ? 2.8 - (m - 0.8) * 0.75 : m < 5.6 ? 1.2 : 1.6, on = m > -6.2 && m < 7 && Math.abs(n) < half; if (on && m < -2.6) return m < -4.6 && n > -1 ? 0 : JL[1];   // its foot is sunk in the green
      if (on) return n > 0.6 && n < 1.6 && m > -1.4 && m < 0.2 ? P.tusk[3] : n < 0.8 - half ? CK[0] : m > 5.6 ? CK[2] : n < 0.4 ? WN[1] : WN[2]; return m >= 7 && m < 8.8 && Math.abs(n) < 1.2 ? P.tusk[2] : 0; }
    if (z === 1 && Math.abs(m) < 2.7 && Math.abs(n) < 1.9) { const up = Y2 + X2 * 0.2; return up < -0.7 ? CK[6] : up > 0.9 ? CK[1] : CK[4]; } return 0; };
  const bub = (x, y) => { for (const [bx, by, br] of z === 2 ? [[-9.4, -0.3, 1.3], [-1, -0.68, 1.7], [-7.6, -0.62, 1]] : z === 1 ? [[2, -0.3, 1.2], [-5.4, -0.56, 1]] : [[-2.6, -0.42, 1.3]]) { const d = Math.hypot(x - bend(y) - bx * u * 1.0 - inn[0] * 0.5, y - by * H - inn[1] * 0.6); if (d < br) return d > br - 0.75 && y - by * H < 0 ? 1 : 2; } return 0; };
  const b = c.body({ f: G, at: [X, -up, 0], mid: [lay * W * 0.5 + sh * 0.3, -H * 0.45, 0], r: Math.max(H * 0.8, W * 1.2) + lay * W + Math.abs(sh) * 0.7 + 3, R: JL, th: STUFF.wet, id: 1, d: -1, tone: ({ x, y, v, nx, ny }) => {
    const k = keep(x, y), e = v < 0.36; if (k && !e) return { c: k }; const o = !e && !p.left && bub(x, y); if (o) return o === 1 ? 2 : -1;
    if (nx > 0.1 && ny > -0.35 && v > 0.3 && v < 0.78 && y > -H * 0.6) return 1;   // the light that has come through it
    if (y > -H * 0.3 && x > -W * 0.1 && v < 0.8 && !air) return -1;   // the skirt, in its own shade
    return e ? -1 : 0; } });
  if (!p.left && !p.dish && eye0(p)) c.dot(b, [-W * 0.3 + bend(-H * 0.86), -H * 0.86, W * 0.4], z === 2 ? [[0, 0, GLN], [1, 0, GLN], [2, 0, GLN], [-1, 1, GLN], [0, 1, GLN], [-2, 2, GLN]] : z === 1 ? [[0, 0, GLN], [1, 0, GLN], [-1, 1, GLN]] : [[0, 0, GLN], [1, 0, GLN]], 30);
  const fw = [W * 0.3 + (lay ? W * 0.95 * lay : 0), W * 0.62 + (lay ? W * 1.02 * lay : 0)], fy = lay ? -H * 0.36 : -H * (p.fy ?? 0.56), eye = p.eye ?? 1, D = JL[0];
  // small wicked eyes under a brow that runs down to the middle; the mouth a slack line, or a hole with strings across it
  if (eye !== null) fw.forEach((x, i) => { const big = z === 2, n = i ? -1 : 1, E = z === 0 ? (eye <= 0 ? [[0, 0, D]] : [[0, 0, D], [0, 1, D]]) : eye <= 0 ? [[-1, 1, D], [0, 1, D], ...(big ? [[1, 1, D]] : [])] : eye < 0.8 ? [[0, 1, D], [1, 1, D], [0, 0, D], [1, 0, D]] : [[0, 0, IV[3]], [1, 0, D], [0, 1, D], [1, 1, D], [n > 0 ? 1 : 0, 0, D], ...(big ? [[n > 0 ? -1 : 2, -2, D], [n > 0 ? 0 : 1, -1, D], [n > 0 ? 1 : 0, -1, D], [n > 0 ? 2 : -1, 0, D]] : [[n > 0 ? 1 : 0, -1, D], [n > 0 ? 0 : 1, -1, D]]), ...(eye > 1.4 && big ? [[0, 2, D], [1, 2, D]] : [])]; c.dot(b, [x + bend(fy), fy, W * 0.5], E, 30); });
  const mo = p.mo || 0, mx = (fw[0] + fw[1]) / 2 + bend(fy * 0.7) + (lay ? 2 : 1), my = fy + (z === 2 ? 6 : 4.4) * (lay ? 0.8 : 1);
  if (eye !== null && z && !p.mum) { const M = [], n = z === 2 ? 4 : 2, d = Math.round(mo * (z === 2 ? 5 : 3)); if (!d) for (let i = -n; i <= n; i++) M.push([i, i === -n ? 1 : i === n ? 1 : i > 1 ? 0 : z === 2 && i < -1 ? 0 : 0, D]); else for (let i = -n; i <= n; i++) for (let j = 0; j <= d; j++) { const e = Math.abs(i) === n; if (e && (j < 1 || j > d - 1)) continue; M.push([i, j, j === d && d > 2 && Math.abs(i) < n - 1 ? JL[1] : D]); } c.dot(b, [mx, my, W * 0.5], M, 30); }
  // the thing it carried, left lying in what is left of it
  if (p.left) { if (z === 2) { c.body({ f: join(0.8, bar([-5, 0, 0], [0.6, 0, 0], 3), bar([1, 0, 0], [6.6, 0, 0], 1.6, 1.2), bar([6.4, 0, 0], [6.9, 0, 0], 1.6)), at: [X - 4, -4.2, W * 0.96], turn: [-14, p.left * 4, 0], mid: [1, 0, 0], r: 10, R: WN, th: STUFF.wet, id: 7, d: -1, tone: ({ x, y, v }) => ({ c: x > 7.4 ? P.tusk[2] : Math.hypot(x + 1.6, y + 1.4) < 1 ? P.tusk[3] : v > 0.5 && y < 0.6 ? WN[2] : y > 1.8 ? CK[0] : WN[1] }) }); } else if (z === 1) c.body({ f: bar([-1.4, 0, 0], [1.4, 0, 0], 1.6), at: [X - 1, -2, W * 0.96], turn: [0, 14, 0], mid: [0, 0, 0], r: 4, R: CK, id: 7, d: 1 }); }
  if (p.drops) for (const [x, y, r] of p.drops) c.body({ f: egg([0, 0, 0], [r, r * 0.9, r]), at: [X + x * u, -y * u, 6], mid: [0, 0, 0], r: r + 1, R: JL, th: STUFF.wet, id: 5, d: 0 });
  const { box } = c.bake(); return { body: p.body || [Math.max(-Math.round(W) - 1 + X, box[0]), box[1], box[2], box[3]], keep: (k) => k === IV[3] || k === GLN };
};
const size = (z, sfx) => { const u = SIZE[z][0] / 15.6, d = (x, y, r) => [x, y, Math.max(0.9, r * Math.sqrt(u))], k = (o) => ({ z, ...o }), T = {
  // it stands and quakes, and looks about it
  idle: { loop: true, keys: [[10, k({ mum: 1, q: 1, in: [0, 0, 0] })], [8, k({ mum: 1, q: 0.95, in: [0.4, 0.6, 3], sh: 0.6 })], [10, k({ mum: 1, q: 0.91, in: [0.6, 1, 6], sh: 1 })], [8, k({ mum: 1, q: 0.97, in: [0.2, 0.2, 3], sh: 0.4 })], [9, k({ mum: 1, q: 1.03, in: [-0.4, -0.8, -2], sh: -0.4 })]] },
  crouch: { tell: [1, 'glint', 14, [-6, -SIZE[z][1] - 4, 12, 6]], sfx: { 0: 'squelch' }, keys: [[4, k({ q: 0.86, sh: 0 })], [7, k({ q: 0.62, sh: -2 * u, eye: 2, mo: 0.4, in: [0, 1, 10] })], [7, k({ q: 0.54, sh: -3 * u, eye: 2, mo: 0.7, in: [0, 1.4, 14], rip: 1 })], [3, k({ q: 1.18, sh: 5 * u, eye: 2, mo: 0.8, in: [-1, 2, -10] })]] },
  air: { loop: true, keys: [[5, k({ q: 1.12, up: 3 * u, sh: 3 * u, eye: 2, mo: 1, lag: 3 * u, in: [-1.4, 2.4, -14] })], [5, k({ q: 1.04, up: 3 * u, sh: 2 * u, eye: 2, mo: 0.9, lag: 2 * u, in: [-1.6, 1.4, -8], rip: 2 })]] },
  land: { sfx: {}, keys: [[4, k({ q: 0.5, eye: 0, in: [1, 1.6, 12], drops: [d(-22, 3, 1.8), d(22, 4, 2)] })], [5, k({ q: 0.72, eye: 0.5, in: [1.4, 0.4, 8], rip: 2, drops: [d(-25, 1, 1.5), d(25, 1, 1.6)] })], [5, k({ q: 1.12, sh: 0, in: [0.4, -1.4, -6], rip: 0 })], [4, k({ q: 0.95 })]] },
  hurt: { keys: [[4, k({ q: 0.86, sh: -7 * u, eye: 0, mo: 1, in: [-2.6, 0, -16], rip: 0, drops: [d(-18, 18, 1.8), d(-20, 10, 1.4)] })], [6, k({ q: 1.06, sh: 3 * u, eye: 0.5, in: [1.4, -0.6, 8], rip: 3 })]] },
  jump: { keys: [[5, k({ q: 0.68, eye: 1, in: [0, 1, 8] })], [6, k({ q: 1.16, up: 2 * u, sh: 2 * u, lag: 2 * u, in: [-1, 2, -10] })], [6, k({ q: 1.02, up: 2 * u, sh: 1 * u, lag: 0, in: [0, -1.6, 6] })]] },
  // it lets go of its shape, and what it carried is left lying in the wet
  death: { sfx: { 0: 'squelch', 2: 'squelch' }, keys: [[5, k({ q: 1.16, sh: -5 * u, eye: 0, mo: 1, rip: 0, in: [-1, -1, -8], drops: [d(-16, 20, 1.8), d(15, 22, 1.6)] })], [5, k({ q: 0.74, sh: 2 * u, eye: 0, mo: 0.6, rip: 2, in: [0, 1, 10], drops: [d(-22, 8, 1.8), d(21, 9, 1.8)] })], [5, k({ q: 0.44, eye: 0, in: [0.6, 1.4, 22], drops: [d(-26, 2, 1.7), d(27, 2, 1.8)] })], [6, k({ q: 0.3, eye: null, left: 2, drops: [d(-30, 0.8, 1.6), d(31, 0.8, 1.6)] })], [40, k({ q: 0.24, eye: null, left: 1, drops: [d(-31, 0.6, 1.5), d(32, 0.6, 1.5)] })]] },
};
if (z > 0) Object.assign(T, {
  // it draws itself up, tall and thin, and leans back; then its whole length comes down ahead of it
  rear: { tell: [1, 'heavy', 28, [-8, -SIZE[z][1] * 1.6, 16, 12]], sfx: { 0: 'squelch', 6: 'dash' }, keys: [[5, k({ q: 0.8, eye: 1, in: [0, 1, 6] })], ...[1.16, 1.34, 1.48, 1.56, 1.6].map((q, i) => [[7, 6, 6, 6, 5][i], k({ q, sh: (-1 - i * 1.7) * u, eye: 2, mo: 0.2 + i * 0.18, rip: i * 1.6, in: [0.4 * i, 1.6, 4 * i], fy: 0.66 })]), [3, k({ q: 1.42, sh: 15 * u, eye: 2, mo: 1, in: [-2, 2, -18], fy: 0.62 })]] },
  topple: { hit: { 0: [0, -Math.round(18 * u), Math.round(36 * u), Math.round(18 * u)], 1: [0, -Math.round(13 * u), Math.round(38 * u), Math.round(13 * u)] }, sfx: { 0: 'thud', 1: 'squelch' }, keys: [[3, k({ q: 0.74, lay: 1, eye: 0, mo: 0.8, in: [3, 1, 20], drops: [d(40, 8, 1.8), d(-20, 3, 1.6)] })], [5, k({ q: 0.56, lay: 1.12, eye: 0, mo: 0.4, in: [4, 0.6, 26], rip: 1, drops: [d(44, 2, 1.8), d(-24, 1, 1.5)] })], [9, k({ q: 0.62, lay: 1.04, eye: 0, in: [4, 0, 26], rip: 3 })], [9, k({ q: 0.58, lay: 1.06, eye: 0.5, in: [4, 0.4, 26], rip: 4.6 })], [7, k({ q: 0.7, lay: 0.8, cx: 6 * u, eye: 0.5, in: [2, 0, 14] })], [6, k({ q: 0.84, lay: 0.4, cx: 12 * u, in: [1, 0, 6] })], [5, k({ q: 1.08, cx: 16 * u, in: [0, -1, -4] })]], },
  // it goes slack: the blade sinks in, and the jelly shuts on it
  guard: { sfx: { 0: 'squelch' }, keys: [[4, k({ q: 0.84, eye: 0.5, in: [0, 0.6, 6] })], ...[0, 1, 2].map((i) => [10, k({ q: 0.72 + (i & 1) * 0.03, dish: 1 + (i & 1) * 0.12, fy: 0.4, eye: 0, in: [0.4, 1 + (i & 1) * 0.4, 12] })]), [5, k({ q: 1.04, in: [0, -0.8, -2] })]] },
  jolt: { sfx: { 0: 'squelch' }, keys: [[5, k({ q: 0.74, eye: 0, mo: 0.2, dent: [6 * u, -SIZE[z][1] * 0.78, 3.4 * u, 7.4 * u], in: [-2.4, 0.4, 0], rip: 0, sh: -3 * u })], [5, k({ q: 0.8, eye: 0.5, dent: [5 * u, -SIZE[z][1] * 0.86, 2.4 * u, 4 * u], in: [-1, 0.4, 4], rip: 2 })], [5, k({ q: 1.06, sh: 2 * u, rip: 4 })]] },
});
return Object.fromEntries(Object.entries(T).map(([n, v]) => [n + sfx, v])); };
const TABLE = { ...size(2, '2'), ...size(1, '1'), ...size(0, '0') }; TABLE.idle = TABLE.idle2;
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
