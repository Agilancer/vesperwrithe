// The thieves of the City State of Phobos: the gutter-born of the Rookeries and the Cinder Quarter, and the Chain
// Duke's men of Chainmarket (an ochre sash). Painted by tools/art/foes/cutpurses.mjs (atlas foe_cutpurses). Pure
// behaviour: no imports (the castle builder reads this in node). The Pennyless are not here: in the owner's own book
// they are Straker's friends, a thieves' hub, and do not raise a hand to him.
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
const KNIFE = names('cp_knife', 8), POT = names('cp_pot', 4), PITCH = names('cp_pitch', 4);
function drawKnife(ctx, s, sx, sy, F) { F.drawFrame(ctx, s, KNIFE[s.stuck ? 0 : Math.floor(s.t / 2) % 8], sx, sy, s.vx < 0, null); }
// a pot of pitch breaks where it lands and the floor burns a while
function potBreak(s, F) {
  const f = floorBelow(F, s.x, s.y - 8, 40); if (f === null) return; F.sfx('thud'); F.spawnFx('burst', s.x, f - 4);
  F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, set: PITCH, dur: 5, draw: drawSet, think: pitchBurn, life: 150, dmg2: s.dmg, w: 26, hh: 14, lo: 0, hi: 99 });
}
function pitchBurn(s, F) { s.vx = s.vy = 0; s.g = 0; if (s.t % 30 === 0) s.hd = false; zoneHit(s, F); }

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
// Cutpurse: in fast, a hand at his purse, and off with it. Catch him and cut him down to get it back.
B.snatcher = {
  poise: 0,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.loot) { flee(e, F, 999, 'flee', 'flee'); return; }
    if (close(e, F, 18)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 30) && adx < 34) { play(e, F, 'attack'); e.cd = F.irnd(40, 70); }
  },
  onHit(e, F) {
    const s = F.G.save, k = Math.min(s.gold, F.irnd(6, 14) * (1 + (e.lv || 0))); if (!k) return;
    s.gold -= k; e.loot = (e.loot || 0) + k; F.number(F.p.x, F.p.y - 70, '-' + k, '#ffd84a'); F.sfx('coin');
  },
  attack(e, F) { if (F.done(e)) { if (e.loot) flee(e, F, 999, 'flee', 'flee'); else rest(e, F); } },
  flee(e, F) { if (e.bump) { e.face = -e.face; e.bump = 0; } },   // he runs till he is off and away, gold and all
  die(e, F) { if (e.loot) { F.G.save.gold += e.loot; F.number(e.x, e.y - 60, '+' + e.loot, '#ffd84a'); F.sfx('coin'); e.loot = 0; } },
};
// Knife-thrower: keeps his distance and throws (your blade knocks a knife out of the air); a stab for anyone close.
B.knifeman = {
  poise: 0.1,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < reach(e, F, 'stab') + 4 && e.cd <= 0 && level(e, F, 30)) { F.face(e); play(e, F, 'stab'); e.cd = F.irnd(30, 50); return; }
    if (keep(e, F, 70, 190)) return;
    if (e.cd <= 0 && level(e, F, 90, 60)) { play(e, F, 'attack'); e.cd = F.irnd(70, 110); }
  },
  rel(e, F, x, y) { const [vx, vy] = aim(F, x, y, 4.2); F.shoot(e, { x, y, vx, vy, g: 0.03, r: 4, parry: true, draw: drawKnife, life: 120, dmg: dmgOf(e, F, 0.8) }); F.sfx('swing'); },
};
// Roof-runner: comes down off the tenements feet first onto him, and up and over again.
B.roofrunner = {
  poise: 0, air: true,
  init(e, F) { if (e.spawned === 'air') { e.face = sgn(F.dx(e)); e.vx = e.face * F.clamp(Math.abs(F.dx(e)) / 60, 1.2, 3.2); e.vy = -1.5; e.ground = false; play(e, F, 'drop', 'drop'); } },
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx > 60 && adx < 150 && level(e, F, 60)) { F.face(e); play(e, F, 'crouch'); e.cd = F.irnd(90, 140); return; }
    if (close(e, F, reach(e, F, 'attack') - 4)) return; F.face(e);
    if (e.cd2 <= 0 && level(e, F, 30)) { play(e, F, 'attack'); e.cd2 = F.irnd(30, 60); }
  },
  crouch(e, F) { if (F.done(e)) { const dx = F.dx(e); e.face = sgn(dx); F.jump(e, 5.4, F.clamp(dx / 44, -3.4, 3.4)); play(e, F, 'leap', 'drop'); F.sfx('jump'); } },
  drop(e, F) { if (e.ground && e.t > 4) { play(e, F, 'pounce'); e.vx = 0; F.spawnFx('dust', e.x, e.y); F.sfx('land'); } else if (e.vy > 0.5 && e.anim !== 'drop') play(e, F, 'drop', 'drop'); },
};
// Garrotter: waits in a doorway with the wire coiled in his fists. Come close and it comes up taut, and he lunges.
B.garrotter = {
  poise: 0.15, mult: { attack: 1.5 },
  init(e, F) { e.wait = 0; e.lurk = true; },
  free(e, F) {
    const adx = Math.abs(F.dx(e));
    if (e.lurk) { if (adx < 70 && level(e, F, 30) && !F.p.dead) { e.lurk = false; F.face(e); play(e, F, 'attack'); e.cd = 60; } return; }
    if (!aware(e, F)) return;
    if (close(e, F, reach(e, F, 'attack') - 2)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 30)) { play(e, F, 'attack'); e.cd = F.irnd(60, 90); }
  },
};
// Bravo: a sellsword with rapier and main-gauche. Strike him from the front while he is on guard and the dagger turns
// it, and the rapier comes straight back at you.
B.bravo = {
  poise: 0.2,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (close(e, F, r - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 34) && adx < r + 4) { play(e, F, 'attack'); e.cd = F.irnd(45, 75); }
  },
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = IDLE[e.state] || e.state === 'parry';
    if (!front || !up || a.cls === 'heavy' || a.el || e.cd2 > 0) return true;
    if (Math.random() < 0.55) { play(e, F, 'parry'); e.cd2 = 50; e.cd = 0; e.riposte = true; return false; }
    return true;
  },
  parry(e, F) { if (F.done(e)) { play(e, F, 'attack'); e.riposte = false; } },
};
// The fence's bruiser: a nail-studded cudgel brought straight down. Slow to stagger.
B.bruiser = {
  poise: 0.3, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (close(e, F, r - 4)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40) && adx < r + 6) { play(e, F, 'attack'); e.cd = F.irnd(70, 100); }
  },
};
// The Chain Duke's slaver: the weighted chain whirled overhead, then lashed out a long way.
B.chainman = {
  poise: 0.15,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (close(e, F, r - 8)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < r) { play(e, F, 'attack'); e.cd = F.irnd(70, 110); }
  },
};
// Pitch-thrower: lobs a lit pot of pitch; the floor burns where it breaks.
B.pitchlobber = {
  poise: 0.1,
  free(e, F) {
    if (!aware(e, F)) return;
    if (keep(e, F, 60, 200)) return;
    if (e.cd <= 0 && level(e, F, 100, 80)) { play(e, F, 'attack'); e.cd = F.irnd(110, 160); }
  },
  rel(e, F, x, y) { const g = 0.16, [vx, vy] = lobAt(F, x, y, 2.6, g); F.shoot(e, { x, y, vx, vy, g, r: 4, set: POT, dur: 4, draw: drawSet, parry: true, life: 160, dmg: dmgOf(e, F, 0.7), onEnd: potBreak }); F.sfx('swing'); },
};
// Dock-hook: a bale hook swung over the shoulder.
B.dockhook = {
  poise: 0.15,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), r = reach(e, F, 'attack');
    if (close(e, F, r - 4)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 34) && adx < r + 4) { play(e, F, 'attack'); e.cd = F.irnd(50, 80); }
  },
};

// ------------------------------------------------------------------------------------------ the kinds
// Depth-0 numbers (the districts are lv 1-5). `reel: 0`: the drill above decides when a blow staggers.
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.2, ...o });
const kinds = {
  snatcher: K('Cutpurse', ['barbican', 'cinder', 'rookeries', 'chainmarket'], 14, 4, 0, 5, [1, 4], 7, 44, { weak: ['slash', 'throw'], touch: 0 }),
  knifeman: K('Knife-thrower', ['barbican', 'cinder', 'rookeries', 'chainmarket', 'wharf'], 14, 9, 0, 7, [1, 5], 7, 50, { weak: ['slash'] }),
  roofrunner: K('Roof-runner', ['cinder', 'rookeries', 'chainmarket'], 11, 7, 0, 8, [1, 5], 7, 50, { spawn: 'air', weak: ['slash', 'shoot'], turns: { far: ['leap'], near: ['behind', 'twice'] } }),
  garrotter: K('Garrotter', ['cinder', 'rookeries', 'tanners', 'sewers'], 14, 9, 0, 10, [2, 6], 7, 50, { spawn: 'place', weak: ['stab', 'thrust'], turns: { far: ['leap'], near: ['behind'] } }),
  bravo: K('Bravo', ['rookeries', 'chainmarket', 'dukesrow'], 18, 8, 1, 12, [3, 8], 8, 54, { weak: ['crush', 'heavy'], resist: ['stab'], turns: { far: ['rush'], near: ['feint', 'held'] } }),
  bruiser: K("Fence's Bruiser", ['rookeries', 'chainmarket', 'wharf'], 30, 11, 1, 15, [3, 9], 10, 58, { weak: ['thrust', 'stab'], resist: ['crush'], rare: 0.25, turns: { far: ['charge'], near: ['held', 'low'] } }),
  chainman: K("Chain Duke's Slaver", ['chainmarket'], 20, 8, 1, 12, [2, 7], 8, 54, { weak: ['slash'] }),
  pitchlobber: K('Pitch-thrower', ['cinder'], 12, 8, 0, 9, [1, 5], 7, 50, { weak: ['ice', 'slash'], resist: ['fire'] }),
  dockhook: K('Dock-hook', ['wharf', 'sewers'], 16, 8, 0, 9, [1, 6], 8, 54, { weak: ['slash'], turns: { far: ['leap', 'rush'], near: ['low', 'twice'] } }),
};

export default { id: 'cutpurses', name: 'The Thieves of Phobos', kinds, ...drill(B) };
