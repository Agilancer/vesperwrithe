// The Spectres: the castle's ghosts. Most of them drift through the walls as if the walls were not there. A shade, a
// keening widow, a scythe wraith that vanishes and comes back behind you, a hollow harness that throws its sword, a
// lamplighter, a courtier bowling his own head, a chorister, a soul in chains, a ballroom shade, a winding sheet that
// drops from the ceiling, a phantom scribe, and corpse-candles. A family module (contract: top of src/foes.js); art:
// tools/art/foes/spectres.mjs -> foe_spectres. A blade passes half through them; holy light undoes them.
import { play, stride, blow, loosed, fr, lob, missile, puffAt, near, keepAt, pace, walkOn, family, glow, drawBlink, hasAnim } from './_dead.js';

const GHOST = ['#222c56', '#3a5482', '#628aaa', '#9fc4d0'], VIOL = ['#311e4c', '#573a78', '#896ea8', '#c2b0d6'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88'];
const SPEC = { bloodless: true, bits: GHOST, weak: ['holy'], resist: ['slash', 'dark'] };
const AIR = { ...SPEC, fly: true, ghost: true, spawn: 'air' };
const K = {
  shade: { name: 'Drifting Shade', areas: ['cloister', 'chapel', 'stacks', 'mirrors', 'spire'], hp: 14, atk: 8, def: 0, xp: 9, gold: [1, 5], w: 7, h: 44, ...AIR },
  banshee: { name: 'Keening Widow', areas: ['chapel', 'mirrors', 'keep', 'spire'], hp: 18, atk: 9, def: 0, xp: 13, gold: [3, 8], w: 7, h: 54, ...AIR, bits: VIOL },
  wraith: { name: 'Scythe Wraith', areas: ['spire', 'keep', 'oubliette', 'chapel'], hp: 26, atk: 12, def: 1, xp: 18, gold: [4, 12], w: 8, h: 56, ...AIR, bits: ['#09050f', '#271725', '#3c2734', '#c5b59a'] },
  hollowplate: { name: 'Hollow Harness', areas: ['armoury', 'keep', 'mirrors'], hp: 30, atk: 11, def: 3, xp: 18, gold: [4, 12], w: 10, h: 72, spawn: 'edge', bloodless: true, bits: IRON, weak: ['crush', 'holy', 'storm'], resist: ['slash', 'thrust', 'stab', 'dark'] },
  lanternghost: { name: 'Lamplighter', areas: ['stacks', 'cloister', 'oubliette', 'chapel'], hp: 18, atk: 8, def: 0, xp: 12, gold: [2, 7], w: 8, h: 48, ...AIR, bits: ['#2a3338', '#4c5a5c', '#7d8c88', '#b4c2b8'] },
  headless: { name: 'Headless Courtier', areas: ['mirrors', 'keep', 'stacks'], hp: 20, atk: 9, def: 0, xp: 13, gold: [4, 10], w: 7, h: 46, ...AIR, spawn: 'edge', bits: VIOL },
  chorister: { name: 'Ghost Chorister', areas: ['chapel', 'cloister', 'spire'], hp: 12, atk: 7, def: 0, xp: 9, gold: [1, 5], w: 6, h: 38, ...AIR, bits: ['#554037', '#8c7454', '#c2a878', '#eadaac'] },
  fettered: { name: 'Fettered Soul', areas: ['oubliette', 'ossuary', 'keep'], hp: 22, atk: 10, def: 0, xp: 13, gold: [2, 8], w: 7, h: 46, ...AIR, bits: VIOL },
  waltzer: { name: 'Ballroom Shade', areas: ['mirrors', 'keep', 'chapel'], hp: 20, atk: 10, def: 0, xp: 13, gold: [4, 10], w: 9, h: 46, ...AIR, spawn: 'edge', bits: ['#692b3f', '#a75359', '#db897b', '#f7c3a7'] },
  shroud: { name: 'Winding Sheet', areas: ['stacks', 'chapel', 'oubliette', 'mirrors', 'cloister'], hp: 14, atk: 9, def: 0, xp: 10, gold: [1, 6], w: 9, h: 40, ...AIR, spawn: 'ceiling', bits: ['#554037', '#8c7454', '#c2a878', '#eadaac'] },
  inkshade: { name: 'Phantom Scribe', areas: ['stacks', 'cloister', 'chapel'], hp: 16, atk: 8, def: 0, xp: 11, gold: [3, 8], w: 7, h: 40, ...AIR },
  corpsecandle: { name: 'Corpse Candle', areas: ['ossuary', 'oubliette', 'chapel', 'stacks', 'spire'], hp: 6, atk: 8, def: 0, xp: 5, gold: [0, 2], w: 6, h: 22, ...AIR, touch: 0, bits: ['#12485a', '#228480', '#56c8ac', '#b6f8e0'] },
};

import { open, pays } from './_beats.js';
const AI = {};
// a ghost gathering for a blow sinks to the height he stands at, wherever it hung
const settle = (e, F, k = 0.85) => { e.vx *= k; e.vy = F.clamp((F.p.y - 2 - e.y) * 0.1, -2.2, 2.2); F.move(e); };
const done = (e, F, lo = 40, hi = 80) => { if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(lo, hi); return true; } return false; };
// drift toward a point beside him (side: which side of him, dx off, at his height lifted by up)
function drift(e, F, dx, up = 0, a = 0.05, m = 1, anim = true) {
  const p = F.p, side = Math.sign(e.x - p.x) || 1, tx = p.x + side * dx, ty = p.y - up; F.fly(e, tx, ty, a, m);
  if (anim) play(e, F, Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'); F.face(e);
}
const stop = (e, k = 0.85) => { e.vx *= k; e.vy *= k; };

// drifts in through whatever is in the way and reaches for you
AI.shade = (e, F) => {
  if (e.state === 'grasp') { stop(e); blow(e, F); return void done(e, F, 50, 90); }
  e.cd--; drift(e, F, 16, 2, 0.04, 0.8);
  if (e.cd <= 0 && near(e, F, 32, 30)) { e.state = 'grasp'; play(e, F, 'grasp'); F.sfx('groan'); }
};

// keeps a little way off at your height; covers her face, then keens, and the rings go out
AI.banshee = (e, F) => {
  if (e.state === 'wail') {
    stop(e); const q = loosed(e, F);
    if (q) { const p = F.p, a = Math.atan2(p.y - 30 - q[1], p.x - q[0]); if (e.low) { const b = Math.atan2(p.y - 9 - q[1], p.x - q[0]); for (const s of [2.9, 1.8]) missile(e, F, 'wail', { x: q[0], y: q[1], vx: Math.cos(b) * s, vy: Math.sin(b) * s, r: 5, ghost: true, life: 150 }); }   // every other time at his shins, one after another: over the first, and over the second
      else for (const d of [-0.32, 0, 0.32]) missile(e, F, 'wail', { x: q[0], y: q[1], vx: Math.cos(a + d) * 2.2, vy: Math.sin(a + d) * 2.2, r: 5, ghost: true, life: 150 }); F.sfx('groan'); F.shake(2); }
    return void done(e, F, 110, 160);
  }
  e.cd--; drift(e, F, 120, 6, 0.05, 1);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && F.seen(e, 4)) { e.state = 'wail'; play(e, F, 'wail'); e.low = !e.low; if (e.low) F.rune(F.p.x, F.floorAt(F.p.x, F.p.y - 10, F.p.y + 90) ?? F.p.y, 24, { w: 24 }); }   // (the low one is marked at his feet)
};

// comes on slowly; now and then it thins into the dark and comes out of it behind you, and reaps
AI.wraith = {
  noReel: (e) => e.state === 'vanish' || e.state === 'appear' || e.state === 'reap',
  hit(e, dmg, a, F) { if ((e.state === 'vanish' && F.frame(e) >= 2) || (e.state === 'appear' && F.frame(e) < 2)) return false; },
  think: (e, F) => {
    if (e.state === 'vanish') { stop(e, 0.7); if (F.done(e)) { const p = F.p, sx = F.clamp(p.x - p.face * (e.odd ? -46 : 46), 20, F.G.rw - 20); e.odd = !e.odd; F.rune(sx, F.floorAt(sx, p.y - 10, p.y + 90) ?? p.y, 30, { w: 22 }); e.x = sx; e.y = p.y; e.vx = e.vy = 0; e.face = Math.sign(p.x - e.x) || 1; e.state = 'appear'; play(e, F, 'appear'); e.harmless = false; F.sfx('cast'); } return; }
    if (e.state === 'appear') { if (F.done(e)) { e.state = 'reap'; play(e, F, 'reap'); } return; }
    if (e.state === 'reap') { stop(e); blow(e, F); if (fr(e, F) === 3 && e.sw !== 3) { e.sw = 3; F.sfx('swingHeavy'); } return void done(e, F, 90, 140); }
    e.cd--; e.sw = -1; e.harmless = false; drift(e, F, 30, 2, 0.04, 0.9);
    if (e.cd <= 0 && near(e, F, 50, 40)) { e.state = 'reap'; play(e, F, 'reap'); return; }
    if (e.cd <= 0 && F.seen(e, 0) && Math.abs(F.dx(e)) > 80) { e.state = 'vanish'; e.harmless = true; play(e, F, 'vanish'); F.sfx('cast'); }
  },
};

// walks in; draws its sword back over its shoulder and throws it end over end; the sword comes back to its hand. While
// the sword is out it does not stand and wait: it comes on at a slow march, empty-handed, and if he closes it drops its
// shoulder (the crimson tell) and drives into him, then stands a moment open. As the sword turns for home a dotted line
// runs from it to the hand, the way it will come back
AI.hollowplate = (e, F) => {
  if (e.state === 'throw') {
    const q = loosed(e, F);
    if (q) { const s = missile(e, F, 'sword', { x: q[0], y: q[1], vx: e.face * 3.8, vy: e.low ? 2 : 0, r: 7, ghost: true, life: 400, parry: false, pierce: true }); s.owner = e; s.dir = e.face; s.think = e.low ? (m, FF) => { if (m.t < 40) m.vy *= 0.94; swordBack(m, FF); } : swordBack; e.low = false; e.sword = s; F.sfx('swing'); }
    if (F.done(e)) { e.state = 'wait'; play(e, F, 'wait'); F.releaseToken(e); } return;
  }
  if (e.state === 'wait' || e.state === 'stalk') return void unarmed(e, F);
  if (e.state === 'brace') { if (!F.lunge(e, 3.4, 14, { box: [0, -55, 22, 53], dmg: Math.ceil(F.st(e).atk * 0.9), dec: 0.88, tint: 'ghostR' })) { e.state = 'wait'; return; } F.sfx('dash'); if (hasAnim(e, F, 'check')) { play(e, F, 'check', true); e.mv.a0 = 'check'; } e.mv.after = (q) => { q.state = 'open'; q.rt = 44; play(q, F, hasAnim(q, F, 'checkEnd') ? 'checkEnd' : 'wait'); F.releaseToken(q); }; return; }
  if (e.state === 'open') { if (--e.rt <= 0) { e.state = 'wait'; } return; }   // the recovery: his to punish
  // the second cast: one catch in three the sword does not rest in the hand. It goes out again off the catch (a glint
  // at the shoulder), thrown down this time to skim at the shins: jump it going out, and mind it coming home.
  if (e.state === 'catch' && F.done(e) && (e.casts = (e.casts || 0) + 1) % 3 === 0 && Math.abs(F.dx(e)) < 170 && Math.abs(F.dy(e)) < 40 && F.seen(e, 4) && F.claimToken(e, 1, 200, 'ranged')) {
    F.face(e); e.state = 'throw'; e.low = true; play(e, F, 'throw', true); F.telegraph(e, 'glint', 10, { tip: [-2, -70, 12, 12] }); return;
  }
  if (e.state === 'catch') return void done(e, F, 60, 100);
  if (e.sword && !e.sword.dead) { e.state = 'wait'; return; }   // a hop or a sweep set it down with its sword still out
  F.face(e); e.cd--;
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 170 && Math.abs(F.dy(e)) < 40 && F.seen(e, 4)) {
    if (F.claimToken(e, 1, 200, 'ranged')) { e.state = 'throw'; play(e, F, 'throw'); return; }
    e.cd = F.irnd(14, 26);
  }
  pace(e, F, 60, 110, { rest: 0.1 });
};
// the blade in its hand is a guard: one light blow in three from the front rings off it (not again for three seconds),
// and the cast comes at once, point-blank. Never a heavy blow, a crushing one or a spell; get behind it, or strike
// while the sword is out.
AI.hollowplate.hit = (e, dmg, a, F) => {
  if (e.state === 'open' || e.state === 'catch') { const s = e.state; e.state = 'spent'; pays(e, F, dmg, a, 1); e.state = s; } else if (e.sword && !e.sword.dead) { const s = e.state; e.state = 'spent'; pays(e, F, dmg, a, 0.4); e.state = s; }   // bare-handed, or spent: every blow goes in through a joint
  if ((e.state !== 'idle' && e.state !== 'pace') || (e.sword && !e.sword.dead) || a.quiet || a.cls === 'heavy' || a.kind === 'crush' || a.el) return;
  if (Math.sign(F.p.x - e.x) !== e.face || e.t < (e.pryT || 0) || Math.random() > 0.34) return;
  e.pryT = e.t + 180; e.cd = Math.min(e.cd, 6); F.sfx('tick'); F.spawnFx('spark', e.x + e.face * 14, e.y - 43); return false;
};
// the sword out: a slow march at him; close enough, a shoulder-check; when the sword is near home it stands to take it
function unarmed(e, F) {
  const s = e.sword; if (!s || s.dead) { e.sword = null; e.state = 'catch'; play(e, F, 'catch'); F.sfx('ok'); return; }
  F.face(e); const ad = Math.abs(F.dx(e));
  if (s.back && Math.abs(s.x - e.x) < 50) { e.state = 'wait'; play(e, F, 'wait'); return; }
  if (ad < 46 && Math.abs(F.dy(e)) < 30 && !(e.chk > F.G.tick) && F.claimToken(e, 1, 90, 'melee')) {
    e.chk = F.G.tick + 120; e.state = 'brace'; play(e, F, hasAnim(e, F, 'brace') ? 'brace' : 'walk', true); F.telegraph(e, 'heavy', 28, { tip: [-2, -46, 8, 10] }); return;
  }
  if (ad > (e.state === 'stalk' ? 24 : 40) && !(e.stF > F.G.tick)) { e.state = 'stalk'; walkOn(e, F); if (stride(e, F)) return; e.stF = F.G.tick + 40; }
  e.state = 'wait'; play(e, F, 'wait');
}
// out, slowing, and home again to the hand that threw it (a dotted line shows the way home as it turns)
function swordBack(s, F) {
  const e = s.owner; if (!e || e.dead || e.dying) { s.dead = true; return; }
  if (s.t % 8 === 0) F.sfx('swing');
  if (s.t === 22) F.rune(s.x, s.y, 30, { to: [e.x + e.face * 10, e.y - 44] });
  if (s.t < 40) { s.vx -= s.dir * 0.05; return; }
  s.back = true; const hx = e.x + e.face * 10, hy = e.y - 44, d = Math.hypot(hx - s.x, hy - s.y) || 1, sp = Math.min(4.2, 1 + s.t * 0.04); s.vx = ((hx - s.x) / d) * sp; s.vy = ((hy - s.y) / d) * sp;
  if (d < 8) s.dead = true;
}

// hangs back with its lantern out; swings it and the corpse-lights spill out, sink, and burn a while where they land
AI.lanternghost = (e, F) => {
  glow(e, F, e.x + e.face * 26, e.y - 40, true);
  if (e.state === 'swing') {
    stop(e); const q = loosed(e, F);
    if (q) { for (let i = 0; i < 3; i++) { const s = missile(e, F, 'wisp', { x: q[0], y: q[1], vx: e.face * (0.8 + i * 0.7), vy: -1 - i * 0.3, g: 0.05, r: 4, life: 200, stick: 50, dmg: Math.ceil(F.st(e).atk * 0.8) }); s.flipX = false; } F.sfx('candle'); }
    return void done(e, F, 100, 150);
  }
  e.cd--; drift(e, F, 70, 10, 0.04, 0.8);
  if (e.cd <= 0 && near(e, F, 110, 80)) { e.state = 'swing'; play(e, F, 'swing'); }
};

// floats low; swings its head low behind and bowls it along the floor at you; the head rolls back to its arms. Without it the
// thing is blind: it stops, listens, and blunders at the place where you were standing when it listened, again and again, until
// the head is home. Keep moving and it finds nothing
AI.headless = (e, F) => {
  if (e.state === 'bowl') {
    settle(e, F); const q = loosed(e, F);
    if (q) { const s = missile(e, F, 'head', { x: q[0], y: q[1], vx: e.face * 2.8, vy: 0, r: 5, life: 300, ghost: true, pierce: true }); s.owner = e; s.think = headRoll; e.ball = s; F.sfx('swing'); }
    if (F.done(e)) { e.state = 'listen'; e.run = 0; play(e, F, 'empty'); F.releaseToken(e); } return;
  }
  if (e.state === 'listen' || e.state === 'blunder') {
    if (!e.ball || e.ball.dead) { e.ball = null; e.state = 'catch'; e.vx = e.vy = 0; play(e, F, 'catch', true); return; }
    e.run++;
    if (e.state === 'listen') { settle(e, F, 0.8); if (e.run === 14) { e.lastX = F.p.x; F.face(e); F.telegraph(e, 'glint', 24, { hold: false }); } if (e.run > 40) { e.state = 'blunder'; e.run = 0; e.struck = false; e.dir = Math.sign(e.lastX - e.x) || e.face; e.face = e.dir; F.sfx('groan'); } return; }
    e.vx = e.dir * Math.min(3, 1 + e.run * 0.2); e.vy *= 0.8; F.move(e); if (!e.struck && F.strike(e, GROPE, Math.ceil(F.st(e).atk * 0.8))) e.struck = true;
    if ((e.x - e.lastX) * e.dir > 26 || e.run > 70) { e.state = 'listen'; e.run = -12; e.vx = 0; } return;
  }
  if (e.state === 'empty') { e.state = 'listen'; e.run = 0; return; }
  if (e.state === 'catch') { stop(e); return void done(e, F, 60, 100); }
  if (e.ball && !e.ball.dead) { e.state = 'listen'; e.run = 0; play(e, F, 'empty'); return; }   // knocked out of it with its head still abroad
  e.cd--; drift(e, F, 90, 0, 0.05, 1);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 160 && Math.abs(F.dy(e)) < 66 && F.claimToken(e, 1, 150, 'ranged')) { e.state = 'bowl'; play(e, F, 'bowl', true); }
};
const GROPE = [-9, -44, 22, 42];
// it rolls along the floor (falls off ledges, turns at walls), slows, and rolls back to the arms that bowled it
function headRoll(s, F) {
  const e = s.owner; if (!e || e.dead || e.dying) { s.dead = true; return; }
  const f = F.floorAt(s.x, s.y - 6, s.y + 6 + Math.max(0, s.vy)); if (f !== null) { s.y = f - 5; s.vy = 0; } else s.vy = Math.min(4, s.vy + 0.25);
  if (F.solid(s.x + Math.sign(s.vx) * 7, s.y - 2)) { s.vx = -s.vx; F.sfx('thud'); }
  if (s.t < 60) s.vx *= 0.995; else { const d = e.x - s.x; s.vx = F.clamp(s.vx + Math.sign(d) * 0.12, -2.6, 2.6); if (Math.abs(d) < 8) s.dead = true; }
}

// keeps its distance; takes a breath and sings, and the notes come after you
AI.chorister = (e, F) => {
  if (e.state === 'sing') {
    stop(e); const q = loosed(e, F);
    if (q) { for (let i = 0; i < 3; i++) missile(e, F, 'note', { x: q[0], y: q[1] - i * 6, vx: e.face * (0.8 + i * 0.3), vy: -0.6 + i * 0.3, r: 3, ghost: true, home: 0.035, life: 220 + i * 20, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('candle'); }
    return void done(e, F, 110, 160);
  }
  e.cd--; drift(e, F, 120, 14, 0.04, 0.8);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && F.seen(e, 4)) { e.state = 'sing'; play(e, F, 'sing'); }
};

// drags in slowly rattling its chains; flings a length of chain out at you
AI.fettered = (e, F) => {
  if (e.state === 'lash') { stop(e); blow(e, F); if (fr(e, F) === 4 && e.sw !== 4) { e.sw = 4; F.sfx('swing'); } return void done(e, F, 60, 100); }
  e.cd--; e.sw = -1; drift(e, F, 40, 2, 0.03, 0.6);
  if ((e.t & 63) === 0 && F.seen(e)) F.sfx('tick');
  if (e.cd <= 0 && near(e, F, 64, 30)) { e.state = 'lash'; play(e, F, 'lash'); }
};

// glides a slow measure about you, a waltz: one, two, and on the third she curtseys and comes spinning across the floor, her skirts a
// blade: along the floor one time, and at the height of his head the next. Hurt, she turns at the end of it and comes back across. Then she curtseys to you, long and low: that is your dance
AI.waltzer = (e, F) => {
  if (e.state === 'step') { if (++e.run > 18) { e.state = 'idle'; e.cd = 4; e.vx *= 0.5; return; } e.vx = e.dir * 2.4 * Math.sin((e.run / 18) * Math.PI); e.vy = F.clamp((F.p.y - 2 - e.y) * 0.08, -2, 2); F.move(e); play(e, F, 'walk'); F.face(e); return; }
  if (e.state === 'bow') { if (e.hi) { e.vx *= 0.8; e.vy = F.clamp((F.p.y - 36 - e.y) * 0.2, -3, 3); F.move(e); } else settle(e, F); if (F.done(e)) { e.state = 'spin'; e.run = 0; e.struck = false; e.dir = Math.sign(F.dx(e)) || e.face; play(e, F, 'spin'); F.trail(e, 30); F.sfx('dash'); } return; }
  if (e.state === 'spin') {
    e.run++; e.vx = e.dir * 3.2; e.vy = e.hi ? 0 : F.p.onGround ? (F.p.y - e.y) * 0.04 : 0; F.move(e); if (!e.struck && F.strike(e, SKIRT)) e.struck = true;
    if (e.run > 56 || (F.dx(e) * e.dir < -70 && e.run > 20)) { e.vx = 0; if (!e.back && e.hp < e.hpMax * 0.6) { e.back = 1; F.face(e); e.state = 'bow'; play(e, F, 'bow', true); return; } e.back = 0; e.state = 'spent'; e.run = 0; play(e, F, 'bow', true); F.releaseToken(e); }
    return;
  }
  if (e.state === 'spent') { stop(e, 0.8); F.move(e); e.at = 10; if (++e.run > 38) { e.state = 'idle'; e.beat = 0; e.cd = F.irnd(20, 40); play(e, F, 'idle'); } return; }
  e.cd--; e.struck = false; drift(e, F, 80, 0, 0.05, 1);
  if (e.cd > 0 || Math.abs(F.dx(e)) > 180 || Math.abs(F.dy(e)) > 66) return; const rushed = F.pressed(e);
  if (!rushed && (e.beat = (e.beat || 0) + 1) < 3) { const ad = Math.abs(F.dx(e)); e.state = 'step'; e.run = 0; e.dir = (Math.sign(F.dx(e)) || 1) * (ad > 100 ? 1 : ad < 56 ? -1 : e.beat & 1 ? 1 : -1); F.sfx('step'); return; }
  if (F.claimToken(e, 1, 200, 'melee')) { e.beat = 0; e.hi = !e.hi; F.face(e); e.state = 'bow'; play(e, F, 'bow', true); F.telegraph(e, 'glint', 24, { hold: false }); } else e.cd = F.irnd(14, 24);
};
const SKIRT = [-12, -40, 24, 40];

// clings up under the ceiling, and comes on along it: hardly at all while you look its way, fast when your back is to it. Over you
// it sags (the place marked), lets go and falls round you; missed, it lies in a heap a while. Then it billows after you to wrap you
// up, twice, and goes back up to its ceiling
AI.shroud = {
  init(e, F) {
    if (e.spawned === 'ceiling') e.y += 14;   // its top seam right up under the ceiling
    const f = F.floorAt(e.x, e.y, e.y + 400); if (f !== null && f - e.y < 50) return;   // too low a roof to hang from: it comes at you as it is
    e.state = 'hang'; e.harmless = true; e.y0 = e.y; play(e, F, 'hang');
  },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (e.state === 'hang' || e.state === 'sag') { e.harmless = false; e.y0 = e.y0 ?? e.y; } },
  noReel: (e) => open(e) || e.state === 'drop',
  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx);
    if (e.state === 'hang') {
      e.vx = e.vy = 0; play(e, F, 'hang'); if (p.dead || ad > 260 || F.dy(e) < 0 || F.dy(e) > 340 || !F.seen(e, 10)) return;
      const s = Math.sign(dx), w = F.st(e).h, sp = p.face === s ? 1.3 : 0.5, nx = e.x + s * sp; if (ad > 5 && F.solid(nx + s * 8, e.y - w - 18) && !F.solid(nx + s * 8, e.y - w + 8)) e.x = nx;
      if (--e.cd <= 0 && ad < 22) { e.state = 'sag'; e.run = 0; play(e, F, 'drop', true); const f = F.floorAt(e.x, e.y, e.y + 400); F.rune(e.x, f ?? p.y, 40, { w: 28 }); F.sfx('groan'); } return;
    }
    if (e.state === 'sag') { e.at = 0; e.y += 0.25; if (++e.run > 28) { e.state = 'drop'; e.struck = false; play(e, F, 'drop', true); e.vy = 1; e.harmless = false; } return; }
    if (e.state === 'drop') {
      e.vy = Math.min(5, e.vy + 0.3); e.vx *= 0.9; const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 1); if (!e.struck && F.strike(e, PALL)) e.struck = true; if (F.done(e)) e.at--;
      if (f !== null) { e.y = f; e.vy = 0; e.state = 'stuck'; e.run = 0; e.left = 2; F.sfx('step'); F.spawnFx('dust', e.x - 8, e.y); F.spawnFx('dust', e.x + 8, e.y); return; } e.y += e.vy; if (e.y - (e.y0 ?? e.y) > 340) e.state = 'idle'; return;
    }
    if (e.state === 'stuck') { if (F.done(e)) e.at--; if (++e.run > 36) { e.state = 'idle'; e.cd = 14; } return; }
    if (e.state === 'wrap') { settle(e, F); blow(e, F); if (done(e, F, 50, 80)) { e.left = (e.left ?? 2) - 1; F.releaseToken(e); } return; }
    if (e.state === 'rise') { e.vy = Math.max(-2.4, e.vy - 0.12); e.vx *= 0.9; e.y += e.vy; play(e, F, 'walk'); if (e.y <= e.y0 || ++e.run > 150) { e.y = Math.max(e.y, e.y0); e.state = 'hang'; e.harmless = true; e.cd = F.irnd(20, 50); play(e, F, 'hang'); } return; }
    e.cd--; e.harmless = false;
    if (!(e.left > 0) && e.y0 !== undefined && e.y0 < e.y - 40) { let up = true; for (let y = e.y - 44; y > e.y0 - 30; y -= 8) if (F.solid(e.x, y)) { up = false; break; } if (up && F.solid(e.x, e.y0 - F.st(e).h - 18)) { e.state = 'rise'; e.run = 0; e.vy = 0; return; } }
    drift(e, F, 10, 2, 0.05, 1.2); if (e.cd <= 0 && near(e, F, 30, 50) && F.claimToken(e, 1, 120, 'melee')) { e.state = 'wrap'; play(e, F, 'wrap', true); }
  },
};
const PALL = [-15, -44, 30, 46];

// keeps to a corner of the room; dips its pen and flicks ink, and the blots spatter where they land
AI.inkshade = (e, F) => {
  if (e.state === 'flick') {
    stop(e); const q = loosed(e, F);
    if (q) { const p = F.p; for (let i = 0; i < 3; i++) { const t = 34 + i * 7, [vx, vy] = lob(q[0], q[1], p.x + (i - 1) * 20, p.y, t, 0.14); const s = missile(e, F, 'ink', { x: q[0], y: q[1], vx: F.clamp(vx, -3.4, 3.4), vy, g: 0.14, r: 3, life: 160, dmg: Math.ceil(F.st(e).atk * 0.7) }); s.onEnd = splat; s.src = e; } F.sfx('swing'); }
    return void done(e, F, 90, 140);
  }
  e.cd--; drift(e, F, 110, 20, 0.04, 0.8);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && F.seen(e, 4)) { e.state = 'flick'; play(e, F, 'flick'); }
};
// where a blot lands it spreads in a pool a while (and hurts to stand in)
function splat(s, F) { const e = s.src; if (!e || s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; puffAt(e, F, 'splat', s.x, f - 6, { r: 6, dmg: Math.ceil(s.dmg * 0.6), pierce: true }); }

// weaves through the air toward you; flares up, and dives, and bursts
AI.corpsecandle = (e, F) => {
  if (e.state === 'flare') { stop(e, 0.8); if (F.done(e)) { const p = F.p, a = Math.atan2(p.y - 28 - (e.y - 10), p.x - e.x); e.vx = Math.cos(a) * 3.2; e.vy = Math.sin(a) * 3.2; e.state = 'dive'; e.run = 0; play(e, F, 'dive'); F.sfx('dash'); } return; }
  if (e.state === 'dive') { e.run++; F.move(e); if (!e.struck && F.strike(e, FLAME)) { e.struck = true; e.hp = 0; F.scatter(e); burst(e, F); } else if (e.run > 38 && !e.back) { e.back = true; e.state = 'flare'; play(e, F, 'flare'); F.sfx('candle'); } else if (e.run > 70) { e.state = 'idle'; e.back = false; e.cd = F.irnd(80, 120); } return; }   // it has gone by: it gathers itself and comes back at him once
  e.cd--; const p = F.p, tx = p.x + Math.sin(e.t * 0.05) * 50, ty = p.y - 40 + Math.cos(e.t * 0.07) * 20; F.fly(e, tx, ty, 0.06, 1.3); play(e, F, 'walk'); F.face(e);
  if (e.cd <= 0 && F.dist(e) < 100) { e.state = 'flare'; e.struck = e.back = false; play(e, F, 'flare'); F.sfx('candle'); }
};
const FLAME = [-6, -20, 12, 18];
function burst(e, F) { e.dying = true; e.state = 'death'; e.harmless = true; e.vx = e.vy = 0; play(e, F, 'death', true); F.sfx('candle'); F.debris(e.x, e.y - 10, 6, K.corpsecandle.bits); }

const fam = family('spectres', 'The Spectres', K, AI, { deathSfx: 'groan' });
const die0 = fam.die;
fam.die = (e, F) => { e.vx = e.vy = 0; return die0(e, F); };
export default fam;
