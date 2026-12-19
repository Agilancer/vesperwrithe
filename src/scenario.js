// Scenarios: what a room springs on him. A room may carry one (r.scen); it starts the first time he comes into the room
// and, after that, one visit in fifteen. While it runs every way out is shut (the doors and hatches glow red), a notice
// at the top of the screen says what is happening and what he has to do, and when he has done it the red fades and the
// ways open again.
//   ambush   waves of foes come out of the room's own places (def.waves: [[{ kind, x, y, elite? }]]); kill them all
//   vigil    foes keep coming for def.time ticks (def.pool: kinds, def.points: [[x, y]]); stay alive until the bell
//   snuff    a ward burns on the room's candles: put every one of them out while its keepers come (pool, points)
// A generated room with no scenario of its own may be given a seeded ambush (autoScen): about one room in seven.
import { G, irnd, storeSave } from './state.js';
import { TILE, T } from './rooms.js';
import { roomLv, rng, hashStr, AREA, CW } from './castle.js';
import { floorAt, solid } from './world.js';
import { spawnAt } from './enemies.js';
import { KINDS, kindsFor } from './foes.js';
import { spawnFx } from './fx.js';
import { sfx } from './audio.js';

export const SCEN_ODDS = 1 / 15;
const TITLES = { ambush: 'AMBUSH', vigil: 'THE VIGIL', snuff: 'THE WARD' };
const TEXTS = { ambush: 'THE DOORS ARE SEALED. SLAY ALL WHO COME.', vigil: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE BELL.', snuff: 'A WARD HOLDS THE DOORS. PUT OUT EVERY CANDLE.' };

// a seeded ambush for a generated room that has none: two waves of the area's own walkers and fliers, at places along its floor
function autoScen(r) {
  if (r.scen !== undefined) return r.scen;
  r.scen = null;
  if (!r.gen || r.kind !== 'room' || r.cw < 2 || r.ch !== 1 || r.kit || !AREA[r.area] || !AREA[r.area].k) return null;
  const R = rng(hashStr(r.id + ':scen')); if (R() > 0.15) return null;
  const pool = kindsFor(r.area).filter((k) => ['edge', 'air'].includes(KINDS[k].spawn || 'edge') && !(KINDS[k].rare > 0.3) && !KINDS[k].armour);
  if (pool.length < 2) return null;
  const pts = []; for (let t = 0; t < 40 && pts.length < 7; t++) { const x = (4 + Math.floor(R() * (r.w - 8))) * TILE + 8, y = (r.h - 2) * TILE; if (r.at(Math.floor(x / TILE), r.h - 2) === T.SOLID && r.at(Math.floor(x / TILE), r.h - 3) === T.AIR && !pts.some((p) => Math.abs(p[0] - x) < 60)) pts.push([x, y]); }
  if (pts.length < 4) return null;
  const pk = () => pool[Math.floor(R() * pool.length)], a = pk(), b = pk();
  return (r.scen = { type: 'ambush', waves: [pts.slice(0, 3).map(([x, y]) => ({ kind: a, x, y })), pts.slice(3).map(([x, y], i) => ({ kind: i % 2 ? a : b, x, y }))] });
}

// called when he has come into a room (src/main.js): is something sprung on him this time
export function armScenario() {
  dropScenario();
  const r = G.room, def = autoScen(r); if (!def || G.boss) return;
  const s = G.save; s.scen = s.scen || {};
  if (s.scen[r.id] && Math.random() >= SCEN_ODDS && !G.forceScen) return;
  // the room's own dwellers stand aside while it runs: they come back as any slain foe does
  for (const sl of G.slots || []) { if (sl.e) { sl.e.dead = true; sl.e = null; } sl.armed = false; sl.wait = 0; }
  G.enemies = G.enemies.filter((e) => !e.dead);
  G.scen = { def, phase: 'wait', t: 0, wave: -1, foes: [], glow: 0, n: 0, first: !s.scen[r.id] };
}
const hatches = (r) => (r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => { const x0 = l.i * CW + l.hx; return l.dir === 'N' ? { x0, x1: x0 + 5, y0: 0, y1: 1, n: true } : { x0, x1: x0 + 5, y0: r.h - 2, y1: r.h - 1 }; });
function setLock(on) {
  const S = G.scen, r = S.room || G.room; G.lock = on;
  if (on) { S.kept = []; S.room = r; for (const h of hatches(r)) for (let y = h.y0; y <= h.y1; y++) for (let x = h.x0; x <= h.x1; x++) { S.kept.push([x, y, r.g[y * r.w + x]]); r.set(x, y, T.SOLID); } }
  else if (S.kept) { for (const [x, y, t] of S.kept) r.set(x, y, t); S.kept = null; }
}
function bring(S, o, lv) {
  const K = KINDS[o.kind], air = K && (K.fly || K.spawn === 'air' || K.spawn === 'wave');
  let y = o.y; if (!air) { const f = floorAt(o.x, o.y - 40, o.y + 40, false); if (f !== null) y = f; } else if (solid(o.x, y)) y -= 32;
  const e = spawnAt(o.kind, o.x, y, lv + (o.elite ? 2 : 0), { scen: true, awake: true, ...(o.opt || {}) }, null, !K && !!o.rise);
  if (!e) return;
  if (o.elite) { e.hp = e.hpMax = Math.round((e.hp || 10) * 2.2); e.elite = true; }
  spawnFx('burst_big', o.x, y - (K ? K.h / 2 : 26)); spawnFx('dust', o.x, y, { front: false }); S.foes.push(e);
}
const alive = (S) => (S.foes = S.foes.filter((e) => !e.dead && G.enemies.includes(e))).length;
const candles = () => G.ents.filter((e) => e.type === 'candle');

export function updateScenario() {
  const S = G.scen; if (!S) return; const p = G.player, d = S.def, lv = roomLv(G.room); S.t++;
  if (S.phase === 'wait') {   // he is let a few steps into the room first
    if (S.x0 === undefined) { S.x0 = p.x; S.y0 = p.y; }
    if (G.cut || p.dead || S.t < 34 || !p.onGround || (Math.abs(p.x - S.x0) < 176 && Math.abs(p.y - S.y0) < 150)) return;
    if (d.zone && (p.x < d.zone[0] * 16 || p.x > (d.zone[2] + 1) * 16 || p.y < d.zone[1] * 16 || p.y > (d.zone[3] + 1) * 16)) return;   // sprung only inside its zone (tiles x0, y0, x1, y1): a room with a part he cannot fight from   // ten tiles into the room, never with his back on the door
    S.phase = 'run'; S.t = 0; setLock(true); sfx('door'); G.shake = Math.max(G.shake, 5);
    G.banner = { text: d.title || TITLES[d.type], sub: d.text || TEXTS[d.type], t: 0 };
    if (d.type === 'snuff') S.n = candles().filter((c) => !c.broken).length;
    return;
  }
  if (S.phase === 'run') {
    S.glow = Math.min(1, S.glow + 0.05);
    if (p.dead) return;
    if (d.type === 'ambush') {
      const left = alive(S), q = S.queue;
      if (q && q.length) { if (S.t % 22 === 0) bring(S, q.shift(), lv); }
      else if (!left && S.t > 50) { if (++S.wave >= d.waves.length) return finish(S); S.queue = d.waves[S.wave].slice(); S.t = 1; if (S.wave) sfx('rise'); }
      G.note = { text: (d.note || 'SLAY THEM ALL') + '   WAVE ' + Math.min(d.waves.length, Math.max(1, S.wave + 1)) + ' OF ' + d.waves.length };
    } else {
      const max = d.max || 4, every = d.every || 90;
      if (S.t % every === 30 && alive(S) < max) { const pt = d.points[irnd(0, d.points.length - 1)]; if (Math.abs(pt[0] - p.x) > 70) bring(S, { kind: d.pool[irnd(0, d.pool.length - 1)], x: pt[0], y: pt[1] }, lv); }
      if (d.type === 'vigil') { const left = Math.max(0, Math.ceil((d.time - S.t) / 60)); G.note = { text: (d.note || 'STAY ALIVE') + '   ' + left }; if (S.t % 300 === 0) sfx('bell'); if (S.t >= d.time) { sfx('bell'); for (const e of S.foes) if (!e.dead) { e.dead = true; spawnFx('burst_big', e.x, e.y - 24); } return finish(S); } }
      else { const lit = candles().filter((c) => !c.broken).length; G.note = { text: (d.note || 'PUT OUT THE CANDLES') + '   ' + (S.n - lit) + ' OF ' + S.n }; if (!lit) { for (const e of S.foes) if (!e.dead) { e.dead = true; spawnFx('burst_big', e.x, e.y - 24); } return finish(S); } }
    }
    return;
  }
  // done: the red fades from the doors
  S.glow = Math.max(0, S.glow - 0.025); if (S.glow <= 0 && S.t > 120) { G.scen = null; G.note = null; }
}
function finish(S) {
  const p = G.player; S.phase = 'done'; S.t = 0; setLock(false); G.note = null; G.save.scen[G.roomId] = 1;
  G.banner = { text: 'THE WAY IS OPEN', t: 0, gold: true }; sfx('level');
  for (let i = 0; i < (S.first ? 8 : 4); i++) G.drops.push({ type: 'coin', x: p.x + irnd(-30, 30), y: p.y - 60, vx: irnd(-12, 12) / 10, vy: -irnd(20, 36) / 10, t: 0, rest: false, v: irnd(4, 9) + roomLv(G.room) * 2 });
  if (S.first) G.drops.push({ type: 'vial', x: p.x, y: p.y - 70, vx: 0, vy: -3, t: 0, rest: false });
  if (S.def.onDone) S.def.onDone(S);   // a scenario sprung by a bell pays its own reward (src/bells.js)
  storeSave();
}
// a death or a way out by other means: the room lets go
// spring a scenario now, whatever the room carries (a bell he has rung: src/bells.js); it starts as soon as he is on his feet
export function startScenario(def) {
  if (G.boss || (G.scen && G.scen.phase === 'run')) return false;
  G.save.scen = G.save.scen || {};
  dropScenario();
  for (const sl of G.slots || []) { if (sl.e) { sl.e.dead = true; sl.e = null; } sl.armed = false; sl.wait = 0; }
  G.enemies = G.enemies.filter((e) => !e.dead);
  G.scen = { def, phase: 'wait', t: 34, wave: -1, foes: [], glow: 0, n: 0, first: true, x0: -1e6, y0: -1e6 };
  return true;
}
export function dropScenario() { if (G.scen && G.lock) setLock(false); G.scen = null; G.lock = false; G.note = null; }

// the red on every way out: a ward of light in each doorway and across each hatch (the leaves themselves are reddened in src/doors.js)
const RED = ['#5a0f1c', '#981020', '#d8283a', '#ff7a6a'];
export function drawScenario(ctx, cx, cy) {
  const S = G.scen; if (!S || S.glow <= 0) return; const r = G.room, lvl = Math.ceil(S.glow * 4), fl = (G.tick >> 3) & 1;
  const bar = (x, y, w, h, vert) => {
    x = Math.round(x - cx); y = Math.round(y - cy); if (x > G.ww || x + w < 0 || y > G.wh || y + h < 0) return;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = vert ? Math.abs(i - (w - 1) / 2) / (w / 2) : Math.abs(j - (h - 1) / 2) / (h / 2), k = d < 0.25 ? 3 : d < 0.5 ? 2 : d < 0.8 ? 1 : 0, on = k >= 4 - lvl && (k > 1 || ((i + j + fl) & 1) === 0);
      if (on) { ctx.fillStyle = RED[Math.min(3, k + (k === 3 && fl ? 0 : 0))]; ctx.fillRect(x + i, y + j, 1, 1); } }
  };
  for (const d of r.doors) { const west = d.x + d.w / 2 < G.rw / 2; bar(west ? d.x + d.w - 3 : d.x - 4, d.y, 7, d.h, true); }
  for (const h of hatches(r)) bar(h.x0 * TILE, h.n ? 26 : h.y0 * TILE + 2, 6 * TILE, 7, false);
}
