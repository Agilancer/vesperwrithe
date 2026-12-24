// The dead of the City State of Phobos: the risen of the Bone Yards and the Cinder Quarter (they only ever claw up out
// of earth), plague-dead, hanged men cut down from the gibbets, burnt walkers still alight, the drowned of the Wharf and
// the sewers, charnel knights and the grave-hounds. Painted by tools/art/foes/citydead.mjs (atlas foe_citydead). Pure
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

// ------------------------------------------------------------------------------------------ missiles
const BILE = names('cd_bile', 3), SPLASH = names('cd_splash', 4);
function bileLand(s, F) { const f = floorBelow(F, s.x, s.y - 8, 40); if (f === null) return; F.sfx('squelch'); F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, set: SPLASH, dur: 6, draw: drawSet, think: puddle, life: 120, dmg2: Math.ceil(s.dmg * 0.6), w: 30, hh: 10, lo: 0, hi: 99 }); }
function puddle(s, F) { s.vx = s.vy = 0; s.g = 0; if (s.t % 40 === 0) s.hd = false; zoneHit(s, F); }

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
// every one of them: come on, and rake at him when near
const shamble = (want = 0, cd = [60, 90]) => (e, F) => {
  if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
  if (close(e, F, want || r - 4)) return; F.face(e);
  if (e.cd <= 0 && level(e, F, 36) && adx < r + 4) { play(e, F, 'attack'); e.cd = F.irnd(cd[0], cd[1]); }
};
// up out of the earth first (the core lays the mound): only a kind with a rise, only when it came out of the ground
const riser = { init(e, F) { if (e.spawned === 'earth') { play(e, F, 'rise', 'rise'); F.face(e); e.harmless = true; } }, rise(e, F) { if (F.done(e)) { e.harmless = false; rest(e, F, F.irnd(20, 40)); } } };
B.risen = { poise: 0.15, ...riser, free: shamble() };
B.ashrisen = { poise: 0.15, ...riser, free: shamble(), onHit(e, F) { F.spawnFx('burst', F.p.x, F.p.y - 30); } };
// Plague-dead: it spews bile in an arc; the floor where it lands stays foul a while. It bursts when it dies.
B.plaguedead = {
  poise: 0.3, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 70)) return; F.face(e);
    if (e.cd <= 0 && adx < 140 && level(e, F, 60, 40)) { play(e, F, 'attack'); e.cd = F.irnd(100, 140); }
  },
  rel(e, F, x, y) { const g = 0.18, [vx, vy] = lobAt(F, x, y, 2.4, g); F.shoot(e, { x, y, vx, vy, g, r: 5, set: BILE, dur: 4, draw: drawSet, life: 120, dmg: dmgOf(e, F, 0.8), onEnd: bileLand }); F.sfx('squelch'); },
  die(e, F) { bileLand({ x: e.x, y: e.y - 4, from: e, dmg: dmgOf(e, F) }, F); },
};
// Hanged man: hangs from the beam on his rope, twitching when you pass under; the rope parts and he drops on you.
B.hanged = {
  poise: 0.15, air: true,
  init(e, F) {
    if (e.spawned !== 'ceiling') return; const st = F.st(e), top = e.y - st.h, f = floorBelow(F, e.x, top + 20, 400);
    if (f === null || f - top < st.h + 72) { e.hang = false; return; }   // his feet hang above a man's head, or he is not hung
    e.hang = true; e.top = top; e.y = Math.min(top + st.h + 28, f - 70); play(e, F, 'hang', 'hang'); e.harmless = true;
  },
  hang(e, F) {
    const adx = Math.abs(F.dx(e)), below = F.dy(e) > 0 && F.dy(e) < 140;
    if (adx < 90 && below && e.anim !== 'twitch') { play(e, F, 'twitch', 'hang'); F.sfx('creak'); }
    if ((adx < 26 && below) || e.cut) { e.hang = false; e.harmless = false; e.vy = 0; play(e, F, 'fall', 'fall'); F.sfx('creak'); }
  },
  fall(e, F) { if (e.ground) { play(e, F, 'land'); F.spawnFx('dust', e.x, e.y); F.sfx('thud'); } },
  hurt(e, dmg, a, F) { if (e.hang) { e.cut = true; return false; } },
  free: shamble(0, [50, 80]),
  draw(ctx, e, sx, sy, F) {
    // the rope from the beam: to his neck while he hangs, a frayed end once it has parted
    if (e.top !== undefined) { const st = F.st(e), y0 = Math.round(e.top - F.G.cam.y), y1 = e.hang ? Math.round(sy - st.h + 6) : y0 + 10, x = Math.round(sx) - 1;
      if (y1 > y0) { ctx.fillStyle = '#3a2818'; ctx.fillRect(x, y0, 2, y1 - y0); ctx.fillStyle = '#806238'; ctx.fillRect(x, y0, 1, y1 - y0); } }
    F.drawAnim(ctx, e, sx, sy);
  },
};
// Burnt walker: still alight; it hugs. Touching it burns.
B.burnt = { poise: 0.2, free: shamble(0, [50, 80]) };
B.drowned = { poise: 0.2, free: shamble() };
// Charnel knight: rusted harness over bones, a notched sword over the shoulder, a rotten shield he keeps up.
// The lurch: from a few strides off (no oftener than every five seconds) the sword stays up through a long crimson
// breath, then the whole rusted weight of him pitches forward behind the cut. Step back out of it or go over it: he
// stands spent a moment after.
const trudge = shamble(0, [55, 85]);
function lurch(e, F, adx) {
  if (e.cd > 0 || e.t < (e.lurT || 0) || adx < 78 || adx > 140 || !level(e, F, 30) || !F.claimToken(e, 1, 150)) return false;
  F.face(e); e.anim = 'attack'; e.state = 'lurch'; e.at = startOf(F.an(e), 1); e.fi = 1; e.hd = true; e.bump = 0; e.sp = 0; e.lurT = e.t + 300; e.cd = F.irnd(80, 110);
  F.telegraph(e, 'heavy', 24, { tip: [35, -58, 32, 10] }); return true;   // (the Charnel Knight is painted a fifth bigger than his old self: the lurch's boxes with him)
}
B.charnelknight = { poise: 0.25, ...riser, free(e, F) { if (aware(e, F) && lurch(e, F, Math.abs(F.dx(e)))) return; trudge(e, F); },
  // (the cut rides the lunge: its box goes with him and hurts once; then the last of the swing, held a little)
  lurch(e, F) {
    if (!e.sp) { e.sp = 1; e.at = startOf(F.an(e), 2); e.fi = 2; F.sfx('dash');
      if (F.lunge(e, 3.6, 20, { dec: 0.95, box: [22, -60, 48, 31], dmg: dmgOf(e, F) })) e.mv.after = (q) => { q.anim = 'attack'; q.state = 'lurch'; q.at = startOf(F.an(q), 6); q.fi = 6; q.hd = true; }; else e.hd = false;
      return; }
    if (F.done(e) && ++e.sp > 16) rest(e, F);
  },
  guard(e, dmg, a, F) {
    // the dead do not feel it: nothing light stops the lurch once the sword is up, and under half his life nothing light
    // stops any cut of his (the blow still tells, and still hurts him: it only cannot stagger him, his poise is left at
    // nought). A heavy blow staggers him as before; otherwise be out of the way.
    if (a.cls !== 'heavy' && (e.state === 'lurch' || (e.state === 'attack' && e.hp < e.hpMax * 0.5))) { e.pz = -dmg; return true; }
    const front = sgn(F.p.x - e.x) === e.face; if (front && IDLE[e.state] && a.cls !== 'heavy' && !a.el && Math.random() < 0.4) { e.cd = Math.min(e.cd, 8); return false; } return true; } };
// Grave-hound: fast, low, it springs at him from a few lengths off.
B.gravehound = {
  poise: 0, ...riser,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx < 110 && adx > 30 && level(e, F, 40)) { F.face(e); play(e, F, 'attack'); e.cd = F.irnd(60, 90); e.leapt = false; return; }
    close(e, F, 26);
  },
  attack(e, F) {
    const i = F.frame(e);
    if (i === 1 && !e.leapt) { e.leapt = true; F.jump(e, 3.6, e.face * F.clamp(Math.abs(F.dx(e)) / 22, 2, 4.4)); F.sfx('jump'); }
    if (i === 1 && !e.ground) hold(e, F, 1);
    if (F.done(e)) rest(e, F);
  },
};

// ------------------------------------------------------------------------------------------ the kinds
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.4, weak: ['holy', 'fire'], resist: ['dark'], ...o });
const kinds = {
  risen: K('Risen', ['boneyards'], 14, 7, 0, 6, [0, 3], 7, 50, { spawn: 'earth', turns: { far: ['rush'], near: ['held', 'twice'] } }),
  ashrisen: K('Ash-risen', ['cinder'], 13, 8, 0, 7, [0, 3], 7, 50, { spawn: 'earth', weak: ['ice', 'holy'], resist: ['fire', 'dark'], flame: { smoulder: true, embers: 0.035, at: [[3, -52, 3], [-2, -40, 5], [0, -26, 5]] } }),
  plaguedead: K('Plague-dead', ['tanners', 'sewers'], 26, 8, 0, 10, [0, 4], 10, 54, { weak: ['fire', 'holy'], turns: { near: ['held'] } }),
  hanged: K('Hanged Man', ['barracks', 'approach'], 16, 8, 0, 9, [1, 4], 7, 52, { spawn: 'ceiling' }),
  burnt: K('Burnt Walker', ['cinder'], 16, 9, 0, 9, [0, 3], 7, 50, { touch: 0.8, weak: ['ice', 'holy'], immune: ['fire'], flame: { rate: 0.4, embers: 0.07, at: [[7, -57, 3], [-3, -46, 2], [5, -40, 4], [4, -34, 4]] } }),
  drowned: K('Drowned', ['wharf', 'sewers'], 18, 8, 0, 9, [0, 4], 7, 50, { weak: ['fire', 'storm'], resist: ['ice'], turns: { far: ['rush'], near: ['low', 'held'] } }),
  charnelknight: K('Charnel Knight', ['boneyards'], 28, 10, 2, 16, [2, 7], 11, 60, { spawn: 'earth', weak: ['crush', 'holy'], resist: ['slash', 'thrust', 'dark'], rare: 0.3, bloodless: true }),
  gravehound: K('Grave-hound', ['boneyards'], 12, 7, 0, 7, [0, 2], 12, 30, { spawn: 'earth', weak: ['slash', 'holy'], touch: 0.3, turns: { far: ['leap', 'rush'], near: ['feint'] } }),
};

export default { id: 'citydead', name: 'The Dead of Phobos', kinds, ...drill(B),
  draw(ctx, e, sx, sy, F) { const b = B[e.kind]; if (b.draw) b.draw(ctx, e, sx, sy, F); else F.drawAnim(ctx, e, sx, sy); },
};
