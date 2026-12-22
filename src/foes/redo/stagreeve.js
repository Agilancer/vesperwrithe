// The Horn Reeve, remade (painted by tools/art/foes/redo/officers/stagreeve.mjs). He keeps the garrison's count, and he is slow,
// grand, and alone in his room.
//   reap    the great axe off his shoulder and round, level with your collar, as far as it ever went: under it, or out of it
// and two things of his own:
//   count   three times the haft on the flags; a notch of it lights for each, and a ring stands about its foot. On the third the
//           ring runs out along the floor, both ways: jump it. Any blow before the third breaks the count
//   guard   swung at, he may take a light blow in the antlers and throw it off, and you back with it; then he stands wide open
import { soldier, play, rest, close, level, swungAt, guard, dmgOf, set } from './_soldiery.js';
const RING = set('stagreeve', 'ring', 6), CD = [56, 68], OWN = [300, 440], REACH = 80, V = 2.5;
// a piece of the ring: along the floor as far as the floor goes, up out of it as it starts and down into it at the end
function piece(e, F, x, y, d) {
  F.shoot(e, { x, y: y - 6, vx: 0, vy: 0, g: 0, r: 6, life: 74, ghost: true, pierce: true, dmg: dmgOf(e, F, 0.85), gy: y, flip: d < 0, out: 0,
    think(s) {
      if (s.out) { if (++s.out > 9) s.life = 0; s.y = -150; return; } if (s.t < 4) { s.y = -150; return; }
      const nx = s.x + d * V, f = F.floorAt(nx, s.gy - 8, s.gy + 10); if (f === null || F.solid(nx + d * 5, f - 8) || s.t > 62) { s.out = 1; s.sy = s.gy; s.y = -150; return; }
      s.x = nx; s.gy = f; s.y = f - 6; },
    draw(ctx, s, sx, sy) { const i = s.out ? (s.out < 5 ? 4 : 5) : s.t < 5 ? 0 : 1 + (Math.floor(s.t / 3) % 3); F.drawFrame(ctx, s, RING[i], sx, s.gy - s.y + sy, s.flip, null); } });
}
// a man on a ledge right over his head: he does not stand and look, he walks out from under and comes back
export function pace(e, F, adx) {
  if (e.pc > 0) { e.pc--; e.face = e.pd; if (e.state !== 'walk') play(e, F, 'walk'); if (e.bump || !e.pc) { e.pc = 0; e.bump = 0; F.face(e); rest(e, F); } return true; }
  if (!F.p.onGround || F.dy(e) > -36 || adx > 34) { e.un = 0; return false; } if ((e.un = (e.un || 0) + 1) < 40) return false; e.un = 0; e.pc = F.irnd(50, 80); e.pd = F.dx(e) > 0 ? -1 : 1; return true;
}
// the rest he takes is after the blow, not under it
const after = (e, F) => { e.cd = F.an(e).dur.reduce((a, b) => a + b) + F.irnd(...CD); };
const B = {
  poise: 0.12, heavy: true, cd: CD, guard: [46, 64], gcd: [200, 320], frail: { count: 7 },
  raise: (e, F) => swungAt(e, F, 0.5, 84),
  turned(e) { e.gu = Math.min(e.gu, e.t + 11); },
  free(e, F, B) {
    if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; }
    const adx = Math.abs(F.dx(e)); if (pace(e, F, adx)) return; if (e.gcd <= 0 && level(e, F) && B.raise(e, F) && guard(e, F, B)) return;
    // the count, when you stand off him on his own floor
    if (e.ncd <= 0 && e.cd <= 0 && F.p.onGround && adx > 44 && adx < 150 && Math.abs(F.dy(e)) < 8 && F.seen(e, -10)) { F.face(e); if (play(e, F, 'count')) { e.ncd = F.irnd(...OWN); after(e, F); return; } }
    if (close(e, F, F.p.onGround && !level(e, F, 36) ? 20 : REACH - 16)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx <= REACH - 4 && play(e, F, 'reap')) after(e, F);
  },
  ev(e, F, v, x, y) {
    const near = F.seen(e, 40);
    if (v === 'one' || v === 'two') { if (near) { F.sfx('knock'); F.sfx('step'); F.shake(1.5); F.spawnFx('dust', x, y); } return true; }
    if (v === 'lane') { F.rune(e.x + e.face * 25, e.y, 18, { w: 64 }); return true; }
    if (v === 'ring') { const x0 = e.x + e.face * 25; for (const d of [1, -1]) piece(e, F, x0 + d * 10, e.y, d); if (near) { F.sfx('slam'); F.sfx('bell'); F.shake(3.5); F.spawnFx('dust', x, y); } return true; }
    if (v === 'toss') { if (near) { F.sfx('clank'); F.sfx('swing'); } const p = F.p; if (p.onGround && Math.abs(F.dx(e)) < 60 && F.dx(e) * e.face > 0) p.vx = e.face * 3.2; return true; }
    if (v === 'fall' || v === 'roll') { if (F.seen(e, 20)) { F.shake(v === 'fall' ? 3 : 1); F.spawnFx('dust', x, y); F.sfx(v === 'fall' ? 'thud' : 'clank'); } return true; } return false;
  },
};
export default soldier('stagreeve', B);
