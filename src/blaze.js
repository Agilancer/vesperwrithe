// Living fire and smoke for a far city: the title's Phobos burns with it (src/titlescene.js). Nothing here is a film of frames.
// Every flame, every billow and every spark is worked out afresh from the clock it is handed, in the game's own pixels and on the
// master ramps, in hard bands, so that it never comes round again; and, being read off the clock, it can be stopped, or set to
// any moment, and needs no store of particles.
//   fire    a sheet of heat that climbs: tongues drawn up it by a noise stretched tall, leaning on the wind, tearing off at the head
//   smoke   billows, each a heap of round heads, that leave the fire one behind another, swell, roll outward and part into
//           rags at the top. They are solids: a depth is kept for every pixel, and each head is lit from under by the fire (less the
//           higher it has gone) and touched from above by the cold ring
//   sparks  thrown up in the draught, going round one another as they rise; and now and then, when a roof goes in, a gout of them,
//           with the fire leaping under it (`surge`)
// Each picture is made again every few ticks (a fire every third, a smoke every fourth) and is held between. One takes about a
// millisecond on a desk; the whole of it is let go of with the page (`dropScene`).
import { canvasOf } from './assets.js';

const { sin, cos, floor, round, min, max, sqrt, exp, log, hypot, PI } = Math, clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), frac = (v) => v - floor(v), hash = (a, b = 0) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const rgba = (s) => { const v = parseInt(s.slice(1), 16); return ((255 << 24) | ((v & 255) << 16) | (v & 0xff00) | (v >> 16)) >>> 0; };
// tools/art/palette.mjs: ENV.firestone and ENV.flame, from the smoulder to the heart
const FIRE = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'].map(rgba);
// smoke in the dark, and in the fire's light: ENV.hall, ENV.firestone
const DARK = ['#201224', '#321c30', '#4a2a3c', '#683f48'].map(rgba), WARM = ['#461a16', '#6a2818', '#92401c', '#b85c22', '#dc822e'].map(rgba);
export const SPARKS = ['#fff3a8', '#ffc23c', '#f47a18', '#c83a0c', '#7a1608'];

// a round of soft noise, 128 x 128, its cells 8 px: sampled whole, so what moves in it moves by whole pixels
let TILE = null;
const tile = () => { if (TILE) return TILE; TILE = new Float32Array(16384); const s = (v) => v * v * (3 - 2 * v); for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const i = x >> 3, j = y >> 3, u = s((x & 7) / 8), v = s((y & 7) / 8), H = (a, b) => hash((a & 15) + 1, (b & 15) * 7 + 3); TILE[y * 128 + x] = (H(i, j) * (1 - u) + H(i + 1, j) * u) * (1 - v) + (H(i, j + 1) * (1 - u) + H(i + 1, j + 1) * u) * v; } return TILE; };

// how high a fire is burning (about 1): it breathes, and leaps when a roof goes in. `every` ticks between falls, `at` its own beat
export const surge = (t, q) => { const k = (t + q.at) % q.every; return 0.94 + 0.09 * sin(t / 37 + q.seed) + 0.07 * sin(t / 13 + q.seed * 2) + (k < 90 ? 0.5 * (k < 8 ? k / 8 : (1 - (k - 8) / 82) ** 1.6) : 0); };

function sheet(w, h) { const c = canvasOf(w, h), x = c.getContext('2d'), im = x.createImageData(w, h); return { c, x, im, px: new Uint32Array(im.data.buffer), w, h, at: -1e9 }; }
// q: { R half its width, T its height, heads, seed, every, at }
// (roof, if there is one: how high it may go at all, in pixels, because something hangs over it)
export const fireBox = (q) => ({ w: round(q.R * 3), h: round(q.T * 1.95) });
function burn(S, q, t, low, roof) { const { w, h, px } = S, N = tile(), cx = w * 0.56, up = low ? min(0.8, surge(t, q) * 0.8) : surge(t, q), sd = q.seed * 23; px.fill(0);
  for (let x = 0; x < w; x++) { const u0 = (x - cx) / q.R; if (u0 * u0 >= 2.4) continue;
    for (let y = h - 1; y >= 0; y--) { const v = h - 1 - y, X = x + (v * v) / (q.T * 9) + 2.4 * sin(v / 11 - t * 0.11 + q.seed) * min(1, v / 14), u = (X - cx) / q.R; if (u * u >= 1) continue;
      const heave = N[((floor(t * 0.16) + sd) & 127) * 128 + (floor(X * 0.42 + sd) & 127)], env = (1 - u * u) * (0.78 + 0.22 * cos(u * PI * q.heads + q.seed)), H0 = q.T * up * env * (0.62 + 0.8 * heave), H = roof ? H0 / (1 + (H0 / roof) ** 6) ** (1 / 6) : H0; if (H < 5) continue;
      const a = N[(floor(v * 0.4 + 9000 - t * 0.62) & 127) * 128 + (floor(X * 1.05 + sd) & 127)], b = N[(floor(v * 0.85 + 9000 - t * 1.15) & 127) * 128 + (floor(X * 2.1 + sd + 41) & 127)], r = v / H, k = 1.1 - r + (a - 0.5) * 2 * (0.16 + 0.82 * min(1, r)) + (b - 0.5) * 0.7 * min(1, r + 0.12) - 1.5 * max(0, r - 1);   // (a tongue outruns its fire by so much and no more: past that it is a ribbon)
      const c = k * (1 - 0.3 * min(1.2, r));   // (it cools as it climbs: only the heart of it is white)
      if (k > 0.14) px[y * w + x] = FIRE[c > 0.98 ? 4 : c > 0.74 ? 3 : c > 0.46 ? 2 : c > 0.24 ? 1 : 0]; else if (r > 1.9) break; } }
  tidy(px, w, h); torn(S); S.x.putImageData(S.im, 0, 0); }
// what has torn off the fire is eaten in from its edge, or it hangs in the smoke like a rag; only a lick of it is left, or nothing
function torn(S) { const { px, w, h } = S, n = w * h, on = S.on || (S.on = new Uint8Array(n)), st = S.st || (S.st = new Int32Array(n)); let p = 0; on.fill(0); for (let i = n - w * 10; i < n; i++) if (px[i] && !on[i]) { on[i] = 1; st[p++] = i; }
  while (p) { const i = st[--p]; for (const o of [1, -1, w, -w]) { const j = i + o; if (j >= 0 && j < n && px[j] && !on[j]) { on[j] = 1; st[p++] = j; } } }
  for (let k = 0; k < 2; k++) { let m = 0; for (let i = w; i < n - w; i++) if (px[i] && !on[i] && (!px[i - 1] || !px[i + 1] || !px[i - w] || !px[i + w])) st[m++] = i; while (m) px[st[--m]] = 0; } }
// a pixel with nothing of its own beside it takes what is there (no single-pixel noise)
function tidy(px, w, h) { for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) { const c = px[i]; if (c === px[i - 1] || c === px[i + 1] || c === px[i - w] || c === px[i + w]) continue; px[i] = px[i - 1] === px[i + 1] ? px[i - 1] : px[i - w]; } }

// ---- smoke. A head for each radius, worked out once, in four cuts: how far it stands out toward the eye at each of its pixels. None is a
// true ball: its edge goes in and out, or the smoke is a heap of marbles
const KNOBS = new Map();
const knob = (r, c) => { const key = r * 4 + c; let z = KNOBS.get(key); if (z) return z; const n = r * 2 + 1, N = tile(); z = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x - r, Y = y - r, a = Math.atan2(Y, X), U = cos(a) * 9 + 40 + c * 17, V = sin(a) * 9 + 40 + c * 29, i = floor(U), j = floor(V), fu = U - i, fv = V - j, at = (p, q) => N[((j + q) & 127) * 128 + ((i + p) & 127)], e = (at(0, 0) * (1 - fu) + at(1, 0) * fu) * (1 - fv) + (at(0, 1) * (1 - fu) + at(1, 1) * fu) * fv, R = r * (0.76 + 0.32 * e) + 0.3, d = R * R - X * X - Y * Y; z[y * n + x] = d > 0 ? sqrt(d) : 0; } KNOBS.set(key, z); return z; };
const HEADS = Array.from({ length: 13 }, (_, i) => { const y = 1 - (i + 0.5) * 2 / 13, r = sqrt(1 - y * y), a = i * 2.39996; return [cos(a) * r, y, sin(a) * r]; });
// q: { w, h the picture, x, y its root in it, r how thick it starts, g how fast it swells, H how high it goes, lean how far it is
// blown over (its head's own height), T ticks from one billow to the next, sx, sy which way the ring's light comes, seed, every, at }
function smoulder(S, q, t) { const { w, h, px } = S, Z = S.z || (S.z = new Float32Array(w * h)), N = tile(); px.fill(0); Z.fill(-1e6); const c = 0.62 * q.g, Q = log(1 + (q.H * q.g) / q.r) / c, b0 = floor(t / q.T), f = t / q.T - b0, hot = 0.8 + 0.25 * surge(t, q);
  // one head of a billow (its middle X, Y, how near z0, its size r) as part of that billow (BX, BY, BR): the light falls on the whole heap first, and on the head after
  const head = (X, Y, z0, r, BX, BY, BR, fray, cut) => { r = round(r); if (r < 2) return; const b = knob(r, cut & 3), n = r * 2 + 1, x0 = round(X) - r, y0 = round(Y) - r;
    for (let j = max(0, -y0); j < n && y0 + j < h; j++) { const y = y0 + j, up = (q.y - y) / q.H, fire = hot * exp(-max(0, up - 0.06) * 6.5), my = (y - BY) / BR; for (let i = max(0, -x0); i < n && x0 + i < w; i++) { const d = b[j * n + i]; if (!d) continue; const x = x0 + i, p = y * w + x, z = z0 + d; if (z <= Z[p]) continue; const g = N[((y * 2 + cut * 9) & 127) * 128 + ((x + (y >> 1) + cut * 31) & 127)] - 0.5; if (fray > 0 && d / r + g * 0.9 < fray * 1.05) continue; Z[p] = z;   // (and higher up it is eaten away, from its edge in)
      const ox = (i - r) / r, oy = (j - r) / r, oz = d / r, nx = ox * 0.48 + ((x - BX) / BR) * 0.6, ny = oy * 0.48 + my * 0.6, lit = fire * (0.62 + 0.72 * ny + 0.16 * oz) + g * 0.2 * fire, sky = 0.62 * (nx * q.sx + ny * q.sy) + oz * 0.26 + up * 0.2 + g * 0.16 - fray * 0.22;
      px[p] = lit > 0.3 ? WARM[lit > 1.04 ? 4 : lit > 0.8 ? 3 : lit > 0.56 ? 2 : lit > 0.41 ? 1 : 0] : DARK[(oz < 0.34 && oy > -0.1) || sky < 0.06 ? 0 : sky > 0.72 && fray < 0.3 ? 3 : sky > 0.4 ? 2 : 1]; } } };
  for (let k = floor(Q); k >= 0; k--) { const a = k + f, y = (q.r / q.g) * (exp(c * a) - 1), u = y / q.H; if (u > 1) continue; const id = b0 - k, r = (q.r + q.g * y) * (0.8 + 0.34 * hash(id, q.seed)) * (a < 0.7 ? 0.5 + 0.5 * a / 0.7 : 1), fray = clamp((u - 0.56) / 0.44), way = id & 1 ? 1 : -1;
    const X = q.x - q.lean * q.H * u ** 1.55 + way * r * (0.3 + 0.3 * hash(id, q.seed + 1)) + 2 * sin(t / 50 + id), Y = q.y - y, z0 = 14 * hash(id, q.seed + 2) - y * 0.05, spin = way * (t / 88) + id * 2.4, cs = cos(spin), sn = sin(spin), BR = r * 1.25;
    if (fray < 0.94) head(X, Y, z0, r * (0.88 - fray * 0.3), X, Y, BR, fray * 0.9, id);
    for (let i = 0; i < 13; i++) { const [hx, hy, hz] = HEADS[i]; if (hz < -0.35) continue; const x1 = hx * cs - hy * sn, y1 = hx * sn + hy * cs, out = r * (0.82 + fray * 0.5), v = hash(id * 13 + i, q.seed), R = r * (0.3 + 0.32 * v * v) * (1 - fray * (0.35 + 0.5 * hash(i, id))); head(X + x1 * out * (1 + fray * 0.55), Y + y1 * out * (0.84 - fray * 0.34), z0 + hz * r * 0.72, R, X, Y, BR, fray, id + i); } }
  tidy(px, w, h); S.x.putImageData(S.im, 0, 0); }

// ---- all of it together: fires and smokes, each made again in its turn
export function makeBlaze(fires, smokes) { const F = fires.map((q) => { const b = fireBox(q); return { q, S: sheet(b.w, b.h) }; }), M = smokes.map((q) => ({ q, S: sheet(q.w, q.h) }));
  const fresh = (e, make, t, every, slot, low, roof) => { const n = floor((t + slot) / every); if (e.S.at !== n) { e.S.at = n; make(e.S, e.q, n * every, low, roof); } return e.S; };
  return {
    // x, y: where the middle of the fire's foot is; low: kept down (something is being read before it); roof: see fireBox
    fire: (g, i, x, y, t, low, roof) => { const S = fresh(F[i], burn, t, 3, i, low, roof); g.drawImage(S.c, round(x - S.w * 0.56), round(y) - S.h); },
    smoke: (g, i, x, y, t) => { const S = fresh(M[i], smoulder, t, 4, i * 1.4); g.drawImage(S.c, round(x) - M[i].q.x, round(y) - M[i].q.y); },
    // how bright it burns now, 0..1, for whatever it lights
    glow: (i, t) => clamp((surge(t, fires[i]) - 0.82) * 1.6 + 0.35 * (tile()[((floor(t * 0.7) + i * 31) & 127) * 128 + 5] - 0.4)) }; }

// one spark: a grain two or three pixels long, laid along the way it is going. u its age, 0..1
export function spark(g, x, y, dx, dy, u, big) { const n = u < 0.35 ? 3 : 2, c = SPARKS[min(4, floor(u * 5.2))]; g.fillStyle = c; x = round(x); y = round(y); if (big) { g.fillRect(x, y, 2, 2); g.fillStyle = SPARKS[min(4, floor(u * 5.2) + 1)]; g.fillRect(x - Math.sign(dx), y + (dy < 0 ? 2 : -1), 2, 1); return; }
  if (Math.abs(dy) > Math.abs(dx) * 1.6) g.fillRect(x, y, 1, n); else if (Math.abs(dx) > Math.abs(dy) * 1.6) g.fillRect(x, y, n, 1); else { g.fillRect(x, y, 1, 1); g.fillRect(x + (dx * dy > 0 ? 1 : -1), y + 1, 1, 1); if (n > 2) g.fillRect(x + (dx * dy > 0 ? 2 : -2), y + 2, 1, 1); } }
// the sparks of fire q, its foot's middle at x, y: a steady draught of `n`, and the gout when a roof goes in. All go on the wind (to the left);
// keep: [x0, y0, x1, y1] where none may be seen
export function sparks(g, q, x, y, t, n, keep) { const path = (i, m, u, sp, high) => { const ph = hash(i, m + 3) * 6.28, w = 3 + 5 * hash(i, m + 5); return [x + (hash(i, m) - 0.5) * sp - u * u * high * 0.6 + sin(u * 7 + ph) * w * u, y - 6 - high * u ** 0.8 + cos(u * 9 + ph) * 3]; };
  const put = (i, m, u, sp, high, big) => { const a = path(i, m, u, sp, high), b = path(i, m, max(0, u - 0.03), sp, high); if (keep && a[0] > keep[0] && a[0] < keep[2] && a[1] > keep[1] && a[1] < keep[3]) return; spark(g, a[0], a[1], a[0] - b[0], a[1] - b[1], u, big); };
  for (let i = 0; i < n; i++) { const L = 110 + 90 * hash(i, q.seed), p = (t + i * 47.3) / L, m = floor(p); put(i + q.seed * 50, m, p - m, q.R * 1.5, q.T * (1.3 + 1.5 * hash(i, m + 9)), i % 9 === 4); }
  const k = (t + q.at) % q.every, m = floor((t + q.at) / q.every); if (k < 150) for (let i = 0; i < 30; i++) { const L = 60 + 80 * hash(i, m + 1), u = (k - 14 * hash(i, m + 2)) / L; if (u > 0 && u < 1) put(i + 900, m, u, q.R * 1.1, q.T * (1.5 + 1.9 * hash(i, m + 4)), i % 6 === 0); } }
