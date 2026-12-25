// The Bloated Head, remade (painted by tools/art/foes/redo/heads/spithead.mjs). As it did, it hangs off from him and up; its cheeks fill, and what they are full of comes
// out: chin up, in a lob, and where that lands it lies a while; chin down, straight at him. New:
//   spew    it fills till it is nearly round, comes down level with his face, and lets go the lot in one stream. Down under it, or behind it; and it hangs there empty
//   guard   the back of its head to him, and its hair over that: one light blow
import { own, play, rest, begin, hover, set, slow, puff } from './_own.js';
import { pays } from '../_beats.js';
const BILE = set('spithead', 'bile', 2), POOL = set('spithead', 'pool', 6);
const pool = (e, F, x, y) => { const f = F.floorAt(x, y - 12, y + 12); if (f === null) return; F.shoot(e, { x, y: f - 7, vx: 0, vy: 0, r: 7, life: POOL.length * 6 - 1, frames: POOL, dur: 6, ghost: true, pierce: true, token: true, dmg: Math.ceil(F.st(e).atk * 0.5) }); };
export default own('spithead', {
  ring: 'thud', fell: 'groan', lands: 'squelch', wide: 12, guard: { odds: 0.3, r: 62 },
  each(e) { e.liveCycle = true; e.harmless = /^(spit|ball|spew|drained)$/.test(e.state); },
  hit(e, dmg, a, F) { if (e.state === 'drained') { const s = e.state; e.state = 'spent'; pays(e, F, dmg, a); e.state = s; return true; } },
  ev(e, F, v, x, y) {
    const p = F.p, dmg = F.st(e).atk; F.sfx('squelch');
    if (e.anim === 'spit') { const t = 40, g = 0.14; F.shoot(e, { x, y, vx: F.clamp((p.x + p.vx * 20 - x) / t, -3.2, 3.2), vy: (p.y - 4 - y) / t - (g * t) / 2, g, r: 4, life: 180, token: true, frames: BILE, dur: 5, dmg, onEnd: (s) => { if (s.t < s.life) pool(e, F, s.x, s.y); } }); return; }
    const a = Math.atan2(p.y - 30 - y, p.x - x); F.shoot(e, { x, y, vx: Math.cos(a) * 3.4, vy: Math.sin(a) * 3.4, r: 5, life: 110, parry: true, token: true, frames: BILE, dur: 5, dmg });
  },
  spit(e, F) { slow(e, F, 0.85); F.move(e); if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  ball(e, F) { slow(e, F, 0.85); F.move(e); if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  // it comes down to where its mouth is at the height of his, till it lets go; and is pushed back by what it spits
  spew(e, F) { const f = F.frame(e); if (f < 6) { const gy = F.floorAt(F.p.x, F.p.y - 30, F.p.y + 140) ?? F.p.y; e.vx *= 0.8; e.vy = F.clamp((gy - 27 - e.y) * 0.12, -1.8, 1.8); F.move(e); } else if (f > 6) { e.vx = -e.face * 0.5; e.vy = 0; F.move(e); } else slow(e, F, 0.4); if (F.done(e)) { F.releaseToken(e); play(e, F, 'drained'); } },
  drained(e, F) { slow(e, F, 0.8); F.move(e); if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  free(e, F) {
    hover(e, F, e.ncd <= 0 ? 74 : 110, 46, 0.05, 1.2); if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.ncd <= 0 && d > 40 && d < 92 && F.p.onGround && begin(e, F, 'spew', 'ranged', 200, F.irnd(480, 700))) return;
    if (d < 190) { if (begin(e, F, e.lobbed ? 'ball' : 'spit', 'ranged')) e.lobbed = !e.lobbed; }
  },
});
