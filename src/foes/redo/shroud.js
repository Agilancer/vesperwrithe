// The Winding Sheet, remade (painted by tools/art/foes/redo/spectres/shroud.mjs). As it did, it clings under the vault and comes on along it, hardly
// at all while he looks its way, fast when his back is to it; over him it sags, lets go and falls round him; missed, it lies in a heap a while. Then
// it billows after him to wrap him up, twice, and goes back up to its ceiling. New:
//   snare   it sinks and lies along the flags like a dropped cloth, and creeps till he stands on it; then its hems lift all round him, and
//           after a while the whole sheet shuts over his head like a sack. Step off it while the hems are up
//   guard   it winds itself tight round nothing: one light blow slides off the folds
import { own, play, rest, begin, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const MOOT = /^(hang|sag|stuck|rise|lie|sink|creep|snare)$/;
export default own('shroud', {
  ring: 'swing', fell: 'groan', lands: 'land', wide: 14, guard: { odds: 0.28, r: 56 },
  low: (e) => /^(sink|creep|snare|stuck)$/.test(e.state),
  // its top seam right up under the ceiling; too low a roof to hang from, and it comes at him as it is
  // (awake while it is within 220 px of the view: under the chapels' vaults it is never on his screen until it comes down)
  init(e, F) { Object.defineProperty(e, 'awake', { configurable: true, get: () => true, set() {} }); if (e.spawned === 'ceiling') e.y += 14; const f = F.floorAt(e.x, e.y, e.y + 400); if (f !== null && f - e.y < 50) return; e.y0 = e.y; play(e, F, 'hang'); },
  each(e) { e.harmless = MOOT.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e) || e.state === 'drop') return true; },
  ev() {},
  hang(e, F) {
    e.vx = e.vy = 0; const p = F.p, dx = F.dx(e), ad = Math.abs(dx); if (p.dead || ad > 260 || F.dy(e) < 0 || F.dy(e) > 340 || !F.seen(e, 100)) return;   // the vaults it hangs in are higher than the view: it may be just over the edge of it
    const s = Math.sign(dx), w = F.st(e).h, nx = e.x + s * (p.face === s ? 1.3 : 0.5); if (ad > 5) { e.face = s; if (F.solid(nx + s * 8, e.y - w - 18) && !F.solid(nx + s * 8, e.y - w + 8)) e.x = nx; }
    if (--e.cd <= 0 && ad < 22) { play(e, F, 'sag'); const f = F.floorAt(e.x, e.y, e.y + 400) ?? p.y; F.rune(e.x, f, Math.max(40, 38 + Math.round((f - e.y) / 5)), { w: 28 }); }
  },
  sag(e, F) { e.y += 0.25; if (F.done(e)) { play(e, F, 'drop'); e.vx = 0; e.vy = 1; F.sfx('swing'); } },
  drop(e, F) {
    e.vy = Math.min(5, e.vy + 0.3); const f = F.floorAt(e.x, e.y - 4, e.y + e.vy + 1);
    if (f !== null) { e.y = f; e.vy = 0; e.left = 2; play(e, F, 'stuck'); F.sfx('land'); F.spawnFx('dust', e.x - 8, f); F.spawnFx('dust', e.x + 8, f); return; }
    e.y += e.vy; if (e.y - e.y0 > 340) { e.vy = 0; rest(e, F, 20); }
  },
  stuck(e, F) { if (F.done(e)) rest(e, F, 14); },
  wrap(e, F) { slow(e, F, 0.85); F.move(e); if (F.done(e)) { e.left = (e.left ?? 2) - 1; rest(e, F, F.irnd(50, 80)); } },
  rise(e, F) { e.vy = Math.max(-2.4, e.vy - 0.12); e.vx *= 0.9; e.y += e.vy; if (e.anim !== 'walk') F.anim(e, 'walk'); if (e.y <= e.y0 || e.tm > 150) { e.y = Math.max(e.y, e.y0); e.vx = e.vy = 0; play(e, F, 'hang'); e.cd = F.irnd(20, 50); } },
  // down to the floor he stands on, and it lies there
  lie(e, F) { const f = F.floorAt(e.x, F.p.y - 8, F.p.y + 8); if (f === null || e.tm > 70) { rest(e, F, 40); return; } F.fly(e, e.x, f, 0.2, 2); if (Math.abs(e.y - f) < 3) { e.y = e.yf = f; slow(e, F, 0); play(e, F, 'sink'); } },
  sink(e, F) { if (F.done(e)) play(e, F, 'creep'); },
  creep(e, F) {
    const d = F.dx(e); F.face(e); if (Math.abs(d) < 7 && F.p.onGround && Math.abs(F.p.y - e.yf) < 6) { play(e, F, 'snare'); return; }
    const x = e.x + Math.sign(d) * 1.5; if (e.tm > 130 || F.floorAt(x + Math.sign(d) * 8, e.yf - 4, e.yf + 4) === null || F.solid(x + Math.sign(d) * 10, e.yf - 10)) { e.vy = -1.4; rest(e, F, F.irnd(40, 70)); return; } e.x = x;
  },
  snare(e, F) { if (F.done(e)) { e.vy = -1.4; rest(e, F, F.irnd(90, 130)); } },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1;
    if (!((e.left ?? 2) > 0) && e.y0 !== undefined && e.y0 < e.y - 40) { let up = F.solid(e.x, e.y0 - F.st(e).h - 18); for (let y = e.y - 44; up && y > e.y0 - 30; y -= 8) if (F.solid(e.x, y)) up = false; if (up) { e.vy = 0; play(e, F, 'walk', 'rise'); return; } }
    F.fly(e, p.x + s * 10, p.y - 2, 0.05, 1.2); F.face(e); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w && e.t % 8 === 0) F.anim(e, w);
    if (e.cd > 0) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e));
    if (d < 30 && dy < 50) { begin(e, F, 'wrap'); return; }
    if (e.ncd <= 0 && F.seen(e) && d > 34 && d < 120 && dy < 40 && p.onGround && F.floorAt(e.x, p.y - 8, p.y + 8) !== null && begin(e, F, 'walk', 'melee', 320, F.irnd(520, 760))) e.state = 'lie';
  },
}, {}, {
  // the sack is shut over him: it is drawn before him then, not behind
  front(ctx, e, sx, sy, F) { if (e.state === 'snare' && (F.frame(e) === 4 || F.frame(e) === 5)) F.drawAnim(ctx, e, sx, sy); },
});
