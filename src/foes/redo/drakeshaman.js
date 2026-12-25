// The Ember Shaman, remade (painted by tools/art/foes/redo/drakes/drakeshaman.mjs). As he did, he keeps his distance; he puts the bone up over his head in both hands, says something to the fire in the
// cage of it, and drives it down on the stones; and where his man stood the floor glows, and then it is all fire, and ahead of him too if he was going somewhere. New:
//   scrape   the cage goes down on the floor behind him, and its fire with it; then it comes along the stones past his feet and leaves the fire running ahead of it. Leap it. There is little left in the cage
//            then, and he hangs on the bone and blows on it
//   guard    the mantle dragged round before him: one light blow is lost in the feathers
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const PIL = set('drakeshaman', 'pillar', 10), RUN = set('drakeshaman', 'run', 4), CIN = ['#f47a18', '#ffc23c', '#c83a0c'];
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const along = (s, F) => { if (s.t % 7 === 0) F.debris(s.x - s.vx * 3, s.y + 4, 1, CIN); if (F.floorAt(s.x, s.y - 10, s.y + 24) === null) s.life = Math.min(s.life, s.t + 2); };
// the glow in the floor, and then all of it at once: it can only hurt him from its fifth picture to its eighth. (The core strikes with where a thing IS: till then, and after, that is above the room.)
const LONG = 5, fire = (e, F, x, y) => F.shoot(e, { x, y: -150, gx: x, gy: y, ghost: true, pierce: true, token: true, frames: PIL, dur: LONG, life: LONG * 10 - 1, r: 13, think: (q) => { const f = Math.floor(q.t / LONG); q.x = q.gx; q.y = f >= 4 && f <= 7 ? q.gy - 36 : -150; }, draw: (ctx, q, sx, sy, FF) => FF.drawFrame(ctx, q, PIL[Math.min(9, Math.floor(q.t / LONG))], q.gx - (q.x - sx), q.gy - (q.y - sy), false, null) });
export default own('drakeshaman', {
  ring: 'thud', fell: 'groan', lands: 'thud', wide: 14, guard: { odds: 0.28, r: 62 }, steady: (e) => e.state === 'spent',
  each(e) { e.liveCycle = true; e.harmless = /^(attack|scrape|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'run') { F.shoot(e, { x, y: e.y - 7, vx: e.face * 2.7, vy: 0, r: 6, pierce: true, token: true, frames: RUN, dur: 4, life: 44, flip: e.face < 0, think: along }); F.sfx('candle'); return; }
    const p = F.p, gy = F.floorAt(p.x, p.y - 8, p.y + 60) ?? p.y, s = Math.sign(p.vx || 0); fire(e, F, p.x, gy); if (s) fire(e, F, p.x + s * 52, F.floorAt(p.x + s * 52, gy - 30, gy + 40) ?? gy); F.sfx('candle'); F.shake(2); void y;
  },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(130, 170)); },
  scrape(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 50) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d > 20 && d < 110 && dy < 16 && F.seen(e) && begin(e, F, 'scrape', 'melee', 200, F.irnd(420, 640))) return;
      if (d < 230 && F.seen(e) && begin(e, F, 'attack', 'ranged', 160)) return;
    }
    if (e.wall > 0) e.wall--; else if (d < 60 && e.cd < 80) { if (F.step(e, -e.face * 0.5) !== 0) e.wall = 90; clip(e, F, 'walk'); return; }
    clip(e, F, d > 120 && F.walk(e, F.st(e).speed || 0.3) ? 'walk' : 'idle');
  },
});
