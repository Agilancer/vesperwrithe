// Moves written as a score, for the old families whose clips carry no boxes of their own (slimes, constructs, deep, demons,
// frost and the rest of the dead): a move is a short list of beats played one after another, each
//   [state, clip, ticks, { f, tell, tip, face, in(e, F), go(e, F, t), hit, dmg, firm, low, sfx }]
//   state   what e.state is while it lasts: a word that is no liberty (src/foes.js LIBERTY), so that the core counts its windup;
//           'spent', 'stuck' and 'dazed' are limp: it hurts nobody then, and a blow finds it open (pays, below)
//   ticks   how long at the most;  f  the frame held all that while (none: the clip plays);  tell 'glint' | 'heavy' for the length of it
//   in      once, as it begins;  go  every tick (t from 1): true ends the beat early;  hit [fwd, up, w, h] strikes once in the beat
//   firm    a blow does not break it (a beat with a hit is firm by itself: only its windup and its rest are his to spoil)
// begin(e, F, SCORE) asks for the token and starts; playing(e, F) is called first in a family's think and is true while one runs.
// A score is a constant of its module: nothing is made anew while it plays. A pure module: F is the core's helpers.
const NONE = {};
function startOf(an, i) { if (typeof an.dur === 'number') return an.dur * i; let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; }
export function show(e, F, f) { const an = F.an(e); if (an) e.at = startOf(an, Math.min(f, an.frames.length - 1)); }
function enter(e, F, i) {
  const b = e.sc[i], o = b[3] || NONE; e.si = i; e.sct = 0; e.schd = false; e.state = b[0]; if (o.face) F.face(e); if (b[1]) F.anim(e, b[1], true);
  if (o.f !== undefined) show(e, F, o.f); if (o.tell) F.telegraph(e, o.tell, b[2], { hold: false, tip: o.tip }); if (o.sfx && F.seen(e, 20)) F.sfx(o.sfx); if (o.in) o.in(e, F); e.sca = e.anim;
}
// is the floor between them one floor? (a run along it is not begun at a gap, a kerb or a wall: it walks, and finds its way)
export function lane(e, F) { const d = Math.sign(F.p.x - e.x), n = Math.min(14, Math.floor(Math.abs(F.p.x - e.x) / 14)); for (let i = 1; i <= n; i++) { const x = e.x + d * i * 14, f = F.floorAt(x, e.y - 18, e.y + 18); if (f === null || Math.abs(f - e.y) > 9 || F.wallAt(x, e.y, 3, 24)) return false; } return true; }
export function begin(e, F, score, kind = 'melee') {
  if (score.lane === undefined) score.lane = score.some((b) => b[3] && b[3].lane);
  if (score.lane && !F.st(e).fly && !lane(e, F)) return false;
  if (!F.claimToken(e, 1, 260, kind)) { e.cd = Math.max(e.cd || 0, F.irnd(14, 26)); return false; }
  F.face(e); e.sc = score; enter(e, F, 0); return true;
}
export function stop(e, F) { e.sc = null; F.releaseToken(e); }
// true while a score plays; the tick it ends (or is broken by a blow, a hop of the core's) it returns false and the family thinks on
export function playing(e, F) {
  const M = e.sc; if (!M) return false; const b = M[e.si], o = b[3] || NONE;
  if (e.state !== b[0] || e.anim !== e.sca) { stop(e, F); e.cd = Math.max(e.cd || 0, 24); if (e.state === b[0]) e.state = 'idle'; return false; }   // (broken: it does not begin again on the spot)
  let over = ++e.sct >= b[2]; if (o.f !== undefined) show(e, F, o.f); else if (!e.ground && !F.st(e).fly) { const an = F.an(e); if (an && !an.loop && F.done(e)) e.at--; } else { const an = F.an(e); if (an && !an.loop && F.done(e)) e.at = F.len(e, e.anim) - 1; }
  if (o.go && o.go(e, F, e.sct) === true) over = true;
  if (e.sc !== M || e.dead || e.dying) return !!e.sc;
  if (o.hit && !e.schd && F.strike(e, o.hit, o.dmg ? Math.max(1, Math.round(F.st(e).atk * o.dmg)) : undefined)) e.schd = true;
  if (!over) return true;
  if (e.si + 1 < M.length) { enter(e, F, e.si + 1); return true; }
  stop(e, F); e.state = 'idle'; e.nextTech = Math.max(e.nextTech || 0, e.t + 30); return false;   // (nor does the core begin one of its techniques on the tick it is up again)
}
export const firm = (e) => { if (!e.sc) return false; const o = e.sc[e.si][3] || NONE; return !!(o.firm || o.hit); };
export const open = (e) => /^(spent|stuck|dazed)$/.test(e.state || '');
// struck in its opening a heavy thing pays for it: k more of the blow, in gold beside the number (called from a family's hit)
export function pays(e, F, dmg, a, k = 0.6) { if (open(e)) bonus(e, F, dmg, a, k); }
export function bonus(e, F, dmg, a, k = 0.6) { if ((a && (a.quiet || a.echo)) || dmg <= 0) return; const x = Math.max(1, Math.round(dmg * k)), st = F.st(e); e.hp -= x; F.number(e.x + 10, e.y - st.h - 16, x, '#ffd84a'); if (e.hp <= 0) e.hp = Math.min(dmg, 1); }
// ---- beats most scores use
// down again on its feet: a spring's flight. up: its speed; it comes down on where he is (or `past` px beyond him)
export const flight = (state, clip, up, o = {}) => [state, clip, 90, { firm: 1, ...o, in(e, F) { const T = up / 0.125, p = F.p, dx = p.x + F.clamp((p.vx || 0) * T * 0.35, -30, 30) + (o.past || 0) * e.face - e.x; F.jump(e, up, F.clamp(dx / T, -(o.max || 3.4), o.max || 3.4)); F.sfx('jump'); F.trail(e, 16); if (o.in) o.in(e, F); },
  go(e, F, t) { if (o.rise !== undefined) show(e, F, e.vy < 0 ? o.rise : o.fall ?? o.rise); if (o.go) o.go(e, F, t); return e.ground && t > 3; } }];
// down hard: dust, a shake, and it stays there, open
export const landed = (state, clip, ticks, o = {}) => [state, clip, ticks, { ...o, in(e, F) { F.shake(o.shake ?? 2); F.sfx(o.snd || 'thud'); const w = F.st(e).w; F.spawnFx('dust', e.x - w, e.y); F.spawnFx('dust', e.x + w, e.y); if (o.in) o.in(e, F); } }];
// along the floor, straight, at sp px a tick: over at a wall (o.wall: which beat it goes to is the next one all the same; e.bumped says so) or an edge
export const runs = (state, clip, ticks, sp, o = {}) => [state, clip, ticks, { firm: 1, lane: 1, ...o, in(e, F) { e.bumped = false; F.sfx('dash'); F.trail(e, ticks); if (o.in) o.in(e, F); },
  go(e, F, t) { if (o.go) o.go(e, F, t); e.straight = true; const r = F.step(e, e.face * (typeof sp === 'function' ? sp(t) : sp)); e.straight = false; if (t % 6 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y); if (r) { e.bumped = r === 1; if (e.bumped) { F.shake(3); F.sfx('thud'); } return true; } return !!(o.past && (F.p.x - e.x) * e.face < -o.past); } }];
// a table of kinds (each its own think and hit: _elements.js) that may begin scores: they are played before its think, and what is firm
// or open is looked to before its hit
export function scored(kinds, onHit) {
  for (const k in kinds) {
    const K = kinds[k], think = K.think, hit = K.hit, rest = K.rest || 'idle';
    K.think = (e, F) => { if (playing(e, F)) return; if (e.state === 'idle' && e.anim !== 'idle' && e.anim !== 'move' && e.anim !== 'hang') F.anim(e, rest, true); think(e, F); };
    K.hit = (e, dmg, a, F) => { pays(e, F, dmg, a, K.pay ?? 0.6); if (firm(e) || open(e)) return undefined; return hit ? hit(e, dmg, a, F) : onHit(e, dmg, a, F, { armoured: K.armour }); };
  }
  return kinds;
}
// one of the remade that keeps its distance (a module of redo/): the great spell said, it has no breath for another; it stands there, and what
// he gets to it in that time tells more
export function winded(mod, after, ticks = 52, k = 0.6) {
  const think = mod.think, hit = mod.hit, OUT = [['spent', 'idle', ticks]];
  mod.think = (e, F) => { if (playing(e, F)) { if (e.cd > 0) e.cd--; return; } const was = e.state; think(e, F); if (after[was] && e.state === 'idle' && !e.mv) { begin(e, F, OUT); e.fi = -1; } };
  mod.hit = (e, dmg, a, F) => { pays(e, F, dmg, a, k); return open(e) ? true : hit(e, dmg, a, F); };
  return mod;
}
