// Live fire, worked out pixel by pixel for every picture of it. First a jet of it, hosed out by a lord: one body of flame, whatever way it is swung, worked out again for every picture from the gouts that make it (they are
// what strikes: this only draws them). No bitmap is turned or scaled: each pixel of a small sheet is asked how deep in the stream it lies, the edge of the
// stream is torn by a grain that runs back along it and climbs, as flame does, and the answer is one of six hard tones off the master ramps (OUTLINE, ENV.flame).
// gouts: [{ x, y, t, n }], n counting up in the order they were let go; reach: how many ticks one lives. One sheet, kept; 1 ms at most.
const W = 288, H = 368, depth = new Float32Array(W * H), old = new Float32Array(W * H);
const TONES = [0x140d1f, 0x7a1608, 0xc83a0c, 0xf47a18, 0xffc23c, 0xfff3a8].map((c) => (0xff000000 | (c & 255) << 16 | (c & 0xff00) | c >>> 16) >>> 0);
const { sin, abs, min, max, floor, ceil, round, hypot, sqrt } = Math, frac = (v) => v - floor(v), hash = (i, j) => frac(sin(i * 127.1 + j * 311.7) * 43758.5453);
const grain = (x, y) => { const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), p = hash(i, j), q = hash(i + 1, j), r = hash(i, j + 1), s = hash(i + 1, j + 1); return p + (q - p) * a + (r - p) * b + (p - q - r + s) * a * b; };
const wide = (t, reach) => { const u = t / reach; return u < 0.5 ? 3.6 + 10 * sqrt(u * 2) : 13.6 - 3.6 * (u - 0.5) * 2; };
// one round of the fire laid into the depths: at (X, Y) on the sheet, R across, age 0 .. 1 (how far it has cooled), drawn up to a point `up` times its breadth, and leaning `ln` px a px as it climbs
let bx = W, by = H, ex = 0, ey = 0;
function blob(X, Y, R, age, up, ln = 0, thin = 0) {
  const top = R * up * 1.26, sd = R * 1.35, X0 = max(1, ceil(X - sd + min(0, ln * top))), X1 = min(W - 2, floor(X + sd + max(0, ln * top))), Y0 = max(1, ceil(Y - top)), Y1 = min(H - 2, floor(Y + R * 1.2)); if (X1 < X0 || Y1 < Y0) return; bx = min(bx, X0); ex = max(ex, X1); by = min(by, Y0); ey = max(ey, Y1);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const dy = y - Y, dx = x - X + (dy < 0 ? ln * dy : 0), k = y * W + x, e = dy < 0 ? dy / up : dy, r = sqrt(dx * dx + e * e) / R; if (r > 1.35) continue; const g = 1.16 - r - age * 0.22 - thin; if (g > depth[k]) { depth[k] = g; old[k] = age; } }
}
// the depths made into flame: torn, toned, edged in dark, no lone pixels. Says what of the sheet is drawn: [x, y, w, h], or null
function flame(px, x0, y0, tk) {
  if (bx > ex) return null; px.fill(0);
  for (let y = by; y <= ey; y++) for (let x = bx; x <= ex; x++) { const k = y * W + x, d = depth[k]; if (d <= 0) continue;
    const wx = x + x0, wy = y + y0, n = grain(wx * 0.2, wy * 0.1 + tk * 0.3) * 0.62 + grain(wx * 0.38 + 7, wy * 0.2 + tk * 0.52) * 0.38, z = d - (1 - n) * (0.5 + old[k] * 0.5); if (z <= 0) continue;
    const h = z - old[k] * 0.42; px[k] = TONES[h > 0.5 ? 5 : h > 0.32 ? 4 : h > 0.12 ? 3 : h > -0.08 ? 2 : 1]; }
  for (let y = by - 1; y <= ey + 1; y++) for (let x = bx - 1; x <= ex + 1; x++) { const k = y * W + x; if (px[k] && px[k] !== TONES[0] && !(px[k - 1] && px[k - 1] !== TONES[0]) && !(px[k + 1] && px[k + 1] !== TONES[0])) { const u = px[k - W], v = px[k + W]; if (!(u && u !== TONES[0]) && !(v && v !== TONES[0])) px[k] = 0; } }
  for (let y = by - 1; y <= ey + 1; y++) for (let x = bx - 1; x <= ex + 1; x++) { const k = y * W + x; if (!px[k] && [px[k - 1], px[k + 1], px[k - W], px[k + W]].some((c) => c && c !== TONES[0])) px[k] = TONES[0]; }
  return [bx - 1, by - 1, ex - bx + 3, ey - by + 3];
}
const clean = () => { depth.fill(0); bx = W; by = H; ex = 0; ey = 0; };
// fills px (a Uint32Array, W by H) with the jet. (x0, y0): the world's place of the sheet's corner; tk: the clock. Once it is no longer fed, its tail thins and breaks up
export function jetInto(px, gouts, reach, x0, y0, tk) {
  clean(); let t0 = 1e9, n1 = -1; for (const a of gouts) { t0 = min(t0, a.t); n1 = max(n1, a.n); }
  const left = (t, n) => { if (t0 < 3) return 1; const run = min(1, (t - t0) / (7 + t0)); if (t0 > 5 && run < 0.34) return 0; const gap = 0.5 + 0.5 * sin(n * 1.35 + 1.1); return max(0, max(0, 0.16 - t0 * 0.02) + 0.9 * run - gap * min(0.95, t0 / 15) * (1 - run * 0.62)); };   // (cut off, it runs out from the mouth end: thinner, then in rags with air between them)
  for (let i = 0; i < gouts.length; i++) {
    const a = gouts[i], b = gouts[i + 1], on = b && b.n === a.n + 1, d = on ? hypot(b.x - a.x, b.y - a.y) : 0, m = max(1, ceil(d / 3));
    for (let q = 0; q < m; q++) { const v = q / m, t = on ? a.t + (b.t - a.t) * v : a.t, k = left(t, a.n + v); if (k < 0.12) continue; blob((on ? a.x + (b.x - a.x) * v : a.x) - x0, (on ? a.y + (b.y - a.y) * v : a.y) - y0, wide(t, reach) * (0.3 + 0.7 * k), min(1, t / reach + (1 - k) * 0.3), 1.75, 0, (1 - k) * 0.4); }
  }
  return flame(px, x0, y0, tk);
}
// a crest on fire (a mane): one fire from end to end of the way pts ([x, y] in the world, front to back), low at the roots and up out of them in tongues, no two of a height, each swaying as it
// climbs and red where it ends; laid back by `ln`; big: 0 .. 1. And the hair it stands in is alight below it, strand by strand, back and down from the way
const TONGUE = [[0.05, 0.42], [0.2, 0.78], [0.35, 0.56], [0.49, 1], [0.64, 0.66], [0.78, 0.86], [0.93, 0.4]];
export function crestInto(px, pts, big, ln, face, x0, y0, tk) {
  clean(); const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const L = S[S.length - 1], N = max(4, round(L / 2)), at = (u) => { const s = u * L; let i = 1; while (i < pts.length - 1 && S[i] < s) i++; const v = (s - S[i - 1]) / (S[i] - S[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * v - x0, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * v - y0]; };
  for (let i = 0; i <= N; i++) { const u = i / N, [X, Y] = at(u); blob(X, Y, (1.6 + 2 * sin(u * 3.14159)) * (0.5 + 0.5 * big), 0.34, 1.7, ln * 0.5); }
  TONGUE.forEach(([c, h], j) => { const [X, Y] = at(c + 0.02 * sin(tk * 0.13 + j * 2.1)), H1 = 29 * big * h * (0.78 + 0.22 * sin(tk * (0.2 + j * 0.023) + j * 1.9)), R = (3.1 + 2.7 * h) * (0.45 + 0.55 * big), n = max(3, ceil(H1 / 1.6));
    for (let i = 0; i <= n; i++) { const q = i / n; blob(X + ln * H1 * q * (0.5 + q * 0.5) + sin(q * 3.6 - tk * 0.24 + j * 1.7) * 2.6 * q, Y - H1 * q, max(0.9, R * (1 - q) ** 0.7), 0.1 + q * 0.62, 1.2); } });
  const b = flame(px, x0, y0, tk); if (!b) return null;
  for (let i = 0; i < 15; i++) { const [X, Y] = at((i + 0.5) / 15), n = round((6 + 15 * hash(i, 3)) * (0.4 + 0.6 * big)), hot = hash(i, floor(tk / 3)) > 0.5 ? 1 : 0; for (let q = 0; q < n; q++) { const x = round(X - face * q * 0.8), y = round(Y + 2 + q * 0.62 + (i & 1)), k = y * W + x; if (x < 1 || y < 1 || x > W - 3 || y > H - 3) continue; for (const o of [0, 1]) if (!px[k + o] || px[k + o] === TONES[0]) px[k + o] = TONES[q < n * 0.3 ? 2 + hot : q < n * 0.7 ? 2 : 1]; b[2] = max(b[2], x + 2 - b[0]); b[3] = max(b[3], y + 1 - b[1]); if (x < b[0]) { b[2] += b[0] - x; b[0] = x; } } }
  return b;
}
export { W as JET_W, H as JET_H };
// fire thrown out all at once from a mouth at (X, Y): one billow of it, heaped up from gouts of every size that are flung out fast, slow, and climb by their own heat, tongued along the top;
// then it comes apart into rags, the small ones out first; t of T ticks on
const GOUT = [[-58, 34, 13, 1], [-108, 24, 10.5, 0.82], [-20, 32, 9.5, 0.78], [-84, 44, 8.5, 0.92], [-150, 21, 8, 0.62], [14, 17, 8, 0.55], [-40, 54, 6.5, 0.84], [-128, 38, 6, 0.7], [-2, 46, 5.5, 0.6]];
export function burstInto(px, X, Y, t, T, face, x0, y0, tk) {
  clean(); GOUT.forEach(([d, l, r, lf], j) => { const u = t / (T * lf); if (u >= 1) return; const a = d * 0.01745, w = 1 - Math.exp(-(t / T) * 5), x = X + face * Math.cos(a) * l * w + sin(t * 0.3 + j * 2) * 1.5, y = Y + sin(a) * l * w - 22 * (t / T) ** 2, R = r * (u < 0.24 ? 0.55 + u * 1.9 : 1 - (u - 0.24) * 0.85); blob(x - x0, y - y0, max(1, R), min(1, u * 0.95 + (j ? 0.16 + 0.05 * (j % 4) : 0)), 1.5 + u, sin(j * 2.3) * 0.3); if (u < 0.45) blob((x + X) / 2 - x0, (y + Y) / 2 - y0, R * 0.72, u * 0.8, 1.2); });
  if (t < T * 0.4) blob(X - x0, Y - y0, 9 * (1 - (t / T) * 1.8), 0, 1.2);
  return flame(px, x0, y0, tk);
}
// a sheet of it poured straight down from a mouth at (X, Y) onto stone at row F, widening to `half` either way, where it turns out along the stone and licks up again at its edges. t: ticks since it was let go,
// v: how fast it falls; off: ticks since the mouth shut (its top end follows the rest down), or 0. The heart of it is hottest, its two edges are torn into tongues that run outward as they fall
export function fallInto(px, X, Y, F, half, t, v, off, x0, y0, tk) {
  clean(); const tall = F - Y, head = t * v + 14, tail = off * v, land = max(0, (head - tall) / v), wd = (q) => 3.4 + (half * 0.9 - 3.4) * q ** 1.2;
  const Y0 = max(1, floor(Y + tail - y0)), Y1 = min(H - 2, ceil(min(Y + head, F) - y0));
  if (Y1 > Y0) { const m = ceil(half * 1.35); bx = max(1, floor(X - x0 - m)); ex = min(W - 2, ceil(X - x0 + m)); by = Y0; ey = Y1; }
  for (let y = Y0; y <= Y1; y++) { const r = y + y0 - Y, q = max(0, min(1, r / tall)), w = wd(q), tip = min(1, (head - r) / 16), top = off ? min(1, (r - tail) / 12) : 1; for (let x = bx; x <= ex; x++) {
    const d = x + x0 - X, s = d < 0 ? -1 : 1, u = abs(d) / w; if (u > 1.5) continue; const lick = grain(r * 0.085 - tk * 0.42 + s * 9, s * 4 + abs(d) * 0.05) * 0.62 * (0.35 + q), g = 1.2 - u * (1.02 - lick * 0.55) - q * 0.16 - (1 - tip) * 0.6 * (0.6 + u) - (1 - top) * 0.7, k = y * W + x; if (g > 0) { depth[k] = g; old[k] = min(1, 0.05 + u * 0.36 + q * 0.12 + (1 - tip) * 0.4 + (1 - top) * 0.5); } } }
  if (land > 0) for (let j = 0; j < 9; j++) { const s = j & 1 ? 1 : -1, a = (j + 1) / 9, c = min(1, land / 7), out = min(half * (0.3 + 0.74 * a), half * 0.4 + land * 3.4), hh = (5 + 7 * hash(j, 5)) * (0.75 + 0.25 * sin(tk * 0.5 + j * 2.4)) * c * (off > tall / v ? max(0, 1 - (off - tall / v) / 9) : 1); if (hh > 1.4) blob(X + s * out - x0, F - 2 - hh * 0.5 - y0, hh, 0.12 + a * 0.4, 1.5 + hash(j, 2) * 0.7, s * -0.35); }
  return flame(px, x0, y0, tk);
}
let sheet = null, data = null, words = null;
const ready = () => { if (!sheet) { const c = document.createElement('canvas'); c.width = W; c.height = H; sheet = c.getContext('2d'); data = sheet.createImageData(W, H); words = new Uint32Array(data.data.buffer); } return words; };
function lay(ctx, b, x, y) { if (!b) return; sheet.clearRect(0, 0, W, H); sheet.putImageData(data, 0, 0, b[0], b[1], b[2], b[3]); ctx.drawImage(sheet.canvas, b[0], b[1], b[2], b[3], round(x) + b[0], round(y) + b[1], b[2], b[3]); }
// the jet drawn on ctx, whose left and top edges stand at (cx, cy) in the world; (ox, oy): where it comes from, about which its sheet is laid
export function drawJet(ctx, gouts, reach, cx, cy, ox, oy, face, tk) { if (!gouts.length) return; const x0 = round(ox) - (face > 0 ? 40 : W - 40), y0 = round(oy) - 224; lay(ctx, jetInto(ready(), gouts, reach, x0, y0, tk), x0 - cx, y0 - cy); }
// and the crest: pts, and all else, as crestInto has it
export function drawCrest(ctx, pts, big, ln, face, cx, cy, tk) { const x0 = round(pts[0][0]) - 144, y0 = round(pts[0][1]) - 120; lay(ctx, crestInto(ready(), pts, big, ln, face, x0, y0, tk), x0 - cx, y0 - cy); }
// and the burst
export function drawBurst(ctx, X, Y, t, T, face, cx, cy, tk) { const x0 = round(X) - 144, y0 = round(Y) - 200; lay(ctx, burstInto(ready(), X, Y, t, T, face, x0, y0, tk), x0 - cx, y0 - cy); }
// and the sheet that falls
export function drawFall(ctx, X, Y, F, half, t, v, off, cx, cy, tk) { const x0 = round(X) - 144, y0 = round(F) - 330; lay(ctx, fallInto(ready(), X, Y, F, half, t, v, off, x0, y0, tk), x0 - cx, y0 - cy); }
