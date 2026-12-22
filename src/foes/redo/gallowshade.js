// The Gallows Shade, remade: painted by tools/art/foes/redo/wisps/gallowshade.mjs. It fights as it did (its numbers and its
// way in the air are src/foes/wisps.js's own): it walks the air at his height, keeping a rope's length off, takes up the
// noose, whirls it over its cowl and throws it at him; it bends a little after him, and his blade knocks it out of the air.
// Its hand is empty until that noose is spent; then it takes another out of its coat. New:
//   cinch   now and then: it stoops and pays an open loop out on the ground where he stands, the rope running back to its
//           hands, and holds so for twenty-eight ticks; then it heaves, and the loop jumps and snaps shut at the height of his
//           shins. Step out of it, or jump. It holds nobody
//   veil    seldom, at the sound of his swing: it sweeps its cape across, and behind it there is only mist. A light blow is
//           turned. A heavy one, and holy or fire, tears it open and leaves it dazed; and it opens by itself forty-eight ticks
//           after it shut, whatever has landed on it
import { go, FR, hears, breaks, drop } from './_insects.js';
const NOOSE = FR('gallowshade', 'noose', 4), LOOP = FR('gallowshade', 'loop', 4), SNAP = FR('gallowshade', 'snap', 4);
const INK = '#0c0a18', LO = '#88683c', MID = '#b29058', HI = '#d6b87c', HALF = 12;   // the loop on the ground: half its width
const brake = (e, k = 0.8) => { e.vx *= k; e.vy *= k; e.x += e.vx; e.y += e.vy; };
const free = (e, F, lo, hi) => { F.releaseToken(e); e.fired = false; e.lp = null; e.cd = F.irnd(lo, hi); go(e, 'hover', F, e.shot || e.bare ? 'idle0' : 'idle'); };
const hand = (e, F) => { const a = F.an(e), h = a && a.hand && a.hand[F.frame(e)]; return h ? [e.x + e.face * h[0], e.y + h[1]] : [e.x + e.face * 14, e.y - 24]; };
// a rope through these places, two px through, a dark lay across it at every fourth, its own dark edge about it; `sag` how far
// it hangs between its ends
function rope(ctx, pts, sag = 0) {
  const runs = []; let r = null;
  for (let k = 0; k + 1 < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) + sag));
    for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)); if (r && r[1] === y && x >= r[0] - 1 && x <= r[2] + 1) { r[0] = Math.min(r[0], x); r[2] = Math.max(r[2], x); } else { r = [x, y, x]; runs.push(r); } } }
  ctx.fillStyle = INK; for (const [a, y, b] of runs) ctx.fillRect(a - 1, y - 1, b - a + 3, 4);
  ctx.fillStyle = MID; for (const [a, y, b] of runs) ctx.fillRect(a, y + 1, b - a + 1, 1);
  ctx.fillStyle = HI; for (const [a, y, b] of runs) ctx.fillRect(a, y, b - a + 1, 1);
  ctx.fillStyle = LO; for (const [a, y, b] of runs) for (let x = a; x <= b; x++) if ((((x + y * 2) % 5) + 5) % 5 === 0) ctx.fillRect(x, y, 1, 2);
}
const wet = (F, x, y) => (F.G.room.liquids || []).some((l) => x >= l.x0 * 16 && x < l.x1 * 16 + 16 && y >= l.y0 * 16 && y < l.y1 * 16 + 16);   // under water
// where a loop can lie under him: whole floor under all of it, level, nothing solid between it and the hand; moved a little
// off an edge or a wall if it must be
function place(e, F) {
  const p = F.p, y = F.floorAt(p.x, p.y - 3, p.y + 6); if (y === null) return null;
  const ok = (x) => [-HALF, -6, 0, 6, HALF].every((o) => { const f = F.floorAt(x + o, y - 4, y + 4); return f !== null && Math.abs(f - y) < 1.5 && !F.solid(x + o, y - 6) && !wet(F, x + o, f - 2); });
  for (const o of [0, 3, -3, 6, -6]) if (ok(p.x + o)) { for (let t = 0.15; t < 0.9; t += 0.1) if (F.solid(e.x + e.face * 18 + (p.x - e.x - e.face * 18) * t, e.y - 12 + (y - 4 - e.y + 12) * t)) return null; return [Math.round(p.x + o), y]; }
  return null;
}

export default {
  kind: 'gallowshade',
  init(e, F) { e.cd = F.irnd(40, 90); e.guardCd = F.irnd(60, 200); e.cinchCd = F.irnd(160, 360); e.heard = null; e.lp = null; e.shot = null; e.bare = false; go(e, 'hover', F, 'idle'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, st = F.st(e), s = e.state; e.tm++;
    if (e.guardCd > 0) e.guardCd--; if (e.cinchCd > 0) e.cinchCd--; if (e.shot && e.shot.dead) e.shot = null;
    if (e.anim === 'hurt') { brake(e, 0.85); if (F.done(e)) free(e, F, 50, 90); return; }
    if (s === 'hover') {
      if (p.dead) { brake(e); return; }
      // at his height, a rope's length off; but never so high on the screen that the whirl would go behind what is written there
      const side = e.x < p.x ? -1 : 1, top = F.G.cam.y + 107; F.fly(e, p.x + side * 96, Math.max(p.y - 6, top + 4), 0.05, 0.9);
      // it turns in three pictures, and only when he is well past it; and it takes a new noose out of its coat when the last is spent
      if (e.anim === 'take' && !F.done(e)) return;
      if (/^turn/.test(e.anim)) { if (F.frame(e) >= 1 && !e.fired) { e.fired = true; e.face = -e.face; } if (!F.done(e)) return; }
      else if ((p.x - e.x) * e.face < -8) { e.fired = false; e.cd -= 9; F.anim(e, e.shot || e.bare ? 'turn0' : 'turn', true); return; }
      if (e.bare && !e.shot) { e.bare = false; e.cd -= 12; F.anim(e, 'take', true); F.sfx('tick'); return; }
      // (which of the two it is in must hold for a fifth of a second, and the key is carried over: no flicker as it bobs)
      const v = Math.hypot(e.vx, e.vy), on = /^move/.test(e.anim), name = (v > (on ? 0.3 : 0.5) ? 'move' : 'idle') + (e.shot ? '0' : ''); e.sway = name === e.anim ? 0 : (e.sway || 0) + 1;
      if (e.sway > 12 || (e.sway && (!/^(idle|move)/.test(e.anim) || /0$/.test(name) !== /0$/.test(e.anim)))) { e.sway = 0; const k = /^(idle|move)/.test(e.anim) ? F.frame(e) : 0; F.anim(e, name); e.at = k * (/^move/.test(name) ? 5 : 6); }
      if (hears(e, F, 96, 0.45)) { e.guardCd = F.irnd(340, 480); if ((p.x - e.x) * e.face < 0) e.face = -e.face; e.bare = true; go(e, 'veil', F, 'veil'); F.sfx('tick'); return; }
      if (--e.cd > 0 || e.shot || Math.abs(p.x - e.x) > 170 || !F.seen(e, -10) || e.y < top) return;
      if (!F.claimToken(e, 1, 150, 'ranged')) { e.cd = F.irnd(14, 30); return; }
      e.fired = false;
      if (e.cinchCd <= 0 && Math.abs(p.x - e.x) > 40 && place(e, F)) { e.cinchCd = F.irnd(420, 640); go(e, 'cinch', F, 'cinch'); return; }
      go(e, 'attack', F, 'attack'); return;
    }
    if (s === 'attack') {
      brake(e); const i = F.frame(e); if (i < 6 && (p.x - e.x) * e.face < -8) e.face = -e.face;
      if (e.tm === 18) F.telegraph(e, 'glint', 16, { hold: false, tip: [4, -66] });
      if (i === 6 && !e.fired) {
        e.fired = true; const [hx, hy] = hand(e, F), x = hx + e.face * 6, y = hy, dx = p.x - x, dy = p.y - 34 - y, d = Math.hypot(dx, dy) || 1, trail = [];
        e.bare = true; e.shot = F.shoot(e, { x, y, vx: (dx / d) * 2.8, vy: (dy / d) * 2.8, r: 5, home: 0.02, parry: true, life: 110, flip: e.face < 0, trail,
          think(q) { trail.push([q.x, q.y]); if (trail.length > 13) trail.shift(); },
          // the rope of it runs after it along the way it has come, a little behind and dying down in ripples
          draw(ctx, q, sx, sy) { const b = Math.sign(q.vx) || 1, L = [[sx - b * 6, sy]]; for (let k = trail.length - 3; k >= 0; k -= 2) { const n = trail.length - 1 - k; L.push([trail[k][0] - q.x + sx - b * 6, trail[k][1] - q.y + sy + Math.sin((q.t - n) * 0.5) * Math.min(2.4, n * 0.3)]); } if (L.length > 1) rope(ctx, L); F.drawFrame(ctx, q, NOOSE[Math.floor(q.t / 3) % 4], sx, sy, b < 0, null); } });
        e.vx = -e.face * 0.9; F.sfx('swing');
      }
      if (F.done(e)) free(e, F, 66, 106); return;
    }
    if (s === 'cinch') {
      brake(e); const i = F.frame(e);
      if (i >= 1 && !e.lp) { const at = place(e, F); if (!at || Math.abs(p.x - e.x) < 24) { free(e, F, 20, 40); return; } e.lp = { x: at[0], y: at[1], t: 0, snap: 0, sag: 6, x0: at[0], y0: at[1], up: 0 }; F.face(e); F.telegraph(e, 'glint', 28, { hold: false, tip: [20, -10] }); F.sfx('tick'); }
      const l = e.lp; if (l) {
        l.t++; if (i === 4) l.sag = Math.max(2, l.sag - 0.7); if (i >= 5) { if (!l.snap) { F.sfx('swingHeavy'); e.vx = -e.face * 1; } l.snap++; }
        // the loop is a blow while it jumps and closes, and only as wide as it is drawn
        if (l.snap >= 2 && l.snap <= 6 && !e.fired) { const w = l.snap < 4 ? HALF : 9, x = l.x0 - w; if (F.strike(e, [e.face > 0 ? x - e.x : e.x - x - 2 * w, l.y - 13 - e.y, 2 * w, 12], st.atk)) e.fired = true; }
      }
      // shut and empty it is hauled home along the ground, slow at first, and swings up into the hand
      if (l && i >= 6) { const n = l.haul = (l.haul || 0) + 1, u = Math.min(1, n / 18), [hx, hy] = hand(e, F), q = u * u, r = Math.max(0, (n - 12) / 6); l.x = l.x0 + (hx - l.x0) * q; l.up = Math.min(1, n / 7) * 5 * (1 - r) + (hy + 15 - l.y0) * r * r; }
      if (F.done(e)) free(e, F, 60, 100); return;
    }
    if (s === 'veil') { brake(e, 0.9); if (e.tm >= 48) free(e, F, 30, 60); else if (e.anim !== 'veil' && F.done(e)) { F.anim(e, 'veil', true); e.at = Math.max(8, e.tm); } return; }
    if (s === 'daze') { brake(e, 0.94); if (e.tm >= 54) free(e, F, 50, 90); return; }
    free(e, F, 40, 80);
  },
  hit(e, dmg, a, F) {
    if (a && a.quiet) return true;
    if (e.state === 'veil' && a) {
      if (!breaks(a) && !/^(holy|fire)$/.test(a.el || '')) { e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.1; F.anim(e, 'veilhit', true); return false; }
      F.releaseToken(e); go(e, 'daze', F, 'daze'); return true;
    }
    F.releaseToken(e); if (e.state === 'daze') return true;
    e.lp = null; e.fired = false; e.bare = true; e.state = 'hover'; F.anim(e, 'hurt', true); return true;
  },
  // nobody is in it any more: cape, coat and cowl drop, and lie in a heap with the rope beside them
  die(e, F) { F.releaseToken(e); e.tg = null; e.lp = null; e.harmless = true; e.vx *= 0.3; e.vy = -0.6; F.anim(e, 'fall', true); return true; },
  dieThink(e, F) { drop(e, F, 'fall', 'death', 0.16, 3.4); },
  draw(ctx, e, sx, sy, F) {
    const l = e.lp; if (!l) { F.drawAnim(ctx, e, sx, sy); return; }
    const X = l.x - e.x + sx, Y = l.y + l.up - e.y + sy, k = l.snap ? Math.min(3, Math.floor((l.snap - 1) / 3)) : -1, [hx, hy] = hand(e, F), side = Math.sign(e.x - l.x) || 1;
    const lx = k < 0 ? 12 : [11, 8, 5, 4][k], ly = k < 0 ? -3 : [-7, -10, -10, -8][k];
    if (l.snap < 24) { F.drawFrame(ctx, e, k < 0 ? LOOP[(l.t >> 2) % 4] : SNAP[k], X, Y, false, null); rope(ctx, [[X + side * lx, Y + ly], [hx - e.x + sx, hy - e.y + sy]], k < 0 ? l.sag : 0); }
    F.drawAnim(ctx, e, sx, sy);
  },
};
