// The Drawing Floor (magesrise_e), painted whole on the mason: the crown of the Rise, where the Wardwright rules the lines the city's
// magic keeps to. A paved terrace under the night, open on every side to the drop. West of it his observatory: a drum of the two stones
// under a dome of green copper, the shutter open and the long glass run out at the moon. East of it the pavilion he draws in, two arches
// deep in books, with a sheet pinned up as big as a door. Between them, up out of the dark behind the parapet, the great orrery of the
// college: five hoops of brass as wide as a house. It is what all his circles are copied from.
// What he may stand on is read from the grid: four stones of the old terrace that the wards hold up in the air, as they hold the fallen
// ones of the High Bridge (the ledges are laid by the lord, src/bosses/magesrise.js). One pale edge along each says so.
import { M, clamp, hash, lerp, vnoise, quad, disc, arch, inRect, TILE } from '../mason.mjs';
import { shield } from '../heraldry.mjs';
import * as D from './wardwork.mjs';
import { MAR, IND, BRS, WL, BLU, VIO, PALE, NAVY, TRIMM, TRIMN, NEARM, COP, BRA, BRAD, WALN, WALP, CRYS, ablaq, starTiles, lace, course, parapet, hoop, ball, rod, pylon, books, lectern, desk, armillary, heldStone, arcade } from './wardwork.mjs';
import { T as TT } from '../../../src/rooms.js';
const { sin, cos, abs, max, min, floor, round, sqrt, PI, hypot, atan2 } = Math, mod = (a, b) => ((a % b) + b) % b;

// a sheet of his, pinned out flat: what is drawn on it is a thing that has been drawn, not a picture of one: a circle, what it is struck from, what it is stepped off in
function sheet(K, x0, y0, w, h, sd = 1, z = 8) {
  K.slab(quad(x0 - 4, y0 - 4, w + 8, h + 8), WALN, { z, bev: 2, h: 3 }); K.slab(quad(x0, y0, w, h), { ...M.lime, b: 2.5 }, { z: z + 3, bev: 0.8, t: (a, b) => (vnoise(a / 13, b / 11, sd) - 0.5) * 0.7 - (abs(a - x0 - w * 0.5) < 0.8 ? 0.3 : 0) });
  K.after.push((I) => { const P = (a, b, c) => { a = round(a); b = round(b); if (a > x0 + 1 && a < x0 + w - 2 && b > y0 + 1 && b < y0 + h - 2) I.px(a, b, c); }, INK = IND[1], RED = IND[3], cx = x0 + w * 0.5, cy = y0 + h * 0.44, R = min(w, h) * 0.36, circ = (x, y, r, c, st = 1) => { const n = ceil(r * 7); for (let i = 0; i < n; i++) if (st === 1 || i % 6 < 3) P(x + cos((i / n) * 2 * PI) * r, y + sin((i / n) * 2 * PI) * r, c); }, line = (a, b, c, d, k, st = 1) => { const n = ceil(hypot(c - a, d - b)); for (let i = 0; i <= n; i++) if (st === 1 || i % 6 < 3) P(a + ((c - a) * i) / n, b + ((d - b) * i) / n, k); };
    circ(cx, cy, R, INK); circ(cx, cy, R * 0.62, INK); for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI - PI / 2, b = ((i + 2) / 6) * 2 * PI - PI / 2; line(cx + cos(a) * R, cy + sin(a) * R, cx + cos(b) * R, cy + sin(b) * R, INK); circ(cx + cos(a) * R, cy + sin(a) * R, R * 0.2, RED); } line(cx, y0 + 4, cx, y0 + h - 14, RED, 2); line(x0 + 4, cy, x0 + w - 4, cy, RED, 2);
    for (let i = 0; i < 3; i++) for (let a = 0; a < w * 0.7 - i * 9; a++) if (hash(a >> 1, i, sd) > 0.3) P(x0 + 6 + a, y0 + h - 12 + i * 3, INK); for (const [a, b] of [[2, 2], [w - 4, 2], [2, h - 4], [w - 4, h - 4]]) { I.px(round(x0 + a), round(y0 + b), BRS[5]); I.px(round(x0 + a) + 1, round(y0 + b), BRS[5]); I.px(round(x0 + a), round(y0 + b) + 1, BRS[2]); I.px(round(x0 + a) + 1, round(y0 + b) + 1, BRS[2]); } });
}
const ceil = Math.ceil;
// the observatory: a drum, a gallery round its head, a copper dome in leaves with a shutter drawn back, and the long glass
function observatory(K, cx, w, f, top) {
  const x0 = cx - w / 2, x1 = cx + w / 2, z = -16, IN = (x, y) => x >= x0 && x < x1 && y >= top && y < f, u = (x) => (x + 0.5 - cx) / (w / 2);
  ablaq(K, IN, [x0, top, x1, f], { z, h: 15, pat: '10', seed: 23, pale: { ...PALE, b: 1.95 }, dark: { ...NAVY, b: 1.45 }, tone: 0.55 }); K.tint((x, y, q) => (q < z + 6 && IN(x, y) ? 0.5 - 1.7 * abs(u(x) - 0.2) ** 2.6 - (u(x) < -0.5 ? 0.4 : 0) : 0));
  for (const [s, e] of [[-1, 0], [1, 0]]) for (let y = f, k = 0; y > top + 24; k++) { const h = 15, q = k % 2 ? 13 : 20; y -= h; K.slab(quad(s < 0 ? x0 - 3 : x1 + 3 - q, y, q, h - 0.6), { ...TRIMM, b: 2.7 }, { z: z + 5, bev: 2, h: 2.4, t: (hash(k, s + 3) - 0.5) * 0.8 - (s < 0 ? 0.9 : 0.1) }); void e; }
  starTiles(K, x0 + 8, x1 - 8, top + 12, 1, { z: z + 4, s: 18 }); lace(K, { cx, foot: f - 94, w: 42, h: 66, p: 0.62 }, { lit: 1, z: z + 2, t: 8, arch: false }); D.ablArch(K, cx, f - 94, 42, 66, { p: 0.62, t: 8, z: z + 8, len: 10 }); K.slab(quad(cx - 25, f - 94, 50, 6), { ...TRIMM, b: 1.5, rim: undefined }, { z: z + 12, bev: 1.6, h: 2, t: -0.6 }); K.P.lamps.push({ x: K.ox + cx, y: K.oy + f - 124, z: 24, r: 74, k: 0.8, key: 3 });
  // the gallery round the head of the drum: corbels, a walk, brass
  for (let x = x0 - 2, i = 0; x < x1 - 4; x += 14, i++) K.slab([[x, top - 2], [x + 9, top - 2], [x + 7, top + 8], [x + 3, top + 8]], { ...TRIMM, b: 2.6 }, { z: z + 14, bev: 1.8, h: 2.4, t: -0.4 - 0.9 * abs(u(x)) }); K.slab(quad(x0 - 10, top - 10, w + 20, 9), { ...TRIMM, b: 3 }, { z: z + 20, bev: 2.2, h: 3, t: (a) => (mod(round(a), 43) < 1 ? -1.4 : -0.3) - 0.8 * abs(u(a)) ** 2 }); for (let x = x0 - 4; x <= x1 + 4; x += (w + 8) / 12) rod(K, x, top - 10, x, top - 26, 2, BRAD, z + 22); rod(K, x0 - 7, top - 26, x1 + 7, top - 26, 3, { ...BRA, b: 2.7 }, z + 24); rod(K, x0 - 7, top - 18, x1 + 7, top - 18, 1.6, BRAD, z + 23);
  // the dome: copper laid in leaves, a seam up between each; the shutter drawn back to the right of the middle
  const r = w / 2 - 9, H = r * 0.94, y0 = top - 9, G = (x, y) => y < y0 && ((x + 0.5 - cx) / r) ** 2 + ((y0 - y - 0.5) / H) ** 2 < 1, lat = (y) => sqrt(max(0.0001, 1 - ((y0 - y - 0.5) / H) ** 2)), ph = (x, y) => clamp((x + 0.5 - cx) / (r * lat(y)), -1, 1), lon = (x, y) => Math.asin(ph(x, y)), s0 = 0.14, s1 = 0.62, open = (x, y) => { const l = lon(x, y); return l > s0 && l < s1 && y0 - y > H * 0.12; };
  K.field([cx - r, y0 - H, cx + r, y0], (x, y) => G(x, y) && !open(x, y), (x, y) => z + 8 + r * 0.7 * sqrt(max(0, 1 - ((x + 0.5 - cx) / r) ** 2 - ((y0 - y - 0.5) / H) ** 2)), { ...COP, b: 2.5, rim: undefined }, { t: (x, y) => { const l = lon(x, y), n = (l / PI + 0.5) * 11, e = n - floor(n), v = (y0 - y) / H; return (min(e, 1 - e) * r * lat(y) * 0.28 < 0.9 ? -1.2 : 0) + (hash(floor(n), floor(v * 5 + hash(floor(n), 2)), 5) - 0.5) * 0.9 + (abs(mod(v * 5 + hash(floor(n), 2), 1)) < 0.06 ? -0.9 : 0); } });
  K.field([cx - r, y0 - H, cx + r, y0], (x, y) => G(x, y) && open(x, y), () => z + 6, { ...NAVY, b: 0.7, tex: 'none' }); for (const s of [s0 - 0.03, s1 + 0.03]) { const at = (t) => { const v = lerp(0.12, 0.985, t), y = y0 - H * v; return [cx + r * sqrt(max(0, 1 - v * v)) * sin(s), y]; }; for (let i = 0; i < 14; i++) { const a = at(i / 14), b = at((i + 1) / 14); rod(K, a[0], a[1], b[0], b[1], 3.6, { ...BRA, b: 2.8 }, z + r * 0.7 + 8); } }
  K.slab(quad(cx - r - 2, y0 - 5, r * 2 + 4, 6), { ...BRA, b: 2.8 }, { z: z + r * 0.4, bev: 1.8, h: 2.4, t: (a) => (mod(round(a - cx), 16) < 1 ? -1.4 : 0) - 0.6 * abs(u(a)) }); rod(K, cx, y0 - H + 2, cx, y0 - H - 12, 3, BRA, z + 20); ball(K, cx, y0 - H - 14, 3.6, BRA, z + 22);
  // the long glass, on its trunnions, run out over the gallery
  const a = 0.66, X = (t) => cx + r * 0.3 + cos(a) * t, Y = (t) => y0 - H * 0.42 - sin(a) * t, zt = z + r * 0.7 + 14; for (const [t0, t1, q] of [[-14, 22, 13], [22, 58, 11], [58, 88, 9]]) rod(K, X(t0), Y(t0), X(t1), Y(t1), q, { ...BRA, b: 2.9 }, zt); for (const [t, q] of [[22, 15], [58, 13], [86, 12], [-13, 15]]) rod(K, X(t - 2), Y(t - 2), X(t + 2), Y(t + 2), q, { ...BRA, b: 3.3 }, zt + 2); rod(K, X(88), Y(88), X(90), Y(90), 8, CRYS(BLU, 3.4), zt + 1);
}
// the orrery: out of the dark behind the parapet, in a cradle of the pale stone. Far enough off to be quiet
function orrery(K, cx, cy, R, f) {
  const z = -92, B1 = { ...BRAD, b: 1.9 }, B2 = { ...BRAD, b: 1.5 }, ST = { ...TRIMM, b: 1.7, rim: undefined };
  K.slab([[cx - 30, f - 40], [cx - 20, cy + R + 12], [cx + 20, cy + R + 12], [cx + 30, f - 40]], ST, { z: z + 2, bev: 4, h: 6 }); hoop(K, cx, cy, R + 13, R + 13, 11, { z, deep: 0, mt: ST, half: 1, ticks: 14 }); for (const s of [-1, 1]) { K.slab(quad(cx + s * (R + 13) - 9, cy - 5, 18, 9), ST, { z: z + 6, bev: 2, h: 3 }); ball(K, cx + s * (R + 13), cy - 9, 5, B1, z + 8); }
  hoop(K, cx, cy, R, R, 6, { z: z + 8, deep: 0, mt: B1, ticks: 24 }); hoop(K, cx, cy, R - 6, R * 0.3, 5, { tilt: -0.42, z: z + 14, deep: 10, mt: B1, ticks: 18 }); hoop(K, cx, cy, R * 0.86, R * 0.42, 3.4, { tilt: 0.7, z: z + 13, deep: 9, mt: B2 }); hoop(K, cx, cy, R * 0.6, R * 0.17, 3, { tilt: -0.42, z: z + 13, deep: 7, mt: B2 }); hoop(K, cx, cy, R * 0.34, R * 0.93, 3, { tilt: 0.3, z: z + 11, deep: 7, mt: B2 });
  const a = -0.42 - PI / 2; rod(K, cx + cos(a) * (R + 9), cy + sin(a) * (R + 9), cx - cos(a) * (R + 9), cy - sin(a) * (R + 9), 3.4, B1, z + 12); const on = (rx, ry, tl, g) => { const X = cos(g) * rx, Y = sin(g) * ry; return [cx + X * cos(tl) - Y * sin(tl), cy + X * sin(tl) + Y * cos(tl)]; };
  for (const [rx, ry, tl, g, q, mt] of [[R - 6, R * 0.3, -0.42, 2.5, 8, { ...COP, b: 2.3, rim: undefined }], [R * 0.6, R * 0.17, -0.42, 0.7, 5.4, { ...BRA, b: 2.3, rim: undefined }], [R * 0.86, R * 0.42, 0.7, 5.6, 6.4, { ...TRIMM, b: 2.4, rim: undefined }], [R * 0.86, R * 0.42, 0.7, 2.2, 4, { ...BRA, b: 1.9, rim: undefined }]]) { const [x, y] = on(rx, ry, tl, g); ball(K, x, y, q, mt, z + 26); }
  K.field([cx - 13, cy - 13, cx + 13, cy + 13], disc(cx, cy, 13), (x, y) => z + 24 + sqrt(max(0, 169 - (x + 0.5 - cx) ** 2 - (y + 0.5 - cy) ** 2)), { ...NAVY, b: 1.45, tex: 'none', rim: undefined }, { t: (x, y) => { const a = x + 0.5 - cx, b = y + 0.5 - cy, m = hypot(a - 4.5, b + 5); return m < 4.5 ? 0.6 : m < 9 ? 0 : hypot(a - 4, b + 4.5) > 14 ? -1.5 : -0.7; } }); hoop(K, cx, cy, 15.5, 5, 1.8, { tilt: -0.42, z: z + 40, deep: 26, mt: B1 }); K.P.lamps.push({ x: K.ox + cx, y: K.oy + cy, z: z + 60, r: R * 1.1, k: 0.7, key: 3, free: 1 });
}
// where he draws: two arches of the pavilion, books behind them, a flat roof with a frieze of tiles, Velscour's shield over the pillar
function pavilion(K, x0, x1, f) {
  const xm = (x0 + x1) / 2, top = f - 250; arcade(K, [x0, xm, x1], f, f - 142, f - 212, top, { z: -8, wb: 0, single: 1, cw: 10, pat: '110', pale: { ...PALE, b: 2.5 }, dark: { ...NAVY, b: 1.8 } });
  ablaq(K, (x, y) => x >= x0 && x < x1 && y >= f - 218 && y < f, [x0, f - 218, x1, f], { z: -52, h: 13, pat: '10', seed: 41, pale: { ...PALE, b: 1.5 }, dark: { ...NAVY, b: 1.1 }, tone: 0.6 }); K.tint((x, y, z) => (z < -34 && z > -60 && x >= x0 && x < x1 && y > f - 218 && y < f ? -0.9 * clamp(1 - (y - f + 208) / 60) : 0));
  starTiles(K, x0, x1, top - 20, 1, { z: -4, s: 18 }); for (let x = x0 - 8, i = 0; x < x1 + 6; x += 18, i++) K.slab([[x, top - 34], [x + 12, top - 34], [x + 10, top - 26], [x + 2, top - 26]], { ...TRIMM, b: 2.8 }, { z: 4, bev: 1.8, h: 2.4, t: -0.4 }); K.slab(quad(x0 - 13, top - 42, x1 - x0 + 26, 9), { ...TRIMM, b: 3.2 }, { z: 9, bev: 2.2, h: 3, t: (a) => (mod(round(a - x0), 47) < 1 ? -1.4 : -0.3) });
  armillary(K, x0 + 12, top - 42, 15, { foot: top - 42 }); ball(K, x1 - 10, top - 48, 6, BRA, 10);
}

// the terrace's own row: the first that is stone from side to side
const B0 = (r) => { const m = r.w >> 1; for (let y = r.h - 1; y > 0; y--) if (r.at(m, y) !== TT.SOLID) return y + 1; return r.h - 2; };
export function wrightsFloor(r, H) {
  const { mk, OUT, air, pits, lamp } = H, W = r.w * TILE, f = (B0(r)) * TILE, B = mk(r, { ...OUT, moon: 0.9, fade: [22, 60] }), K = B.K, P = B.P;
  const L = B.runs((x, y) => B.at(x, y) === TT.PLAT).map(([y, a, b]) => [a * TILE, (b + 1) * TILE, y * TILE]).sort((p, q) => p[0] - q[0]); for (const [a, , y] of L) B.ledges[a / TILE + ',' + y / TILE] = 'own';
  orrery(K, 640, f - 184, 112, f); parapet(K, 16, W - 16, f, 40, { z: -24 });
  observatory(K, 152, 208, f, f - 196); pavilion(K, 1014, 1256, f);
  for (const [x, R] of [[470, BLU], [810, VIO]]) pylon(K, x, f, 146, { R, tips: B.tips, r: 116, k: 1.05, z: -8 }); for (const x of [292, 988]) lamp(K, x, null, f - 122, { foot: f, r: 120, k: 1.1, z: 16 });
  // what stands about, all of it lower than a man: a desk and its sheet, the books, a stand with one open, his rules in a jar
  sheet(K, 1040, f - 162, 66, 84, 3, -40); books(K, 1158, 1238, f, 5, { z: -34, seed: 7 }); desk(K, 1036, 1110, f, { h: 28 }); lectern(K, 356, f, {}); 
  { const x = 924; K.slab([[x - 12, f], [x - 15, f - 22], [x - 11, f - 30], [x + 11, f - 30], [x + 15, f - 22], [x + 12, f]], COP, { z: 4, bev: 5, h: 8 }); K.slab(quad(x - 13, f - 33, 26, 5), { ...COP, b: 3 }, { z: 8, bev: 1.8 }); for (const [a, h, q, mt] of [[-7, 40, -5, WALP], [-1, 56, -2, WALN], [5, 46, 6, WALP], [9, 34, 11, { ...M.lime, b: 2.6 }], [-10, 30, -12, { ...M.lime, b: 2.3 }]]) { K.timber(x + a, f - 30, x + a + q, f - 30 - h, mt.R === WALP.R ? 3.4 : 6, mt, { sq: 1, z: 2, wob: 0, rough: 0 }); if (h === 56) K.timber(x + a + q - 15, f - 30 - h, x + a + q + 15, f - 30 - h, 4.4, WALN, { sq: 1, z: 3, wob: 0, rough: 0 }); } }
  // the four stones the wards hold up
  (B.more ||= []).push((T) => { for (const [a, b, y] of L) heldStone(T, a, b, y, { d: y < f - 100 ? 34 : 28 }); for (const [x, y, s] of [[438, 106, 7], [452, 122, 5], [842, 106, 7], [828, 122, 5], [226, 52, 6], [1054, 52, 6], [292, 126, 5], [990, 128, 5]].map(([a, b, c]) => [a, f - b, c])) T.slab([[x - s, y - s * 0.4], [x + s * 0.3, y - s * 0.8], [x + s, y], [x + s * 0.2, y + s * 0.8], [x - s * 0.7, y + s * 0.5]], { ...NEARM, b: 2.5 }, { z: 6, bev: 3, h: 5 }); });
  pits(B); B.back(); shield(P.back, 1135, f - 202, { w: 24, h: 28 }); B.masonry();
  return B.done({ air: air(B, { held: L.map(([a, b, y]) => [(a + b) / 2, y + 30, 80]), motes: [[260, 1020, f - 300, f - 18, 12]], glints: B.tips }) });
}
void MAR; void WL; void disc; void arch; void inRect; void TRIMN; void course; void atan2;
