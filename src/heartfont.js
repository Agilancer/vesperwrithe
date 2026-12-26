// The Heartfont, where his journey is written and he is made whole (art: tools/art/heartfont.mjs, the lazy packs `heartfont`,
// `heartfont_city`, `heartfont_woods`, `heartfont_town` and `bloodglass`). A heart of blood-glass hangs over a font, beating, and
// the font's blood goes UP to it: drops climb round it and in at the great vessels it was cut from.
//   Nobody by: its guard is shut on it, there is little in it, and it beats slowly. He comes: the guard OPENS (the castle's iron
//   ribs, the city's fist, the wood's briar, Bellmourn's cover of leaves), it beats faster and the blood climbs thick.
//   He rests: three threads of his own blood go across to it and it fills; it holds one beat; it burns white, the signs round the
//   font's lip are written one after another, and the threads run the other way and give him back to himself.
//   The heart that holds his place (save.heart) stays full, with its signs lit and its guard ajar, till he rests at another.
// One number tells the guard, `e.o` (0 shut, 1 open); `e.f` is how full the heart is and `e.w` how many signs are written.
// src/shrines.js keeps the rite's clock (`giveTo`, `burn`, `giveBack`); every colour is a master ramp's, nothing is a lone pixel.
import { G } from './state.js';
import { ART, draw, need } from './assets.js';
import { roomLv, CASTLE_LV } from './castle.js';
import { sfx } from './audio.js';
import { still } from './wayring.js';

export const FONT = { HEART: 70, OPEN: 8, FULL: 8, TOP: 94, LIP: { castle: [38, 24], city: [36, 21], woods: [34, 17], town: [44, 24] }, SIGN: { castle: [9, 5, 36], city: [9, 5, 33], woods: [5, 6, 29], town: [9, 5, 41] } };   // as the painter's; TOP: the mouth of the great vessel
const BLOOD = ['#2a0410', '#5e0818', '#981020', '#d42a2a', '#ff7a6a', '#ffe3c6'], { sin, cos, abs, min, max, round, floor, PI } = Math, clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const NEAR = 100, LISTEN = 230;
export const fontLand = (r = G.room) => (!r ? 'castle' : r.town ? 'town' : r.area === 'woods' ? 'woods' : roomLv(r) >= CASTLE_LV ? 'castle' : 'city');
const N_DROPS = 14, packOf = (l) => (l === 'castle' ? 'heartfont' : 'heartfont_' + l), has = (p, n) => ART.atlases[p] && ART.atlases[p].frames[n];
// the pictures of the fonts in these rooms, asked for as he comes to the door of one (src/world.js enterRoom), so none is bare when he walks in
export const fontPack = (r) => packOf(fontLand(r)), needFonts = (rooms) => { for (const r of rooms) if (r && r.ents && r.ents.some((e) => e.type === 'save')) { need(fontPack(r)); need('bloodglass'); } };
const holds = (e) => !!G.save && G.save.heart === (e.id || G.roomId);

// ---------------------------------------------------------------- each tick
const fresh = (e) => { if (e.o === undefined) { const m = holds(e); Object.assign(e, { o: m ? 0.3 : 0, vo: 0, f: m ? 1 : 0.32, w: m ? 9 : 0, ph: 0, bt: 40, burn: 0, give: 0, gone: 0, knee: 0, flow: 0, way: 0, rip: 99 }); e.on = Array.from({ length: N_DROPS }, (_, i) => i < rising(e)); } };
const rising = (e) => 3 + round(9 * e.o) + (e.way ? 2 : 0);   // how many drops are on their way up
export function stepFont(e, p, busy) {
  fresh(e); need(packOf(fontLand())); need('bloodglass'); const mine = holds(e), d = abs(p.x - e.x), dy = abs(p.y - e.y), by = d < NEAR && dy < 40 && !p.dead;
  const want = by || busy ? 1 : mine ? 0.3 : 0; if (want === 1 && !e.by) { e.by = true; need('hero_moves'); if (e.o < 0.6) sfx('fontWake'); } else if (want < 1 && e.by && (d > NEAR + 14 || dy > 56 || p.dead)) { e.by = false; sfx('fontShut'); }
  e.vo = (e.vo + ((e.by ? 1 : want) - e.o) * 0.014) * 0.86; e.o = clamp01(e.o + e.vo);   // it has weight: slow to start, and it settles
  if (!busy) { e.f += ((mine ? 1 : 0.32 + 0.1 * e.o) - e.f) * 0.03; e.w = mine ? 9 : max(0, e.w - 0.2); e.give = e.gone = e.knee = e.flow = 0; e.way = 0; e.hush = false; e.from = undefined; }
  { const was = e.ph; e.ph += 0.0032 + 0.0042 * e.o + (busy ? 0.006 : 0); for (let i = 0; i < N_DROPS; i++) { const k = ((i * 5) % N_DROPS) / N_DROPS; if (floor(e.ph + k) > floor(was + k)) e.on[i] = i < rising(e); } }   // (a drop joins the rest, or leaves them, only at the font's own blood: never in the air)
  if (e.burn > 0) e.burn--; e.rip++;
  if (!e.hush) { e.bt++; const P = busy ? 30 : e.o > 0.5 ? 52 : 84; if (e.bt >= P) { e.bt = 0; e.rip = 0; if (d < LISTEN && abs(p.y - e.y) < 160) sfx(busy ? 'heartLoud' : d < NEAR ? 'heartNear' : 'heartFar'); } } }
const beatOf = (e) => (e.burn > 10 ? 3 : e.burn > 5 ? 1 : e.burn > 0 ? 2 : still() || e.hush ? 0 : e.bt < 6 ? 1 : e.bt > 9 && e.bt < 15 ? 2 : 0);

// ---------------------------------------------------------------- the rite's hand on it (src/shrines.js): t from 0 to 1 all through
// (the threads run from `gone` to `give`, both told from the end they set out from: they reach across, and then their tail follows them over)
const runs = () => (still() ? 0 : 1), ease = (v) => { const q = clamp01(v); return q * q * (3 - 2 * q); };
export function giveTo(e, t) { fresh(e); e.give = min(1, t * 2.2); e.gone = 0; e.knee = ease((t - 0.08) / 0.3); e.way = 1; e.flow += 0.5 * runs(); e.from ??= e.f; e.f = e.from + (1 - e.from) * clamp01(t * 1.25 - 0.2); }
export function holdBreath(e) { e.hush = true; e.gone = min(1, e.gone + 0.14); e.flow += 0.5 * runs(); e.f = 1; }
export function burn(e) { e.hush = false; e.bt = 0; e.rip = 0; e.burn = 26; e.w = 0; e.f = 1; e.give = 0; e.from = undefined; }
export function giveBack(e, t) { e.way = -1; e.give = min(1, t / 0.16); e.gone = clamp01((t - 0.84) / 0.16); e.knee = 1; e.flow -= 0.62 * runs(); e.w = max(e.w, min(9, t * 12)); }

// ---------------------------------------------------------------- drawn
const R = (ctx, c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(round(x), round(y), w, h); };
// a drop on its way up: off the blood near the rim, round the heart, and in at the mouth of the great vessel. Behind it (z < 0) or before
function drops(ctx, e, x, y, l, front) { if (still()) return; const [lip, r] = FONT.LIP[l], N = N_DROPS;
  for (let i = 0; i < N; i++) { if (!e.on[i]) continue; const k = (i * 5) % N, at = (u) => { const a = k * 2.4 + u * 5.6, s = clamp01(u * 3.4), q = clamp01((u - 0.72) / 0.28), rad = ((r - 5) * (1 - s) + 21 * s) * (1 - q * q); return [cos(a) * rad + 3 * q, lip + (FONT.TOP - lip + 2) * (0.18 * u + 0.82 * u * u * (1.55 - 0.55 * u)), sin(a)]; }, u = (e.ph + k / N) % 1, [a, h, z] = at(u); if (z > 0 !== front) continue;
    const [b, g] = at(max(0, u - 0.022)), X = x + a, Y = y - h; if (u < 0.05) { R(ctx, BLOOD[3], X - 1, Y, 3, 1); continue; } R(ctx, BLOOD[front ? 2 : 1], x + b, y - g, 2, 2); R(ctx, BLOOD[front ? 3 : 2], X, Y - 1, 2, 3); if (front && k % 3 === 0) R(ctx, BLOOD[4], X + 1, Y - 1, 1, 2); } }
export function drawFont(ctx, e, cx, cy, again = false) {
  fresh(e); const l = fontLand(), pack = packOf(l), X = e.x - cx, y = e.y - cy; if (!has(pack, 'body_0')) return; const x = round(X), b = beatOf(e), calm = still(), k = min(FONT.OPEN - 1, floor(e.o * (FONT.OPEN - 0.01)));
  if (!again && l === 'castle' && G.room.kind === 'save') draw(ctx, pack, 'apse', X, y);
  draw(ctx, pack, 'body_' + (e.burn > 0 ? 3 : e.o > 0.5 ? (b ? 2 : 1) : b || holds(e) ? 1 : 0), X, y);
  // the blood in it: at each beat a ring runs out from under the heart to the rim
  const [lip, r] = FONT.LIP[l]; if (!calm && e.rip < 22) { const q = 3 + e.rip * 1.15; if (q < r - 3) for (const s of [-1, 1]) R(ctx, BLOOD[e.rip < 9 ? 4 : 3], x + s * q - (s < 0 ? 3 : 0), y - lip, 3, 1); }
  // the signs on its lip, as many as are written
  if (e.w > 0.5 && has('bloodglass', 'sign_0_0')) { const [n, pitch, h] = FONT.SIGN[l], w = e.w / 9 * n; for (let i = 0; i < n && i < w; i++) draw(ctx, 'bloodglass', `sign_${i}_${e.way < 0 && w - i < 2 ? 2 : e.o > 0.4 ? 1 : 0}`, x + round((i - (n - 1) / 2) * pitch) - 1, y - h); }
  if (has(pack, 'back_' + k)) draw(ctx, pack, 'back_' + k, X, y);
  drops(ctx, e, x, y, l, false);
  if (has('bloodglass', 'heart_0_0')) { const bob = calm ? 0 : round(sin((e.t || 0) * 0.04) * (0.6 + e.o)); draw(ctx, 'bloodglass', `heart_${min(FONT.FULL - 1, round(e.f * (FONT.FULL - 1)))}_${b}`, X, y - FONT.HEART + bob); if (e.burn > 18 && !calm) rays(ctx, x, y - FONT.HEART, 26 - e.burn); }
  drops(ctx, e, x, y, l, true);
  if (has(pack, 'front_' + k)) draw(ctx, pack, 'front_' + k, X, y); }
// when it burns: splinters of its light thrown out of it, no two of a length or evenly set, each one solid, thick where it leaves the glass and run
// out to a point; they are flung, slow, and are used up from the inside
function rays(ctx, x, y, t) { for (let i = 0; i < 13; i++) { const h = ((i * 37 + 11) % 13) / 13, a = ((i + (h - 0.5) * 0.9) / 13) * PI * 2 + 0.2, L = 11 + h * 19, c = cos(a), s = sin(a), r0 = 15 + t * (1.4 + h * 1.1), r1 = 17 + L * min(1, 0.45 + t * 0.2) + t * 1.7; for (let r = r0; r < r1; r++) { const q = (r - r0) / (r1 - r0), w = q < 0.4 ? 3 : q < 0.75 ? 2 : 1, up = abs(c) > abs(s); R(ctx, BLOOD[q < 0.3 ? 5 : q < 0.66 ? 4 : 3], x + c * r - (up ? 0 : w >> 1), y + s * r - (up ? w >> 1 : 0), up ? 1 : w, up ? w : 1); } } }
// three threads of blood between him and it, twined, with the flow in them seen; given (way 1) they are dark, given back they are bright
export function drawGift(ctx, e, cx, cy) { const p = G.player; if (!e || !e.give || !p) return;
  if (e.way < 0 && !G.enemies.some((f) => !f.dead && abs(f.x - e.x) < 110 && abs(f.y - e.y) < 150)) { const x = round(p.x - cx + p.face * 16); ctx.save(); ctx.beginPath(); ctx.rect(p.face > 0 ? x : x - 140, round(e.y - cy) - 160, 140, 170); ctx.clip(); drawFont(ctx, e, cx, cy, true); ctx.restore(); }   // (the rose window of his oath opens BEHIND the font: what stands past his sword is laid over it again. Never over a foe who has come between: he must be seen)
  const ax = p.x + p.face * 5 - cx, ay = p.y - 40 + 7 * e.knee - cy, bx = e.x - p.face * 9 - cx, by = e.y - FONT.HEART + 3 - cy, N = 30, C = e.way > 0 ? [1, 2, 3] : [3, 4, 5];
  for (let s = 0; s < 3; s++) for (let i = 0; i <= N; i++) { const u = i / N, q = e.way > 0 ? u : 1 - u; if (q > e.give || q < e.gone) continue; const m = sin(u * PI), v = sin(u * 7 + s * 2.09 + (still() ? 0 : e.flow * 0.22)), f = (((i - floor(e.flow) + s * 3) % 8) + 8) % 8;
    const X = ax + (bx - ax) * u, Y = ay + (by - ay) * u - 9 * m + v * 7 * m; R(ctx, BLOOD[f < 2 ? C[2] : f < 6 ? C[1] : C[0]], X, Y, 2, f < 2 ? 3 : 2); } }
