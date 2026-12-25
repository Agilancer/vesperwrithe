// The Basilisk, remade (painted by tools/art/foes/redo/drakes/basilisk.mjs). As it did: it drags itself along; its head goes up, and the crown with it, and its eyes catch, and it looks along the
// floor as far as the next wall (leap it); close to, it bites. New:
//   take     it goes round after its own tail, and has it, and stands up on it like a wheel; and the wheel comes along the floor. Over it; it is giddy after
//   guard    it shuts its eyes on itself, and is a stone: one light blow is turned
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const RAY = set('basilisk', 'ray', 4), SPLASH = set('basilisk', 'splash', 3), LOOK = 152, X = 19;   // from its eye, over its snout
const looks = (e, F) => e.state === 'gaze' && F.frame(e) >= 5 && F.frame(e) < 8;
export default own('basilisk', {
  ring: 'knock', fell: 'hiss', lands: 'thud', wide: 14, guard: { odds: 0.3, r: 56 },
  each(e, F) { e.liveCycle = true; e.harmless = /^(spent|roll|take|gaze)$/.test(e.state); if (looks(e, F) && !e.hd && F.strike(e, [X + 2, -23, (e.beam || 10) - 2, 11])) e.hd = true; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'gaze') { let l = 8; while (l < LOOK && !F.wallAt(x + e.face * l, y, 2, 2)) l += 4; e.beam = l; F.shake(2); }
    else F.debris(x, y, 6, ['#40405a', '#5a5a7a', '#8080a0']);
  },
  draw(ctx, e, sx, sy, F) {
    if (!looks(e, F) || e.dying) return; const k = (e.t >> 1) % 4, f = e.face, n = Math.ceil((e.beam - 6) / 16);
    ctx.save(); ctx.beginPath(); ctx.rect(Math.round(f > 0 ? sx + X : sx - X - e.beam), Math.round(sy - 40), e.beam, 44); ctx.clip();
    for (let i = 0; i < n; i++) F.drawFrame(ctx, e, RAY[k], sx + f * (X + i * 16), sy - 17, f < 0, null); ctx.restore();
    F.drawFrame(ctx, e, SPLASH[(e.t >> 2) % 3], sx + f * (X + e.beam), sy - 17, f < 0, null);
  },
  gaze(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(120, 150)); },
  bite(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) rest(e, F, F.irnd(46, 64)); },
  take(e, F) { if (F.frame(e) > 1 && F.frame(e) < 4) F.face(e); if (F.done(e)) { play(e, F, 'roll'); e.x0 = F.p.x; F.trail(e, 40); } },
  roll(e, F) { if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y); if (!F.walk(e, 2.9, true)) { F.shake(3); F.sfx('knock'); F.releaseToken(e); play(e, F, 'spent'); } else if (e.tm > 80 || (e.x - e.x0) * e.face > 56) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 52) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (d < 52 && dy < 24) { if (begin(e, F, 'bite', 'melee', 130)) return; }
      else if (e.ncd <= 0 && d > 56 && d < 170 && dy < 16 && F.seen(e)) { if (begin(e, F, 'take', 'melee', 240, F.irnd(420, 640))) return; }
      else if (d < 170 && dy < 22 && F.seen(e) && begin(e, F, 'gaze', 'ranged', 170)) return;
    }
    if (d > 46 && F.walk(e, 0.38)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
