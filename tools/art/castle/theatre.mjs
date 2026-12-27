// The court theatre at the east end of the Crumbling Bridge (mirrors.mjs, mirrors_5o; the fight in it is src/bosses/malrec.js). There was a king who liked a play. When he died the Maestro carved
// another, and went on, and nobody in the house said a word, so he carved the house as well: there they are in their boxes, and in the pit with their backs to us, painted deal, every one with the king's
// nose. He had a sun for the first act. That has been stood against the back wall since the night it went out over the castle: what he lets down now is the moon.
// The bill by the door has nine crowns on it, and eight of them are struck out. B is the room's Mason, f the boards; the opening is ARCH in malrec.js (his live curtain hangs in it, and goes up behind the pelmet).
import { E, F, A, OAK, Img, Town, hash, clamp, vnoise, lerp, quad, disc, inRect } from '../mason.mjs';
import { GILD, GIL, box, mod } from './fabric.mjs';
import * as D from '../phobos/mansion.mjs';
import * as G from './mirrorwork.mjs';
import { shield } from '../heraldry.mjs';
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI } = Math, TAU = PI * 2, INK = E.hall[0], f = 368;
export const SEAT = [1296, 1904], L = 1388, R = 1796, MID = 1592, TOP = 92;
const VEL = { R: E.carpet.slice(0, 5), b: 2.1, amp: 2.4, tex: 'cloth' }, VELD = { ...VEL, b: 1.2 }, GG = { ...GIL, b: GIL.b - 0.35 }, GGD = { ...GILD, b: GILD.b - 0.1 }, PLUM = { R: [A.plum[0], A.plum[0], A.plum[1], A.plum[2], A.plum[3]], b: 1.9, amp: 2.2, tex: 'none' }, SKY = E.sky, SEA = E.ice;
const inside = (x, y) => x >= L && x < R && y >= 40 && y < f;

// ---------------------------------------------------------------- the scene
// the back-cloth: canvas, five breadths of it sewn, painted by him: a night with clouds in it, and a small kingdom
const CLOUDS = [[1470, 196, [[-46, 6, 13], [-28, -4, 17], [-6, -10, 20], [18, -4, 17], [38, 5, 12]]], [1706, 226, [[-40, 5, 12], [-22, -5, 16], [0, -9, 18], [22, -2, 15], [40, 6, 10]]], [1590, 158, [[-52, 5, 10], [-34, -3, 14], [-12, -7, 16], [10, -8, 17], [32, -2, 14], [50, 6, 9]]], [1562, 262, [[-32, 4, 9], [-16, -2, 12], [4, -5, 13], [22, 0, 11], [36, 5, 8]]]];
const KEEP = [[-66, 24, 20], [-44, 38, 17], [-25, 30, 20], [-3, 62, 22], [21, 34, 18], [41, 46, 16], [59, 22, 18]];   // a tower: where, how high, how broad
function cloth(K) {
  const horizon = 316, hill = (x) => horizon - 16 * sin(clamp((x - 1500) / 200) * PI) - 7 * vnoise(x / 26, 4);
  K.erase(inside, [L, 40, R, f]); K.glow(inside, [L, 40, R - 1, f - 1], (x, y) => {
    const v = (y - 100) / 230, fold = 0.32 * sin(x / 13 + 0.6 * sin(y / 60)) , band = 0.7 * (vnoise(x / 74, y / 9, 3) - 0.5); let i = 2.1 + 3 * clamp(v) + fold + band, c = 0;
    if (mod(x - 1430, 82) < 1 || (abs(y - 214) < 0.6 && x > L)) i -= 0.8;                                                                      // (the seams)
    for (const [cx, cy, P] of CLOUDS) { if (y > cy + 9) continue; let q = -9, w = 0; for (const [a, b, r] of P) { const X = x + 0.5 - cx - a, Y = y + 0.5 - cy - b, k = r - hypot(X, Y); if (k > q) { q = k; w = (Y + X * 0.25) / r + 0.09 * sin(X * 0.5); } } if (q < 0) continue; c = q < 1.2 || y > cy + 7.6 ? SKY[3] : q < 2.6 && w < 0.1 ? E.cloud[4] : w < -0.5 ? SKY[7] : w < 0.02 ? SKY[6] : w < 0.5 ? SKY[5] : SKY[4]; }
    if (y > hill(x)) { c = y < hill(x) + 1.4 ? SKY[7] : y < hill(x) + 9 + 5 * sin(x / 21) ? SKY[5] : SKY[4]; }
    for (const [a, h, w] of KEEP) { const u = x - 1594 - a, t = 306 - h; if (u < 0 || u >= w || y > hill(x) + 1) continue; if (y < t - 4 || (y < t && mod(u, 6) >= 3)) continue; const e = u === 0 || u === w - 1 || y <= t - 3, wn = abs(u - (w >> 1)) < 1.6 && mod(y - t, 17) > 6 && mod(y - t, 17) < 12; c = e ? SKY[3] : wn ? E.gold[2] : u < w * 0.34 ? SKY[7] : u < w * 0.72 ? SKY[6] : SKY[5]; }
    return c || SKY[clamp(round(i), 1, 6)]; }, -60);
  // stars, of gilt paper: some have come off
  K.after.push((I) => { for (const [x, y] of [[1452, 150], [1500, 226], [1524, 140], [1548, 206], [1636, 206], [1660, 144], [1672, 258], [1742, 172], [1484, 270], [1622, 246]]) { const r = 3 + (hash(x, y) > 0.55 ? 1 : 0); for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (abs(a) * abs(b) < 1.4 && abs(a) + abs(b) <= r) I.px(x + a, y + b, abs(a) + abs(b) < 2 ? E.gold[4] : E.gold[a + b > 0 ? 2 : 3]); } });
}
// the sun: gilt, as broad as a cart wheel, with a face; asleep. It has been stood against the back wall
function sun(K, x, y, r) {
  const g = [A.plum[1], ...E.gold.slice(1)], N = 16, ray = (u, v) => {   // each point of it is folded down the middle: one leaf of the fold has the light and the other has not
    const d = hypot(u, v), a = Math.atan2(v, u) - 0.12, k = round(a / TAU * N), big = !(k & 1), l = r * (big ? 1.64 : 1.36), c = k / N * TAU + 0.12, along = u * cos(c) + v * sin(c), off = -u * sin(c) + v * cos(c), bend = big ? 0 : 2.4 * sin((along - r) / (l - r) * PI), w = (big ? 5.4 : 4.4) * clamp((l - along) / (l - r * 0.94)); if (d < r - 1 || along > l || abs(off - bend) > w + 0.35) return 0;
    const side = off < bend ? 1 : -1, lit = side * sin(c) * 0.56 + side * -cos(c) * 0.83; return along < r + 2.4 ? g[0] : abs(off - bend) > w - 0.75 && lit < 0 ? g[0] : lit > 0.45 ? g[3] : lit > -0.1 ? g[2] : lit > -0.6 ? g[1] : g[0]; };
  const face = (u, v) => { const d = hypot(u, v); if (d >= r) return 0; const nx = u / r, ny = v / r, e = -nx * 0.6 - ny * 0.8, R = d / r; if (R > 0.965) return e > 0.1 ? g[2] : g[0]; if (R > 0.87) return e > 0.88 ? g[4] : e > 0.45 ? g[3] : e > -0.1 ? g[2] : e > -0.6 ? g[1] : g[0]; if (R > 0.83) return e > 0 ? E.gold[0] : g[2];
    // a face beaten up from behind: brow, cheeks, nose and chin stand out from it
    let z = 0; const lump = (a, b, rx, ry, h) => { const X = (u - a) / rx, Y = (v - b) / ry, q = 1 - X * X - Y * Y; if (q > 0) z += h * (-X * 0.6 - Y * 0.8) * sqrt(q + 0.2); }; lump(-11, 7, 8, 7, 1.7); lump(12, 7, 8, 7, 1.7); lump(1, 2, 3.4, 8, 2); lump(0, 17, 6, 4, 1.4); lump(-10, -4, 7, 4.4, 1.5); lump(10, -4, 7, 4.4, 1.5); return g[clamp(round(1.62 + z * 0.8 + e * 0.9), 1, 3)]; };
  K.glow((a, b) => { const u = a + 0.5 - x, v = b + 0.5 - y; return !!(face(u, v) || ray(u, v)); }, box(x, y, r * 1.7), (a, b) => { const u = a + 0.5 - x, v = b + 0.5 - y; return face(u, v) || ray(u, v); }, -40);
  K.after.push((I) => { const p = (a, b, c) => { I.px(round(x + a), round(y + b), c); }; for (const q of [-1, 1]) { for (let i = -5; i <= 5; i++) { p(q * 10 + i, -2 + round((25 - i * i) / 10), INK); p(q * 10 + i, -11 - round((25 - i * i) / 10), E.gold[0]); } for (const k of [-4, 0, 4]) p(q * 10 + k, 1 + (k ? 0 : 1), INK); } for (let i = -7; i <= 7; i++) p(i, 13 - round(i * i / 24), INK); });
}
// a row of the sea: sawn out of deal, in a slot, and nailed to a rail behind
const surf = (u, h) => h * (u < 0.62 ? (u / 0.62) ** 1.7 : (1 - (u - 0.62) / 0.38) ** 0.8);
const sea = (K, y, h, p, o, z, b) => { const T = (x) => y - surf(mod(x + 0.5 + o, p) / p, h); K.field([L, y - h - 2, R - 1, f - 1], (x, q) => q >= T(x) && inside(x, q), () => z, { R: SEA.slice(0, 5), b, amp: 1, tex: 'none' }, { t: (x, q) => { const e = q - T(x); return e < 1 ? -1.4 : e < 2.6 ? 1.1 : mod(e + 3 * sin((x + o) / 6), 12) < 1.6 ? 0.42 : mod(x + o, p * 2) < 1 ? -1 : -e * 0.02; } }); };
// a wing: a tree, sawn out of board, in four greens; the edge of the board shows
const LEAF = [F.teal[1], F.teal[2], F.teal[3], F.olive[3], F.olive[4]];
function tree(K, x, d) {
  const z = -14, LO = [[0, 226, 18], [d * 13, 244, 16], [-d * 9, 250, 16], [d * 3, 268, 18], [d * 17, 274, 12], [-d * 11, 280, 11], [d * 3, 208, 13]], bx = [x - 40, 190, x + 40, f - 1];
  K.glow((a, b) => { const w = 3.4 + (b > 350 ? (b - 350) * 0.24 : 0); return b > 270 && b < f && abs(a + 0.5 - x - 1.4 * sin(b / 15)) < w; }, bx, (a, b) => { const u = a + 0.5 - x - 1.4 * sin(b / 15); return u < -2.2 ? INK : u > 1.6 ? E.wood[3] : mod(b + a * 3, 13) < 2 ? E.wood[1] : E.wood[2]; }, z - 1);
  const at = (a, b) => { let q = -9, w = 0; for (const [u, v, r] of LO) { const X = a + 0.5 - x - u, Y = b + 0.5 - v, k = r - hypot(X, Y); if (k > q) { q = k; w = (Y + X * 0.2) / r + 0.24 * sin(X * 0.8) * (Y > 0 ? 1 : 0.5); } } return [q, w]; };
  K.glow((a, b) => at(a, b)[0] > 0, bx, (a, b) => { const [q, w] = at(a, b); return q < 1.2 ? INK : q < 2.4 && w < 0 ? LEAF[4] : w < -0.52 ? LEAF[3] : w < -0.06 ? LEAF[2] : w < 0.5 ? LEAF[1] : LEAF[0]; }, z);
}

// ---------------------------------------------------------------- the house curtain, where it is tied back; and the pelmet
function tied(K, x0, w, d) {
  const y0 = 96, y1 = f - 1, ty = 284, n = 4, W = (y) => (y < ty ? lerp(1, 0.6, clamp((y - y0) / (ty - y0)) ** 2.2) : lerp(0.6, 0.86, clamp((y - ty) / 46) ** 0.7)) * w, e = (y) => (d > 0 ? [x0, x0 + W(y)] : [x0 + w - W(y), x0 + w]);
  K.field([x0 - 1, y0, x0 + w + 1, y1], (x, y) => { const [a, b] = e(y); return x >= a && x < b; }, (x, y) => { const [a, b] = e(y), u = (x + 0.5 - a) / (b - a); return -6 + 3.6 * abs(sin(u * n * PI)) ** 0.7; }, VEL, { t: (x, y) => { const [a, b] = e(y), u = (x + 0.5 - a) / (b - a); return 0.9 * sin(u * n * TAU / 2 * 2 + 0.7) * 0.8 - (y < 170 ? (170 - y) / 40 : 0) + (abs(y - ty) < 9 ? -0.5 : 0) + (y > y1 - 3 ? -0.8 : 0) + 0.2; } });
  K.field([x0 - 1, f - 9, x0 + w + 1, f - 2], (x, y) => { const [a, b] = e(y); return x >= a && x < b; }, () => 0, GGD, { t: (x, y) => (y > f - 7 ? (mod(x, 3) < 1 ? -1.4 : -0.2) : 0.4) });
  const [a, b] = e(ty); K.slab([[a - 2, ty - 4], [b + 2, ty - 1], [b + 2, ty + 3], [a - 2, ty + 1]], GG, { z: 4, bev: 1.6, h: 2.4, t: (x) => (mod(x, 4) < 1 ? -1 : 0) }); const tx = d > 0 ? b - 2 : a + 2; K.slab(disc(tx, ty + 6, 4), GG, { box: box(tx, ty + 6, 5), z: 8, bev: 2, h: 3 }); K.slab([[tx - 2, ty + 9], [tx + 2, ty + 9], [tx + 4, ty + 24], [tx - 4, ty + 24]], GG, { z: 7, bev: 1.6, h: 2.4, t: (x) => (mod(x, 3) < 1 ? -1.2 : 0) });
}
function pelmet(H) {
  const n = 4, p = (R - L + 12) / n, x0 = L - 6; H.field([L - 4, TOP - 6, R + 3, 124], () => true, (x) => 0.8 * sin(x / 4), VELD, { t: -0.9 });
  const lip = (x, y0, d) => { const u = abs(x); return y0 + d * sqrt(max(0, 1 - u ** 2.2)); };
  for (let i = 0; i < n; i++) { const a = x0 + i * p, b = a + p, c = (a + b) / 2, H2 = p / 2, U = (x) => (x + 0.5 - c) / H2, bot = (x) => lip(U(x), 112, 32), top = (x) => TOP + 8 * (1 - U(x) ** 2); H.field([a, TOP, b, 152], (x, y) => abs(U(x)) < 1 && y >= top(x) && y < bot(x), (x, y) => { const v = (y - top(x)) / max(2, bot(x) - top(x)); return 6 + 2.6 * sin(v * 4 * TAU); }, VEL, { t: (x, y) => { const v = (y - top(x)) / max(2, bot(x) - top(x)); return 0.95 * sin(v * 4 * TAU + 0.8) + 0.25 - 0.6 * (1 - v); } });
    H.field([a, 108, b, 156], (x, y) => abs(U(x)) < 1 && y >= bot(x) - 1 && y < bot(x) + 6, () => 9, GGD, { t: (x, y) => (y < bot(x) + 1.4 ? 0.9 : mod(x, 3) < 1 ? -1.5 : 0) }); }
  for (let i = 0; i <= n; i++) { const x = x0 + i * p, h = i === 0 || i === n ? 52 : 40, w = 9, W = (y) => w * (0.5 + 0.5 * clamp((y - TOP) / 34)), b = (q) => TOP + h - abs((q + 0.5 - x) / w) * 12; H.field([x - w, TOP, x + w, TOP + h + 5], (q, y) => abs(q + 0.5 - x) < W(y) && y < b(q), (q) => 12 + 2.4 * sin((q + 0.5 - x) * 0.9), VEL, { t: (q) => 0.8 * sin((q + 0.5 - x) * 0.9 + 0.9) + 0.2 }); H.field([x - w, TOP, x + w, TOP + h + 5], (q, y) => abs(q + 0.5 - x) < W(y) && y >= b(q) - 1 && y < b(q) + 4, () => 14, GGD, { t: (q) => (mod(q, 3) < 1 ? -1.3 : 0.2) }); H.slab(disc(x, TOP + 4, 6, 5), GG, { box: box(x, TOP + 4, 7), z: 18, bev: 2.6, h: 4 }); }
}

// ---------------------------------------------------------------- the proscenium
// a column that has been wrung out like a cloth: plum, a gilt vine up the hollow of it
function twisted(K, x, y0, y1) {
  const r = 9, z = 8, p = 30; K.slab(quad(x - 15, y1 - 40, 30, 40), PLUM, { z: 6, bev: 2, h: 3 }); D.lineBox(K, x - 11, y1 - 35, 22, 28, 2, GG, 9); K.slab(disc(x, y1 - 21, 5, 7), GG, { box: box(x, y1 - 21, 8), z: 9, bev: 3, h: 4 }); K.slab(quad(x - 17, y1 - 6, 34, 6), GG, { z: 11, bev: 2, h: 3 }); K.slab(quad(x - 17, y1 - 45, 34, 5), GG, { z: 12, bev: 2, h: 3 }); K.slab(quad(x - 13, y1 - 51, 26, 6), GG, { z: 10, bev: 2.6, h: 3 });
  const Y1 = y1 - 51, Y0 = y0 + 16, sw = (y) => 2.6 * sin((y / p) * TAU); K.field([x - r - 4, Y0, x + r + 4, Y1 - 1], (a, y) => abs(a + 0.5 - x - sw(y)) < r, (a, y) => { const u = (a + 0.5 - x - sw(y)) / r; return z + r * sqrt(max(0, 1 - u * u)); }, PLUM, { t: (a, y) => { const u = (a + 0.5 - x - sw(y)) / r, q = mod(y + Math.asin(clamp(u, -1, 1)) * 11, p) / p; return (q < 0.16 ? -1.3 : q > 0.8 ? 0.7 : 0.2) - 0.2; } });
  K.field([x - r - 4, Y0, x + r + 4, Y1 - 1], (a, y) => { const u = (a + 0.5 - x - sw(y)) / r, q = mod(y + Math.asin(clamp(u, -1, 1)) * 11, p) / p; return abs(u) < 1 && q > 0.02 && q < 0.135; }, (a, y) => z + 2 + r * sqrt(max(0, 1 - ((a + 0.5 - x - sw(y)) / r) ** 2)), GG, { t: (a, y) => (mod(a + y, 5) < 1.4 ? -0.8 : 0.1) });
  K.slab(quad(x - 11, y0 + 12, 22, 4), GG, { z: 12, bev: 1.6, h: 2.4 }); K.slab([[x - 10, y0 + 12], [x + 10, y0 + 12], [x + 15, y0], [x - 15, y0]], GG, { z: 10, bev: 3, h: 4, t: (a, b) => (mod(a - x + 40, 6) < 1.4 ? -1 : 0) }); K.slab(quad(x - 17, y0 - 5, 34, 5), GG, { z: 14, bev: 1.8, h: 2.6 });
}
// a mask: he is laughing, or it hurts
function mask(H, x, y, sad) { const W = { R: [A.ivory[0], A.ivory[1], A.ivory[2], A.ivory[3], A.ivory[4]], b: 3, amp: 2.4, tex: 'none' }; H.slab((a, b) => { const u = (a + 0.5 - x) / 15, v = (b + 0.5 - y) / 20; return u * u * (v > 0 ? 1 + 0.7 * v : 1) + v * v < 1; }, W, { box: box(x, y, 22), z: 24, bev: 7, h: 9 });
  H.after.push((I) => { const p = (a, b, c) => I.px(round(x + a), round(y + b), c); for (const s of [-1, 1]) { for (let i = -4; i <= 4; i++) { const q = sad ? s * i * 0.55 : (i * i) / 6 - 2; for (let j = 0; j < (abs(i) > 3 ? 2 : 3); j++) p(s * 7 + i, -4 + q + j, INK); for (let j = 0; j < 2; j++) p(s * 7 + i, -11 + (sad ? s * i * 0.7 : (i * i) / 7 - 1) + j, j ? A.crimson[1] : A.crimson[2]); } for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (sad || !((i === 0 || i === 3) && j !== 1)) { if (!sad) p(s * 9 - 2 + i, 3 + j, A.crimson[3]); else if (i < 2) p(s * 9 + i, 2 + j * 1.6, E.ice[4]); } }
    for (let j = -4; j < 4; j++) p(j > 1 ? 1 : 0, j, A.ivory[1]); for (const i of [-1, 0, 1, 2]) p(i, 4, A.ivory[0]); for (let i = -7; i <= 7; i++) { const q = (i * i) / 9, n = sad ? (abs(i) > 5 ? 2 : 4) : abs(i) > 6 ? 2 : 5 - abs(i) * 0.3; for (let j = 0; j < n; j++) if (!sad || abs(i) < 7) p(i, 9 + (sad ? q - 1 : 1.6 - q) + j, j > 1 && j < n - 1 && abs(i) < 5 ? A.crimson[2] : INK); } }); }
function head(H) {
  const a = L - 34, b = R + 34; H.slab(quad(a, 32, b - a, TOP - 32), PLUM, { z: 2, bev: 2, h: 3 }); H.slab(quad(a - 6, 34, b - a + 12, 7), GG, { z: 16, bev: 2.2, h: 3.4 }); H.slab(quad(a - 3, 41, b - a + 6, 4), GGD, { z: 11, bev: 1.6 }); for (let x = a; x < b - 4; x += 9) H.slab(quad(x, 45, 5, 4), GGD, { z: 10, bev: 1.2, h: 1.6 }); H.slab(quad(a - 2, TOP - 10, b - a + 4, 4), GGD, { z: 9, bev: 1.4 }); H.slab(quad(a - 4, TOP - 6, b - a + 8, 7), GG, { z: 15, bev: 2.2, h: 3.4, t: (x) => (mod(x, 8) < 1.2 ? -0.9 : 0) });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = MID + s * (82 + i * 42); D.lineBox(H, x - 18, 53, 36, 25, 2, GGD, 7); H.slab([[x - 11, 65.5], [x, 58], [x + 11, 65.5], [x, 73]], GG, { z: 7, bev: 3, h: 4 }); }
  // his arms; and the two faces there are, one each side of them
  H.slab([[MID - 54, 104], [MID - 46, 70], [MID - 22, 54], [MID, 48], [MID + 22, 54], [MID + 46, 70], [MID + 54, 104], [MID + 26, 124], [MID, 134], [MID - 26, 124]], GGD, { z: 16, bev: 4, h: 5 }); H.slab([[MID - 47, 101], [MID - 40, 74], [MID - 19, 60], [MID, 55], [MID + 19, 60], [MID + 40, 74], [MID + 47, 101], [MID + 23, 118], [MID, 127], [MID - 23, 118]], VELD, { z: 17, bev: 1.6, h: -1 });
  for (const s of [-1, 1]) for (const [a, b] of [[46, 116], [56, 108]]) H.slab([[MID + s * a, b], [MID + s * (a + 11), b + 4], [MID + s * (a + 14), b + 26], [MID + s * (a + 8), b + 21], [MID + s * (a + 3), b + 27]], VEL, { z: 15 - (a > 50 ? 1 : 0), bev: 2.4, h: 3 }); mask(H, MID - 40, 93, 0); mask(H, MID + 40, 96, 1); H.after.push((I) => shield(I, MID, 64, { w: 35, h: 45 }));
}

// ---------------------------------------------------------------- the house
// one of the court: sawn out of a plank, and painted, and nailed to the seat. d: the way he looks. They have all got the king's nose
const WIGS = { white: [A.linen[1], A.linen[2], A.linen[3], A.linen[4]], grey: [A.ash[0], A.ash[1], A.ash[2], A.ash[3]], black: [E.hall[0], E.hall[1], E.hall[2], E.hall[3]], red: [A.copper[0], A.copper[1], A.copper[2], A.copper[3]] };
const COATS = { teal: F.teal.slice(1, 5), rose: [F.pink[0], F.pink[1], F.pink[2], F.pink[3]], ochre: [F.ochre[1], F.ochre[2], F.ochre[3], F.ochre[4]], blue: [E.glass[0], E.glass[1], E.glass[2], E.glass[3]] }, SKIN = [E.wood[2], E.wood[4], E.wood[5], F.cream[4]];
export function courtier(I, x, y, d, o) {
  const w = 34, h = 52, B = new Img(w, h), W = WIGS[o.wig], C = COATS[o.coat], ox = 14, p = (a, b, c) => { const X = ox + a, Y = b; if (X >= 0 && Y >= 0 && X < w && Y < h) B.px(X, Y, c); }, el = (cx, cy, rx, ry, fn) => { for (let b = floor(cy - ry); b <= cy + ry; b++) for (let a = floor(cx - rx); a <= cx + rx; a++) { const u = (a + 0.5 - cx) / rx, v = (b + 0.5 - cy) / ry, k = u * u + v * v; if (k < 1) p(a, b, fn(u, v, k)); } };
  // the coat, the ruff
  for (let b = 27; b < h; b++) { const v = (b - 27) / 25, a0 = -7 - 4 * sqrt(min(1, v * 2.4)), a1 = 5 + 4 * sqrt(min(1, v * 2.4)); for (let a = round(a0); a < a1; a++) p(a, b, a > a1 - 3 ? C[3] : a < a0 + 3 ? C[0] : mod(a + floor(b / 4), 5) === 0 ? C[1] : C[2]); if (b > 31 && b % 5 === 0) p(4, b, E.gold[4]); }
  if (o.tall) { el(-2, 6, 7, 8.4, (u, v, k) => W[k > 0.72 ? 0 : v + u * 0.3 < -0.2 ? 3 : mod((v + 1) * 6, 2) < 0.7 ? 1 : 2]); for (const q of [-4, 1]) el(q, 0.6, 2, 1.8, () => COATS.rose[2]); }
  el(-1.5, 15, 8, 8.4, (u, v, k) => W[k > 0.74 ? 0 : v - u * 0.2 < -0.4 ? 3 : mod((v + u) * 5 + 9, 2) < 0.7 ? 1 : 2]); for (let j = 0; j < 3; j++) el(-7 + j * 0.6, 18 + j * 4.4, 3.4, 2.6, (u, v) => W[v < -0.1 ? 3 : v > 0.5 ? 0 : 2]);
  // the face: painted, in profile; a round of red for a cheek, and it is pleased
  for (let b = 10; b < 25; b++) { const e = [4, 5, 5, 5, 5, 6, 8, 9, 10, 8, 6, 6, 6, 5, 3][b - 10]; for (let a = -2; a < e; a++) p(a, b, a > e - 2 ? SKIN[3] : a < 0 ? SKIN[1] : SKIN[2]); } el(1.5, 19.5, 2, 2, () => E.carpet[4]); for (const [a, b] of [[3, 14], [4, 14], [3, 15]]) p(a, b, INK); for (const [a, b] of [[2, 12], [3, 11], [4, 11]]) p(a, b, W[1]); for (const [a, b] of [[4, 21], [3, 22], [5, 20]]) p(a, b, E.carpet[1]);
  el(-1, 26.5, 9, 3.2, (u, v) => A.linen[v < -0.2 ? 4 : mod((u + 1) * 7, 2) < 0.8 ? 2 : 3]);
  if (o.k === 'glass') { for (let a = 5; a < 13; a++) for (let b = 12; b < 17; b++) if (a > 10 || (b > 12 && b < 16)) p(a, b, a > 10 ? (b === 14 ? E.glass[4] : E.gold[3]) : E.gold[b < 14 ? 4 : 2]); for (let b = 17; b < 32; b++) for (let a = 0; a < 3; a++) p(7 - floor((b - 17) / 6) + a, b, C[a === 2 ? 3 : 1]); for (const [a, b] of [[6, 16], [7, 16], [8, 16], [6, 17], [7, 17]]) p(a, b, SKIN[3]); }
  if (o.k === 'fan') { for (let b = -13; b <= 0; b++) for (let a = -11; a <= 11; a++) { const r = hypot(a, b), t = Math.atan2(-b, a); if (r < 13 && r > 3 && t > 0.35 && t < 2.8) p(9 + a, 34 + b, r > 11.4 ? E.gold[3] : mod(t * 9, 2) < 0.9 ? C[3] : A.linen[3]); } for (let b = 32; b < 38; b++) for (let a = 7; a < 11; a++) p(a, b, SKIN[a > 8 ? 3 : 2]); }
  if (o.k === 'clap') for (const s of [0, 4]) for (let b = 26 - s; b < 36 - s; b++) for (let a = 0; a < 3; a++) p(7 + s + a, b + 3, SKIN[a === 2 ? 3 : 2]);
  // it is a board: a sawn edge, the grain of it down the coat, two nails
  for (let b = 30; b < h; b++) for (const g of [-5, 0]) if (hash(b >> 2, g, 7) > 0.4) p(g + round(sin(b / 6)), b, C[1]); for (const [a, b] of [[-3, 34], [-3, 44]]) { p(a, b, E.iron[4]); p(a + 1, b, E.iron[1]); }
  B.outline(INK); const s = new Img(w, h); for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) s.px(d > 0 ? a : w - 1 - a, b, B.d[b * w + a]); return void I.blit(s, d > 0 ? x - ox : x - (w - 1 - ox), y - h);
}
// a box: lined with red, a rail of velvet, a fat gilt front to it, and two of them in it
function loge(B, cx, y, d, P) {
  const { K } = B, w = 66, a = cx - w / 2, b = cx + w / 2, y0 = y - 84; K.erase(inRect(a + 5, y0 + 6, w - 10, 84), [a, y0, b, y]); K.field([a + 5, y0 + 6, b - 6, y], () => true, (x) => -26 + 1.6 * sin((x - a) / 3.2), VELD, { t: (x, q) => 0.7 * sin((x - a) / 3.2 + 0.8) - 0.5 - (q < y0 + 30 ? (y0 + 30 - q) / 18 : 0) });
  K.after.push((I) => { for (const [x, o] of P) courtier(I, x, y + 7, d, o); });
  for (const s of [-1, 1]) { const x = s < 0 ? a : b - 6; K.slab(quad(x, y0 + 4, 6, 88), GGD, { z: 2, bev: 2, h: 3 }); } K.slab(quad(a - 3, y0 - 4, w + 6, 6), GG, { z: 10, bev: 2, h: 3 }); K.slab(quad(a - 1, y0 + 2, w + 2, 4), GGD, { z: 6, bev: 1.4 });
  G.swag(K, a + 4, cx, y0 + 5, 6, 12, { z: 9, mt: VEL, n: 2 }); G.swag(K, cx, b - 4, y0 + 5, 6, 12, { z: 9, mt: VEL, n: 2 }); for (const s of [-1, 1]) G.fall(K, cx + s * (w / 2 - 7), y0 + 5, y - 18, 11, { z: 10, mt: VEL, knot: false, cut: 0.6 });
  // the front of it swells, like a chest of drawers. It is laid over the laps of them
  over(B, (T) => { T.slab(quad(a - 5, y + 2, w + 10, 6), VEL, { z: 26, bev: 2.6, h: 3.4 }); const H = 26, sw = (q) => 4 * sin(clamp((q - y - 8) / H) * PI); T.field([a - 8, y + 8, b + 8, y + 8 + H], (x, q) => x >= a - 2 - sw(q) && x < b + 2 + sw(q), (x, q) => 14 + 9 * sin(clamp((q - y - 8) / H) * PI), PLUM, { t: 0.2 }); for (const [q, h, z] of [[y + 8, 3, 22], [y + 8 + H - 3, 5, 24]]) T.slab(quad(a - 4, q, w + 8, h), GG, { z, bev: 1.6, h: 2.4 });
    T.slab(disc(cx, y + 21, 8, 9), GG, { box: box(cx, y + 21, 11), z: 25, bev: 3, h: 4 }); T.slab(disc(cx, y + 21, 5, 6), VELD, { box: box(cx, y + 21, 8), z: 27, bev: 2, h: 2 }); for (const s of [-1, 1]) D.scroll(T, cx + s * 20, y + 21, 10, 6, s, GGD, 24); T.slab([[cx - 22, y + 39], [cx + 22, y + 39], [cx + 8, y + 50], [cx, y + 55], [cx - 8, y + 50]], GGD, { z: 12, bev: 4, h: 6 }); });
}
const over = (B, fn) => (B.fronts ||= []).push(fn);
// the bill: nine crowns, and eight of them struck out
function bill(K, x, y) { const w = 36, h = 54, a = x - w / 2; K.slab(quad(a - 4, y - 4, w + 8, h + 8), GGD, { z: 2, bev: 2.4, h: 3 }); K.slab(quad(a, y, w, h), PLUM, { z: 1, bev: 0.6 });
  K.after.push((I) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) I.px(a + i, y + j, A.linen[j < 2 || i < 1 ? 1 : vnoise(i / 7, j / 9, 4) + j / 160 > 0.72 ? 2 : 3]); const c = (X, Y, C) => { for (const [i, j, n] of [[0, 0, 1], [4, 0, 1], [8, 0, 1], [0, 1, 2], [3, 1, 3], [7, 1, 2], [0, 2, 9], [0, 3, 9], [1, 4, 7]]) for (let k = 0; k < n; k++) I.px(X + i + k, Y + j, C); }; for (let i = 5; i < w - 5; i++) for (const j of [4, 5]) I.px(a + i, y + j, A.crimson[2]); for (let i = 10; i < w - 10; i++) I.px(a + i, y + 8, E.hall[3]);
    for (let j = 0; j < 9; j++) { const X = round(a + 2 + (j % 3) * 12), Y = y + 13 + floor(j / 3) * 9; c(X, Y, j === 8 ? E.gold[2] : A.linen[1]); if (j < 8) for (let k = -1; k < 11; k++) for (const q of [0, 1]) I.px(X + k, Y + 4 - round(k * 0.4) + q, A.crimson[2]); } for (const [q, s] of [[44, 5], [48, 9]]) for (let i = s; i < w - s; i++) if (i % 7) I.px(a + i, y + q, E.hall[3]); }); }

// ---------------------------------------------------------------- the front of the stage, and the pit
const SHELLS = [1324, 1378, 1432, 1486, 1540, 1594, 1648, 1702, 1756, 1810, 1864];
function apron(T) {
  const [a, b] = SEAT, w = b - a; T.erase(inRect(a, f, w, 32), [a, f, b, 399]); T.field([a, f, b - 1, 399], () => true, () => 0, { R: E.hall.slice(0, 4), b: 0.6, amp: 1, tex: 'none' }, { t: 0 });
  for (let x = a, i = 0; x < b; i++) { const l = min(b - x, 22 + floor(hash(i, 9) * 20)); T.slab(quad(x, f, l, 5), { R: OAK, b: 3.2, amp: 2, tex: 'wood' }, { z: 14, bev: 1, h: 1.4, uv: (p, q) => [p, q], t: hash(i, 9, 3) - 0.6 }); x += l; } T.slab(quad(a, f + 5, w, 3), GG, { z: 15, bev: 1.4, h: 1.8 }); T.slab(quad(a, f + 8, w, 24), PLUM, { z: 6, bev: 1, t: (x, y) => (y > f + 21 ? -0.9 : 0.5) }); T.slab(quad(a, f + 20, w, 2), GGD, { z: 8, bev: 0.8 });
  // the footlights: each behind its shell
  // (there is a flame behind every one, so it is the edge of it that is bright, and the light gets out between the ribs and along the boards)
  T.after.push((I) => { const g = E.gold, hot = E.lampstone, put = (x, y, c) => { if (x >= a && x < b) I.px(x, y, c); };
    for (const x of SHELLS) { for (let i = -19; i <= 19; i++) { const d = abs(i); if (d < 19) put(x + i, f, d < 8 ? hot[7] : d < 14 ? hot[6] : hot[5]); if (d < 15) put(x + i, f + 1, d < 7 ? hot[6] : hot[5]); if (d < 11) put(x + i, f + 2, d < 5 ? hot[5] : hot[4]); }
      const cy = f + 18; for (let j = 0; j < 14; j++) for (let i = -12; i <= 12; i++) { const u = i, v = j + 0.5, r = hypot(u, v), t = Math.atan2(v, u), k = t / PI * 7, rib = abs(k - floor(k) - 0.5) * 2, E0 = 12.6 - 1.7 * rib ** 2; if (r > E0) continue; const n = floor(k), up = r / E0, left = n > 3 ? 1 : 0; put(x + i, cy - 1 - j, r > E0 - 1.15 ? (rib > 0.8 ? g[3] : g[4]) : rib > 0.74 ? (up > 0.62 ? hot[5] : g[1]) : up > 0.72 ? g[3] : up > 0.42 ? g[2 - (1 - left) * (rib > 0.3 ? 1 : 0)] : g[1]); }
      for (let i = -7; i <= 7; i++) { put(x + i, f + 18, g[3]); put(x + i, f + 19, g[1]); if (abs(i) < 6) put(x + i, f + 20, g[1]); } } });
  // the pit: the backs of them, against the light. Nobody has turned round
  T.after.push((I) => { const D0 = E.hall[0], D1 = E.hall[1], D2 = E.hall[2], RM = E.lampstone[5], R2 = E.hall[3], one = (x, y, k, d) => {
    const L = []; const el = (a, b, rx, ry, c = D1) => L.push([(p, q) => ((p + 0.5 - a) / rx) ** 2 + ((q + 0.5 - b) / ry) ** 2 < 1, c]), poly = (P, c = D1) => L.push([(p, q) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > q + 0.5 !== P[j][1] > q + 0.5 && p + 0.5 < ((P[j][0] - P[i][0]) * (q + 0.5 - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; }, c]);
    poly([[-13, 34], [-12, 21], [-5, 17], [5, 17], [12, 21], [13, 34]], D0);
    if (k === 0) { el(0, 9, 7.6, 8.4); for (const s of [-1, 1]) { el(s * 7.4, 11, 3, 2.6, D2); el(s * 7, 15.6, 2.8, 2.4, D2); } poly([[-2, 16], [2, 16], [1.4, 30], [-1.4, 30]], D2); poly([[-5, 15], [0, 17], [5, 15], [5, 20], [0, 18], [-5, 20]], A.crimson[1]); }
    if (k === 1) { el(0, 11, 7, 7.6); el(0.6 * d, 3, 5.8, 7); el(d * 1.4, -3, 3.8, 3.6, D2); for (const s of [-1, 1]) el(s * 6.4, 16, 2.6, 4, D2); poly([[d * 3, -4], [d * 9, -13], [d * 14, -12], [d * 12, -8], [d * 6, -1]], A.linen[1]); }
    if (k === 2) { el(0, 11, 6.6, 7.6); poly([[-14, 7], [-5, 1], [5, 1], [14, 7], [6, 9.6], [-6, 9.6]], D2); }
    if (k === 3) { el(0, 10, 6.6, 8, A.ash[0]); for (const s of [-1, 1]) el(s * 6.6, 11, 1.8, 2.6, A.ash[0]); el(0, 14.6, 7, 3, D2); }
    if (k === 4) { el(0, 11, 7, 7.8); el(0, 8, 9.6, 7.6, D2); poly([[-6, 17], [6, 17], [7, 20], [-7, 20]], A.linen[0]); }
    const at = (p, q) => { for (let i = L.length - 1; i >= 0; i--) if (L[i][0](p, q)) return i; return -1; }; for (let q = -14; y + q < 400; q++) for (let p = -16; p <= 16; p++) { const i = at(p, q); if (i < 0) continue; const up = at(p, q - 1), sd = at(p - 1, q) < 0 || at(p + 1, q) < 0; I.px(x + p, y + q, up < 0 ? RM : at(p, q - 2) < 0 ? R2 : up !== i ? D0 : sd ? D0 : L[i][1]); } };
    for (let i = 0; i < SHELLS.length - 1; i++) { const x = (SHELLS[i] + SHELLS[i + 1]) / 2 + round((hash(i, 3) - 0.5) * 6); one(x, 382 + round(hash(i, 4) * 3), [0, 2, 1, 0, 3, 4, 1, 2, 0, 1][i], i & 1 ? 1 : -1); } SHELLS.forEach((x, i) => one(x + round((hash(i, 7) - 0.5) * 8), 391 + round(hash(i, 8) * 2), [4, 0, 3, 2, 4, 0, 2, 0, 4, 3, 0][i], i & 1 ? -1 : 1)); });
}

// ================================================================ all of it
export function theatre(B) {
  const { K, P } = B; const [W0, W1] = [1291, 1904];
  // the walls of the house: crimson paper over a dado, gone brown
  for (const [a, b] of [[W0, L - 24], [R + 24, W1]]) { D.damask(K, inRect(a, 60, b - a, f - 60), [a, 60, b, f], [E.carpet[0], E.hall[2], E.carpet[1], E.carpet[2]], { z: -11, b: 1.2 }); K.slab(quad(a, 306, b - a, 5), GGD, { z: -4, bev: 1.6, h: 2 }); K.slab(quad(a, 311, b - a, f - 311), PLUM, { z: -9, bev: 1, t: -0.5 }); D.lineBox(K, a + 5, 318, b - a - 10, 40, 2, GGD, -6); K.slab(quad(a, f - 6, b - a, 6), GGD, { z: -3, bev: 1.6, t: -0.4 }); }
  cloth(K); sun(K, 1709, 312, 29); sea(K, 330, 11, 42, 6, -34, 1.2); tree(K, 1452, 1); sea(K, 346, 13, 48, 22, -26, 1.65);
  tied(K, L, 46, 1); tied(K, R - 46, 46, -1); for (const x of [L - 12, R + 12]) twisted(K, x, 98, f);
  loge(B, 1328, 194, 1, [[1346, { wig: 'white', coat: 'teal', tall: 1, k: 'fan' }], [1318, { wig: 'black', coat: 'ochre', k: 'glass' }]]); loge(B, 1857, 194, -1, [[1838, { wig: 'grey', coat: 'rose', k: 'clap' }], [1868, { wig: 'white', coat: 'blue', tall: 1, k: 'glass' }]]);
  bill(K, 1313, 256); B.torch(1350, 278, { z: 34 });
  for (const x of SHELLS) { P.lights.push({ x, y: f + 5, lamp: 3 }); P.lamps.push({ x, y: f - 8, z: 44, r: 112, k: 0.8, rake: 1, free: 1, in: [180, f + 1] }); } for (const x of [1328, 1857]) P.lamps.push({ x, y: 176, z: 40, r: 90, k: 1.5, rake: 1, free: 1, in: [96, 262] });
  (B.more ||= []).push(apron);
  // what hangs in front of him: the head of the arch and the pelmet. The strings go up behind it
  B.head = () => { const T = new Town(P, 0, 0, P.W, P.H); for (const g of B.fronts) g(T); T.put('back', { moon: B.S.moon }); const H = new Town(P, 0, 0, P.W, P.H); pelmet(H); head(H); H.tint((x, y) => (y < 60 ? -0.6 : 0)); H.put('front', { moon: B.S.moon }); };
}
