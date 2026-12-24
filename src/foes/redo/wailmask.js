// The Weeping Mask, remade (painted by tools/art/foes/redo/heads/wailmask.mjs). As it did, it hangs up over his head out of reach and weeps blood on him;
// and every third time it comes down before his face instead, opens its mouth, and goes through him wailing (duck). New:
//   mirth   down at the height of his breast it turns over, and it is laughing; its two ribbons draw up behind it like arms, and crack at him,
//           the one and then the other. Duck under them, or be out of their length; it hangs there with nothing left after
//   guard   the ribbons crossed over its face: one light blow is caught in them
import { own, play, rest, begin, set, slow } from './_own.js';
const TEAR = set('wailmask', 'tear', 2);
// (to a place, and it stops there: no swinging past it into the floor)
const to = (e, F, x, y, m) => { e.vx = F.clamp((x - e.x) * 0.12, -m, m); e.vy = F.clamp((y - e.y) * 0.12, -m, m); F.move(e); };
export default own('wailmask', {
  ring: 'step', fell: 'groan', lands: 'clank', wide: 11, guard: { odds: 0.3, r: 58 },
  each(e) { e.liveCycle = true; e.harmless = /^(gape|wail|spent|mirth)$/.test(e.state); },
  ev(e, F, v, x, y) {
    if (v === 'again') { e.hd = false; e.struck = false; return; }
    if (v === 'tears') for (let i = -1; i <= 1; i++) F.shoot(e, { x: x + i * 5, y, vx: i * 0.35 + (F.p.vx || 0) * 0.3, vy: 0.4, g: 0.12, r: 3, life: 160, token: true, frames: TEAR, dur: 5, dmg: Math.ceil(F.st(e).atk * 0.8) });
  },
  weep(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(70, 120)); },
  gape(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; if (e.tm < 22) to(e, F, p.x + s * 84, p.y - 26, 3.4); else e.vx = e.vy = 0; F.face(e); if (F.done(e)) { play(e, F, 'wail'); F.trail(e, 50); } },
  wail(e, F) { const x = e.x; e.vx = e.face * 3.4; e.vy = 0; F.move(e); if (e.tm > 52 || (e.tm > 5 && Math.abs(e.x - x) < 0.4)) { play(e, F, 'spent'); F.releaseToken(e); } },
  spent(e, F) { e.vx *= 0.9; e.vy = 0.1; F.move(e); if (e.tm > 44) rest(e, F, F.irnd(40, 60)); },
  mirth(e, F) { const p = F.p, i = F.frame(e); if (i < 4) { to(e, F, p.x + (Math.sign(e.x - p.x) || 1) * 40, p.y - 3, 3); F.face(e); } else slow(e, F, 0.7); if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)); F.fly(e, p.x + Math.sin(e.t * 0.03) * 30, p.y - 72 + Math.sin(e.t * 0.07) * 3, 0.05, 1.1); const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d < 90 && p.onGround && begin(e, F, 'mirth', 'melee', 240, F.irnd(480, 720))) return;
    if (d < 13) { if ((e.n = (e.n || 0) + 1) % 3 === 0) { if (begin(e, F, 'gape', 'melee', 220)) return; } begin(e, F, 'weep', 'ranged', 160); }
  },
});
