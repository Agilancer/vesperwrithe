// The Ribcage Cur, remade (painted by tools/art/foes/redo/bones/bonehound.mjs). As it did, it runs at him low, gathers on its haunches and springs, and
// means to go clean past; it slides, comes round, and is up again at once, shorter and lower; and only after that one does it stand and pant. New:
//   fling   stood off from, it turns and worries one of its own ribs loose, and lets him have it, end over end at the height of his belly. Over it, or cut it
//   guard   its skull goes down behind its paws: one light blow knocks on it
import { own, play, rest, begin, set } from './_own.js';
const RIB = set('bonehound', 'rib', 8), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('bonehound', {
  ring: 'knock', fell: 'knock', lands: 'knock', wide: 14, guard: { odds: 0.24, r: 56 },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'leap' || e.state === 'pant'; },   // in the spring its jaws are the blow
  ev(e, F, v, x, y) {
    if (v !== 'rib') return;
    F.shoot(e, { x, y, vx: e.face * 3.1, vy: -0.35, g: 0.012, frames: RIB, dur: 3, r: 5, life: 90, parry: true, token: true, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * 0.8) });
  },
  leap(e, F) {
    const i = F.frame(e), again = e.again;
    if (!e.leapt) { if (i < 2) { if (i === 1 && e.tm < (again ? 20 : 24)) e.at = Math.min(e.at, 12); F.face(e); return; }   // it hangs on its haunches: the warning
      const d = Math.abs(F.dx(e)), T = again ? 20 : 27; e.leapt = 1; F.jump(e, again ? 2.5 : 3.4, e.face * F.clamp((d + 26) / T, 2, 3.4)); F.sfx('jump'); return; }
    if (!e.ground) { if (i > 3) e.at--; if (!e.hd && F.strike(e, [4, -26, 28, 22])) e.hd = true; return; }
    if (i < 4) { e.at = Math.max(e.at, F.an(e).dur.slice(0, 4).reduce((a, b) => a + b, 0)); F.spawnFx('dust', e.x, e.y); F.sfx('land'); }
    if (F.frame(e) === 4 && F.step(e, e.face * 1.6) === 0 && (e.tm & 3) === 0) F.spawnFx('dust', e.x - e.face * 8, e.y);
    if (!F.done(e)) return; e.leapt = 0; F.face(e);
    if (!again && Math.abs(F.dx(e)) < 120 && Math.abs(F.dy(e)) < 40) { e.again = 1; play(e, F, 'leap'); return; }
    e.again = 0; F.releaseToken(e); play(e, F, 'pant');
  },
  pant(e, F) { if (e.tm > 34) rest(e, F, F.irnd(24, 50)); },
  fling(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); e.again = 0; e.leapt = 0;
    if (e.cd <= 0 && d > 30 && d < 110 && dy < 40 && begin(e, F, 'leap')) return;
    if (e.ncd <= 0 && e.cd < 40 && d > 76 && d < 200 && dy < 24 && F.seen(e) && begin(e, F, 'fling', 'ranged', 170, F.irnd(420, 640))) return;
    const v = F.st(e).speed || 0.98;
    if (d > (e.cd > 10 ? 60 : 18)) {
      if (F.walk(e, v)) { clip(e, F, 'walk'); return; }
      const nx = e.x + e.face * (v + F.st(e).w + 1); if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) F.jump(e, 3.6, e.face * 1.2); clip(e, F, 'idle');
    } else if (d < 44 && e.cd > 10 && !F.step(e, -e.face * v * 0.7)) clip(e, F, 'walk'); else clip(e, F, 'idle');
  },
});
