// The Screech Bat, remade: painted by tools/art/foes/redo/bats/screecher.mjs. It fights as it did (its numbers, its
// flight and its beats are src/foes/bats.js's own): it keeps its distance in figures of eight, crossing over him now and
// then; shouts rings of sound in three beats that open out (one ring at him, two either side of where he is running, two
// wide), or drops low beside him and shouts one along the floor that he must jump. New:
//   roost   set in a room under something that will hold it, it hangs there asleep until he comes near or strikes it
//   bite    seldom: it comes down in front of his face, open from the nose to the belly, and holds it for twenty-eight
//           ticks; then it claps shut across the space in front of it. Crouch or slide under it, or step back out of it.
//           Its teeth have caught in each other: it hangs there shaking its head for half a second with its ears down
//   flick   it lives by hearing: when he swings at it on the wing it is gone sideways. Once: then its ears ring, laid
//           flat, and for the better part of a second it hears nothing and flies slow. Strike again
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { roostOver, twoBoxes } from './vampbat.js';
const go = (e, s, F, anim, restart = true) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, restart); };
const aim = (F, x, y, v, up = 30) => { const p = F.p, dx = p.x - x, dy = p.y - up - y, d = Math.hypot(dx, dy) || 1; return [(dx / d) * v, (dy / d) * v]; };
const turnV = ([vx, vy], da) => { const c = Math.cos(da), s = Math.sin(da); return [vx * c - vy * s, vx * s + vy * c]; };
const eight = (e, F, cx, cy, rx, ry, w, a = 0.08, m = 1.6) => { const u = e.t * w + (e.ph8 ?? (e.ph8 = F.rnd(0, 6))); F.fly(e, cx + Math.sin(u) * rx, cy + Math.sin(u * 2) * ry, a, m); };
const rest = (e) => { e.cd = Math.max(16, e.cd - 1); };   // the time to its next shout runs on, and a breath of it is always left
const footOf = (F) => { const p = F.p; return F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y; };
const lowY = (F) => footOf(F) - 9;   // along the floor at his shins: jumped, not ducked
const dirIdx = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) % 8) + 8) % 8;
const RING = [0, 1, 2].map((z) => Array.from({ length: 8 }, (_, i) => ['rd_screecher_s_ring' + z + '_' + i])), ringsAt = (vx, vy) => RING.map((z) => z[dirIdx(vx, vy)]);

// a blade let go of within its hearing: gone, up and away. Once, and then not for six seconds
function hears(e, F) { const p = F.p; if (!p.atk || p.atk === e.seen) return false; e.seen = p.atk; if (e.flickCd > 0 || F.dist(e) > 82) return false; flick(e, F); return true; }
function flick(e, F) { e.flickCd = 360; e.harmless = true; const s = Math.sign(e.x - F.p.x) || 1; e.face = -s; e.vx = s * 5; e.vy = -1.4; F.trail(e, 12); go(e, 'flick', F, 'flick'); F.sfx('jump'); }

export default {
  kind: 'screecher',
  init(e, F) {
    twoBoxes(e, 7, 22); e.tm = 0; e.cd = F.irnd(40, 90); e.side = Math.random() < 0.5 ? -1 : 1; e.flickCd = 0; e.biteCd = F.irnd(240, 420); e.seen = null;
    go(e, 'hover', F, 'fly');
  },
  think(e, F) {
    e.thought = e.t; if (!F.an(e)) return;
    { const i = F.frame(e); e.hurt = (e.anim === 'attack' && i >= 3) || (e.anim === 'bite' && i >= 2 && i <= 4) ? [-7, 18] : null; }   // its jaws open, they are there to be struck
    const p = F.p, st = F.st(e); e.tm++;
    if (!e.looked) { e.looked = true; const r = (e.placed || e.slot) && !e.scen ? roostOver(e, F) : null; if (r) { e.x = r[0]; e.y = r[1] + 26; go(e, 'hang', F, 'hang'); e.at = F.irnd(0, 40); } }
    if (e.flickCd > 0) e.flickCd--; if (e.biteCd > 0) e.biteCd--;
    if (e.anim === 'hurt' && !F.done(e)) { e.vx *= 0.9; e.vy *= 0.9; F.move(e); return; }
    if (e.anim === 'hurt') { F.releaseToken(e); e.harmless = false; go(e, 'hover', F, 'fly'); }
    switch (e.state) {
      case 'hang':
        F.anim(e, 'hang'); if (Math.abs(p.x - e.x) < 140 && Math.abs(p.y - e.y) < 170) { go(e, 'wake', F, 'wake'); F.sfx('hiss'); } return;
      case 'wake':
        if (F.frame(e) >= 2) { e.vy = Math.min(1.6, (e.vy || 0) + 0.2); F.move(e); } if (F.done(e)) { e.cd = F.irnd(20, 50); go(e, 'hover', F, 'fly'); } return;
      case 'hover': {
        if (hears(e, F)) return;
        if (e.tm > (e.pass ?? (e.pass = F.irnd(150, 230)))) { e.side = -(Math.sign(e.x - p.x) || 1); e.pass = F.irnd(150, 230); e.tm = 0; }   // over him to the far side
        const sd = e.side, far = Math.abs(e.x - (p.x + sd * 118)) > 60;
        if (far) F.fly(e, p.x + sd * 118, p.y - 112, 0.12, 2.2); else eight(e, F, p.x + sd * 118, p.y - 70, 34, 14, 0.045, 0.1, 1.6);
        F.face(e); F.anim(e, 'fly');
        // the bite comes between two shouts, never in place of one: the time to the next runs on under it
        if (e.biteCd <= 0 && e.cd > 70 && !far && F.seen(e, -10) && F.claimToken(e, 1, 150)) { e.biteCd = F.irnd(560, 800); e.struck = false; go(e, 'stoop', F, 'fly'); F.sfx('jump'); return; }
        if (--e.cd <= 0 && !far && F.seen(e, -10)) {
          if (!F.claimToken(e, 1, 110, 'ranged')) { e.cd = F.irnd(16, 30); return; }
          e.feint = !e.feint && Math.random() < 0.4;
          if (e.feint) { go(e, 'feint', F, 'fly'); F.telegraph(e, 'glint', 14, { hold: false }); F.trail(e, 26); F.sfx('jump'); }
          else { go(e, 'shriek', F, 'attack'); e.fired = 0; e.t0 = 0; }
        }
        return;
      }
      case 'feint': {   // down to his height beside him, then a ring along the floor
        const sd = Math.sign(e.x - p.x) || e.side, ty = lowY(F) + 2; F.fly(e, p.x + sd * 74, ty, 0.3, 3); F.face(e); F.anim(e, 'fly');
        if ((Math.abs(e.y - ty) < 10 && e.tm > 14) || e.tm > 40) { go(e, 'low', F, 'attack'); e.fired = 0; }
        return;
      }
      case 'low':
        e.vx *= 0.86; e.vy *= 0.86; F.move(e); F.face(e); if (e.tm === 21) F.telegraph(e, 'glint', 10, { hold: false, tip: [10, -14] });
        if (F.frame(e) >= F.an(e).go && !e.fired) { e.fired = 1; const y = lowY(F), vx = e.face * 2.1, set = ringsAt(vx, 0); F.shoot(e, { x: e.x + e.face * 4, y, vx, vy: 0, frames: set[0], dur: 99, r: 5, life: 130, ghost: true, think: (q) => { q.frames = set[Math.min(2, (q.t / 18) | 0)]; } }); F.sfx('cast'); }
        if (F.done(e)) { F.releaseToken(e); e.vy = -2.6; e.cd = F.irnd(90, 140); go(e, 'hover', F, 'fly'); }
        return;
      case 'shriek':   // three beats, 12 ticks apart, the frame held on its last until the third is out
        e.vx *= 0.86; e.vy *= 0.86; F.move(e); F.face(e); if (e.tm === 21) F.telegraph(e, 'glint', 10, { hold: false, tip: [10, -14] });
        if (F.frame(e) >= F.an(e).go && e.fired < 3 && e.tm >= e.t0) {
          const x = e.x + e.face * 4, y = e.y - 14, k = e.fired, fan = k === 0 ? [0] : k === 1 ? [-0.13, 0.13] : [-0.34, 0.34], base = k === 1 ? F.leadAim(x, y, 2.1, 0.6) : aim(F, x, y, 2.1);
          for (const da of fan) { const [vx, vy] = turnV(base, da), set = ringsAt(vx, vy); F.shoot(e, { x, y, vx, vy, frames: set[0], dur: 99, r: 6, life: 120, ghost: true, think: (q) => { const z = Math.min(2, (q.t / 18) | 0); q.frames = set[z]; q.r = 6 + z * 2; } }); }
          e.fired++; e.t0 = e.tm + 12; F.sfx('cast');
        }
        if (F.done(e) && e.fired < 3) e.at--;
        if (F.done(e) && e.fired >= 3 && e.tm >= e.t0) { F.releaseToken(e); e.cd = F.irnd(100, 160); e.t0 = 0; go(e, 'hover', F, 'fly'); }
        return;
      case 'stoop': { rest(e);   // down in front of his face, on the side it is on
        const sd = Math.sign(e.x - p.x) || e.side, ty = footOf(F) - 35; F.fly(e, p.x + sd * 50, ty, 0.3, 2.8); F.face(e); F.anim(e, 'fly');
        if (Math.abs(e.y - ty) < 7 && Math.abs(Math.abs(e.x - p.x) - 50) < 16 && e.tm > 10) { go(e, 'bite', F, 'bite'); e.by = ty; return; }
        if (e.tm > 90) { F.releaseToken(e); go(e, 'hover', F, 'fly'); }
        return;
      }
      case 'bite': { rest(e);
        const an = F.an(e), i = F.frame(e);
        if (i < an.go) { e.vx *= 0.8; e.vy = (e.by - e.y) * 0.12; F.move(e); if (i < 3) F.face(e); if (e.tm === 10) F.telegraph(e, 'heavy', 18, { hold: false, tip: [14, -16] }); return; }
        if (i < an.end) {   // it claps shut: always over a man who is down (34 px tall)
          if (!e.clap) { e.clap = true; e.vx = e.face * 4.4; e.vy = 0; F.sfx('swingHeavy'); } F.move(e); e.y = Math.min(e.y, e.by + 1); if (!e.struck && F.strike(e, an.box, st.atk)) { e.struck = true; e.vx *= 0.3; } return;
        }
        if (e.clap) { e.clap = false; e.vx = -e.face * 0.9; F.sfx('tick'); } e.harmless = true; e.vx *= 0.93; e.vy = Math.sin(e.tm * 0.5) * 0.5; F.move(e);
        if (F.done(e)) { F.releaseToken(e); e.harmless = false; e.vy = -2; go(e, 'hover', F, 'fly'); }
        return;
      }
      case 'flick': e.vx *= 0.9; e.vy *= 0.88; F.move(e); if (F.done(e)) { go(e, 'deaf', F, 'deaf'); } return;
      case 'deaf': F.fly(e, e.x, Math.min(e.y, footOf(F) - 34), 0.05, 0.5); F.face(e); F.anim(e, 'deaf'); if (e.tm > 48) { e.harmless = false; e.cd = Math.max(e.cd, 30); go(e, 'hover', F, 'fly'); } return;
      default: go(e, 'hover', F, 'fly');
    }
  },
  hit(e, dmg, a, F) {
    if (e.state === 'flick' && a && !a.quiet) return false;
    if (e.state === 'hover' && e.anim !== 'hurt' && e.flickCd <= 0 && a && !a.quiet && !a.pierce) { flick(e, F); return false; }
    if (e.state !== 'hover') { F.releaseToken(e); e.state = 'hover'; } e.clap = false;
    F.anim(e, 'hurt', true); return true;
  },
  // it drops out of the air, and its wings and its ears come down after it
  die(e, F) { F.releaseToken(e); e.tg = null; e.harmless = true; e.vy = Math.min(e.vy || 0, 0) - 0.8; F.anim(e, 'fall', true); return true; },
  dieThink(e, F) {
    if (e.anim === 'fall') {
      e.vy = Math.min(5, e.vy + 0.22); if (!F.solid(e.x + (e.vx || 0) * 0.5, e.y - 8)) e.x += (e.vx || 0) * 0.5; e.vx = (e.vx || 0) * 0.96;
      const f = e.vy > 0 ? F.floorAt(e.x, e.y - 4, e.y + e.vy + 2) : null; if (f !== null) { e.y = f; F.anim(e, 'death', true); F.sfx('thud'); return; }
      e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return;
    }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
