// The castle's great machines, where they move: drawn for src/gins.js, which times them and says what they do to him.
//   orrery   { x, y, arms: [[row, reach, T, ph, world], ...] }   the great orrery: x its post's middle (tiles), y the row its drum's top is level with; an arm goes round the post
//            in T ticks (either way), `reach` px long, with a world under a brass dish at its end, and he can stand on the dish wherever it is. The arms that are behind the post
//            pass behind it, those before it before
//   press with look 'beam'     the wine press: a whole oak on a pin at its heel, hauled up by its far end on a rope and let fall; the platen it drives
//   press with look 'hammer'   the drop hammer: an iron tup on an oak board, between rolls that lift it and let it go; sparks where it strikes
// Pictures: the lazy packs `machines` and `oakbeam` (tools/art/packs/machines.mjs), what stands still in the room's own.
import { G } from './state.js';
import { TILE } from './rooms.js';
import { ART, draw } from './assets.js';
import { spawnFx, debris } from './fx.js';
import { sfx } from './audio.js';
const { round, max, min, abs } = Math;
export const PACK = { hammer: 'machines', beam: 'oakbeam' };
const pic = (c, a, n, x, y, flip) => { if (!ART.atlases[a]?.frames[n]) return false; draw(c, a, n, x, y, flip); return true; }, R = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

const BRASS = ['#140d1f', '#e8c56a', '#b58d3e', '#7a5426'];
// (depths: what each arm's z was reckoned at in place(), src/gindefs.js)
export function drawOrrery(c, g, cx, cy) {
  const X = round(g.x * TILE) - cx, F = g.y * TILE - cy; if (X < -240 || X > G.ww + 240) return;
  const arm = (k) => { const [, reach, , , w] = g.arms[k], d = g.decks[k], x = round(d.x0) - cx, y = round(d.y) - cy, m = x + (g.w * TILE) / 2, s = m < X ? -1 : 1, L = abs(m - X); if (y < -60 || y > G.wh + 60) return;
    if (L > 14) { const a = min(X, m), n = L - 8, x0 = s > 0 ? a : a + 8; if (L > 40) pic(c, 'machines', 'strut', X, y + 8, s < 0); R(c, BRASS[0], x0, y + 5, n, 5); R(c, BRASS[2], x0, y + 6, n, 3); R(c, BRASS[1], x0, y + 6, n, 1); R(c, BRASS[3], x0, y + 8, n, 1); }
    if (!pic(c, 'machines', 'world_' + w, x, y)) { R(c, BRASS[0], x, y, g.w * TILE, 6); R(c, BRASS[2], x + 1, y + 1, g.w * TILE - 2, 4); } };
  const L = g.arms.map((_, k) => k); L.filter((k) => g.zs[k] < 0).forEach(arm); pic(c, 'machines', 'post', X, F); L.filter((k) => g.zs[k] >= 0).forEach(arm);
}
const HOT = ['#fff0b0', '#ffc23c', '#f0761e', '#c83a0c'], MUST = ['#5a1226', '#8e1c34', '#c23a4e'], BILGE = ['#2a4668', '#5a86ac', '#a8c8dc'], must = () => (G.room && G.room.area === 'mines' ? BILGE : MUST);   // wine in the vaults, water in the mine
// what the blow throws up (src/gins.js, the tick it lands)
export function pressLands(g, x, y) {
  const w = g.w * TILE; if (g.look === 'hammer') { g.hot = 70; sfx('anvil'); sfx('slam'); G.shake = max(G.shake, 4); for (const s of [-1, 1]) { spawnFx('spark', x + s * 26, y - 4); debris(x + s * 24, y - 3, 7, HOT); } return true; }
  if (g.look === 'beam') { sfx('slam'); sfx('splash'); G.shake = max(G.shake, 6); for (const s of [-1, 1]) debris(x + s * (w / 2 - 8), y - 2, 8, must()); spawnFx('dust', x - w / 2, y + 60, { front: true }); return true; }
  return false;
}
export const toneFor = (g) => (g.look === 'beam' ? must() : g.look === 'hammer' ? HOT : null);
const IRON = ['#8a94b4', '#5a6484', '#3b4664'];
// u: how far down it is, 0 to 1; quake: a px of trembling before it falls; rope(x0, y0, x1, y1): a line of the gins' own links
export function drawPress(c, g, u, quake, cx, cy, rope) {
  const y1 = g.y1 * TILE, y0 = g.y0 * TILE, m = round((g.x + g.w / 2) * TILE) - cx, n = 30, i = max(0, min(n, round(u * n))), y = round(y0 + (y1 - (g.look === 'hammer' ? 7 : 0) - y0) * (g.look === 'beam' ? i / n : u)) - cy + quake;   // (the tup stops on the billet; beam and platen go by the same step)
  if (g.look === 'hammer') {
    if (g.hot > 0) g.hot--; const top = g.vault + 26 - cy; c.save(); c.beginPath(); c.rect(m - 12, top, 24, max(0, y - 40 - top)); c.clip(); for (let Y = y - 72; Y > top - 34; Y -= 32) { c.save(); c.beginPath(); c.rect(m - 9, Y, 18, 32); c.clip(); pic(c, 'machines', 'board', m, Y - 16); c.restore(); } c.restore();   // (its middle half: no end of it shows)
    if (!pic(c, 'machines', g.hot > 0 ? 'tup_1' : 'tup_0', m, y)) R(c, '#3b4664', m - 32, y - 46, 64, 46); return true;
  }
  const A = ART.atlases.oakbeam, pin = [m + 146, y1 - cy - 80]; if (!A?.frames.beam_0) { R(c, '#653c22', m - 52, y - 40, 104, 40); return true; }   // (tools/art/gins/machines.mjs: the pin stands ARM px off the cage, and this far over it)
  const [tx, ty] = A.tips[i], ex = pin[0] + tx, ey = pin[1] + ty + quake; pic(c, 'oakbeam', must() === BILGE ? 'platen_w' : 'platen', m, y);
  pic(c, 'oakbeam', 'stone', ex, ey - 6); pic(c, 'oakbeam', 'beam_' + i, pin[0], pin[1] + quake); { const by = pin[1] + round((ty * 146) / 252) + quake; for (const s of [-1, 1]) { const x = m + s * 11 - 2; R(c, '#140d1f', x, by - 10, 5, y - 34 - by + 10); R(c, IRON[1], x + 1, by - 9, 3, y - 36 - by + 10); R(c, IRON[0], x + 1, by - 9, 1, y - 36 - by + 10); for (const Y of [by - 6, y - 40]) { R(c, '#140d1f', x - 1, Y - 1, 7, 5); R(c, IRON[0], x, Y, 5, 1); R(c, IRON[2], x, Y + 1, 5, 2); } } }   // the two irons it carries the platen by
  rope(g.haul * TILE - cx, g.vault + 14 - cy, ex, ey - 18); return true;
}
