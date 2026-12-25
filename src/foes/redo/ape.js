// The Cage Ape, remade (painted by tools/art/foes/redo/beasts/ape.mjs). As it did, it stands off and has a stone at him, which goes on along the floor
// where it falls; and close to it goes up with both fists and brings them down on the floor, and beats its breast if that has found nothing. New:
//   whirl   the chain on its wrist goes round and round over its head, and then out, straight, at the height of his face. Down
//   guard   both its forearms before its face, irons and all: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
const ROCK = set('ape', 'stone', 4), clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
function bowled(s, F) { const f = F.floorAt(s.x, s.y - 8, s.y + 26); if (f === null) { s.vy = Math.min(4, (s.vy || 0) + 0.3); return; } s.vy = 0; s.y = f - 6; if (F.solid(s.x + Math.sign(s.vx) * 7, s.y - 2)) { s.dead = true; F.spawnFx('dust', s.x, f); } }
function bowl(s, F) {   // it goes on along the floor, a while
  F.spawnFx('dust', s.x, s.y); const f = F.floorAt(s.x, s.y - 16, s.y + 20), d = Math.sign(s.vx) || 1; if (f === null || !s.from || s.from.dead) return; F.sfx('thud');
  F.shoot(s.from, { x: s.x - d * 4, y: f - 6, vx: d * 1.9, vy: 0, ghost: true, frames: ROCK, dur: 5, r: 5, life: 54, dmg: Math.ceil(F.st(s.from).atk * 0.6), parry: true, token: true, think: bowled });
}
export default own('ape', {
  poise: 0.16, ring: 'clang', fell: 'groan', lands: 'thud', wide: 20, guard: { odds: 0.26, r: 66 },
  each(e) { e.liveCycle = true; e.harmless = /^(slam|whirl|beat)$/.test(e.state); },
  ev(e, F, v, x, y) {
    if (v !== 'stone') return; const p = F.p, g = 0.2, T = F.clamp(Math.abs(p.x - x) / 3, 24, 60);
    F.shoot(e, { x, y, vx: (p.x - x) / T, vy: (p.y - 12 - y - 0.5 * g * T * T) / T, g, frames: ROCK, dur: 4, r: 6, life: 150, parry: true, token: true, onEnd: bowl });
  },
  slam(e, F) { const i = F.frame(e); if (i === 4 && !e.shook) { e.shook = 1; F.shake(4); F.spawnFx('dust', e.x + e.face * 34, e.y); F.spawnFx('dust', e.x + e.face * 18, e.y); } if (i < 4) e.shook = 0; if (F.done(e)) { F.releaseToken(e); play(e, F, e.hd ? 'idle' : 'beat', 'beat'); } },
  beat(e, F) { if (e.tm > 30 || (e.tm > 6 && F.p.hurtT > 0)) rest(e, F, F.irnd(40, 80)); },   // (its breast is open: the time he has)
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 80)); },
  whirl(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (d > 170) { const v = F.st(e).speed || 0.6; if (F.walk(e, v)) clip(e, F, 'walk'); else { const nx = e.x + e.face * (v + F.st(e).w + 1); if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) F.jump(e, 3.6, e.face * 1.2); clip(e, F, 'idle'); } } else clip(e, F, 'idle');
    if (e.cd > 0) return;
    if (e.ncd <= 0 && d > 26 && d < 76 && dy < 26 && F.seen(e) && begin(e, F, 'whirl', 'melee', 170, F.irnd(420, 640))) return;
    if (d < 80 && dy < 50 ? begin(e, F, 'slam') : d >= 80 && d < 320 && F.seen(e) && begin(e, F, 'attack', 'ranged')) return; e.cd = Math.max(e.cd, 16);
  },
});
