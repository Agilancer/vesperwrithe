// The castle's gins (an old word for an engine): everything in a room that moves by itself and that he rides, times or
// keeps clear of. A room names them in `r.gins`, in tiles (halves allowed), and each is a thing its place would really have:
// what lifts is a hoist on its chains, what swings is a censer, a lamp or a crane's block, what gives way is a loose flag or
// a rotten board. docs/GAMEPLAY_BIBLE.md has the rules for laying them; `node tools/check_gins.mjs` holds every one to them.
//
//   RIDDEN   (x: the left column of the deck, y: the row its top is level with, w: how many tiles wide)
//   lift     { x, y, w, dx, dy, sp = 1, hold = 40, wait, top, rail, raft }   goes to (x + dx, y + dy) and back; wait: only when he
//            stands on it (and home again when he leaves it); top: the row its chains go up to (else the vault over it);
//            rail: a trolley on a rail at that row; raft: it floats (no chains)
//   swing    { x, y, len, arc = 32, w = 3 }   a deck hung from (x, y) on a chain `len` tiles long, always level
//   wheel    { x, y, r = 5, n = 4, w = 3, T = 720, dir = 1 }   n decks carried round a hub at (x, y)
//   scale    { x, y, x2, y2, w = 3, drop = 6 }   two decks on one chain: his weight on one sends the other up
//   slab     { x, y, w, hold = 32, back = 240 }   flags or boards that shake under him, one by one, and go
//   pane     { x, y, w, T = 260, on = 0.6 }   a floor of light, there by turns; it flickers before it goes
//   bounce   { x, y, w = 3, v = 7.4 }   (x: its middle) throws him up: an awning, a great cap, a bellows
//   HURTS    (a share of his whole life, whatever he wears: src/player.js hurtPlayer o.share)
//   bob      { x, y, len, arc = 38, r = 13 }   a weight that swings on a chain from (x, y)
//   jet      { x, y, dir = 'up', len = 4, off = 95, tell = 32, on = 46 }   stuff: steam, fire, frost or acid, from a grate or a spout
//   spikes   { x0, x1, y }   the foot of a pit (y: the row of the floor they stand on): it sets him back on his last sound footing
//   stakes   { x0, x1, y, off = 90, tell = 26, on = 44 }   that come up out of the floor
//   press    { x, w = 4, y0, y1, rest = 92, tell = 30, hold = 36, up = 60 }   its foot at row y0 at rest, on the floor row y1 when it falls
//   darts    { x, y, dir = 1, every = 170, plate }   a slit in a wall; plate: [column, row] of the flag that looses it
//   roll     { x, y, dir = 1, every = 280, life = 520 }   barrels or iron balls sent down a floor and its stairs
//   MOVES HIM
//   belt     { x0, x1, y, v = 0.7 }   an ore belt along a floor
//   draught  { x, w = 3, y0, y1, off = 0, on }   hot air or steam that carries him up a shaft, from row y1 up to y0
//   gust     { x0, y0, x1, y1, v = 0.8, off = 170, tell = 40, on = 70 }   out of doors only (there is no wind in the castle)
//   HIS TO USE
//   drop     { x, y, w = 5, fl, cleat }   a great lamp whose rope is made fast at cleat [column, row]: cut it and the lamp comes down on
//            what stands under it (x: its middle, y: the row of its foot, fl: the row of the floor)
// Any of them: ph (0 to 1: where in its round it starts; each starts at rest, so a man who arrives at a run meets it open),
// skin (what it is made of; else the area's, SKIN). Times are ticks. A gin's hurt takes foes too, when he is by to see it.
// Pictures: the `gins` pack (tools/art/packs/gins.mjs); a beam or a chain at an angle is set pixel by pixel, never turned.
import { G, rnd, irnd, clamp, overlap } from './state.js';
import { TILE, T } from './rooms.js';
import { solid, floorAt, onScreen } from './world.js';
import { ART, draw, need } from './assets.js';
import { hbox, hurtPlayer, setBack } from './player.js';
import { foes, smite, foeBox } from './enemies.js';
import { spawnFx, debris } from './fx.js';
import { sfx } from './audio.js';
import { held } from './input.js';

const { sin, cos, round, floor, ceil, abs, min, max, PI, sign } = Math, GRAV = 0.215;
// what an area's gins are made of
export const SKIN = {
  woods: 'oak', bellmourn: 'oak', phobos: 'oak', barbican: 'oak', chainmarket: 'iron', cinder: 'iron', rookeries: 'oak', barracks: 'iron', boneyards: 'stone', wharf: 'oak', tanners: 'oak', magesrise: 'brass', dukesrow: 'gilt', approach: 'stone',
  road: 'stone', hall: 'gilt', library: 'oak', cloister: 'stone', undercroft: 'oak', chapel: 'stone', stacks: 'oak', lab: 'iron', aqueduct: 'green', ossuary: 'stone', armoury: 'iron', conservatory: 'green', menagerie: 'oak', mirrors: 'gilt',
  foundry: 'iron', clock: 'brass', observatory: 'brass', ramparts: 'stone', oubliette: 'iron', keep: 'gilt', spire: 'gilt',
};
const TONE = {   // [ink, dark, mid, light, lit edge]: a chain's, a beam's, and a gin's own stuff until its picture is in
  oak: ['#140d1f', '#2b1814', '#653c22', '#8a5a30', '#b3824a'], iron: ['#090a14', '#141828', '#3a4560', '#5d6c88', '#93a3b8'], brass: ['#150b12', '#48291c', '#8f662a', '#b58d3e', '#dcbf6c'],
  gilt: ['#140d1f', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], stone: ['#120a16', '#321c30', '#683f48', '#8a5a55', '#d6aa80'], green: ['#0c1416', '#122e2d', '#1e4944', '#346e5f', '#7fc4b4'],
};
const toneOf = (g) => TONE[g.skin] || TONE.iron;
const HURT = { bob: 0.12, jet: 0.1, spikes: 0.12, stakes: 0.12, press: 0.18, darts: 0.08, roll: 0.12, drop: 0.2 };   // of his whole life
const FOE = { bob: 0.3, jet: 0.16, stakes: 0.25, press: 0.8, roll: 0.35, drop: 0.85, darts: 0.2 };                  // of a foe's
const RIDE = new Set(['lift', 'swing', 'wheel', 'scale', 'slab', 'pane', 'bounce']);
export const rides = (k) => RIDE.has(k);

// the vault over a point: the first masonry up from it, in px (the room's top if there is none)
export function vaultOver(r, x, y) { const tx = floor(x / TILE); for (let ty = floor(y / TILE) - 1; ty > 0; ty--) if (r.at(tx, ty) === T.SOLID) return (ty + 1) * TILE; return 0; }
const swingT = (len) => 2 * PI * Math.sqrt((len * TILE) / GRAV);

// ---- a room's gins as they stand when he comes in (also for the checker and the room pictures: r need not be G.room)
export function ginsOf(r) {
  return (r.gins || []).map((d, i) => {
    const g = { ...d, i, t: 0, s: 0, dip: 0, dv: 0, skin: d.skin || SKIN[r.theme] || SKIN[r.area] || 'iron', decks: [], ph: d.ph || 0 };
    if (g.k === 'lift') { g.sp ??= 1; g.hold ??= 40; g.dx ??= 0; g.dy ??= 0; g.go = 0; const D = Math.hypot(g.dx, g.dy) * TILE; g.trav = max(1, round(D / g.sp)); g.T = 2 * (g.trav + g.hold); if (g.top === undefined && !g.raft && !g.rail) g.vault = [0, 1].map((k) => vaultOver(r, (g.x + (k ? g.w - 0.5 : 0.5)) * TILE, min(g.y, g.y + g.dy) * TILE)); }
    if (g.k === 'swing' || g.k === 'bob') { g.arc ??= g.k === 'swing' ? 32 : 38; g.w ??= 3; g.r = g.r ?? 13; g.T = g.T || round(swingT(g.len)); }
    if (g.k === 'wheel') { g.r ??= 5; g.n ??= 4; g.w ??= 3; g.T ??= 720; g.dir ??= 1; }
    if (g.k === 'scale') { g.w ??= 3; g.drop ??= 6; g.vault = [vaultOver(r, (g.x + g.w / 2) * TILE, g.y * TILE), vaultOver(r, (g.x2 + g.w / 2) * TILE, g.y2 * TILE)]; }
    if (g.k === 'slab') { g.hold ??= 32; g.back ??= 240; g.st = Array.from({ length: g.w }, () => ({ t: 0, down: 0, y: 0, vy: 0 })); }
    if (g.k === 'pane') { g.T ??= 260; g.on ??= 0.6; }
    if (g.k === 'bounce') { g.w ??= 3; g.v ??= 7.4; g.sq = 0; }
    if (g.k === 'jet') { g.dir ??= 'up'; g.len ??= 4; g.off ??= 95; g.tell ??= 32; g.on ??= 46; g.T = g.off + g.tell + g.on; if (!['steam', 'fire', 'frost', 'acid'].includes(g.stuff)) g.stuff = 'steam'; }
    if (g.k === 'stakes') { g.off ??= 90; g.tell ??= 26; g.on ??= 44; g.T = g.off + g.tell + g.on; }
    if (g.k === 'press') { g.w ??= 4; g.rest ??= 92; g.tell ??= 30; g.hold ??= 36; g.up ??= 60; g.T = g.rest + g.tell + 9 + g.hold + g.up; g.vault = vaultOver(r, (g.x + g.w / 2) * TILE, g.y0 * TILE - 40); }
    if (g.k === 'darts') { g.dir ??= 1; g.every ??= 170; g.fly = []; }
    if (g.k === 'roll') { g.dir ??= 1; g.every ??= 280; g.life ??= 520; g.run = []; g.stuff = g.stuff || (['oak', 'green'].includes(g.skin) ? 'barrel' : 'ball'); }
    if (g.k === 'belt') g.v ??= 0.7;
    if (g.k === 'draught') { g.w ??= 3; g.off ??= 0; g.on ??= 100; g.tell = g.off ? 26 : 0; g.T = g.off + g.tell + g.on; }
    if (g.k === 'gust') { g.v ??= 0.8; g.off ??= 170; g.tell ??= 40; g.on ??= 70; g.T = g.off + g.tell + g.on; }
    if (g.k === 'drop') { g.w ??= 5; g.st = 'hung'; g.oy = 0; g.vy = 0; g.vault = vaultOver(r, g.x * TILE, g.y * TILE - 24); }
    if (g.T && g.ph) g.t = round(g.ph * g.T);
    place(g, true); return g;
  });
}
export function makeGins() { G.gins = ginsOf(G.room); if (G.player) G.player.gin = null; if (G.gins.length) need('gins'); }

const ease = (u) => u * u * (3 - 2 * u);
// how far along its way a lift is, 0 to 1 (its clock, or, where it waits for him, how far it has been let go)
const along = (g) => { if (g.wait) return ease(clamp(g.go / g.trav, 0, 1)); const t = g.t % g.T; return t < g.hold ? 0 : t < g.hold + g.trav ? ease((t - g.hold) / g.trav) : t < 2 * g.hold + g.trav ? 1 : 1 - ease((t - 2 * g.hold - g.trav) / g.trav); };
// Where in its round a gin that comes and goes stands: ['off' | 'tell' | 'on', ticks into it]
export function turnOf(g) { const t = g.t % g.T; return t < g.off ? ['off', t] : t < g.off + g.tell ? ['tell', t - g.off] : ['on', t - g.off - g.tell]; }
// and a press: ['rest' | 'tell' | 'fall' | 'hold' | 'up', ticks into it], and how far down its foot is, 0 to 1
export function pressOf(g) { let t = g.t % g.T; if (t < g.rest) return ['rest', t, 0]; t -= g.rest; if (t < g.tell) return ['tell', t, 0]; t -= g.tell; if (t < 9) return ['fall', t, ((t + 1) / 9) ** 2]; t -= 9; if (t < g.hold) return ['hold', t, 1]; t -= g.hold; return ['up', t, 1 - ease(t / g.up)]; }

// the decks of a gin this tick: [{ x0, x1, y, dx, dy }]; dx, dy what each has moved since the last
function place(g, first) {
  const was = g.decks, put = (x, y, w, on = true) => ({ x0: x, x1: x + w * TILE, y, on }); let D = [];
  if (g.k === 'lift') { const u = along(g); D = [put((g.x + g.dx * u) * TILE, (g.y + g.dy * u) * TILE + g.dip + (g.raft ? round(sin(g.t * 0.05 + g.i) * 1.4) : 0), g.w)]; }
  else if (g.k === 'swing') { const a = (g.arc * PI) / 180 * sin((2 * PI * g.t) / g.T), L = g.len * TILE; g.a = a; D = [put(g.x * TILE + L * sin(a) - (g.w * TILE) / 2, g.y * TILE + L * cos(a) + g.dip, g.w)]; }
  else if (g.k === 'wheel') for (let k = 0; k < g.n; k++) { const a = g.dir * (2 * PI * g.t) / g.T + (2 * PI * k) / g.n - PI / 2; D.push(put(g.x * TILE + g.r * TILE * cos(a) - (g.w * TILE) / 2, g.y * TILE + g.r * TILE * sin(a), g.w)); }
  else if (g.k === 'scale') D = [put(g.x * TILE, g.y * TILE + g.s, g.w), put(g.x2 * TILE, g.y2 * TILE - g.s, g.w)];
  else if (g.k === 'slab') D = g.st.map((q, k) => put((g.x + k) * TILE, g.y * TILE, 1, !q.down));
  else if (g.k === 'bounce') D = [put((g.x - g.w / 2) * TILE, g.y * TILE, g.w)];
  else if (g.k === 'pane') D = [put(g.x * TILE, g.y * TILE, g.w, paneOf(g)[0] !== 'gone')];
  if (g.k === 'bob') { const a = (g.arc * PI) / 180 * sin((2 * PI * g.t) / g.T), L = g.len * TILE; g.a = a; g.bx = g.x * TILE + L * sin(a); g.by = g.y * TILE + L * cos(a); }
  for (let k = 0; k < D.length; k++) { const o = was[k]; D[k].dx = first || !o ? 0 : D[k].x0 - o.x0; D[k].dy = first || !o ? 0 : D[k].y - o.y; D[k].g = g; D[k].k = k; }
  g.decks = D;
}
// a floor of light: ['there' | 'going' | 'gone' | 'coming', ticks into it]
export function paneOf(g) { const t = g.t % g.T, on = round(g.T * g.on); return t < on - 44 ? ['there', t] : t < on ? ['going', t - on + 44] : t < g.T - 14 ? ['gone', t - on] : ['coming', t - g.T + 14]; }

// ---- before he moves: every deck goes on, and takes him with it (src/main.js, ahead of updatePlayer)
export function stepGins() {
  const p = G.player, L = G.gins; if (!L || !L.length || !p) return;
  const on = p.onGround && p.gin ? p.gin : null;
  for (const g of L) {
    g.t++; const ridden = on && on.g === g;
    if (g.k === 'lift' && g.wait) { const go = ridden ? 1 : g.go > 0 && (g.idle = (g.idle || 0) + 1) > 70 ? -1 : 0; if (ridden) g.idle = 0; if (go && !(go > 0 && g.go >= g.trav) && g.go % 40 === 0) sfx('chainrun'); g.go = clamp(g.go + go, 0, g.trav); }
    if (g.k === 'scale') { const want = ridden ? (on.k === 0 ? 1 : -1) * g.drop * TILE : 0, d = want - g.s, v = ridden ? 1.1 : 0.45; if (abs(d) > 0.01) { g.s += clamp(d, -v, v); if (ridden && G.tick % 34 === 0) sfx('chainrun'); } }
    if (g.k === 'slab') for (let k = 0; k < g.w; k++) { const q = g.st[k];
      if (q.down) { q.vy = min(6, q.vy + GRAV); q.y += q.vy; if (++q.down > g.back && !overlap(hbox(p), [(g.x + k) * TILE - 4, g.y * TILE - 8, 24, 26])) Object.assign(q, { down: 0, t: 0, y: 0, vy: 0, born: 16 }); continue; }
      if (q.born) q.born--;
      if (ridden && on.k === k || q.t) { if (!q.t) sfx('creak'); if (++q.t % 9 === 0) debris((g.x + k + 0.5) * TILE, g.y * TILE + 10, 1, toneOf(g).slice(1, 4)); if (q.t > g.hold) { q.down = 1; q.vy = 0.4; q.y = 0; sfx('thud'); } } }
    if (g.dip || g.dv) { g.dv += -g.dip * 0.12; g.dv *= 0.86; g.dip += g.dv; if (abs(g.dip) < 0.05 && abs(g.dv) < 0.05) g.dip = g.dv = 0; }
    place(g);
  }
  if (!on) return;
  const d = on.g.decks[on.k]; if (!d || !d.on || p.x < d.x0 - 3 || p.x > d.x1 + 3) { p.gin = null; return; }
  const nx = p.x + d.dx; if (!solid(nx - 6, p.y - 8) && !solid(nx + 6, p.y - 8) && !solid(nx - 6, p.y - 40) && !solid(nx + 6, p.y - 40)) p.x = nx;
  if (d.dy < 0 && (solid(p.x - 5, d.y - 54) || solid(p.x + 5, d.y - 54))) { p.gin = null; p.dropT = 12; p.onGround = false; return; }   // no room for him over it: he is let down through it, never crushed
  p.y = d.y; p.gin = d;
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
  if (g.k === 'lift' || g.k === 'swing') { g.dv = 1.3; sfx(g.raft ? 'step' : 'clank'); }
  else if (g.k === 'bounce' && !p.dead && p.state !== 'hurt') { p.vy = -g.v * (held.jump ? 1.12 : 1); p.onGround = false; p.gin = null; p.leapUp = true; p.airJumps = 0; p.coyote = 0; p.landT = 0; if (!p.atk) p.state = 'jump'; g.sq = 14; sfx('dash'); spawnFx('dust', p.x, d.y); }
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
  const p = G.player, L = G.gins; if (!L || !L.length || !p) return; const hb = hbox(p), live = !p.dead;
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
        if (st === 'tell' && seen) { if (k === 0) sfx('grind'); if (k % 7 === 0) debris(x0 + rnd(4, w - 4), y0 + 2, 2, toneOf(g).slice(1, 4)); }
        if (st === 'fall' && k === 8 && seen) { sfx('slam'); G.shake = max(G.shake, 5); for (let i = 0; i < 4; i++) spawnFx('dust', x0 + (w * (i + 0.5)) / 4, y1, { front: true }); }
        const top = y - 40, b = [x0 + 2, st === 'fall' ? was - 10 : top, w - 4, st === 'fall' ? y - was + 10 : y - top];
        if (live && overlap(hb, b)) { const side = p.x < x0 + w / 2 ? -1 : 1; if (st === 'fall') blow(HURT.press, p.x - side * 10, { heavy: true }); p.x = side < 0 ? min(p.x, x0 - 7) : max(p.x, x0 + w + 7); p.vx = 0; }   // what is down is a wall
        if (st === 'fall') strikeFoes(g, b, x0 + w / 2); break; }
      case 'darts': { const x = g.x * TILE + (g.dir > 0 ? 16 : 0), y = g.y * TILE + 8;
        if (g.plate) { const at = [g.plate[0] * TILE, g.plate[1] * TILE], down = live && p.onGround && p.x > at[0] - 4 && p.x < at[0] + 20 && abs(p.y - at[1]) < 3; if (down && !g.down && !(g.cool > 0)) { g.arm = 26; g.cool = 100; sfx('clank'); } g.down = down; if (g.cool > 0) g.cool--; }
        else if (g.t % g.every === g.every - 26 && near(g, x, y, 80)) g.arm = 26;
        if (g.arm > 0 && --g.arm === 0) { g.fly.push({ x, y, t: 0 }); sfx('swing'); }
        for (const s of g.fly) { s.x += g.dir * 4.4; s.t++; if (solid(s.x + g.dir * 6, s.y) || s.t > 240) { s.dead = 1; spawnFx('spark', s.x, s.y); continue; } const b = [s.x - 7, s.y - 2, 14, 4]; if (live && overlap(hb, b) && !(p.inv > 0)) { blow(HURT.darts, s.x - g.dir * 10); s.dead = 1; } if (ab && overlap(ab, b)) { s.dead = 1; sfx('clang'); spawnFx('spark', s.x, s.y); } }
        g.fly = g.fly.filter((s) => !s.dead); break; }
      case 'roll': rollers(g, p, hb, ab, live); break;
      case 'belt': { const x0 = g.x0 * TILE, x1 = (g.x1 + 1) * TILE, y = g.y * TILE; if (p.onGround && p.x > x0 && p.x < x1 && abs(p.y - y) < 2 && !p.dead) { const nx = p.x + g.v; if (!solid(nx + 6 * sign(g.v), p.y - 6) && !solid(nx + 6 * sign(g.v), p.y - 40)) p.x = nx; }
        for (const e of G.enemies) if (!e.boss && !e.dead && e.x > x0 && e.x < x1 && abs(e.y - y) < 2 && !solid(e.x + g.v * 8, e.y - 8)) e.x += g.v; break; }
      case 'draught': { const st = g.off ? turnOf(g)[0] : 'on', x0 = g.x * TILE, x1 = x0 + g.w * TILE; if (st === 'tell' && turnOf(g)[1] === 0 && near(g, x0, g.y1 * TILE)) sfx('hiss');
        if (st === 'on' && live && p.x > x0 && p.x < x1 && p.y > g.y0 * TILE && p.y <= g.y1 * TILE + 2 && p.state !== 'dive' && p.state !== 'hurt') { if (p.onGround) { p.onGround = false; p.y -= 1; p.gin = null; } p.vy = max(-3.1, p.vy - 0.52); p.leapUp = true; p.airJumps = 0; if (!p.atk && p.state !== 'jump') p.state = 'jump'; } break; }
      case 'gust': { const [st, k] = turnOf(g); if (st === 'tell' && k === 0 && overlap(hb, [g.x0 * TILE, g.y0 * TILE, (g.x1 - g.x0) * TILE, (g.y1 - g.y0) * TILE])) sfx('hiss'); if (st === 'on' && live && p.x > g.x0 * TILE && p.x < g.x1 * TILE && p.y > g.y0 * TILE && p.y < g.y1 * TILE) { const v = g.v * min(1, k / 10) * (p.onGround ? 0.6 : 1), nx = p.x + v; if (!solid(nx + 6 * sign(v), p.y - 8) && !solid(nx + 6 * sign(v), p.y - 40)) p.x = nx; } break; }
      case 'bounce': if (g.sq > 0) g.sq--; break;
      case 'drop': lamp(g, p, hb, ab, live); break;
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
  if (g.st === 'hung') { const c = g.cleat && [g.cleat[0] * TILE, g.cleat[1] * TILE - 14, 16, 30], hit = ab && ((c && overlap(ab, c)) || overlap(ab, [x - g.w * 8, y - 22, g.w * 16, 26])); if (hit) { g.st = 'shake'; g.k0 = g.t; sfx('chainrun'); } return; }
  if (g.st === 'shake') { if (g.t - g.k0 > 12) { g.st = 'fall'; g.vy = 0.5; } return; }
  if (g.st !== 'fall') return;
  g.vy = min(7.5, g.vy + 0.34); g.oy += g.vy; const b = [x - g.w * 8 + 4, y + g.oy - 26, g.w * 16 - 8, 28];
  strikeFoes(g, b, x); if (live && overlap(hb, b)) blow(HURT.drop, x, { heavy: true });
  if (y + g.oy >= fl) { g.oy = fl - y; g.st = 'wreck'; strikeFoes(g, [b[0] - 10, fl - 40, b[2] + 20, 40], x); sfx('slam'); sfx('clang'); G.shake = max(G.shake, 7); debris(x, fl - 8, 14, TONE.gilt.slice(1)); for (let i = -2; i <= 2; i++) spawnFx('dust', x + i * 14, fl, { front: true }); }
}

// ---------------------------------------------------------------- drawing
const pic = (n) => { const a = ART.atlases.gins; return a && a.frames[n] ? n : null; };
const R = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const put = (c, n, x, y, flip) => { if (!pic(n)) return false; draw(c, 'gins', n, x, y, flip); return true; };
// a chain (or a rope, of oak) from (x0, y0) down to (x1, y1), link by link along its line
function chain(c, g, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), t = toneOf(g), rope = g.skin === 'oak'; if (L < 2) return; const step = rope ? 3 : 4, n = floor(L / step);
  const H = G.wh || 360, W = G.ww || 640; if (min(y0, y1) > H || max(y0, y1) < 0 || min(x0, x1) > W || max(x0, x1) < 0) return;
  for (let i = max(0, dy > 0 ? floor((-y0 / dy) * n) - 1 : 0); i <= n; i++) { const x = round(x0 + (dx * i) / n), y = round(y0 + (dy * i) / n); if (y > H) break; if (rope) { R(c, t[0], x - 1, y, 3, 3); R(c, t[i & 1 ? 2 : 3], x, y, 1, 3); if (i & 1) R(c, t[4], x, y, 1, 1); } else if (i & 1) { R(c, t[0], x - 1, y - 1, 3, 5); R(c, t[3], x, y, 1, 3); } else { R(c, t[0], x - 2, y - 1, 5, 5); R(c, t[2], x - 1, y, 3, 3); R(c, t[4], x - 1, y, 1, 2); R(c, t[0], x, y + 1, 1, 1); } }
}
// a beam at an angle, four px thick, its upper edge lit
function beam(c, g, x0, y0, x1, y1, w = 4) {
  const t = toneOf(g), dx = x1 - x0, dy = y1 - y0, flat = abs(dx) >= abs(dy), n = round(flat ? abs(dx) : abs(dy)); if (!n) return;
  let run = null; const fl = () => { if (!run) return; const [a, b, k] = run; if (flat) { R(c, t[0], a, k - (w >> 1) - 1, b - a + 1, w + 2); R(c, t[2], a, k - (w >> 1), b - a + 1, w); R(c, t[4], a, k - (w >> 1), b - a + 1, 1); R(c, t[1], a, k + (w >> 1) - 1, b - a + 1, 1); } else { R(c, t[0], k - (w >> 1) - 1, a, w + 2, b - a + 1); R(c, t[2], k - (w >> 1), a, w, b - a + 1); R(c, t[4], k - (w >> 1), a, 1, b - a + 1); R(c, t[1], k + (w >> 1) - 1, a, 1, b - a + 1); } };
  for (let i = 0; i <= n; i++) { const a = round(flat ? x0 + (dx * i) / n : y0 + (dy * i) / n), k = round(flat ? y0 + (dy * i) / n : x0 + (dx * i) / n); if (run && run[2] === k) { run[0] = min(run[0], a); run[1] = max(run[1], a); } else { fl(); run = [a, a, k]; } } fl();
}
function deck(c, g, x, y, w, n = 'deck') { if (put(c, `${n}_${g.skin}_${w}`, x, y)) return; const t = toneOf(g), W = w * TILE; R(c, t[0], x, y - 1, W, 12); R(c, t[2], x + 1, y, W - 2, 10); R(c, t[4], x + 1, y, W - 2, 1); R(c, t[3], x + 1, y + 1, W - 2, 1); R(c, t[1], x + 1, y + 8, W - 2, 2); for (let i = 0; i <= w; i++) R(c, t[1], min(x + W - 3, x + 2 + i * TILE), y + 3, 1, 4); }
function pulley(c, g, x, y, turn = 0) { if (put(c, `pulley_${g.skin}_${((round(turn / 5) % 4) + 4) % 4}`, x, y)) return; const t = toneOf(g); R(c, t[0], x - 7, y, 14, 12); R(c, t[2], x - 6, y, 12, 10); R(c, t[4], x - 6, y, 12, 1); R(c, t[0], x - 1, y + 4, 2, 2); }
// the pass behind him: what he rides and what hangs over it
export function drawGins(c, cx, cy) {
  const L = G.gins; if (!L || !L.length) return; need('gins'); cx = round(cx); cy = round(cy);
  for (const g of L) {
    const D = g.decks.map((d) => [round(d.x0) - cx, round(d.y) - cy, (d.x1 - d.x0) / TILE, d]);
    switch (g.k) {
      case 'lift': { const [x, y, w] = D[0], W = w * TILE; if (!vis(x - 40, 0, W + 80, G.wh)) break;
        if (g.rail) { const ry = g.rail * TILE - cy, xa = min(g.x, g.x + g.dx) * TILE - cx - 6, xb = (max(g.x, g.x + g.dx) + g.w) * TILE - cx + 6; if (!put(c, 'none', 0, 0)) { const t = toneOf(g); R(c, t[0], xa, ry - 1, xb - xa, 7); R(c, t[2], xa, ry, xb - xa, 5); R(c, t[4], xa, ry, xb - xa, 1); R(c, t[1], xa, ry + 4, xb - xa, 1); } for (const X of [x + 6, x + W - 6]) { chain(c, g, X, ry + 12, X, y); pulley(c, g, X, ry + 2, x); } }
        else if (!g.raft) [x + 6, x + W - 6].forEach((X, k) => { const top = (g.top !== undefined ? g.top * TILE : g.vault[k]) - cy, slant = g.dx ? (g.x + g.dx / 2 + (k ? g.w - 0.4 : 0.4)) * TILE - cx : X; chain(c, g, slant, top + (g.dx ? 10 : 10), X, y); pulley(c, g, slant, top, d0(g)); });
        deck(c, g, x, y, w, g.raft ? 'raft' : 'deck'); break; }
      case 'swing': { const [x, y, w] = D[0], W = w * TILE, px = g.x * TILE - cx, py = g.y * TILE - cy; if (!vis(px - g.len * TILE, py - 10, g.len * TILE * 2, g.len * TILE + 30)) break; const h = w > 2 ? W / 2 - 6 : W / 2 - 4; chain(c, g, px - h, py + 8, x + W / 2 - h, y); chain(c, g, px + h, py + 8, x + W / 2 + h, y); if (!put(c, 'yoke_' + g.skin + '_' + w, px, py)) { const t = toneOf(g); R(c, t[0], px - h - 4, py - 1, h * 2 + 8, 9); R(c, t[2], px - h - 3, py, h * 2 + 6, 7); R(c, t[4], px - h - 3, py, h * 2 + 6, 1); } deck(c, g, x, y, w); break; }
      case 'wheel': { const px = g.x * TILE - cx, py = g.y * TILE - cy, Q = g.r * TILE + 30; if (!vis(px - Q, py - Q, Q * 2, Q * 2)) break; for (const [x, y, w] of D) beam(c, g, px, py, x + (w * TILE) / 2, y - 14, 4); if (!put(c, 'hub_' + g.skin + '_' + (((floor((g.t * g.dir * 32) / g.T) % 4) + 4) % 4), px, py)) { const t = toneOf(g); R(c, t[0], px - 10, py - 10, 20, 20); R(c, t[2], px - 9, py - 9, 18, 18); R(c, t[4], px - 9, py - 9, 18, 1); }
        for (const [x, y, w] of D) { const m = x + (w * TILE) / 2; chain(c, g, m, y - 14, x + 6, y); chain(c, g, m, y - 14, x + w * TILE - 6, y); deck(c, g, x, y, w); } break; }
      case 'scale': { D.forEach(([x, y, w], k) => { const X = x + (w * TILE) / 2, top = g.vault[k] - cy; chain(c, g, X, top + 10, X, y - 20); chain(c, g, X, y - 20, x + 5, y); chain(c, g, X, y - 20, x + w * TILE - 5, y); pulley(c, g, X, top, g.s); deck(c, g, x, y, w); }); const [a, b] = D.map(([x, , w]) => x + (w * TILE) / 2), ya = g.vault[0] - cy + 5, yb = g.vault[1] - cy + 5; chain(c, g, a, ya, b, yb); break; }
      case 'slab': D.forEach(([x, y], k) => { const q = g.st[k]; if (q.down && q.y > 420) return; const jog = q.t && !q.down ? ((g.t >> 1) & 1 ? 1 : -1) * (q.t > 12 ? 1 : 0) : 0; if (q.born > 8 && g.t & 1) return; if (!put(c, `slab_${g.skin}_${(k + g.i) % 3}_${q.t > g.hold * 0.6 ? 2 : q.t ? 1 : 0}`, x + jog, y + round(q.y))) deck(c, g, x + jog, y + round(q.y), 1); }); break;
      case 'pane': { const [x, y, w] = D[0], [st, k] = paneOf(g), t = st === 'there' ? 0 : st === 'going' ? ((k >> 2) & 1 ? 2 : 1) : st === 'coming' ? 2 : 3; if (!put(c, `pane_${g.stuff || 'glass'}_${w}_${t}`, x, y)) { if (t < 3) { R(c, '#140d1f', x, y - 1, w * TILE, 8); R(c, t ? '#24408c' : '#3d6cc0', x + 1, y, w * TILE - 2, 6); R(c, '#c2e2ff', x + 1, y, w * TILE - 2, 1); } else for (let i = 0; i < w * 4; i++) R(c, '#24408c', x + i * 4, y, 1, 1); } break; }
      case 'bounce': { const n = g.sq > 10 ? 2 : g.sq > 5 ? 3 : g.sq > 0 ? 1 : 0, x = g.x * TILE - cx, y = g.y * TILE - cy; if (!put(c, `bounce_${g.stuff || 'awning'}_${n}`, x, y)) { const t = TONE.gilt, d = [0, 2, 6, -2][n]; R(c, t[0], x - g.w * 8, y - 1 + d, g.w * 16, 10); R(c, '#a81d2b', x - g.w * 8 + 1, y + d, g.w * 16 - 2, 8); R(c, t[4], x - g.w * 8 + 1, y + d, g.w * 16 - 2, 1); } break; }
      case 'belt': for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (x < -16 || x > G.ww) continue; if (!put(c, `belt_${g.skin}_${(((floor(g.t * g.v / 4)) % 4) + 4) % 4}`, x, y)) { const t = toneOf(g), o = ((round(g.t * g.v) % 16) + 16) % 16; R(c, t[0], x, y, 16, 7); R(c, t[1], x, y + 1, 16, 4); R(c, t[4], x + o, y + 1, 2, 1); R(c, t[3], x + ((o + 8) % 16), y + 1, 2, 1); } } break;
      case 'spikes': for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (x < -16 || x > G.ww) continue; if (!put(c, `spikes_${g.skin}_${(i * 7 + g.i) % 3}`, x, y)) { const t = TONE.iron; for (let k = 0; k < 2; k++) { for (let h = 0; h < 14; h++) { const w = max(1, round((h / 14) * 6)); R(c, t[h < 3 ? 4 : 2], x + 4 + k * 8 - (w >> 1), y - 14 + h, w, 1); } } } } break;
      case 'stakes': { const [st, k] = turnOf(g), up = st === 'off' ? 0 : st === 'tell' ? 1 : k < 3 ? 3 : k > g.on - 8 ? 2 : 4; for (let i = g.x0; i <= g.x1; i++) { const x = i * TILE - cx, y = g.y * TILE - cy; if (!put(c, `stakes_${up}`, x, y)) { const t = TONE.iron, h = [0, 3, 8, 13, 16][up]; R(c, t[0], x + 3, y, 3, 2); R(c, t[0], x + 10, y, 3, 2); if (h) for (const q of [3, 10]) { R(c, t[2], x + q, y - h, 3, h); R(c, t[4], x + q, y - h, 1, h); } } } break; }
      case 'press': { const [st, k, u] = pressOf(g), x = g.x * TILE - cx, y0 = g.y0 * TILE, y = round(y0 + (g.y1 * TILE - y0) * u) - cy + (st === 'tell' && (k >> 1) & 1 ? 1 : 0), top = g.vault - cy, m = x + (g.w * TILE) / 2; if (!vis(x - 20, top, g.w * TILE + 40, g.y1 * TILE - g.vault)) break; const t = toneOf(g);
        if (pic('ram_' + g.skin)) { c.save(); c.beginPath(); c.rect(m - 14, top, 28, max(0, y - 36 - top)); c.clip(); for (let Y = y - 38; Y > top - 16; Y -= 16) put(c, 'ram_' + g.skin, m, Y); c.restore(); } else { R(c, t[0], m - 6, top, 12, y - 38 - top); R(c, t[2], m - 5, top, 10, y - 38 - top); R(c, t[4], m - 5, top, 1, y - 38 - top); }
        if (!put(c, `press_${g.skin}_${g.w}`, x, y)) { R(c, t[0], x, y - 40, g.w * TILE, 40); R(c, t[2], x + 1, y - 39, g.w * TILE - 2, 38); R(c, t[4], x + 1, y - 39, g.w * TILE - 2, 1); R(c, t[1], x + 1, y - 7, g.w * TILE - 2, 6); } break; }
      case 'darts': { const x = g.x * TILE - cx, y = g.y * TILE - cy; if (!put(c, g.arm > 0 ? 'slit_1' : 'slit_0', x + 8, y + 8, g.dir < 0)) { R(c, '#0a0814', x + (g.dir > 0 ? 10 : 2), y, 4, 16); if (g.arm > 0) R(c, '#ffc23c', x + (g.dir > 0 ? 11 : 3), y + 7, 2, 2); } if (g.plate) { const X = g.plate[0] * TILE - cx, Y = g.plate[1] * TILE - cy; if (!put(c, g.down || g.arm > 0 ? 'plate_1' : 'plate_0', X, Y)) R(c, g.down ? '#4a2a3c' : '#b07e66', X + 1, Y - (g.down ? 0 : 2), 14, 2); } break; }
      case 'jet': { const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy; put(c, g.dir === 'up' ? 'vent_' + g.skin : g.dir === 'down' ? 'ventd_' + g.skin : 'spout_' + g.skin, x, y, g.dir === 'left'); break; }
      case 'draught': put(c, 'grate_' + g.skin + '_' + g.w, g.x * TILE - cx, g.y1 * TILE - cy); break;
      case 'roll': put(c, 'chute_' + g.skin, g.x * TILE + 8 - cx, g.y * TILE - cy, g.dir < 0); break;
      case 'drop': { const x = g.x * TILE - cx, y = round(g.y * TILE + g.oy) - cy, top = g.vault - cy, jog = g.st === 'shake' ? ((g.t >> 1) & 1 ? 1 : -1) : 0; if (g.st === 'hung' || g.st === 'shake') chain(c, g, x, top, x + jog, y - 44); if (g.cleat) { const X = g.cleat[0] * TILE + 8 - cx, Y = g.cleat[1] * TILE - cy; if (g.st === 'hung') { chain(c, { skin: 'oak' }, x, top + 4, X, top + 14); chain(c, { skin: 'oak' }, X, top + 14, X, Y); } if (!put(c, g.st === 'hung' ? 'cleat_0' : 'cleat_1', X, Y)) { R(c, '#140d1f', X - 5, Y - 3, 10, 7); R(c, '#93a3b8', X - 4, Y - 2, 8, 2); } }
        const n = (g.st === 'wreck' ? 'wreck_' : 'lamp_') + (g.stuff || (g.skin === 'gilt' || g.skin === 'brass' ? 'gilt' : 'iron')) + (g.st === 'wreck' ? '' : '_' + ((g.t >> 3) % 3)); if (!put(c, n, x + jog, y)) { const t = toneOf(g); R(c, t[0], x - g.w * 8, y - 14, g.w * 16, 10); R(c, t[3], x - g.w * 8 + 1, y - 13, g.w * 16 - 2, 8); if (g.st !== 'wreck') for (let i = 0; i < g.w; i++) R(c, '#ffc23c', x - g.w * 8 + 6 + i * 16, y - 20, 3, 6); } break; }
    }
  }
}
const d0 = (g) => along(g) * g.trav;
const vis = (x, y, w, h) => x + w > 0 && x < G.ww && y + h > 0 && y < G.wh;
// the pass before him: what hurts is never hidden by him
const JET = { steam: ['#5e6a92', '#98a4c6', '#d3daee', '#fbfcff'], fire: ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'], frost: ['#24408c', '#3d6cc0', '#74a8e8', '#c2e2ff'], acid: ['#1f523a', '#37733f', '#62984a', '#d6e07a'] };
export function drawGinsFront(c, cx, cy) {
  const L = G.gins; if (!L || !L.length) return; cx = round(cx); cy = round(cy);
  for (const g of L) {
    if (g.k === 'bob') { const px = g.x * TILE - cx, py = g.y * TILE - cy, x = round(g.bx) - cx, y = round(g.by) - cy; if (!vis(min(px, x) - 30, py - 10, abs(px - x) + 60, y - py + 50)) continue; chain(c, g, px, py + 6, x, y - 6); pulley(c, g, px, py - 2); if (!put(c, 'bob_' + (g.stuff || 'iron'), x, y)) { const t = toneOf(g), Q = g.r; for (let j = -Q; j <= Q; j++) { const w = round(Math.sqrt(Q * Q - j * j)); R(c, t[0], x - w - 1, y + 6 + j, w * 2 + 2, 1); R(c, t[j < -Q / 2 ? 3 : 2], x - w, y + 6 + j, w * 2, 1); } } }
    else if (g.k === 'jet') { const [st, k] = turnOf(g); if (st === 'off') continue; const x = g.x * TILE + 8 - cx, y = g.y * TILE - cy, C = JET[g.stuff], n = st === 'tell' ? 10 : round(min(1, k / 5) * (k > g.on - 8 ? (g.on - k) / 8 : 1) * g.len * TILE), hz = g.dir === 'left' || g.dir === 'right', s = g.dir === 'up' || g.dir === 'left' ? -1 : 1;
      if (!vis(x - 90, y - 90, 180, 180)) continue; if (st === 'on' && !hz && pic(`jet_${g.stuff}_0`) && n > 20) { c.save(); c.beginPath(); c.rect(x - 16, s < 0 ? y - n : y, 32, n); c.clip(); const f = `jet_${g.stuff}_${(k >> 2) % 6}`; for (let q = 0; q < n; q += 48) put(c, f, x, s < 0 ? y - q : y + q + 48); c.restore(); continue; }
      for (let i = 0; i < n; i += 5) { const u = i / max(1, n), w = round((st === 'tell' ? 2 : 4 + 6 * u) + sin(i * 0.9 + g.t * 0.7) * 2), o = round(sin(i * 0.31 - g.t * 0.5) * (1 + 3 * u)), col = C[u < 0.25 ? 3 : u < 0.55 ? 2 : u < 0.8 ? 1 : 0]; if (st === 'tell' && (i + g.t) % 3) continue; if (hz) { R(c, C[0], x + s * i - 1, y + o - w - 1, 6, w * 2 + 2); R(c, col, x + s * i, y + o - w, 5, w * 2); } else { R(c, C[0], x + o - w - 1, y + s * i - 1, w * 2 + 2, 6); R(c, col, x + o - w, y + s * i, w * 2, 5); } } }
    else if (g.k === 'darts') for (const s of g.fly) { const x = round(s.x) - cx, y = round(s.y) - cy; if (!put(c, 'dart', x, y, g.dir < 0)) { R(c, '#140d1f', x - 8, y - 2, 16, 4); R(c, '#93a3b8', x - 7, y - 1, 14, 2); } }
    else if (g.k === 'roll') for (const s of g.run) { const x = round(s.x) - cx, y = round(s.y) - cy, f = ((floor((s.a * 8) / (2 * PI)) * g.dir) % 8 + 8) % 8; if (!put(c, `roll_${g.stuff}_${f}`, x, y)) { const t = g.stuff === 'barrel' ? TONE.oak : TONE.iron; for (let j = -10; j <= 10; j++) { const w = round(Math.sqrt(104 - j * j)); R(c, t[0], x - w - 1, y - 11 + j, w * 2 + 2, 1); R(c, t[2], x - w, y - 11 + j, w * 2, 1); } R(c, t[4], x + round(cos(s.a) * 6) - 1, y - 11 + round(sin(s.a) * 6) - 1, 3, 3); } }
    else if (g.k === 'draught' && (!g.off || turnOf(g)[0] !== 'off')) { const x0 = g.x * TILE - cx, w = g.w * TILE, y0 = g.y0 * TILE - cy, y1 = g.y1 * TILE - cy, H = y1 - y0; if (!vis(x0, y0, w, H)) continue; const C = JET[g.stuff || 'steam'], n = min(26, round((w * H) / 900)); for (let i = 0; i < n; i++) { const u = ((g.t * (2.2 + (i % 5) * 0.35) + i * 61) % H) / H, x = x0 + 3 + ((i * 37) % (w - 6)) + round(sin(g.t * 0.06 + i) * 2), y = round(y1 - u * H); R(c, C[u > 0.75 ? 0 : u > 0.4 ? 1 : 2], x, y, 1 + (i % 2), 5 + (i % 4) * 2); } }
    else if (g.k === 'gust' && turnOf(g)[0] !== 'off') { const [st, k] = turnOf(g), x0 = g.x0 * TILE - cx, y0 = g.y0 * TILE - cy, w = (g.x1 - g.x0) * TILE, h = (g.y1 - g.y0) * TILE, n = min(18, round((w * h) / 9000)) >> (st === 'tell' ? 1 : 0), v = sign(g.v); for (let i = 0; i < n; i++) { const u = ((g.t * (5 + (i % 4)) + i * 197) % (w + 60)) - 30, x = round(v > 0 ? x0 + u : x0 + w - u), y = round(y0 + ((i * 71) % h) + sin(g.t * 0.05 + i) * 4); if (x < -40 || x > G.ww + 40) continue; R(c, '#4f6094', x, y, 14 + (i % 3) * 6, 1); if (i % 3 === 0) R(c, '#8a93ae', x + 4, y, 8, 1); } }
  }
}
