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
//   ambush   waves of foes come out of the room's own places (def.waves: [[{ kind, x, y, elite? }]]); kill them all
//   vigil    foes keep coming for def.time ticks (def.pool: kinds, def.points: [[x, y]]); stay alive until the bell
//   snuff    a ward burns on the room's candles: put every one of them out while its keepers come (pool, points)
//   hunt     one marked man among a crowd (def.mark: { kind }, def.spots: his places, the one farthest from where he
//            came in; def.guard: [{ kind, dx }], pool, points, max, every): the crowd keeps coming while he stands, and
//            his rally lifts them; he calls no man of his own from the edge of the view. Under half his life his colours
//            waver: the crowd stops, his rally ends. When he falls the rest break and run
//   kindle   the room's cold braziers (its 'brazier' ents with kindle: true) are lit by standing at one and holding UP
//            for two seconds (KINDLE; he stands rooted while he holds it); the tinder will not take while a foe is near
//            the brazier (SMOTHER), and a blow knocks it out of his hands. The dark comes out beside the cold ones, never
//            the one he is lighting, nor near one that burns, slower for each that burns; a brazier as it takes throws
//            back whatever stands round it. When the last is lit the rest flee the light
//   toll     ring every bell (def.bells: [{ x, y, ref, top? }], struck with the blade or a shot) before def.time runs
//            out; each knell stops dead whatever stands near it, and every bell rung slows what comes (pool, points).
//            The hour struck first, the late (def.late) come all at once and must be put down: the prize still comes,
//            only the hour's own draught is lost
//   ward     keep one thing (def.keep: { x, y, ref, hp, light? }) through def.waves: every foe of them is a raider that
//            makes for it and hacks at it (src/foes.js raid) unless he stands in its way; the last wave is the
//            smallest. If it falls the doors open with nothing and it stands dark, its prize still there, until he
//            lights it again himself (UP at it) and the keeping begins again
//   nests    break the nests (def.nests: [[x, y]], pictures def.ref whole and def.broke broken, def.hp blows) the
//            foes keep coming out of (def.pool, def.brood at a time from each, def.every ticks apart); the last breeds at
//            half the rate; then whatever they bred dies with them and def.last comes alone, no stronger than its kind
//   sigils   the marked one (def.mark) cannot be hurt while her stones stand (def.stones: [[x, y]], def.ref, def.hp);
//            a line of light runs from each stone to her. Break them, then cut her down; her helpers stop with the ward
//   flight   reach the far place (def.goals: [{ x, y, w }], the one farthest from where he came in; its door stands
//            gold and open) before def.time runs out, harried from ahead (pool, points), never in the last stretch; late,
//            def.late must be put down, and the prize still comes without the hour's draught
// Any kind may name its own title, text and note (the notice), won (the banner at the end), lost (ward).
// Where the newer kinds stand (one to a room, none beside another room's, at most four to an area): hunt the General's
// Stair of the Barracks (barracks_d), kindle the Pyre House of the Bone Yards (boneyards_c), toll the Campanile of the
// Cloister (cloister_e), ward the Fish Quay of the Drowned Wharf (wharf_2), nests the Rat Run of the Undercroft
// (undercroft_n), sigils the Celestial Stacks (stacks_23), flight the Pigeon Lofts of the Rookeries (rookeries_8).
// A room's record (save.scen[id]): 1 won (true in older saves), 2 lost before it was ever won, 3 lost after (the ward: it stands dark until he lights it again; only a 2 still pays its prize).
// A generated room with no scenario of its own may be given a seeded ambush (autoScen): about one room in seven.
import { G, irnd, rnd, overlap, storeSave } from './state.js';
import { TILE, T } from './rooms.js';
import { roomLv, rng, hashStr, AREA, CW } from './castle.js';
import { floorAt, solid, wallAt } from './world.js';
import { spawnAt, zst, clearFoe } from './enemies.js';
import { KINDS, kindsFor, box as foeBox, topOf, F } from './foes.js';
import { spawnFx, debris, motes } from './fx.js';
import { sfx } from './audio.js';
import { attackBox } from './player.js';
import { pressed, rawHeld, force } from './input.js';
import { kitPic, kitMeta } from './areakit.js';
import { pickTiered, tierAt, grant, found, draughtFound } from './magic.js';

export const SCEN_ODDS = 1 / 15;
const TITLES = { ambush: 'AMBUSH', vigil: 'THE VIGIL', snuff: 'THE WARD', hunt: 'THE HUNT', kindle: 'THE COLD', toll: 'THE BELLS', ward: 'THE KEEPING', nests: 'THE NESTS', sigils: 'THE WARDED ONE', flight: 'THE RUN' };
const TEXTS = { ambush: 'THE DOORS ARE SEALED. SLAY ALL WHO COME.', vigil: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE BELL.', snuff: 'A WARD HOLDS THE DOORS. PUT OUT EVERY CANDLE.', hunt: 'THE DOORS ARE SEALED. CUT DOWN THE MARKED ONE.', kindle: 'THE DOORS ARE SEALED. KINDLE EVERY BRAZIER.', toll: 'THE DOORS ARE SEALED. RING EVERY BELL BEFORE THE HOUR.', ward: 'THE DOORS ARE SEALED. KEEP IT WHOLE.', nests: 'THE DOORS ARE SEALED. BREAK EVERY NEST.', sigils: 'WARD STONES SHIELD THE MARKED ONE. BREAK THEM FIRST.', flight: 'THE DOORS ARE SEALED. REACH THE FAR DOOR BEFORE THE BELL.' };
const NEW = { hunt: 1, kindle: 1, toll: 1, ward: 1, nests: 1, sigils: 1, flight: 1 };
export const KINDLE = 120;   // ticks of UP at a cold brazier (two seconds)
const SMOTHER = 80;          // a foe this near a brazier smothers the tinder
const STUCK = 600;           // ticks a foe may stay out of the fight before the valve takes it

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
  if (!def) return;
  const s = G.save; s.scen = s.scen || {}; const rec = s.scen[r.id], won = rec === 1 || rec === true;
  const live = !G.boss && (!rec || (won && Math.random() < SCEN_ODDS) || !!G.forceScen);
  setObjs(def, live, rec);   // what it stands in the room: fresh if it is to run, as he left it if not
  if (live) begin(def, !won);
}
function begin(def, first) {
  // the room's own dwellers stand aside while it runs: they come back as any slain foe does
  for (const sl of G.slots || []) { if (sl.e) { sl.e.dead = true; sl.e = null; } sl.armed = false; sl.wait = 0; }
  G.enemies = G.enemies.filter((e) => !e.dead);
  const i = G.scenIn || G.player;
  return (G.scen = { def, phase: 'wait', t: 0, wave: -1, foes: [], glow: 0, n: 0, first, spent: 0, x0: i ? i.x : undefined, y0: i ? i.y : undefined });
}
// it springs: the doors shut, the title, and the kind's own start
function spring(S) {
  const d = S.def, K = KIND[d.type] || KIND.ambush;
  S.phase = 'run'; S.t = 0; setLock(true); sfx('door'); G.shake = Math.max(G.shake, 5);
  G.banner = { text: d.title || TITLES[d.type], sub: d.text || TEXTS[d.type], t: 0 };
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
function root(on) { if (on === rooted) return; rooted = on; force(on ? {} : null); }
const isAir = (K) => !!(K && (K.fly || K.spawn === 'air' || K.spawn === 'wave'));
// where something may come out near (x, y): there, or the nearest good place along the room within a few steps. Never at
// his elbow, never by the place he came in at (clear), a walker on a floor with room to stand, a flier in open air.
// null: nowhere yet (it is tried again on a later tick)
function place(S, o) {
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
function bring(S, o, lv) {
  const at = place(S, o); if (!at) return null;   // (the caller tries again later)
  const K = KINDS[o.kind], y = at.y, n0 = G.enemies.length;
  const e = spawnAt(o.kind, at.x, y, lv + (o.elite ? 2 : 0), { scen: true, awake: true, ...(o.opt || {}) }, null, !K && !!o.rise);
  if (!e) return null;
  if (o.elite) { e.hp = e.hpMax = Math.round((e.hp || 10) * 2.2); e.elite = true; }
  e.seenT = G.tick; spawnFx('burst_big', at.x, y - (K ? K.h / 2 : 26)); spawnFx('dust', at.x, y, { front: false }); S.foes.push(e);
  for (const k of G.enemies.slice(n0)) if (k !== e) adopt(S, k, e.noSpoils);   // a flock comes with its first (the folios)
  return e;
}
// whatever came into the room while it runs (called up, spat out, burst out of a dying one) is the scenario's: it is
// marked over its head when it is in sight, never sleeps, and leaves nothing when it dies
function adopt(S, e, bare = true) { e.scen = true; e.kid = true; e.noSpoils = e.noSpoils || bare; e.seenT = G.tick; if (!S.foes.includes(e)) S.foes.push(e); }
const gone = (e) => !e || e.dead || e.dying || e.state === 'death' || !G.enemies.includes(e);
const alive = (S) => (S.foes = S.foes.filter((e) => !gone(e))).length;
const candles = () => G.ents.filter((e) => e.type === 'candle');
const fires = () => G.ents.filter((e) => e.type === 'brazier' && e.kindle);
const objs = (k) => (G.sobj || []).filter((o) => o.k === k);
const pick = (a) => a[irnd(0, a.length - 1)];
// the foes of the scenario put out at its end: they break and run (all: every foe that came into the room by any call)
function cull(S, all = false) { for (const e of all ? G.enemies : S.foes) if (!e.dead && !e.dying && !e.boss && !e.slot && !e.placed && (all || !gone(e))) clearFoe(e); }
// may something come out at (x, y) now: not at his elbow, nor at the place he came in by
function clear(S, x, y, near = 110) { const p = G.player; if (Math.abs(x - p.x) < near && Math.abs(y - p.y) < 100) return false; return !(S.x0 !== undefined && Math.abs(x - S.x0) < 150 && Math.abs(y - S.y0) < 100); }
// one more from the pool at one of the points, when it is time and there are not too many, until the budget is spent
function trickle(S, d, lv, pts, o = {}) {
  if (S.t < (S.next || 0) || alive(S) >= (o.max ?? d.max ?? 3) || S.spent >= (o.budget ?? d.budget ?? 14)) return null;
  const ok = (pts || []).filter(([x, y]) => clear(S, x, y)); if (!ok.length) return null;
  const [x, y] = pick(ok), e = bring(S, { kind: pick(d.pool), x, y, opt: { noSpoils: true, ...(o.opt || {}) } }, lv); S.next = S.t + (o.every ?? d.every ?? 90);
  if (e) { S.spent++; e.trickle = true; } return e;
}
// the vigil's and the snuff's keepers, as they always came (through the same placing; they leave nothing)
function keepers(S, d, lv) {
  const p = G.player, max = d.max || 4, every = d.every || 90;
  if (S.t % every === 30 && alive(S) < max) { const pt = d.points[irnd(0, d.points.length - 1)]; if (Math.abs(pt[0] - p.x) > 70) { const e = bring(S, { kind: d.pool[irnd(0, d.pool.length - 1)], x: pt[0], y: pt[1], opt: { noSpoils: true } }, lv); if (e) e.trickle = true; } }
}
// The safety valve of a fight that must be finished: a foe that has been neither near him, nor struck, nor closing on
// him (or on what it raids) for ten seconds is shut in somewhere, or across a gap it cannot cross: it is put out, and the
// one that matters is set down near him instead.
function valve(S) {
  const p = G.player;
  for (const e of S.foes) {
    if (gone(e)) continue;
    const to = e.goal && !e.goal.dead ? e.goal : p, d = Math.abs(e.x - to.x) + Math.abs(e.y - to.y);
    if (e.vd === undefined || e.flash > 0 || (Math.abs(e.x - p.x) < 220 && Math.abs(e.y - p.y) < 140) || d < e.vd - 32) { e.vd = d; e.seenT = G.tick; continue; }
    if (G.tick - (e.seenT ?? G.tick) < STUCK) continue;
    e.seenT = G.tick; e.vd = undefined;
    if (e.marked) { const at = place(S, { kind: e.kind, x: p.x + (p.x < G.rw / 2 ? 150 : -150), y: p.y }); if (at) { spawnFx('burst_big', e.x, e.y - 24); e.x = at.x; e.y = at.y; e.vx = e.vy = 0; e.mv = null; spawnFx('burst_big', e.x, e.y - 24); } }
    else clearFoe(e);
  }
}
// a set of foes still to come out (a wave, the late): each as soon as there is a fair place for it
function pour(S, lv, opt, every = 22) { const q = S.pour; if (!q || !q.length || S.t % every) return; const o = q.shift(), e = bring(S, { ...o, opt: { ...(o.opt || {}), ...(opt || {}) } }, lv); if (!e) requeue(q, o); }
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

// ---- the marks (src/marks.js): { x, y: the middle of the thing, top: where the point of its mark stands (three pixels
// over the top of what is painted, two over any bar of its own), k: 'kill' | 'do', main: the one that matters, on: only
// while it is in sight (what keeps coming, in a kind whose goal is something else) }
function foeTop(e) {   // the head of what is painted (a crest, a plume, a crescent): its height over its feet eased so a frame's bob does not jitter it, the body itself followed exactly (a drop, a hop, a step back)
  const h = e.y - (topOf(e) ?? (e.fam ? foeBox(e)[1] : e.y - zst(e).h));
  if (e.markT !== G.tick) { e.markH = e.markH === undefined ? h : e.markH + Math.max(-2, Math.min(2, h - e.markH)); e.markT = G.tick; }
  return e.y - e.markH;
}
const foeMark = (e, o = {}) => { const top = foeTop(e), bx = e.fam ? foeBox(e) : [e.x - 8, top, 16, e.y - top]; return { x: e.x, y: (top + e.y) / 2, top: top - 3, bx, k: o.k || 'kill', main: !!o.main, on: !!o.on }; };
// not yet out (climbing from the earth, or gone to mist): no mark hangs over the place it will be
const unseen = (e) => (e.state === 'rise' && (e.harmless || !e.fam)) || e.state === 'vanish';
// every foe of it still standing (on: those that keep coming are marked only in sight)
// (k 'minor': the escort of the one that matters, a small dark barb in sight and nothing off it)
const foeMarks = (S, on = null, k = 'kill') => S.foes.filter((e) => !gone(e) && !e.marked && !unseen(e)).map((e) => foeMark(e, { k, on: on === true || (on === null ? false : !!(e.trickle || e.kid)) }));
const objMark = (o, main = false) => { const b = objBox(o); let top = b[1] - 3; if (o.k === 'keep' && G.scen && G.scen.keep === o) top = b[1] - 11; else if (o.k === 'nest' && o.hp < o.max) top = b[1] - 9; return { x: b[0] + b[2] / 2, y: b[1] + b[3] / 2, top, k: 'do', main }; };
const BRAZIER_H = 30, CANDLE_H = 38;   // the props' heights (assets/art.json: the brazier, the candlestand and its flame)
const fireMark = (f) => ({ x: f.x, y: f.y - 15, top: f.heat > 0 ? f.y - 43 : f.y - BRAZIER_H - 3, k: 'do' });
const secs = (d, S) => Math.max(0, Math.ceil((d.time - S.t) / 60));

// ---- the kinds. start(S, d, lv) when it springs; tick(S, d, lv) every tick it runs (it sets G.note: { text, tally,
// timer, do, kill, bar, barK }); marks(S): what is left to deal with
const KIND = {
  ambush: {
    tick(S, d, lv) {
      const left = alive(S), q = S.queue; valve(S);
      if (q && q.length) { if (S.t % 22 === 0) { const o = q.shift(); if (!bring(S, o, lv)) requeue(q, o); } }
      else if (!left && S.t > 50) { if (++S.wave >= d.waves.length) return finish(S); S.queue = d.waves[S.wave].map((o) => ({ ...o })); S.t = 1; if (S.wave) sfx('rise'); }
      G.note = { text: d.note || 'SLAY THEM ALL', tally: 'WAVE ' + Math.min(d.waves.length, Math.max(1, S.wave + 1)) + ' OF ' + d.waves.length, kill: alive(S) + (S.queue ? S.queue.length : 0) };
    },
    marks: (S) => foeMarks(S, false),
  },
  vigil: {
    tick(S, d, lv) {
      keepers(S, d, lv); G.note = { text: d.note || 'STAY ALIVE', timer: secs(d, S) }; if (S.t % 300 === 0) sfx('toll');
      if (S.t >= d.time) { sfx('toll'); cull(S); finish(S); }
    },
    marks: (S) => foeMarks(S, true),   // nothing to find: what comes is only marked in sight
  },
  snuff: {
    start(S) { S.n = candles().filter((c) => !c.broken).length; },
    tick(S, d, lv) {
      keepers(S, d, lv); const lit = candles().filter((c) => !c.broken).length;
      G.note = { text: d.note || 'PUT OUT THE CANDLES', do: lit };
      if (!lit) { cull(S); finish(S); }
    },
    marks: (S) => [...candles().filter((c) => !c.broken).map((c) => ({ x: c.x, y: c.y - 20, top: c.y - CANDLE_H - 3, k: 'do' })), ...foeMarks(S, true)],
  },
  hunt: {
    start(S, d, lv) { S.next = S.t + (d.every || 120); },
    tick(S, d, lv) {
      if (!S.mark) { const m = mark(S, d, lv, { noCall: true }); if (m) for (const o of d.guard || []) bring(S, guardAt(o, m), lv); else return; }   // (he stands as soon as there is a fair place for him)
      const m = S.mark; valve(S);
      if (gone(m)) { sfx('toll'); return finish(S); }   // the colours fall: every man of them breaks and runs
      if (!S.waver && m.hp <= m.hpMax * 0.5) waver(S, m);
      if (!S.waver) trickle(S, d, lv, d.points, { max: (d.max || 3) + 1 });
      G.note = { text: d.note || 'CUT DOWN THE MARKED ONE', bar: [m.hp, m.hpMax], barK: 'kill' };
    },
    marks: (S) => [...(S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []), ...foeMarks(S, true, 'minor')],   // the hunted man stands out of his escort
  },
  kindle: {
    start(S) { S.n = fires().length; S.hp = G.save.hp; S.next = S.t + 50; },
    tick(S, d, lv) {
      const p = G.player, s = G.save, cold = fires().filter((f) => f.cold), hit = s.hp < S.hp || p.state === 'hurt';
      S.hp = s.hp; valve(S);   // (one that cannot reach him, stood by a cold brazier, would smother it for good)
      const at = p.onGround && !p.atk && !p.dead && !hit ? cold.find((f) => Math.abs(f.x - p.x) < 22 && Math.abs(f.y - p.y) < 10) : null;
      const near = at && S.foes.some((e) => !gone(e) && Math.abs(e.x - at.x) < SMOTHER && Math.abs(e.y - p.y) < 24 && e.ground !== false && !(e.stun > 0) && !(e.reel > 0) && e.state !== 'hurt' && e.state !== 'rise');   // only one on his own footing and able to strike smothers it
      const hold = !!at && rawHeld('up') && !near;
      if (hit && S.at) { S.at.heat = 0; spawnFx('dust', S.at.x, S.at.y - 26); }   // a blow knocks the tinder out of his hands
      for (const f of cold) if (f !== at || !hold) f.heat = Math.max(0, (f.heat || 0) - 1);
      S.at = at; root(hold);
      if (at) {
        if (near) G.prompt = { x: at.x, y: at.y - 30, text: 'THE DARK IS TOO NEAR' };
        else if (!hold) G.prompt = { x: at.x, y: at.y - 30, text: '↑ KINDLE' };
        else { p.vx = 0; at.heat = (at.heat || 0) + 1; if (at.heat % 8 === 1) { spawnFx('spark', at.x + irnd(-5, 5), at.y - 24); sfx('tick'); } if (at.heat >= KINDLE) { light(S, at); root(false); } }
      }
      const left = fires().filter((f) => f.cold);
      if (!left.length) { cull(S); return finish(S); }   // the last is lit: what came out of the dark goes back into it
      // the dark comes out beside the cold ones: never at the one he is lighting, nor where a lit one keeps it back
      const lit = fires().filter((f) => !f.cold), pts = [];
      for (const f of left) for (const dx of [-48, 48]) { const x = f.x + dx; if (Math.abs(x - p.x) < 160 && Math.abs(f.y - p.y) < 100) continue; if (lit.some((l) => Math.abs(l.x - x) < 100 && Math.abs(l.y - f.y) < 80)) continue; if (floorAt(x, f.y - 30, f.y + 30, false) !== null) pts.push([x, f.y]); }
      trickle(S, d, lv, pts, { every: Math.round((d.every || 100) * (1 + lit.length * 0.45)), max: left.length === 1 ? 1 : d.max || 3 });
      G.note = { text: d.note || 'KINDLE THE BRAZIERS', do: left.length };
    },
    marks: (S) => [...fires().filter((f) => f.cold && f !== S.at).map(fireMark), ...foeMarks(S, true)],   // (not on the one in his hands)
  },
  toll: {
    start(S) { S.next = S.t + 60; },
    tick(S, d, lv) {
      const bells = objs('bell');
      for (const b of bells) if (!b.rung && struck(b)) ring(S, b);
      if (S.late) { pour(S, lv, null, 4); valve(S); G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: alive(S) + S.pour.length }; if (!alive(S) && !S.pour.length && S.t > S.lateT + 40) finish(S, true); return; }
      const left = bells.filter((b) => !b.rung);
      if (!left.length) { cull(S); return finish(S); }   // the last knell lays the rest
      if (S.t >= d.time) {   // the hour is struck first: what the bells kept out comes in all at once
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE HOUR IS STRUCK', t: 0 };
        S.pour = (d.late || []).map((o) => ({ ...o })); return;
      }
      trickle(S, d, lv, d.points, { every: Math.round((d.every || 100) * (1 + (bells.length - left.length) * 0.4)) });
      if (d.time - S.t <= 600 && S.t % 60 === 0) sfx('tick');
      G.note = { text: d.note || 'RING THE BELLS', timer: secs(d, S), do: left.length };
    },
    marks: (S) => (S.late ? foeMarks(S, false) : [...objs('bell').filter((b) => !b.rung).map((b) => objMark(b)), ...foeMarks(S, true)]),
  },
  ward: {
    start(S, d) { S.keep = objs('keep')[0] || null; if (S.keep) { S.keep.out = false; S.keep.hp = S.keep.max; S.goal = { x: S.keep.x, y: S.keep.y, w: S.keep.reach || 28, hit: (e) => hurtKeep(S, e), dead: false }; } },
    tick(S, d, lv) {
      const k = S.keep; if (!k) return finish(S);
      if (k.hp <= 0) { k.out = true; return lose(S, d.lost || 'IT IS LOST'); }
      valve(S); pour(S, lv, { goal: S.goal }, 26);   // never out of the door he came by, nor at his elbow: the nearest fair place, or a moment later
      if (!S.pour || !S.pour.length) { if (!alive(S) && S.t > 60) { if (++S.wave >= d.waves.length) return finish(S); S.pour = d.waves[S.wave].map((o) => ({ ...o })); S.t = 1; if (S.wave) sfx('rise'); } }
      G.note = { text: d.note || 'KEEP IT WHOLE', tally: 'WAVE ' + Math.min(d.waves.length, Math.max(1, S.wave + 1)) + ' OF ' + d.waves.length, kill: alive(S) + (S.pour ? S.pour.length : 0), bar: [k.hp, k.max] };
    },
    marks: (S) => [...(S.keep && S.keep.hp > 0 ? [objMark(S.keep, true)] : []), ...foeMarks(S, false)],
  },
  nests: {
    tick(S, d, lv) {
      const N = objs('nest');
      for (const n of N) if (!n.broken) { n.t++; const h = struck(n); if (h) hurtNest(n, h); }
      const whole = N.filter((n) => !n.broken);
      if (!whole.length) {
        if (d.last && !S.last) {   // the last nest broken: what it bred dies with it, and their king comes out alone
          if (!S.bred) { S.bred = true; for (const e of S.foes) if (!gone(e)) clearFoe(e); }
          const k = bring(S, d.last, lv); if (!k) return;   // (as soon as there is a fair place for it)
          k.marked = true; S.last = k; G.banner = { text: d.lastTitle || 'THEIR KING', t: 0 }; sfx('rise'); G.shake = Math.max(G.shake, 4); return;
        }
        if (!d.last || gone(S.last)) return finish(S);   // the king falls: whatever is left of his brood goes with him (finish culls)
        valve(S); G.note = { text: d.lastNote || 'SLAY WHAT IS LEFT', bar: [S.last.hp, S.last.hpMax], barK: 'kill' }; return;
      }
      const every = (d.every || 150) * (whole.length === 1 ? 2 : 1);   // the last breeds at half the rate
      for (const n of whole) {
        n.kids = n.kids.filter((e) => !gone(e));
        if (n.t >= (n.next ?? 30) && n.kids.length < (d.brood || 2) && alive(S) < (d.max || 6) && clear(S, n.x, n.y, 56)) { n.next = n.t + every; const e = bring(S, { kind: pick(d.pool), x: n.x, y: n.y, opt: { noSpoils: true } }, lv); if (e) { e.trickle = true; n.kids.push(e); n.hurt = 8; } }
      }
      G.note = { text: d.note || 'BREAK THE NESTS', do: whole.length };   // (what they breed is not the goal: no count of it)
    },
    marks: (S) => [...objs('nest').filter((n) => !n.broken).map((n) => objMark(n)), ...(S.last && !gone(S.last) ? [foeMark(S.last, { main: true })] : [])],   // the casks and their king; the brood is only in the way
  },
  sigils: {
    start(S, d) { S.next = S.t + (d.every || 140); },
    tick(S, d, lv) {
      if (!S.mark) { const m = mark(S, d, lv); if (m) { m.warded = true; for (const o of d.guard || []) bring(S, guardAt(o, m), lv); } else return; }
      const m = S.mark; valve(S);
      if (gone(m)) return finish(S);
      for (const s of objs('stone')) if (!s.broken) { const h = struck(s); if (h) hurtStone(s, h); }
      const up = objs('stone').filter((s) => !s.broken);
      if (up.length) { m.warded = true; trickle(S, d, lv, d.points, { max: (d.max || 2) + 1 }); G.note = { text: d.note || 'BREAK THE WARD STONES', do: up.length }; return; }
      if (m.warded) { m.warded = false; sfx('orbBurst'); G.shake = Math.max(G.shake, 5); spawnFx('burst_big', m.x, m.y - 30); motes(m.x, m.y - 10, 18, ['#c995ff', '#9a57d8', '#c2e2ff']); }   // the ward falls with the last stone
      G.note = { text: d.killNote || 'CUT DOWN THE MARKED ONE', bar: [m.hp, m.hpMax], barK: 'kill' };
    },
    marks: (S) => { const up = objs('stone').filter((s) => !s.broken); return [...up.map((s) => objMark(s)), ...(!up.length && S.mark && !gone(S.mark) ? [foeMark(S.mark, { main: true })] : []), ...foeMarks(S, true, up.length ? 'kill' : 'minor')]; },
  },
  flight: {
    start(S, d) {   // the far place: the one farthest from where he came in; its door stands gold and open until the bell
      const far = (g) => Math.abs(g.x - S.x0) + Math.abs(g.y - S.y0), g = (d.goals || []).slice().sort((a, b) => far(b) - far(a))[0];
      if (!g) return; const dist = (o) => Math.abs(o.x + o.w / 2 - g.x) + Math.abs(o.y + o.h - g.y), door = G.room.doors.slice().sort((a, b) => dist(a) - dist(b))[0];
      S.goal = { k: 'goal', w: 40, ...g, t: 0, door: door && dist(door) < 160 ? door : null }; (G.sobj || (G.sobj = [])).push(S.goal);
    },
    tick(S, d, lv) {
      const g = S.goal, p = G.player; if (!g) return finish(S);
      if (S.late) { pour(S, lv, null, 4); valve(S); G.note = { text: d.lateNote || 'PUT DOWN WHAT CAME', kill: alive(S) + S.pour.length }; if (!alive(S) && !S.pour.length && S.t > S.lateT + 40) finish(S, true); return; }
      g.t++;
      if (Math.abs(p.x - g.x) < g.w / 2 && Math.abs(p.y - g.y) < 28) { cull(S); return finish(S); }
      if (S.t >= d.time) {
        S.late = true; S.lateT = S.t; sfx('toll'); G.shake = Math.max(G.shake, 6); G.banner = { text: d.lateTitle || 'THE BELL HAS GONE', t: 0 }; g.gone = true; g.door = null;
        S.pour = (d.late || []).map((o) => ({ ...o })); return;
      }
      // harried from ahead, between him and the place, but never in the last stretch
      const dir = Math.sign(g.x - p.x) || 1, pts = (d.points || []).filter(([x]) => Math.sign(x - p.x) === dir && Math.abs(x - p.x) > 150 && Math.abs(x - g.x) > 200);
      trickle(S, d, lv, pts);
      if (d.time - S.t <= 600 && S.t % 60 === 0) sfx('tick');
      G.note = { text: d.note || 'REACH THE FAR DOOR', timer: secs(d, S) };
    },
    marks: (S) => (S.late ? foeMarks(S, false) : [...(S.goal ? [{ x: S.goal.x, y: S.goal.y - 30, top: S.goal.y - 66, k: 'do', main: true }] : []), ...foeMarks(S, true)]),
  },
};
// the marked one, at whichever of his places (def.spots) is farthest from where he came in
function mark(S, d, lv, opt) {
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
  for (const e of S.foes) if (!gone(e) && Math.abs(e.x - f.x) < 110 && Math.abs(e.y - f.y) < 90) { const s = Math.sign(e.x - f.x) || 1; e.stun = Math.max(e.stun || 0, 60); e.flash = 6; e.vx = s * 3; if (!solid(e.x + s * 18, e.y - 10) && !solid(e.x + s * 18, e.y - 30)) e.x += s * 18; spawnFx('spark', e.x, e.y - 30); }
}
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
  const S = G.scen; if (!S) return rest(); const p = G.player, d = S.def, lv = roomLv(G.room), K = KIND[d.type] || KIND.ambush; S.t++;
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
    K.tick(S, d, lv);
    return;
  }
  // done: the red fades from the doors
  S.glow = Math.max(0, S.glow - 0.025); if (S.glow <= 0 && S.t > 120) { G.scen = null; G.note = null; }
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
// done: the ways open. late: the hour was struck first (toll, flight): the prize still comes, the hour's draught does not
function finish(S, late = false) {
  const p = G.player, d = S.def; root(false); S.phase = 'done'; S.t = 0; setLock(false); G.note = null; G.save.scen[G.roomId] = 1; if (S.goal && S.goal.hit) S.goal.dead = true;
  if (NEW[d.type]) cull(S, true);   // whatever came with it goes with it
  G.banner = { text: (!late && d.won) || 'THE WAY IS OPEN', t: 0, gold: true }; sfx('level');
  for (let i = 0; i < (S.first ? 8 : 4) / (late ? 2 : 1); i++) G.drops.push({ type: 'coin', x: p.x + irnd(-30, 30), y: p.y - 60, vx: irnd(-12, 12) / 10, vy: -irnd(20, 36) / 10, t: 0, rest: false, v: irnd(4, 9) + roomLv(G.room) * 2 });
  if (!NEW[d.type]) { if (S.first) G.drops.push({ type: 'vial', x: p.x, y: p.y - 70, vx: 0, vy: -3, t: 0, rest: false }); }
  else reward(S, late);
  storeSave();
}
// what the newer kinds pay, straight into his keeping, each on its card through found(): the first time a thing of the
// room's depth (or, with nothing left at that depth, a draught); done within the hour, a draught besides; after that,
// now and then a draught
function reward(S, late) {
  const p = G.player, d = S.def; motes(p.x, p.y - 20, 14, ['#f7d868', '#fff6c4', '#d9a633']);
  const vial = () => draughtFound(G.player.x, G.player.y - 60);
  let given = false;
  if (S.first) { const t = tierAt(roomLv(G.room)), id = pickTiered(t - 1, t + 2); given = !!(id && grant(id)); if (!given) { vial(); given = true; } }
  if (d.time && !late) vial();   // the hour kept
  else if (!given && !S.relit && Math.random() < 0.5) vial();
}
// it went wrong (the thing kept was lost): the doors open on nothing, the raiders slip away, and the thing stands dark
// with its prize until he lights it again
function lose(S, text) {
  root(false); S.phase = 'done'; S.t = 0; setLock(false); G.note = null; if (S.goal) S.goal.dead = true; for (const e of S.foes) e.goal = null;
  cull(S); G.save.scen[G.roomId] = S.first ? 2 : 3;   // 2: lost before it was won (its prize still waits), 3: lost after
  G.banner = { text, sub: S.def.lostSub || 'LIGHT IT AGAIN WHEN YOU ARE READY.', t: 0 }; sfx('deny'); storeSave();
}
// a death or a way out by other means: the room lets go
export function dropScenario() { root(false); if (G.scen && G.lock) setLock(false); G.scen = null; G.lock = false; G.note = null; }

// what he still has to deal with, for the marks (src/marks.js)
export function scenMarks() {
  const S = G.scen; if (!S || S.phase !== 'run' || !G.player || G.player.dead) return null;
  const K = KIND[S.def.type] || KIND.ambush; return K.marks ? K.marks(S) : foeMarks(S, false);
}

// ---- drawing, in the world under the props and the foes: the things the scenario stands in the room, the lines of its
// wards, the rings of its bells, and the red on every way out (a ward of light in each doorway and across each hatch; the
// leaves themselves are reddened in src/doors.js); the one door that is the way on stands gold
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
// a nest that breeds: the dark of a gnawed hole low in its staves, and now and then the eyes of what is inside
function infest(ctx, o, cx, cy) {
  const b = objBox(o), x = Math.round(o.x - cx) + ((o.x >> 4) & 1 ? 3 : -4), y = Math.round(b[1] + b[3] * 0.62 - cy);
  px(ctx, x - 2, y, 5, 3, INK); px(ctx, x - 1, y - 1, 3, 1, INK); px(ctx, x - 1, y + 3, 3, 1, '#2a1a12');
  const t = (G.tick + o.x) % 200; if (t < 120 && (t < 50 || t > 60)) { px(ctx, x - 1, y + 1, 1, 1, '#ee7a55'); px(ctx, x + 1, y + 1, 1, 1, '#ee7a55'); }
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
      if (piece(ctx, o.ref, o, cx, cy, o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0)) infest(ctx, o, cx, cy);
      if (run && o.hp < o.max) { const b = objBox(o); wbar(ctx, Math.round(o.x - 8 - cx), Math.round(b[1] - 6 - cy), 16, o.hp, o.max, ['', '', '', '#a81d2b', '#d2433a']); }
    } else if (o.k === 'stone') {
      if (o.broken) continue;
      piece(ctx, o.ref, o, cx, cy, o.hurt > 0 ? (o.hurt & 2 ? 1 : -1) : 0);
      const m = S && S.mark; if (run && m && !gone(m) && m.warded) {   // a line of light from the stone to her: it feeds her ward
        const b = objBox(o), x0 = o.x, y0 = b[1] + 8, x1 = m.x, y1 = m.y - 30, dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy), n = Math.floor(dist / 6), off = (tick >> 1) % 6;
        for (let i = 1; i < n; i++) { const t = (i * 6 + off) / dist; if (t >= 1) break; px(ctx, x0 + dx * t - cx, y0 + dy * t - cy, 1, 1, i % 3 ? PURPLE[3] : BLUE5); }
      }
    } else if (o.k === 'goal' && run && !o.gone) {   // the place to reach: a standing light (its mark stands over it: src/marks.js)
      const x = Math.round(o.x - cx), y = Math.round(o.y - cy);
      for (let j = 0; j < 60; j += 2) { const w = j < 20 ? 3 : 2; if (((j + (tick >> 2)) % 6) < 4) px(ctx, x - (w >> 1), y - j - 2, w, 2, j < 30 ? GOLD[4] : GOLD[3]); }
    }
  }
  // the kindle: how far the tinder has taken, over the brazier he holds it to
  if (run && S.def.type === 'kindle') for (const f of fires()) if (f.cold && f.heat > 0) { const on = f === S.at; wbar(ctx, Math.round((on ? G.player.x : f.x) - 9 - cx), Math.round(f.y - (on ? 74 : 40) - cy), 18, f.heat, KINDLE, GOLD); }   // over his head while he holds it (he stands in front of it), else over the brazier
  // the warded one: her ward, a slow ring of violet points round her
  const m = run && S.mark; if (m && !gone(m) && m.warded) { const st = m.fam ? foeBox(m) : [m.x - 8, m.y - 40, 16, 40], r = Math.max(st[3], st[2]) * 0.6, x = m.x - cx, y = st[1] + st[3] / 2 - cy, a0 = tick * 0.025;
    for (let i = 0; i < 28; i++) { const a = a0 + (i / 28) * Math.PI * 2, q = i % 7; if (q === 6) continue; px(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.9, 2, 2, q === 0 ? BLUE5 : q < 3 ? PURPLE[4] : PURPLE[3]); } }   // arcs of violet with a bright head, a gap between them, turning
}
export function drawScenario(ctx, cx, cy) {
  if (G.sobj && G.sobj.length) drawObjs(ctx, cx, cy); else if (G.scen && G.scen.phase === 'run' && G.scen.def.type === 'kindle') drawObjs(ctx, cx, cy);
  const S = G.scen; if (!S || S.glow <= 0) return; const r = G.room, lvl = Math.ceil(S.glow * 4), fl = (G.tick >> 3) & 1;
  const bar = (x, y, w, h, vert, ramp = RED) => {
    x = Math.round(x - cx); y = Math.round(y - cy); if (x > G.ww || x + w < 0 || y > G.wh || y + h < 0) return;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = vert ? Math.abs(i - (w - 1) / 2) / (w / 2) : Math.abs(j - (h - 1) / 2) / (h / 2), k = d < 0.25 ? 3 : d < 0.5 ? 2 : d < 0.8 ? 1 : 0, on = k >= 4 - lvl && (k > 1 || ((i + j + fl) & 1) === 0);
      if (on) { ctx.fillStyle = ramp[k]; ctx.fillRect(x + i, y + j, 1, 1); } }
  };
  const way = S.goal && S.goal.door, GO = [GOLD[1], GOLD[2], GOLD[3], GOLD[4]];
  for (const d of r.doors) { const west = d.x + d.w / 2 < G.rw / 2; bar(west ? d.x + d.w - 3 : d.x - 4, d.y, 7, d.h, true, d === way ? GO : RED); }
  for (const h of hatches(r)) bar(h.x0 * TILE, h.n ? 26 : h.y0 * TILE + 2, (h.x1 - h.x0 + 1) * TILE, 7, false);
}
