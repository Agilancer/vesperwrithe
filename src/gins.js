// The castle's gins (an old word for an engine): everything in a room that moves by itself and that he rides, times or
// keeps clear of. A room names them in `r.gins`, in tiles (halves allowed), and each is a thing its place would really have:
// what lifts is a hoist on its chains, what swings is a censer, a lamp or a crane's block, what gives way is a loose flag or
// a rotten board. docs/GAMEPLAY_BIBLE.md has the rules for laying them; `node tools/check_gins.mjs` holds every one to them.
//
//   RIDDEN   (x: the left column of the deck, y: the row its top is level with, w: how many tiles wide)
//   lift     { x, y, w, dx, dy, sp = 1, hold = 40, wait, top, rail, raft } or { x, w, stops, call }: the second he works by its lever (src/lever.js)   goes to (x + dx, y + dy) and back; wait: only when he
//            stands on it (and home again when he leaves it); top: the row its chains go up to (else the vault over it), which is
//            the foot of something the picture has there: a wall plate, a gallery; sling: 1, its blocks are lashed to a yard or a great chain;
//            rail: a trolley on a rail at that row; raft: it floats (no chains); hull: what the raft is: 'tilt' or 'casks', a river barge and her load (tools/art/packs/barges.mjs: its widths)
//   swing    { x, y, len, arc = 32, w = 3 }   a deck hung from (x, y) on a chain `len` tiles long, always level
//   wheel    { x, y, r = 5, n = 4, w = 3, T = 720, dir = 1 }   n decks carried round a hub at (x, y)
//   scale    { x, y, x2, y2, w = 3, drop = 6 }   two decks on one chain: his weight on one sends the other up
//   slab     { x, y, w, hold = 32, back = 240 }   flags or boards that shake under him, one by one, and go
//   pane     { x, y, w, T = 260, on = 0.6 }   a floor of light, there by turns; it flickers before it goes
//   bed      { x, y, w = 4, look, top, lean, cap }   a hanging garden's bed, on chains from the vault (or from row `top`): it goes toward the end
//            he stands at, gives under him when he lands and keeps the way he came with, so that walking it to and fro swings it farther
//            and farther (as far as `cap` px); the wind moves it too. It knows no clock: it moves only when something moves it
//   bounce   { x, y, w = 3, v = 7.4 }   (x: its middle) throws him up: an awning, a great cap, a bellows
//   cart man lintel rubble roof wick rot rack   the Whispering Mines': tubs on rails, bad roofs, lamps to strike alight, rotten boards (src/minework.js)
//   sluice punt weir stream dbell   the Drowned Quarter's: a wheel that turns the tide, what floats on it, a gate on a float, a race, a travelling bell (their figures: src/tide.js)
//   rope horses cannon striker booth masks   the Carnival of Ash's: slack ropes, the roundabout, a cannon to be fired out of, the strongman's machine, a game played again, a wax face (src/fairwork.js); a `wheel` with
//            look: 'great' is the great wheel
//   glass loose stander   the Inverted Keep's: a glass that is struck and turns over, the furniture that falls down when it does and up when its sand has run, lamps that stand on their chains (src/turnwork.js)
//   orrery   { x, y, arms: [[row, reach, T, ph, world], ...] }   the great orrery: a dish to stand on at the end of every arm that goes round its post (src/machines.js)
//   HURTS    (a share of his whole life, whatever he wears: src/player.js hurtPlayer o.share)
//   bob      { x, y, len, arc = 38, r = 13 }   a weight that swings on a chain from (x, y)
//   jet      { x, y, dir = 'up', len = 4, off = 95, tell = 32, on = 46 }   stuff: steam, fire, frost or acid, from a grate or a spout
//   spikes   { x0, x1, y }   the foot of a pit (y: the row of the floor they stand on): it sets him back on his last sound footing
//   stakes   { x0, x1, y, off = 90, tell = 26, on = 44 }   that come up out of the floor
//   press    { x, w = 4, y0, y1, rest = 92, tell = 30, hold = 36, up = 60 }   its foot at row y0 at rest, on the floor row y1 when it falls;
//            look: 'hammer', a drop hammer, or 'beam', the wine press, its great beam hauled up over column `haul` (src/machines.js)
//   darts    { x, y, dir = 1, every = 170, plate }   a slit in a wall; plate: [column, row] of the flag that looses it
//   roll     { x, y, dir = 1, every = 280, life = 520 }   barrels or iron balls sent down a floor and its stairs
//   MOVES HIM
//   belt     { x0, x1, y, v = 0.7 }   an ore belt along a floor
//   draught  { x, w = 3, y0, y1, off = 0, on }   hot air or steam that carries him up a shaft, from row y1 up to y0
//   gust     { x0, y0, x1, y1, v = 0.8, off = 170, tell = 40, on = 70 }   out of doors only (there is no wind in the castle)
//   HIS TO USE
//   drop     { x, y, w = 5, fl, cleat }   a great lamp whose rope is made fast at cleat [column, row]: cut it and the lamp comes down on
//            what stands under it (x: its middle, y: the row of its foot, fl: the row of the floor)
//   bell     { x, y, big, R = 190, rest = 420 }   (x: its middle, y: the row of its lip) struck, kicked or shot at, it tolls: a gold ring goes out R px and
//            every foe it passes stands stock still (src/toll.js), every lamp on a rope is shaken loose. Then it hums for `rest` ticks before it will toll
//            again; the Heel springs him off it, ringing or not
//   engine   { x, y, dir = 1, aim, lo, hi, load }   a great ballista to man, lay and loose; breach { x, y }: the bad wall its bolt brings down (src/engines.js has both)
//   flier    { x, y, dx = 8, dy = 0, look, n = 1, sp }   (out of doors) what goes by overhead and bears one kick: the Heel (down + jump) springs him off it, and it sinks
//            under him and comes up again. look: 'rook' or 'gull', out from (x, y) to (x + dx, y + dy) and home again `up` = 3 rows higher; 'lantern', paper ones the city lets up, one way, n of them
//            on the line, each gone at its end. No blade harms them and none of them bears his weight
// OUT OF DOORS, or where there is no vault: a lift, a swing or a bob may hang from a derrick: mast: [column, row], a mast that stands on the floor or roof
// whose top row is `row`, a jib from its head out to over the gin (14 tiles at most, 5 rows or more over any floor it crosses, no stone in its way), a
// strut under it, a windlass at its foot and stones on its short arm, which reaches three tiles the other way. The jib's underside is a lift's `top`
// (give it one, 5 rows or more over its highest stand), a swing's or a bob's own pivot. Of the gin's skin; drawn behind him.
// Any of them: ph (0 to 1: where in its round it starts; each starts at rest, so a man who arrives at a run meets it open),
// skin (what it is made of; else the area's, SKIN). Times are ticks. A gin's hurt takes foes too, when he is by to see it.
// Pictures: the `gins` pack (tools/art/packs/gins.mjs); a beam or a chain at an angle is set pixel by pixel, never turned.
import { SKIN, rides, vaultOver, mastOf, ginsOf, along, turnOf, pressOf, paneOf, place } from './gindefs.js';   // what each is and where it stands at a tick: pure data
import { G, rnd, irnd, clamp, overlap } from './state.js';
import { TILE, T } from './rooms.js';
import { solid, floorAt, onScreen } from './world.js';
import { ART, draw, need } from './assets.js';
import { hbox, hurtPlayer, setBack } from './player.js';
import { foes, smite, foeBox } from './enemies.js';
import { spawnFx, debris } from './fx.js';
import { sfx } from './audio.js';
import { held } from './input.js';
import { tollOut } from './toll.js';
import { teach } from './magic.js';
import { drawOrrery, drawPress, pressLands, toneFor, PACK as MACHINE } from './machines.js';   // the castle's great machines
import { workLift, callLift, drawCar, drawCalls } from './lever.js';   // the lifts with a lever
import { layTide, stepTide, layWeirs, workTide, drawTidework, drawTideFront } from './tide.js';
import { MINE, runCart, hopOff, setRots, workMine, stepMine, clearMine, drawMine, drawMineFront, drawMineDust } from './minework.js';
import { FAIR, stepFair, workFair, clearFair, drawFair, drawFairFront, drawGreat, fairPic } from './fairwork.js';
import { TURN, stepTurn, workTurn, clearTurn, drawTurn } from './turnwork.js';
import { workEngine, drawEngine, drawBreach, drawBolts, setBreaches, letGo } from './engines.js';

const { sin, cos, round, floor, ceil, abs, min, max, PI, sign } = Math, GRAV = 0.215;
export { SKIN, rides, vaultOver, ginsOf, turnOf, pressOf, paneOf };
const TONE = {   // [ink, dark, mid, light, lit edge]: a chain's, a beam's, and a gin's own stuff until its picture is in
  oak: ['#140d1f', '#2b1814', '#653c22', '#8a5a30', '#b3824a'], iron: ['#090a14', '#141828', '#3a4560', '#5d6c88', '#93a3b8'], brass: ['#150b12', '#48291c', '#8f662a', '#b58d3e', '#dcbf6c'],
  gilt: ['#140d1f', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], stone: ['#0d0b18', '#24223f', '#4c4f76', '#6a7095', '#b9c4d6'], green: ['#0c1416', '#122e2d', '#1e4944', '#346e5f', '#7fc4b4'],
};
const toneOf = (g) => TONE[g.skin] || TONE.iron;
const HURT = { bob: 0.12, jet: 0.1, spikes: 0.12, stakes: 0.12, press: 0.18, darts: 0.08, roll: 0.12, drop: 0.2 };   // of his whole life
const FOE = { bob: 0.3, jet: 0.16, stakes: 0.25, press: 0.8, roll: 0.35, drop: 0.85, darts: 0.2 };                  // of a foe's

// the small packs a room's gins are drawn from: asked for at its door, and again at every frame while he is in it, or a crowd of foes on the screen crowds them out of memory
const packsOf = (L) => ['gins', L.some((g) => g.k === 'bed') && 'gardenbeds', L.some((g) => g.k === 'bell') && 'bells', L.some((g) => g.k === 'flier') && 'fliers', L.some((g) => g.hull) && 'barges', L.some((g) => g.k === 'engine') && 'engines', L.some((g) => g.stops) && 'cars', L.some((g) => g.k === 'orrery' || g.look === 'hammer') && 'machines', L.some((g) => g.look === 'beam') && MACHINE.beam, L.some((g) => TIDE[g.k]) && 'tideworks', L.some((g) => MINE[g.k]) && 'minework', L.some((g) => FAIR[g.k] || g.look === 'great' || g.look === 'ghost' || g.look === 'stile' || g.look === 'bar' || g.look === 'lamp' || g.stuff === 'drum' || g.by === 'bell') && 'fairwork', L.some((g) => TURN[g.k]) && 'turnwork'].filter(Boolean);
const TIDE = { sluice: 1, punt: 1, weir: 1, stream: 1, dbell: 1 };
export function makeGins() { for (const g of G.gins || []) letGo(g); for (const l of G.room.liquids || []) if (l.bells) l.bells = l.bells.filter((b) => b.length === 4 && !b.moves); layTide(); G.gins = ginsOf(G.room); layWeirs(); setBreaches(G.gins); setRots(G.gins); clearMine(); clearFair(); clearTurn(); G.gins.packs = packsOf(G.gins); if (G.player) G.player.gin = null; if (G.gins.length) G.gins.packs.forEach(need); }

// ---- before he moves: every deck goes on, and takes him with it (src/main.js, ahead of updatePlayer)
export function stepGins() {
  stepTide(); const p = G.player, L = G.gins; if (!L || !L.length || !p) return;
  const on = p.onGround && p.gin ? p.gin : null;
  for (const g of L) {
    g.t++; const ridden = on && on.g === g;
    if (g.stops) workLift(g, ridden, p); else if (g.k === 'cart') runCart(g, ridden, p);
    else if (g.k === 'lift' && g.wait) { const go = ridden ? 1 : g.go > 0 && (g.idle = (g.idle || 0) + 1) > 70 ? -1 : 0; if (ridden) g.idle = 0; if (go && !(go > 0 && g.go >= g.trav) && g.go % 40 === 0) sfx('chainrun'); g.go = clamp(g.go + go, 0, g.trav); }
    if (g.k === 'scale') { const want = ridden ? (on.k === 0 ? 1 : -1) * g.drop * TILE : 0, d = want - g.s, v = ridden ? 1.1 : 0.45; if (abs(d) > 0.01) { g.s += clamp(d, -v, v); if (ridden && G.tick % 34 === 0) sfx('chainrun'); } }
    if (g.k === 'bed') swayBed(g, ridden, p); if (FAIR[g.k]) stepFair(g, ridden, p); if (TURN[g.k]) stepTurn(g, ridden, p);
    if (g.k === 'back' && g.kick) { g.kick = 0; const d = g.decks[0]; if (!p.dead && d && d.on && (ridden || (!p.onGround && p.x > d.x0 && p.x < d.x1 && p.y > d.y - 96 && p.y < d.y + 6))) throwOff(g, p, !ridden); }
    if (g.k === 'slab') for (let k = 0; k < g.w; k++) { const q = g.st[k];
      if (q.down) { q.vy = min(6, q.vy + GRAV); q.y += q.vy; if (++q.down > g.back && !overlap(hbox(p), [(g.x + k) * TILE - 4, g.y * TILE - 8, 24, 26])) Object.assign(q, { down: 0, t: 0, y: 0, vy: 0, born: 16 }); continue; }
      if (q.born) q.born--;
      if (ridden && on.k === k || q.t) { if (!q.t) sfx('creak'); if (++q.t % 9 === 0) debris((g.x + k + 0.5) * TILE, g.y * TILE + 10, 1, toneOf(g).slice(1, 4)); if (q.t > g.hold) { q.down = 1; q.vy = 0.4; q.y = 0; sfx('thud'); } } }
    if ((g.dip || g.dv) && g.k !== 'rope') { g.dv += -g.dip * 0.12; g.dv *= 0.86; g.dip += g.dv; if (abs(g.dip) < 0.05 && abs(g.dv) < 0.05) g.dip = g.dv = 0; }
    place(g);
  }
  hopOff(p, on); if (!on) return;
  const d = on.g.decks[on.k]; if (!d || !d.on || p.x < d.x0 - 3 || p.x > d.x1 + 3) { p.gin = null; return; }
  const nx = p.x + d.dx; if (!solid(nx - 6, p.y - 8) && !solid(nx + 6, p.y - 8) && !solid(nx - 6, p.y - 40) && !solid(nx + 6, p.y - 40)) p.x = nx;
  if (d.dy < 0 && (solid(p.x - 5, d.y - 54) || solid(p.x + 5, d.y - 54))) { p.gin = null; p.dropT = 12; p.onGround = false; return; }   // no room for him over it: he is let down through it, never crushed
  p.y = d.y; p.gin = d;
}
// The Living Stair kicks: if he has leapt it catches him under the boots and up he goes, higher than he could leap; if he stood there it has him off, down the way he came
function throwOff(g, p, up) {
  p.gin = null; p.onGround = false; p.coyote = 0; if (up) { p.vy = -8.7; p.leapUp = true; p.airJumps = 0; p.landT = 0; if (!p.atk) p.state = 'jump'; sfx('dash'); spawnFx('dust', p.x, p.y); return; }
  hurtPlayer(0, p.x - g.way * 20, { share: 0.09 }); p.vy = -5; p.vx = g.way * 3; p.dropT = 14;
}
// A hanging bed: a weight on long chains. It is drawn toward the end he stands at, and swings about that; empty it comes to rest under its hooks.
// Where the swing would pass its cap it is held there, and loses its way. (g.s: px off its place, g.v: px a tick)
function swayBed(g, ridden, p) {
  const u = ridden ? clamp((p.x - (g.x + g.w / 2) * TILE - g.s) / (g.w * 8), -1, 1) : 0, K = (GRAV * 2.1) / (g.len * TILE);
  if (g.had && !ridden && !p.onGround) g.v -= clamp(p.vx, -2, 2) * 0.22; g.had = ridden;   // he kicks off it
  const was = g.v; g.v += (u * g.lean - g.s) * K; g.v *= ridden ? 0.993 : 0.986; g.s += g.v; if (g.s > g.hi || g.s < -g.lo) { const hard = g.s > 0 ? g.hi < g.cap : g.lo < g.cap; if (hard && abs(g.v) > 0.7) sfx('thud'); g.s = clamp(g.s, -g.lo, g.hi); g.v *= hard ? -0.3 : 0.5; }
  if (!ridden && abs(g.s) < 0.3 && abs(g.v) < 0.02) g.s = g.v = 0; if (sign(was) !== sign(g.v) && abs(g.s) > 9 && onScreen(g.decks[0].x0, g.decks[0].y, 40)) sfx('creak');
}
// The deck he is on or steps onto: from the floor beside it, or down onto it (feet between p.y and `bottom`)
export function deckAt(p, bottom = p.y) {
  if (p.dropT > 0 || !G.gins || !G.gins.length) return null; let best = null; const walk = bottom === p.y;
  for (const g of G.gins) for (const d of g.decks) {
    if (!d.on || p.x < d.x0 || p.x > d.x1) continue;
    if (walk ? d.y >= p.y - 6 && d.y <= p.y + 4 : p.y <= d.y + max(0, -d.dy) + 1 && d.y <= bottom + max(0, d.dy)) if (!best || d.y < best.y) best = d;
  }
  return best;
}
// he has come down onto a deck: a hung one gives under him, and one that throws throws him up (the jump held, higher)
export function landOn(d) {
  const g = d.g, p = G.player;
  if (g.k === 'bed') { g.dv = min(2.6, 1.1 + max(0, p.vy) * 0.3); g.v += clamp(p.vx, -2.4, 2.4) * 0.3; sfx('creak'); if (g.look !== 'pool') spawnFx('dust', p.x, d.y); }
  else if (g.k === 'cart') { g.push = p.vy > 2.2 ? 1 : 0; g.jolt = 6; sfx('clank'); }
  else if (g.k === 'rope') { g.dv = (g.dv || 0) + min(4.4, max(0, p.vy) * 0.72); g.at = clamp((p.x / TILE - g.x0) / (g.x1 - g.x0), 0.02, 0.98); sfx('creak'); }
  else if (g.k === 'loose' || g.k === 'stander') { g.dv = 1.1; sfx(g.k === 'loose' ? 'thud' : 'clank'); }
  else if (g.k === 'lift' || g.k === 'swing') { g.dv = g.hull ? 0.9 : 1.3; sfx(g.raft ? 'step' : 'clank'); }
  else if (g.k === 'bounce' && !p.dead && p.state !== 'hurt') { p.vy = -g.v * (held.jump ? 1.12 : 1); p.onGround = false; p.gin = null; p.leapUp = true; p.airJumps = 0; p.tumbled = 0; p.coyote = 0; p.landT = 0; if (!p.atk) p.state = 'jump'; g.sq = 14; sfx('dash'); spawnFx('dust', p.x, d.y); }
}
// is this floor one of the pits' stakes (no footing to be set back on)
export const onSpikes = (x, y) => (G.gins || []).some((g) => g.k === 'spikes' && x >= g.x0 * TILE - 4 && x <= (g.x1 + 1) * TILE + 4 && abs(y - g.y * TILE) < 20);

// ---- after he has moved: what they do to him, and to the dead
const blow = (share, x, o = {}) => hurtPlayer(0, x, { share, ...o });
function strikeFoes(g, b, x) {
  const p = G.player; if (!FOE[g.k] || abs(p.x - x) > 420) return;
  for (const e of foes()) { if (e.boss || e.ginT > G.tick || !overlap(b, foeBox(e))) continue; e.ginT = G.tick + 50; e.awake = true; smite(e, max(1, round((e.hpMax || e.hp) * FOE[g.k])), x, b[1] + b[3] / 2, { kind: 'gin', cls: g.k === 'press' || g.k === 'drop' || g.k === 'bob' ? 'heavy' : 'stab', heavy: g.k === 'press' || g.k === 'drop', soft: true }); }
}
const near = (g, x, y, m = 60) => onScreen(x, y, m);
// ab: the box of his blade this tick, or null (src/enemies.js hands it over, as it does to the candles)
export function updateGins(ab) {
  const p = G.player, L = G.gins; if (!L || !L.length || !p) return; const hb = hbox(p), live = !p.dead; stepMine();
  for (const g of L) {
    switch (g.k) {
      case 'bob': { const R = g.r, b = [g.bx - R, g.by - R + 6, R * 2, R * 2 - 2]; if (live && overlap(hb, b)) blow(HURT.bob, g.bx - sign(g.bx - p.x || 1) * -8); strikeFoes(g, b, g.bx); if (g.t % g.T === 0 || g.t % g.T === g.T >> 1) if (near(g, g.bx, g.by, 0) && abs(p.x - g.bx) < 200) sfx('creak'); break; }
      case 'jet': { const [st, k] = turnOf(g), x = g.x * TILE + 8, y = g.y * TILE; if (!near(g, x, y)) break;
        if (st === 'tell' && k === 0) sfx('hiss'); if (st !== 'on') break; const n = min(1, k / 5) * g.len * TILE;
        const b = g.dir === 'up' ? [x - 7, y - n, 14, n] : g.dir === 'down' ? [x - 7, y, 14, n] : g.dir === 'right' ? [x, y - 7, n, 14] : [x - n, y - 7, n, 14];
        if (k > 2 && live && overlap(hb, b)) blow(HURT.jet, g.dir === 'up' || g.dir === 'down' ? x : g.dir === 'right' ? x - 20 : x + 20); if (k > 2) strikeFoes(g, b, x); break; }
      case 'spikes': { const x0 = g.x0 * TILE - 2, x1 = (g.x1 + 1) * TILE + 2, y = g.y * TILE; if (live && p.x > x0 && p.x < x1 && p.y > y - 9 && p.y < y + 24 && p.vy >= 0) setBack(HURT.spikes); break; }
      case 'stakes': { const [st, k] = turnOf(g), x0 = g.x0 * TILE + 2, w = (g.x1 - g.x0 + 1) * TILE - 4, y = g.y * TILE; if (!near(g, x0 + w / 2, y)) break;
        if (st === 'tell' && k === 0) sfx('grind'); if (st === 'on' && k === 0) sfx('clang'); if (st !== 'on' || k > g.on - 6) break; const b = [x0, y - 14, w, 14]; if (live && overlap(hb, b)) blow(HURT.stakes, p.x - p.face); strikeFoes(g, b, x0 + w / 2); break; }
      case 'press': { const [st, k, u] = pressOf(g), x0 = g.x * TILE, w = g.w * TILE, y0 = g.y0 * TILE, y1 = g.y1 * TILE, y = y0 + (y1 - y0) * u, was = g.py ?? y; g.py = y; const seen = near(g, x0 + w / 2, y1, 40);
        if (st === 'tell' && seen) { if (k === 0) sfx('grind'); if (k % 7 === 0) debris(x0 + rnd(4, w - 4), y0 + (g.look === 'beam' ? 56 : 2), 2, toneFor(g) || toneOf(g).slice(1, 4)); }
        if (st === 'fall' && k === 8 && seen && !pressLands(g, x0 + w / 2, y1)) { sfx('slam'); G.shake = max(G.shake, 5); for (let i = 0; i < 4; i++) spawnFx('dust', x0 + (w * (i + 0.5)) / 4, y1, { front: true }); }
        const top = y - 40, b = [x0 + 2, st === 'fall' ? was - 10 : top, w - 4, st === 'fall' ? y - was + 10 : y - top];
        if (live && overlap(hb, b)) { if (st !== 'fall' && !p.onGround && y1 - y >= 58 && p.y - y > 20) { p.y = max(p.y, y + 55); p.vy = max(p.vy, 0); break; }   // he has jumped up under it: a bump on the head, not a shove aside
          const side = p.x < x0 + w / 2 ? -1 : 1; if (st === 'fall') blow(HURT.press, p.x - side * 10, { heavy: true }); p.x = side < 0 ? min(p.x, x0 - 7) : max(p.x, x0 + w + 7); p.vx = 0; }   // what is down is a wall
        if (st === 'fall') strikeFoes(g, b, x0 + w / 2); break; }
      case 'darts': { const x = g.x * TILE + (g.dir > 0 ? 16 : 0), y = g.y * TILE + 8;
        if (g.plate) { const at = [g.plate[0] * TILE, g.plate[1] * TILE], down = live && p.onGround && p.x > at[0] - 4 && p.x < at[0] + 20 && abs(p.y - at[1]) < 3; if (down && !g.down && !(g.cool > 0)) { g.arm = 26; g.cool = 100; sfx('clank'); } g.down = down; if (g.cool > 0) g.cool--; }
        else if (g.t % g.every === g.every - 26 && near(g, x, y, 80)) g.arm = 26;
        if (g.arm > 0 && --g.arm === 0) { g.fly.push({ x, y, t: 0 }); sfx('swing'); }
        for (const s of g.fly) { s.x += g.dir * 4.4; s.t++; if (solid(s.x + g.dir * 6, s.y) || s.t > 240) { s.dead = 1; spawnFx('spark', s.x, s.y); continue; } const b = [s.x - 7, s.y - 2, 14, 4]; if (live && overlap(hb, b) && !(p.inv > 0)) { blow(HURT.darts, s.x - g.dir * 10); s.dead = 1; } if (ab && overlap(ab, b)) { s.dead = 1; sfx('clang'); spawnFx('spark', s.x, s.y); } if (!s.dead) strikeFoes(g, b, s.x - g.dir * 10); }
        g.fly = g.fly.filter((s) => !s.dead); break; }
      case 'roll': rollers(g, p, hb, ab, live); break;
      case 'belt': { const x0 = g.x0 * TILE, x1 = (g.x1 + 1) * TILE, y = g.y * TILE; if (p.onGround && p.x > x0 && p.x < x1 && abs(p.y - y) < 2 && !p.dead) { const nx = p.x + g.v; if (!solid(nx + 6 * sign(g.v), p.y - 6) && !solid(nx + 6 * sign(g.v), p.y - 40)) p.x = nx; }
        for (const e of G.enemies) if (!e.boss && !e.dead && e.x > x0 && e.x < x1 && abs(e.y - y) < 2 && !solid(e.x + g.v * 8, e.y - 8)) e.x += g.v; break; }
      case 'draught': { const st = g.off ? turnOf(g)[0] : 'on', x0 = g.x * TILE, x1 = x0 + g.w * TILE; if (st === 'tell' && turnOf(g)[1] === 0 && near(g, x0, g.y1 * TILE)) sfx('hiss');
        if (st === 'on' && live && p.x > x0 && p.x < x1 && p.y > g.y0 * TILE && p.y <= g.y1 * TILE + 2 && p.state !== 'dive' && p.state !== 'hurt') { if (p.onGround) { p.onGround = false; p.y -= 1; p.gin = null; } p.vy = max(-3.1, p.vy - 0.52); p.leapUp = true; p.airJumps = 0; if (!p.atk && p.state !== 'jump') p.state = 'jump'; } break; }
      case 'gust': { const [st, k] = turnOf(g); if (st === 'tell' && k === 0 && overlap(hb, [g.x0 * TILE, g.y0 * TILE, (g.x1 - g.x0) * TILE, (g.y1 - g.y0) * TILE])) sfx('hiss'); if (st === 'on' && live && p.x > g.x0 * TILE && p.x < g.x1 * TILE && p.y > g.y0 * TILE && p.y < g.y1 * TILE) { const v = g.v * min(1, k / 10) * (p.onGround ? 0.6 : 1), nx = p.x + v; if (!solid(nx + 6 * sign(v), p.y - 8) && !solid(nx + 6 * sign(v), p.y - 40)) p.x = nx; } break; }
      case 'bounce': if (g.sq > 0) g.sq--; break;
      case 'drop': lamp(g, p, hb, ab, live); break;
      case 'bell': bellAt(g, p, ab); break;
      case 'lift': if (g.stops) callLift(g, p, ab, live); break;
      case 'flier': flyBy(g, p, live); break;
      case 'engine': workEngine(g, p, live); break;
      case 'sluice': case 'stream': case 'dbell': workTide(g, p, live); break;
      default: if (MINE[g.k]) workMine(g, p, hb, ab, live); else if (FAIR[g.k]) workFair(g, p, hb, ab, live); else if (TURN[g.k]) workTurn(g, p, hb, ab, live);
    }
  }
}
function rollers(g, p, hb, ab, live) {
  if (g.t % g.every === 50 && abs(p.x - g.x * TILE) < 700 && abs(p.y - g.y * TILE) < 400 && g.run.length < 3) g.run.push({ x: g.x * TILE + 8, y: g.y * TILE, vx: g.dir * 1.6, vy: 0, a: 0, t: 0 });
  for (const s of g.run) {
    s.t++; const f = s.vy >= 0 ? floorAt(s.x, s.y - 12, s.y + max(6, s.vy + 1)) : null;
    if (f !== null && f >= s.y - 12) { if (s.vy > 3) { sfx('thud'); spawnFx('dust', s.x, f); } s.y = f; s.vy = 0; } else { s.vy = min(5.5, s.vy + GRAV); s.y += s.vy; }
    s.x += s.vx; s.a += abs(s.vx) / 11;
    const b = [s.x - 10, s.y - 21, 20, 20], burst = () => { s.dead = 1; if (g.stuff === 'barrel') { debris(s.x, s.y - 10, 10, TONE.oak.slice(1)); sfx('knock'); } else { spawnFx('dust', s.x, s.y); sfx('thud'); } };
    if (solid(s.x + sign(s.vx) * 11, s.y - 14) || s.t > g.life || s.y > G.rh + 40) { burst(); continue; }
    if (ab && g.stuff === 'barrel' && overlap(ab, b)) { burst(); if (Math.random() < 0.25) G.drops.push({ type: 'coin', v: irnd(2, 6), x: s.x, y: s.y - 12, vx: 0, vy: -2.4, t: 0, rest: false }); continue; }
    if (live && overlap(hb, b) && !(p.inv > 0)) { blow(HURT.roll, s.x); if (g.stuff === 'barrel') burst(); }
    strikeFoes(g, b, s.x);
  }
  g.run = g.run.filter((s) => !s.dead);
}
function lamp(g, p, hb, ab, live) {
  const x = g.x * TILE, y = g.y * TILE, fl = g.fl * TILE;
  if (g.st === 'hung' && (G.tolls || []).some((q) => q.kind === 'stun' && Math.hypot(x - q.x, y - q.y) < q.r)) { g.st = 'shake'; g.k0 = g.t; sfx('chainrun'); return; }   // a bell has shaken it loose
  if (g.st === 'hung') { const c = g.cleat && [g.cleat[0] * TILE, g.cleat[1] * TILE - 14, 16, 30], hit = ab && ((c && overlap(ab, c)) || overlap(ab, [x - g.w * 8, y - 22, g.w * 16, 26])); if (hit) { g.st = 'shake'; g.k0 = g.t; sfx('chainrun'); } return; }
  if (g.st === 'shake') { if (g.t - g.k0 > 12) { g.st = 'fall'; g.vy = 0.5; } return; }
  if (g.st !== 'fall') return;
  g.vy = min(7.5, g.vy + 0.34); g.oy += g.vy; const b = [x - g.w * 8 + 4, y + g.oy - 26, g.w * 16 - 8, 28];
  strikeFoes(g, b, x); if (live && overlap(hb, b)) blow(HURT.drop, x, { heavy: true });
  if (y + g.oy >= fl) { g.oy = fl - y; g.st = 'wreck'; strikeFoes(g, [b[0] - 10, fl - 40, b[2] + 20, 40], x); sfx('slam'); sfx('clang'); G.shake = max(G.shake, 7); debris(x, fl - 8, 14, TONE.gilt.slice(1)); for (let i = -2; i <= 2; i++) spawnFx('dust', x + i * 14, fl, { front: true }); }
}

// a bell he may strike: where its bronze is, and the toll of it. While it still hums, a blow only knocks on it
const bronze = (g) => [g.x * TILE - g.r + 1, g.pin + 2, g.r * 2 - 2, g.h + 6], humming = (g) => g.t - g.k0 < g.rest;
function strikeBell(g, from) {
  const x = g.x * TILE; if (g.t - g.k0 < 24 && g.k0 > 0) return; g.away = Math.sign(x - from) || 1; if (humming(g)) { g.knock = g.t; sfx('clank'); return; }
  g.k0 = g.t; g.knock = 0; tollOut(x, g.pin + g.h - 6, 'stun', g.R); G.shake = max(G.shake, g.big ? 5 : 3); G.freeze = max(G.freeze || 0, 3); spawnFx('spark', x - g.away * g.r, g.pin + g.h - 6);
}
function bellAt(g, p, ab) {
  const b = bronze(g); if (ab && g.blade !== p.atk && overlap(ab, b)) { g.blade = p.atk; strikeBell(g, p.x); } if (!ab) g.blade = null;
  for (const s of G.shots || []) if (!s.dead && s.tolled !== g && overlap([s.x - 5, s.y - 5, 10, 10], b)) { s.tolled = g; strikeBell(g, s.x - (s.vx || 0) * 4); }
  if (humming(g) && (g.t - g.k0) % 60 === 0 && g.t - g.k0 < g.rest - 40) g.hum = g.t;
  if (g.t % 20 === 0 && !humming(g) && abs(p.x - g.x * TILE) < 130 && abs(p.y - g.y * TILE) < 130 && !G.msg && !G.scen && G.enemies.some((e) => !e.dead && !e.boss && abs(e.x - g.x * TILE) < g.R)) teach('bell', 'STRIKE THE BELL. WHOEVER HEARS IT STANDS STOCK STILL A WHILE.');
}
// his boot on a bell (src/player.js, the Heel): it springs him, and rings if it will
export function heelBell(p) { for (const g of G.gins || []) if (g.k === 'bell' && overlap([p.x + (p.face > 0 ? -6 : -20), p.y - 16, 26, 20], bronze(g))) { strikeBell(g, p.x); if (humming(g) && g.k0 !== g.t) sfx('thud'); return true; } return false; }
// What flies by: trodden on, it drops under his boot and labours up again (b.sink, on a spring); a bird shouts and sheds a feather or two, a lantern gutters
const GOES = { rook: ['#2d355f', '#161837'], gull: ['#e2dccc', '#80808c'], lantern: ['#ffc23c', '#c83a0c'] };
function flyBy(g, p, live) {
  let by = 0;
  for (const b of g.birds) { b.v += -b.sink * 0.012; b.v *= 0.94; b.sink += b.v; if (abs(b.sink) < 0.05 && abs(b.v) < 0.02) b.sink = b.v = 0; if (b.on > 0.9 && abs(p.x - b.x) < 110 && p.y > b.y - 40 && p.y < b.y + 120) by = 1; }
  if (by && live && g.t % 20 === 0 && !G.msg) teach('flier', g.look === 'lantern' ? 'A SKY LANTERN BEARS ONE KICK. LEAP, THEN DOWN + JUMP ABOVE IT, AND ON TO THE NEXT.' : 'A FAT BIRD BEARS ONE KICK. LEAP, THEN DOWN + JUMP ABOVE IT, AND UP YOU GO.');
}
// his boot on one (src/player.js, the Heel). Each bears one kick, and none again till it has come up
export function heelFlier(p) {
  const box = [p.x + (p.face > 0 ? -8 : -20), p.y - 14, 28, 20];
  for (const g of G.gins || []) if (g.k === 'flier') for (const b of g.birds) {
    if (b.on < 0.9 || g.t - b.k0 < 26 || !overlap(box, [b.x - 13, b.y - 8, 26, 18])) continue;
    b.k0 = g.t; b.v = 2.1; G.freeze = max(G.freeze || 0, 2); const c = GOES[g.look]; sfx(g.look === 'lantern' ? 'thud' : 'caw'); spawnFx(g.look === 'lantern' ? 'spark' : 'dust', b.x, b.y - 4); debris(b.x, b.y, g.look === 'lantern' ? 4 : 5, c); return true;
  }
  return false;
}
// how far it leans, in the painter's steps
const leanOf = (g) => { const t = g.t - g.k0, n = g.knock ? g.t - g.knock : 999; return clamp(round((t < 300 ? 5.2 * Math.exp(-t / 88) * sin(t * (g.big ? 0.105 : 0.14)) : 0) * g.away + (n < 40 ? 1.4 * Math.exp(-n / 14) * sin(n * 0.4) * g.away : 0)), -5, 5); };

// ---------------------------------------------------------------- drawing
const pic = (n) => { const a = ART.atlases.gins; return a && a.frames[n] ? n : null; };
const R = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const put = (c, n, x, y, flip) => { if (!pic(n)) return false; draw(c, 'gins', n, x, y, flip); return true; };
// what each stuff's chains are forged of (its rope, of oak), what its long timbers are, and what throws him in a place that leaves it unsaid
const LINK = { oak: 'rope', stone: 'iron', iron: 'iron', brass: 'brass', gilt: 'gilt', green: 'green' }, ARM = { stone: 'oak' }, THROWS = { woods: 'cap', conservatory: 'leaf', foundry: 'bellows', cinder: 'bellows', barracks: 'bellows' };
const ROPE = { skin: 'oak' };
const clipped = (c, x, y, w, h, fn) => { if (w <= 0 || h <= 0) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fn(); c.restore(); };
// a chain (or a rope) from (x0, y0) down to (x1, y1), link by link along its line, counted from its foot, so that it runs up over
// its wheel as what hangs from it is raised (ph: px it has run up from its foot). fit: it hangs between two rings, and its links are spread to meet them both
function chain(c, g, x0, y0, x1, y1, fit, ph = 0) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 2) return; const H = G.wh || 360, W = G.ww || 640; if (min(y0, y1) > H || max(y0, y1) < 0 || min(x0, x1) > W || max(x0, x1) < 0) return;
  const m = LINK[g.skin] || 'iron', rope = m === 'rope', pitch = rope ? 4 : 6, n = fit ? max(1, round(L / pitch)) : floor(L / pitch), step = fit ? L / n : pitch, a = ((round(Math.atan2(dx, dy) / (PI / 8)) % 8) + 8) % 8, ux = dx / L, uy = dy / L;
  if (!pic(`link_${m}_0_0`)) { const t = toneOf(g); for (let i = 0; i <= n; i++) R(c, t[i & 1 ? 2 : 4], round(x1 - ux * step * i) - 1, round(y1 - uy * step * i) - 2, 2, 5); return; }
  const o = ((ph % (2 * step)) + 2 * step) % (2 * step), k0 = -floor(o / step);
  for (let i = k0; i <= n; i++) { const q = step * i + o; if (q > L + 0.01) break; const x = x1 - ux * q, y = y1 - uy * q; if (y > H + 8 || y < -8 || x < -8 || x > W + 8) continue; draw(c, 'gins', `link_${m}_${a}_${i & 1}`, x, y); }
}
// what it hangs by where its place is not hard under the vault: a rod up to the masonry over it, bolted there. (wx, wy) in the room
const over = (g, wx, wy) => { const k = floor(wx / TILE); return ((g.ups ||= {})[k] ??= vaultOver(G.room, wx, wy)); };
function hang(c, g, wx, wy, cx, cy) { const v = over(g, wx, wy), x = round(wx) - cx, y0 = v - cy, y1 = round(wy) - cy; if (!v || y1 - y0 < 3 || !vis(x - 10, y0, 20, y1 - y0)) return; clipped(c, x - 4, max(-2, y0), 8, min(G.wh + 2, y1) - max(-2, y0), () => { for (let y = y1 - 16; y > y0 - 16; y -= 16) if (y > -18 && y < G.wh) put(c, 'hanger_' + g.skin, x, y); }); put(c, 'hangtop_' + g.skin, x, y0); }
// the first wall either way along a row, in columns: [the first open one, the one past the last]; null where there is none within reach
const wallL = (x, y, n) => { for (let i = floor(x), k = 0; k <= n; i--, k++) if (G.room.at(i, y) === T.SOLID) return i + 1; return null; }, wallR = (x, y, n) => { for (let i = floor(x), k = 0; k <= n; i++, k++) if (G.room.at(i, y) === T.SOLID) return i; return null; };
// a beam from wall to wall, its foot at the row a weight or a swing is hung from
function crossbeam(c, g, cx, cy) { if (!g.wall) { const row = floor(g.y - 0.1), at = (y) => [wallL(g.x, y, 60), wallR(g.x, y, 60)]; let q = at(row); if (q.includes(null)) { const u = at(floor(g.y)); if (!u.includes(null)) q = u; } g.wall = [q[0] ?? max(0, floor(g.x) - 8), q[1] ?? floor(g.x) + 9, q[0] !== null, q[1] !== null]; }
  const [a, b, l, r] = g.wall, y = g.y * TILE - cy; if (!vis(a * TILE - cx, y - 14, (b - a) * TILE, 28)) return; for (let i = a; i < b; i++) { const x = i * TILE - cx; if (x > -16 && x < G.ww) put(c, `beam_${g.skin}_${i % 5 === 2 ? 2 : i & 1}`, x, y); } if (l) put(c, 'corbel_' + g.skin, a * TILE - cx, y); if (r) put(c, 'corbel_' + g.skin, b * TILE - cx, y, true); }
// a rail: let into the wall where it comes to one, else held up to the vault by a rod at its end; and a rod every eight tiles
function railway(c, g, cx, cy) { if (!g.ends) { const a = min(g.x, g.x + g.dx), b = max(g.x, g.x + g.dx) + g.w, l = wallL(a, g.rail, 3), r = wallR(b - 0.01, g.rail, 3); g.ends = [l === null ? a * TILE - 8 : l * TILE, r === null ? b * TILE + 8 : r * TILE, l !== null, r !== null]; }
  const [a, b, l, r] = g.ends, y = g.rail * TILE - cy, n = max(1, round((b - a) / 128)); if (!vis(a - cx, 0, b - a, G.wh)) return;
  for (let k = 0; k <= n; k++) if (!(k === 0 && l) && !(k === n && r)) hang(c, g, k === 0 ? a + 10 : k === n ? b - 10 : a + ((b - a) * k) / n, g.rail * TILE, cx, cy);
  if (pic('rail_' + g.skin + '_0')) clipped(c, max(-1, a - cx), y - 2, min(G.ww + 1, b - cx) - max(-1, a - cx), 14, () => { for (let i = 0, x = a - cx; x < b - cx; x += 16, i++) if (x > -16 && x < G.ww) put(c, `rail_${g.skin}_${i % 3 === 1 ? 1 : 0}`, x, y); }); else R(c, toneOf(g)[2], a - cx, y, b - a, 6);
  for (let k = 0; k <= n; k++) if (!(k === 0 && l) && !(k === n && r) && over(g, k === 0 ? a + 10 : k === n ? b - 10 : a + ((b - a) * k) / n, g.rail * TILE)) put(c, 'hangfoot_' + g.skin, round(k === 0 ? a + 10 : k === n ? b - 10 : a + ((b - a) * k) / n) - cx, y); if (l) put(c, 'railend_' + g.skin, a - cx, y); if (r) put(c, 'railend_' + g.skin, b - cx, y, true); }
// a derrick (mastOf says where it stands): the struts, the mast in its shoe, the jib on the beam's own tiles, its load, the head; and the tail of the
// rope, from the sheave at the jib's end over the one in the head and down to the windlass, which runs and turns as the deck goes (up: px raised)
const MAST = { gilt: 'brass', green: 'iron' };
function derrick(c, g, cx, cy, up = 0) {
  const { X, foot, u, s, nose, back, n } = (g.rig ||= mastOf(g)), k = MAST[g.skin] || g.skin, d = s > 0 ? 'r' : 'l', b = s > 0 ? 'l' : 'r', x = X - cx, y = u - cy, f = foot - cy, e = nose - cx, x0 = min(nose - s * 2, back) - cx, x1 = max(nose - s * 2, back) - cx, rope = k === 'oak' || k === 'stone' ? { skin: 'oak' } : { skin: k };
  if (!vis(min(e, x) - 56, y - 50, abs(e - x) + 112, f - y + 60)) return; if (!pic('mast_' + k + '_0')) { const t = toneOf(g); R(c, t[0], x - 7, y - 40, 14, f - y + 40); R(c, t[2], x - 6, y - 39, 12, f - y + 39); R(c, t[0], x0, y - 14, x1 - x0, 14); R(c, t[2], x0, y - 13, x1 - x0, 12); R(c, t[4], x0, y - 13, x1 - x0, 1); return; }
  put(c, `strut_${k}_${n}${d}`, x, y); put(c, `strut_${k}_2${b}`, x, y); clipped(c, x0, y - 14, x1 - x0, 14, () => { for (let X0 = x0, i = 0; X0 < x1; X0 += 16, i++) if (X0 > -16 && X0 < G.ww) put(c, `beam_${k}_${i % 5 === 3 ? 2 : i & 1}`, X0, y); });
  put(c, 'masthead_' + k + d, x, y); clipped(c, x - 7, max(-1, y + 2), 14, min(G.wh + 1, f - 14) - max(-1, y + 2), () => { for (let Y = f - 30, i = 0; Y > y - 16; Y -= 16, i++) if (Y > -17 && Y < G.wh) put(c, `mast_${k}_${i % 5 === 4 ? 2 : i & 1}`, x, Y); });
  put(c, 'mastfoot_' + k, x, f); put(c, 'jibload_' + k + b, x, y); chain(c, rope, e - s * 6, y - 25, x + s * 6, y - 34, true, -up); put(c, 'jibend_' + k + d, e, y); clipped(c, x + s * 10 - 5, y - 28, 10, f - 32 - y + 28, () => chain(c, rope, x + s * 10, y - 30, x + s * 10, f - 31, false, -up));
  put(c, `windlass_${k}_${((round((s * up) / 8) % 8) + 8) % 8}`, x + s, f - 32);
}
// a wheel's arm at an angle: a squared timber or a bar six px thick, its upper edge lit, its grain broken along it, bound twice
function beam(c, g, x0, y0, x1, y1, w = 6) {
  const t = TONE[ARM[g.skin] || g.skin] || TONE.iron, F = TONE.iron, dx = x1 - x0, dy = y1 - y0, flat = abs(dx) >= abs(dy), n = round(flat ? abs(dx) : abs(dy)), h = w >> 1; if (!n) return;
  const B = (a, k, l, d, col, o) => (flat ? R(c, col, a, k + o, l, d) : R(c, col, k + o, a, d, l)), lit = flat ? -h : h - 1, low = flat ? h - 1 : -h; let run = null, i0 = 0; const P = [];
  for (let i = 0; i <= n; i++) { const a = round(flat ? x0 + (dx * i) / n : y0 + (dy * i) / n), k = round(flat ? y0 + (dy * i) / n : x0 + (dx * i) / n); if (run && run[2] === k) { run[0] = min(run[0], a); run[1] = max(run[1], a); } else { run = [a, a, k, i]; P.push(run); } }
  for (const [a, b, k] of P) B(a, k, b - a + 1, w + 2, t[0], -h - 1);
  P.forEach(([a, b, k, i], j) => { const l = b - a + 1, band = [0.36, 0.8].some((u) => abs(i / n - u) * n < 3.2), q = band ? F : t; B(a, k, l, w, q[2], -h); B(a, k, l, 1, q[4], lit); B(a, k, l, 1, q[3], flat ? lit + 1 : lit - 1); B(a, k, l, 1, q[1], low); if (!band && (j * 5) % 7 < 3) B(a, k, l, 1, t[1], 0); });
}
function deck(c, g, x, y, w, n = 'deck') { if (put(c, `${n}_${g.skin}_${w}`, x, y) || (n === 'raft' && put(c, `raft_oak_${w}`, x, y))) return; const t = toneOf(g), W = w * TILE; R(c, t[0], x, y - 1, W, 12); R(c, t[2], x + 1, y, W - 2, 10); R(c, t[4], x + 1, y, W - 2, 1); R(c, t[3], x + 1, y + 1, W - 2, 1); R(c, t[1], x + 1, y + 8, W - 2, 2); for (let i = 0; i <= w; i++) R(c, t[1], min(x + W - 3, x + 2 + i * TILE), y + 3, 1, 4); }
function pulley(c, g, x, y, turn = 0) { if (put(c, `pulley_${g.skin}_${((round(turn / 5) % 4) + 4) % 4}`, x, y)) return; const t = toneOf(g); R(c, t[0], x - 7, y, 14, 12); R(c, t[2], x - 6, y, 12, 10); R(c, t[4], x - 6, y, 12, 1); R(c, t[0], x - 1, y + 4, 2, 2); }
// the pass behind him: what he rides and what hangs over it
export function drawGins(c, cx, cy) {
  const L = G.gins; if (!L || !L.length) return; for (const n of L.packs || ['gins']) need(n); cx = round(cx); cy = round(cy);
  for (const g of L) {
    if (g.hid) continue; const D = g.decks.map((d) => [round(d.x0) - cx, round(d.y) - cy, round(((d.x1 - d.x0) / TILE) * 2) / 2, d]);   // (a width is whole or a half: a deck's x is not)
    switch (g.k) {
      case 'lift': { const [x, y, w] = D[0], W = w * TILE; if (g.stops) drawCalls(c, g, cx, cy); if (!vis(x - 40, 0, W + 80, G.wh)) break;
        if (g.mast) derrick(c, g, cx, cy, g.y * TILE - D[0][3].y); if (g.rail) { const ry = g.rail * TILE - cy; railway(c, g, cx, cy); for (const X of w > 1 ? [x + 6, x + W - 6] : [x + W / 2]) { chain(c, g, X, ry + 12, X, y - 1); if (!put(c, 'trolley_' + g.skin, X, ry)) pulley(c, g, X, ry + 2, x); } }
        else if (!g.raft) (w > 1 ? [x + 6, x + W - 6] : [x + W / 2]).forEach((X, k) => { const top = (g.top !== undefined ? round(g.top * TILE) : g.vault[k]) - cy, slant = g.dx ? (g.x + g.dx / 2 + (k ? g.w - 0.4 : 0.4)) * TILE - cx : X; if (g.top !== undefined && !g.mast) hang(c, g, slant + cx, g.top * TILE, cx, cy); chain(c, g, slant, top + 12, X, y - (g.stops ? 93 : 1)); pulley(c, g, slant, top, d0(g)); if (g.sling) put(c, LINK[g.skin] === 'rope' ? 'knot' : 'shackle_' + g.skin, slant, LINK[g.skin] === 'rope' ? top : top - 4); });
        if (g.hull && ART.atlases.barges?.frames[`${g.hull}_${w}`]) draw(c, 'barges', `${g.hull}_${w}`, x, y); else { if (g.stops) drawCar(c, g, x, y, w); deck(c, g, x, y, w, g.raft ? 'raft' : 'deck'); if (g.stops) drawCar(c, g, x, y, w, 1); } break; }
      case 'swing': { const [x, y, w] = D[0], W = w * TILE, own = g.look === 'bar' || g.look === 'lamp', rope = g.look === 'bar' ? { skin: 'oak' } : g, px = g.x * TILE - cx, py = g.y * TILE - cy; if (!vis(px - g.len * TILE, py - 10, g.len * TILE * 2, g.len * TILE + 30)) break; const h = w > 2 ? W / 2 - 6 : W / 2 - 4; if (g.mast) derrick(c, g, cx, cy); else if (g.beam) crossbeam(c, g, cx, cy); else hang(c, g, g.x * TILE, g.y * TILE - 2, cx, cy); for (const s of [-h, h]) chain(c, rope, px + s, py + 9, x + W / 2 + s, y - 1, true); if (!put(c, 'yoke_' + g.skin + '_' + w, px, py)) { const t = toneOf(g); R(c, t[0], px - h - 4, py - 1, h * 2 + 8, 9); R(c, t[2], px - h - 3, py, h * 2 + 6, 7); R(c, t[4], px - h - 3, py, h * 2 + 6, 1); } if (!own || !fairPic(c, g.look === 'bar' ? 'bar' : 'lustre_' + ((g.t >> 3) % 3), x + W / 2, y)) deck(c, g, x, y, w); break; }
      case 'bob': if (g.mast) derrick(c, g, cx, cy); break;
      case 'orrery': drawOrrery(c, g, cx, cy); break;
      case 'bed': { const [x, y, w] = D[0], W = w * TILE; if (!vis(x - 60, min(...g.vault) - cy, W + 120, g.y * TILE + 60 - min(...g.vault))) break; [0, 1].forEach((k) => chain(c, g, (g.x + (k ? g.w - 0.5 : 0.5)) * TILE - cx, g.vault[k] - cy, k ? x + W - 5 : x + 5, y - 7, true));
        const A = ART.atlases.gardenbeds?.frames, n = `${g.look}_${w}`, t = `trail_${n}_${clamp(2 - round(g.v * 1.5), 0, 4)}`; if (!A || !A['bed_' + n]) need('gardenbeds'); if (A?.[t]) draw(c, 'gardenbeds', t, x, y + 21); if (A?.['bed_' + n]) draw(c, 'gardenbeds', 'bed_' + n, x, y); else deck(c, g, x, y, w); break; }
      case 'wheel': { const px = g.x * TILE - cx, py = g.y * TILE - cy, Q = g.r * TILE + 30; if (!vis(px - Q, py - Q, Q * 2, Q * 2)) break; if (g.look === 'great') { drawGreat(c, g, cx, cy, (a, b, w) => beam(c, g, round(a[0]), round(a[1]), round(b[0]), round(b[1]), w)); break; } if (g.r >= 3.5) put(c, 'rim_' + g.skin, px, py); for (const [x, y, w] of D) beam(c, g, px, py, x + (w * TILE) / 2, y - 14); if (!put(c, 'hub_' + g.skin + '_' + (((floor((g.t * g.dir * 32) / g.T) % 4) + 4) % 4), px, py)) { const t = toneOf(g); R(c, t[0], px - 10, py - 10, 20, 20); R(c, t[2], px - 9, py - 9, 18, 18); R(c, t[4], px - 9, py - 9, 18, 1); }
        for (const [x, y, w] of D) { const m = x + (w * TILE) / 2; for (const X of w > 1 ? [x + 6, x + w * TILE - 6] : [m]) chain(c, g, m, y - 12, X, y - 1, true); put(c, 'shackle_' + g.skin, m, y - 14); deck(c, g, x, y, w); } break; }
      case 'scale': { const X = D.map(([x, , w]) => x + (w * TILE) / 2), Y = g.vault.map((v) => v - cy), s = X[0] < X[1] ? 1 : -1; chain(c, g, X[0] + 6 * s, Y[0] + 7, X[1] - 6 * s, Y[1] + 7, true); D.forEach(([x, y, w], k) => { chain(c, g, X[k], Y[k] + 12, X[k], y - 20); for (const q of [x + 6, x + w * TILE - 6]) chain(c, g, X[k], y - 18, q, y - 1, true); put(c, 'shackle_' + g.skin, X[k], y - 20); pulley(c, g, X[k], Y[k], k ? -g.s : g.s); deck(c, g, x, y, w); }); break; }
      case 'slab': D.forEach(([x, y], k) => { const q = g.st[k]; if (q.down && q.y > 420) return; const jog = q.t && !q.down ? ((g.t >> 1) & 1 ? 1 : -1) * (q.t > 12 ? 1 : 0) : 0; if (q.born > 8 && g.t & 1) return; if (!put(c, `slab_${g.skin}_${(k + g.i) % 3}_${q.t > g.hold * 0.6 ? 2 : q.t ? 1 : 0}`, x + jog, y + round(q.y))) deck(c, g, x + jog, y + round(q.y), 1); }); break;
      case 'pane': { const [x, y, w] = D[0], [st, k] = paneOf(g), t = st === 'there' ? 0 : st === 'going' ? ((k >> 2) & 1 ? 2 : 1) : st === 'coming' ? 2 : 3; if (!put(c, `pane_${g.stuff || 'glass'}_${w}_${t}`, x, y)) { if (t < 3) { R(c, '#140d1f', x, y - 1, w * TILE, 8); R(c, t ? '#24408c' : '#3d6cc0', x + 1, y, w * TILE - 2, 6); R(c, '#c2e2ff', x + 1, y, w * TILE - 2, 1); } else for (let i = 0; i < w * 4; i++) R(c, '#24408c', x + i * 4, y, 1, 1); } break; }
      case 'bounce': { const n = g.sq > 10 ? 2 : g.sq > 5 ? 3 : g.sq > 0 ? 1 : 0, x = g.x * TILE - cx, y = g.y * TILE - cy, stuff = g.stuff || THROWS[G.room.theme] || THROWS[G.room.area] || 'awning'; if (stuff === 'drum' && fairPic(c, 'drum_' + n, x, y)) break; const up = stuff !== 'awning' && G.room.at(floor(g.x), floor(g.y) + 1) === T.AIR ? 16 : 0; if (up) put(c, 'stem_' + stuff, x, y + 16); if (stuff === 'cap') put(c, 'foot_cap', x, y + 16 + up); if (!put(c, `bounce_${stuff}_${n}`, x, y)) { const t = TONE.gilt, d = [0, 2, 6, -2][n]; R(c, t[0], x - g.w * 8, y - 1 + d, g.w * 16, 10); R(c, '#a81d2b', x - g.w * 8 + 1, y + d, g.w * 16 - 2, 8); R(c, t[4], x - g.w * 8 + 1, y + d, g.w * 16 - 2, 1); } break; }
      case 'belt': { const f = (((floor(g.t * g.v / 4)) % 4) + 4) % 4; put(c, `beltend_${g.skin}_${f}`, (g.x1 + 1) * TILE - cx, g.y * TILE - cy); put(c, `beltend_${g.skin}_${3 - f}`, g.x0 * TILE - cx, g.y * TILE - cy, true); for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (x < -16 || x > G.ww) continue; if (!put(c, `belt_${g.skin}_${f}`, x, y)) { const t = toneOf(g), o = ((round(g.t * g.v) % 16) + 16) % 16; R(c, t[0], x, y, 16, 7); R(c, t[1], x, y + 1, 16, 4); R(c, t[4], x + o, y + 1, 2, 1); R(c, t[3], x + ((o + 8) % 16), y + 1, 2, 1); } } break; }
      case 'spikes': for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (x < -16 || x > G.ww) continue; if (!put(c, `spikes_${g.skin}_${(i * 7 + g.i) % 3}`, x, y)) { const t = TONE.iron; for (let k = 0; k < 2; k++) { for (let h = 0; h < 14; h++) { const w = max(1, round((h / 14) * 6)); R(c, t[h < 3 ? 4 : 2], x + 4 + k * 8 - (w >> 1), y - 14 + h, w, 1); } } } } break;
      case 'stakes': { const [st, k] = turnOf(g), up = st === 'off' ? 0 : st === 'tell' ? 1 : k < 3 ? 3 : k > g.on - 8 ? 2 : 4; for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (!put(c, `stakes_${up}`, x, y)) { const t = TONE.iron, h = [0, 3, 8, 13, 16][up]; R(c, t[0], x + 3, y, 3, 2); R(c, t[0], x + 10, y, 3, 2); if (h) for (const q of [3, 10]) { R(c, t[2], x + q, y - h, 3, h); R(c, t[4], x + q, y - h, 1, h); } } } break; }
      case 'press': { const [st, k, u] = pressOf(g), x = g.x * TILE - cx, y0 = g.y0 * TILE, y = round(y0 + (g.y1 * TILE - y0) * u) - cy + (st === 'tell' && (k >> 1) & 1 ? 1 : 0), top = g.vault - cy, m = x + (g.w * TILE) / 2; const wide = g.look === 'beam' ? 190 : 20; if (!vis(x - wide, top, g.w * TILE + wide * 2, g.y1 * TILE - g.vault)) break; if (g.look && drawPress(c, g, u, st === 'tell' && (k >> 1) & 1 ? 1 : 0, cx, cy, (a, b, p, q) => chain(c, ROPE, a, b, p, q))) break; const t = toneOf(g);
        put(c, 'collar_' + g.skin, m, top); if (pic('ram_' + g.skin)) { c.save(); c.beginPath(); c.rect(m - 14, top, 28, max(0, y - 36 - top)); c.clip(); for (let Y = y - 38; Y > top - 16; Y -= 16) put(c, 'ram_' + g.skin, m, Y); c.restore(); } else { R(c, t[0], m - 6, top, 12, y - 38 - top); R(c, t[2], m - 5, top, 10, y - 38 - top); R(c, t[4], m - 5, top, 1, y - 38 - top); }
        if (!put(c, `press_${g.skin}_${g.w}`, x, y)) { R(c, t[0], x, y - 40, g.w * TILE, 40); R(c, t[2], x + 1, y - 39, g.w * TILE - 2, 38); R(c, t[4], x + 1, y - 39, g.w * TILE - 2, 1); R(c, t[1], x + 1, y - 7, g.w * TILE - 2, 6); } break; }
      case 'darts': { const x = g.x * TILE - cx, y = g.y * TILE - cy; if (!put(c, g.arm > 0 ? 'slit_1' : 'slit_0', x + 8, y + 8, g.dir < 0)) { R(c, '#0a0814', x + (g.dir > 0 ? 10 : 2), y, 4, 16); if (g.arm > 0) R(c, '#ffc23c', x + (g.dir > 0 ? 11 : 3), y + 7, 2, 2); } if (g.plate) { const X = g.plate[0] * TILE - cx, Y = g.plate[1] * TILE - cy; if (!put(c, g.down || g.arm > 0 ? 'plate_1' : 'plate_0', X, Y)) R(c, g.down ? '#4a2a3c' : '#b07e66', X + 1, Y - (g.down ? 0 : 2), 14, 2); } break; }
      case 'jet': { const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy; put(c, g.dir === 'up' ? 'vent_' + g.skin : g.dir === 'down' ? 'ventd_' + g.skin : 'spout_' + g.skin, x, y, g.dir === 'left'); break; }
      case 'draught': put(c, 'grate_' + g.skin + '_' + g.w, g.x * TILE - cx, g.y1 * TILE - cy); break;
      case 'roll': put(c, 'chute_' + g.skin, g.x * TILE + 8 - cx, g.y * TILE - cy, g.dir < 0); break;
      case 'bell': { const x = g.x * TILE, z = g.big ? 1 : 0, w = g.r + 6; if (!vis(x - g.r - 20 - cx, g.pin - 20 - cy, g.r * 2 + 40, g.h + 50)) { for (const s of [-1, 1]) hang(c, g, x + s * w, g.pin - 10, cx, cy); break; } for (const s of [-1, 1]) hang(c, g, x + s * w, g.pin - 10, cx, cy);
        if (ART.atlases.bells?.frames.bell_0_0) { draw(c, 'bells', `bell_${z}_${leanOf(g) + 5}`, x - cx, g.pin - cy); draw(c, 'bells', `bellstock_${g.skin}_${z}`, x - cx, g.pin - cy); } else need('bells');
        if (!humming(g)) { const t = (g.t + g.i * 37) % 150; if (t < 16) { const n = [1, 2, 3, 2][t >> 2], sx = x - cx + round(g.r * 0.5), sy = g.pin - cy + round(g.h * 0.36); R(c, '#dcbf6c', sx - n, sy, n * 2 + 1, 1); R(c, '#dcbf6c', sx, sy - n, 1, n * 2 + 1); R(c, '#fff7d6', sx, sy, 1, 1); } } break; }
      case 'engine': drawEngine(c, g, cx, cy); break;
      case 'sluice': case 'punt': case 'weir': case 'dbell': drawTidework(c, g, cx, cy); break;
      case 'cart': case 'lintel': case 'rubble': case 'roof': case 'wick': case 'rot': case 'rack': case 'drawbar': case 'man': case 'pithead': drawMine(c, g, cx, cy); break;
      case 'breach': drawBreach(c, g, cx, cy); break;
      case 'rope': case 'horses': case 'cannon': case 'striker': case 'booth': case 'masks': drawFair(c, g, cx, cy); break;
      case 'glass': case 'loose': case 'stander': drawTurn(c, g, cx, cy, chain); break;
      case 'flier': { const A = ART.atlases.fliers?.frames; if (!A) break; const one = g.look === 'lantern';
        g.birds.forEach((b, i) => { const x = round(b.x) - cx, y = round(b.y) - cy, k = g.t - b.k0; if (!b.on || !vis(x - 30, y - 40, 60, 80)) return; const n = k < 9 ? 'k0' : k < 20 ? 'k1' : one ? floor(g.t / 13 + i * 3) % 8 : floor(g.t / (b.sink > 1 ? 3 : 5) + i * 2) % 6;
          if (b.on < 1) { c.save(); c.globalAlpha *= ceil(b.on * 4) / 4; } draw(c, 'fliers', `${g.look}_${n}`, x, y, b.face < 0); if (b.on < 1) c.restore(); }); break; }
      case 'drop': { const x = g.x * TILE - cx, y = round(g.y * TILE + g.oy) - cy, top = g.vault - cy, jog = g.st === 'shake' ? ((g.t >> 1) & 1 ? 1 : -1) : 0; if (g.st === 'hung' || g.st === 'shake') chain(c, g, x, top + 12, x + jog, y - 46); if (g.cleat) { const X = g.cleat[0] * TILE + 8 - cx, Y = g.cleat[1] * TILE - cy; const Yt = g.vault - cy, s = X > x ? 1 : -1, tX = over(g, g.cleat[0] * TILE + 8, g.cleat[1] * TILE) - cy, rope = { skin: 'oak' }; if (g.st === 'hung') { chain(c, rope, x + 6 * s, Yt + 7, X - 6 * s, tX + 7, true); chain(c, rope, X, tX + 12, X, Y - 3); } pulley(c, g, X, tX, 0); if (!put(c, g.st === 'hung' ? 'cleat_0' : 'cleat_1', X, Y)) { R(c, '#140d1f', X - 5, Y - 3, 10, 7); R(c, '#93a3b8', X - 4, Y - 2, 8, 2); } }
        pulley(c, g, x, top, 0); const n = (g.st === 'wreck' ? 'wreck_' : 'lamp_') + (g.stuff || (g.skin === 'gilt' || g.skin === 'brass' ? 'gilt' : 'iron')) + (g.st === 'wreck' ? '' : '_' + ((g.t >> 3) % 3)); if (!put(c, n, x + jog, y)) { const t = toneOf(g); R(c, t[0], x - g.w * 8, y - 14, g.w * 16, 10); R(c, t[3], x - g.w * 8 + 1, y - 13, g.w * 16 - 2, 8); if (g.st !== 'wreck') for (let i = 0; i < g.w; i++) R(c, '#ffc23c', x - g.w * 8 + 6 + i * 16, y - 20, 3, 6); } break; }
    }
  }
}
const d0 = (g) => along(g) * g.trav;
const vis = (x, y, w, h) => x + w > 0 && x < G.ww && y + h > 0 && y < G.wh;
// the pass before him: what hurts is never hidden by him
const JET = { steam: ['#5e6a92', '#98a4c6', '#d3daee', '#fbfcff'], fire: ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'], frost: ['#24408c', '#3d6cc0', '#74a8e8', '#c2e2ff'], acid: ['#1f523a', '#37733f', '#62984a', '#d6e07a'] };
export function drawGinsFront(c, cx, cy) {
  const L = G.gins; if (!L || !L.length) return; cx = round(cx); cy = round(cy); drawMineDust(c, cx, cy);
  for (const g of L) {
    if (g.k === 'bob') { const px = g.x * TILE - cx, py = g.y * TILE - cy, x = round(g.bx) - cx, y = round(g.by) - cy; if (!vis(min(px, x) - 30, py - 10, abs(px - x) + 60, y - py + 50)) continue; const log = g.stuff === 'log'; if (g.beam && !g.mast) crossbeam(c, g, cx, cy); else if (!log && !g.mast) hang(c, g, g.x * TILE, g.y * TILE - 2, cx, cy); chain(c, log ? { skin: 'oak' } : g, px, py + (log ? 2 : 10), x, y - (log ? 6 : 8)); if (!log || !put(c, 'knot', px, py)) pulley(c, g, px, py - 2); if (!put(c, 'bob_' + (g.stuff || 'iron'), x, y)) { const t = toneOf(g), Q = g.r; for (let j = -Q; j <= Q; j++) { const w = round(Math.sqrt(Q * Q - j * j)); R(c, t[0], x - w - 1, y + 6 + j, w * 2 + 2, 1); R(c, t[j < -Q / 2 ? 3 : 2], x - w, y + 6 + j, w * 2, 1); } } }
    else if (g.k === 'jet') { const [st, k] = turnOf(g); if (st === 'off') continue; const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy, C = JET[g.stuff], n = st === 'tell' ? 10 : round(min(1, k / 5) * (k > g.on - 8 ? (g.on - k) / 8 : 1) * g.len * TILE), hz = g.dir === 'left' || g.dir === 'right', s = g.dir === 'up' || g.dir === 'left' ? -1 : 1;
      if (!vis(x - (hz ? n : 20) - 20, y - (hz ? 20 : n) - 20, hz ? n * 2 + 40 : 80, hz ? 80 : n * 2 + 40)) continue;
      if (pic(`jet_${g.stuff}_0`)) { const D = hz ? 'h' : s < 0 ? 'u' : 'd', left = g.dir === 'left', q3 = floor(k / 3), run = q3 % 6, X = x + (hz ? s * n : 0), Y = y + (hz ? 0 : s * n), body = n - 9; if (st === 'tell' || n < 18) { put(c, `puff_${g.stuff}_${D}_${st === 'tell' ? (k >> 2) % 4 : 2}`, x, y, left); continue; }
        if (hz) clipped(c, left ? x - body : x, y - 16, body, 32, () => { for (let q = 0; q < body; q += 48) put(c, `jeth_${g.stuff}_${run}`, x + s * q, y, left); }); else clipped(c, x - 16, s < 0 ? y - body : y, 32, body, () => { for (let q = 0; q < body; q += 48) put(c, `jet_${g.stuff}_${s < 0 ? run : 5 - run}`, x, s < 0 ? y - q : y + q + 48); });
        put(c, `tip_${g.stuff}_${D}_${q3 % 4}`, X, Y, left); continue; }
      for (let i = 0; i < n; i += 5) { const u = i / max(1, n), w = round((st === 'tell' ? 2 : 4 + 6 * u) + sin(i * 0.9 + g.t * 0.7) * 2), o = round(sin(i * 0.31 - g.t * 0.5) * (1 + 3 * u)), col = C[u < 0.25 ? 3 : u < 0.55 ? 2 : u < 0.8 ? 1 : 0]; if (st === 'tell' && (i + g.t) % 3) continue; if (hz) { R(c, C[0], x + s * i - 1, y + o - w - 1, 6, w * 2 + 2); R(c, col, x + s * i, y + o - w, 5, w * 2); } else { R(c, C[0], x + o - w - 1, y + s * i - 1, w * 2 + 2, 6); R(c, col, x + o - w, y + s * i, w * 2, 5); } } }
    else if (g.k === 'engine') drawBolts(c, g, cx, cy);
    else if (g.k === 'stream' || g.k === 'dbell') drawTideFront(c, g, cx, cy); else if (g.k === 'cart') drawMineFront(c, g, cx, cy); else if (g.look === 'great') drawFairFront(c, g, cx, cy);
    else if (g.k === 'darts') for (const s of g.fly) { const x = round(s.x) - cx, y = round(s.y) - cy; if (!put(c, 'dart', x, y, g.dir < 0)) { R(c, '#140d1f', x - 8, y - 2, 16, 4); R(c, '#93a3b8', x - 7, y - 1, 14, 2); } }
    else if (g.k === 'roll') for (const s of g.run) { const x = round(s.x) - cx, y = round(s.y) - cy, f = ((floor((s.a * 8) / (2 * PI)) * g.dir) % 8 + 8) % 8; if (!put(c, `roll_${g.stuff}_${f}`, x, y)) { const t = g.stuff === 'barrel' ? TONE.oak : TONE.iron; for (let j = -10; j <= 10; j++) { const w = round(Math.sqrt(104 - j * j)); R(c, t[0], x - w - 1, y - 11 + j, w * 2 + 2, 1); R(c, t[2], x - w, y - 11 + j, w * 2, 1); } R(c, t[4], x + round(cos(s.a) * 6) - 1, y - 11 + round(sin(s.a) * 6) - 1, 3, 3); } }
    else if (g.k === 'draught' && (!g.off || turnOf(g)[0] !== 'off')) { const x0 = g.x * TILE - cx, w = g.w * TILE, y0 = g.y0 * TILE - cy, y1 = g.y1 * TILE - cy, H = y1 - y0; if (!vis(x0, y0, w, H)) continue; const C = JET[g.stuff || 'steam'], n = min(26, round((w * H) / 900)); for (let i = 0; i < n; i++) { const u = ((g.t * (2.2 + (i % 5) * 0.35) + i * 61) % H) / H, x = x0 + 3 + ((i * 37) % (w - 6)) + round(sin(g.t * 0.06 + i) * 2), y = round(y1 - u * H); R(c, C[u > 0.75 ? 0 : u > 0.4 ? 1 : 2], x, y, 1 + (i % 2), 5 + (i % 4) * 2); } }
    else if (g.k === 'gust' && turnOf(g)[0] !== 'off') { const [st, k] = turnOf(g), x0 = g.x0 * TILE - cx, y0 = g.y0 * TILE - cy, w = (g.x1 - g.x0) * TILE, h = (g.y1 - g.y0) * TILE, n = min(18, round((w * h) / 9000)) >> (st === 'tell' ? 1 : 0), v = sign(g.v); for (let i = 0; i < n; i++) { const u = ((g.t * (5 + (i % 4)) + i * 197) % (w + 60)) - 30, x = round(v > 0 ? x0 + u : x0 + w - u), y = round(y0 + ((i * 71) % h) + sin(g.t * 0.05 + i) * 4); if (x < -40 || x > G.ww + 40) continue; R(c, '#4f6094', x, y, 14 + (i % 3) * 6, 1); if (i % 3 === 0) R(c, '#8a93ae', x + 4, y, 8, 1); } }
  }
}
