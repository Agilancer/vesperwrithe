// The Wayring: the platform he stands on to be carried across the land (art: tools/art/wayring.mjs, the lazy packs
// `wayring`, `wayring_town`, `wayring_woods` and `wayfx`). It is a platform and nothing else: nothing stands behind him.
//   Asleep, a round table of stone lies sunk in its seat with a dark band of signs about its rim. He steps up: it lifts on
//   its own cold light, the band turns, rays stand up off its edge and sparks go round his ankles. He goes: the sparks,
//   four ribbons of light and the signs themselves are drawn up round him in a STORM, faster and tighter, he flickers in
//   and out of it, it shuts on him in one hard flash, and a line of light goes up. On the far platform the same is run
//   BACKWARDS: the line comes down, the flash opens, and the storm unwinds and sinks into the stone.
// One number tells the storm, `e.c` (0 still, 0.2 he stands on it, 1 it shuts on him); `e.phi` is how far round it has gone and
// `e.ris` how far up, so running it backwards is only turning those back. src/shrines.js holds the rites' clock (`stormTo`).
import { G } from './state.js';
import { ART, draw, need, swept } from './assets.js';
import { sfx } from './audio.js';
import { needViews } from './ringviews.js';

export const WAY = { TREAD: 16, RISE: 12, STEP: 3, STEP2: 7, TABLE: 49, SEAT: 61, SEAT2: 55, BAND: 8, RB: 43 };   // as the painter's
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
    if (on && !e.on) sfx('wayWake'); e.on = on; e.beam = 0;
    e.c += ((on ? 0.2 : 0) - e.c) * (on ? 0.05 : 0.08); if (e.c < 0.004) e.c = 0;
    const want = on ? WAY.RISE + sin(e.t * 0.06) * 1.2 : near ? 1.6 : 0; e.vup = ((e.vup || 0) + (want - e.up) * 0.045) * 0.78; e.up = max(0, e.up + e.vup);   // it comes up with a little weight, and rides there
    e.lv += ((on ? 2 : near ? 1 : 0.3) - e.lv) * 0.08; turnBy(e, 1);
  }
  return on; }
const turnBy = (e, way) => { const c = e.c; e.turn += way * (c > 0 ? 0.012 + 0.16 * min(1, c * 1.1) : e.lv > 0.7 ? 0.004 : 0); e.phi += way * (0.035 + 0.36 * c ** 1.4); e.ris += way * (0.006 + 0.036 * c); };
// the rites' clock: how strong the storm is, how much of the line of light stands (0 to 1), and which way it runs
export function stormTo(e, c, beam, way) { fresh(e); e.c = c; e.beam = beam; turnBy(e, way); e.lv = beam > 0 && way > 0 ? 3 * (1 - beam) : 2 + min(1, c * 1.4); const want = beam > 0 ? WAY.RISE * (way > 0 ? 1 - beam : 0.4) : WAY.RISE + 4 * c; e.up += (want - e.up) * 0.3; e.vup = 0; }
// what is seen of him while it takes him: null as he is, a colour (he is light), or 'off'
export function flicker(c, k) { if (still()) return c > 0.8 ? ICE[6] : null; const f = (c - 0.42) / 0.58; if (f <= 0) return null; const q = (k * (0.07 + 0.2 * f)) % 1; return q < 0.12 + 0.42 * f ? 'off' : q < 0.3 + 0.62 * f ? (f > 0.6 ? WHITE : ICE[5]) : null; }

// ---------------------------------------------------------------- the drawing
// a soft light over the tread, in hard dithered steps (as a flame's is: src/fx.js); cached by its size, emptied at the room's door
const pools = new Map(); swept(() => pools.clear());
function pool(ctx, x, y, rx, ry, lo, hi) {
  const par = (round(x) + round(y)) & 1, key = [rx, ry, lo, hi, par].join(); let c = pools.get(key);
  if (!c) { c = document.createElement('canvas'); c.width = rx * 2 + 1; c.height = ry + 1; const g = c.getContext('2d'); for (let j = 0; j <= ry; j++) for (let i = 0; i <= rx * 2; i++) { const d = Math.hypot((i - rx) / rx, (ry - j) / ry); if (d > 1 || (i + j + par) & 1 || (d > 0.66 && (i + ((i + j) >> 1)) & 1)) continue; g.fillStyle = d < 0.36 ? hi : lo; g.fillRect(i, j, 1, 1); } pools.set(key, c); }
  ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(c, round(x) - rx, round(y) - ry); ctx.globalCompositeOperation = 'source-over'; }

export function drawWay(ctx, e, cx, cy) {
  fresh(e); const x = round(e.x - cx), y = round(e.y - cy), L = land();
  if (!ART.atlases[L] || !ART.atlases.wayfx) { ctx.fillStyle = '#4c4f76'; ctx.fillRect(x - 49, y - 16, 98, 4); ctx.fillStyle = '#2a2a44'; ctx.fillRect(x - 55, y - 7, 110, 7); return; }
  const up = round(e.up), top = y - WAY.TREAD - up, lv = max(0, min(3, round(e.lv))), t = e.t || 0, busy = e.c > 0.25;
  if (e.c > 0.02 || e.beam) glowBack(ctx, e, x, top);
  // the light it rides on, in the gap: brightest at the middle of the seat
  if (up > 2) for (let k = 0; k <= up; k++) { const u = k / up, yy = y - WAY.STEP2 - 1 - k, w = round((44 - u * 7) * min(1, up / 8)), b = lv > 2 ? 1 : 0; ctx.fillStyle = ICE[1 + b]; ctx.fillRect(x - w, yy, w * 2, 1); if (u < 0.75) { ctx.fillStyle = ICE[2 + b]; ctx.fillRect(x - w + 9, yy, w * 2 - 18, 1); } if (u < 0.4) { ctx.fillStyle = ICE[4 + b]; ctx.fillRect(x - w + 22, yy, w * 2 - 44, 1); } }
  ctx.save(); ctx.beginPath(); ctx.rect(x - 70, top - 40, 140, y - top + 40); ctx.clip();   // (asleep, its teeth are down in the seat)
  draw(ctx, L, 'table_' + lv, x, top);
  for (let k = 0; k < 16; k++) { const a = e.turn + (k / 16) * PI2, c = cos(a); if (c > 0.14) draw(ctx, 'wayfx', `sign_${k % 12}_${c > 0.7 ? 5 : c > 0.36 ? 3 : 1}_${lv}`, x + round(sin(a) * WAY.RB), top + WAY.BAND); }
  draw(ctx, L, 'clasp_' + lv, x, top); ctx.restore();
  draw(ctx, L, 'seat_' + lv, x, y);
  // the light runs off the seat's edge and down its steps: short bars that slide outward and thin away
  if (up > 4 && !still()) for (let k = 0; k < 10; k++) { const s = k & 1 ? 1 : -1, u = (t * (busy ? 0.034 : 0.014) + h1(k, 5)) % 1, X = 40 + u * (busy ? 46 : 30), w = max(1, round((1 - u) * 8)), Y = X > WAY.SEAT ? 1 : X > WAY.SEAT2 ? WAY.STEP + 1 : WAY.STEP2 + 1; ctx.fillStyle = ICE[u < 0.25 ? 5 : u < 0.55 ? 4 : 3]; ctx.fillRect(s > 0 ? x + round(X) : x - round(X) - w, y - Y, w, 1); }
  // chips of stone, that lift off the seat and ride round it
  if (e.c > 0.05 && !still()) for (let k = 0; k < 6; k++) { const a = e.phi * 0.35 + k * 1.047, s = sin(a), q = min(1, e.c * 6); if (s > -0.15) draw(ctx, 'wayfx', 'chip_' + (k & 3), x + cos(a) * (64 + 5 * h1(k, 2)), y - 4 - q * (9 + 5 * h1(k, 3)) + s * 3); }
}
// behind him: the glow over the tread, the rays off its far rim, the far side of the storm
function glowBack(ctx, e, x, top) {
  const g = min(1, e.c * 5) * (1 - e.beam), k = still() ? 1 : 0.93 + 0.07 * sin(e.t * 0.3), big = e.c > 0.3 ? min(1, (e.c - 0.3) / 0.5) : 0;
  if (g > 0.15) pool(ctx, x, top + 1, 2 * round((44 + big * 14) * g * k / 2), 4 * round((26 + big * 40) * g * k / 4), ICE[1], ICE[2]);
  rays(ctx, e, x, top, false); storm(ctx, e, x, top, false); beam(ctx, e, x, top); }
export function drawWayFront(ctx, e, cx, cy) { if (e.c === undefined || (e.c < 0.02 && !e.beam) || !ART.atlases.wayfx) return; const x = round(e.x - cx), top = round(e.y - cy) - WAY.TREAD - round(e.up); rays(ctx, e, x, top, true); storm(ctx, e, x, top, true); if (e.hot > 0) flash(ctx, e, x, top); }
// rays that stand up off the rim, each rising and sinking in its own time
function rays(ctx, e, x, top, front) {
  const g = min(1, e.c * 5) * (1 - e.beam), n = front ? 7 : 12, T = still() ? 40 : e.t; if (g < 0.1) return;
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n * 2 - 1, X = x + round(u * (front ? 45 : 40)), q = max(0, sin(T * (0.05 + 0.03 * h1(k, front ? 7 : 8)) + k * 2.4)), h = round(g * (4 + q * (front ? 13 : 30) * (1 + e.c)) * (front ? 1 : 1 - 0.4 * u * u)), w = !front && k % 3 === 1 ? 2 : 1; if (h < 4) continue;
    ctx.fillStyle = ICE[2]; ctx.fillRect(X, top - h, w, ceil(h * 0.4)); ctx.fillStyle = ICE[3]; ctx.fillRect(X, top - ceil(h * 0.62), w, ceil(h * 0.34)); ctx.fillStyle = ICE[5]; ctx.fillRect(X, top - ceil(h * 0.3), w, ceil(h * 0.3)); } }

// the storm: sparks with tails, four ribbons and the signs, all on one winding; the half of it nearer the eye is drawn over him
const HIGH = (c) => 16 + 94 * ease((c - 0.1) / 0.5), TIGHT = (c) => (0.45 + 0.55 * ease(c / 0.45)) * (c > 0.8 ? 1 - 0.86 * ((c - 0.8) / 0.2) ** 1.6 : 1);
const wide = (u) => 25 + 15 * u + 5 * sin(u * 7);            // narrower at his boots than over his head
function storm(ctx, e, x, top, front) {
  const c = e.c, H = HIGH(c), K = TIGHT(c), calmly = still(), n = calmly ? 14 : round(26 + 84 * min(1, c * 1.5)), g = min(1, c * 7); if (g < 0.1 || (e.beam && e.beam > 0.5)) return;
  const dA = 0.1 + 0.22 * c, dU = (0.012 + 0.05 * c) * 0.6;
  if (c > 0.24 && !calmly) for (let j = 0; j < 4; j++) {     // the ribbons wind up from the tread; a bright pulse runs up each
    const R = j === 3 ? VIO : ICE, len = ease((c - 0.24) / 0.36), a0 = e.phi * 0.8 + (j * PI2) / 4, tw = 5.4 + 3 * c, m = 46; let px = null;
    for (let i = 0; i <= m * len; i++) { const u = i / m, a = a0 - u * tw, s = sin(a), r = wide(u) * K * 0.94, X = round(cos(a) * r), Y = round(u * H - s * r * 0.17); if (px === null) px = X;
      if (s > 0 === front) { const p = (u * 2.2 - e.phi * 0.16 + j * 0.31) % 1, hot = p < 0 ? p + 1 : p, edge = min(1, (len * m - i) / 5, (i + 1) / 4), th = max(1, round((front ? 3 : 2) * edge)), lvl = (front ? 4 : 2) + (hot > 0.72 ? 2 : hot > 0.5 ? 1 : 0); ctx.fillStyle = R[min(6, lvl)]; ctx.fillRect(x + min(px, X), top - Y - (th >> 1), abs(X - px) + 1, th); }
      px = X; } }
  for (let i = 0; i < n; i++) {
    const s0 = h1(i, 1), life = (h1(i, 2) + e.ris * (0.7 + 0.6 * h1(i, 3))) % 1, u = life < 0 ? life + 1 : life, R = i % 5 === 4 ? VIO : ICE, sp = 0.85 + 0.4 * h1(i, 4), rr = (0.72 + 0.5 * h1(i, 5)) * K, fade = min(1, (1 - u) * 5, u * 9 + 0.3);
    for (let q = 2; q >= 0; q--) { const U = max(0, u - q * dU), a = (e.phi - q * dA) * sp + s0 * PI2 - U * 3, s = sin(a); if (s > 0 !== front) continue; const r = wide(U) * rr, X = round(cos(a) * r), Y = round(U * H - s * r * 0.17); ctx.fillStyle = R[max(1, min(6, (front ? 6 : 4) - q * 1 - (fade < 0.5 ? 2 : fade < 0.8 ? 1 : 0)))]; if (q === 0) { ctx.fillRect(x + X - 1, top - Y, 3, 1); ctx.fillRect(x + X, top - Y - 1, 1, 3); } else ctx.fillRect(x + X, top - Y, 4 - q, q === 1 && front ? 2 : 1); } }
  const rn = calmly ? 3 : c > 0.3 ? 9 : 4;                   // the signs come off the band and go up with it
  for (let i = 0; i < rn; i++) { const q = (h1(i, 11) + e.ris * 0.55) % 1, u = q < 0 ? q + 1 : q, a = e.phi * 0.62 + i * 2.4 - u * 2, s = sin(a); if (s > 0 !== front) continue; const r = wide(u) * K * 1.16; draw(ctx, 'wayfx', `rune_${(i * 5) % 12}_${front ? (u > 0.8 ? 2 : 3) : 1}`, x + cos(a) * r, top - 6 - u * H - s * r * 0.17); }
}
// the line of light he goes up, and comes down
function beam(ctx, e, x, top) { if (!e.beam) return; const v = 1 - e.beam, w = round(20 * v * v), H = top + 8; for (const [k, c] of [[w * 2 + 3, ICE[3]], [w + 2, ICE[5]], [max(1, w - 1), WHITE]]) { ctx.fillStyle = c; ctx.fillRect(x - (k >> 1), -8, k, H); }
  // and the ring it strikes out of the stone, along the tread and off its ends
  const r = round(16 + 90 * (e.beam ** 0.6)), t = max(1, round(5 * v)); ctx.fillStyle = ICE[5]; ctx.fillRect(x - r - 9, top - 1, 9, t); ctx.fillRect(x + r, top - 1, 9, t); ctx.fillStyle = ICE[3]; ctx.fillRect(x - r - 2, top - 1, 9, 1); ctx.fillRect(x + r - 7, top - 1, 9, 1); }
// the instant it shuts: a hard star of light, two ticks of it whole
function flash(ctx, e, x, top) { const k = e.hot / 7, my = top - 36, w = round(24 * k), l = round(70 * k), V = round(110 * k); for (const [a, b, d, c] of [[w + 3, l, V, ICE[4]], [w, l - 10, V - 14, ICE[6]], [max(1, w - 7), l - 24, V - 30, WHITE]]) { ctx.fillStyle = c; if (a <= 0) continue;
    for (let y = -d; y <= min(d, 34); y += 2) { const q = 1 - abs(y) / max(1, d), h = round(a * q * q); ctx.fillRect(x - h, my + y, h * 2 + 1, 2); } if (b > 0) for (let i = 0; i < 5; i++) { const q = round(b * (1 - i / 5)); ctx.fillRect(x - q, my - i, q * 2 + 1, 1 + i * 2); } } }
