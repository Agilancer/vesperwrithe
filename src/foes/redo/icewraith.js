// The Ice Wraith, remade (painted by tools/art/foes/redo/frost/icewraith.mjs). As it did, it drifts through the walls at a stone's throw from
// him, lifts its hand while the cold gathers in it, and flings three shards. New:
//   icicle   both hands over its head: a rune at his feet, and over him, out of nothing, an icicle as long as his leg. It grows, and it
//            falls. Step off the rune
//   guard    a slab of ice stood on edge before it: one light blow rings on it
import { own, rest, begin, set, slow, hover, puff } from './_own.js';
const SHARD = set('icewraith', 'shard', 10), ICE = set('icewraith', 'icicle', 8), HIGH = 104, G = 0.5;
// the way a shard lies: five to choose from
const way = (vx, vy, F) => { const i = F.clamp(Math.round((Math.atan2(vy, Math.abs(vx)) * 57.3 + 64) / 32), 0, 4) * 2; return [SHARD[i], SHARD[i + 1]]; };
function drop(s, F) {   // it lets go of the air: its point comes down on the rune
  const e = s.from, T = Math.ceil(Math.sqrt((2 * (s.gy - 14 - s.y)) / G)); if (!e || T < 1) return;
  F.shoot(e, { x: s.x, y: s.y, vx: 0, vy: 0, g: G, r: 5, ghost: true, pierce: true, token: true, life: T, frames: [ICE[4]], dmg: Math.ceil(F.st(e).atk * 1.3), onEnd: (q) => { F.sfx('stab'); F.shake(1); puff(e, F, ICE.slice(5), q.x, s.gy - 1, { dur: 5, life: 14, token: true }); } });
}
export default own('icewraith', {
  ring: 'glint', fell: 'groan', lands: 'stab', wide: 18, guard: { odds: 0.28, r: 58, cd: [240, 360] },
  init(e, F) { e.ncd = F.irnd(60, 140); },
  ev(e, F, v, x, y) {
    if (v === 'shards') { const p = F.p, a = Math.atan2(p.y - 30 - y, p.x - x); F.sfx('cast'); for (const d of [-0.22, 0, 0.22]) { const vx = Math.cos(a + d) * 2.8, vy = Math.sin(a + d) * 2.8; F.shoot(e, { x, y, vx, vy, r: 4, ghost: true, parry: true, token: true, life: 150, flip: vx < 0, frames: way(vx, vy, F), dur: 3 }); } return; }
    const p = F.p, f = F.floorAt(p.x, p.y - 8, p.y + 60) ?? p.y; let top = f - 60; while (top > f - HIGH && !F.solid(p.x, top - 22)) top -= 4;
    F.rune(p.x, f, 50, { w: 18 }); F.shoot(e, { x: p.x, y: top, r: -99, dmg: 0, ghost: true, pierce: true, token: true, frames: ICE.slice(0, 4), dur: 9, life: 35, gy: f, onEnd: drop });
  },
  each(e) { e.harmless = e.state === 'icicle'; },
  attack(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  icicle(e, F) { slow(e, F, 0.85); if (F.frame(e) === 5 && e.tm < 72) e.at--; if (F.done(e))   // it holds it up there with both hands until it lets it fall, and is open for so long
      rest(e, F, F.irnd(80, 110)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); hover(e, F, 96, 46, 0.05, 1.1); if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d < 190 && F.p.onGround && begin(e, F, 'icicle', 'ranged', 170, F.irnd(300, 440))) return;
    begin(e, F, 'attack', 'ranged');
  },
});
