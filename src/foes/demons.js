// The Infernal: what came up through the foundry's furnaces and the laboratory's circles: imps and gremlins, the brutes and
// knights of the pit, its temptress, and the fiends that are mostly fire.
// A family module: see the contract at the top of src/foes.js. Art: tools/art/foes/demons.mjs -> atlas foe_demons.
import { family, play, go, since, once, active, from, blow, missile, lob, at, warned, toward, away, near, hover, brake, onHit, fromFront } from './_elements.js';
import { begin, landed, runs, scored } from './_beats.js';

// the pit's own fire does not burn them; ice and the holy do
const PIT = { weak: ['ice', 'holy'], immune: ['fire'] };
const stroll = (e, F, stop) => { if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, undefined, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); } };
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
const level = (e, F, dy = 30) => Math.abs(F.dy(e)) < dy;
// is he inside a circle (x, y, r)? (his body: a 20 x 48 box above his feet)
const touches = (F, x, y, r) => !F.p.dead && Math.abs(x - F.p.x) < 10 + r && y > F.p.y - 48 - r && y < F.p.y + r;

// something that runs along the floor (a wave of fire, a crack of the ground): its hitbox rides `up` px above the floor, it
// is drawn standing on the floor, and it stops at a wall or where the floor ends
function crawl(e, F, name, x, vx, o = {}) {
  const gy = F.floorAt(x, e.y - 12, e.y + 24); if (gy === null) return null;
  const up = o.up ?? 10, s = missile(e, F, name, { x, y: gy - up, vx, vy: 0, ghost: true, r: o.r || 7, life: o.life || 80, flip: vx < 0, pierce: !!o.pierce });
  s.gy = gy;
  s.think = (q, FF) => { const f = FF.floorAt(q.x + q.vx, q.gy - 8, q.gy + 8); if (f === null || FF.wallAt(q.x + Math.sign(q.vx) * 6, q.gy, 3, 30)) { q.dead = true; return; } q.gy = f; q.y = f - up; };
  s.draw = (ctx, q, sx, sy, FF) => FF.drawFrame(ctx, q, q.frames[Math.floor(q.t / q.dur) % q.frames.length], sx, sy + up, q.flip, null);
  return s;
}

// the tick an animation's frame i begins on
const frameAt = (e, F, i) => { const an = F.an(e); let t = 0; for (let k = 0; an && k < i; k++) t += typeof an.dur === 'number' ? an.dur : an.dur[k]; return t; };
// the Hell Knight's greatsword at the carry: a thing thrown or shot at its front while it stands or walks is struck down
// on the flat (not again for two seconds), and the far wave of fire answers at once. Shoot at its back, or be ready to jump.
const HK = 1.3;   // the Hell Knight is painted this much bigger than his old self (tools/art/foes/_hellknight.mjs): his reaches grow with him
const swat = (e, a, F) => {
  if ((e.state !== 'idle' && e.state !== 'move') || !a.thrown || a.el || a.quiet || !fromFront(e, F) || e.t < (e.swatT || 0)) return false;
  e.swatT = e.t + 120; e.cd = 0; e.far = 1; F.sfx('tick'); F.spawnFx('spark', e.x + e.face * 18, e.y - 52); return true;
};

// ---- moves written as scores (_beats.js)
const KNEEL = [['stuck', 'attack', 46, { f: 7 }]];   // the greatsword is in the floor and he on one knee over it
const BURN = [['bristle', 'crouch', 28, { f: 0, tell: 'heavy', face: 1 }], runs('burn', 'move', 44, 3.5, { hit: [-6, -24, 32, 24], past: 66, go: (e, F, t) => { if (t % 5 === 0) F.spawnFx('flame', e.x - e.face * 12, e.y - 2); } }), ['skid', 'land', 10, { f: 1 }]];
const HORNED = [['dazed', 'hurt', 72, { f: 1 }]];   // its horns are in the wall
const BEAR = [['lean', 'sweep', 22, { f: 1, tell: 'glint', face: 1 }], runs('bear', 'move', 30, 3, { past: -72 })];   // the tall one can cross a floor when it cares to, and swings as it arrives
const WRAP = [['spent', 'sweep', 58, { f: 6 }]];   // twice, and it must gather all that chain in again
const BREATHLESS = [['spent', 'idle', 64]], SPEWED = [['spent', 'bump', 54, { f: 5 }]], GUTTERED = [['spent', 'idle', 52]];
const CRASHED = [['stuck', 'land', 50, { f: 1 }]];

export default family('demons', 'The Infernal', scored({
  imp: {
    name: 'Imp', areas: ['lab', 'keep', 'spire', 'foundry'], hp: 12, atk: 7, def: 0, xp: 8, gold: [1, 4], w: 7, h: 18, fly: true, spawn: 'air', first: 'move', rest: 'move', touch: 0.4, ...PIT, resist: ['dark'],
    shots: { hellball: { n: 2, angles: true, dur: 3 } },
    // flits about above his head, cackling; draws a fist back over its shoulder while the fire gathers in it, and throws
    think(e, F) {
      if (e.state === 'attack') { brake(e, 0.88); if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 2.4); missile(e, F, 'hellball', { x, y, vx, vy, r: 4, parry: true }); F.sfx('shot'); } done(e, F, Math.round(F.rnd(80, 130)), 'move'); return; }
      F.face(e);
      const side = e.side || (e.side = F.rnd() < 0.5 ? -1 : 1); if (e.t % 160 === 0) e.side = -side;
      hover(e, F, F.p.x + side * (60 + Math.sin(e.t * 0.023) * 24), F.p.y - 78 + Math.sin(e.t * 0.041) * 10, 0.08, 1.6);
      if (e.cd <= 0 && F.seen(e) && Math.abs(F.dx(e)) > 24) go(e, F, 'attack');
    },
    hurtThink: (e) => brake(e, 0.9),
  },
  hellknight: {
    name: 'Hell Knight', areas: ['keep', 'spire'], pay: 0.8, hp: 27, atk: 16, def: 4, xp: 36, gold: [6, 16], w: 13, h: 76, spawn: 'edge', armour: true, touch: 0.5, rare: 0.4, weak: ['holy', 'ice', 'crush'], resist: ['fire', 'dark', 'slash', 'stab'],
    shots: { wave: { n: 4, dur: 3 } },
    // black plate on a body of coals; it does not flinch while it swings. The greatsword goes up behind the helm, comes
    // down in a full arc, and where it bites the floor a wave of fire runs on along it
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      // the burning stride (seldom, from mid-room): the sword held up behind the helm through a long crimson breath,
      // then it crosses the floor in one rush with the blade coming down as it arrives; the fire runs on from where it
      // bites. The rush itself does not hurt: be clear of the sword's fall and jump the wave, then it is slow to lift.
      if (e.state === 'onrush') {
        if (!e.strode) { e.strode = 1; F.sfx('dash'); if (F.lunge(e, 4.2, 15, { dec: 0.96, tint: 'ghostR' })) { e.mv.after = (q) => { q.state = 'attack'; q.st0 = q.t; q.anim = 'attack'; q.at = frameAt(q, F, 5); q.fired = 0; }; return; } }
        e.state = 'attack';
      }
      if (e.state === 'attack') {
        blow(e, F);
        if (once(e, F) === 0) { e.far = 0; F.sfx('swingHeavy'); F.shake(5); const x = e.x + e.face * Math.round(66 * HK); crawl(e, F, 'wave', x, e.face * 2.6, { up: 12, r: 8, life: 90 }); F.debris(x, e.y - 4, 6, ['#1c1222', '#3a2030', '#f47a18', '#ffd84a']); }
        // under half his life he does not kneel after the first: it is dragged straight up again behind the helm, and only then
        if (F.done(e)) { if (!e.twice && e.hp < e.hpMax * 0.5 && dx < 80 * HK && level(e, F, 40)) { e.twice = 1; F.face(e); go(e, F, 'attack'); F.telegraph(e, 'heavy', 28, { hold: false }); return; } e.twice = 0; go(e, F, 'idle'); e.cd = 74; begin(e, F, KNEEL); } return;
      }
      if (e.cd <= 0 && dx < 64 * HK && level(e, F, 40)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 84 * HK && dx < 190 && level(e, F, 24) && F.seen(e) && e.t >= (e.strT || 0) && F.rnd() < 0.04) { F.face(e); go(e, F, 'onrush', 'attack'); e.at = frameAt(e, F, 2); e.strode = 0; e.strT = e.t + 360; F.telegraph(e, 'heavy', 24, { tip: [5, -83, 60, 39] }); return; }
      if (e.cd <= 0 && dx < 200 && level(e, F, 24) && F.seen(e) && (e.far || F.rnd() < 0.02)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, Math.round(50 * HK));
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { armoured: true, busy: 'onrush', guard: (q) => swat(q, a, F) }),
  },
  hornbrute: {
    name: 'Horned Brute', areas: ['foundry', 'keep'], hp: 56, atk: 15, def: 2, xp: 30, gold: [3, 12], w: 12, h: 52, spawn: 'edge', touch: 0.5, rare: 0.3, weak: ['ice', 'holy', 'stab'], resist: ['fire', 'crush'],
    shots: { quake: { n: 4, dur: 4 } },
    // a bull of the pit on two legs. Near, it lifts both fists over the horns and pounds the floor: the ground cracks open
    // both ways. Further off, it drops its head, snorts, and rushes him
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        if (once(e, F) === 0) { F.sfx('slam'); F.shake(7); for (const d of [-1, 1]) crawl(e, F, 'quake', e.x + d * 22, d * 2.2, { up: 9, r: 7, life: 60 }); F.spawnFx('dust', e.x + e.face * 18, e.y, { front: true }); }
        if (active(e, F)) F.strike(e, [6, -30, 30, 30]);
        done(e, F, 100); return;
      }
      if (e.state === 'rush') {
        blow(e, F); const f = F.frame(e); if (f === 1 && (e.paw = (e.paw || 0) + 1) < 20) { e.at--; if (e.paw % 6 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y); return; } if (f > 1) e.paw = 0;
        if (f >= 2 && f <= 5) { if (!F.walk(e, 3.2)) { F.shake(5); F.sfx('thud'); go(e, F, 'idle'); e.cd = 40; begin(e, F, HORNED); return; } if (e.t % 8 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y, { front: false }); }
        done(e, F, 110); return;
      }
      if (e.cd <= 0 && near(e, F, 62, 34)) { F.face(e); F.sfx('groan'); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx > 90 && dx < 220 && level(e, F, 24) && F.seen(e)) { F.face(e); F.sfx('groan'); F.telegraph(e, 'heavy', 34, { hold: false }); return go(e, F, 'rush'); }
      stroll(e, F, 50);
    },
  },
  temptress: {
    name: 'Temptress', areas: ['keep', 'spire'], hp: 30, atk: 10, def: 1, xp: 22, gold: [4, 14], w: 7, h: 52, spawn: 'edge', touch: 0.3, weak: ['holy'], resist: ['fire', 'dark', 'blood'],
    shots: { charm: { n: 4, dur: 5 } },
    // walks as if the castle were hers. She blows him a kiss: it drifts after him and, if it reaches him, it hurts and
    // draws him in to her. When he gets close she is gone in a swirl of her own hair and stands somewhere else
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        if (once(e, F) >= 0) {
          const [x, y] = from(e, F), [ax, ay] = at(e, F, x, y, 1.3); e.pair = !e.pair;   // one kiss straight at him; the next time two, over him and under, that close on him slowly: go through between
          for (let i = e.pair ? 0 : -1; i <= 1; i += 2) { const vx = ax, vy = ay + i * 0.8, s = missile(e, F, 'charm', { x, y: -150, vx: 0, vy: 0, g: 0, ghost: true, pierce: true, r: 1, life: 200 });
          s.dmg = 0; s.gx = x; s.gy = y; s.wx = vx; s.wy = vy; s.who = e;
          s.think = (q, FF) => {
            const a = Math.atan2(FF.p.y - 30 - q.gy, FF.p.x - q.gx), v = Math.hypot(q.wx, q.wy); q.wx += Math.cos(a) * 0.05; q.wy += Math.sin(a) * 0.05; const n = Math.hypot(q.wx, q.wy) || 1; q.wx *= v / n; q.wy *= v / n;
            q.gx += q.wx; q.gy += q.wy + Math.sin(q.t * 0.15) * 0.3; q.x = q.gx; q.y = -150;
            if (FF.solid(q.gx, q.gy)) { q.dead = true; return; }
            if (touches(FF, q.gx, q.gy, 5) && FF.p.inv <= 0) { const her = q.who.x; FF.hurt(FF.st(q.who).atk, FF.p.x + Math.sign(FF.p.x - her || 1) * 30); FF.sfx('squelch'); q.dead = true; }
          };
          s.draw = (ctx, q, sx, sy, FF) => FF.drawFrame(ctx, q, q.frames[Math.floor(q.t / q.dur) % q.frames.length], sx, sy + (q.gy - q.y), false, null); }
          F.sfx('cast');
        }
        done(e, F, 110); return;
      }
      if (e.state === 'vanish') {
        if (F.done(e)) { // somewhere across the floor from him, on a floor
          let x = null; for (const d of [F.rnd() < 0.5 ? -1 : 1, 1, -1]) for (const r of [130, 100, 160]) { const tx = F.p.x + d * r, f = F.floorAt(tx, F.p.y - 30, F.p.y + 30); if (x === null && f !== null && tx > 20 && tx < F.G.rw - 20 && !F.wallAt(tx, f, 7, 50)) { x = tx; e.y = f; } }
          if (x !== null) e.x = x; F.face(e); go(e, F, 'appear'); F.sfx('cast');
        }
        return;
      }
      if (e.state === 'appear') { e.harmless = false; done(e, F, 30); return; }
      e.harmless = false;
      if (e.cd < 60 && dx < 44 && level(e, F, 40)) { if ((e.gone = (e.gone || 0) + 1) > 2) { e.gone = 0; e.cd = 40; if (begin(e, F, BREATHLESS)) return; } e.harmless = true;   // twice she is not there; the third time she has no breath for it
        return go(e, F, 'vanish'); }
      if (e.cd <= 0 && dx < 200 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      if (dx < 90) { if (e.state !== 'idle') go(e, F, 'idle'); F.face(e); return; }
      stroll(e, F, 110);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { guard: (q) => q.state === 'vanish' && F.frame(q) > 1 }),
  },
  firefiend: {
    name: 'Fire Fiend', flame: { rate: 0.5, embers: 0.08, cap: 18, at: [[9, -53, 2], [4, -44, 4], [-2, -30, 4], [4, -18, 8]] }, areas: ['foundry', 'spire'], hp: 44, atk: 13, def: 1, xp: 28, gold: [4, 12], w: 11, h: 54, spawn: 'edge', touch: 0.6, rare: 0.4, bloodless: true, bits: ['#3a1a22', '#a8401c', '#f47a18', '#ffd84a'], weak: ['ice', 'holy'], immune: ['fire'], resist: ['blood'],
    shots: { wisp: { n: 3, dur: 4 } },
    // a burning thing that drifts on a skirt of its own flame. Near, its whip of fire cracks out level; further off it
    // cups a flame in its hand and lets it go, and the flame wanders after him
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('swingHeavy'); if (done(e, F, 60)) { if (!e.twice && dx < 90 && F.dx(e) * e.face < 0) { e.twice = true; F.face(e); return go(e, F, 'attack'); } e.twice = false; begin(e, F, GUTTERED); } return; }   // he has got behind it: the whip comes round after him, once; then it burns low
      if (e.state === 'cast') { if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'wisp', { x, y, vx: e.face * 1.2, vy: -1.2, home: 0.06, r: 5, life: 200, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('cast'); } done(e, F, 120); return; }
      if (e.cd <= 0 && dx < 78 && level(e, F, 34)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && dx < 240 && F.seen(e)) { F.face(e); return go(e, F, 'cast'); }
      stroll(e, F, 60);
    },
  },
  gremlin: {
    name: 'Gremlin', areas: ['foundry', 'lab', 'clock'], hp: 10, atk: 6, def: 0, xp: 6, gold: [0, 4], w: 6, h: 18, spawn: 'edge', touch: 0.4, weak: ['holy', 'storm'], resist: ['fire'],
    shots: { spanner: { n: 4, dur: 3 } },
    // the pit's mechanic: scampers in, hurls a spanner end over end at him, and scampers off again to fetch another
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { if (once(e, F) >= 0) { const [x, y] = from(e, F), vx = e.face * 2.6; missile(e, F, 'spanner', { x, y, vx, vy: Math.max(-4.5, Math.min(-1, lob(F.p.x - x, F.p.y - 26 - y, vx, 0.14))), g: 0.14, r: 4, parry: true, life: 120 }); F.sfx('swing'); } if (F.done(e)) { go(e, F, 'back', 'move'); e.cd = 70; } return; }
      if (e.state === 'back') { if (!away(e, F, 2) || since(e) > 36) go(e, F, 'idle'); return; }
      if (e.cd <= 0 && dx > 50 && dx < 170 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, 1.9, 60)) { if (e.state !== 'move') go(e, F, 'move'); } else if (dx < 50) { e.face = -Math.sign(F.dx(e) || 1); F.walk(e, 1.9); if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); }
    },
  },
  homunculus: {
    name: 'Homunculus', areas: ['lab'], hp: 10, atk: 6, def: 0, xp: 6, gold: [0, 3], w: 6, h: 22, spawn: 'edge', touch: 0.4, weak: ['fire', 'holy'], resist: ['dark', 'blood'],
    // a little grown man out of a jar, all head, with a shard of the jar for a knife. It sidles up, stabs twice, and hops
    // back out of reach
    think(e, F) {
      if (e.state === 'attack') { if (F.frame(e) === 1 && since(e) < 20) { e.at = 5; return; } blow(e, F); if (once(e, F) >= 0) F.sfx('stab'); if (F.done(e)) { F.jump(e, 2.6, -e.face * 1.8); go(e, F, 'hop', 'idle'); e.cd = 60; } return; }
      if (e.state === 'hop') { if (e.ground && since(e) > 4) go(e, F, 'idle'); return; }
      if (e.cd <= 0 && near(e, F, 34, 24)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, e.cd > 0 ? 60 : 26);
    },
  },
  retortimp: {
    name: 'Retort Imp', areas: ['lab', 'foundry'], hp: 12, atk: 7, def: 0, xp: 8, gold: [1, 5], w: 6, h: 20, spawn: 'edge', touch: 0.4, weak: ['ice', 'holy'], resist: ['fire'],
    shots: { flask: { n: 4, dur: 3 }, spill: { n: 8, dur: 6 } },
    // an imp in goggles with a pack of flasks. It keeps its distance and lobs one: where it breaks, what was in it spreads
    // over the floor and catches fire
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') {
        if (once(e, F) >= 0) {
          const [x, y] = from(e, F), vx = e.face * Math.min(2.6, Math.max(1.2, dx / 50)), who = e;
          missile(e, F, 'flask', { x, y, vx, vy: Math.max(-4.5, lob(F.p.x - x, F.p.y - 4 - y, vx, 0.13)), g: 0.13, r: 3, life: 160, dmg: Math.ceil(F.st(e).atk * 0.5),
            onEnd: (q, FF) => { if (q.t > q.life || who.dead) return; const gy = FF.floorAt(q.x, q.y - 20, q.y + 30); if (gy !== null) { warned(who, FF, 'spill', q.x, gy, { live: [2, 6], up: 6, r: 11 }); FF.sfx('vial'); } } });
          F.sfx('swing');
        }
        done(e, F, 130); return;
      }
      if (e.state === 'back') { if (!away(e, F, 1.2) || since(e) > 40) go(e, F, 'idle'); return; }
      if (dx < 60 && e.cd < 90) { e.state = 'back'; e.st0 = e.t; play(e, F, 'move'); return; }
      if (e.cd <= 0 && dx < 200 && F.seen(e)) { F.face(e); return go(e, F, 'attack'); }
      stroll(e, F, 110);
    },
  },
  hellhound: {
    name: 'Hellhound', flame: { rate: 0.35, embers: 0.05, at: [[13, -24, 3], [4, -21, 5], [-2, -19, 3], [-20, -10, 1, 1]] }, areas: ['keep', 'foundry', 'spire'], hp: 26, atk: 11, def: 1, xp: 16, gold: [1, 6], w: 12, h: 26, spawn: 'edge', touch: 0.5, ...PIT, resist: ['dark'],
    // a lean dog with a mane of fire. It runs him down, gathers itself, and leaps at his throat
    think(e, F) {
      const dx = Math.abs(F.dx(e)); e.harmless = e.state === 'crouch' || e.state === 'land';
      if (e.state === 'crouch') { F.face(e); if (since(e) < 24) { e.at = 1; return; } if (F.done(e)) { F.jump(e, 3.6, e.face * Math.min(3.4, Math.max(1.6, dx / 22))); go(e, F, 'air'); F.sfx('jump'); } return; }
      if (e.state === 'air') { blow(e, F); if (e.ground && since(e) > 3) { go(e, F, 'land'); F.sfx('land'); } return; }
      if (e.state === 'land') { done(e, F, e.ran ? 24 : 54); return; }
      // first it goes clean through him along the floor, all fire (jump it); then it has turned and is at his throat; then it must blow a while
      if (e.cd <= 0 && !e.ran && e.ground && dx > 40 && dx < 170 && level(e, F, 20) && F.seen(e) && begin(e, F, BURN)) { e.ran = 1; e.cd = 4; return; }
      if (e.cd <= 0 && e.ground && dx < 120 && level(e, F, 40)) {   // (from under his feet too: it goes over him)
        e.ran = 0; F.face(e); F.sfx('groan'); F.telegraph(e, 'glint', 22, { hold: false }); return go(e, F, 'crouch'); }
      if (e.state === 'idle' || e.state === 'move') { if (toward(e, F, e.cd > 0 && dx < 80 ? 0.6 : 2.4, 30)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle'); }
    },
  },
  biledemon: {
    name: 'Bile Demon', areas: ['lab', 'foundry'], hp: 48, atk: 12, def: 1, xp: 24, gold: [2, 10], w: 13, h: 44, spawn: 'edge', touch: 0.6, rare: 0.3, weak: ['holy', 'slash', 'stab'], resist: ['fire', 'crush', 'blood'],
    shots: { bile: { n: 3, dur: 4 } },
    // a belly with a demon round it. The belly heaves, the head goes back, and it brings up its bile at him in lumps;
    // close to, it shoves him off with the belly
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { const j = once(e, F); if (j >= 0) { const [x, y] = from(e, F), n = e.near ? 3 - j : j, vx = e.face * (1.6 + n * 0.45); missile(e, F, 'bile', { x, y, vx, vy: -2.6 + n * 0.3, g: 0.12, r: 5, life: 120, dmg: Math.ceil(F.st(e).atk * 0.7) }); if (j === 0) F.sfx('squelch'); } if (done(e, F, 80)) { e.near = !e.near; begin(e, F, SPEWED); } return; }   // the lumps walk away from him, the next time toward him; then the belly hangs empty
      if (e.state === 'bump') { blow(e, F); if (active(e, F)) F.walk(e, 1.2); if (once(e, F) === 0) F.sfx('thud'); done(e, F, 60); return; }
      if (e.cd <= 0 && near(e, F, 40, 30)) { F.face(e); return go(e, F, 'bump'); }
      if (e.cd <= 0 && dx < 170 && F.seen(e)) { F.face(e); F.sfx('groan'); return go(e, F, 'attack'); }
      stroll(e, F, 40);
    },
  },
  pitgargoyle: {
    name: 'Pit Gargoyle', areas: ['keep', 'spire'], hp: 26, atk: 11, def: 3, xp: 22, gold: [2, 9], w: 10, h: 34, fly: true, spawn: 'place', touch: 0.5, bloodless: true, bits: ['#24202c', '#3c3846', '#5a5664', '#7e7a86'], weak: ['crush', 'heavy', 'holy', 'storm'], resist: ['slash', 'stab', 'fire', 'ice'],
    // a stone thing among the stone things. It sits until he comes near; then the stone cracks off it and it beats up into
    // the air and stoops on him, again and again, and when it tires it settles and is stone. As stone only a heavy blow
    // tells: anything else glances off
    init(e, F) { e.state = 'perch'; e.harmless = true; e.home = e.y; },
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'perch') { e.harmless = true; e.vx = e.vy = 0; if (since(e) > 50 && dx < 190 && Math.abs(F.dy(e)) < 120 && F.seen(e)) { F.face(e); go(e, F, 'wake'); F.sfx('creak'); F.debris(e.x, e.y - 20, 6, ['#3c3846', '#5a5664', '#7e7a86']); } return; }
      e.harmless = false; if (e.state === 'idle') go(e, F, 'move');
      if (e.state === 'wake') { if (F.done(e)) { go(e, F, 'move'); e.vy = -1.6; e.dives = 0; e.cd = 50; } return; }
      if (e.state === 'swoop') {
        blow(e, F); const [vx, vy] = at(e, F, e.x, e.y, 3.6, e.tx, e.ty); e.vx = vx; e.vy = vy; F.move(e);
        if (e.y >= e.ty - 3 || since(e) > 60 || F.solid(e.x, e.y + 3)) {   // it goes into the floor up to the wrists: hit it while it tugs
          const f = F.floorAt(e.x, e.y - 8, e.y + 24); e.dives++; e.cd = 44; e.vx = e.vy = 0; F.shake(3); F.sfx('thud'); F.spawnFx('dust', e.x - 10, f ?? e.y); F.spawnFx('dust', e.x + 10, f ?? e.y); go(e, F, 'move'); e.vy = -2; if (f !== null && begin(e, F, CRASHED)) { e.y = f; e.vy = 0; }
        }
        return;
      }
      if (e.state === 'aim') { brake(e, 0.7); F.move(e); if (since(e) > 28) { F.sfx('dash'); go(e, F, 'swoop'); } return; }
      if (e.state === 'land') { brake(e, 0.6); if (F.done(e)) { go(e, F, 'perch', 'idle'); e.vx = e.vy = 0; } return; }
      F.face(e);
      if (e.dives >= 3 && e.cd <= 20) { // down to the floor under it and still again
        const f = F.floorAt(e.x, e.y - 4, e.y + 220); if (f === null) { e.dives = 0; return; }
        F.fly(e, e.x, f, 0.12, 1.8); if (f - e.y < 4) { e.y = f; go(e, F, 'land'); F.sfx('land'); }
        return;
      }
      hover(e, F, F.p.x - e.face * 70, F.p.y - 90, 0.07, 1.5);
      if (e.cd <= 0 && F.seen(e) && Math.abs(F.dx(e)) < 120) { e.tx = F.p.x + F.clamp((F.p.vx || 0) * 12, -30, 30); e.ty = F.p.y - 6; const f = F.floorAt(e.tx, F.p.y - 20, F.p.y + 60); F.rune(e.tx, f ?? F.p.y, 44, { w: 26 }); F.telegraph(e, 'heavy', 28, { hold: false }); go(e, F, 'aim', 'move'); }
    },
    hit: (e, dmg, a, F) => { if (e.state === 'perch' || e.state === 'wake' || e.state === 'land') { if (a.cls !== 'heavy' && a.cls !== 'crush') return false; if (e.state === 'perch') { go(e, F, 'wake'); return; } } return onHit(e, dmg, a, F); },
    hurtThink: (e) => brake(e, 0.88),
  },
  chainfiend: {
    name: 'Chain Fiend', areas: ['keep', 'spire'], pay: 0.8, hp: 23, atk: 18, def: 3, xp: 42, gold: [6, 18], w: 13, h: 68, spawn: 'edge', armour: true, touch: 0.5, rare: 0.5, weak: ['holy', 'ice'], resist: ['dark', 'fire', 'slash'],
    // a gaoler of the pit, tall and slow, with a hook on a length of chain. Over the top it brings the hook down in front
    // of it; when he is close and on his feet it sweeps the chain along the floor, and he must jump it
    think(e, F) {
      const dx = Math.abs(F.dx(e));
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) { F.sfx('slam'); F.shake(6); F.spawnFx('dust', e.x + e.face * 70, e.y, { front: true }); } if (F.done(e)) { go(e, F, 'idle'); e.cd = 26; if (++e.two >= 2) { e.two = 0; e.cd = 88; begin(e, F, WRAP); } } return; }
      if (e.state === 'sweep') { if (F.frame(e) === 1 && since(e) < 20) { e.at = 9; return; } blow(e, F); if (once(e, F) === 0) F.sfx('swingHeavy'); if (F.done(e)) { go(e, F, 'idle'); e.cd = 26; if (++e.two >= 2) { e.two = 0; e.cd = 88; begin(e, F, WRAP); } } return; }
      e.two = e.two || 0; if (e.cd <= 0 && dx > 104 && dx < 200 && e.t > (e.borne || 0) && level(e, F, 24) && F.seen(e) && begin(e, F, BEAR)) { e.cd = 2; e.borne = e.t + 170; return; }
      if (e.cd <= 0 && dx < (Math.abs(F.dy(e)) > 6 ? 58 : 96) && level(e, F, 60)) { F.face(e); e.alt = !e.alt; const s = F.p.onGround !== false && e.alt; F.telegraph(e, s ? 'glint' : 'heavy', 24, { hold: false }); return go(e, F, s ? 'sweep' : 'attack'); }
      stroll(e, F, 70);
    },
    hit: (e, dmg, a, F) => onHit(e, dmg, a, F, { armoured: true, busy: 'sweep' }),
  },
}, onHit));
