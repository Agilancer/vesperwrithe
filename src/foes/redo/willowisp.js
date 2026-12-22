// The Will-o'-Wisp, remade: painted by tools/art/foes/redo/wisps/willowisp.mjs. It fights as it did (its numbers and its
// flight are src/foes/wisps.js's own): it hangs off to one side of him, swells and glares (the tell), streaks through where
// he was, gutters out, and comes back somewhere else beside him; and now an ember burns first in the very place it will come
// back to. New:
//   candle   now and then, when he stands on ground that runs on to him from under it: it draws itself up thin and tall and
//            holds so for twenty-eight ticks, while sparks light along the ground toward him; then a low flame stands up on
//            each of them in turn. Jump them, or step back past the last. It hangs dim and slow while they burn
//   bud      seldom, at the sound of his swing: it folds its fire shut over its heart. A light blow is turned. A heavy one,
//            and holy, ice or wind, bursts it open and leaves it dazed; and it opens by itself forty-four ticks after it shut,
//            whatever has landed on it
import { go, FR, twoBoxes, hears, breaks, drop } from './_insects.js';
const HURT = [-8, -23, 8, 0], TCH = [-6, -18, 6, -4], MID = 11, ANG = [118, 90, 66, 42, 14];
const EMBER = FR('willowisp', 'ember', 4), SPARK = FR('willowisp', 'spark', 3), FLARE = FR('willowisp', 'flare', 8);
const HOLD = 37, STEP = 15, EACH = 5, MAX = 10;   // the row: when its first flame stands up, how far apart they are, how long after one another
const brake = (e, k = 0.8) => { e.vx *= k; e.vy *= k; e.x += e.vx; e.y += e.vy; };
const hide = (e, on) => { e.harmless = on; e.untargetable = on; };
const free = (e, F, lo, hi) => { F.releaseToken(e); hide(e, false); e.fired = false; e.at0 = null; e.row = null; e.cd = F.irnd(lo, hi); go(e, 'hover', F, 'idle'); };
const wet = (F, x, y) => (F.G.room.liquids || []).some((l) => x >= l.x0 * 16 && x < l.x1 * 16 + 16 && y >= l.y0 * 16 && y < l.y1 * 16 + 16);   // under water
const catches = (e, F) => { F.anim(e, 'back', true); e.at = 12; };   // what is left of it takes fire again: the last four keys of its coming back
const quench = (e) => { if (e.row) { e.row.on = false; e.row = null; } };
// the ground from under it to a step past him: a row of places a flame can stand, or none (a wall, a drop or water between them)
function rowTo(e, F) {
  const p = F.p, d = Math.sign(p.x - e.x) || e.face, under = (x, y) => F.floorAt(x, y - 15, y + 15); if (F.floorAt(p.x, p.y - 3, p.y + 5) === null) return null;
  const n = Math.min(MAX - 2, Math.ceil(Math.abs(p.x - e.x) / STEP)); if (n < 3) return null;
  const L = []; let y = p.y; for (let i = 0; i <= n; i++) { const x = p.x - d * i * STEP, f = under(x, y); if (f === null || F.solid(x, f - 6) || wet(F, x, f - 2)) break; L.unshift([x, f]); y = f; }
  if (L.length < 4) return null;
  y = p.y; for (let i = 1; i <= 1; i++) { const x = p.x + d * i * STEP, f = under(x, y); if (f === null || F.solid(x, f - 6) || wet(F, x, f - 2)) break; L.push([x, f]); y = f; }
  return L;
}
// one flame of the row: a spark on the ground while it waits, then a low flame that stands up, burns and sinks
function flame(e, F, row, x, y, i, wait) {
  F.shoot(e, { x, y: -150, r: 6, life: wait + 26, ghost: true, pierce: true, dmg: Math.ceil(F.st(e).atk * 0.8), gx: x, gy: y, flip: (i & 1) === 1,
    think(s) { const t = s.t - wait; if (t < 0 && !row.on) { s.dead = true; return; } const live = t >= 4 && t < 20; s.y = live ? s.gy - 7 : -150; s.glow = t >= 0 ? 18 : 0; if (t === 0 && (i & 1) === 0) F.sfx('cast'); },
    draw(ctx, s, sx, sy) { const t = s.t - wait, ox = s.gx - s.x + sx, oy = s.gy - s.y + sy; if (t < 0) { if (s.t > 4 + i * 2) F.drawFrame(ctx, s, SPARK[(s.t >> 2) % 3], ox, oy, false, null); } else F.drawFrame(ctx, s, FLARE[Math.min(7, Math.floor(t / 3))], ox, oy, s.flip, null); } });
}

export default {
  kind: 'willowisp',
  init(e, F) { twoBoxes(e, HURT, TCH); e.cd = F.irnd(30, 80); e.guardCd = F.irnd(60, 200); e.candleCd = F.irnd(200, 420); e.heard = null; e.at0 = null; go(e, 'hover', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, s = e.state; e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.candleCd > 0) e.candleCd--;
    e.glows = e.glows || [[0, 0, 0]]; const g = e.glows[0]; g[0] = e.x; g[1] = e.y - MID; g[2] = s === 'ember' ? 0 : s === 'dim' || s === 'daze' ? 26 : 40;
    if (e.anim === 'hurt') { brake(e, 0.85); if (F.done(e)) free(e, F, 40, 80); return; }
    if (s === 'hover') {
      if (p.dead) { brake(e); return; }
      const side = e.x < p.x ? -1 : 1; F.fly(e, p.x + side * 80, p.y - 50, 0.06, 1.2); F.face(e);
      // (its licks stream behind it only while it goes forward; the key it is in is carried over)
      const on = e.anim === 'move', quick = e.vx * e.face > (on ? 0.4 : 0.7); if (quick !== on || !/^(idle|move)$/.test(e.anim)) { const k = F.frame(e); F.anim(e, quick ? 'move' : 'idle'); e.at = k * (quick ? 4 : 6); }
      if (hears(e, F, 84, 0.45)) { e.guardCd = F.irnd(320, 460); go(e, 'bud', F, 'bud'); F.sfx('tick'); return; }
      if (--e.cd > 0 || !F.seen(e, -10)) return;
      if (!F.claimToken(e, 1, 150, 'ranged')) { e.cd = F.irnd(14, 30); return; }
      if (e.candleCd <= 0) { const L = rowTo(e, F); if (L) { e.candleCd = F.irnd(460, 700); e.row = { on: true, n: L.length }; F.face(e); go(e, 'candle', F, 'candle'); F.telegraph(e, 'glint', 28, { hold: false, tip: [0, -46] }); L.forEach(([x, y], i) => flame(e, F, e.row, x, y, i, HOLD + i * EACH)); return; } e.candleCd = 60; }
      go(e, 'attack', F, 'attack'); return;
    }
    if (s === 'attack') {
      brake(e); if (e.tm < 20) F.face(e);
      if (F.done(e)) { const x = p.x - e.x, y = p.y - 30 - (e.y - MID), d = Math.hypot(x, y) || 1; e.vx = (x / d) * 3.4; e.vy = (y / d) * 3.4; e.low = p.y; e.face = Math.sign(e.vx) || e.face; const a = 90 - (Math.atan2(e.vy, Math.abs(e.vx)) * 180) / Math.PI; let k = 0; ANG.forEach((q, i) => { if (Math.abs(q - a) < Math.abs(ANG[k] - a)) k = i; }); go(e, 'dash', F, 'dash' + k); F.sfx('cast'); }
      return;
    }
    if (s === 'dash') {
      e.x += e.vx; e.y += e.vy;
      if (e.vy > 0 && e.y >= e.low - 8) { const f = F.floorAt(e.x, e.y - e.vy - 4, e.y + 1); if (f !== null) { e.y = f; e.vy = 0; if (Math.abs(e.vx) < 2.8) e.vx = e.face * 2.8; const at = e.at; F.anim(e, 'dash1'); e.at = at; } }   // come down to his floor, or a lower one, it skims along it
      if (e.tm > 44) {   // it goes out; the place it will come back to is chosen now, and shows from now on
        const sd = F.rnd(0, 1) < 0.5 ? -1 : 1, G = F.G; e.at0 = [F.clamp(p.x + sd * F.rnd(70, 110), 24, G.rw - 24), F.clamp(p.y - F.rnd(30, 70), 40, G.rh - 20)]; go(e, 'out', F, 'out');
      }
      return;
    }
    if (s === 'out') { brake(e); if (F.frame(e) >= 1) hide(e, true); if (F.done(e)) { [e.x, e.y] = e.at0; e.vx = e.vy = 0; F.face(e); go(e, 'ember', F, 'back'); e.at = 0; } return; }
    if (s === 'ember') { e.at = 0; if (e.tm >= 8) { e.at0 = null; go(e, 'back', F, 'back'); } return; }
    if (s === 'back') { F.face(e); if (F.done(e)) free(e, F, 36, 76); return; }
    if (s === 'candle') { brake(e); if (e.tm < 8) F.face(e); if (F.done(e)) { e.wait = EACH * (e.row ? e.row.n : 6) + 34; go(e, 'dim', F, 'dim'); } return; }
    if (s === 'dim') { F.releaseToken(e); e.vy += 0.004; brake(e, 0.96); if (e.tm === e.wait - 12) catches(e, F); if (e.tm >= e.wait) free(e, F, 40, 80); return; }
    if (s === 'bud') { brake(e); if (e.tm >= 44) free(e, F, 30, 60); else if (e.anim !== 'bud' && F.done(e)) { F.anim(e, 'bud', true); e.at = Math.max(8, e.tm); } return; }   // (a turned blow plays its flinch and the bud goes on; its clock is e.tm alone)
    if (s === 'daze') { brake(e, 0.94); if (e.tm === 38) catches(e, F); if (e.tm >= 50) free(e, F, 40, 80); return; }
    free(e, F, 40, 80);
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;   // a burn: it does not flinch at each tick of it
    if (e.state === 'bud' && a) {
      if (!breaks(a) && !/^(holy|ice|wind)$/.test(a.el || '')) { e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.2; F.anim(e, 'budhit', true); return false; }
      F.releaseToken(e); go(e, 'daze', F, 'daze'); return true;
    }
    F.releaseToken(e); if (e.state === 'daze' || e.state === 'dim') return true;   // it hangs there and takes it
    quench(e);
    hide(e, false); e.at0 = null; e.state = 'hover'; F.anim(e, 'hurt', true); return true;
  },
  // its fire goes out of the air: the black seed of it drops, and lies there while the last of it burns down
  die(e, F) { quench(e); F.releaseToken(e); e.tg = null; e.at0 = null; e.harmless = true; e.glows = null; e.vx *= 0.4; e.vy = -1; F.anim(e, 'fall', true); return true; },
  dieThink(e, F) { drop(e, F, 'fall', 'death', 0.14, 3); },
  draw(ctx, e, sx, sy, F) {
    if (e.at0) F.drawFrame(ctx, e, EMBER[(e.t >> 2) % 4], e.at0[0] - e.x + sx, e.at0[1] - MID - e.y + sy, false, null);
    if (e.state !== 'ember') F.drawAnim(ctx, e, sx, sy);
  },
};
