// The Drifting Shade, remade (painted by tools/art/foes/redo/spectres/shade.mjs). As it did, it drifts in through whatever is in the way,
// raises one great hand and brings it down on him. New:
//   hurl    a way off it draws one hand back behind it, points at him with the other, and throws the hand itself: out it goes at the height
//           of his chest, hangs there, and comes home to the cuff. Duck it, or be out of its reach; the shade can only wait for it
//   guard   both palms set up before its hood: one light blow lands in them
import { own, play, rest, begin, set, slow } from './_own.js';
const HAND = set('shade', 'hand', 4), PALE = ['#30608e', '#5290b0', '#94c6d6'];
// out a hundred px, slower and slower, and back to the one that threw it
const fly = (s, F) => {
  const e = s.from; if (!e || e.dead || e.dying || e.fist !== s) { s.dead = true; return; }
  if (s.t < 34) { s.vx *= 0.945; return; } if (s.t === 34) F.sfx('creak'); if (s.t < 40) { s.vx = s.vy = 0; s.frames = [HAND[3]]; return; } s.frames = HAND; const tx = e.x + e.face * 22, ty = e.y - 42, d = Math.hypot(tx - s.x, ty - s.y) || 1, v = Math.min(4.2, 0.5 + (s.t - 40) * 0.16); if (d < 8) { s.dead = true; e.home = true; return; } s.vx = ((tx - s.x) / d) * v; s.vy = ((ty - s.y) / d) * v;
};
export default own('shade', {
  init(e, F) { e.ncd = F.irnd(30, 80); e.side = 0; },
  ring: 'step', fell: 'groan', lands: 'step', wide: 16, guard: { odds: 0.26, r: 58, cd: [260, 380] },
  each(e, F) { e.harmless = e.state === 'pass'; if (e.fist && (e.fist.dead || (e.state !== 'hurl' && e.state !== 'empty'))) { if (e.state !== 'empty' && !e.fist.dead) { e.fist.dead = true; F.debris(e.fist.x, e.fist.y, 6, PALE); } e.fist = null; } },
  ev(e, F, v, x, y) { if (v === 'hurl') { e.home = false; e.fist = F.shoot(e, { x, y, vx: e.face * 5.6, vy: 0, r: 6, ghost: true, pierce: true, token: true, frames: HAND, dur: 4, life: 150, flip: e.face < 0, think: fly }); } },
  // the first blade goes through it as through smoke: and where the smoke was, it is behind him. (once: after that it can be cut)
  hit(e, dmg, a, F) { if (e.met || !/^(idle|walk)$/.test(e.state) || !a || a.quiet || !begin(e, F, 'grasp')) return undefined; e.met = 1; e.over = -(Math.sign(e.x - F.p.x) || 1); play(e, F, 'idle', 'pass'); F.telegraph(e, 'glint', 12, { hold: false }); F.trail(e, 40); F.debris(e.x, e.y - 34, 6, PALE); F.sfx('step'); return false; },
  grasp(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  hurl(e, F) { slow(e, F, 0.85); if (F.done(e)) play(e, F, 'empty'); },
  // it goes clean through him, cold and harmless, and its hands are at the back of his neck
  pass(e, F) { const p = F.p; if (e.tm < 12) { slow(e, F, 0.8); if (e.anim !== 'idle') F.anim(e, 'idle'); return; } F.fly(e, p.x + e.over * 30, p.y - 2, 0.2, 3.4); if (e.anim !== 'walk') F.anim(e, 'walk'); if ((e.x - p.x) * e.over > 20 || e.tm > 60) { e.vx *= 0.3; F.face(e); play(e, F, 'grasp'); } },
  empty(e, F) { slow(e, F, 0.85); if (!e.fist || e.home || e.tm > 130) { e.fist = null; play(e, F, 'caught'); } },
  caught(e, F) { slow(e, F, 0.8); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx), dy = Math.abs(F.dy(e)), s = Math.sign(e.x - p.x) || 1; const up = e.cd <= 0; F.fly(e, p.x + s * 16, p.y - 2, up ? 0.08 : 0.04, up ? 1.8 : 0.8); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 46 && d < 110 && dy < 14 && begin(e, F, 'hurl', 'ranged', 260, F.irnd(520, 760))) return;
    if (d < 46 && dy < 30) { const thru = (e.side = (e.side + 1) % 2) === 0; if (begin(e, F, 'grasp')) { if (thru) { e.over = -s; play(e, F, 'idle', 'pass'); F.telegraph(e, 'glint', 12, { hold: false }); F.trail(e, 40); } } }
  },
});
