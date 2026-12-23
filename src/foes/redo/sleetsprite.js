// The Sleet Sprite, remade (painted by tools/art/foes/redo/frost/sleetsprite.mjs). As it did, it flits high over his head and shakes three
// flakes down on him. New:
//   skate   it comes down to the floor beside him, throws its arms back and holds its breath; then it is off along the flags at the height
//           of a knee, with the rime standing up behind it. Jump it
//   guard   it shuts its four panes round itself like a bud: one light blow rings on the glass
import { own, play, rest, begin, set, slow, puff } from './_own.js';
const FLAKE = set('sleetsprite', 'flake', 4), RIME = set('sleetsprite', 'rime', 4), OFF = 92, V = [0, 0, 0, 2, 4.6, 4.6, 4.6, 4.6, 4.2, 3.4, 1.8, 0.8, 0, 0];
export default own('sleetsprite', {
  ring: 'glint', fell: 'glint', lands: 'tick', wide: 8, guard: { odds: 0.3, r: 60, cd: [220, 320] },
  each(e) { e.harmless = e.state === 'light' || e.state === 'skate'; },
  ev(e, F, v, x, y) { const j = +v.slice(5); F.shoot(e, { x, y, vx: F.rnd(-0.3, 0.3), vy: 0.6 + j * 0.15, g: 0.012, r: 3, life: 160, token: true, frames: FLAKE, dur: 5, dmg: Math.ceil(F.st(e).atk * 0.5) }); },
  attack(e, F) { slow(e, F, 0.9); F.move(e); if (F.done(e)) rest(e, F, 78); },
  // down to the floor at a stone's throw from him, and it turns to face him
  light(e, F) {
    if (!e.side) { e.side = Math.sign(e.x - F.p.x) || 1; e.x0 = F.p.x; e.y0 = F.floorAt(F.p.x, F.p.y - 6, F.p.y + 40) ?? F.p.y; }
    const s = e.side, x = F.clamp(e.x0 + s * OFF, 24, F.G.rw - 24); F.fly(e, x, e.y0, 0.1, 3); F.face(e);
    if (Math.abs(e.y - e.y0) < 3 && Math.abs(e.x - x) < 8) { e.y = e.y0; e.vx = e.vy = 0; play(e, F, 'skate'); } else if (e.tm > 90) { e.side = 0; rest(e, F, 40); }
  },
  skate(e, F) {
    const k = F.frame(e), v = V[k] || 0; e.vy = 0; e.vx = e.face * v; if (v) { const x = e.x; F.move(e); if (Math.abs(e.x - x) < v * 0.4) { F.sfx('knock'); e.side = 0; e.hd = true; rest(e, F, F.irnd(70, 100)); return; } if (k > 3 && k < 10 && e.tm % 5 === 0) puff(e, F, RIME, e.x - e.face * 14, e.y, { dur: 5, token: true }); }
    if (F.done(e)) { e.side = 0; rest(e, F, F.irnd(70, 100)); }
  },
  shaken(e) { e.side = 0; },
  free(e, F) {
    const p = F.p; F.face(e); F.fly(e, p.x + Math.sin(e.t * 0.03) * 30, p.y - 96, 0.08, 1.6); const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround) { const f = F.floorAt(p.x, p.y - 6, p.y + 6), s = Math.sign(e.x - p.x) || 1, side = [s, -s].find((q) => F.floorAt(p.x + q * OFF, p.y - 6, p.y + 6) === f && !F.solid(p.x + q * OFF, p.y - 12) && !F.solid(p.x + q * OFF * 0.5, p.y - 12)); if (f !== null && side && begin(e, F, 'walk', 'melee', 240, F.irnd(480, 720))) { e.state = 'light'; e.tm = 0; e.side = side; e.x0 = p.x; e.y0 = f; return; } if (!side) e.ncd = 60; }
    if (Math.abs(F.dx(e)) < 40) begin(e, F, 'attack', 'ranged');
  },
});
