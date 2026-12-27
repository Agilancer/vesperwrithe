// The Hive Sexton, remade (painted by tools/art/foes/redo/wake2/hivesexton.mjs): he dug the graves of the Bone Yards and kept its bees, and carries them yet. As he did, he puts up a hand to them and shows them who, and out they go in a cloud; duck it, or cut
// it out of the air. New:
//   call    both hands up, and all of them go up over him, and there is one of them and it is large. It comes over a man's head, and hangs; and where the hoop is on the floor, there it comes down, sting first. Walk out from under. They have a
//           way to go home then, and he stands and shakes an empty hive
//   guard   under the hive like a hen on her eggs: one light blow goes into the straw
import { hand, set, rest, play, puff } from './_hands.js';
const SWARM = set('hivesexton', 'swarm', 4), GREAT = set('hivesexton', 'great', 13), MARK = set('hivesexton', 'mark', 4), BEES = ['#f0c040', '#fff0a0', '#c08a20'], DIVE = GREAT[12], RISE = 34, AIM = 38, HANG = 26;
const wing = (n, a) => [GREAT[a + ((n >> 1) & 3)]];
// how high over the floor there is room for it
const head = (F, x, y) => { let u = 60; while (u < 112 && !F.solid(x, y - u - 22)) u += 6; return u; };
function great(s, F) {
  const e = s.from, p = F.p; s.n++; s.vx = s.vy = 0; s.r = -99;
  if (!e || e.dead || e.dying) { s.dead = true; F.debris(s.x, s.y, 12, BEES); return; }
  const look = (x) => { if (Math.abs(x - s.x) > 5) s.flip = x < s.x; };   // it flies head first, whichever way it goes
  if (s.ph === 0) { const t = Math.min(1, s.n / RISE), k = t * t * (3 - 2 * t); s.fl = F.floorAt(p.x, p.y - 4, p.y + 90) ?? s.fl; s.up = head(F, p.x, s.fl); s.x = s.x0 + (p.x - s.x0) * k; s.y = s.y0 + (s.fl - s.up - s.y0) * k; look(p.x); s.frames = s.n < 8 ? [GREAT[0]] : s.n < 14 ? [GREAT[1]] : wing(s.n, 2); if (t >= 1) { s.ph = 1; s.n = 0; } }
  else if (s.ph === 1) { look(p.x); s.x += F.clamp(p.x - s.x, -1.7, 1.7); const f = F.floorAt(s.x, s.y + 24, s.y + 190); if (f !== null) s.fl = f; s.y += F.clamp(s.fl - s.up - s.y, -2, 2) + Math.sin(s.n * 0.2) * 0.4; s.frames = wing(s.n, 2); if (s.n >= AIM) { s.ph = 2; s.n = 0; F.sfx('hiss'); puff(e, F, MARK, s.x, s.fl - 2, { dur: 7 }); } }
  else if (s.ph === 2) { s.y -= s.n < 16 ? 0.7 : 0; s.frames = wing(s.n, 6); if (s.n >= HANG) { s.ph = 3; s.n = 0; F.sfx('swingHeavy'); } }
  else if (s.ph === 3) { s.y = Math.min(s.fl - 24, s.y + 7.5); if (!s.did && !p.dead && Math.abs(p.x - s.x) < 17 && p.y > s.y - 14 && p.y - 50 < s.y + 24) s.did = F.hurt(s.dmg, s.x) !== false; if (s.y >= s.fl - 24) { s.ph = 4; s.n = 0; F.shake(3); F.sfx('stab'); F.spawnFx('dust', s.x - 10, s.fl); F.spawnFx('dust', s.x + 10, s.fl); } s.frames = s.ph === 3 ? [DIVE] : [GREAT[7]]; }
  else if (s.ph === 4) { s.frames = wing(s.n * 2, 6); if (s.n > 20) { s.ph = 5; s.n = 0; s.x0 = s.x; s.y0 = s.y; } }
  else { const t = Math.min(1, s.n / 28), hx = e.x + e.face * 34, hy = e.y - 26; look(hx); s.x = s.x0 + (hx - s.x0) * t * t; s.y = s.y0 + (hy - s.y0) * t * t - Math.sin(t * Math.PI) * 24; s.frames = s.n < 5 ? [GREAT[10]] : s.n < 10 ? [GREAT[11]] : [SWARM[(s.n >> 2) & 3]]; if (t >= 1) { s.dead = true; e.back = 1; } }
}
export default hand('hivesexton', { peck: 126, gap: 39, lag: [26, 46], old: 'ranged', move: 'call', kind: 'ranged', from: 40, to: 190, lap: [460, 660] }, {
  ring: 'knock', wide: 18,
  ev(e, F, v, x, y) {
    if (v === 'swarm') F.shoot(e, { x, y, vx: e.face * 3.5, r: 11, frames: SWARM, dur: 3, flip: e.face < 0, life: 36, parry: true, think: (s) => { s.vy = Math.cos(s.t * 0.4) * -0.8; }, onEnd: (s, FF) => FF.debris(s.x, s.y, 8, BEES) });
    else { e.back = 0; F.shoot(e, { x, y, x0: x, y0: y, fl: e.y, up: 90, ph: 0, n: 0, r: -99, ghost: true, pierce: true, token: true, dur: 99, life: 400, frames: [GREAT[0]], think: great }); }
  },
  spent(e, F) { if (e.back || e.tm > 260) { e.back = 0; play(e, F, 'don'); } },
  don(e, F) { if (F.done(e)) rest(e, F, F.irnd(12, 24)); },
});
