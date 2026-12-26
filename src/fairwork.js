// What the Carnival of Ash is worked with (kinds of src/gins.js; their figures are src/fairlaw.js):
//   rope     { x0, x1, y, y2, sag }     a slack rope between two posts. It goes down under him and comes up again: a leap taken as it rises throws him higher (as much again as half a leap)
//   horses   { x, y, reach, n, T }      the roundabout: gilt horses round a post, to be ridden across whatever its floor used to be
//   cannon   { x, y, to, over }         he climbs in (UP), the match goes down, and he is fired over whatever is in the way, to come down at `to`. One way
//   striker  { x, y, top, need, throws } the strongman's machine: the Heel on its pad sends the weight up its post; from high enough it rings the bell (everyone in hearing stands still, and a
//                                       `drawbar` with by: 'bell' goes up). When the weight comes down again it throws whoever stands on the pad
//   booth    { x, y, cost }             the room's own game (its scenario) again, as often as he likes, for a stake; the house pays three to one
//   masks    { x, y }                   a stall of wax faces. With one on, a room of the fair's folk (`r.ball`) takes him for a guest, till he strikes, or is struck, or opens a chest, or it melts
// The ghost train is a `cart` with look: 'ghost', its low boards `lintel`s with a look of their own, and the way out a `drawbar` with look: 'stile' (src/minework.js).
// Pictures: the lazy pack `fairwork` (tools/art/packs/fairwork.mjs).
import { G, overlap, storeSave } from './state.js';
import { TILE } from './rooms.js';
import { ART, draw, need } from './assets.js';
import { pressed, force } from './input.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
import { foes, smite } from './enemies.js';
import { solid } from './world.js';
import { spawnFx, debris } from './fx.js';
import { tollOut } from './toll.js';
import { playAgain } from './scenario.js';
import { ropeY, shotOf, weightAt, flightOf, powerOf, WAIT } from './fairlaw.js';
const { abs, min, max, round, sin, cos, PI } = Math, clamp = (v, a, b) => max(a, min(b, v));
export const FAIR = { rope: 1, horses: 1, cannon: 1, striker: 1, booth: 1, masks: 1 };
const FUSE = 58, WORN = 1800, still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const busy = (p) => !p.onGround || p.gin || p.atk || G.rite || G.cine || G.cut || p.dead, ask = (x, y, text) => { G.prompt = { x, y: y - 66, text }; };
let bound = false; const bind = (on) => { if (on !== bound) { bound = on; force(on ? {} : null); } };
// a room is come into, or left: nothing of the last one's holds him
export function clearFair() { bind(false); const p = G.player; if (p) { if (p.shot) p.gone = false; p.shot = null; p.mask = 0; } }
// guests do not open boxes: a chest just sprung in the ball gives him away
const robbed = () => G.room.ball && (G.ents || []).some((e) => e.type === 'chest' && e.open && e.t - e.openT < 3);
export const masked = () => !!(G.player && G.player.mask > 0 && G.room.ball);

// ---- before he moves (src/gins.js stepGins)
export function stepFair(g, ridden, p) {
  if (g.k === 'rope') {
    if (ridden) { g.at = clamp((p.x / TILE - g.x0) / (g.x1 - g.x0), 0.02, 0.98); if (g.t % 46 === 0 && abs(p.vx) > 1) sfx('creak'); }
    g.dv = (g.dv || 0) + ((ridden ? g.give : 0) - (g.dip || 0)) * 0.03; g.dv *= ridden ? 0.972 : 0.9; g.dip = clamp((g.dip || 0) + g.dv, -9, 30); if (!ridden && abs(g.dip) < 0.1 && abs(g.dv) < 0.05) { g.dip = g.dv = 0; g.at = undefined; }
    return;
  }
  if (g.k === 'cannon' && p.shot === g) {
    const S = g.S, k = g.t - g.k0; p.vx = 0; p.gin = null; p.atk = null; p.inv = max(p.inv, 3);
    if (k < FUSE) { p.x = g.x * TILE + 8; p.y = g.y * TILE; p.onGround = true; p.gone = true; p.state = 'idle'; return; }
    if (k === FUSE) { p.gone = false; sfx('slam'); sfx('smash'); G.shake = max(G.shake, 9); for (let i = 0; i < 5; i++) spawnFx('dust', S.x0 + S.s * (6 + i * 7), S.y0 - i * 5, { front: true }); debris(S.x0, S.y0, 12, ['#fff3a8', '#ffc23c', '#f47a18', '#c83a0c']); p.face = S.s; }
    const t = k - FUSE; if (t >= S.n) { land(g, p); return; }
    const [x, y, v] = S.at(t); p.x = x; p.y = y; p.vy = v - 0.215; p.onGround = false; p.state = v < 0 ? 'jump' : 'fall'; if (t % 34 === 0) { p.flightMove = 'doubleJump'; p.flightStart = G.tick; } p.sight = [S.s * 70, v > 1 ? 50 : -30]; if (t % 5 === 0 && t < 70) spawnFx('dust', x - S.s * 8, y - 24, { front: false });
  }
}
function land(g, p) { p.shot = null; p.gone = false; p.sight = null; g.st = 'set'; p.vy = 4; p.y -= 2; p.flightMove = null; p.inv = 20; bind(false); }
// ---- after he has moved (src/gins.js updateGins)
export function workFair(g, p, hb, ab, live) {
  if (g.k === 'rope') {   // he has leapt off it: what it had of the way up goes with him
    const on = p.gin && p.gin.g === g; if (g.was && !on && !p.onGround && p.vy < -3 && live) { const up = clamp(-g.dv * 0.8, 0, 1.5); if (up > 0.5) { p.vy -= up; p.leapUp = up > 1.2; sfx('dash'); } g.dv += 1.4; } g.was = on;
    if (on && g.t % 30 === 0) teach('rope', 'THE ROPE GIVES, AND GIVES BACK. LEAP AS IT COMES UP, AND YOU LEAP HIGHER.'); return;
  }
  if (g.k === 'cannon') {
    if (p.shot === g) { if (p.dead) land(g, p); else if (g.t - g.k0 > FUSE + 4 && p.onGround) land(g, p); return; }
    if (!live || busy(p) || abs(p.x - g.x * TILE - 8) > 26 || abs(p.y - g.y * TILE) > 6) return; ask(g.x * TILE + 8, g.y * TILE - 20, '↑ CLIMB IN'); if (pressed.up) { g.S = shotOf(g); g.k0 = g.t; g.st = 'lit'; p.shot = g; bind(true); sfx('candle'); sfx('hiss'); } return;
  }
  if (g.k === 'striker') {
    const x = g.x * TILE + 8, y = g.y * TILE; if (g.k0 === undefined) { if (live && p.onGround && !p.atk && abs(p.x - x) < 60 && abs(p.y - y) < 60 && g.t % 20 === 0) teach('striker', 'KICK THE PAD FROM HIGH UP (LEAP, THEN DOWN + JUMP), AND THE WEIGHT GOES UP. THEN STAND ON IT.'); return; }
    const k = g.t - g.k0, H = (g.y - g.top) * TILE - 40, T = flightOf(g), up = weightAt(g);
    if (!g.rang && g.pow >= 1 && up >= H - 6) { g.rang = g.t; tollOut(x + 24, g.top * TILE + 14, 'stun', 230); G.shake = max(G.shake, 4); spawnFx('spark', x + 24, g.top * TILE + 14); rung(g); }
    if (k > WAIT + 6 && k >= T) {
      g.k0 = undefined; g.rang = 0; g.hit = g.t; sfx('slam'); G.shake = max(G.shake, 4); spawnFx('dust', x + 24, y); const v = (g.throws ?? 10) * (0.62 + 0.38 * g.pow);
      if (live && p.onGround && abs(p.x - x) < 20 && abs(p.y - y) < 14 && !solid(p.x, p.y - 70)) { p.y -= 2; p.vy = -v; p.onGround = false; p.gin = null; p.leapUp = true; p.airJumps = 0; p.coyote = 0; p.landT = 0; p.tumbled = 0; p.atk = null; p.state = 'jump'; p.flightMove = 'doubleJump'; p.flightStart = G.tick; sfx('dash'); spawnFx('dust', p.x, y); }
      for (const e of foes()) if (!e.boss && abs(e.x - x) < 24 && abs(e.y - y) < 14) { e.ginT = G.tick + 45; e.awake = true; smite(e, max(1, round((e.hpMax || e.hp) * 0.5)), x, y, { kind: 'gin', cls: 'heavy', heavy: true, soft: true }); e.vy = -8; }
    } return;
  }
  if (g.k === 'booth') {
    if (!live || busy(p) || G.scen || G.trial || !G.room.scen || !(G.save.scen || {})[G.room.id] || abs(p.x - g.x * TILE - 8) > 24 || abs(p.y - g.y * TILE) > 6) return; const c = g.cost ?? 60, poor = G.save.gold < c;
    ask(g.x * TILE + 8, g.y * TILE, poor ? 'A TURN IS ' + c + ' GOLD' : '↑ PLAY AGAIN: ' + c + ' GOLD'); if (pressed.up) { if (poor) sfx('deny'); else { G.save.gold -= c; storeSave(); sfx('coin'); playAgain(c); } } return;
  }
  if (g.k === 'masks') {
    if (p.mask > 0) { p.mask--; if (p.atk || p.state === 'hurt' || p.state === 'flinch' || p.dead || p.mask === 0 || robbed()) { const melt = p.mask === 0; p.mask = 0; G.graceT = max(G.graceT || 0, G.tick + 32); if (!p.dead) { debris(p.x, p.y - 52, 7, ['#e2dccc', '#bba98a', '#7a6a5e', '#c83a0c']); sfx(melt ? 'hiss' : 'smash'); G.msg = { text: melt ? 'THE WAX HAS RUN. THEY ARE LOOKING AT YOU.' : 'YOUR FACE HAS SLIPPED. THEY KNOW YOU NOW.', t: 0, x: p.x, y: p.y, life: 220 }; } } }
    else if (live && !busy(p) && !G.scen && abs(p.x - g.x * TILE - 8) < 26 && abs(p.y - g.y * TILE) < 6) { ask(g.x * TILE + 8, g.y * TILE, '↑ PUT ON A FACE'); if (pressed.up) { p.mask = g.worn ?? WORN; sfx('relic'); spawnFx('dust', p.x, p.y - 50); teach('masks', 'WITH A FACE ON YOU ARE A GUEST. STRIKE NOBODY, AND NOBODY WILL MIND YOU.'); } }
  }
}
// the bell has rung: what waited on it goes up, for good
function rung(g) { for (const q of G.gins) if (q.k === 'drawbar' && q.by === 'bell' && !q.open) q.ring = 1; if (!(G.save.broken || {})[G.room.id + '#rung']) { (G.save.broken || (G.save.broken = {}))[G.room.id + '#rung'] = 1; storeSave(); } }
// his boot on the pad (src/player.js, the Heel): off it he springs, and up goes the weight by how far he fell
export function heelFair(p) {
  for (const g of G.gins || []) if (g.k === 'striker') { const x = g.x * TILE + 8, y = g.y * TILE; if (!overlap([p.x + (p.face > 0 ? -8 : -20), p.y - 14, 28, 20], [x - 17, y - 9, 34, 12])) continue; const fell = max(0, y - (p.heelY ?? p.y));
    if (g.k0 === undefined) { g.k0 = g.t; g.pow = powerOf(g, fell); g.rang = 0; sfx('slam'); sfx('clang'); G.shake = max(G.shake, 3); G.freeze = max(G.freeze || 0, 2); } else sfx('thud'); spawnFx('dust', x, y); return true; }
  return false;
}

// ---- how they are drawn
const pic = (c, n, x, y, f) => { if (!ART.atlases.fairwork?.frames[n]) { need('fairwork'); return false; } draw(c, 'fairwork', n, round(x), round(y), f); return true; };
export { pic as fairPic };
const bar = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, HEMP = ['#140d1f', '#653c22', '#b3824a', '#dcbf6c'];
export function drawFair(c, g, cx, cy) {
  if (g.k === 'rope') {
    const a = max(g.x0 * TILE, cx - 4), b = min(g.x1 * TILE, cx + G.ww + 4); if (b <= a || g.y * TILE - cy > G.wh + 60 || max(g.y, g.y2) * TILE - cy < -60) return; let run = a, y = round(ropeY(g, a));
    for (let x = a + 1; x <= b; x++) { const Y = x === b ? NaN : round(ropeY(g, x)); if (Y === y) continue; const X = run - cx, L = x - run; bar(c, HEMP[0], X, y - cy - 1, L, 4); bar(c, HEMP[2], X, y - cy, L, 2); bar(c, HEMP[1], X, y - cy + 1, L, 1); run = x; y = Y; }
    for (let x = a - (a % 7); x < b; x += 7) bar(c, HEMP[3], x - cx, round(ropeY(g, x)) - cy, 2, 1); return;
  }
  if (g.k === 'horses') { const L = g.decks.map((d, k) => [d, k]).sort((a, b) => g.zs[a[1]] - g.zs[b[1]]), top = (g.top ?? g.y - 9) * TILE - cy, foot = (g.fl ?? g.y + 4) * TILE - cy; for (const [d, k] of L) { const x = round((d.x0 + d.x1) / 2) - cx, y = round(d.y) - cy, back = g.zs[k] < -0.12; if (x < -50 || x > G.ww + 50) continue;
      bar(c, '#140d1f', x - 2, top, 5, foot - top); bar(c, back ? '#8f662a' : '#d9a633', x - 1, top, 3, foot - top); if (!back) for (let Y = top + ((k * 3) % 8); Y < foot; Y += 8) bar(c, '#fff0b0', x - 1, Y, 2, 2); pic(c, (back ? 'horseb_' : 'horse_') + (k % 3), x, y, -sin((g.dir * 2 * PI * g.t) / g.T + (2 * PI * k) / g.n) * g.dir < 0); } return; }
  if (g.k === 'cannon') { const k = g.k0 === undefined ? 999 : g.t - g.k0, s = g.to[0] > g.x ? 1 : -1, x = g.x * TILE + 8 - cx, y = g.y * TILE - cy, kick = k >= FUSE && k < FUSE + 14 ? round(6 * (1 - (k - FUSE) / 14)) : 0; pic(c, 'cannon', x - s * kick, y, s < 0); if (g.st === 'lit' && k < FUSE) { const u = k / FUSE, X = x - s * round(26 - 12 * u), Y = y - round(6 + 22 * u); bar(c, '#fff3a8', X - 1, Y - 1, 3, 3); bar(c, '#f47a18', X - 2 + ((g.t >> 1) & 3), Y - 4, 2, 2); } return; }
  if (g.k === 'striker') { const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy, w = g.k0 === undefined ? 0 : weightAt(g), down = g.k0 !== undefined && g.t - g.k0 < 40 ? 1 : 0; pic(c, 'pad_' + down, x, y); pic(c, 'weight', x + 24, y - 14 - w); const n = g.rang ? (g.t - g.rang < 60 && !still.matches ? 1 + ((g.t >> 2) & 1) : 0) : 0; pic(c, 'gong_' + n, x + 24, g.top * TILE - cy); return; }
  if (g.k === 'booth') { pic(c, 'till', g.x * TILE + 8 - cx, g.y * TILE - cy); return; }
  if (g.k === 'masks') pic(c, 'masks_' + (G.player && G.player.mask > 0 ? 1 : 0), g.x * TILE + 8 - cx, g.y * TILE - cy);
}
// the great wheel: twelve squared spokes, two rims of them end to end, and a lamp at every joint that still works
export function drawGreat(c, g, cx, cy, beam) {
  const X = g.x * TILE - cx, Y = g.y * TILE - cy, R = g.r * TILE, n = g.n, a0 = g.dir * (2 * PI * g.t) / g.T - PI / 2, at = (k, r) => [X + r * cos(a0 + (2 * PI * k) / n), Y + r * sin(a0 + (2 * PI * k) / n)], seen = (p, q) => max(p[0], q[0]) > -12 && min(p[0], q[0]) < G.ww + 12 && max(p[1], q[1]) > -12 && min(p[1], q[1]) < G.wh + 12;
  const line = (p, q, w) => { if (seen(p, q)) beam(p, q, w); };
  for (let k = 0; k < n; k++) { line(at(k, R - 8), at(k + 1, R - 8), 5); line(at(k, R * 0.72), at(k + 1, R * 0.72), 4); line([X, Y], at(k, R - 4), 6); }
  for (let k = 0; k < n * 3; k++) { const [x, y] = at(k / 3, k % 3 ? R - 8 - 6 * (1 - cos(PI / n)) : R - 8); if (x < -9 || x > G.ww + 9 || y < -9 || y > G.wh + 9 || (k * 7) % 5 === 0) continue; const on = still.matches || ((g.t >> 4) + k) % 3; pic(c, on ? 'bulb_1' : 'bulb_0', x, y); }
  pic(c, 'hub', X, Y); g.decks.forEach((d, k) => { const x = round((d.x0 + d.x1) / 2) - cx, y = round(d.y) - cy; if (x > -60 && x < G.ww + 60 && y > -90 && y < G.wh + 60) pic(c, 'car_' + (k % 3), x, y); });
}
// before him: the near side of a car, the lip of the cannon he is in
export function drawFairFront(c, g, cx, cy) { if (g.k === 'wheel' && g.look === 'great') g.decks.forEach((d, k) => { const x = round((d.x0 + d.x1) / 2) - cx, y = round(d.y) - cy; if (x > -60 && x < G.ww + 60 && y > -90 && y < G.wh + 60) pic(c, 'carf_' + (k % 3), x, y); }); }
// the face he has put on (src/player.js, over his own)
export function drawMask(c, x, y, f) { const m = G.player.mask; if (m > 0 && (m > 240 || (m >> 3) & 1)) pic(c, 'mask', x, y, f); }
