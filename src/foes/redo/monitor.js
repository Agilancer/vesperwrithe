// The Pit Monitor, remade (painted by tools/art/foes/redo/drakes/monitor.mjs). As it did, it tastes the air and comes on low; before it the jaws, and as
// often it comes round and it is the tail; one who has got behind it has the tail at once, and from further off it runs at his shins (jump). New:
//   hawk    the pouch at its throat swells till it is as big as its head; and it coughs up what it had there, which lies where it falls and burns
//           his feet a while. Be gone from there, or cut it out of the air, or go over it
//   guard   it folds up behind its own tail: one light blow is turned on the scales
import { own, play, rest, begin, set, slow } from './_own.js';
const GLOB = set('monitor', 'glob', 4), POOL = set('monitor', 'pool', 5);
const lands = (e, F, x, y, dmg) => { const f = F.floorAt(x, y - 12, y + 16); if (f === null) return; F.sfx('squelch'); F.shoot(e, { x, y: f - 1, vx: 0, vy: 0, r: 9, life: 150, ghost: true, pierce: true, token: true, frames: POOL, dur: 7, dmg, think(s) { s.r = s.t < 8 || s.t > 138 ? -99 : 9; s.fr0 = 0; } }); };
export default own('monitor', {
  poise: 0.12, ring: 'knock', fell: 'hiss', lands: 'thud', wide: 26, guard: { odds: 0.28, r: 62 },
  init(e) { e.cd = 26; },
  each(e) { e.liveCycle = true; e.harmless = /^(rush|hawk|whip)$/.test(e.state); },
  ev(e, F, v, x, y) {
    if (v !== 'glob') return; const p = F.p, dmg = Math.ceil(F.st(e).atk * 0.6), d = F.clamp(Math.abs(p.x - x), 26, 120), n = 30, g = 0.16;
    F.shoot(e, { x, y, vx: e.face * (d / n), vy: (e.y - 4 - y) / n - (g * n) / 2, g, r: 5, life: 120, parry: true, token: true, frames: GLOB, dur: 4, flip: e.face < 0, dmg, onEnd: (s) => lands(e, F, s.x, s.y, dmg) });
  },
  attack(e, F) { slow(e, F); if (F.done(e)) rest(e, F, 142); },
  whip(e, F) { if (F.done(e)) { F.face(e); rest(e, F, 142); } },
  low(e, F) { if (F.done(e)) { play(e, F, 'rush'); e.x0 = F.p.x; } },
  rush(e, F) { const hit = F.step(e, e.face * 2.8); if (e.tm > 56 || hit || (e.x - e.x0) * e.face > 34) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 24) rest(e, F, 170); },
  hawk(e, F) { if (F.done(e)) rest(e, F, F.irnd(90, 130)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), behind = Math.sign(F.dx(e)) !== e.face;
    if (e.cd <= 0 && dy < 26) {
      if (behind && d < 66) { if (begin(e, F, 'whip')) e.face = -e.face; return; }
      if (d < 52) { if (begin(e, F, (e.turn = !e.turn) ? 'attack' : 'whip') && e.state === 'whip') e.face = -e.face; return; }
      if (e.ncd <= 0 && d > 70 && d < 170 && F.p.onGround && F.seen(e) && begin(e, F, 'hawk', 'ranged', 200, F.irnd(480, 700))) return;
      if (d > 80 && d < 170 && F.seen(e) && begin(e, F, 'low', 'melee', 200)) return;
    }
    if (behind && d < 64 && e.cd > 0 && (e.bh = (e.bh || 0) + 1) < 40) { if (e.anim !== 'idle') F.anim(e, 'idle'); return; } e.bh = 0;
    F.face(e); if (d > 34 && F.walk(e, F.st(e).speed || 0.45)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
