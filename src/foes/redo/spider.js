// The Vault Spider, remade (painted by tools/art/foes/redo/insects/spider.mjs). As it did, it hangs in the dark of the vault till he walks
// under it, drops on its thread to his height, bites, and climbs home; cut down, it is a spider on the floor, and comes after him. New:
//   sway    he stands off to one side: it lets itself down, is drawn back on its thread, and swings through like the bob of a clock. Jump
//           it as it comes through the low of its swing, or be out past the end of it; then it hangs there, turning, till it is still
//   creep   it does not wait for him to come: it goes along under the vault after him, on its feet up there, till he is in reach of its thread
//   guard   (on the floor) it turns the death's head on him, legs folded in behind: one light blow slides off
// On the thread its clips end in H.
import { own, play, rest, begin } from './_own.js';
const SILK = '#c6c2cc', SILK2 = '#8a8698', AWAY = 44, ACROSS = 58;
const off = (e, F) => { e.hang = false; e.suf = ''; e.sg = null; e.vx = 0; e.vy = 0; e.ground = false; play(e, F, 'fall'); };
const bob = (e, a) => { e.ang = a; e.x = e.x0 + Math.sin(a) * e.len; e.y = e.top + Math.cos(a) * e.len; };
const lean = (e) => { const a = e.ang * e.face; e.at = a < -0.1 ? 0 : a > 0.1 ? 10 : 5; };   // the key that hangs as the thread does
export default own('spider', {
  ring: 'knock', fell: 'squelch', wide: 16, guard: { odds: 0.3, r: 60 }, may: (e) => !e.hang,
  init(e, F) { let top = e.y - 300; for (let y = e.y - F.st(e).h; y > e.y - 320; y -= 4) if (F.solid(e.x, y)) { top = y + 4; break; } e.top = top; e.y0 = e.y; e.x0 = e.x; e.hang = true; e.suf = 'H'; e.cd = 30; F.anim(e, 'idleH', true); },
  each(e, F) { e.harmless = e.state === 'lower' || e.state === 'sway' || e.state === 'swing' || e.state === 'still'; if (e.hang && !/sway|swing|still/.test(e.state)) e.x += F.clamp(e.x0 - e.x, -1, 1); },
  hit(e, dmg, a, F) { if (!e.hang || e.hp - dmg <= 0) return undefined; if (e.hp - dmg <= F.st(e).hp * 0.5) { F.releaseToken(e); e.tg = null; off(e, F); return true; } return undefined; },
  shell(e) { e.hang = false; e.suf = ''; },   // the thread lets go of it
  drop(e, F) { e.vy = Math.min(6, e.vy + 0.35); e.y += e.vy; const f = F.floorAt(e.x, e.y - 4, e.y + 2), stop = F.p.y - 18; if (f !== null) { e.y = f; play(e, F, 'bite'); } else if (e.y >= stop) { e.y = stop; play(e, F, 'bite'); } },
  bite(e, F) { if (F.done(e)) { if (e.hang) play(e, F, 'climb'); else rest(e, F, F.irnd(40, 80)); } },
  climb(e, F) { e.y -= 1.3; if (e.y <= e.y0) { e.y = e.y0; rest(e, F, F.irnd(60, 110)); } },
  fall(e, F) { if (e.ground) rest(e, F, 20); },
  // down to where the bob of the clock would be, drawn away from him, across, and still
  lower(e, F) { const to = F.clamp(F.p.y - 12, e.y0 + 20, e.top + 330); e.vy = Math.min(4.6, (e.vy || 0) + 0.3); e.y += e.vy; if (e.y >= to || F.floorAt(e.x, e.y - 4, e.y + 8) !== null) { e.y = Math.min(e.y, to); e.len = e.y - e.top; const s = Math.sign(F.dx(e)) || 1, r = F.clamp(Math.abs(F.dx(e)) + 30, 56, 104); e.sg = s; e.amp = Math.asin(Math.min(0.8, r / e.len)); if (F.solid(e.x0 - s * r * 0.9, e.y - 30) || F.solid(e.x0 + s * r, e.y - 30)) { play(e, F, 'climb'); F.releaseToken(e); return; } e.face = s; play(e, F, 'sway'); } },
  sway(e, F) { const u = Math.min(1, e.tm / AWAY); bob(e, -e.sg * e.amp * 0.9 * u * u * (3 - 2 * u)); if (u >= 1) { play(e, F, 'swing'); F.sfx('dash'); } },
  swing(e, F) { const u = Math.min(1, e.tm / ACROSS), q = -Math.cos(u * Math.PI); bob(e, e.sg * e.amp * (q < 0 ? q * 0.9 : q)); lean(e); if (u >= 1) { play(e, F, 'still'); F.releaseToken(e); } },
  still(e, F) { const t = e.tm; bob(e, e.sg * e.amp * Math.cos((t / ACROSS) * Math.PI) * Math.max(0, 1 - t / 130)); if (t < 96) lean(e); else if (e.anim !== 'idleH') F.anim(e, 'idleH'); if (t >= 130) { e.x = e.x0; play(e, F, 'climb'); } },
  free(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx);
    if (e.hang) { if (e.y > e.y0 + 2) { play(e, F, 'climb'); return; } if (e.anim !== 'idleH') F.anim(e, 'idleH'); if (e.cd > 0) return;
      if (ad < 48 && p.y > e.y && p.y - e.y < 360) { play(e, F, 'drop'); e.vy = 0; F.sfx('tick'); return; }
      const s = Math.sign(dx), x = e.x0 + s * 0.8, to = e.ncd <= 60 ? 84 : 20; if (ad > to && ad < 260 && p.y > e.y && F.solid(x + s * 10, e.top - 6) && !F.solid(x + s * 12, e.top + 6) && !F.solid(x + s * 12, e.y - 8)) { e.x0 = x; e.x = x; e.face = s || e.face; }
      if (e.ncd <= 0 && ad > 50 && ad < 100 && p.y - e.y > 40 && p.y - e.top > 96 && p.y - e.top < 340 && p.onGround && F.seen(e) && begin(e, F, 'drop', 'melee', 260, F.irnd(170, 280))) { e.state = 'lower'; e.vy = 0; } return; }
    if (!e.ground) return; F.face(e); if (ad > 20 && F.walk(e, 1.1)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
    if (e.cd <= 0 && ad < 40) begin(e, F, 'bite');
  },
  // the thread, from the vault to its spinnerets
  under(ctx, e, sx, sy) { if (e.outline || !e.hang || e.top === undefined || e.dying) return; const x0 = Math.round(sx - (e.x - (e.sg && /sway|swing|still/.test(e.state) ? e.x0 : e.x))), y0 = Math.round(sy - (e.y - e.top)), x1 = Math.round(sx), y1 = Math.round(sy - 22), n = y1 - y0; if (n <= 0) return;
    if (x0 === x1) { ctx.fillStyle = SILK2; ctx.fillRect(x1, y0, 1, n); ctx.fillStyle = SILK; for (let y = y0 + ((e.t >> 2) & 3); y < y1; y += 4) ctx.fillRect(x1, y, 1, 2); return; }
    const m = Math.abs(x1 - x0), s = Math.sign(x1 - x0); for (let i = 0; i <= m; i++) { const a = y0 + Math.round((n * i) / (m + 1)), b = y0 + Math.round((n * (i + 1)) / (m + 1)); ctx.fillStyle = i & 1 ? SILK : SILK2; ctx.fillRect(x0 + s * i, a, 1, Math.max(1, b - a)); } },
});
