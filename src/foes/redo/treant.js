// The Walking Yew, remade (painted by tools/art/foes/redo/plants/treant.mjs): the churchyard tree that got up to see who was ringing its bell. As it did, it brings both boughs down on a man who is near (and the ground shakes a step
// further than they reach), and sends its roots out along the floor for one who stands off; at the ford (woods_8) it is stouter, and learns the roots when it is half dead. New:
//   shed    it shakes itself like a wet dog, and all it has in its crown goes up in the air: three cones, each on its mark on the floor. Stand between them, or go. Then it has not a leaf on, and minds that more than you
//   guard   it shuts its eyes, and is a tree: one light blow brings a few leaves down
import { own, begin, play, rest, set, puff } from './_own.js';
import { pays, open } from '../_beats.js';
const K = 'treant', CONE = set(K, 'cone', 4), ROOTS = [16, -23, 96, 23], UP = 64, OVER = 38, GREEN = ['#4a6a3a', '#8aa04a', '#2a4a3a'];
// the roots want sound floor all the way
const ground = (e, F) => { for (let d = ROOTS[0]; d <= ROOTS[0] + ROOTS[2]; d += F.TILE) if (F.floorAt(e.x + e.face * d, e.y - 2, e.y + 2, false) !== e.y) return false; return true; };
const half = (e) => e.ford && e.hp * 2 <= e.hpMax;
const after = (e, F) => rest(e, F, half(e) ? F.irnd(48, 68) : e.ford ? F.irnd(62, 90) : F.irnd(80, 130));
const split = (s, F) => { F.sfx('knock'); F.debris(s.x, s.y, 4, ['#7a5a4c', '#443034', '#8aa04a']); };
// it goes over to its mark while it is up there, and comes straight down on it; it hurts on its way down, and is over where it meets the floor it was marked on
const fall = (s, F) => { const q = s.t / OVER; if (q < 1) s.vx = s.v0 * (1 - q); else { s.vx = 0; s.x = s.tx; } s.r = s.vy > 0 ? 9 : -99; if (s.vy > 0 && s.y + s.vy >= s.fl - 6) { s.y = s.fl - 6; s.dead = true; } };
export default own(K, {
  guard: { odds: 0.28, r: 70, cd: [260, 380] }, wide: 30, fell: 'groan', lands: 'slam', ring: 'knock',
  init(e, F) { e.home = e.x; e.cd = 32; e.ford = F.G.roomId === 'woods_8'; if (e.ford) e.hp = e.hpMax = Math.round(e.hpMax * 1.2); },
  each(e, F) { e.liveCycle = true; e.harmless = open(e); if (e.state !== 'roots' && e.mark) { const m = e.mark; e.mark = null; if (e.dying || e.state !== 'idle') F.G.runes = F.G.runes.filter((r) => r !== m); } },
  steady: (e) => e.state === 'attack' || e.state === 'roots' || (e.mv && e.mv.k === 'sweep'),   // as it was: nothing shakes it at its blow
  hit(e, dmg, a, F) { e.stung = true; pays(e, F, dmg, a); if (open(e)) return true; },
  die(e, F) { if (e.mark) { F.G.runes = F.G.runes.filter((r) => r !== e.mark); e.mark = null; } F.shake(3); },
  attack(e, F) {
    const i = F.frame(e); if (i < 2) F.face(e);
    if (i === 4 && !e.shook) { e.shook = 1; F.shake(4); F.spawnFx('dust', e.x + e.face * 52, e.y); F.spawnFx('dust', e.x + e.face * 70, e.y); if (e.ford) F.spawnFx('dust', e.x + e.face * 90, e.y); const p = F.p, r = F.dx(e) * e.face; if (!e.hd && p.onGround && Math.abs(p.y - e.y) < 6 && r >= 76 && r < 96) F.hurt(Math.round(F.st(e).atk * 0.5), e.x); }   // only before it, only on the floor
    if (F.done(e)) { e.rooted = 0; after(e, F); }
  },
  roots(e, F) { if (F.frame(e) === 4 && !e.shook) { e.shook = 1; F.shake(4); F.spawnFx('dust', e.x + e.face * 94, e.y); } if (F.done(e)) { e.rooted = 1; after(e, F); } },
  shed(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(18, 36)); },
  ev(e, F, v, x, y) {   // three, where he is and a step to either side; each floor of its own, none through a wall
    F.sfx('swingHeavy'); F.debris(x, y, 10, GREEN); const t = UP, g = 0.2;
    for (const s of [0, -1, 1]) { const tx = F.p.x + s * 56, fl = F.floorAt(tx, F.p.y - 30, F.p.y + 60); if (fl === null || F.solid(tx, fl - 20)) continue; F.rune(tx, fl, t, { w: 30 }); F.shoot(e, { x, y, vx: 0, v0: (tx - x) * 2 / (OVER - 1), tx, vy: (fl - 6 - y) / t - g * (t + 1) / 2, g, r: -99, fl, frames: CONE, dur: 4, life: t + 20, ghost: true, own: 1, dmg: Math.ceil(F.st(e).atk * 0.8), think: fall, onEnd: split }); }
  },
  free(e, F) {
    const p = F.p, dx = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && dy < 50 && dx < 210 && e.ground && F.seen(e)) {
      if (e.ncd <= 0 && dx >= 40 && dy < 30 && begin(e, F, 'shed', 'ranged', 240, F.irnd(560, 780))) return;
      const far = (half(e) || (!e.ford && dx > 50)) && !e.rooted && dx < 110 && ground(e, F);
      if (far || dx < 70) { if (begin(e, F, far ? 'roots' : 'attack')) { e.shook = 0; if (far) { const an = F.an(e), w = an.dur.slice(0, 4).reduce((a, b) => a + b, 0); F.telegraph(e, 'heavy', w, { hold: false }); e.mark = F.rune(e.x + e.face * (ROOTS[0] + ROOTS[2] / 2), e.y, w, { w: ROOTS[2] }); } return; } }
    }
    if (dx > 46 && dx < 360 && !p.dead && F.walk(e, 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
void puff;
