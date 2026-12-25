// The Plague Locust, remade (painted by tools/art/foes/redo/insects/locust.mjs). As it did, it comes with two or three more behind it: a cloud of them goes to and fro over his head, and one at a time they
// drop out of it, hang in the air a moment at his shins or at his face, and dart; the next is at the other height. New:
//   crouch  one comes down on the floor before him, draws its hind legs right up, shakes, and springs at his face: duck, or run in under it. It comes down all anyhow
//   guard   it shuts everything and drops: one light blow goes over it
import { own, play, rest, begin, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const under = (F, x = F.p.x) => F.floorAt(x, F.p.y - 4, F.p.y + 120) ?? F.p.y, up = (e, F, cd) => { rest(e, F, cd); e.y0 = e.y; };
export default own('locust', {
  ring: 'tick', fell: 'tick', lands: 'tick', wide: 6, guard: { odds: 0.16, r: 44 }, low: (e) => /^(crouch|spent)$/.test(e.state),
  init(e, F) {   // they come in a cloud: one brings two or three more behind it
    e.dir = e.x < F.p.x ? 1 : -1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6);
    if (!e.pup && e.zone) for (let i = 1, n = F.irnd(2, 3); i <= n; i++) F.spawn('locust', e.x - e.dir * (18 * i + F.irnd(0, 10)), e.y + F.rnd(-16, 16), { lv: e.lv, pup: true, dir: e.dir });
  },
  each(e) { e.liveCycle = true; e.harmless = /^(drop|attack|alight|crouch|spring|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  drop(e, F) { const ty = under(F) - (e.low ? 2 : 34); e.y += F.clamp(ty - e.y, -3, 3); F.face(e); if (Math.abs(ty - e.y) < 2 || e.tm > 50) play(e, F, 'attack'); },
  attack(e, F) { if (F.done(e)) { F.face(e); e.dir = e.face; play(e, F, 'dart'); F.sfx('dash'); F.trail(e, 16); } },
  dart(e, F) { e.x += e.dir * 3.6; if (e.tm > 44 || F.solid(e.x + e.dir * 10, e.y - 6)) up(e, F, F.irnd(40, 90)); },
  // down before him, to a floor it can stand on
  alight(e, F) { const f = F.floorAt(e.tx, e.ty - 14, e.ty + 8); if (f === null || e.tm > 100) { up(e, F, 30); return; } e.x += F.clamp(e.tx - e.x, -2.4, 2.4); e.y += F.clamp(f - e.y, -2.6, 2.6); if (Math.abs(e.tx - e.x) < 1 && Math.abs(f - e.y) < 1) { e.y = f; F.face(e); play(e, F, 'crouch'); } },
  crouch(e, F) { if (e.tm < 24) F.face(e); if (F.done(e)) { const d = Math.abs(F.dx(e)); play(e, F, 'spring'); e.vx = e.face * F.clamp(d / 21, 1.8, 4.2); e.vy = -4.3; F.sfx('jump'); F.spawnFx('dust', e.x, e.y); } },
  spring(e, F) {
    e.vy += 0.2; const nx = e.x + e.vx; if (!F.solid(nx + sgn(e.vx) * 7, e.y - 6)) e.x = nx; else e.vx = 0; const f = e.vy > 0 ? F.floorAt(e.x, e.y - 3, e.y + e.vy + 1) : null;
    if (f !== null) { e.y = f; e.vx = e.vy = 0; play(e, F, 'spent'); return; } e.y += e.vy; if (e.tm > 90) up(e, F, 60);
  },
  spent(e, F) { if (F.done(e)) up(e, F, F.irnd(50, 100)); },
  guard(e, F) { if (e.tm < 12) e.y = Math.min(e.y + 1.6, under(F, e.x) - 1); if (F.done(e)) up(e, F, Math.min(e.cd, 20)); },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx), foot = under(F);
    if (-dx * e.dir > 96 || F.solid(e.x + e.dir * 8, e.y - 6)) e.dir = -e.dir;
    e.x += e.dir * 1.6; e.y0 += F.clamp(foot - 86 - e.y0, -1.2, 1.2); e.y += F.clamp(e.y0 + Math.sin(e.t * 0.09 + e.ph) * 12 - e.y, -2.6, 2.6); e.face = e.dir; if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd > 0 || !F.seen(e, 0) || d < 50 || d > 120) return;
    if (e.ncd <= 0 && p.onGround) { const s = sgn(-dx), f = F.floorAt(p.x + s * 62, p.y - 12, p.y + 12); if (f !== null && !F.solid(p.x + s * 62, f - 8) && begin(e, F, 'walk', 'melee', 260, F.irnd(500, 800))) { e.state = 'alight'; e.tx = p.x + s * 62; e.ty = f; return; } }
    if (begin(e, F, 'walk', 'melee', 160)) { const G = F.G; G.locust = (G.locust || 0) + 1; e.low = G.locust & 1; e.state = 'drop'; }
  },
});
