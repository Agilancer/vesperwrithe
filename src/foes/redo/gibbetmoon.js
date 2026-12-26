// The Gibbet Moon, remade (painted by tools/art/foes/redo/portent3/gibbetmoon.mjs). As it did, it goes to and fro before him with its chains behind it and nods its cold drop at him, three of them, spread; the
// third time one, that comes home to it. New:
//   reap     it stands off at the height of his breast, winds its irons in and leans back, farther and farther; and goes round, and flies past him like a sickle let go, and home again. Duck, twice. It does not
//            know which way is up then: it hangs on its head, its eye turning
//   guard    the dark of the moon: it shows its other side, and one light blow rings on it
import { portent, play, rest, begin, slow, sgn, floorBy } from './_portents.js';
const UP = 29, OFF = 104, PAST = 96;   // its feet over the floor (the lowest of the wheel is seven over them); how far from him it begins, how far past him it turns
export default portent('gibbetmoon', { frames: 'drop', n: 2, spread: [-0.23, 0, 0.23], trick: 'back', speed: 2.8, sound: 'ting' }, {
  ring: 'anvil', fell: 'clank', lands: 'anvil', wide: 17,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 200 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 340, F.irnd(420, 620))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) {
    const p = F.p, f = floorBy(F, p.x) ?? p.y; e.side ||= sgn(e.x - p.x); F.face(e); F.fly(e, p.x + e.side * OFF, f - UP, 0.16, 2.8);
    if (Math.abs(e.y - f + UP) < 6 && (Math.abs(e.x - p.x - e.side * OFF) < 12 || (e.tm > 50 && Math.abs(F.dx(e)) > 60))) { e.spot = f; e.vx = e.vy = 0; play(e, F, 'wind'); } else if (e.tm > 130) rest(e, F, 40);
  },
  wind(e, F) { slow(e, F, 0.7); e.spot ??= floorBy(F, e.x) ?? F.p.y; e.y += (e.spot - UP - e.y) * 0.2; if (!F.done(e)) return; e.leg = 0; e.vx = 0; e.to = F.p.x + e.face * PAST; play(e, F, 'reap'); },
  reap(e, F) {   // out past him, slower and slower, and the same way home
    e.leg ||= 0; e.to ??= e.x + e.face * PAST; e.vy = 0; if (e.spot != null) e.y += (e.spot - UP - e.y) * 0.3;
    const s = sgn(e.to - e.x) , left = Math.abs(e.to - e.x), v = Math.min(4.6, 1 + left * 0.075), w = F.solid(e.x + s * 22, e.y - 26); e.vx = e.vx * 0.72 + s * v * 0.28; if (!w) e.x += e.vx;
    if (left > 7 && !w && e.tm < 170) return; if (e.leg) { e.vx *= 0.3; play(e, F, 'dizzy', 'spent'); F.sfx('creak'); return; } e.leg = 1; e.hd = false; e.to = e.x + (w ? -s : -sgn(e.vx || s)) * (OFF + PAST - 16);
  },
  spent(e, F) { const f = e.spot ?? floorBy(F, e.x) ?? F.p.y; e.vx *= 0.88; e.vy = F.clamp((f - 15 - e.y) * 0.06, -0.8, 0.9); F.move(e); if (e.tm > 78) play(e, F, 'right'); },
  right(e, F) { e.vx = 0; e.vy = -0.8; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
