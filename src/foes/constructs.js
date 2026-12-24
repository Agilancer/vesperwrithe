// The Works: what the castle's makers built and left running. Golems of clay, brass and iron, a tin soldier, spiders of
// gears, a walking furnace, turrets in the floor, a hopping bell, a mortar on legs, a clock on stilts, a saw on wheels, a
// clockwork owl and a walking coil. Painted by tools/art/foes/constructs.mjs (atlas foe_constructs).
import { begin, playing, firm, open, pays, flight, landed, runs } from './_beats.js';
// ==== drill: the same in the garrison's four families (knights, servants, constructs, casters); each module carries its
// own copy because a family module imports nothing
const TAU = Math.PI * 2;
const names = (pre, s, n) => Array.from({ length: n }, (_, i) => `${pre}_s_${s}_${i}`);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
const sgn = (v) => (v < 0 ? -1 : 1);
// a point on his screen (the world view: G.ww x G.wh)
const onScreen = (F, x, y, m = 0) => { const G = F.G, c = G.cam, w = G.ww, h = G.wh; return x > c.x - m && x < c.x + w + m && y > c.y - m && y < c.y + h + m; };

// ------------------------------------------------------------------------------------------ the drill every kind shares
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return; e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
const rest = (e, F, cd) => { play(e, F, 'idle'); if (cd !== undefined) e.cd = cd; };
// a step along the floor: 0 it moved, 1 a wall (or the room's end), 2 the floor ends
function stepBy(e, F, dx) { return F.step(e, dx); }   // the footing every family shares (src/foes.js)
// the playing animation from the frame it was on to the one it is on now: the steps the frames take, their events
// (at their point of the body, in the world) and their blows
const FREE = { run: 1, whirl: 1 };   // animations whose travel the behaviour drives itself
function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      if (j >= 0 && an.adv && !FREE[e.anim]) { const r = stepBy(e, F, e.face * an.adv[j]); if (r) e.bump = r; }
      j++; if (j >= n) { if (!an.loop) break; j = 0; }
      if (an.ev && an.ev[j] && B && B.ev) { const p = an.pt && an.pt[j]; B.ev(e, F, an.ev[j], p ? e.x + e.face * p[0] : e.x, p ? e.y + p[1] : e.y - 30); }
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx(B && B.heavy ? 'swingHeavy' : 'swing');
    }
    e.fi = i;
  }
  if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true;
}
const dmgOf = (e, F, k = 1) => Math.round(F.st(e).atk * k * (e.rally > 0 ? 1.25 : 1));
// the frame's start time in an animation (to hold a frame while something lasts)
function startOf(an, i) { if (typeof an.dur === 'number') return an.dur * i; let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; }
function hold(e, F, i) { const an = F.an(e); if (an && F.frame(e) >= i) { e.at = startOf(an, i) + 1; e.fi = i; } }
function seek(e, F, i) { const an = F.an(e); if (an) e.at = startOf(an, i); }
// how far forward a blow of an animation reaches from his feet (its boxes plus the ground it covers), per kind
const RCH = {};
function reach(e, F, anim) {
  const key = e.kind + ':' + anim; if (RCH[key] !== undefined) return RCH[key];
  const a0 = e.anim; e.anim = anim; const an = F.an(e); e.anim = a0; if (!an) return 40;
  let r = 0, go = 0; for (let i = 0; i < an.frames.length; i++) { if (an.hit && an.hit[i]) r = Math.max(r, go + an.hit[i][0] + an.hit[i][2]); if (an.adv) go += an.adv[i]; }
  return (RCH[key] = r || 40);
}
// he knows you are there: near, roughly level, or on his screen; he forgets you when you are far gone
function aware(e, F) {
  return F.aware(e);   // (src/foes.js: one wake test for every family)
}
// walk toward him until `want` px off (with a little slack so he does not dither); true while walking
function close(e, F, want) {
  const adx = Math.abs(F.dx(e));
  e.want = want;   // the choreography layer (src/foes.js): a ledge is hopped, a gap jumped, a drop taken; stopped, it works its footsies
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } play(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); return true; }
  if (e.state === 'walk') play(e, F, 'idle'); return false;
}
// turn away and walk a while (the crossbowman, the bannerman): back to idle at a wall, a drop or the end of it
function flee(e, F, t) { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// dust where something heavy meets the floor
function slam(F, x, y, n = 4) { const f = F.floorAt(x, y - 16, y + 24) ?? y; F.spawnFx('dust', x, f); F.shake(n); F.sfx('thud'); F.debris(x, f - 2, 5, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
// an angle-drawn missile: the frame painted at the angle it flies (kept when it sticks); s.set is its frame names
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
// ==== end drill

const FIST = names('cn', 'fist', 2), COAL = names('cn', 'coal', 4), BALL = names('cn', 'ball', 1), BULLET = names('cn', 'bullet', 1), BOLT = names('cn', 'bolt', 16), STEAM = names('cn', 'steam', 5), WAVE = names('cn', 'wave', 4), SPARK = names('cn', 'spark', 4);
const CLAY = ['#4a2a1c', '#7a4a30', '#a86e48', '#d09a6a'], BRASS = ['#6a4a18', '#b88a2a', '#e8c25a', '#fff2a0'], IRON = ['#1f1f33', '#30334c', '#495070', '#727ea0'];
// the iron fist: out on its jet, a check, home to the wrist (he waits for it with his arm out)
function fistRun(s, F) {
  const e = s.from; if (!e || e.dead || e.dying) { s.g = 0.25; s.think = null; return; }
  s.vx -= s.face * 0.16; if (s.vx * s.face < -5) s.vx = -s.face * 5;
  if (s.vx * s.face < 0) { const ty = e.y - (s.ty || 44); s.vy = F.clamp((ty - s.y) * 0.08, -2, 2); if (Math.abs(s.x - e.x - e.face * 20) < 8 + Math.abs(s.vx)) { s.dead = true; e.fist = null; if (e.state === 'launch') play(e, F, 'catch'); F.sfx('thud'); } }
  if ((s.t & 3) === 0) F.spawnFx('spark', s.x - s.face * 8, s.y);
}
const drawFist = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, FIST[s.face > 0 ? 0 : 1], sx, sy, false, null);
// a coal: arcs, and burns where it falls for a while
function coalRun(s, F) {
  if (s.burn) { if (--s.burn <= 0) s.dead = true; if ((s.t & 7) === 0) F.spawnFx('flame', s.x, s.y + 3); return; }
  if (s.vy > 0 && F.solid(s.x, s.y + s.vy + 2)) { const f = F.floorAt(s.x, s.y - 4, s.y + 12); if (f !== null) { s.y = f - 3; s.vx = s.vy = s.g = 0; s.burn = 80; s.life = 999; F.spawnFx('fire', s.x, f); F.sfx('candle'); } }
}
// a cannonball: it bounces once, then bursts
function ballEnd(s, F) { F.spawnFx('burst_big', s.x, s.y - 4); F.shake(4); F.sfx('thud'); const p = F.p; if (!p.dead && Math.abs(p.x - s.x) < 30 && Math.abs(p.y - 27 - s.y) < 40) F.hurt(s.dmg, s.x); }
// a cloud of steam where he vented: it scalds while it is thick
function steamRun(s, F) { const p = F.p; if (s.t < 22 && !p.dead && Math.abs(p.x - s.x) < 30 && Math.abs(p.y - 27 - s.y) < 34 && (s.t % 10) === 0) F.hurt(s.dmg, s.x); if (s.t >= 25) s.dead = true; }
// a spark (or a wave of sound) that runs along the floor and stops where the floor does
function floorRun(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f; }

const B = {};
// ---- moves written as scores (_beats.js); every one of them ends in a rest that is his
const shock = (e, F) => { F.strike(e, [-58, -14, 116, 14], dmgOf(e, F, 0.8)); for (const d of [-44, -24, 24, 44]) F.spawnFx('dust', e.x + d, e.y); };   // along the floor both ways: be in the air when it lands
const STAMP = [['heave', 'jump', 40, { f: 0, tell: 'heavy', face: 1 }], flight('stamp', 'jump', 2.4, { lane: 1, rise: 1, fall: 2, hit: [-16, -40, 32, 40], max: 0.9 }), landed('spent', 'idle', 54, { shake: 6, in: shock })];
const RAM = [['stoke', 'punch', 38, { f: 1, tell: 'heavy', face: 1 }], runs('ram', 'walk', 56, 2.8, { hit: [2, -46, 26, 44], past: 40 }), ['spent', 'idle', 56]];
const CRUSH = [['draw', 'launch', 34, { f: 1, tell: 'heavy', face: 1 }], ['crush', 'launch', 8, { f: 3, hit: [8, -62, 46, 56], in: (e, F) => { F.sfx('swingHeavy'); F.step(e, e.face * 6); } }], ['spent', 'launch', 40, { f: 3 }]];
const WOUND = [['spent', 'idle', 76, { sfx: 'clank' }]];   // its spring run down
const BUTT = [['lower', 'leap', 36, { f: 0, tell: 'heavy', face: 1 }], runs('butt', 'walk', 60, 3.1, { hit: [2, -46, 24, 44], past: 44 }), ['stuck', 'hurt', 60, { f: 1 }]];
const EMBED = [['stuck', 'leap', 44, { f: 5 }]];   // its head is in the floor
const SNAP = [['shut', 'sink', 26, { f: 1, tell: 'glint' }], ['snap', 'rise', 8, { hit: [-22, -32, 44, 32], in: (e, F) => F.sfx('door') }], ['spent', 'rise', 40, { f: 2 }]];
const wave = (e, F, d) => { const s = F.shoot(e, { x: e.x + d * 14, y: e.y, vx: d * 3, r: 9, ghost: true, frames: WAVE, dur: 4, flip: d < 0, life: 54, think: floorRun, dmg: dmgOf(e, F, 0.8) }); return s; };
const TOLL = [['heave', 'jump', 34, { f: 0, tell: 'heavy', face: 1 }], flight('toll', 'jump', 3.2, { rise: 1, fall: 2, hit: [-14, -40, 28, 40], max: 2 }), landed('spent', 'idle', 54, { shake: 4, in: (e, F) => { F.sfx('candle'); wave(e, F, 1); wave(e, F, -1); } })];
const BLAST = [['crouch', 'fire', 30, { f: 1, tell: 'heavy', face: 1 }], ['blast', 'fire', 16, { f: 2, hit: [4, -34, 54, 32], in: (e, F) => { F.sfx('shot'); F.shake(5); F.spawnFx('burst_big', e.x + e.face * 34, e.y - 18); }, go: (e, F, t) => { F.step(e, -e.face * Math.max(0, 4 - t * 0.3)); } }], ['spent', 'idle', 58]];
const SWAB = [['spent', 'idle', 38]];
// its muzzle down on the stones: the ball is rolled at him, and he must be over it. (floorRun carries it; it bursts at a wall)
const ROLLED = [['depress', 'fire', 32, { f: 0, tell: 'glint', tip: [22, -10, 0, 0], face: 1, sfx: 'creak' }], ['rolled', 'fire', 18, { f: 2, firm: 1, in: (e, F) => { F.shoot(e, { x: e.x + e.face * 26, y: e.y - 6, vx: e.face * 3.3, r: 7, ghost: true, frames: BALL, dur: 9, life: 100, think: ballRun, dmg: dmgOf(e, F, 0.9) }); F.sfx('shot'); F.shake(3); F.spawnFx('burst', e.x + e.face * 30, e.y - 10); }, go: (e, F, t) => { F.step(e, -e.face * Math.max(0, 3 - t * 0.3)); } }], ['spent', 'idle', 38]];
function ballRun(s, F) { const f = F.floorAt(s.x, s.y - 8, s.y + 26); if (f === null || F.wallAt(s.x + s.vx * 2, f, 4, 14)) { s.dead = true; F.spawnFx('burst_big', s.x, s.y); F.sfx('thud'); F.shake(3); return; } s.y = f - 7; if (s.t % 8 === 0) F.spawnFx('dust', s.x - s.vx * 3, f); }
// the clock walks: its blade over the floor on every second beat of it, for as long as three beats
const MEASURE = [['wind', 'idle', 30, { tell: 'glint', face: 1 }], ['measure', 'walk', 84, { firm: 1, go: (e, F, t) => { if (t % 28 === 1) { e.schd = false; F.sfx('tick'); } F.step(e, e.face * 1.3); if (t % 28 > 14) e.schd = true; }, hit: [-18, -28, 40, 20] }], ['spent', 'hurt', 48, { f: 1 }]];
const REV = [['rev', 'idle', 28, { tell: 'heavy', face: 1, go: (e, F, t) => { if (t % 6 === 0) F.spawnFx('spark', e.x + e.face * 14, e.y - 6); } }], ['saw', 'walk', 150, { firm: 1, in: (e, F) => { e.sp = 0.8; F.sfx('dash'); }, hit: [4, -20, 24, 20], go: (e, F, t) => {
  e.sp = Math.min(3.3, e.sp + 0.07); if (t % 15 === 0 && F.seen(e, 0)) F.sfx('swing'); if (t % 5 === 0) F.spawnFx('spark', e.x + e.face * 12, e.y - 2); const r = stepBy(e, F, e.face * e.sp);
  if (r) { F.spawnFx('spark', e.x + e.face * 16, e.y - 10); F.sfx('stab'); return true; } return (F.p.x - e.x) * e.face < -90; } }], ['spent', 'idle', 40]];
const BUCKLE = [['gather', 'jump', 26, { f: 0, tell: 'glint', face: 1 }], flight('buckle', 'jump', 3.4, { rise: 1, fall: 2, hit: [-8, -24, 26, 24] }), landed('spent', 'idle', 36)];
const JAM = [['dazed', 'hurt', 70, { f: 1, sfx: 'clank' }]];   // struck three times as it comes, the wheel jams
B.claygolem = { poise: 0.35, firm: true, heavy: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)); if (e.cd <= 0 && adx > 40 && adx < 120 && level(e, F, 12, 12) && (e.n = (e.n || 0) + 1) % 2 && F.seen(e) && begin(e, F, STAMP)) { e.cd = F.irnd(40, 64); return; } if (close(e, F, reach(e, F, 'slam') - 10)) return; F.face(e); if (e.cd <= 0 && level(e, F, 60)) { play(e, F, 'slam'); e.cd = F.irnd(64, 88); } },   // a fifth less rest between slams than it had (80-110): it stood about 60% of a fight
  ev(e, F, n, x, y) { if (n === 'slam') slam(F, x, e.y, 5); else if (n === 'crumble') F.debris(x, y, 12, CLAY); else if (n === 'thud') F.sfx('thud'); },
};
B.brassgolem = { poise: 0.35, firm: true, heavy: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    // three blows and it is over its pressure: it vents, whoever is by (get off it), and stands there empty for as long as the cloud is thin
    if (adx < 60 && (e.taken >= 3 || e.cd2 <= 0) && level(e, F, 60)) { play(e, F, 'vent'); if (e.anim === 'vent') { e.taken = 0; e.cd2 = 260; F.telegraph(e, 'heavy', 24, { hold: false }); } return; }
    if (e.cd <= 0 && adx > 80 && adx < 190 && level(e, F, 24) && F.seen(e) && begin(e, F, RAM)) { e.cd = F.irnd(40, 70); return; }
    if (close(e, F, reach(e, F, 'punch') - 8)) return; F.face(e); if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'punch'); e.cd = F.irnd(60, 90); } },
  ev(e, F, n, x, y) { if (n === 'steam') { F.shoot(e, { x: e.x, y: e.y - 30, r: -999, ghost: true, frames: STEAM, dur: 5, life: 30, dmg: dmgOf(e, F, 0.6), think: steamRun }); F.sfx('dash'); } else if (n === 'burst') { F.debris(x, y, 10, BRASS); F.spawnFx('burst_big', x, y); F.sfx('thud'); } },
};
B.irongolem = { poise: 0.4, firm: true, heavy: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.fist && e.fist.dead) e.fist = null;   // (staggered with it away: he does not wait for it for ever)
    if (e.turn >= 3 && !e.fist) { if (begin(e, F, WOUND)) e.turn = 0; return; }   // three, and its spring is down
    if (adx > 180) { close(e, F, 150); return; } if (e.cd > 12 && !e.fist && adx > 84) { close(e, F, 80); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e); if (e.cd > 0 || e.fist) return;
    if (adx < 66 && level(e, F, 50, 30)) { if (begin(e, F, CRUSH)) { e.turn = (e.turn || 0) + 1; e.cd = F.irnd(40, 60); } return; }
    if (level(e, F, 50, 30)) { play(e, F, 'launch'); if (e.anim === 'launch') { e.turn = (e.turn || 0) + 1; e.low = !e.low; F.telegraph(e, 'glint', 24, { hold: false, tip: e.low ? [16, -18, 0, 0] : [16, -50, 0, 0] }); e.cd = F.irnd(50, 80); } } },   // one at his head, the next at his shins, and each comes back the way it went
  launch(e, F) { if (F.frame(e) >= 3 && e.fist && !e.fist.dead) hold(e, F, 3); else if (F.done(e) || (e.fist && e.fist.dead)) { e.fist = null; rest(e, F); } },
  ev(e, F, n, x, y) { if (n === 'fist') { e.fist = F.shoot(e, { x: x + e.face * 6, y: e.low ? e.y - 11 : e.y - 46, vx: e.face * F.clamp(Math.sqrt(0.32 * (Math.abs(F.p.x - x) + 40)), 4.6, 8), vy: 0, r: 7, face: e.face, ty: e.low ? 11 : 46, draw: drawFist, think: fistRun, life: 240, ghost: true }); F.sfx('shot'); F.shake(2); } else if (n === 'burst') { F.debris(x, y, 10, IRON); F.spawnFx('burst_big', x, y); F.sfx('thud'); } },
};
B.anvilhead = { poise: 0.35, firm: true, heavy: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx > 60 && adx < 170 && (e.n = (e.n || 0) + 1) % 2 === 0 && level(e, F, 24, 24) && F.seen(e) && begin(e, F, BUTT)) { e.cd = F.irnd(40, 70); return; }
    if (e.cd <= 0 && adx > 30 && adx < 180 && level(e, F, 80, 40)) { F.face(e); play(e, F, 'leap'); if (e.anim === 'leap') { F.telegraph(e, 'heavy', 16, { hold: false }); e.wt = 0; } e.cd = F.irnd(50, 80); return; }
    close(e, F, 60); if (e.state === 'idle') F.face(e); },
  leap(e, F) { const i = F.frame(e); if (i === 0 && ++e.wt < 18) e.at--; if (i >= 5) { rest(e, F); begin(e, F, EMBED); return; }
    if (i >= 2 && i < 4) { if (!e.ground && e.vy < 0) hold(e, F, 2); else if (!e.ground && i >= 3) hold(e, F, 3); else if (e.ground && e.t - e.jt > 4) seek(e, F, 4); }
    if (F.done(e)) rest(e, F); },
  ev(e, F, n, x, y) { if (n === 'jump') { F.jump(e, 6, F.clamp(F.dx(e) / 48, -3, 3)); e.jt = e.t; F.sfx('jump'); const q = F.floorAt(F.p.x, F.p.y - 20, F.p.y + 60); F.rune(F.p.x, q ?? e.y, 46, { w: 34 }); } else if (n === 'land') { slam(F, e.x, e.y, 6); F.spawnFx('dust', e.x + 16, e.y); F.spawnFx('dust', e.x - 16, e.y, { flip: true }); } else if (n === 'crumble') F.debris(x, y, 10, IRON); },
};
B.clocksoldier = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 70 && e.cd2 <= 0) { flee(e, F, 30); e.cd2 = 150; return; } if (adx > 260) { close(e, F, 220); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && level(e, F, 40, 24)) { play(e, F, 'aim'); e.cd = F.irnd(40, 60); } },
  flee: fleeing,
  aim(e, F) { if (F.done(e)) play(e, F, 'wind'); },
  ev(e, F, n, x, y) { if (n === 'fire') { F.shoot(e, { x, y, vx: e.face * 7, vy: 0, r: 3, frames: BULLET, dur: 9, flip: e.face < 0, life: 90 }); F.sfx('shot'); F.spawnFx('spark', x, y); } else if (n === 'tick') F.sfx('tick'); else if (n === 'spring') F.debris(x, y, 6, BRASS); else if (n === 'thud') F.sfx('thud'); },
};
B.gearspider = { poise: 0.1,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx > 36 && adx < 110 && level(e, F, 60, 30)) { F.face(e); play(e, F, 'leap'); e.cd = F.irnd(50, 90); return; }
    close(e, F, 30); if (e.state === 'idle') F.face(e); },
  leap(e, F) { const i = F.frame(e); if (i === 2) { if (!e.ground || e.t - e.jt < 4) hold(e, F, 2); else seek(e, F, 3); } if (F.done(e)) rest(e, F); },
  ev(e, F, n, x, y) { if (n === 'jump') { F.jump(e, 4.2, F.clamp(F.dx(e) / 34, -3.2, 3.2)); e.jt = e.t; F.sfx('tick'); } else if (n === 'land') F.spawnFx('dust', e.x, e.y); else if (n === 'burst') { F.debris(x, y, 8, BRASS); F.sfx('hit'); } },
};
B.furnace = { poise: 0.3, firm: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 210) { close(e, F, 170); return; } if (adx < 60 && e.cd2 <= 0) { flee(e, F, 30); e.cd2 = 160; return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0) { play(e, F, 'lob'); e.cd = F.irnd(80, 120); } },
  flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'coal') { const dx = F.p.x - x; for (const k of [0.8, 1, 1.2]) { const T = F.clamp((Math.abs(dx) * k) / 2.4, 14, 80), vy = F.clamp((F.p.y - 4 - y - 0.06 * T * T) / T, -5, 0); F.shoot(e, { x, y, vx: Math.sign(dx || e.face) * 2.4, vy, g: 0.12, r: 4, frames: COAL, dur: 4, life: 220, think: coalRun }); } F.sfx('swingHeavy'); } else if (n === 'burst') { F.spawnFx('burst_big', x, y); F.debris(x, y, 10, IRON); F.sfx('thud'); } },
};
// the turret: shut in its hatch (nothing hurts it there), it rises when he is near, looses three, and sinks again
B.turret = { poise: 9, sentry: true,
  free(e, F) { if (e.state === 'walk') play(e, F, 'idle'); if (!aware(e, F)) return; if (Math.abs(F.dx(e)) < 30 && Math.abs(F.dy(e)) < 40 && --e.near < 0) { e.near = 80; if (begin(e, F, SNAP)) return; }
    if (e.cd <= 0 && F.dist(e) < 280) { play(e, F, 'rise'); e.shots = 0; e.sweep = !e.sweep; e.sw = 0; } },   // it alternates: three aimed, each held on him first; then five, opened up from the floor like a fan
  rise(e, F) { if (F.done(e)) aimT(e, F); },
  sink(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  ev(e, F, n, x, y) { if (n === 'fire') { const a = (e.ang * Math.PI) / 180; F.shoot(e, { x, y, vx: e.face * Math.cos(a) * 5, vy: -Math.sin(a) * 5, r: 4, stick: 40, parry: true, set: BOLT, draw: drawAngled, life: 150 }); F.sfx('shot'); e.shots++; } else if (n === 'clank') F.sfx('door'); else if (n === 'burst') { F.spawnFx('burst_big', x, y); F.sfx('thud'); } },
};
function aimT(e, F) { if (e.sweep) { e.ang = (e.sw - 2) * 15; if (!e.sw) F.face(e); play(e, F, 'aim' + e.sw, 'aiming'); if (e.sw) e.at = 4; F.telegraph(e, 'glint', 10, { hold: false }); e.sw++; e.held = e.sw === 1 ? 14 : 0; return; } e.held = 16; F.telegraph(e, 'glint', 26, { hold: false }); F.face(e); const el = (Math.atan2(e.y - 20 - (F.p.y - 30), Math.abs(F.dx(e))) * 180) / Math.PI, i = Math.max(0, Math.min(4, Math.round(el / 15) + 2)); e.ang = (i - 2) * 15; play(e, F, 'aim' + i, 'aiming'); }
B.turret.aiming = (e, F) => { if (e.held > 0 && F.frame(e) === 0) { e.held--; e.at = Math.min(e.at, 5); } if (e.sweep && F.frame(e) === 2 && e.at > 16) e.at = 99; if (F.done(e)) { if (e.shots >= (e.sweep ? 5 : 3) || F.dist(e) > 320) play(e, F, 'sink'); else aimT(e, F); } };
B.bellauto = { poise: 0.3, firm: true,
  ring(e, F) { if (e.two && F.frame(e) === 4) { e.two = false; e.at = 10; e.fi = 1; } if (F.done(e)) rest(e, F); },   // now and then it is struck twice
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx < 90 && (e.n || 0) % 3 === 2 && level(e, F, 40, 30) && begin(e, F, TOLL)) { e.n++; e.cd = F.irnd(50, 80); return; }
    if (e.cd <= 0 && adx < 150 && level(e, F, 40, 30)) { F.face(e); play(e, F, 'ring'); if (e.anim === 'ring') { e.n = (e.n || 0) + 1; e.two = e.n % 3 === 2; F.telegraph(e, 'glint', 22, { hold: false }); } e.cd = F.irnd(70, 100); return; }
    close(e, F, 90); if (e.state === 'idle') F.face(e); },
  ev(e, F, n, x, y) { if (n === 'ring') { const f = F.floorAt(x, y - 10, y + 40) ?? e.y; F.shoot(e, { x, y: f, vx: e.face * 3, r: 9, ghost: true, frames: WAVE, dur: 4, flip: e.face < 0, life: 60, think: floorRun, dmg: dmgOf(e, F, 0.8) }); F.sfx('candle'); F.sfx('thud'); F.shake(2); } else if (n === 'dong') { if (F.seen(e, 0)) F.sfx('candle'); } else if (n === 'thud') F.sfx('thud'); },
};
B.bombard = { poise: 0.3,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 280) { close(e, F, 220); return; } if (adx < 70 && level(e, F) && e.cd <= 20 && begin(e, F, BLAST)) { e.cd = F.irnd(30, 60); return; }   // under its muzzle: get behind it
    if (adx < 70 && e.cd2 <= 0) { flee(e, F, 40); e.cd2 = 220; return; } if (e.cd > 10 && adx > 132) { close(e, F, 120); return; }   // between shots it is trundled in
    if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0) { if ((e.n = (e.n || 0) + 1) % 2 === 0 && level(e, F, 20, 20) && adx < 230 && begin(e, F, ROLLED, 'ranged')) { e.cd = F.irnd(24, 44); return; } play(e, F, 'fire'); e.cd = F.irnd(34, 56); } },
  flee: fleeing,
  fire(e, F) { if (F.frame(e) === 2) F.step(e, -e.face * 1.6); if (F.done(e)) { rest(e, F); begin(e, F, SWAB); } },   // it is swabbed out after every shot, and stands for it
  ev(e, F, n, x, y) { if (n === 'boom') { const T = F.clamp(Math.abs(F.p.x - x) / 2.2, 34, 80); F.mortar(e, { x, y, time: T, lead: 0.5, g: 0.12, w: 26, parry: false, r: 5, bounce: 1, frames: BALL, dur: 9, life: 240, onEnd: ballEnd }); F.sfx('shot'); F.shake(3); F.spawnFx('burst', x, y); } else if (n === 'burst') { F.spawnFx('burst_big', x, y); F.sfx('thud'); } },
};
B.pendulum = { poise: 0.3, firm: true,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)); 
    if (e.cd <= 0 && adx > 50 && adx < 130 && level(e, F, 24) && F.seen(e) && begin(e, F, MEASURE)) { e.cd = F.irnd(40, 70); return; }
    if (e.cd <= 0 && adx < 56 && level(e, F, 40)) { F.face(e); play(e, F, 'swing'); e.cd = F.irnd(70, 100); return; }
    close(e, F, 40); if (e.state === 'idle') F.face(e); },
  ev(e, F, n, x, y) { if (n === 'burst') { F.spawnFx('burst_big', x, y); F.debris(x, y, 10, BRASS); F.sfx('thud'); } else if (n === 'thud') F.sfx('thud'); },
};
// the saw cart: it backs and turns to have him before it, revs where it stands (sparks: that is the warning), and goes down the whole of
// its line, faster and faster, to the wall or well past him; it cannot stop sooner. Every third time it bucks, wheels and all, instead.
// Its wheel jams if it is struck three times in one run
B.sawcart = { poise: 0.25,
  free(e, F) { const adx = Math.abs(F.dx(e)); e.sawn = 0; e.sp = 0; if (!aware(e, F)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 60, 40) && F.seen(e)) { e.n = (e.n || 0) + 1; if (e.n % 3 === 0 && adx < 120 ? begin(e, F, BUCKLE) : begin(e, F, REV)) e.cd = F.irnd(16, 40); return; }
    if (adx < 70 && !stepBy(e, F, -e.face * 0.7)) { if (e.state !== 'walk') play(e, F, 'walk'); } else if (e.state !== 'idle') play(e, F, 'idle'); },
  ev(e, F, n, x, y) { if (n === 'burst') { F.spawnFx('burst_big', x, y); F.debris(x, y, 8, IRON); F.sfx('thud'); } },
};
// the owl's death: struck (its first frame, 4 ticks), it tumbles out of the air, held on its tumble while it falls; it
// lands into the frame where it lies on the floor, and is gone when the clip is done. A dying owl does no harm.
function owlFall(e, F) {
  e.harmless = true; if (e.at < 4) return;
  if (!e.landed) {
    e.vy = Math.min(5, Math.max(0, e.vy || 0) + 0.22); e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.95;
    const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 2);
    if (f !== null) { e.y = f; e.vy = 0; e.landed = true; e.ground = true; if (e.at < 44) e.at = 44; F.sfx('thud'); return; }
    e.y += e.vy; if (e.at > 43) e.at = 43; if (e.y > F.G.rh + 40) F.gone(e); return;
  }
  if (F.done(e)) F.gone(e);
}
// the owl circles above him, then drops on him talons first and climbs away
B.clockowl = { poise: 0.2, fly: true,
  free(e, F) { if (e.state !== 'walk') play(e, F, 'walk'); if (!aware(e, F)) { e.vx *= 0.95; e.vy *= 0.95; F.move(e); return; }
    const p = F.p, s = Math.sin(e.t * 0.03), tx = p.x + s * 70, ty = p.y - 96 + Math.cos(e.t * 0.05) * 10; F.fly(e, tx, ty, 0.1, 2);
    e.face = e.vx < -0.2 ? -1 : e.vx > 0.2 ? 1 : e.face;
    if (e.cd <= 0 && Math.abs(F.dx(e)) < 90 && F.dy(e) > 40) { play(e, F, 'dive'); const d = Math.hypot(F.dx(e), F.dy(e) - 20) || 1; e.dvx = (F.dx(e) / d) * 4.2; e.dvy = ((F.dy(e) - 20) / d) * 4.2; e.face = Math.sign(e.dvx) || e.face; e.cd = F.irnd(90, 130); } },
  dive(e, F) { const i = F.frame(e); if (i < 2) { e.vx *= 0.8; e.vy = -0.6; F.move(e); return; }
    if (i === 2) { e.x += e.dvx; e.y += e.dvy; if (F.solid(e.x, e.y + 2) || e.y > F.p.y + 4) { e.y -= e.dvy; seek(e, F, 3); e.vx = -e.dvx * 0.3; e.vy = -2; F.spawnFx('dust', e.x, e.y); } }
    else { e.vy = Math.max(-2.4, e.vy - 0.1); F.move(e); } if (F.done(e)) rest(e, F); },
  ev(e, F, n, x, y) { if (n === 'burst') { F.debris(x, y, 8, BRASS); F.sfx('hit'); } },
};
B.coil = { poise: 0.25,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx < 160 && level(e, F, 50, 30)) { F.face(e); play(e, F, 'zap'); e.cd = F.irnd(80, 120); return; }
    close(e, F, 100); if (e.state === 'idle') F.face(e); if ((e.t & 31) === 0 && F.seen(e, 0)) F.sfx('tick'); },
  ev(e, F, n, x, y) { if (n === 'zap') { const f = F.floorAt(x, y - 30, y + 30) ?? e.y; F.shoot(e, { x, y: f, vx: e.face * 3.4, r: 7, ghost: true, frames: SPARK, dur: 3, life: 70, think: floorRun }); F.sfx('cast'); F.spawnFx('spark', x, f - 4); } else if (n === 'burst') { F.spawnFx('burst_big', x, y); F.sfx('thud'); } },
};

// ------------------------------------------------------------------------------------------ the kinds (depth 0)
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.35, bloodless: true, ...o });
const METAL = { weak: ['storm', 'crush'], resist: ['slash', 'stab'] };
const kinds = {
  claygolem: K('Clay Golem', ['foundry', 'lab', 'keep'], 60, 14, 2, 30, [4, 10], 14, 78, { weak: ['ice', 'thrust'], resist: ['fire', 'earth'], armour: true, rare: 0.3 }),
  brassgolem: K('Brass Golem', ['foundry', 'clock', 'armoury'], 26, 13, 3, 28, [5, 12], 13, 72, { weak: ['storm', 'ice'], resist: ['fire', 'slash'], armour: true, rare: 0.3 }),
  irongolem: K('Iron Golem', ['armoury', 'keep', 'spire'], 30, 16, 4, 38, [6, 14], 14, 76, { ...METAL, resist: ['slash', 'stab', 'thrust', 'fire'], armour: true, rare: 0.3 }),
  anvilhead: K('Anvilhead', ['foundry', 'armoury'], 30, 15, 3, 26, [4, 10], 12, 66, { ...METAL, armour: true }),
  clocksoldier: K('Clockwork Soldier', ['clock', 'ramparts', 'keep'], 26, 10, 1, 14, [3, 8], 8, 56, { ...METAL }),
  gearspider: K('Gear Spider', ['clock', 'foundry', 'lab'], 12, 7, 1, 8, [1, 4], 10, 20, { ...METAL, touch: 0.5 }),
  furnace: K('Furnace Walker', ['foundry', 'armoury'], 40, 12, 2, 20, [3, 9], 13, 48, { weak: ['ice', 'crush'], immune: ['fire'], armour: true, flame: { rate: 0.2, embers: 0.08, size: 1, at: [[3, -29, 4], [-6, -59, 1]] } }),
  turret: K('Bolt Turret', ['ramparts', 'armoury', 'keep', 'clock'], 24, 10, 3, 14, [3, 8], 9, 24, { ...METAL, spawn: 'place', armour: true, touch: 0 }),
  bellauto: K('Bell Automaton', ['clock', 'spire'], 23, 11, 2, 18, [3, 9], 12, 46, { weak: ['crush'], resist: ['slash', 'stab', 'wind'], armour: true }),
  bombard: K('Bombard', ['ramparts', 'armoury'], 26, 14, 2, 18, [3, 9], 13, 30, { ...METAL, armour: true }),
  pendulum: K('Pendulum Walker', ['clock', 'spire'], 46, 13, 2, 24, [4, 10], 10, 100, { weak: ['fire', 'crush'], resist: ['stab'], armour: true, touch: 0.2 }),
  sawcart: K('Saw Cart', ['foundry', 'armoury'], 22, 12, 2, 12, [2, 7], 14, 22, { ...METAL, touch: 0.8 }),
  clockowl: K('Clockwork Owl', ['clock', 'spire', 'lab'], 16, 9, 1, 11, [2, 6], 9, 26, { ...METAL, spawn: 'air', fly: true }),
  coil: K('Spark Coil', ['lab', 'foundry', 'clock'], 30, 12, 1, 16, [3, 8], 10, 60, { weak: ['ice', 'crush'], immune: ['storm'], armour: true }),
};

const IDLE = { idle: 1, walk: 1 };
export default {
  id: 'constructs', name: 'The Works', kinds,
  init(e, F) { play(e, F, 'idle'); e.cd = F.irnd(30, 70); e.cd2 = e.kind === 'brassgolem' ? 200 : 0; e.taken = 0; e.near = 20; e.kb = 0; e.pz = 0; e.wait = 0; e.behind = 0; e.shots = 0; e.ang = 0; },
  think(e, F) {
    if (!F.an(e)) return; const b = B[e.kind]; if (e.sc) { if (e.cd > 0) e.cd--; if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; } } if (e.kind === 'sawcart') e.harmless = e.state !== 'saw'; else if (e.kind === 'brassgolem') e.harmless = e.state === 'vent';   // (the steam hurts, not he)
    if (playing(e, F)) return; if (e.state === 'idle' && !IDLE[e.anim]) { F.anim(e, 'idle'); e.fi = -1; }
    if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    run(e, F, b);
    const s = e.state;
    if (IDLE[s]) { if (F.p.dead && !b.fly && e.kind !== 'sawcart') { if (s === 'walk') rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
    else if (b[s]) b[s](e, F);
    else if (F.done(e)) rest(e, F);
    if (b.fly && s === 'hurt') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
  },
  hit(e, dmg, a, F) {
    const b = B[e.kind];
    if (e.kind === 'turret' && (e.state === 'idle' || e.state === 'sink')) return false;   // shut in its hatch
    if (e.kind === 'brassgolem') { if (e.state === 'vent' && F.frame(e) >= 3) { const s = e.state; e.state = 'spent'; pays(e, F, dmg, a, 0.8); e.state = s; } else if (!a.quiet) e.taken++; }
    pays(e, F, dmg, a, 0.8); if (e.hp - dmg <= 0) return true;
    if (e.kind === 'sawcart' && e.state === 'saw' && !a.quiet && (++e.sawn >= 3 || a.cls === 'heavy')) { e.sawn = 0; F.releaseToken(e); e.tg = null; e.sc = null; begin(e, F, JAM); return true; }
    if (firm(e) || open(e)) return true;
    e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt';
    const by = a.cls === 'heavy' ? (b.firm ? e.pz >= e.hpMax * b.poise : true) : e.pz >= e.hpMax * b.poise * (busy ? 2 : 1);
    if (by && (e.ground || b.fly) && !b.sentry) { e.pz = 0; play(e, F, 'hurt'); e.kb = b.fly ? 0 : Math.sign(e.x - F.p.x) * 2; if (b.fly) e.vx = Math.sign(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { play(e, F, 'death'); e.vx = 0; if (e.fist) { e.fist.g = 0.25; e.fist.think = null; } return true; },
  dieThink(e, F) {
    run(e, F, B[e.kind]);
    if (e.kind === 'clockowl') { owlFall(e, F); return; }
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
};
