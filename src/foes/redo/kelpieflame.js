// The Sailor's Lantern, remade (painted by tools/art/foes/redo/portent3/kelpieflame.mjs). As it did, it swims to and fro before him, a clench and a glide, and flings the flame off its stalk, two of them,
// parted; the third time one, slow, that turns after him. New:
//   beam     it stops beside him, brings the lid half down over its glass and turns its lamp up behind it; and lets go one beam, that begins at its own feet and goes out along the floor like a lighthouse's.
//            Jump the foot of it as it comes. Then its glass is dark, its stalk hangs, and it can hardly see
//   guard    the shutters down, the arms drawn in: one light blow rings on the bell
import { portent, play, rest, begin, slow, sgn, off, floorBy } from './_portents.js';
const UP = 24, OFF = 62, LONG = 48, REACH = 176, HALF = 13;   // over the floor; from him; the beam in ticks, in px along the floor, and half as wide as its foot is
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
  // the beam itself: from the glass to the floor in steps of two px, hard-edged, a bright way down the middle of it; and where it comes down a pool of light, three px thick
  draw(ctx, e, sx, sy) {
    if (e.state !== 'beam' || e.dying) return; const f = e.face, x0 = sx + f * 12, y0 = sy - 27, x1 = sx + (footOf(e) - e.x), y1 = sy + (e.spot ?? e.y) - e.y, H = Math.max(8, y1 - y0), wide = Math.min(3.2, Math.hypot(x1 - x0, H) / H), g = ctx.globalAlpha, R = Math.round;
    const row = (a, c, w) => { ctx.globalAlpha = g * a; ctx.fillStyle = c; for (let y = 0; y < H; y += 2) { const t = y / H, m = x0 + (x1 - x0) * t, h = Math.min(4.4 * wide + (HALF - 4.4 * wide) * t, HALF + 3) * w; ctx.fillRect(R(m - h), R(y0 + y), Math.max(1, R(h * 2)), Math.min(2, H - y)); } };
    row(0.3, TONES[1], 1); row(0.34, TONES[2], 0.62); row(0.5, TONES[3], 0.2); ctx.globalAlpha = g; const X = R(x1), Y = R(y1);
    ctx.fillStyle = TONES[1]; ctx.fillRect(X - HALF - 1, Y - 2, HALF * 2 + 2, 3); ctx.fillStyle = TONES[2]; ctx.fillRect(X - HALF + 2, Y - 3, HALF * 2 - 4, 3); ctx.fillStyle = TONES[3]; ctx.fillRect(X - 7, Y - 3, 14, 2);
  },
});
