// Thistledown, remade: painted by tools/art/foes/redo/plants/thistle.mjs. It fights as it did (its numbers and its drifting are
// src/foes/plants.js's own): it floats at him, swells with its down on end, bursts into eight barbs, and is spent. New:
//   sow    seldom, when he is under it: it hauls itself up with all its down drawn over it and shakes for thirty-one ticks,
//          then lets three seeds go, a man's width and more between them, that sink slowly. Cut them, or walk out from under.
//          It is bald after that, and cannot burst, until its down has grown again
//   shut   seldom, at the sound of his swing: it folds its down up over itself. A light blow only wafts it off. Fire or a heavy
//          blow opens it; and it opens by itself fifty ticks after it shut, limp and dazed, whatever has landed on it
import { go, FR, twoBoxes, hears, opens, from, show, drop } from './_plants.js';
const BARB = FR('thistle', 'barb', 16), SEED = FR('thistle', 'seed', 4), HURT = [-10, -28, 10, -4], BIG = [-14, -37, 14, -6], TCH = [-9, -26, 9, -2];
const drift = (e, F) => { F.releaseToken(e); e.fired = false; e.harmless = false; e.hurt = HURT; go(e, e.bald > 0 ? 'bald' : 'drift', F, e.bald > 0 ? 'bald' : 'idle'); };

export default {
  kind: 'thistle',
  init(e, F) { twoBoxes(e, HURT, TCH); e.ph = F.rnd(0, 6); e.bald = 0; e.cd = F.irnd(30, 70); e.sowCd = F.irnd(160, 340); e.guardCd = F.irnd(60, 200); e.heard = null; go(e, 'drift', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, s = e.state, i = F.frame(e); e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.sowCd > 0) e.sowCd--;
    if (e.anim === 'hurt' || e.anim === 'hurtB') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) drift(e, F); return; }
    if (s === 'drift' || s === 'idle' || s === 'wait') {
      e.state = 'drift'; F.anim(e, 'idle'); F.face(e); e.ph += 0.05;
      F.fly(e, p.x - Math.sign(dx || 1) * 6, p.y - 34 + Math.sin(e.ph) * 14, 0.03, 0.8);
      if (hears(e, F, 84, 0.5)) { e.guardCd = F.irnd(300, 440); go(e, 'shut', F, 'guard'); F.sfx('tick'); return; }
      if (e.sowCd <= 0 && Math.abs(dx) < 84 && F.dist(e) > 50 && F.seen(e, -10)) { if (F.claimToken(e, 1, 90, 'ranged')) { e.sowCd = F.irnd(420, 600); e.fired = false; go(e, 'sow', F, 'sow'); return; } e.sowCd = 30; }
      if (Math.hypot(dx, p.y - 26 - e.y) < 46) { e.hurt = BIG; go(e, 'swell', F, 'attack'); F.telegraph(e, 'glint', 20, { hold: false, tip: [3, -23] }); }
      return;
    }
    if (s === 'bald') {   // it keeps off, up and to one side, till its down is back
      const sd = Math.sign(e.x - p.x) || 1; F.anim(e, 'bald'); F.face(e); e.ph += 0.05; F.fly(e, p.x + sd * 58, p.y - 58 + Math.sin(e.ph) * 10, 0.03, 0.8); if (--e.bald <= 0) go(e, 'grow', F, 'grow'); return;
    }
    e.vx *= 0.9; e.vy *= 0.9;
    if (s === 'grow') { F.move(e); if (F.done(e)) drift(e, F); return; }
    if (s === 'sow') {
      if (!e.fired) { const ty = Math.max(p.y - 96, F.G.cam.y + 60); e.vy += F.clamp((ty - e.y) * 0.02, -0.26, 0.1); e.vx += F.clamp((p.x - e.x) * 0.004, -0.1, 0.1); e.vy = F.clamp(e.vy, -2, 1); }
      F.move(e); if (e.tm === 10) F.telegraph(e, 'glint', 20, { hold: false, tip: [2, -40] }); if (e.tm > 15 && e.tm < 31 && e.tm % 5 === 1) F.sfx('step');
      if (F.an(e).ev[i] && !e.fired) {
        e.fired = true; e.bald = F.irnd(220, 300); F.sfx('swing');
        for (const k of [-1, 0, 1]) F.shoot(e, { x: e.x + k * 8, y: e.y - 26, vx: k * 1.5, vy: -0.7, r: 4, life: 260, dmg: Math.ceil(F.st(e).atk * 0.7), frames: SEED, dur: 9, parry: true, think(q) { q.t0 = (q.t0 || 0) + 1; q.vx = q.t0 < 26 ? q.vx * 0.94 : Math.cos(q.t0 * 0.09 + 1) * 0.16; q.vy = Math.min(0.62, q.vy + 0.05); } });
      }
      if (F.done(e)) drift(e, F); return;
    }
    if (s === 'swell') {
      F.move(e);
      if (F.an(e).ev[i] && !e.fired) {
        e.fired = true; e.harmless = true; e.bald = 1; e.hurt = HURT; F.sfx('shot');
        for (let q = 0; q < 8; q++) { const a = (q / 8) * Math.PI * 2 + 0.2, vx = Math.cos(a) * 2.6, vy = Math.sin(a) * 2.6; F.shoot(e, { x: e.x, y: e.y - 16, vx, vy, frames: [BARB[((Math.round((a / (Math.PI * 2)) * 16) % 16) + 16) % 16]], r: 3, life: 36, ghost: true }); }
      }
      if (F.done(e)) { e.vy = 0; go(e, 'spent', F, 'fallB'); }   // it has thrown all it had: it comes down, and that is the end of it
      return;
    }
    if (s === 'spent') { drop(e, F, 'fallB', 'deathB', 0.1, 2); return; }
    if (s === 'shut') { e.vy += 0.02; F.move(e); if (e.anim === 'waft' && F.done(e)) { F.anim(e, 'guard', true); e.at = 7; } if (e.tm >= 50) { e.harmless = true; go(e, 'daze', F, 'daze'); } return; }   // (its own clock)
    if (s === 'daze') { e.vy = Math.min(e.vy + 0.05, 0.4); if (F.floorAt(e.x, e.y - 4, e.y + 14) !== null) e.vy = Math.min(e.vy, 0); F.move(e); if (F.done(e)) drift(e, F); return; }
    drift(e, F);
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;
    const away = from(e, F);
    if (e.state === 'shut' && a) { if (!opens(a)) { e.vx = away * 2.4; e.vy = -0.7; F.anim(e, 'waft', true); return false; } e.vx = away * 1.4; e.harmless = true; go(e, 'daze', F, 'daze'); return true; }
    if (e.state === 'swell' || e.state === 'spent') return true;   // (as ever: once it has begun to swell only its death stops it)
    F.releaseToken(e); e.harmless = true; e.fired = false; e.vx = away * 1.4; const b = e.bald > 0; e.state = b ? 'bald' : 'drift'; F.anim(e, b ? 'hurtB' : 'hurt', true); return true;
  },
  // it sinks under its own down as any seed does, and tips over where it comes to rest
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; const b = e.bald > 0 ? 'B' : ''; e.fallen = b; e.vx = from(e, F) * 0.8; e.vy = Math.min(e.vy || 0, 0); if (e.state === 'spent' && e.anim === 'deathB') return true; F.anim(e, 'fall' + b, true); return true; },
  dieThink(e, F) { const b = e.fallen; if (e.anim === 'fall' + b) e.x += Math.sin(e.at * 0.12) * (b ? 0.1 : 0.4); drop(e, F, 'fall' + b, 'death' + b, b ? 0.14 : 0.06, b ? 3 : 1.5); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
