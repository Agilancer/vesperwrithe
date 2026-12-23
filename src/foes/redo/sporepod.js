// The Puffball, remade: painted by tools/art/foes/redo/plants/sporepod.mjs. It fights as it did (its numbers, its burst and its
// cloud are src/foes/plants.js's own): it sits where it grew, and when he is close it swells and bursts in a cloud that hangs
// and hurts; then it is a slack skin, harmless, till it has filled again. Struck dead while it is full it lets a small one go. New:
//   cough  at a man who stands off (seventy to a hundred and seventy): it squats flat with its hole turned on him for
//          twenty-nine ticks, then sends a slow puff at him, breast high, and a quick one after it that has caught it up by the time they
//          reach him if he waits. Go under them, or cut them
//   cup    seldom, at the sound of his swing: its leaves shut over it. A light blow does nothing. Fire or a heavy blow lays them
//          open; and they drop open by themselves fifty ticks after they shut, whatever has landed on them, and it sits bare
import { go, FR, twoBoxes, hears, opens, show } from './_plants.js';
const CLOUD = FR('sporepod', 'cloud', 8), PUFF = FR('sporepod', 'puff', 4), POOF = FR('sporepod', 'poof', 3);
const BALL = [-11, -20, 11, 0], FAT = [-14, -29, 14, 0], SKIN = [-11, -13, 11, 0], LOW = [-13, -17, 13, 0], TCH = [-9, -20, 9, 0];
const under = (p, x, y, rx, ry) => Math.abs(p.x - x) < 6 + rx && y > p.y - 50 - ry && y < p.y + ry;
function cloud(e, F, x, y, dmg, life = 72, rx = 20) {
  const o = { x, y, vx: 0, vy: -0.12, frames: CLOUD, dur: Math.ceil(life / 8), r: -60, life, ghost: true, dmg, think(s) { if (s.t % 18 === 6 && under(F.p, s.x, s.y, rx, 14)) F.hurt(dmg, s.x); } };
  F.shoot(e, o);
}
const sit = (e, F, lo, hi) => { F.releaseToken(e); e.fired = false; e.hurt = BALL; if (lo) e.cd = F.irnd(lo, hi); go(e, 'idle', F, 'idle'); };

export default {
  kind: 'sporepod',
  init(e, F) { twoBoxes(e, BALL, TCH); e.placedStill = e.noNav = true; e.harmless = true; e.cd = F.irnd(30, 70); e.coughCd = F.irnd(40, 110); e.guardCd = F.irnd(60, 200); e.heard = null; go(e, 'idle', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, dx = p.x - e.x, ad = Math.abs(dx), i = F.frame(e), st = F.st(e); e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.coughCd > 0) e.coughCd--;
    if (e.anim === 'hurt') { if (F.done(e)) sit(e, F); return; }
    switch (e.state) {
      case 'idle': case 'wait':
        e.state = 'idle'; F.anim(e, 'idle'); e.cd--;
        if (hears(e, F, 74, 0.45)) { e.guardCd = F.irnd(320, 460); go(e, 'cup', F, 'cup'); F.sfx('tick'); return; }
        if (e.cd <= 0 && ad < 54 && Math.abs(F.dy(e)) < 40) { F.face(e); go(e, 'swell', F, 'attack'); F.telegraph(e, 'glint', 24, { hold: false, tip: [0, -30] }); return; }
        if (e.coughCd <= 0 && ad > 60 && ad < 210 && Math.abs(F.dy(e)) < 30 && F.seen(e, -10)) { if (F.claimToken(e, 1, 90, 'ranged')) { e.coughCd = F.irnd(130, 210); F.face(e); e.hurt = LOW; go(e, 'cough', F, 'cough'); } else e.coughCd = 30; }
        return;
      case 'swell':
        if (i === 1) e.hurt = FAT;
        if (F.an(e).ev[i] && !e.fired) { e.fired = true; e.hurt = SKIN; F.sfx('squelch'); cloud(e, F, e.x, e.y - 14, st.atk); F.spawnFx('dust', e.x, e.y); }
        if (F.done(e)) go(e, 'grow', F, 'grow'); return;
      case 'grow': if (i > 2) e.hurt = BALL; if (F.done(e)) sit(e, F, 40, 80); return;
      case 'cough':
        if (e.tm === 9) F.telegraph(e, 'glint', 20, { hold: false, tip: [12, -17] }); if (e.tm < 14) F.face(e);
        if (F.an(e).ev[i] && !e.fired) {
          e.fired = true; e.hurt = BALL; F.sfx('cast'); const y1 = e.y - 43;
          for (const v of [1.3, 2]) F.shoot(e, { x: e.x + e.face * (v > 1.5 ? 0 : 13), y: e.y - 18, flip: e.face < 0, vx: e.face * v, vy: -1.5, r: 6, life: 120, dmg: st.atk, frames: PUFF, dur: 8, parry: true, think(q) { if (q.y <= y1) q.vy = 0; else if (q.vy) q.vy = Math.max(-1.5, (y1 - q.y) * 0.12 - 0.12); }, onEnd(q) { show(F, e, q.x, q.y, POOF, 5); } });
        }
        if (F.done(e)) sit(e, F, 40, 80); return;
      case 'cup': if (e.tm >= 50) go(e, 'flop', F, 'flop'); return;   // (its own clock)
      case 'flop': if (F.done(e)) sit(e, F, 30, 60); return;
      default: sit(e, F, 40, 80);
    }
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;
    if (e.state === 'cup' && a) { if (!opens(a)) { F.anim(e, 'cup', true); e.at = 7; return false; } go(e, 'flop', F, 'flop'); return true; }
    if (e.state === 'idle') F.anim(e, 'hurt', true);
    return true;
  },
  // (struck dead while it is empty it does not fill again: it starts from the skin it is)
  die(e, F) { F.releaseToken(e); e.tg = null; if (e.state === 'idle' || e.state === 'cough' || e.state === 'flop') cloud(e, F, e.x, e.y - 12, Math.round(F.st(e).atk * 0.6), 48, 14); F.sfx('squelch'); const husk = e.hurt === SKIN; F.anim(e, 'death', true); if (husk) e.at = 12; return true; },
  dieThink(e, F) { if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
