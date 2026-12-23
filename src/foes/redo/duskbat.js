// The Dusk Bat, remade (painted by tools/art/foes/redo/small/duskbat.mjs). As it did, it roosts in the vault until he walks under it,
// swoops through him in one curve and flutters about his head between dives, going home after three. New:
//   wrap    it draws off to his chest's height, rolls itself up in its wings and turns on the spot, faster and faster; then it goes
//           straight across like a spindle. Duck under it, jump it as it sets off, or knock it down while it turns. It comes undone giddy
//   guard   it crosses its wings before its face: one light blow is lost in them
import { own, play, rest, begin, slow } from './_own.js';
// the bats of a room dive off each other's beat, never two in the same half second
const beat = { t: -99 }, myTurn = (F) => F.G.tick < beat.t || F.G.tick - beat.t > 26;
function swoop(e, F) {   // a curve from where it is, down through his chest and up the far side
  const p = F.p, st = F.st(e), tx = p.x, ty = p.y - 26 + st.h / 2, ex = tx + (tx - e.x) * 0.9, ey = Math.min(e.y, ty - 40) - 6;
  e.arc = { sx: e.x, sy: e.y, ex, ey, cx: 2 * tx - (e.x + ex) / 2, cy: 2 * ty - (e.y + ey) / 2, n: F.clamp(Math.hypot(tx - e.x, ty - e.y) / 2.3, 26, 64) * 2 };
  e.face = Math.sign(tx - e.x) || e.face; play(e, F, 'swoop'); F.sfx('dash');
}
export default own('duskbat', {
  wide: 34, ring: 'swing', guard: { odds: 0.25, r: 60, cd: [260, 380] },
  init(e, F) { e.sd = Math.random() < 0.5 ? -1 : 1; e.ph = F.irnd(0, 60); e.cd = F.irnd(40, 90); if (e.spawned === 'ceiling' || e.placed) { e.x0 = e.x; e.y0 = e.y; play(e, F, 'hang'); e.tm = F.irnd(0, 10); } },
  each(e) { e.harmless = e.state === 'drill'; },   // going across, only the spindle itself hurts: a man bent low is under it
  shaken(e) { e.arc = null; },
  hang(e, F) { const p = F.p; e.vx = e.vy = 0; if (!p.dead && Math.abs(p.x - e.x) < 64 && p.y > e.y && p.y - e.y < 420 && e.tm > 20) { play(e, F, 'wake'); F.sfx('jump'); } },
  wake(e, F) { if (F.done(e)) swoop(e, F); },
  swoop(e, F) {
    const a = e.arc, u = a ? Math.min(1, e.tm / a.n) : 1, k = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u, nx = a ? k * a.sx + b * a.cx + c * a.ex : e.x, ny = a ? k * a.sy + b * a.cy + c * a.ey : e.y;
    if (u >= 1 || F.solid(nx, ny - 4) || F.solid(nx, ny - F.st(e).h)) { e.vx = e.vy = 0; e.arc = null; e.dives = (e.dives || 0) + 1; rest(e, F, F.irnd(50, 110)); return; }
    e.vx = nx - e.x; e.vy = ny - e.y; e.x = nx; e.y = ny; if (u > 0.55 && e.anim !== 'fly') F.anim(e, 'fly');
  },
  attack(e, F) { e.vx *= 0.86; e.vy = e.vy * 0.86 - 0.04; F.move(e); if (F.frame(e) >= 4) swoop(e, F); },
  // out to his side at the height of his head and shoulders, then it rolls itself up
  draw_(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 96, p.y - 31, 0.16, 2.2); F.face(e); if (e.anim !== 'fly') F.anim(e, 'fly'); if (Math.abs(e.x - p.x - s * 96) < 12 && Math.abs(e.y - p.y + 31) < 7) { e.vx = e.vy = 0; F.face(e); play(e, F, 'wrap'); } else if (e.tm > 80) rest(e, F, 40); },
  wrap(e, F) { slow(e, F, 0.6); if (F.done(e)) { play(e, F, 'drill'); e.run = 0; F.sfx('dash'); } },
  drill(e, F) { const nx = e.x + e.face * 4.2; e.run += 4.2; if (e.run > 190 || F.solid(nx + e.face * 12, e.y - 11)) { if (e.run <= 190) { F.sfx('knock'); F.spawnFx('dust', e.x + e.face * 10, e.y - 8); } e.vx = -e.face * 0.8; e.vy = 0.4; play(e, F, 'spill'); return; } e.x = nx; e.vx = e.face * 4.2; e.vy = 0; if (!e.hd && F.strike(e, [-13, -16, 26, 10])) e.hd = true; },
  spill(e, F) { slow(e, F, 0.92); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  home(e, F) { F.fly(e, e.x0, e.y0, 0.14, 1.8); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx); if (e.anim !== 'fly') F.anim(e, 'fly'); if (Math.abs(e.x - e.x0) < 4 && Math.abs(e.y - e.y0) < 4) { e.x = e.x0; e.y = e.y0; e.vx = e.vy = 0; e.dives = 0; play(e, F, 'hang'); } else if (e.tm > 300) { e.dives = 0; rest(e, F, 30); } },
  free(e, F) {
    const p = F.p, tx = p.x + Math.sin(e.t * 0.045 + e.sd + e.ph) * 56, ty = p.y - 74 - (e.ph & 1) * 18 + Math.sin(e.t * 0.11 + e.ph) * 12; F.fly(e, tx, ty, 0.12, 1.7); if (Math.abs(e.vx) > 0.2) e.face = Math.sign(e.vx); if (e.anim !== 'fly') F.anim(e, 'fly');
    if (e.cd > 0) return;
    if (e.dives >= 3 && e.y0 !== undefined) { play(e, F, 'fly', 'home'); return; }
    if (!myTurn(F)) { e.cd = F.irnd(8, 18); return; }
    if (e.ncd <= 0 && p.onGround && F.seen(e) && begin(e, F, 'fly', 'melee', 200, F.irnd(640, 900))) { beat.t = F.G.tick; e.state = 'draw_'; return; }
    if (begin(e, F, 'attack')) beat.t = F.G.tick;
  },
});
