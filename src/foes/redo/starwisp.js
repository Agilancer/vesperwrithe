// The Star Wisp, remade (painted by tools/art/foes/redo/frost/starwisp.mjs). As it did, it goes round him like a spark, draws itself
// small and bright, and darts straight through where he stood; three times, two short and one long, like the points of a star, and then it hangs
// burnt low where the last of them left it. New:
//   string  over his head it lets two seeds of light fall, one to each side of him, and a pale thread runs between them at the height of
//           his knees; it hums, and then it burns. Jump it, or walk out past a seed; or strike the wisp and it goes out
//   guard   it shuts its points about it: one light blow rings on them
import { own, play, rest, begin, set, slow, puff, glow } from './_own.js';
const SEED = set('starwisp', 'seed', 4), THREAD = set('starwisp', 'thread', 3), BLAZE = set('starwisp', 'blaze', 3), HALF = 46, KNEE = 15;
const lit = (e) => (s) => { if (e.dying || e.dead || e.state !== 'string') s.life = 0; };
export default own('starwisp', {
  ring: 'glint', fell: 'glint', lands: 'tick', wide: 7, guard: { odds: 0.28, r: 52 },
  init(e, F) { e.oa = F.rnd(0, 6.28); },
  each(e, F) { glow(e, F, e.x, e.y - 10, e.state !== 'guard' && e.state !== 'dim', /^(attack|dart|string)/.test(e.state)); e.harmless = e.state === 'string' || e.state === 'dim'; },
  ev() {},
  attack(e, F) {
    slow(e, F); F.face(e); if (!F.done(e)) return;
    const p = F.p, dx = p.x - e.x, dy = p.y - 30 - (e.y - 8), l = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, Math.abs(dx)) * 57.3; play(e, F, a > 54 ? 'dartdown' : a > 22 ? 'dartlow' : 'dart', 'dart'); e.vx = (dx / l) * 4.2; e.vy = (dy / l) * 4.2; F.sfx('dash');
  },
  dart(e, F) { F.move(e); const f = e.vy > 0 ? F.floorAt(e.x, e.y - 10, e.y + 1) : null; if (f !== null) { e.y = f; e.vy = 0; } if (e.tm > (e.leg === 2 ? 50 : 30) || e.y > F.p.y + 24) { e.leg = ((e.leg || 0) + 1) % 3; if (e.leg) play(e, F, 'attack'); else { F.releaseToken(e); play(e, F, 'dim'); } } },
  dim(e, F) { slow(e, F, 0.9); if (e.tm > 46) rest(e, F, F.irnd(90, 140)); },
  over(e, F) { const p = F.p; F.fly(e, p.x, p.y - 84, 0.16, 2.6); F.face(e); if (Math.abs(e.x - p.x) < 10 && Math.abs(e.y - p.y + 84) < 14) { e.sx = p.x; e.sy = F.floorAt(p.x, p.y - 6, p.y + 40) ?? p.y; play(e, F, 'string'); } else if (e.tm > 90) rest(e, F, 40); },
  string(e, F) {
    slow(e, F, 0.7); const k = F.frame(e), t = lit(e), y = e.sy - KNEE;
    if (e.tm === 2) { for (const s of [-1, 1]) puff(e, F, SEED, e.sx + s * HALF, y, { dur: 4, life: 60, think: t }); }
    if (e.tm === 10) for (let i = 0; i < 6; i++) puff(e, F, THREAD, e.sx - HALF + 8 + i * 15.2, y, { dur: 5, life: 34, think: t });
    if (k === 4 && !e.lit) { e.lit = 1; for (let i = 0; i < 6; i++) F.shoot(e, { x: e.sx - HALF + 8 + i * 15.2, y, r: 7, ghost: true, pierce: true, token: true, life: 10, frames: BLAZE, dur: 3, think: t }); }
    if (F.done(e)) { e.lit = 0; rest(e, F, F.irnd(90, 140)); }
  },
  shaken(e) { e.lit = 0; e.leg = 0; },
  free(e, F) {
    const p = F.p; e.oa += 0.025; F.fly(e, p.x + Math.cos(e.oa) * 70, p.y - 34 + Math.sin(e.oa) * 34, 0.12, 2); F.face(e); const w = Math.abs(e.vx) > 0.7 ? 'walk' : 'idle'; if (e.anim !== w && e.t % 8 === 0) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'ranged', 220, F.irnd(480, 720))) { e.state = 'over'; return; }
    begin(e, F, 'attack', 'melee');
  },
});
