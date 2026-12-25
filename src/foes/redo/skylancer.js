// The Sky Lancer, remade (painted by tools/art/foes/redo/sky/skylancer.mjs). As he did, he hangs off to one side of his man at the height he means to come at, brings the lance down level, folds his
// wings and comes past him like a joust; then he wheels, and comes from the other side at the other height: at the breast (duck), at the knee (leap it). A wall takes his lance, and holds it. New:
//   mount    he climbs over his man with the lance hung straight down under him; the place is dark on the floor; and down he comes, all of him behind the point. Be off it: he has to get it out again
//   guard    the lance upright before him in both fists, his wings shut close: one light blow rings on it
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y, ceil = (F, y) => Math.max(y, F.G.cam.y + 84, 84), DUST = ['#4c3e58', '#7a6c84', '#a89cac'];
export default own('skylancer', {
  ring: 'clang', fell: 'groan', lands: 'slam', wide: 20, guard: { odds: 0.28, r: 70 }, steady: (e) => /^(stuck|planted)$/.test(e.state), low: (e) => e.state === 'planted',
  init(e) { e.cd = 20; },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|charge|stuck|mount|plunge|planted)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { const y = floorBy(F, F.p.x) - (e.low ? 2 : 24); e.vx *= 0.8; e.vy = (y - e.y) * 0.12; F.move(e); F.face(e); if (F.done(e)) { play(e, F, 'charge'); e.cx = F.p.x; e.cy = y; F.sfx('dash'); } },
  charge(e, F) {
    e.vx = e.face * Math.min(4.6, 2 + e.tm * 0.3); e.vy = (e.cy - e.y) * 0.1; const wall = F.solid(e.x + e.face * 52, e.y - 28) || F.solid(e.x + e.face * 14, e.y - 20); if (!wall) F.move(e);
    if (wall) { F.releaseToken(e); play(e, F, 'stuck'); e.vx = e.vy = 0; F.shake(3); F.sfx('thud'); F.debris(e.x + e.face * 50, e.y - 28, 5, DUST); }
    else if ((e.x - e.cx) * e.face > 104 || e.tm > 80) { e.low = !e.low; const n = e.pass ? F.irnd(60, 100) : 8; e.pass = !e.pass; rest(e, F, n); }
  },
  stuck(e, F) { e.vx = e.vy = 0; if (e.tm > 54) { e.low = !e.low; e.pass = false; rest(e, F, 40); } },
  // once the mark is set he hangs with the point of it plumb over the mark, whichever way he came
  mount(e, F) { const p = F.p, s = e.tm; if (s < 26) { e.tx = F.clamp(p.x + (p.vx || 0) * 4, p.x - 24, p.x + 24); e.ty = floorBy(F, e.tx); } if (s === 4) F.rune(p.x, floorBy(F, p.x), 34, { w: 26 }); const f = e.face; F.fly(e, e.tx - f * 6, ceil(F, e.ty - 74), 0.2, 4.4); e.face = f; if (s > 20) { const x = e.tx - f * 6, d = x - e.x; e.vx = 0; if (!F.solid(x, e.y - 30)) e.x += F.clamp(d, -3, 3); } if (F.done(e)) { play(e, F, 'plunge'); F.sfx('dash'); } },
  plunge(e, F) { e.vx = 0; e.vy = Math.min(7, 2.4 + e.tm * 0.7); const f = F.floorAt(e.x + e.face * 6, e.y - 4, e.y + e.vy + 2); if (f !== null && (f >= e.ty - 4 || F.solid(e.x + e.face * 6, f + 4))) { e.y = f; e.vy = 0; F.releaseToken(e); play(e, F, 'planted'); F.shake(4); F.sfx('slam'); F.debris(e.x + e.face * 8, f - 2, 6, DUST); return; } e.y += e.vy; if (e.tm > 60) rest(e, F, 40); },
  planted(e, F) { e.vx = e.vy = 0; if (e.tm > 56) { e.low = false; e.pass = false; rest(e, F, 50); } },
  free(e, F) {
    const p = F.p, y = floorBy(F, p.x) - (e.low ? 2 : 24), side = Math.sign(e.x - p.x) || 1; F.face(e);
    F.fly(e, p.x + side * 122, y + Math.sin(e.t * 0.05) * 3, 0.1, 2.4); const w = Math.abs(e.vx) > 0.8 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.ncd <= 0 && !e.pass && p.onGround && d < 160 && !F.solid(p.x, p.y - 96) && begin(e, F, 'mount', 'melee', 260, F.irnd(480, 720))) { e.tx = p.x; e.ty = floorBy(F, p.x); return; }
    if (d > 76 && Math.abs(e.y - y) < 14) begin(e, F, 'attack', 'melee', 220);
  },
});
