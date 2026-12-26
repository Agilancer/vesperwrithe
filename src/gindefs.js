// The gins as pure data (src/gins.js: the machines he rides and dodges): what each kind is where a room leaves it unsaid, and where
// its decks, its weight and its foot stand at a tick. Node reads it too: tools/check_gins.mjs, tools/room_map.mjs.
import { TILE, T } from './rooms.js';
import { seaOf, floatOf } from './tidelaw.js';
import { cartOf, cartDeck, manOf, manSteps } from './raillaw.js';
import { ropeOf, ropeY, horsesOf, horses } from './fairlaw.js';
import { looseOf, standerOf, headOf } from './turnlaw.js';
const { sin, cos, round, floor, min, max, abs, sign, PI } = Math, GRAV = 0.215, clamp = (v, a, b) => max(a, min(b, v));
// what an area's gins are made of
export const SKIN = {
  woods: 'oak', bellmourn: 'oak', phobos: 'oak', barbican: 'oak', chainmarket: 'iron', cinder: 'iron', rookeries: 'oak', barracks: 'iron', boneyards: 'stone', wharf: 'oak', tanners: 'oak', mines: 'oak', magesrise: 'brass', dukesrow: 'gilt', approach: 'stone', gardens: 'iron', sunken: 'oak', carnival: 'oak',
  road: 'stone', hall: 'gilt', library: 'oak', cloister: 'stone', undercroft: 'oak', chapel: 'stone', stacks: 'oak', lab: 'iron', aqueduct: 'green', ossuary: 'stone', armoury: 'iron', conservatory: 'green', menagerie: 'oak', mirrors: 'gilt',
  foundry: 'iron', clock: 'brass', observatory: 'brass', ramparts: 'stone', oubliette: 'iron', keep: 'gilt', spire: 'gilt', inverted: 'iron',
};
const RIDE = new Set(['orrery', 'lift', 'swing', 'wheel', 'scale', 'slab', 'pane', 'bounce', 'bed', 'punt', 'dbell', 'cart', 'man', 'rope', 'horses', 'loose', 'stander']);
export const rides = (k) => RIDE.has(k);
// the vault over a point: the first masonry up from it, in px (the room's top if there is none)
export function vaultOver(r, x, y) { const tx = floor(x / TILE); for (let ty = floor(y / TILE) - 1; ty > 0; ty--) if (r.at(tx, ty) === T.SOLID) return (ty + 1) * TILE; return 0; }
// Where a gin's derrick stands (`mast: [column, row]`), in px: X the mast's middle, foot the floor under it, u the underside of its jib, s which way
// it reaches, nose and back the ends of the jib, n how many tiles its strut takes. src/gins.js draws it from this, tools/_gins.mjs holds it to it
export function mastOf(g) {
  if (!g.mast) return null; const lift = g.k === 'lift', X = round((g.mast[0] + 0.5) * TILE), foot = g.mast[1] * TILE, u = round((lift ? g.top ?? min(g.y, g.y + g.dy) - 7 : g.y) * TILE), mid = round((lift ? g.x + g.dx / 2 + g.w / 2 : g.x) * TILE), half = g.k === 'bob' || g.w < 2 ? 0 : g.w * 8 - 6, s = mid > X ? 1 : -1;
  return { X, foot, u, s, mid, nose: mid + s * (half + 14), back: X - s * 42, n: clamp(min(floor((s * (mid - X) - half - 20) / TILE), floor((foot - u) / TILE) - 3, round((s * (mid - X)) / TILE * 0.5)), 2, 5) };
}
const swingT = (len) => 2 * PI * Math.sqrt((len * TILE) / GRAV);

// ---- a room's gins as they stand when he comes in (also for the checker and the room pictures: r need not be G.room)
export function ginsOf(r) {
  const room = r;
  return (r.gins || []).map((d, i) => {
    const g = { ...d, i, t: 0, s: 0, dip: 0, dv: 0, skin: d.skin || SKIN[r.theme] || SKIN[r.area] || 'iron', decks: [], ph: d.ph || 0 };
    if (g.k === 'lift' && g.stops) { g.y = g.stops[0]; g.dy = g.stops[g.stops.length - 1] - g.y; g.dx = 0; g.wait = 1; g.at = 0; g.call = g.stops.map((_, k) => (Array.isArray(g.call) ? g.call[k] : g.call)); }
    if (g.k === 'lift') { g.sp ??= 1; g.hold ??= 40; g.dx ??= 0; g.dy ??= 0; g.go = 0; const D = Math.hypot(g.dx, g.dy) * TILE; g.trav = max(1, round(D / g.sp)); g.T = 2 * (g.trav + g.hold); if (g.top === undefined && !g.raft && !g.rail) g.vault = [0, 1].map((k) => vaultOver(r, (g.x + (k ? g.w - 0.5 : 0.5)) * TILE, min(g.y, g.y + g.dy) * TILE)); }
    if (g.k === 'swing' || g.k === 'bob') { g.arc ??= g.k === 'swing' ? 32 : 38; g.w ??= 3; g.r = g.r ?? 13; g.T = g.T || round(swingT(g.len)); }
    if (g.k === 'wheel') { g.r ??= 5; g.n ??= 4; g.w ??= 3; g.T ??= 720; g.dir ??= 1; }
    if (g.k === 'orrery') { g.w = 3; g.T = 4800; g.zs = []; }
    if (g.k === 'scale') { g.w ??= 3; g.drop ??= 6; g.vault = [vaultOver(r, (g.x + g.w / 2) * TILE, g.y * TILE), vaultOver(r, (g.x2 + g.w / 2) * TILE, g.y2 * TILE)]; }
    if (g.k === 'slab') { g.hold ??= 32; g.back ??= 240; g.st = Array.from({ length: g.w }, () => ({ t: 0, down: 0, y: 0, vy: 0 })); }
    if (g.k === 'pane') { g.T ??= 260; g.on ??= 0.6; }
    if (g.k === 'bed') { g.w ??= 4; g.v = 0; g.look ??= 'lawn'; g.vault = [0, 1].map((k) => (g.top !== undefined ? g.top * TILE : vaultOver(r, (g.x + (k ? g.w - 0.5 : 0.5)) * TILE, g.y * TILE))); g.len = max(3, g.y - max(...g.vault) / TILE); g.lean ??= clamp(g.len * 2, 9, 14); g.cap ??= clamp(g.len * 4, 18, 52);
      const wallsAt = (x) => { for (let y = round(g.y) - 3; y <= round(g.y); y++) if (r.at(x, y) === T.SOLID) return true; return false; }; g.lo = g.hi = g.cap; for (let k = 0; k <= 4; k++) { if (wallsAt(floor(g.x) - 1 - k)) g.lo = min(g.lo, k * TILE - 1); if (wallsAt(floor(g.x + g.w - 0.01) + 1 + k)) g.hi = min(g.hi, k * TILE - 1); } }   // (it fetches up against the lawn beside it)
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
    if (g.k === 'bell') { const [r, h] = BELL[g.big ? 1 : 0]; g.r = r; g.h = h; g.R ??= g.big ? 250 : 190; g.rest ??= g.big ? 540 : 420; g.k0 = -9999; g.away = 1; g.pin = g.y * TILE - h - (g.big ? 5 : 4); g.vault = vaultOver(room, g.x * TILE, g.pin - 10); }
    if (g.k === 'flier') { g.look ??= FLOCK[r.area] || 'rook'; g.dx ??= 8; g.dy ??= 0; g.n ??= 1; g.up ??= 3; g.sp ??= g.look === 'lantern' ? 0.4 : 0.8; g.trav = max(1, round((Math.hypot(g.dx, g.dy) * TILE) / g.sp)); g.T = g.look === 'lantern' ? g.trav : 2 * g.trav; g.birds = Array.from({ length: g.n }, () => ({ x: 0, y: 0, face: 1, sink: 0, v: 0, k0: -999, on: 1 })); }
    if (g.k === 'engine') { g.dir ??= 1; g.aim ??= 2; g.lo ??= 0; g.hi ??= 10; g.load ??= 100; g.st = 'set'; g.w = 0; g.turn = 0; g.man = 0; g.lay = 0; g.fly = []; g.was = {}; }
    if (g.k === 'breach') { g.w ??= 2; g.h ??= 4; }
    if (g.k === 'punt') { g.w ??= 4; g.look ??= 'punt'; g.sea = seaOf(r); g.y ??= g.y0; }   // (what stands in the Drowned Quarter's water: src/tide.js)
    if (g.k === 'weir') { g.on ??= 'hi'; g.y = g.y1 + 1; } if (g.k === 'stream') { g.vx ??= 0; g.vy ??= 0; }
    if (g.k === 'dbell') { g.T ??= 1500; g.b = [0, (g.y - 4.4) * TILE, 0, g.y * TILE]; g.b.moves = 1; const l = seaOf(r); if (l) l.bells.push(g.b); }
    if (g.k === 'cart') cartOf(g); if (g.k === 'man') manOf(g); if (g.k === 'roof') { g.w ??= 4; g.st = 'up'; }   // (the Whispering Mines': src/minework.js)
    if (g.k === 'rope') ropeOf(g); if (g.k === 'horses') horsesOf(g);   // (the Carnival of Ash's: src/fairwork.js)
    if (g.k === 'loose') looseOf(g, r); if (g.k === 'stander') standerOf(g);   // (the Inverted Keep's: src/turnwork.js)
    if (g.T && g.ph) g.t = round(g.ph * g.T);
    place(g, true); return g;
  });
}
// what flies over each district, where a room leaves it unsaid; and how a flier stands off its line: a bird rises and falls with its wings, a lantern slowly
const FLOCK = { wharf: 'gull', dukesrow: 'lantern', magesrise: 'lantern', tanners: 'lantern', chainmarket: 'lantern' };
// where each of a flier's birds is this tick: birds out along its line and home again higher up, wheeling at the ends; lanterns along it and gone, the next already on its way
export function flock(g) {
  g.birds.forEach((b, i) => {
    const t = ((g.t + (i * g.T) / g.n) % g.T + g.T) % g.T, one = g.look === 'lantern', out = one || t < g.trav, u = out ? t / g.trav : 2 - t / g.trav, w = one ? u : 0.5 - 0.5 * cos(PI * u) * (0.45 + 0.55 * abs(cos(PI * u))), way = sign(g.dx) || 1;
    b.x = (g.x + g.dx * w) * TILE; b.y = (g.y + g.dy * w) * TILE + sin(g.t * (one ? 0.03 : 0.06) + i * 2.1 + g.i) * (one ? 2.4 : 2) - (out ? 0 : g.up * TILE * min(1, sin(PI * u) * 1.6)) + b.sink; b.face = out ? way : -way; b.on = one ? clamp(min(t, g.T - t) / 44, 0, 1) : 1;
  });
}
// a bell to strike, a common one and a great one: half its width at the lip, its height (px)
export const BELL = [[15, 27], [23, 42]];
const ease = (u) => u * u * (3 - 2 * u);
// how far along its way a lift is, 0 to 1 (its clock, or, where it waits for him, how far it has been let go; or where its ferryman has her: src/foes/redo/ferryman.js)
export const along = (g) => { if (g.helm !== undefined) return g.helm; if (g.stops) return clamp(g.go / g.trav, 0, 1); if (g.wait) return ease(clamp(g.go / g.trav, 0, 1)); const t = g.t % g.T; return t < g.hold ? 0 : t < g.hold + g.trav ? ease((t - g.hold) / g.trav) : t < 2 * g.hold + g.trav ? 1 : 1 - ease((t - 2 * g.hold - g.trav) / g.trav); };
// Where in its round a gin that comes and goes stands: ['off' | 'tell' | 'on', ticks into it]
export function turnOf(g) { const t = g.t % g.T; return t < g.off ? ['off', t] : t < g.off + g.tell ? ['tell', t - g.off] : ['on', t - g.off - g.tell]; }
// and a press: ['rest' | 'tell' | 'fall' | 'hold' | 'up', ticks into it], and how far down its foot is, 0 to 1
export function pressOf(g) { let t = g.t % g.T; if (t < g.rest) return ['rest', t, 0]; t -= g.rest; if (t < g.tell) return ['tell', t, 0]; t -= g.tell; if (t < 9) return ['fall', t, ((t + 1) / 9) ** 2]; t -= 9; if (t < g.hold) return ['hold', t, 1]; t -= g.hold; return ['up', t, 1 - ease(t / g.up)]; }

// the decks of a gin this tick: [{ x0, x1, y, dx, dy }]; dx, dy what each has moved since the last
export function place(g, first) {
  const was = g.decks, put = (x, y, w, on = true) => ({ x0: x, x1: x + w * TILE, y, on }); let D = [];
  if (g.k === 'lift') { const u = along(g); D = [put((g.x + g.dx * u) * TILE, (g.y + g.dy * u) * TILE + g.dip + (g.raft ? round(sin(g.t * (g.hull ? 0.035 : 0.05) + g.i) * 1.4) : 0), g.w)]; }
  else if (g.k === 'swing') { const a = (g.arc * PI) / 180 * sin((2 * PI * g.t) / g.T), L = g.len * TILE; g.a = a; D = [put(g.x * TILE + L * sin(a) - (g.w * TILE) / 2, g.y * TILE + L * cos(a) + g.dip, g.w)]; }
  else if (g.k === 'wheel') for (let k = 0; k < g.n; k++) { const a = g.dir * (2 * PI * g.t) / g.T + (2 * PI * k) / g.n - PI / 2; D.push(put(g.x * TILE + g.r * TILE * cos(a) - (g.w * TILE) / 2, g.y * TILE + g.r * TILE * sin(a), g.w)); }
  else if (g.k === 'orrery') D = g.arms.map(([row, reach, T, ph], k) => { const a = (2 * PI * g.t) / T + 2 * PI * ph; g.zs[k] = sin(a); return put(g.x * TILE + reach * cos(a) - (g.w * TILE) / 2, row * TILE, g.w); });   // (src/machines.js)
  else if (g.k === 'scale') D = [put(g.x * TILE, g.y * TILE + g.s, g.w), put(g.x2 * TILE, g.y2 * TILE - g.s, g.w)];
  else if (g.k === 'bed') D = [put(g.x * TILE + g.s, g.y * TILE + g.dip + abs(g.s) ** 2 / (g.len * -32), g.w)];   // (on its chains it rises a hair as it goes out)
  else if (g.k === 'slab') D = g.st.map((q, k) => put((g.x + k) * TILE, g.y * TILE, 1, !q.down));
  else if (g.k === 'bounce') D = [put((g.x - g.w / 2) * TILE, g.y * TILE, g.w)];
  else if (g.k === 'pane') D = [put(g.x * TILE, g.y * TILE, g.w, paneOf(g)[0] !== 'gone')];
  else if (g.k === 'punt') { const l = g.sea ? g.sea.y0 : g.y0, f = floatOf(g, l); D = [put(g.x * TILE, f * TILE + g.dip + (f === l - 0.25 ? round(sin(g.t * 0.04 + g.i) * 1.2) : 0), g.w)]; }
  else if (g.k === 'dbell') { const h = 150, t = g.t % g.T, m = (g.T - 2 * h) / 2, u = t < h ? 0 : t < h + m ? (t - h) / m : t < 2 * h + m ? 1 : 1 - (t - 2 * h - m) / m; g.bx = (g.x0 + (g.x1 - g.x0) * u) * TILE; if (g.ride) D = [put(g.bx - 32, g.y * TILE - 72, 4)]; }
  else if (g.k === 'back') D = [g.at(put)];   // a thing that is a stair while it lies still (src/foes/redo/livingstair.js)
  else if (g.k === 'rope') for (let k = g.x0; k < g.x1; k++) D.push(put(k * TILE, ropeY(g, g.at === undefined ? k * TILE + 8 : clamp((g.x0 + g.at * (g.x1 - g.x0)) * TILE, k * TILE, k * TILE + 16)), 1));
  else if (g.k === 'loose') D = [put(g.x * TILE, g.u + g.dip, g.w)]; else if (g.k === 'stander') { const [x, y] = headOf(g); D = [put(x - g.w * 8, y + g.dip, g.w)]; }
  else if (g.k === 'horses') D = horses(g).map(([x, y]) => put(x, y, g.w));
  else if (g.k === 'man') D = manSteps(g).map(([x, y]) => put(x, y, g.w)); else if (g.k === 'cart') D = [put(...cartDeck(g), g.w)]; else if (g.k === 'roof' && g.heap && g.st === 'down') D = [put(g.x * TILE + 6, (g.fl - g.heap) * TILE, g.w - 0.75)];
  if (g.k === 'bob') { const a = (g.arc * PI) / 180 * sin((2 * PI * g.t) / g.T), L = g.len * TILE; g.a = a; g.bx = g.x * TILE + L * sin(a); g.by = g.y * TILE + L * cos(a); }
  if (g.k === 'flier') flock(g);
  for (let k = 0; k < D.length; k++) { const o = was[k]; D[k].dx = first || !o ? 0 : D[k].x0 - o.x0; D[k].dy = first || !o ? 0 : D[k].y - o.y; D[k].g = g; D[k].k = k; }
  g.decks = D;
}
// a floor of light: ['there' | 'going' | 'gone' | 'coming', ticks into it]
export function paneOf(g) { const t = g.t % g.T, on = round(g.T * g.on); return t < on - 44 ? ['there', t] : t < on ? ['going', t - on + 44] : t < g.T - 14 ? ['gone', t - on] : ['coming', t - g.T + 14]; }

