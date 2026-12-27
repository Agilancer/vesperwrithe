// The Sailor's Lantern, remade (painted by tools/art/foes/redo/portent3/kelpieflame.mjs). As it did, it swims to and fro before him, a clench and a glide, and flings the flame off its stalk, two of them,
// parted; the third time one, slow, that turns after him. New:
//   beam     it stops beside him, brings the lid half down over its glass and turns its lamp up behind it; and lets go one beam, that begins at its own feet and goes out along the floor like a lighthouse's.
//            Jump the foot of it as it comes. Then its glass is dark, its stalk hangs, and it can hardly see
//   guard    the shutters down, the arms drawn in: one light blow rings on the bell
import { portent, play, rest, begin, slow, sgn, off, floorBy } from './_portents.js';
const UP = 24, OFF = 62, LONG = 42, REACH = 156, HALF = 13;   // over the floor; from him; the beam in ticks, in px along the floor, and half as wide as its foot is
const TONES = ['#0f5a5e', '#2a9a8a', '#8ae8c8', '#e8fff4'];
const footOf = (e) => e.x + e.face * (12 + (REACH - 12) * Math.min(1, e.tm / LONG));
export default portent('kelpieflame', { frames: 'flame', n: 2, spread: [-0.14, 0.14], trick: 'slow', speed: 2.45, sound: 'cast' }, {
  ring: 'clank', fell: 'gasp', lands: 'clang', wide: 15,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 180 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 320, F.irnd(420, 620))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) {
    const p = F.p, f = floorBy(F, p.x) ?? p.y; e.side ||= sgn(e.x - p.x); F.face(e); F.fly(e, p.x + e.side * OFF, f - UP, 0.16, 2.6);
    if (Math.abs(e.y - f + UP) < 6 && (Math.abs(e.x - p.x - e.side * OFF) < 12 || (e.tm > 60 && Math.abs(F.dx(e)) > 34))) { e.spot = f; play(e, F, 'trim'); } else if (e.tm > 130) rest(e, F, 40);
  },
  trim(e, F) { slow(e, F, 0.7); e.spot ??= floorBy(F, e.x) ?? F.p.y; e.y += (e.spot - UP - e.y) * 0.2; if (F.done(e)) { e.vx = e.vy = 0; e.lit = false; play(e, F, 'beam'); } },
  beam(e, F) {
    e.spot ??= floorBy(F, e.x) ?? F.p.y; e.vx = e.vy = 0; e.y += (e.spot - UP - e.y) * 0.3; const x = footOf(e), rel = (x - e.x) * e.face;
    if (!e.hd && F.strike(e, [rel - HALF, e.spot - e.y - 15, HALF * 2, 15])) e.hd = true;
    if (e.tm % 6 === 1) F.debris(x + e.face * 8, e.spot - 2, 1, TONES.slice(1)); if (e.tm > LONG) { play(e, F, 'dark', 'spent'); F.releaseToken(e); }
  },
  spent(e, F) { const f = e.spot ?? floorBy(F, e.x) ?? F.p.y; e.vx = e.vx * 0.9 + off(e, F) * 0.1; e.vy = F.clamp((f - 17 - e.y) * 0.05, -0.6, 0.7); F.move(e); if (e.tm > 78) play(e, F, 'kindle'); },
  kindle(e, F) { e.vx = 0; e.vy = -0.9; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  // the beam itself: three rays out of the glass, two px thick, and nothing between them; and where they come down the light stands on the floor in a heap, and that is what burns
  draw(ctx, e, sx, sy) {
    if (e.state !== 'beam' || e.dying) return; const R = Math.round, X = R(sx + (footOf(e) - e.x)), Y = R(sy + (e.spot ?? e.y) - e.y), x0 = sx + e.face * 13, y0 = sy - 28;
    const ray = (x1, h, c) => { const y1 = Y - h, n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), y1 - y0) / 2)); ctx.fillStyle = c; for (let i = 0; i <= n; i++) ctx.fillRect(R(x0 + (x1 - x0) * i / n), R(y0 + (y1 - y0) * i / n), 2, 2); };
    ray(X - 8, 5, TONES[1]); ray(X + 7, 5, TONES[1]); ray(X, 8, TONES[2]);
    const w = e.tm % 6 < 3 ? 0 : 1; for (const [a, h, c] of [[13, 3, 0], [12, 5, 1], [10 - w, 7, 1], [7, 9 + w, 1], [11, 2, 2], [9, 4, 2], [6 + w, 6, 2], [7, 2, 3], [4, 4 + w, 3]]) { ctx.fillStyle = TONES[c]; ctx.fillRect(X - a, Y - h, a * 2, h); }
  },
});
