// The Gibbet Key, remade (painted by tools/art/foes/redo/vigil/gibbetkey.mjs): a turnkey in black harness with a cell door for a face, his gaol's colours on his
// back, and the key to it as long as he is. On his post as he always was (./_watch.js).
//   hook    from behind him, level, at your breast. impale: the bit of it, straight. toll: over his shoulder and down, and again where you went
//   shy     back over his heels, out of the way of you
// and two things of his own:
//   lock    he sets the key in the floor and turns it, and it is your floor: the points of a cage come through it round your feet. Once more, and there
//           they are again. Do not be there when it comes up. And then the key is stuck, and he has his back in it: go in
//   guard   on one knee, the key over him like the head of a door, and the bit of it hanging before his face
import { watch, play, whole, set, dmgOf } from './_watch.js';
const CAGE = set('gibbetkey', 'cage', 8), BACK = set('gibbetkey', 'cageback', 8), T = 42, UP = 26, HALF = 22;
const at = (t) => (t < T - 14 ? 0 : t < T ? 1 : t < T + 2 ? 2 : t < T + 5 ? 3 : t < T + UP ? 4 : t < T + UP + 4 ? 6 : 7);
// (the bars behind you are drawn with the shot, and those before you by `front`, over you: you are in it)
const draw = (ctx, s, sx, sy, F) => { F.drawFrame(ctx, s, BACK[at(s.t)], sx, sy, false, null); if (!s.from || s.from.dead || s.from.dying) F.drawFrame(ctx, s, CAGE[at(s.t)], sx, sy, false, null); };
function rise(s, F) {
  const p = F.p; if (s.t === T - 14) { F.sfx('knock'); F.spawnFx('dust', s.x, s.y); } if (s.t === T) { F.sfx('slam'); F.sfx('clang'); F.shake(2); F.spawnFx('dust', s.x - 16, s.y); F.spawnFx('dust', s.x + 16, s.y); }
  if (s.t >= T && s.t < T + 7 && !s.had && Math.abs(p.x - s.x) < HALF + 5 && p.y > s.y - 60 && p.y - 50 < s.y) { s.had = 1; F.hurt(s.dmg, s.x); }
}
const M = watch('gibbetkey', { drill: { hook: 90, impale: 98, toll: 90 }, near: 62 }, {
  poise: 0.28,
  start(e, F, d) { if (d < 48 || d > 190) return false; F.face(e); if (!whole(e, F, 44) || !play(e, F, 'lock')) return false; e.ncd = F.irnd(360, 540); return true; },
  lock(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v, x, y) {
    if (v === 'plant') { F.sfx('thud'); F.shake(2); F.spawnFx('dust', x, e.y); return true; }
    if (v === 'click') { if (!F.seen(e, -12)) return true; const p = F.p; let to = p.x + F.clamp((p.vx || 0) * 12, -24, 24), f = F.floorAt(to, p.y - 12, p.y + 60); if (f === null) { to = p.x; f = F.floorAt(to, p.y - 12, p.y + 60); } F.sfx('clank'); if (f === null || Math.abs(f - e.y) > 60) return true;
      F.rune(to, f, T, { w: HALF * 2 }); (e.cages = (e.cages || []).filter((q) => !q.dead)).push(F.shoot(e, { x: to, y: f, vx: 0, vy: 0, r: -99, draw, think: rise, ghost: true, pierce: true, parry: false, life: T + UP + 9, dmg: dmgOf(e, F, 0.95) })); return true; }
    if (v === 'heave') { if (F.seen(e, 20)) F.sfx('groan'); return true; } if (v === 'out') { if (F.seen(e, 20)) { F.sfx('clank'); F.spawnFx('dust', x, e.y); } return true; } return false;
  },
}, { turns: { far: ['rush'], near: ['low'] } });
export default { ...M, front(ctx, e, sx, sy, F) { if (e.dying) return; for (const s of e.cages || []) if (!s.dead && s.t < s.life) F.drawFrame(ctx, s, CAGE[at(s.t)], s.x - e.x + sx, s.y - e.y + sy, false, null); } };
