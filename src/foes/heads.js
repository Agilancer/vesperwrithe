// The Severed Choir: heads without bodies. Gorgon's heads that come across the room in waves, burning skulls that
// rush, a weeping mask that hangs over you and rains tears of blood, a bell-head whose toll goes out in rings, a
// bloated head that spits bile, a chattering skull that hops, a plague doctor's beak that dives, a two-faced Janus
// (fire one way, frost the other), a cyclops's head and its gaze, a plaster cherub, a dead king who throws his crown,
// and a marble bust that knocks itself over and rolls. A family module (contract: top of src/foes.js); art:
// tools/art/foes/heads.mjs -> foe_heads.
import { begin as score, playing } from './_beats.js';
import { play, stride, blow, loosed, fr, lob, missile, puffAt, near, keepAt, pace, family, glow, drawBlink, fxOf } from './_dead.js';

const STONE = ['#293533', '#49594f', '#71836f', '#a1af93'], BONE = ['#2a1b2c', '#584456', '#8f7c7c', '#c5b59a'], BRONZE = ['#2b1919', '#48291c', '#6b4421', '#b58d3e'], MARBLE = ['#393a56', '#6f758c', '#b8bec8', '#dfe1dc'];
const AIR = { fly: true, spawn: 'air' };
const K = {
  gorgon: { name: "Gorgon's Head", areas: ['chapel', 'mirrors', 'spire', 'observatory', 'clock', 'cloister'], hp: 6, atk: 7, def: 0, xp: 5, gold: [0, 3], w: 7, h: 22, fly: true, ghost: true, spawn: 'wave', bloodless: true, bits: STONE, weak: ['holy', 'crush'], resist: ['thrust', 'stab'] },
  emberskull: { name: 'Burning Skull', flame: { rate: 0.35, embers: 0.05, at: [[0, -27, 4], [3, -29, 2]] }, areas: ['ossuary', 'oubliette', 'armoury', 'keep', 'clock'], hp: 12, atk: 9, def: 0, xp: 9, gold: [1, 5], w: 7, h: 22, ...AIR, bloodless: true, bits: BONE, weak: ['ice', 'holy', 'crush'], resist: ['fire'] },
  wailmask: { name: 'Weeping Mask', turns: false, areas: ['mirrors', 'chapel', 'stacks', 'observatory'], hp: 14, atk: 8, def: 0, xp: 10, gold: [2, 7], w: 8, h: 22, ...AIR, ghost: true, bloodless: true, bits: ['#534b65', '#8d859b', '#ede7e4', '#fdfaf2'], weak: ['crush', 'holy'], resist: ['dark'] },
  bellhead: { name: 'Bell-Head', areas: ['chapel', 'clock', 'spire', 'cloister'], hp: 30, atk: 10, def: 2, xp: 16, gold: [3, 10], w: 10, h: 28, ...AIR, bloodless: true, bits: BRONZE, weak: ['crush', 'storm'], resist: ['slash', 'thrust', 'stab'] },
  spithead: { name: 'Bloated Head', areas: ['oubliette', 'ossuary', 'undercroft', 'stacks'], hp: 18, atk: 8, def: 0, xp: 11, gold: [1, 6], w: 10, h: 28, ...AIR, bits: ['#2a4240', '#466656', '#6c8a68', '#93a67e'], weak: ['slash', 'fire', 'thrust'], resist: ['crush'] },
  chatterskull: { name: 'Chattering Skull', areas: ['ossuary', 'oubliette', 'cloister', 'chapel', 'clock'], hp: 8, atk: 6, def: 0, xp: 6, gold: [0, 3], w: 6, h: 14, spawn: 'edge', bloodless: true, bits: BONE, weak: ['crush', 'holy'] },
  plaguebeak: { name: 'Plague Beak', areas: ['oubliette', 'stacks', 'ossuary', 'observatory'], hp: 16, atk: 11, def: 1, xp: 12, gold: [2, 8], w: 7, h: 24, ...AIR, bits: ['#160c17', '#3c2734', '#8c7454', '#c2a878'], weak: ['fire', 'slash'] },
  janus: { name: 'Janus Head', flame: { rate: 0.25, embers: 0.04, size: 1, at: [[2, -29, 3], [5, -26, 2]] }, areas: ['observatory', 'mirrors', 'keep', 'spire'], hp: 34, atk: 11, def: 1, xp: 20, gold: [5, 14], w: 9, h: 26, ...AIR, rare: true, bloodless: true, bits: ['#82382d', '#d88a5b', '#2e6c94', '#8cc4d2'], weak: ['storm', 'holy'], resist: ['fire', 'ice'] },
  gazehead: { name: 'Cyclops Head', areas: ['observatory', 'mirrors', 'clock', 'keep'], hp: 24, atk: 12, def: 0, xp: 16, gold: [3, 10], w: 9, h: 28, ...AIR, bits: ['#4c3e58', '#7a6c84', '#a89cac', '#d8d0d4'], weak: ['thrust', 'stab', 'holy'], resist: ['dark'] },
  putto: { name: 'Gilded Putto', areas: ['chapel', 'cloister', 'spire', 'observatory'], hp: 10, atk: 7, def: 0, xp: 7, gold: [1, 4], w: 8, h: 22, ...AIR, bloodless: true, bits: MARBLE, weak: ['crush'], resist: ['holy'] },
  crownhead: { name: "Dead King's Head", areas: ['keep', 'armoury', 'mirrors', 'spire'], hp: 26, atk: 10, def: 1, xp: 16, gold: [6, 16], w: 8, h: 30, ...AIR, bits: ['#4c3e58', '#7a6c84', '#a8721c', '#f7d868'], weak: ['holy', 'fire'], resist: ['dark'] },
  rollingbust: { name: 'Marble Bust', areas: ['mirrors', 'stacks', 'keep', 'cloister', 'armoury'], hp: 34, atk: 13, def: 3, xp: 18, gold: [3, 10], w: 10, h: 30, spawn: 'edge', bloodless: true, bits: MARBLE, weak: ['crush', 'storm'], resist: ['slash', 'thrust', 'stab'] },
};

const AI = {};
const done = (e, F, lo = 40, hi = 80) => { if (F.done(e)) { e.state = 'idle'; e.cd = F.irnd(lo, hi); play(e, F, 'idle'); return true; } return false; };
const stop = (e, k = 0.85) => { e.vx *= k; e.vy *= k; };
// hover toward a point beside him (dx off to the side it is on, up above his feet), bobbing
function hover(e, F, dx, up, a = 0.05, m = 1.2, face = true) {
  const p = F.p, side = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + side * dx, p.y - up + Math.sin(e.t * 0.05) * 4, a, m);
  play(e, F, Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'); if (face) F.face(e);
}
const aim = (e, F, x, y, sp, up = 30) => { const a = Math.atan2(F.p.y - up - y, F.p.x - x); return [Math.cos(a) * sp, Math.sin(a) * sp]; };

// across the screen in a long wave at his height, and on out the other side; now and then it hisses venom at you
AI.gorgon = {
  init(e, F) { e.dir = Math.sign(F.p.x - e.x) || 1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6.28); e.state = 'fly'; play(e, F, 'walk'); e.cd = F.irnd(50, 110); },
  think(e, F) {
    e.x += e.dir * 1.25; e.y = e.y0 + Math.sin(e.t * 0.055 + e.ph) * 26; e.face = e.dir;
    if (e.state === 'hiss') { const q = loosed(e, F); if (q) { const [vx, vy] = aim(e, F, q[0], q[1], 2.6); missile(e, F, 'venom', { x: q[0], y: q[1], vx, vy, r: 3, life: 140, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('shot'); } if (F.done(e)) { e.state = 'fly'; play(e, F, 'walk'); e.cd = F.irnd(90, 160); } return; }
    if (--e.cd <= 0 && Math.sign(F.dx(e)) === e.dir && Math.abs(F.dx(e)) > 50 && F.seen(e)) { e.state = 'hiss'; play(e, F, 'hiss'); }
    if (e.t > 90 && !F.seen(e, 90)) F.gone(e);   // gone on past: the wave keeps coming, not this one
  },
};

// hangs back, blazes up, and comes in a straight rush; it leaves embers falling behind it
AI.emberskull = (e, F) => {
  glow(e, F, e.x, e.y - 14, true);
  if (e.state === 'flare') { stop(e, 0.8); if (F.done(e)) { e.state = 'dash'; e.run = 0; e.dir = e.face; e.vy = 0; play(e, F, 'dash'); F.sfx('dash'); } return; }
  if (e.state === 'dash') {
    e.run++; const nx = e.x + e.dir * 4.2;
    if (F.solid(nx + e.dir * 7, e.y - 12) || e.run > 70) { e.state = 'idle'; e.cd = F.irnd(60, 100); e.vx = -e.dir * 1.5; play(e, F, 'idle'); if (e.run <= 70) { F.sfx('thud'); F.shake(2); } return; }
    e.x = nx; if (!e.struck && F.strike(e, SKULL)) e.struck = true;
    if (e.run % 6 === 0) puffAt(e, F, 'ember', e.x - e.dir * 10, e.y - 12, { vy: 0.6, g: 0.05 }); return;
  }
  e.cd--; e.struck = false; hover(e, F, 120, 24, 0.06, 1.4);
  if (e.cd <= 0 && Math.abs(F.dy(e) - 22) < 20 && Math.abs(F.dx(e)) < 200 && F.seen(e)) { e.state = 'flare'; play(e, F, 'flare'); F.sfx('candle'); }
};
const SKULL = [-8, -22, 18, 20];

// hangs up over his head, out of reach of a plain swing; its eyes fill and the tears of blood fall on you
// twice it weeps over him; then it comes down before his face, and opens its mouth, and goes through him wailing
const WAIL = [['gape', 'weep', 34, { f: 2, tell: 'heavy', go: (e, F, t) => { const p = F.p, s = Math.sign(e.x - p.x) || 1; if (t < 22) F.fly(e, p.x + s * 84, p.y - 14, 0.2, 3); else { e.vx = e.vy = 0; } F.face(e); } }],
  ['wail', 'weep', 52, { f: 3, firm: 1, hit: [-10, -22, 22, 22], in: (e, F) => { F.sfx('groan'); F.trail(e, 50); }, go: (e) => { e.vx = 0; e.vy = 0; e.x += e.face * 3.4; } }], ['spent', 'hurt', 44, { f: 1, go: (e, F) => { e.vx *= 0.9; e.vy = 0.1; F.move(e); } }]];
AI.wailmask = (e, F) => {
  if (playing(e, F)) return; if (e.state === 'idle' && e.anim !== 'idle' && e.anim !== 'walk') play(e, F, 'idle');
  if (e.state === 'weep') {
    stop(e, 0.8); const q = loosed(e, F);
    if (q) { for (let i = -1; i <= 1; i++) missile(e, F, 'tear', { x: q[0] + i * 4, y: q[1], vx: i * 0.35 + F.p.vx * 0.3, vy: 0.4, g: 0.12, r: 3, life: 160, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('groan'); }
    return void done(e, F, 70, 120);
  }
  e.cd--; const p = F.p; F.fly(e, p.x + Math.sin(e.t * 0.03) * 30, p.y - 68 + Math.sin(e.t * 0.07) * 3, 0.05, 1.1); play(e, F, 'idle'); F.face(e);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 13) { if ((e.n = (e.n || 0) + 1) % 3 === 0 && score(e, F, WAIL)) { e.cd = 40; return; } e.state = 'weep'; play(e, F, 'weep'); }
};

// comes on swinging; swings far back and tolls, and the ring of it goes out and hurts where it passes
AI.bellhead = (e, F) => {
  if (e.state === 'toll') {
    stop(e, 0.8);
    if (loosed(e, F)) { const s = puffAt(e, F, 'toll', e.x, e.y - 6, { dmg: F.st(e).atk }); if (s) { s.think = ring; s.src = e; } F.sfx('door'); F.shake(3); }
    return void done(e, F, 90, 140);
  }
  e.cd--; hover(e, F, 60, 10, 0.03, 0.8);
  if (e.cd <= 0 && F.dist(e) < 110) { e.state = 'toll'; play(e, F, 'toll'); }
};
// the ring widens as its frames do (8 px out, 6.4 more every 4 ticks) and hurts him once where its edge crosses him
function ring(s, F) {
  if (s.hit) return; const r = 8 + (s.t / 4) * 6.4, p = F.p, d = Math.hypot(p.x - s.x, (p.y - 27 - s.y) / 0.8);
  if (Math.abs(d - r) < 8 && r < 42) { s.hit = true; F.hurt(s.dmg, s.x); }
}

// keeps off and up; its cheeks swell and it spits bile in a lob, and the bile lies where it lands
AI.spithead = (e, F) => {
  if (e.state === 'spit') {
    stop(e, 0.8); const q = loosed(e, F);
    if (q && (e.n = (e.n || 0) + 1) % 2 === 0) { const [vx, vy] = aim(e, F, q[0], q[1], 3.4, 34); missile(e, F, 'bile', { x: q[0], y: q[1], vx, vy, r: 5, life: 110, parry: true }); F.sfx('squelch'); }   // one in the air, and one straight at his face: duck
    else if (q) { const p = F.p, t = 40, [vx, vy] = lob(q[0], q[1], p.x + p.vx * 20, p.y - 4, t, 0.14); const s = missile(e, F, 'bile', { x: q[0], y: q[1], vx: F.clamp(vx, -3.2, 3.2), vy, g: 0.14, r: 4, life: 180 }); s.onEnd = pool; s.src = e; F.sfx('squelch'); }
    return void done(e, F, 100, 150);
  }
  e.cd--; hover(e, F, 110, 46, 0.04, 0.9);
  if (e.cd <= 0 && Math.abs(F.dx(e)) < 190 && F.seen(e)) { e.state = 'spit'; play(e, F, 'spit'); }
};
function pool(s, F) { const e = s.src; if (!e || s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; puffAt(e, F, 'puddle', s.x, f - 7, { r: 7, dmg: Math.ceil(s.dmg * 0.5), pierce: true }); }

// hops along on its jaw, chattering; rocks back gaping and springs at you. A mark on the floor shows where it means to
// land, and it lands ready: while he is still near, a second pounce follows the first (rock back, mark, spring), then
// it hops off a little way to chatter before the next
AI.chatterskull = (e, F) => {
  if (e.state === 'leap') {
    if (fr(e, F) === 2 && !e.jumped && !e.ground) e.at--;   // still coming down from a hop: it springs once it is down
    else if (fr(e, F) === 2 && !e.jumped) { e.jumped = true; F.jump(e, 3.6, F.clamp((e.lx - e.x) / 29, -3, 3)); F.sfx('jump'); }
    if (e.jumped && !e.ground && !e.struck && F.strike(e, NIP)) e.struck = true; else blow(e, F);
    if (F.done(e) && e.ground) {
      F.spawnFx('dust', e.x, e.y); F.sfx('tick');
      if (!e.chain && near(e, F, 110, 40) && F.claimToken(e, 1, 90, 'melee')) { e.chain = 1; pounce(e, F); return; }
      e.state = 'hop'; e.cd = F.irnd(30, 55); e.chain = 0; e.away = F.irnd(16, 28); F.releaseToken(e);
    }
    return;
  }
  e.cd--; e.jumped = false; F.face(e);
  if (e.cd <= 0 && e.ground && near(e, F, 80, 30)) { if (F.claimToken(e, 1, 90, 'melee')) { e.chain = 0; pounce(e, F); return; } e.cd = F.irnd(14, 26); e.away = 12; }
  e.state = 'hop'; play(e, F, 'walk');
  if (e.cd > 0 && Math.abs(F.dx(e)) < 30 && !(e.away > 0)) e.away = F.irnd(20, 32);
  if (e.away > 0) { e.away--; e.face = -(Math.sign(F.dx(e)) || e.face); }   // a skip or two back off him between pounces
  const edge = e.x < 18 ? 1 : e.x > F.G.rw - 18 ? -1 : 0; if (edge) { e.face = edge; e.away = 0; }   // pressed to the room's end: out again
  else if (!clear(e, F, e.x + e.face * 22)) {
    const lip = !(e.away > 0) && Math.sign(F.dx(e)) === e.face && F.dy(e) < -6 && !F.wallAt(e.x + e.face * 22, e.y - 34, 6, 14, 4);   // a lip up to two tiles, toward him: a big spring up onto it
    if (lip) { if (e.ground && !e.hopped) { e.hopped = true; F.jump(e, 4.6, e.face * 1.1); F.sfx('tick'); } return; }
    if (e.away > 0) e.away = 0; F.face(e); if (!clear(e, F, e.x + e.face * 22)) e.face = -e.face;
  }
  const i = fr(e, F); if (i === 3) e.hopped = false; if (e.ground && i === 1 && !e.hopped) { e.hopped = true; F.jump(e, 2.2, e.face * 1.3); F.sfx('tick'); }
};
const NIP = [-2, -16, 14, 16];
// a hop's landing: clear of walls and the room's ends
const clear = (e, F, x) => x > 16 && x < F.G.rw - 16 && !F.wallAt(x, e.y, 6, 14, 4);
// rock back and spring: it means to land on his spot as it is now (the floor marked there till it does)
function pounce(e, F) {
  F.face(e); const d = F.clamp(F.dx(e) - e.face * 10, -87, 87), s = Math.sign(d) || e.face; let x = e.x; const to = e.x + (Math.abs(d) < 20 ? e.face * 20 : d);
  while (Math.abs(to - x) > 4 && clear(e, F, x + s * 4)) x += s * 4; e.lx = x;   // short of any wall on the way
  const f = F.floorAt(e.lx, e.y - 30, e.y + 30); F.rune(e.lx, f ?? e.y, 30, { w: 14 });
  e.state = 'leap'; e.jumped = false; play(e, F, 'leap', true);
}

// hangs off at a distance; swings its beak round to point at you, then dives along that line beak first. Where it
// strikes stone it sticks a moment, and is easy to hit
AI.plaguebeak = {
  think(e, F) {
    if (e.state === 'aim') { stop(e, 0.7); e.hd = Math.atan2(F.p.y - 28 - (e.y - 12), F.p.x - e.x); if (F.done(e) || e.at > 26) { e.state = 'dive'; e.run = 0; e.vx = Math.cos(e.hd) * 4.4; e.vy = Math.sin(e.hd) * 4.4; play(e, F, 'dive'); F.sfx('dash'); } return; }
    if (e.state === 'dive') {
      e.run++; const tx = e.x + Math.cos(e.hd) * 16, ty = e.y - 12 + Math.sin(e.hd) * 16;
      if (F.solid(tx, ty)) { e.state = 'stuck'; e.stuck = 44; e.vx = e.vy = 0; F.sfx('thud'); F.shake(2); return; }
      e.x += e.vx; e.y += e.vy; if (!e.struck) { BX[0] = Math.cos(e.hd) * 14 * e.face - 5; BX[1] = Math.sin(e.hd) * 14 - 17; if (F.strike(e, BX)) e.struck = true; }
      if (e.run > 60) { e.state = 'idle'; e.cd = F.irnd(50, 90); play(e, F, 'idle'); } return;
    }
    if (e.state === 'stuck') { if (--e.stuck <= 0) { e.state = 'idle'; e.cd = F.irnd(60, 100); e.vx = -Math.cos(e.hd) * 1.5; e.vy = -Math.sin(e.hd) * 1.5; play(e, F, 'idle'); } return; }
    e.cd--; e.struck = false; hover(e, F, 110, 60, 0.04, 1);
    if (e.cd <= 0 && F.dist(e) < 200 && F.seen(e)) { e.state = 'aim'; play(e, F, 'aim'); F.sfx('cast'); }
  },
  noReel: (e) => e.state === 'dive',
  draw(ctx, e, sx, sy, F) {
    if (e.state !== 'aim' && e.state !== 'dive' && e.state !== 'stuck') return drawBlink(ctx, e, sx, sy, F);
    const a = F.an({ atlas: e.atlas, kind: e.kind, anim: e.state === 'aim' ? 'aim' : 'dive' }); if (!a) return;
    const n = a.frames.length, i = ((Math.round((e.hd / (Math.PI * 2)) * n) % n) + n) % n;
    F.drawFrame(ctx, e, a.frames[i], sx + (e.state === 'stuck' && e.stuck > 30 ? (e.stuck & 2) - 1 : 0), sy, false);
  },
};
const BX = [0, 0, 10, 10];

// one face fire, the other frost. The face toward you breathes, then it turns about and the other comes round
AI.janus = {
  init(e) { e.side = 0; },
  think(e, F) {
    const toward = Math.sign(F.dx(e)) || 1, want = e.side ? -toward : toward;
    if (e.state === 'breathF' || e.state === 'breathI') {
      stop(e, 0.8); const q = loosed(e, F);
      if (q) {
        const a0 = Math.atan2(F.p.y - 28 - q[1], F.p.x - q[0]);
        if (e.side === 0) { for (const d of [-0.2, 0, 0.2]) { const s = missile(e, F, 'fireball', { x: q[0], y: q[1], vx: Math.cos(a0 + d) * 2.6, vy: Math.sin(a0 + d) * 2.6, r: 5, life: 120, dmg: F.st(e).atk }); s.flipX = s.vx < 0; } F.sfx('cast'); }
        else { for (const d of [-0.3, -0.1, 0.1, 0.3]) missile(e, F, 'shard', { x: q[0], y: q[1], vx: Math.cos(a0 + d) * 3.4, vy: Math.sin(a0 + d) * 3.4, r: 3, life: 110, parry: true, dmg: Math.ceil(F.st(e).atk * 0.7) }); F.sfx('shot'); }
      }
      if (F.done(e)) { e.state = 'turn'; play(e, F, 'turn'); } return;
    }
    if (e.state === 'turn') { stop(e, 0.8); if (F.done(e)) { e.side ^= 1; e.face = -e.face; e.state = 'idle'; e.cd = F.irnd(50, 90); play(e, F, 'idle'); } return; }
    e.cd--; hover(e, F, 120, 14, 0.04, 1, false);
    if (e.face !== want) { e.state = 'turn'; play(e, F, 'turn'); return; }
    if (e.cd <= 0 && Math.abs(F.dx(e)) < 210 && F.seen(e)) { e.state = e.side ? 'breathI' : 'breathF'; play(e, F, e.state); }
  },
};

// keeps level with you across the room; its eye opens wide (a thin sight runs out from it) and the gaze burns along
// that line to the wall; then the eye must shut a while
AI.gazehead = {
  think(e, F) {
    if (e.state === 'stare') { stop(e, 0.7); if (F.done(e)) { e.state = 'beam'; e.run = 0; play(e, F, 'beam'); F.sfx('cast'); F.shake(2); } reach(e, F); return; }
    if (e.state === 'beam') {
      stop(e, 0.7); e.run++; reach(e, F); glow(e, F, e.x + e.face * 8, e.y - 15, true, true);
      const p = F.p, y = e.y - 15, x0 = Math.min(e.x, e.bx), x1 = Math.max(e.x, e.bx);
      if (p.x > x0 && p.x < x1 && y > p.y - 54 && y < p.y && (e.run - (e.zap || -99)) > 24) { e.zap = e.run; F.hurt(F.st(e).atk, e.x); }
      if (e.run > 44) { e.glowOn = false; e.state = 'shut'; play(e, F, 'shut'); } return;
    }
    if (e.state === 'shut') return void done(e, F, 80, 130);
    e.cd--; hover(e, F, 150, 15, 0.04, 0.9);
    if (e.cd <= 0 && Math.abs(F.dy(e) - 15) < 16 && Math.abs(F.dx(e)) < 240 && F.seen(e)) { e.state = 'stare'; play(e, F, 'stare'); F.sfx('groan'); }
  },
  draw(ctx, e, sx, sy, F) {
    drawBlink(ctx, e, sx, sy, F); if (e.dying || (e.state !== 'stare' && e.state !== 'beam')) return;
    const m = fxOf(e.atlas, F, e.state === 'beam' ? 'beam' : 'sight'); if (!m) return; const f = m.frames[(e.t >> 1) % m.frames.length], len = Math.abs(e.bx - e.x) - 10, x0 = sx + e.face * 10;
    for (let d = 0; d < len; d += 16) F.drawFrame(ctx, e, f, x0 + e.face * d, sy - 15, e.face < 0, null);
  },
};
// where the gaze stops: the first wall along its line (looked for once a beam, then kept)
function reach(e, F) { if (e.bxAt === e.anim) return; e.bxAt = e.anim; let x = e.x; const y = e.y - 15; for (let i = 0; i < 40 && !F.solid(x + e.face * 8, y); i++) x += e.face * 8; e.bx = x; }

// flutters about you giggling; climbs, wings wide (the tell), then folds them and swoops down through you and up
AI.putto = (e, F) => {
  if (e.state === 'rear') { e.vx *= 0.8; e.vy = -0.5; F.move(e); if (F.done(e)) { e.state = 'swoop'; e.run = 0; e.sx0 = e.x; e.sy0 = e.y; e.dir = e.face; e.dip = Math.max(30, F.p.y - 14 - e.y); play(e, F, 'swoop'); F.sfx('dash'); } return; }
  if (e.state === 'swoop') {
    e.run++; const t = e.run / 54, nx = e.sx0 + e.dir * 190 * t, ny = e.sy0 + Math.sin(t * Math.PI) * e.dip;
    if (t >= 1 && !e.back) { e.back = true; e.struck = false; e.state = 'rear'; F.face(e); play(e, F, 'rear'); return; }   // it giggles, turns over and comes back the way it went
    if (t >= 1 || F.solid(nx, ny - 10)) { e.back = false; e.state = 'idle'; e.cd = F.irnd(60, 110); e.vx = e.dir; e.vy = 0; play(e, F, 'idle'); return; }
    e.x = nx; e.y = ny; if (!e.struck && F.strike(e, CHERUB)) e.struck = true; return;
  }
  e.cd--; e.struck = false; hover(e, F, 70 + Math.sin(e.t * 0.04) * 30, 60, 0.07, 1.4);
  if (e.cd <= 0 && Math.abs(F.dx(e)) > 60 && Math.abs(F.dx(e)) < 130 && F.seen(e)) { e.state = 'rear'; play(e, F, 'rear'); F.sfx('candle'); }
};
const CHERUB = [-8, -22, 18, 20];

// keeps off, his beard swaying; tips his head back and nods hard: the crown flies at you spinning and comes back to
// his head. Bareheaded he is weaker: blows tell more on him till the crown is home
AI.crownhead = {
  think(e, F) {
    if (e.state === 'throw') {
      stop(e, 0.8); const q = loosed(e, F);
      if (q) { const [vx, vy] = aim(e, F, q[0], q[1], 3.4); const s = missile(e, F, 'crown', { x: q[0], y: q[1], vx, vy, r: 6, ghost: true, pierce: true, life: 360 }); s.owner = e; s.think = crownBack; e.crown = s; e.bare = true; F.sfx('swing'); }
      if (F.done(e)) { e.state = 'bare'; play(e, F, 'bare'); } return;
    }
    if (e.state === 'bare' || e.state === 'hurtB') {
      stop(e, 0.9); if (e.state === 'hurtB' && F.done(e)) { e.state = 'bare'; play(e, F, 'bare'); }
      if (!e.crown || e.crown.dead) { e.crown = null; e.bare = false; e.state = 'catch'; play(e, F, 'catch'); F.sfx('ok'); } return;
    }
    if (e.state === 'catch') return void done(e, F, 80, 130);
    e.cd--; hover(e, F, 120, 34, 0.04, 0.9);
    if (e.cd <= 0 && Math.abs(F.dx(e)) < 210 && F.seen(e)) { e.state = 'throw'; play(e, F, 'throw'); }
  },
  noReel: (e) => e.bare,
  hit(e, dmg, a, F) { if (!e.bare) return; e.hp -= Math.ceil(dmg * 0.5); if (e.hp - dmg > 0) { e.state = 'hurtB'; play(e, F, 'hurtB', true); } },
};
function crownBack(s, F) {
  const e = s.owner; if (!e || e.dead || e.dying) { s.dead = true; return; }
  if (s.t % 10 === 0) F.sfx('swing');
  if (s.t < 44) { s.vx *= 0.975; s.vy *= 0.975; return; }
  const hx = e.x + e.face * 2, hy = e.y - 30, d = Math.hypot(hx - s.x, hy - s.y) || 1, sp = Math.min(4, 0.8 + (s.t - 44) * 0.05); s.vx = ((hx - s.x) / d) * sp; s.vy = ((hy - s.y) / d) * sp;
  if (d < 8) s.dead = true;
}

// shuffles toward you on its socle; its eyes light, it rocks back (a dotted line runs down the lane it will take) and
// throws itself down, and rolls at you till it meets a wall. The first wall it meets it rebounds from: a crack of stone,
// a hop, a glint, the lane back marked, and it rolls back the way it came. Then it rights itself
AI.rollingbust = {
  think(e, F) {
    if (e.state === 'tip') { if (F.done(e)) { e.state = 'roll'; e.run = 0; e.dir = e.face; e.rb = 0; play(e, F, 'roll'); F.sfx('thud'); } return; }
    if (e.state === 'roll') {
      e.run++; e.face = e.dir; const r = F.step(e, e.dir * 3.4, false); if (!e.struck && F.strike(e, ROLL)) e.struck = true; if (e.run % 12 === 0) F.sfx('step');
      if (r === 1 && !e.rb && e.run > 10) {   // a wall: rebound
        e.state = 'rebound'; e.rb = 20; F.sfx('thud'); F.shake(3); puffAt(e, F, 'dust', e.x + e.dir * 10, e.y - 10);
        F.jump(e, 2.2, -e.dir * 0.6); F.telegraph(e, 'glint', 20, { hold: false, tip: [-6, -32, 6, 6] }); lane(e, F, -e.dir, 20); return;
      }
      if (r || e.run > 90) { e.state = 'rise'; play(e, F, 'rise'); F.releaseToken(e); if (r === 1) { F.sfx('thud'); F.shake(3); puffAt(e, F, 'dust', e.x + e.dir * 10, e.y - 10); } } return;
    }
    if (e.state === 'rebound') { e.at = 0; if (--e.rb <= 0 && e.ground) { e.dir = -e.dir; e.face = e.dir; e.state = 'roll'; e.run = 0; e.rb = 1; e.struck = false; F.sfx('dash'); } return; }
    if (e.state === 'rise') return void done(e, F, 60, 100);
    F.face(e); e.cd--; e.struck = false;
    if (e.cd <= 0 && Math.abs(F.dx(e)) < 200 && Math.abs(F.dy(e)) < 24 && F.seen(e)) {
      if (F.claimToken(e, 1, 200, 'melee')) { e.state = 'tip'; play(e, F, 'tip'); lane(e, F, e.face, 24); return; }
      e.cd = F.irnd(14, 26);
    }
    pace(e, F, 40, 90, { rest: 0.1 });
  },
  noReel: (e) => e.state === 'roll' || e.state === 'tip' || e.state === 'rebound',
};
const ROLL = [-12, -26, 24, 26];
// the lane a roll will take, dotted along the floor to the wall (or a long way on)
function lane(e, F, dir, ticks) { let x = e.x; for (let i = 0; i < 30 && !F.solid(x + dir * 12, e.y - 8) && F.floorAt(x + dir * 12, e.y - 12, e.y + 12) !== null; i++) x += dir * 10; F.rune(e.x + dir * 12, e.y - 2, ticks, { to: [x, e.y - 2] }); }

const fam = family('heads', 'The Severed Choir', K, AI, { deathSfx: 'thud' });
const die0 = fam.die;
// the heads that fly fall still where they die; the gorgon's stone and the cherub's plaster go with a crack
fam.die = (e, F) => { e.vx = e.vy = 0; const r = die0(e, F); if (e.kind === 'gorgon' || e.kind === 'putto' || e.kind === 'rollingbust' || e.kind === 'bellhead') { F.sfx('door'); F.shake(2); } if (e.kind === 'spithead') F.sfx('squelch'); return r; };
export default fam;
