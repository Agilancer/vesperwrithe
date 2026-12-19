// Velscour's soldiers in the City State of Phobos, in his liveries: blood red in the city (spear, halberd, crossbow,
// tower shield, sword, the sergeant, the wall bowmen), the Lantern Watch with their lanterns and bills (Velscour's
// curfew men; the Quiet Watch of the owner's book are Straker's friends and are not here), grey with gold for General
// Varkoth's Iron Ward in the Barracks, white with skulls for the Ossuary Guard of the Bone Yards, royal blue for the
// Rise Wardens and forest green for the Sluice Guard. Royal blue and grey-with-gold never share a district. Painted by
// tools/art/foes/soldiery.mjs (atlas foe_soldiery). Pure behaviour: no imports.
// ==== drill: the same in the five Phobos families (cutpurses, magi, citydead, soldiery, lords); each module carries
// its own copy because a family module imports nothing. The art (tools/art/foes/_phobos.mjs) bakes into each animation
// its walking pace (speed, px a tick, so the feet stay planted), the boxes its blows hurt in (hit, by frame), the points
// its missiles leave from (rel) and its events (ev: tell, call, parry, mark, ward, plant, shake).
const sgn = (v) => (v < 0 ? -1 : 1);
const onScreen = (F, x, y, m = 0) => { const G = F.G, c = G.cam; return x > c.x - m && x < c.x + G.ww + m && y > c.y - m && y < c.y + G.wh + m; };
const names = (pre, n) => Array.from({ length: n }, (_, i) => `${pre}_${i}`);
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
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
  if (F.p.dead) return (e.aw = false);
  const d = F.dist(e); if (e.aw) { if (d > 460) e.aw = false; return e.aw; }
  if ((d < 240 && Math.abs(F.dy(e)) < 110) || F.seen(e, -24)) e.aw = true; return e.aw;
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

// ------------------------------------------------------------------------------------------ missiles
const BOLT = names('bolt', 16), ARROW = names('arrow', 16);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
// Alternate high and low lines. Punish a retreat with a committed thrust,
// and catch a jump with the rising cut. Keep the facing locked after the tell.
const forms = {
  redsword: ['impale', 'reap', 'attack', 'rising'],
  redshield: ['attack', 'rising', 'impale', 'reap'],
  redhalberd: ['attack', 'reap', 'rising', 'impale'],
  redspear: ['attack', 'reap', 'rising'],
  watchman: ['reap', 'impale', 'attack', 'rising'],
  sergeant: ['attack', 'rising', 'reap', 'impale'],
  ironsword: ['rising', 'attack', 'impale', 'reap'],
  ironhalberd: ['reap', 'attack', 'rising', 'impale'],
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
  play(e, F, move, e.kind === 'redspear' && move === 'attack' ? 'poke' : move);
  if (e.anim !== move) return;
  e.form = turn + 1; e.lastForm = move;
  e.cd = F.irnd(...cd);
  if (e.state === 'poke') e.at = 9;
}

// a soldier of the line: in to his weapon's reach, and the blow when he is level with him
const line = (cd = [55, 85], o = {}) => (e, F) => {
  if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
  if (o.call && o.call(e, F)) return;
  if (close(e, F, r - (o.slack ?? 6))) return; F.face(e);
  if (e.cd <= 0 && level(e, F, o.up ?? 36) && adx < r + 4) duel(e, F, cd);
};
// a shield kept square to him: blows from the front ring off it unless heavy, a crush or a spell
const shield = (p = 1) => (e, dmg, a, F) => {
  const front = sgn(F.p.x - e.x) === e.face, up = IDLE[e.state] || e.state === 'block';
  if (!front || !up || a.cls === 'heavy' || a.kind === 'crush' || a.el || Math.random() > p) return true;
  play(e, F, 'block'); e.blocks = (e.blocks || 0) + 1; e.kb = -e.face * 1.2; if (e.blocks >= 3) { e.cd = 0; e.blocks = 0; } return false;
};
const blockEnd = (e, F) => { if (e.at > 14) rest(e, F); };
// the bowmen: keep off, and loose when he is in sight and range
const shooter = (lo, hi, cd) => (e, F) => {
  if (!aware(e, F)) return; if (keep(e, F, lo, hi)) return;
  if (e.cd <= 0 && F.seen(e, -10) && level(e, F, 120, 80)) { play(e, F, 'attack'); e.cd = F.irnd(cd[0], cd[1]); }
};
const loose = (set, v, g, k = 1) => (e, F, x, y) => { const [vx, vy] = aim(F, x, y, v); F.shoot(e, { x, y, vx, vy: vy - (g ? Math.abs(F.dx(e)) * g * 0.5 / v : 0), g, r: 3, set, draw: drawAngled, stick: 90, parry: true, life: 200, dmg: dmgOf(e, F, k) }); F.sfx('shot'); };
// more of them from beyond the edge of his sight (the sergeant's whistle, the watchman's cry): at most two alive
function callUp(e, F, kinds) {
  e.called = (e.called || []).filter((m) => !m.dead && !m.dying); if (e.called.length >= 2) return;
  const G = F.G, side = Math.random() < 0.5 ? -1 : 1;
  for (const sd of [side, -side]) { const x = sd > 0 ? G.cam.x + G.ww + 20 : G.cam.x - 20, f = floorBelow(F, x, e.y - 30, 90); if (f === null || x < 20 || x > G.rw - 20 || F.wallAt(x, f, 8, 40)) continue;
    const m = F.spawn(kinds[F.irnd(0, kinds.length - 1)], x, f, { lv: e.lv }); if (m) { m.aw = true; e.called.push(m); } return; }
}
// ---- the spear and the tower shield (this module's own kits)
// an animation begun without the drill's gate (the token is already held)
function force(e, anim, state = anim) { e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
// a tell that stands in for the automatic one on this frame (src/foes.js holds a marked windup by itself: not twice)
function tell(e, F, k, n, tip) { F.telegraph(e, k, n, { tip }); e.tgA = e.anim; e.tgAt = e.at; e.tgDone = true; }
// Spearman: a quick poke, then a held breath and the long lunge; a hop and a thrust at a man in the air; too close, he
// gives ground and the point comes at once
B.redspear = { poise: 0.15,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e), r = reach(e, F, 'attack');
    if (!F.p.onGround && dy < -20 && dy > -90 && adx < r + 10 && e.t >= (e.aaT || 0)) { F.face(e); if (play(e, F, 'hopthrust', 'aa')) { e.hopd = 0; e.dl = 0; e.aaT = e.t + 80; e.cd = Math.max(e.cd, 40); } return; }
    if (adx < 24 && level(e, F, 40) && e.t >= (e.brT || 0)) { e.brT = e.t + 70; if (F.hopBack(e, 0.85)) { e.mv.after = (q) => { q.cd = Math.min(q.cd, 4); }; return; } }
    if (close(e, F, r - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r + 4) duel(e, F, [55, 85]);
  },
  poke(e, F) { if (F.frame(e) < 5) return; F.face(e); if (level(e, F, 36) && Math.abs(F.dx(e)) < reach(e, F, 'attack') + 30) { force(e, 'attack', 'lunge'); e.sp = 0; } else rest(e, F); },
  lunge(e, F) {
    const i = F.frame(e);
    if (i === 2 && !e.sp && !e.tg) { tell(e, F, 'glint', F.irnd(14, 24), F.an(e).hit[3]); e.sp = -1; }
    if (i >= 3 && i <= 4) { if (e.sp <= 0) { e.sp = 3.4; F.trail(e, 12); F.sfx('dash'); } stepBy(e, F, e.face * e.sp); e.sp *= 0.88; }
    if (F.done(e)) rest(e, F, Math.max(e.cd, F.irnd(40, 65)));
  },
  // the hop thrust (its own clip): sunk low with the point cocked up at him (its tell on the ground), then up off his
  // feet and the spear driven up through his fists; he comes down point level, holding the last frame till he lands
  aa(e, F) {
    const i = F.frame(e);
    if (i === 1 && !e.dl) { e.dl = 1; tell(e, F, 'glint', 10, F.an(e).hit[3]); }
    if (i === 2 && e.ground && !e.hopd) { e.hopd = 1; F.jump(e, 4.8, e.face * 0.7); F.sfx('jump'); }
    if (F.done(e) && e.ground) { e.hopd = 0; play(e, F, 'land', 'aaland'); F.spawnFx('dust', e.x, e.y); } else if (F.done(e)) e.at--;
  },
};
B.redhalberd = { poise: 0.2, heavy: true, free: line([70, 100]) };
B.redbow = { poise: 0.1, free: shooter(80, 230, [90, 130]), rel: loose(BOLT, 5.2, 0) };
// Shield-bearer: he marches in behind the tower shield while he waits; two blows rung off it and he answers with a
// guard-break shove after a long crimson tell, then drives in behind it again; after that he is slow to come round
B.redshield = { poise: 0.3,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (e.counter && e.cd <= 0 && adx < 48 && level(e, F, 40)) { bulwark(e, F); return; }
    const march = e.cd > 0 && adx > 28 && adx < 170 && level(e, F, 50);
    if (close(e, F, march ? 28 : r - 6)) { if (march) e.want = 0; return; } F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r + 4) duel(e, F, [50, 65]);
  },
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = IDLE[e.state] || e.state === 'block';
    if (!front || a.cls === 'heavy' || a.kind === 'crush' || a.el) return true;
    if (e.state === 'gbreak' && F.frame(e) < 2) return false;   // the shield is up in the counter's tell too: get clear of it
    if (!up) return true;
    play(e, F, 'block'); e.blocks = (e.blocks || 0) + 1; e.kb = -e.face * 1.2; if (e.blocks >= 2) { e.blocks = 0; e.counter = true; e.cd = 0; } return false;
  },
  block(e, F) { if (e.at > 14) { if (e.counter && Math.abs(F.dx(e)) < 48) bulwark(e, F); else rest(e, F); } },
  gbreak(e, F) { if (F.frame(e) === 1 && !e.tgk) { e.tgk = 1; tell(e, F, 'heavy', 22, F.an(e).hit[2]); } shove(e, F, 2.6); if (F.done(e)) { force(e, 'attack', 'drive'); e.sp = 0; } },
  drive(e, F) { shove(e, F, 3); if (F.done(e)) { force(e, 'idle', 'recover'); e.rt = 0; e.behind = 0; } },
  recover(e, F) { if (sgn(F.dx(e)) !== e.face) { if (++e.behind >= 26) { e.face = -e.face; e.behind = 0; } } else e.behind = 0; if (++e.rt > 36) rest(e, F, Math.max(e.cd, 20)); },
};
// the shield driven in with his whole weight: a slide on the shove's live frames
function shove(e, F, v) { const i = F.frame(e); if (i >= 2 && i <= 3) { if (!e.sp) { e.sp = v; F.trail(e, 10); } stepBy(e, F, e.face * e.sp); e.sp *= 0.85; } }
function bulwark(e, F) { F.face(e); if (!play(e, F, 'gbreak', 'gbreak')) { if (e.state === 'block') rest(e, F); return; } e.counter = false; e.tgk = 0; e.sp = 0; e.cd = F.irnd(70, 100); }
B.redsword = { poise: 0.15, free: line([45, 75]) };
// Sergeant: two fingers to his lips: the whistle brings two more of the line.
B.sergeant = { poise: 0.25, heavy: true,
  free: line([55, 85], { call: (e, F) => { if (e.cd2 <= 0 && F.seen(e, -20)) { F.face(e); play(e, F, 'call'); e.cd2 = F.irnd(500, 700); return true; } return false; } }),
  ev(e, F, v) { if (v.call) { F.sfx('ok'); callUp(e, F, ['redspear', 'redsword']); } } };
// Wall archer: up on the wall-walk where the builder set him; he does not come down.
B.wallarcher = { poise: 0.1, free(e, F) { if (!aware(e, F)) return; F.face(e); if (e.cd <= 0 && F.seen(e, -10) && Math.abs(F.dx(e)) > 40) { play(e, F, 'attack'); e.cd = F.irnd(100, 140); } }, rel: loose(ARROW, 4.6, 0.04, 0.9) };
// Lantern Watch: a bill and a lantern; the first time he sees you he holds the lantern high and cries the alarm.
B.watchman = { poise: 0.15,
  free: line([55, 85], { call: (e, F) => { if (!e.cried && F.seen(e, -20)) { e.cried = true; F.face(e); play(e, F, 'alarm'); return true; } return false; } }),
  ev(e, F, v) { if (v.call) { F.sfx('ok'); callUp(e, F, ['watchman', 'redspear']); } } };
B.ironhalberd = { poise: 0.25, heavy: true, free: line([65, 95]) };
B.ironsword = { poise: 0.25, free: line([50, 80]), guard: shield(0.7), block: blockEnd };
B.boneguard = { poise: 0.2, free: line([50, 80]) };
B.risewarden = { poise: 0.15, free: shooter(90, 240, [90, 120]), rel: loose(BOLT, 5.4, 0, 1.1) };
B.sluiceguard = { poise: 0.2, heavy: true, free: line([60, 90]) };

// ------------------------------------------------------------------------------------------ the kinds
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.2, weak: ['thrust'], ...o });
const kinds = {
  redspear: K('Blood-red Spearman', ['barbican', 'barracks', 'approach', 'rookeries'], 14, 7, 1, 8, [1, 5], 8, 56),
  redhalberd: K('Blood-red Halberdier', ['barbican', 'barracks', 'approach'], 18, 9, 1, 10, [2, 6], 8, 56, { weak: ['thrust', 'stab'] }),
  redbow: K('Blood-red Crossbowman', ['barbican', 'barracks', 'approach', 'chainmarket'], 12, 8, 0, 9, [1, 5], 8, 56, { weak: ['slash', 'thrust'] }),
  redshield: K('Blood-red Shield-bearer', ['barbican', 'barracks', 'approach', 'dukesrow'], 22, 7, 2, 12, [2, 6], 10, 58, { weak: ['crush', 'storm'], resist: ['thrust', 'stab'] }),
  redsword: K('Blood-red Swordsman', ['barbican', 'barracks', 'rookeries', 'dukesrow', 'chainmarket'], 16, 8, 1, 9, [1, 6], 8, 56),
  sergeant: K('Blood-red Sergeant', ['barbican', 'barracks', 'approach'], 26, 9, 2, 16, [3, 8], 10, 58, { weak: ['thrust', 'storm'], rare: 0.35 }),
  wallarcher: K('Wall Archer', ['barbican', 'barracks', 'approach'], 12, 8, 0, 9, [1, 5], 8, 56, { spawn: 'place', weak: ['slash', 'shoot'] }),
  watchman: K('Lantern Watchman', ['barbican', 'rookeries', 'chainmarket', 'tanners', 'dukesrow'], 15, 7, 1, 9, [1, 6], 8, 56),
  ironhalberd: K('Iron Ward Halberdier', ['barracks'], 24, 11, 2, 14, [2, 7], 9, 58, { weak: ['crush', 'storm'], resist: ['slash'] }),
  ironsword: K('Iron Ward Swordsman', ['barracks'], 24, 10, 2, 14, [2, 7], 9, 58, { weak: ['crush', 'storm'], resist: ['slash'] }),
  boneguard: K('Ossuary Guard', ['boneyards'], 18, 8, 1, 11, [2, 6], 8, 56, { weak: ['crush'] }),
  risewarden: K('Rise Warden', ['magesrise'], 16, 10, 1, 12, [2, 7], 8, 56, { weak: ['slash', 'thrust'] }),
  sluiceguard: K('Sluice Guard', ['wharf', 'sewers'], 18, 9, 1, 11, [2, 6], 8, 56, { weak: ['thrust', 'storm'] }),
};

export default { id: 'soldiery', name: "Velscour's Soldiery", kinds, ...drill(B) };
