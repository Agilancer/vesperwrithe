// The great ballistas he can man (`engine` in src/gins.js), and the bad walls their bolts bring down (`breach`).
//   engine   { x, y, dir = 1, aim = 2, lo = 0, hi = 10, load = 100 }   x: the middle of its trestle, y: the row it stands on. He takes the crank with UP, from behind
//            it: UP and DOWN lay it (the step of tools/art/gins/engines.mjs AIMS, five degrees each), STRIKE looses, JUMP, a step back or LEFT / RIGHT lets go, and so does a
//            blow. Loosed, it is wound again while he stays at it (`load` ticks); left half wound it waits for him. The bolt goes straight and through everybody: what flies it nails,
//            what walks it all but kills, a named one feels it, and it stands a while in the wall it comes to
//   breach   { x, y, w = 2, h = 4 }   a stretch of wall that was only ever stopped up, chalked for the engine to find: masonry till a bolt comes to it (save.broken[room + '#' + its place in the list]).
//            The room is baked with the hole open: what fills it is a picture laid over
// Pictures: the lazy `engines` pack (tools/art/packs/engines.mjs).
import { G, clamp, overlap } from './state.js';
import { TILE, T } from './rooms.js';
import { solid } from './world.js';
import { ART, draw, need } from './assets.js';
import { force, rawHeld, label } from './input.js';
import { foes, smite, foeBox, hold } from './enemies.js';
import { fst } from './foes.js';
import { atkPower } from './player.js';
import { spawnFx, debris } from './fx.js';
import { sfx } from './audio.js';
import { teach } from './magic.js';
const { round, abs, max, cos, sin, PI, floor } = Math;
export const AIM = (i) => -10 + i * 5, SEAT = 125, PIVOT = 62, CRANK = 96;   // (degrees; px behind the trestle's middle he stands; how high its pivot is; where the crank is)
const REACH = 100, FAR = 520, SPEED = 5.5, STAY = 150, OAK = ['#2b1814', '#653c22', '#8a5a30'], SHARE = { fly: 1.6, foot: 0.75, named: 0.2, boss: 0.05 };   // (of a foe's whole life)
// the point of the bolt in its groove, and the way it goes
export function muzzleOf(g, i = g.aim) { const a = (-AIM(i) * PI) / 180, c = cos(a), s = sin(a), u = REACH, v = -9; return { x: g.x * TILE + g.dir * (c * u - s * v), y: g.y * TILE - PIVOT + s * u + c * v, vx: g.dir * c, vy: s }; }
export const seatOf = (g) => g.x * TILE - g.dir * SEAT;
const keyOf = (g) => `${G.room.id}#${g.i}`;
export function setBreaches(L) { for (const g of L) if (g.k === 'breach') { g.open = !!(G.save.broken || {})[keyOf(g)]; for (let y = g.y; y < g.y + g.h; y++) for (let x = g.x; x < g.x + g.w; x++) G.room.set(x, y, g.open ? T.AIR : T.SOLID); } }
export function letGo(g) { if (!g || !g.man) return; g.man = 0; force(null); if (G.player) G.player.pose = G.player.sight = null; }
const fresh = (g, a) => { const h = rawHeld(a), was = g.was[a]; g.was[a] = h; return h && !was; };

export function workEngine(g, p, live) {
  flights(g); const seat = seatOf(g), Y = g.y * TILE;
  if (!g.man) {
    if (!live || !p.onGround || p.atk || p.state === 'hurt' || G.rite || G.cine || G.cut || abs(p.x - seat) > 24 || abs(p.y - Y) > 6) return;
    G.prompt = { x: g.x * TILE - g.dir * CRANK, y: Y - 82, text: '↑ MAN IT' }; return void (rawHeld('up') && !g.held ? take(g) : (g.held = rawHeld('up')));
  }
  if (!live || p.state === 'hurt' || p.state === 'flinch' || !p.onGround || G.cine || G.cut || abs(p.y - Y) > 8) return letGo(g);
  const gap = seat - p.x; if (abs(gap) > 2.5 && g.man < 60) { g.man++; force({ [gap > 0 ? 'right' : 'left']: true }); return; }
  if (g.man < 100) { g.man = 100; p.x = seat; force({}); }
  p.face = g.dir; p.vx = 0; g.man++;
  const off = ['jump', 'dash', 'left', 'right'].map((a) => fresh(g, a)).some(Boolean), pull = fresh(g, 'attack') || fresh(g, 'attack2'); if (off && g.man > 106) return letGo(g);
  if (!rawHeld('up')) g.ready = 1; const way = (rawHeld('up') && g.ready ? 1 : 0) - (rawHeld('down') ? 1 : 0);
  let work = 0; if (g.st === 'wind') { work = 1; if (g.w % 13 === 0) sfx('clank'); if (++g.w >= g.load) { g.st = 'set'; sfx('lever'); } }
  if (way) { g.look = 40; if (g.lay++ % 6 === 0) { const to = clamp(g.aim + way, g.lo, g.hi); if (to !== g.aim) { g.aim = to; g.turn += way; sfx('tick'); } } work = g.aim > g.lo && g.aim < g.hi ? 1 : work; } else g.lay = 0;
  if (work && g.st === 'wind' && g.man % 4 === 0) g.turn++;
  hold(p, work ? ((g.man >> 3) & 1 ? 3 : 2) : 2);
  if (pull && g.man > 106) { if (g.st === 'set') loose(g); else sfx('clank'); }
  lookOut(g, p); if (!G.msg) { teach('engine', `UP AND DOWN LAY THE ENGINE. ${label('attack')} LOOSES IT. STAY AT THE CRANK AND IT IS WOUND AGAIN.`); if (G.msg) G.msg.low = 1; }   // (under the floor: over his head is the bow)
}
// the view: down the line he lays it on; and after the bolt, as long as nobody is at his elbow, to where it strikes
function lookOut(g, p) {
  const b = g.fly[g.fly.length - 1], safe = !G.enemies.some((e) => !e.dead && e.awake !== false && !e.untargetable && abs(e.x - p.x) < 150 && abs(e.y - p.y) < 90);
  if (b && safe && !(b.stuck > 34)) { p.sight = [b.x - p.x - g.dir * 40, clamp(b.y - p.y + G.wh * 0.16, -G.wh, 0)]; return; }
  if (g.look > 0) { g.look--; if (safe) { const e = endOf(g); p.sight = [e.x - p.x - g.dir * 40, clamp(e.y - p.y + G.wh * 0.16, -G.wh, 0)]; return; } }   // (laying it: to the end of the line, a moment longer than he turns it)
  p.sight = [g.dir * (G.ww / 2 - 74), -max(0, AIM(g.aim)) * G.wh * 0.0052];
}
// where the line ends: the first wall, or as far as it is drawn
function endOf(g) { const m = muzzleOf(g); let d = 0; while (d < FAR && !solid(m.x + m.vx * d, m.y + m.vy * d)) d += 8; return { x: m.x + m.vx * d, y: m.y + m.vy * d }; }
function take(g) { Object.assign(g, { man: 1, ready: 0, lay: 0, was: { attack: true, attack2: true, jump: true, dash: true, left: true, right: true } }); sfx('clank'); }
function loose(g) {
  const m = muzzleOf(g); g.st = 'wind'; g.w = 0; g.kick = g.t; g.fly.push({ x: m.x, y: m.y, vx: m.vx * SPEED, vy: m.vy * SPEED, i: g.aim, t: 0, hits: new Set() });
  sfx('slam'); sfx('swing'); G.shake = max(G.shake, 4); G.freeze = max(G.freeze || 0, 2); for (let k = 0; k < 3; k++) spawnFx('dust', g.x * TILE + (k - 1) * 34, g.y * TILE);
}
function flights(g) {
  for (const b of g.fly) {
    b.t++; if (b.stuck) { if (++b.stuck > STAY) b.dead = 1; continue; }
    for (let n = 0; n < 3 && !b.stuck; n++) {
      b.x += b.vx; b.y += b.vy; if (b.x < -80 || b.x > G.rw + 80 || b.y < -120 || b.t > 200) { b.dead = 1; break; }
      const box = [b.x - 13, b.y - 8, 26, 16];
      for (const e of foes()) { if (b.hits.has(e) || !overlap(box, foeBox(e))) continue; b.hits.add(e); strikeWith(e, b); }
      if (solid(b.x, b.y)) { b.stuck = 1; wall(b); }
    }
  }
  if (g.fly.length) g.fly = g.fly.filter((b) => !b.dead);
}
function strikeWith(e, b) {
  const whole = e.hpMax || e.hp, st = e.fam ? fst(e) : {}, share = e.boss ? SHARE.boss : st.named ? SHARE.named : st.fly ? SHARE.fly : SHARE.foot; e.awake = true;
  if (smite(e, max(round(whole * share), round(atkPower() * 2)), b.x - Math.sign(b.vx) * 30, b.y, { kind: 'gin', cls: 'heavy', heavy: true, soft: true }) !== false) { G.freeze = max(G.freeze || 0, 3); G.shake = max(G.shake, 4); sfx('gore'); }
}
function wall(b) {
  const tx = floor(b.x / TILE), ty = floor(b.y / TILE); sfx('thud'); G.shake = max(G.shake, 3); spawnFx('spark', b.x, b.y); debris(b.x, b.y, 5, ['#4c4f76', '#6a7095', '#24223f']);
  for (const q of G.gins || []) if (q.k === 'breach' && !q.open && tx >= q.x - 1 && tx <= q.x + q.w && ty >= q.y - 1 && ty <= q.y + q.h) {
    (G.save.broken ||= {})[keyOf(q)] = true; setBreaches([q]); q.fell = q.t; b.dead = 1; G.shake = max(G.shake, 9); G.freeze = max(G.freeze || 0, 5); sfx('slam'); sfx('grind');
    for (let y = 0; y < q.h; y++) { debris((q.x + q.w / 2) * TILE, (q.y + y + 0.5) * TILE, 7, y & 1 ? OAK : ['#24223f', '#4c4f76', '#6a7095', '#b9c4d6']); spawnFx('dust', (q.x + (y & 1)) * TILE + 4, (q.y + y + 1) * TILE, { front: true }); }
  }
}

// ---------------------------------------------------------------- drawing
const pic = (n) => ART.atlases.engines?.frames[n], bar = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
export function drawEngine(c, g, cx, cy) {
  const x = round(g.x * TILE) - cx, y = g.y * TILE - cy, L = g.dir < 0; if (!pic('stand')) return need('engines');
  const up = g.st === 'set' ? 'set' : g.w < g.load * 0.45 ? 'shot' : 'half', jolt = g.kick && g.t - g.kick < 8 ? [3, 3, 2, 2, 1, 1, -1, 0][g.t - g.kick] : 0;
  draw(c, 'engines', 'stand', x, y, L); draw(c, 'engines', `stock_${g.aim}_${up}`, x - g.dir * jolt, y - PIVOT, L); draw(c, 'engines', 'crank_' + (((g.turn % 4) + 4) % 4), x - g.dir * CRANK, y, L);
}
export function drawBreach(c, g, cx, cy) { const n = g.open ? 'fallen' : 'stopped'; if (pic(n)) draw(c, 'engines', n, g.x * TILE - cx, g.y * TILE - cy); else if (!pic('stand')) need('engines'); }
// before him: the bolts in the air, and the line the next will take, a dash at a time to the first wall or to the end of its sight
export function drawBolts(c, g, cx, cy) {
  for (const b of g.fly) { const bx = b.stuck ? b.x + b.vx * 2 : b.x, by = b.stuck ? b.y + b.vy * 2 : b.y; if (b.stuck > STAY - 24 && b.stuck & 2) continue; const k = 100 / SPEED, wob = b.stuck && b.stuck < 14 ? ((b.stuck >> 1) & 1 ? 1 : -1) : 0; draw(c, 'engines', 'bolt_' + b.i, round(bx - b.vx * k) - cx, round(by - b.vy * k) - cy + wob, g.dir < 0); }
  if (g.man < 100 || g.st !== 'set') return; const m = muzzleOf(g), far = FAR;
  for (let d = 30; d < far; d += 14) { const x = m.x + m.vx * d, y = m.y + m.vy * d; if (solid(x, y) || x < 0 || x > G.rw) { bar(c, '#140d1f', round(x) - cx - 5, round(y) - cy - 2, 11, 5); bar(c, '#140d1f', round(x) - cx - 2, round(y) - cy - 5, 5, 11); bar(c, '#f7d868', round(x) - cx - 4, round(y) - cy - 1, 9, 3); bar(c, '#f7d868', round(x) - cx - 1, round(y) - cy - 4, 3, 9); break; } bar(c, '#140d1f', round(x) - cx - 2, round(y) - cy - 2, 5, 5); bar(c, d < 260 ? '#f7d868' : '#b58d3e', round(x) - cx - 1, round(y) - cy - 1, 3, 3); }
}
