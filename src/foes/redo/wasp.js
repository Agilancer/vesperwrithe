// The Spire Wasp, remade: painted by tools/art/foes/redo/insects/wasp.mjs. It fights as it did (its numbers and its flight are
// src/foes/insects.js's own): it hangs off to one side of him, brings its sting round under it, and darts straight at him,
// and is on his other side when it has gone by. The aim is held twenty-eight ticks now (it was eighteen), its sting alight:
// it goes by at the height of his head, so duck it, walk off from under it early, or strike it. New:
//   plumb   seldom: it comes over his head and stands on its tail in the air, belly straight down, for twenty-eight ticks,
//           and drops. One step aside is enough; its sting goes into the floor, and it has to heave to get it out
//   flit    seldom, at the sound of his swing: up and back out of the way of it. Never out of an aim, nor twice running
import { go, twoBoxes, hears, drop } from './_insects.js';
const HURT = [-12, -38, 15, -14], TCH = [-7, -35, 7, -17], TALL = [-10, -44, 13, -4], ROOT = [-12, -42, 14, 0], GONE = [0, -30, 0, -30];   // (GONE: the first eight ticks of its flit, nothing to strike)
const free = (e, F, lo, hi) => { F.releaseToken(e); e.harmless = false; e.hurt = HURT; e.cd = F.irnd(lo, hi); go(e, 'hover', F, 'idle'); };

export default {
  kind: 'wasp',
  init(e, F) { twoBoxes(e, HURT, TCH); e.cd = F.irnd(30, 80); e.side = F.rnd(0, 1) < 0.5 ? -1 : 1; e.guardCd = F.irnd(60, 180); e.plumbCd = F.irnd(260, 460); e.heard = null; go(e, 'hover', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, st = F.st(e), dx = p.x - e.x; e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.plumbCd > 0) e.plumbCd--;
    if (e.anim === 'hurt') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (F.done(e)) free(e, F, 40, 80); return; }
    switch (e.state) {
      case 'hover':
        if (e.near && (Math.abs(dx) > 14 || e.tm > 48)) e.near = e.harmless = false;
        F.fly(e, p.x + e.side * 72, p.y - 60 + Math.sin(e.t * 0.09) * 8, 0.14, 1.8); e.face = Math.sign(dx) || e.face; F.anim(e, 'idle');
        if (hears(e, F, 80, 0.5)) { e.guardCd = F.irnd(280, 400); go(e, 'flit', F, 'flit'); e.vx = -e.face * 5.2; e.vy = -2.6; e.hurt = GONE; F.trail(e, 12); F.sfx('dash'); return; }
        if (--e.cd <= 0 && F.seen(e, -10)) {
          if (e.plumbCd <= 0 && F.floorAt(p.x, p.y - 4, p.y + 40) !== null && F.claimToken(e, 1, 150)) { e.plumbCd = F.irnd(460, 660); go(e, 'over', F, 'idle'); return; }
          go(e, 'aim', F, 'attack'); F.sfx('tick');
        }
        return;
      case 'aim':
        e.vx *= 0.8; e.vy *= 0.8; F.move(e); F.face(e);
        if (e.tm === 9) F.telegraph(e, 'glint', 19, { hold: false, tip: [13, -17] });
        if (F.done(e)) { const ax = p.x - e.x, ay = p.y - 40 - e.y, d = Math.hypot(ax, ay) || 1; e.vx = (ax / d) * 4.4; e.vy = (ay / d) * 4.4; F.trail(e, 20); go(e, 'dart', F, 'dart'); F.sfx('dash'); }
        return;
      case 'dart':
        F.move(e); F.strike(e, F.an(e).hit[F.frame(e)], st.atk);
        if (e.tm > 24 || F.solid(e.x + e.vx * 2, e.y - 10)) { e.side = -e.side; e.vy -= 0.8; go(e, 'skid', F, 'skid'); }
        return;
      case 'skid': e.vx *= 0.8; e.vy *= 0.84; F.move(e); if (F.done(e)) free(e, F, 26, 64); return;
      case 'over':   // up over his head
        F.fly(e, p.x, p.y - 104, 0.3, 2.8); if (Math.abs(dx) > 6) e.face = Math.sign(dx);
        if (Math.abs(dx) < 10 && e.y < p.y - 84) { go(e, 'plumb', F, 'plumb'); e.hurt = TALL; F.sfx('tick'); } else if (e.tm > 90) free(e, F, 20, 40);
        return;
      case 'plumb':
        e.vy *= 0.8; e.vx = e.tm < 14 ? F.clamp(dx * 0.1, -0.8, 0.8) : 0; F.move(e);   // it goes with him for half of it, and then has chosen its spot
        if (e.tm === 9) F.telegraph(e, 'glint', 19, { hold: false, tip: [0, -10] });
        if (F.done(e)) { e.vx = 0; e.vy = 1.5; F.trail(e, 30); go(e, 'drop', F, 'drop'); F.sfx('dash'); }
        return;
      case 'drop': {
        e.vy = Math.min(6, e.vy + 0.5); F.strike(e, F.an(e).hit[F.frame(e)], st.atk); const f = F.floorAt(e.x, e.y - 6, e.y + e.vy + 2);
        if (f !== null) { e.y = f; e.vx = e.vy = 0; e.harmless = true; F.releaseToken(e); e.hurt = ROOT; go(e, 'stuck', F, 'stuck'); F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x, e.y); return; }
        e.y += e.vy; if (e.tm > 60) free(e, F, 30, 60); return;
      }
      case 'stuck': if (F.frame(e) >= 6) { e.vy = -1.4; F.move(e); } if (F.done(e)) { e.side = -e.face; free(e, F, 50, 90); e.harmless = e.near = true; } return;   // (harmless still, until it is clear of him)
      case 'flit': if (e.tm === 9) e.hurt = HURT; e.vx *= 0.88; e.vy *= 0.88; F.move(e); if (F.done(e)) free(e, F, 24, 50); return;
      default: free(e, F, 30, 60);
    }
  },
  hit(e, dmg, a, F) { if (a && a.quiet) return true; if (e.state === 'stuck') e.vy = -1.6; F.releaseToken(e); e.harmless = true; e.hurt = HURT; e.state = 'hover'; F.anim(e, 'hurt', true); return true; },
  // head first out of the air; it lands on its breast, and the belly and the wings come down after it
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; e.vy = Math.min(e.vy || 0, 0) - 1.2; F.anim(e, 'fall', true); return true; },
  dieThink(e, F) { drop(e, F, 'fall', 'death', 0.22, 5); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
