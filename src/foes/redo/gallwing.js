// The Gallwing, remade (painted by tools/art/foes/redo/portent6/gallwing.mjs): what hatches out of the Hellcoil's galls (../hellbrood.js calls it up, and tells it its side and its home). As it did, it keeps off to one side of him, brings its tail
// round under it, and lets a thorn go at him. New:
//   stoop   it comes over his head, stands on its tail in the air, and drops, sting first. Step aside: it goes into the floor to the last ring, and it has to heave to get it out
//   guard   back into the gall: shut up in its own wings. One light blow slides off it
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
import { shown, floorBy } from './_portents.js';
const VENOM = set('gallwing', 'venom', 18), OVER = 98, TIP = 5;   // how high over the floor it stops; and how far behind the middle of it the point hangs
export default own('gallwing', {
  ring: 'knock', fell: 'squeal', lands: 'squelch', wide: 11, guard: { odds: 0.26, r: 60 }, low: (e) => e.state === 'stuck',
  init(e, F) { e.side ??= 1; e.home ??= e.x; e.vy = -2; e.cd = e.side < 0 ? 64 : 110; e.ncd = F.irnd(260, 480); },
  each(e) { e.liveCycle = true; e.harmless = e.state !== 'idle'; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  free(e, F) {
    const p = F.p; F.face(e); e.vx *= 0.91; e.vy *= 0.91;
    F.fly(e, F.clamp(p.x + e.side * 116, e.home - 234, e.home + 234), p.y - 90 + e.side * 24 + 12 * Math.sin(e.t * 0.06), 0.18, 1.9);
    if (p.dead || e.cd > 0 || !F.seen(e)) return; const d = Math.abs(p.x - e.x), f = floorBy(F, p.x);
    if (e.ncd <= 0 && d < 170 && p.onGround && f !== null && Math.abs(p.x - e.home) < 234 && !F.solid(p.x, f - OVER - 30) && !F.solid(p.x, f - OVER) && begin(e, F, 'idle', 'melee', 240, F.irnd(300, 460), 'over')) return;
    if (d < 265 && begin(e, F, 'shoot', 'ranged', 90)) e.vx = e.vy = 0;
  },
  shoot(e, F) { slow(e, F, 0.8); if (F.done(e)) rest(e, F, 190); },
  ev(e, F, v, x, y) { if (v !== 'sting') return; const p = F.p, dx = p.x - x, dy = p.y - 28 - y, k = 3.3 / (Math.hypot(dx, dy) || 1), vx = dx * k, vy = dy * k; F.shoot(e, { x, y, vx, vy, r: 4, dur: 4, frames: shown(VENOM, 2, vx, vy), flip: vx < 0, parry: true, life: 150 }); F.sfx('swing'); },
  // up over him
  over(e, F) { const p = F.p, f = floorBy(F, p.x), x = p.x + e.face * TIP; if (f === null || p.dead || e.tm > 110) return rest(e, F, 50); e.vx = F.clamp((x - e.x) * 0.1, -3, 3); e.vy = F.clamp((f - OVER - e.y) * 0.1, -2.6, 2.6); F.move(e); if (Math.abs(p.x - e.x) > 16) F.face(e); if (Math.abs(e.x - x) < 9 && Math.abs(e.y - f + OVER) < 8) { e.spot = f; play(e, F, 'poise'); } },
  // it goes with him for the first of it, and then has chosen its place
  poise(e, F) { const p = F.p, x = p.x + e.face * TIP - e.x; e.vx = e.tm < 13 ? F.clamp(x * 0.12, -1.3, 1.3) : 0; e.vy *= 0.7; F.move(e); if (e.tm === 13) F.rune(e.x - e.face * TIP, e.spot, 24, { w: 12 }); if (F.done(e)) { e.vx = 0; e.vy = 1.5; F.trail(e, 16); play(e, F, 'stoop'); F.sfx('dash'); } },
  stoop(e, F) {
    e.vy = Math.min(6.4, e.vy + 0.5); const f = F.floorAt(e.x - e.face * TIP, e.y - 6, e.y + e.vy + 2);
    if (f !== null) { e.y = f; e.vx = e.vy = 0; F.releaseToken(e); F.sfx('stab'); F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x - 8, f); F.spawnFx('dust', e.x + 8, f); return play(e, F, 'stuck'); }
    e.vx = e.hd ? -e.face * 2.6 : 0; F.move(e); if (e.tm > 60) rest(e, F, 40);   // (off his head it glances to one side, where he can see it)
  },
  stuck(e, F) { e.vx = e.vy = 0; if (e.tm > 86) { F.debris(e.x - e.face * TIP, e.y - 2, 4, ['#8c7c60', '#64524c', '#94d65a']); play(e, F, 'pull'); } },
  pull(e, F) { e.vx = -e.face * 0.7; e.vy = -1.8; F.move(e); if (F.done(e)) rest(e, F, F.irnd(60, 110)); },
});
