// The Pall Moth, remade: painted by tools/art/foes/redo/insects/moth.mjs. It fights as it did (its numbers, its flight and
// its powder are src/foes/insects.js's own): it drifts above him in slow eights and crosses over him now and then; it turns
// full on him, throws its wings high and beats down three times, a puff, a pair, a wide pair (walk out from under them); or
// it stoops beside his shins, draws its wings up behind it and claps a cloud along the floor (jump it). New:
//   dive    seldom: it shuts its wings together over its back and hangs nose down for twenty-eight ticks, then comes
//           through where he stood. Walk on, either way, or strike it as it comes. It hangs open and slow for a moment after
//   guard   seldom, at the sound of his swing: it shuts its wings over itself, four eyes wide open. A light blow is turned,
//           and twenty ticks after the powder bursts off them at him, once (stand back from it). Fire, or a heavy blow, knocks it open and leaves it
//           dazed; and it opens by itself fifty-two ticks after it shut, whatever has landed on it
import { go, FR, twoBoxes, hears, breaks, drop } from './_insects.js';
const SCALE = FR('moth', 'scale', 8), HURT = [-16, -56, 16, -18], TCH = [-10, -46, 10, -20];
const puff = (e, F, x, y, vx, vy, life, o) => F.shoot(e, { x, y, vx, vy, frames: SCALE, dur: Math.ceil(life / 8), r: 8, life, ghost: true, dmg: F.st(e).atk, ...o });
const foot = (F) => F.floorAt(F.p.x, F.p.y - 4, F.p.y + 200) ?? F.p.y;
const free = (e, F, lo, hi) => { F.releaseToken(e); e.fired = false; e.harmless = false; e.cd = F.irnd(lo, hi); go(e, 'hover', F, 'idle'); };

export default {
  kind: 'moth',
  init(e, F) { twoBoxes(e, HURT, TCH); e.cd = F.irnd(30, 80); e.side = F.rnd(0, 1) < 0.5 ? -1 : 1; e.guardCd = F.irnd(60, 180); e.diveCd = F.irnd(260, 460); e.heard = null; go(e, 'hover', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, st = F.st(e), dx = p.x - e.x; e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.diveCd > 0) e.diveCd--;
    if (e.anim === 'hurt') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) free(e, F, 40, 90); return; }
    const s = e.state, i = F.frame(e);
    if (s === 'hover') {
      if (e.tm > (e.pass ?? (e.pass = F.irnd(160, 240)))) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(160, 240); e.tm = 0; }
      const far = Math.abs(e.x - (p.x + e.side * 46)) > 50, u = e.t * 0.03 + (e.ph8 ?? (e.ph8 = F.rnd(0, 6)));
      if (far) F.fly(e, p.x + e.side * 46, p.y - 100, 0.07, 1.5); else F.fly(e, p.x + e.side * 46 + Math.sin(u) * 30, p.y - 72 + Math.sin(u * 2) * 12, 0.05, 1);   // (twenty lower than it was: the old box hung that far under the moth that was drawn; now a leaping blade finds the body itself there)
      e.face = far && Math.abs(e.vx) > 0.4 ? Math.sign(e.vx) : Math.abs(dx) > 10 ? Math.sign(dx) : e.face; F.anim(e, 'idle');
      if (hears(e, F, 96, 0.5)) { e.guardCd = F.irnd(320, 460); e.burst = false; e.shed = 0; F.face(e); go(e, 'guard', F, 'guard'); F.sfx('tick'); return; }
      if (--e.cd <= 0 && !far && Math.abs(dx) < 90 && F.seen(e, -10)) {
        if (!F.claimToken(e, 1, 160, 'ranged')) { e.cd = F.irnd(16, 30); return; }
        e.fired = false; e.n = 0;
        if (e.diveCd <= 0 && Math.abs(dx) > 26 && e.y < p.y - 40) { e.diveCd = F.irnd(520, 720); F.face(e); go(e, 'poise', F, 'poise'); return; }
        e.feint = !e.feint && F.rnd(0, 1) < 0.35;
        if (e.feint) { go(e, 'stoop', F, 'stoop'); F.telegraph(e, 'glint', 16, { hold: false, tip: [8, -46] }); F.trail(e, 24); } else { F.face(e); go(e, 'beat', F, 'attack'); }
      }
      return;
    }
    if (s === 'stoop') {   // down beside him at his shins
      const sd = Math.sign(e.x - p.x) || e.side, ty = foot(F) - 4; F.fly(e, p.x + sd * 56, ty, 0.22, 2.4); e.face = -sd;
      if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 44) go(e, 'roll', F, 'roll');
      return;
    }
    if (s === 'dive') {
      F.move(e); const an = F.an(e); if (!e.fired && an.hit && F.strike(e, an.hit[i], Math.ceil(st.atk * 0.6))) e.fired = true;
      const f = F.floorAt(e.x, e.y - 30, e.y + 24); if (e.tm > 34 || (f !== null && e.y > f - 12) || (e.x - p.x) * e.face > 44 || F.solid(e.x + e.vx * 3, e.y - 26)) { go(e, 'brake', F, 'brake'); e.vy = -1.8; e.vx *= 0.6; F.sfx('swing'); }
      return;
    }
    if (s === 'brake') { e.vx *= 0.92; e.vy *= 0.95; F.move(e); if (F.done(e)) { e.side = e.face; e.tm = 0; free(e, F, 90, 140); } return; }
    e.vx *= 0.9; e.vy *= 0.9;
    if (s === 'guard') e.vy = 0.4; F.move(e);
    if (s === 'roll') {
      if (e.tm === 14) F.telegraph(e, 'glint', 16, { hold: false, tip: [-24, -60] });
      if (F.an(e).ev[i] && !e.fired) { e.fired = true; puff(e, F, e.x + e.face * 16, foot(F) - 10, e.face * 1.5, 0, 90); e.vx = -e.face * 1.2; F.sfx('cast'); }
      if (F.done(e)) { e.vy = -2.2; free(e, F, 90, 140); }
      return;
    }
    if (s === 'beat') {
      if (e.tm === 10 && e.n === 0) F.telegraph(e, 'glint', 14, { hold: false, tip: [0, -62] });
      if (F.an(e).ev[i] && !e.fired) {
        e.fired = true; e.vy = -1.2; const k = e.n, x = e.x, y = e.y - 26, [lx] = F.leadAim(x, y, 0.8, 0.7, 0), xs = k === 0 ? [F.clamp(lx * 0.6, -0.5, 0.5)] : k === 1 ? [-0.3, 0.3] : [-0.75, 0.75];
        for (const vx of xs) puff(e, F, x + vx * 16, y, vx, 0.55, 64);
        F.sfx('cast');
      }
      if (F.done(e)) { e.fired = false; if (++e.n < 3) go(e, 'beat', F, 'attack'); else free(e, F, 100, 150); }   // the next wingbeat
      return;
    }
    if (s === 'poise') {
      if (e.tm === 8) { F.telegraph(e, 'glint', 20, { hold: false, tip: [10, -30] }); F.sfx('tick'); }
      if (e.tm < 20) { F.face(e); e.ax = p.x; e.ay = p.y - 30; }   // from here on it has chosen its line: he may leave it
      if (F.done(e)) { const x = e.ax - e.x, y = e.ay - (e.y - 26), d = Math.hypot(x, y) || 1; e.vx = (x / d) * 3.6; e.vy = (y / d) * 3.6; e.fired = false; F.trail(e, 30); go(e, 'dive', F, 'dive'); F.sfx('dash'); }
      return;
    }
    if (s === 'guard') { if (e.burst && e.shed && e.tm >= e.shed) { e.shed = 0; const s = Math.sign(F.p.x - e.x) || e.face; puff(e, F, e.x + s * 14, e.y - 36, s * 1.1, 0.35, 40, { dmg: Math.ceil(F.st(e).atk * 0.6) }); puff(e, F, e.x + s * 8, e.y - 22, s * 0.5, 0.7, 40, { dmg: Math.ceil(F.st(e).atk * 0.6) }); F.sfx('cast'); }
      if (e.tm >= 52) free(e, F, 40, 80); else if (e.anim === 'puff') { if (F.done(e)) { F.anim(e, 'guard', true); e.at = 14; } } else if (F.done(e)) free(e, F, 40, 80); return; }
    if (s === 'daze') { e.vy = Math.min(e.vy + 0.05, 0.5); if (F.done(e)) free(e, F, 50, 90); return; }
    go(e, 'hover', F, 'idle');
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;   // a burn, a venom: it does not flinch at each tick of it
    if (e.state === 'guard' && a) {
      if (!breaks(a) && a.el !== 'fire') {
        e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.4; F.anim(e, 'puff', true);
        if (!e.burst) { e.burst = true; e.shed = e.tm + 20; F.telegraph(e, 'glint', 20, { hold: false, tip: [0, -50] }); }
        return false;
      }
      e.harmless = true; F.releaseToken(e); go(e, 'daze', F, 'daze'); return true;
    }
    F.releaseToken(e); e.fired = false; e.harmless = true; e.state = 'hover'; F.anim(e, 'hurt', true); return true;
  },
  // it comes down like a leaf, nose first, and lies under its own wings
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; e.vy = Math.min(e.vy || 0, 0) - 0.8; F.anim(e, 'fall', true); return true; },
  dieThink(e, F) { if (e.anim === 'fall') e.x += Math.sin(e.at * 0.2) * 0.6; drop(e, F, 'fall', 'death', 0.12, 2.6); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
