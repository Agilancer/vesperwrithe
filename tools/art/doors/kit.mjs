// The joiner's shop: how a door leaf and the frame it hangs in are modelled. Like the rooms they stand in (tools/art/mason.mjs)
// they are reliefs: planks, straps, stones and glass laid as surfaces with a height (tools/art/woods_works.mjs), lit by one
// light and brought onto the master ramps in hard steps (tools/art/town_light.mjs). The light is the room's: from above and
// from the FREE side of the leaf (the hinge is on the wall, the room is where the light is), so a door mirrored for the other
// end of a room is still lit from its own room.
//
//   THE HINGE IS AT x = 0, always, in every picture here. x = D is the free edge, where the ring is.
//
// The heights are kept: the game builds the 3D leaf from them (src/doors.js), so what stands proud in the picture stands proud
// in the round. One px of height is one px of the world; REACH is the most a thing may stand off the face.
import { Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch } from '../phobos/works.mjs';
import { PHOBOS as PH, FOES_GARRISON_RAW as FG, FOES_BEASTS_RAW as FB, FOES_DEAD_RAW as FD, BOSSES_1 as B1, BOSSES_2 as B2, BOSSES_3 as B3, BOSSES_4 as B4, PHOBOS_B2 as PB } from '../palette.mjs';
import { seal, relief, vee, veeAt, shield } from '../heraldry.mjs';
import { horned } from '../heraldry_horned.mjs';
export { Town, M, ST, OAK, IR, GD, BZ, E, F, A, PH, FG, FB, FD, B1, B2, B3, B4, PB, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch, seal, relief, vee, veeAt, shield, horned };
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
export const REACH = 5;

// ---------------------------------------------------------------- stuffs: R a master ramp, b the step a flat face stands on
export const stuff = (R, b, amp = 2.4, tex = 'none', rim) => ({ R, b, amp, tex, rim: rim === undefined ? undefined : R[min(R.length - 1, rim)] });
export const wood = (R, b, o = {}) => stuff(R, b, o.amp ?? 2, 'wood', o.rim ?? min(R.length - 1, ceil(b) + 2));
export const stone = (R, b, o = {}) => stuff(R, b, o.amp ?? 2.5, 'stone', o.rim ?? min(R.length - 1, ceil(b) + 2));
export const metal = (R, b, o = {}) => stuff(R, b, o.amp ?? 3, o.tex ?? 'none', o.rim ?? R.length - 1);
export const IRON = metal(IR, 2.7), BLACK = metal(IR, 1.9, { rim: 4 }), GILT = metal(GD, 2.4), BRASS = metal(FG.brass, 3.2), BRONZE = metal(BZ, 3.2), STEEL = metal(A.silver, 2.1), COPPER = metal(FG.copper, 2.8);

// ---------------------------------------------------------------- a piece, with its own corner: everything given to it is moved by (dx, dy)
// (sh: how many steps darker this one is painted: 0 as it is, -1 half turned from the light, -2 in deep shade)
export class Piece {
  constructor(w, h, dx = 0, dy = 0, sh = 0) { this.K = new Town({ lamps: [], lights: [], moon: 1 }, 0, 0, w, h); this.w = w; this.h = h; this.dx = dx; this.dy = dy; this.sh = sh; this.pins = []; }
  S(s) { const { dx, dy } = this; return typeof s === 'function' ? (x, y) => s(x - dx, y - dy) : s.map(([x, y]) => [x + dx, y + dy]); }
  B(b) { const { dx, dy } = this; return b && [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy]; }
  O(o = {}) { const { dx, dy } = this, q = { ...o }; if (o.box) q.box = this.B(o.box); if (o.lay) q.lay = this.B(o.lay); for (const k of ['t', 'uv', 'zf']) if (typeof o[k] === 'function') q[k] = (x, y) => o[k](x - dx, y - dy); return q; }
  slab(s, m, o = {}) { const q = this.O(o); if (typeof s === 'function' && !q.box && !s.box) q.box = [0, 0, this.w - 1, this.h - 1]; else if (!q.box && s.box) q.box = this.B(s.box); this.K.slab(this.S(s), m, q); return this; }
  field(b, s, z, m, o) { const { dx, dy } = this; this.K.field(this.B(b), this.S(s), typeof z === 'function' ? (x, y) => z(x - dx, y - dy) : () => z, m, this.O(o)); return this; }
  timber(x0, y0, x1, y1, w, m, o) { this.K.timber(x0 + this.dx, y0 + this.dy, x1 + this.dx, y1 + this.dy, w, m, this.O(o)); return this; }
  stones(s, b, m, o) { this.K.stones(this.S(s), this.B(b), m, { gone: 0, roll: 0, ...this.O(o) }); return this; }
  carve(s, d, o = {}) { const q = this.O(o); if (typeof s === 'function' && !q.box) q.box = [0, 0, this.w - 1, this.h - 1]; this.K.carve(this.S(s), d, q); return this; }
  tint(f) { const { dx, dy } = this; this.K.tint((x, y, z) => f(x - dx, y - dy, z)); return this; }
  erase(s, b) { this.K.erase(this.S(s), this.B(b)); return this; }
  // what shines or is seen through: its colour R[c(x, y)], a step or two down with the rest (o.hot: a light of its own, that no turning dims)
  glow(s, b, R, c, z = -1.5, o = {}) { const { dx, dy, sh } = this; this.K.glow(this.S(s), this.B(b), (x, y) => R[clamp(round(c(x - dx, y - dy)) + (o.hot ? 0 : sh), 0, R.length - 1)], z); return this; }
  // a mark set by hand once the light is on: fn({ px(x, y, ramp, step), img })
  ink(fn) { const { dx, dy, sh } = this; this.K.after.push((I) => fn({ px: (x, y, R, i, hot) => { const X = round(x + dx), Y = round(y + dy); if (I.in(X, Y) && I.a(X, Y)) I.px(X, Y, R[clamp(i + (hot ? 0 : sh), 0, R.length - 1)]); }, over: (x, y, R, i) => I.px(round(x + dx), round(y + dy), R[clamp(i + sh, 0, R.length - 1)]), img: I, dx, dy, dim: (R) => R.map((_, i) => R[max(0, i + sh)]) })); return this; }
  z(x, y) { const { K } = this; return K.z[clamp(y + this.dy, 0, K.h - 1) * K.w + clamp(x + this.dx, 0, K.w - 1)]; }   // (past the edge: what the edge has)
  light() { const { K, sh } = this; if (sh) { K.tint(() => sh * 1.05); K.mats = K.mats.map((m) => { const i = m && m.rim !== undefined ? m.R.indexOf(m.rim) : -1; return i < 0 ? m : { ...m, rim: m.R[max(0, i + sh)] }; }); }   // (its lit rim is a colour of its own: it goes into the shade with the rest)
    return this.K.shine({ moon: 1 }); }
  // the heights, in whole px off the face: 0 nothing there, 1 .. = -2 .. REACH
  heights() { const { K } = this, o = new Uint8Array(K.w * K.h); for (let i = 0; i < o.length; i++) if (K.m[i]) o[i] = clamp(round(K.z[i]), -2, REACH) + 3; return o; }
}

// ---------------------------------------------------------------- marks set by hand: rows of steps on a ramp ('.' nothing; a letter: another ramp, by `also`)
export function glyph(P, x0, y0, rows, R, o = {}) {
  const z = o.z ?? 1.5, w = max(...rows.map((r) => r.length)), at = (x, y) => { const c = rows[y - y0]?.[x - x0]; return c && c !== '.' && c !== ' ' ? c : null; };
  P.field([x0, y0, x0 + w, y0 + rows.length], (x, y) => !!at(x, y), z, stuff(R, 2, 0), { t: 0 });
  P.ink(({ px }) => { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.' || c === ' ') return; const l = o.also && o.also[c]; if (l) px(x0 + i, y0 + j, l[0], l[1], l[2]); else px(x0 + i, y0 + j, R, +c); })); }); return P;
}
export const flip = (rows) => rows.map((r) => [...r].reverse().join(''));

// ---------------------------------------------------------------- joinery
const V = (x, y) => [y, x], Hz = (x, y) => [x, y];   // which way the grain runs
// upright boards of their own widths, the joints between them dark, each a little off its neighbours in height and tone
export function boards(P, x0, y0, h, widths, mt, o = {}) { let x = x0; widths.forEach((w, i) => { const s = (o.seed ?? 3) + i * 17, q = hash(s, 1), top = o.top ? o.top[i] ?? 0 : 0, foot = o.foot ? o.foot[i] ?? 0 : 0; P.slab(quad(x, y0 + top, w, h - top - foot), (o.mts && o.mts[i]) || mt, { z: (o.z ?? 0) + (q - 0.5) * (o.jit ?? 0.5), bev: 1.1, h: o.h ?? 0.9, uv: V, seed: s * 7, t: (o.tone ? o.tone[i] ?? 0 : 0) + (hash(s, 2) - 0.5) * (o.vary ?? 0.7) }); x += w; }); return P; }
// boards laid level, each lapped over the one under it (a boat's side): its lower edge stands off, its head is tucked in
export function strakes(P, x0, y0, w, heights, mt, o = {}) { let y = y0; heights.forEach((h, i) => { const Y = y, s = (o.seed ?? 3) + i * 23, tn = (hash(i, o.seed ?? 3) - 0.5) * (o.vary ?? 0.8); P.field([x0, Y, x0 + w, Y + h], (a, b) => a >= x0 && a < x0 + w && b >= Y && b < Y + h, (o.z ?? 0) + 0.4, mt, { uv: Hz, seed: s, t: (a, b) => tn + (b === Y ? -1.7 : b === Y + 1 ? -0.7 : b === Y + h - 1 ? 1.1 : 0) }); y += h; }); return P; }
export const rail = (P, x, y, w, h, mt, z = 1.4, o = {}) => P.slab(quad(x, y, w, h), mt, { z, bev: 1.2, h: 1.2, uv: Hz, ...o });
export const stile = (P, x, y, w, h, mt, z = 1.4, o = {}) => P.slab(quad(x, y, w, h), mt, { z, bev: 1.2, h: 1.2, uv: V, ...o });
// a panel sunk in a frame, with a raised field in it
export function panel(P, x, y, w, h, mt, o = {}) { P.slab(quad(x, y, w, h), o.back || mt, { z: o.sink ?? -1, bev: 0.5, h: 0, uv: V, t: o.t ?? -0.5 }); if (o.field !== false) P.slab(quad(x + (o.m ?? 2), y + (o.m ?? 2), w - 2 * (o.m ?? 2), h - 2 * (o.m ?? 2)), o.mt || mt, { z: o.rise ?? 0.6, bev: o.bev ?? 1.6, h: o.fh ?? 1.4, uv: V, t: o.ft ?? 0.1 }); return P; }
// a nail's head: 2 px across, or a stud of 3; it throws its shade on what it is driven through
export function nail(P, x, y, R = IR, o = {}) { const n = o.n ?? 2, z = o.z ?? 2.4; P.field([x, y, x + n, y + n], (a, b) => a >= x && b >= y && a < x + n && b < y + n && !(n > 2 && (a === x || a === x + n - 1) && (b === y || b === y + n - 1)), z, stuff(R, 3, 0));
  const t = R.length - 1; P.ink(({ px }) => { if (n === 2) { px(x + 1, y, R, t); px(x, y, R, t - 1); px(x + 1, y + 1, R, t - 2); px(x, y + 1, R, t - 3); } else { px(x + 1, y, R, t - 1); px(x + 2, y + 1, R, t); px(x + 1, y + 1, R, t - 1); px(x, y + 1, R, t - 3); px(x + 1, y + 2, R, t - 3); } }); return P; }
export const nails = (P, xs, ys, R, o) => { for (const y of ys) for (const x of xs) nail(P, x, y, R, o); return P; };

// ---------------------------------------------------------------- ironwork
// A strap hinge at the row y (its middle): a barrel at the very edge of the leaf, over the pin on the jamb (P.pins: the game hangs
// the pintle there), then a bar that thins toward its end. end: 'spear' 'fleur' 'split' 'round' 'claw' 'leaf' 'blunt'; w its depth at the hinge
const ENDS = {
  spear: ['4....', '344..', '33344', '122..', '1....'],
  fleur: ['..44..', '.4....', '334444', '.2....', '..22..'],
  leaf: ['..344..', '.34....', '3333344', '.12....', '..122..'],
  split: ['...44.', '..4..4', '.34...', '32....', '.12...', '..1..2', '...22.'],
  claw: ['..44.', '.4..4', '34...', '33...', '32...', '.1..2', '..22.'],
  round: ['.44.', '3334', '3322', '.11.'],
};
export function strap(P, y, len, o = {}) { const mt = o.mt || IRON, R = mt.R, w = o.w ?? 4, z = o.z ?? 2, end = ENDS[o.end || 'spear'], ew = end ? end[0].length : 0, L = len - ew + 1, w1 = o.w1 ?? max(2, w - 1);
  P.slab([[2, y - w / 2], [L, y - w1 / 2], [L, y + w1 / 2], [2, y + w / 2]], mt, { z, bev: 1, h: 0.8, ...o.slab });
  if (end) { const k = max(0, R.length - 6); glyph(P, L - 1, round(y - end.length / 2), end.map((r) => r.replace(/\d/g, (c) => String(min(R.length - 1, +c + k)))), R, { z }); }
  for (let x = o.n0 ?? 6; x < L - 2; x += o.step ?? 7) P.ink(({ px }) => { px(x, round(y) - 1, R, R.length - 1); px(x + 1, round(y) - 1, R, R.length - 2); px(x, round(y), R, 1); px(x + 1, round(y), R, 1); });
  return barrel(P, y, o.bh ?? w + 3, mt, z + 1.2); }
// the barrel of a hinge: three rolls of metal round the pin, at the hinge's own edge
export function barrel(P, y, h, mt = IRON, z = 3) { const R = mt.R, y0 = round(y - h / 2); P.field([0, y0, 3, y0 + h], (a, b) => a >= 0 && a < 3 && b >= y0 && b < y0 + h, z, stuff(R, 3, 0)); const t = R.length - 1; P.ink(({ px }) => { for (let j = 0; j < h; j++) { const jt = h > 5 && (j === floor(h / 3) || j === h - 1 - floor(h / 3)); px(0, y0 + j, R, jt ? 0 : t - 3); px(1, y0 + j, R, jt ? 1 : j ? t - 1 : t); px(2, y0 + j, R, jt ? 0 : t - 2); } }); P.pins.push({ y: y0, h, R }); return P; }
// a ring to pull it by, hung from a boss, at the height of a hand: on the FREE side
export function pull(P, cx, cy, r = 4, mt = IRON, o = {}) { const R = mt.R, t = R.length - 1, z = o.z ?? 3.6; if (o.plate !== false) P.slab(o.plate || disc(cx + 0.5, cy + 0.5, 3.6), o.pm || mt, { box: o.pbox || [cx - 5, cy - 6, cx + 6, cy + 7], z: z - 1.4, bev: 1.2, h: 1, t: -0.4 });
  const y = cy + r, on = (a, b) => { const d = hypot(a - cx, b - y); return d < r + 0.5 && d >= r - (o.thick ?? 1.1); }; P.field([cx - r - 1, y - r - 1, cx + r + 1, y + r + 1], on, z, stuff(R, 3, 0));
  P.ink(({ px }) => { for (let b = y - r - 1; b <= y + r + 1; b++) for (let a = cx - r - 1; a <= cx + r + 1; a++) if (on(a, b)) px(a, b, R, a > cx && b < y ? t : b < y ? t - 1 : a > cx ? t - 1 : t - 3); for (const [i, j, s] of [[-1, -1, t - 1], [0, -1, t], [1, -1, t], [-1, 0, t - 3], [0, 0, t - 1], [1, 0, t - 1], [0, 1, t - 3]]) px(cx + i, cy + j, R, s); }); return P; }
// a chain from (x0, y0) to (x1, y1), sagging by `sag`: links face on and edge on by turns
export function chainOn(P, x0, y0, x1, y1, o = {}) { const n = round(hypot(x1 - x0, y1 - y0)), R = o.R || IR, t = R.length - 1, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([round(lerp(x0, x1, u)), round(lerp(y0, y1, u) + (o.sag ?? 0) * sin(u * PI))]); } const on = new Set(); for (const [x, y] of pts) for (const [a, b] of [[0, 0], [0, 1], [1, 0], [1, 1]]) on.add((x + a) + ',' + (y + b)); const b = [min(x0, x1) - 1, min(y0, y1) - 1, max(x0, x1) + 3, max(y0, y1) + 3 + (o.sag ?? 0)];
  P.field(b, (x, y) => on.has(x + ',' + y), o.z ?? 3, stuff(R, 3, 0)); P.ink(({ px }) => pts.forEach(([x, y], i) => { const k = i % 5; if (k < 3) { px(x + 1, y, R, t); px(x, y, R, k === 1 ? 0 : t - 1); px(x, y + 1, R, t - 3); px(x + 1, y + 1, R, k === 1 ? 0 : t - 2); } else { px(x, y, R, t - 1); px(x + 1, y, R, t - 2); px(x, y + 1, R, t - 3); px(x + 1, y + 1, R, 1); } })); return P; }
// rope wound round a post that stands in [x0, x1): `n` turns from the row y down, over whatever px of the post is there, a px proud on both sides
export function lashing(P, x0, x1, y, n, o = {}) { const RP = PH.rope, over = o.over ?? 4.5; for (let j = 0; j < n * 2; j++) { const Y = y + j; let a = x0; while (a < x1 && P.z(a, Y) < over) a++; let b = x1 - 1; while (b > a && P.z(b, Y) < over) b--; if (b <= a) continue; a--; b++; const A = a, B = b;
  P.field([A, Y, B + 1, Y + 1], (x, q) => x >= A && x <= B && q === Y, 13, stuff(RP, 3, 0)); P.ink(({ px }) => { for (let x = A; x <= B; x++) { const e = x === A ? -2 : x === B ? -1 : x > A + (B - A) * 0.55 ? 1 : 0; px(x, Y, RP, max(0, (j % 2 ? 2 : 4) + e - (((x + j) % 4) === 0 ? 1 : 0))); } }); } return P; }
// a rope's end hung from (x, y), w 3: its strands laid aslant, a knot and a frayed tail
export function ropeEnd(P, x, y, len, z = 3) { const RP = PH.rope, on = (a, b) => (abs(a - x) < 1.5 && b >= y && b < y + len) || (abs(a - x) < 2.5 && b >= y + len - 7 && b < y + len - 3); P.field([x - 3, y, x + 4, y + len], on, z, stuff(RP, 3, 0)); P.ink(({ px }) => { for (let b = y; b < y + len; b++) for (let a = x - 3; a <= x + 3; a++) if (on(a, b)) { const kn = b >= y + len - 7 && b < y + len - 3, tail = b >= y + len - 3; px(a, b, RP, kn ? (a > x ? 4 : a < x - 1 ? 1 : 3) : tail ? (a === x ? 1 : 3) : (a + b) % 4 === 0 ? 1 : a > x ? 4 : a < x ? 2 : 3); } }); return P; }
// a line of ink a px wide along points, with the light over it or under it (a groove; a thread of inlay)
export const thread = (P, pts, R, i, o = {}) => P.ink(({ px }) => { for (let k = 0; k < pts.length - 1; k++) { const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = max(1, round(max(abs(bx - ax), abs(by - ay)))); for (let s = 0; s <= n; s++) { const x = round(lerp(ax, bx, s / n)), y = round(lerp(ay, by, s / n)); px(x, y, R, i, o.hot); if (o.under !== undefined) px(x, y + 1, R, o.under); } } });
// a ring of ink
export const circle = (P, cx, cy, r, R, f, o = {}) => P.ink(({ px }) => { for (let y = floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = floor(cx - r - 1); x <= cx + r + 1; x++) { const d = hypot(x - cx, y - cy); if (d < r + 0.5 && d >= r - (o.w ?? 0.5)) { const i = typeof f === 'function' ? f(x - cx, y - cy) : f; if (i !== null) px(x, y, R, i, o.hot); } } });
// damp and dirt climbing from the foot, and what has run down from a row
export const grime = (P, D, H, o = {}) => P.tint((x, y) => { const f = H - y, k = (o.up ?? 9) * (0.6 + vnoise(x / 5, 3, o.seed ?? 5)); return f < k ? -(o.k ?? 1.2) * (1 - f / k) - 0.2 : 0; });
