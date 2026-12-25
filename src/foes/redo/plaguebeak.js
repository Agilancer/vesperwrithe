// The Plague Beak, remade (painted by tools/art/foes/redo/heads/plaguebeak.mjs). As it did, it hangs off from him, brings its beak round to point at him, and comes down the line of it; where it finds
// stone it sticks, and has to work itself out. New:
//   doff    it takes its hat off to him: it spins over its head, and is thrown, level, at the height of his; it goes by, and comes back the way it went. Duck, twice; or strike it down, and the
//           mask is bald and does not know where to look
//   guard   the hat pulled down over its eyes: one light blow stops on the brim
import { own, play, rest, begin, set, hover, slow, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const HAT = set('plaguebeak', 'hat', 4), LV = [-66, -44, -22, 0, 22, 44, 66], T = 72;
const level = (e) => { const a = Math.atan2(Math.sin(e.th), Math.abs(Math.cos(e.th))) * 57.3; let b = 0; for (let i = 1; i < 7; i++) if (Math.abs(LV[i] - a) < Math.abs(LV[b] - a)) b = i; return b; };
const point = (e, F, s) => { const n = s + level(e); if (e.anim !== n) { const at = e.at, hd = e.hd; F.anim(e, n); e.at = at; e.hd = hd; } };
export default own('plaguebeak', {
  ring: 'knock', fell: 'knock', lands: 'thud', guard: { odds: 0.28, r: 56 }, low: (e) => e.state === 'spent',
  each(e) { e.liveCycle = true; e.harmless = /^(aim|stuck|doff|bare|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  steady: (e) => e.state === 'dive',
  aim(e, F) {
    slow(e, F, 0.7); F.face(e); e.th = Math.atan2(F.p.y - 28 - (e.y - 14), F.p.x - e.x); point(e, F, 'aim');
    if (e.tm > 26) { play(e, F, 'dive' + level(e), 'dive'); e.vx = Math.cos(e.th) * 4.4; e.vy = Math.sin(e.th) * 4.4; F.sfx('dash'); F.trail(e, 18); }
  },
  dive(e, F) {
    if (F.solid(e.x + Math.cos(e.th) * 16, e.y - 14 + Math.sin(e.th) * 16)) { play(e, F, 'stuck' + level(e), 'stuck'); e.vx = e.vy = 0; F.sfx('thud'); F.shake(2); F.debris(e.x + Math.cos(e.th) * 16, e.y - 14 + Math.sin(e.th) * 16, 4, ['#574848', '#7c6e5c']); { const a = LV[level(e)] / 57.3, cx = Math.cos(a) * sgn(Math.cos(e.th)), cy = Math.sin(a); for (let i = 0; i < 14 && F.solid(e.x + cx * 15, e.y - 14 + cy * 15); i++) { e.x -= cx; e.y -= cy; } } return; }   // as deep as the beak is drawn gone
    e.x += e.vx; e.y += e.vy; if (e.tm > 60) rest(e, F, F.irnd(50, 90));
  },
  stuck(e, F) { if (e.tm > 48) { rest(e, F, F.irnd(60, 100)); e.vx = -Math.cos(e.th) * 1.5; e.vy = -Math.sin(e.th) * 1.5; } },
  ev(e, F, v, x, y) {
    if (v !== 'hat') return; const f = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y, dir = e.face, x0 = x, to = f - 52; e.bareT = 0; F.sfx('swingHeavy');
    // out and home again along one level line, slowest where it turns
    e.hat = F.shoot(e, { x, y, vx: 0, vy: 0, r: 6, frames: HAT, dur: 3, life: T + 40, ghost: true, pierce: true, parry: true, token: true, dmg: F.st(e).atk,
      think: (s) => { const k = Math.min(1, s.t / 14); s.vx = x0 + dir * 62 * (1 - Math.cos((Math.min(s.t, T) / T) * Math.PI * 2)) * 1.02 - s.x; s.vy = y + (to - y) * k * k * (3 - 2 * k) - s.y; if (e.dying || e.dead) s.dead = true; if (s.t >= T) { s.home1 = 1; s.dead = true; } } });
  },
  doff(e, F) { if (e.tm < 34) { F.face(e); const f = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y; F.fly(e, F.p.x - e.face * 88, f - 34, 0.1, 1.6); } else slow(e, F, 0.8); if (F.done(e)) play(e, F, 'bare'); },
  bare(e, F) { slow(e, F, 0.8); const s = e.hat; if (!s || (s.dead && s.home1)) { play(e, F, 'don'); return; } if (s.dead) { F.debris(s.x, s.y, 5, ['#1c1a2c', '#3c2734', '#8c7454']); play(e, F, 'spent'); } },
  don(e, F) { slow(e, F, 0.8); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  spent(e, F) { const f = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y; e.vx = Math.sin(e.tm * 0.12) * 0.7; e.vy = F.clamp((f - 14 - e.y) * 0.05, -0.6, 1.1); F.move(e); if (e.tm > 78) play(e, F, 'don'); },
  shaken(e) { if (e.hat) e.hat.dead = true; e.hat = null; },
  free(e, F) {
    hover(e, F, 110, 60, 0.04, 1); const d = Math.abs(F.dx(e)); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 50 && d < 160 && begin(e, F, 'doff', 'ranged', 260, F.irnd(400, 620))) return;
    if (F.dist(e) < 200) { e.th = Math.atan2(F.p.y - 28 - (e.y - 14), F.p.x - e.x); if (begin(e, F, 'aim' + level(e), 'melee', 160)) { e.state = 'aim'; F.telegraph(e, 'glint', 24, { hold: false }); F.sfx('cast'); } }
  },
});
