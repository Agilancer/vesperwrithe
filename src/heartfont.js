// The Weeping Sun. Each land has its own guard and basin. The shared lazy
// pack and save.heart keep their old keys so existing journeys still work.
import { drawSun } from './weepingsun.js';
import { G } from './state.js';
import { ART, draw, need } from './assets.js';
import { roomLv, CASTLE_LV } from './castle.js';
import { sfx } from './audio.js';
import { still } from './wayring.js';

export const FONT = { SUN: 79, OPEN: 8, LIP: { castle: [38, 24], city: [36, 21], woods: [34, 17], town: [44, 24] }, SIGN: { castle: [9, 5, 36], city: [9, 5, 33], woods: [5, 6, 29], town: [9, 5, 41] } };   // as the painter's
const GOLD = ['#3b2010','#a8721c','#f47a18','#ffc23c','#fff3a8','#ffffff'], { sin, abs, min, max, round, floor, PI } = Math, clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const NEAR = 100;
export const fontLand = (r = G.room) => (!r ? 'castle' : r.town ? 'town' : r.area === 'woods' ? 'woods' : roomLv(r) >= CASTLE_LV ? 'castle' : 'city');
const packOf = (l) => (l === 'castle' ? 'heartfont' : 'heartfont_' + l), has = (p, n) => ART.atlases[p] && ART.atlases[p].frames[n];
// the pictures of the fonts in these rooms, asked for as he comes to the door of one (src/world.js enterRoom), so none is bare when he walks in
export const fontPack = (r) => packOf(fontLand(r)), needFonts = (rooms) => { for (const r of rooms) if (r && r.ents && r.ents.some((e) => e.type === 'save')) { need(fontPack(r)); need('bloodglass'); } };
const holds = (e) => !!G.save && G.save.heart === (e.id || G.roomId);

// ---------------------------------------------------------------- each tick
function fresh(e) {
  if (e.o !== undefined) return;
  const mine = holds(e);
  Object.assign(e, { o: mine ? 0.3 : 0, vo: 0, w: mine ? 9 : 0, goldTime: 0,
    sunAge: -1, burn: 0, give: 0, gone: 0, knee: 0, flow: 0, way: 0 });
}
export function stepFont(e, p, busy) {
  fresh(e); need(packOf(fontLand())); need('bloodglass'); const mine = holds(e), d = abs(p.x - e.x), dy = abs(p.y - e.y), by = d < NEAR && dy < 40 && !p.dead;
  const want = by || busy ? 1 : mine ? 0.3 : 0; if (want === 1 && !e.by) { e.by = true; need('hero_moves'); if (e.o < 0.6) sfx('fontWake'); } else if (want < 1 && e.by && (d > NEAR + 14 || dy > 56 || p.dead)) { e.by = false; sfx('fontShut'); }
  e.vo = (e.vo + ((e.by ? 1 : want) - e.o) * 0.014) * 0.86; e.o = clamp01(e.o + e.vo);   // it has weight: slow to start, and it settles
  if (!busy) {
    e.w = mine ? 9 : max(0, e.w - 0.2);
    e.give = e.gone = e.knee = e.flow = e.way = 0;
    e.sunAge = -1;
  }
  if (e.burn > 0) e.burn--;
  if (!still()) {
    // Integrate on the simulation tick, never in either of the two drawing passes.
    const speed = 1 - 2 * ease(e.sunAge / 0.28) * (1 - ease((e.sunAge - 2) / 0.28));
    const before = e.goldTime;
    e.goldTime += speed / 60;
    if (!busy && d < NEAR && abs(p.y - e.y) < 40 && floor((before-0.56)/2) < floor((e.goldTime-0.56)/2)) sfx('dripClear', { raw: true, vol: 0.25, rate: 1.1 });
  }
}

// ---------------------------------------------------------------- the rite's hand on it (src/shrines.js): t from 0 to 1 all through
// (the threads run from `gone` to `give`, both told from the end they set out from: they reach across, and then their tail follows them over)
const runs = () => (still() ? 0 : 1), ease = (v) => { const q = clamp01(v); return q * q * (3 - 2 * q); };
export function giveTo(e, t) { fresh(e); e.give = min(1, t * 2.2); e.gone = 0; e.knee = ease((t - 0.08) / 0.3); e.way = 1; e.flow += 0.5 * runs(); }
export function holdBreath(e) { e.gone = min(1, e.gone + 0.14); e.flow += 0.5 * runs(); }
export function burn(e) { e.burn = 26; e.w = 0; e.give = 0; }
export function giveBack(e, t) { e.way = -1; e.give = min(1, t / 0.16); e.gone = clamp01((t - 0.84) / 0.16); e.knee = 1; e.flow -= 0.62 * runs(); e.w = max(e.w, min(9, t * 12)); }

// ---------------------------------------------------------------- drawn
const R = (ctx, c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(round(x), round(y), w, h); };
const corona = (ctx, x, y, k) => draw(ctx, 'bloodglass', 'sun_' + k, x, y);
export function drawFont(ctx, e, cx, cy, again = false) {
  fresh(e); const l = fontLand(), pack = packOf(l), X = e.x - cx, y = e.y - cy; if (!has(pack, 'body_0')) return; const x = round(X), calm = still(), k = min(FONT.OPEN - 1, floor(e.o * (FONT.OPEN - 0.01)));
  if (!again && l === 'castle' && G.room.kind === 'save') draw(ctx, pack, 'apse', X, y);
  const [lip, span] = FONT.LIP[l];
  draw(ctx, pack, 'body_' + (e.burn > 0 ? 3 : e.o > .5 ? 2 : holds(e) ? 1 : 0), X, y);
  // the signs on its lip, as many as are written
  if (e.w > 0.5 && has('bloodglass', 'sign_0_0')) { const [n, pitch, h] = FONT.SIGN[l], w = e.w / 9 * n; for (let i = 0; i < n && i < w; i++) draw(ctx, 'bloodglass', `sign_${i}_${e.way < 0 && w - i < 2 ? 2 : e.o > 0.4 ? 1 : 0}`, x + round((i - (n - 1) / 2) * pitch) - 1, y - h); }
  if (has(pack, 'back_' + k)) draw(ctx, pack, 'back_' + k, X, y);
  if (has('bloodglass', 'sun_0')) {
    drawSun(ctx, x, y - FONT.SUN, y - lip, span - 3, .42, calm ? 0 : (e.t || 0) / 60,
      calm ? -1 : e.sunAge, calm ? 0 : e.goldTime, corona);
  }
  if (has(pack, 'front_' + k)) draw(ctx, pack, 'front_' + k, X, y); }
// Three strands of gold cross between Straker and the eclipse.
export function drawGift(ctx, e, cx, cy) { const p = G.player; if (!e || !e.give || !p) return;
  if (e.way < 0 && !G.enemies.some((f) => !f.dead && abs(f.x - e.x) < 110 && abs(f.y - e.y) < 150)) { const x = round(p.x - cx + p.face * 16); ctx.save(); ctx.beginPath(); ctx.rect(p.face > 0 ? x : x - 140, round(e.y - cy) - 160, 140, 170); ctx.clip(); drawFont(ctx, e, cx, cy, true); ctx.restore(); }   // (the rose window of his oath opens BEHIND the font: what stands past his sword is laid over it again. Never over a foe who has come between: he must be seen)
  const ax = p.x + p.face * 5 - cx, ay = p.y - 40 + 7 * e.knee - cy, bx = e.x - p.face * 13 - cx, by = e.y - FONT.SUN + 3 - cy, N = 30, C = e.way > 0 ? [1, 2, 3] : [3, 4, 5];
  for (let s = 0; s < 3; s++) for (let i = 0; i <= N; i++) { const u = i / N, q = e.way > 0 ? u : 1 - u; if (q > e.give || q < e.gone) continue; const m = sin(u * PI), v = sin(u * 7 + s * 2.09 + (still() ? 0 : e.flow * 0.22)), f = (((i - floor(e.flow) + s * 3) % 8) + 8) % 8;
    const X = ax + (bx - ax) * u, Y = ay + (by - ay) * u - 9 * m + v * 7 * m; R(ctx, GOLD[f < 2 ? C[2] : f < 6 ? C[1] : C[0]], X, Y, 2, f < 2 ? 3 : 2); } }
