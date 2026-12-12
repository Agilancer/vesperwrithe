// The ghosts of the Gallowswood: the wisp that leads travellers off the road, the Wood Wraith that drifts through the
// trunks and wails, and the Hanged Shade with the rope still round its neck. A family module: see the contract at
// the top of src/foes.js. Art: tools/art/foes/wisps.mjs -> atlas foe_wisps.
import { family, go, since, once, blow, from, missile, at, hover, brake, near } from './_elements.js';

const HIDE = [-9999, -9999, 0, 0];
const gone = (e, F) => { e.box = HIDE; e.harmless = true; };
const here = (e) => { e.box = null; e.harmless = false; };
// a place beside him in the air, on the side it chooses, kept inside the room
function beside(e, F, dx, dy) { const s = F.rnd() < 0.5 ? -1 : 1, G = F.G; e.x = F.clamp(F.p.x + s * dx, 24, G.rw - 24); e.y = F.clamp(F.p.y + dy, 40, G.rh - 20); e.vx = e.vy = 0; F.face(e); }
const soft = (e, F) => brake(e, 0.85);

export default family('wisps', 'The Ghosts of the Wood', {
  willowisp: {
    name: "Will-o'-Wisp", areas: ['woods'], hp: 10, atk: 7, def: 0, xp: 7, gold: [0, 3], w: 6, h: 14, spawn: 'air', fly: true, ghost: true, touch: 0.8, bloodless: true,
    weak: ['holy', 'ice', 'wind'], resist: ['fire', 'dark'], immune: ['blood'], bits: ['#113a32', '#1f644c', '#3e9866', '#ccf2ac'],
    shots: { ember: { n: 4, dur: 3 } },
    hurtThink: soft,
    // it hangs off to one side of him; it flares (the tell) and streaks through where he was; then it gutters out and
    // comes back somewhere else beside him
    think(e, F) {
      const s = e.state;
      if (s === 'attack') { brake(e); if (F.done(e)) { const [vx, vy] = at(e, F, e.x, e.y - 10, 3.4); e.vx = vx; e.vy = vy; go(e, F, 'dash'); F.sfx('cast'); } return; }
      if (s === 'dash') { e.x += e.vx; e.y += e.vy; if (since(e) > 44) go(e, F, 'out'); return; }
      if (s === 'out') { brake(e); if (F.frame(e) >= 1) gone(e, F); if (F.done(e)) { beside(e, F, F.rnd(70, 110), -F.rnd(30, 70)); go(e, F, 'back'); } return; }
      if (s === 'back') { if (F.done(e)) { here(e); go(e, F, 'idle'); e.cd = F.irnd(50, 90); } return; }
      if (F.p.dead) { brake(e); return; }
      const side = e.x < F.p.x ? -1 : 1; hover(e, F, F.p.x + side * 80, F.p.y - 50, 0.06, 1.2); F.face(e);
      if (e.cd <= 0 && F.seen(e, -10)) go(e, F, 'attack');
    },
  },
  woodwraith: {
    name: 'Wood Wraith', areas: ['woods'], hp: 30, atk: 11, def: 0, xp: 17, gold: [2, 7], w: 9, h: 44, spawn: 'air', fly: true, ghost: true, touch: 0.4, bloodless: true, rare: 0.3,
    weak: ['holy', 'fire'], resist: ['dark', 'ice', 'slash', 'thrust'], immune: ['blood'], bits: ['#121430', '#222c56', '#3a5482', '#9fc4d0'],
    shots: { wail: { n: 4, dur: 4 } },
    hurtThink: soft,
    // it drifts at him through trunk and bank alike; close to, the long hand rakes; further off it wails, a ring of
    // sound going out from its mouth; and sometimes it is simply not there, and then it is behind him
    think(e, F) {
      const s = e.state;
      if (s === 'attack') { brake(e); if (once(e, F) >= 0) { const [x, y] = from(e, F); missile(e, F, 'wail', { x: e.x + e.face * 4, y: e.y - 40, r: 26, ghost: true, pierce: true, life: 16, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('groan'); } if (F.done(e)) { go(e, F, 'idle'); e.cd = F.irnd(60, 100); } return; }
      if (s === 'claw') { brake(e); blow(e, F); if (once(e, F) === 0) F.sfx('swing'); if (F.done(e)) { go(e, F, 'idle'); e.cd = 50; } return; }
      if (s === 'out') { brake(e); if (F.frame(e) >= 2) gone(e, F); if (F.done(e)) { beside(e, F, F.rnd(60, 90), -4); go(e, F, 'back'); } return; }
      if (s === 'back') { if (F.done(e)) { here(e); go(e, F, 'idle'); e.cd = 30; } return; }
      if (F.p.dead) { brake(e); return; }
      F.face(e); const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 34, 40)) return go(e, F, 'claw');
      if (e.cd <= 0 && dx < 130 && F.seen(e, -10)) return go(e, F, F.rnd() < 0.3 ? 'out' : 'attack');
      F.fly(e, F.p.x, F.p.y + 2, 0.03, 0.6); if (e.state !== 'move') go(e, F, 'move');
    },
  },
  gallowshade: {
    name: 'Hanged Shade', areas: ['woods'], hp: 22, atk: 9, def: 0, xp: 12, gold: [1, 6], w: 7, h: 40, spawn: 'air', fly: true, ghost: true, touch: 0.3, bloodless: true,
    weak: ['holy', 'fire', 'slash'], resist: ['dark', 'thrust'], immune: ['blood'], bits: ['#170c2a', '#311e4c', '#896ea8', '#c2b0d6'],
    shots: { noose: { n: 4, dur: 3 } },
    hurtThink: soft,
    // it walks the air at his height, feet trailing, keeping a rope's length off, and casts the noose end at him
    think(e, F) {
      if (e.state === 'attack') { brake(e); if (once(e, F) >= 0) { const [x, y] = from(e, F), [vx, vy] = at(e, F, x, y, 2.8, F.p.x, F.p.y - 34); missile(e, F, 'noose', { x, y, vx, vy, r: 5, home: 0.02, parry: true, life: 110 }); F.sfx('swing'); } if (F.done(e)) { go(e, F, 'idle'); e.cd = F.irnd(70, 110); } return; }
      if (F.p.dead) { brake(e); return; }
      F.face(e); const side = e.x < F.p.x ? -1 : 1;
      hover(e, F, F.p.x + side * 96, F.p.y - 6, 0.05, 0.9); if (e.state !== 'move' && Math.hypot(e.vx, e.vy) > 0.4) go(e, F, 'move');
      if (e.cd <= 0 && Math.abs(F.dx(e)) < 170 && F.seen(e, -10)) go(e, F, 'attack');
    },
  },
});
