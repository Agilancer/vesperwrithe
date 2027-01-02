// Scenarios: what a room springs on him. A room may carry one (r.scen); it starts the first time he comes into the room
// and, after that, one visit in fifteen. While it runs every way out is shut (the doors and hatches glow red), a notice
// at the head of the screen says what is happening, what he has to do and how much of it is left (src/ui.js noteArt),
// everything he still has to deal with is marked (src/marks.js: a mark over it on screen, an arrow at the edge of the
// view when it is not), and when he has done it the red fades and the ways open again. Every kind keeps an easier last
// part, takes only the area's own foes, brings nothing out within reach of where he came in nor at his elbow (place, clear),
// and pays: the newer kinds the first time a thing of the room's depth (into his keeping, on its card through found()),
// a draught after that now and then. What a scenario keeps sending (trickle, keepers, and whatever its foes call up or
// spit out) leaves nothing when it dies and runs out (def.budget): no farm, and no fight without end. A fight that must
// be finished has a safety valve (valve): a foe that cannot reach him nor be reached for ten seconds is put out, or, if
// it is the one that matters, set down near him.
// Everything that comes out is TOLD first (call: a red mark closing where it will stand, TELL ticks of it), never within
// NEAR px of him, nor of the place he came in by. Done without once being touched, the purse is doubled; lost, it costs him
// the prize and never the journey (dying is dying, as anywhere), and the room comes at him again on his next TRIES visits.
// Each kind is a small game with a rule of its own:
//   ambush   waves of foes come out of the room's own places (def.waves: [[{ kind, x, y, elite? }]]), with a breath between;
//            the last is led by a captain, and when he falls the rest break
//   vigil    a lantern burns in the room (S.lamp) and its ring of light draws in; the hour runs only while he stands inside it,
//            and every foe slain feeds it (def.time, def.pool, def.points: [[x, y]]). The light out, it is lost
//   snuff    a ward burns on the room's candles: put them all out while its keepers come (pool, points). One that burns sends a
//            spark to light a dead one again (def.sparks of them): cut the spark down and the candle that sent it goes out too
//   hunt     one marked man among a crowd (def.mark: { kind }, def.spots, def.guard: [{ kind, dx }], pool, points, max, every).
//            At half his life his crowd wavers and he runs: over his hunter's head, strewing caltrops, till he turns at bay, and
//            once more near the end. def.time (75 seconds) and he is away
//   kindle   the room's cold braziers (its 'brazier' ents with kindle: true) are lit by standing at one and holding UP (KINDLE
//            ticks, rooted); no tinder takes with a foe near (SMOTHER). From one that burns he carries a brand (BRAND ticks), and
//            with it the next takes at once; a blow puts it out. The dark comes out beside the cold ones, never by a lit one
//   toll     ring every bell (def.bells: [{ x, y, ref, top? }]) before def.time. What the night sends (pool, points) is warded: a
//            knell lays it bare for BARE ticks, and a rung bell may be struck again for that. Late, def.late comes at once and must
//            be put down: the prize still comes, without the hour's own draught
//   ward     keep one thing (def.keep: { x, y, ref, hp, light? }) through def.waves: raiders make for it (src/foes.js raid). Down to
//            a third it flares, once, and throws them back; between waves he may mend it (UP). Fallen, it stands dark, its prize
//            still there, until he lights it again himself
//   nests    break the nests (def.nests: [[x, y]], def.ref whole, def.broke broken, def.hp blows) the foes come out of (pool, brood,
//            every). Left alone one ripens (def.ripe) and bursts, and each that does fattens def.last, who comes when all are
//            gone; a blow sets a nest back, and nothing gets out of one he stands at
//   sigils   the marked one (def.mark) cannot be hurt while her stones stand (def.stones: [[x, y]], def.ref, def.hp). Only the one
//            that burns can be broken, and the fire goes round them (def.turn ticks each). Then cut her down
//   flight   reach the far place (def.goals: [{ x, y, w }]; its door stands gold and open) before def.time runs out, harried from
//            ahead (pool, points). Sand glasses hang off the road (def.sands: [[x, y]], five seconds each), and what is left in
//            the glass is paid in coin. Late, def.late must be put down
// and the twelve of src/scengames.js, whose header says how each goes: duel, procession, keystone, souls, tide, lost, shadow,
// wager, thief, dance, breath, volley.
// Any kind may name its own title, text and note (the notice), won and lost (the banner at the end), and wait for him in a
// part of the room (def.zone: tiles x0, y0, x1, y1). Which room has which is its area's to say (r.scen) and src/scenbook.js's to
// change; node tools/check_scen.mjs lists them and holds the rules, node tools/scen_play.mjs plays them.
// A room's record (save.scen[id]): 1 won (true in older saves), 2 lost before it was ever won, 3 lost after (the ward: it stands dark until he lights it again; only a 2 still pays its prize);
// save.scenT[id]: how often it was lost before it was won.
// A generated room with no scenario of its own may be given a seeded ambush (autoScen): about one room in seven.
import { G, irnd, rnd, overlap, storeSave } from './state.js';
import { tollOut } from './toll.js';
import { TILE, T } from './rooms.js';
import { roomLv, rng, hashStr, AREA, CW } from './castle.js';
import { floorAt, solid, wallAt } from './world.js';
import { spawnAt, zst, clearFoe, breakCandle } from './enemies.js';
import { KINDS, kindsFor, box as foeBox, topOf, F, atlasOf } from './foes.js';
import { FAMILIES } from './foes/index.js';
import { spawnFx, debris, motes, number } from './fx.js';
import { sfx } from './audio.js';
import { attackBox, hurtPlayer } from './player.js';
import { pressed, rawHeld, force } from './input.js';
import { kitPic, kitMeta } from './areakit.js';
import { ART, animAt, draw, need } from './assets.js';
import { pickTiered, tierAt, grant, draughtFound } from './magic.js';
import { GAMES } from './scengames.js';   // the twelve later kinds (the two files import each other: nothing of either is used before both are read)

export const SCEN_ODDS = 1 / 15;
const TITLES = { ambush: 'AMBUSH', vigil: 'THE VIGIL', snuff: 'THE WARD', hunt: 'THE HUNT', kindle: 'THE COLD', toll: 'THE BELLS', ward: 'THE KEEPING', nests: 'THE NESTS', sigils: 'THE WARDED ONE', flight: 'THE RUN' };
// Opening instructions describe the win condition. The live strip below
// keeps the room's changing target, counts and timer throughout the fight.
export function objective(d) {
  if (d.type === 'ambush') return d.waves.length > 1
    ? 'Fight through ' + d.waves.length + ' waves. Kill the marked captain to open the doors.'
    : 'Kill every attacker to open the doors.';
  if (d.type === 'duel') return 'Defeat the challenger before he hits you ' + (d.touches || 4) + ' times.';
  return GOAL[d.type] || d.text || kindOf(d.type).text;
}
const GOAL = {
  vigil: 'Stay in the light until the bell. Kills feed the flame.',
  snuff: 'Strike every candle. Destroy the escaping spark.',
  hunt: 'Chase the marked quarry and kill it before time runs out.',
  kindle: 'Hold UP at each cold brazier. Carry fire to light the next faster.',
  toll: 'Strike every bell before time runs out.',
  ward: 'Protect the marked target. Kill the attackers before they break it.',
  nests: 'Smash the nests before they hatch. Kill the last creature.',
  sigils: 'Break the ward stones, then kill the marked enemy.',
  flight: 'Reach the open gold door before time runs out.',
  procession: 'Kill the bearers before they carry the coffin out.',
  keystone: 'Take the stone. Run back to the entrance before the roof falls.',
  souls: 'Gather the lights and bring them to the lamp. Hits knock them loose.',
  tide: 'Climb above the water. Hold UP to turn the wheel.',
  lost: 'Lead the light to the far door. Protect its three flames.',
  shadow: 'Break the mirrors and stay clear of your double.',
  wager: 'Track the purse as the chests move. Open the one that holds it.',
  thief: 'Hit the fleeing thief five times before time runs out.',
  dance: 'Kill the dancers before the music ends. Stand still to freeze them.',
  breath: 'Look away, then strike only the statue that moved.',
  volley: 'Jump low bolts. Duck high ones. Four hits end the trial.',
};
export const KINDLE = 120;   // ticks of UP at a cold brazier (two seconds)
const SMOTHER = 80;          // a foe this near a brazier smothers the tinder
const STUCK = 600;           // ticks a foe may stay out of the fight before the valve takes it
const NEAR = 150;            // nothing comes out nearer him than this, nor nearer the place he came in by
const TELL = 56, SOON = 40;  // ticks the place something will come out at shows before it does (a wave's, a straggler's)
const BRAND = 480;           // ticks a brand carried from a fresh fire burns
const BARE = 480;            // ticks a knell lays the warded bare
const TRIES = 3;             // times a room he lost comes at him again on his next visits, before it is left to chance like the rest
const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
export const still = () => !!(calm && calm.matches);
const kindOf = (t) => KIND[t] || GAMES[t] || KIND.ambush;

// a seeded ambush for a generated room that has none: two waves of the area's own walkers and fliers, at places along its floor
export function scenOf(r) {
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
  const r = G.room, def = scenOf(r), p = G.player; G.scenIn = p ? { x: p.x, y: p.y } : null;   // where he came in: nothing comes out near it
  if (!def || G.trial) return;   // (nothing is sprung on him in a trial: src/trials.js)
  const s = G.save; s.scen = s.scen || {}; const rec = s.scen[r.id], won = rec === 1 || rec === true, kept = def.type === 'ward';   // (the thing kept waits to be lit again: rest)
  const again = !kept && rec === 2 && ((s.scenT || {})[r.id] || 0) < TRIES;   // lost before it was won: its prize still waits, and it comes at him again
  const live = !G.boss && (!rec || again || ((won || !kept) && Math.random() < SCEN_ODDS) || !!G.forceScen);
  setObjs(def, live, rec);   // what it stands in the room: fresh if it is to run, as he left it if not
  if (live) { wake(def); begin(def, !won && rec !== 3); }
}
// the pictures of whoever may come of it start to load now, so that none is there before it can be seen
export const packOf = (kind) => (KINDS[kind] ? atlasOf(FAMILIES[KINDS[kind].family]) : null);
function wake(q) { if (!q || typeof q !== 'object') return; for (const v of Array.isArray(q) ? q : Object.values(q)) { if (typeof v === 'string') { const a = packOf(v); if (a) need(a); } else if (typeof v === 'object') wake(v); } }
function begin(def, first) {
  // the room's own dwellers stand aside while it runs: they come back as any slain foe does
  for (const sl of G.slots || []) { if (sl.e) { sl.e.dead = true; sl.e = null; } sl.armed = false; sl.wait = 0; }
  G.enemies = G.enemies.filter((e) => !e.dead);
  const i = G.scenIn || G.player;
  return (G.scen = { def, phase: 'wait', t: 0, wave: -1, foes: [], tells: [], glow: 0, n: 0, first, spent: 0, ran: 0, hits: 0, kills: 0, x0: i ? i.x : undefined, y0: i ? i.y : undefined });
}
// at a booth of the fair he may pay to have a room's game over again (src/fairwork.js): the house pays three to one, and nothing else but what a game always pays
export function playAgain(stake) { const r = G.room, d = scenOf(r), p = G.player; if (!d || G.scen || G.trial || G.boss) return false; dropScenario(); G.scenIn = { x: p.x, y: p.y }; setObjs(d, true, 1); wake(d); const S = begin(d, false); S.stake = stake; spring(S); return true; }
// it springs: the doors shut, the title, and the kind's own start
function spring(S) {
  const d = S.def, K = kindOf(d.type);
  G.scenRoom = G.room; S.phase = 'run'; S.t = 0; S.hurtT = G.player.hurtT || 0; setLock(true); sfx('door'); G.shake = Math.max(G.shake, 5);
  G.banner = { text: d.title || TITLES[d.type] || K.title, sub: objective(d), t: 0, life: 132, scenario: true };
  if (K.start) K.start(S, d, roomLv(G.room));
}
// every way out through the floor or the vault: the hatches, and a room's own holes in its floor (r.holes, [x0, x1]: a
// breach he falls through into the room below)
const hatches = (r) => (r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => { const [x0, x1] = l.open || [l.i * CW + l.hx, l.i * CW + l.hx + 5]; return l.dir === 'N' ? { x0, x1, y0: 0, y1: 1, n: true } : { x0, x1, y0: r.h - 2, y1: r.h - 1 }; })   // (l.open: a stair runs right through it, src/stairs.js)
  .concat((r.holes || []).map(([x0, x1]) => ({ x0, x1, y0: r.h - 2, y1: r.h - 1 })));
function setLock(on) {
  const S = G.scen, r = S.room || G.room; G.lock = on;
  if (on) { S.kept = []; S.room = r; for (const h of hatches(r)) for (let y = h.y0; y <= h.y1; y++) for (let x = h.x0; x <= h.x1; x++) { S.kept.push([x, y, r.g[y * r.w + x]]); r.set(x, y, T.SOLID); } }
  else if (S.kept) { for (const [x, y, t] of S.kept) r.set(x, y, t); S.kept = null; }
}
// his hands held still while he works a thing (the kindle): every key but the one he holds it with is let go
let rooted = false;
export function root(on) { if (on === rooted) return; rooted = on; force(on ? {} : null); }
const isAir = (K) => !!(K && (K.fly || K.spawn === 'air' || K.spawn === 'wave'));
// where something may come out near (x, y): there, or the nearest good place along the room within a few steps. Never at
// his elbow, never by the place he came in at (clear), a walker on a floor with room to stand, a flier in open air.
// null: nowhere yet (it is tried again on a later tick)
export function place(S, o) {
  const K = KINDS[o.kind], air = isAir(K), h = K ? Math.min(40, K.h || 40) : 40;
  for (const dx of [0, 40, -40, 80, -80, 140, -140, 220, -220, 320, -320]) {
    const x = o.x + dx; if (x < 24 || x > G.rw - 24) continue; let y = o.y;
    if (!air) { const f = floorAt(x, o.y - 48, o.y + 48); if (f === null || wallAt(x, f, 8, h, 20)) continue; y = f; }
    else {   // a flier (or one that drops in from over the roofs) given a point on the floor: the open air over it
      let ok = false; for (const up of [0, 56, 96, 140]) { y = o.y - up; if (y > 24 && !solid(x, y) && !solid(x, y - 20) && !solid(x, y + 8)) { ok = true; break; } }
      if (!ok) continue;
    }
    if (clear(S, x, y)) return { ...o, x, y };
  }
  return null;
}
// A scripted spawn may be behind a newly built wall (the Barbican arcade)
// or on an upper walk with no way down. Trace the actual floor from the
// target, in half tiles, once per call. Keep the authored side if possible.
// Gaps, tall steps and low roofs end this guaranteed approach.
export function approach(S, o) {
  const p = o.goal || G.player, K = KINDS[o.kind];
  if (!K || isAir(K) || K.rooted || !p || (!o.goal && !p.onGround)) return null;
  const h = Math.min(52, K.h || 40), hw = Math.min(8, K.w || 8);
  const f = ground(p.x, p.y - 10, p.y + 12);
  if (f === null) return null;
  const dir = Math.sign(o.x - p.x) || 1;
  let best = null, score = Infinity;
  for (const s of [dir, -dir]) {
    let y = f;
    for (let d = 8; d <= 480; d += 8) {
      const x = Math.round(p.x + s * d);
      if (x < 24 || x > G.rw - 24) break;
      const floor = ground(x, y - 17, y + 17);
      if (floor === null || wallAt(x, floor, hw, h, 18)) break;
      y = floor;
      if (d < NEAR || !clear(S, x, y) || wallAt(x, y, hw, h, 6)) continue;
      const occupied = q => Math.abs(q.x - x) < 56 && Math.abs(q.y - y) < 48;
      if (S.tells.some(occupied) || S.foes.some(e => !gone(e) && occupied(e))) continue;
      const cost = Math.abs(o.x - x) + Math.abs(o.y - y);
      if (cost < score) { score = cost; best = { ...o, x, y }; }
    }
  }
  return best;
}
const entry = (S, o) => ((S.def.type === 'ambush' || o.trickle || o.goal) && approach(S, o)) || place(S, o);
export function bring(S, o, lv) {
  const at = place(S, o); if (!at) return null;   // (the caller tries again later)
  const K = KINDS[o.kind], y = at.y, n0 = G.enemies.length;
  const e = spawnAt(o.kind, at.x, y, lv + (o.elite ? 2 : 0), { scen: true, awake: true, ...(o.opt || {}) }, null, !K && !!o.rise);
  if (!e) return null;
  if (o.elite || o.life) { e.hp = e.hpMax = Math.round((e.hp || 10) * (o.life || 2.2)); if (o.elite) e.elite = true; } if (o.trickle) e.trickle = true; if (o.goal) e.goal = o.goal;
  e.seenT = G.tick; spawnFx('burst_big', at.x, y - (K ? K.h / 2 : 26)); spawnFx('dust', at.x, y, { front: false }); S.foes.push(e);
  for (const k of G.enemies.slice(n0)) if (k !== e) adopt(S, k, e.noSpoils);   // a flock comes with its first (the folios)
  return e;
}
// What is to come out is told first: its place shows (a red mark closing on the floor, or in the air) for n ticks, and then it
// is there. If he has walked up to the place meanwhile it waits, and looks for another. got(e): what is done with it then.
export function call(S, o, lv, n = TELL, got = null) {
  const at = entry(S, o); if (!at) return false;
  S.tells.push({ o, lv, x: at.x, y: at.y, air: isAir(KINDS[o.kind]), t: 0, n, held: 0, got, soft: !!o.trickle }); return true;
}
function tells(S) {
  for (const q of S.tells) {
    if (++q.t < q.n) continue;
    if (q.recall) { returnWalker(q); q.dead = true; continue; }
    if (!clear(S, q.x, q.y)) { if (++q.held > 600) q.dead = true; else if (q.held % 20 === 0) { const at = entry(S, q.o); if (at) { q.x = at.x; q.y = at.y; q.t = q.n - 34; } } continue; }
    const e = bring(S, { ...q.o, x: q.x, y: q.y }, q.lv); q.dead = true; if (e && q.got) q.got(e);
  }
  S.tells = S.tells.filter((q) => !q.dead);
}
export const coming = (S) => alive(S) + S.tells.reduce((n, q) => q.recall ? n : n + 1, 0);
// the floor he can walk from (x, y) without a jump: [its left end, its right end, its height there], or null
// the ground at x: past the foot of a flight that is only leapt onto (src/rooms.js flightAt), not up it
export const ground = (x, y0, y1) => floorAt(x, y0, y1, true, true) ?? floorAt(x, y0, y1);
export function runOf(x, y) {
  const f0 = floorAt(x, y - 24, y + 24); if (f0 === null) return null;
  const go = (s) => { let q = x, f = f0; for (;;) { const n = q + s * 8, g = ground(n, f - 18, f + 18); if (n < 24 || n > G.rw - 24 || g === null || wallAt(n, g, 6, 40, 20)) return q; q = n; f = g; } };
  return [go(-1), go(1), f0];
}
// A foe led by the scenario's own hand for a tick (a quarry that runs, a man under a bier): it thinks nothing and strikes
// nothing, and goes vx along its way, hopping a ledge, a gap or a drop as it meets one. Returns 1 at a wall it cannot
// climb, 2 at an edge it will not leap, else 0. hop: it is thrown up at once (over his head)
export const pose = (e, ...n) => { const A = ART.atlases[e.atlas], k = A && A.kinds && A.kinds[e.kind]; for (const a of n) if (k && k[a]) { F.anim(e, a); return a; } return null; };   // the first of these clips its kind has
export function lead(e, vx, o = {}) {
  if (!(e.stun > 0 && e.led)) e.state = 'idle'; e.led = true; e.stun = 2; e.box = null; e.mv = null; e.tg = null; const h = foeBox(e)[3];
  if (o.hop && e.pv === undefined) { e.pv = -o.hop; e.pvx = vx; sfx('jump'); }
  if (e.pv !== undefined) {
    e.pv = Math.min(5.5, e.pv + 0.22); const nx = e.x + e.pvx, y0 = e.y; e.y += e.pv; if (nx > 20 && nx < G.rw - 20 && !wallAt(nx, e.y, 6, Math.min(36, h), 6)) e.x = nx;
    if (solid(e.x, e.y - h) && e.pv < 0) e.pv = 0;
    pose(e, 'jump', 'leap', 'walk'); const f = e.pv > 0 ? floorAt(e.x, y0 - 2, e.y + 1) : null; if (f !== null) { e.y = f; e.pv = undefined; pose(e, 'land', 'idle'); spawnFx('dust', e.x, f, { front: false }); } else if (e.y > G.rh + 40) { e.y = y0; e.pv = undefined; }
    return 0;
  }
  if (!vx) { pose(e, o.pose || 'idle', 'idle'); return 0; }
  const s = Math.sign(vx), nx = e.x + vx; e.face = s; if (pose(e, ...(o.gait ? [o.gait] : []), ...(Math.abs(vx) > 1.3 ? ['run', 'flee'] : []), 'walk', 'move', 'idle') === 'walk' && Math.abs(vx) > 1.2) e.at++;
  if (nx < 22 || nx > G.rw - 22) return 1;
  if (wallAt(nx + s * 4, e.y, 6, Math.min(36, h), 18)) {
    for (let k = 16; k <= 62; k += 4) if (!solid(nx + s * 12, e.y - k) && !solid(nx + s * 12, e.y - k - 30) && !solid(e.x, e.y - k - h)) { e.pv = -Math.sqrt(0.44 * (k + 16)); e.pvx = s * 1.5; return 0; }
    return 1;
  }
  const f = ground(nx, e.y - 18, e.y + 14); if (f !== null) { e.x = nx; e.y = f; return 0; }
  for (let d = 24; d <= 104; d += 8) { const x = e.x + s * d, g = floorAt(x, e.y - 40, e.y + 60); if (g !== null && !wallAt(x, g, 6, 36, 6)) { const v = Math.max(3.4, Math.sqrt(0.44 * Math.max(0, e.y - g + 18))); e.pv = -v; e.pvx = (s * (d + 10)) / ((v / 0.22) * 2); return 0; } }
  if (o.drop !== false && floorAt(e.x + s * 14, e.y + 14, e.y + 220) !== null) { e.pv = -1; e.pvx = s * 1.3; return 0; }
  return 2;
}
// whatever came into the room while it runs (called up, spat out, burst out of a dying one) is the scenario's: it is
// marked over its head when it is in sight, never sleeps, and leaves nothing when it dies
function adopt(S, e, bare = true) { e.scen = true; e.kid = true; e.noSpoils = e.noSpoils || bare; e.seenT = G.tick; if (!S.foes.includes(e)) S.foes.push(e); }
export const gone = (e) => !e || e.dead || e.dying || e.state === 'death' || !G.enemies.includes(e);
export const alive = (S) => (S.foes = S.foes.filter((e) => !gone(e))).length;
const candles = () => G.ents.filter((e) => e.type === 'candle');
const fires = () => G.ents.filter((e) => e.type === 'brazier' && e.kindle);
export const objs = (k) => (G.sobj || []).filter((o) => o.k === k);
export const pick = (a) => a[irnd(0, a.length - 1)];
// the foes of the scenario put out at its end: they break and run (all: every foe that came into the room by any call)
export function cull(S, all = false) { S.tells = []; for (const e of all ? G.enemies : S.foes) if (!e.dead && !e.dying && !e.boss && !e.slot && !e.placed && (all || !gone(e))) clearFoe(e); }
// may something come out at (x, y) now: not at his elbow, nor at the place he came in by
export function clear(S, x, y, near = NEAR) { const p = G.player; if (Math.abs(x - p.x) < near && Math.abs(y - p.y) < 100) return false; return !(S.x0 !== undefined && Math.abs(x - S.x0) < NEAR && Math.abs(y - S.y0) < 100); }
// one more from the pool at one of the points, when it is time and there are not too many, until the budget is spent
export function trickle(S, d, lv, pts, o = {}) {
  if (S.t < (S.next || 0) || coming(S) >= (o.max ?? d.max ?? 3) || S.spent >= (o.budget ?? d.budget ?? 14)) return null;
  const ok = (pts || []).filter(([x, y]) => clear(S, x, y)); if (!ok.length) return false;
  const [x, y] = pick(ok), k = call(S, { kind: pick(o.pool || d.pool), x, y, trickle: true, opt: { noSpoils: true, ...(o.opt || {}) } }, lv, SOON); S.next = S.t + (o.every ?? d.every ?? 90);
  if (k) S.spent++; return k;
}
// the vigil's and the snuff's keepers, as they always came (through the same placing; they leave nothing); haste: how much of the wait between two is left
function keepers(S, d, lv, haste = 1) {
  const p = G.player, max = d.max || 4, every = Math.max(36, Math.round((d.every || 90) * haste)); S.next = S.next ?? S.t + 30;
  if (S.t < S.next || coming(S) >= max) return; const pt = pick(d.points); if (Math.abs(pt[0] - p.x) <= 70) return;
  if (call(S, { kind: pick(d.pool), x: pt[0], y: pt[1], trickle: true, opt: { noSpoils: true } }, lv, SOON)) S.next = S.t + every;
}
// If the player changes sides of a barrier, a pursuer can lose the route
// after appearing. Give it time to use its own jumps and drops. A blocked
// walker may re-enter at a warned point, retaining HP, identity and rewards.
function blocked(e, p) {
  const dx = p.x - e.x, dy = p.y - e.y;
  const n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 8);
  for (let i = 1; i < n; i++) if (solid(e.x + dx * i / n, e.y - 22 + dy * i / n)) return true;
  return false;
}
function canRegroup(e) {
  const K = KINDS[e.kind];
  if (!K || K.rooted || isAir(K) || e.led || e.anchored || e.noNav || e.boss || !e.ground) return false;
  if (e.stun > 0 || e.tg || e.mv || e.tech) return false;
  return /^(walk|idle|move|run|pace|wait|stalk)$/.test(e.state);
}
function regroup(S, e, to, d) {
  if (!canRegroup(e)) return;
  const at = approach(S, { kind: e.kind, x: to.x + 216 * (Math.sign(e.x - to.x) || 1), y: to.y, goal: e.goal });
  if (at) {
    S.tells.push({ x: at.x, y: at.y, t: 0, n: SOON, soft: true, recall: e, distance: d });
    e.seenT = G.tick;
  }
}
function returnWalker(q) {
  const e = q.recall, to = e.goal || G.player;
  if (gone(e) || !clear(G.scen, q.x, q.y) || e.flash > 0 || !canRegroup(e) ||
      Math.abs(e.x - to.x) + Math.abs(e.y - to.y) < q.distance - 32) return;
  spawnFx('burst_big', e.x, e.y - 24);
  e.x = q.x; e.y = q.y; e.vx = e.vy = 0; e.vd = undefined;
  e.face = Math.sign(to.x - q.x) || e.face;
  spawnFx('burst_big', e.x, e.y - 24);
}
// The safety valve of a fight that must be finished: a foe that has been neither near him, nor struck, nor closing on
// him (or on what it raids) for ten seconds is shut in somewhere, or across a gap it cannot cross: it is put out, and the
// one that matters is set down near him instead.
export function valve(S) {
  const p = G.player;
  for (const e of S.foes) {
    if (gone(e)) continue;
    const to = e.goal && !e.goal.dead ? e.goal : p, d = Math.abs(e.x - to.x) + Math.abs(e.y - to.y);
    if (e.vd === undefined || e.flash > 0 || d < e.vd - 32) { e.vd = d; e.seenT = G.tick; continue; }
    const idle = G.tick - (e.seenT ?? G.tick);
    if (idle < 90) continue;
    const wall = blocked(e, to);
    if (!wall && Math.abs(e.x - to.x) < 220 && Math.abs(e.y - to.y) < 140) {
      e.vd = d; e.seenT = G.tick; continue;
    }
    if (idle < STUCK) {
      if ((wall || idle >= 180) && idle % 15 === 0) regroup(S, e, to, d);
      continue;
    }
    e.seenT = G.tick; e.vd = undefined;
    if (e.marked) { const at = place(S, { kind: e.kind, x: p.x + (p.x < G.rw / 2 ? 150 : -150), y: p.y }); if (at) { spawnFx('burst_big', e.x, e.y - 24); e.x = at.x; e.y = at.y; e.vx = e.vy = 0; e.mv = null; spawnFx('burst_big', e.x, e.y - 24); } }
    else clearFoe(e);
  }
}
// a set of foes still to come out (a wave, the late): each as soon as there is a fair place for it
export function pour(S, lv, opt, every = 22, got = null) { const q = S.pour; if (!q || !q.length || S.t % every) return; const o = q.shift(); if (!call(S, { ...o, opt: { ...(o.opt || {}), ...(opt || {}) } }, lv, TELL, (e) => got && got(e, o))) requeue(q, o); }
// one that found no fair place goes to the back of the line; one that has found none for ~15 seconds is let go, so a
// room is never held shut by a foe that cannot come out (the count would wait on it for ever)
const requeue = (q, o) => { o.tries = (o.tries || 0) + 1; if (o.tries < 40) q.push(o); };

// ---- what a scenario stands in the room: bells, a thing to keep, nests, ward stones, the place to reach
// o: { k, x, y (its foot, or with top: the point it hangs from), ref (a library piece of the room's area), ... }
function setObjs(d, live, rec) {
  const theme = G.room.theme, L = [];
  const put = (o) => { L.push(o); if (o.ref) kitPic(o.ref, theme); if (o.broke) kitPic(o.broke, theme); return o; };   // the pictures start to load now
  if (d.type === 'kindle') for (const f of fires()) { f.cold = live; f.heat = 0; }
  if (d.type === 'toll') for (const b of d.bells || []) put({ k: 'bell', x: b.x, y: b.y, top: !!b.top, ref: b.ref || d.ref, w: b.w, h: b.h, rung: false, t: 999 });   // (w, h: one the room's painter has painted, with no picture of its own)
  if (d.type === 'ward' && d.keep) { const k = put({ k: 'keep', ...d.keep, max: d.keep.hp || 12, t: 0, out: !live && (rec === 2 || rec === 3) }); if (k.light) G.lights.push({ x: k.x, cy: k.y - k.light, big: true, ent: k }); }
  if (d.type === 'nests') for (const [x, y] of d.nests || []) put({ k: 'nest', x, y, ref: d.ref, broke: d.broke, hp: d.hp || 4, max: d.hp || 4, broken: !live && !!rec, t: 0, kids: [] });
  if (d.type === 'sigils' && live) for (const [x, y] of d.stones || []) put({ k: 'stone', x, y, ref: d.ref, hp: d.hp || 3, max: d.hp || 3, t: irnd(0, 60) });
  G.sobj = L;
}
// a thing's body in the room, [x, y, w, h], from its picture's size and anchor
export function objBox(o) {
  const m = o.ref && kitMeta(o.ref, G.room.theme), w = m ? m.w : o.w || 24, h = m ? m.h : o.h || 32, a = (m && m.anchor) || [w >> 1, h];
  return [o.x - a[0], o.top ? o.y : o.y - a[1], w, h];
}
// a blow of his on a thing of the scenario's: the blade's box this tick (once a swing; a heavy one counts twice) or a shot
// in flight (once a shot)
export function struck(o) {
  const p = G.player, ab = attackBox(p), bx = objBox(o), id = o.key || o;   // (key: what is counted as struck, for a box made anew each tick)
  if (ab && p.atk && !p.atk.hits.has(id) && overlap(ab, bx)) { p.atk.hits.add(id); return p.atk.cls === 'heavy' ? 2 : 1; }
  for (const s of G.shots || []) {
    if (s.dead || !s.hits || s.hits.has(id)) continue; const r = s.r || 5, l = s.long || 0;
    if (overlap([s.x - r - l, s.y - r, r * 2 + l * 2, r * 2], bx)) { s.hits.add(id); if (s.once) s.dead = true; return 1; }
  }
  return 0;
}

// ---- the marks (src/marks.js): { x, y: the middle of the thing, top: where the point of its mark stands (three pixels
// over the top of what is painted, two over any bar of its own), k: 'kill' | 'do', main: the one that matters, on: only
// while it is in sight (what keeps coming, in a kind whose goal is something else) }
export function foeTop(e) {   // the head of what is painted (a crest, a plume, a crescent): its height over its feet eased so a frame's bob does not jitter it, the body itself followed exactly (a drop, a hop, a step back)
  const h = e.y - (topOf(e) ?? (e.fam ? foeBox(e)[1] : e.y - zst(e).h));
  if (e.markT !== G.tick) { e.markH = e.markH === undefined ? h : e.markH + Math.max(-2, Math.min(2, h - e.markH)); e.markT = G.tick; }
  return e.y - e.markH;
}
export const foeMark = (e, o = {}) => { const top = foeTop(e), bx = e.fam ? foeBox(e) : [e.x - 8, top, 16, e.y - top]; return { x: e.x, y: (top + e.y) / 2, top: top - 3, bx, k: o.k || 'kill', main: !!o.main, on: !!o.on }; };
// not yet out (climbing from the earth, or gone to mist): no mark hangs over the place it will be
const unseen = (e) => (e.state === 'rise' && (e.harmless || !e.fam)) || e.state === 'vanish';
// every foe of it still standing (on: those that keep coming are marked only in sight)
// (k 'minor': the escort of the one that matters, a small dark barb in sight and nothing off it)
export const foeMarks = (S, on = null, k = 'kill') => S.foes.filter((e) => !gone(e) && !e.marked && !unseen(e)).map((e) => foeMark(e, { k, on: on === true || (on === null ? false : !!(e.trickle || e.kid)) }));
export const objMark = (o, main = false) => { const b = objBox(o); let top = b[1] - 3; if (o.k === 'keep' && G.scen && G.scen.keep === o) top = b[1] - 11; else if (o.k === 'nest' && o.hp < o.max) top = b[1] - 9; return { x: b[0] + b[2] / 2, y: b[1] + b[3] / 2, top, k: 'do', main }; };
const BRAZIER_H = 30, CANDLE_H = 38;   // the props' heights (assets/art.json: the brazier, the candlestand and its flame)
const fireMark = (f) => ({ x: f.x, y: f.y - 15, top: f.heat > 0 ? f.y - 43 : f.y - BRAZIER_H - 3, k: 'do' });
const secs = (d, S) => Math.max(0, Math.ceil((d.time - S.t) / 60));
const flameMark = (f) => ({ x: f.x, y: f.y, top: f.y - 12, k: 'do', main: true });
const tellMarks = (S) => S.tells.filter((q) => !q.soft).map((q) => ({ x: q.x, y: q.y - 20, top: q.y - (q.air ? 14 : 30), k: 'kill' }));   // where a wave will come out, at the edge of the view when it is off it

// ---- the kinds. start(S, d, lv) when it springs; tick(S, d, lv) every tick it runs (it sets G.note: { text, tally,
// timer, do, kill, bar, barK }); marks(S): what is left to deal with; draw(S, ctx, cx, cy): what of it is drawn behind him
const KIND = {
  ambush: {
    tick(S, d, lv) {
      const n = d.waves.length; valve(S);
      if (S.cap && gone(S.cap)) return finish(S);   // their captain is down: the rest break and run
      if (S.pour && S.pour.length) pour(S, lv, null, 14, (e, o) => { if (o.cap) { S.cap = e; e.marked = true; } });
      else if (!coming(S) && S.t > (S.wave < 0 ? 24 : 60)) {   // a breath, and the next of them
        if (++S.wave >= n) return finish(S);
        let q = d.waves[S.wave].map((o) => ({ ...o })); S.t = 1; if (S.wave) sfx('rise');
        if (n > 1 && S.wave === n - 1) { const c = q.find((o) => o.elite) || q[0]; q = [...q.filter((o) => o !== c), { ...c, elite: true, cap: true }]; G.banner = { text: d.lastTitle || 'THE GREAT ONE COMES', sub: d.lastText || 'PUT IT DOWN, AND THE REST WILL BREAK.', t: 0 }; G.shake = Math.max(G.shake, 4); }
        S.pour = q;
      }
      const w = Math.min(n, Math.max(1, S.wave + 1));
      G.note = S.cap ? { text: d.lastNote || 'KILL THE MARKED CAPTAIN', bar: [S.cap.hp, S.cap.hpMax], barK: 'kill' } : { text: d.note || 'DEFEAT THE ATTACKERS', tally: 'WAVE ' + w + ' OF ' + n, kill: coming(S) + (S.pour ? S.pour.length : 0) };
    },
    marks: (S) => [...tellMarks(S), ...(S.cap && !gone(S.cap) ? [foeMark(S.cap, { main: true })] : []), ...foeMarks(S, S.cap ? true : false, S.cap ? 'minor' : 'kill')],
  },
  vigil: {
    start(S, d) {   // the light he keeps: on the widest floor its foes come to, not far from him
      const p = G.player, zone = d.zone ? [d.zone[0] * TILE + 40, (d.zone[2] + 1) * TILE - 40] : [60, G.rw - 60], at = (q, w) => { const r = runOf(q[0], q[1]); if (!r) return null; const a = Math.max(r[0] + 70, zone[0]), b = Math.min(r[1] - 70, zone[1]); if (a > b) return null; const x = Math.max(a, Math.min(b, q[0])), y = floorAt(x, r[2] - 40, r[2] + 40); return y === null ? null : { x, y, v: Math.min(460, r[1] - r[0]) + w - Math.abs(x - p.x) * 0.35 - Math.abs(y - p.y) * 2 }; };
      const L = (d.light ? [at(d.light, 9e3)] : []).concat([[p.x + 90, p.y], [p.x - 90, p.y], ...d.points].map((q) => at(q, 0))).filter(Boolean).sort((a, b) => b.v - a.v)[0] || { x: p.x, y: p.y };
      S.lamp = { k: 'lamp', x: L.x, y: L.y, ref: d.lamp || 'boneyards:scenery/sf_grave_lantern', out: false, t: 0 }; kitPic(S.lamp.ref, G.room.theme); (G.sobj || (G.sobj = [])).push(S.lamp); G.lights.push({ x: L.x, cy: L.y - 18, big: true, ent: S.lamp });
      S.r = S.rMax = d.r || 132; S.stood = 0;
    },
    tick(S, d, lv) {
      const p = G.player, L = S.lamp, inn = Math.abs(p.x - L.x) < S.r && Math.abs(p.y - L.y) < 90, left = d.time - S.stood; S.inn = inn;
      if (S.kills > (S.fed || 0)) { S.r = Math.min(S.rMax, S.r + 22 * (S.kills - (S.fed || 0))); S.fed = S.kills; L.t = 24; sfx('candle'); motes(L.x, L.y - 16, 5, ['#f7d868', '#fff6c4']); }   // what falls feeds it
      if (L.t > 0) L.t--; if (inn) S.stood++; S.r -= inn ? 0.085 : 0.15;
      if (left === 420 && !S.last) { S.last = true; S.r = S.rMax; sfx('toll'); G.shake = Math.max(G.shake, 4); G.banner = { text: 'THE LAST STROKES', sub: 'THEY ALL COME NOW.', t: 0 }; }
      keepers(S, d, lv, S.last ? 0.55 : 1 - 0.3 * (S.stood / d.time)); if (S.t % 300 === 0 && !S.last) sfx('toll'); if (S.last && inn && left % 60 === 0) sfx('tick');
      if (S.stood >= d.time) { sfx('toll'); return finish(S); }
      if (S.r < 18) { L.out = true; spawnFx('dust', L.x, L.y - 16); return lose(S, d.lost || 'THE LIGHT IS OUT', d.lostSub || 'IT WILL BURN AGAIN WHEN YOU COME BACK.'); }
      G.note = { text: inn ? d.note || 'STAND IN THE LIGHT. THE SLAIN FEED IT.' : 'BACK TO THE LIGHT', timer: Math.ceil(left / 60), bar: [S.r - 18, S.rMax - 18] };
    },
    marks: (S) => [...(S.inn === false ? [{ x: S.lamp.x, y: S.lamp.y - 14, top: S.lamp.y - 34, k: 'do', main: true }] : []), ...foeMarks(S, true)],   // nothing to find: what comes is only marked in sight
  },
  snuff: {
    start(S) { S.all = candles().filter((c) => !c.broken); for (const c of S.all) c.off = false; S.n = S.all.length; S.sent = 0; S.nextF = 360; },
    tick(S, d, lv) {
      keepers(S, d, lv); const top = (c) => c.y - (c.fy ?? 29) - 5;
      for (const c of S.all) if (c.broken && !c.off) { c.off = true; S.nextF = Math.max(S.nextF, S.t + 150); for (const e of S.foes) if (!gone(e) && Math.abs(e.x - c.x) < 110 && Math.abs(e.y - c.y) < 90) { e.stun = Math.max(e.stun || 0, 44); e.flash = 5; } }   // its keepers reel as it goes out
      const lit = S.all.filter((c) => !c.broken), dead = S.all.filter((c) => c.broken), f = S.flame, p = G.player;
      if (!f && lit.length && dead.length && S.sent < (d.sparks ?? 4) && S.t > S.nextF) {   // the ward mends itself: a lit one sends a spark over to a dead one
        const far = (c) => Math.abs(c.x - p.x) + Math.abs(c.y - p.y), from = lit.slice().sort((a, b) => far(b) - far(a))[0], to = dead.slice().sort((a, b) => Math.abs(a.x - from.x) + Math.abs(a.y - from.y) - Math.abs(b.x - from.x) - Math.abs(b.y - from.y))[0];
        S.sent++; S.flame = { from, to, x: from.x, y: top(from), w: 20, h: 22, t: 0 }; sfx('cast'); spawnFx('spark', from.x, top(from));
      } else if (f) {
        f.t++; const dx = f.to.x - f.x, dy = top(f.to) - f.y, l = Math.hypot(dx, dy) || 1, sp = f.t < 30 ? 0.35 : 1.25; f.x += (dx / l) * sp; f.y += (dy / l) * sp;
        if (struck({ ...f, x: f.x, y: f.y + 11, key: f })) { S.flame = null; sfx('hiss'); spawnFx('burst_big', f.x, f.y); if (!f.from.broken) breakCandle(f.from); S.nextF = S.t + 420; }   // cut down in the air it is gone, and the one that sent it goes out with it
        else if (l < 4 || !f.to.broken) { f.to.broken = false; f.to.off = false; S.flame = null; sfx('candle'); spawnFx('spark', f.to.x, top(f.to)); S.nextF = S.t + (lit.length < 3 ? 300 : 420); }
      }
      G.note = { text: S.flame ? 'CUT DOWN THE SPARK' : d.note || 'PUT OUT THE CANDLES', do: lit.length };
      if (!lit.length) finish(S);
    },
    marks: (S) => [...(S.flame ? [flameMark(S.flame)] : []), ...(S.all || []).filter((c) => !c.broken).map((c) => ({ x: c.x, y: c.y - 20, top: c.y - CANDLE_H - 3, k: 'do' })), ...foeMarks(S, true)],
  },
  hunt: {
    start(S, d) { S.next = S.t + (d.every || 120); S.traps = []; S.runs = 0; },
    tick(S, d, lv) {
      if (!S.mark) { const m = mark(S, d, lv, { noCall: true }); if (m) for (const o of d.guard || []) bring(S, guardAt(o, m), lv); else return; }   // (he stands as soon as there is a fair place for him)
      const m = S.mark, p = G.player, time = d.time || 4500; valve(S);
      if (gone(m)) { sfx('toll'); return finish(S); }   // the colours fall: every man of them breaks and runs
      if (!S.waver && m.hp <= m.hpMax * 0.5) { waver(S, m); S.flee = 40; }
      else if (S.runs === 1 && m.hp <= m.hpMax * 0.22 && !S.run && !S.flee) S.flee = 20;
      if (S.flee > 0 && --S.flee === 0) { S.run = { dir: Math.sign(m.x - p.x) || 1, t: 0, n: 280, far: m.x }; S.runs++; m.state = 'idle'; sfx('dash'); }
      if (S.run) flight(S, m, p);
      for (const q of S.traps) { q.t++; if (p.onGround && Math.abs(q.x - p.x) < 9 && Math.abs(q.y - p.y) < 6 && !(p.inv > 0)) { q.dead = true; hurtPlayer(0, q.x, { share: 0.05 }); spawnFx('spark', q.x, q.y - 3); } else if (struck({ ...q, key: q })) { q.dead = true; sfx('clank'); spawnFx('spark', q.x, q.y - 4); } if (q.t > 900) q.dead = true; }
      S.traps = S.traps.filter((q) => !q.dead);
      if (!S.waver) trickle(S, d, lv, d.points, { max: (d.max || 3) + 1 });
      const left = time - S.t; if (left <= 0) { spawnFx('burst_big', m.x, m.y - 26); return lose(S, d.lost || 'THE QUARRY IS AWAY', d.lostSub || 'IT WILL STAND HERE AGAIN.'); }
      if (left <= 600 && left % 60 === 0) sfx('tick');
      G.note = { text: S.run ? 'RUN IT DOWN' : d.note || 'CUT DOWN THE MARKED ONE', bar: [m.hp, m.hpMax], barK: 'kill', ...(left < 1200 ? { timer: Math.ceil(left / 60) } : {}) };
    },
    marks: (S) => [...(S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []), ...foeMarks(S, true, 'minor')],   // the hunted man stands out of his escort
    draw(S, ctx, cx, cy) { for (const q of S.traps || []) { const x = Math.round(q.x - cx), y = Math.round(q.y - cy); px(ctx, x - 4, y - 2, 9, 2, INK); px(ctx, x - 3, y - 2, 2, 1, IRON[3]); px(ctx, x + 1, y - 2, 3, 1, IRON[3]); px(ctx, x - 1, y - 5, 2, 4, '#5d6c88'); px(ctx, x - 1, y - 6, 1, 2, '#93a3b8'); px(ctx, x + 3, y - 3, 1, 1, '#93a3b8'); } },
  },
  kindle: {
    start(S) { S.n = fires().length; S.next = S.t + 50; S.brand = 0; },
    tick(S, d, lv) {
      const p = G.player, cold = fires().filter((f) => f.cold), hit = S.hitNow || p.state === 'hurt'; valve(S);   // (one that cannot reach him, stood by a cold brazier, would smother it for good)
      const by = p.onGround && fires().find((f) => !f.cold && Math.abs(f.x - p.x) < 20 && Math.abs(f.y - p.y) < 10);
      if (by && S.brand < BRAND - 30) { if (S.brand <= 0) { sfx('candle'); spawnFx('spark', p.x, p.y - 40); } S.brand = BRAND; }   // from a fire that burns he takes a brand, and with it the next one catches at once
      else if (S.brand > 0) { S.brand--; if (hit) { S.brand = 0; sfx('hiss'); spawnFx('dust', p.x, p.y - 36); } }   // a blow puts it out
      const at = p.onGround && !p.atk && !p.dead && !hit ? cold.find((f) => Math.abs(f.x - p.x) < 22 && Math.abs(f.y - p.y) < 10) : null;
      const near = at && S.foes.some((e) => !gone(e) && Math.abs(e.x - at.x) < SMOTHER && Math.abs(e.y - p.y) < 24 && e.ground !== false && !(e.stun > 0) && !(e.reel > 0) && e.state !== 'hurt' && e.state !== 'rise');   // only one on his own footing and able to strike smothers it
      const hold = !!at && rawHeld('up') && !near;
      if (hit && S.at) { S.at.heat = 0; spawnFx('dust', S.at.x, S.at.y - 26); }   // a blow knocks the tinder out of his hands
      for (const f of cold) if (f !== at || !hold) f.heat = Math.max(0, (f.heat || 0) - 1);
      S.at = at; root(hold);
      if (at) {
        if (near) G.prompt = { x: at.x, y: at.y - 30, text: 'THE DARK IS TOO NEAR' };
        else if (!hold) G.prompt = { x: at.x, y: at.y - 30, text: 'HOLD ↑ TO KINDLE' };
        else { p.vx = 0; at.heat = (at.heat || 0) + (S.brand > 0 ? 5 : 1); if (S.t % 8 === 1) { spawnFx('spark', at.x + irnd(-5, 5), at.y - 24); sfx('tick'); } if (at.heat >= KINDLE) { light(S, at); S.brand = BRAND; root(false); } }
      }
      const left = fires().filter((f) => f.cold);
      if (!left.length) return finish(S);   // the last is lit: what came out of the dark goes back into it
      // the dark comes out beside the cold ones: never at the one he is lighting, nor where a lit one keeps it back
      const lit = fires().filter((f) => !f.cold), pts = [];
      for (const f of left) for (const dx of [-48, 48]) { const x = f.x + dx; if (Math.abs(x - p.x) < 160 && Math.abs(f.y - p.y) < 100) continue; if (lit.some((l) => Math.abs(l.x - x) < 100 && Math.abs(l.y - f.y) < 80)) continue; if (floorAt(x, f.y - 30, f.y + 30, false) !== null) pts.push([x, f.y]); }
      trickle(S, d, lv, pts, { every: Math.round((d.every || 100) * (1 + lit.length * 0.25)), max: left.length === 1 ? 2 : d.max || 3 });
      G.note = S.brand > 0 ? { text: 'CARRY THE FIRE TO THE NEXT', do: left.length, bar: [S.brand, BRAND] } : { text: d.note || 'KINDLE THE BRAZIERS', do: left.length };
    },
    marks: (S) => [...fires().filter((f) => f.cold && f !== S.at).map(fireMark), ...foeMarks(S, true)],   // (not on the one in his hands)
    draw(S, ctx, cx, cy) {   // the brand in his hand, held up behind his shoulder
      if (!(S.brand > 0)) return; const p = G.player, x = Math.round(p.x - p.face * 11 - cx), y = Math.round(p.y - 44 - cy), P = ART.atlases.props.anims; if (S.brand < 90 && (G.tick >> 2) & 1) return;
      for (let i = 0; i < 12; i++) px(ctx, x + Math.round((p.face * i) / 3), y + i, 2, 1, i & 1 ? '#45271a' : '#653c22'); draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick)[0]], x + 1, y + 2);
    },
  },
  toll: {
    start(S) { S.next = S.t + 60; S.bare = 0; },
    tick(S, d, lv) {
      const bells = objs('bell');
      for (const b of bells) if (!S.late && (!b.rung || b.t > 200) && struck(b)) ring(S, b);
      const bare = S.t < S.bare || S.late; for (const e of S.foes) if (!gone(e)) { if (e.warded && bare) { e.flash = 5; spawnFx('spark', e.x, e.y - 30); } e.warded = !bare; }   // what the night sends cannot be hurt but while a bell is sounding
      if (S.bare && S.t === S.bare) sfx('deny');
      if (S.late) { pour(S, lv, null, 8); valve(S); G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: coming(S) + S.pour.length }; if (!coming(S) && !S.pour.length && S.t > S.lateT + 60) finish(S, true); return; }
      const left = bells.filter((b) => !b.rung);
      if (!left.length) return finish(S);   // the last knell lays the rest
      if (S.t >= d.time) {   // the hour is struck first: what the bells kept out comes in all at once
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE HOUR IS STRUCK', t: 0 };
        S.pour = (d.late || []).map((o) => ({ ...o })); return;
      }
      trickle(S, d, lv, d.points, { every: Math.round((d.every || 100) * (1 + (bells.length - left.length) * 0.2)) });
      if (d.time - S.t <= 600 && S.t % 60 === 0) sfx('tick');
      G.note = { text: bare && alive(S) ? 'STRIKE WHILE THE BELL SOUNDS' : d.note || 'RING THE BELLS', timer: secs(d, S), do: left.length, ...(bare ? { bar: [S.bare - S.t, BARE] } : alive(S) ? { tally: 'THEY ARE WARDED' } : {}) };
    },
    marks: (S) => (S.late ? [...tellMarks(S), ...foeMarks(S, false)] : [...objs('bell').filter((b) => !b.rung).map((b) => objMark(b)), ...foeMarks(S, true, S.t < S.bare ? 'kill' : 'minor')]),
    draw(S, ctx, cx, cy) { if (!S.late) for (const e of S.foes) if (!gone(e) && e.warded) wardRing(ctx, e, cx, cy, 14); },
  },
  ward: {
    start(S, d) { S.keep = objs('keep')[0] || null; if (S.keep) { S.keep.out = false; S.keep.hp = S.keep.max; S.goal = { x: S.keep.x, y: S.keep.y, w: S.keep.reach || 28, hit: (e) => hurtKeep(S, e), dead: false }; } },
    tick(S, d, lv) {
      const k = S.keep, p = G.player, n = d.waves.length; if (!k) return finish(S);
      if (k.hp <= 0) { k.out = true; root(false); return lose(S, d.lost || 'IT IS LOST'); }
      valve(S); pour(S, lv, { goal: S.goal }, 26);   // never out of the door he came by, nor at his elbow: the nearest fair place, or a moment later
      const busy = coming(S) || (S.pour && S.pour.length); S.lull = busy ? 0 : (S.lull || 0) + 1;
      if (!busy && S.lull > (S.wave < 0 ? 40 : 110)) {
        if (++S.wave >= n) return finish(S);
        S.pour = d.waves[S.wave].map((o) => ({ ...o })); S.t = 1; if (S.wave) sfx('rise'); if (n > 1 && S.wave === n - 1 && !S.pour.some((o) => o.elite)) { S.pour[0].elite = true; S.pour[0].life = 1.8; }   // the last of them, the fewest, bring one that is heavier
      }
      if (S.wave >= n - 1 && !busy && S.lull > 20) return finish(S);
      // it calls for his help once: with a third of it left it flares and throws them back; and between two waves he may mend it
      if (!S.flared && k.hp <= k.max / 3) { S.flared = true; sfx('orbBurst'); G.shake = Math.max(G.shake, 6); spawnFx('burst_big', k.x, objBox(k)[1] + 10); k.flare = 40; for (const e of S.foes) if (!gone(e) && Math.abs(e.x - k.x) < 240 && Math.abs(e.y - k.y) < 100) shove(e, k.x, 30, 90); }
      const by = p.onGround && !p.atk && Math.abs(p.x - k.x) < 34 && Math.abs(p.y - k.y) < 14, foe = S.foes.some((e) => !gone(e) && Math.abs(e.x - k.x) < 170 && Math.abs(e.y - k.y) < 90), can = by && !foe && k.hp < k.max && !S.hitNow, hold = can && rawHeld('up'); root(hold);
      if (hold) { p.vx = 0; S.mend = (S.mend || 0) + 1; if (S.mend % 24 === 0) { k.hp = Math.min(k.max, k.hp + 1); sfx('anvil'); spawnFx('spark', k.x + irnd(-8, 8), objBox(k)[1] + irnd(4, 24)); } }
      else if (can) G.prompt = { x: k.x, y: k.y - 30, text: '↑ MEND IT' };
      G.note = { text: d.note || 'KEEP IT WHOLE', tally: 'WAVE ' + Math.min(n, Math.max(1, S.wave + 1)) + ' OF ' + n, kill: coming(S) + (S.pour ? S.pour.length : 0), bar: [k.hp, k.max] };
    },
    marks: (S) => [...tellMarks(S), ...(S.keep && S.keep.hp > 0 ? [objMark(S.keep, true)] : []), ...foeMarks(S, false)],
  },
  nests: {
    tick(S, d, lv) {
      const N = objs('nest'), ripe = d.ripe || 1500;
      for (const n of N) if (!n.broken) { n.t++; n.age = (n.age || 0) + 1; const h = struck(n); if (h) { n.age = Math.max(0, n.age - 420); hurtNest(n, h); } }   // a blow sets it back
      const whole = N.filter((n) => !n.broken);
      if (!whole.length) {
        if (d.last && !S.last) {   // the last nest broken: what it bred dies with it, and their king comes out alone
          if (!S.bred) { S.bred = true; S.tells = []; for (const e of S.foes) if (!gone(e)) clearFoe(e); }
          if (!S.tells.length) call(S, { ...d.last, ...(S.burst ? { elite: true, life: 1 + 0.35 * S.burst } : {}) }, lv, TELL + 20, (k) => {   // (as soon as there is a fair place for it); each brood that hatched has fed it
            k.marked = true; S.last = k; G.banner = { text: d.lastTitle || 'THEIR KING', ...(S.burst ? { sub: 'IT HAS FED WELL.' } : {}), t: 0 }; sfx('rise'); G.shake = Math.max(G.shake, 4); });
          G.note = { text: d.lastNote || 'SLAY WHAT IS LEFT' }; return;
        }
        if (!d.last || gone(S.last)) return finish(S);   // the king falls: whatever is left of his brood goes with him (finish culls)
        valve(S); G.note = { text: d.lastNote || 'SLAY WHAT IS LEFT', bar: [S.last.hp, S.last.hpMax], barK: 'kill' }; return;
      }
      const every = (d.every || 150) * (whole.length === 1 ? 2 : 1);   // the last breeds at half the rate
      for (const n of whole) {
        n.kids = n.kids.filter((e) => !gone(e));
        if (n.age >= ripe) {   // left alone it ripens and bursts: a brood at once, and their king the fatter for it
          n.broken = true; S.burst = (S.burst || 0) + 1; const b = objBox(n); sfx('gore'); G.shake = Math.max(G.shake, 5); spawnFx('burst_big', n.x, b[1] + b[3] / 2); debris(n.x, b[1] + b[3] / 2, 16, ['#45271a', '#653c22', '#8a5a30', '#3b2010']);
          for (let i = 0; i < 3; i++) call(S, { kind: pick(d.pool), x: n.x + (i - 1) * 36, y: n.y, trickle: true, opt: { noSpoils: true } }, lv, 20 + i * 10); continue;
        }
        if (n.t >= (n.next ?? 40) && n.kids.length < (d.brood || 2) && coming(S) < (d.max || 6) && clear(S, n.x, n.y)) { n.next = n.t + every; n.hurt = 8; call(S, { kind: pick(d.pool), x: n.x, y: n.y, trickle: true, opt: { noSpoils: true } }, lv, 26, (e) => n.kids.push(e)); }   // (while he stands at it nothing gets out)
      }
      const old = whole.reduce((a, n) => Math.max(a, n.age), 0);
      G.note = { text: old > ripe * 0.7 ? 'ONE IS ABOUT TO HATCH' : d.note || 'BREAK THE NESTS', do: whole.length };   // (what they breed is not the goal: no count of it)
    },
    marks: (S) => { const N = objs('nest').filter((n) => !n.broken), old = N.reduce((a, n) => (n.age > (a ? a.age : (S.def.ripe || 1500) * 0.6) ? n : a), null); return [...N.map((n) => objMark(n, n === old)), ...tellMarks(S), ...(S.last && !gone(S.last) ? [foeMark(S.last, { main: true })] : [])]; },   // the casks and their king; the brood is only in the way
  },
  sigils: {
    start(S, d) { S.next = S.t + (d.every || 140); },
    tick(S, d, lv) {
      if (!S.mark) { const m = mark(S, d, lv); if (m) { m.warded = true; for (const o of d.guard || []) bring(S, guardAt(o, m), lv); } else return; }
      const m = S.mark, p = G.player; valve(S);
      if (gone(m)) return finish(S);
      const up = objs('stone').filter((s) => !s.broken), turn = d.turn || 300;   // the light goes round them: only the one that burns can be broken
      if (up.length && (!S.lit || S.lit.broken || (up.length > 1 && ++S.litT > turn))) {
        const far = (s) => Math.abs(s.x - p.x) + Math.abs(s.y - p.y) * 2, was = S.lit, L = up.filter((s) => s !== was || up.length === 1); S.lit = was && !was.broken ? L[(up.indexOf(was) + 1) % L.length] || L[0] : L.sort((a, b) => far(a) - far(b))[0]; S.litT = 0; sfx('orbChime'); const b = objBox(S.lit); spawnFx('spark', S.lit.x, b[1] + 6);
      }
      for (const s of up) { const h = struck(s); if (!h) continue; if (s === S.lit) hurtStone(s, h); else { sfx('deny'); spawnFx('spark', s.x, objBox(s)[1] + 14); } }
      if (up.some((s) => s.broken)) { m.stun = Math.max(m.stun || 0, 60); m.flash = 6; }
      if (up.some((s) => !s.broken)) { m.warded = true; trickle(S, d, lv, d.points, { max: (d.max || 2) + 1 }); G.note = { text: d.note || 'BREAK THE WARD STONES', tally: up.length > 1 ? 'ONLY WHILE ONE BURNS' : undefined, do: up.filter((s) => !s.broken).length }; return; }
      if (m.warded) { m.warded = false; m.stun = Math.max(m.stun || 0, 100); sfx('orbBurst'); G.shake = Math.max(G.shake, 5); spawnFx('burst_big', m.x, m.y - 30); motes(m.x, m.y - 10, 18, ['#c995ff', '#9a57d8', '#c2e2ff']); }   // the ward falls with the last stone
      G.note = { text: d.killNote || 'CUT DOWN THE MARKED ONE', bar: [m.hp, m.hpMax], barK: 'kill' };
    },
    marks: (S) => { const up = objs('stone').filter((s) => !s.broken); return [...up.filter((s) => s === S.lit).map((s) => objMark(s, true)), ...(!up.length && S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []), ...foeMarks(S, true, 'minor')]; },
  },
  flight: {
    start(S, d) {   // the far place: the one farthest from where he came in; its door stands gold and open until the bell
      const far = (g) => Math.abs(g.x - S.x0) + Math.abs(g.y - S.y0), g = (d.goals || []).slice().sort((a, b) => far(b) - far(a))[0]; S.more = 0;
      if (!g) return; const dist = (o) => Math.abs(o.x + o.w / 2 - g.x) + Math.abs(o.y + o.h - g.y), door = G.room.doors.slice().sort((a, b) => dist(a) - dist(b))[0];
      S.goal = { k: 'goal', w: 40, ...g, t: 0, door: door && dist(door) < 160 ? door : null }; (G.sobj || (G.sobj = [])).push(S.goal);
      S.sand = (d.sands || []).map(([x, y]) => ({ x, y: (floorAt(x, y - 60, y + 60) ?? y) - 26 })).filter((q) => Math.abs(q.x - S.x0) > 100);   // sand for the glass, set where it costs him a climb
    },
    tick(S, d, lv) {
      const g = S.goal, p = G.player; if (!g) return finish(S);
      if (S.late) { pour(S, lv, null, 8); valve(S); G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: coming(S) + S.pour.length }; if (!coming(S) && !S.pour.length && S.t > S.lateT + 60) finish(S, true); return; }
      g.t++; const left = d.time + S.more - S.t;
      for (const q of S.sand) if (!q.got && Math.abs(q.x - p.x) < 16 && Math.abs(q.y - (p.y - 26)) < 34) { q.got = true; S.more += 300; sfx('get'); spawnFx('spark', q.x, q.y); motes(q.x, q.y, 6, ['#f7d868', '#fff6c4', '#d9a633']); number(q.x, q.y - 14, '+5 SECONDS', '#f7d868'); }
      if (Math.abs(p.x - g.x) < g.w / 2 && Math.abs(p.y - g.y) < 28) { S.purse = Math.min(12, Math.floor(left / 120)); return finish(S); }   // what is left in the glass is paid him in coin
      if (left <= 0) {
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE BELL HAS GONE', t: 0 }; g.gone = true; g.door = null;
        S.pour = (d.late || []).map((o) => ({ ...o })); return;
      }
      // harried from ahead, between him and the place, but never in the last stretch
      const dir = Math.sign(g.x - p.x) || 1, pts = (d.points || []).filter(([x]) => Math.sign(x - p.x) === dir && Math.abs(x - p.x) > 150 && Math.abs(x - g.x) > 200);
      trickle(S, d, lv, pts);
      if (left <= 600 && left % 60 === 0) sfx('tick');
      G.note = { text: d.note || 'REACH THE FAR DOOR', timer: Math.ceil(left / 60) };
    },
    marks: (S) => (S.late ? [...tellMarks(S), ...foeMarks(S, false)] : [...(S.goal ? [{ x: S.goal.x, y: S.goal.y - 30, top: S.goal.y - 66, k: 'do', main: true }] : []), ...(S.sand || []).filter((q) => !q.got).map((q) => ({ x: q.x, y: q.y, top: q.y - 12, k: 'do', on: true })), ...foeMarks(S, true)]),
    draw(S, ctx, cx, cy) { if (!S.late) for (const q of S.sand || []) if (!q.got) glass(ctx, q.x - cx, q.y - cy + (still() ? 0 : Math.round(Math.sin((G.tick + q.x) * 0.06) * 2))); },
  },
};
// the hunted man runs for it: away from him along his floor, over what is in the way and, cut off, over his head; behind
// him he strews caltrops. He is blown when he has run his course, or has nowhere left to go, and turns at bay.
function flight(S, m, p) {
  const R = S.run, dx = p.x - m.x, close = Math.abs(p.y - m.y) < 50 && Math.abs(dx) < 46, ahead = Math.sign(dx) === R.dir; R.t++;
  if (m.flash > 4 && R.t > 20) R.slow = 26;   // a blow on the run breaks his stride
  const hop = m.pv === undefined && close && (ahead || R.wall) && R.t > 8 ? 4.6 : 0; if (hop && R.wall) { R.dir = -R.dir; R.wall = false; }
  const r = lead(m, R.dir * (R.slow > 0 ? 0.7 : 1.85) * (hop ? 1.25 : 1), { hop }); if (R.slow > 0) R.slow--;
  if (r && m.pv === undefined) { if (!R.wall) { R.wall = true; m.face = -R.dir; } if (Math.abs(dx) > 200 || R.t > 150) R.t = R.n; }
  if (R.t % 46 === 0 && !r && m.pv === undefined && Math.abs(dx) > NEAR && S.traps.length < 6) { S.traps.push({ x: m.x, y: m.y, w: 12, h: 8, t: 0 }); spawnFx('spark', m.x, m.y - 4); }
  if (R.t >= R.n && m.pv === undefined) { S.run = null; m.state = 'idle'; lead(m, 0); m.stun = 80; m.face = Math.sign(dx) || 1; sfx('groan'); spawnFx('dust', m.x, m.y, { front: false }); G.banner = { text: S.def.bay || 'AT BAY', t: 0 }; }
}
// thrown back from a thing at x: stunned, and set down a little way off if nothing is in the way
function shove(e, x, far, n) { const s = Math.sign(e.x - x) || 1; e.stun = Math.max(e.stun || 0, n); e.flash = 6; e.vx = s * 3; if (!solid(e.x + s * far, e.y - 10) && !solid(e.x + s * far, e.y - 30) && (!e.ground || floorAt(e.x + s * far, e.y - 16, e.y + 16) !== null)) e.x += s * far; spawnFx('spark', e.x, e.y - 30); }
// the marked one, at whichever of his places (def.spots) is farthest from where he came in
export function mark(S, d, lv, opt) {
  const far = (q) => Math.abs(q[0] - S.x0) + Math.abs(q[1] - S.y0), at = (d.spots || [[d.mark.x, d.mark.y]]).slice().sort((a, b) => far(b) - far(a))[0];
  const m = bring(S, { ...d.mark, x: at[0], y: at[1], elite: true, opt }, lv); if (m) { m.marked = true; S.mark = m; } return m;
}
// one of his guard: o.dx from where he stands, or its own place
const guardAt = (o, m) => (o.dx !== undefined ? { ...o, x: m.x + o.dx, y: m.y } : o);
// the hunted man's colours waver (under half his life): his rally ends, the men he lifted lose heart, and no more come
function waver(S, m) {
  S.waver = true; m.noRally = true; m.stun = Math.max(m.stun || 0, 40); m.flash = 8;
  for (const e of S.foes) if (!gone(e)) e.rally = 0;
  const top = foeTop(m); motes(m.x, top + 6, 14, ['#c9a45a', '#8a6a2c', '#e8d49a']); debris(m.x, top + 10, 8, ['#8a6a2c', '#5a4220', '#c9a45a']);
  sfx('deny'); G.shake = Math.max(G.shake, 3); G.banner = { text: S.def.waver || 'THE COLOURS WAVER', t: 0 };
}
// the kindle: the tinder takes, and the brazier burns again; the light throws back whatever stands round it
function light(S, f) {
  f.cold = false; f.heat = 0; spawnFx('burst_big', f.x, f.y - 30); spawnFx('plumes', f.x, f.y - 28); motes(f.x, f.y - 20, 12, ['#f7d868', '#ee7a55', '#fff6c4']); sfx('cast'); G.shake = Math.max(G.shake, 3);
  for (const e of S.foes) if (!gone(e) && Math.abs(e.x - f.x) < 110 && Math.abs(e.y - f.y) < 90) shove(e, f.x, 18, 60);
}
// a bell rung: its knell (the same gold ring as any bell he strikes: src/toll.js) stops dead whatever it passes, and lays every one of them bare while it sounds (one already rung may be struck again for that)
function ring(S, b) {
  b.rung = true; b.t = 0; S.bare = S.t + BARE; G.shake = Math.max(G.shake, 3); const bx = objBox(b), cx = bx[0] + bx[2] / 2, cy = bx[1] + bx[3] * 0.7; tollOut(cx, cy, 'stun', 160);
  motes(cx, cy + 20, 10, ['#f7d868', '#fff6c4', '#d9a633']);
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
  const S = G.scen; if (!S) return rest(); const p = G.player, d = S.def, lv = roomLv(G.room), K = kindOf(d.type); S.t++;
  for (const o of G.sobj || []) { if (o.hurt > 0) o.hurt--; if (o.k === 'bell') o.t++; }
  if (S.phase === 'wait') {   // he is let a few steps into the room first
    if (S.x0 === undefined) { S.x0 = p.x; S.y0 = p.y; }
    if (G.cut || p.dead || S.t < 34 || !p.onGround || (Math.abs(p.x - S.x0) < 176 && Math.abs(p.y - S.y0) < 150)) return;
    if (d.zone && (p.x < d.zone[0] * 16 || p.x > (d.zone[2] + 1) * 16 || p.y < d.zone[1] * 16 || p.y > (d.zone[3] + 1) * 16)) return;   // sprung only inside its zone (tiles x0, y0, x1, y1): a room with a part he cannot fight from
    return spring(S);
  }
  if (S.phase === 'run') {
    S.glow = Math.min(1, S.glow + 0.05);
    if (p.dead) { root(false); return; }
    for (const e of G.enemies) if (!e.scen && !e.slot && !e.placed && !e.boss && !gone(e)) adopt(S, e);
    // out of his sight a far one closes at a run (it is awake from its first tick: F.aware); nothing crosses a great hall at a walk
    for (const e of S.foes) if (e.fam && !gone(e) && !e.goal && e.ground && (e.state === 'walk' || e.anim === 'walk' || e.anim === 'run') && !e.mv && Math.abs(p.x - e.x) > 320 && Math.sign(p.x - e.x) === e.face && !F.seen(e, 48)) F.navStep(e, e.face * 1.5);
    // what befell him this tick, and how many of them have gone down: every kind reads these
    S.ran++; const h = p.hurtT || 0; S.hitNow = h > S.hurtT; S.hurtT = h; if (S.hitNow) S.hits++;
    for (const e of S.foes) if (!e.counted && gone(e)) { e.counted = true; S.kills++; }
    tells(S); K.tick(S, d, lv);
    return;
  }
  // done: the red fades from the doors
  if (K.after) K.after(S); S.glow = Math.max(0, S.glow - 0.025); if (S.glow <= 0 && S.t > 120) { if (K.clean) K.clean(S); G.scen = null; G.note = null; }
}
// between scenarios: a thing that was kept and lost stands dark, and he may light it again himself (the keeping begins again)
function rest() {
  const r = G.room, d = r && r.scen, p = G.player; if (!d || d.type !== 'ward' || !p || p.dead || G.cut || G.boss) return; const rec = (G.save.scen || {})[r.id]; if (rec !== 2 && rec !== 3) return;
  const k = objs('keep')[0]; if (!k || !k.out || !p.onGround || p.atk || Math.abs(p.x - k.x) > 26 || Math.abs(p.y - k.y) > 12) return;
  G.prompt = { x: k.x, y: Math.min(k.y - 30, objBox(k)[1] + 35), text: '↑ LIGHT IT' };
  if (!pressed.up) return;
  k.out = false; k.hp = k.max; spawnFx('burst_big', k.x, objBox(k)[1] + 8); motes(k.x, objBox(k)[1] + 6, 12, ['#f7d868', '#ee7a55', '#fff6c4']); sfx('cast');
  const S = begin(d, rec === 2); S.relit = rec === 3; spring(S);   // lost before it was ever won: its prize still waits; lost on a later keeping (3): coin only, so losing on purpose pays nothing
}
// done: the ways open. late: the hour was struck first (toll, flight): the prize still comes, the hour's draught does not.
// o: { up: tiers over the room's own, poor: no thing (a stake taken early), text: the banner }. Not once hurt, the purse is doubled
export function finish(S, late = false, o = {}) {
  const p = G.player, d = S.def, K = kindOf(d.type), clean = !late && !S.hits && S.ran > 420; root(false); if (K.end) K.end(S, true); S.phase = 'done'; S.t = 0; setLock(false); G.note = null; G.save.scen[G.roomId] = 1; if (S.goal && S.goal.hit) S.goal.dead = true;
  cull(S, true);   // whatever came with it goes with it
  G.banner = { text: (!late && (o.text || d.won || K.won)) || 'THE WAY IS OPEN', ...(clean ? { sub: 'NOT ONCE TOUCHED. THE PURSE IS DOUBLED.' } : S.stake ? { sub: 'THE HOUSE PAYS THREE TO ONE.' } : {}), t: 0, gold: true }; sfx('level'); if (S.stake) { G.save.gold += S.stake * 3; sfx('coin'); }
  const n = ((S.first ? 8 : 4) / (late ? 2 : 1)) * (clean ? 2 : 1) + (S.purse || 0);
  for (let i = 0; i < n; i++) G.drops.push({ type: 'coin', x: p.x + irnd(-30, 30), y: p.y - 60, vx: irnd(-12, 12) / 10, vy: -irnd(20, 36) / 10, t: 0, rest: false, v: irnd(4, 9) + roomLv(G.room) * 2 });
  reward(S, late, o); storeSave();
}
// what they pay, straight into his keeping, each on its card through found(): the first time a thing of the room's depth
// (or, with nothing left at that depth, a draught); done within the hour, a draught besides; after that, now and then one
function reward(S, late, o) {
  const p = G.player, d = S.def, up = (o.up || 0) + (d.up || 0); motes(p.x, p.y - 20, 14, ['#f7d868', '#fff6c4', '#d9a633']);
  const vial = () => draughtFound(G.player.x, G.player.y - 60);
  let given = false;
  if (S.first && !o.poor) { const t = tierAt(roomLv(G.room)), id = pickTiered(t - 1 + up, t + 2 + up); given = !!(id && grant(id)); if (!given) { vial(); given = true; } }
  if (d.time && !late) vial();   // the hour kept
  else if (!given && !S.relit && Math.random() < 0.5) vial();
}
// it went wrong: the doors open on nothing, what came slips away, and the prize waits for his next visit (a thing kept and
// lost stands dark till he lights it again)
export function lose(S, text, sub) {
  const d = S.def, K = kindOf(d.type), s = G.save; root(false); if (K.end) K.end(S, false); S.phase = 'done'; S.t = 0; setLock(false); G.note = null; if (S.goal) S.goal.dead = true; for (const e of S.foes) e.goal = null;
  cull(S, d.type !== 'ward'); s.scen[G.roomId] = S.first ? 2 : 3;   // 2: lost before it was won (its prize still waits), 3: lost after
  if (S.first) { s.scenT = s.scenT || {}; s.scenT[G.roomId] = (s.scenT[G.roomId] || 0) + 1; }
  G.banner = { text, sub: d.lostSub || sub || 'LIGHT IT AGAIN WHEN YOU ARE READY.', t: 0 }; sfx('deny'); storeSave();
}
// a death or a way out by other means: the room lets go
export function dropScenario() { root(false); if (G.scen) { const K = kindOf(G.scen.def.type); if (K.end && G.scen.phase === 'run') K.end(G.scen, null); if (K.clean) K.clean(G.scen); } if (G.scen && G.lock) setLock(false); G.scen = null; G.lock = false; G.note = null; }

// what he still has to deal with, for the marks (src/marks.js)
export function scenMarks() {
  const S = G.scen; if (!S || S.phase !== 'run' || !G.player || G.player.dead) return null;
  const K = kindOf(S.def.type); return K.marks ? K.marks(S) : foeMarks(S, false);
}

// ---- drawing, in the world under the props and the foes: the things the scenario stands in the room, the lines of its
// wards, the rings of its bells, and the red on every way out (a ward of light in each doorway and across each hatch; the
// leaves themselves are reddened in src/doors.js); the one door that is the way on stands gold
export const RED = ['#5a0f1c', '#981020', '#d8283a', '#ff7a6a'];
export const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'], PURPLE = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'], BLUE5 = '#c2e2ff', INK = '#140d1f', IRON = ['#090a14', '#141828', '#232a40', '#3a4560'];
export const px = (ctx, x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
// a library piece at a thing's place (shiver: a pixel's tremble side to side, never a turn or a stretch); false while it loads
export function piece(ctx, ref, o, cx, cy, dx = 0) {
  const th = G.room.theme, im = ref && kitPic(ref, th), m = ref && kitMeta(ref, th); if (!im || !m) return false;
  const a = m.anchor || [m.w >> 1, m.h], X = Math.round(o.x - a[0] - cx + dx), Y = Math.round((o.top ? o.y : o.y - a[1]) - cy);
  if (X > G.ww || X + m.w < 0 || Y > G.wh || Y + m.h < 0) return true;
  if (o.crop) ctx.drawImage(im, 0, o.crop, m.w, m.h - o.crop, X, Y + o.crop, m.w, m.h - o.crop); else ctx.drawImage(im, X, Y);
  return true;
}
// a ring of sound or light: 20 dots on a circle, every other one in the brighter tone
export function ringOf(ctx, x, y, r, c0, c1, n = 20) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; px(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 2, 1, i & 1 ? c0 : c1); } }
// a small bar in the world, over a thing: its frame in ink, the rest in iron, the share in the ramp
export function wbar(ctx, x, y, w, v, max, ramp) { const f = Math.max(0, Math.round((w * Math.max(0, v)) / max)); px(ctx, x - 1, y - 1, w + 2, 4, INK); px(ctx, x, y, w, 2, IRON[2]); px(ctx, x, y, f, 2, ramp[3]); px(ctx, x, y, f, 1, ramp[4]); }
// a nest that breeds: the dark of a gnawed hole low in its staves, and now and then the eyes of what is inside
function infest(ctx, o, cx, cy) {
  const b = objBox(o), x = Math.round(o.x - cx) + ((o.x >> 4) & 1 ? 3 : -4), y = Math.round(b[1] + b[3] * 0.62 - cy);
  px(ctx, x - 2, y, 5, 3, INK); px(ctx, x - 1, y - 1, 3, 1, INK); px(ctx, x - 1, y + 3, 3, 1, '#2a1a12');
  const t = (G.tick + o.x) % 200; if (t < 120 && (t < 50 || t > 60)) { px(ctx, x - 1, y + 1, 1, 1, '#ee7a55'); px(ctx, x + 1, y + 1, 1, 1, '#ee7a55'); }
}
// a ring of violet points turning round one that cannot be hurt
function wardRing(ctx, e, cx, cy, n = 28) {
  const st = e.fam ? foeBox(e) : [e.x - 8, e.y - 40, 16, 40], r = Math.max(st[3], st[2]) * 0.6, x = e.x - cx, y = st[1] + st[3] / 2 - cy, a0 = still() ? 0 : G.tick * 0.025; if (x < -60 || x > G.ww + 60) return;
  for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI * 2, q = i % 7; if (q === 6) continue; px(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9, 2, 2, q === 0 ? BLUE5 : q < 3 ? PURPLE[4] : PURPLE[3]); }   // arcs of violet with a bright head, a gap between them, turning
}
// an hourglass, eleven pixels high: gold caps, dark glass, the sand running
export function glass(ctx, x, y) {
  x = Math.round(x); y = Math.round(y); if (x < -12 || x > G.ww + 12) return; const row = (j, w, c) => px(ctx, x - (w >> 1), y + j, w, 1, c);
  row(-7, 9, INK); row(-6, 9, GOLD[4]); row(-5, 9, GOLD[2]); [7, 7, 5, 3, 3, 5, 7, 7].forEach((w, i) => { row(i - 4, w + 2, INK); row(i - 4, w, IRON[2]); }); row(-3, 5, GOLD[4]); row(-2, 3, GOLD[3]); row(-1, 1, GOLD[4]); row(0, 1, GOLD[5]); row(1, 1, GOLD[4]); row(2, 3, GOLD[3]); row(3, 5, GOLD[4]); row(4, 9, GOLD[4]); row(5, 9, GOLD[2]); row(6, 9, INK); px(ctx, x - 3, y - 4, 1, 2, BLUE5);
}
// where something is about to come out: two hooks of red closing on the spot, and a thread of light over it; in the air, a
// ring that closes. It holds still when the system asks for less motion
function drawTells(S, ctx, cx, cy) {
  for (const q of S.tells) {
    const k = Math.min(1, q.t / q.n), w = still() ? 12 : Math.round(26 - 18 * k), x = Math.round(q.x - cx), y = Math.round(q.y - cy), hot = k > 0.6 ? 3 : 2; if (x < -40 || x > G.ww + 40 || y < -40 || y > G.wh + 60) continue;
    if (q.air) { ringOf(ctx, x, y - 14, w * 0.8, RED[hot - 1], RED[hot], 14); px(ctx, x - 1, y - 15, 2, 2, RED[hot]); continue; }
    for (const s of [-1, 1]) { const a = x + s * w; px(ctx, s < 0 ? a : a - 5, y - 2, 6, 2, RED[hot]); px(ctx, s < 0 ? a : a - 1, y - 6, 2, 5, RED[hot - 1]); }
    px(ctx, x - w + 6, y - 1, Math.max(0, w * 2 - 12), 1, RED[1]); for (let j = 0; j < 7; j++) if ((j + (still() ? 0 : G.tick >> 2)) % 3) px(ctx, x - 1, y - 6 - j * 5, 2, 3, RED[j < 3 ? hot : j < 5 ? 1 : 0]);
  }
}
// the ring the vigil's light lights: a line of gold on the floor, a post at each end, the light's own beam at the middle
function drawLamp(ctx, S, o, cx, cy) {
  const x = Math.round(o.x - cx), y = Math.round(o.y - cy); piece(ctx, o.ref, o, cx, cy); const P = ART.atlases.props.anims; if (o.out || !(S && S.phase === 'run')) return;
  draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick)[0]], x, y - 14); const low = S.r < 50 && (G.tick >> 3) & 1, r = Math.round(S.r), c = low ? RED : GOLD;
  for (let i = -r; i <= r; i += 4) { const f = floorAt(o.x + i, o.y - 30, o.y + 30); if (f === null) continue; const a = Math.abs(i) / r, yy = Math.round(f - cy); px(ctx, x + i, yy - 1, 3, 1, c[a > 0.75 ? 3 : a > 0.4 ? 2 : 1]); }
  for (const s of [-1, 1]) { const f = floorAt(o.x + s * r, o.y - 30, o.y + 30) ?? o.y, yy = Math.round(f - cy); for (let j = 0; j < 22; j += 3) px(ctx, x + s * r, yy - 3 - j, 1, 2, c[j < 8 ? 3 : j < 15 ? 2 : 1]); px(ctx, x + s * r - 1, yy - 2, 3, 2, low ? RED[3] : GOLD[4]); }
  if (o.t > 0) ringOf(ctx, x, y - 16, 10 + (24 - o.t), GOLD[3], GOLD[4], 14);
}
function drawObjs(ctx, cx, cy) {
  const S = G.scen, run = S && S.phase === 'run', tick = G.tick;
  for (const o of G.sobj || []) {
    if (o.k === 'bell') {
      const sh = o.t < 36 ? [0, 1, 0, -1][(o.t >> 2) & 3] : 0; piece(ctx, o.ref, o, cx, cy, sh);
      if (o.t < 48) { const b = objBox(o), x = b[0] + b[2] / 2 - cx, y = b[1] + b[3] * 0.75 - cy; for (let k = 0; k < 3; k++) { const r = (o.t - k * 9) * 1.5; if (r > 4 && r < 64) ringOf(ctx, x, y, r, GOLD[4], '#fffbe6'); } }
      else if (o.rung && run) { const b = objBox(o); if ((tick >> 4) % 4 === 0) px(ctx, b[0] + b[2] / 2 - cx, b[1] + b[3] - 3 - cy, 2, 1, GOLD[5]); }   // a glint on the lip of a rung one
    } else if (o.k === 'keep') {
      const sh = o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0;
      if (o.out) { piece(ctx, o.ref, { ...o, crop: o.flame || 14 }, cx, cy); if (tick % 14 === 0) spawnFx('dust', o.x + rnd(-3, 3), objBox(o)[1] + (o.flame || 14)); continue; }
      piece(ctx, o.ref, o, cx, cy, sh);
      if (run && S.keep === o) { const b = objBox(o); wbar(ctx, Math.round(o.x - 12 - cx), Math.round(b[1] - 8 - cy), 24, o.hp, o.max, GOLD); }
    } else if (o.k === 'nest') {
      if (o.broken) { piece(ctx, o.broke, o, cx, cy); continue; }
      const ripe = (o.age || 0) / ((S && S.def.ripe) || 1500), quake = run && ripe > 0.7 && !still() && G.tick % 40 < 12;   // near its time it shakes, and its eyes are many
      if (piece(ctx, o.ref, o, cx, cy, o.hurt > 0 || quake ? ((o.hurt || G.tick) & 2 ? 1 : -1) : 0)) { infest(ctx, o, cx, cy); if (run && ripe > 0.7) { infest(ctx, { ...o, y: o.y - 9, x: o.x + 5 }, cx, cy); infest(ctx, { ...o, y: o.y + 3, x: o.x - 7 }, cx, cy); } }
      if (run && o.hp < o.max) { const b = objBox(o); wbar(ctx, Math.round(o.x - 8 - cx), Math.round(b[1] - 6 - cy), 16, o.hp, o.max, ['', '', '', '#a81d2b', '#d2433a']); }
      if (run && o.age > 0) { const b = objBox(o), k = Math.min(1, o.age / ((S && S.def.ripe) || 1500)); px(ctx, o.x - 8 - cx, b[1] - 2 - cy, 16, 1, INK); px(ctx, o.x - 8 - cx, b[1] - 2 - cy, Math.round(16 * k), 1, k > 0.7 ? '#ee7a55' : '#8a5a30'); }   // how near it is to hatching
    } else if (o.k === 'stone') {
      if (o.broken) continue;
      piece(ctx, o.ref, o, cx, cy, o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0);
      if (run && S.lit === o) {   // the one that burns: a flame over it, and a standing light the others have not
        const b = objBox(o), x = Math.round(o.x - cx), y = Math.round(b[1] - cy), P = ART.atlases.props.anims, end = S.litT > (S.def.turn || 300) - 60 && objs('stone').filter((s) => !s.broken).length > 1; if (!end || (tick >> 2) & 1) { draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, tick)[0]], x, y + 3); for (const s of [-1, 1]) for (let j = 0; j < b[3]; j += 4) px(ctx, x + s * ((b[2] >> 1) + 3), y + j, 1, 2, GOLD[(j + (tick >> 2)) % 3 ? 3 : 4]); }
      }
      const m = S && S.mark; if (run && m && !gone(m) && m.warded) {   // a line of light from the stone to her: it feeds her ward
        const b = objBox(o), x0 = o.x, y0 = b[1] + 8, x1 = m.x, y1 = m.y - 30, dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy), n = Math.floor(dist / 6), off = (tick >> 1) % 6;
        for (let i = 1; i < n; i++) { const t = (i * 6 + off) / dist; if (t >= 1) break; px(ctx, x0 + dx * t - cx, y0 + dy * t - cy, 1, 1, i % 3 ? PURPLE[3] : BLUE5); }
      }
    } else if (o.k === 'lamp') { drawLamp(ctx, S, o, cx, cy);
    } else if (o.k === 'goal' && run && !o.gone) {   // the place to reach: a standing light (its mark stands over it: src/marks.js)
      const x = Math.round(o.x - cx), y = Math.round(o.y - cy);
      for (let j = 0; j < 60; j += 2) { const w = j < 20 ? 3 : 2; if (((j + (tick >> 2)) % 6) < 4) px(ctx, x - (w >> 1), y - j - 2, w, 2, j < 30 ? GOLD[4] : GOLD[3]); }
    }
  }
  // the kindle: how far the tinder has taken, over the brazier he holds it to
  if (run && S.def.type === 'kindle') for (const f of fires()) if (f.cold && f.heat > 0) { const on = f === S.at; wbar(ctx, Math.round((on ? G.player.x : f.x) - 9 - cx), Math.round(f.y - (on ? 74 : 40) - cy), 18, f.heat, KINDLE, GOLD); }   // over his head while he holds it (he stands in front of it), else over the brazier
  // the warded one: her ward, a slow ring of violet points round her
  const m = run && S.mark; if (m && !gone(m) && m.warded) wardRing(ctx, m, cx, cy);
}
// the ward's spark on its way from one candle to another: a flame with a short tail
function spark(ctx, f, cx, cy) {
  const P = ART.atlases.props.anims, x = f.x - cx, y = f.y - cy, dx = f.to.x - f.x, dy = f.to.y - 34 - f.y, l = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < 5; i++) px(ctx, x - (dx / l) * i * 5 - 1, y - (dy / l) * i * 5 - 1, i < 3 ? 3 : 2, 2, GOLD[5 - i]); ringOf(ctx, x, y, 9, RED[2], GOLD[4], 10); draw(ctx, 'props', P.flame.frames[animAt({ ...P.flame, loop: true }, G.tick)[0]], x, y + 5);
}
export function drawScenario(ctx, cx, cy) {
  if (G.sobj && G.sobj.length) drawObjs(ctx, cx, cy); else if (G.scen && G.scen.phase === 'run' && G.scen.def.type === 'kindle') drawObjs(ctx, cx, cy);
  const S = G.scen; if (S && S.phase === 'run') { const K = kindOf(S.def.type); if (K.draw) K.draw(S, ctx, cx, cy); if (S.flame) spark(ctx, S.flame, cx, cy); drawTells(S, ctx, cx, cy); }
  if (!S || S.glow <= 0) return; const r = G.room, lvl = Math.ceil(S.glow * 4), fl = (G.tick >> 3) & 1;
  const bar = (x, y, w, h, vert, ramp = RED) => {
    x = Math.round(x - cx); y = Math.round(y - cy); if (x > G.ww || x + w < 0 || y > G.wh || y + h < 0) return;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = vert ? Math.abs(i - (w - 1) / 2) / (w / 2) : Math.abs(j - (h - 1) / 2) / (h / 2), k = d < 0.25 ? 3 : d < 0.5 ? 2 : d < 0.8 ? 1 : 0, on = k >= 4 - lvl && (k > 1 || ((i + j + fl) & 1) === 0);
      if (on) { ctx.fillStyle = ramp[k]; ctx.fillRect(x + i, y + j, 1, 1); } }
  };
  const way = S.goal && S.goal.door, GO = [GOLD[1], GOLD[2], GOLD[3], GOLD[4]];
  for (const d of r.doors) { const west = d.x + d.w / 2 < G.rw / 2; bar(west ? d.x + d.w - 3 : d.x - 4, d.y, 7, d.h, true, d === way ? GO : RED); }
  for (const h of hatches(r)) bar(h.x0 * TILE, h.n ? 26 : h.y0 * TILE + 2, (h.x1 - h.x0 + 1) * TILE, 7, false);
}
