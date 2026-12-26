// The Temptress, remade (painted by tools/art/foes/redo/demons/temptress.mjs). As she did, she walks as if the castle were hers, and blows him a kiss: one, straight at him, and the
// next time two, over him and under, that close on him slowly; where one finds him it hurts, and draws him in to her. Come close and she folds her wings about her and is
// not in them, and stands across the room; the third time she has no breath for it. New:
//   lash     she half turns from him with her skirts drawn aside, and her tail comes round along the floor. Leap it
//   guard    her wings shut before her like a door: one light blow is lost on it
import { own, play, rest, begin, set, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
const KISS = set('temptress', 'charm', 4), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const near = (F, x, y, r) => !F.p.dead && Math.abs(x - F.p.x) < 10 + r && y > F.p.y - 48 - r && y < F.p.y + r;
// it comes after him, beating, and is not to be hurried
function woo(s, F) {
  const p = F.p, a = Math.atan2(p.y - 30 - s.y, p.x - s.x), v = Math.hypot(s.vx, s.vy); s.vx += Math.cos(a) * 0.05; s.vy += Math.sin(a) * 0.05; const n = Math.hypot(s.vx, s.vy) || 1; s.vx *= v / n; s.vy *= v / n; s.y += Math.sin(s.t * 0.15) * 0.3;
  if (F.solid(s.x, s.y)) { s.dead = true; return; }
  if (near(F, s.x, s.y, 5) && p.inv <= 0) { F.hurt(F.st(s.who).atk, p.x + Math.sign(p.x - s.who.x || 1) * 30); F.sfx('squelch'); s.dead = true; }
}
export default own('temptress', {
  ring: 'step', fell: 'groan', lands: 'step', wide: 14, guard: { odds: 0.24, r: 60 },
  each(e) { e.liveCycle = true; const g = (e.state === 'vanish' && e.fi >= 2) || (e.state === 'appear' && e.fi < 2); e.untargetable = g; e.harmless = !FREE[e.state]; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v !== 'charm') return; const p = F.p, a = Math.atan2(p.y - 30 - y, p.x - x); e.pair = !e.pair;   // one straight at him; the next time two: go through between
    for (let i = e.pair ? 0 : -1; i <= 1; i += 2) { const s = F.shoot(e, { x, y, vx: Math.cos(a) * 1.3, vy: Math.sin(a) * 1.3 + i * 0.8, r: -99, dmg: 0, ghost: true, pierce: true, token: true, life: 200, frames: KISS, dur: 5, flip: false, think: woo }); if (s) s.who = e; }
  },
  attack(e, F) { if (F.done(e)) rest(e, F, 110); },
  lash(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  vanish(e, F) {
    if (!F.done(e)) return; const p = F.p; let x = null;   // somewhere across the floor from him, on a floor
    for (const d of [F.rnd() < 0.5 ? -1 : 1, 1, -1]) for (const r of [130, 100, 160]) { const tx = p.x + d * r, f = F.floorAt(tx, p.y - 30, p.y + 30); if (x === null && f !== null && tx > 20 && tx < F.G.rw - 20 && !F.wallAt(tx, f, 7, 50)) { x = tx; e.y = f; } }
    if (x !== null) e.x = x; F.face(e); play(e, F, 'appear');
  },
  appear(e, F) { if (F.done(e)) { e.untargetable = false; rest(e, F, 30); } },
  spent(e, F) { if (e.tm > 64) rest(e, F, 40); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd < 60 && d < 44 && dy < 40) { if ((e.gone = (e.gone || 0) + 1) > 2) { e.gone = 0; play(e, F, 'spent'); } else play(e, F, 'vanish'); return; }   // twice she is not there; the third time she has no breath for it
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d < 70 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'lash', 'melee', 190, F.irnd(420, 640))) return;
      if (d < 200 && F.seen(e)) { begin(e, F, 'attack', 'ranged'); return; }
    }
    clip(e, F, d > 110 && F.walk(e, F.st(e).speed || 0.5) ? 'walk' : 'idle');
  },
});
