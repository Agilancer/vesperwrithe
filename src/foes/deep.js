// The Drowned: what came up the aqueduct when the sluices failed. Every one of them walks (or swims the damp air over)
// dry stone. A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/deep.mjs -> atlas foe_deep.
import { family, play, go, since, once, active, from, blow, speedOf, missile, lob, at, warned, toward, away, pace, near, hover, brake, onHit, fromFront } from './_elements.js';
import { begin, runs, scored } from './_beats.js';

const WET = { weak: ['storm'], resist: ['fire'] };
// the walker's day: rest, then come on at the pace its walk was drawn for
const stroll = (e, F, stop) => { if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, undefined, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); } };
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };

// the Tide Priest's geyser, brought up by the Barnacle Knight's anchor at (gx, gy): three frames of swell, then it hurts
const GEYSER = Array.from({ length: 8 }, (_, i) => `tidepriest~geyser0_${i}`);
function spout(e, F, gx, gy) {
  const s = F.shoot(e, { x: gx, y: -150, ghost: true, pierce: true, life: 39, r: 12, frames: GEYSER, dur: 5, gx, gy, dmg: Math.ceil(F.st(e).atk * 0.6) });
  s.think = (q) => { const f = Math.floor(q.t / 5); q.x = q.gx; q.y = f >= 3 && f <= 6 ? q.gy - 26 : -150; };
  s.draw = (ctx, q, sx, sy, FF) => FF.drawFrame(ctx, q, GEYSER[Math.min(7, Math.floor(q.t / 5))], q.gx - (q.x - sx), q.gy - (q.y - sy), false, null);
  F.sfx('rise');
}
// the crust on the Barnacle Knight's plate: the first light blow from the front is lost in it (shell flies), and it is
// four seconds growing back. Open it with a throwaway blow, come from behind, or bring a heavy blow, a crushing one or a spell.
// a storm eel in a race (`race: 1` in the encounter book): it runs on before him, down the water and as fast as it brings him, then lies across his way
// and lets go as he is carried onto it. Over it at a leap, a blow as he comes, or his heels dug in, and it has spent itself on nothing
function ahead(e, F) {
  const p = F.p, v = p.x - (e.was ?? p.x); e.was = p.x; e.v = (e.v || 0) * 0.85 + v * 0.15; const w = Math.sign(e.v) || 1, lead = Math.abs(e.v) * 34 + 6, d = (e.x - p.x) * w;
  if (Math.abs(e.v) < 0.9 || d < -60 || d > 260 || Math.abs(p.y - e.y) > 150) { e.ran = 0; return false; }
  e.ran = (e.ran || 0) + 1; e.face = -w; e.dir = w; const tx = p.x + w * (e.cd > 0 || e.ran < 40 ? lead + 34 : lead), ty = p.y - 26 + Math.sin(e.t * 0.09) * 7;
  e.vx = F.clamp(e.v + (tx - e.x) * 0.06, -4.2, 4.2); e.vy = F.clamp((ty - e.y) * 0.1, -1.8, 1.8); F.move(e); if (e.state !== 'move') go(e, F, 'move');
  if (e.cd <= 0 && e.ran > 40 && d > 30 && d < lead + 8 && Math.abs(ty - e.y) < 26) { F.telegraph(e, 'heavy', 30, { hold: false }); e.vx = 0; e.ran = 0; go(e, F, 'charge'); } return true;
}
const crust = (e, a, F) => {
  if (!fromFront(e, F) || a.quiet || a.cls === 'heavy' || a.kind === 'crush' || a.el || e.t < (e.crustT || 0)) return false;
  e.crustT = e.t + 240; F.sfx('tick'); F.debris(e.x + e.face * 10, e.y - 42, 6, ['#3a4560', '#5d6c88', '#93a3b8', '#d8d4c0']); return true;
};

// ---- moves written as scores (_beats.js)
const LINE = [-12, -14, 24, 16];
// the eel: it hums, held where it is, a line drawn from it to where he stands; then it is that line; then it hangs in the air like a wet rope
const BOLT = [['hum', 'charge', 34, { f: 4, tell: 'heavy', face: 1, in: (e, F) => { const p = F.p, tx = p.x, ty = p.y - 24, d = Math.hypot(tx - e.x, ty - e.y) || 1; e.lx = (tx - e.x) / d; e.ly = (ty - e.y) / d; F.rune(e.x, e.y, 34, { to: [e.x + e.lx * 190, e.y + e.ly * 190] }); }, go: (e) => { e.vx = e.vy = 0; } }],
  ['bolt', 'attack', 40, { f: 1, firm: 1, hit: LINE, in: (e, F) => { F.sfx('cast'); F.trail(e, 30); }, go: (e, F, t) => { e.vx = e.lx * 5; e.vy = e.ly * 5; F.move(e); return t > 38 || F.solid(e.x + e.lx * 12, e.y + e.ly * 12); } }],
  ['spent', 'hurt', 44, { f: 1, go: (e, F) => { e.vx *= 0.8; e.vy = 0.2; F.move(e); } }]];
// the hermit shut in its bell, spun across the floor at him; it comes out of it dizzy
const SPUN = [['rock', 'idle', 32, { tell: 'heavy', face: 1, sfx: 'clank' }], runs('spun', 'hide', 60, 3.2, { f: 3, hit: [-14, -18, 28, 18], past: 50 }), ['dazed', 'emerge', 54, { f: 1 }]];
const ANCHORED = [['stuck', 'attack', 44, { f: 7 }]];   // the anchor holds, as anchors do
const SHOULDER = [['lower', 'idle', 32, { tell: 'glint', face: 1, sfx: 'clank' }], runs('shoulder', 'move', 30, 2.8, { hit: [2, -46, 26, 44], past: 34 }), ['spent', 'idle', 44]];
// the angler blind, its light struck out: it threshes, and goes where he was with its mouth open
const BLIND = [['thresh', 'hurt', 28, { f: 1, tell: 'heavy', face: 1, in: (e, F) => { F.sfx('glint'); F.spawnFx('spark', e.x + e.face * 16, e.y - 34); } }], runs('blind', 'move', 52, 3, { hit: [2, -30, 24, 30], past: 60 }), ['dazed', 'hurt', 56, { f: 2 }]];
// the lamprey flat to the wet floor, and along it on its belly; if it is not into him it has the floor in its mouth
const SLITHER = [['flat', 'attack', 26, { f: 0, tell: 'glint', face: 1 }], runs('slither', 'move', 34, 3.4, { hit: [0, -10, 20, 10], past: 20 }), ['stuck', 'attack', 34, { f: 5 }]];
// the crab side on, one claw before its eyes, the other out: under his swing and past; then it has to find its feet
const SIDLE = [['sidle', 'guard', 28, { f: 1, tell: 'heavy', face: 1, sfx: 'knock' }], runs('scour', 'move', 40, 3.2, { hit: [-14, -14, 30, 14], past: 40 }), ['spent', 'idle', 40]];
const OVER = [['stuck', 'hurt', 64, { f: 1 }]];   // on its back
const SPLAT = [['stuck', 'land', 40, { f: 1 }]];

export default family('deep', 'The Drowned', scored({
  gillwretch: {
    name: 'Gill-Wretch', areas: ['aqueduct'], hp: 16, atk: 7, def: 0, xp: 7, gold: [1, 4], w: 7, h: 34, spawn: 'edge', ...WET, weak: ['storm', 'slash'],
    shots: { glob: { n: 3, dur: 4 } },
    // hunches along at him; from across the room it spits brine in an arc, from close it springs
    think(e, F) {
      const dx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (e.state === 'spit') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * 2.4; missile(e, F, 'glob', { x, y, vx, vy: lob(F.p.x - x, F.p.y - 24 - y, vx, 0.12), g: 0.12, r: 4, parry: true }); F.sfx('jump'); } done(e, F, 70); return; }
      if (e.state === 'crouch') { if (F.done(e)) { F.face(e); F.jump(e, 4.6, e.face * Math.min(2.6, dx / 26)); go(e, F, 'air'); F.sfx('jump'); } return; }
      if (e.state === 'air') { if (e.ground) { go(e, F, 'land', 'pland'); F.sfx('land'); } return; }
      if (e.state === 'land') { done(e, F, 60); return; }
      if (e.cd <= 0 && F.seen(e) && Math.abs(dy) < 40) { F.face(e); if (dx < 70 && e.ground) return go(e, F, 'crouch'); if (dx < 170) return go(e, F, 'spit'); }
      stroll(e, F, 30);
    },
  },
  merrow: {
    name: 'Merrow Spearman', areas: ['aqueduct'], hp: 26, atk: 9, def: 1, xp: 11, gold: [2, 6], w: 7, h: 50, spawn: 'edge', ...WET,
    // keeps the trident's length between them and drives it in level; steps back when he crowds it
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); done(e, F, 50); return; }
      if (e.state === 'back') { if (!away(e, F, 0.8) || since(e) > 24) go(e, F, 'idle'); F.face(e); return; }
      if (e.cd <= 0 && near(e, F, 58, 26)) { F.face(e); return go(e, F, 'attack'); }
      if (dx < 26 && e.cd > 0 && F.rnd() < 0.05) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      stroll(e, F, 40);
    },
  },
  sluicecrab: {
    name: 'Sluice Crab', areas: ['aqueduct'], hp: 20, atk: 7, def: 2, xp: 9, gold: [1, 5], w: 12, h: 18, spawn: 'edge', weak: ['crush', 'heavy', 'storm'], resist: ['slash', 'stab', 'fire'], bloodless: true, bits: ['#441222', '#a83828', '#d4642e', '#f29e54'],
    // runs at him and snaps the club claw down; when he swings at its face the claws come up over its eyes
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); done(e, F, 40); return; }
      if (e.over) { e.over = 0; if (begin(e, F, OVER)) return; }
      if (e.state === 'guard') { F.face(e); if (since(e) > 46) go(e, F, 'idle'); return; }
      if (F.p.atk && dx < 70 && Math.sign(F.dx(e)) === e.face && F.p.face !== e.face && F.rnd() < 0.5) return go(e, F, 'guard');
      if (e.cd <= 0 && dx > 46 && near(e, F, 120, 20) && F.seen(e) && begin(e, F, SIDLE)) { e.cd = 24; return; }
      if (e.cd <= 0 && near(e, F, 36, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 22);
    },
    hit: (e, dmg, a, F) => { if ((a.cls === 'heavy' || a.cls === 'crush') && e.hp - dmg > 0) { e.over = 1; F.sfx('knock'); } return onHit(e, dmg, a, F, { guard: (q) => q.state === 'guard' && fromFront(q, F) && a.cls !== 'heavy' }); },   // a heavy blow has it over on its back
  },
  lashtoad: {
    name: 'Lashtongue Toad', areas: ['aqueduct', 'conservatory'], hp: 22, atk: 8, def: 0, xp: 10, gold: [1, 5], w: 11, h: 18, spawn: 'edge', weak: ['ice', 'slash'], resist: ['fire', 'earth'],
    // heavy hops at him; at a tongue's length it throws the tongue out
    think(e, F) {
      const dx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (e.state === 'attack') { blow(e, F); done(e, F, 70); return; }
      if (e.state === 'crouch') { if (F.done(e)) { F.jump(e, dy < -8 ? Math.min(5.6, Math.sqrt(0.5 * (14 - dy))) : 3.6, e.face * 1.7); /* higher when he is up on a ledge */ go(e, F, 'air'); F.sfx('jump'); } return; }
      if (e.state === 'air') { if (e.ground) { go(e, F, 'land', 'pland'); F.sfx('thud'); } return; }
      if (e.state === 'land') { done(e, F, 30); return; }
      F.face(e);
      if (e.cd <= 0 && dx > 24 && dx < 74 && Math.abs(dy) < 22) return go(e, F, 'attack');
      if (since(e) > 40 && dx > 30 && e.ground) return go(e, F, 'crouch');
      if (e.state !== 'idle') go(e, F, 'idle');
    },
  },
  bosun: {
    name: 'Drowned Bosun', areas: ['aqueduct'], hp: 20, atk: 8, def: 0, xp: 10, gold: [2, 7], w: 7, h: 48, spawn: 'edge', weak: ['storm', 'fire'], resist: ['ice'],
    shots: { harpoon: { n: 1, angles: true } },
    // keeps a room's width away and throws barbed harpoons in long arcs; they stick where they land
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * 3.4; if (e.flat) missile(e, F, 'harpoon', { x, y, vx: e.face * 4.6, vy: F.clamp((F.p.y - 12 - y) / Math.max(12, Math.abs(F.p.x - x) / 4.6), -1.5, 3), r: 4, stick: 50, parry: true }); else missile(e, F, 'harpoon', { x, y, vx, vy: Math.max(-4.5, lob(F.p.x - x, F.p.y - 30 - y, vx, 0.1)), g: 0.1, r: 4, stick: 50, parry: true }); F.sfx('swing'); } done(e, F, e.flat ? 90 : 44); return; }
      if (e.state === 'back') { if (!away(e, F, 0.6) || since(e) > 50) go(e, F, 'idle'); return; }
      if (dx < 60 && e.cd < 40) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 220 && F.seen(e)) { F.face(e); e.flat = !!e.arc; e.arc = !e.arc; if (e.flat) F.rune(e.x + e.face * 30, e.y - 44, 22, { to: [F.p.x, F.p.y - 12] }); return go(e, F, 'attack'); }   // one in a long arc, the next flat along a drawn line at his shins (jump); then he has to get another off his back
      stroll(e, F, 120);
    },
  },
  lamprey: {
    name: 'Lamprey Thing', areas: ['aqueduct'], hp: 14, atk: 6, def: 0, xp: 6, gold: [0, 3], w: 12, h: 10, spawn: 'edge', weak: ['fire', 'slash'], resist: ['storm'],
    // humps along the floor and rears up to strike with the sucking mouth
    think(e, F) {
      if (e.state === 'attack') { blow(e, F); if (active(e, F)) F.walk(e, 1.6); done(e, F, 50); return; }
      if (e.cd <= 0 && e.ground && Math.abs(F.dx(e)) > 50 && near(e, F, 110, 20) && F.seen(e) && begin(e, F, SLITHER)) { e.cd = 24; return; }
      if (e.cd <= 0 && near(e, F, 44, 26)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 16);
    },
  },
  bloat: {
    name: 'Bloat', areas: ['aqueduct'], hp: 10, atk: 6, def: 0, xp: 6, gold: [0, 3], w: 6, h: 14, fly: true, spawn: 'air', weak: ['thrust', 'stab', 'storm'], resist: ['crush'], touch: 0.4,
    shots: { spine: { n: 1, angles: true } },
    // paddles after him; close to, it swells and throws its spines out every way at once
    think(e, F) {
      if (e.state === 'inflate') { brake(e, 0.9); if (F.done(e)) go(e, F, 'burst'); return; }
      if (e.state === 'burst') { if (once(e, F) >= 0) { for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; missile(e, F, 'spine', { x: e.x, y: e.y - 11, vx: Math.cos(a) * 2.6, vy: Math.sin(a) * 2.6, r: 3, life: 70, parry: true }); } F.sfx('shot'); } if (F.done(e)) go(e, F, 'deflate'); return; }
      if (e.state === 'deflate') { brake(e, 0.95); done(e, F, 120); return; }
      F.face(e); hover(e, F, F.p.x - e.face * 20, F.p.y - 40, 0.04, 0.7);
      if (e.cd <= 0 && F.dist(e) < 70) return go(e, F, 'inflate');
      if (e.state !== 'idle') go(e, F, 'idle');
    },
    // struck while it swells it is let down: off it goes backward, whistling, and no spines
    hit(e, dmg, a, F) { if (e.state === 'inflate' && !a.quiet && e.hp - dmg > 0) { e.vx = (Math.sign(e.x - F.p.x) || 1) * 3.4; e.vy = -1.4; go(e, F, 'deflate'); F.sfx('groan'); return true; } return onHit(e, dmg, a, F); },
    hurtThink: (e) => brake(e, 0.9),
  },
  bellhermit: {
    name: 'Bell Hermit', areas: ['aqueduct'], hp: 18, atk: 7, def: 1, xp: 10, gold: [2, 8], w: 12, h: 17, spawn: 'place', weak: ['storm'], resist: ['fire', 'slash'], bloodless: true, bits: ['#48291c', '#8f662a', '#dcbf6c', '#a83828'],
    shots: { toll: { n: 4, dur: 4 } },
    // shut in its bell (blows ring off the bronze) until he comes near; then out, a drumming on the lip, and the toll
    // rolls along the floor at him
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'emerge') { if (F.done(e)) go(e, F, 'attack'); return; }
      if (e.state === 'attack') { if (once(e, F) >= 0) { missile(e, F, 'toll', { x: e.x + e.face * 14, y: e.y - 9, vx: e.face * 2, vy: 0, r: 7, life: 120, ghost: false }); F.sfx('candle'); F.shake(2); } if (F.done(e)) { go(e, F, 'move'); e.cd = 70; } return; }
      if (e.state === 'move') { toward(e, F, undefined, 30); if (since(e) > 60) go(e, F, 'hide'); return; }
      if (e.state === 'hide') { done(e, F, 34); return; }
      if (e.cd <= 0 && dx < 140 && Math.abs(F.dy(e)) < 24 && (e.n = (e.n || 0) + 1) % 2 === 0 && begin(e, F, SPUN)) { e.cd = 40; return; }
      if (e.cd <= 0 && dx < 150 && Math.abs(F.dy(e)) < 50) { F.face(e); return go(e, F, 'emerge'); }
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { guard: (q) => q.state === 'idle' || q.state === 'hide', hurt: () => 'hurt' }),
  },
  stormeel: {
    name: 'Storm Eel', areas: ['aqueduct'], hp: 9, atk: 7, def: 0, xp: 6, gold: [0, 3], w: 10, h: 12, fly: true, spawn: 'wave', first: 'move', rest: 'move', weak: ['earth', 'fire'], resist: ['storm', 'ice'], touch: 0.5,
    // swims the damp air across the room in long waves and now and then lets a charge go all round itself
    init(e, F) { e.y0 = e.y; e.dir = F.p.x > e.x ? 1 : -1; e.face = e.dir; },
    think(e, F) {
      if (e.state === 'charge') { brake(e, 0.8); F.move(e); if (F.done(e)) go(e, F, 'attack'); return; }
      if (e.state === 'attack') { if (active(e, F)) { if (Math.abs(F.dx(e)) < 30 && Math.abs(F.p.y - 22 - e.y) < 28) F.hurt(F.st(e).atk, e.x); } if (once(e, F) === 0) F.sfx('cast'); if (F.done(e)) { go(e, F, 'move'); e.cd = 70; } return; }
      if (e.race && ahead(e, F)) return;
      e.face = e.dir; e.vx = e.dir * 1.1; const ty = e.y0 + Math.sin(e.t * 0.045) * 22; e.vy = (ty - e.y) * 0.08; F.move(e);
      if (F.wallAt(e.x + e.dir * 14, e.y, 6, 10)) e.dir = -e.dir;
      if (e.cd <= 0 && F.dist(e) < 54) { F.telegraph(e, 'glint', 28, { hold: false }); go(e, F, 'charge'); return; }
      if (e.cd <= 0 && F.dist(e) < 200 && F.seen(e) && begin(e, F, BOLT)) { e.y0 = F.clamp(e.y, F.p.y - 90, F.p.y - 20); e.cd = 80; return; }
      if (e.state !== 'move') go(e, F, 'move');
    },
  },
  angler: {
    name: 'Lure Angler', areas: ['aqueduct'], hp: 24, atk: 10, def: 0, xp: 12, gold: [2, 8], w: 11, h: 26, spawn: 'edge', ...WET,
    // stands swinging its lantern, edges closer, and throws itself jaw-first at him
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); if (active(e, F)) F.walk(e, 2.2, false); done(e, F, 60); return; }
      if (e.lit > 0) { e.lit = 0; if (begin(e, F, BLIND)) return; }
      if (e.cd <= 0 && near(e, F, 42, 28)) { F.face(e); return go(e, F, 'attack'); }
      if (dx > 110 && e.state === 'idle' && since(e) < 60) return;
      stroll(e, F, 30);
    },
    // the first blow on it from before puts its lantern out
    hit: (e, dmg, a, F) => { if (!e.dark && !a.quiet && fromFront(e, F) && e.hp - dmg > 0) { e.dark = 1; e.lit = 1; } return onHit(e, dmg, a, F); },
  },
  cistocto: {
    name: 'Cistern Octopus', areas: ['aqueduct'], hp: 20, atk: 7, def: 0, xp: 10, gold: [1, 6], w: 9, h: 30, spawn: 'ceiling', first: 'hang', weak: ['slash', 'storm'], resist: ['crush', 'fire'],
    shots: { ink: { n: 3, dur: 4 } },
    // clings to the vault: ink squirted down at him, a hanging arm whipped across. Struck hard it lets go and walks the
    // floor on its arms
    init(e, F) { if (e.spawned !== 'ceiling') { e.hang = false; e.floor = true; play(e, F, 'idle'); } },
    think(e, F) {
      const dx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.floor) {
        if (e.state === 'spit') { if (once(e, F) >= 0) { const [x, y] = from(e, F), p = F.p, g = 0.05; for (let i = 0; i < 2; i++) { const tx = p.x + (i ? (e.spits & 1 ? 44 : -44) : 0), T = 46 + i * 12, f = F.floorAt(tx, p.y - 30, p.y + 60) ?? p.y; F.rune(tx, f, T, { w: 16 }); missile(e, F, 'ink', { x, y, vx: (tx - x) / T, vy: (f - 4 - y) / T - 0.5 * g * T, g, r: 5, parry: true, life: T + 30, dmg: Math.ceil(F.st(e).atk * 0.8) }); } e.spits = (e.spits || 0) + 1; F.sfx('squelch'); } done(e, F, 60, 'hang'); return; }
        if (e.state === 'sag') { if (since(e) & 2) e.x += since(e) & 4 ? 1 : -1; if (since(e) > 28) { e.hang = false; e.vy = 0; e.hd = 0; go(e, F, 'fall', 'drop'); F.sfx('jump'); } return; }
        if (e.state === 'lash') { blow(e, F); done(e, F, 50, 'hang'); return; }
        if (e.state === 'fall') { if (!e.hd && !e.ground && F.strike(e, [-14, -26, 28, 30])) e.hd = 1; if (e.ground) { e.floor = true; go(e, F, 'idle'); e.cd = 10; F.sfx('squelch'); F.shake(2); begin(e, F, SPLAT); } return; }
        F.face(e); if (e.hp < e.hpMax * 0.55) { e.hang = false; go(e, F, 'fall', 'drop'); return; }
        if (e.cd <= 0 && dx < 40 && dy > 0 && dy < 60) return go(e, F, 'lash');
        // three times it spits, from as far as it can see him; then, or if he comes in under it, it lets go of the vault and drops on him (the
        // place marked), lies there of a heap, and is after him over the floor on its arms
        const s = Math.sign(F.dx(e)); if (dy > 60 && dx > 8 && dx < 260 && e.spits > 1 && F.solid(e.x + s * 14, e.y - F.st(e).h - 6)) e.x += s * 0.7;
        if (dy > 60 && dx < 26 && dy < 400) { const f = F.floorAt(e.x, e.y + 8, e.y + 420); if (f !== null) { F.rune(e.x, f, 44, { w: 28 }); F.telegraph(e, 'heavy', 28, { hold: false }); return go(e, F, 'sag', 'hang'); } }
        if (e.cd <= 0 && dx < 230 && dy > 10 && F.seen(e, 10)) return go(e, F, 'spit');
        if (e.state !== 'hang') go(e, F, 'hang'); return;
      }
      if (e.state === 'land') { done(e, F, 30); return; }
      if (e.state === 'attack') { blow(e, F); done(e, F, 50); return; }
      if (e.cd <= 0 && near(e, F, 34, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 20);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { hurt: (q) => (q.floor ? 'hurt' : 'hurtH') }),
  },
  tidepriest: {
    name: 'Tide Priest', areas: ['aqueduct'], hp: 22, atk: 9, def: 0, xp: 13, gold: [3, 9], w: 8, h: 48, spawn: 'edge', weak: ['storm', 'holy'], resist: ['ice', 'fire'],
    shots: { geyser: { n: 8, dur: 5 } },
    // wades in slowly, keeps his distance, and drives his staff into the stone: the water comes up where Straker stands
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) {
          e.tide = (e.tide || 0) + 1; e.surge = 0; F.sfx('rise');
          if (e.tide % 2) { const gx = F.p.x, gy = F.floorAt(gx, F.p.y - 8, F.p.y + 40) ?? F.p.y; warned(e, F, 'geyser', gx, gy, { live: [3, 6], up: 26, r: 12 }); } else { e.surge = 1; for (let i = 0; i < 4; i++) { const x = e.x + e.face * (44 + i * 42), f = F.floorAt(x, e.y - 24, e.y + 24); if (f !== null) F.rune(x, f, 12 + i * 14 + 15, { w: 18 }); } }
        }
        // every other time the tide comes in: four spouts, one after another, from his feet out to the man's. Jump each as it is under you, or come in behind the first
        if (e.surge > 0) { const n = e.surge++ - 12; if (n >= 0 && n % 14 === 0 && n < 56) { const x = e.x + e.face * (44 + (n / 14) * 42), f = F.floorAt(x, e.y - 24, e.y + 24); if (f !== null) spout(e, F, x, f); } if (n < 56) { if (F.done(e)) e.at--; return; } e.surge = 0; }
        done(e, F, 90); return;
      }
      if (e.state === 'back') { if (!away(e, F, 0.5) || since(e) > 50) go(e, F, 'idle'); return; }
      if (dx < 50 && e.cd < 60) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 200 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 110);
    },
  },
  barnacleknight: {
    name: 'Barnacle Knight', areas: ['aqueduct'], pay: 0.8, hp: 34, atk: 13, def: 3, xp: 22, gold: [5, 14], w: 13, h: 72, spawn: 'edge', armour: true, weak: ['storm', 'crush'], resist: ['slash', 'stab', 'fire', 'ice'], rare: 0.4,
    // slow, unstoppable, the anchor carried hanging from his fists; he heaves it over his head and brings it down
    think(e, F) {
      if (e.state === 'attack') {
        blow(e, F);
        if (once(e, F) === 0) { F.shake(7); F.sfx('squelch'); F.debris(e.x + e.face * 72, e.y - 2, 10, ['#232a40', '#3a4560', '#5d6c88', '#93a3b8']); F.spawnFx('dust', e.x + e.face * 72, e.y, { front: false }); if (e.spot) { spout(e, F, e.spot[0], e.spot[1]); e.spot = null; } }
        if (F.done(e)) { go(e, F, 'idle'); e.cd = 34; begin(e, F, ANCHORED); } return;
      }
      if (e.cd <= 0 && Math.abs(F.dx(e)) > 84 && Math.abs(F.dx(e)) < 170 && Math.abs(F.dy(e)) < 24 && F.seen(e) && begin(e, F, SHOULDER)) { e.cd = 30; return; }
      if (e.cd <= 0 && near(e, F, 78, 44)) {   // (painted a quarter bigger than his old self, tools/art/foes/_barnacleknight.mjs: his reaches with him)
        F.face(e);
        // the cistern answers the anchor: every other heave (every one under half his life) the water comes up through
        // the floor a stride beyond its reach, just where a man stands who has backed out of it. A rune marks the place
        // from the moment the anchor goes up: step back further, or in past him.
        e.spot = null;
        if ((e.heaves = (e.heaves || 0) + 1) % 2 === 0 || e.hp < e.hpMax * 0.5) { const x = e.x + e.face * 118, f = F.floorAt(x, e.y - 20, e.y + 30); if (f !== null && !F.wallAt(x, f, 6, 40)) { e.spot = [x, f]; F.rune(x, f, 68, { w: 22 }); } }
        return go(e, F, 'attack');
      }
      stroll(e, F, 45);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { armoured: true, guard: (q) => crust(q, a, F) }),
  },
}, onHit));
