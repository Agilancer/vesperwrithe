// The Strangler Creeper, remade (painted by tools/art/foes/redo/plants/creeper.mjs). As it did, it hangs from the vault till he passes under,
// lets itself down on its vine to just over his head, drops its runners on him to grope, and hauls itself back up. New:
//   sweep   he passes a little to one side: it comes down, draws all five runners to the far side of it, and lets them go across. Duck
//   creep   it does not wait where it grew: it goes along under the vault after him, slowly, as far as eleven strides from its root
//   guard   its leaves shut down over it like a bud: one light blow is lost in them
// Cut down, it falls, and lies where it fell. e.top is the vault, e.y the foot of the knot.
import { own, play, rest, begin } from './_own.js';
const REACH = 84, V = ['#221024', '#3c2133', '#5d383d', '#815c44'], L = ['#1f404e', '#3b7458', '#90b059'];
export default own('creeper', {
  ring: 'step', fell: 'creak', lands: 'thud', wide: 26, guard: { odds: 0.3, r: 60, cd: [240, 360] },
  init(e, F) { const h = F.st(e).h; let top = e.y - h; for (let y = e.y - h; y > e.y - h - 40; y -= 2) if (F.solid(e.x, y)) { top = y + 2; break; } e.top = top; e.y0 = e.y = top + h; e.x0 = e.x; e.hang = true; e.ground = false; },
  each(e, F) {
    if (e.low > 0) e.low--;
    if (e.state === 'idle' && e.y <= e.y0 || e.state === 'down') {   // along the vault, while the vault goes on, resting or not, and as it comes down
      const d = F.p.x - e.x0, s = Math.sign(d), x = e.x0 + s * (e.state === 'down' ? 1 : 0.7); e.root ??= e.x0;
      if (Math.abs(d) > (e.nx ? 34 : 7) && Math.abs(d) < 230 && Math.abs(x - e.root) < 176 && F.solid(x + s * 10, e.top - 5) && !F.solid(x + s * 14, e.top + 8) && !F.solid(x + s * 14, e.top + 24)) e.x0 = x;
    }
    e.kb = 0; e.x = e.x0; if (e.state === 'idle' && e.y > e.y0) { if (e.low > 0) e.y = Math.max(e.y, Math.min(e.y + 1, e.goal + 10)); else e.y = Math.max(e.y0, e.y - 1.4); e.cd++; } },   // it hangs there a moment, sagging into the reach of a short sword; and up it goes again
  steady: (e) => e.state !== 'idle' && e.state !== 'guard',
  down(e, F) { const to = Math.max(e.y0, e.goal); e.y = Math.min(e.y + 3, to); if (e.y < to - 0.5) return; F.face(e); if (e.nx) begin(e, F, 'sweep', 'melee', 200); else play(e, F, 'attack'); if (e.state === 'down') rest(e, F, 40); },
  attack(e, F) { if (F.done(e)) { rest(e, F, F.irnd(30, 60)); e.low = 34; e.nx = false; } },
  sweep(e, F) { if (F.done(e)) { rest(e, F, F.irnd(36, 66)); e.low = 34; e.nx = false; } },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)); if (e.cd > 0 || e.y > e.y0 || p.y <= e.y || p.y - e.y > 420) return;
    e.nx = e.ncd <= 0 && d < 62 && p.onGround; if (!e.nx && d >= 30) return; if (e.nx) e.ncd = F.irnd(150, 240);
    e.goal = p.y - (e.nx ? 76 : REACH); play(e, F, 'idle', 'down'); F.sfx('rise');
  },
  die(e) { e.hang = false; e.cut = e.y - 26; e.vy = 0; },
  // the vine, from the vault to the knot, or to where it parted
  under(ctx, e, sx, sy) {
    if (e.outline || e.top === undefined) return; const x = Math.round(sx), y0 = Math.round(sy - (e.y - e.top)), y1 = Math.round(e.dying ? sy - (e.y - e.cut) : sy - 13); if (y1 <= y0) return;
    ctx.fillStyle = V[0]; ctx.fillRect(x - 2, y0, 5, y1 - y0); ctx.fillStyle = V[2]; ctx.fillRect(x - 1, y0, 3, y1 - y0); ctx.fillStyle = V[3]; ctx.fillRect(x - 1, y0, 1, y1 - y0);
    ctx.fillStyle = V[1]; for (let y = y1 - 4; y > y0; y -= 6) { ctx.fillRect(x + 1, y, 1, 2); ctx.fillRect(x, y + 2, 1, 1); ctx.fillRect(x - 1, y + 3, 1, 1); }
    // a leaf now and again, on this side and on that, each cut to a point
    for (let y = y1 - 11, s = 1; y > y0 + 6; y -= 13, s = -s) for (const [i, a, b, c] of [[-1, 2, 4, 0], [0, 2, 6, 2], [1, 2, 7, 1], [2, 3, 7, 1], [3, 4, 5, 0]]) { const r = (u, w, q) => { ctx.fillStyle = q; ctx.fillRect(s > 0 ? x + u : x - u - w + 1, y + i, w, 1); }; r(a - (i < 0 || i > 2 ? 0 : 1), b - a + 2, V[0]); if (i >= 0 && i < 3) { r(a, b - a, L[1]); if (c) r(a + (i ? 1 : 0), c, L[2]); r(b - 1, 1, L[0]); } }
  },
});
