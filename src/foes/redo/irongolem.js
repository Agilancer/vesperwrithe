// The Iron Golem, remade (painted by tools/art/foes/redo/constructs/irongolem.mjs). As it did: it stands off and shoots its fist at him, at his head and then at his shins, and the fist comes
// home the way it went, on its chain now; near to, both fists go up over its crown and down; and every third blow its spring has run down, and it stands bent as it was left. New:
//   wide     both arms thrown wide, and the two fists brought together at the height of his head. Duck. They lock, and it cannot get them apart
//   guard    its arms crossed before it: one light blow rings off
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const FIST = set('irongolem', 'fist', 2), LINK = set('irongolem', 'link', 2), IRON = ['#1c2034', '#323a54', '#525e7c', '#b4c2d4'];
// the mouth of the empty cuff, clip by clip: where its chain comes out
const CUFF = { aimhigh: [15, -49], aimlow: [21, -22], wait: [21, -49], hurt: [6, -48] };
const level = (e, F, up, down) => { const d = F.dy(e); return d > -up && d < down; };
// out, a check, and home to the wrist
function fistRun(s, F) {
  const e = s.from; if (!e || e.dead || e.dying) { s.g = 0.25; s.think = null; return; }
  s.vx -= s.dir * 0.16; if (s.vx * s.dir < -5) s.vx = -s.dir * 5;
  if (s.vx * s.dir < 0) { s.vy = F.clamp((e.y - s.ty - s.y) * 0.08, -2, 2); if ((s.x - e.x) * s.dir < 26 + Math.abs(s.vx)) { s.dead = true; e.fist = null; if (e.state === 'parted') { play(e, F, 'catch'); F.releaseToken(e); } F.sfx('clang'); } }
  else if (F.wallAt(s.x + s.dir * 8, s.y + 8, 4, 12)) { s.vx = -s.dir * 1.5; F.sfx('clang'); F.debris(s.x + s.dir * 8, s.y, 4, IRON); }
  if ((s.t & 3) === 0) F.spawnFx('spark', s.x - s.dir * 8, s.y);
}
// it stands with the empty cuff held up till the fist is home (`parted`: a state called `wait` the core would take for liberty, and walk it about)
const out = (e, F) => (e.fist ? play(e, F, 'wait', 'parted') : play(e, F, 'catch'));
export default own('irongolem', {
  ring: 'clang', fell: 'clang', lands: 'slam', wide: 20, poise: 0.4, guard: { odds: 0.26, r: 80, cd: [280, 400] }, steady: () => true,
  init(e) { e.turn = 0; e.low = false; },
  each(e) { e.liveCycle = true; e.harmless = /^(spent|loom|crush|spread|clap)$/.test(e.state); if (e.fist && e.fist.dead) e.fist = null; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'fist') { const s = e.face; e.fist = F.shoot(e, { x, y, vx: s * F.clamp(Math.sqrt(0.32 * (Math.abs(F.p.x - x) + 40)), 4.6, 8), vy: 0, r: 7, dir: s, flip: s < 0, ty: e.y - y, frames: [FIST[e.low ? 1 : 0]], dur: 99, life: 240, ghost: true, token: true, think: fistRun }); F.shake(2); }
    else if (v === 'slam') { F.shake(6); F.spawnFx('dust', x, e.y); F.spawnFx('dust', x - e.face * 20, e.y); F.debris(x, e.y - 2, 6, IRON); } else if (v === 'ring') F.shake(4); else { F.debris(x, y, 9, IRON); F.shake(5); }
  },
  // the chain between its wrist and its fist
  draw(ctx, e, sx, sy, F) {
    const s = e.fist; if (!s || s.dead || e.dying) return; const [cx, ay] = CUFF[e.anim] || CUFF.wait, ax = e.face * cx, bx = s.x - e.x - s.dir * 9, by = s.y - e.y, l = Math.hypot(bx - ax, by - ay), n = Math.floor(l / 4); if ((bx - ax) * s.dir < 3) return;
    for (let i = 0; i <= n; i++) { const t = i / Math.max(1, n), sag = Math.sin(t * Math.PI) * Math.min(5, l * 0.05); F.drawFrame(ctx, e, LINK[i & 1], sx + Math.round(ax + (bx - ax) * t), sy + Math.round(ay + (by - ay) * t + sag), false, null); }
  },
  aimhigh(e, F) { if (F.done(e)) out(e, F); },
  aimlow(e, F) { if (F.done(e)) out(e, F); },
  parted(e, F) { if (!e.fist || e.tm > 240) { F.releaseToken(e); rest(e, F, F.irnd(40, 60)); } },
  catch(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  loom(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'crush'); },
  crush(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'bowed', 'spent'); e.rt = 42; } },
  spread(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'clap'); },
  clap(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'locked', 'spent'); e.rt = 58; } },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(40, 60)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return;
    if (e.turn >= 3 && !e.fist) { e.turn = 0; play(e, F, 'rundown', 'spent'); e.rt = 76; F.sfx('clank'); return; }
    F.face(e);
    if (e.cd <= 0 && !e.fist && level(e, F, 50, 30)) {
      if (d < 74 && e.ncd <= 0) { if (begin(e, F, 'wide', 'melee', 200, F.irnd(420, 640), 'spread')) { e.turn++; return; } }
      else if (d < 66) { if (begin(e, F, 'loom', 'melee', 170)) { e.turn++; return; } }
      else if (d < 200 && F.seen(e) && begin(e, F, e.low ? 'aimhigh' : 'aimlow', 'ranged', 300)) { e.low = !e.low; e.turn++; return; }
    }
    if (d > (e.cd > 12 ? 84 : 150) && F.walk(e, 0.33)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });
