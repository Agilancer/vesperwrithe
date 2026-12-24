// The High Wind: what lives up on the ramparts and in the bell-tower, and what rides the storms that break on the castle.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/sky.mjs -> atlas foe_sky.
import { family, play, go, since, once, active, from, blow, missile, lob, at, warned, toward, away, near, hover, brake, onHit } from './_elements.js';

const BIRD = { weak: ['storm', 'shoot', 'throw'], resist: ['earth'] };
const STORM = { weak: ['earth', 'holy'], immune: ['storm'], resist: ['wind'] };
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) free(e, F, cd, rest); };
const free = (e, F, cd, rest = 'move') => { F.releaseToken(e); go(e, F, rest); e.cd = cd; e.vx *= 0.5; };
// a blow asks first, so that no more of them fall on him at once than he can read
const may = (e, F, kind = 'melee') => F.claimToken(e, 1, 170, kind) || (e.cd = F.irnd(12, 24), false);
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y;
// the wind has hold of him: a small shove along the floor, never into a wall
const drag = (F, v) => { const p = F.p; if (!p.dead && !p.dashT && !F.wallAt(p.x + v * 3, p.y, 7, 50, 18)) p.x += v; };
// once, as its state comes to its nth tick (a slowed foe skips ticks, so never `=== n`); the n of one state only rise
const when = (e, n) => { if (since(e) < n || (e.whS === e.st0 && e.whN >= n)) return false; e.whS = e.st0; e.whN = n; return true; };
// a clip held on frames a..b for as long as its state lasts (ticks a frame)
const hold = (e, a, b, ticks = 3) => { e.at = (a + Math.floor(since(e) / ticks) % (b - a + 1)); };
// how high a flier may climb: never out of the top of the view or the room
const ceil = (F, y) => Math.max(y, F.G.cam.y + 36, 30);
const ZAP = ['cloudjelly~zap0_0', 'cloudjelly~zap0_1', 'cloudjelly~zap0_2'];

const kinds = {
  raven: {
    name: 'Rampart Raven', areas: ['ramparts', 'clock'], hp: 12, atk: 8, def: 0, xp: 8, gold: [0, 4], w: 8, h: 16, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, turns: false, ...BIRD,
    // wheels off to one side of him croaking, and watches his feet: the moment he jumps, or when it has waited long enough, it cocks its
    // head, beak wide, and drops in a long slant on the place where he will LAND; it goes on past, turns at the height of his knees with a
    // croak, and comes back along the floor (jump). Then it beats about there, tired, before it is up again
    think(e, F) {
      const p = F.p; e.harmless = e.state === 'skim' || e.state === 'wheel';
      if (e.state === 'attack') { brake(e, 0.85); F.face(e); if (F.done(e)) { e.tx = F.clamp(p.x + (p.vx || 0) * (p.onGround ? 8 : 22), p.x - 60, p.x + 60); e.ty = floorBy(F, e.tx) - 12; F.face(e); go(e, F, 'dive'); F.sfx('dash'); } return; }
      if (e.state === 'dive') { blow(e, F); const [vx, vy] = at(e, F, e.x, e.y, 3.9, e.tx, e.ty); e.vx = vx; e.vy = vy; F.move(e); if (Math.abs(e.y - e.ty) < 5 || since(e) > 60 || F.solid(e.x, e.y + 4)) { go(e, F, 'wheel', 'move'); e.x0 = p.x; e.y0 = floorBy(F, p.x) - 6; } return; }
      if (e.state === 'wheel') { const s = Math.sign(e.vx) || e.face; if (since(e) < 26) { e.vx = s * 2.2; e.vy = F.clamp((e.y0 - e.y) * 0.1, -2, 2); F.move(e); } else { brake(e, 0.8); F.move(e); F.face(e); } if (when(e, 26)) { F.face(e); F.telegraph(e, 'glint', 20, { hold: false }); F.sfx('groan'); } if (since(e) >= 48) { F.face(e); go(e, F, 'skim', 'move'); e.x0 = p.x; e.hd = false; F.sfx('dash'); } return; }
      if (e.state === 'skim') { const x = e.x; e.vx = e.face * Math.min(3.8, 1.2 + since(e) * 0.25); e.vy = F.clamp((e.y0 - e.y) * 0.1, -1, 1); F.move(e); if (!e.hd && F.strike(e, [-6, -16, 22, 15])) e.hd = true; if ((e.x - e.x0) * e.face > 60 || since(e) > 70 || (since(e) > 5 && Math.abs(e.x - x) < 0.5)) { F.releaseToken(e); go(e, F, 'spent', 'idle'); } return; }
      if (e.state === 'spent') { e.vx *= 0.93; e.vy = -0.12; F.move(e); if (since(e) > 30) { free(e, F, F.irnd(60, 100)); e.climb = 50; } return; }
      F.face(e); const hy = e.climb > 0 ? 120 : 88, side = e.side || (e.side = e.x < p.x ? -1 : 1); if (e.climb > 0) e.climb--;
      hover(e, F, p.x + side * 86, ceil(F, p.y - hy), 0.07, 1.7);
      const sprung = !p.onGround && p.vy < -1 && e.cd < 50 && !e.climb, d = Math.abs(F.dx(e));
      if ((e.cd <= 0 || sprung) && F.seen(e) && d < 140 && may(e, F)) { go(e, F, 'attack'); F.telegraph(e, 'glint', 18, { hold: false }); F.sfx('groan'); e.side = -side; }
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  carrioncrow: {
    name: 'Crow Flock', areas: ['ramparts', 'clock'], hp: 5, atk: 6, def: 0, xp: 3, gold: [0, 1], w: 6, h: 12, fly: true, ghost: true, spawn: 'wave', first: 'move', rest: 'move', touch: 0.7, ...BIRD,
    // the flock: they come across the battlements at his height one after another, rising and falling, and never turn
    init(e, F) { e.face = F.p.x > e.x ? 1 : -1; e.y0 = e.y; e.ph = F.rnd(0, 6.28); },
    think(e, F) { e.x += e.face * 1.8; e.y = e.y0 + Math.sin(e.t * 0.07 + e.ph) * 16; if (e.x < -40 || e.x > F.G.rw + 40) F.gone(e); },
  },
  falcon: {
    name: 'Tower Falcon', areas: ['ramparts', 'observatory'], hp: 14, atk: 10, def: 0, xp: 10, gold: [0, 4], w: 7, h: 16, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.3, turns: false, ...BIRD,
    // rides high over him in a ring that draws in and in; folds, and the place it will strike is marked: it falls on that like a stone, and
    // if it finds only the flags it lies there stunned. Then it comes the other way, level, at the height of his breast: duck it, or be over it
    init(e) { e.cd = 20; },
    think(e, F) {
      const p = F.p; e.harmless = e.state === 'rake';
      if (e.state === 'level') { hover(e, F, p.x + e.side * 128, floorBy(F, p.x) - 32, 0.14, 3); F.face(e); if (since(e) > 34 && Math.abs(F.dx(e)) > 60) { go(e, F, 'rake', 'idle'); e.x0 = p.x; e.hd = false; F.sfx('dash'); F.trail(e, 40); } else if (since(e) > 90) free(e, F, 30); return; }
      if (e.state === 'rake') { e.vx = e.face * Math.min(4.4, 1.6 + since(e) * 0.3); e.vy = 0; const x = e.x; F.move(e); if (!e.hd && F.strike(e, [-6, -20, 22, 16])) e.hd = true;
        if ((e.x - e.x0) * e.face > 96 || since(e) > 80 || (since(e) > 5 && Math.abs(e.x - x) < 0.5)) { F.releaseToken(e); go(e, F, 'pull'); e.vy = -2.6; } return; }
      if (e.state === 'pull') { e.vy *= 0.95; e.vx = e.face * 1.4; F.move(e); done(e, F, F.irnd(50, 90), 'move'); return; }
      const R = 70 - Math.min(54, since(e) * 0.5); F.face(e); hover(e, F, p.x + Math.sin(e.t * 0.06) * R, ceil(F, p.y - 118), 0.1, 2.4);
      if (e.cd > 0 || !F.seen(e)) return;
      if (e.last === 'stoop' && p.onGround) { if (may(e, F)) { e.last = 'rake'; e.side = Math.sign(e.x - p.x) || 1; go(e, F, 'level', 'move'); F.telegraph(e, 'glint', 34, { hold: false }); } return; }
      if (F.swoop(e, { as: 'stoop', anim: 'stoop', wind: 28, sp: 6.2, stick: 40, cd: F.irnd(50, 90) })) { e.last = 'stoop'; F.sfx('groan'); }
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  belfryowl: {
    name: 'Belfry Owl', areas: ['clock'], hp: 28, atk: 10, def: 1, xp: 18, gold: [2, 8], w: 10, h: 26, fly: true, spawn: 'place', rest: 'move', touch: 0.4, turns: false, ...BIRD,
    shots: { ring: { n: 6, dur: 4 } },
    // asleep on its feet in the bell-tower; when he comes near it opens its wings and screams at him (the scream comes at
    // him in rings he can feel), and hunts him on soft wings, always from behind his back: nothing is heard of it, and only the
    // place it will strike is dark on the floor. When it tires it goes back to its place
    init(e) { e.state = 'perch'; e.hx = e.x; e.hy = e.y; e.harmless = true; },
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'perch') { e.harmless = true; e.vx = e.vy = 0; if (since(e) > 40 && dx < 150 && Math.abs(F.dy(e)) < 100 && F.seen(e)) { F.face(e); e.harmless = false; go(e, F, 'attack'); e.swoops = 0; } return; }
      e.harmless = false;
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'ring', { x, y, vx: e.face * 1.7, vy: 0, ghost: true, pierce: true, r: 10, life: 40, dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('groan'); } done(e, F, 60, 'move'); return; }
      if (e.state === 'swoop') { blow(e, F); const [vx, vy] = at(e, F, e.x, e.y, 3.2, e.tx, e.ty); e.vx = vx; e.vy = vy; F.move(e); if (Math.abs(e.y - e.ty) < 5 || since(e) > 60 || F.solid(e.x, e.y + 4)) { go(e, F, 'move'); e.cd = 80; e.swoops++; } return; }
      if (e.state === 'idle') go(e, F, 'move');
      if (e.state === 'hush') { F.face(e); hover(e, F, e.tx - e.face * 74, ceil(F, F.p.y - 74), 0.1, 1.8); if (since(e) >= 26) { e.ty = F.p.y - 12; go(e, F, 'swoop'); } return; }
      if (e.swoops >= 2) { e.face = Math.sign(e.hx - e.x) || e.face; F.fly(e, e.hx, e.hy, 0.1, 1.6); if (Math.abs(e.x - e.hx) < 4 && Math.abs(e.y - e.hy) < 4) { e.x = e.hx; e.y = e.hy; go(e, F, 'perch', 'idle'); e.swoops = 0; } return; }
      F.face(e); hover(e, F, F.p.x - F.p.face * 76, ceil(F, F.p.y - 80), 0.08, 1.8);
      if (e.cd <= 0 && F.seen(e) && may(e, F)) { e.tx = F.p.x; F.rune(e.tx, floorBy(F, e.tx), 34, { w: 26 }); go(e, F, 'hush', 'move'); }
    },
    hit: (e, dmg, a, F) => { if (e.state === 'perch') { F.face(e); go(e, F, 'attack'); e.swoops = 0; } return onHit(e, dmg, a, F); },
    hurtThink: (e) => brake(e, 0.9),
  },
  stormharpy: {
    name: 'Storm Harpy', areas: ['ramparts'], hp: 20, atk: 9, def: 0, xp: 13, gold: [1, 6], w: 8, h: 34, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, weak: ['storm', 'shoot', 'holy'], resist: ['wind'],
    shots: { feather: { n: 1, angles: true } },
    // hangs in the air off to his side, screeching; draws her wings back and sweeps them forward, and her flight
    // feathers come at him like thrown knives
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.85); if (once(e, F) >= 0) { const [x, y] = from(e, F); for (const d of [-0.2, 0, 0.2]) { const [vx, vy] = at(e, F, x, y, 3.4), c = Math.cos(d), s = Math.sin(d); missile(e, F, 'feather', { x, y, vx: vx * c - vy * s, vy: vx * s + vy * c, r: 3, parry: true, stick: 40, life: 120 }); } F.sfx('swing'); } done(e, F, Math.round(F.rnd(90, 130)), 'move'); return; }
      F.face(e); hover(e, F, F.p.x - e.face * 100, ceil(F, F.p.y - 56), 0.06, 1.5);
      if (e.cd <= 0 && F.seen(e)) { go(e, F, 'attack'); F.sfx('groan'); }
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  stormspirit: {
    name: 'Storm Spirit', areas: ['observatory', 'ramparts'], hp: 22, atk: 11, def: 0, xp: 15, gold: [1, 7], w: 10, h: 34, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, turns: false, bloodless: true,
    bits: ['#222446', '#58608c', '#c0daff', '#ffffff'], ...STORM,
    shots: { bolt: { n: 2, angles: true, dur: 2 } },
    // a thunderhead with a face. It goes where he goes and stops where he stops; stand still too long and it gathers lightning between its
    // hands until it is too bright to look at, draws the line the bolt will take, and hurls it down that line (hurt, twice). Come close and
    // it lets go of all it holds, in a ring about itself, and hangs there dim
    think(e, F) {
      const p = F.p, d = F.dist(e);
      if (e.state === 'attack') {
        brake(e, 0.85); const s = since(e); if (s < 22) F.face(e);
        if (when(e, 14)) { const [x, y] = from(e, F); e.tx = p.x; e.ty = p.y - 28; const k = 260 / (Math.hypot(e.tx - x, e.ty - y) || 1); F.rune(x, y, 26, { to: [x + (e.tx - x) * k, y + (e.ty - y) * k] }); }
        if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 5.4, e.tx, e.ty); missile(e, F, 'bolt', { x, y, vx, vy, r: 4, ghost: true, life: 90 }); F.sfx('cast'); F.shake(2); }
        if (F.done(e) && e.hp < e.hpMax * 0.5 && !e.twice) { e.twice = true; go(e, F, 'attack'); e.st0 = e.t - 8; e.at = 8; return; }
        done(e, F, F.irnd(60, 90), 'move'); return;
      }
      if (e.state === 'burst') { brake(e, 0.8); if (e.at >= 28) e.at = 18 + (since(e) & 7); if (when(e, 34)) { F.spawnFx('burst_big', e.x, e.y - 18); F.sfx('cast'); F.shake(3); F.strike(e, [-46, -62, 92, 90]); } if (since(e) > 34) { F.releaseToken(e); go(e, F, 'spent', 'idle'); } return; }
      if (e.state === 'spent') { brake(e, 0.8); if (since(e) > 44) free(e, F, F.irnd(50, 80)); return; }
      F.face(e); const go1 = Math.abs(p.vx || 0) > 0.5 || !p.onGround; e.still = go1 ? 0 : (e.still || 0) + 1;
      if (go1 || Math.abs(F.dx(e)) < 70 || Math.abs(F.dx(e)) > 150) hover(e, F, p.x - e.face * 104, ceil(F, p.y - 58), 0.07, 1.6); else { brake(e, 0.92); F.move(e); }
      if (e.cd > 0 || !F.seen(e)) return;
      if (d < 74 && may(e, F)) { go(e, F, 'burst', 'attack'); F.telegraph(e, 'heavy', 34, { hold: false }); return; }
      if ((e.still > 16 || e.cd < -90 || e.roused || F.pressed(e)) && may(e, F, 'ranged')) { e.twice = false; go(e, F, 'attack'); } else if (e.cd <= 0) e.cd--;
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  windwraith: {
    name: 'Wind Wraith', areas: ['ramparts', 'observatory'], hp: 18, atk: 8, def: 0, xp: 13, gold: [1, 6], w: 8, h: 40, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.3, bloodless: true,
    bits: ['#345466', '#628690', '#9cc0bc', '#dcf0e6'], weak: ['earth', 'fire', 'holy'], immune: ['wind'], resist: ['slash', 'stab'],
    shots: { gust: { n: 4, dur: 3 } },
    // a twist of air with a face at the top; it draws a breath that swells it, and all that is loose goes to it, him too: run from it, or
    // go with it and strike it while it is full. Then it blows, and the blast throws him back the way it is going
    think(e, F) {
      if (e.state === 'attack') {
        brake(e, 0.85); const s = since(e), p = F.p, d = Math.abs(F.dx(e));
        if (s < 24 && d < 190 && d > 18 && Math.abs(F.dy(e)) < 60) { F.face(e); drag(F, -e.face * Math.min(1.1, 0.3 + s * 0.05)); if (s % 5 === 0) F.spawnFx('dust', p.x + e.face * 10, p.y); }
        if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'gust', { x, y: Math.max(y, p.y - 40), vx: e.face * 2.8, vy: 0, ghost: true, r: 10, life: 70, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.5)) }); F.sfx('dash'); }
        done(e, F, F.irnd(70, 110), 'move'); return;
      }
      F.face(e); hover(e, F, F.p.x - e.face * 112, F.p.y - 24, 0.05, 1.3);
      if (e.cd <= 0 && F.seen(e) && Math.abs(F.dy(e)) < 50 && may(e, F, 'ranged')) go(e, F, 'attack');
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  kiterider: {
    name: 'Kite Rider', areas: ['ramparts'], hp: 14, atk: 9, def: 0, xp: 11, gold: [2, 8], w: 9, h: 52, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.3, weak: ['fire', 'shoot', 'throw', 'storm'], resist: ['wind'],
    shots: { pot: { n: 4, dur: 3 }, blaze: { n: 6, dur: 6 } },
    // a goblin under a red war-kite, drifting over the walls on the wind; over his head it lets go a firepot, and where
    // the pot breaks the floor burns
    think(e, F) {
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), who = e; missile(e, F, 'pot', { x, y, vx: e.vx * 0.8, vy: 0.3, g: 0.14, r: 3, life: 200, dmg: Math.ceil(F.st(e).atk * 0.5),
          onEnd: (q, FF) => { if (q.t > q.life || who.dead) return; const gy = FF.floorAt(q.x, q.y - 20, q.y + 30); if (gy !== null) { warned(who, FF, 'blaze', q.x, gy, { live: [1, 4], up: 8, r: 11 }); FF.sfx('candle'); } } }); F.sfx('swing'); } }
      const dir = e.dir || (e.dir = F.dx(e) > 0 ? 1 : -1);
      if ((F.p.x - e.x) * dir < -150 || e.x < 40 || e.x > F.G.rw - 40) e.dir = -dir;
      e.face = e.dir; F.fly(e, e.x + e.dir * 40, ceil(F, F.p.y - 96) + Math.sin(e.t * 0.04) * 8, 0.05, 1);
      if (e.state === 'attack') { done(e, F, 110, 'move'); return; }
      if (e.cd <= 0 && Math.abs(F.dx(e) - e.vx * 20) < 18 && F.seen(e)) go(e, F, 'attack');
    },
  },
  dustdevil: {
    name: 'Dust Devil', areas: ['ramparts', 'clock'], hp: 18, atk: 8, def: 0, xp: 10, gold: [0, 4], w: 9, h: 48, spawn: 'edge', touch: 0.4, turns: false, bloodless: true,
    bits: ['#7c6a5a', '#b0a084', '#dcd0b0', '#628690'], weak: ['storm', 'ice'], immune: ['wind'], resist: ['earth', 'slash', 'stab'],
    // grit and straw off the battlements going round; it wanders at him, then draws in to a thread and stands: it has picked its line. It
    // tears along that and nowhere else, turns once and tears back, and falls slack; a wall breaks it. Over it, or off its line. To a man
    // who stands right by it it opens out instead, and pulls
    think(e, F) {
      const dx = Math.abs(F.dx(e)), p = F.p; e.harmless = e.state === 'spin' || e.state === 'draw';
      if (e.state === 'thread') { hold(e, 0, 7, 2); if (since(e) < 16) F.face(e); if (since(e) % 6 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y); if (since(e) >= e.wind) { go(e, F, 'spin', 'attack'); e.hd = false; F.sfx('dash'); } return; }
      if (e.state === 'spin') {
        hold(e, 8, 19, 1); const s = since(e), r = F.step(e, e.face * Math.min(3.6, 1.4 + s * 0.2)); if (!e.hd && F.strike(e, [-15, -44, 30, 44])) e.hd = true; if (s % 7 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y);
        if (r) { F.debris(e.x, e.y - 14, 8, F.st(e).bits); F.shake(2); e.passes = 9; }
        if (r || s > 50) { if (e.passes++ < 1) { F.face(e); go(e, F, 'thread', 'attack'); e.wind = 22; F.telegraph(e, 'glint', 20, { hold: false }); } else { F.releaseToken(e); go(e, F, 'spent', 'idle'); e.n = r ? 64 : 44; } } return;
      }
      if (e.state === 'draw') {
        const s = since(e); hold(e, 8, 19, s < 36 ? 3 : 1); if (dx < 110 && dx > 10 && Math.abs(F.dy(e)) < 40 && s < 40) drag(F, -Math.sign(p.x - e.x) * Math.min(1.2, s * 0.05)); if (s % 6 === 0) F.spawnFx('dust', e.x + (s % 12 ? 34 : -34), e.y);
        if (s >= 38 && s < 46 && !e.hd && F.strike(e, [-36, -46, 72, 46])) e.hd = true; if (when(e, 38)) { F.sfx('swingHeavy'); F.shake(3); } if (s >= 54) { F.releaseToken(e); go(e, F, 'spent', 'idle'); e.n = 40; } return;
      }
      if (e.state === 'spent') { if (since(e) >= e.n) free(e, F, F.irnd(30, 60)); return; }
      if (e.state === 'idle') go(e, F, 'move');
      F.face(e); const ok = F.walk(e, 0.9 + Math.sin(e.t * 0.05) * 0.3); if (!ok) e.face = -e.face;
      if (e.cd > 0 || !F.seen(e) || Math.abs(F.dy(e)) > 44) return;
      if (dx < 58 && e.last !== 'draw' && !F.pressed(e)) { if (may(e, F)) { e.last = 'draw'; e.hd = false; go(e, F, 'draw', 'attack'); F.telegraph(e, 'heavy', 36, { hold: false }); } return; }
      if (dx < 190 && may(e, F)) { e.last = 'spin'; e.passes = 0; e.wind = 28; go(e, F, 'thread', 'attack'); F.telegraph(e, 'glint', 26, { hold: false }); }
    },
  },
  cloudjelly: {
    name: 'Cloud Jelly', areas: ['observatory', 'clock'], hp: 16, atk: 12, def: 0, xp: 12, gold: [1, 6], w: 10, h: 40, fly: true, ghost: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.3, turns: false, bloodless: true,
    bits: ['#46387a', '#a49ed0', '#dad6f0', '#c0daff'], weak: ['wind', 'fire'], immune: ['storm'], resist: ['slash', 'stab'],
    shots: { zap: { n: 3, dur: 2 } },
    // a jellyfish of storm cloud drifting across the high halls. Over his head it flickers, the floor under it is marked, and a bolt drops
    // from it; the next time it comes down itself, slowly, its stings spread, and follows him as it comes: walk, do not stop. Then it hangs
    // pale and empty at his knees
    init(e) { e.cd = 14; },
    think(e, F) {
      const p = F.p; e.harmless = e.state === 'sink';
      if (e.state === 'attack') {
        brake(e, 0.8);
        if (once(e, F) >= 0) { const gy = F.floorAt(e.x, e.y, e.y + 260) ?? e.y + 120; e.zl = gy - e.y; column(e, F, e.x, e.y - 4, gy, 14); F.sfx('cast'); F.shake(3); e.zt = 14; }
        if (e.zt > 0) { e.zt--; F.strike(e, [-9, 0, 18, e.zl || 100]); }
        done(e, F, F.irnd(60, 90), 'move'); return;
      }
      if (e.state === 'sink') {
        const s = since(e), gy = floorBy(F, e.x); if (s < 26) { brake(e, 0.8); F.move(e); return; }
        e.vx = F.clamp(e.vx + Math.sign(F.dx(e)) * 0.05, -1.1, 1.1); e.vy = Math.min(2.6, 0.6 + (s - 26) * 0.08); F.move(e); if (!e.hd && F.strike(e, [-10, -26, 20, 28])) e.hd = true;
        if (e.y >= gy - 3 || s > 130) { e.y = Math.min(e.y, gy - 2); F.releaseToken(e); go(e, F, 'spent', 'idle'); F.spawnFx('dust', e.x, gy); } return;
      }
      if (e.state === 'spent') { brake(e, 0.7); if (since(e) > 48) free(e, F, F.irnd(50, 80)); return; }
      const dx = Math.abs(F.dx(e)), far = dx > 60; hover(e, F, p.x + Math.sin(e.t * 0.015) * 24, ceil(F, p.y - 92), far ? 0.05 : 0.03, far ? 1.7 : 0.9);
      if (e.cd > 0 || dx > 26 || !F.seen(e) || !may(e, F)) return;
      if (e.last === 'zap') { e.last = 'sink'; e.hd = false; go(e, F, 'sink', 'idle'); F.telegraph(e, 'glint', 26, { hold: false }); F.rune(e.x, floorBy(F, e.x), 40, { w: 30 }); }
      else { e.last = 'zap'; e.vx *= 0.3; go(e, F, 'attack'); F.rune(e.x + e.vx * 4, floorBy(F, e.x), 44, { w: 20 }); }
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  skylancer: {
    name: 'Sky Lancer', areas: ['ramparts'], hp: 25, atk: 13, def: 2, xp: 22, gold: [3, 10], w: 9, h: 44, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, turns: false, rare: 0.4, weak: ['storm', 'shoot'], resist: ['wind', 'slash'],
    // a soldier on hawk's wings: he hangs off to one side at the height he means to come at, levels the lance, folds his wings back and comes
    // past him like a joust; then he wheels and comes from the other side at the other height: at the breast (duck), at the knee (jump).
    // A wall takes his lance and holds it
    init(e) { e.cd = 20; },
    think(e, F) {
      const p = F.p; e.harmless = e.state === 'charge';
      const y = floorBy(F, p.x) - (e.low ? 2 : 24);
      if (e.state === 'attack') { e.vx *= 0.8; e.vy = (y - e.y) * 0.12; F.move(e); F.face(e); if (F.done(e)) e.at--; if (since(e) >= 30) { go(e, F, 'charge'); e.cx = p.x; e.cy = y; e.hd = false; F.sfx('dash'); F.trail(e, 40, 'ghostG'); } return; }
      if (e.state === 'charge') {
        if (!e.hd && blow(e, F)) e.hd = true; e.vx = e.face * Math.min(4.6, 2 + since(e) * 0.3); e.vy = (e.cy - e.y) * 0.1; const wall = F.solid(e.x + e.face * 46, e.y - 20) || F.solid(e.x + e.face * 14, e.y - 20); if (!wall) F.move(e);
        if (wall) { F.releaseToken(e); go(e, F, 'stuck', 'charge'); e.vx = e.vy = 0; F.shake(3); F.sfx('thud'); F.debris(e.x + e.face * 48, e.y - 24, 5, ['#4c3e58', '#7a6c84', '#a89cac']); }
        else if ((e.x - e.cx) * e.face > 104 || since(e) > 80) { F.releaseToken(e); e.low = !e.low; go(e, F, 'move'); e.cd = e.pass ? F.irnd(60, 100) : 8; e.pass = !e.pass; } return;
      }
      if (e.state === 'stuck') { e.at = 0; if (since(e) > 54) { e.low = !e.low; e.pass = false; free(e, F, 40); } return; }
      F.face(e); const side = Math.sign(e.x - p.x) || 1; hover(e, F, p.x + side * 122, y, 0.1, 2.4);
      if (e.cd <= 0 && F.seen(e) && Math.abs(F.dx(e)) > 76 && Math.abs(e.y - y) < 14 && may(e, F)) { go(e, F, 'attack'); F.telegraph(e, 'glint', 28, { hold: false, tip: [44, -28, 14, 6] }); }
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  stormherald: {
    name: 'Storm Herald', areas: ['ramparts', 'observatory'], hp: 24, atk: 13, def: 0, xp: 20, gold: [3, 12], w: 7, h: 46, spawn: 'edge', rare: 0.5, weak: ['earth', 'slash'], immune: ['storm'],
    shots: { strike: { n: 6, dur: 5 } },
    // keeps away from him behind his iron rod; lifts it, and three places on the floor are marked in a line that walks through the one where
    // Straker stood; the lightning comes down on them one after another, from the Herald outward. There is room for a man between two
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        const j = once(e, F); if (when(e, 1)) { e.tx = F.p.x; for (let k = 0; k < 3; k++) { const gx = e.tx + e.face * (k - 1) * 56, gy = F.floorAt(gx, F.p.y - 40, F.p.y + 80); if (gy !== null) F.rune(gx, gy, 38 + k * 14, { w: 24 }); } }
        if (j >= 0) { const gx = e.tx + e.face * (j - 1) * 56, gy = F.floorAt(gx, F.p.y - 40, F.p.y + 80); if (gy !== null) { warned(e, F, 'strike', gx, gy, { live: [3, 5], up: 20, r: 12 }); F.sfx('tick'); } }
        if (active(e, F) && e.t % 5 === 0) F.shake(1);
        done(e, F, F.irnd(90, 130)); return;
      }
      if (e.state === 'back') { if (!away(e, F, 0.7) || since(e) > 60) go(e, F, 'idle'); return; }
      if (dx < 80 && e.cd < 90) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 260 && F.seen(e) && may(e, F, 'ranged')) { F.face(e); return go(e, F, 'attack'); }
      if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, undefined, 150)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); }
    },
  },
};

// a bolt dropping from y0 to the floor at y1: the baked length of lightning laid end to end, cut off at the floor. It only
// shows; the jelly's own strike box does the harm
function column(e, F, x, y0, y1, life) {
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, life, r: 1, gx: x, gy: y0, gb: y1 }); s.dmg = 0;
  s.think = (q) => { q.x = q.gx; q.y = -150; };
  s.draw = (ctx, q, sx, sy, FF) => { const X = q.gx - (q.x - sx), top = q.gy - (q.y - sy), bot = q.gb - (q.y - sy), f = Math.floor(q.t / 2) % 3;
    ctx.save(); ctx.beginPath(); ctx.rect(X - 16, top, 32, bot - top + 2); ctx.clip(); for (let y = top; y < bot; y += 30) FF.drawFrame(ctx, q, ZAP[f], X, y, false, null); ctx.restore(); };
  return s;
}

export default family('sky', 'The High Wind', kinds);
