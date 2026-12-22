// The fire that wears the Gatewarden (tools/art/bosses/hall.mjs), out of the suit: the soul of it, its wisps, the comet it
// flings itself as, the burst round the lip of the standing bell, the wave a knock on the shield sends along the carpet, and
// the sound off a struck bell. Small frames, drawn in both of his atlases.
import { clamp } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1 } from '../palette.mjs';
import { despeckle } from './_forge.mjs';

const SO = B1.soul, BZ = E.bronze;
// one tongue of soulfire standing on (x, y): h tall, w wide at its foot, leaning `lean` (its tip that far over), hard
// bands from a white-hot root to a cold tip, never single pixels
function tongue(L, x, y, h, w, lean = 0, fl = 0) {
  for (let j = 0; j < h; j++) { const u = j / h, ww = Math.max(1, Math.round(w * (1 - u * 0.7))), cx = x + lean * u * u + Math.sin((j + fl * 2.3) * 0.9) * 0.5 * u, x0 = Math.round(cx - ww / 2);
    const c = u < 0.3 ? SO[5] : u < 0.62 ? SO[4] : u < 0.86 ? SO[3] : SO[2]; L.rect(x0, Math.round(y) - j, ww, 1, c); if (ww > 2 && u < 0.62) L.px(x0, Math.round(y) - j, u < 0.3 ? SO[4] : SO[3]); }
}
// the soulfire by itself, out of the suit: a fire with no hearth. Three tongues of unequal height licking up and back
// off a round root, the tallest leaning, white-hot low in the root, a dark teal skin; shed motes over it. k: the flicker
const MOTES = [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [1, 2]]];
function mote(L, x, y, i, c0, c1) { MOTES[i % MOTES.length].forEach(([dx, dy], j) => L.px(x + dx, y + dy, j ? c0 : c1)); }
export function soul(k) {
  const W = 64, F = new Frame(W, 76, 30, 68), oy = F.oy, H = 40 + [0, 2, -1, 1][k], mask = new Uint8Array(W * 76);
  const set = (x, y) => { if (x >= 0 && x < W && y >= 0 && y < 76) mask[y * W + x] = 1; }, on = (x, y) => x >= 0 && x < W && y >= 0 && y < 76 && mask[y * W + x];
  // the root
  for (let y = -10; y <= 8; y++) for (let x = -12; x <= 12; x++) if ((x / 12) ** 2 + (y / 9.4) ** 2 <= 1) set(30 + x, oy - 9 + y);
  // the tongues: [foot x, height, half-width at the foot, lean of the tip, phase]
  for (const [cx0, h, w0, lean, ph] of [[31, H, 9.6, -7, 0], [22, H * 0.6, 6.4, -9, 2.4], [39, H * 0.44, 5.4, 2, 4.4], [27, H * 0.8, 4.2, -12, 1.2]])
    for (let j = 0; j < h; j++) { const u = j / h, hw = w0 * Math.pow(1 - u, 0.9), cx = cx0 + lean * u * u + Math.sin(j * 0.33 + k * 1.6 + ph) * 2.2 * u;
      for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) set(x, oy - 8 - j); }
  // how deep each pixel lies inside it (a chamfer distance to the edge), so the heat follows the flame's own shape
  const D = new Float32Array(W * 76).fill(0);
  for (let i = 0; i < W * 76; i++) D[i] = mask[i] ? 99 : 0;
  for (let pass = 0; pass < 2; pass++) for (let n = 0; n < W * 76; n++) { const i = pass ? W * 76 - 1 - n : n, x = i % W, y = (i / W) | 0; if (!mask[i]) continue;
    const sgn = pass ? 1 : -1; for (const [dx, dy, c] of [[sgn, 0, 1], [0, sgn, 1], [sgn, sgn, 1.4], [-sgn, sgn, 1.4]]) { const u = x + dx, v = y + dy, q = u < 0 || u >= W || v < 0 || v >= 76 ? 0 : D[v * W + u]; D[i] = Math.min(D[i], q + c); } }
  F.part((L) => {
    for (let y = 0; y < 76; y++) for (let x = 0; x < W; x++) { if (!on(x, y)) continue;
      const dd = D[y * W + x], d = dd < 1.5 ? 0 : 1;
      const up = clamp((oy - 6 - y) / H), heat = (1 - up) * 0.4 + Math.min(dd - 1, 8) / 8 * 0.58 - (x > 33 ? 0.06 : 0);   // the heart low and round, a little behind the middle
      L.px(x, y, d === 0 ? SO[1] : heat > 0.86 ? SO[5] : heat > 0.66 ? SO[4] : heat > 0.42 ? SO[3] : SO[2]); }
    // what it sheds: motes of three to five pixels, rising off it
    [[14 + (k & 1) * 2, oy - H - 6 - k * 2, 0], [41 - k, oy - H * 0.55 - 4 - (k >> 1) * 3, 2], [22 + k * 2, oy - H - 14 + k, 1]].forEach(([x, y, i]) => mote(L, x, Math.round(y), i + k, SO[3], SO[4]));
  });
  despeckle(F.img); F.finish({ selout: false, color: SO[0] }); return F;
}
// a wisp of it, drawn back toward the sight it came out of (the game strings three between the fire and the helm)
export function wisp(k) { const F = new Frame(10, 10, 4, 4); F.part((L) => mote(L, 3, 3, k + 1, SO[2 + (k & 1)], SO[4])); F.finish({ selout: false, color: SO[1] }); return F; }
// the fire flung at him: a comet, its head forward (x+), breaking up behind into hard pieces (never dithered)
export function dart(k) {
  const F = new Frame(60, 28, 44, 14);
  F.part((L) => { for (let i = 0; i < 52; i++) { const t = i / 52, r = t > 0.8 ? 8.4 * Math.sqrt(1 - ((t - 0.8) / 0.2) ** 2) + 0.6 : 8.4 * Math.pow(t / 0.8, 0.7), cy = 14 + Math.sin((i + k * 5) * 0.4) * (1 - t) * 2.6, x = 4 + i;
      for (let y = Math.round(cy - r); y < Math.round(cy + Math.max(r, 1)); y++) { const u = Math.abs((y + 0.5 - cy) / (r || 1)), v = u * 0.8 + (1 - t) * 0.9; if (t < 0.4 && ((x + k * 3) >> 2) % 3 === 0) continue; L.px(x, y, v < 0.42 ? SO[5] : v < 0.78 ? SO[4] : v < 1.1 ? SO[3] : SO[2]); } }
  });
  F.finish({ selout: false, color: SO[1] }); return F;
}
// the fire bursting out from under the lip of the standing bell (the toll, phase two): k 0 it erupts close round the
// lip, 1 it stands at its tallest, 2 it falls back in broken tongues further out
export function burst(k) {
  const F = new Frame(104, 40, 52, 37);
  F.part((L) => {
    // clumps of two or three tongues, each on its own short foot of fire, carpet showing between them: the tallest at
    // the lip, falling away outward in three heights, every one leaning out from the bell; not the same on both sides
    const C = [
      { 1: [[[13, 16, 5], [17, 11, 4]], [[24, 7, 4]]], [-1]: [[[13, 14, 5]], [[19, 10, 4], [22, 7, 3]]] },
      { 1: [[[13, 25, 6], [17.5, 19, 5], [21, 13, 4]], [[28, 11, 4], [31, 8, 3]], [[37, 5, 3]]], [-1]: [[[13, 22, 6], [17, 15, 5]], [[24, 12, 4], [27.5, 8, 4], [30, 5, 3]], [[36, 4, 3]]] },
      { 1: [[[15, 10, 4]], [[24, 9, 4], [27, 6, 3]], [[34, 5, 3], [37, 3, 3]]], [-1]: [[[14, 8, 4], [17, 6, 3]], [[26, 7, 4]], [[35, 4, 3]]] }][k];
    for (const sd of [-1, 1]) C[sd].forEach((clump, c) => {
      const x0 = clump[0][0] - clump[0][2] / 2, x1 = clump[clump.length - 1][0] + clump[clump.length - 1][2] / 2, ft = c === 0 && k < 2 ? 2 : 1;
      for (let x = Math.round(x0); x <= Math.round(x1); x++) for (let j = 0; j < ft; j++) L.px(F.ox + sd * x, F.oy - j, j ? SO[4] : SO[5]);   // its foot
      clump.forEach(([dx, h, w], i) => tongue(L, F.ox + sd * dx, F.oy - ft + 1, h, w, sd * (1.6 + k * 1.2 + (dx - 12) * 0.12), i + c * 2 + k * 3)); });
  });
  despeckle(F.img, { keep: () => true }); F.finish({ selout: false, color: SO[1] }); return F;
}
// the sound off a struck bell: a few strokes thrown off its lip, low along the carpet either side of it, never a
// stack: at most two a side, the outer one broken in two, the mouth's side (x+) longer than the crown's. Each stroke is
// an arc about the lip, thickest in its middle and tapering to a point; the inner bright bronze, the outer a step down
// (k 0 close and hot, 2 wide and fading). The origin is the carpet under the bell's middle
function arc(L, cx, cy, r, a0, a1, th, R, ci) {   // degrees: 0 along the carpet forward, -90 straight up, 180 back
  const n = Math.max(2, Math.round(Math.abs(a1 - a0) * 2));
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, u = Math.abs(2 * i / n - 1), w = Math.max(1, Math.round(th * Math.sqrt(1 - u * u))), t = a * Math.PI / 180;
    for (let d = 0; d < w; d++) { const rr = r + d - (w >> 1), x = Math.round(cx + Math.cos(t) * rr), y = Math.min(cy, Math.round(cy + Math.sin(t) * rr * 0.62));
      L.px(x, y, d === 0 && w > 1 ? R[Math.min(R.length - 1, ci + 1)] : R[ci]); } }
}
export function rings(k, hum) {
  const F = new Frame(140, 44, 70, 41), cx = 70, cy = 41;
  F.part((L) => {
    // [radius, from, to, thickness, ramp step, broken] per stroke; forward (the mouth) first, then back (the crown)
    const S = hum ? [
      [[[19, -52, -4, 3, 4]], [[25, -30, -2, 2, 3, 1]], [[15, -132, -168, 2, 3]]],
      [[[20, -56, -4, 3, 4], [28, -38, -2, 2, 3, 1]], [[16, -126, -172, 2, 3]]],
      [[[22, -48, -6, 3, 4], [31, -34, -2, 2, 2, 1]], [[17, -136, -170, 2, 3], [23, -150, -176, 2, 2, 1]]],
    ][k] : [
      [[[18, -60, -4, 4, 5], [26, -40, -2, 3, 4, 1]], [[15, -124, -170, 3, 4]]],
      [[[26, -56, -4, 4, 5], [37, -40, -2, 3, 4, 1]], [[21, -128, -172, 3, 4], [29, -146, -176, 2, 3, 1]]],
      [[[36, -50, -4, 3, 4], [50, -34, -2, 2, 3, 1]], [[29, -134, -174, 3, 3], [40, -152, -178, 2, 2, 1]]],
    ][k];
    for (const side of S) for (const [r, a0, a1, th, ci, broken] of side) {
      if (!broken) { arc(L, cx, cy, r, a0, a1, th, BZ, ci); continue; }
      const m = (a0 + a1) / 2, g = Math.sign(a1 - a0) * 4;   // in two, with a gap of carpet between
      arc(L, cx, cy, r, a0, m - g, th, BZ, ci); arc(L, cx, cy, r, m + g * 0.6, a1, Math.max(1, th - 1), BZ, ci);
    }
  });
  despeckle(F.img); F.finish({ selout: false, color: BZ[0] }); return F;
}// a knock on the shield runs along the carpet as a crest of cold fire, its tallest tongue ahead (x+): jump it
export function wave(k) {
  const F = new Frame(52, 34, 26, 31);
  F.part((L) => { for (let x = 8; x < 44; x++) for (let j = 0; j < (x > 14 ? 3 : 2); j++) L.px(x, F.oy - j, j > 1 ? SO[3] : SO[j ? 4 : 5]); [[38, 23, 8, 7], [31, 17, 7, 5], [24, 12, 6, 5], [17, 8, 5, 3], [11, 4, 4, 2]].forEach(([x, h, w, l], i) => tongue(L, x, F.oy - 1, h + [0, 2, -1][(i + k) % 3], w, l, i + k)); });
  despeckle(F.img, { keep: () => true }); F.finish({ selout: false, color: SO[1] }); return F;
}
