// The Imp, remade (painted by tools/art/foes/redo/small/imp.mjs). As it did, it flits about above his head, gathers fire in a fist drawn
// back over its shoulder, and throws it. New:
//   breath  it drops level with him, sucks in its breath until its cheeks glow through, and blows a tongue of fire forty-eight px long.
//           Step back out of it, get round behind, or strike it while it swells and there is no breath to blow
//   guard   it wraps its wings about itself: one light blow glances off the leather
import { own, play, rest, begin, hover, slow, set, puff, glow } from './_own.js';
const BALL = set('imp', 'ball', 16), GUST = set('imp', 'gust', 6), TONGUE = [12, -30, 44, 15], LICK = [12, -28, 22, 13];
const dirOf = (vx, vy) => (((Math.round((Math.atan2(vy, vx) / Math.PI) * 4) % 8) + 8) % 8) * 2;
export default own('imp', {
  wide: 23, ring: 'swing', guard: { odds: 0.32, r: 74 },
  init(e) { e.sd = Math.random() < 0.5 ? -1 : 1; },
  each(e, F) { const a = e.state === 'attack' && F.frame(e) < 6, b = e.state === 'breath' && F.frame(e) > 6 && F.frame(e) < 11; glow(e, F, e.x + e.face * (b ? 26 : -8), e.y - (b ? 20 : 32), a || b, b); },
  ev(e, F, v, x, y) {
    if (v === 'throw') { const p = F.p, dx = p.x - x, dy = p.y - 28 - y, l = Math.hypot(dx, dy) || 1, vx = (dx / l) * 2.4, vy = (dy / l) * 2.4, i = dirOf(vx, vy); F.shoot(e, { x, y, vx, vy, r: 4, parry: true, life: 150, frames: [BALL[i], BALL[i + 1]], dur: 4 }); F.sfx('shot'); }
    else if (v === 'gust') { puff(e, F, GUST, x, y, { dur: 4, flip: e.face < 0, dir: e.face }); F.sfx('hiss'); }
  },
  attack(e, F) { slow(e, F, 0.88); if (F.done(e)) rest(e, F, F.irnd(80, 130)); },
  // level with him, as far off as its fire is long; then it holds still to draw breath
  sink(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 40, p.y - 8, 0.16, 2.1); F.face(e); if (e.anim !== 'walk') F.anim(e, 'walk'); if (Math.abs(e.x - p.x - s * 40) < 10 && Math.abs(e.y - p.y + 8) < 8) { F.face(e); play(e, F, 'breath'); } else if (e.tm > 80) rest(e, F, 50); },
  breath(e, F) { slow(e, F, 0.8); const i = F.frame(e); if (i >= 7 && i <= 10 && !e.hd && e.tm % 2 === 0 && F.strike(e, i === 7 ? LICK : TONGUE)) e.hd = true; if (F.done(e)) rest(e, F, F.irnd(90, 140)); },
  free(e, F) {
    const p = F.p; if (e.t % 160 === 0) e.sd = -e.sd;
    F.face(e); F.fly(e, p.x + e.sd * (60 + Math.sin(e.t * 0.023) * 24), p.y - 78 + Math.sin(e.t * 0.041) * 10, 0.08, 1.6); const w = Math.abs(e.vx) > 0.9 ? 'walk' : 'idle'; if (e.anim !== w && e.t % 12 === 0) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround && Math.abs(F.dx(e)) < 130 && begin(e, F, 'walk', 'melee', 190, F.irnd(600, 820))) { e.state = 'sink'; return; }
    if (Math.abs(F.dx(e)) > 24) begin(e, F, 'attack', 'ranged');
  },
});
