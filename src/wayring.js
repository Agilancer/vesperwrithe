// The Wayring: the platform he stands on to be carried across the land (art: tools/art/wayring.mjs, the lazy packs
// `wayring`, `wayring_town`, `wayring_woods` and `wayfx`). It is a platform and nothing else: nothing stands behind him.
//   Asleep, a round table of stone lies sunk in its seat with a dark band of signs about its rim. He steps up: it lifts on
//   its own cold light, the band turns, rays stand up off its edge and sparks go round his ankles. He goes: the sparks,
//   four ribbons of light and the signs themselves are drawn up round him in a STORM, faster and tighter, he turns to light and
//   flickers in and out of it, it shuts on him and bursts, and a line of light goes up. On the far platform the same is run
//   BACKWARDS: the line comes down, the flash opens, and the storm unwinds and sinks into the stone.
// One number tells the storm, `e.c` (0 still, 0.2 he stands on it, 1 it shuts on him); `e.phi` is how far round it has gone and
// `e.ris` how far up, so running it backwards is only turning those back. src/shrines.js holds the rites' clock (`stormTo`).
import { G } from './state.js';
import { ART, canvasOf, draw, need, swept } from './assets.js';
import { sfx } from './audio.js';
import { needViews } from './ringviews.js';

export const WAY = { TREAD: 16, RISE: 14, STEP: 3, STEP2: 7, TABLE: 49, SEAT: 61, SEAT2: 55, BAND: 8, RB: 43 };   // as the painter's
export const ON = 40;                                    // how far from its middle he is still well on it
const ICE = ['#0a1430', '#122a52', '#1c4874', '#2e6c94', '#5296b4', '#8cc4d2', '#cceeee'], VIO = ['#160a26', '#2a1442', '#44205e', '#62307a', '#844696', '#a86aae', '#d09ac4'], WHITE = '#f2fbf8';
const PI2 = Math.PI * 2, { sin, cos, abs, min, max, round, floor, ceil } = Math;
const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
export const still = () => !!(calm && calm.matches);
const land = () => (G.room && G.room.town ? 'wayring_town' : G.room && G.room.area === 'woods' ? 'wayring_woods' : 'wayring');
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), ease = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };
const h1 = (i, k) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - floor(v); };

// ---------------------------------------------------------------- the platform under his feet
// how high the ground stands over the room's floor at a distance d from the middle: two steps, then the table
const topAt = (e, d) => (d < WAY.TABLE - 3 ? WAY.TREAD + round(e.up || 0) : d < WAY.SEAT2 ? WAY.STEP2 : d < WAY.SEAT ? WAY.STEP : 0);
let lift = 0, liftAt = -1;
// his feet are drawn on it. It is felt by the drawing alone: the room's floor runs on beneath
export function daisLift(p) {
  if (liftAt === G.tick) return round(lift);
  const gap = G.tick - liftAt; liftAt = G.tick; let want = 0, up = 0;
  for (const e of G.ents) if (e.type === 'warp' && p.y <= e.y + 2 && p.y > e.y - 46) { up = e.y - p.y; want = max(0, topAt(e, abs(p.x - e.x)) - up); }
  if (gap > 3 || gap < 0) lift = want;                                                    // (he has just come into the room)
  else if (up > 0.5 && p.vy > 0) lift = max(want, lift - 3);                              // coming down on it, he lands on its top
  else lift += max(-3.2, min(3.6, want - lift));
  return round(lift); }

// ---------------------------------------------------------------- each tick
const fresh = (e) => { if (e.c === undefined) Object.assign(e, { c: 0, phi: 0, ris: 0, up: 0, turn: h1(e.x, 1) * 6, lv: 0, hot: 0, beam: 0 }); };
export function stepWay(e, p, busy) {
  fresh(e); need(land()); need('wayfx');
  const d = abs(p.x - e.x), here = abs(p.y - e.y) < 8 && p.onGround && !p.gone, on = here && d < ON, near = abs(p.y - e.y) < 60 && d < 130; if (near) needViews();
  if (!busy) {
    e.first = false; const id = e.id || G.roomId, W = G.save.warps || (G.save.warps = {}); if (on && !W[id]) { W[id] = 1; e.first = true; e.vup = 3.4; e.flare = 26; }   // the first time he stands on it: it is awake for good (src/shrines.js makes the noise about it)
    if (e.flare > 0) e.flare--;
    if (on && !e.on && !e.back) sfx(e.first ? 'wayNew' : 'wayWake'); e.on = on; e.beam = 0;
    if (e.back > 0) { e.back--; e.c = max(on ? 0.2 : 0.02, e.unwind(e.back)); turnBy(e, -1); if (!e.back) p.way = null; else p.way = on && e.back > 14 ? flicker(e.c, e.back) : null; }   // he has been set down, and has the use of his legs: the storm sinks away behind him
    else { e.c += ((on ? 0.2 : 0) + (e.flare > 0 ? 0.22 : 0) - e.c) * (on ? 0.05 : 0.08); if (e.c < 0.004) e.c = 0; turnBy(e, 1); }
    const want = on ? WAY.RISE + sin(e.t * 0.06) * 1.2 : near ? 1.6 : 0; e.vup = ((e.vup || 0) + (want - e.up) * 0.045) * 0.78; e.up = max(0, e.up + e.vup);   // it comes up with a little weight, and rides there
    e.lv += ((e.flare > 0 ? 3 : on ? 2 : near ? 1 : 0.3) - e.lv) * 0.08;
  }
  return on; }
const turnBy = (e, way) => { const c = e.c; e.turn += way * (c > 0 ? 0.012 + 0.16 * min(1, c * 1.1) : e.lv > 0.7 ? 0.004 : 0); e.phi += way * (0.035 + 0.36 * c ** 1.4); e.ris += way * (0.006 + 0.036 * c); };
// the rites' clock: how strong the storm is, how much of the line of light stands (0 to 1), and which way it runs
export function stormTo(e, c, beam, way) { fresh(e); e.c = c; e.beam = beam; turnBy(e, way); e.lv = beam > 0 && way > 0 ? 3 * (1 - beam) : 2 + min(1, c * 1.4); const want = beam > 0 ? WAY.RISE * (way > 0 ? 1 - beam : 0.4) : WAY.RISE + 4 * c; e.up += (want - e.up) * 0.3; e.vup = 0; }
// what is seen of him while it takes him: null as he is, 1 a man of cold light, 2 whiter, 3 white, or 'off'
export function flicker(c, k) { if (still()) return c > 0.8 ? 1 : null; const f = (c - 0.42) / 0.58; if (f <= 0) return null; if (f > 0.93) return 3; const q = ((k & ~1) * (0.05 + 0.1 * f)) % 1;   // (never shorter than two ticks: quicker than that the eye sees no flicker, only a grey)
  return q < 0.1 + 0.36 * f ? 'off' : q < 0.3 + 0.66 * f ? (f > 0.6 ? 2 : 1) : null; }
// him made of light: his own lights and darks kept, in the steps of the ice (paint(ctx, x, y) draws him with his feet at x, y)
const MADE = [null, [2, 3, 4, 5, 6], [4, 5, 6, 7, 7], [6, 7, 7, 7, 7]].map((l) => l && l.map((i) => { const h = i > 6 ? WHITE : ICE[i]; return [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); }));
let him = null; swept(() => { him = null; });
export function drawLit(ctx, x, y, way, paint) {
  if (!him) { him = canvasOf(112, 112); him.x = him.getContext('2d', { willReadFrequently: true }); } const g = him.x, L = MADE[way] || MADE[1]; g.clearRect(0, 0, 112, 112); paint(g, 56, 96);
  const d = g.getImageData(0, 0, 112, 112), q = d.data; for (let i = 0; i < q.length; i += 4) { if (q[i + 3] < 128) { q[i + 3] = 0; continue; } const v = q[i] * 0.3 + q[i + 1] * 0.59 + q[i + 2] * 0.11, c = L[v < 26 ? 0 : v < 52 ? 1 : v < 92 ? 2 : v < 150 ? 3 : 4]; q[i] = c[0]; q[i + 1] = c[1]; q[i + 2] = c[2]; q[i + 3] = 255; }
  g.putImageData(d, 0, 0); ctx.drawImage(him, round(x) - 56, round(y) - 96); }

// ---------------------------------------------------------------- the drawing
// a low dome of light over the tread, in three hard bands, a checker two px deep where they meet; cached by its size, emptied at the room's door
const pools = new Map(); swept(() => pools.clear());
function pool(ctx, x, y, rx, ry, n) {
  const key = rx + ',' + ry + ',' + n; let c = pools.get(key);
  if (!c) { if (pools.size > 40) pools.clear(); c = canvasOf(rx * 2, ry); const g = c.getContext('2d'); for (let j = 0; j < ry; j++) for (let i = 0; i < rx * 2; i++) { const X = abs(i + 0.5 - rx), d = Math.hypot(X / rx, (ry - j - 0.5) / ry); if (d > 1) continue; const in2 = Math.hypot((X + 2) / rx, (ry - j + 1.5) / ry), b = (v) => (d < v && (in2 < v || (i + j) & 1)), k = b(0.4) ? 2 : b(0.72) ? 1 : 0; if (k === 0 && (i + j) & 1) continue; g.fillStyle = ICE[n + k]; g.fillRect(i, j, 1, 1); } pools.set(key, c); }
  ctx.drawImage(c, round(x) - rx, round(y) - ry); }

export function drawWay(ctx, e, cx, cy) {
  fresh(e); const x = round(e.x - cx), y = round(e.y - cy), L = land();
  if (!ART.atlases[L] || !ART.atlases.wayfx) { ctx.fillStyle = '#4c4f76'; ctx.fillRect(x - 49, y - 16, 98, 4); ctx.fillStyle = '#2a2a44'; ctx.fillRect(x - 55, y - 7, 110, 7); return; }
  const up = round(e.up), top = y - WAY.TREAD - up, lv = max(0, min(3, round(e.lv))), t = e.t || 0, busy = e.c > 0.25;
  ctx.fillStyle = '#0d0b18'; ctx.fillRect(x - WAY.SEAT + 3, y, WAY.SEAT * 2 - 6, 1);   // it stands on the floor: one row of its own shade lies along the floor's edge
  if (e.c > 0.02 || e.beam) glowBack(ctx, e, x, top);
  // the light it rides on lies along the seat; over it there is dark air, and the points of the teeth
  if (up > 3) { const b = lv > 2 ? 1 : 0, n = min(9, up - 3); ctx.fillStyle = '#0d0b18'; for (let j = 0; j < n; j++) { const w = 41 - min(5, abs(j - (n >> 1)) < 2 ? 5 : abs(j - (n >> 1)) < 3 ? 3 : 0); ctx.fillRect(x - w, y - WAY.STEP2 - n + j, w * 2, 1); } for (const [w, h, c] of [[42, 3, 1], [33, 2, 3], [20, 1, 5]]) { if (h > n) continue; const k = min(1, up / 9); ctx.fillStyle = ICE[min(6, c + b)]; ctx.fillRect(x - round(w * k), y - WAY.STEP2 - 1 - h, round(w * k) * 2, h); } }
  ctx.save(); ctx.beginPath(); ctx.rect(x - 70, top - 40, 140, y - top + 40); ctx.clip();   // (asleep, its teeth are down in the seat)
  draw(ctx, L, 'table_' + lv, x, top);
  for (let k = 0; k < 16; k++) { const a = e.turn + (k / 16) * PI2, c = cos(a); if (c > 0.14) draw(ctx, 'wayfx', `sign_${k % 12}_${c > 0.7 ? 5 : c > 0.36 ? 3 : 1}_${lv}`, x + round(sin(a) * WAY.RB), top + WAY.BAND); }
  draw(ctx, L, 'clasp_' + lv, x, top); ctx.restore();
  draw(ctx, L, 'seat_' + lv, x, y);
  // the light runs off the seat's edge and down its steps: short bars that slide outward and thin away, each no further than its own step
  if (up > 4 && !still()) for (let k = 0; k < 10; k++) { const s = k & 1 ? 1 : -1, u = (t * (busy ? 0.034 : 0.014) + h1(k, 5)) % 1, X = round(40 + u * (busy ? 46 : 30)), end = X >= WAY.SEAT ? 999 : X >= WAY.SEAT2 ? WAY.SEAT : WAY.SEAT2, w = min(end - X, max(1, round((1 - u) * 8))), Y = X >= WAY.SEAT ? 0 : X >= WAY.SEAT2 ? WAY.STEP : WAY.STEP2; ctx.fillStyle = ICE[u < 0.25 ? 5 : u < 0.55 ? 4 : 3]; ctx.fillRect(s > 0 ? x + X : x - X - w, y - Y, w, 1); }
  // the burst lights the stone: its tread, the horns' inner edges, the lips of the steps and the floor's
  if (e.hot > 3) { ctx.fillStyle = WHITE; ctx.fillRect(x - 40, top, 80, 1); ctx.fillStyle = ICE[6]; ctx.fillRect(x - 46, top + 1, 92, 1); ctx.fillRect(x - WAY.SEAT2 + 1, y - WAY.STEP2, WAY.SEAT2 * 2 - 2, 1); ctx.fillStyle = ICE[5]; ctx.fillRect(x - WAY.SEAT + 1, y - WAY.STEP, WAY.SEAT * 2 - 2, 1); ctx.fillRect(x - 74, y, 148, 1); for (const s of [-1, 1]) for (const [a, b] of [[46, 2], [45, 6], [46, 9]]) ctx.fillRect(x + s * a - (s > 0 ? 0 : 1), top - b, 1, 3); }
  // chips of stone, that lift off the seat and ride round it
  if (e.c > 0.05 && !still()) for (let k = 0; k < 6; k++) { const a = e.phi * 0.35 + k * 1.047, s = sin(a), q = min(1, e.c * 6); if (s > -0.15) draw(ctx, 'wayfx', 'chip_' + (k & 3), x + cos(a) * (64 + 5 * h1(k, 2)), y - 4 - q * (9 + 5 * h1(k, 3)) + s * 3); }
}
// behind him: the glow over the tread, the rays off its far rim, the far side of the storm
function glowBack(ctx, e, x, top) {
  const g = min(1, e.c * 5) * (1 - e.beam), k = still() ? 0 : (e.t >> 3) & 1, big = e.c > 0.3 ? min(1, (e.c - 0.3) / 0.5) : 0;
  if (g > 0.15) pool(ctx, x, top + 1, 2 * round((42 + big * 8) * g / 2) - k * 2, 2 * round((18 + big * 12) * g / 2) - k, big > 0.5 ? 2 : 1);
  rays(ctx, e, x, top, false); storm(ctx, e, x, top, false); beam(ctx, e, x, top); }
export function drawWayFront(ctx, e, cx, cy) { if (e.c === undefined || (e.c < 0.02 && !e.beam) || !ART.atlases.wayfx) return; const x = round(e.x - cx), top = round(e.y - cy) - WAY.TREAD - round(e.up); rays(ctx, e, x, top, true); storm(ctx, e, x, top, true); if (e.hot > 0) flash(ctx, e, x, top); }
// rays that stand up off the rim, each rising and sinking in its own time: few and broad, stepped to a point
function rays(ctx, e, x, top, front) {
  const g = min(1, e.c * 5) * (1 - e.beam), more = e.c > 0.3, n = front ? (more ? 4 : 0) : more ? 9 : 6, T = still() ? 40 : e.t; if (g < 0.1) return;
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n * 2 - 1, X = x + round(u * (front ? 46 : 41)), q = max(0, sin(T * (0.04 + 0.025 * h1(k, front ? 7 : 8)) + k * 2.4)), h = round(g * (6 + q * (front ? 12 : 26) * (1 + e.c)) * (front ? 1 : 1 - 0.3 * u * u)); if (h < 5) continue;
    ctx.fillStyle = ICE[2]; ctx.fillRect(X, top - h, 1, ceil(h * 0.4)); ctx.fillStyle = ICE[3]; ctx.fillRect(X, top - ceil(h * 0.66), 2, ceil(h * 0.36)); ctx.fillStyle = ICE[5]; ctx.fillRect(X, top - ceil(h * 0.32), 2, ceil(h * 0.32)); } }

// the storm: sparks with tails, four ribbons and the signs, all on one winding; the half of it nearer the eye is drawn over him
const HIGH = (c) => 16 + 94 * ease((c - 0.1) / 0.5), TIGHT = (c) => (0.45 + 0.55 * ease(c / 0.45)) * (c > 0.8 ? 1 - 0.86 * ((c - 0.8) / 0.2) ** 1.6 : 1);
const wide = (u) => 25 + 15 * u + 5 * sin(u * 7);            // narrower at his boots than over his head
function storm(ctx, e, x, top, front) {
  const c = e.c, H = HIGH(c), K = TIGHT(c), calmly = still(), rest = c < 0.3, n = calmly ? 12 : rest ? 16 : round(26 + 84 * min(1, c * 1.5)), g = min(1, c * 7); if (g < 0.1 || (e.beam && e.beam > 0.5)) return;
  const dA = 0.1 + 0.22 * c, dU = (0.012 + 0.05 * c) * 0.6;
  if (c > 0.24 && !calmly) for (let j = 0; j < 4; j++) {     // the ribbons wind up from the tread; a bright pulse runs up each
    const R = j === 3 ? VIO : ICE, len = ease((c - 0.24) / 0.36), a0 = e.phi * 0.8 + (j * PI2) / 4, tw = 5.4 + 3 * c, m = 46; let px = null;
    for (let i = 0; i <= m * len; i++) { const u = i / m, a = a0 - u * tw, s = sin(a), r = wide(u) * K * 0.94, X = round(cos(a) * r), Y = round(u * H - s * r * 0.17); if (px === null) px = X;
      if (s > 0 === front) { const p = (u * 2.2 - e.phi * 0.16 + j * 0.31) % 1, hot = p < 0 ? p + 1 : p, edge = min(1, (len * m - i) / 5, (i + 1) / 4), th = max(1, round((front ? 3 : 2) * edge)), lvl = (front ? 4 : 2) + (hot > 0.72 ? 2 : hot > 0.5 ? 1 : 0); ctx.fillStyle = R[min(6, lvl)]; ctx.fillRect(x + min(px, X), top - Y - (th >> 1), abs(X - px) + 1, th); }
      px = X; } }
  if (c < 0.42 && !calmly) for (let j = 0; j < 2; j++) {     // at rest two short ribbons go round his ankles, a bright head and a long tail to each: they pass before him under the tread's edge, never over his boots
    const a0 = e.phi * 1.15 * (j ? 0.86 : 1) + j * 2.7, R = j ? VIO : ICE, rr = j ? 37 : 31, hh = j ? 10 : 6, m = 26; let px = null; for (let i = 0; i <= m; i++) { const a = a0 - (i / m) * 1.9, s = sin(a), X = round(cos(a) * rr), Y = round(hh - s * 8); if (px === null) px = X; if (s > 0 === front && !(front && abs(X) < 13 && Y > 0)) { ctx.fillStyle = R[i < 3 ? 6 : i < 9 ? 5 : i < 17 ? 4 : 3]; ctx.fillRect(x + min(px, X), top - Y, max(1, abs(X - px)), i < 12 ? 2 : 1); } px = X; } }
  for (let i = 0; i < n; i++) {
    const s0 = h1(i, 1), life = (h1(i, 2) + e.ris * (0.7 + 0.6 * h1(i, 3))) % 1, u = life < 0 ? life + 1 : life, R = i % 5 === 4 ? VIO : ICE, sp = 0.85 + 0.4 * h1(i, 4), rr = (0.72 + 0.5 * h1(i, 5)) * K, fade = min(1, (1 - u) * 5, u * 9 + 0.3);
    for (let q = 2; q >= 0; q--) { const U = max(0, u - q * dU), a = (e.phi - q * dA) * sp + s0 * PI2 - U * 3, s = sin(a); if (s > 0 !== front) continue; const r = rest ? 30 + 14 * h1(i, 5) : wide(U) * rr, X = round(cos(a) * r), Y = round(U * H - s * r * 0.17); if (rest && front && abs(X) < 15) continue; ctx.fillStyle = R[max(1, min(6, (front ? 6 : 4) - q * 1 - (fade < 0.5 ? 2 : fade < 0.8 ? 1 : 0)))]; if (q === 0 && i % 6 === 0) { ctx.fillRect(x + X - 1, top - Y, 3, 1); ctx.fillRect(x + X, top - Y - 1, 1, 3); } else if (q === 0) ctx.fillRect(x + X - 1, top - Y, 3, front ? 2 : 1); else ctx.fillRect(x + X, top - Y, 4 - q, q === 1 && front ? 2 : 1); } }
  const rn = calmly ? 3 : c > 0.3 ? 9 : 4;                   // the signs come off the band and go up with it
  for (let i = 0; i < rn; i++) { const q = (h1(i, 11) + e.ris * 0.55) % 1, u = q < 0 ? q + 1 : q, a = e.phi * 0.62 + i * 2.4 - u * 2, s = sin(a); if (s > 0 !== front) continue; const r = rest ? 40 : wide(u) * K * 1.16; if (rest && abs(cos(a) * r) < 24) continue; draw(ctx, 'wayfx', `rune_${(i * 5) % 12}_${front ? (u > 0.8 ? 2 : 3) : 1}`, x + cos(a) * r, top - 6 - u * H - s * r * 0.17); }
}
// the line of light he goes up, and comes down: broad where it has still to go, thinning from its foot, with a splash where it stands on the stone
function beam(ctx, e, x, top) {
  if (!e.beam) return; const v = 1 - e.beam, w = 20 * v * v, H = top + 8;
  for (const [k0, k1, c] of [[2, 3, ICE[3]], [1, 2, ICE[5]], [1, -1, WHITE]]) { ctx.fillStyle = c; for (let y = 0; y < H; y += 12) { const near = min(1, y / 70), k = max(1, round(w * k0 * (v > 0.6 ? 1 : 0.3 + 0.7 * near) + k1)); ctx.fillRect(x - (k >> 1), top - y - 12, k, 12); } }
  if (v > 0.25) for (const [r, h, c] of [[21, 2, ICE[4]], [15, 3, ICE[5]], [9, 5, WHITE]]) { const q = round(r * v); ctx.fillStyle = c; ctx.fillRect(x - q, top - h + 1, q * 2 + 1, h); }
  // and the ring it strikes out of the stone, along the tread and off its ends
  const r = round(16 + 90 * (e.beam ** 0.6)), t = max(1, round(5 * v)); if (v <= 0.05) return; ctx.fillStyle = ICE[5]; ctx.fillRect(x - r - 9, top - 1, 9, t); ctx.fillRect(x + r, top - 1, 9, t); ctx.fillStyle = ICE[3]; ctx.fillRect(x - r - 2, top - 1, 9, 1); ctx.fillRect(x + r - 7, top - 1, 9, 1); }
// the instant it shuts: he is one white line, the ribbons are flung out of it as broken spokes, most of them upward, and then there are only their ends
const SPOKES = [[-0.05, 112, 0, 5], [0.3, 54, 1, 3], [0.62, 92, 0, 5], [0.95, 44, 0, 3], [1.24, 70, 1, 4], [1.5, 34, 0, 2], [-0.36, 76, 0, 3], [-0.7, 58, 1, 5], [-1.02, 84, 0, 4], [-1.36, 46, 0, 3]];   // [turn from straight up, how far, violet?, how broad at the root]
function flash(ctx, e, x, top) {
  const age = 7 - e.hot, my = top - 32, open = age < 1 ? 0.45 : age < 2 ? 0.85 : 1, gone = max(0, (age - 1) / 6);
  for (const [a, len, v, broad] of SPOKES) { const R = v ? VIO : ICE, L = len * open, from = len * gone, dx = sin(a), dy = -cos(a);
    for (let r = max(6, from); r < L; r += 2) { const u = r / L, br = h1(round(r / 9), len); if (br < 0.2 && u > 0.45) continue; const w = max(1, round((1 - u) ** 0.8 * (age < 2 ? broad + 1 : broad))), bend = sin(u * 2.4) * 7 * (a < 0 ? -1 : 1), X = round(x + dx * r + bend * abs(dy)), Y = round(my + dy * r * (dy > 0 ? 0.6 : 1)); if (Y > top) continue; ctx.fillStyle = age < 2 && u < (v ? 0.2 : 0.5) ? WHITE : R[u < 0.4 ? 6 : u < 0.75 ? 5 : 4]; ctx.fillRect(X - (w >> 1), Y - (w >> 1), w, w); } }
  if (age < 4) for (const [w, h, c] of [[9, 34, ICE[5]], [6, 38, ICE[6]], [3, 44, WHITE]]) { const k = age < 1 ? 0.6 : age < 2 ? 1.5 : 1 - (age - 2) * 0.35; ctx.fillStyle = c; for (let y = -h; y <= 32; y += 4) { const q = y < 0 ? 1 + y / h : 1 - (y / 32) * 0.4, n = round(w * k * q * (0.8 + 0.5 * h1(y, 9))); if (n > 0) ctx.fillRect(x - n, my + y, n * 2 + 1, 4); } }
}
