// The Retort Imp, remade (painted by tools/art/foes/redo/demons/retortimp.mjs). As it did, it keeps its distance and lobs a flask; where that
// breaks, what was in it stands up off the floor, spits and dies down. New:
//   spout   come close and it bows to him: the glass on its back points over its hat like a gun, the cork rattling in it; then one straight
//           spout of boiling vapour. Step back out of its length, get behind it, or stop it while the cork rattles
//   guard   down on its hunkers with its hat over all of it like a lid: one light blow glances off the brim
import { own, play, rest, begin, set } from './_own.js';
const FLASK = set('retortimp', 'flask', 8), SPILL = set('retortimp', 'spill', 8), lob = (dx, dy, vx, g) => { const t = Math.max(8, Math.abs(dx / vx)); return dy / t - (g * t) / 2; };
const scald = (s, F) => { const p = F.p; if (!s.hd && s.t >= 12 && s.t < 42 && !p.dead && Math.abs(p.x - s.x) < 14 && p.y > s.y - 6 && p.y < s.y + 8) { s.hd = true; F.hurt(s.dmg, s.x); } };
const away = (e, F, v) => { e.face = -(Math.sign(F.dx(e)) || 1); if (!F.walk(e, v)) return false; if (e.anim !== 'walk') F.anim(e, 'walk'); return true; };
export default own('retortimp', {
  ring: 'knock', fell: 'squeal', wide: 15, guard: { odds: 0.3, r: 62 },
  each(e) { e.harmless = e.state === 'spout'; },   // bowed down, only the spout itself hurts
  ev(e, F, v, x, y) {
    if (v !== 'lob') return; const p = F.p, vx = e.face * F.clamp(Math.abs(p.x - x) / 50, 1.2, 2.6), dmg = Math.ceil(F.st(e).atk * 0.5);
    F.shoot(e, { x, y, vx, vy: Math.max(-4.5, lob(p.x - x, p.y - 4 - y, vx, 0.13)), g: 0.13, r: 3, life: 160, frames: FLASK, dur: 3, flip: e.face < 0, dmg,
      onEnd: (q, FF) => { if (q.t > q.life || e.dead) return; const f = FF.floorAt(q.x, q.y - 20, q.y + 30); if (f === null) return; FF.shoot(e, { x: q.x, y: f, r: -99, ghost: true, pierce: true, frames: SPILL, dur: 6, life: 47, dmg: F.st(e).atk, think: scald }); FF.sfx('vial'); } }); F.sfx('swing');
  },
  attack(e, F) { if (F.done(e)) rest(e, F, 130); },
  spout(e, F) { if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  back(e, F) { if (e.tm > 40 || !away(e, F, 1.2)) { F.face(e); rest(e, F, e.cd); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return;
    if (e.cd < 40 && e.ncd <= 0 && d < 56 && dy < 20 && F.p.onGround && begin(e, F, 'spout', 'melee', 180, F.irnd(460, 680))) return;
    if (d < 60 && e.cd < 90 && e.cd > 0) { play(e, F, 'walk', 'back'); return; }
    F.face(e); if (e.cd <= 0 && d < 200 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return;
    if (d > 110 && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
