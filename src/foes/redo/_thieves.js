// What the city's four thieves share (snatcher.js, knifeman.js, roofrunner.js, bravo.js; painted by
// tools/art/foes/redo/thieves/): the drill of their old family (src/foes/cutpurses.js), its distances, rests and reach, and to
// that, for each man, one blow more and a guard of his own that runs on its own clock.
// A pure module: nothing here imports the engine. F is the core's helpers (src/foes.js).
//
// A man is a table, B = {
//   poise            the share of his life that staggers him;  air: he can be staggered off the ground too
//   free(e, F)       what he does when he is at liberty (idle, walk);  <state>(e, F) a state of his own
//   ev(e, F, name, x, y)  what a key of a clip lets go;  caught(e, F) his blow went home (never through a man who could not be hurt)
//   turn(e, a, F)    -> true when his guard turns the blow;  low(e, F) -> true while he is down under it: a blow struck standing
//                    goes over him, one struck crouching or a heavy one does not
//   each(e, F) every tick;  draw(ctx, e, sx, sy, F) what is laid over him;  settle: he has a clip of pulling up between his walk and his rest
//   init, die }
// A clip may carry go: { key: px a tick } (how he drives along the ground on it; he pulls up short of a man unless he means to go by:
// e.by) and tell: [key, kind, ticks, tip].
import { FREE, play, rest, reach, level, inFront, dust, sgn, dmgOf, set, startOf, drawAngled } from './_rogues.js';
export { play, rest, reach, level, inFront, dust, sgn, dmgOf, set, startOf, drawAngled };
// one clip run on into another, whatever he was at: the token kept
export function force(e, F, anim, state = anim) { F.anim(e, anim, true); e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
// what goes through a guard
export const through = (a) => a.cls === 'heavy' || !!a.el;
// swung at from close in front: he makes up his mind once a swing, and not every time
export function swungAt(e, F, odds, r) { const a = F.p.atk; if (!a || a === e.sawA || e.gcd > 0 || !e.ground || Math.abs(F.dx(e)) > r || !level(e, F, 44, 44)) return false; e.sawA = a; return Math.random() < odds; }
// is there a clear floor to a place dx px along from him?
export function clear(e, F, dx) { const s = sgn(dx), n = Math.abs(dx); for (let d = 14; d <= n; d += 14) if (F.solid(e.x + s * d, e.y - 20) || F.solid(e.x + s * d, e.y - 44) || F.floorAt(e.x + s * d, e.y - 10, e.y + 12) === null) return false; return e.x + dx > 16 && e.x + dx < F.G.rw - 16; }

function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      if (++j >= n) { if (!an.loop) break; j = 0; }
      const t = an.tell; if (t && t[0] === j && F.p && !e.dying) F.telegraph(e, t[1], e.short || t[2], { hold: false, tip: t[3], socket: true });
      const v = an.ev && an.ev[j], p = an.pt && an.pt[j]; if (v) said(e, F, B, v, p ? e.x + e.face * p[0] : e.x + e.face * 20, p ? e.y + p[1] : e.y - 30);
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx(e.anim === 'stab' || /attack|flourish/.test(e.anim) && B.thrusts ? 'stab' : 'swing');
    }
    e.fi = i;
  }
  const g = an.go && an.go[i]; if (g) { const d = F.dx(e) * e.face; if (g < 0 || e.by || d < 0 || d > F.st(e).w + 13) { if (F.step(e, e.face * g * (e.by || 1))) e.bump = 1; } }
  if (an.hit && an.hit[i] && !e.hd) { const was = F.p.inv; if (F.strike(e, an.hit[i], dmgOf(e, F))) { e.hd = true; if (B.caught && !was) B.caught(e, F); } }
}
function said(e, F, B, v, x, y) {
  if (B.ev && B.ev(e, F, v, x, y)) return; if (!F.seen(e, 20)) return;
  if (v === 'knees') F.sfx('step'); else if (v === 'thud') { dust(F, e.x - e.face * 20, e.y); F.sfx('thud'); } else if (v === 'stick' || v === 'blade') F.sfx('stab'); else if (v === 'stamp') { dust(F, e.x + e.face * 24, e.y); F.sfx('step'); } else if (v === 'swirl') F.sfx('dash');
}
// at him, until `want` px off; true while he walks. He covers the ground his feet cover (an.speed), and works them when he stops
export function close(e, F, want) {
  const adx = Math.abs(F.dx(e)); e.want = want;
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } rest(e, F); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); pace(e, F); return true; }
  if (e.state === 'walk') rest(e, F); return false;
}
export const pace = (e, F) => { const an = F.an(e), r = F.step(e, e.face * ((an && an.speed) || 1)); if (r) e.bump = r; return r; };
// away with him: a hop back if there is room, or he turns about and runs for t ticks
export function flee(e, F, t, anim = 'walk') { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); if (play(e, F, anim, 'flee')) e.fleeT = t; }
// a missile's velocity at his chest from (x, y)
export function aim(F, x, y, v, up = 30) { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; }

// Where he can be struck is where his body is in this key (an.body); where he hurts to touch is what it always was
function bodied(e, F) {
  Object.defineProperty(e, 'box', { configurable: true, set() {}, get() { if (e.dying || e.state === 'death' || e.reel > 0 || e.raiding) return null; const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; return b ? [e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2], e.y + b[1], b[2], b[3]] : null; } });
  Object.defineProperty(e, 'tbox', { configurable: true, set() {}, get() { const s = F.st(e); return [e.x - s.w, e.y - s.h, s.w * 2, s.h]; } });
}
export const thief = (kind, B, stats = {}) => ({
  kind, stats: { agile: true, drill: 1, ...stats },
  init(e, F) { bodied(e, F); e.own = Math.random(); rest(e, F); e.cd = F.irnd(30, 70); e.cd2 = 0; e.ncd = F.irnd(90, 220); e.gcd = F.irnd(30, 110); e.kb = e.pz = e.wait = e.cornered = e.by = 0; if (B.init) B.init(e, F); },
  think(e, F) {
    if (!F.an(e)) return;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd -= e.rally > 0 ? 2 : 1; if (e.rally > 0) e.rally--; for (const c of ['cd2', 'ncd', 'gcd', 'cornered']) if (e[c] > 0) e[c]--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (B.settle) { if (e.anim === 'idle' && e.wasA === 'walk') F.anim(e, 'settle', true); else if (e.anim === 'settle' && F.done(e)) F.anim(e, 'idle', true); e.wasA = e.anim; }
    if (B.each) B.each(e, F); run(e, F, B); const s = e.state, near = Math.abs(F.dx(e)), an = F.an(e), i = F.frame(e), w = F.st(e).w;
    if (near < w + 11 && e.ground && !e.by && s !== 'flee' && level(e, F) && (FREE[s] || (an && (an.hit || an.tell) && (i < 2 || (near < w + 8 && !(an.hit && an.hit[i])))))) F.step(e, -sgn(F.dx(e)));   // as he draws back for a blow he makes himself room, and gives it up again when the men behind push him in: he never stands in a man
    e.untargetable = false; e.harmless = !!e.by;
    if (B.low && B.low(e, F)) { const a = F.p.atk; e.untargetable = !!a && a.stance !== 'crouch' && a.cls !== 'heavy'; }
    if (FREE[s]) {
      if (s === 'walk' && e.anim !== 'walk') e.state = 'idle';   // the core's footwork stood him still: he decides again
      e.by = 0; if (F.p.dead) { if (s !== 'idle') rest(e, F); return; }
      if (!F.aware(e)) { if (s !== 'idle') rest(e, F); return; }
      B.free(e, F); if (FREE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8);
    } else if (B[s]) B[s](e, F);
    else if (s === 'flee') { pace(e, F); if (e.bump || --e.fleeT <= 0) { if (e.bump) e.cornered = 60; F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
    else if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    a = a || {}; if (B.turn && B.turn(e, a, F)) return false; if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt';
    if ((a.cls === 'heavy' || e.pz >= e.hpMax * B.poise * (busy ? 2 : 1)) && (e.ground || B.air)) { e.pz = 0; e.tg = null; e.by = 0; F.releaseToken(e); force(e, F, 'hurt'); e.kb = sgn(e.x - F.p.x) * (a.cls === 'heavy' ? 3 : 1.8); e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.rally = 0; e.untargetable = false; e.by = 0; force(e, F, 'death'); e.vx = 0; if (B.die) B.die(e, F); return true; },
  dieThink(e, F) {
    run(e, F, B);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); if (B.draw) B.draw(ctx, e, sx, sy, F); },
});
