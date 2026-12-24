// The Blood Tick, remade: painted by tools/art/foes/redo/insects/tick.mjs. It fights as it did (its numbers and its way over
// kerbs and gaps are src/foes/insects.js's own): it creeps up, sits back with its nippers wide, hops onto him and holds on,
// drinking and swelling, until it drops off, a fat red ball that wants only to be gone. New, and as small as it is:
//   shake   while it holds on, he may shake it off: he turns about twice, and it is flung on its back
//   nip     when he stands right over it and it is not ready to leap: flat to the floor with its nippers open for
//           twenty-six ticks, then one short snap at his boots. Step back, or hop
//   guard   seldom, at the sound of his swing: it draws everything in and is a clod of moss. A light blow only pushes it
//           along; a heavy one that does not kill it turns it on its back, legs going
import { go, twoBoxes, hears, breaks, drop } from './_insects.js';
const HURT = [-10, -20, 13, 0], TCH = [-5, -12, 5, 0], HOLD = [-14, -20, 16, 2], FAT = [-12, -21, 14, 0], FTCH = [-5, -20, 5, 0];
// is (x, y) within rx, ry of him (his body is a column 12 wide and about 50 tall above his feet)
const touches = (p, x, y, rx, ry) => !p.dead && Math.abs(p.x - x) < 6 + rx && y > p.y - 50 - ry && y < p.y + ry;
const creep = (e, F, cd) => { F.releaseToken(e); e.harmless = false; e.hurt = HURT; e.tch = TCH; if (cd !== undefined) e.cd = cd; go(e, 'walk', F, 'walk'); };

export default {
  kind: 'tick',
  init(e, F) { twoBoxes(e, HURT, TCH); e.cd = F.irnd(30, 80); e.guardCd = F.irnd(60, 200); e.nipCd = 60; e.heard = null; e.sw = 0; go(e, 'walk', F, 'walk'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, ad = Math.abs(dx); e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.nipCd > 0) e.nipCd--;
    if (e.anim === 'hurt' || e.anim === 'hurtF') { if (!F.done(e)) return; e.harmless = false; if (e.anim === 'hurtF') { e.state = 'fat'; F.anim(e, 'fat'); } else creep(e, F); }
    switch (e.state) {
      case 'walk': case 'idle': case 'wait':   // (the stuck-walker watchdog parks it as idle: still a creeping tick)
        if (!e.ground) { e.state = 'walk'; return; }
        if (hears(e, F, 64, 0.45)) { e.guardCd = F.irnd(320, 460); e.shove = 0; go(e, 'tuck', F, 'tuck'); F.sfx('tick'); return; }
        if (ad < 24 && e.cd > 0 && e.nipCd <= 0 && Math.abs(F.dy(e)) < 16) { e.nipCd = F.irnd(170, 260); if (F.claimToken(e, 1, 60)) { F.face(e); e.fired = false; go(e, 'nip', F, 'nip'); return; } }
        if (e.cd > 0 && ad < 64 && F.weave(e, 22, 60)) { e.state = 'walk'; e.cd--; return; }   // waiting on its leap: scuttles in and out
        F.face(e); F.anim(e, 'walk');
        if (ad > 6) { const r = F.navStep(e, e.face * ((F.an(e) && F.an(e).speed) || 0.6)); e.state = 'walk'; if (r > 0) e.blk = (e.blk || 0) + 1; else e.blk = 0; }
        if (e.blk > 20 && ad < 160) { e.blk = 0; if (F.claimToken(e, 1, 70)) go(e, 'crouch', F, 'attack'); else { F.jump(e, 3.4, -e.face * 1.2); e.cd = F.irnd(20, 40); } return; }   // walled off: leap for him, or hop back
        if (--e.cd <= 0 && ad < 70 && ad > 8) { if (F.claimToken(e, 1, 100)) go(e, 'crouch', F, 'attack'); else e.cd = F.irnd(14, 26); }
        return;
      case 'crouch':
        if (e.tm === 6) F.telegraph(e, 'glint', 16, { hold: false, tip: [12, -14] });
        if (F.done(e) && e.ground) { F.jump(e, 4, F.clamp(dx / 26, -3, 3)); go(e, 'hop', F, 'hop'); F.sfx('jump'); } else if (e.tm > 90) creep(e, F); return;
      case 'hop':
        if (touches(p, e.x, e.y - 4, 4, 2)) { e.hang = true; e.harmless = true; e.vx = e.vy = 0; e.sw = 0; e.side = Math.sign(e.x - p.x) || 1; e.pf = p.face; e.shook = 0; e.hurt = HOLD; go(e, 'latch', F, 'latch'); F.sfx('squelch'); return; }
        if ((e.ground && e.tm > 3) || e.tm > 120) { F.anim(e, 'land', true); e.state = 'down'; e.tm = 0; }
        return;
      case 'down': if (F.done(e)) creep(e, F, F.irnd(24, 54)); return;
      case 'latch':
        e.x = p.x + e.side * 12; e.y = p.y - 26; e.face = -e.side;
        if (p.face !== e.pf) { e.pf = p.face; if (++e.shook >= 2) { F.releaseToken(e); e.hang = false; e.hurt = HURT; e.tch = TCH; F.jump(e, 2.6, -p.face * 1.8); F.sfx('squelch'); go(e, 'flip', F, 'flip'); return; } }   // shaken off
        if (e.tm % 50 === 49) { F.hurt(Math.max(2, Math.ceil(F.st(e).atk * 0.8)), e.x); e.sw++; F.anim(e, e.sw >= 2 ? 'latch3' : 'latch2'); F.blood(e.x, e.y - 4, 2, 0, 1); }
        if (e.sw >= 3 || p.dead) { F.releaseToken(e); e.hang = false; e.harmless = false; e.hurt = FAT; e.tch = FTCH; F.jump(e, 2, e.side * 1.2); go(e, 'fat', F, 'fat'); }
        return;
      case 'fat': if (ad > 3) e.face = -Math.sign(dx); F.anim(e, 'fat'); if (e.ground) F.step(e, e.face * 0.3); if (e.tm > 600) { e.sw = 0; creep(e, F, 40); } return;   // it has had enough: it goes, and does not look back
      case 'nip': {
        const an = F.an(e), i = F.frame(e); if (e.tm === 6) F.telegraph(e, 'glint', 18, { hold: false, tip: [6, -8] });
        if (an.hit[i] && !e.fired) { if (e.tm === 26) F.sfx('tick'); if (F.strike(e, an.hit[i], 2)) e.fired = true; }
        if (F.done(e)) { F.step(e, e.face * 3); creep(e, F); } return;
      }
      case 'tuck': if (e.tm >= 54) { creep(e, F, F.irnd(20, 50)); return; } if (e.shove) { F.step(e, e.shove); e.shove *= 0.86; if (Math.abs(e.shove) < 0.2) e.shove = 0; } return;   // (fifty-four ticks, whatever has landed on it)
      case 'flip': if (F.done(e)) { e.harmless = false; creep(e, F, F.irnd(30, 60)); } return;
      default: creep(e, F);
    }
  },
  hit(e, dmg, a, F) {
    if (e.state === 'latch' || (a && a.quiet)) return true;
    if (e.state === 'tuck' && a) {
      if (!breaks(a) && a.el !== 'fire') { e.shove = (Math.sign(e.x - F.p.x) || 1) * 3; return false; }
      e.harmless = true; go(e, 'flip', F, 'flip'); return true;
    }
    F.releaseToken(e); if (e.state === 'fat') { F.anim(e, 'hurtF', true); return true; }
    if (e.state === 'flip') return true;
    e.state = 'walk'; e.harmless = true; F.anim(e, 'hurt', true); return true;
  },
  // tossed up, over, and down on its back; full or empty it is the body it was
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; F.blood(e.x, e.y - 6, 4 + (e.sw || 0) * 6, 0, 1); e.hang = false; e.fallen = e.state === 'fat' || e.sw >= 2 ? 'F' : ''; e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.1; e.vy = -2.6; F.anim(e, 'fall' + e.fallen, true); return true; },
  dieThink(e, F) { drop(e, F, 'fall' + e.fallen, 'death' + e.fallen, 0.24, 5); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
