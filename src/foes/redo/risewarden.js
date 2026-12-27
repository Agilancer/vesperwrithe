// The Rise Warden, remade (painted by tools/art/foes/redo/soldiery/risewarden.mjs). He keeps the stair below him, and his distance.
//   attack  the stock at his cheek, a light on the bolt's head, held; loosed at your breast. Jump it, or strike it down. Then he winds
//           the bow again: go in now
// and two things of his own:
//   brace   both his bows: the first bolt at the height of your face, and he is down on his knee before it is past you, and the
//           second skims the flags. Duck and then jump, or one long jump for the pair of them
//   guard   swung at, he turns his back on you, and there is a shield on it; then he is off
// He looses only at what he can see and has a clear way to, and never from off the screen.
import { soldier, play, rest, close, level, swungAt, guard, dmgOf, set, drawAngled, clear, nose, whole, sgn } from './_soldiery.js';
const BOLT = set('risewarden', 'bolt', 16), V = 5.4;
const way = (e, F, up = 30) => { const x = e.x + e.face * 30, y = e.y - 50, dx = F.p.x - x, dy = F.p.y - up - y, d = Math.hypot(dx, dy) || 1; return [x, y, (dx / d) * V, (dy / d) * V]; };
const sees = (e, F) => clear(F, ...way(e, F), 0), same = (e, F) => F.p.onGround && Math.abs(F.dy(e)) <= 5;
const off = (e, F) => { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); if (play(e, F, 'walk', 'flee')) e.fleeT = F.irnd(28, 50); };
export default soldier('risewarden', {
  poise: 0.15, cd: [90, 120], guard: [36, 50], gcd: [220, 340],
  init(e) { e.cornered = 0; e.fleeT = 0; },
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 8); },
  lower(e, F) { if (Math.abs(F.dx(e)) > 70 || e.cornered > 0) return false; rest(e, F, Math.min(e.cd, 30)); off(e, F); return true; },
  free(e, F, B) {
    if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; }
    const adx = Math.abs(F.dx(e)); if (e.gcd <= 0 && swungAt(e, F, 0.7, 74) && guard(e, F, B)) return;
    if (adx < 90 && !(e.cornered > 0)) { off(e, F); return; }
    const see = adx <= 240 && level(e, F, 120, 80) && sees(e, F);
    if (adx > 240 || (!see && adx > 100 && e.cd <= 0)) { close(e, F, adx > 240 ? 230 : 96); e.want = 0; return; }
    if (e.state === 'walk') rest(e, F); F.face(e); e.want = 0;
    if (e.cd > 0 || !see || !F.seen(e, -10)) return;
    const own = e.ncd <= 0 && adx > 84 && same(e, F) && whole(e, F, adx + 12); if (!play(e, F, own ? 'brace' : 'attack')) return; e.cd = F.irnd(90, 120); if (own) e.ncd = F.irnd(280, 440);
  },
  each(e) { if (e.cornered > 0) e.cornered--; },
  flee(e, F) { if (e.t % 5 === 0) e.at--; if (e.bump || --e.fleeT <= 0) { if (e.bump) e.cornered = 60; F.face(e); rest(e, F, Math.min(e.cd, 12)); } },
  ev(e, F, v, x, y) {
    if (v === 'bolt' || v === 'high' || v === 'low') { if (!F.seen(e, 0)) return true; x = nose(e, F, x, y); const dx = F.p.x - x, dy = F.p.y - 30 - y, d = Math.hypot(dx, dy) || 1, aim = v === 'bolt' && dx * e.face > 0;
      F.shoot(e, { x, y, vx: aim ? (dx / d) * V : e.face * V, vy: aim ? (dy / d) * V : 0, g: 0, r: 3, set: BOLT, draw: drawAngled, stick: 90, parry: true, life: 200, dmg: dmgOf(e, F, aim ? 1.1 : 0.85) }); F.sfx('shot'); return true; }
    if (v === 'nut') { if (F.seen(e, 20)) F.sfx('knock'); return true; } if (v === 'off') { if (F.seen(e, 20)) F.sfx('shot'); return true; } return false;
  },
});
