// The Belfry Flitter, remade (painted by tools/art/foes/redo/bats/flitter.mjs). As it did, it comes across at his height in a wavering line,
// dips at him as it passes, and wheels round for another. New:
//   shriek  it stops before him in the air, fills itself with breath and sets both wings about its mouth for a horn: then it screams, three
//           bows of air one after the other (nothing but the bows is drawn for it: no painted flash over its mouth). Get behind it, duck under where it is high, or knock it down while it swells
//   guard   both wings shut before its face: one light blow is lost in them
import { own, play, rest, begin, slow, set } from './_own.js';
const CRY = set('flitter', 'cry', 6), beat = { t: -99 }, myTurn = (F) => F.G.tick < beat.t || F.G.tick - beat.t > 26;
export default own('flitter', {
  wide: 16, ring: 'swing', guard: { odds: 0.22, r: 48, cd: [260, 380] },
  init(e, F) { e.dir = e.x < F.p.x ? 1 : -1; e.face = e.dir; e.y0 = e.y; e.ph = F.rnd(0, 6); },
  shaken(e) { e.y0 = e.y; },
  ev(e, F, v, x, y) {
    if (v === 'dip') { const p = F.p, dx = p.x - e.x, dy = p.y - 24 - e.y, l = Math.hypot(dx, dy) || 1; e.vx = (dx / l) * 2.6; e.vy = (dy / l) * 2.6; if (Math.abs(e.vx) < 1) e.vx = e.dir * 1.6; e.face = Math.sign(e.vx) || e.dir; }
    else if (v === 'cry' || v === 'cry2') { e.liveCycle = true; F.shoot(e, { x, y, vx: e.face * 2.2, vy: 0, r: 6, pierce: true, frames: CRY, dur: 3, life: 13, token: true, flip: e.face < 0 }); e.liveCycle = false; F.sfx(v === 'cry' ? 'squeal' : 'caw'); }
  },
  attack(e, F) { if (F.frame(e) < 2) { e.y -= 0.3; return; } const nx = e.x + e.vx, ny = e.y + e.vy; if (!F.solid(nx, ny - 7)) { e.x = nx; e.y = ny; } e.vy *= 0.96; if (F.done(e)) { e.y0 = e.y; e.dir = e.face; e.vx = e.vy = 0; rest(e, F); } },
  shriek(e, F) { slow(e, F, 0.8); if (F.done(e)) { e.y0 = e.y; rest(e, F, F.irnd(60, 100)); } },
  free(e, F) {
    const p = F.p, on = (p.x - e.x) * e.dir; e.face = e.dir; if (e.anim !== 'fly') F.anim(e, 'fly');
    if (e.ncd <= 0 && on > 26 && on < 44 && Math.abs(p.y - 24 - e.y) < 26 && F.seen(e) && begin(e, F, 'shriek', 'ranged', 170, F.irnd(560, 820))) { e.vx = e.dir * 1.25; beat.t = F.G.tick; return; }
    e.vx = e.dir * 1.25; e.vy = 0; e.x += e.vx; e.y = e.y0 + Math.sin(e.t * 0.075 + e.ph) * 14;
    if (!e.dipped && on > 10 && on < 70 && Math.abs(p.y - 30 - e.y) < 60 && myTurn(F)) { beat.t = F.G.tick; e.dipped = true; play(e, F, 'attack'); return; }
    if (F.solid(e.x + e.dir * 6, e.y - 6)) { e.dir = -e.dir; e.face = e.dir; e.dipped = false; }
    if (e.dipped && (p.x - e.x) * e.dir < -90) { e.dir = -e.dir; e.face = e.dir; e.dipped = false; e.y0 += (e.t & 1 ? -1 : 1) * 10; }   // well past him: round for another
  },
});
