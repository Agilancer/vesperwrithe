// The water of the Drowned Quarter (src/areas/sunken.js). One water, at one height, in every room of it: high, or gone out (`save.ebb`), and he sets it
// himself at a sluice wheel. A room says what of it stands in it with `flood(r, bells)` (src/tidelaw.js): the row its face comes to is reckoned from where the
// room lies on the map, so a stair down through three rooms goes down through one water.
//   breath    he walks on the bed of it, slow, and leaps half as high again; his breath is seven bubbles by his head, two seconds each. With none left he is put back where he
//             last drew any, and it costs him. A bell of air (a vault, a diving bell, a cupboard) fills him; so does the Tidebreath, for good
//   sluice    { x, y }   the wheel. UP at it: the tide goes out, or comes in, in every room at once
//   punt      { x, w, y0, y1, look }   what floats: its deck lies on the water between row y0 and row y1 (where it is aground)
//   weir      { x, y0, y1, on = 'hi' }   a gate on a float: down (stone to him) at the tide it is `on`
//   stream    { x0, y0, x1, y1, vx, vy, turns }   a race: it takes him along, or up. Only where there is water. One that `turns` runs the other way when the tide is in
//   dbell     { x0, x1, y, T, ride, waits }   a diving bell that goes by itself along a rail over the bed: keep under it (and, with `ride`, its crown can be stood on; with `waits` it stands at either end till he is under it)
// Pictures: tools/art/packs/tideworks.mjs. The rooms are painted twice, dry and drowned (`wet` in assets/whole.json), and the face of the water is where the one gives way to the other.
import { G, storeSave } from './state.js';
import { TILE, T } from './rooms.js';
import { ART, draw, need } from './assets.js';
import { sfx } from './audio.js';
import { pressed } from './input.js';
import { solid } from './world.js';
import { setBack } from './player.js';
import { lineOf, seaOf } from './tidelaw.js';
const { sin, cos, round, floor, abs, min, max, PI, sign } = Math, clamp = (v, a, b) => max(a, min(b, v)), ease = (u) => u * u * (3 - 2 * u);
export const BREATH = 840, BUB = 120, TURN = 170;   // his breath, a bubble of it, and how long the water takes
const still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

// ---- the water
// at a room's door: where it stands (src/gins.js makeGins, before anything that floats is laid on it)
export function layTide() { M = []; const r = G.room, l = seaOf(r); G.sea = l || null; if (!l) { G.tide = null; return; } const e = G.save.ebb ? 1 : 0; G.tide = { u: e, to: e }; l.y0 = lineOf(r, e); setWeirs(1); }
export const ebbing = () => !!(G.tide && G.tide.u !== G.tide.to);
export function turnTide() { const t = G.tide; if (!t) return; t.to = t.to ? 0 : 1; t.from = t.u; t.t = -26; G.save.ebb = t.to; storeSave(); sfx('grind'); sfx('flood'); G.shake = max(G.shake, 4); G.msg = { text: t.to ? 'THE TIDE GOES OUT OF THE WHOLE QUARTER.' : 'THE TIDE COMES IN OVER THE WHOLE QUARTER.', t: 0, x: G.player.x, y: G.player.y }; }
// before the gins are moved each tick: what floats goes with it
export function stepTide() { motes(); const l = G.sea, t = G.tide; if (!l || !t || t.u === t.to) return; t.t++; const k = clamp(t.t / TURN, 0, 1); t.u = t.from + (t.to - t.from) * ease(k); if (k >= 1) t.u = t.to; l.y0 = lineOf(G.room, t.u); if (t.t % 34 === 5) sfx('hiss'); if (t.t < TURN - 20) G.shake = max(G.shake, 1); if (k >= 1) setWeirs();
  for (const e of G.enemies) if (!e.dead && e.tide && (e.tide === 'hi' ? t.u > 0.35 : t.u < 0.65)) { spray(e.x, min(e.y, l.y0 * TILE)); sfx('plunge'); e.dead = true; } }   // (what can only be here with the water goes with it)
export const inBell = (l, x, y) => { for (const b of l.bells || []) if (x >= b[0] && x < b[2] && y >= b[1] && y < b[3]) return b; return null; };
const under = (x, y) => { const l = G.sea; return !!l && y > l.y0 * TILE && y < (l.y1 + 1) * TILE && x >= l.x0 * TILE && x < (l.x1 + 1) * TILE && !inBell(l, x, y); };
export { under };

// ---- what he throws up at its face, and what he breathes out under it: a few dozen shapes at most, read by nobody
let M = []; const add = (m) => { if (M.length < 44 && !still.matches) M.push(m); };
export function spray(x, y) { for (let i = 0; i < 12; i++) { const a = (i - 5.5) / 5.5; add({ k: 0, x: x + a * 7, y, vx: a * 1.5, vy: -1.6 - (1 - abs(a)) * 1.7 - (i % 3) * 0.3, y0: y, t: 0, z: i % 3 }); } add({ k: 2, x, y, t: 0 }); }
export function bubble(x, y, n = 2) { for (let i = 0; i < n; i++) add({ k: 1, x: x + i * 3, y: y - i * 6, t: i * 7, z: (i + (G.tick >> 5)) % 3 }); }
function motes() { const l = G.sea; M = M.filter((m) => { m.t++; if (m.k === 0) { m.x += m.vx; m.y += m.vy; m.vy += 0.17; return m.y < m.y0 + 2; } if (m.k === 2) return m.t < 22; m.y -= 0.7 + m.z * 0.15; return l && under(m.x, m.y - 3) && !solid(m.x, m.y - 4); }); }
function drawMotes(c, cx, cy) {
  for (const m of M) { const x = round(m.x + (m.k === 1 ? sin(m.t * 0.13) * 2 : 0)) - cx, y = round(m.y) - cy;
    if (m.k === 0) { bar(c, '#8cc4d2', x, y, 2, 2 + (m.z > 1 ? 1 : 0)); bar(c, '#cceeee', x, y, 1, 1); }
    else if (m.k === 2) { const w = 6 + m.t; if (m.t < 14) { bar(c, '#cceeee', x - w, y - 1, 5, 1); bar(c, '#cceeee', x + w - 5, y - 1, 5, 1); } bar(c, '#5296b4', x - w - 2, y, 4, 1); bar(c, '#5296b4', x + w - 2, y, 4, 1); }
    else { const s = 2 + m.z; bar(c, '#5296b4', x, y, s, s); bar(c, '#1c4874', x + 1, y + 1, s - 1, s - 1); bar(c, '#cceeee', x, y, 1, 1); } }
}

// ---- his breath
export function breathe(p) {
  const l = G.sea, s = G.save; if (!l) { p.air = BREATH; return; }
  if (p.air === undefined) p.air = BREATH; if (!G.cut && (!p.came || p.came[0] !== G.roomId)) p.came = [G.roomId, p.x, p.y]; const sunk = under(p.x, p.y - 46) && !inBell(l, p.x, p.y - 66), wading = under(p.x, p.y - 6);
  if (wading !== !!p.inSea) { p.inSea = wading; if (abs(p.vy) > 1.2 || abs(p.vx) > 1) { spray(p.x, wetTop(p)); sfx('plunge'); } }
  if (p.dead || G.cine || G.cut) return;
  if (!sunk || s.abil.tide) { if (p.air < BREATH) { p.gulp = 20; p.air = min(BREATH, p.air + 14); } if (!sunk && p.onGround && !p.gin && !ebbing()) p.drew = [G.roomId, p.x, p.y]; return; }
  const was = Math.ceil(p.air / BUB); p.air--; const now = Math.ceil(p.air / BUB); if (now < was) { p.popT = 14; sfx(now < 2 ? 'gasp' : 'bubble'); }
  if (G.tick % 46 === 0) bubble(p.x + p.face * 5, p.y - 50);
  if (p.air <= 0) { p.air = BREATH; if (p.drew && p.drew[0] === G.roomId) p.safe = [p.drew[1], p.drew[2]]; else if (p.came && p.came[0] === G.roomId) p.safe = [p.came[1], p.came[2]]; setBack(0.2); G.msg = { text: 'YOUR BREATH GAVE OUT. LOOK FOR AIR: UNDER A VAULT, IN A BELL, OR OVER THE TIDE.', t: 0, x: p.x, y: p.y }; }
}
const wetTop = (p) => { const l = G.sea, b = inBell(l, p.x, p.y - 30); return b ? b[3] : max(l.y0 * TILE, p.y - 60); };
// seven bubbles over his head, going out one by one from the left; the last two in red
const RING = ['.111.', '12221', '12321', '12221', '.111.'], C1 = { 1: '#5296b4', 2: '#1c4874', 3: '#cceeee' }, C2 = { 1: '#e4574a', 2: '#5c1220', 3: '#ffd0b0' };
export function drawBreath(c, cx, cy) {
  if (M.length) drawMotes(c, cx, cy); const p = G.player; if (!G.sea || !p || p.dead || p.air === undefined || G.save.abil.tide) return; if (p.air >= BREATH && !(p.gulp > 0)) return; if (p.gulp > 0) p.gulp--; if (p.popT > 0) p.popT--;
  const n = Math.ceil(p.air / BUB), x0 = round(p.x) - cx - 24, y = round(p.y) - cy - 78, C = n < 3 ? C2 : C1;
  for (let i = 0; i < 7; i++) { const X = x0 + i * 7, up = still.matches ? 0 : round(sin(G.tick * 0.08 + i) * 1.2), on = i >= 7 - n; if (!on) { if (p.popT > 6 && i === 6 - n) for (const [a, b] of [[-1, 0], [5, 1], [2, -2], [1, 5], [4, 5]]) { c.fillStyle = '#8cc4d2'; c.fillRect(X + a, y + b, 1 + (a & 1), 1); } continue; }
    if (n < 3 && (G.tick >> 3) & 1) { c.fillStyle = '#ffd0b0'; c.fillRect(X + 1, y + up - 1, 3, 1); } RING.forEach((r, j) => { for (let k = 0; k < 5; k++) if (r[k] !== '.') { c.fillStyle = C[r[k]]; c.fillRect(X + k, y + j + up, 1, 1); } }); }
}

// ---- what stands in it
const setWeirs = (now) => { for (const g of G.gins || []) if (g.k === 'weir') { const shut = (g.on === 'lo') === !!(G.tide && G.tide.to); if (shut !== g.shut && !now) { sfx('slam'); g.jolt = 8; } g.shut = shut; for (let y = g.y0; y <= g.y1; y++) G.room.set(g.x, y, shut ? T.SOLID : T.AIR); } };
const way = (g) => (g.turns && G.tide ? g.vx * (2 * G.tide.u - 1) : g.vx);
export const layWeirs = () => setWeirs(1);
export function workTide(g, p, live) {
  if (g.k === 'sluice') {
    const x = g.x * TILE; if (g.spin > 0) g.spin--; if (!live || !p.onGround || p.atk || p.state === 'hurt' || G.rite || G.cine || G.cut || abs(p.x - x) > 22 || abs(p.y - g.y * TILE) > 6 || ebbing()) return;
    G.prompt = { x, y: g.y * TILE - 34, text: G.save.ebb ? '↑ LET IT IN' : '↑ LET IT OUT' }; if (pressed.up) { g.spin = TURN; g.way = G.save.ebb ? -1 : 1; turnTide(); } return;
  }
  if (g.k === 'stream') { if (!live || p.dead || (p.state === 'dive' && abs(g.vx) < 2) || !under(p.x, p.y - 20) || p.x < g.x0 * TILE || p.x > (g.x1 + 1) * TILE || p.y - 10 < g.y0 * TILE || p.y - 10 > (g.y1 + 1) * TILE) return; if (g.vx) { const v = way(g) * (p.onGround ? 0.8 : 1), nx = p.x + v; if (!solid(nx + 6 * sign(v), p.y - 8) && !solid(nx + 6 * sign(v), p.y - 40)) p.x = nx; }
    if (g.vy < 0) { if (p.onGround) { p.onGround = false; p.y -= 1; p.gin = null; } p.vy = max(g.vy, p.vy - 0.34); p.leapUp = true; if (!p.atk && p.state !== 'jump' && p.state !== 'hurt') p.state = 'jump'; } return; }
  if (g.k === 'dbell') { g.b[0] = g.bx - 34; g.b[2] = g.bx + 34; if (!g.waits || !p) return;   // (one that waits stands at an end till he is under it, or has come to the other)
    const half = g.T / 2, at = g.t % g.T, end = at < 150 ? 0 : at >= half && at < half + 150 ? 1 : -1; if (g.met !== G.roomId) { g.met = G.roomId; g.t = abs(p.x - g.x1 * TILE) < abs(p.x - g.x0 * TILE) ? half : 0; return; }
    if (end >= 0 && at - end * half > 60 && abs(p.x - g.bx) > 30 && abs(p.x - (end ? g.x0 : g.x1) * TILE) > 260) g.t = end * half + 60; }
}
// the water's face inside a bell of air: level across the foot of it, a light running along it
export function bellFaces(c, l, cx, cy) { const t = still.matches ? 0 : G.tick; for (const b of l.bells) { const y = round(b[3]) - cy, x0 = round(b[0]) - cx, w = round(b[2] - b[0]); if (b[3] <= l.y0 * TILE + 4 || y < 0 || y > G.wh || x0 > G.ww || x0 + w < 0) continue; if (b.moves) { bar(c, '#5296b4', x0 + 3, y, w - 6, 1); bar(c, '#2e6c94', x0 + 3, y + 1, w - 6, 1); continue; }
  for (let x = x0, a = -1; x <= x0 + w; x += 8) { const wet = x < x0 + w && !solid(x + cx + 4, b[3] + 2); if (wet && a < 0) a = x; if (!wet && a >= 0) { bar(c, '#5296b4', a, y, x - a, 1); bar(c, '#2e6c94', a, y + 1, x - a, 1); for (let i = 0; i < (x - a) / 26; i++) { const u = a + ((i * 26 + round(t * 0.2)) % max(1, x - a - 6)); bar(c, '#cceeee', u, y, 4 + (i % 3) * 2, 1); } a = -1; } } } }
const pic = (c, n, x, y, f) => { if (!ART.atlases.tideworks?.frames[n]) { need('tideworks'); return false; } draw(c, 'tideworks', n, x, y, f); return true; };
const bar = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
export function drawTidework(c, g, cx, cy) {
  if (g.k === 'sluice') { const f = g.spin > 0 ? floor((TURN - g.spin) / 7) % 6 : 0; pic(c, 'sluice_' + (g.way > 0 ? f : (6 - f) % 6), round(g.x * TILE) - cx, g.y * TILE - cy); return; }
  if (g.k === 'punt') { const d = g.decks[0]; pic(c, `${g.look}_${g.w}`, round(d.x0) - cx, round(d.y) - cy); return; }
  if (g.k === 'weir') { const X = g.x * TILE - cx, H = (g.y1 - g.y0 + 1) * TILE, y = g.y0 * TILE - cy; g.up = g.up === undefined ? (g.shut ? 0 : 1) : clamp(g.up + (g.shut ? -0.12 : 0.05), 0, 1); const L = round(H * (1 - g.up)); if (L > 0) { c.save(); c.beginPath(); c.rect(X - 6, y, 28, H + 2); c.clip(); pic(c, 'weir_' + (g.y1 - g.y0 + 1), X, y - (H - L)); c.restore(); } pic(c, 'weirhead', X, y); return; }
  if (g.k === 'dbell') { const X = round(g.bx) - cx, y = round(g.y * TILE) - cy; for (let v = (g.top || 0) * TILE - cy; v < y - 76; v += 6) { bar(c, '#141828', X - 1, v, 3, 5); bar(c, '#5d6c88', X, v + 1, 1, 3); } pic(c, 'dbell', X, y); return; }
}
// over him: a race's running lines, and the near lip of a bell
export function drawTideFront(c, g, cx, cy) {
  if (g.k === 'dbell') { pic(c, 'dbell_lip', round(g.bx) - cx, round(g.y * TILE) - cy); return; }
  if (g.k !== 'stream' || still.matches || !G.sea) return; const l = G.sea, x0 = g.x0 * TILE - cx, w = (g.x1 - g.x0 + 1) * TILE, top = max(g.y0 * TILE, l.y0 * TILE + 4), y0 = round(top) - cy, h = round((g.y1 + 1) * TILE - top); if (h < 8 || x0 > G.ww || x0 + w < 0 || y0 > G.wh || y0 + h < 0) return;
  const n = min(30, round((w * h) / (abs(g.vx) > 2 ? 560 : 1500))), COL = ['#1c4874', '#2e6c94', '#5296b4', '#8cc4d2'];
  for (let i = 0; i < n; i++) { const L = 10 + (i % 4) * 7, k = i % 4; if (g.vx) { const u = ((G.tick * abs(g.vx) * (1.5 + (i % 3) * 0.4) + i * 173) % (w + L)) - L, x = round(way(g) > 0 ? x0 + u : x0 + w - u - L), y = y0 + 3 + ((i * 53) % max(1, h - 6)), a = max(x0, x), b = min(x0 + w, x + L); if (b > a) { bar(c, COL[k], a, y, b - a, 1); if (k > 1) bar(c, COL[k - 1], a, y + 1, max(1, (b - a) >> 1), 1); } }
    else { const u = (G.tick * abs(g.vy) * (1 + (i % 3) * 0.35) + i * 97) % (h + L), y = y0 + h - u, x = x0 + 3 + ((i * 41) % max(1, w - 6)) + round(sin(G.tick * 0.05 + i) * 1.5), a = max(y0, y), b = min(y0 + h, y + L); if (b > a) { bar(c, COL[k], x, round(a), 1, round(b - a)); if (k === 3) { bar(c, COL[2], x - 1, round(a) - 3, 3, 3); bar(c, '#cceeee', x, round(a) - 3, 1, 1); } } } }
}
