// The Cold Stars: what the observatory brought down out of the winter sky when its dome was opened.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/frost.mjs -> atlas foe_frost.
import { family, play, go, since, once, active, from, blow, missile, lob, at, show, toward, away, near, hover, brake, onHit, fromFront } from './_elements.js';
import { begin, runs, scored } from './_beats.js';

const COLD = { weak: ['fire'], immune: ['ice'] };
const stroll = (e, F, stop, sp) => { if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, sp, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); } };
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
const level = (e, F, dy = 30) => Math.abs(F.dy(e)) < dy;
// the serpent's body: the names of its three sizes of piece, and how far back along its path each piece lies
const SEG = ['auroraserpent~seg0_0', 'auroraserpent~seg0_1', 'auroraserpent~seg0_2'], TRAIL = 40;
// the Glacier Knight's shield covers the lance's draw-back: as it levels the lance to thrust, one light blow from the
// front glances off the shield (not again for two and a half seconds). Wait for the thrust to go by, or be behind it.
const cover = (e, a, F) => {
  if (e.state !== 'attack' || F.frame(e) > 1 || !fromFront(e, F) || a.quiet || a.cls === 'heavy' || a.kind === 'crush' || a.el || e.t < (e.covT || 0)) return false;
  e.covT = e.t + 150; F.sfx('tick'); F.spawnFx('spark', e.x + e.face * 18, e.y - 38); return true;
};

// ---- moves written as scores (_beats.js)
const POINT = [38, -46, 52, 11];   // skating, only the lance hurts, level at a man's breast: under it, or over it and its horseman both
const RUNIN = [['dazed', 'hurt', 66, { f: 1 }]], DRAWN = [['spent', 'idle', 44]];   // the lance shivered on a wall; or gone by, and his shield is on the wrong side of him
// the crystal spider, down off its thread: up on its points, and then along the floor at him like a dropped plate
const SKITTER = [['points', 'attack', 28, { f: 1, tell: 'heavy', face: 1 }], runs('skitter', 'move', 46, 3.2, { hit: [-6, -16, 30, 16], past: 44 }), ['spent', 'idle', 36]];
const DROPPED = [['stuck', 'hurt', 40, { f: 1 }]];
// the serpent: its head goes back, held; then it is an S drawn across the room from his crown to his ankles. Read where in it he will be
const ESS = [['rear', 'attack', 32, { f: 0, tell: 'heavy', face: 1, go: (e, F) => { e.vx = -e.face * 0.5; e.vy = F.clamp((F.p.y - 26 - e.y) * 0.08, -2, 2); F.move(e); e.sy = F.p.y - 22; } }],
  ['ess', 'attack', 86, { f: 2, firm: 1, hit: [0, -20, 24, 18], in: (e, F) => F.sfx('dash'), go: (e, F, t) => { e.vx = e.face * 3; e.vy = F.clamp((e.sy + Math.sin(t * 0.13) * 30 - e.y) * 0.3, -4, 4); F.move(e); return (F.p.x - e.x) * e.face < -90; } }],
  ['spent', 'move', 46, { go: (e, F) => { e.vx *= 0.9; e.vy *= 0.8; F.move(e); } }]];
// the golem's arm, rolled along the floor in two halves: over the one, and over the other
const rollSnow = (e, F, k) => { const x = e.x + e.face * 26, f = F.floorAt(x, e.y - 20, e.y + 20) ?? e.y; missile(e, F, 'snowball', { x, y: f - 8, vx: e.face * (k ? 3.1 : 2.4), vy: 0, r: 7, life: 90, think: rollOn, onEnd: (q, FF) => FF.debris(q.x, q.y, 6, ['#6a84a2', '#9cb6cc', '#d0e2ea', '#f6fcfc']) }); F.sfx('thud'); };
const rollOn = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 20); if (f === null || F.wallAt(s.x + Math.sign(s.vx) * 8, f, 4, 14)) s.dead = true; else s.y = f - 8; };
const ROLL = [['stoop', 'slam', 34, { f: 1, tell: 'heavy', face: 1 }], ['roll', 'slam', 30, { f: 3, firm: 1, in: (e, F) => rollSnow(e, F, 0), go: (e, F, t) => { if (t === 24) rollSnow(e, F, 1); } }], ['spent', 'hurt', 50, { f: 1 }]];

// the moth, when its dust is on the air: up over him, wings shut, the place marked; and through it, and it flutters there
const STOOP = [['fold', 'attack', 30, { f: 1, tell: 'heavy', face: 1, in: (e, F) => { const p = F.p; e.tx = p.x; e.ty = p.y - 16; F.rune(p.x, F.floorAt(p.x, p.y - 20, p.y + 60) ?? p.y, 36, { w: 22 }); }, go: (e, F) => { e.vx *= 0.8; e.vy = -0.7; F.move(e); } }],
  ['stoop', 'move', 44, { f: 1, firm: 1, hit: [-10, -24, 22, 24], in: (e, F) => { const d = Math.hypot(e.tx - e.x, e.ty - e.y) || 1; e.vx = ((e.tx - e.x) / d) * 4.4; e.vy = ((e.ty - e.y) / d) * 4.4; F.sfx('dash'); }, go: (e, F, t) => { F.move(e); if (e.y > e.ty - 4) e.vy = 0; return t > 40 || F.solid(e.x, e.y + 4) || F.solid(e.x + Math.sign(e.vx) * 12, e.y - 12) || Math.abs(e.x - e.tx) > 60 && e.y > e.ty - 10; } }],
  ['spent', 'hurt', 46, { f: 1, go: (e, F) => { e.vx *= 0.85; e.vy = Math.sin(e.sct * 0.3) * 0.4; F.move(e); } }]];
// a comet, come within a stone's throw: it stands in the air and burns white, its road drawn before it; then it is down that road
const BRIGHT = [['bright', 'move', 32, { tell: 'heavy', in: (e, F) => { const p = F.p, dx = p.x - e.x, dy = p.y - 22 - e.y, d = Math.hypot(dx, dy) || 1; e.lx = dx / d; e.ly = dy / d; F.rune(e.x, e.y - 8, 32, { to: [e.x + e.lx * 200, e.y - 8 + e.ly * 200] }); F.sfx('glint'); } }],
  ['fallstar', 'move', 60, { firm: 1, hit: [-8, -16, 18, 16], in: (e, F) => { F.sfx('dash'); F.trail(e, 60); }, go: (e, F, t) => { e.x += e.lx * 5.2; e.y += e.ly * 5.2; if (F.solid(e.x, e.y - 4)) { F.shake(2); F.sfx('stab'); F.debris(e.x, e.y - 8, 7, F.st(e).bits); F.gone(e); return true; } } }], ['spent', 'move', 20, { go: (e) => { e.y0 = e.y - Math.sin(e.t * 0.05) * 22; } }]];

const kinds = scored({
  icewraith: {
    name: 'Ice Wraith', areas: ['observatory', 'spire'], hp: 22, atk: 9, def: 0, xp: 14, gold: [1, 6], w: 8, h: 40, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, bloodless: true,
    bits: ['#182856', '#446ea2', '#b6d8ea', '#f6fcfc'], weak: ['fire', 'holy'], immune: ['ice'], resist: ['dark', 'stab'],
    shots: { shard: { n: 2, angles: true, dur: 3 } },
    // drifts through the walls at a stone's throw from him; lifts its hands while the ice gathers, and flings three shards
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.85); if (once(e, F) >= 0) { const [x, y] = from(e, F); for (const d of [-0.22, 0, 0.22]) { const [vx, vy] = at(e, F, x, y, 2.8), c = Math.cos(d), s = Math.sin(d); missile(e, F, 'shard', { x, y, vx: vx * c - vy * s, vy: vx * s + vy * c, r: 4, ghost: true, parry: true, life: 150 }); } F.sfx('cast'); } done(e, F, Math.round(F.rnd(110, 150)), 'move'); return; }
      F.face(e); hover(e, F, F.p.x - e.face * 96, F.p.y - 46, 0.05, 1.1);
      if (e.cd <= 0 && F.seen(e)) go(e, F, 'attack');
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  starwisp: {
    name: 'Star Wisp', areas: ['observatory'], hp: 6, atk: 6, def: 0, xp: 5, gold: [0, 2], w: 6, h: 14, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.6, bloodless: true,
    bits: ['#5c50a2', '#9a92d6', '#d8d4f4', '#fff8de'], weak: ['dark', 'fire'], immune: ['ice', 'holy'],
    // circles him, a spark turning; it draws itself small and bright, then darts straight through where he stood
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.8); F.face(e); if (F.done(e)) { const [vx, vy] = at(e, F, e.x, e.y - 8, 4.2); e.vx = vx; e.vy = vy; go(e, F, 'dart'); F.sfx('dash'); } return; }
      if (e.state === 'dart') { blow(e, F); F.move(e); if (since(e) > (e.leg === 2 ? 50 : 30) || e.y > F.p.y + 24) { e.leg = ((e.leg || 0) + 1) % 3; if (e.leg) go(e, F, 'attack'); else { go(e, F, 'move'); e.dim = 46; e.cd = Math.round(F.rnd(90, 140)); } } return; }   // the points of a star: two short lines and a long one
      if (e.dim > 0) { e.dim--; brake(e, 0.9); return; }   // burnt low, it hangs where the last line left it
      e.oa = (e.oa ?? F.rnd(0, 6.28)) + 0.025; hover(e, F, F.p.x + Math.cos(e.oa) * 70, F.p.y - 34 + Math.sin(e.oa) * 34, 0.12, 2);
      if (e.cd <= 0 && F.seen(e)) go(e, F, 'attack');
    },
  },
  comet: {
    name: 'Comet Head', areas: ['observatory'], hp: 4, atk: 7, def: 0, xp: 3, gold: [0, 1], w: 8, h: 16, fly: true, ghost: true, spawn: 'wave', first: 'move', rest: 'move', touch: 0.7, bloodless: true,
    bits: ['#425878', '#9cb6cc', '#f6fcfc', '#d8d4f4'], weak: ['fire', 'holy'], immune: ['ice'],
    // comes across the room at his height in long waves, one after another, mane streaming; it never turns
    init(e, F) { e.face = F.p.x > e.x ? 1 : -1; e.y0 = e.y; },
    think(e, F) {
      if (!e.sent && Math.abs(F.dx(e)) < 150 && Math.sign(F.dx(e)) === e.face && F.seen(e, -8)) { e.sent = 1; if (F.rnd() < 0.6 && begin(e, F, BRIGHT)) { e.face = Math.sign(e.lx) || e.face; return; } e.y0 = e.y - Math.sin(e.t * 0.05) * 22; }
      e.x += e.face * 1.5; e.y = e.y0 + Math.sin(e.t * 0.05) * 22; if (e.x < -40 || e.x > F.G.rw + 40) F.gone(e);
    },
  },
  snowgolem: {
    name: 'Snow Golem', areas: ['observatory', 'ramparts'], pay: 0.8, hp: 24, atk: 14, def: 2, xp: 30, gold: [2, 10], w: 13, h: 52, spawn: 'edge', touch: 0.5, rare: 0.4, bloodless: true, reel: 4,
    bits: ['#6a84a2', '#9cb6cc', '#d0e2ea', '#7c5cc0'], weak: ['fire', 'crush', 'heavy'], immune: ['ice'], resist: ['slash', 'stab'],
    shots: { snowball: { n: 2, dur: 5 } },
    // lumbers; tears a lump of old snow off its shoulder and hurls it; close to, it brings both fists down
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * Math.min(3, Math.max(1.4, dx / 45)); missile(e, F, 'snowball', { x, y, vx, vy: Math.max(-5, lob(F.p.x - x, F.p.y - 24 - y, vx, 0.14)), g: 0.14, r: 6, parry: true, life: 150, onEnd: (q, FF) => FF.debris(q.x, q.y, 6, ['#6a84a2', '#9cb6cc', '#d0e2ea', '#f6fcfc']) }); F.sfx('swingHeavy'); } done(e, F, 70); return; }
      if (e.state === 'slam') { blow(e, F); if (once(e, F) === 0) { F.sfx('slam'); F.shake(6); F.spawnFx('dust', e.x + e.face * 24, e.y, { front: true }); } done(e, F, 90); return; }
      if (e.cd <= 0 && near(e, F, 46, 40)) { F.face(e); return go(e, F, 'slam'); }
      if (e.cd <= 0 && dx > 60 && dx < 190 && level(e, F, 24) && F.seen(e) && (e.n = (e.n || 0) + 1) % 2 === 0 && begin(e, F, ROLL)) { e.cd = 40; return; }
      if (e.cd <= 0 && dx > 70 && dx < 230 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 40);
    },
  },
  frostarcher: {
    name: 'Rime Archer', areas: ['observatory', 'ramparts'], hp: 18, atk: 9, def: 1, xp: 12, gold: [1, 6], w: 7, h: 46, spawn: 'edge', weak: ['fire'], resist: ['ice'],
    shots: { arrow: { n: 1, angles: true } },
    // keeps a bowshot away; nocks, draws to the cheek, holds, looses straight at him
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 4.4); if ((e.nth = (e.nth || 0) + 1) % 3 === 0) { const p = F.p, tx = p.x + F.clamp((p.vx || 0) * 20, -50, 50), T = 62, g = 0.16, f = F.floorAt(tx, p.y - 30, p.y + 60) ?? p.y; for (let i = 0; i < 2; i++) { const gx = tx + (i ? e.face * 34 : 0); F.rune(gx, f, T + i * 8, { w: 14 }); missile(e, F, 'arrow', { x, y, vx: (gx - x) / (T + i * 8), vy: (f - y) / (T + i * 8) - 0.5 * g * (T + i * 8), g, r: 3, stick: 50, parry: true, ghost: true, life: T + i * 8 }); } } else missile(e, F, 'arrow', { x, y, vx, vy: vy - 0.3, g: 0.02, r: 3, stick: 50, parry: true }); F.sfx('shot'); } done(e, F, 100); return; }
      if (e.state === 'back') { if (!away(e, F, 1.1) || since(e) > 40) go(e, F, 'idle'); return; }
      if (dx < 80 && e.cd < 60) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 260 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 150);
    },
  },
  crystalspider: {
    name: 'Crystal Spider', areas: ['observatory'], hp: 20, atk: 9, def: 1, xp: 14, gold: [1, 6], w: 12, h: 16, spawn: 'ceiling', touch: 0.5, bloodless: true,
    bits: ['#301e66', '#523896', '#ae92e0', '#e6d8fa'], weak: ['fire', 'crush', 'heavy'], resist: ['ice', 'slash'],
    shots: { thread: { n: 1 } },
    // hangs from the vault on a thread, still; when he walks beneath it lets itself down on him, lets go, and bites
    init(e, F) { if (!e.hang) return; let a = null; for (let y = e.y - 18; y > e.y - 420 && y > 0; y -= 4) if (F.solid(e.x - e.face * 8, y)) { a = y + 4; break; } e.ay = a ?? e.y - 60; e.state = 'hang'; play(e, F, 'hang'); },
    think(e, F) {
      if (e.state === 'hang') { e.vx = e.vy = 0; const dx = Math.abs(F.dx(e)), below = F.p.y > e.y; if (!e.going && dx < 48 && below && F.seen(e, 10)) { e.going = 1; const f = F.floorAt(e.x, e.y + 4, e.y + 420); F.rune(e.x, f ?? F.p.y, 40, { w: 24 }); F.telegraph(e, 'glint', 22, { hold: false }); F.sfx('tick'); }
        if (e.going && ++e.going > 24) { e.y += 4; if (!e.hd && F.strike(e, [-12, -16, 24, 22])) e.hd = 1; if (e.y >= F.p.y - 12 || F.solid(e.x, e.y + 2)) { e.hang = false; go(e, F, 'drop'); F.sfx('jump'); } } return; }
      if (e.state === 'drop') { if (e.ground) { go(e, F, 'idle'); e.cd = 8; F.sfx('land'); if (e.cut) { e.cut = 0; F.shake(2); begin(e, F, DROPPED); } } return; }
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('stab'); done(e, F, 60); return; }
      if (e.cd <= 0 && e.ground && Math.abs(F.dx(e)) > 44 && Math.abs(F.dx(e)) < 150 && level(e, F, 24) && F.seen(e) && begin(e, F, SKITTER)) { e.cd = 24; return; }
      if (e.cd <= 0 && near(e, F, 34, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 22);
    },
    // struck on its thread, the thread parts: it comes down all at once, and on its back
    hit: (e, dmg, a, F) => { if (e.hang && e.hp - dmg > 0) { e.hang = false; e.cut = 1; e.vy = 1; go(e, F, 'drop'); F.sfx('stab'); return; } return onHit(e, dmg, a, F); },
    // the thread, a short baked length laid end to end from the vault down to its back
    draw(ctx, e, sx, sy, F) {
      if (e.hang && e.ay !== undefined) { const tx = sx - e.face * 8, top = sy - (e.y - e.ay), bot = sy - 16; for (let y = top; y < bot; y += 32) F.drawFrame(ctx, e, 'crystalspider~thread0_0', tx, y, false, null); }
      F.drawAnim(ctx, e, sx, sy);
    },
  },
  rimewolf: {
    name: 'Rime Wolf', areas: ['observatory', 'ramparts'], hp: 30, atk: 11, def: 1, xp: 16, gold: [1, 6], w: 12, h: 26, spawn: 'edge', touch: 0.5, weak: ['fire'], immune: ['ice'],
    shots: { frost: { n: 4, dur: 5 } },
    // runs him down; at a little distance it throws its head back for breath and blows frost along the floor; close to, it bites
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); if (active(e, F)) F.walk(e, 1.6); if (once(e, F) === 0) F.sfx('stab'); done(e, F, 60); return; }
      if (e.state === 'breath') { if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'frost', { x, y, vx: e.face * 2.4, vy: 0.15, r: 7, life: 26, ghost: false, dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('cast'); } done(e, F, 110); return; }
      if (e.cd <= 0 && near(e, F, 40, 26)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 56 && dx < 120 && level(e, F, 24) && F.seen(e)) { F.face(e); F.sfx('groan'); return go(e, F, 'breath'); }
      stroll(e, F, 30, e.cd > 30 && dx < 90 ? 0.6 : 2.2);
    },
  },
  astronomer: {
    name: 'Mad Astronomer', areas: ['observatory', 'spire'], hp: 26, atk: 12, def: 0, xp: 22, gold: [4, 14], w: 7, h: 46, spawn: 'edge', rare: 0.5, weak: ['fire', 'slash'], resist: ['ice', 'dark'],
    shots: { meteor: { n: 2, angles: true, dur: 3 }, sigil: { n: 7, dur: 5 } },
    // keeps away from him, muttering; lifts the orrery, a sign of the stars burns on the floor where Straker stands and
    // on the floor beside him, and a stone falls out of the sky onto each
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        if (once(e, F) >= 0) {
          const side = F.rnd() < 0.5 ? -1 : 1, top = F.G.cam.y - 24;
          for (let i = 0; i < 3; i++) {   // three stones, walking off to one side a step at a time: the signs show which, so go the other way
            const gx = F.p.x + side * i * 50, gy = F.floorAt(gx, F.p.y - 30, F.p.y + 60); if (gy === null) continue;
            show(e, F, 'sigil', gx, gy, { life: 35 + i * 13 });
            const sx = gx - e.face * (gy - top) * 0.4, T = 32 + i * 13; missile(e, F, 'meteor', { x: sx, y: top, vx: (gx - sx) / T, vy: (gy - 6 - top) / T, ghost: true, r: 7, life: T, dmg: F.st(e).atk,
              onEnd: (q, FF) => { FF.shake(3); FF.spawnFx('burst_big', q.x, q.y); FF.debris(q.x, q.y, 6, ['#141640', '#444e6a', '#9a92d6', '#fff8de']); } });
            F.sfx('cast');
          }
        }
        done(e, F, 170); return;
      }
      if (e.state === 'back') { if (!away(e, F, 0.6) || since(e) > 60) go(e, F, 'idle'); return; }
      if (dx < 70 && e.cd < 90) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 240 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 130);
    },
  },
  glacialknight: {
    name: 'Glacier Knight', areas: ['observatory', 'spire'], pay: 0.8, hp: 22, atk: 15, def: 4, xp: 32, gold: [5, 14], w: 13, h: 73, spawn: 'edge', armour: true, touch: 0.5, rare: 0.4, bloodless: true,
    bits: ['#182856', '#446ea2', '#9cb6cc', '#7c5cc0'], weak: ['fire', 'crush', 'heavy'], immune: ['ice'], resist: ['slash', 'stab'],
    // its lance is long: near, it levels it and thrusts. Further off it sets its feet behind the shield, then skates at him
    // across the floor, lance down, until it is past him or meets a wall. Blows on the shield while it braces glance off
    think(e, F) {
      const dx = Math.abs(F.dx(e)); e.harmless = e.state === 'charge';   // (the lance hurts then, never the horseman)
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('stab'); done(e, F, 80); return; }
      if (e.state === 'stamp') { F.face(e); const n = since(e), last = e.again ? 22 : 34; if (F.done(e)) e.at = 1; if (n % 11 === 5) { F.sfx('knock'); F.shake(1); F.spawnFx('dust', e.x + e.face * 14, e.y); } if (n >= last) { e.pricked = false; go(e, F, 'charge'); e.cx = F.p.x; F.sfx('dash'); } return; }
      if (e.state === 'charge') {
        if (!e.pricked && F.strike(e, POINT)) e.pricked = true; const past = (F.p.x - e.x) * e.face < -50 && (e.cx - e.x) * e.face < 0;
        // the return pass: every second run that goes by him does not end there. It brakes in a spray of rime, comes
        // about behind the shield (a glint at the lance), and skates back, a shorter run. Jump it again, then strike.
        if (past && !e.again && (e.runs = (e.runs || 0) + 1) % 2 === 0) { e.again = true; F.face(e); go(e, F, 'stamp', 'brace'); F.telegraph(e, 'glint', 20, { tip: [28, -50, 53, 18] }); F.spawnFx('dust', e.x, e.y, { front: false }); F.sfx('land'); return; }
        if (!F.walk(e, 3.6) || past || since(e) > (e.again ? 56 : 90)) { const wall = F.wallAt(e.x + e.face * 20, e.y, 6, 40); e.again = false; go(e, F, 'idle'); e.cd = 40; F.shake(past ? 1 : 5); F.sfx('thud'); begin(e, F, wall ? RUNIN : DRAWN); } else if (e.t % 6 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y, { front: false });
        return;
      }
      // (painted a quarter bigger than his old self, tools/art/foes/_glacialknight.mjs: his reaches with him)
      if (e.cd <= 0 && near(e, F, 88, 40)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 104 && dx < 250 && level(e, F, 24) && F.seen(e)) { F.face(e); e.again = false; F.telegraph(e, 'heavy', 32, { hold: false }); return go(e, F, 'stamp', 'brace'); }
      stroll(e, F, 75);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { armoured: true, busy: 'charge', guard: (q) => (q.state === 'stamp' && fromFront(q, F) && a.cls !== 'heavy') || cover(q, a, F) }),
  },
  sleetsprite: {
    name: 'Sleet Sprite', areas: ['observatory'], hp: 8, atk: 7, def: 0, xp: 6, gold: [0, 3], w: 6, h: 24, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.3, bloodless: true,
    bits: ['#523896', '#9cb6cc', '#d0e2ea', '#f6fcfc'], weak: ['fire', 'storm'], immune: ['ice'],
    shots: { flake: { n: 4, dur: 5 } },
    // flits high over his head and shakes a curtain of sleet down on him
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.9); if (once(e, F) >= 0) { const [x, y] = from(e, F); for (let j = 0; j < 3; j++) missile(e, F, 'flake', { x: x + (j - 1) * 10, y, vx: F.rnd(-0.3, 0.3), vy: 0.6 + j * 0.15, g: 0.012, r: 3, life: 160, dmg: Math.ceil(F.st(e).atk * 0.5) }); F.sfx('tick'); } done(e, F, 90, 'move'); return; }
      F.face(e); hover(e, F, F.p.x + Math.sin(e.t * 0.03) * 30, F.p.y - 96, 0.08, 1.6);
      if (e.cd <= 0 && Math.abs(F.dx(e)) < 40 && F.seen(e)) go(e, F, 'attack');
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  frostmoth: {
    name: 'Frost Moth', areas: ['observatory', 'ramparts'], hp: 11, atk: 8, def: 0, xp: 9, gold: [0, 4], w: 9, h: 26, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4,
    weak: ['fire', 'storm', 'wind'], resist: ['ice'],
    shots: { dust: { n: 6, dur: 6 } },
    init(e, F) { e.cd = F.irnd(6, 20); },
    // blunders about near him in loops; beats its wings at him and the rime comes off them in a stinging cloud
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.9); if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'dust', { x, y, vx: e.face * 0.8, vy: 0.5, ghost: true, pierce: true, r: 9, life: 36, dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('dash'); } done(e, F, 100, 'move'); return; }
      F.face(e); const a = e.t * 0.035; hover(e, F, F.p.x + Math.sin(a) * 60, F.p.y - 56 + Math.sin(a * 2) * 18, 0.1, 1.7);
      if (e.cd <= 0 && Math.abs(F.dx(e)) < 70 && F.seen(e)) { if ((e.n = (e.n || 0) + 1) % 2 === 0 && F.p.y - e.y > 30) { if (begin(e, F, STOOP)) e.cd = 60; } else go(e, F, 'attack'); }
    },
    hurtThink: (e) => brake(e, 0.88),
  },
  auroraserpent: {
    name: 'Aurora Serpent', areas: ['observatory'], hp: 22, atk: 11, def: 1, xp: 24, gold: [3, 10], w: 8, h: 18, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0, rare: 0.5, bloodless: true,
    bits: ['#12504e', '#40b488', '#94e6aa', '#e0ffd8'], weak: ['fire', 'dark'], immune: ['ice'], resist: ['slash', 'stab', 'holy'],
    // a ribbon of the northern lights: swims through the air and the walls in long waves, its body following in pieces of
    // light; it rears its head back and strikes
    init(e) { e.tr = new Float32Array(TRAIL * 2); for (let j = 0; j < TRAIL; j++) { e.tr[j * 2] = e.x; e.tr[j * 2 + 1] = e.y; } e.ti = 0; },
    think(e, F) {
      const j = (e.ti = (e.ti + 1) % TRAIL); e.tr[j * 2] = e.x; e.tr[j * 2 + 1] = e.y - 10;
      if (e.state === 'attack') { const f = F.frame(e); if (f === 1 && since(e) < 24) { e.at = 11; brake(e, 0.85); F.move(e); return; } if (f < 1) { e.vx = -e.face * 0.6; e.vy *= 0.8; } else if (f <= 3) { const [vx, vy] = at(e, F, e.x, e.y - 10, 3.6); e.vx = vx; e.vy = vy; } else brake(e, 0.85); F.move(e); blow(e, F); done(e, F, 60, 'move'); return; }
      const w = Math.sin(e.t * 0.05);
      e.face = Math.sign(e.vx || F.dx(e)) || 1; F.fly(e, F.p.x - Math.sign(F.dx(e) || 1) * 40, F.p.y - 40 + w * 40, 0.06, 1.5);
      if (e.cd <= 0 && F.seen(e) && F.dist(e) < 170 && (e.n = (e.n || 0) + 1) % 2 === 1 && begin(e, F, ESS)) { e.cd = 50; return; }
      if (e.cd <= 0 && F.dist(e) < 90 && F.seen(e)) { F.face(e); F.telegraph(e, 'glint', 14, { hold: false }); go(e, F, 'attack'); }
    },
    hurtThink: (e, F) => { brake(e, 0.9); F.move(e); },
    dieThink(e) { e.vy = 0; e.ground = true; },
    draw(ctx, e, sx, sy, F) {
      if (e.tr && !(e.state === 'death' && since(e) > 8)) for (let n = 8; n >= 1; n--) { const j = (((e.ti - n * 4) % TRAIL) + TRAIL) % TRAIL; F.drawFrame(ctx, e, SEG[n > 5 ? 2 : n > 2 ? 1 : 0], sx + e.tr[j * 2] - e.x, sy + e.tr[j * 2 + 1] - e.y, false, undefined); }
      F.drawAnim(ctx, e, sx, sy);
    },
  },
  shardling: {
    name: 'Shardling', areas: ['observatory'], hp: 14, atk: 8, def: 2, xp: 9, gold: [0, 4], w: 8, h: 14, spawn: 'edge', touch: 0.5,
    weak: ['fire', 'crush'], immune: ['ice'], resist: ['slash', 'stab'],
    shots: { spine: { n: 1, angles: true } },
    // trots about; curls into a ball of quills and rolls at him, and where it stops it bristles and shoots its quills up
    // and out. Rolling, only a heavy blow gets through
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'curl') { if (F.done(e)) { go(e, F, 'roll'); e.cx = F.p.x; F.sfx('dash'); } return; }
      if (e.state === 'roll') { blow(e, F); const past = (F.p.x - e.x) * e.face < -40; if (!F.walk(e, 3, true) || past || since(e) > 80) { go(e, F, 'uncurl'); F.sfx('thud'); } return; }
      if (e.state === 'uncurl') { if (F.done(e)) { F.face(e); go(e, F, 'attack'); } return; }
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F); for (const a of [-135, -105, -75, -45]) { const r = (a * Math.PI) / 180; missile(e, F, 'spine', { x, y, vx: Math.cos(r) * 3, vy: Math.sin(r) * 3.4, g: 0.12, r: 3, life: 90, parry: true, dmg: Math.ceil(F.st(e).atk * 0.7) }); } F.sfx('shot'); } done(e, F, 110); return; }
      if (e.cd <= 0 && e.ground && dx > 50 && dx < 200 && level(e, F, 24) && F.seen(e)) { F.face(e); return go(e, F, 'curl'); }
      stroll(e, F, 40);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { guard: (q) => q.state === 'roll' && a.cls !== 'heavy' && a.cls !== 'crush' }),
  },
}, onHit);

const fam = family('frost', 'The Cold Stars', kinds);
// the kinds that draw more than their animation (a thread, a body of light) draw themselves
fam.draw = (ctx, e, sx, sy, F) => { const K = kinds[e.kind]; if (K && K.draw) K.draw(ctx, e, sx, sy, F); else F.drawAnim(ctx, e, sx, sy); };
export default fam;
