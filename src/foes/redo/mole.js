// The Barrow Mole, remade (painted by tools/art/foes/redo/beasts/mole.mjs). As it did, it swims under the floor to him as a moving heap; when it
// has him over it the heap stops and shivers, and up it comes hands first (step off it); it ambles about a while above, and digs itself in. New:
//   clap    above the ground and close to: up on its rump, both arms thrown wide, and the two spades come together on what is before it. Step back
//   guard   it shuts its hands before its face: one light blow is turned on the claws
import { own, play, rest, begin, set } from './_own.js';
const CLOD = set('mole', 'clod', 3);
// the earth meets a step: it goes on under it and comes out on the level beyond
function burrow(e, F) {
  const w = F.st(e).w;
  for (const d of [w + 6, w + 14, w + 22]) {
    const nx = e.x + e.face * d; if (nx < w + 2 || nx > F.G.rw - w - 2) return false;
    for (const y of [e.y - 8, e.y - 24, e.y - 40, e.y + 4, e.y + 20, e.y + 36]) { const f = F.floorAt(nx, y, y + 16); if (f !== null && !F.solid(nx, f - 4) && !F.solid(nx, f - 18)) { e.x = nx; e.y = f; e.ground = true; return true; } }
  }
  return false;
}
const under = (e, F, cd) => { F.releaseToken(e); play(e, F, 'tunnel', 'deep'); e.cd = cd; };
export default own('mole', {
  poise: 0.14, ring: 'tick', fell: 'squeal', lands: 'thud', wide: 17, guard: { odds: 0.28, r: 60 },
  init(e, F) { under(e, F, F.irnd(20, 50)); },
  each(e, F) {
    e.liveCycle = true; const deep = e.state === 'deep' || (e.state === 'erupt' && F.frame(e) < 4) || (e.state === 'dig' && F.frame(e) >= 2);   // nothing of it is above the ground to strike
    e.untargetable = deep; e.harmless = deep || /^(dig|clap)$/.test(e.state);
  },
  ev(e, F, v) {
    if (v !== 'burst') return; F.shake(3); const dmg = Math.ceil(F.st(e).atk * 0.5);
    for (let i = 0; i < 4; i++) F.shoot(e, { x: e.x + (i - 1.5) * 4, y: e.y - 8, vx: (i - 1.5) * 0.6, vy: i === 1 || i === 2 ? -3.8 : -3, g: 0.22, frames: [CLOD[i % 3]], dur: 99, r: 4, dmg, life: 90 });
  },
  deep(e, F) {
    const dx = F.dx(e), d = Math.abs(dx); e.cd--;
    if (d > 4) { e.face = Math.sign(dx); if (!F.walk(e, 1.2) && !burrow(e, F)) e.face = -e.face; }
    if (e.tm % 12 === 0) F.spawnFx('dust', e.x, e.y);
    if (e.tm > 420 || (e.cd <= 0 && d < 10 && Math.abs(F.dy(e)) < 6)) { play(e, F, 'erupt'); F.rune(e.x, e.y, 26, { w: 30 }); }
  },
  erupt(e, F) { if (F.done(e)) { rest(e, F, F.irnd(16, 40)); e.above = 140; } },
  dig(e, F) { if (F.done(e)) under(e, F, F.irnd(40, 90)); },
  clap(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return; e.above = (e.above ?? 140) - 1;
    if (e.above <= 0) { play(e, F, 'dig'); return; }
    F.face(e); if (e.cd <= 0 && e.ncd <= 0 && d < 40 && Math.abs(F.dy(e)) < 24 && begin(e, F, 'clap', 'melee', 150, F.irnd(260, 420))) return;
    if (d > 30 && F.walk(e, F.st(e).speed || 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
