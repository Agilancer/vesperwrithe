// What the Duskrend and the Rimehowl share (painted by tools/art/foes/redo/lycans/_pack.mjs). The fight is their old family's
// (src/foes/moonfang.js), blow for blow: the breed's own word first, and every third time after it; between, a cut, a bite, a claw up at a man
// who goes over his head, a low rake from a step off, a spring from farther; on all fours when you are far; and at half his life he howls and is
// quicker for it. It runs on the werewolves' engine (_lycans.js). To that each has one move more and a guard. B = {
//   at        how far off his own word reaches;  special(e, F) begins it
//   own       { near, far, rest: [lo, hi], begin(e, F) }  the new move
//   guard     { odds, begin(e, F), turns(e, a, F) -> true when this blow is turned, struck(e, F) what he does with it }
//   daze      the clip he reels in when his guard is broken for good (src/stagger.js)
//   firm      a pattern of states no light blow shakes him out of
//   DO        his own states: fn(e, F) }
// A pure module: F is the core's helpers (src/foes.js).
import { go, since, pose, rest, level, near, fresh, blow, through, hears, boxes, planted, drawTurning, footsies, toward, falling } from './_lycans.js';
import { pays } from '../_beats.js';

export const tok = (e, F) => F.claimToken(e, 1, 170);
export const done = (e, F, cd = 28) => { rest(e, F, e.rage ? Math.round(cd * 0.62) : cd); F.releaseToken(e); };
export const pierces = (e, a, F) => through(e, a, F) || !!(a && (a.el === 'holy' || a.el === 'silver'));
export const glint = (e, F, n, tip) => F.telegraph(e, 'glint', n, { hold: false, tip: [...tip, 12, 12], socket: true });
// room for a run of d px: floor all the way, and no wall in it
export const clear = (e, F, d) => { for (let x = 20; x <= d; x += 16) if (F.wallAt(e.x + e.face * x, e.y, 6, 50) || F.floorAt(e.x + e.face * x, e.y - 6, e.y + 8) === null) return false; return true; };
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(14, 26)); if (e.anim === 'run') return halt(e, F); footsies(e, F, 54, 104, 0.8) || pose(e, F, 'idle'); };
const halt = (e, F) => { go(e, F, 'land', 'land'); e.after = 0; };
const flying = (e) => { e.at = (e.vy < -1.4 ? 0 : e.vy < 0.9 ? 1 : e.vy < 3 ? 2 : 3) * 6; };
const cut = (e, F, sp) => { if (F.frame(e) === 3) F.walk(e, sp); };

const BASE = {
  attack(e, F) { if (F.frame(e) < 2) F.face(e); blow(e, F); if (fresh(e, F) === 3) F.sfx('swing'); cut(e, F, 1.4); if (F.done(e)) done(e, F); },
  bite(e, F) { if (F.frame(e) < 1) F.face(e); blow(e, F); if (fresh(e, F) === 2) F.sfx('swing'); if (F.frame(e) === 2) F.walk(e, 2); if (F.done(e)) done(e, F); },
  upclaw(e, F) { if (F.frame(e) < 1) F.face(e); blow(e, F); if (fresh(e, F) === 2) F.sfx('swing'); if (F.done(e)) done(e, F); },
  dash(e, F) { if (F.frame(e) < 2) F.face(e); blow(e, F); const i = F.frame(e); if (fresh(e, F) === 3) { F.sfx('swing'); F.trail(e, 8); } if (i === 3) F.walk(e, 4); else if (i === 4) F.walk(e, 0.6); if (F.done(e)) done(e, F); },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 4.5, e.face * F.clamp((Math.abs(F.dx(e)) - 25) / 35, 1.4, 4.2)); go(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { flying(e); if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); e.after = 34; F.sfx('land'); F.spawnFx('dust', e.x, e.y); } },
  land(e, F) { if (F.done(e)) done(e, F, Math.max(e.cd, e.after ?? 30)); },
  howl(e, F) { if (fresh(e, F) === 2) { F.sfx('growl'); F.shake(3); } if (F.done(e)) rest(e, F, 8); },
  hurt(e, F) { if (!F.done(e) && since(e) <= 30) return; rest(e, F); if (!(e.guardCd > 0) && near(e, F, 90, 30) && F.rnd() < 0.35) e.B.guard.begin(e, F); },
};
function hunt(e, F, B) {
  const dx = Math.abs(F.dx(e)), dy = F.dy(e), n = e.turn, W = B.own;
  if (!e.ground) return; if (F.p.dead || dx > 348 || Math.abs(dy) > 104) return pose(e, F, 'idle');
  if (!e.rage && e.hp < e.hpMax * 0.5) { e.rage = true; F.face(e); return go(e, F, 'howl'); }
  if (hears(e, F, 84, B.guard.odds)) return B.guard.begin(e, F);
  if (e.cd <= 0) {
    const now = (fn) => { if (!tok(e, F)) return busy(e, F); F.face(e); e.turn++; e.tm = 0; fn(); return true; };
    if (e.ncd <= 0 && dx >= W.near && dx <= W.far && level(e, F, 26) && F.seen(e) && clear(e, F, Math.min(dx, W.far))) { if (!tok(e, F)) return busy(e, F); F.face(e); e.ncd = F.irnd(...W.rest); return W.begin(e, F); }
    if (n % 3 === 0 && dx < B.at && F.seen(e)) return now(() => B.special(e, F));
    if (dx < 56) return now(() => {
      if (dy < -21 || n % 4 === 2) { glint(e, F, 18, [-40, -58]); return go(e, F, 'upclaw'); }
      if (dx < 36) { glint(e, F, 18, [30, -52]); return go(e, F, 'bite'); } glint(e, F, 21, [-48, -92]); go(e, F, 'attack'); });
    if (n % 3 === 1 && dx > 102 && dx < 176 && Math.abs(dy) < 20 && clear(e, F, dx - 20)) return now(() => { glint(e, F, 16, [22, -44]); go(e, F, 'crouch'); });
    if (n % 3 === 2 && dx < 88 && Math.abs(dy) < 30) return now(() => { glint(e, F, 22, [-50, -58]); go(e, F, 'dash'); });
  }
  if (e.anim === 'run' && !e.mv && dx < 72) return halt(e, F);
  if (e.cd > 0 && e.anim !== 'run' && dx < 124 && level(e, F, 50) && footsies(e, F, 54, 100, 0.8)) return;
  if (dx > (e.anim === 'run' ? 72 : 96)) toward(e, F, e.rage ? 2.6 : 2.3, 34, 'run'); else toward(e, F, 0.9, 40);
}
export const wolf = (kind, B, stats = {}) => {
  const DO = { ...BASE, ...B.DO }, TURN = drawTurning(kind), LOOSE = /^(idle|move|run|crouch)$/;
  function brain(e, F) { if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; if (e.ncd > 0) e.ncd--; e.harmless = false; e.straight = false; if (DO[e.state]) DO[e.state](e, F); else hunt(e, F, B); }
  return {
    kind, stats: { w: 15, h: 73, stride: 0, ...stats },
    init(e, F) { e.B = B; e.esc = Infinity; e.turn = 0; e.cd = 12; e.ncd = F.irnd(120, 260); boxes(e, F); go(e, F, 'idle'); },
    think(e, F) { if (F.an(e)) planted(e, F, (a, b) => brain(a, b)); },
    hit(e, dmg, a, F) {
      if (a && a.quiet) return;
      if (e.guarding && !pierces(e, a, F)) { B.guard.struck(e, F, a); return false; }
      if (e.state === 'spent') pays(e, F, dmg, a); if (e.hp - dmg <= 0) return;
      const heavy = a && a.cls === 'heavy'; if (!e.ground || e.state === 'spent' || (B.firm.test(e.state) && !heavy)) return; if (!heavy && !LOOSE.test(e.state) && !e.guarding) return;
      if (e.guarding) e.guardCd = 260; e.guarding = false; if (!heavy && (e.flT || 0) > F.G.tick) return; e.flT = F.G.tick + 44; e.tg = null; F.releaseToken(e); go(e, F, 'hurt'); F.sfx('groan');
    },
    staggered(e, F, on) { e.guarding = e.straight = e.noNav = false; if (on) F.anim(e, B.daze, true); else rest(e, F, 40); },
    die(e, F) { F.releaseToken(e); e.guarding = false; e.tg = null; go(e, F, 'death'); e.vx = 0; e.noNav = false; e.harmless = true; return true; },
    dieThink(e, F) { const i = fresh(e, F); if (i === 2) F.sfx('groan'); if (i === 7) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } falling(e, F); },
    draw(ctx, e, sx, sy, F) { TURN(ctx, e, sx, sy, F); if (B.draw) B.draw(ctx, e, sx, sy, F); },
  };
};
export { go, since, rest, fresh, blow, near };
