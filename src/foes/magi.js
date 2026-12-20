// The magi of the City State of Phobos: the robed casters of Mages' Rise, the burnt streets and the Bone Yards. Painted
// by tools/art/foes/magi.mjs (atlas foe_magi). Every spell is told: the light gathers at the hands or the staff head and
// is held there before it goes, and a spell that falls on him marks the ground first. Pure behaviour: no imports.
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
// a caster or a bowman keeps between lo and hi px off: in when far; crowded, a hop back (on a fair cooldown, so a rush
// gets through once it is baited) and, given a spell `c` ({ anim, cd }), that spell as it lands; between spells it
// shifts to the middle of its band rather than stand
function keep(e, F, lo, hi, c) {
  const adx = Math.abs(F.dx(e));
  if (e.drT > 0) { drift(e, F, lo, hi); return true; }
  if (adx < lo && !e.cornered && !(e.dg > 0)) { escape(e, F, c); return true; }
  if (adx > hi) return close(e, F, hi - 10);
  e.want = 0; if (e.state === 'walk') play(e, F, 'idle'); F.face(e); return false;
}
function escape(e, F, c) {
  e.dg = F.irnd(130, 170);
  if (F.disengage(e, true)) { if (c && e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = 0; if (level(q, F, 90, 60)) { play(q, F, c.anim); q.cd = F.irnd(c.cd[0], c.cd[1]); } }; return; }
  flee(e, F, F.irnd(28, 50), 'back');
}
function drift(e, F, lo, hi) {
  if (e.drT > 0) { if (--e.drT <= 0 || e.bump) { e.drT = 0; e.bump = 0; F.face(e); play(e, F, 'idle'); e.drCd = F.irnd(24, 48); } return; }
  if (e.drCd > 0) { e.drCd--; return; } if (e.cd < 30) return;
  const adx = Math.abs(F.dx(e)), mid = (lo + hi) / 2, s = sgn(F.dx(e));
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; play(e, F, 'walk'); e.drT = F.irnd(28, 44);
}
function flee(e, F, t, st = 'flee', anim = 'walk') { e.face = -sgn(F.dx(e)); play(e, F, anim, st); e.fleeT = t; }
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
      if (e.cd > 0) e.cd -= e.rally > 0 ? 2 : 1; if (e.cd2 > 0) e.cd2--; if (e.dg > 0) e.dg--; if (e.rally > 0) e.rally--; if (e.cornered > 0) e.cornered--;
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

// ------------------------------------------------------------------------------------------ the spells
const S = (k, n) => names('mg_' + k, n);
const FIRE = S('fire', 4), RUNE = S('rune', 4), NECRO = S('necro', 4), BLOOD = S('blood', 4), SKULL = S('skull', 4);
const MARK = { frost: S('markfrost', 2), storm: S('markstorm', 2), eye: S('markeye', 2), necro: S('marknecro', 2) };
const ICE = S('ice', 5), BOLT = S('bolt', 3), BEAM = S('beam', 4), WARD = S('ward', 4), BLINK = S('blink', 4);
// a bolt at him; every other straight one is thrown where he is going, not where he is
const bolt = (e, F, x, y, set, v, o = {}) => { const [vx, vy] = !o.home && (e.lead = !e.lead) ? F.leadAim(x, y, v, 0.5) : aim(F, x, y, v); return F.shoot(e, { x, y, vx, vy, r: 5, set, dur: 4, draw: drawSet, life: 160, dmg: dmgOf(e, F, o.k || 1), parry: o.parry ?? false, home: o.home || 0, ghost: false, ...o }); };
// the mark on the ground where a spell will fall (it follows him while `track`), then the spell itself
function lay(e, F, kind) { const p = F.p, f = floorBelow(F, p.x, p.y - 4, 60) ?? p.y; if (e.mark) e.mark.dead = true; e.mark = F.shoot(e, { x: p.x, y: f, r: -999, ghost: true, set: MARK[kind], dur: 8, draw: drawSet, life: 200, think: markThink, track: true }); }
function markThink(s, F) { s.vx = s.vy = 0; const e = s.from; if (!e || e.dead || e.dying || (e.state !== 'attack' && !s.fall)) { s.dead = true; return; }
  if (s.track && !s.fall) { s.x += F.clamp(F.p.x - s.x, -1.6, 1.6); const f = floorBelow(F, s.x, s.y - 20, 40); if (f !== null) s.y = f; } }
function fall(e, F, set, o = {}) {
  const m = e.mark; if (!m || m.dead) return; m.dead = true; e.mark = null;
  F.shoot(e, { x: m.x, y: m.y, r: -999, ghost: true, set, dur: o.dur || 4, draw: drawSet, life: set.length * (o.dur || 4), think: zoneHit, dmg2: dmgOf(e, F, o.k || 1.1), w: o.w || 26, hh: o.hh || 60, lo: o.lo ?? 1, hi: o.hi ?? 2 });
  if (onScreen(F, m.x, m.y, 20)) { F.shake(o.shake || 3); F.sfx(o.sfx || 'cast'); }
}

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
const caster = (lo, hi, cd, o = {}) => (e, F) => {
  if (!aware(e, F)) return; if (o.near && o.near(e, F)) return;
  if (keep(e, F, lo, hi, { anim: o.anim || 'attack', cd })) return;
  if (e.cd <= 0 && level(e, F, o.up ?? 90, o.down ?? 60)) { play(e, F, o.anim || 'attack'); e.cd = F.irnd(cd[0], cd[1]); }
  else if (e.cd > 0) drift(e, F, lo, hi);
};
// Fire-adept: a ball of fire from the bare hands, straight at him.
B.emberadept = { poise: 0.1, free: caster(80, 200, [80, 120]), rel(e, F, x, y) { bolt(e, F, x, y, FIRE, 3.4, { r: 6 }); F.sfx('cast'); } };
// Rime-magus: the staff raised, a frost ring laid under him (it follows him while she gathers), and the ice comes up.
B.rimemagus = { poise: 0.12, free: caster(90, 220, [110, 150]), ev(e, F, v, j) { if (v.tell && j === 1) lay(e, F, 'frost'); if (v.tell && j === 2 && e.mark) e.mark.track = false; },
  rel(e, F) { fall(e, F, ICE, { dur: 5, w: 30, hh: 38, lo: 1, hi: 3, sfx: 'thud' }); } };
// Storm-magus: the ground marked, the mark held still a moment, and the bolt comes down.
B.stormmagus = { poise: 0.12, free: caster(90, 230, [120, 160]), ev(e, F, v, j) { if (v.tell && j === 1) lay(e, F, 'storm'); if (v.tell && j === 2 && e.mark) e.mark.track = false; },
  rel(e, F) { const m = e.mark; if (m) m.track = false; e.boltAt = 10; },
  attack(e, F) { if (e.boltAt > 0 && --e.boltAt === 0) fall(e, F, BOLT, { dur: 4, w: 22, hh: 150, lo: 0, hi: 1, shake: 4, k: 1.2 }); if (F.done(e) && !(e.boltAt > 0)) rest(e, F); } };
// Blinker: gone in a fold of light, and standing behind him with a knife.
// The way in he stood in as this one was stood in its place (the room's foes are stood as he comes in): a doorway's foot,
// or a hatch's mouth. Its first blink waits until he is 190 px past it (a hatch's: along, or out of the storey it opens
// on), so the pocket of a way in stays his; a blinker stood again while he is out in the room has none to wait for.
function wayIn(F) {
  const G = F.G, p = F.p, r = G.room; if (!p || !r) return null; const T = F.TILE;
  for (const d of r.doors || []) { const x = d.x + d.w / 2, y = d.y + d.h; if (Math.abs(p.x - x) < 72 && Math.abs(p.y - y) < 48) return { x, y, door: true }; }
  for (const l of r.links || []) { if (l.dir !== 'N' && l.dir !== 'S') continue; const x = (l.i * 40 + l.hx + 3) * T, y = l.dir === 'N' ? 0 : G.rh; if (Math.abs(p.x - x) < 72 && Math.abs(p.y - y) < 64) return { x, y, door: false }; }
  return null;
}
const pocketed = (e, F) => { const w = e.inBy; if (!w) return false; const p = F.p, out = Math.abs(p.x - w.x) >= 190 || Math.abs(p.y - w.y) >= (w.door ? 90 : 26 * F.TILE); if (out) e.inBy = null; return !out; };
B.blinker = {
  poise: 0,
  init(e, F) { e.inBy = wayIn(F); },
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (e.cd <= 0 && adx < r + 2 && level(e, F, 30)) { F.face(e); play(e, F, 'attack'); e.cd = F.irnd(40, 70); return; }
    if (e.cd2 <= 0 && !pocketed(e, F) && (adx > 50 || Math.random() < 0.02)) { play(e, F, 'out', 'out'); e.cd2 = F.irnd(150, 220); return; }
    close(e, F, r - 2);
  },
  out(e, F) {
    if (!F.done(e)) return; const p = F.p, side = -p.face, x = p.x + side * 34, f = floorBelow(F, x, p.y - 10, 60);
    F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, set: BLINK, dur: 4, draw: drawSet, life: 16 });
    if (f !== null && !F.wallAt(x, f, 6, 40)) { e.x = x; e.y = f; }
    play(e, F, 'in', 'away'); e.harmless = true; e.awayT = 14;
  },
  away(e, F) { if (--e.awayT > 0) { e.at = 0; return; } F.face(e); e.harmless = false; play(e, F, 'in', 'arrive'); F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, set: BLINK, dur: 4, draw: drawSet, life: 16 }); F.sfx('cast'); },
  arrive(e, F) { if (F.done(e)) { F.face(e); play(e, F, 'attack'); e.cd = F.irnd(50, 80); } },
  draw(ctx, e, sx, sy, F) { if (e.state !== 'away') F.drawAnim(ctx, e, sx, sy); },
};
// Ward-weaver: raises a ring of runes about itself and every mage near (each ring turns two blows), and throws runes.
B.wardweaver = {
  poise: 0.12,
  free: caster(90, 200, [90, 130], { near: (e, F) => { if (e.cd2 <= 0 && F.dist(e) < 220) { play(e, F, 'ward'); e.cd2 = F.irnd(400, 520); return true; } return false; } }),
  ev(e, F, v) {
    if (!v.ward) return; F.sfx('cast');
    for (const o of F.G.enemies) if (!o.dead && !o.dying && !o.boss && Math.abs(o.x - e.x) < 180 && Math.abs(o.y - e.y) < 80) { o.ward = 420; o.wardN = 2; F.shoot(e, { x: o.x, y: o.y, r: -999, ghost: true, set: WARD, dur: 6, draw: drawSet, life: 420, think: wardFollow, on: o }); }
  },
  rel(e, F, x, y) { bolt(e, F, x, y, RUNE, 2.8, { home: 0.05, parry: true, k: 0.9 }); F.sfx('cast'); },
};
function wardFollow(s, F) { const o = s.on; s.vx = s.vy = 0; if (!o || o.dead || o.dying || !(o.wardN > 0)) { s.dead = true; return; } s.x = o.x; s.y = o.y + 2; }
// Necromancer: calls the dead up out of the earth (only where the ground is earth), and throws grave-light.
B.necromancer = {
  poise: 0.1,
  free: caster(100, 220, [90, 130], { near: (e, F) => { if (e.cd2 <= 0 && earthy(e) && (e.minions || []).filter((m) => !m.dead).length < 2 && F.dist(e) < 260) { F.face(e); play(e, F, 'summon'); e.cd2 = F.irnd(300, 420); return true; } return false; } }),
  ev(e, F, v) {
    if (!v.call) return; const p = F.p; e.minions = (e.minions || []).filter((m) => !m.dead);
    for (const dx of [-1, 1]) { const x = p.x + dx * F.irnd(40, 70), f = floorBelow(F, x, p.y - 20, 60); if (f === null || F.wallAt(x, f, 6, 40)) continue;
      const m = F.spawn('risen', x, f, { lv: e.lv, spawned: 'earth' }); if (m) { e.minions.push(m); F.spawnFx('mound', x, f + 1); } }
    F.sfx('rise');
  },
  rel(e, F, x, y) { bolt(e, F, x, y, NECRO, 3, { k: 0.9 }); F.sfx('cast'); },
};
// Bone-witch: a slow homing skull from afar (cut it down), the thigh-bone up close.
B.bonewitch = {
  poise: 0.12,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (adx < r + 6 && level(e, F, 34)) { F.face(e); if (e.cd <= 0) { play(e, F, 'attack'); e.cd = F.irnd(50, 80); } return; }
    if (keep(e, F, 50, 180)) return;
    if (e.cd2 <= 0 && level(e, F, 100, 60)) { play(e, F, 'curse'); e.cd2 = F.irnd(130, 180); }
  },
  rel(e, F, x, y) { bolt(e, F, x, y, SKULL, 1.7, { home: 0.06, parry: true, life: 260, r: 6, k: 1.1 }); F.sfx('groan'); },
};
// Augur: blind, it sees where he will stand: a gold mark that follows him while it gathers, a breath's stillness, and
// the light comes down on the place.
B.blindaugur = { poise: 0.12, free: caster(100, 230, [120, 160]), ev(e, F, v, j) { if (v.tell && j === 1) lay(e, F, 'eye'); },
  rel(e, F) { if (e.mark) e.mark.track = false; e.boltAt = 16; },
  attack(e, F) { if (e.boltAt > 0 && --e.boltAt === 0) fall(e, F, BEAM, { dur: 5, w: 18, hh: 150, lo: 1, hi: 2, shake: 2, k: 1.2 }); if (F.done(e) && !(e.boltAt > 0)) rest(e, F); } };
// Blood acolyte: the cut palm flung out: three drops of blood in a fan.
B.bloodacolyte = { poise: 0.1, free: caster(70, 180, [90, 130]),
  rel(e, F, x, y) { const [vx, vy] = aim(F, x, y, 3); for (const a of [-0.22, 0, 0.22]) { const c = Math.cos(a), s = Math.sin(a); F.shoot(e, { x, y, vx: vx * c - vy * s, vy: vx * s + vy * c, r: 4, set: BLOOD, dur: 4, draw: drawSet, life: 120, dmg: dmgOf(e, F, 0.6) }); } F.sfx('squelch'); } };

// ------------------------------------------------------------------------------------------ the kinds
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.15, ...o });
const kinds = {
  emberadept: K('Fire Adept', ['cinder', 'magesrise'], 14, 9, 0, 11, [2, 6], 8, 54, { weak: ['ice', 'slash'], resist: ['fire'] }),
  rimemagus: K('Rime Magus', ['magesrise', 'wharf'], 16, 10, 0, 13, [2, 7], 8, 54, { weak: ['fire', 'thrust'], resist: ['ice'] }),
  stormmagus: K('Storm Magus', ['magesrise', 'approach'], 16, 11, 0, 14, [2, 7], 8, 54, { weak: ['crush', 'thrust'], resist: ['storm'] }),
  blinker: K('Blinker', ['magesrise', 'chainmarket', 'dukesrow'], 12, 8, 0, 12, [2, 6], 7, 46, { weak: ['slash', 'storm'] }),
  wardweaver: K('Ward-weaver', ['magesrise'], 18, 8, 1, 14, [2, 7], 8, 54, { weak: ['dark', 'crush'], resist: ['holy'], rare: 0.3 }),
  necromancer: K('Necromancer', ['boneyards', 'magesrise'], 18, 9, 0, 15, [3, 8], 8, 56, { weak: ['holy', 'fire'], resist: ['dark'] }),
  bonewitch: K('Bone-witch', ['boneyards', 'tanners', 'sewers'], 15, 9, 0, 12, [2, 6], 7, 46, { weak: ['holy', 'fire'], resist: ['dark'] }),
  blindaugur: K('Blind Augur', ['magesrise', 'dukesrow'], 18, 11, 0, 15, [3, 8], 8, 56, { weak: ['dark', 'slash'], resist: ['holy'], rare: 0.3 }),
  bloodacolyte: K('Blood Acolyte', ['tanners', 'sewers', 'dukesrow'], 14, 9, 0, 12, [2, 6], 8, 54, { weak: ['holy', 'fire'], resist: ['blood'] }),
};

const D = drill(B);
export default { id: 'magi', name: 'The Magi of Phobos', kinds, ...D,
  draw(ctx, e, sx, sy, F) { const b = B[e.kind]; if (b.draw) b.draw(ctx, e, sx, sy, F); else F.drawAnim(ctx, e, sx, sy); },
};
