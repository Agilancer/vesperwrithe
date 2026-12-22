// The gate of Castle Velscour (docs/VELSCOUR.md, "The castle gate"): the portcullis at the end of the Vesper Road and the
// ear it listens with, the pack `keepgate`, lazy. The room's own picture (tools/art/castle/road.mjs) holds the gateway:
// its jambs, its head, and the keystone with the eye asleep in it (sleeper() below); all of this is laid over it.
// He walks THROUGH it, so it stands across his way and is seen from the west and a little below: four square bars going
// away from us, the near one on the right, each showing the face it turns to the road (in shade) and the face it turns to
// us (lit), the straps on them drawing together toward the far wall. The eye is at the floor, so every foot stands on one line.
//   grate       the whole of it, painted once and moved up and down in whole px behind the gateway's head. Origin: the
//               middle of its foot, on the floor's line; its points go 5 px into the floor under that.
//   grate_near  the near jamb with the groove its last bar runs in: over him as he goes through. Origin: its foot's middle.
//   slot        the iron mouth in the gateway's head, laid over the grate's top. Origin: the middle of its lower edge.
//   sockets     the shoe in the floor with the four holes. Origin: its middle, on the floor's line. Under the grate.
//   chain_0, chain_1   8 px of the lifting chain, half a link apart: laid one under another. Origin: its middle, its top.
//   weight      what goes down as the grate goes up, by the ring at its head. Origin: the ring's top.
//   eye_shut, eye_ear, eye_ear_up, eye_wide, eye_glad   the keystone's eye, all of one size, whole. Origin: its middle.
//                                  (ear: it looks down the bridge at whoever stands there; ear_up: up at the one who is speaking)
// WHERE EACH IS LAID, in the room's px, back to front, over the masonry and its candles' pools and under everyone:
//   sockets (2328, 288); grate (2328, 288 - up), nothing of it above y 203, up from 0 (shut) to 76 (open: its points hang
//   9 px under the head); chain from the head at y 192 down to the weight at (2362, 204 + up / 2); slot (2328, 208);
//   an eye (2328, 186). Then he goes by, and over him grate_near (2352, 288).
import { Atlas, Img, hash, clamp } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { vee } from '../heraldry.mjs';
import { Town, quad } from '../mason.mjs';
import { TRIMB } from '../phobos/crag.mjs';

const I = E.iron, B = E.bronze, S = E.stone, C = E.carpet, G = E.gold, RUST = [E.bronze[1], E.bronze[2], E.wood[3], E.bronze[3]];
// ---------------------------------------------------------------- the grate
const W = 58, H = 114, F = 104, OX = 29;            // the picture; F the row that lies on the floor's own top row; OX its middle
const TOP = F - 96, TIP = 5;                         // its head, hidden in the slot when it is down; how far its points bite
// the bars, far to near: x of the first px, w, how many of them are the face toward the road, and the steps across (the last px
// of each is the edge that looks at the torch in the passage: its warm steps are given apart). The farther, the darker
const BARS = [{ x: 8, w: 6, f: 3, c: [2, 1, 1, 3, 2], e: [2, 2, 1] }, { x: 18, w: 8, f: 3, c: [1, 1, 2, 4, 3, 2, 2], e: [3, 2, 1] }, { x: 30, w: 8, f: 3, c: [1, 2, 2, 4, 3, 3, 3], e: [4, 3, 1] }, { x: 42, w: 9, f: 4, c: [1, 2, 2, 2, 5, 3, 3, 3], e: [4, 3, 1] }];
const X0 = 6, X1 = 51;                               // the straps' two ends
const STRAPS = [95, 67, 44, 21];                     // each strap's top over the floor, at its near end (the first never leaves the slot)
const RAILS = [80, 56, 33];                          // and the rails of the second rank, behind the bars
const fall = (x, h) => Math.round(((X1 - x) / (X1 - X0)) * h * 0.055);   // how far a line h over the floor has come down by x, going away from us
const far = (x) => (x < 17 ? 1 : 0);
export function grate() {
  const im = new Img(W, H), low = (c, k) => { const i = I.indexOf(c); return i > 0 ? I[Math.max(1, i - k)] : c; };
  // ---- the second rank: square rails that tie the bars together from inside, seen between them
  for (const h of RAILS) for (let x = BARS[0].x + 2; x < BARS[3].x; x++) { const y = F - h + fall(x, h); [3, 2, 1, 0].forEach((k, j) => im.px(x, y + j, I[Math.max(0, k - (j < 2 ? far(x) : 0))])); }
  // ---- the bars
  for (const b of BARS) for (let y = TOP; y < F - 9; y++) for (let k = 0; k < b.w; k++) { const e = b.e[y < F - 40 ? 0 : y < F - 20 ? 1 : 2]; im.px(b.x + k, y, k < b.w - 1 ? I[b.c[k]] : e === 1 ? I[2] : B[e]); }
  // hammered: long flats on the lit face and dints on the other, never a px alone
  BARS.forEach((b, n) => { for (let q = 0; q < 5; q++) { const y0 = TOP + 8 + q * 19 + Math.floor(hash(n, q, 3) * 9), L = 4 + Math.floor(hash(n, q, 4) * 4), x = q % 2 ? b.x + b.f + 1 : b.x + 1; for (let y = y0; y < Math.min(F - 11, y0 + L); y++) for (let k = 0; k < (n > 1 ? 2 : 1); k++) { const i = I.indexOf(im.get(x + k, y)); if (i > 0) im.px(x + k, y, I[q % 2 ? i + 1 : Math.max(1, i - 1)]); } } });
  // ---- the points: a collar, then a long four-sided spike with its ridge toward us
  BARS.forEach((b, n) => { const y0 = F - 9, L = 9 + TIP, cx = b.x + b.w / 2, m = b.x + b.f, dim = n === 0 ? 1 : 0;
    for (let x = b.x; x < b.x + b.w; x++) { im.px(x, y0 - 2, low(im.get(x, y0 - 2), 1)); im.px(x, y0 - 1, I[1]); }
    for (let j = 0; j < L; j++) { const hw = j < 3 ? b.w / 2 + 1 : (b.w / 2) * (1 - (j - 3) / (L - 3)) + 0.45, a = Math.round(cx - hw), z = Math.max(a + 1, Math.round(cx + hw)); for (let x = a; x < z; x++) { let k = j < 3 ? (x === a ? 1 : x < m ? 3 : j === 0 ? 5 : 4) - (j === 2 ? 2 : 0) : x < m ? (x === a ? 1 : 2) : x === m ? (j < 10 ? 5 : 4) : x === z - 1 && z - a > 4 ? 2 : 3; im.px(x, y0 + j, I[clamp(k - dim, j === 2 ? 0 : 1, 5)]); } } });
  // ---- the straps
  STRAPS.forEach((h, s) => { for (let x = X0; x <= X1; x++) { const y = F - h + fall(x, h), end = x > X1 - 2, T = 7, d = far(x);
    for (let j = 0; j < T; j++) im.px(x, y + j, end ? I[j === 0 ? 5 : j < 5 ? 4 : 1] : I[Math.max(1, (j === 0 ? 5 : j === 1 ? 4 : j < 5 ? 3 : j === 5 ? 2 : 1) - d)]);
    if (x === X0) for (let j = 1; j < T; j++) im.px(x, y + j, I[1]);
    im.px(x, y + T, I[0]);                                                                 // its belly, seen from under
    for (const b of BARS) if (x >= b.x && x < b.x + b.w) for (let j = 1; j < 4; j++) im.px(x, y + T + j, low(im.get(x, y + T + j), 1)); }
    // a rivet through each bar, big as a fist
    BARS.forEach((b, n) => { const x = b.x + (n === 0 ? 1 : 2), y = F - h + fall(x + 1, h) + 2, d = n === 0 ? 1 : 0; for (const [a, c, k] of [[0, 0, 4], [1, 0, 5], [2, 0, 5], [0, 1, 4], [1, 1, 5], [2, 1, 4], [0, 2, 1], [1, 2, 2], [2, 2, 2], [-1, 1, 1], [-1, 2, 1], [0, 3, 1], [1, 3, 1]]) im.px(x + a, y + c, I[Math.max(1, k - d)]); }); });
  // ---- rust: down from the straps where the rain stands on them, in runs
  for (const [n, s, dx, w, L] of [[1, 0, 1, 2, 9], [3, 0, 2, 2, 12], [2, 1, 1, 2, 6], [0, 1, 1, 2, 10], [3, 1, 1, 2, 7], [1, 2, 1, 2, 7], [3, 2, 1, 3, 9], [0, 2, 1, 1, 5]]) { const b = BARS[n], x = b.x + dx, y = F - STRAPS[s] + fall(x, STRAPS[s]) + 8; for (let j = 0; j < L; j++) for (let k = 0; k < (j > L * 0.55 ? w - 1 : w) || (k === 0 && j < L); k++) im.px(x + k, y + j, RUST[j < 1 ? 1 : j < L * 0.5 ? 2 : 1]); }
  for (const [s, x, L] of [[1, 24, 5], [2, 37, 6], [0, 14, 4], [2, 14, 5]]) { const y = F - STRAPS[s] + fall(x, STRAPS[s]); for (let k = 0; k < L; k++) { im.px(x + k, y + 5 + fall(x + k, STRAPS[s]) - fall(x, STRAPS[s]), RUST[2]); im.px(x + k, y + 6 + fall(x + k, STRAPS[s]) - fall(x, STRAPS[s]), RUST[1]); } }
  // ---- the boss at its middle: his V, gold on black, in a rim of iron as thick as a wrist, bolted through to the two straps
  { const cx = 28, cy = F - 53, rx = 12.5, ry = 14.5, inn = (x, y, a, b) => ((x + 0.5 - cx) / a) ** 2 + ((y + 0.5 - cy) / b) ** 2 < 1;
    for (let y = cy - 18; y < cy + 20; y++) for (let x = cx - 17; x < cx + 21; x++) { if (inn(x, y, rx, ry)) continue;
      if (inn(x - 1, y, rx, ry) || inn(x - 2, y, rx, ry) || inn(x - 3, y, rx, ry)) { im.px(x, y, inn(x - 1, y, rx, ry) ? I[4] : inn(x - 2, y, rx, ry) ? I[2] : I[1]); }     // its thickness, the side it turns to us
      else if (inn(x + 1, y, rx, ry) || inn(x, y - 1, rx, ry) || inn(x, y + 1, rx, ry) || inn(x - 2, y - 2, rx, ry)) im.px(x, y, I[0]); }
    for (let y = cy - 18; y < cy + 20; y++) for (let x = cx - 17; x < cx + 17; x++) if (inn(x, y, rx, ry)) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, lit = u * 0.6 - v; const r1 = inn(x, y, rx - 1, ry - 1), r2 = inn(x, y, rx - 3, ry - 3), r3 = inn(x, y, rx - 4, ry - 4);
      im.px(x, y, !r1 ? I[lit > 0.35 ? 5 : lit > -0.5 ? 3 : 1] : !r2 ? I[lit > 0.55 ? 5 : lit > -0.1 ? 4 : lit > -0.6 ? 3 : 2] : !r3 ? (lit > 0 ? I[0] : G[1]) : E.iron[0]); }
    vee(im, cx + 0.5, cy - 7, 15, G.slice(1, 6), { b: 3, shadow: I[1], only: (x, y) => inn(x, y, rx - 3.4, ry - 3.4) }); }
  return im;
}
// the shoe in the floor: a bar of iron let into the paving, four holes in it, the wear of two hundred years round each
function sockets() { const im = new Img(52, 9), x0 = -26; for (let x = 0; x < 52; x++) { im.px(x, 0, I[x % 13 === 12 ? 3 : 4]); im.px(x, 1, I[3]); im.px(x, 2, I[2]); im.px(x, 3, I[2]); im.px(x, 4, I[2]); im.px(x, 5, I[1]); im.px(x, 6, I[0]); } for (let y = 0; y < 7; y++) { im.px(0, y, I[1]); im.px(51, y, I[1]); }
  for (const b of BARS) { const a = b.x - OX - x0 - 1, w = b.w + 2; for (let j = 0; j < 5; j++) for (let k = Math.floor(j / 2); k < w - Math.floor(j / 2); k++) im.px(a + k, j, I[0]); for (let j = 0; j < 4; j++) im.px(a + w - Math.floor(j / 2), j, I[j < 1 ? 5 : j < 3 ? 4 : 3]); }
  return im; }
// the mouth: a trough of iron bolted up under the keystone, its lip over the bars
function slot() { const w = 54, im = new Img(w, 10); for (let x = 0; x < w; x++) { const e = x < 2 || x > w - 3; [5, 4, 3, 3, 3, 2, 4, 2, 1, 0].forEach((k, y) => im.px(x, y, I[y < 6 || !e ? k : y < 8 ? 1 : 0])); } for (let y = 1; y < 9; y++) { im.px(0, y, I[1]); im.px(w - 1, y, y < 6 ? I[4] : I[2]); }
  for (const x of [4, 18, 33, 47]) for (const [a, c, k] of [[0, 0, 4], [1, 0, 5], [2, 0, 5], [0, 1, 3], [1, 1, 5], [2, 1, 4], [0, 2, 1], [1, 2, 1], [2, 2, 1], [-1, 1, 1], [-1, 2, 1]]) im.px(x + a, 2 + c, I[k]);
  for (const [x, L] of [[8, 5], [24, 4], [39, 6]]) for (let k = 0; k < L; k++) { im.px(x + k, 5, RUST[1]); if (k < L - 1) im.px(x + k, 4, RUST[2]); }
  return im; }
// the near jamb: dressed stone, the groove's iron along its west side; lit as the room is, by the moon and the passage's torch
const JW = 22, JH = 84;
function near() { const P = { W: JW, H: JH, FLY: JH, back: new Img(JW, JH), lamps: [{ x: 11 + 29, y: 4, z: 26, r: 104, k: 1.2, rake: 1, free: 1, key: 1 }], lights: [], moon: 0.6 }, K = new Town(P, 0, 0, JW, JH), c = 11, f = JH;
  for (let y = 8, k = 0; y < f - 11; k++) { const h = [15, 13, 17, 14, 16][k % 5], y1 = Math.min(f - 11, y + h); K.slab(quad(c - 4, y, 9, y1 - y - 0.4), TRIMB, { z: 4, bev: 1.8, h: 2.6, t: (hash(k, 5, 9) - 0.5) * 0.6 }); y = y1; }
  K.slab(quad(c - 7, f - 11, 15, 11), TRIMB, { z: 8, bev: 2.2, h: 3 }); K.slab(quad(c - 6, f - 15, 13, 4), TRIMB, { z: 6, bev: 1.6 }); K.slab([[c - 9, 0], [c + 9, 0], [c + 5, 9], [c - 5, 9]], TRIMB, { z: 8, bev: 2.2, h: 3 });
  K.put('back', { moon: 0.6 }); const im = P.back; for (let y = 10; y < f - 14; y++) { im.px(c - 5, y, I[0]); im.px(c - 4, y, I[y % 21 < 2 ? 2 : 4]); im.px(c - 3, y, I[2]); } for (let y = 16; y < f - 18; y += 21) { im.px(c - 4, y, I[5]); im.px(c - 3, y, I[4]); im.px(c - 4, y + 1, I[1]); im.px(c - 3, y + 1, I[1]); }
  return im; }
// the chain: links face on and edge on by turns, 8 px to the pair; the second frame is half of that further on
function links(s) { const im = new Img(7, 8); const ROW = [['.', '.', 5, 4, 3, '.', '.'], ['.', 5, 1, 0, 4, 2, '.'], ['.', 4, 0, '.', 3, 1, '.'], ['.', 4, 0, '.', 3, 1, '.'], ['.', 3, 2, 5, 3, 1, '.'], ['.', '.', 1, 5, 2, '.', '.'], ['.', '.', '.', 4, 2, '.', '.'], ['.', '.', 1, 4, 2, '.', '.']];
  for (let y = 0; y < 8; y++) ROW[(y + s) % 8].forEach((k, x) => { if (k !== '.') im.px(x, y, I[k]); }); return im; }
// the weight: a drum of iron cast round its eye bolt, two bands on it
function weight() { const N = 21, im = new Img(15, N); for (const [x, y, k] of [[6, 0, 5], [7, 0, 5], [8, 0, 4], [5, 1, 5], [9, 1, 3], [5, 2, 4], [9, 2, 2], [6, 3, 3], [7, 3, 3], [8, 3, 2]]) im.px(x, y, I[k]);
  for (let y = 4; y < N; y++) for (let x = 0; x < 15; x++) { const band = (y >= 7 && y < 10) || (y >= 16 && y < 19), in_ = band ? 0 : y < 6 || y > 18 ? 2 : 1; if (x < in_ || x >= 15 - in_) continue; const u = (x + 0.5 - 7.5) / (7.5 - in_); let k = u < -0.8 ? 0 : u < -0.4 ? 1 : u < 0.05 ? 2 : u < 0.4 ? 3 : u < 0.72 ? 4 : 2; if (band) k = Math.min(5, k + (y === 7 || y === 16 ? 1 : y === 9 || y === 18 ? -1 : 0)); if (y === 4) k = Math.min(5, k + 2); if (y === 10 || y === 19) k = Math.max(0, k - 2); if (y === N - 1) k = 0; im.px(x, y, I[Math.max(0, k)]); }
  for (const [x, y, L] of [[5, 11, 5], [6, 11, 3], [10, 11, 4]]) for (let j = 0; j < L; j++) im.px(x, y + j, RUST[j < L - 2 ? 2 : 1]); return im; }

// ---------------------------------------------------------------- the eye in the keystone
// It is carved: a ball under two lids of stone, an ear on each side of it, for it is there to LISTEN. EW x EH, all of it
// painted, so one lies over another; the room's own keystone has the same eye with no light in it.
export const EW = 24, EH = 17;
const EAR = {   // the left ear by its temper, [its first row, the rows] (the right one is its mirror, a step brighter): digits stone, a to f his red
  down: [5, ['..4554', '.45544', '454443', '444433', '44432.', '3432..', '332...', '32....']],
  half: [5, ['5.....', '554...', '4e554.', '3ddd45', '.3dd44', '..3c43', '...333']],
  up: [1, ['5.....', '54....', '454...', '4554..', '4e454.', '4ed45.', '3edd45', '3ddd44', '34dd44', '.3cd43', '.34c43', '..3333', '...332']],
};
const MOOD = {
  stone: { ears: ['down', 'down'], lid: 'sleep' }, shut: { ears: ['down', 'down'], lid: 'sleep' },
  ear: { ears: ['up', 'half'], lid: 'half', at: [-2.5, 1] }, ear_up: { ears: ['up', 'half'], lid: 'half', at: [-1.5, -1] },
  wide: { ears: ['up', 'up'], lid: 'wide', at: [0, 0] }, glad: { ears: ['up', 'up'], lid: 'glad' },
};
export function eye(mood) {
  const M = MOOD[mood], im = new Img(EW, EH), cx = 12, cy = 8.5, on = mood !== 'stone', lit = on && M.lid !== 'sleep', Y = E.flame, glow = M.lid === 'wide' ? 2 : 1;
  // the sunk panel it is cut in
  for (let y = 0; y < EH; y++) for (let x = 0; x < EW; x++) im.px(x, y, y === 0 ? S[1] : y === EH - 1 ? S[5] : x === 0 ? S[1] : x === EW - 1 ? S[4] : S[2]);
  if (lit) for (let x = 5; x < EW - 5; x++) im.px(x, EH - 1, C[x > 7 && x < EW - 8 ? glow + 1 : glow]);   // his light on its sill
  // the ball and its lids
  const rx = M.lid === 'wide' ? 6.1 : 6, ry = M.lid === 'wide' ? 7.1 : 5.7, inn = (x, y, a = rx, b = ry) => ((x + 0.5 - cx) / a) ** 2 + ((y + 0.5 - cy) / b) ** 2 < 1, u = (x) => (x + 0.5 - cx) / rx, arc = (x) => Math.sqrt(Math.max(0, 1 - u(x) ** 2));
  const upper = { sleep: (x) => cy + 2.6 - 2.4 * u(x) ** 2, half: () => cy - 1.2, wide: (x) => cy - 5.6 * arc(x), glad: (x) => cy - 2.6 + 4.6 * u(x) ** 2 }[M.lid];
  const lower = { sleep: (x) => upper(x) + 1, half: (x) => cy + 4.4 * arc(x), wide: (x) => cy + 5.6 * arc(x), glad: (x) => cy + 0.2 + 4.6 * u(x) ** 2 }[M.lid];
  for (let y = 1; y < EH - 1; y++) for (let x = 1; x < EW - 1; x++) { if (!inn(x, y)) { if (inn(x, y, rx + 1, ry + 1)) im.px(x, y, lit ? C[glow] : y < cy ? S[1] : S[4]); else if (lit && inn(x, y, rx + 2, ry + 2)) im.px(x, y, C[glow - 1]); continue; }
    const v = (y + 0.5 - cy) / ry, t = u(x) * 0.6 - v, yy = y + 0.5;
    if (yy <= upper(x) || yy >= lower(x)) { const edge = lit && (yy > upper(x) - 1.05 && yy <= upper(x) ? 3 : yy < lower(x) + 1.05 && yy >= lower(x) ? 2 : 0); im.px(x, y, edge ? C[edge] : S[t > 0.75 ? 6 : t > 0.2 ? 5 : t > -0.45 ? 4 : 3]); continue; }   // the lids: stone, and his light along their edges
    if (M.lid === 'sleep') { im.px(x, y, on && Math.abs(u(x)) < 0.7 ? C[Math.abs(u(x)) < 0.36 ? 4 : 3] : S[0]); continue; }                                                  // shut: a thread of it between them
    if (M.lid === 'glad') { im.px(x, y, yy < upper(x) + 1.05 || Math.abs(u(x)) > 0.7 ? C[5] : Y[4]); continue; }
    const [dx, dy] = M.at, px = x + 0.5 - cx - dx, py = y + 0.5 - cy - dy, W = M.lid === 'wide', R = W ? 2.5 : 3.1, d = Math.hypot(px, py), pup = Math.abs(px) < 1 && Math.abs(py) < (W ? 1 : 2.6);
    im.px(x, y, pup ? C[0] : d < R - 0.9 ? Y[4] : d < R ? Y[3] : W ? C[(x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) < -3.4 ? 4 : 5] : C[yy < upper(x) + 1.05 ? 2 : 3]); }
  // the ears, over its rim
  M.ears.forEach((k, s) => EAR[k][1].forEach((row, j) => [...row].forEach((ch, x) => { if (ch === '.') return; const X = s ? EW - 2 - x : 1 + x, y = EAR[k][0] + j; im.px(X, y, ch >= 'a' ? (on ? C[ch.charCodeAt(0) - 97] : S[1]) : S[Math.min(6, +ch + (s && ch > '3' ? 1 : 0))]); })));
  return im;
}
export const sleeper = () => eye('stone');

export function bakePack() {
  const a = new Atlas(256), add = (n, im, ox, oy) => a.add(n, im, { ox, oy }), cut = (n, im, ox, oy) => { const b = im.bounds(); add(n, im.crop(b.x, b.y, b.w, b.h), ox - b.x, oy - b.y); };
  cut('grate', grate(), OX, F); cut('grate_near', near(), 11, JH); add('slot', slot(), 27, 10); add('sockets', sockets(), 26, 0); add('chain_0', links(0), 3, 0); add('chain_1', links(4), 3, 0); add('weight', weight(), 7, 0);
  for (const m of ['shut', 'ear', 'ear_up', 'wide', 'glad']) add('eye_' + m, eye(m), EW / 2, 8);
  return [{ name: 'keepgate', atlas: a, meta: {} }];
}
