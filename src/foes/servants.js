// The Household: those who still keep the castle. Living servants who never stopped serving, and what the castle made to
// serve it: dolls, a marionette on its strings, clockwork, a dress form, a carved hand, a box with a jack in it. Painted
// by tools/art/foes/servants.mjs (atlas foe_servants). Pure behaviour: no imports (the castle builder reads this in node).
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
  if (F.p.dead) return (e.aw = false);
  const d = F.dist(e); if (e.aw) { if (d > 460) e.aw = false; return e.aw; }
  if ((d < 240 && Math.abs(F.dy(e)) < 110) || F.seen(e, -24)) e.aw = true; return e.aw;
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

const PLATE = names('sv', 'plate', 6), KNIFE = names('sv', 'knife', 16), PIN = names('sv', 'pin', 16), FLAME = names('sv', 'flame', 4), BLAST = names('sv', 'blast', 4), RING = names('sv', 'ring', 5);
const SHARDS = ['#c8c0d8', '#eae6f2', '#ffffff', '#8a86a8'], WOOD = ['#5a3a22', '#8a5a32', '#b88a52'];
// a plate: flat and spinning; it breaks where it lands
function plateEnd(s, F) { F.debris(s.x, s.y, 6, SHARDS); F.sfx('stab'); }
// a flame flicked from the candelabrum: it arcs, lands and burns a while where it fell
function flameRun(s, F) {
  if (s.burn) { if (--s.burn <= 0) s.dead = true; return; }
  if (s.vy > 0 && F.solid(s.x, s.y + s.vy + 2)) { const f = F.floorAt(s.x, s.y - 4, s.y + 12); if (f !== null) { s.y = f - 4; s.vx = s.vy = s.g = 0; s.burn = 70; s.life = 999; F.spawnFx('flame', s.x, f); } }
}
// a shriek: a ring of sound swelling from her head; it hurts where its edge passes through him
function ringRun(s, F) {
  const p = F.p, r = 5 + (s.t / 5) * 6, d = Math.hypot(p.x - s.x, Math.max(0, Math.abs(p.y - 27 - s.y) - 20));
  if (!s.hd && !p.dead && Math.abs(d - r) < 7) { F.hurt(s.dmg, s.x); s.hd = true; } if (s.t >= 25) s.dead = true;
}
// the herald's blast: a wall of noise that carries him back
function blastRun(s, F) { const p = F.p; if (!s.hd && !p.dead && Math.abs(p.x - s.x) < 14 && p.y > s.y - 20 && p.y - 54 < s.y + 20) { F.hurt(s.dmg, s.x - s.vx * 4); p.vx = Math.sign(s.vx) * 3.6; s.hd = true; } s.vx *= 0.985; }
function fan(e, F, x, y, set, n, spread, sp, o = {}) {
  const p = F.p, a0 = Math.atan2(p.y - 30 - y, p.x - x);
  for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * spread; F.shoot(e, { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 4, parry: true, set, draw: drawAngled, life: 120, stick: 40, ...o }); }
}

const B = {};
B.butler = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 70 && e.cd2 <= 0) { flee(e, F, 30); e.cd2 = 140; return; } if (adx > 220) { close(e, F, 180); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && level(e, F, 70, 40)) { play(e, F, 'throw'); e.cd = F.irnd(60, 90); } },
  flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'plate') { const dx = F.p.x - x, T = F.clamp(Math.abs(dx) / 3.4, 10, 70), vy = F.clamp((F.p.y - 34 - y - 0.5 * 0.08 * T * T) / T, -3, 1); F.shoot(e, { x, y, vx: e.face * 3.4, vy, g: 0.08, r: 5, parry: true, frames: PLATE, dur: 3, life: 160, onEnd: plateEnd }); F.sfx('swing'); } else if (n === 'drop') F.sfx('thud'); },
};
B.maid = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (close(e, F, reach(e, F, 'sweep') - 8)) return; F.face(e); if (e.cd > 0) return;
    if (dy < -30 && adx < reach(e, F, 'swat') + 6) { play(e, F, 'swat'); e.cd = F.irnd(50, 80); } else if (level(e, F, 30)) { play(e, F, 'sweep'); e.cd = F.irnd(50, 80); } },
  ev(e, F, n, x, y) { if (n === 'dust') F.spawnFx('dust', x, e.y); },
};
B.jester = { poise: 0.15,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 60 && e.cd2 <= 0) { F.face(e); play(e, F, 'flip'); e.cd2 = 120; return; }
    if (adx > 200) { close(e, F, 160); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0) { play(e, F, 'fan'); e.cd = F.irnd(70, 110); } },
  flip(e, F) { const i = F.frame(e); if (i >= 1 && i <= 3 && stepBy(e, F, -e.face * 2.6)) {} if (F.done(e)) rest(e, F); },
  ev(e, F, n, x, y) { if (n === 'fan') { fan(e, F, x, y, KNIFE, 3, 0.2, 4.6); F.sfx('swing'); } else if (n === 'land') F.spawnFx('dust', x, e.y); else if (n === 'jingle') F.sfx('coin'); },
};
B.valet = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, reach(e, F, 'slash') - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'slash'); e.cd = F.irnd(40, 70); } },
};
// the footman runs down every few acts and stands, sagging, while his key slows (the time to strike him)
B.footman = { poise: 0.25,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.acts >= 3) { e.acts = 0; play(e, F, 'wind'); return; }
    if (close(e, F, reach(e, F, 'thrust') - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'thrust'); e.cd = F.irnd(50, 80); e.acts = (e.acts || 0) + 1; } },
  ev(e, F, n, x, y) { if (n === 'tick') F.sfx('tick'); else if (n === 'spring') { F.sfx('tick'); F.debris(x, y, 6, ['#b88a2a', '#e8c25a', '#fff2a0']); } else if (n === 'clank') F.sfx('thud'); },
};
B.herald = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 200) { close(e, F, 150); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && level(e, F, 50, 30)) { play(e, F, 'blast'); e.cd = F.irnd(100, 140); } },
  ev(e, F, n, x, y) { if (n === 'blast') { F.shoot(e, { x: x + e.face * 8, y, vx: e.face * 3.2, r: -999, ghost: true, frames: BLAST, dur: 4, flip: e.face < 0, life: 45, dmg: dmgOf(e, F, 0.6), think: blastRun }); F.sfx('groan'); F.shake(2); } else if (n === 'drop') F.sfx('thud'); },
};
B.seamstress = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), sr = reach(e, F, 'snip');
    if (adx < sr + 4 && e.cd <= 0 && level(e, F, 40)) { F.face(e); play(e, F, 'snip'); e.cd = F.irnd(50, 70); return; }
    if (adx > 90 && adx < 220 && e.cd <= 0) { F.face(e); play(e, F, 'pins'); e.cd = F.irnd(80, 110); return; }
    close(e, F, sr - 6); },
  ev(e, F, n, x, y) { if (n === 'pins') { fan(e, F, x, y, PIN, 3, 0.14, 5); F.sfx('stab'); } else if (n === 'snip') F.sfx('stab'); },
};
B.candlepage = { poise: 0.12,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < reach(e, F, 'swing') + 4 && e.cd <= 0 && level(e, F, 40)) { F.face(e); play(e, F, 'swing'); e.cd = F.irnd(50, 80); return; }
    if (adx > 70 && adx < 200 && e.cd <= 0) { F.face(e); play(e, F, 'flick'); e.cd = F.irnd(90, 130); return; }
    close(e, F, reach(e, F, 'swing') - 4); },
  ev(e, F, n, x, y) { if (n === 'flame') { const dx = F.p.x - x, T = F.clamp(Math.abs(dx) / 2.6, 14, 70), vy = F.clamp((F.p.y - 4 - y - 0.06 * T * T) / T, -4.5, 0); F.shoot(e, { x, y, vx: Math.sign(dx) * 2.6, vy, g: 0.12, r: 4, frames: FLAME, dur: 4, life: 200, think: flameRun }); F.sfx('candle'); } else if (n === 'sparks') { F.spawnFx('spark', x, y); F.sfx('candle'); } else if (n === 'drop') F.sfx('thud'); },
};
B.doll = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx < 110 && e.cd2 <= 0) { F.face(e); play(e, F, 'turn'); e.cd2 = 200; return; }
    if (close(e, F, reach(e, F, 'lunge') - 4)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'lunge'); e.cd = F.irnd(50, 80); } },
  turn(e, F) { if (F.done(e)) { rest(e, F, 10); } },
  ev(e, F, n, x, y) { if (n === 'shriek') { F.shoot(e, { x, y, r: -999, ghost: true, frames: RING, dur: 5, life: 30, dmg: dmgOf(e, F, 0.7), think: ringRun }); F.sfx('groan'); } else if (n === 'crack') F.sfx('stab'); else if (n === 'shatter') { F.debris(x, y - 10, 10, SHARDS); F.sfx('hit'); } },
};
// the marionette is knocked limp rather than staggered, and hauled up again on its strings
B.marionette = { poise: 0.3, limp: true,
  free(e, F) { if (!aware(e, F)) return;
    if (close(e, F, reach(e, F, 'kick') - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'kick'); e.cd = F.irnd(40, 70); } },
  drop(e, F) { if (F.done(e)) { play(e, F, 'up'); F.sfx('rise'); } },
  up(e, F) { if (F.done(e)) { F.face(e); rest(e, F, 12); } },
  ev(e, F, n, x, y) { if (n === 'clatter') { F.sfx('thud'); F.debris(x, e.y - 6, 4, WOOD); } },
};
B.ballerina = { poise: 0.25,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx < 200 && level(e, F, 30)) { F.face(e); if (adx > 70 && adx < 110 && Math.random() < 0.4) play(e, F, 'leap'); else { play(e, F, 'spin'); e.sp = 0.6; e.runT = 0; } e.cd = F.irnd(80, 120); return; }
    close(e, F, 90); },
  spin(e, F) { e.runT++; e.sp = Math.min(2.8, e.sp + 0.08); const r = stepBy(e, F, e.face * e.sp); F.strike(e, [-10, -46, 20, 44], dmgOf(e, F));
    if (e.runT % 12 === 0 && F.seen(e, 0)) F.sfx('swing'); if (r || e.runT > 90 || (F.p.x - e.x) * e.face < -70) { F.face(e); rest(e, F); } },
  ev(e, F, n, x, y) { if (n === 'land') F.spawnFx('dust', x, e.y); else if (n === 'crack') F.sfx('stab'); else if (n === 'shatter') { F.debris(x, e.y - 6, 10, SHARDS); F.sfx('hit'); } },
};
B.dressform = { poise: 0.3,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 40)) return; F.face(e);
    if (e.cd <= 0 && adx < 56 && level(e, F, 40)) { play(e, F, 'topple'); e.cd = F.irnd(60, 90); } },
  ev(e, F, n, x, y) { if (n === 'thump') { F.sfx('thud'); if (e.anim !== 'walk') { F.shake(2); F.spawnFx('dust', e.x + e.face * 20, e.y); } } },
};
// the hand hangs above him on its strings and comes down flat; it flicks at him when he is beside it
B.puppethand = { poise: 0.3, fly: true,
  free(e, F) { if (!aware(e, F)) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); return; } const p = F.p, dx = F.dx(e), adx = Math.abs(dx);
    if (e.state !== 'walk') play(e, F, 'walk'); F.face(e);
    const ty = p.y - 70, tx = p.x - Math.sign(dx || 1) * 6; F.fly(e, tx, ty, 0.12, 1.8);
    if (e.cd <= 0 && adx < 18 && Math.abs(e.y - ty) < 16) { play(e, F, 'slam'); e.vx = e.vy = 0; e.cd = F.irnd(70, 100); }
    else if (e.cd <= 0 && adx < 50 && Math.abs(e.y - (p.y - 30)) < 24) { play(e, F, 'flick'); e.cd = F.irnd(50, 80); } },
  slam(e, F) { const i = F.frame(e);
    if (i < 2) { e.vy = -0.3; F.move(e); }
    else if (i === 2 || (i === 3 && !e.down)) { hold(e, F, 2); const f = F.floorAt(e.x, e.y - 4, e.y + 8); if (f !== null) { e.y = f; e.down = true; seek(e, F, 3); } else { e.vy = Math.min(7, e.vy + 0.8); e.y += e.vy; F.strike(e, [-20, -30, 40, 30], dmgOf(e, F)); } }
    if (F.done(e)) { e.down = false; rest(e, F); } },
  flick(e, F) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) rest(e, F); },
  idle(e, F) {},
  ev(e, F, n, x, y) { if (n === 'slap') { F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y, { flip: true }); } else if (n === 'thump') F.sfx('thud'); },
};
// the jack-in-the-box: set in a room; it bursts open when he comes near
B.jackbox = { poise: 9,
  free(e, F) { if (e.state === 'walk') play(e, F, 'idle'); if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if ((e.t & 31) === 0 && F.seen(e, 0)) F.sfx('tick');
    if (e.cd <= 0 && adx < 64 && level(e, F, 90, 30)) { F.face(e); play(e, F, 'pop'); e.cd = 70; } },
  pop(e, F) { if (F.done(e)) { play(e, F, 'out'); e.outT = 50; } },
  out(e, F) { if (--e.outT <= 0) play(e, F, 'sink'); },
  ev(e, F, n, x, y) { if (n === 'boing') { F.sfx('jump'); F.sfx('candle'); } else if (n === 'bang') F.sfx('thud'); },
};

// ------------------------------------------------------------------------------------------ the kinds (depth 0)
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.3, ...o });
const DOLL = { bloodless: true, weak: ['crush'], resist: ['thrust', 'stab'] }, WOODEN = { bloodless: true, weak: ['fire', 'slash'], resist: ['thrust'] };
const kinds = {
  butler: K('Butler', ['stacks', 'keep', 'mirrors'], 22, 8, 1, 11, [3, 8], 8, 56, { weak: ['thrust'] }),
  maid: K('Chambermaid', ['stacks', 'keep', 'clock'], 20, 7, 0, 10, [2, 6], 8, 52, { weak: ['fire'] }),
  jester: K('Jester', ['mirrors', 'keep', 'clock'], 18, 7, 0, 12, [2, 8], 8, 52, { weak: ['slash'] }),
  valet: K('Valet', ['mirrors', 'keep'], 18, 9, 0, 12, [3, 8], 8, 52, { weak: ['stab'] }),
  footman: K('Clockwork Footman', ['clock', 'keep', 'mirrors'], 30, 10, 2, 15, [3, 9], 8, 56, { bloodless: true, weak: ['storm', 'crush'], resist: ['stab'] }),
  herald: K('Herald', ['keep', 'stacks', 'mirrors'], 22, 6, 1, 12, [3, 8], 8, 52, { weak: ['thrust'], rare: 0.3 }),
  seamstress: K('Seamstress', ['stacks', 'mirrors', 'keep'], 22, 9, 0, 13, [2, 7], 8, 52, { weak: ['fire'] }),
  candlepage: K('Candle Page', ['stacks', 'keep', 'clock'], 14, 6, 0, 8, [1, 5], 7, 44, { weak: ['slash'], resist: ['fire'] }),
  doll: K('Porcelain Doll', ['mirrors', 'clock'], 16, 8, 1, 12, [2, 6], 6, 38, { ...DOLL }),
  marionette: K('Marionette', ['mirrors', 'clock', 'stacks'], 20, 8, 0, 12, [2, 6], 7, 52, { ...WOODEN }),
  ballerina: K('Music-Box Dancer', ['mirrors', 'clock'], 24, 9, 1, 15, [3, 8], 7, 50, { ...DOLL }),
  dressform: K('Dress Form', ['mirrors', 'stacks'], 26, 9, 1, 13, [2, 7], 9, 50, { ...WOODEN, armour: true }),
  puppethand: K("Puppeteer's Hand", ['clock', 'mirrors'], 28, 10, 1, 16, [3, 9], 14, 30, { ...WOODEN, spawn: 'air', fly: true, touch: 0.4 }),
  jackbox: K('Jack-in-the-Box', ['clock', 'mirrors', 'stacks'], 20, 9, 1, 12, [3, 8], 10, 22, { ...WOODEN, spawn: 'place', armour: true, touch: 0 }),
};

const IDLE = { idle: 1, walk: 1 };
export default {
  id: 'servants', name: 'The Household', kinds,
  init(e, F) { play(e, F, 'idle'); e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.acts = 0; },
  think(e, F) {
    if (!F.an(e)) return; const b = B[e.kind];
    if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    run(e, F, b);
    const s = e.state;
    if (IDLE[s]) { if (F.p.dead) { if (s === 'walk' && !b.fly) rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
    else if (b[s]) b[s](e, F);
    else if (F.done(e)) rest(e, F);
    if (b.fly && s === 'hurt') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
  },
  hit(e, dmg, a, F) {
    const b = B[e.kind]; if (e.hp - dmg <= 0) return true;
    if (e.kind === 'jackbox' && e.state === 'idle') return true;
    e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt', by = a.cls === 'heavy' || e.pz >= e.hpMax * b.poise * (busy ? 2 : 1);
    if (by && (e.ground || b.fly) && e.state !== 'drop' && e.state !== 'up') { e.pz = 0; if (b.limp) { play(e, F, 'drop'); return true; } play(e, F, 'hurt'); e.kb = b.fly ? 0 : Math.sign(e.x - F.p.x) * 2; if (b.fly) e.vx = Math.sign(e.x - F.p.x) * 2; e.down = false; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { play(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) {
    run(e, F, B[e.kind]);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
};
