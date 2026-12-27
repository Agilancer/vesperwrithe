// The Clot Rose, remade (painted by tools/art/foes/redo/portent2/clotrose.mjs). As it did, it shuts its jaws on a man in reach of it, and lobs a clot at one who is not, where he is going, and the next time where he is as well. New:
//   breathe  it is thrown wide open, and breathes in, and whatever stands before it goes to it; and its jaws come together. Walk away from it from the first; or dodge out as they close. It has bitten off its own petals then,
//            and cannot get them down
//   guard    shut to a bud: one light blow slides off it
import { stalk, strike, play, rest, begin, set, turning, DMG } from './_stalks.js';
const CLOT = set('clotrose', 'clot', 18), FAR = 150, motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const drag = (F, v) => { const p = F.p; if (!p.dead && !p.dashT && !F.wallAt(p.x + v * 3, p.y, 7, 50, 18)) p.x += v; };
export default stalk('clotrose', { toss(e, F, x, y) { for (const lead of (e.nth = (e.nth || 0) + 1) % 2 ? [1] : [0, 1]) turning(F.mortar(e, { x, y, r: 4, dur: 4, parry: true, dmg: DMG(e, F), frames: CLOT, lead, off: lead ? e.face * 26 : 0, time: 50 + lead * 14 }), CLOT, 2); } }, {
  ring: 'step', fell: 'squeal', steady: (e) => e.state === 'snap',
  start: (e, F, d) => d > 34 && d < 122 && begin(e, F, 'breathe', 'melee', 170, F.irnd(360, 540)),
  breathe(e, F) { const p = F.p, d = Math.abs(F.dx(e)); if (e.tm < 8) F.face(e); if (e.tm > 8 && d > 18 && d < FAR && (p.x - e.x) * e.face > 0 && Math.abs(F.dy(e)) < 60) drag(F, -e.face * Math.min(1.25, (e.tm - 8) * 0.06)); if (F.done(e)) strike(e, F, 'snap'); },
  snap(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'choke', 'spent'); } },
  spent(e, F) { if (e.tm > 94) rest(e, F, F.irnd(16, 34)); },
  // what goes to it: petals and dust along the floor of its breath, read off the clock
  draw(ctx, e, sx, sy) {
    if (e.state !== 'breathe' || e.tm < 8) return; const tm = motion && motion.matches ? 40 : e.tm, k = Math.min(1, (e.tm - 8) / 14), C = ['#d42a2a', '#ff7a6a', '#a41a2c'];
    for (let i = 0; i < 9; i++) { const t = ((tm * 0.021 * (1 + (i % 3) * 0.22) + i * 0.37) % 1), u = 1 - t * t, X = 20 + u * (FAR - 30), Y = -36 + u * ((i * 17) % 34) + Math.sin(tm * 0.13 + i * 2) * 4 * u; if (t < 0.06 || k < (i % 5) / 6) continue; const x = Math.round(sx + e.face * X), y = Math.round(sy + Y), w = t > 0.55 ? 6 : 4; ctx.fillStyle = C[i % 3]; ctx.fillRect(e.face > 0 ? x : x - w, y, w, 1); ctx.fillRect(e.face > 0 ? x + 1 : x - w + 1, y + 1, w - 2, 1); }
  },
});
