// Mages' Rise ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl, roleOf ...) plus the Rise's own bits. Ledges are WARD-STONE,
// ABLAQ, CRYSTAL, OAK AND IRON: the walking row (y 0) is always one quiet lit tone with a cool sheen, a lit bevel under it and a dark
// lip under the slab, so the line reads against a wall of the same stone; no brass, ochre or glow on the walking row. The light is
// upper right (top row and east edges lit, west and feet dark). Every ledge is held: on corbels and consoles at the wall, on scroll
// brackets, by the ward (a violet ring and runes, never rubble in the air), or on two iron chains (eyes at x 2 and W - 6).
// Frames are cut every 16 px and laid in any order, so nothing crosses a tile edge unless it repeats every 16.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, gl, idx, hash, E, Z, HP, roleOf } from '../keep/_plats_kit.mjs';
export { mk, slab, fillR, rc, gl, idx, hash, E, Z, HP, roleOf };

export const PL = E.pool, ST = E.stone, DP = E.deep, IR = E.iron, AU = E.gold, BZ = E.bronze, GV = E.glassV, GB = E.glass, IC = E.ice,
  OC = Z.ragB, MB = E.marble, WD = E.wood, BK = E.bark, MO = E.moon;
export const OL = E.deep[0];                                    // the Rise's outline ink
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a support goes under the ends of a run, a lone tile, and the middle of an odd run
export const legRole = (role) => role !== 'm';
// the walking line: a cool sheen row and a lit bevel under it (2 px), a 1 px dark lip under the bevel (the shadow under the nosing, so
// the line reads over a dark wall), then the slab's face rows, then a dark lip; every 16 a faint joint in the face
export function top(img, W, R, face, o = {}) {
  const sheen = o.sheen ?? R.length - 1.6;
  for (let x = 0; x < W; x++) { P(img, x, 0, R, sheen); P(img, x, 1, R, sheen - 1); P(img, x, 2, DP, o.nose ?? 0.8);
    face.forEach((t, j) => { let v = t; if (x === 0) v -= 0.8; else if (x === W - 1) v += 0.6; if (o.joint !== false && x % 16 === 15 && x < W - 1 && j < face.length - 1) v -= 1.4; P(img, x, 3 + j, R, v); });
    P(img, x, 3 + face.length, o.lipR || DP, o.lip ?? 0.6); }
  return 4 + face.length;
}
// the same 2 px bevel and dark lip for a ledge that paints its own face: rows 0 and 1 in (R, a) and (R2, b), row 2 dark
export function bevel(img, W, R, a, R2, b) { for (let x = 0; x < W; x++) { P(img, x, 0, R, a); P(img, x, 1, R2, b); P(img, x, 2, DP, 0.7); } }
// a 2 x 2 bolt or rivet head, lit upper right
export const bolt = (img, x, y, R = IR, b = 2.6) => gl(img, x, y, 'ab|cd', { a: idx(R, b), b: idx(R, b + 1.2), c: idx(R, b - 1.2), d: idx(R, b) });
// a brass ward-nail, its head domed and lit, a dark ring at its foot (small: never on the walking row)
export const nail = (img, x, y) => gl(img, x, y, '.ab.|cdea|.ff.', { a: idx(AU, 1.6), b: idx(AU, 2.6), c: idx(BZ, 2), d: idx(AU, 2), e: idx(AU, 3), f: idx(BZ, 1.4) });
// the eye plates a chain is made fast in: a plate 4 x 4 with a dark eye, at x 2 and W - 6, just under the walking row
export function eyes(img, W, y = 1, R = IR) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => idx(R, (i === 0 || j === 3) ? 1.4 : (i === 3 || j === 0) ? 4 : 3)); rc(img, x + 1, y + 1, 2, 2, idx(R, 0)); } }
// the small ward runes (3 x 5), cut: the groove lifted violet, the lower lip lit
// staves with hooks and branches, chosen so that none reads as a Latin letter or a figure
export const RUNES = ['..#|.#.|##.|.#.|.##', '#.#|.#.|.#.|##.|..#', '.##|.#.|##.|.#.|.#.', '.#.|##.|.##|##.|.#.', '#.#|.#.|#.#|.#.|.#.', '.#.|#.#|.#.|#.#|.#.', '#..|.#.|.##|.#.|#..', '..#|.#.|#.#|.#.|..#'];
export function rune(img, x, y, k, R, b, o = {}) {
  const rows = RUNES[((k % RUNES.length) + RUNES.length) % RUNES.length].split('|'), g = o.dead ? idx(DP, 1) : idx(GV, o.glow ?? 2.2);
  rows.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === '#') { img.px(x + i, y + j, g); if (!(rows[j + 1] && rows[j + 1][i] === '#')) img.px(x + i, y + j + 1, idx(R, b + 1)); } });
}
// a free-floating rune of the ward (lit, no groove): the bright core and a dim edge, 3 x 5
export function spell(img, x, y, k, b = 2.6) {
  const rows = RUNES[((k % RUNES.length) + RUNES.length) % RUNES.length].split('|');
  rows.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === '#') img.px(x + i, y + j, idx(GV, b + (i === 2 || j === 0 ? 0.8 : 0))); });
}
// a straight member from (x0, y0) to (x1, y1), t thick across x: dark west column, lit east
export function brace(img, x0, y0, x1, y1, t, R, b) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n); for (let k = 0; k < t; k++) P(img, x + k, y, R, b + (k === t - 1 ? 0.8 : k === 0 ? -0.8 : 0)); } }
// a dressed block w x h: lit top and east arris, dark west and foot, an optional fn(i, j) -> tone added
export const block = (img, x, y, w, h, R, b, f) => rc(img, x, y, w, h, (i, j) => idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.7 : 0) - (i === 0 ? 0.8 : 0) - (j === h - 1 ? 1 : 0) + (f ? f(i, j) || 0 : 0)));
// a stepped corbel under a point: courses of widths ws (top first), each h rows, centred on cx; flat below, its two lowest corners
// taken off (blunt, never a point)
export function corbel(img, cx, y, ws, h, R, b, o = {}) {
  ws.forEach((w, k) => { const x0 = Math.round(cx - w / 2), last = k === ws.length - 1;
    for (let j = 0; j < h; j++) { const cut = last && j === h - 1 ? 1 : 0;
      for (let i = cut; i < w - cut; i++) { let t = b + (j === 0 ? 0.9 : 0) - k * 0.25; if (i === w - 1 - cut) t += 0.7; else if (i === cut) t -= 0.9; if (j === h - 1) t -= 1; if (o.tone) t += o.tone(i, j, k) || 0; P(img, x0 + i, y + k * h + j, R, t); } } });
  return y + ws.length * h;
}
// a console in profile, its wall side on `side` (-1 = the wall is west of it), w wide at its head, 3 at its foot, h tall: o.convex
// gives a quarter-round (ovolo), else a quarter-hollow (cavetto); its outer face lit when it faces east
export function console_(img, x, y, w, h, R, b, side = -1, o = {}) {
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, ww = Math.round(3 + (w - 3) * (o.convex ? Math.sqrt(1 - v * v) : 1 - Math.sqrt(1 - (1 - v) ** 2)));
    for (let i = 0; i < ww; i++) { const xx = side < 0 ? x + i : x + w - 1 - i, outer = i === ww - 1, wall = i === 0; let t = b + (j === 0 ? 0.8 : 0);
      if (outer) t += side < 0 ? 0.8 : -0.9; else if (wall) t += side < 0 ? -0.9 : 0.8; if (j === h - 1) t -= 1; if (o.tone) t += o.tone(i, j, ww) || 0; P(img, xx, y + j, R, t); } }
}
