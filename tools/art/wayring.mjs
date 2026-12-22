// The Wayring, where he is carried from one end of the land to the other (src/shrines.js draws and wakes it; baked by
// tools/art/packs/wayring.mjs, one lazy pack a land and `wayfx`, what is common).
// It is the platform he stands on and NOTHING ELSE: no arch, ring, hoop, veil or light standing behind him (the owner's).
//   A round table of stone lies sunk in a stone seat. Round its rim, between two fillets of metal, runs a band of iron with
//   signs cut in it, and the band turns. When he steps up the table wakes: it lifts clear of the seat on its own cold
//   light, its whole rim is seen, and the teeth of ice under it.
//   seat_<l>    the seat and its two steps, its light 0 to 3 (origin: the middle of its foot). Drawn OVER the table.
//   table_<l>   the table (origin: the middle of its tread's top row, so it is set down at WAY.TREAD over the floor)
//   clasp_<l>   what is drawn after the signs: the great stone at the front in its setting, the talons at the ends
//   wayfx:  sign_<n>_<w>_<l>   the band's twelve signs, 5, 3 and 1 px wide as they come round the drum, in four lights
//           rune_<n>_<l>       the same with their own light about them, that rise off the table in the air
//           chip_<n>           chips of its stone
// Preview: node tools/art/wayring.mjs <out.png>
import { Town, M, Img, E, ST, hash, lerp } from './town_light.mjs';
import { rect as quad } from './woods_works.mjs';
import { INK } from './palette.mjs';
const { sin, cos, abs, max, min, round, sqrt, PI } = Math;
const IC = E.ice, IR = E.iron;

// the measures the game reads too (src/shrines.js): TREAD the table's top over the floor asleep, RISE how far it lifts, STEP
// and STEP2 the seat's two steps; TABLE, SEAT, SEAT2 how far either way they reach; BAND the band's middle under the tread, RB its radius
export const WAY = { TREAD: 16, RISE: 12, STEP: 3, STEP2: 7, TABLE: 49, SEAT: 61, SEAT2: 55, BAND: 8, RB: 43 };
const { TREAD, RISE, STEP, STEP2, TABLE, SEAT, SEAT2 } = WAY;

// ---------------------------------------------------------------- the signs: straight cuts, as a chisel makes them
const RUNES = [
  ['..x..', '.xxx.', 'x.x.x', '..x..', '..x..', '.x.x.', 'x...x'], ['x...x', 'x...x', 'xx..x', 'x.x.x', 'x..xx', 'x...x', 'x....'], ['..x..', '.x.x.', 'x...x', '.x.x.', '..x..', '..x..', '.xxx.'],
  ['x....', 'x.x..', 'xx.x.', 'x...x', 'xx.x.', 'x.x..', 'x....'], ['x...x', '.x.x.', '..x..', '..x..', '..x..', '.x.x.', 'x...x'], ['xxxxx', '..x..', '..x..', '.xxx.', 'x.x.x', '..x..', '..x..'],
  ['..x..', '..xx.', '..x.x', '..x..', 'x.x..', '.xx..', '..x..'], ['x...x', 'xx.xx', 'x.x.x', '.xxx.', 'x.x.x', 'x...x', 'x...x'], ['..x..', '.x...', 'x....', '.xxx.', '....x', '...x.', '..x..'],
  ['.xxx.', 'x...x', '..x..', '.xxx.', '..x..', 'x...x', '.xxx.'], ['x.x.x', 'x.x.x', '.xxx.', '..x..', '..x..', '..x..', '..x..'], ['..x..', '..x..', 'x.x.x', '.xxx.', '..x..', '.x.x.', '.x.x.'],
];
const LIGHT = [[IR[1], IR[1]], [IC[2], IC[3]], [IC[4], IC[5]], [IC[5], IC[6]]];
const glyph = (G, cols, l, halo) => { const o = halo ? 1 : 0, w = cols.length, h = G.length, I = new Img(w + 2 * o, h + 2 * o), on = (i, j) => G[j] && cols[i] !== undefined && G[j][cols[i]] === 'x';
  if (halo) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) I.px(i + 1 + a, j + 1 + b, IC[l > 2 ? 2 : 1]);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on(i, j)) I.px(i + o, j + o, LIGHT[l][j < h / 2 ? 1 : 0]); return I; };

// ---------------------------------------------------------------- the stuffs of each land
const cut = { ...M.dressed, b: 3.5, amp: 3.1, rim: ST[7] };                                                                   // the castle's and the city's: dressed night stone, moonlit
const green = (cutAt, low) => [{ R: M.mossy.over[0].R, b: 2.1, cut: cutAt, up: 0.72, sc: 9, low }];
const old = { ...M.mossy, b: 3.4, amp: 2.9, rim: ST[7], over: green(1.12, 0.1) };                                              // the town's: the same stone two ages older, green where the rain lies
const LANDS = {
  castle: { top: cut, foot: { ...M.dressed, b: 2.9, amp: 2.5 }, metal: { ...M.bronze, b: 2.8, amp: 3.6 }, worn: 0.25 },
  town: { top: old, foot: { ...M.mossy, b: 3, amp: 2.5 }, metal: { ...M.iron, b: 2.8, amp: 3.2 }, worn: 0.7 },
  woods: { top: { ...old, over: green(1.02, 0.14) }, foot: { ...M.mossy, b: 2.9, amp: 2.6, over: green(1.08, 0.12) }, metal: { ...M.iron, b: 2.5, amp: 3 }, worn: 1 },
};
const stage = (w, h, lamps = []) => ({ W: w, H: h, FLY: h, back: new Img(w, h), lamps, moon: 1 });
// the dark line round what stands in the open, one px outside it
function line(I, c = INK) { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (!(I.get(x, y) >>> 24) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < I.w && Y < I.h && I.get(X, Y) >>> 24; })) O.px(x, y, c); return O; }
// a ring of n stones seen from the side: they are narrow toward its ends, where it turns away, and full to the front
const round_ = (K, cx, hw, y, h, n, m, { z, sd, bev = 1.1, hh = 1.8, t = 0, worn = 0, ends = 0 }) => { const e = []; for (let i = 0; i <= n; i++) e.push(cx - hw * cos((i / n) * PI));
  for (let i = 0; i < n; i++) { const w = e[i + 1] - e[i], u = (i + 0.5) / n, tone = (hash(i, sd, 7) - 0.5) * 0.9 + (u - 0.42) * 1.5 + t, chip = hash(i, sd, 8) < worn ? 1 + hash(i, sd, 9) * 1.6 : 0, l = hash(i, sd, 10) < 0.5, a = e[i], b = a + w;
    const P = [[a + (i === 0 ? ends : l ? chip : 0), y], [b - (i === n - 1 ? ends : l ? 0 : chip), y], [b, y + (i === n - 1 ? ends : l ? 0 : chip)], [b, y + h], [a, y + h], [a, y + (i === 0 ? ends : l ? chip : 0)]];
    K.slab(P, m, { z: z + sin(u * PI) * 2, bev, h: hh, t: tone, seed: sd * 40 + i }); } };

// ---------------------------------------------------------------- the seat
const W = 132, SH = 11;
export function seat(land, l) {
  const L = LANDS[land], cx = W / 2, y0 = SH, P = stage(W, SH, l ? [{ x: cx, y: y0 - 9, z: 16, r: 40 + l * 7, k: 0.25 + l * 0.3, key: 3 }] : []), K = new Town(P, 0, 0, W, SH);
  round_(K, cx, SEAT, y0 - STEP, STEP, 12, L.foot, { z: 3, sd: 3, bev: 0.9, hh: 1.5, t: -0.35, worn: L.worn, ends: 1 });
  round_(K, cx, SEAT2, y0 - STEP2, STEP2 - STEP, 9, L.foot, { z: 9, sd: 1, bev: 1.2, hh: 2, t: 0.2, worn: L.worn, ends: 1 });
  K.after.push((I) => { if (l) for (let x = cx - 44; x < cx + 44; x++) { const e = abs(x + 0.5 - cx), c = min(6, l + 2 - (e > 37 ? 2 : e > 25 ? 1 : 0)); if (I.a(x, y0 - STEP2)) I.px(x, y0 - STEP2, IC[max(1, c)]); if (l > 1 && e < 30) I.px(x, y0 - STEP2 + 1, IC[max(1, c - 2)]); } });   // (the lip the light spills over)
  K.put(); return line(P.back); }

// ---------------------------------------------------------------- the table
const TH = 38, T0 = 12, G0 = T0 + 5, G1 = G0 + 7;                                                                             // the picture's height; the tread's top row in it; the groove
export function table(land, l) {
  const L = LANDS[land], MR = L.metal.R, cx = W / 2, P = stage(W, TH, l ? [{ x: cx, y: T0 + 18, z: 12, r: 46, k: 0.3 + l * 0.25, key: 3 }] : []), K = new Town(P, 0, 0, W, TH), hb = TABLE - 5;
  // the tread: a thick round of seven stones, its nose rolled out over the band; under the band a lip, and the drum drawn in beneath it
  round_(K, cx, TABLE, T0, 4, 7, L.top, { z: 14, sd: 5, bev: 1.5, hh: 2.4, t: 0.35, worn: L.worn * 0.6, ends: 1 });
  round_(K, cx, TABLE - 9, G1 + 3, 2, 7, L.foot, { z: 5, sd: 8, bev: 0.9, hh: 1.3, t: -0.9 });
  round_(K, cx, TABLE - 3, G1 + 1, 2, 9, L.top, { z: 10, sd: 6, bev: 0.9, hh: 1.6, t: -0.2 });
  K.after.push((I) => {
    // the groove, and the band in it: iron bent round a drum, so the light crosses it once, high on the right
    for (let x = cx - hb; x < cx + hb; x++) { const u = (x + 0.5 - cx) / hb, n = 0.62 * u + 0.7 * sqrt(max(0, 1 - u * u)), t = n > 0.88 ? 3 : n > 0.5 ? 2 : n > 0 ? 1 : 0; for (let y = G0; y < G1; y++) I.px(x, y, IR[max(0, t - (y === G0 ? 1 : 0))]);
      // the two fillets that keep it, lit where they come round to the moon
      const m = (d) => MR[max(1, min(MR.length - 1, round(2.4 + n * 3.2) + d))]; I.px(x, G0 - 1, m(0)); I.px(x, G1, m(-1)); }
    // a line of ice let into the tread, broken at its joints
    for (let x = cx - 38; x < cx + 38; x++) { const e = abs(x + 0.5 - cx); if (e > 12 && e < 14) continue; I.px(x, T0, IC[[e > 27 ? 2 : 3, e > 29 ? 3 : 4, e > 31 ? 4 : 5, e > 33 ? 5 : 6][l]]); if (l > 1 && e < 34) I.px(x, T0 + 1, IC[l > 2 ? 4 : 3]); }
    // beneath, nine teeth of ice, the longest in the middle
    for (let k = -4; k <= 4; k++) { const x = cx + round(k * 8.4), h = 8 - abs(k); for (let j = 0; j < h; j++) { const w = j < h * 0.35 ? 2 : j < h * 0.7 ? 1 : 0; for (let i = -w; i <= w; i++) I.px(x + i, G1 + 5 + j, IC[max(1, min(6, (l > 1 ? 3 : 2) + (i > 0 ? 1 : i < 0 ? -1 : 0) + (l > 1 && i === 0 ? 1 : 0) + (l > 2 ? 1 : 0)))]); } } });
  K.put(); return line(P.back); }
export function clasp(land, l) {
  const L = LANDS[land], cx = W / 2, P = stage(W, TH, l ? [{ x: cx, y: G0 + 3, z: 14, r: 22, k: 0.25 + l * 0.2, key: 3 }] : []), K = new Town(P, 0, 0, W, TH);
  // a talon at either end: it comes up from under the table and hooks in over its edge, its root bound by a collar
  for (const s of [-1, 1]) { const f = (t) => [cx + s * (40.5 + sin(t * PI * 0.86) * 10.5), T0 + 14.5 - t * 25], n = 11;
    for (let i = 0; i < n; i++) { const [a, b] = f(i / n), [c, d] = f((i + 1) / n); K.timber(a, b, c, d - 0.3, lerp(9, 1.5, (i / n) ** 1.25), L.metal, { z: 17, wob: 0, rough: 0, t: s * 0.3 + (i / n) * 0.5 }); }
    K.slab([[cx + s * 42, T0 + 6], [cx + s * 54, T0 + 4.4], [cx + s * 54, T0 + 7], [cx + s * 42, T0 + 9]], L.metal, { z: 22, bev: 1.1, h: 1.8, t: s * 0.25 + 0.3 });
    K.slab([[cx + s * 38, T0 + 11.5], [cx + s * 48, T0 + 9.6], [cx + s * 47, T0 + 11.6], [cx + s * 38, T0 + 14]], L.metal, { z: 22, bev: 1, h: 1.7, t: s * 0.25 + 0.2 }); K.carve([[cx + s * 39, T0 + 14], [cx + s * 47, T0 + 12], [cx + s * 46, T0 + 18], [cx + s * 40, T0 + 18]], -0.7, { t: -0.8 }); }
  // the great stone at the front: a long lozenge in a stepped setting, a leaf of metal either side
  for (const s of [-1, 1]) K.slab([[cx + s * 6, G0 - 1], [cx + s * 11, G0 + 1], [cx + s * 16.5, G0 + 3.5], [cx + s * 11, G0 + 6], [cx + s * 6, G0 + 8]], L.metal, { z: 16, bev: 1.8, h: 2.4, t: s * 0.25 });
  K.slab([[cx - 10, G0 + 3.5], [cx - 5, G0 - 2.6], [cx + 5, G0 - 2.6], [cx + 10, G0 + 3.5], [cx + 5, G0 + 10.5], [cx - 5, G0 + 10.5]], L.metal, { z: 19, bev: 1.9, h: 3, t: 0.2 });
  K.after.push((I) => { const b = [2, 3, 4, 5][l], R = [2, 4, 6, 6, 6, 6, 4, 2]; for (let j = 0; j < 8; j++) for (let x = -R[j]; x < R[j]; x++) { const i = x + 0.5, y = j - 3.5, d = i * 0.6 - y, core = abs(i) * 0.62 + abs(y) < 2.2; I.px(cx + x, G0 + j, IC[max(1, min(6, b + (d > 3 ? 1 : d < -2.4 ? -1 : 0) + (core && l > 1 ? 1 : 0)))]); }
    for (const [x, y] of [[1, 1], [2, 1], [2, 2]]) I.px(cx + x, G0 + y, IC[6]); });
  K.put(); return line(P.back); }
// chips of its stone, that lift off the seat and ride round it while it wakes
const CHIPS = [['.xx.', 'xxxx', '.xx.'], ['.x.', 'xxx', 'xx.'], ['xx', 'xx', '.x'], ['.xx', 'xxx', 'xx.', '.x.']];
export function chip(n) { const G = CHIPS[n], I = new Img(G[0].length, G.length); G.forEach((r, j) => [...r].forEach((c, i) => { if (c === 'x') I.px(i, j, ST[i - j > 0 ? 6 : j - i > 0 ? 2 : 4]); })); return line2(I); }
const line2 = (I) => { const O = new Img(I.w + 2, I.h + 2); O.blit(I, 1, 1); return line(O); };

export function wayFrames(land) {
  const out = []; for (let l = 0; l < 4; l++) out.push({ name: 'seat_' + l, img: seat(land, l), ox: W / 2, oy: SH }, { name: 'table_' + l, img: table(land, l), ox: W / 2, oy: T0 }, { name: 'clasp_' + l, img: clasp(land, l), ox: W / 2, oy: T0 });
  return out.map((f) => { const b = f.img.bounds(); return { name: f.name, img: f.img.crop(b.x, b.y, b.w, b.h), ox: f.ox - b.x, oy: f.oy - b.y }; }); }
export function fxFrames() {
  const out = []; for (let n = 0; n < 12; n++) { for (let l = 0; l < 4; l++) for (const [w, cols] of [[5, [0, 1, 2, 3, 4]], [3, [0, 2, 4]], [1, [2]]]) out.push({ name: `sign_${n}_${w}_${l}`, img: glyph(RUNES[n], cols, l, false), ox: w >> 1, oy: 3 });
    for (let l = 1; l < 4; l++) out.push({ name: `rune_${n}_${l}`, img: glyph(RUNES[n], [0, 1, 2, 3, 4], l, l > 1), ox: l > 1 ? 3 : 2, oy: l > 1 ? 4 : 3 }); }
  for (let n = 0; n < CHIPS.length; n++) out.push({ name: 'chip_' + n, img: chip(n), ox: 3, oy: 2 });
  return out; }
// where the band's signs stand at a turn `a` (radians): [x from the middle, which, how wide], front ones only (src/shrines.js has the same)
export function bandAt(a, n = 16) { const out = []; for (let k = 0; k < n; k++) { const th = a + (k / n) * 2 * PI, c = cos(th); if (c > 0.14) out.push([round(sin(th) * WAY.RB), k % 12, c > 0.7 ? 5 : c > 0.36 ? 3 : 1]); } return out; }

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const fs = await import('node:fs'), fx = fxFrames(), F = (l, n) => l.find((q) => q.name === n), CW = 140, CH = 104, sheet = new Img(CW * 3, CH * 3 + 30); sheet.rect(0, 0, sheet.w, sheet.h, E.stone[2]);
  const A = JSON.parse(fs.readFileSync(new URL('../../assets/art.json', import.meta.url))).atlases.hero, f = A.frames.idle_0, H = (await import('./arealib/png.mjs')).readPng(new URL('../../assets/' + A.src, import.meta.url).pathname).crop(f.x, f.y, f.w, f.h);
  const put = (q, x, y) => sheet.blit(q.img, round(x - q.ox), round(y - q.oy));
  Object.keys(LANDS).forEach((land, i) => { const L = wayFrames(land); [0, 2, 3].forEach((l, j) => { const x = CW * i + CW / 2, y = CH * (j + 1) - 10, up = [0, 0, RISE, RISE + 2][l], top = y - TREAD - up; sheet.rect(CW * i, y, CW, 10, E.stone[1]); sheet.rect(CW * i, y, CW, 1, E.stone[4]);
    for (let yy = top + 14; up && yy < y - 4; yy++) { const h = 40 - abs(yy - y + 8) * 2; sheet.rect(x - h, yy, h * 2, 1, IC[1]); sheet.rect(x - h + 9, yy, h * 2 - 18, 1, IC[2]); }
    put(F(L, 'table_' + l), x, top); for (const [dx, n, w] of bandAt(0.2 + j)) put(F(fx, `sign_${n}_${w}_${l}`), x + dx, top + WAY.BAND); put(F(L, 'clasp_' + l), x, top); put(F(L, 'seat_' + l), x, y); if (l === 2) sheet.blit(H, x - f.ox, top - f.oy); }); });
  fx.filter((q) => q.name.startsWith('rune') || q.name.startsWith('chip')).forEach((q, i) => put(q, 6 + (i % 40) * 10, CH * 3 + 10 + Math.floor(i / 40) * 12));
  sheet.save(process.argv[2] || 'wayring.png', 4); console.log('wayring', sheet.w, sheet.h);
}
