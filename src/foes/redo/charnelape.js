// The Charnel Ape, remade (painted by tools/art/foes/redo/portent7/charnelape.mjs): the ape that came up out of the Menagerie's bone pit with half the pit in its back. As it did, it goes up on its hind legs with one fist over it, and throws all of itself after that. New:
//   fling   it tears a bone out of its own back and throws it: out at the height of a man's head (duck), and home along the floor (leap); and it holds out its arms for it, and gets it between the eyes, and sits down
//   guard   shut up like a hedgehog, its fists before its face: one light blow is lost in the bones
import { hand, play, set } from './_hands.js';
const BONE = set('charnelape', 'bone', 8), FLAT = set('charnelape', 'flat', 4);
function fly(s, F) {
  const e = s.from; if (!e || e.dead || e.dying || e.state !== 'fling') { s.dead = true; return; } const f = s.dir;
  if (!s.back) { if (Math.abs(s.x - e.x) > s.R || F.solid(s.x + f * 14, s.y)) { s.vx *= 0.82; if (Math.abs(s.vx) < 0.5) { s.back = 1; s.frames = BONE; F.sfx('swing'); } } return; }
  const y = e.y - 13; s.y += F.clamp(y - s.y, -2.6, 2.6); s.vx = -f * Math.min(3.7, Math.abs(s.vx) + 0.16); s.r = Math.abs(s.y - y) < 6 ? 9 : -99;   // (dropping, it touches nobody)
  if (s.frames === BONE && y - s.y < 20) s.frames = FLAT;   // it turns over and over only where it turns round; low, it comes flat
  if ((s.x - e.x) * f < 58) { s.dead = true; F.sfx('knock'); F.shake(3); F.releaseToken(e); play(e, F, 'spent'); }
}
export default hand('charnelape', { peck: 78, gap: 48, pace: 1, lag: [18, 34], move: 'fling', kind: 'ranged', from: 60, to: 190, lap: [340, 520], tired: 84 }, {
  ring: 'knock', wide: 24,
  fling(e, F) { if (F.frame(e) < 3) F.face(e); if (e.tm > 260) { F.releaseToken(e); play(e, F, 'spent'); } },
  ev(e, F, v, x) { F.shoot(e, { x, y: e.y - 57, vx: e.face * 4.4, dir: e.face, R: F.clamp(Math.abs(F.dx(e)) + 50, 130, 200), r: 8, frames: FLAT, dur: 3, flip: e.face < 0, life: 260, ghost: true, pierce: true, own: 1, think: fly }); },
}, { turns: { far: ['charge'], near: ['twice', 'held'] } });
