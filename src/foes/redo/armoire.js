// The Armoire, remade (painted by tools/art/foes/redo/mimics/armoire.mjs). As it did, it is walked about corner by corner, shaking the floor,
// keeps a room's width off, throws its doors open and sends three hangers after him. New:
//   topple  it rocks back on its heels, further than a wardrobe should, and hangs there; and the whole of it comes down on its face. Walk off
//           from it, or be behind it. It has to get itself up again, and lies open to him while it does
//   guard   two sleeves come out of it and fold themselves across its doors: one light blow is lost on them
import { own, play, rest, begin, set } from './_own.js';
const HANGER = set('armoire', 'hanger', 6);
export default own('armoire', {
  poise: 0.2, ring: 'knock', fell: 'slam', lands: 'slam', wide: 30, guard: { odds: 0.28, r: 60 },
  each(e) { e.harmless = e.state === 'topple' || e.state === 'lying'; },
  ev(e, F, v, x, y) {
    if (v !== 'hangers') return; F.sfx('swing'); const p = F.p;
    for (let i = 0; i < 3; i++) { const t = 34 + i * 6, y0 = y - i * 6; F.shoot(e, { x, y: y0, vx: F.clamp((p.x + (i - 1) * 24 - x) / t, -3.6, 3.6), vy: (p.y - 20 - y0) / t - 0.04 * t, g: 0.08, r: 5, life: 140, parry: true, token: true, frames: HANGER, dur: 3, dmg: Math.ceil(F.st(e).atk * 0.7) }); }
  },
  hurl(e, F) { if (F.done(e)) rest(e, F, F.irnd(110, 160)); },
  topple(e, F) { if (F.done(e)) { const was = e.hd; play(e, F, 'lying'); e.hd = was; F.shake(5); F.debris(e.x + e.face * 34, e.y - 3, 8, F.st(e).bits); for (const d of [14, 34, 56]) F.spawnFx('dust', e.x + e.face * d, e.y); } },
  lying(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 68 && dy < 24 && begin(e, F, 'topple', 'melee', 200, F.irnd(420, 640))) return;
    if (e.cd <= 0 && d < 190 && F.seen(e) && begin(e, F, 'hurl', 'ranged')) return;
    const go = d < 80 ? -1 : d > 140 ? 1 : 0; if (go && !F.step(e, e.face * go * 0.25)) { if (e.anim !== 'walk') F.anim(e, 'walk'); if ((e.t & 15) === 0 && F.seen(e, 20)) { F.sfx('thud'); F.shake(1); } } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { bits: ['#2b1814', '#45271a', '#653c22', '#8a5a30'] });
