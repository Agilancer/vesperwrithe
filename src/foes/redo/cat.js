// The Menagerie Leopard, remade (painted by tools/art/foes/redo/beasts/cat.mjs). As it did, it creeps in low, goes down on its elbows and wriggles
// its haunches, and springs the whole gap to land on him; close to, it rakes at him; and then it lopes off to come round again. New:
//   rear    up on its hind legs with both paws over him, taller than he is; and down on him with all its weight. Go through under it, or back off
//   guard   sat back with a paw up: one light blow is batted aside
import { own, play, rest, begin, sgn } from './_own.js';
const lope = (e, F) => { F.releaseToken(e); e.cd = F.irnd(50, 100); play(e, F, 'run', 'away'); e.face = -sgn(F.dx(e)); };
const go = (e, F, v) => { if (F.walk(e, v)) return true; const nx = e.x + e.face * (v + F.st(e).w + 1); if (e.ground && F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 32)) { F.jump(e, 3.6, e.face * Math.max(1.2, v)); return true; } return false; };
export default own('cat', {
  ring: 'swing', fell: 'squeal', wide: 22, guard: { odds: 0.25, r: 54, cd: [260, 400] },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'rear'; }, init(e, F) { e.cd = F.irnd(20, 60); },
  gather(e, F) { if (F.frame(e) < 4) F.face(e); if (F.frame(e) >= 5 && e.ground) { F.face(e); F.jump(e, 5, F.clamp((F.dx(e) - e.face * 18) / 40, -4.4, 4.4)); play(e, F, 'leap'); F.sfx('jump'); } },
  leap(e, F) { if (!e.hd && F.strike(e, [0, -30, 32, 26], F.st(e).atk)) e.hd = true; if (e.ground && e.tm > 2) { F.spawnFx('dust', e.x, e.y); play(e, F, 'land', 'down'); } },
  down(e, F) { if (F.done(e)) { if (Math.abs(F.dx(e)) < 40) { F.face(e); play(e, F, 'swipe'); } else lope(e, F); } },
  swipe(e, F) { if (F.done(e)) lope(e, F); }, rear(e, F) { if (F.done(e)) lope(e, F); },
  away(e, F) { if (!go(e, F, 2.6) || e.tm > 44) rest(e, F); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    // its other way in: it pads right up to him, and stands up
    if (e.ncd <= 0 && e.cd < 50 && d < 130 && dy < 14 && F.p.onGround && !(e.noroom > F.G.tick)) {
      if (d < 56) { if (begin(e, F, 'rear', 'melee', 170, F.irnd(460, 700))) return; } else if (go(e, F, 1.2)) { if (e.anim !== 'walk') F.anim(e, 'walk'); e.cd = Math.max(e.cd, 1); return; }
      e.noroom = F.G.tick + 120;
    }
    if (d > 120 ? go(e, F, 0.9) : false) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
    if (dy > 70) return;
    if (e.cd < 30 && d < 40 && begin(e, F, 'swipe')) return;
    if (e.cd <= 0 && d > 50 && d < 180) begin(e, F, 'gather');
  },
});
