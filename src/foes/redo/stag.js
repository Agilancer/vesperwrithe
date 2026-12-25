// The Stag Beetle, remade (painted by tools/art/foes/redo/insects/stag.mjs). As it did, it plods at him, rears with its antlers wide and comes down shutting
// them; and at one who stands off it puts them down along the floor and runs, straight, until a wall has them fast. New:
//   whirr   its back comes open and there are wings in it: up it goes, and over, and down flat on where he stood when it left the floor, through any gallery
//           there is over him. Be gone from there
//   guard   down on its belly with the antlers shut upright before it: one light blow is turned on them
import { own, play, rest, begin } from './_own.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('stag', {
  poise: 0.2, ring: 'tick', fell: 'groan', lands: 'thud', wide: 24, guard: { odds: 0.26, r: 66 },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|gore|whirr|aloft|drop|crash|stuck)$/.test(e.state); },   // (its jaws, or all its weight, are the blow)
  attack(e, F) { if (F.frame(e) === 5 && !e.shook) { e.shook = 1; F.shake(3); F.spawnFx('dust', e.x + e.face * 34, e.y); } if (F.frame(e) < 5) e.shook = 0; if (F.done(e)) rest(e, F, F.irnd(40, 76)); },
  lower(e, F) { if (F.done(e)) { play(e, F, 'gore'); e.x0 = F.p.x; } },
  gore(e, F) {
    const hit = F.step(e, e.face * 3.1); if (e.tm % 10 === 0) F.spawnFx('dust', e.x - e.face * 16, e.y);
    if (hit) { F.shake(3); F.sfx('thud'); F.releaseToken(e); play(e, F, 'stuck'); return; }
    if (e.tm > 84 || (e.x - e.x0) * e.face > 56) { F.releaseToken(e); rest(e, F, F.irnd(40, 76)); }
  },
  stuck(e, F) { if (e.tm > 74) { F.step(e, -e.face * 3); rest(e, F, F.irnd(30, 50)); } },
  whirr(e, F) { if (F.frame(e) < 4) e.tx = F.p.x; if (!F.done(e)) return; const T = 58, d = F.clamp(e.tx - e.x, -190, 190); F.face(e); e.y0 = e.y; F.jump(e, 6.2, d / T); play(e, F, 'aloft'); F.sfx('dash'); F.rune(e.x + d, e.y, 44, { w: 34 }); },
  aloft(e, F) { e.dropT = F.G.tick + 2; if (e.vy > 0.6) { F.anim(e, 'drop'); e.state = 'drop'; e.fi = -1; } else if (e.ground && e.tm > 4) play(e, F, 'crash'); },
  drop(e, F) { if (e.y < e.y0 - 6) e.dropT = F.G.tick + 2; if (e.ground) { const h = e.hd; play(e, F, 'crash'); e.hd = h; F.shake(5); for (const s of [-1, 1]) F.spawnFx('dust', e.x + s * 22, e.y); } },
  crash(e, F) { if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(50, 80)); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (d > 54) { const v = F.st(e).speed || 0.667; if (F.walk(e, v)) clip(e, F, 'walk'); else { const nx = e.x + e.face * (v + F.st(e).w + 1); if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 16) && !F.solid(nx, e.y - 34)) F.jump(e, 2.8, e.face * 1.2); clip(e, F, 'idle'); } } else clip(e, F, 'idle');
    if (e.cd > 0 || dy > 60) return;
    if (e.ncd <= 0 && d > 60 && d < 190 && dy < 12 && F.p.onGround && F.seen(e) && !F.solid(e.x, e.y - 60) && begin(e, F, 'whirr', 'melee', 260, F.irnd(520, 760))) return;
    if (d < 70 ? begin(e, F, 'attack') : d > 80 && d < 220 && begin(e, F, 'lower', 'melee', 220)) return;
  },
});
