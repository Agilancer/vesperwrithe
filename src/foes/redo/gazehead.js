// The Cyclops Head, remade (painted by tools/art/foes/redo/heads/gazehead.mjs). As it did, it keeps level with him across the room; its
// eye opens wide, a thin sight runs out from it, and the gaze burns along that line to the wall; then the eye must shut a while. New:
//   glare   close to, it screws its eye tight shut, the light leaking round the lid, and then throws it open in one flash: it takes
//           whoever is looking at it. Turn your back, get away from it, or strike it before it opens
//   guard   it throws its chin up and takes the blow on its tusks: one light blow
import { own, play, rest, begin, hover, slow, set, puff, glow } from './_own.js';
const FLASH = set('gazehead', 'flash', 5), SIGHT = set('gazehead', 'sight', 2), BEAM = set('gazehead', 'beam', 2), EYE = 21;
// where the gaze stops: the first wall along its line (looked for once a beam, then kept)
function reach(e, F) { let x = e.x; const y = e.y - EYE; for (let i = 0; i < 40 && !F.solid(x + e.face * 8, y); i++) x += e.face * 8; e.bx = x; }
export default own('gazehead', {
  ring: 'knock', guard: { odds: 0.35, r: 76 },
  stare(e, F) { slow(e, F, 0.7); reach(e, F); if (F.done(e)) { play(e, F, 'beam'); F.sfx('cast'); F.shake(2); } },
  beam(e, F) {
    slow(e, F, 0.7); reach(e, F); const p = F.p, y = e.y - EYE, x0 = Math.min(e.x, e.bx), x1 = Math.max(e.x, e.bx);
    glow(e, F, e.x + e.face * 12, y, true, true); if (p.x > x0 && p.x < x1 && y > p.y - 54 && y < p.y && e.tm - (e.zap ?? -99) > 24) { e.zap = e.tm; F.hurt(F.st(e).atk, e.x); }
    if (e.tm > 44) { e.zap = undefined; e.glowOn = false; play(e, F, 'shut'); }
  },
  shut(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(80, 130)); },
  ev(e, F, v, x, y) {
    if (v !== 'flash') return; const p = F.p; puff(e, F, FLASH, e.x + e.face * 9, e.y - EYE, { dur: 3 }); F.sfx('cast'); F.shake(2);
    if (Math.sign(e.x - p.x) === p.face && F.dist(e) < 128 && Math.abs(F.dy(e)) < 70 && F.dx(e) * e.face > -6) F.hurt(Math.ceil(F.st(e).atk * 0.9), e.x);
  },
  glare(e, F) { slow(e, F); if (F.frame(e) < 5) F.face(e); if (F.done(e)) { rest(e, F, F.irnd(60, 100)); e.ncd = F.irnd(520, 720); } },
  free(e, F) {
    const near = e.ncd <= 0; hover(e, F, near ? 84 : 150, near ? 6 : 9, 0.04, near ? 1.1 : 0.9); if (e.cd > 0) return;
    if (near && F.dist(e) < 112 && F.seen(e)) { if (begin(e, F, 'glare', 'ranged')) F.sfx('groan'); return; }
    if (Math.abs(F.dy(e) - 9) < 16 && Math.abs(F.dx(e)) < 240 && F.seen(e) && begin(e, F, 'stare', 'ranged')) { F.sfx('groan'); reach(e, F); }
  },
  shaken(e) { e.glowOn = false; },
  draw(ctx, e, sx, sy, F) {
    if (e.dying || (e.state !== 'stare' && e.state !== 'beam') || e.bx === undefined) return;
    const m = e.state === 'beam' ? BEAM : SIGHT, f = m[(e.t >> 1) % m.length], len = Math.abs(e.bx - e.x) - 12, x0 = sx + e.face * 12;
    for (let d = 0; d < len; d += 16) F.drawFrame(ctx, e, f, x0 + e.face * d, sy - EYE, e.face < 0, null);
  },
});
