// The great of the City State of Phobos: knight-captains of Velscour's blood-red host, the duellist duke of the Duke's
// Row, the standard-bearer of General Varkoth's Iron Ward, a lich in robes and rot, the black knight, the Chain Duke's
// champion and the skull knights of the Ossuary Guard. Painted by tools/art/foes/lords.mjs (atlas foe_lords). Pure
// behaviour: no imports.
// ==== drill: the same in the five Phobos families (cutpurses, magi, citydead, soldiery, lords); each module carries
// its own copy because a family module imports nothing. The art (tools/art/foes/_phobos.mjs) bakes into each animation
// its walking pace (speed, px a tick, so the feet stay planted), the boxes its blows hurt in (hit, by frame), the points
// its missiles leave from (rel) and its events (ev: tell, call, parry, mark, ward, plant, shake).
const sgn = (v) => (v < 0 ? -1 : 1);
const onScreen = (F, x, y, m = 0) => { const G = F.G, c = G.cam; return x > c.x - m && x < c.x + G.ww + m && y > c.y - m && y < c.y + G.wh + m; };
const names = (pre, n) => Array.from({ length: n }, (_, i) => `${pre}_${i}`);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return; e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
const rest = (e, F, cd) => { play(e, F, 'idle'); if (cd !== undefined) e.cd = cd; };
// a step along the floor: 0 it moved, 1 a wall (or the room's end), 2 the floor ends
function stepBy(e, F, dx) { return F.step(e, dx); }   // the footing every family shares (src/foes.js)
// a step at the playing animation's own pace
const pace = (e, F, k = 1) => { const an = F.an(e); return stepBy(e, F, e.face * ((an && an.speed) || 1) * k); };
// from the frame it was on to the one it is on now: missiles let go, events, the swish of a blow; then the blow itself
function run(e, F, b) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      j++; if (j >= n) { if (!an.loop) break; j = 0; }
      if (an.rel && an.rel[j] && b.rel) b.rel(e, F, e.x + e.face * an.rel[j][0], e.y + an.rel[j][1]);
      if (an.ev && an.ev[j]) { const v = an.ev[j]; if (v.shake && F.seen(e, 20)) { F.shake(3); F.spawnFx('dust', e.x + e.face * 20, e.y); } if (b.ev) b.ev(e, F, v, j); }
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx(b.heavy ? 'swingHeavy' : 'swing');
    }
    e.fi = i;
  }
  if (an.hit && an.hit[i] && !e.hd) { const was = F.p.inv; if (F.strike(e, an.hit[i], dmgOf(e, F, b.mult && b.mult[e.anim]))) { e.hd = true; if (b.onHit && !was) b.onHit(e, F); } }
}
const dmgOf = (e, F, k = 1) => Math.round(F.st(e).atk * (k || 1) * (e.rally > 0 ? 1.25 : 1));
function startOf(an, i) { if (typeof an.dur === 'number') return an.dur * i; let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; }
// hold a frame (while something lasts)
function hold(e, F, i) { const an = F.an(e); if (an && F.frame(e) >= i) { e.at = startOf(an, i) + 1; e.fi = i; } }
// how far ahead of his feet an animation's blows reach
const RCH = {};
function reach(e, F, anim) {
  const key = e.kind + ':' + anim; if (RCH[key] !== undefined) return RCH[key];
  const a0 = e.anim; e.anim = anim; const an = F.an(e); e.anim = a0; if (!an) return 36;
  let r = 0; for (const k in an.hit || {}) r = Math.max(r, an.hit[k][0] + an.hit[k][2]); return (RCH[key] = r || 36);
}
// he knows you are there: near and roughly level, or on his screen; he forgets you when you are far gone
function aware(e, F) {
  return F.aware(e);   // (src/foes.js: one wake test for every family)
}
// walk toward him until `want` px off; true while walking
function close(e, F, want) {
  const adx = Math.abs(F.dx(e));
  e.want = want;   // the choreography layer (src/foes.js): a ledge is hopped, a gap jumped, a drop taken; stopped, it works its footsies
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } play(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); return true; }
  if (e.state === 'walk') play(e, F, 'idle'); return false;
}
// a caster or a bowman keeps between lo and hi px off: in when far, back (turned away, walking) when near
function keep(e, F, lo, hi) {
  const adx = Math.abs(F.dx(e));
  if (adx < lo && !e.cornered) { flee(e, F, F.irnd(28, 50), 'back'); return true; }
  if (adx > hi) return close(e, F, hi - 10);
  if (e.state === 'walk') play(e, F, 'idle'); F.face(e); return false;
}
function flee(e, F, t, st = 'flee', anim = 'walk') { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); play(e, F, anim, st); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { if (e.bump) e.cornered = 60; F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// a missile's velocity at his chest from (x, y)
function aim(F, x, y, v, up = 30) { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; }
// a lobbed missile's velocity to land at his feet, at horizontal speed vx (gravity g)
function lobAt(F, x, y, vx, g, tx = F.p.x, ty = F.p.y) { const T = F.clamp(Math.abs(tx - x) / vx, 14, 80); return [sgn(tx - x) * Math.abs(tx - x) / T, F.clamp((ty - y - 0.5 * g * T * T) / T, -7, 2)]; }
const floorBelow = (F, x, y, d = 200) => F.floorAt(x, y - 30, y + d);
// the dead only ever come up out of earth: a zone that is not walked in from the edge
const earthy = (e) => e.zone && e.zone.from !== 'edge';
// a missile drawn from the family's atlas by its own frame list (s.set), turned to its way only by flipping
function drawSet(ctx, s, sx, sy, F) { const i = Math.floor(s.t / (s.dur || 4)) % s.set.length; F.drawFrame(ctx, s, s.set[s.stuck ? s.set.length - 1 : i], sx, sy, s.vx < 0 || s.flip, null); }
// a blow that lands where a mark was laid: [x - w/2, y - h, w, h] hurts while frames lo..hi of its set play
function zoneHit(s, F) { const p = F.p, fi = Math.floor(s.t / (s.dur || 4)); if (s.hd || fi < s.lo || fi > s.hi || p.dead) return; const pb = [p.x - 6, p.y - 54, 12, 54]; if (pb[0] < s.x + s.w / 2 && pb[0] + pb[2] > s.x - s.w / 2 && pb[1] < s.y && pb[1] + pb[3] > s.y - s.hh) { F.hurt(s.dmg2, s.x); s.hd = true; } }
const IDLE = { idle: 1, walk: 1 };
// the family's think / hit / die from its kinds' drill B: free(e, F) decides in idle and walk; B[state] runs a state;
// ev, rel, onHit; guard(e, dmg, a, F) false turns a blow; poise: the share of his life a blow must take to stagger him
function drill(B, o = {}) {
  return {
    init(e, F) { play(e, F, 'idle'); e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.cornered = 0; const b = B[e.kind]; if (b.init) b.init(e, F); },
    think(e, F) {
      if (!F.an(e)) return;   // the atlas is still on its way
      const b = B[e.kind];
      if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
      if (e.cd > 0) e.cd -= e.rally > 0 ? 2 : 1; if (e.cd2 > 0) e.cd2--; if (e.rally > 0) e.rally--; if (e.cornered > 0) e.cornered--;
      if (e.ward > 0 && --e.ward <= 0) e.wardN = 0;
      if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
      run(e, F, b);
      const s = e.state;
      if (s === 'walk' || s === 'flee' || s === 'back') { const r = pace(e, F, s === 'back' ? 0.8 : 1); if (r) e.bump = r; }
      if (IDLE[s]) { if (F.p.dead) { if (s === 'walk') rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
      else if (b[s]) b[s](e, F);
      else if (s === 'flee' || s === 'back') fleeing(e, F);
      else if (F.done(e)) rest(e, F);
    },
    hit(e, dmg, a, F) {
      const b = B[e.kind];
      if (e.state === 'away') return false;   // not there (the blinker between places)
      if (b.guard && b.guard(e, dmg, a, F) === false) return false;
      if (e.wardN > 0) { e.wardN--; if (!e.wardN) e.ward = 0; F.spawnFx('burst', e.x, e.y - 30); F.sfx('tick'); return false; }
      if (e.hp - dmg <= 0) return true;
      if (b.hurt && b.hurt(e, dmg, a, F) === false) return true;
      e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt', po = b.poise ?? 0;
      const by = a.cls === 'heavy' ? (b.firm ? e.pz >= e.hpMax * po : true) : e.pz >= e.hpMax * po * (busy ? 2 : 1);
      if (by && (e.ground || e.hang === false || b.air)) { e.pz = 0; play(e, F, 'hurt'); e.kb = sgn(e.x - F.p.x) * (a.cls === 'heavy' ? 3 : 1.8); e.cd = Math.max(e.cd, 14); }
      return true;
    },
    die(e, F) { const b = B[e.kind]; play(e, F, 'death'); e.vx = 0; e.box = null; e.rally = 0; e.hang = false; if (b.die) b.die(e, F); return true; },
    dieThink(e, F) {
      if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
      if (F.done(e)) F.gone(e);
    },
  };
}
// ==== end drill

const SKULL = names('lo_skull', 4);
// ---- the knights' own helpers (this module only)
// an animation begun without the drill's gate (inside a string of blows, or with the token claimed by hand)
function force(e, anim, state = anim) { e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
// on to the start of frame i (what the frames before it carry is skipped)
function seek(e, F, i) { const an = F.an(e); if (an) { e.at = startOf(an, i); e.fi = i - 1; } }
// a light blow from the front turned on steel: no hurt, a spark, a step back; never a heavy blow, a crushing one or a
// spell, and not again for `wait` ticks. True when it was turned.
function parry(e, F, a, chance, wait = 200) {
  if (a.quiet || a.cls === 'heavy' || a.kind === 'crush' || a.el || sgn(F.p.x - e.x) !== e.face) return false;
  if (e.t < (e.pryT || 0) || Math.random() > chance) return false;
  e.pryT = e.t + wait; F.sfx('tick'); F.spawnFx('spark', e.x + e.face * (F.st(e).w + 6), e.y - F.st(e).h * 0.62); e.kb = -e.face * 0.9; return true;
}

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
// Alternate high and low lines. Punish a retreat with a committed thrust,
// and catch a jump with the rising cut. Keep the facing locked after the tell.
const forms = {
  knightcaptain: ['attack', 'impale', 'rising', 'reap'],
  blackknight: ['rising', 'reap', 'attack', 'impale'],
  skullknight: ['impale', 'attack', 'reap', 'rising'],
};
function duel(e, F, cd) {
  const list = forms[e.kind];
  if (!list) { play(e, F, 'attack'); e.cd = F.irnd(...cd); return; }
  const turn = e.form || 0, distance = Math.abs(F.dx(e));
  let move = list[turn % list.length];
  if (!F.p.onGround && F.dy(e) < -10) move = 'rising';
  else if (distance > reach(e, F, move) + 2 && list.includes('impale')) move = 'impale';

  if (move === e.lastForm) move = list[(list.indexOf(move) + 1) % list.length];
  if (distance < 35) move = 'check';
  play(e, F, move);
  if (e.anim !== move) return;
  e.form = turn + 1; e.lastForm = move;
  e.cd = F.irnd(...cd);
}

const melee = (cd, o = {}) => (e, F) => {
  if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
  if (o.first && o.first(e, F, adx)) return;
  if (close(e, F, r - (o.slack ?? 6))) return; F.face(e);
  if (e.cd <= 0 && level(e, F, o.up ?? 40) && adx < r + 4) duel(e, F, cd);
};
// a charge: braced (the tell), then head down at the run until past him, at a wall, or spent
const charger = (e, F, adx) => { if (e.cd2 <= 0 && adx > 110 && adx < 260 && level(e, F, 30)) { F.face(e); play(e, F, 'brace', 'brace'); e.cd2 = F.irnd(240, 360); return true; } return false; };
const brace = (e, F) => { if (e.at > 16) { play(e, F, 'charge', 'charge'); e.runT = 58; F.sfx('dash'); } };
function charging(e, F) {
  e.softT = F.G.tick + 2;   // the level blade is the harm in it, not the man under it: down on one knee it goes over you, and off the ground you go over it
  const r = pace(e, F, 1); if ((e.t & 7) === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
  if (r || --e.runT <= 0 || (F.dx(e) * e.face < -40)) { if (r === 1 && F.seen(e, 10)) F.shake(3); rest(e, F, F.irnd(30, 50)); }
}
// the captain's footwork: crowded inside his sword's length while he waits on his cooldown, he springs back (no oftener
// than every four seconds) and the point comes off the landing behind a glint. Be off its line when he lands.
const giveGround = (e, F, adx) => {
  if (adx >= 30 || e.cd <= 0 || e.t < (e.gvT || 0) || !level(e, F)) return false;
  e.gvT = e.t + 240; if (!F.hopBack(e, 0.95)) return false;
  e.mv.after = (q) => { F.face(q); play(q, F, 'impale', 'counter'); if (q.anim === 'impale') { F.telegraph(q, 'glint', 10, { tip: [26, -44, 54, 9] }); q.cd = F.irnd(70, 100); } };
  return true;
};
// Knight-Captain: plate, the two-handed sword brought over the top; from a distance he braces and charges.
B.knightcaptain = { poise: 0.35, firm: true, heavy: true, free: melee([70, 100], { first: (e, F, adx) => giveGround(e, F, adx) || charger(e, F, adx) }), brace, charge: charging,
  // the second cut: two overhead blows in five are not let lie. As the sword comes up off the floor it is brought back
  // across at the knees (the reap) behind a short glint: jump it.
  attack(e, F) {
    const i = F.frame(e); if (i < 5) { e.ch = 0; return; }
    if (i >= 6 && !e.ch) { e.ch = 1;
      if (Math.random() < 0.4 && level(e, F) && Math.abs(F.dx(e)) < reach(e, F, 'reap') + 12) { F.face(e); force(e, 'reap', 'second'); seek(e, F, 1); F.telegraph(e, 'glint', 8, { tip: [24, -31, 52, 22] }); e.lastForm = 'reap'; e.cd = F.irnd(70, 100); return; } }
    if (F.done(e)) rest(e, F);
  },
};
// Duellist Duke: rapier and dagger. Most blows from the front he turns aside with the dagger and answers at once.
B.duellistduke = {
  poise: 0.3,
  free: melee([35, 60], { slack: 10 }),
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = IDLE[e.state] || e.state === 'parry';
    if (!front || !up || a.cls === 'heavy' || a.el || e.cd2 > 0) return true;
    if (Math.random() < 0.65) { play(e, F, 'parry'); e.cd2 = 36; return false; }
    return true;
  },
  parry(e, F) { if (F.done(e)) { F.face(e); play(e, F, 'riposte'); } },
};
// Standard-bearer: plants the Iron Ward's standard; every soldier near fights the harder (and faster) a while, and
// one more of the Ward comes to it.
B.standardbearer = {
  poise: 0.3,
  free: melee([60, 90], { first: (e, F) => { if (!e.noRally && e.cd2 <= 0 && F.seen(e, -20)) { F.face(e); play(e, F, 'rally'); e.cd2 = F.irnd(600, 800); return true; } return false; } }),   // a hunt (src/scenario.js) sets noRally once his colours waver, and noCall throughout
  ev(e, F, v) {
    if (v.plant) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 8, e.y); }
    if (v.call && !e.noRally) { for (const o of F.G.enemies) if (!o.dead && !o.dying && Math.abs(o.x - e.x) < 220 && Math.abs(o.y - e.y) < 90) o.rally = 420; F.sfx('ok');
      if (e.noCall) return;
      const G = F.G, x = e.face > 0 ? G.cam.x - 20 : G.cam.x + G.ww + 20, f = floorBelow(F, x, e.y - 30, 90); if (f !== null && x > 20 && x < G.rw - 20) { const m = F.spawn(Math.random() < 0.5 ? 'ironhalberd' : 'ironsword', x, f, { lv: e.lv }); if (m) m.aw = true; } }
  },
};
// Lich: floats a hand's breadth off the ground; throws skulls that turn after him, and calls the dead up out of earth.
B.lich = {
  poise: 0.3, firm: true,
  free(e, F) {
    if (!aware(e, F)) return;
    if (e.cd2 <= 0 && earthy(e) && F.dist(e) < 260) { F.face(e); play(e, F, 'summon'); e.cd2 = F.irnd(360, 480); return; }
    if (keep(e, F, 90, 210)) return;
    if (e.cd <= 0 && level(e, F, 100, 70)) { play(e, F, 'attack'); e.cd = F.irnd(80, 120); }
  },
  rel(e, F, x, y) { const [vx, vy] = aim(F, x, y, 2.4); F.shoot(e, { x, y, vx, vy, r: 6, home: 0.07, set: SKULL, dur: 4, draw: drawSet, life: 220, parry: true, dmg: dmgOf(e, F) }); F.sfx('groan'); },
  ev(e, F, v) {
    if (!v.call) return; const p = F.p;
    for (const dx of [-1, 1]) { const x = p.x + dx * F.irnd(40, 80), f = floorBelow(F, x, p.y - 20, 60); if (f === null || F.wallAt(x, f, 6, 40)) continue; if (F.spawn(Math.random() < 0.3 ? 'charnelknight' : 'risen', x, f, { lv: e.lv, spawned: 'earth' })) F.spawnFx('mound', x, f + 1); }
    F.sfx('rise');
  },
};
// the leap: from a way off (no oftener than every seven seconds, and never while the charge is ready) the whole black
// weight of him goes up and comes down a stride short of you with the axe already falling. A rune marks where it
// bites and he does not turn from it: be off the rune, then get behind him.
const leap = (e, F, adx) => {
  if (e.cd > 0 || e.t < (e.leapT || 0) || adx < 120 || adx > 205 || !level(e, F, 40)) return false;
  const tx = F.p.x - sgn(F.dx(e)) * 54; F.face(e); const d = e.face; if (!F.vault(e, tx)) return false;
  e.leapT = e.t + 420; e.cd = 150; F.claimToken(e, 1, 200);
  const f = F.floorAt(tx, e.y - 60, e.y + 80); if (f !== null) F.rune(tx + d * 54, f, 62, { w: 30 });
  F.telegraph(e, 'heavy', 18, { hold: false });
  e.mv.after = (q) => { q.face = d; force(q, 'attack', 'fall'); seek(q, F, 2); F.telegraph(q, 'heavy', 8, { tip: [32, -63, 45, 27] }); q.cd = F.irnd(110, 140); };
  return true;
};
// Black Knight: black plate, the great axe over the top with both hands; he too braces and charges.
B.blackknight = { poise: 0.4, firm: true, heavy: true, free: melee([80, 110], { first: (e, F, adx) => charger(e, F, adx) || leap(e, F, adx) }), brace, charge: charging,
  // the haft across his front at the rest: one light blow in three from the front is turned on it (not again for three
  // seconds), and the axe comes the sooner. A heavy blow, a crushing one or a spell goes through; so does his back.
  guard(e, dmg, a, F) { if (!IDLE[e.state] || !parry(e, F, a, 0.33, 200)) return true; e.cd = Math.min(e.cd, 12); return false; },
};
// The Chain Duke's champion: the ball whirled round his head, then brought down a long way off.
B.chainchampion = { poise: 0.35, heavy: true, free: melee([80, 110], { slack: 10 }),
  // the wheel is a guard too: while the ball goes round his head, a thing thrown or shot at his front is struck out of
  // the air (one in each half second). Throw at his back, or wait until the ball is down.
  guard(e, dmg, a, F) {
    if (e.anim !== 'attack' || !a.thrown || a.el || a.quiet || sgn(F.p.x - e.x) !== e.face || e.t < (e.batT || 0)) return true;
    const i = F.frame(e); if (i < 1 || i > 4) return true;
    e.batT = e.t + 30; F.sfx('tick'); F.spawnFx('spark', e.x + e.face * 14, e.y - F.st(e).h - 4); return false;
  },
  // the back-lash: the ball is not let lie. Two times in five it is hauled round once more and brought down again, on
  // the other side of him if you have got behind (a short glint is all its tell): stay out of its length a beat longer.
  attack(e, F) {
    if (!F.done(e)) return;
    if (!e.twice && Math.random() < 0.4 && level(e, F, 60) && Math.abs(F.dx(e)) < reach(e, F, 'attack') + 24) { e.twice = true; F.face(e); force(e, 'attack'); seek(e, F, 3); F.telegraph(e, 'glint', 12, { tip: [30, -41, 27, 20] }); e.cd = F.irnd(80, 110); return; }
    e.twice = false; rest(e, F);
  },
};
// Skull knight: white plate, a skull on the shield he keeps up, the sword over the shoulder.
B.skullknight = { poise: 0.3, free: melee([55, 85]),
  // the answer off the shield: two blows rung off it in a row and the point comes straight out from behind the rim (a
  // glint, and not again for three seconds). Do not strike the shield twice: go round him, or break it with a heavy blow.
  block: (e, F) => {
    if (e.at <= 14) return;
    if (e.rung >= 2 && e.t >= (e.ripT || 0) && level(e, F) && Math.abs(F.dx(e)) < reach(e, F, 'impale')) {
      e.rung = 0; e.ripT = e.t + 200; F.face(e); play(e, F, 'impale', 'riposte');
      if (e.anim === 'impale') { F.telegraph(e, 'glint', 8, { tip: [26, -44, 43, 9] }); e.cd = F.irnd(55, 85); return; }
    }
    rest(e, F);
  },
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = IDLE[e.state] || e.state === 'block';
    // a blow that breaks the guard does not find him there twice: he gives ground behind the shield (once in four
    // seconds) and squares up again out of reach. Follow him in, or let him come.
    if (front && up && !a.el && !a.quiet && (a.cls === 'heavy' || a.kind === 'crush') && e.t >= (e.yieldT || 0)) { e.yieldT = e.t + 240; if (F.hopBack(e, 0.8)) e.mv.after = (q) => { q.rung = 0; q.cd = Math.max(q.cd, 20); }; }
    if (!front || !up || a.cls === 'heavy' || a.kind === 'crush' || a.el) return true;
    play(e, F, 'block'); e.rung = e.t - (e.rungT || 0) < 90 ? (e.rung || 0) + 1 : 1; e.rungT = e.t; e.kb = -e.face; return false;
  } };

// ------------------------------------------------------------------------------------------ the kinds
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.25, rare: 0.35, ...o });
const kinds = {
  knightcaptain: K('Knight-Captain', ['barracks', 'approach'], 30, 13, 2, 30, [6, 14], 11, 69, { armour: true, weak: ['crush', 'storm'], resist: ['slash', 'stab'] }),
  duellistduke: K('Duellist Duke', ['dukesrow'], 36, 11, 1, 30, [10, 20], 8, 56, { weak: ['crush', 'heavy'], resist: ['stab', 'thrust'], rare: 0.5 }),
  standardbearer: K('Iron Ward Standard-bearer', ['barracks'], 34, 9, 2, 24, [5, 12], 9, 58, { weak: ['crush', 'fire'], rare: 0.45 }),
  lich: K('Lich', ['magesrise', 'boneyards'], 30, 12, 1, 36, [8, 16], 8, 58, { weak: ['holy', 'crush'], resist: ['dark', 'ice', 'slash'], bloodless: true, rare: 0.55 }),
  blackknight: K('The Black Knight', ['approach', 'dukesrow'], 34, 15, 2, 40, [8, 18], 11, 68, { armour: true, weak: ['holy', 'crush'], resist: ['slash', 'stab', 'dark'], rare: 0.55 }),
  chainchampion: K("Chain Duke's Champion", ['chainmarket'], 46, 13, 2, 30, [8, 16], 14, 71, { armour: true, weak: ['thrust', 'stab'], resist: ['crush'], rare: 0.45 }),
  skullknight: K('Skull Knight', ['boneyards'], 30, 11, 2, 24, [5, 12], 11, 68, { weak: ['crush', 'holy'], resist: ['slash', 'dark'] }),
};

export default { id: 'lords', name: 'The Great of Phobos', kinds, ...drill(B) };
