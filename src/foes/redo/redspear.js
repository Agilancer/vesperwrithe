// The Red Spearman, remade (painted by tools/art/foes/redo/soldiery/redspear.mjs). The reach of the line.
//   attack     the spear levelled and drawn back, held; a poke, and out of it the long lunge after a second breath
//   reap       overhand, down at your shins. rising: up from his knee, at a man in the air. check: the haft in your chest
//   hopthrust  you leap near him: he sinks with the point cocked, and comes up off the ground under you
// and two things of his own:
//   butt       the haft goes up over his hat, butt first; then it is swept round at your ankles. Jump it, or step back
//   guard      you run at him: the butt goes under his heel and the point stands where you would run onto it. Stop, or step
//              up short and light, slide in under it or go over his head; light blows from in front ring off the haft
import { soldier, play, rest, force, level, reach, sgn } from './_soldiery.js';
export default soldier('redspear', {
  poise: 0.15, cd: [55, 85], forms: ['attack', 'reap', 'rising'], own: 'butt', ownCd: [280, 440], guard: [56, 80], gcd: [260, 400],
  as: { attack: 'poke' }, dmg: { butt: 0.8 }, slide: { lunge: [3.4, 0.88, 0, 24] },
  begun(e) { if (e.state === 'poke') e.at = 9; },   // the first is quick
  raise: (e, F, adx) => adx > 56 && adx < 120 && F.p.vx * sgn(F.dx(e)) < -1.4 && Math.random() < 0.05,
  first(e, F, adx) {
    const dy = F.dy(e);
    if (!F.p.onGround && dy < -20 && dy > -90 && adx < reach(e, F, 'attack') + 10 && e.t >= (e.aaT || 0)) { F.face(e); if (play(e, F, 'hopthrust', 'aa')) { e.aaT = e.t + 80; e.cd = Math.max(e.cd, 40); } return true; }
    if (adx < 24 && level(e, F, 40) && e.t >= (e.brT || 0)) { e.brT = e.t + 70; if (F.hopBack(e, 0.85)) { e.mv.after = (q) => { q.cd = Math.min(q.cd, 4); }; return true; } }
    return false;
  },
  poke(e, F) { if (F.frame(e) < 7) return; F.face(e); if (level(e, F, 36) && Math.abs(F.dx(e)) < reach(e, F, 'attack') + 30) { force(e, F, 'attack', 'lunge'); e.xh = F.irnd(4, 14); } else rest(e, F); },
  lunge(e, F) { if (F.frame(e) === 3 && e.xh > 0) { e.xh--; e.at--; } if (F.done(e)) { e.xh = 0; rest(e, F, Math.max(e.cd, F.irnd(40, 65))); } },
  aa(e, F) { if (!F.done(e)) return; if (e.ground) { force(e, F, 'land', 'aaland'); F.spawnFx('dust', e.x, e.y); } else e.at--; },
  // the point is only there: it is his own run, or his fall, that puts a man on it
  hold(e, F) { const p = F.p; if (e.anim === 'guardin' || (e.hitT || 0) > e.t) return; if (!((p.onGround && ((p.state === 'run' && p.runT > 12) || p.state === 'dash') && p.vx * e.face < -1) || p.vy > 2)) return; if (F.strike(e, [25, -55, 15, 14])) { e.hitT = e.t + 60; F.sfx('stab'); } },
  ev(e, F, v) { if (v !== 'hop') return false; F.jump(e, 4.8, e.face * 0.7); F.sfx('jump'); return true; },
});
