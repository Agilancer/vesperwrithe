// Scenarios: what a room springs on him. A room may carry one (r.scen); it starts the first time he comes into the room
// and, after that, one visit in fifteen. While it runs every way out is shut (the doors and hatches glow red), a notice
// at the head of the screen says what is happening, what he has to do and how much of it is left (src/ui.js noteArt),
// everything he still has to deal with is marked (src/marks.js: a chevron over it on screen, an arrow at the edge of the
// view when it is not), and when he has done it the red fades and the ways open again. Every kind keeps an easier last
// part, takes only the area's own foes, brings nothing out within reach of where he came in, and pays: the newer kinds
// the first time a thing of the room's depth (into his keeping, on its card through found()), coin after.
//   ambush   waves of foes come out of the room's own places (def.waves: [[{ kind, x, y, elite? }]]); kill them all
//   vigil    foes keep coming for def.time ticks (def.pool: kinds, def.points: [[x, y]]); stay alive until the bell
//   snuff    a ward burns on the room's candles: put every one of them out while its keepers come (pool, points)
//   hunt     one marked man among a crowd (def.mark: { kind, x, y }, def.guard: [...], pool, points, max, every): the
//            crowd keeps coming while he stands; under half his life he calls no more; when he falls the rest break
//   kindle   the room's cold braziers (its 'brazier' ents with kindle: true) are lit by standing at one and holding UP
//            (KINDLE ticks; a blow knocks the tinder out of his hands); the dark comes out beside every cold one (pool),
//            slower for each that burns; when the last is lit the rest flee the light
//   toll     ring every bell (def.bells: [{ x, y, ref, top? }], struck with the blade or a shot) before def.time runs
//            out; each knell stops dead whatever stands near it, and every bell rung slows what comes (pool, points).
//            The hour struck first, the late (def.late) come all at once and must be put down, for coin only
//   ward     keep one thing (def.keep: { x, y, ref, hp, light? }) through def.waves: every foe of them is a raider that
//            makes for it and hacks at it (src/foes.js raid) unless he stands in its way; the last wave is the
//            smallest. If it falls the doors open with nothing, and it waits for another visit
//   nests    break the nests (def.nests: [[x, y]], pictures def.ref whole and def.broke broken, def.hp blows) the
//            foes keep coming out of (def.pool, def.brood at a time from each, def.every ticks apart, never at his
//            elbow); the last breeds at half the rate; then whatever they bred dies with them and def.last comes alone
//   sigils   the marked one (def.mark) cannot be hurt while his stones stand (def.stones: [[x, y]], def.ref, def.hp);
//            a line of light runs from each stone to him. Break them, then cut him down; his helpers stop with the ward
//   flight   reach the far place (def.goals: [{ x, y, w }], the one farthest from where he came in) before def.time
//            runs out, harried from ahead (pool, points), never in the last stretch; late, def.late must be put down
// Any kind may name its own title, text and note (the notice), won (the banner at the end) and lost (ward).
// Where the newer kinds stand: hunt the Mess Hall of the Barracks (barracks_7), kindle the Pyre House of the Bone Yards
// (boneyards_c), toll the Campanile of the Cloister (cloister_e), ward the Fish Quay of the Drowned Wharf (wharf_2),
// nests the Rat Run of the Undercroft (undercroft_n), sigils the Celestial Stacks (stacks_23), flight the Rope Walks
// of the Rookeries (rookeries_5).
// A generated room with no scenario of its own may be given a seeded ambush (autoScen): about one room in seven.
import { G, irnd, rnd, overlap, storeSave } from './state.js';
import { TILE, T } from './rooms.js';
import { roomLv, rng, hashStr, AREA, CW } from './castle.js';
import { floorAt, solid } from './world.js';
import { spawnAt, zst } from './enemies.js';
import { KINDS, kindsFor, box as foeBox } from './foes.js';
import { spawnFx, debris, motes } from './fx.js';
import { sfx } from './audio.js';
import { attackBox } from './player.js';
import { held } from './input.js';
import { kitPic, kitMeta } from './areakit.js';
import { pickTiered, tierAt, grant, found } from './magic.js';

export const SCEN_ODDS = 1 / 15;
const TITLES = { ambush: 'AMBUSH', vigil: 'THE VIGIL', snuff: 'THE WARD', hunt: 'THE HUNT', kindle: 'THE COLD', toll: 'THE BELLS', ward: 'THE KEEPING', nests: 'THE NESTS', sigils: 'THE WARDED ONE', flight: 'THE RUN' };
const TEXTS = { ambush: 'THE DOORS ARE SEALED. SLAY ALL WHO COME.', vigil: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE BELL.', snuff: 'A WARD HOLDS THE DOORS. PUT OUT EVERY CANDLE.', hunt: 'THE DOORS ARE SEALED. CUT DOWN THE MARKED ONE.', kindle: 'THE DOORS ARE SEALED. KINDLE EVERY BRAZIER.', toll: 'THE DOORS ARE SEALED. RING EVERY BELL BEFORE THE HOUR.', ward: 'THE DOORS ARE SEALED. KEEP IT WHOLE.', nests: 'THE DOORS ARE SEALED. BREAK EVERY NEST.', sigils: 'HIS STONES WARD HIM. BREAK THEM, THEN CUT HIM DOWN.', flight: 'THE DOORS ARE SEALED. REACH THE FAR DOOR BEFORE THE BELL.' };
const NEW = { hunt: 1, kindle: 1, toll: 1, ward: 1, nests: 1, sigils: 1, flight: 1 };
export const KINDLE = 40;   // ticks of UP at a cold brazier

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
  dropScenario(); G.sobj = null;
  const r = G.room, def = autoScen(r); if (!def) return;
  const s = G.save; s.scen = s.scen || {};
  const live = !G.boss && (!s.scen[r.id] || Math.random() < SCEN_ODDS || !!G.forceScen);
  setObjs(def, live, !!s.scen[r.id]);   // what it stands in the room: fresh if it is to run, as he left it if not
  if (!live) return;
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
  if (!e) return null;
  if (o.elite) { e.hp = e.hpMax = Math.round((e.hp || 10) * 2.2); e.elite = true; }
  spawnFx('burst_big', o.x, y - (K ? K.h / 2 : 26)); spawnFx('dust', o.x, y, { front: false }); S.foes.push(e);
  return e;
}
const gone = (e) => !e || e.dead || e.dying || e.state === 'death' || !G.enemies.includes(e);
const alive = (S) => (S.foes = S.foes.filter((e) => !gone(e))).length;
const candles = () => G.ents.filter((e) => e.type === 'candle');
const fires = () => G.ents.filter((e) => e.type === 'brazier' && e.kindle);
const objs = (k) => (G.sobj || []).filter((o) => o.k === k);
const pick = (a) => a[irnd(0, a.length - 1)];
// the foes of the scenario put out at its end: they break and run (all: every foe that came into the room by any call)
function cull(S, all = false) { for (const e of all ? G.enemies : S.foes) if (!e.dead && !e.dying && !e.boss && !e.slot && !e.placed && (all || !gone(e))) { e.dead = true; spawnFx('burst_big', e.x, e.y - 24); } }
// may something come out at (x, y) now: not at his elbow, nor at the place he came in by
function clear(S, x, y, near = 110) { const p = G.player; if (Math.abs(x - p.x) < near && Math.abs(y - p.y) < 100) return false; return !(S.x0 !== undefined && Math.abs(x - S.x0) < 150 && Math.abs(y - S.y0) < 100); }
// one more from the pool at one of the points, when it is time and there are not too many
function trickle(S, d, lv, pts, o = {}) {
  if (S.t < (S.next || 0) || alive(S) >= (o.max ?? d.max ?? 3)) return null;
  const ok = (pts || []).filter(([x, y]) => clear(S, x, y)); if (!ok.length) return null;
  const [x, y] = pick(ok); S.next = S.t + (o.every ?? d.every ?? 90);
  return bring(S, { kind: pick(d.pool), x, y, opt: o.opt }, lv);
}
// the vigil's and the ward's keepers, as they always came
function keepers(S, d, lv) {
  const p = G.player, max = d.max || 4, every = d.every || 90;
  if (S.t % every === 30 && alive(S) < max) { const pt = d.points[irnd(0, d.points.length - 1)]; if (Math.abs(pt[0] - p.x) > 70) bring(S, { kind: d.pool[irnd(0, d.pool.length - 1)], x: pt[0], y: pt[1] }, lv); }
}

// ---- what a scenario stands in the room: bells, a thing to keep, nests, ward stones, the place to reach
// o: { k, x, y (its foot, or with top: the point it hangs from), ref (a library piece of the room's area), ... }
function setObjs(d, live, done) {
  const theme = G.room.theme, L = [];
  const put = (o) => { L.push(o); if (o.ref) kitPic(o.ref, theme); if (o.broke) kitPic(o.broke, theme); return o; };   // the pictures start to load now
  if (d.type === 'kindle') for (const f of fires()) { f.cold = live; f.heat = 0; }
  if (d.type === 'toll') for (const b of d.bells || []) put({ k: 'bell', x: b.x, y: b.y, top: !!b.top, ref: b.ref || d.ref, rung: false, t: 999 });
  if (d.type === 'ward' && d.keep) { const k = put({ k: 'keep', ...d.keep, max: d.keep.hp || 12, t: 0 }); if (k.light) G.lights.push({ x: k.x, cy: k.y - k.light, big: true, ent: k }); }
  if (d.type === 'nests') for (const [x, y] of d.nests || []) put({ k: 'nest', x, y, ref: d.ref, broke: d.broke, hp: d.hp || 4, max: d.hp || 4, broken: !live && done, t: 0, kids: [] });
  if (d.type === 'sigils' && live) for (const [x, y] of d.stones || []) put({ k: 'stone', x, y, ref: d.ref, hp: d.hp || 3, max: d.hp || 3, t: irnd(0, 60) });
  G.sobj = L;
}
// a thing's body in the room, [x, y, w, h], from its picture's size and anchor
function objBox(o) {
  const m = o.ref && kitMeta(o.ref, G.room.theme), w = m ? m.w : o.w || 24, h = m ? m.h : o.h || 32, a = (m && m.anchor) || [w >> 1, h];
  return [o.x - a[0], o.top ? o.y : o.y - a[1], w, h];
}
// a blow of his on a thing of the scenario's: the blade's box this tick (once a swing; a heavy one counts twice) or a shot
// in flight (once a shot)
function struck(o) {
  const p = G.player, ab = attackBox(p), bx = objBox(o);
  if (ab && p.atk && !p.atk.hits.has(o) && overlap(ab, bx)) { p.atk.hits.add(o); return p.atk.cls === 'heavy' ? 2 : 1; }
  for (const s of G.shots || []) {
    if (s.dead || !s.hits || s.hits.has(o)) continue; const r = s.r || 5, l = s.long || 0;
    if (overlap([s.x - r - l, s.y - r, r * 2 + l * 2, r * 2], bx)) { s.hits.add(o); if (s.once) s.dead = true; return 1; }
  }
  return 0;
}

// ---- the kinds. start(S, d, lv) when it springs; tick(S, d, lv) every tick it runs (it sets G.note); marks(S): what is
// left to deal with, for src/marks.js
const foeMark = (e, main = false) => { const top = e.fam ? foeBox(e)[1] : e.y - zst(e).h; return { x: e.x, y: (top + e.y) / 2, top, k: 'kill', main }; };
const foeMarks = (S) => S.foes.filter((e) => !gone(e) && !e.marked).map((e) => foeMark(e));
const objMark = (o) => { const b = objBox(o); return { x: b[0] + b[2] / 2, y: b[1] + b[3] / 2, top: b[1], k: 'do' }; };
const secs = (d, S) => Math.max(0, Math.ceil((d.time - S.t) / 60));
const KIND = {
  ambush: {
    tick(S, d, lv) {
      const left = alive(S), q = S.queue;
      if (q && q.length) { if (S.t % 22 === 0) bring(S, q.shift(), lv); }
      else if (!left && S.t > 50) { if (++S.wave >= d.waves.length) return finish(S); S.queue = d.waves[S.wave].slice(); S.t = 1; if (S.wave) sfx('rise'); }
      G.note = { text: (d.note || 'SLAY THEM ALL') + '   WAVE ' + Math.min(d.waves.length, Math.max(1, S.wave + 1)) + ' OF ' + d.waves.length, kill: alive(S) + (S.queue ? S.queue.length : 0) };
    },
  },
  vigil: {
    tick(S, d, lv) {
      keepers(S, d, lv); G.note = { text: (d.note || 'STAY ALIVE') + '   ' + secs(d, S) }; if (S.t % 300 === 0) sfx('toll');
      if (S.t >= d.time) { sfx('toll'); cull(S); finish(S); }
    },
  },
  snuff: {
    start(S) { S.n = candles().filter((c) => !c.broken).length; },
    tick(S, d, lv) {
      keepers(S, d, lv); const lit = candles().filter((c) => !c.broken).length;
      G.note = { text: (d.note || 'PUT OUT THE CANDLES') + '   ' + (S.n - lit) + ' OF ' + S.n, do: lit };
      if (!lit) { cull(S); finish(S); }
    },
    marks: (S) => [...candles().filter((c) => !c.broken).map((c) => ({ x: c.x, y: c.y - 22, top: c.y - 34, k: 'do' })), ...foeMarks(S)],
  },
  hunt: {
    start(S, d, lv) { const m = mark(S, d, lv); if (m) for (const o of d.guard || []) bring(S, guardAt(o, m), lv); S.next = S.t + (d.every || 120); },
    tick(S, d, lv) {
      const m = S.mark; if (gone(m)) { sfx('toll'); cull(S, true); return finish(S); }   // the colours fall: every man of them breaks and runs
      if (m.hp > m.hpMax * 0.5) trickle(S, d, lv, d.points, { max: (d.max || 3) + 1 });   // under half his life he calls no more
      G.note = { text: d.note || 'CUT DOWN THE MARKED ONE', kill: 1, bar: [m.hp, m.hpMax], barK: 'kill' };
    },
    marks: (S) => (gone(S.mark) ? [] : [foeMark(S.mark, true)]),
  },
  kindle: {
    start(S) { S.n = fires().length; S.hp = G.save.hp; S.next = S.t + 50; },
    tick(S, d, lv) {
      const p = G.player, s = G.save, cold = fires().filter((f) => f.cold);
      if (s.hp < S.hp) for (const f of cold) f.heat = 0;   // a blow knocks the tinder out of his hands
      S.hp = s.hp;
      const at = p.onGround && !p.atk && !p.dead ? cold.find((f) => Math.abs(f.x - p.x) < 22 && Math.abs(f.y - p.y) < 10) : null;
      for (const f of cold) if (f !== at || !held.up) f.heat = Math.max(0, (f.heat || 0) - 1.5);
      if (at) {
        G.prompt = { x: at.x, y: at.y - 42, text: '↑ KINDLE' };
        if (held.up) { at.heat = (at.heat || 0) + 1; if (at.heat % 6 === 1) { spawnFx('spark', at.x + irnd(-5, 5), at.y - 24); sfx('tick'); } if (at.heat >= KINDLE) light(at); }
      }
      const left = fires().filter((f) => f.cold);
      if (!left.length) { cull(S); return finish(S); }   // the last is lit: what came out of the dark goes back into it
      // the dark comes out beside every cold one, slower for each that burns; the last one cold, one at a time
      const pts = []; for (const f of left) for (const dx of [-48, 48]) if (floorAt(f.x + dx, f.y - 30, f.y + 30, false) !== null) pts.push([f.x + dx, f.y]);
      trickle(S, d, lv, pts, { every: Math.round((d.every || 100) * (1 + (S.n - left.length) * 0.45)), max: left.length === 1 ? 1 : d.max || 3 });
      G.note = { text: d.note || 'KINDLE THE BRAZIERS', do: left.length };
    },
    marks: (S) => [...fires().filter((f) => f.cold).map((f) => ({ x: f.x, y: f.y - 18, top: f.y - 32, k: 'do' })), ...foeMarks(S)],
  },
  toll: {
    start(S) { S.next = S.t + 60; },
    tick(S, d, lv) {
      const bells = objs('bell');
      for (const b of bells) if (!b.rung && struck(b)) ring(S, b);
      if (S.late) { G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: alive(S) }; if (!alive(S) && S.t > S.lateT + 40) finish(S, false); return; }
      const left = bells.filter((b) => !b.rung);
      if (!left.length) { cull(S); return finish(S); }   // the last knell lays the rest
      if (S.t >= d.time) {   // the hour is struck first: what the bells kept out comes in all at once
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE HOUR IS STRUCK', t: 0 };
        for (const o of d.late || []) bring(S, o, lv); return;
      }
      trickle(S, d, lv, d.points, { every: Math.round((d.every || 100) * (1 + (bells.length - left.length) * 0.4)) });
      if (d.time - S.t <= 600 && S.t % 60 === 0) sfx('tick');
      G.note = { text: (d.note || 'RING THE BELLS') + '   ' + secs(d, S), do: left.length };
    },
    marks: (S) => (S.late ? foeMarks(S) : [...objs('bell').filter((b) => !b.rung).map(objMark), ...foeMarks(S)]),
  },
  ward: {
    start(S, d) { S.keep = objs('keep')[0] || null; if (S.keep) S.goal = { x: S.keep.x, y: S.keep.y, w: S.keep.reach || 28, hit: (e) => hurtKeep(S, e), dead: false }; },
    tick(S, d, lv) {
      const k = S.keep; if (!k) return finish(S);
      if (k.hp <= 0) { k.out = true; return lose(S, d.lost || 'IT IS LOST'); }
      const left = alive(S), q = S.queue;
      if (q && q.length) { if (S.t % 26 === 0) { const o = q.shift(), x = clear(S, o.x, o.y) ? o.x : G.rw - o.x; if (clear(S, x, o.y)) bring(S, { ...o, x, opt: { ...(o.opt || {}), goal: S.goal } }, lv); else q.push(o); } }   // never out of the door he came by: the other end, or a moment later
      else if (!left && S.t > 60) { if (++S.wave >= d.waves.length) return finish(S); S.queue = d.waves[S.wave].slice(); S.t = 1; if (S.wave) sfx('rise'); }
      G.note = { text: (d.note || 'KEEP IT WHOLE') + '   WAVE ' + Math.min(d.waves.length, Math.max(1, S.wave + 1)) + ' OF ' + d.waves.length, kill: alive(S) + (S.queue ? S.queue.length : 0), bar: [k.hp, k.max] };
    },
    marks: (S) => [...(S.keep && S.keep.hp > 0 ? [objMark(S.keep)] : []), ...foeMarks(S)],
  },
  nests: {
    tick(S, d, lv) {
      const N = objs('nest'), p = G.player;
      for (const n of N) if (!n.broken) { n.t++; const h = struck(n); if (h) hurtNest(n, h); }
      const whole = N.filter((n) => !n.broken);
      if (!whole.length) {
        if (d.last && !S.last) {   // the last nest broken: what it bred dies with it, and their king comes out alone
          for (const e of S.foes) if (!gone(e)) { e.dead = true; spawnFx('burst', e.x, e.y - 10); }
          S.last = bring(S, { ...d.last, elite: true }, lv) || true; if (S.last !== true) S.last.marked = true;
          G.banner = { text: d.lastTitle || 'THEIR KING', t: 0 }; sfx('rise'); G.shake = Math.max(G.shake, 4); return;
        }
        if (!alive(S)) return finish(S);
        G.note = { text: d.lastNote || 'SLAY WHAT IS LEFT', kill: alive(S) }; return;
      }
      const every = (d.every || 150) * (whole.length === 1 ? 2 : 1);   // the last breeds at half the rate
      for (const n of whole) {
        n.kids = n.kids.filter((e) => !gone(e));
        if (n.t >= (n.next ?? 30) && n.kids.length < (d.brood || 2) && alive(S) < (d.max || 6) && clear(S, n.x, n.y, 56)) { n.next = n.t + every; const e = bring(S, { kind: pick(d.pool), x: n.x, y: n.y }, lv); if (e) { n.kids.push(e); n.hurt = 8; } }
      }
      G.note = { text: d.note || 'BREAK THE NESTS', do: whole.length, kill: alive(S) };
    },
    marks: (S) => [...objs('nest').filter((n) => !n.broken).map(objMark), ...foeMarks(S), ...(S.last && S.last !== true && !gone(S.last) ? [foeMark(S.last, true)] : [])],
  },
  sigils: {
    start(S, d, lv) { const m = mark(S, d, lv); if (m) { m.warded = true; for (const o of d.guard || []) bring(S, guardAt(o, m), lv); } S.next = S.t + (d.every || 140); },
    tick(S, d, lv) {
      const m = S.mark; if (gone(m)) { cull(S, true); return finish(S); }
      for (const s of objs('stone')) if (!s.broken) { const h = struck(s); if (h) hurtStone(s, h); }
      const up = objs('stone').filter((s) => !s.broken);
      if (up.length) { m.warded = true; trickle(S, d, lv, d.points, { max: (d.max || 2) + 1 }); G.note = { text: d.note || 'BREAK HIS WARD STONES', do: up.length }; return; }
      if (m.warded) { m.warded = false; sfx('orbBurst'); G.shake = Math.max(G.shake, 5); spawnFx('burst_big', m.x, m.y - 30); motes(m.x, m.y - 10, 18, ['#c995ff', '#9a57d8', '#c2e2ff']); }   // the ward falls with the last stone
      G.note = { text: d.killNote || 'CUT HIM DOWN', kill: 1, bar: [m.hp, m.hpMax], barK: 'kill' };
    },
    marks: (S) => { const up = objs('stone').filter((s) => !s.broken); return [...up.map(objMark), ...(!up.length && !gone(S.mark) ? [foeMark(S.mark, true)] : []), ...foeMarks(S)]; },
  },
  flight: {
    start(S, d) {   // the far place: the one farthest from where he came in
      const far = (g) => Math.abs(g.x - S.x0) + Math.abs(g.y - S.y0), g = (d.goals || []).slice().sort((a, b) => far(b) - far(a))[0];
      S.goal = g ? { k: 'goal', w: 40, ...g, t: 0 } : null; if (S.goal) (G.sobj || (G.sobj = [])).push(S.goal);
    },
    tick(S, d, lv) {
      const g = S.goal, p = G.player; if (!g) return finish(S);
      if (S.late) { G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: alive(S) }; if (!alive(S) && S.t > S.lateT + 40) finish(S, false); return; }
      g.t++;
      if (Math.abs(p.x - g.x) < g.w / 2 && Math.abs(p.y - g.y) < 28) { cull(S); return finish(S); }
      if (S.t >= d.time) {
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE BELL HAS GONE', t: 0 }; g.gone = true;
        for (const o of d.late || []) { let x = o.x; if (!clear(S, x, o.y)) x = p.x + (p.x < G.rw / 2 ? 200 : -200); bring(S, { ...o, x }, lv); }
        return;
      }
      // harried from ahead, between him and the place, but never in the last stretch
      const dir = Math.sign(g.x - p.x) || 1, pts = (d.points || []).filter(([x]) => Math.sign(x - p.x) === dir && Math.abs(x - p.x) > 150 && Math.abs(x - g.x) > 200);
      trickle(S, d, lv, pts);
      if (d.time - S.t <= 600 && S.t % 60 === 0) sfx('tick');
      G.note = { text: (d.note || 'REACH THE FAR DOOR') + '   ' + secs(d, S) };
    },
    marks: (S) => (S.late ? foeMarks(S) : S.goal ? [{ x: S.goal.x, y: S.goal.y - 30, top: S.goal.y - 64, k: 'do' }] : []),
  },
};
// the marked one, at whichever of his places (def.spots) is farthest from where he came in
function mark(S, d, lv) {
  const far = (q) => Math.abs(q[0] - S.x0) + Math.abs(q[1] - S.y0), at = (d.spots || [[d.mark.x, d.mark.y]]).slice().sort((a, b) => far(b) - far(a))[0];
  const m = bring(S, { ...d.mark, x: at[0], y: at[1], elite: true }, lv); if (m) { m.marked = true; S.mark = m; } return m;
}
// one of his guard: o.dx from where he stands, or its own place
const guardAt = (o, m) => (o.dx !== undefined ? { ...o, x: m.x + o.dx, y: m.y } : o);
// the kindle: the tinder takes, and the brazier burns again
function light(f) { f.cold = false; f.heat = 0; spawnFx('burst_big', f.x, f.y - 30); spawnFx('plumes', f.x, f.y - 28); motes(f.x, f.y - 20, 12, ['#f7d868', '#ee7a55', '#fff6c4']); sfx('cast'); G.shake = Math.max(G.shake, 2); }
// a bell rung: its knell stops dead whatever stands near it
function ring(S, b) {
  b.rung = true; b.t = 0; sfx('toll'); G.shake = Math.max(G.shake, 3); const bx = objBox(b), cx = bx[0] + bx[2] / 2, cy = bx[1] + bx[3] * 0.7;
  motes(cx, cy + 20, 10, ['#f7d868', '#fff6c4', '#d9a633']);
  for (const e of S.foes) if (!gone(e) && Math.abs(e.x - cx) < 120 && Math.abs(e.y - 20 - cy) < 100) { e.stun = Math.max(e.stun || 0, 70); e.flash = 6; spawnFx('spark', e.x, e.y - 30); }
}
// the thing kept takes a blow from a raider
function hurtKeep(S, e) {
  const k = S.keep; if (!k || k.hp <= 0) return;
  k.hp--; k.hurt = 12; G.shake = Math.max(G.shake, 1.5); sfx('clank');
  const b = objBox(k); for (let i = 0; i < 2; i++) spawnFx('spark', k.x + rnd(-6, 6), b[1] + rnd(b[3] * 0.4, b[3] * 0.9)); debris(k.x, b[1] + b[3] * 0.6, 5, ['#4a382c', '#7a6048', '#2a2024']);
  if (k.hp <= 0) { k.out = true; spawnFx('burst_big', k.x, b[1] + 10); debris(k.x, b[1] + 12, 14, ['#3a4560', '#5d6c88', '#ee7a55']); sfx('slam'); G.shake = Math.max(G.shake, 6); }
}
function hurtNest(n, h) {
  n.hp -= h; n.hurt = 10; const b = objBox(n); sfx('hit'); debris(n.x, b[1] + b[3] / 2, 5, ['#45271a', '#653c22', '#8a5a30']);
  if (n.hp <= 0) { n.broken = true; sfx('gore'); G.shake = Math.max(G.shake, 4); spawnFx('burst_big', n.x, b[1] + b[3] / 2); debris(n.x, b[1] + b[3] / 2, 16, ['#45271a', '#653c22', '#8a5a30', '#3b2010']); }
}
function hurtStone(s, h) {
  s.hp -= h; s.hurt = 10; const b = objBox(s); sfx('clank'); spawnFx('spark', s.x, b[1] + b[3] / 2);
  if (s.hp <= 0) { s.broken = true; sfx('candle'); G.shake = Math.max(G.shake, 3); spawnFx('burst_big', s.x, b[1] + b[3] / 2); debris(s.x, b[1] + b[3] / 2, 14, ['#f7d868', '#d9a633', '#6e4312', '#fff6c4']); }
}

export function updateScenario() {
  const S = G.scen; if (!S) return; const p = G.player, d = S.def, lv = roomLv(G.room), K = KIND[d.type] || KIND.ambush; S.t++;
  for (const o of G.sobj || []) { if (o.hurt > 0) o.hurt--; if (o.k === 'bell') o.t++; }
  if (S.phase === 'wait') {   // he is let a few steps into the room first
    if (S.x0 === undefined) { S.x0 = p.x; S.y0 = p.y; }
    if (G.cut || p.dead || S.t < 34 || !p.onGround || (Math.abs(p.x - S.x0) < 176 && Math.abs(p.y - S.y0) < 150)) return;
    if (d.zone && (p.x < d.zone[0] * 16 || p.x > (d.zone[2] + 1) * 16 || p.y < d.zone[1] * 16 || p.y > (d.zone[3] + 1) * 16)) return;   // sprung only inside its zone (tiles x0, y0, x1, y1): a room with a part he cannot fight from
    S.phase = 'run'; S.t = 0; setLock(true); sfx('door'); G.shake = Math.max(G.shake, 5);
    G.banner = { text: d.title || TITLES[d.type], sub: d.text || TEXTS[d.type], t: 0 };
    if (K.start) K.start(S, d, lv);
    return;
  }
  if (S.phase === 'run') {
    S.glow = Math.min(1, S.glow + 0.05);
    if (p.dead) return;
    K.tick(S, d, lv);
    return;
  }
  // done: the red fades from the doors
  S.glow = Math.max(0, S.glow - 0.025); if (S.glow <= 0 && S.t > 120) { G.scen = null; G.note = null; }
}
function finish(S, prize = true) {
  const p = G.player, d = S.def; S.phase = 'done'; S.t = 0; setLock(false); G.note = null; G.save.scen[G.roomId] = 1; if (S.goal && S.goal.hit) S.goal.dead = true;
  G.banner = { text: (prize && d.won) || 'THE WAY IS OPEN', t: 0, gold: true }; sfx('level');   // late, it only opens
  for (let i = 0; i < (S.first ? 8 : 4); i++) G.drops.push({ type: 'coin', x: p.x + irnd(-30, 30), y: p.y - 60, vx: irnd(-12, 12) / 10, vy: -irnd(20, 36) / 10, t: 0, rest: false, v: irnd(4, 9) + roomLv(G.room) * 2 });
  if (!NEW[d.type]) { if (S.first) G.drops.push({ type: 'vial', x: p.x, y: p.y - 70, vx: 0, vy: -3, t: 0, rest: false }); }
  else if (prize) reward(S);
  storeSave();
}
// what the newer kinds pay, straight into his keeping, each on its card through found(): the first time a thing of the
// room's depth (or, with nothing left at that depth, a draught), after that now and then a draught
function reward(S) {
  const p = G.player; motes(p.x, p.y - 20, 14, ['#f7d868', '#fff6c4', '#d9a633']);
  if (S.first) { const t = tierAt(roomLv(G.room)), id = pickTiered(t - 1, t + 2); if (id && grant(id)) return; }
  if (S.first || Math.random() < 0.5) { G.save.vials++; sfx('vial'); found({ vial: true }); }
}
// it went wrong (the thing kept was lost): the doors open on nothing, and the room keeps it for another visit
function lose(S, text) {
  S.phase = 'done'; S.t = 0; setLock(false); G.note = null; if (S.goal) S.goal.dead = true; for (const e of S.foes) e.goal = null;
  G.banner = { text, t: 0 }; sfx('deny'); storeSave();
}
// a death or a way out by other means: the room lets go
export function dropScenario() { if (G.scen && G.lock) setLock(false); G.scen = null; G.lock = false; G.note = null; }

// what he still has to deal with, for the marks (src/marks.js): [{ x, y, top, k: 'kill' | 'do', main }] in world px, (x, y)
// the middle of the thing and top the head of it (its chevron sits over that)
export function scenMarks() {
  const S = G.scen; if (!S || S.phase !== 'run' || !G.player || G.player.dead) return null;
  const K = KIND[S.def.type] || KIND.ambush; return K.marks ? K.marks(S) : foeMarks(S);
}

// ---- drawing, in the world under the props and the foes: the things the scenario stands in the room, the lines of its
// wards, the rings of its bells, and the red on every way out (a ward of light in each doorway and across each hatch; the
// leaves themselves are reddened in src/doors.js)
const RED = ['#5a0f1c', '#981020', '#d8283a', '#ff7a6a'];
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'], PURPLE = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'], BLUE5 = '#c2e2ff', INK = '#140d1f', IRON = ['#090a14', '#141828', '#232a40', '#3a4560'];
const px = (ctx, x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
// a library piece at a thing's place (shiver: a pixel's tremble side to side, never a turn or a stretch); false while it loads
function piece(ctx, ref, o, cx, cy, dx = 0) {
  const th = G.room.theme, im = ref && kitPic(ref, th), m = ref && kitMeta(ref, th); if (!im || !m) return false;
  const a = m.anchor || [m.w >> 1, m.h], X = Math.round(o.x - a[0] - cx + dx), Y = Math.round((o.top ? o.y : o.y - a[1]) - cy);
  if (X > G.ww || X + m.w < 0 || Y > G.wh || Y + m.h < 0) return true;
  if (o.crop) ctx.drawImage(im, 0, o.crop, m.w, m.h - o.crop, X, Y + o.crop, m.w, m.h - o.crop); else ctx.drawImage(im, X, Y);
  return true;
}
// a ring of sound or light: 20 dots on a circle, every other one in the brighter tone
function ringOf(ctx, x, y, r, c0, c1, n = 20) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; px(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 2, 1, i & 1 ? c0 : c1); } }
// a small bar in the world, over a thing: its frame in ink, the rest in iron, the share in the ramp
function wbar(ctx, x, y, w, v, max, ramp) { const f = Math.max(0, Math.round((w * Math.max(0, v)) / max)); px(ctx, x - 1, y - 1, w + 2, 4, INK); px(ctx, x, y, w, 2, IRON[2]); px(ctx, x, y, f, 2, ramp[3]); px(ctx, x, y, f, 1, ramp[4]); }
function drawObjs(ctx, cx, cy) {
  const S = G.scen, run = S && S.phase === 'run', tick = G.tick;
  for (const o of G.sobj || []) {
    if (o.k === 'bell') {
      const sh = o.t < 36 ? [0, 1, 0, -1][(o.t >> 2) & 3] : 0; piece(ctx, o.ref, o, cx, cy, sh);
      if (o.t < 48) { const b = objBox(o), x = b[0] + b[2] / 2 - cx, y = b[1] + b[3] * 0.75 - cy; for (let k = 0; k < 3; k++) { const r = (o.t - k * 9) * 1.5; if (r > 4 && r < 64) ringOf(ctx, x, y, r, GOLD[4], '#fffbe6'); } }
      else if (o.rung && run) { const b = objBox(o); if ((tick >> 4) % 4 === 0) px(ctx, b[0] + b[2] / 2 - cx, b[1] + b[3] - 3 - cy, 1, 1, GOLD[5]); }   // a glint on the lip of a rung one
    } else if (o.k === 'keep') {
      const sh = o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0;
      if (o.out) { piece(ctx, o.ref, { ...o, crop: o.flame || 14 }, cx, cy); if (tick % 14 === 0) spawnFx('dust', o.x + rnd(-3, 3), objBox(o)[1] + (o.flame || 14)); continue; }
      piece(ctx, o.ref, o, cx, cy, sh);
      if (run && S.keep === o) { const b = objBox(o); wbar(ctx, Math.round(o.x - 12 - cx), Math.round(b[1] - 8 - cy), 24, o.hp, o.max, GOLD); }
    } else if (o.k === 'nest') {
      if (o.broken) { piece(ctx, o.broke, o, cx, cy); continue; }
      piece(ctx, o.ref, o, cx, cy, o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0);
      if (run && o.hp < o.max) { const b = objBox(o); wbar(ctx, Math.round(o.x - 8 - cx), Math.round(b[1] - 6 - cy), 16, o.hp, o.max, ['', '', '', '#a81d2b', '#d2433a']); }
    } else if (o.k === 'stone') {
      if (o.broken) continue;
      piece(ctx, o.ref, o, cx, cy, o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0);
      const m = S && S.mark; if (run && m && !gone(m) && m.warded) {   // a line of light from the stone to him: it feeds his ward
        const b = objBox(o), x0 = o.x, y0 = b[1] + 8, x1 = m.x, y1 = m.y - 30, dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy), n = Math.floor(dist / 6), off = (tick >> 1) % 6;
        for (let i = 1; i < n; i++) { const t = (i * 6 + off) / dist; if (t >= 1) break; px(ctx, x0 + dx * t - cx, y0 + dy * t - cy, 1, 1, i % 3 ? PURPLE[3] : BLUE5); }
      }
    } else if (o.k === 'goal' && run && !o.gone) {   // the place to reach: a standing light, and a lozenge over it
      const x = Math.round(o.x - cx), y = Math.round(o.y - cy);
      for (let j = 0; j < 60; j += 2) { const w = j < 20 ? 3 : 2; if (((j + (tick >> 2)) % 6) < 4) px(ctx, x - (w >> 1), y - j - 2, w, 2, j < 30 ? GOLD[4] : GOLD[3]); }
      const by = y - 74 + ((tick >> 4) & 1); px(ctx, x, by - 3, 1, 1, INK); px(ctx, x - 1, by - 2, 3, 1, INK); px(ctx, x - 2, by - 1, 5, 3, INK); px(ctx, x - 1, by + 2, 3, 1, INK); px(ctx, x, by + 3, 1, 1, INK);
      px(ctx, x, by - 2, 1, 1, GOLD[5]); px(ctx, x - 1, by - 1, 3, 3, GOLD[4]); px(ctx, x, by, 1, 1, GOLD[5]); px(ctx, x, by + 2, 1, 1, GOLD[2]);
    }
  }
  // the kindle: how far the tinder has taken, over the brazier he holds it to
  if (run && S.def.type === 'kindle') for (const f of fires()) if (f.cold && f.heat > 0) wbar(ctx, Math.round(f.x - 9 - cx), Math.round(f.y - 40 - cy), 18, f.heat, KINDLE, GOLD);
  // the warded one: his ward, a slow ring of violet points round him
  const m = run && S.mark; if (m && !gone(m) && m.warded) { const st = m.fam ? foeBox(m) : [m.x - 8, m.y - 40, 16, 40], r = Math.max(st[3], st[2]) * 0.6, x = m.x - cx, y = st[1] + st[3] / 2 - cy, a0 = tick * 0.025;
    for (let i = 0; i < 28; i++) { const a = a0 + (i / 28) * Math.PI * 2, q = i % 7; if (q === 6) continue; px(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9, 2, 2, q === 0 ? BLUE5 : q < 3 ? PURPLE[4] : PURPLE[3]); } }   // arcs of violet with a bright head, a gap between them, turning
}
export function drawScenario(ctx, cx, cy) {
  if (G.sobj && G.sobj.length) drawObjs(ctx, cx, cy); else if (G.scen && G.scen.phase === 'run' && G.scen.def.type === 'kindle') drawObjs(ctx, cx, cy);
  const S = G.scen; if (!S || S.glow <= 0) return; const r = G.room, lvl = Math.ceil(S.glow * 4), fl = (G.tick >> 3) & 1;
  const bar = (x, y, w, h, vert) => {
    x = Math.round(x - cx); y = Math.round(y - cy); if (x > G.ww || x + w < 0 || y > G.wh || y + h < 0) return;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = vert ? Math.abs(i - (w - 1) / 2) / (w / 2) : Math.abs(j - (h - 1) / 2) / (h / 2), k = d < 0.25 ? 3 : d < 0.5 ? 2 : d < 0.8 ? 1 : 0, on = k >= 4 - lvl && (k > 1 || ((i + j + fl) & 1) === 0);
      if (on) { ctx.fillStyle = RED[Math.min(3, k + (k === 3 && fl ? 0 : 0))]; ctx.fillRect(x + i, y + j, 1, 1); } }
  };
  for (const d of r.doors) { const west = d.x + d.w / 2 < G.rw / 2; bar(west ? d.x + d.w - 3 : d.x - 4, d.y, 7, d.h, true); }
  for (const h of hatches(r)) bar(h.x0 * TILE, h.n ? 26 : h.y0 * TILE + 2, 6 * TILE, 7, false);
}
