// The Sump Glutton, remade (painted by tools/art/foes/redo/glutton/sumpglutton.mjs): what the Undercroft's drains bring down goes into it, and one sees through the grate in its belly how high it stands. As it did, it strikes with the flat of its hand at
// a man who is near, and brings up three gobs of what is in it at one who is not. New:
//   flop    up on its toes, arms up; and down on its belly, where it is marked; and what was on the floor goes both ways in a wave. Go from under, and leap the wave. Then it is on its belly with all four of it off the ground
//   guard   its belly put out: one light blow goes in, and out again
import { hand, begin, rest, set, along, puff } from './_hands.js';
const K = 'sumpglutton', GLOB = set(K, 'glob', 3), POP = set(K, 'pop', 4), WAVE = set(K, 'wave', 4), FALL = 17, burst = (s, F) => puff(s.from, F, POP, s.x, s.y + 4, { dur: 4 });
// a gob is over where it meets a floor, one he can drop through too
const down = (s, F) => { if (s.vy > 0) { const f = F.floorAt(s.x, s.y - 2, s.y + s.vy + 6); if (f !== null) { s.y = f - 5; s.dead = true; } } };
// it is pressed out from under the belly, and is a wave when it is clear of it
const swell = (s, F) => { if (s.t === 11) s.r = 9; along(s, F); };
export default hand(K, { peck: 84, gap: 58, lag: [26, 38], move: 'flop', from: 50, to: 150, lap: [320, 460], road: 126, tired: 80 }, {
  ring: 'squelch', lands: 'sumpWeight', wide: 32, init(e) { e.noNav = true; },   // too great for the stair wells
  spit(e, F) { if (e.at === 1) F.sfx('gluttonIn'); if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(30, 44)); },
  tick(e, F) { const f = e.state === 'flop'; if (f) e.harmless = true; e.straight = f && F.frame(e) >= 2; },   // what hurts is what comes down: he may be gone from under it; and it is not put back from him as it comes, or it would miss its mark
  flop(e, F) {
    const i = F.frame(e); if (i < 1) { F.face(e); e.mk = 0; e.clp = 0; } else if (!e.mk) { F.face(e); e.lp = F.clamp((Math.abs(F.dx(e)) - 18) / FALL, 2.2, 6.4); e.mk = 1; const x = e.x + e.face * (e.lp * FALL + 24); F.rune(x, F.floorAt(x, e.y - 20, e.y + 40) ?? e.y, 40 + FALL, { w: 116 }); }
    if (i >= 2 && i < 5) F.step(e, e.face * e.lp); if (F.done(e)) { F.releaseToken(e); F.anim(e, 'spent', true); e.state = 'spent'; e.fi = -1; e.tm = 0; }
  },
  ev(e, F, v, x, y) {
    if (v === 'glob') { const n = F.frame(e) - 3, T = 38; F.shoot(e, { x, y, vx: e.face * F.clamp((Math.abs(F.dx(e)) - 50) / T + (n - 0.8) * 0.5, 0.7, 3.6), vy: -1.6, g: 0.14, r: 7, dmg: Math.ceil(F.st(e).atk * 0.8), frames: GLOB, dur: 5, flip: e.face < 0, life: 90, think: down, onEnd: burst }); return; }
    F.shake(7); for (const s of [-1, 1]) { F.shoot(e, { x: x + s * 18, y: e.y - 9, vx: s * 2.5, r: -99, dmg: Math.ceil(F.st(e).atk * 0.8), frames: WAVE, dur: 5, flip: s < 0, life: 54, ghost: true, pierce: true, think: swell, onEnd: burst }); F.spawnFx('dust', x + s * 40, e.y); }
  },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && dy < 36 && F.seen(e)) {
      if (e.ncd <= 0 && d >= 50 && d < 150 && dy < 14 && begin(e, F, 'flop', 'melee', 240, F.irnd(360, 520))) return;
      if (d <= 87 ? begin(e, F, 'attack', 'melee') : d <= 153 && begin(e, F, 'spit', 'ranged')) return;
    }
    if (d > 66 && d < 330 && dy < 90 && (e.x - e.home) * e.face < (e.stung ? 260 : 180) && F.walk(e, 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
