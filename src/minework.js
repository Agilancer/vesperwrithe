// What the Whispering Mines are worked with (kinds of src/gins.js; the figures of the rails are src/raillaw.js, the lamp he carries src/davy.js):
//   cart    { path, forks, max }      a tub on rails. He lets off its brake (UP, or by jumping in hard) and it runs to the end of its line: faster down, slower up, over the gaps. He may leap
//                                     from it, and keeps its way on him. A set of points is thrown by a blow at its lever as he goes by. UP at the far end has it hauled back, him in it or not
//   lintel  { x, rail }               a low timber over the rails: on one knee under it, or it has his head
//   rubble  { x, y }                  a fall lying on the rails: struck in time, it is gone; run into, it hurts and slows him
//   roof    { x, y, w, fl, prop }     a bad roof: the row it hangs at, how wide, the floor it falls on. It whispers and sheds dust when he stands under it, and comes down. One with a `prop` stands
//                                     till the prop (its column) is knocked out: on him, or on whoever has been brought to stand there. `heap`: how many tiles high it lies afterwards, to stand on
//   wick    { x, y, fl }              a lamp on the wall (its flame's row, and the floor under it). A blow lights it for seven seconds: it shows the place, and draws whatever goes by light
//   rot     { x, y, w, h = 1 }        rotten boards laid over a hole. They bear him. With the Breaker Irons on, the Heel goes through them (and so does the Grave Dive), for good. `lip: 1`: over a hatch, whose own lip is left
//   drawbar { x, y, side }            a door of planks let down across a way, its bar on one side of it (1 the east, -1 the west): he draws it up from there, once, and it stays up. y: the floor's row; the
//                                     room's own grid is solid there (`barred` in src/areas/mines.js)
//   man     { x, y, n }               the man-engine: two rods with steps on them, going against one another; he changes from one to the other at each end of the stroke
//   pithead { x, y }                  the headframe over the way down, in the wood (its boards are the room's)
//   rack    { x, y }                  the lamp-rack at the pit's eye, where he is given his lamp
// Pictures: the lazy pack `minework` (tools/art/packs/minework.mjs).
import { G, overlap, storeSave } from './state.js';
import { TILE, T } from './rooms.js';
import { ART, draw, need } from './assets.js';
import { pressed, held } from './input.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
import { hurtPlayer } from './player.js';
import { foes, smite, foeBox } from './enemies.js';
import { solid, onScreen } from './world.js';
import { spawnFx, debris } from './fx.js';
import { forkAt, roll, LOW } from './raillaw.js';
import { hasLamp, hooded } from './davy.js';
import { fairPic } from './fairwork.js';   // (the fair's own paint on three of them)
const { abs, min, max, round, floor, sign, sin, hypot } = Math, clamp = (v, a, b) => max(a, min(b, v));
export const MINE = { cart: 1, lintel: 1, rubble: 1, roof: 1, wick: 1, rot: 1, rack: 1, drawbar: 1, man: 1, pithead: 1 };
const ROCK = ['#22243e', '#353558', '#4c4f76', '#6a7095'], OAK = ['#2b1a20', '#4a2e2c', '#6d4636', '#8f6243'], BURN = 420;
const still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const hit = (e, share, x, y, heavy) => { e.ginT = G.tick + 45; e.awake = true; smite(e, max(1, round((e.hpMax || e.hp) * share)), x, y, { kind: 'gin', cls: heavy ? 'heavy' : 'stab', heavy, soft: true }); };

// ---- the carts
const ended = (g) => g.R[g.line].len, runs = (g) => g.st === 'run' || g.st === 'back';
const homeOf = (g) => g.path[0], endOf = (g, k = g.line) => (k ? g.forks[k - 1].path : g.path)[(k ? g.forks[k - 1].path : g.path).length - 1];
function go(g, v = 1.3) { g.st = 'run'; g.v = v; g.t0 = g.t; sfx('lever'); }
function haul(g) { g.st = 'back'; g.v = 0; sfx('chainrun'); }
// called for, it comes empty and in a hurry; and what of its road nobody can see, it has already come
const NEAR = 1200, unseen = (g) => !onScreen(g.at.x, g.at.y, 60);
function fetch(g) { go(g, 3); g.called = 1; }
// before he is carried (src/gins.js stepGins)
export function runCart(g, ridden, p) {
  const S = g.R[g.line]; if (g.jolt > 0) g.jolt--; const o = g.at;
  if (g.st === 'set' || g.st === 'end') {
    g.idle = ridden ? 0 : (g.idle || 0) + 1; if (g.then !== undefined && g.st === 'set') { g.line = g.then; g.then = undefined; fetch(g); return; }
    if (ridden && !p.dead && !G.cine && !G.cut && !G.rite && !p.atk) { const out = g.st === 'set'; G.prompt = { x: p.x, y: p.y - 66, text: out ? '↑ LET OFF THE BRAKE' : '↑ HAUL IT BACK' }; if (pressed.up || (g.push && out)) (out ? go : haul)(g); }
    g.push = 0; if (g.st === 'end' && g.idle > 260 && !onScreen(o.x, o.y, 80) && !onScreen(homeOf(g)[0] * TILE, homeOf(g)[1] * TILE, 80)) home(g); return;
  }
  g.push = 0; const was = g.s;
  if (g.st === 'run') {
    if (ridden || g.hop) g.called = 0; if (g.called && g.s < S.len - NEAR && unseen(g)) g.s = S.len - NEAR;
    const left = S.len - g.s; g.v = g.called ? (left < 190 ? max(1.4, g.v * 0.94) : min(12, g.v + 0.4)) : left < 70 && g.v > 1.5 ? max(1.4, g.v * 0.955) : roll(g, ridden || g.hop ? g.v : max(g.v, 3)); g.s = min(S.len, g.s + g.v);
    if (g.line === 0) for (let k = 0; k < (g.forks || []).length; k++) if (g.flip === k + 1 && was < forkAt(g.R, g.forks[k]) && g.s >= forkAt(g.R, g.forks[k])) { g.line = k + 1; g.jolt = 10; sfx('clang'); }
    if (g.v > 2) for (const e of foes()) if (!e.boss && !(e.ginT > G.tick) && overlap([o.x - 26, o.y - 32, 52, 34], foeBox(e))) { hit(e, 0.6, o.x - o.way * 20, o.y - 16, true); g.jolt = 8; G.shake = max(G.shake, 4); }
    if (g.s >= S.len) { g.st = 'end'; g.v = 0; g.jolt = 12; if (onScreen(o.x, o.y, 60)) { sfx('clang'); G.shake = max(G.shake, 4); } }
  } else { if (!ridden && g.s > NEAR && unseen(g)) g.s = NEAR; g.v = g.s < (ridden ? 90 : 190) && g.v > 1.6 ? max(1.6, g.v * 0.95) : min(ridden ? 6 : 12, g.v + (ridden ? 0.1 : 0.4)); g.s = max(0, g.s - g.v); if (g.s <= 0) home(g); }
  g.roll += (g.s - was) / 6; if (o.leap !== g.air) { g.air = o.leap; if (!o.leap && onScreen(o.x, o.y, 40)) { sfx('clang'); g.jolt = 9; G.shake = max(G.shake, 3); for (const s of [-1, 1]) spawnFx('spark', o.x + s * 14, o.y); } }
  if (!o.leap && floor(g.s / 48) !== floor(was / 48) && onScreen(o.x, o.y, 120)) sfx('rails');
}
function home(g) { const lost = g.st === 'back'; g.st = 'set'; g.called = 0; g.s = 0; g.v = 0; g.line = 0; g.flip = 0; if (lost) g.jolt = 8; for (const q of G.gins || []) if (q.k === 'rubble' && q.gone && !onScreen(q.x * TILE, q.y * TILE, 30)) q.gone = 0; }
// he has leapt from it: its way is still on him, till he comes down on something (after the decks have moved)
export function hopOff(p, on) {
  for (const g of G.gins) { if (g.k !== 'cart') continue; const d = g.decks[0], rid = !!on && on.g === g;
    if (rid) { g.hop = 1; continue; } if (!g.hop) continue;
    if (g.hop === 1) { g.hop = 2; if (runs(g) && !p.onGround) p.vy += clamp(d.dy, -1.2, 0.3); }
    if (p.onGround || p.dead || p.gr || p.state === 'dash' || p.state === 'dive' || !runs(g) || abs(p.x - g.at.x) > 170) { g.hop = 0; continue; }
    const nx = p.x + d.dx; if (![8, 40].some((h) => solid(nx + sign(d.dx) * 6, p.y - h))) p.x = nx; else g.hop = 0; }
}
export const inCart = (p) => !!(p && p.gin && p.gin.g.k === 'cart' && runs(p.gin.g));

// ---- what is laid in the room's own grid
const keyOf = (g) => G.room.id + '#' + (g.k === 'drawbar' ? 'bar' + g.x : g.i);
export function setRots(L) { for (const g of L) if (g.k === 'rot' || g.k === 'drawbar') { g.open = !!(G.save.broken || {})[keyOf(g)]; g.up = g.open ? 1 : 0; lay(g); } }
const lay = (g) => { if (g.k === 'drawbar') { for (let y = g.y - 5; y < g.y; y++) G.room.set(g.x, y, g.open ? T.AIR : T.SOLID); return; } for (let y = g.y; y < g.y + (g.h || 1); y++) for (let x = g.x; x < g.x + g.w; x++) G.room.set(x, y, g.open ? (g.lip ? T.PLAT : T.AIR) : T.SOLID); };
// his boots, shod with the Breaker Irons, or his whole weight in the Grave Dive, come down on rotten boards (src/player.js). Is there a hole there now?
export function breakThrough(p) {
  if (G.scen && G.scen.phase === 'run') return false;   // a room that has shut its doors shuts its floors
  for (const g of G.gins || []) if (g.k === 'rot' && !g.open && p.x > g.x * TILE - 5 && p.x < (g.x + g.w) * TILE + 5 && abs(p.y - g.y * TILE) < 7) {
    g.open = true; (G.save.broken || (G.save.broken = {}))[keyOf(g)] = 1; storeSave(); lay(g); for (let x = g.x; x < g.x + g.w; x++) debris(x * TILE + 8, g.y * TILE + 6, 5, OAK); sfx('smash'); sfx('slam'); G.shake = max(G.shake, 6); G.freeze = max(G.freeze || 0, 3); spawnFx('dust', p.x, p.y); if (g.lip) p.dropT = 14; p.x = clamp(p.x, g.x * TILE + 9, (g.x + g.w) * TILE - 9); return true;
  } return false;
}

// ---- after he has moved (src/gins.js updateGins). ab: his blade's box this tick, or null
let DUST = []; const shed = (x, y, n, c) => { for (let i = 0; i < n && DUST.length < 46; i++) DUST.push({ x: x + (((i * 37 + G.tick * 11) % 100) / 100 - 0.5) * c, y, vy: 0.2 + (i % 4) * 0.15, t: 0, z: (i + G.tick) % 3 }); };
export function stepMine() { const p = G.player; if (G.room.drawn && p && !p.dead && p.onGround && G.tick > (G.graceT || 0) + 40 && !G.cine && !G.cut) { if (hasLamp()) teach('hood', 'THEY GO BY YOUR LIGHT. TAP DOWN TO COVER IT, AND THEY LOSE YOU. TAP AGAIN TO SEE.'); else teach('nolamp', 'DARK AS A BOOT. THERE WERE LAMPS ON THE RACK, UP AT THE PIT’S EYE.'); } if (DUST.length) DUST = DUST.filter((m) => { m.t++; m.vy = min(3.4, m.vy + (m.z ? 0.07 : 0.03)); m.y += m.vy; return m.t < 80 && !solid(m.x, m.y); }); }
export const clearMine = () => { DUST = []; };
export function workMine(g, p, hb, ab, live) {
  if (g.k === 'cart') {
    const d = g.decks[0], rid = p.gin && p.gin.g === g;
    if (rid && runs(g)) { p.x = clamp(p.x, d.x0 + 15, d.x1 - 15); p.sight = [g.at.way * (g.st === 'back' ? -40 : 84), g.at.dip > 0.2 && g.st === 'run' ? 44 : 0]; p.cartEye = 1; } else if (p.cartEye && !(g.hop && runs(g)) && G.gins.every((q) => q.k !== 'cart' || !(p.gin && p.gin.g === q))) { p.sight = null; p.cartEye = 0; }
    (g.forks || []).forEach((f, k) => { const x = f.lever[0] * TILE + 8, y = f.lever[1] * TILE; if (ab && p.atk && f.by !== p.atk && overlap(ab, [x - 14, y - 46, 28, 46])) { f.by = p.atk; g.flip = g.flip === k + 1 ? 0 : k + 1; sfx('lever'); spawnFx('spark', x, y - 30); } });
    if (!live || rid || !p.onGround || p.gin || p.atk || G.rite || G.cine || G.cut) return;
    const by = (q) => abs(p.x - q[0] * TILE) < 40 && abs(p.y - q[1] * TILE) < 10, H = homeOf(g); let act = null;
    if (g.st === 'end' && by(H)) act = () => haul(g); else if (g.st === 'set' || g.st === 'end') for (let k = 0; k < g.R.length; k++) if (by(endOf(g, k)) && !(g.st === 'end' && g.line === k)) act = () => { if (g.st === 'set') { g.line = k; fetch(g); } else { g.then = k; haul(g); } };
    if (act) { G.prompt = { x: p.x, y: p.y - 66, text: '↑ CALL THE TUB' }; if (pressed.up) act(); } return;
  }
  if (g.k === 'lintel') { const x = g.x * TILE + 8, y = g.rail * TILE - LOW; if (live && inCart(p) && overlap(hb, [x - 7, y - 22, 14, 22])) { const g0 = p.gin; hurtPlayer(0, x + g0.g.at.way * 8, { share: 0.08 }); if (p.state === 'flinch' && !p.dead) { p.gin = g0; p.vx = 0; } spawnFx('spark', x, y); sfx('knock'); } return; }
  if (g.k === 'rubble') {
    if (g.gone) return; const x = g.x * TILE + 8, y = g.y * TILE, b = [x - 15, y - 26, 30, 26], burst = () => { g.gone = 1; debris(x, y - 12, 14, ROCK); sfx('smash'); spawnFx('dust', x, y); };
    if (ab && overlap(ab, b)) return burst();
    for (const q of G.gins) if (q.k === 'cart' && q.st === 'run' && !q.at.leap && overlap([q.at.x - 24, q.at.y - 24, 48, 24], b)) { burst(); q.v *= 0.55; q.jolt = 12; G.shake = max(G.shake, 5); if (live && p.gin && p.gin.g === q) { const g0 = p.gin; hurtPlayer(0, x, { share: 0.07 }); if (p.state === 'flinch' && !p.dead) { p.gin = g0; p.vx = 0; } } } return;
  }
  if (g.k === 'roof') return bad(g, p, hb, ab, live);
  if (g.k === 'drawbar') {
    if (g.open) { if (g.up < 1) { g.up = min(1, g.up + 1 / 32); if (g.t % 7 === 0) sfx('rails'); if (g.up >= 1) { sfx('clang'); G.shake = max(G.shake, 2); } } return; }
    const raise = () => { g.open = true; (G.save.broken || (G.save.broken = {}))[keyOf(g)] = 1; storeSave(); lay(g); sfx('lever'); sfx('chainrun'); for (let i = 0; i < 3; i++) spawnFx('dust', x, g.y * TILE); }, x = g.x * TILE + 8, d = p.x - x; if (g.ring) return raise(); if (!live || !p.onGround || p.gin || p.atk || G.rite || G.cine || G.cut || abs(d) > 36 || abs(p.y - g.y * TILE) > 8) return; const own = sign(d) === g.side;
    G.prompt = { x: p.x, y: p.y - 66, text: g.by === 'bell' ? 'IT WAITS ON THE BELL' : g.look === 'stile' ? (own ? '↑ PUSH THROUGH' : 'THE WAY OUT IS NOT A WAY IN') : own ? '↑ DRAW THE BAR' : 'BARRED ON THE FAR SIDE' }; if (own && pressed.up && g.by !== 'bell') raise(); return;
  }
  if (g.k === 'wick') {
    const x = g.x * TILE + 8, y = g.y * TILE; if (g.lit > 0 && --g.lit === 0) { sfx('hiss'); shed(x, y - 6, 3, 6); }
    if (ab && p.atk && g.by !== p.atk && overlap(ab, [x - 12, y - 16, 24, 30])) { g.by = p.atk; g.lit = g.burn || BURN; g.at = g.at || Object.assign(Object.create(G.player), { x, y: g.fl * TILE, vx: 0, vy: 0 }); sfx('candle'); spawnFx('spark', x, y); if (G.room.drawn) teach('wick', 'THEY GO TO THE BRIGHTER LIGHT. COVER YOUR LAMP, AND LET THEM.'); } return;
  }
  if (g.k === 'rack' && live && !G.save.davy && p.onGround && !p.atk && !G.rite && !G.cine && !G.cut && abs(p.x - g.x * TILE) < 26 && abs(p.y - g.y * TILE) < 8) {
    G.prompt = { x: g.x * TILE, y: g.y * TILE - 70, text: '↑ TAKE A LAMP' }; if (pressed.up) { G.save.davy = 1; storeSave(); sfx('relic'); G.msg = { text: 'A MINER’S LAMP. IT SHOWS YOU THE WAY, AND SHOWS YOU TO THEM.', t: 0, x: p.x, y: p.y, life: 420 }; }
  }
}
function bad(g, p, hb, ab, live) {
  const x0 = g.x * TILE, w = g.w * TILE, y = g.y * TILE, fl = g.fl * TILE, mid = x0 + w / 2;
  if (g.st === 'up') {
    if (g.prop !== undefined) { if (ab && p.atk && overlap(ab, [g.prop * TILE - 5, y, 26, fl - y])) { g.st = 'tell'; g.k0 = g.t; g.kick = p.face; sfx('knock'); sfx('creak'); debris(g.prop * TILE + 8, fl - 30, 6, OAK); }
      else if (live && p.onGround && !G.room.dark && abs(p.x - g.prop * TILE - 8) < 52 && abs(p.y - fl) < 8) teach('prop', 'KNOCK OUT THE PROP, AND WHAT IT HOLDS UP COMES DOWN. ON THEM, FOR CHOICE.'); }
    else if (live && p.onGround && p.x > x0 - 2 && p.x < x0 + w + 2 && p.y > y && p.y <= fl + 8) { g.st = 'tell'; g.k0 = g.t; sfx('whisper'); teach('roof', 'THE TIMBERS WHISPER BEFORE A ROOF COMES DOWN. DO NOT STAND AND LISTEN.'); } return;
  }
  const k = g.t - g.k0;
  if (g.st === 'tell') { if (k % 3 === 0) shed(mid, y, 1 + (k >> 4), w - 8); if (k === 20) sfx('creak'); if (k > (g.prop !== undefined ? 20 : g.warn || 44)) { g.st = 'fall'; g.oy = 0; g.vy = 0.8; sfx('grind'); } return; }
  if (g.st !== 'fall') return; g.vy = min(8, g.vy + 0.36); g.oy += g.vy; const b = [x0 + 5, y + g.oy - 30, w - 10, 32];
  for (const e of foes()) if (!e.boss && !(e.ginT > G.tick) && overlap(b, foeBox(e))) hit(e, 0.92, e.x, e.y - 20, true);
  if (live && overlap(hb, b)) hurtPlayer(0, p.x < mid ? x0 + w : x0, { share: 0.16, heavy: true });
  if (y + g.oy >= fl) { g.oy = fl - y; g.st = 'down'; g.k1 = g.t; for (const e of foes()) if (!e.boss && !(e.ginT > G.tick) && overlap([x0, fl - 34, w, 36], foeBox(e))) hit(e, 0.92, e.x, e.y - 20, true); sfx('slam'); sfx('smash'); G.shake = max(G.shake, 8); for (let x = x0 + 8; x < x0 + w; x += 18) { debris(x, fl - 10, 4, ROCK); spawnFx('dust', x, fl); } }
}
// where a fall lies to be stood on (src/gindefs.js place)
export const heapY = (g) => (g.fl - (g.heap || 0)) * TILE;

// ---- how they are drawn
const pic = (c, n, x, y, f) => { if (!ART.atlases.minework?.frames[n]) { need('minework'); return false; } draw(c, 'minework', n, round(x), round(y), f); return true; };
const bar = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const tiltOf = (g) => (g.st === 'back' ? g.at.tilt : g.at.tilt), nod = (g) => (g.jolt > 0 && !still.matches ? (g.jolt & 2 ? 1 : 0) : 0);
export function drawMine(c, g, cx, cy) {
  if (g.k === 'cart') { const o = g.at, x = o.x - cx, y = o.y - cy - nod(g); (g.forks || []).forEach((f, k) => pic(c, 'points_' + (g.flip === k + 1 ? 1 : 0), f.lever[0] * TILE + 8 - cx, f.lever[1] * TILE - cy)); if (x > -60 && x < G.ww + 60) g.look === 'ghost' ? fairPic(c, 'gin_' + tiltOf(g), x, y) : pic(c, 'tubin_' + tiltOf(g), x, y); return; }
  if (g.k === 'lintel') { (g.look === 'ghost' ? fairPic : pic)(c, g.look === 'ghost' ? 'duck' : 'lintel', g.x * TILE + 8 - cx, g.rail * TILE - LOW - cy); return; }
  if (g.k === 'rubble') { if (!g.gone) pic(c, 'rubble', g.x * TILE + 8 - cx, g.y * TILE - cy); return; }
  if (g.k === 'pithead') { pic(c, 'pithead', g.x * TILE - cx, g.y * TILE - cy); return; }
  if (g.k === 'man') { drawMan(c, g, cx, cy); return; }
  if (g.k === 'rot') { pic(c, (g.open ? (g.lip ? 'lip_' : 'open_') : 'rot_') + g.w, g.x * TILE - cx, g.y * TILE - cy); return; }
  if (g.k === 'rack') { pic(c, 'rack_' + (G.save.davy ? 1 : 0), g.x * TILE - cx, g.y * TILE - cy); return; }
  if (g.k === 'wick') { const q = g.lit > 0 ? 1 + (still.matches ? 0 : ((g.t >> 3) + g.i) % 3) : 0; pic(c, 'wick_' + (g.lit > 0 && g.lit < 70 && (g.t >> 2) & 1 ? 0 : q), g.x * TILE + 8 - cx, g.y * TILE - cy); return; }
  if (g.k === 'drawbar') { const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy; if (x < -30 || x > G.ww + 30) return; const u = g.up || 0, off = round(74 * (u < 1 ? u * u * (3 - 2 * u) : 1)); c.save(); c.beginPath(); c.rect(x - 12, y - 80, 24, 80); c.clip(); const fair = g.look === 'stile' || g.by === 'bell'; (fair ? fairPic : pic)(c, fair ? 'stile' : 'gate', x, y - off); c.restore(); if (g.by !== 'bell') fair ? fairPic(c, 'crank_' + (g.open ? 1 : 0), x + g.side * 20, y - 32) : pic(c, 'pull_' + (g.open ? 1 : 0), x + g.side * 17, y - 46); return; }
  if (g.k === 'roof') { const x = g.x * TILE - cx, y = g.y * TILE - cy, jog = g.st === 'tell' && !still.matches ? ((g.t >> 1) & 1 ? 1 : 0) : 0;
    if (g.st === 'down') { pic(c, `heap_${g.w}_${g.heap ? 1 : 0}`, x, g.fl * TILE - cy); } else pic(c, 'roof_' + g.w, x + jog, y + (g.oy || 0));
    if (g.prop !== undefined) { const h = g.fl - g.y; if (g.st === 'up') pic(c, 'prop_' + h, g.prop * TILE + 8 - cx, g.fl * TILE - cy); else if (g.st === 'tell' || g.st === 'fall') pic(c, 'propdown_' + (g.t - g.k0 < 8 ? 0 : 1), g.prop * TILE + 8 - cx, g.fl * TILE - cy, g.kick < 0); } }
}
// the two rods, from under the lowest step to over the highest, a step wherever one is, and a cleat to hold on by over each
function drawMan(c, g, cx, cy) {
  const top = (g.y - 2 * 4 * g.n - 3) * TILE, foot = (g.y + 1) * TILE; for (const s of [0, 1]) { const x = round((g.x + (s ? g.w + g.gap : 0)) * TILE + g.w * 8) - cx, off = round((s ? 1 - g.up : g.up) * 4 * TILE); if (x < -30 || x > G.ww + 30) continue; const y0 = max(-40, top - cy), y1 = min(G.wh + 40, foot - cy); c.save(); c.beginPath(); c.rect(x - 8, y0, 16, y1 - y0); c.clip(); for (let y = top - cy - off - 64; y < y1; y += 64) if (y > -70) pic(c, 'rod', x, y + 64); c.restore(); pic(c, 'collar', x, foot - cy); }
  for (const d of g.decks) { const x = round((d.x0 + d.x1) / 2) - cx, y = round(d.y) - cy; if (y > -60 && y < G.wh + 60 && x > -40 && x < G.ww + 40) pic(c, 'step', x, y); }
}
// before him: the near side of the tub he stands in, its sparks, and what is coming down
export function drawMineFront(c, g, cx, cy) {
  if (g.k === 'cart') { const o = g.at, x = o.x - cx, y = o.y - cy - nod(g); if (x < -60 || x > G.ww + 60) return; (g.look === 'ghost' ? fairPic : pic)(c, `${g.look === 'ghost' ? 'gcar' : 'tub'}_${tiltOf(g)}_${((floor(g.roll) % 4) + 4) % 4}`, x, y);
    if (runs(g) && g.v > 3.2 && !o.leap && !still.matches) for (let i = 0; i < 4; i++) { const k = (g.t + i * 5) % 12, s = o.way * (g.st === 'back' ? -1 : 1), X = round(x - s * (16 + k * 3 + i * 2)), Y = round(y + (o.y - (o.y - o.dip * -s * 0)) - 2 - sin(k / 3.8) * (5 + i * 2) - o.dip * (16 + k * 3)); if (k < 9) { bar(c, k < 4 ? '#fff3a8' : k < 7 ? '#ffc23c' : '#c83a0c', X, Y, k < 5 ? 3 : 2, 1); if (k < 4) bar(c, '#ffc23c', X - s, Y + 1, 2, 1); } } return; }
}
export function drawMineDust(c, cx, cy) { if (still.matches) return; for (const m of DUST) { const x = round(m.x) - cx, y = round(m.y) - cy; if (m.z) { bar(c, m.z > 1 ? '#8d8ca0' : '#6a7095', x, y, 2, 2); bar(c, '#4c4f76', x + 1, y + 2, 1, 1); } else { bar(c, '#4c4f76', x, y, 3, 1); bar(c, '#6a7095', x + 1, y - 1, 1, 1); } } }
// the lamp at his belt, bare or covered
// the crosses chalked on the bad roofs, laid over the dark: a light near one finds it (src/main.js, after the gloom)
export function drawCrosses(c, cx, cy) {
  const p = G.player; if (!p) return; for (const g of G.gins || []) if (g.k === 'roof' && g.st !== 'down' && g.st !== 'fall') { const x = (g.x + g.w / 2) * TILE, y = g.y * TILE + 19 + (g.oy || 0); if (x < cx - 20 || x > cx + G.ww + 20 || y < cy - 20 || y > cy + G.wh + 20) continue;
    let k = !G.room.dark ? 1 : hooded() ? 0.3 : hasLamp() ? clamp(1.7 - hypot(x - p.x, y - p.y + 30) / 150, 0.34, 1) : 0.34; for (const q of G.gins) if (q.k === 'wick' && q.lit > 0) k = max(k, clamp(1.7 - hypot(x - q.x * TILE, y - q.y * TILE) / 130, 0, 1)); c.globalAlpha = round(k * 4) / 4; pic(c, 'cross', x - cx, y - cy); c.globalAlpha = 1; }
}
export function drawDavy(c, cx, cy) { const p = G.player; if (!p || p.dead || G.room.area !== 'mines' || !G.save.davy || G.save.abil.lantern) return; const low = p.state === 'crouch' || p.state === 'slide' ? 14 : 0; pic(c, p.hood ? 'davy_1' : 'davy_0', p.x + p.face * 7 - cx, p.y - 27 + low - cy, p.face < 0); }
