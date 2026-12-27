// The Iron Rook, remade (painted by tools/art/foes/redo/vigil/ironrook.mjs). As it did: up off its feet, and down on him bill first; a wing swept round before it along the floor; and it may leap, or strike twice. New:
//   bristle, shed, plucked, recall   every quill on end, and all of them thrown up at once: they come down point first, each on its own mark, and stand in the floor. There is room for a man between any two. It stands there in its down till it has called them
//                                    home again, and what he gets to it then tells double
//   guard                            shut up in its own wings
import { sentry, play, rest, begin, set } from './_sentry.js';
import { shown } from './_portents.js';
const QUILL = set('ironrook', 'quill', 9), BITS = ['#6b6373', '#9b97a2', '#803a8c'], GAP = 40, FALL = 46;
// a quill: up, over, and straight down on its mark; it stands there till it is called; and home
function fall(s, F) {
  const p = F.p, e = s.from; s.n = (s.n || 0) + 1;
  if (s.home) { const dx = e.x - s.x, dy = e.y - 38 - s.y, d = Math.hypot(dx, dy) || 1, v = Math.min(7, 1 + (s.n - s.home) * 0.4); s.vx = (dx / d) * v; s.vy = (dy / d) * v; s.frames = shown(QUILL, 1, s.vx, s.vy); s.flip = s.vx < 0; if (d < 14 || s.n - s.home > 80) s.dead = true; return; }
  if (s.down) { s.vx = s.vy = 0; if (!e || e.dead || e.dying || s.n > 210) { s.dead = true; F.debris(s.x, s.y - 6, 3, BITS); } else if (e.call && s.n > FALL + 8) { s.home = s.n; F.sfx('tick'); } else if (e.state === 'hurt' || e.state === 'idle') s.home = s.n; return; }
  s.vy += s.gv; s.vx = s.n < s.over ? s.v0 * (1 - s.n / s.over) : 0; s.frames = shown(QUILL, 1, s.vx * 0.6, s.vy); s.flip = s.vx < 0;
  if (!s.hitHim && s.vy > 0 && s.y > s.fl - 34 && !p.dead && Math.abs(p.x - s.x) < 10 && p.y > s.y - 6 && p.y - 50 < s.y) s.hitHim = F.hurt(s.dmg, s.x) !== false;
  if (s.y >= s.fl - 9) { s.y = s.fl - 9; s.x = s.mark; s.vx = s.vy = 0; s.down = 1; s.frames = [QUILL[8]]; F.sfx('stab'); F.debris(s.x, s.fl - 2, 2, BITS); }
}
export default sentry('ironrook', { drill: { dive: 80, fan: 63 }, speed: 1, cool: 1.25 }, {
  ring: 'clang', fell: 'caw', wide: 16, each(e) { e.harmless = e.state === 'spent' || e.state === 'recall'; if (e.state !== 'recall') e.call = 0; },
  start: (e, F, d) => d > 40 && d < 210 && !F.solid(e.x, e.y - 100) && begin(e, F, 'bristle', 'ranged', 260, F.irnd(400, 620)),
  bristle(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) play(e, F, 'shed'); },
  ev(e, F, v, x, y) {
    const c = Math.round(F.clamp(F.p.x + F.clamp((F.p.vx || 0) * 10, -20, 20), e.x - 170, e.x + 170)), g = 0.26; F.sfx('swing');
    for (const i of [-2, -1, 0, 1, 2]) { const tx = c + i * GAP, f = F.floorAt(tx, e.y - 24, e.y + 24); if (f === null || F.wallAt(tx, f - 4, 4, 30)) continue; F.rune(tx, f, FALL + Math.abs(i) * 5, { w: 20 }); const T = FALL + Math.abs(i) * 5, fl = f, x0 = x + i * 9, y0 = y + Math.abs(i) * 5;
      F.shoot(e, { x: x0, y: y0, fl, gv: g, mark: tx, over: Math.round(T * 0.8), v0: (2 * (tx - x0)) / Math.round(T * 0.8), vx: 0, vy: (fl - 9 - y0) / T - 0.5 * g * (T + 1), r: -99, dmg: F.st(e).atk, ghost: true, pierce: true, token: true, frames: [QUILL[0]], dur: 99, life: 300, think: fall }); }
  },
  shed(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'plucked', 'spent'); } },
  spent(e, F) { if (e.tm > 76) { e.call = 1; play(e, F, 'recall'); e.call = 1; } },
  recall(e, F) { if (F.done(e)) rest(e, F, F.irnd(22, 36)); },
});
