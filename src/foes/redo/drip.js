// The Vault Drip, remade (painted by tools/art/foes/redo/slimes/drip.mjs). As it did, it hangs from the vault and slides along under it to be over him, lets
// fall three drops of itself where he stands, one after another, each place marked, and then all of it comes down. On the floor it creeps, and springs. New:
//   rain    it spreads along the vault with three beads swelling under it, and lets all three go together, a stride apart. Stand between two, or be gone
//   guard   it draws itself up thin and dull: one light blow is lost in it (on the vault, and on the floor)
// On the vault its clips have an H behind their names (e.suf).
import { own, play, rest, begin, set, puff } from './_own.js';
const BEAD = set('drip', 'bead', 2), PLASH = set('drip', 'plash', 4), SKIN = set('drip', 'skin', 3), VAULT = 14, clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const below = (e, F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.floorAt(x, e.top + 20, e.top + 420), roof = (e, F, x) => F.solid(x, e.top - 3) && !F.solid(x, e.top + 8);
const off = (e) => { e.hang = false; e.suf = ''; };   // it lets go of the vault
const fall = (e, F, x, y) => F.shoot(e, { x, y, vx: 0, vy: 0.6, g: 0.16, r: 4, life: 160, token: true, frames: BEAD, dur: 6, dmg: Math.round(F.st(e).atk * 0.6), onEnd: (s) => { F.sfx('squelch'); puff(e, F, PLASH, s.x, s.y + 2, { dur: 4 }); } });
export default own('drip', {
  ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 14, guard: { odds: 0.24, r: 50 },
  init(e, F) { e.top = e.y - F.st(e).h; e.hang = true; e.suf = 'H'; e.drops = 0; e.cd = F.irnd(20, 50); rest(e, F); },
  each(e) { e.liveCycle = true; if (e.hang) { e.kb = e.vx = e.vy = 0; e.y = e.top + VAULT; } e.harmless = /^(splat|stuck|gather|drop)$/.test(e.state); },
  steady: (e) => /^(bead|swell|rain|drop)$/.test(e.state),
  shell(e) { off(e); return false; },   // killed up there, it falls
  ev(e, F, v, x, y) { F.sfx('squelch'); for (const d of v === 'rain' ? [-36, 0, 36] : [0]) if (!F.solid(x + d, y + 4)) fall(e, F, x + d, y + 4); },
  bead(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 34)); },
  rain(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  swell(e, F) { if (!F.done(e)) return; off(e); puff(e, F, SKIN, e.x, e.top, { dur: 4 }); e.drops = 0; e.y = e.top + 38; e.vx = 0; e.vy = 1; e.ground = false; play(e, F, 'drop'); F.sfx('squelch'); },
  drop(e, F) { if (e.y < F.p.y - 24) e.dropT = F.G.tick + 1; if (e.ground && e.tm > 2) { play(e, F, 'splat'); puff(e, F, PLASH, e.x, e.y - 2, { dur: 4 }); } },
  splat(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 40)); },
  gather(e, F) { if (!F.done(e)) return; F.face(e); const T = 3.1 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.jump(e, 3.1, F.clamp(dx / T, -3.4, 3.4)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) { if (e.vy >= 0) play(e, F, 'fall', 'leap'); if (e.ground && e.anim === 'fall') { F.releaseToken(e); play(e, F, 'stuck'); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx);
    if (e.hang) {
      if (d > 230 || p.y < e.y || !F.seen(e, 10)) { clip(e, F, 'idleH'); return; }
      const s = Math.sign(dx), nx = e.x + s * 0.55; if (d > 6 && roof(e, F, nx + s * 8)) { e.x = nx; e.face = s; clip(e, F, 'walkH'); } else clip(e, F, 'idleH');
      if (e.cd > 0 || d > 34) return; const f = below(e, F, e.x); if (f === null) return;
      if (e.ncd <= 0 && begin(e, F, 'rain', 'ranged', 160, F.irnd(420, 600))) { for (const q of [-36, 0, 36]) { const g = below(e, F, e.x + q); if (g !== null && !F.solid(e.x + q, e.top + 8)) F.rune(e.x + q, g, 44, { w: 12 }); } return; }
      const last = ++e.drops > 3; F.rune(e.x, f, last ? 40 : 34, { w: last ? 24 : 12 }); play(e, F, last ? 'swell' : 'bead'); return;
    }
    if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && d < 84 && Math.abs(F.dy(e)) < 40 && begin(e, F, 'gather')) return;
    if (d > (e.cd > 12 ? 40 : 8)) clip(e, F, F.walk(e, 0.6) ? 'walk' : 'idle'); else if (e.cd > 12) { if (F.step(e, -e.face * 0.6)) e.cd = 12; else clip(e, F, 'walk'); } else clip(e, F, 'idle');
  },
});
