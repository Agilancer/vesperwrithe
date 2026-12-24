// The Mandrake, remade: painted by tools/art/foes/redo/plants/mandrake.mjs. It fights as it did (its numbers and its scream are
// src/foes/plants.js's own): a tuft of leaves in the earth; when he comes near it hauls itself out, fills its chest with its
// hands to its cheeks, and screams, and all who stand near are hurt; it stands about, screams again, and goes back down. New:
//   its scream goes out along the floor to either side, knee high to a man's waist: a leap clears it. Up out of the earth it does not
//   stand to be cut: it hops off on its two roots, away from him when he is near and after him when he is not, and goes back down
//   wherever it has got to
//   clod   now and again, while it is up, at a man who stands off: it digs up a lump of earth, holds it over its head, and lobs it at
//          where he stood, thirty-eight ticks from its stoop. Step in under it, step off, or cut it
//   hide   seldom, while it is up, at the sound of his swing: it pulls its hair down over itself to the knee. A light blow does
//          nothing. Fire or a heavy blow lifts it; and it lets go by itself forty-four ticks after, whatever has landed on it, and
//          looks about to see if he has gone
import { go, FR, twoBoxes, hears, opens, from, show } from './_plants.js';
const WAVE = FR('mandrake', 'wave', 6), CLOD = FR('mandrake', 'clod', 8), CRUMB = FR('mandrake', 'crumb', 3);
const TUFT = [-11, -18, 11, 0], TALL = [-9, -36, 9, 0], TCH = [-8, -20, 8, 0], NEAR = 76;
const near = (e, F) => Math.abs(F.p.x - e.x) < NEAR && Math.abs(F.dy(e)) < 50;
const down = (e, F, lo, hi) => { e.hurt = TUFT; e.fired = false; e.cd = F.irnd(lo, hi); go(e, 'buried', F, 'idle'); };
const stand = (e, F, cd) => { F.releaseToken(e); e.hurt = TALL; e.fired = false; if (cd) e.cd = F.irnd(...cd); go(e, 'up', F, 'upIdle'); };

export default {
  kind: 'mandrake',
  init(e, F) { twoBoxes(e, TUFT, TCH); e.placedStill = e.noNav = true; e.harmless = true; e.clodCd = F.irnd(40, 120); e.guardCd = F.irnd(30, 120); e.heard = null; e.up = 0; e.hopT = 20; down(e, F, 30, 70); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, ad = Math.abs(dx), i = F.frame(e), st = F.st(e); e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.clodCd > 0) e.clodCd--;
    if (e.anim === 'hurt') { if (F.done(e)) { F.anim(e, 'idle', true); e.cd = 0; } return; }
    if (e.anim === 'hurtUp') { if (F.done(e)) stand(e, F); return; }
    switch (e.state) {
      case 'buried': case 'idle': case 'wait':
        e.state = 'buried'; F.anim(e, 'idle'); if (--e.cd <= 0 && near(e, F)) { F.face(e); e.fired = false; go(e, 'scream', F, 'attack'); F.sfx('rise'); F.telegraph(e, 'glint', 30, { hold: false, tip: [2, -30] }); }
        return;
      case 'scream':
        if (e.anim === 'attack' ? i > 1 : true) e.hurt = TALL; if (e.anim === 'attack' && e.tm === 6) F.debris(e.x, e.y - 2, 4, st.bits);
        if (F.an(e).ev[i] && !e.fired) { e.fired = true; F.shake(2); F.sfx('groan'); show(F, e, e.x + e.face * 3, e.y - 24, WAVE, 3); F.strike(e, [-NEAR, -30, NEAR * 2, 30], st.atk); }
        if (F.done(e)) { e.up = F.irnd(90, 150); stand(e, F, [70, 110]); } return;
      case 'up':
        F.anim(e, 'upIdle'); if (!e.ground) return; if (ad > 6) F.face(e); e.cd--;
        if (hears(e, F, 76, 0.45)) { e.guardCd = F.irnd(280, 420); go(e, 'hide', F, 'hide'); F.sfx('tick'); return; }
        if (e.cd <= 0 && near(e, F)) { go(e, 'scream', F, 'shriek'); F.telegraph(e, 'glint', 20, { hold: false, tip: [2, -30] }); return; }
        if (e.clodCd <= 0 && ad > 60 && ad < 160 && Math.abs(F.dy(e)) < 60 && F.seen(e, -10)) { if (F.claimToken(e, 1, 100, 'ranged')) { e.clodCd = F.irnd(120, 200); F.face(e); go(e, 'clod', F, 'clod'); return; } e.clodCd = 30; }
        if (--e.hopT <= 0 && e.cd > 14 && ad < 200) {   // off it goes, a hop at a time
          const s = (Math.sign(dx) || 1) * (ad < 84 ? -1 : 1); e.hopT = F.irnd(15, 24);
          if (F.floorAt(e.x + s * 34, e.y - 4, e.y + 4) !== null && !F.wallAt(e.x + s * 30, e.y, 8, 26)) { F.jump(e, 2, s * 1.7); F.sfx('step'); F.debris(e.x, e.y - 2, 2, st.bits); }
          else if (ad < 84) e.cd = Math.min(e.cd, 12);   // cornered: it screams
        }
        if (--e.up <= 0 || ad > 210) go(e, 'sink', F, 'sink'); return;
      case 'sink': if (i > 2) e.hurt = TUFT; if (F.done(e)) down(e, F, 50, 90); return;
      case 'clod':
        if (e.tm === 12) F.debris(e.x + e.face * 8, e.y - 2, 5, st.bits); if (e.tm === 17) F.telegraph(e, 'glint', 20, { hold: false, tip: [0, -58] }); if (e.tm < 22) { F.face(e); e.ax = p.x; e.ay = p.y; }   // (from here on it has chosen its place: he may leave it)
        if (F.an(e).ev[i] && !e.fired) {
          e.fired = true; F.sfx('swing'); const T = 46, g = 0.2, x = e.x + e.face * 5, y = e.y - 50, tx = F.clamp(e.ax - x, -160, 160), ty = F.clamp(e.ay - 14 - y, -50, 80);
          F.shoot(e, { x, y, vx: tx / T, vy: ty / T - 0.5 * g * T, g, r: -60, life: 150, dmg: Math.ceil(st.atk * 0.8), frames: CLOD, dur: 5, parry: true, think(q) { if (q.t > 6) q.r = 6; }, onEnd(q) { show(F, e, q.x, q.y, CRUMB, 5); F.sfx('step'); } });   // (it is well over his head before it can hurt)
        }
        if (F.done(e)) { e.up = Math.max(e.up, 40); stand(e, F); } return;
      case 'hide': if (e.tm >= 44) { go(e, 'peep', F, 'peep'); F.sfx('swing'); } return;   // (its own clock)
      case 'peep': if (F.done(e)) { e.up = Math.max(e.up, 40); stand(e, F); } return;
      default: stand(e, F, [40, 80]);
    }
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;
    if (e.state === 'hide' && a) { if (!opens(a)) { F.anim(e, 'hide', true); e.at = 8; return false; } go(e, 'peep', F, 'peep'); return true; }
    if (e.state === 'buried') { F.anim(e, 'hurt', true); e.cd = 0; } else if (e.state === 'up') F.anim(e, 'hurtUp', true);
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; const low = e.hurt === TUFT || (e.anim === 'attack' && F.frame(e) < 3) || (e.anim === 'sink' && F.frame(e) > 0); if (!low) e.face = -from(e, F); F.sfx('groan'); F.debris(e.x, e.y - 6, 4, F.st(e).bits); F.anim(e, low ? 'deathLow' : 'death', true); return true; },
  dieThink(e, F) { if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
