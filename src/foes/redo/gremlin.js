// The Gremlin, remade (painted by tools/art/foes/redo/small/gremlin.mjs). As it did, it scampers in, hurls its spanner end over end, and
// scampers off to fetch another. New:
//   bowl    it sets a cog as big as its head on the floor, winds it up in both hands, and lets it go: it runs along the floor to a wall.
//           Jump it, knock it flying, or stop its hands while it winds
//   guard   its spanner held up before its face in both fists: one light blow rings off it
import { own, play, rest, begin, set } from './_own.js';
const SPAN = set('gremlin', 'spanner', 6), COG = set('gremlin', 'cog', 6), lob = (dx, dy, vx, g) => { const t = Math.max(8, Math.abs(dx / vx)); return dy / t - (g * t) / 2; };
// on along the floor, over a lip no higher than itself; it stops at a wall or runs off an edge
function roll(s, F) { const f = F.floorAt(s.x + Math.sign(s.vx) * 4, s.y - 4, s.y + 16); if (f === null) { s.vy = Math.min(5, (s.vy || 0) + 0.3); } else { s.vy = 0; s.y = f - 8; } if (F.solid(s.x + Math.sign(s.vx) * 10, s.y - 2)) { F.sfx('clang'); F.spawnFx('spark', s.x, s.y); s.life = 0; } else if (s.t % 9 === 0 && f !== null) F.spawnFx('dust', s.x - Math.sign(s.vx) * 8, f); }
const away = (e, F, v) => { e.face = -Math.sign(F.dx(e) || 1); if (!F.walk(e, v)) return false; if (e.anim !== 'walk') F.anim(e, 'walk'); return true; };
export default own('gremlin', {
  ring: 'clang', guard: { odds: 0.3, r: 64 },
  may: (e) => !e.off,
  ev(e, F, v, x, y) {
    if (v === 'throw') { const vx = e.face * 2.6, p = F.p; F.shoot(e, { x, y, vx, vy: F.clamp(lob(p.x - x, p.y - 26 - y, vx, 0.14), -4.5, -1), g: 0.14, r: 4, parry: true, life: 120, frames: SPAN, dur: 3 }); F.sfx('swing'); return true; }
    if (v === 'set') F.sfx('clang'); else if (v === 'spin') F.sfx('tick');
    else if (v === 'bowl') { const f = F.floorAt(x, e.y - 12, e.y + 6) ?? e.y; F.shoot(e, { x, y: f - 8, vx: e.face * 3.1, vy: 0, r: 7, parry: true, life: 150, frames: COG, dur: 1, flip: e.face < 0, think: roll }); F.sfx('dash'); }
  },
  attack(e, F) { if (F.done(e)) { rest(e, F, 70); e.off = 36; } },
  bowl(e, F) { if (F.done(e)) { rest(e, F, 90); e.off = 30; } },
  free(e, F) {
    const d = Math.abs(F.dx(e));
    if (e.off > 0) { e.off--; if (!away(e, F, 2)) e.off = 0; return; }
    if (e.cd <= 0 && e.ground && F.seen(e) && d > 50 && d < 170) {
      if (e.ncd <= 0 && d > 64 && Math.abs(F.dy(e)) < 20 && F.p.onGround && begin(e, F, 'bowl', 'ranged', 150, F.irnd(560, 780))) return;
      if (begin(e, F, 'attack', 'ranged')) return;
    }
    if (d > 60) { F.face(e); if (F.walk(e, 1.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle'); }
    else if (d < 50) { if (!away(e, F, 1.9)) { F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.cd <= 0 && begin(e, F, 'attack', 'ranged')) return; } }
    else { F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); }
  },
});
