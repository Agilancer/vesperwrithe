// The Salt Bison, remade (painted by tools/art/foes/redo/portent4/saltbison.mjs). As it did, it comes on slowly, puts its head down, and hooks and tosses. New:
//   shed    it humps itself up, shudders, and bucks: and every spire of salt on its back goes up into the vault and comes down again, five of them in a row across the place where he stands, each with its
//           mark on the floor. Stand between two marks, or cut one down as it comes. Its back is bare till the salt has grown again, and it is spent
//   guard   salt shot up before it like a wall: one light blow takes a corner off it
import { wader, puff, set } from './_waders.js';
const RISE = set('saltbison', 'rise', 3), FALL = set('saltbison', 'fall', 3), STAND = set('saltbison', 'stand', 4), OFF = [0, -46, 46, -92, 92];
// it goes up point first, turns over, and comes straight down on its mark: it hurts only as it comes down
function drop(s, F) { if (s.vy > 0 && s.r < 0) { s.r = 6; s.parry = true; s.frames = FALL; s.x = s.tx; s.vx = 0; } if (s.vy > 0 && s.y >= s.fy) { s.y = s.fy; s.down = s.dead = true; } }
function broke(s, F) { if (s.down) { puff(s.from, F, [STAND[0], STAND[1], STAND[1], STAND[1], STAND[2], STAND[3]], s.x, s.fy + 1); F.shake(1); if (F.seen(s.from, 60)) F.sfx('smash'); } F.debris(s.x, s.y - 6, 4, ['#8cc4d4', '#c4ecf0', '#4a90b4']); }
export default wader('saltbison', { peck: 74, gap: 54, speed: 0.75, lag: [80, 112], move: 'shed', from: 46, to: 150, kind: 'ranged', lap: [460, 680] }, {
  wide: 30, fell: 'groan', lands: 'slam', ring: 'smash',
  ev(e, F, n, x, y) {
    let h = 0; while (h < 110 && !F.solid(x, y - h)) h += 8; h = Math.max(6, Math.min(96, h - 26));   // how much of the vault there is over it
    for (const [i, off] of OFF.entries()) {
      const tx = F.p.x + off, f = F.floorAt(tx, F.p.y - 40, F.p.y + 80); if (f === null || F.solid(tx, f - 14)) continue;
      const T = 62 + i * 5, D = Math.max(20, f - y), g = 2 * ((Math.sqrt(h) + Math.sqrt(h + D)) / T) ** 2, up = Math.sqrt((2 * h) / g), x0 = x + (i - 2) * 5; F.rune(tx, f, T, { w: 22 });
      F.shoot(e, { x: x0, y, vx: (tx - x0) / up, vy: -g * up, g, tx, fy: f - 3, r: -99, dmg: Math.ceil(F.st(e).atk * 0.8), life: T + 40, ghost: true, frames: RISE, dur: 5, think: drop, onEnd: broke });
    }
  },
});
