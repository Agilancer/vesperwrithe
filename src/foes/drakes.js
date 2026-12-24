// The Scaled: the cold-blooded that came up to the furnaces for the heat, and the menagerie's lizards that got out.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/drakes.mjs -> atlas foe_drakes.
import { begin, runs, scored } from './_beats.js';
import { family, play, go, since, once, active, from, blow, speedOf, missile, lob, at, warned, show, toward, away, near, hover, brake, onHit, fromFront } from './_elements.js';

// the cold-blooded are slow in the cold; the fire-born shrug off fire
const COLD = ['ice'], HOT = { weak: ['ice'], resist: ['fire'] };
const stroll = (e, F, stop) => { if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, undefined, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); } };
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
// a new swing of his, seen once
const swingSeen = (e, F) => { const a = F.p.atk; if (!a) { e.saw = null; return false; } if (e.saw === a) return false; e.saw = a; return true; };
const level = (e, F, dy = 30) => Math.abs(F.dy(e)) < dy;

// ---- what some of them do, as scores (_beats.js)
const quick = (e) => { e.at += 1; };
const CINDER = {
  charge: [['paw', 'paw', 34, { face: 1, tell: 'heavy', tip: [20, -30], sfx: 'groan' }], runs('charge', 'charge', 96, 3.4, { past: 60, hit: [6, -34, 30, 32] }), ['dazed', 'skid', 70, { f: 2, in: (e, F) => { if (e.bumped) F.debris(e.x + e.face * 20, e.y - 14, 8, ['#2a1426', '#442238', '#683846', '#f47a18']); }, go: (e, F, t) => t > 26 && !e.bumped }]],
  // beside it: the horns come up under him, and it stamps about to the side he has gone to and does it again
  toss: [['lower', 'paw', 24, { f: 1, face: 1, tell: 'glint', tip: [22, -14] }], ['toss', 'charge', 7, { f: 1, hit: [0, -48, 36, 46], sfx: 'swingHeavy', go: (e, F) => { F.walk(e, 1.6); } }], ['lower', 'paw', 22, { f: 3, face: 1, tell: 'glint', tip: [22, -14] }], ['toss', 'charge', 7, { f: 1, hit: [0, -48, 36, 46], sfx: 'swingHeavy', go: (e, F) => { F.walk(e, 1.6); } }], ['spent', 'skid', 40, { f: 2 }]],
};
const MONITOR = {
  bite: [['gape', 'attack', 24, { f: 1, face: 1, tell: 'glint', tip: [22, -12] }], ['bite', 'attack', 7, { f: 3, hit: [12, -22, 34, 22], sfx: 'stab', go: (e, F) => { F.walk(e, 2.6); } }], ['spent', 'attack', 24, { f: 5 }]],
  // it comes round to show him the tail, and the tail follows
  whip: [['round', 'whip', 26, { f: 1, in: (e, F) => { e.face = -Math.sign(F.dx(e)) || e.face; }, tell: 'heavy', tip: [-26, -10] }], ['whip', 'whip', 7, { f: 2, hit: [-68, -24, 60, 24], sfx: 'swingHeavy' }], ['spent', 'whip', 30, { f: 4 }]],
  rush: [['low', 'attack', 24, { f: 0, face: 1, tell: 'glint', tip: [22, -8], sfx: 'tick' }], runs('rush', 'move', 56, 2.8, { past: 34, hit: [6, -18, 28, 18], go: (e) => { e.at += 3; } }), ['spent', 'idle', 24]],
};
// the tortoise opens again with all the heat it has kept in, and then its head is out
const VENT = [['smoulder', 'hidden', 34, { tell: 'heavy', tip: [0, -26], sfx: 'groan' }], ['vent', 'unhide', 8, { f: 1, hit: [-40, -30, 80, 30], in: (e, F) => { F.shake(2); F.sfx('candle'); F.spawnFx('dust', e.x - 26, e.y); F.spawnFx('dust', e.x + 26, e.y); F.debris(e.x, e.y - 24, 7, ['#8a2a16', '#f47a18', '#ffc45a']); } }], ['spent', 'idle', 64]];
const COCK = {
  peck: [['crow', 'attack', 24, { f: 1, face: 1, tell: 'glint', tip: [10, -34], sfx: 'tick' }], ['peck', 'attack', 5, { f: 3, hit: [4, -26, 30, 24], sfx: 'stab' }], ['crow', 'attack', 19, { f: 1, face: 1 }], ['peck', 'attack', 5, { f: 3, hit: [4, -26, 30, 24], sfx: 'stab', go: (e, F) => { F.walk(e, 1.5); } }], ['spent', 'attack', 28, { f: 5 }]],
};

export default family('drakes', 'The Scaled', scored({
  lizardman: {
    name: 'Lizard Sentinel', areas: ['foundry', 'menagerie', 'ramparts'], hp: 30, atk: 10, def: 2, xp: 14, gold: [2, 7], w: 8, h: 50, spawn: 'edge', weak: COLD, resist: ['stab'],
    // walks into reach behind the round shield; when he swings at its face it may take the blow on the shield, and
    // answers at once: the scimitar back over the shoulder and down
    think(e, F) {
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('swingHeavy'); done(e, F, 60); return; }
      if (e.state === 'guard') { F.face(e); if (since(e) > 36) { go(e, F, 'idle'); e.cd = 0; } return; }
      if (swingSeen(e, F) && near(e, F, 80, 40) && F.rnd() < 0.45) { F.face(e); return go(e, F, 'guard'); }
      if (e.cd <= 0 && near(e, F, 56, 30)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 40);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { guard: (q) => q.state === 'guard' && fromFront(q, F) && a.cls !== 'heavy' }),
  },
  lizjavelin: {
    name: 'Lizard Javelineer', areas: ['ramparts', 'menagerie'], hp: 20, atk: 9, def: 1, xp: 12, gold: [2, 6], w: 7, h: 50, spawn: 'edge', weak: COLD,
    shots: { javelin: { n: 1, angles: true } },
    // keeps a long throw away, draws back and lets fly; the javelins stand where they land
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * 3.8; missile(e, F, 'javelin', { x, y, vx, vy: Math.max(-4, Math.min(2, lob(F.p.x - x, F.p.y - 28 - y, vx, 0.09))), g: 0.09, r: 4, stick: 60, parry: true }); F.sfx('swing'); } done(e, F, 80); return; }
      if (e.state === 'back') { if (!away(e, F, 1) || since(e) > 40) go(e, F, 'idle'); return; }
      if (dx < 70 && e.cd < 50) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 240 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 130);
    },
  },
  drakeshaman: {
    name: 'Ember Shaman', areas: ['foundry', 'menagerie'], hp: 24, atk: 11, def: 0, xp: 16, gold: [3, 9], w: 8, h: 46, spawn: 'edge', weak: ['ice', 'holy'], resist: ['fire'],
    shots: { pillar: { n: 10, dur: 5 } },
    // keeps his distance; lifts the staff, chants, drives it down, and the floor under Straker glows and then burns
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const gx = F.p.x, gy = F.floorAt(gx, F.p.y - 8, F.p.y + 60) ?? F.p.y; warned(e, F, 'pillar', gx, gy, { live: [4, 7], up: 36, r: 13 }); const s = Math.sign(F.p.vx || 0); if (s) warned(e, F, 'pillar', gx + s * 52, F.floorAt(gx + s * 52, gy - 30, gy + 40) ?? gy, { live: [4, 7], up: 36, r: 13 }); F.sfx('candle'); F.shake(2); } done(e, F, 150); return; }
      if (e.state === 'back') { if (!away(e, F, 0.5) || since(e) > 50) go(e, F, 'idle'); return; }
      if (dx < 60 && e.cd < 80) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 230 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 120);
    },
  },
  salamander: {
    name: 'Forge Salamander', flame: { rate: 0.25, embers: 0.04, size: 1, at: [[-2, -11, 4], [8, -11, 5], [15, -11, 3]] }, areas: ['foundry'], hp: 22, atk: 8, def: 1, xp: 11, gold: [1, 5], w: 12, h: 12, spawn: 'edge', weak: ['ice', 'stab'], immune: ['fire'],
    shots: { flame: { n: 6, dur: 4 } },
    // creeps up to a breath's length, rears back while the coals on its back brighten, and pours fire along the floor
    think(e, F) {
      if (e.state === 'attack') { if (active(e, F) && e.t % 4 === 0) { const [x, y] = from(e, F); missile(e, F, 'flame', { x, y, vx: e.face * (2.6 + F.rnd(0, 0.5)), vy: F.rnd(-0.3, 0.05), g: -0.01, r: 6, life: 24, dmg: Math.ceil(F.st(e).atk * 0.6), ghost: false }); if (e.t % 12 === 0) F.sfx('candle'); } done(e, F, 110); return; }
      if (e.cd <= 0 && near(e, F, 80, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 50);
    },
  },
  firenewt: {
    name: 'Fire Newt', flame: { rate: 0.15, embers: 0.02, size: 1, at: [[-4, -7, 4], [8, -7, 5]] }, areas: ['foundry', 'conservatory'], hp: 8, atk: 5, def: 0, xp: 4, gold: [0, 2], w: 6, h: 10, spawn: 'edge', weak: ['ice', 'slash'], immune: ['fire'],
    shots: { ember: { n: 2, dur: 3 } },
    // skitters and hops at him; from a little way off it spits three coals at once
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F); for (let j = 0; j < 3; j++) { const vx = e.face * (1.6 + j * 0.5); missile(e, F, 'ember', { x, y, vx, vy: -2.2 - j * 0.3, g: 0.12, r: 3, life: 80 }); } F.sfx('shot'); } done(e, F, 90); return; }
      if (e.state === 'crouch') { if (F.done(e)) { F.face(e); F.jump(e, 3.2, e.face * 1.8); go(e, F, 'air'); } return; }
      if (e.state === 'air') { if (e.ground) go(e, F, 'land'); return; }
      if (e.state === 'land') { done(e, F, 20); return; }
      F.face(e);
      if (e.cd <= 0 && dx > 40 && dx < 130 && level(e, F)) return go(e, F, 'attack');
      if (e.ground && dx > 20 && since(e) > 30 && F.rnd() < 0.05) return go(e, F, 'crouch');
      stroll(e, F, 16);
    },
  },
  cinderdrake: {
    name: 'Cinder Drake', flame: { rate: 0.2, embers: 0.06, size: 1, at: [[-4, -25, 4], [5, -26, 4], [13, -25, 3]] }, areas: ['foundry', 'ramparts'], hp: 44, atk: 14, def: 2, xp: 26, gold: [4, 12], w: 13, h: 30, spawn: 'edge', armour: true, turns: false, touch: 0.5, rare: 0.5, weak: ['ice', 'crush'], resist: ['fire', 'stab'],
    // too heavy to stagger. It paws the floor and snorts while the fire shows between its plates, then lowers its horns and
    // charges until it is past him or meets a wall, and a wall leaves it standing there with its head ringing. Beside it, the horns come up
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && e.ground && F.seen(e)) { if (dx < 62 && level(e, F, 44)) { if (begin(e, F, CINDER.toss)) e.cd = 300; } else if (dx > 74 && dx < 240 && level(e, F, 34) && begin(e, F, CINDER.charge)) e.cd = 330; if (e.sc) return; }
      stroll(e, F, 46);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { stagger: false }),
  },
  wyvernling: {
    name: 'Wyvern Hatchling', areas: ['ramparts', 'menagerie'], hp: 16, atk: 8, def: 0, xp: 11, gold: [1, 5], w: 9, h: 22, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, weak: ['ice', 'shoot', 'throw'], resist: ['fire', 'earth'],
    shots: { fireball: { n: 2, angles: true, dur: 3 } },
    // beats about above him; folds its wings over a place it has marked and drops there talons first, and has to work them
    // out of the floor; twice, and then it keeps off and spits fire: one at him, one ahead of him
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.9); if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 2.6, F.p.x + (e.two ? F.clamp((F.p.vx || 0) * 26, -60, 60) : 0)); missile(e, F, 'fireball', { x, y, vx, vy, r: 4, parry: true }); F.sfx('shot'); } if (F.done(e)) { if (!e.two) { e.two = true; go(e, F, 'attack'); } else { e.two = false; F.releaseToken(e); go(e, F, 'move'); e.cd = 60; } } return; }
      if (e.state === 'poise') { brake(e, 0.8); e.vy -= 0.04; F.move(e); if (since(e) >= 28) { go(e, F, 'dive'); F.sfx('dash'); F.trail(e, 20); } return; }
      if (e.state === 'dive') { blow(e, F); const [vx, vy] = at(e, F, e.x, e.y, 4, e.tx, e.ty); e.vx = vx; e.vy = vy; F.move(e); if (e.y >= e.ty - 4 || since(e) > 60 || F.solid(e.x, e.y + 4)) { F.releaseToken(e); e.vx = e.vy = 0; go(e, F, 'stuck', 'idle'); F.spawnFx('dust', e.x, e.y); F.sfx('thud'); } return; }
      if (e.state === 'stuck') { if (since(e) > 40) { go(e, F, 'move'); e.cd = e.pass === 1 ? 24 : 50; e.climb = 40; } return; }
      F.face(e);
      const hy = e.climb > 0 ? 110 : 84; if (e.climb > 0) e.climb--;
      hover(e, F, F.p.x - e.face * 72, F.p.y - hy, 0.07, 1.7);
      if (e.cd > 0 || !F.seen(e)) return; const shot = e.pass === 2; if (!shot && Math.abs(F.dx(e)) > 120) return; if (!F.claimToken(e, 1, 150, shot ? 'ranged' : 'melee')) { e.cd = 16; return; }
      e.pass = ((e.pass || 0) + 1) % 3; if (shot) return go(e, F, 'attack');
      e.tx = F.clamp(F.p.x + F.clamp((F.p.vx || 0) * 14, -30, 30), 16, F.G.rw - 16); e.ty = (F.floorAt(e.tx, F.p.y - 30, F.p.y + 60) ?? F.p.y) - 4; F.rune(e.tx, e.ty + 4, 44, { w: 26 }); F.telegraph(e, 'glint', 28, { hold: false, tip: [8, -8] }); go(e, F, 'poise', 'idle');
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  basilisk: {
    name: 'Basilisk', areas: ['menagerie'], hp: 40, atk: 12, def: 2, xp: 22, gold: [3, 10], w: 13, h: 22, spawn: 'edge', rare: 0.6, weak: ['ice', 'holy'], resist: ['earth', 'stab', 'dark'],
    shots: { gaze: { n: 4, dur: 3 } },
    // drags itself along; raises its head, the crown of spines goes up and the eyes go green, and it looks along the
    // floor: the look burns as far as the next wall. Close to, it bites
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        if (once(e, F) === 0) { const [x, y] = from(e, F); let L = 8; while (L < 150 && !F.wallAt(x + e.face * L, y, 2, 2)) L += 6; e.beam = L; show(e, F, 'gaze', x, y, { flip: e.face < 0, len: L, life: 24 }); F.sfx('cast'); }
        if (active(e, F)) { const an = F.an(e), a = an.at && Array.isArray(an.at[0]) ? an.at[0] : an.at || [16, -14]; F.strike(e, [a[0], a[1] - 6, e.beam || 150, 12]); }
        done(e, F, 140); return;
      }
      if (e.state === 'bite') { blow(e, F); done(e, F, 50); return; }
      if (e.cd <= 0 && near(e, F, 52, 24)) { F.face(e); return go(e, F, 'bite'); }
      if (e.cd <= 0 && dx < 170 && level(e, F, 22) && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 46);
    },
  },
  monitor: {
    name: 'Pit Monitor', areas: ['menagerie', 'conservatory'], hp: 32, atk: 10, def: 1, xp: 13, gold: [1, 6], turns: false, w: 13, h: 14, spawn: 'edge', weak: ['ice', 'slash'], resist: ['earth'],
    // tastes the air and comes on low; in front of it the jaws, and as often it comes round and it is the tail; one who has
    // got behind it has the tail at once. From further off it runs at his shins
    init(e) { e.cd = 26; },
    think(e, F) {
      const dx = Math.abs(F.dx(e)), behind = Math.sign(F.dx(e)) !== e.face;
      if (e.cd <= 0 && e.ground && level(e, F, 26)) {
        const S = behind && dx < 66 ? MONITOR.whip : dx < 52 ? ((e.turn = !e.turn) ? MONITOR.bite : MONITOR.whip) : dx > 80 && dx < 170 ? MONITOR.rush : null;
        if (S && begin(e, F, S)) { e.cd = S === MONITOR.rush ? 170 : 142; return; }
      }
      if (behind && dx < 64 && e.cd > 0 && since(e) < 40) return;
      stroll(e, F, 34);
    },
  },
  chameleon: {
    name: 'Veil Chameleon', areas: ['conservatory', 'menagerie'], hp: 18, atk: 8, def: 0, xp: 14, gold: [2, 8], w: 10, h: 20, spawn: 'edge', weak: ['fire', 'storm'], resist: ['earth'],
    // goes see-through (only a pale line in the air where it walks; blows pass through it), creeps up, and is suddenly
    // there with its tongue out: it catches him and drags him in
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      e.harmless = e.state === 'sneak' || e.state === 'vanish';
      if (e.state === 'vanish') { if (F.done(e)) go(e, F, 'sneak'); return; }
      if (e.state === 'sneak') { F.face(e); const m = toward(e, F, speedOf(e, F), 48); if ((!m && dx < 90) || since(e) > 260) go(e, F, 'appear'); return; }
      if (e.state === 'appear') { if (F.done(e)) { F.face(e); go(e, F, 'attack'); } return; }
      if (e.state === 'attack') {
        if (active(e, F) && !e.caught && F.p.inv <= 0) { const d = F.dx(e) * e.face; if (d > 8 && d < 84 && Math.abs(F.p.y - 14 - (e.y - 14)) < 20) { e.caught = true; F.hurt(F.st(e).atk, F.p.x + e.face * 24); F.sfx('squelch'); } }
        if (F.done(e)) { e.caught = false; go(e, F, 'idle'); e.cd = 110; } return;
      }
      if (e.cd <= 0 && F.seen(e)) { if (dx > 90) { go(e, F, 'vanish'); F.sfx('dash'); return; } if (dx < 84 && level(e, F, 24)) { F.face(e); return go(e, F, 'attack'); } }
      if (e.state !== 'idle') go(e, F, 'idle');
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { guard: (q) => q.state === 'sneak' }),
  },
  cockatrice: {
    name: 'Cockatrice', areas: ['menagerie', 'ramparts'], hp: 22, atk: 9, def: 0, xp: 12, gold: [1, 6], w: 9, h: 32, spawn: 'edge', weak: ['ice', 'slash'], resist: ['earth'],
    // struts with its head jerking; pecks like a pick close to, and from further off beats its wings and leaps at him
    // spurs first
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'crouch') { if (F.done(e)) e.at--; if (since(e) >= 24) { F.face(e); F.jump(e, 4.4, e.face * Math.min(2.8, dx / 30)); go(e, F, 'air'); F.sfx('jump'); } return; }
      if (e.state === 'air') { blow(e, F); if (e.ground) { go(e, F, 'land'); F.sfx('land'); } return; }
      if (e.state === 'land') { done(e, F, 60); return; }
      if (e.cd <= 0 && near(e, F, 40, 26) && begin(e, F, COCK.peck)) { e.cd = 130; return; }
      if (e.cd <= 0 && e.ground && dx > 60 && dx < 140 && level(e, F, 40)) { F.face(e); F.telegraph(e, 'glint', 24, { hold: false, tip: [4, -30] }); F.sfx('tick'); return go(e, F, 'crouch'); }
      stroll(e, F, 30);
    },
  },
  frillspitter: {
    name: 'Frill Spitter', areas: ['conservatory', 'menagerie'], hp: 16, atk: 8, def: 0, xp: 10, gold: [1, 5], w: 7, h: 34, spawn: 'edge', weak: ['ice', 'slash'], resist: ['fire'],
    shots: { venom: { n: 3, dur: 4 } },
    // skittish: it runs from him upright on its hind legs; at a distance it throws the frill open, hisses and spits
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'flare') { F.face(e); if (F.done(e)) go(e, F, 'attack'); return; }
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * 3; missile(e, F, 'venom', { x, y, vx, vy: Math.max(-4, lob(F.p.x - x, F.p.y - 26 - y, vx, 0.12)), g: 0.12, r: 4, parry: true }); F.sfx('squelch'); } done(e, F, 90); return; }
      if (e.state === 'flee') { e.face = -Math.sign(F.dx(e) || 1); if (!F.walk(e, 1.7) || since(e) > 50) { F.face(e); go(e, F, e.cd <= 20 ? 'flare' : 'idle'); } return; }
      if (dx < 56 && level(e, F, 40)) { e.state = 'flee'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 200 && F.seen(e)) { F.face(e); F.sfx('groan'); return go(e, F, 'flare'); }
      stroll(e, F, 110);
    },
  },
  embertortoise: {
    name: 'Ember Tortoise', flame: { smoulder: true, embers: 0.05, at: [[0, -27, 2], [5, -28, 2]] }, areas: ['foundry'], hp: 30, atk: 10, def: 2, turns: false, xp: 18, gold: [3, 9], w: 13, h: 24, spawn: 'edge', weak: ['ice', 'crush', 'heavy'], resist: ['fire', 'stab'],
    shots: { bomb: { n: 4, dur: 4 } },
    // plods; every so often the chimneys on its shell glow and cough out a molten stone that bounces along the floor.
    // Struck, it pulls everything in and only a heavy blow gets through the shell
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'hide') { if (F.done(e)) go(e, F, 'hidden'); return; }
      if (e.state === 'hidden') { if (since(e) > 44) { e.stop = e.t + 300; if (begin(e, F, VENT)) e.cd = 60; else go(e, F, 'unhide'); } return; }
      if (e.state === 'unhide') { done(e, F, Math.min(e.cd, 40)); return; }
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * Math.min(2.4, Math.max(1, dx / 60)); missile(e, F, 'bomb', { x, y, vx, vy: -4.2, g: 0.13, r: 4, bounce: 2, life: 160 }); F.sfx('shot'); F.shake(2); } done(e, F, 90); return; }
      if (e.cd <= 0 && dx < 44 && level(e, F, 30) && !(e.stop > e.t)) return go(e, F, 'hide');   // one who only stands by it is warmed all the same
      if (e.cd <= 0 && dx > 40 && dx < 240 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 50);
    },
    hit(e, dmg, a, F) {
      if ((e.state === 'hidden' || e.state === 'hide') && a.cls !== 'heavy' && a.cls !== 'crush') return false;
      if (e.hp - dmg > 0 && e.state !== 'attack' && !(e.stop > e.t)) go(e, F, 'hide'); else if (e.state !== 'attack') return onHit(e, dmg, a, F);   // (it does not go in again at once)
    },
  },
}, onHit));
