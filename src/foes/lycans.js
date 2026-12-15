// The lycans of the Gallowswood: men gone to wolves under the moon. They prowl upright and drop on to their hands to
// run him down; at a spring's length they crouch and leap with the claws out; close to, they sink back and rake a
// claw across him, or (the grey lycan) go in low and bite.
// The Moonhowler's howl brings the grey wolves out of the trees. A family module: see the contract at the top of
// src/foes.js. Art: tools/art/foes/lycans.mjs -> atlas foe_lycans.
import { family, go, since, once, blow, speedOf, toward, near } from './_elements.js';

const level = (e, F, d = 30) => Math.abs(F.dy(e)) < d;
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
// the hunter's day: far off it runs on all fours, near it prowls upright; a wall or a drop stops it
function hunt(e, F, stop, fast = 2.6, far = 110) {
  const dx = Math.abs(F.dx(e));
  if (dx > far) { if (e.state !== 'run') go(e, F, 'run'); if (!toward(e, F, fast, stop)) go(e, F, 'idle'); return; }
  if (toward(e, F, undefined, stop)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle');
}
// the spring: a crouch (the tell), the leap at where he is, the claws out all the way down, the landing
function spring(e, F, vy, vmax) {
  if (e.state === 'crouch') { if (F.done(e)) { F.face(e); F.jump(e, vy, e.face * Math.min(vmax, Math.abs(F.dx(e)) / 30 + 0.8)); go(e, F, 'air'); F.sfx('jump'); } return true; }
  if (e.state === 'air') { blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land'); F.sfx('land'); } return true; }
  if (e.state === 'land') { done(e, F, 50); return true; }
  return false;
}
function swipe(e, F) { if (e.state !== 'attack') return false; blow(e, F); if (once(e, F) === 0) F.sfx('swing'); done(e, F, 40); return true; }
// set on a bough to wait (a pack in the crowns, src/woods.js: placed with opt.perch): still, watching, till he passes
// under it; then it drops through the bough on to him, claws out, and the hunt goes on from where it lands
function perched(e, F) {
  if (!e.perch) return false;
  F.face(e); if (e.state !== 'idle') go(e, F, 'idle');
  const dx = Math.abs(F.dx(e)), dy = F.dy(e);
  if (!F.p.dead && dy > 40 && dy < 300 && dx < (e.perch.range || 64)) {
    e.perch = null; e.y += 4; e.ground = false; e.vy = 0.5; e.vx = e.face * F.clamp(dx / 30, 0.4, 2); go(e, F, 'air'); F.sfx('jump');
  }
  return true;
}
// the first sight of him: it stands and howls (once)
function sighted(e, F) { if (!e.howled && F.seen(e, -20) && level(e, F, 60)) { e.howled = true; F.face(e); go(e, F, 'howl'); return true; } return false; }

export default family('lycans', 'The Lycans', {
  lycan: {
    name: 'Gallowswood Lycan', areas: ['woods'], hp: 34, atk: 10, def: 1, xp: 16, gold: [2, 6], w: 11, h: 60, spawn: 'edge', touch: 0.5, weak: ['holy', 'fire', 'slash'], resist: ['dark'], reel: 4,
    think(e, F) {
      if (perched(e, F) || swipe(e, F) || spring(e, F, 4.4, 3.2)) return;
      if (e.state === 'howl') { if (once(e, F) === 0) F.sfx('groan'); done(e, F, 20); return; }
      if (sighted(e, F)) return;
      const dx = Math.abs(F.dx(e));
      // close to, it rakes; a stride further off (or one time in three) it goes in low with its teeth: the same state, the 'bite' animation and its own box
      if (e.cd <= 0 && near(e, F, 40, 30)) { F.face(e); return go(e, F, 'attack', F.rnd() < 0.33 ? 'bite' : 'attack'); }
      if (e.cd <= 0 && e.ground && dx >= 40 && dx < 58 && level(e, F, 30) && F.rnd() < 0.05) { F.face(e); return go(e, F, 'attack', 'bite'); }
      if (e.cd <= 0 && e.ground && dx > 60 && dx < 140 && level(e, F, 40) && F.seen(e)) { F.face(e); return go(e, F, 'crouch'); }
      hunt(e, F, 26);
    },
  },
  moonhowler: {
    name: 'Moonhowler', areas: ['woods'], hp: 70, atk: 13, def: 2, xp: 40, gold: [6, 14], w: 14, h: 74, spawn: 'edge', touch: 0.6, weak: ['holy', 'fire'], resist: ['dark', 'crush'], rare: 0.5, reel: 2, bits: ['#161837', '#2d355f', '#5e748e', '#c9cbc4'],
    think(e, F) {
      if (swipe(e, F) || spring(e, F, 5.2, 3.6)) return;
      // the howl calls the wolves: two at most at a time, out of the trees on either side of him
      if (e.state === 'howl') {
        if (once(e, F) === 0) { F.sfx('groan'); F.shake(3); const n = F.G.enemies.filter((o) => o.kind === 'wolf' && !o.dead).length;
          // each on dry, solid ground just off the screen on its side of him (never a stepping stone or a river's bed): the
          // nearest such place going outward, then inward
          const T = F.TILE, wet = (x) => (F.G.room.liquids || []).some((l) => l.kind === 'water' && !l.wade && x >= l.x0 * T && x < (l.x1 + 1) * T);
          for (let j = n; j < 2; j++) { const sd = j ? -1 : 1; for (const k of [0.6, 0.7, 0.8, 0.95, 0.5, 0.4, 0.3]) { const x = F.p.x + sd * F.G.ww * k; if (x < 16 || x > F.G.rw - 16 || wet(x)) continue;
            const y = F.floorAt(x, F.p.y - 80, F.p.y + 80, false); if (y !== null) { F.spawn('wolf', x, y, { lv: e.lv }); break; } } } }
        done(e, F, 60); return;
      }
      if (sighted(e, F)) return;
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 52, 36)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd <= 0 && e.ground && dx > 70 && dx < 170 && level(e, F, 60) && F.seen(e)) { F.face(e); return go(e, F, F.rnd() < 0.25 ? 'howl' : 'crouch'); }
      hunt(e, F, 34, 2.8);
    },
  },
  lycanwhelp: {
    name: 'Lycan Whelp', areas: ['woods'], hp: 14, atk: 7, def: 0, xp: 7, gold: [1, 3], w: 10, h: 26, spawn: 'edge', touch: 0.5, weak: ['holy', 'fire', 'slash'], reel: 8,
    // all fours always: it darts in, snaps and skips back out of reach
    think(e, F) {
      if (perched(e, F) || spring(e, F, 3.4, 2.6)) return;
      if (e.state === 'attack') { blow(e, F); if (once(e, F) === 0) F.sfx('stab'); if (F.done(e)) { F.face(e); F.jump(e, 2.4, -e.face * 2); go(e, F, 'skip', 'air'); e.cd = 50; } return; }
      if (e.state === 'skip') { if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land'); } return; }
      if (e.state === 'howl') { done(e, F, 20); return; }
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 30, 20)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd > 20 && dx < 60) { F.face(e); return; }
      if (toward(e, F, speedOf(e, F, 2.2), 20)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle');
    },
  },
});
