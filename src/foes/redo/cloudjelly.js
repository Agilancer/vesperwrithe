// The Cloud Jelly, remade (painted by tools/art/foes/redo/sky/cloudjelly.mjs). As it did, it drifts till it is over his head, flickers, the floor under it is
// marked, and a bolt drops from it; the next time it comes down itself, slowly, its stings spread, and follows him as it comes. Then it hangs pale and
// empty at his knees. New:
//   knot    it draws off to one side, ties its threads round a ball of light, and sends that at him, straight and slow. Out of its line, or cut it
//   guard   it draws its threads up under it and shuts: one light blow glances off the cloud
import { own, play, rest, begin, set, slow, puff } from './_own.js';
const ORB = set('cloudjelly', 'orb', 4), POP = set('cloudjelly', 'pop', 3), ZAP = set('cloudjelly', 'zap', 3), LONG = 32;
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y, ceil = (F, y) => Math.max(y, F.G.cam.y + 36, 30), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
// the bolt: lengths of it laid end to end from the cloud to the floor
function column(e, F, x, y0, y1, life) {
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, life, r: 1, gx: x, gy: y0, gb: y1 }); s.dmg = 0; s.think = (q) => { q.x = q.gx; q.y = -150; };
  s.draw = (ctx, q, sx, sy, FF) => { const X = q.gx - (q.x - sx), top = q.gy - (q.y - sy), bot = q.gb - (q.y - sy), f = Math.floor(q.t / 2);
    ctx.save(); ctx.beginPath(); ctx.rect(X - 20, top, 40, bot - top + 1); ctx.clip(); for (let y = bot - 14, i = 0; y + 16 > top; y -= LONG, i++) FF.drawFrame(ctx, q, ZAP[(f + i) % 3], X, y, false, null); ctx.restore(); };
}
export default own('cloudjelly', {
  ring: 'knock', fell: 'hiss', lands: 'squelch', wide: 16, guard: { odds: 0.28, r: 60 }, low: (e) => e.state === 'spent' || e.state === 'rise',
  init(e) { e.cd = 14; e.side = Math.random() < 0.5 ? -1 : 1; },
  each(e, F) { e.liveCycle = true; e.harmless = e.state !== 'idle'; if (e.zt > 0) { e.zt--; F.strike(e, [-9, 0, 18, e.zl]); } },
  ev(e, F, v, x, y) {
    if (v === 'bolt') { const gy = Math.max(floorBy(F, e.x), e.y + 20); e.zl = gy - e.y; e.zt = 14; column(e, F, x, y, gy, 14); F.sfx('cast'); F.shake(3); return; }
    const dx = F.p.x - x, dy = F.p.y - 26 - y, r = Math.hypot(dx, dy) || 1; F.shoot(e, { x, y, vx: (dx / r) * 1.7, vy: (dy / r) * 1.7, r: 6, life: 170, parry: true, token: true, frames: ORB, dur: 4, dmg: F.st(e).atk, onEnd: (s) => puff(e, F, POP, s.x, s.y, { dur: 4 }) });
  },
  attack(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  knot(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  sink(e, F) { slow(e, F); F.move(e); if (F.done(e)) { play(e, F, 'drop'); e.vx = 0; e.vy = 0.6; } },
  drop(e, F) {
    const gy = floorBy(F, e.x); e.vx = F.clamp(e.vx + Math.sign(F.dx(e)) * 0.05, -1.1, 1.1); e.vy = Math.min(2.6, 0.6 + e.tm * 0.08); F.move(e);
    if (e.y >= gy - 3 || e.tm > 104) { e.y = Math.min(e.y, gy); e.vx = e.vy = 0; F.releaseToken(e); play(e, F, 'spent'); F.sfx('squelch'); for (const d of [-12, 12]) F.spawnFx('dust', e.x + d, gy); }
  },
  spent(e, F) { slow(e, F, 0.6); if (F.done(e)) play(e, F, 'rise'); },
  rise(e, F) { if (F.done(e)) { e.vy = -1.4; rest(e, F, F.irnd(50, 80)); } },
  shaken(e) { e.zt = 0; },
  free(e, F) {
    const p = F.p, dx = Math.abs(F.dx(e)), away = e.ncd <= 0, far = dx > 60; if (e.t % 400 === 0) e.side = -e.side; F.face(e);
    F.fly(e, away ? p.x + e.side * 92 : p.x + Math.sin(e.t * 0.015) * 24, ceil(F, p.y - (away ? 74 : 92)), far ? 0.05 : 0.03, far ? 1.7 : 0.9); clip(e, F, Math.abs(e.vx) > 0.5 ? 'move' : 'idle');
    if (e.cd > 0 || !F.seen(e)) return;
    if (away) { if (dx > 60 && dx < 150 && begin(e, F, 'knot', 'ranged', 200, F.irnd(480, 700))) return; if (e.ncd < -120) e.ncd = 90; else if (e.ncd <= 0) e.ncd--; return; }
    if (dx > 26) return;
    if (e.last === 'zap') { if (begin(e, F, 'sink', 'melee', 240)) { e.last = 'sink'; F.rune(e.x, floorBy(F, e.x), 40, { w: 30 }); } }
    else if (begin(e, F, 'attack', 'ranged')) { e.last = 'zap'; e.vx *= 0.3; F.rune(e.x + e.vx * 4, floorBy(F, e.x), 46, { w: 20 }); }
  },
});
