// The Crystal Spider, remade (painted by tools/art/foes/redo/frost/crystalspider.mjs). As it did, it hangs from the vault on a thread until he
// walks beneath it, lets itself down on him and bites; cut from its thread it falls on its back. Afoot it stands up on its points and comes
// along the floor like a dropped plate, and wants its breath after. New:
//   prism   it sets its needles wide and brings the stone up over its head; a thin line shows where the light will go, and does not move again.
//           Then the light goes. Be off the line
//   guard   its needles shut round it like the halves of a geode: one light blow glances off
import { own, play, rest, begin, set } from './_own.js';
import { pays, open, lane } from '../_beats.js';
const RAY = set('crystalspider', 'ray', 10), THREAD = 'rd_crystalspider_s_thread_0', ANG = [-24, -12, 0, 12, 24], HX = 12;
export default own('crystalspider', {
  ring: 'glint', fell: 'glint', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 58 },
  init(e, F) { if (e.spawned === 'ceiling') e.hang = true; if (!e.hang) return; let a = null; for (let y = e.y - 18; y > e.y - 420 && y > 0; y -= 4) if (F.solid(e.x - e.face * HX, y)) { a = y + 4; break; } e.ay = a ?? e.y - 60; play(e, F, 'hang'); },
  each(e) { e.harmless = /^(spent|stuck)$/.test(e.state); e.liveCycle = true; },
  // struck on its thread, the thread parts: it comes down all at once, and on its back
  hit(e, dmg, a, F) { if (e.hang) { if (e.hp - dmg <= 0) { e.hang = false; return true; } e.hang = false; e.cut = 1; e.vy = 1; play(e, F, 'drop'); F.sfx('stab'); return true; } pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { if (v !== 'ray') return; const g = ANG[e.ga ?? 2] / 57.3, i = (e.ga ?? 2) * 2; F.shoot(e, { x, y, vx: e.face * Math.cos(g) * 5.6, vy: Math.sin(g) * 5.6, r: 4, parry: true, life: 72, frames: [RAY[i], RAY[i + 1]], dur: 3, flip: e.face < 0 }); F.light(x, y, { r: 70, a: 0.5 }); },
  hang(e, F) {
    e.vx = e.vy = 0; const f = F.floorAt(e.x, e.y + 4, e.y + 420);
    if (!e.going && Math.abs(F.dx(e)) < 48 && F.p.y > e.y && F.seen(e, 10)) { e.going = 1; F.rune(e.x, f ?? F.p.y, 40, { w: 24 }); F.telegraph(e, 'glint', 22, { hold: false }); F.sfx('tick'); }
    if (e.going && ++e.going > 24) { e.y += 4; if (!e.hd && F.strike(e, [-12, -16, 24, 22])) e.hd = true; if (e.y >= F.p.y - 12 || F.solid(e.x, e.y + 2)) { e.hang = false; play(e, F, 'drop'); F.sfx('jump'); } }
  },
  drop(e, F) { if (!e.ground) return; F.sfx('land'); if (e.cut) { e.cut = 0; F.shake(2); play(e, F, 'stuck'); } else rest(e, F, 8); },
  stuck(e, F) { if (e.tm > 40) rest(e, F, 20); },
  points(e, F) { if (F.frame(e) < 1) F.face(e); if (F.done(e)) { play(e, F, 'skitter'); e.x0 = F.p.x; F.sfx('dash'); F.trail(e, 40); } },
  skitter(e, F) { if (!F.walk(e, 3.2, true) || e.tm > 46 || (e.x - e.x0) * e.face > 44) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 36) rest(e, F, 24); },
  attack(e, F) { if (F.done(e)) rest(e, F, 60); },
  prism(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && e.ground) {
      if (e.ncd <= 0 && d > 56 && d < 200 && dy < 70 && F.seen(e) && begin(e, F, 'prism', 'ranged', 150, F.irnd(460, 700))) {
        const x = e.x + e.face * 18, y = e.y - 23, g = Math.atan2(F.p.y - 26 - y, Math.max(20, d - 18)) * 57.3; e.ga = ANG.reduce((b, a, i) => (Math.abs(a - g) < Math.abs(ANG[b] - g) ? i : b), 0); const r = ANG[e.ga] / 57.3; F.rune(x, y, 42, { to: [x + e.face * Math.cos(r) * 240, y + Math.sin(r) * 240] }); return; }
      if (d > 44 && d < 150 && dy < 24 && F.seen(e) && lane(e, F) && begin(e, F, 'points')) return;
      if (d < 38 && dy < 26 && begin(e, F, 'attack')) return;
    }
    if (d > 22 && F.walk(e, 1.1)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
  // the thread, a short length laid end to end from the vault down to the stone on its back
  under(ctx, e, sx, sy, F) { if (e.hang && e.ay !== undefined) for (let y = sy - (e.y - e.ay), b = sy - 30; y < b; y += 32) F.drawFrame(ctx, e, THREAD, sx - e.face * HX, Math.min(y, b - 1), false, null); },
});
