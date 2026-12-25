// The Gilded Putto, remade (painted by tools/art/foes/redo/heads/putto.mjs). As it did, it hangs off to one side and over him; its eyes open, its wings go straight up, and it comes down across him
// giggling, turns over, and comes back the way it went. New:
//   sing    its cheeks fill, and it sings him three gilt notes, one after another, that drop to the floor and come skipping along it. Leap them, or strike them down. It is out of breath after
//   guard   both wings before its face: one light blow is lost in the feathers
import { own, play, rest, begin, set, hover, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const NOTE = set('putto', 'note', 4), ACROSS = [-8, -22, 18, 20];
export default own('putto', {
  ring: 'candle', fell: 'door', lands: 'slam', wide: 14, guard: { odds: 0.26, r: 56 }, low: (e) => e.state === 'spent',
  init(e, F) { e.ncd = F.irnd(120, 300); },
  each(e) { e.liveCycle = true; e.harmless = /^(rear|swoop|sing|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v !== 'note') return; const fy = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y; F.sfx('glint');
    F.shoot(e, { x, y, y0: y, y1: fy - 7, vx: e.face * 1.9, vy: 0, r: 4, frames: NOTE, dur: 6, life: 150, parry: true, stick: 30, token: true, dmg: Math.ceil(F.st(e).atk * 0.8),
      think: (s) => { const k = Math.min(1, s.t / 20), want = k < 1 ? s.y0 + (s.y1 - s.y0) * k * k : s.y1 - Math.abs(Math.sin((s.t - 20) * 0.15)) * 13; s.vy = want - s.y; } });
  },
  rear(e, F) { if (e.tm < 16) F.face(e); e.vx *= 0.8; e.vy = -0.5; F.move(e); if (F.done(e)) { play(e, F, 'swoop'); e.sx0 = e.x; e.sy0 = e.y; e.dir = e.face; e.dip = Math.max(30, F.p.y - 14 - e.y); F.sfx('dash'); } },
  swoop(e, F) {
    const t = e.tm / 54, nx = e.sx0 + e.dir * 190 * t, ny = e.sy0 + Math.sin(t * Math.PI) * e.dip;
    if (t >= 1 && !e.back) { e.back = true; F.face(e); play(e, F, 'rear'); return; }
    if (t >= 1 || F.solid(nx, ny - 10)) { e.back = false; e.vx = e.dir; e.vy = 0; rest(e, F, F.irnd(60, 110)); return; }
    e.x = nx; e.y = ny; if (!e.hd && F.strike(e, ACROSS)) e.hd = true;
  },
  sing(e, F) { F.face(e); slow(e, F, 0.85); F.move(e); if (F.done(e)) play(e, F, 'spent'); },
  // out of breath: it sinks to where he can reach it
  spent(e, F) { const f = F.floorAt(e.x, e.y - 4, e.y + 160) ?? e.y + 30; e.vx *= 0.9; e.vy = F.clamp((f - 16 - e.y) * 0.04, -0.6, 1.1); F.move(e); if (e.tm > 64) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    hover(e, F, 70 + Math.sin(e.t * 0.04) * 30, 60, 0.07, 1.4); const d = Math.abs(F.dx(e)); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 60 && d < 150 && begin(e, F, 'sing', 'ranged', 200, F.irnd(360, 560))) return;
    if (d > 60 && d < 130 && begin(e, F, 'rear', 'melee', 240)) e.back = false;
  },
});
