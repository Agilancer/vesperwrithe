// The Lycan Whelp, remade (painted by tools/art/foes/redo/lycans/lycanwhelp.mjs): one snap at your shins and a breath after
// it, and the drop from a bough with its warning, as ever. And two things of its own:
//   dash   its chest goes to the ground, rump and tail up and wagging; then it comes along the floor at your ankles. Jump it
//   flat   swung at, it may throw itself flat: a blow struck standing slides off its back. One struck low, a heavy one, or
//          one that comes down on it from a leap does not. It gets up when it gets up, however you beat on it
import { go, since, pose, rest, near, level, fresh, blow, hears, boxes, planted, drawTurning, toward, falling, offPerch } from './_lycans.js';
import { breaks } from './_insects.js';

const tok = (e, F) => F.claimToken(e, 1, 140);
const flat = (e) => e.state === 'flat' && e.anim !== 'flatout', over = (e) => since(e) >= e.guardT;
const SLIDE = [2.4, 1.8, 1.2, 0.8, 0.4];   // what is left of the run, two ticks each
const DO = {
  perch(e, F) {
    e.noNav = true;
    if (e.state === 'watch') { if (!F.done(e) || since(e) < 19) return; e.perch = null; e.noNav = false; e.y += 4; F.jump(e, -0.5, e.face * 0.7); go(e, F, 'air'); F.sfx('jump'); return; }
    F.face(e); if (e.anim !== 'lurk') F.anim(e, 'lurk', true);
    if (!F.p.dead && F.dy(e) > 40 && F.dy(e) < 300 && Math.abs(F.dx(e)) < e.perch.range && tok(e, F)) { go(e, F, 'watch', 'crouch'); F.sfx('tick'); }
  },
  air(e, F) { e.at = (e.vy < -1 ? 0 : e.vy < 1.2 ? 1 : 2) * 5; blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); } },
  land(e, F) { if (F.done(e)) rest(e, F, 50); },
  attack(e, F) { blow(e, F); if (fresh(e, F) === 3) F.sfx('stab'); if (F.done(e)) { go(e, F, 'rest', 'idle'); e.cd = 58; F.releaseToken(e); } },
  rest(e, F) { if (since(e) >= 25) pose(e, F, 'idle'); },
  howl(e, F) { if (fresh(e, F) === 3) F.sfx('groan'); if (F.done(e)) rest(e, F, 20); },
  wag(e, F) {
    if (since(e) < 12) F.face(e); if (!F.done(e)) return; go(e, F, 'dash');
    if (!F.lunge(e, 3.4, 26, { box: [2, -20, 22, 20], dmg: F.st(e).atk, dec: 1 })) return rest(e, F, 40);
    const way = e.face; F.sfx('dash'); e.mv.after = (q) => { q.face = way; go(q, F, 'skid'); F.spawnFx('dust', q.x + way * 10, q.y); };   // it goes on the way it was going, past him or not
  },
  skid(e, F) {
    const v = SLIDE[(since(e) - 1) >> 1]; if (v) F.nudge(e, e.face * v); if (since(e) === 6) F.spawnFx('dust', e.x + e.face * 12, e.y);
    if (F.done(e)) { F.face(e); go(e, F, 'rest', 'idle'); e.cd = 58; F.releaseToken(e); }
  },
  flat(e, F) {
    const a = e.anim; if (a === 'flatout') { if (F.done(e)) rest(e, F, Math.min(e.cd, 10)); return; }
    if (over(e)) F.anim(e, 'flatout', true); else if (a !== 'flat' && F.done(e)) F.anim(e, 'flat', true);
  },
  hurt(e, F) { if (F.done(e) || since(e) > 30) rest(e, F); },
};
function hunt(e, F) {
  const dx = Math.abs(F.dx(e)), wild = e.rally > F.G.tick;
  if (wild && !e.answered) {   // it answers the big one, each in its own time
    if (e.ansT === undefined) { if (dx > 90) e.ansT = F.G.tick + F.irnd(4, 40); else e.answered = true; }
    else if (F.G.tick >= e.ansT && e.ground) { e.answered = true; if (dx > 44) { F.face(e); return go(e, F, 'howl'); } }
  }
  if (e.ground && hears(e, F, 62, 0.4)) { F.face(e); go(e, F, 'flat', 'flatin'); e.guardT = F.irnd(30, 44); e.guardCd = F.irnd(150, 230); return; }
  if (e.cd <= 0 && near(e, F, 30, 20) && tok(e, F)) { F.face(e); return go(e, F, 'attack'); }
  if (e.cd <= 0 && (!wild || e.answered) && e.ground && dx > 56 && dx < 100 && level(e, F, 20) && !(e.dashT > F.G.tick) && F.seen(e) && tok(e, F)) { e.dashT = F.G.tick + F.irnd(220, 340); F.face(e); go(e, F, 'wag'); F.telegraph(e, 'glint', 30, { hold: false, tip: [16, -12, 6, 6] }); return; }
  if (e.cd > 20 && dx < 60) { F.face(e); return pose(e, F, 'idle'); }
  if (wild && dx > 100) toward(e, F, 2.2, 22, 'run'); else toward(e, F, 1.6, 22);
}
function brain(e, F) { if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; if (e.perch) DO.perch(e, F); else if (DO[e.state]) DO[e.state](e, F); else hunt(e, F); }
export default {
  kind: 'lycanwhelp', stats: { agile: true },
  init(e, F) { e.cd = Math.round(F.rnd(40, 90)); boxes(e, F); go(e, F, 'idle'); },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (flat(e) && a && !a.quiet && a.stance === 'stand' && !breaks(a)) { if (!over(e)) { F.anim(e, 'flathit', true); for (const x of [-16, 17]) F.spawnFx('dust', e.x + e.face * x, e.y); } return false; }
    if (e.hp - dmg > 0 && !(a && a.quiet)) { e.tg = null; offPerch(e); go(e, F, 'hurt'); }
  },
  die(e, F) { go(e, F, 'death'); e.vx = 0; return true; },
  dieThink(e, F) { if (fresh(e, F) === 4) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } falling(e, F); },
  draw: drawTurning('lycanwhelp'),
};
