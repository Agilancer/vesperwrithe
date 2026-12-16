// The night behind the Gallowswood (sky/woods_*.png, laid by src/world.js drawSky from each room's list in
// src/woods.js SKY). The trek has six stretches and each has its own country behind it, in three planes: the far
// ridge (cold and pale, the colour of the sky it stands against), the middle wood in mist (darker, greener), and the
// near boles (darkest, rimmed by the moon). Every layer tiles across (512 wide) and is built of designed tree shapes:
// field oaks and hedgerow, the old oakwood's wall of crowns, pollard willows and alders, wind-bent thorns and pines on
// Gallows Hill, birches and yews among the barrows, the burnt pines before Phobos. No trunk is repeated as a strip.
import { Img, hash, rng, clamp, lerp, bayer, mod, idx, E, LF, BK, CL, SKY, BIR, YEW, AUT, CHAR, MO, EMB, FLAME, LIGHT, birchMark } from './woods_kit.mjs';
import { sky as nightSky, moon } from './env.mjs';

const MIST = E.mist, TAU = Math.PI * 2;
// a layer: wraps across, paints by tone (ramp R from base b)
function layer(w, h, R, b) {
  const img = new Img(w, h);
  const px = (x, y, t) => { y = Math.round(y); if (y >= 0 && y < h) img.px(mod(Math.round(x), w), y, idx(R, b + t)); };
  const pc = (x, y, c) => { y = Math.round(y); if (y >= 0 && y < h) img.px(mod(Math.round(x), w), y, c); };
  const ell = (cx, cy, rx, ry, fn) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) { const t = fn ? fn(u, v, x, y) : 0; if (t !== null) px(x, y, t); } } };
  // a lobe of crown: clumps, the lobe lit on its upper right, each clump with a lit crest; o.d: thin leaves, the sky
  // through them in short hanging strands (a birch's sprays), never a checker
  const lobe = (cx, cy, rx, ry, sd, o = {}) => { const r = rng(sd), cs = Math.max(2.4, Math.min(rx, ry) * (o.cs ?? 0.42)), n = Math.max(3, Math.round((rx * ry) / (cs * cs * 0.9)));
    const cl = []; for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 0.86; cl.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, cs * (0.8 + r() * 0.5)]); } cl.sort((p, q) => p[1] - q[1]);
    for (const [x, y, s] of cl) ell(x, y, s, s * 0.74, (u, v, X, Y) => { if (o.d && hash(X, (Y + Math.floor(hash(X, 3, sd) * 5)) >> 2, sd) < 0.5) return null; const U = (X - cx) / rx, V = (Y - cy) / ry, Lm = U * LIGHT[0] + V * LIGHT[1], l = u * LIGHT[0] + v * LIGHT[1]; return (o.t ?? 0) + (Lm > 0.38 ? 1 : Lm < -0.42 ? -1 : 0) + (l > 0.62 && o.rim !== false ? 1 : 0) - (V > 0.55 && v > 0.2 ? 1 : 0); }); };
  // a stem from (x0,y0) to (x1,y1), w0 to w1 wide, its east edge rimmed
  const stem = (x0, y0, x1, y1, w0, w1, t = -1, rim = true) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k, ww = Math.max(1, Math.round(lerp(w0, w1, k)));
    for (let j = 0; j < ww; j++) px(x - ww / 2 + j, y, t + (rim && j === ww - 1 && ww > 1 ? 1 : 0) - (j === 0 && ww > 3 ? 1 : 0)); } };
  const ground = (yOf, t = -1, lip = null) => { for (let x = 0; x < w; x++) { const y0 = Math.round(yOf(x)); for (let y = y0; y < h; y++) px(x, y, y === y0 && lip !== null ? lip : t); } };
  // mist lying over the foot of the layer: dithered up from the bottom
  // the mist lying in the low ground: a bank in two flat steps, each top wavering on its own, and over it wisps drawn
  // out level, a row of one pixel each (no checker; it wraps with the plane)
  const mist = (m, c0 = MIST[0], c1 = MIST[1]) => { const wave = (x, k) => Math.sin((x / w) * TAU * (3 + k) + k * 1.7) * 0.07 + Math.sin((x / w) * TAU * (7 + 2 * k) + k) * 0.035;
    for (let y = h - m; y < h; y++) for (let x = 0; x < w; x++) { const v = (y - (h - m)) / m;
      if (v > 0.8 + wave(x, 2)) img.px(x, y, c1); else if (v > 0.5 + wave(x, 1)) img.px(x, y, c0);
      else if (v > 0.16 && y % 3 === 0 && hash(Math.floor((x + y * 13) / 12), y, 77) > 0.7 - v * 0.5) img.px(x, y, c0); } };
  return { img, px, pc, ell, lobe, stem, ground, mist, w, h };
}
// ---------------------------------------------------------------- tree shapes (silhouettes with one lit side)
const S = {
  // a field or forest oak: a short thick bole forking low, a wide dome of four or five lobes
  oak(L, x, base, h, sd, o = {}) { const tw = Math.max(3, h * 0.1), fork = base - h * 0.42, rx = h * (o.wide ?? 0.46), r = rng(sd);
    L.stem(x, base + 4, x, fork, tw * 1.5, tw, -1); L.stem(x, fork + 4, x - rx * 0.5, fork - h * 0.2, tw * 0.6, 2, -1); L.stem(x, fork + 4, x + rx * 0.5, fork - h * 0.16, tw * 0.6, 2, -1);
    L.lobe(x - rx * 0.52, fork - h * 0.12, rx * 0.5, h * 0.17, sd + 1, o); L.lobe(x + rx * 0.5, fork - h * 0.1, rx * 0.52, h * 0.17, sd + 2, o); L.lobe(x + (r() - 0.5) * 6, fork - h * 0.3, rx * 0.72, h * 0.24, sd + 3, o); L.lobe(x - rx * 0.2, fork - h * 0.46, rx * 0.44, h * 0.13, sd + 4, o); },
  // a pole (ash, hazel): a slim stem, a small high crown
  pole(L, x, base, h, sd, o = {}) { const lean = (hash(sd, 1) - 0.5) * h * 0.12; L.stem(x, base + 3, x + lean, base - h * 0.8, Math.max(2, h * 0.035), 1, -1); L.lobe(x + lean, base - h * 0.84, h * 0.14, h * 0.17, sd, o); L.lobe(x + lean - h * 0.08, base - h * 0.68, h * 0.1, h * 0.08, sd + 1, o); },
  // a pollard willow: a stub of a trunk with a knob head and a spray of withies arching out and down
  pollard(L, x, base, h, sd) { const th = h * 0.44, tw = Math.max(5, h * 0.15); L.stem(x, base + 3, x, base - th, tw * 1.25, tw, -1); L.ell(x, base - th, tw * 0.95, tw * 0.75, (u, v) => (u > 0.3 ? 0 : -1));
    for (let k = 0; k < 17; k++) { const a = -Math.PI * (0.14 + (k / 16) * 0.72), len = h * (0.42 + hash(sd, k) * 0.24), dx = Math.cos(a), dy = Math.sin(a); for (let i = 0; i < len; i++) { const q = i / len, X = x + dx * i * 0.75, Y = base - th + dy * i + q * q * q * len * 0.3; L.px(X, Y, k % 3 === 0 && q > 0.3 ? 1 : 0); if (q > 0.35 && i % 4 < 2) { L.px(X + 1, Y, 0); L.px(X, Y + 1, k % 2 ? 1 : 0); } } } },
  // an alder: straight and narrow, small lobes in tiers
  alder(L, x, base, h, sd, o = {}) { L.stem(x, base + 3, x + 1, base - h * 0.92, Math.max(2, h * 0.05), 1, -1); for (let k = 0; k < 5; k++) { const v = 0.3 + k * 0.15, rx = h * (0.2 - k * 0.028); L.lobe(x + (k % 2 ? -1 : 1) * rx * 0.35, base - h * v, rx, h * 0.07, sd + k, o); } },
  // a thorn bent by the wind off the hill: the stem leans east, the crown streams from it
  thorn(L, x, base, h, sd, o = {}) { L.stem(x, base + 2, x + h * 0.22, base - h * 0.55, Math.max(2, h * 0.08), 2, -1); L.stem(x + h * 0.22, base - h * 0.55, x + h * 0.5, base - h * 0.72, 2, 1, -1);
    L.lobe(x + h * 0.42, base - h * 0.74, h * 0.34, h * 0.12, sd, o); L.lobe(x + h * 0.72, base - h * 0.66, h * 0.24, h * 0.08, sd + 1, o); L.lobe(x + h * 0.2, base - h * 0.64, h * 0.16, h * 0.08, sd + 2, o); },
  // a Scots pine: a bare leaning pole, flat pads of needle at its head
  pine(L, x, base, h, sd, o = {}) { const lean = (hash(sd, 3) - 0.3) * h * 0.14; L.stem(x, base + 3, x + lean, base - h * 0.86, Math.max(2, h * 0.055), 2, -1); L.stem(x + lean * 0.7, base - h * 0.6, x + lean * 0.7 + h * 0.16, base - h * 0.7, 2, 1, -1);
    L.lobe(x + lean, base - h * 0.9, h * 0.26, h * 0.07, sd, o); L.lobe(x + lean + h * 0.14, base - h * 0.76, h * 0.2, h * 0.055, sd + 1, o); L.lobe(x + lean - h * 0.16, base - h * 0.8, h * 0.15, h * 0.05, sd + 2, o); },
  // a birch: a white stem (its own ramp), a thin crown of sprays (dithered: the sky shows through)
  birch(L, x, base, h, sd, o = {}) { const lean = (hash(sd, 4) - 0.5) * h * 0.1, tw = Math.max(2, Math.round(h * 0.04)), W = o.W || [BIR[1], BIR[2], BIR[3]];
    for (let i = 0; i < h * 0.9; i++) { const k = i / (h * 0.9), xx = x + lean * k, ww = Math.max(1, Math.round(tw * (1 - k * 0.6))); for (let j = 0; j < ww; j++) L.pc(xx - ww / 2 + j, base + 2 - i, (birchMark(i, sd) && j < ww - 1) ? W[0] : j === ww - 1 ? W[2] : W[1]); }
    for (let k = 0; k < 4; k++) { const v = 0.5 + k * 0.13; L.lobe(x + lean * v + (k % 2 ? -1 : 1) * h * 0.1, base - h * v, h * (0.16 - k * 0.02), h * 0.07, sd + k, { ...o, d: true, t: o.lt ?? 1, rim: false }); } },
  // a yew: a low broad dark dome on a short fluted bole
  yew(L, x, base, h, sd, o = {}) { L.stem(x, base + 3, x, base - h * 0.3, h * 0.2, h * 0.14, -1); for (let k = 0; k < 4; k++) L.lobe(x + (k - 1.5) * h * 0.28, base - h * (0.42 + (k % 2) * 0.14), h * 0.36, h * 0.2, sd + k, { ...o, cs: 0.3 }); L.lobe(x, base - h * 0.72, h * 0.4, h * 0.2, sd + 7, { ...o, cs: 0.3 }); },
  // a dead pine: a spike with short broken stubs angled down
  dead(L, x, base, h, sd) { const lean = (hash(sd, 5) - 0.5) * h * 0.08, tw = Math.max(2, h * 0.05); L.stem(x, base + 3, x + lean, base - h, tw, 1, -1);
    for (let k = 0; k < 6; k++) { const v = 0.35 + k * 0.1, s = k % 2 ? 1 : -1, len = h * (0.16 - k * 0.018) * (0.6 + hash(sd, k + 9) * 0.6); L.stem(x + lean * v, base - h * v, x + lean * v + s * len, base - h * v + len * 0.35, Math.max(1, tw * 0.4), 1, -1, s > 0); } },
  // a snag: a broken bole, its top jagged, one limb left
  snag(L, x, base, h, sd) { const tw = Math.max(4, h * 0.14); L.stem(x, base + 3, x + 1, base - h, tw * 1.3, tw, -1); for (let j = 0; j < tw; j++) { const hh = Math.floor(hash(sd, j >> 1) * h * 0.14); for (let i = 0; i < hh; i++) L.px(x - tw / 2 + j + 1, base - h - i, j > tw * 0.6 ? 0 : -1); }
    L.stem(x + 1, base - h * 0.62, x + h * 0.34, base - h * 0.84, tw * 0.5, 1, -1); L.stem(x + h * 0.2, base - h * 0.76, x + h * 0.26, base - h * 0.98, 2, 1, -1); },
  // a great dead oak: a thick leaning bole that forks into three limbs, each elbowing out and up, bare
  deadoak(L, x, base, h, sd) { const tw = Math.max(5, h * 0.12), r = rng(sd), fy = base - h * 0.42, fx = x + h * 0.03;
    L.stem(x, base + 3, x, base - h * 0.08, tw * 2, tw * 1.2, -1); L.stem(x, base - h * 0.08, fx, fy, tw * 1.2, tw, -1);
    const limb = (x0, y0, dx, dy, w, n) => { const ex = x0 + dx, ey = y0 + dy; L.stem(x0, y0, ex, ey, w, Math.max(2, w * 0.6), -1, dx >= 0); if (n <= 0) return; const s = dx >= 0 ? 1 : -1;
      limb(ex, ey, s * h * (0.03 + r() * 0.06), -h * (0.13 + r() * 0.07), Math.max(2, w * 0.6), n - 1); if (w > 3) limb(ex, ey, s * h * (0.12 + r() * 0.06), -h * (0.02 + r() * 0.05), Math.max(1, w * 0.4), n - 2); };
    limb(fx, fy + 4, -h * 0.2, -h * 0.1, tw * 0.62, 3); limb(fx, fy + 4, h * 0.22, -h * 0.07, tw * 0.66, 3); limb(fx, fy + 2, h * 0.02, -h * 0.2, tw * 0.7, 3);
    limb(x, base - h * 0.26, -h * 0.16, -h * 0.03, tw * 0.4, 1); },
};
const hillOf = (w, y, a = []) => (x) => y + a.reduce((s, [amp, f, ph]) => s + Math.sin((x / w) * TAU * f + ph) * amp, 0);
function stand(L, seed, kinds, hill, o) { const r = rng(seed); const items = [];
  for (let x = o.x0 ?? 0; x < L.w - (o.pad ?? 0); x += o.gap * (0.6 + r() * 0.8)) items.push({ x, h: o.hMin + r() * o.hVar, k: kinds[Math.floor(r() * kinds.length)], sd: Math.floor(r() * 1e6) });
  items.sort((p, q) => p.h - q.h); for (const t of items) S[t.k](L, t.x, hill(t.x), t.h, t.sd, o.opt || {}); }

// ---------------------------------------------------------------- 1. the wood's edge: the last fields
function s1Far() { const L = layer(512, 120, SKY, 4), hill = hillOf(512, 40, [[14, 1, 0.4], [6, 3, 1.7]]);
  // fields in strips under the hedge lines, each strip one flat tone; the hedges a tone darker (nine strips to the
  // layer, so they wrap)
  for (let x = 0; x < 512; x++) { const y0 = Math.round(hill(x)); for (let y = y0; y < 120; y++) { const d = y - y0, FW = 512 / 9, u = mod(Math.round(x + d * 2.6 + Math.sin(d / 9) * 6), 512), f = Math.floor(u / FW), e = mod(u, FW) < 2; L.px(x, y, e || d === 0 ? -2 : (f % 3 === 0 ? 1 : f % 3 === 1 ? 0 : -1)); } }
  // a windmill on the rise, a church tower in the fold, a few hedgerow trees
  const mx = 372, my = hill(372); L.stem(mx, my + 2, mx, my - 20, 9, 5, -1); for (const [dx, dy] of [[1, -1.1], [-1, 1.1], [1.1, 1], [-1.1, -1]]) for (let i = 2; i < 17; i++) { L.px(mx + dx * i, my - 20 + dy * i, -1); if (i > 5) L.px(mx + dx * i + (dy > 0 ? 1 : -1), my - 20 + dy * i - (dx > 0 ? 1 : -1), 0); }
  const cx = 118, cy = hill(118); L.stem(cx, cy + 2, cx, cy - 15, 7, 7, -1); for (let j = 0; j < 9; j++) for (let i = -Math.floor((9 - j) / 3); i <= Math.floor((9 - j) / 3); i++) L.px(cx + i, cy - 15 - j, -1); for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) L.px(cx + 4 + i, cy - j + 1, j === 7 - Math.min(3, Math.abs(i - 8) >> 1) ? 0 : -1);
  L.pc(cx - 1, cy - 8, FLAME[2]); L.pc(cx, cy - 8, FLAME[3]); L.pc(cx - 1, cy - 7, FLAME[2]); L.pc(cx, cy - 7, FLAME[2]);
  stand(L, 5, ['oak', 'oak', 'pole'], (x) => hill(x) + 1, { gap: 46, hMin: 9, hVar: 9, opt: { t: -1, rim: false } });
  L.mist(18); return L.img; }
function s1Mid() { const R = [LF[0], LF[0], LF[1], LF[2], SKY[4], SKY[5]], L = layer(512, 170, R, 2), hill = hillOf(512, 132, [[4, 2, 1]]);
  stand(L, 9, ['oak', 'oak', 'pole', 'oak'], hill, { gap: 120, hMin: 60, hVar: 44, opt: {} });
  // the hedgerow: a long bumpy bank of thorn, a five-bar gate set in it
  const gate = [300, 336];
  for (let x = 0; x < 512; x += 9) { if (x > gate[0] - 6 && x < gate[1] + 2) continue; L.lobe(x, hill(x) - 9 - hash(x, 2) * 5, 9, 7 + hash(x, 1) * 5, x + 3, {}); }
  L.ground((x) => hill(x) - 2, -1, 0);
  for (const gx of gate) L.stem(gx, hill(gx), gx, hill(gx) - 18, 3, 3, 0); for (let k = 0; k < 5; k++) for (let x = gate[0]; x <= gate[1]; x++) L.px(x, hill(gate[0]) - 4 - k * 3, k % 2 ? -1 : 0); L.stem(gate[0], hill(gate[0]) - 16, gate[1], hill(gate[1]) - 4, 1, 1, 0, false);
  L.mist(24); return L.img; }
function s1Near() { const R = [BK[0], BK[0], BK[1], LF[1], LF[2], LF[3]], L = layer(512, 250, R, 2), base = () => 236, r = rng(31);
  // hazel stools (a fan of poles from one root, one shared head of leaves) standing well apart: the sky stays open
  for (const x0 of [70, 330]) { const n = 5; for (let k = 0; k < n; k++) { const h = 96 + r() * 46, dx = (k - (n - 1) / 2) * 5, top = [x0 + dx * 4.4, 236 - h];
      L.stem(x0 + dx, 240, top[0], top[1], 4, 2, -1); L.lobe(top[0], top[1] - 4, 20 + r() * 8, 13 + r() * 6, Math.floor(r() * 1e5), { t: 1, cs: 0.3 }); }
    L.lobe(x0, 236 - 92, 46, 18, x0, { t: 1, cs: 0.22 }); L.ell(x0, 238, 12, 7, (u, v) => (v > 0 ? null : -1)); }
  // bramble along the foot
  for (let x = 0; x < 512; x += 11) L.lobe(x, 232 - hash(x, 7) * 6, 10, 6 + hash(x, 8) * 4, x + 77, { t: 1 });
  L.ground(base, -1); return L.img; }
// ---------------------------------------------------------------- 2. the old oakwood
function s2Far() { const L = layer(512, 250, SKY, 3), hill = hillOf(512, 214, [[4, 2, 0]]);
  stand(L, 3, ['oak'], hill, { gap: 34, hMin: 110, hVar: 90, opt: { wide: 0.5 } }); L.ground(hill, -1); L.mist(46, SKY[3], SKY[4]); return L.img; }   // (under the oaks the mist is in shadow: two steps down, under the ground he walks)
function s2Mid() { const R = [SKY[1], SKY[1], LF[0], LF[1], SKY[3], SKY[4]], L = layer(512, 290, R, 2),   // (two steps under the boughs he climbs, and cooler: they must stand clear of it)
  hill = hillOf(512, 262, [[3, 3, 2]]);
  stand(L, 7, ['oak'], hill, { gap: 70, hMin: 170, hVar: 80, opt: { wide: 0.42 } }); L.ground(hill, -1); L.mist(30, SKY[3], SKY[4]); return L.img; }
// near boles (every wooded stretch has its own): great trunks up out of the top of the band, their feet flared, bark in
// long streaks, the moon along their east edges; o.crown: a roof of dark leaves across the top
function bole(img, cx, tw, y0, y1, seed, o = {}) {
  const W = img.w, r = rng(seed), NT = o.NT || [BK[0], BK[1], BK[2], BK[3]], rim = o.rim ?? SKY[5];
  const geo = (y) => { const v = (y - y0) / (y1 - y0), flare = v > 0.8 ? Math.pow((v - 0.8) / 0.2, 2) * tw * (o.flare ?? 1.3) : 0, ww = tw * (0.62 + 0.38 * v) + flare, lean = Math.sin(v * 2.2 + seed) * (o.lean ?? 3); return [Math.round(cx - ww / 2 + lean), Math.round(cx + ww / 2 + lean), v]; };
  for (let y = y0; y < y1; y++) { const [x0, x1, v] = geo(y);
    for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = u < 0.24 ? 0 : u < 0.7 ? 1 : 2;
      const col = Math.floor((x - x0) / 2), run = hash(col, Math.floor((y + hash(col, 1, seed) * 30) / 12), seed);
      if (o.birch) { const m = birchMark(y, seed), s0 = m ? Math.floor(m[0] * (x1 - x0 - 4)) : 0; t = u < 0.2 ? 1 : u < 0.72 ? 2 : 3; if (m && x - x0 >= s0 && x - x0 < s0 + Math.max(3, Math.round(m[1] * (x1 - x0)))) t = 0; }
      else if (u > 0.12 && u < 0.86 && run < 0.22) t -= 1; else if (u > 0.45 && u < 0.88 && run > 0.88) t += 1;
      let c = NT[clamp(t, 0, 3)]; if (x === x1 - 1 && v < 0.92) c = rim; else if (x === x1 - 2 && !o.birch) c = NT[2];
      img.px(mod(x, W), y, c); } }
  if (o.birch) return;
  for (let k = 0, n = 2 + Math.floor(r() * 2); k < n; k++) { const u0 = 0.3 + r() * 0.5, ya = Math.round(y0 + (y1 - y0) * r() * 0.5), len = Math.round((y1 - y0) * (0.25 + r() * 0.35)), lit = u0 > 0.55 && k !== 1;
    for (let y = ya; y < Math.min(y1, ya + len); y++) { const [x0, x1] = geo(y), x = Math.round(x0 + (x1 - x0) * u0 + Math.sin(y / 23 + k) * 1.5); for (let i = 0; i < 2; i++) img.px(mod(x + i, W), y, lit ? NT[i ? 2 : 3] : NT[0]); } }
  for (let k = 0; k < (o.stubs ?? 1 + Math.floor(r() * 2)); k++) { const sd = r() < 0.55 ? 1 : -1, ys = Math.round(y0 + (y1 - y0) * (0.12 + r() * 0.35)), len = (o.stubLen ?? 12) + Math.floor(r() * 10), [x0, x1] = geo(ys), ex = sd > 0 ? x1 - 2 : x0 + 2;
    for (let i = 0; i < len; i++) { const th = Math.max(2, Math.round(7 - (i / len) * 5)), x = Math.round(ex + sd * i), y = Math.round(ys - i * (o.stubUp ?? 0.55)); for (let j = 0; j < th; j++) img.px(mod(x, W), y + j, j === 0 ? (sd > 0 ? NT[3] : NT[2]) : j === th - 1 ? NT[0] : NT[1]); } }
}
function roof(L, seed, top, o = {}) { const r = rng(seed); for (let x = -20, k = 0; x < L.w + 20; x += (o.gap ?? 40) + Math.floor(r() * 34), k++) { const ry = 16 + Math.floor(r() * 12), cy = top - 8 + Math.floor(r() * 18), rx = 42 + Math.floor(r() * 24); L.lobe(x, cy, rx, ry, seed + k * 7, { cs: 0.22, t: 0 }); } }
function s2Near() { const R = [LF[0], LF[0], LF[0], LF[1], LF[1], LF[2]], L = layer(512, 380, R, 2), r = rng(11);
  for (let x = 30; x < 512; x += 120 + Math.floor(r() * 70)) { const tw = 44 + Math.floor(r() * 26); for (const dx of [-512, 0, 512]) bole(L.img, x + dx, tw, 30, 380, 11 * 31 + x, { flare: 1.6 }); }
  roof(L, 21, 46); roof(L, 22, 70, { gap: 90 });
  for (let k = 0; k < 3; k++) L.lobe(r() * 512, 190 + r() * 40, 34, 11, 60 + k, { cs: 0.3 });
  return L.img; }
// ---------------------------------------------------------------- 3. the river
function s3Far() { const L = layer(512, 110, SKY, 4), hill = hillOf(512, 58, [[2, 2, 0]]);
  // a low far bank: small trees, a row of poplars, and the far reach of the river shining under the moon
  for (let x = 0; x < 512; x += 7) L.lobe(x, hill(x) - 5 - hash(x, 1) * 5, 7, 5 + hash(x, 2) * 4, x + 5, { rim: false, t: -1 });
  for (let k = 0; k < 9; k++) { const x = 60 + k * 9; L.stem(x, hill(x), x, hill(x) - 30 - hash(k, 4) * 8, 4, 1, -1, true); } for (let k = 0; k < 5; k++) { const x = 330 + k * 11; L.stem(x, hill(x), x, hill(x) - 24 - hash(k, 5) * 8, 4, 1, -1, true); }
  L.ground(hill, -1);
  for (let y = 66; y < 110; y++) for (let x = 0; x < 512; x++) { const band = (y - 66) >> 1; L.px(x, y, 0); if (hash(Math.floor((x + band * 37) / (10 + band)), band, 3) > 0.62 && y % 2 === 0) L.pc(x, y, band < 4 ? CL[5] : CL[4]); }
  for (let x = 0; x < 512; x += 6) { const hh = 3 + Math.floor(hash(x, 9) * 5); for (let j = 0; j < hh; j++) L.px(x + (j > 2 ? 1 : 0), 68 - j + Math.floor(hash(x, 3) * 3), -1); }
  return L.img; }
function s3Mid() { const R = [LF[0], LF[0], LF[1], MO[2], MO[3], MO[4]], L = layer(512, 200, R, 2), hill = hillOf(512, 168, [[3, 2, 1]]);
  stand(L, 13, ['pollard', 'alder', 'pollard', 'alder', 'pollard'], hill, { gap: 64, hMin: 80, hVar: 50, opt: {} });
  L.ground(hill, -1, 0);
  // reeds along the water's edge
  for (let x = 0; x < 512; x += 3) { const hh = 8 + Math.floor(hash(x, 4) * 14); if (hash(x >> 4, 6) < 0.35) continue; for (let j = 0; j < hh; j++) L.px(x + (j > hh * 0.6 ? 1 : 0), hill(x) - j, j === hh - 1 ? 1 : 0); if (hash(x, 5) > 0.75) for (let j = 0; j < 4; j++) L.px(x + 1, hill(x) - hh - j + 2, -1); }
  L.mist(40); return L.img; }
function s3Near() { const R = [BK[0], BK[0], BK[1], MO[1], MO[2], MO[3]], L = layer(512, 340, R, 2), r = rng(41);
  // leaning alders, and the willows' withies hung in curtains from above
  for (const [x, tw] of [[70, 26], [330, 34]]) for (const dx of [-512, 0, 512]) bole(L.img, x + dx, tw, 0, 340, 41 + x, { lean: 14, flare: 1.1 });
  for (let x = 0; x < 512; x += 3) { const zone = Math.sin((x / 512) * TAU * 2 + 0.6) + Math.sin((x / 512) * TAU * 5) * 0.3; if (zone < 0.1) continue; const len = 70 + zone * 110 * (0.6 + hash(x, 2, 5) * 0.4), top = Math.floor(hash(x >> 3, 1, 5) * 16);
    for (let j = 0; j < len; j++) { const xx = x + Math.round(Math.sin(j / 19 + x) * 1.4), q = j / len; L.px(xx, top + j, q > 0.85 ? 2 : (x / 3) % 3 === 0 ? 0 : 1); if (j % 6 < 3) L.px(xx + 1, top + j, (x / 3) % 2 ? 1 : 2); } }
  for (let x = -20; x < 532; x += 50) { const zone = Math.sin((x / 512) * TAU * 2 + 0.6); if (zone > -0.2) L.lobe(x, 8 + r() * 12, 40, 16, 70 + x, { cs: 0.25, t: 0 }); }
  return L.img; }
// ---------------------------------------------------------------- 4. Gallows Hill
function s4Far() { const L = layer(512, 150, SKY, 4), hill = (x) => 96 - 40 * Math.pow(Math.abs(Math.sin(((x - 150) / 512) * Math.PI)), 3) - 10 * Math.sin((x / 512) * TAU * 2 + 2) - 4 * Math.sin((x / 512) * TAU * 5);
  L.ground(hill, -1, 0);
  // the bare hill: screes in bands down its flank, a tor of piled blocks, the far gallows and one dead tree against the sky
  for (let x = 0; x < 512; x++) for (let y = Math.round(hill(x)) + 2; y < 150; y++) { const d = y - hill(x); if (hash(Math.floor((x - d * 1.4) / 14), Math.floor(d / 5), 8) > 0.72 && d < 46) L.px(x, y, d % 5 < 2 ? 0 : -1); }
  for (const [x, w, hh] of [[396, 14, 12], [408, 10, 18], [418, 12, 9], [404, 9, 24]]) { const b = hill(x + w / 2) + 2; for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) L.px(x + i, b - j, i >= w - 2 ? 0 : j === hh - 1 ? 0 : -1); }
  const gx = 290, gy = hill(290); L.stem(gx, gy + 1, gx, gy - 26, 2, 2, -1, false); L.stem(gx + 16, gy + 1, gx + 16, gy - 26, 2, 2, -1, false); for (let i = -2; i < 19; i++) { L.px(gx + i, gy - 26, -1); L.px(gx + i, gy - 25, -1); } for (const k of [5, 11]) { for (let j = 0; j < 7; j++) L.px(gx + k, gy - 24 + j, -1); for (let j = 0; j < 6; j++) { L.px(gx + k - 1, gy - 17 + j, -1); L.px(gx + k, gy - 17 + j, -1); } }
  S.deadoak(L, 214, hill(214), 30, 5); S.thorn(L, 60, hill(60), 16, 6, { rim: false, t: -1 }); S.thorn(L, 470, hill(470), 13, 7, { rim: false, t: -1 });
  L.mist(26); return L.img; }
function s4Mid() { const R = [LF[0], LF[0], LF[1], LF[2], SKY[4], SKY[5]], L = layer(512, 200, R, 2), hill = hillOf(512, 160, [[10, 1, 1.2], [4, 3, 0]]);
  stand(L, 17, ['thorn', 'pine', 'thorn', 'pine', 'snag'], hill, { gap: 86, hMin: 60, hVar: 60, opt: {} });
  L.ground(hill, -1, 0);
  for (let x = 20; x < 512; x += 70 + Math.floor(hash(x, 1) * 50)) { const w = 14 + hash(x, 2) * 16, hh = 7 + hash(x, 3) * 8; for (let j = 0; j < hh; j++) for (let i = -w / 2; i < w / 2; i++) { const u = i / (w / 2), v = j / hh; if (u * u + v * v > 1) continue; L.pc(x + i, hill(x) + 1 - j, v > 0.75 || u > 0.55 ? SKY[5] : u > -0.3 ? SKY[4] : SKY[3]); } }
  L.mist(20); return L.img; }
function s4Near() { const R = [BK[0], BK[0], BK[1], BK[2], BK[3], SKY[5]], L = layer(512, 330, R, 2);
  S.deadoak(L, 96, 320, 280, 3); S.deadoak(L, 380, 322, 230, 9);
  L.ground(() => 318, -1); return L.img; }
// ---------------------------------------------------------------- 5. the barrows
function s5Far() { const L = layer(512, 130, SKY, 4), hill = (x) => { let y = 92 + 3 * Math.sin((x / 512) * TAU * 2); for (const [c, w, hh] of [[90, 70, 26], [236, 100, 38], [400, 60, 20], [470, 44, 14]]) { const d = Math.abs(mod(x - c + 256, 512) - 256) / w; if (d < 1) y -= hh * Math.cos(d * Math.PI / 2) ** 1.5; } return y; };
  L.ground(hill, -1, 0);
  // the long barrows on the skyline, stones set on their crowns and round their feet
  for (const [x, hh, w] of [[224, 13, 4], [236, 17, 5], [250, 11, 4], [84, 10, 3], [98, 8, 3], [396, 9, 3], [146, 7, 3], [322, 9, 4], [338, 6, 3]]) { const b = hill(x); for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) L.px(x + i + Math.round(j * 0.08), b - j + 1, i === w - 1 ? 0 : -1); }
  S.yew(L, 300, hill(300), 22, 4, { rim: false, t: -1 }); S.birch(L, 180, hill(180), 26, 6, { W: [SKY[3], SKY[5], SKY[6]], rim: false, lt: 0 }); S.birch(L, 444, hill(444), 22, 8, { W: [SKY[3], SKY[5], SKY[6]], rim: false, lt: 0 });
  L.mist(44, MIST[0], MIST[1]); return L.img; }   // (a step down: the mist must sit under the birches' white, not glare with it)
function s5Mid() { const R = [LF[0], LF[0], LF[1], AUT[2], AUT[3], AUT[4]], L = layer(512, 230, R, 2), hill = hillOf(512, 196, [[5, 2, 0.5]]);
  stand(L, 23, ['birch'], hill, { gap: 30, hMin: 110, hVar: 70, opt: { W: [SKY[4], BIR[2], BIR[3]], lt: 1 } });
  L.ground(hill, -1); L.mist(60, MIST[0], MIST[1]); return L.img; }
function s5Near() { const R = [YEW[0], YEW[0], YEW[1], YEW[2], YEW[3], YEW[4]], L = layer(512, 340, R, 1), r = rng(51);
  // one yew, a black mass low and wide; birch stems pale in front of it and beside it
  S.yew(L, 150, 332, 150, 51, { cs: 0.2 });
  for (const [x, tw] of [[40, 10], [226, 13], [262, 8], [430, 11]]) for (const dx of [-512, 0, 512]) bole(L.img, x + dx, tw, 0, 340, 51 + x, { NT: [BIR[0], BIR[1], BIR[2], BIR[3]], rim: BIR[4], birch: true, flare: 0.5, lean: 5 });
  for (const x of [40, 226, 262, 430]) for (let k = 0; k < 3; k++) L.lobe(x + (r() - 0.5) * 70, 8 + r() * 46, 24, 9, 90 + x + k, { d: true, cs: 0.3, t: 3 });
  return L.img; }
// ---------------------------------------------------------------- 6. the blighted wood before Phobos
function s6Far() { const L = layer(512, 150, [SKY[1], SKY[2], SKY[3], E.hall[2], E.hall[3]], 2), hill = hillOf(512, 110, [[8, 1, 2], [3, 4, 0]]);
  stand(L, 61, ['dead', 'dead', 'snag'], hill, { gap: 13, hMin: 22, hVar: 30, opt: {} }); L.ground(hill, -1);
  // smoke standing up from the charcoal burners' clamps, leaning east on the wind: flat, narrowing as it thins, its head
  // broken into level wisps (no dither)
  for (const sx of [80, 300, 420]) for (let j = 0; j < 100; j++) { const y = hill(sx) - j, cx = sx + j * 0.35 + Math.sin(j / 13) * 4, hw = (3 + j * 0.09) * (1 - j / 130); for (let i = -Math.ceil(hw); i <= hw; i++) { if (j > 60 && hash(Math.floor((cx + i) / 5), Math.round(y), sx) < (j - 60) / 50) continue; L.pc(cx + i, y, j < 40 ? E.hall[2] : SKY[3]); } }
  L.mist(30, E.hall[1], E.hall[2]); return L.img; }
function s6Mid() { const R = [CHAR[0], CHAR[0], CHAR[1], CHAR[2], E.hall[3], E.hall[4]], L = layer(512, 220, R, 2), hill = hillOf(512, 190, [[4, 2, 0]]);
  stand(L, 67, ['dead', 'dead', 'snag', 'dead'], hill, { gap: 40, hMin: 90, hVar: 90, opt: {} });
  L.ground(hill, -1, 0);
  // a clamp burning on the far side of the trees: a mound, its vents lit
  for (const mx of [150, 390]) { L.ell(mx, hill(mx) + 2, 30, 20, (u, v) => (v > 0.1 ? null : u > 0.4 ? 1 : 0)); for (const [dx, dy] of [[-12, -8], [6, -14], [16, -5]]) { L.pc(mx + dx, hill(mx) + dy, EMB[2]); L.pc(mx + dx + 1, hill(mx) + dy, EMB[3]); L.pc(mx + dx, hill(mx) + dy + 1, EMB[1]); L.pc(mx + dx + 1, hill(mx) + dy + 1, EMB[2]); } }
  L.mist(26, E.hall[1], E.hall[2]); return L.img; }
function s6Near() { const L = layer(512, 340, [CHAR[0], CHAR[0], CHAR[1], CHAR[2]], 2), r = rng(71);
  for (let x = 50; x < 512; x += 110 + Math.floor(r() * 80)) { const tw = 20 + Math.floor(r() * 16), top = Math.floor(r() * 120); for (const dx of [-512, 0, 512]) { bole(L.img, x + dx, tw, top, 340, 71 + x, { NT: [CHAR[0], CHAR[1], CHAR[2], CHAR[3]], rim: E.hall[4], flare: 0.8, stubs: 3, stubLen: 16, stubUp: -0.2 });
      for (let j = 0; j < tw; j++) { const hh = Math.floor(hash(x, j >> 1, 7) * 20); for (let i = 0; i < hh; i++) L.pc(x + dx - tw * 0.31 + j * 0.62, top - i, j > tw * 0.7 ? CHAR[2] : CHAR[0]); } } }
  return L.img; }

// ---------------------------------------------------------------- mist, fog, the glow of Phobos, the city, the moons
function mistBand(w, h, o = {}) { const img = new Img(w, h), k = o.k ?? 0, ph = o.ph ?? 0, C = o.C || [MIST[1], MIST[2]]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = y / h, wave = Math.sin((x / w) * Math.PI * 4 + ph) * 0.12 + Math.sin((x / w) * Math.PI * 10 + 1 + ph) * 0.05, d = 1 - Math.abs(v - 0.5 - wave) * (2.4 - k); if (d > 0.8) img.px(x, y, C[1]); else if (d > 0.48) img.px(x, y, C[0]); else if (d > 0.12 && y % 3 === 0 && hash(Math.floor((x + y * 13) / 12), y, 78 + ph) > 0.8 - d * 0.7) img.px(x, y, C[0]); } return img; }   // (flat steps, wisps drawn out level above and below: no checker)
function fogBank(w, h, seed, C = [SKY[3], MIST[0], MIST[1]]) { const img = new Img(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const top = h * 0.35 + Math.sin((x / w) * Math.PI * 6 + seed) * h * 0.12 + Math.sin((x / w) * Math.PI * 14 + seed * 2) * h * 0.05, v = (y - top) / (h - top);
    if (v < -0.25) continue; const wv = Math.sin((x / w) * Math.PI * 10 + seed * 3) * 0.08;   // the bank in flat steps, each top its own; wisps level over it
    if (v > 0.7 + wv) img.px(x, y, C[2]); else if (v > 0.25 - wv) img.px(x, y, C[1]); else if (v > 0.02) img.px(x, y, C[0]); else if (y % 3 === 0 && hash(Math.floor((x + y * 11) / 14), y, seed + 79) > 0.62 - v) img.px(x, y, C[0]); }
  return img; }
function cityGlow(w, h, lvl) {
  const img = new Img(w, h), GL = [E.hall[2], E.hall[3], E.hall[4], E.bronze[3], E.bronze[4]], top = [3, 4, 5][lvl - 1];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const hx = 1 - clamp(Math.abs(x - w * 0.74) / (w * 0.62)), I = Math.pow(y / h, 1.7) * (0.3 + 0.7 * hx) * (0.72 + lvl * 0.14) * top - 0.2 + Math.sin((x / w) * Math.PI * 6 + lvl) * 0.12;   // flat bands, their edges wavering (no dither to shimmer as the view scrolls)
    if (I < 0.35) continue; img.px(x, y, GL[clamp(Math.floor(I), 0, top - 1)]); }
  return img;
}
// Phobos over the last of the wood: the trek's end. Three tones off the night (shadowed faces, moonlit east faces, the
// moon along every top), a curtain wall with its towers, the roofs and the keep behind, lit windows, and in the middle
// the gatehouse: twin towers, the arch between them open and lit from within.
function cityLine(w, h) {
  const img = new Img(w, h), K = SKY[2], LIT = SKY[3], RIM = SKY[6], TOP = SKY[5], WIN = [FLAME[3], FLAME[2]], base = h;
  const box = (x0, x1, y0) => { for (let y = y0; y < base; y++) for (let x = x0; x < x1; x++) img.px(x, y, y === y0 ? TOP : x === x1 - 1 ? RIM : x >= x1 - Math.max(3, (x1 - x0) >> 2) ? LIT : K); };
  const merlons = (x0, x1, y) => { for (let x = x0; x < x1 - 1; x += 4) for (let j = 1; j <= 3; j++) { img.px(x, y - j, j === 3 ? TOP : K); img.px(x + 1, y - j, j === 3 ? TOP : x + 1 === x1 - 1 ? RIM : LIT); } };
  const roofT = (cx, y, hw, hh) => { for (let j = 0; j < hh; j++) { const ww = Math.round(hw * (j / hh)); for (let x = cx - ww; x <= cx + ww; x++) img.px(x, y - hh + j, x === cx + ww ? RIM : x > cx ? LIT : K); } };
  const win = (x, y) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) img.px(x + i, y + j, WIN[j ? 1 : 0]); };
  for (const [x, y, hw, hh] of [[60, 50, 14, 12], [96, 46, 10, 14], [150, 52, 16, 10], [278, 48, 12, 14], [320, 50, 18, 12], [366, 44, 10, 16]]) { box(x - hw, x + hw + 1, y); roofT(x, y, hw, hh); }
  box(120, 150, 22); merlons(120, 150, 22); box(130, 140, 8); roofT(135, 8, 6, 8);   // the keep
  const wall = h - 52; box(0, w, wall); merlons(0, w, wall);
  for (const [x, tw, th] of [[20, 16, 22], [92, 18, 26], [300, 16, 20], [352, 20, 30], [400, 14, 18]]) { box(x, x + tw, wall - th); merlons(x, x + tw, wall - th); }
  // the gatehouse
  for (const x of [186, 226]) { box(x, x + 20, wall - 46); merlons(x, x + 20, wall - 46); roofT(x + 10, wall - 49, 9, 12); } box(206, 226, wall - 14); merlons(206, 226, wall - 14);
  for (let y = wall + 4; y < base; y++) for (let x = 208; x < 224; x++) { const dx = Math.abs(x + 0.5 - 216), in0 = y > wall + 12 || Math.hypot(dx, wall + 12 - y) < 8; if (!in0) continue; const d = Math.hypot(dx * 1.4, (y - (wall + 34)) * 0.7); img.px(x, y, d < 6 ? FLAME[3] : d < 11 ? FLAME[2] : d < 16 ? FLAME[1] : SKY[0]); }
  for (const [x, y] of [[124, 34], [142, 44], [132, 14], [194, wall - 34], [234, wall - 34], [194, wall - 14], [234, wall - 14], [358, wall - 20], [98, wall - 16], [56, 58], [324, 58], [280, 56], [154, 60], [366, 54], [26, wall - 12], [306, wall - 10], [40, wall + 12], [270, wall + 14], [336, wall + 10]]) win(x, y);
  return img;
}
// the last of the burnt wood under the walls (pinned to the east of the view, in front of the city): the ground's rise
// and the dead pines standing to either side, the middle of the view left clear so the gate is seen
function endWood(w, h) { const R = [CHAR[0], CHAR[0], CHAR[1], CHAR[2], E.hall[3], E.hall[4]], L = layer(w, h, R, 2), hill = (x) => h - 60 + Math.sin(x / 90) * 4 + Math.sin(x / 37) * 2, r = rng(83), c0 = w - 640 + 200, c1 = w - 640 + 500;
  for (let x = 14; x < w - 10; x += 26 + r() * 34) { const mid = x > c0 && x < c1, hh = mid ? 0 : 80 + r() * 90, sd = Math.floor(r() * 1e6), k = r(); if (mid) { if (k < 0.5) S.snag(L, x, hill(x), 10 + r() * 10, sd); continue; } S[k < 0.75 ? 'dead' : 'snag'](L, x, hill(x), k < 0.75 ? hh : hh * 0.5, sd); }
  L.ground(hill, -1, 0);
  return L.img; }
// the moon with its glare in flat bands; the river's moon is low and huge, the barrows' is veiled (a dithered ring), the
// blighted wood's is small and stained by the smoke
function moonPic(r, o = {}) { const G = o.G || [SKY[6], SKY[5], SKY[4]], R2 = r + 14, img = new Img(R2 * 2, R2 * 2);
  img.ellipse(R2, R2, R2, R2, (x, y) => { const d = Math.hypot(x + 0.5 - R2, y + 0.5 - R2) - r; if (d <= 0) return 0; const g = G[d <= 4 ? 0 : d <= 8 ? 1 : 2]; return o.veil && d > 4 && d <= 7 ? 0 : g; });   // (veiled: the glare broken by a ring of the night, flat, never a checker)
  const m = moon(r); if (o.map) m.recolor(o.map); img.blit(m, R2 - r, R2 - r); return img; }
// the foreground, over everything: ferns along the foot of the view (the oakwood), reeds (the river). No bole stands in
// it: a trunk near the eye is a thing of the room, set at its ends (src/woods.js `fbole`), never one that slides across
// the fight.
function foreFerns(w, h) { const img = new Img(w, h);
  for (const [x0, s, len] of [[6, 1, 46], [90, -1, 40], [100, 1, 52], [380, 1, 44], [410, -1, 38]]) for (let k = 0; k < len; k++) { const x = x0 + s * k, y = h - 2 - Math.round(Math.sin((k / len) * Math.PI * 0.9) * len * 0.55); img.px(x, y, LF[1]); if (k % 3 === 0) for (let j = 1; j < 6 - k / 12; j++) { img.px(x + s * Math.round(j * 0.4), y + j, LF[0]); img.px(x - s * Math.round(j * 0.2), y - j, LF[1]); } }
  return img; }
function foreReeds(w, h) { const img = new Img(w, h), r = rng(5);
  for (const x0 of [40, 300, 520]) for (let k = 0; k < 16; k++) { const x = x0 + Math.floor(r() * 70), hh = 26 + Math.floor(r() * (h - 30)), lean = (r() - 0.5) * 14; for (let j = 0; j < hh; j++) { const xx = Math.round(x + lean * (j / hh) * (j / hh)); img.px(xx, h - 1 - j, j > hh - 4 ? LF[1] : LF[0]); if (j < hh * 0.6) img.px(xx + 1, h - 1 - j, LF[0]); }
    if (k % 4 === 0) { const xx = Math.round(x + lean); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) img.px(xx - 1 + i, h - hh - 2 + j, i === 2 ? BK[2] : BK[0]); } }
  return img; }

export function bakeWoodsSky() {
  const stain = (c) => (c === E.moon[3] ? E.moon[2] : c === E.moon[2] ? E.moon[1] : c === E.moon[1] ? E.moon[0] : c);
  return {
    woods_night: nightSky(512, 288, { moonY: -400 }),
    woods_moon: moonPic(27), woods_moonL: moonPic(50), woods_moonV: moonPic(27, { veil: true, G: [MIST[2], MIST[1], MIST[0]] }), woods_moonS: moonPic(15, { map: stain, G: [E.hall[3], E.hall[2], E.hall[1]] }),
    woods_s1far: s1Far(), woods_s1mid: s1Mid(), woods_s1near: s1Near(),
    woods_s2far: s2Far(), woods_s2mid: s2Mid(), woods_s2near: s2Near(),
    woods_s3far: s3Far(), woods_s3mid: s3Mid(), woods_s3near: s3Near(),
    woods_s4far: s4Far(), woods_s4mid: s4Mid(), woods_s4near: s4Near(),
    woods_s5far: s5Far(), woods_s5mid: s5Mid(), woods_s5near: s5Near(),
    woods_s6far: s6Far(), woods_s6mid: s6Mid(), woods_s6near: s6Near(),
    woods_mist: mistBand(512, 40), woods_mist2: mistBand(512, 56, { k: 0.5, ph: 2 }), woods_fog: fogBank(512, 90, 1),
    woods_smoke: fogBank(512, 80, 3, [E.hall[1], E.hall[2], E.hall[2]]),
    woods_fore: foreFerns(640, 40), woods_fore3: foreReeds(640, 56),
    woods_city: cityLine(420, 132), woods_endwood: endWood(960, 260), woods_glow1: cityGlow(640, 150, 1), woods_glow2: cityGlow(640, 150, 2), woods_glow3: cityGlow(640, 150, 3),
  };
}
if (import.meta.url === `file://${process.argv[1]}`) { const out = process.argv[2] || '/tmp/woods_sky'; for (const [k, im] of Object.entries(bakeWoodsSky())) { im.save(`${out}/${k}.png`, 1); console.log(k, im.w, im.h); } }
