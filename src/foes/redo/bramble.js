// The Tumble Bramble, remade: painted by tools/art/foes/redo/plants/bramble.mjs. It fights as it did (its numbers and its
// rolling are src/foes/plants.js's own): it bowls along the floor and hurts to touch, bounding now and then, and turns when it
// is past him; near him it squats on its canes and springs. New:
//   spin   seldom, from fifty to a hundred and ten away: it digs itself into the floor and goes round on the spot, the earth
//          flying up behind it, for thirty ticks; then it shoots along the ground, low, as far again. Jump it. It stops at a
//          wall or a floor's edge, and wherever it stops it goes over on its side and lies there rocking, open, for a second
//   knot   seldom, at the sound of his swing: it draws tight, all thorns. A light blow only shoves it. Fire or a heavy blow
//          springs it; and it springs loose by itself forty-eight ticks after it shut, dizzy, whatever has landed on it
import { go, twoBoxes, hears, opens, from } from './_plants.js';
const ROUND = [-11, -25, 11, 0], TCH = [-10, -20, 10, 0], SQUAT = [-14, -17, 14, 0], FLAT = [-14, -12, 14, 0], TIGHT = [-10, -22, 10, 0];
// (at: where in its turn the wheel picks up again, so that it never turns back: `idle` is twenty-six degrees a key, four ticks each)
const roll = (e, F, at, lo, hi) => { F.releaseToken(e); e.fired = false; e.harmless = false; e.hurt = ROUND; e.shove = 0; if (lo) e.cd = F.irnd(lo, hi); go(e, 'roll', F, 'idle'); e.at = at; };
const loose = (e, F) => { F.releaseToken(e); e.harmless = true; e.hurt = ROUND; go(e, 'loose', F, 'loose'); F.sfx('swing'); };
const slide = (e, F) => { if (e.shove) { F.step(e, e.shove, false); e.shove *= 0.84; if (Math.abs(e.shove) < 0.2) e.shove = 0; } };

export default {
  kind: 'bramble',
  init(e, F) { twoBoxes(e, ROUND, TCH); e.placedStill = e.noNav = true; e.cd = F.irnd(30, 70); e.spinCd = F.irnd(150, 320); e.guardCd = F.irnd(60, 200); e.heard = null; e.face = e.x < F.p.x ? 1 : -1; go(e, 'roll', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, ad = Math.abs(dx), i = F.frame(e); e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.spinCd > 0) e.spinCd--;
    if (e.anim === 'hurt') { slide(e, F); if (F.done(e)) roll(e, F, 52); return; }
    switch (e.state) {
      case 'roll': case 'idle': case 'wait': {
        e.state = 'roll';
        if (!e.ground) { e.up = true; if (e.anim !== 'hop') { const k = e.anim === 'idle' ? (Math.round((25.7 * i - 10) / 45) + 8) % 8 : 0; F.anim(e, 'hop', true); e.at = k * 3; } return; }
        if (e.up) { e.up = false; e.landed = 0; e.lq = e.anim === 'hop' ? Math.ceil(i / 2) % 4 : 0; F.anim(e, e.lq ? 'land' + e.lq : 'land', true); F.sfx('step'); }
        if (e.anim.startsWith('land')) { if (!F.done(e)) { F.walk(e, 0.6, true); return; } F.anim(e, 'idle', true); e.at = 4 * (Math.ceil((34 + 90 * e.lq) / 25.7) % 14); }
        if (hears(e, F, 88, 0.45)) { e.guardCd = F.irnd(300, 440); e.hurt = TIGHT; go(e, 'knot', F, 'knot'); F.sfx('tick'); return; }
        if (e.spinCd <= 0 && e.anim === 'idle' && ad > 50 && ad < 110 && Math.abs(F.dy(e)) < 24 && F.seen(e, -10)) { if (F.claimToken(e, 1, 110)) { e.spinCd = F.irnd(420, 600); F.face(e); e.state = 'rev'; e.tm = 0; return; } e.spinCd = 30; }
        F.anim(e, 'idle'); if (dx * e.face < -90) e.face = -e.face;
        if (!F.walk(e, 1.5, true)) { e.face = -e.face; F.jump(e, 2.4, e.face * 1.2); return; }
        if (e.tm % 34 === 33) { F.jump(e, 2.2, e.face * 1.6); return; }
        if (--e.cd <= 0 && ad > 24 && ad < 80 && dx * e.face > 0) { e.hurt = SQUAT; go(e, 'gather', F, 'attack'); }
        return;
      }
      case 'gather': if (F.done(e)) { e.hurt = ROUND; e.cd = F.irnd(60, 100); F.jump(e, 3.6, F.clamp(dx / 26, -2.8, 2.8)); F.sfx('jump'); go(e, 'spring', F, 'hop'); } return;
      case 'spring': if (e.ground && e.tm > 2) { e.up = true; e.state = 'roll'; } return;   // (at him, through the air)
      case 'rev':   // it turns faster, all but on the spot, until the wheel stands where the spin begins (22 ticks at most), so it is never seen to jump round
        if (i < 2 || i === 13 || e.anim !== 'idle' || e.tm > 30) { go(e, 'wind', F, 'wind'); return; } e.at++; F.walk(e, 0.6, true); return;
      case 'wind':
        if (e.tm < 16) F.face(e);   // from here on its line is chosen
        if (e.tm === 8) { F.telegraph(e, 'glint', 22, { hold: false, tip: [4, -28] }); F.sfx('rise'); } if (e.tm % 6 === 3) F.spawnFx('dust', e.x - e.face * 12, e.y);
        if (F.done(e)) { e.harmless = true; e.fired = false; e.gone = 0; e.hurt = SQUAT; go(e, 'dash', F, 'dash'); F.trail(e, 24); F.sfx('dash'); }
        return;
      case 'dash': {
        const an = F.an(e); if (!e.fired && an.hit && an.hit[i] && F.strike(e, an.hit[i], F.st(e).atk)) e.fired = true;
        const v = e.gone < 80 ? 3.6 : 2.4, r = F.step(e, e.face * v, false); e.gone += v; if (e.tm % 5 === 2) F.spawnFx('dust', e.x - e.face * 10, e.y);
        if (r || e.gone > 100 || !e.ground) { e.hurt = FLAT; F.releaseToken(e); e.shove = r === 1 ? -e.face * 2 : r ? 0 : e.face * 1.6; go(e, 'topple', F, 'topple'); F.sfx(r === 1 ? 'thud' : 'step'); if (r === 1) F.debris(e.x + e.face * 8, e.y - 10, 4, F.st(e).bits); }
        return;
      }
      case 'topple': slide(e, F); if (F.done(e)) roll(e, F, 32, 50, 90); return;
      case 'knot': slide(e, F); if (e.tm >= 48) loose(e, F); return;   // (its own clock: nothing that lands on it winds it back)
      case 'loose': slide(e, F); if (F.done(e)) roll(e, F, 4, 30, 60); return;
      default: roll(e, F, 0, 30, 60);
    }
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;
    const away = from(e, F);
    if (e.state === 'knot' && a) { if (!opens(a)) { e.shove = away * 2.6; F.sfx('hit'); return false; } e.shove = away * 2; loose(e, F); return true; }
    if (e.state === 'topple' || e.state === 'loose' || e.state === 'dash') { e.shove = away * 1.2; return true; }
    F.releaseToken(e); e.shove = away * 1.6; e.state = 'roll'; e.harmless = true; e.hurt = ROUND; if (e.ground) F.anim(e, 'hurt', true); return true;
  },
  // its canes come out of each other and fall: in the air it comes down first
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; F.debris(e.x, e.y - 10, 6, F.st(e).bits); e.vy = Math.min(e.vy || 0, 0); F.anim(e, e.ground ? 'death' : 'fall', true); return true; },
  dieThink(e, F) {
    if (e.anim !== 'fall') { if (F.done(e)) F.gone(e); return; }
    e.vy = Math.min(5, e.vy + 0.24); const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null; if (f !== null) { e.y = f; F.anim(e, 'death', true); F.sfx('thud'); return; } e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
