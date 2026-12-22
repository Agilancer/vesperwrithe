// The Cold Stars: what the observatory brought down out of the winter sky when its dome was opened.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/frost.mjs -> atlas foe_frost.
import { family, play, go, since, once, active, from, blow, missile, lob, at, show, toward, away, near, hover, brake, onHit, fromFront } from './_elements.js';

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

const kinds = {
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
      if (e.state === 'dart') { blow(e, F); F.move(e); if (since(e) > 34 || e.y > F.p.y + 24) { go(e, F, 'move'); e.cd = Math.round(F.rnd(80, 130)); } return; }
      e.oa = (e.oa ?? F.rnd(0, 6.28)) + 0.025; hover(e, F, F.p.x + Math.cos(e.oa) * 70, F.p.y - 34 + Math.sin(e.oa) * 34, 0.12, 2);
      if (e.cd <= 0 && F.seen(e)) go(e, F, 'attack');
    },
  },
  comet: {
    name: 'Comet Head', areas: ['observatory'], hp: 4, atk: 7, def: 0, xp: 3, gold: [0, 1], w: 8, h: 16, fly: true, ghost: true, spawn: 'wave', first: 'move', rest: 'move', touch: 0.7, bloodless: true,
    bits: ['#425878', '#9cb6cc', '#f6fcfc', '#d8d4f4'], weak: ['fire', 'holy'], immune: ['ice'],
    // comes across the room at his height in long waves, one after another, mane streaming; it never turns
    init(e, F) { e.face = F.p.x > e.x ? 1 : -1; e.y0 = e.y; },
    think(e, F) { e.x += e.face * 1.5; e.y = e.y0 + Math.sin(e.t * 0.05) * 22; if (e.x < -40 || e.x > F.G.rw + 40) F.gone(e); },
  },
  snowgolem: {
    name: 'Snow Golem', areas: ['observatory', 'ramparts'], hp: 60, atk: 14, def: 2, xp: 30, gold: [2, 10], w: 13, h: 52, spawn: 'edge', touch: 0.5, rare: 0.4, bloodless: true, reel: 4,
    bits: ['#6a84a2', '#9cb6cc', '#d0e2ea', '#7c5cc0'], weak: ['fire', 'crush', 'heavy'], immune: ['ice'], resist: ['slash', 'stab'],
    shots: { snowball: { n: 2, dur: 5 } },
    // lumbers; tears a lump of old snow off its shoulder and hurls it; close to, it brings both fists down
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * Math.min(3, Math.max(1.4, dx / 45)); missile(e, F, 'snowball', { x, y, vx, vy: Math.max(-5, lob(F.p.x - x, F.p.y - 24 - y, vx, 0.14)), g: 0.14, r: 6, parry: true, life: 150, onEnd: (q, FF) => FF.debris(q.x, q.y, 6, ['#6a84a2', '#9cb6cc', '#d0e2ea', '#f6fcfc']) }); F.sfx('swingHeavy'); } done(e, F, 120); return; }
      if (e.state === 'slam') { blow(e, F); if (once(e, F) === 0) { F.sfx('slam'); F.shake(6); F.spawnFx('dust', e.x + e.face * 24, e.y, { front: true }); } done(e, F, 90); return; }
      if (e.cd <= 0 && near(e, F, 46, 40)) { F.face(e); return go(e, F, 'slam'); }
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
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 4.4); missile(e, F, 'arrow', { x, y, vx, vy: vy - 0.3, g: 0.02, r: 3, stick: 50, parry: true }); F.sfx('shot'); } done(e, F, 100); return; }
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
      if (e.state === 'hang') { e.vx = e.vy = 0; const dx = Math.abs(F.dx(e)), below = F.p.y > e.y; if (e.going || (dx < 44 && below)) { e.going = true; e.y += 2.2; if (e.y >= F.p.y - 12 || F.solid(e.x, e.y + 2)) { e.hang = false; go(e, F, 'drop'); F.sfx('jump'); } } return; }
      if (e.state === 'drop') { if (e.ground) { go(e, F, 'idle'); e.cd = 20; F.sfx('land'); } return; }
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('stab'); done(e, F, 60); return; }
      if (e.cd <= 0 && near(e, F, 34, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 22);
    },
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
          for (const off of [0, side * 54]) {
            const gx = F.p.x + off, gy = F.floorAt(gx, F.p.y - 30, F.p.y + 60); if (gy === null) continue;
            show(e, F, 'sigil', gx, gy, { life: 35 });
            const sx = gx - e.face * (gy - top) * 0.4, T = 32; missile(e, F, 'meteor', { x: sx, y: top, vx: (gx - sx) / T, vy: (gy - 6 - top) / T, ghost: true, r: 7, life: T, dmg: F.st(e).atk,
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
    name: 'Glacier Knight', areas: ['observatory', 'spire'], hp: 58, atk: 15, def: 4, xp: 32, gold: [5, 14], w: 13, h: 73, spawn: 'edge', armour: true, touch: 0.5, rare: 0.4, bloodless: true,
    bits: ['#182856', '#446ea2', '#9cb6cc', '#7c5cc0'], weak: ['fire', 'crush', 'heavy'], immune: ['ice'], resist: ['slash', 'stab'],
    // its lance is long: near, it levels it and thrusts. Further off it sets its feet behind the shield, then skates at him
    // across the floor, lance down, until it is past him or meets a wall. Blows on the shield while it braces glance off
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('stab'); done(e, F, 80); return; }
      if (e.state === 'brace') { F.face(e); if (F.done(e)) { go(e, F, 'charge'); e.cx = F.p.x; F.sfx('dash'); } return; }
      if (e.state === 'charge') {
        blow(e, F); const past = (F.p.x - e.x) * e.face < -50 && (e.cx - e.x) * e.face < 0;
        // the return pass: every second run that goes by him does not end there. It brakes in a spray of rime, comes
        // about behind the shield (a glint at the lance), and skates back, a shorter run. Jump it again, then strike.
        if (past && !e.again && (e.runs = (e.runs || 0) + 1) % 2 === 0) { e.again = true; F.face(e); go(e, F, 'brace'); F.telegraph(e, 'glint', 12, { tip: [28, -50, 53, 18] }); F.spawnFx('dust', e.x, e.y, { front: false }); F.sfx('land'); return; }
        if (!F.walk(e, 3.6) || past || since(e) > (e.again ? 56 : 90)) { e.again = false; go(e, F, 'idle'); e.cd = 100; F.shake(past ? 1 : 5); F.sfx('thud'); } else if (e.t % 6 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y, { front: false });
        return;
      }
      // (painted a quarter bigger than his old self, tools/art/foes/_glacialknight.mjs: his reaches with him)
      if (e.cd <= 0 && near(e, F, 88, 40)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 126 && dx < 250 && level(e, F, 24) && F.seen(e)) { F.face(e); e.again = false; return go(e, F, 'brace'); }
      stroll(e, F, 75);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { armoured: true, busy: 'charge', guard: (q) => (q.state === 'brace' && fromFront(q, F) && a.cls !== 'heavy') || cover(q, a, F) }),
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
    name: 'Frost Moth', areas: ['observatory', 'ramparts'], hp: 14, atk: 8, def: 0, xp: 9, gold: [0, 4], w: 9, h: 26, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4,
    weak: ['fire', 'storm', 'wind'], resist: ['ice'],
    shots: { dust: { n: 6, dur: 6 } },
    // blunders about near him in loops; beats its wings at him and the rime comes off them in a stinging cloud
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.9); if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'dust', { x, y, vx: e.face * 0.8, vy: 0.5, ghost: true, pierce: true, r: 9, life: 36, dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('dash'); } done(e, F, 100, 'move'); return; }
      F.face(e); const a = e.t * 0.035; hover(e, F, F.p.x + Math.sin(a) * 60, F.p.y - 56 + Math.sin(a * 2) * 18, 0.1, 1.7);
      if (e.cd <= 0 && Math.abs(F.dx(e)) < 70 && F.seen(e)) go(e, F, 'attack');
    },
    hurtThink: (e) => brake(e, 0.88),
  },
  auroraserpent: {
    name: 'Aurora Serpent', areas: ['observatory'], hp: 30, atk: 11, def: 1, xp: 24, gold: [3, 10], w: 8, h: 18, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.5, rare: 0.5, bloodless: true,
    bits: ['#12504e', '#40b488', '#94e6aa', '#e0ffd8'], weak: ['fire', 'dark'], immune: ['ice'], resist: ['slash', 'stab', 'holy'],
    // a ribbon of the northern lights: swims through the air and the walls in long waves, its body following in pieces of
    // light; it rears its head back and strikes
    init(e) { e.tr = new Float32Array(TRAIL * 2); for (let j = 0; j < TRAIL; j++) { e.tr[j * 2] = e.x; e.tr[j * 2 + 1] = e.y; } e.ti = 0; },
    think(e, F) {
      const j = (e.ti = (e.ti + 1) % TRAIL); e.tr[j * 2] = e.x; e.tr[j * 2 + 1] = e.y - 10;
      if (e.state === 'attack') { const f = F.frame(e); if (f < 1) { e.vx = -e.face * 0.6; e.vy *= 0.8; } else if (f <= 3) { const [vx, vy] = at(e, F, e.x, e.y - 10, 3.6); e.vx = vx; e.vy = vy; } else brake(e, 0.85); F.move(e); blow(e, F); done(e, F, 120, 'move'); return; }
      const w = Math.sin(e.t * 0.05);
      e.face = Math.sign(e.vx || F.dx(e)) || 1; F.fly(e, F.p.x - Math.sign(F.dx(e) || 1) * 40, F.p.y - 40 + w * 40, 0.06, 1.5);
      if (e.cd <= 0 && F.dist(e) < 90 && F.seen(e)) { F.face(e); go(e, F, 'attack'); }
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
};

const fam = family('frost', 'The Cold Stars', kinds);
// the kinds that draw more than their animation (a thread, a body of light) draw themselves
fam.draw = (ctx, e, sx, sy, F) => { const K = kinds[e.kind]; if (K && K.draw) K.draw(ctx, e, sx, sy, F); else F.drawAnim(ctx, e, sx, sy); };
export default fam;
