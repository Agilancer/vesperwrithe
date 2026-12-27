// The Tripe Pipe, remade (painted by tools/art/foes/redo/portent2/tripepipe.mjs). As it did, it bites at a man in reach of it, and at one who is not it lets go a gobbet of itself, on a string of itself, that comes back to it. New:
//   belch    a lump goes up the whole length of its neck, from its vat to its jaws; and what comes out is scalding, and fills all the floor before it. Be far off; or come right in under its chin, where it does not reach; or be behind
//            it. All of it out, it hangs over the side of its vat like an empty stocking
//   guard    down in its vat, and its horns shut over the top like a cage: one light blow is caught in them
import { stalk, strike, play, rest, begin, set, shown, DMG } from './_stalks.js';
const TRIPE = set('tripepipe', 'tripe', 18), INK = '#140d1f', LOW = '#82382d', MID = '#d88a5b', UP = 42;
export default stalk('tripepipe', { toss(e, F, x, y) {
  const p = F.p, s = F.comeback(e, { x, y, r: 4, dur: 4, parry: true, dmg: DMG(e, F), frames: TRIPE, vx: e.face * 4, vy: F.clamp((p.y - 24 - y) / 34, -2, 2), range: 170 }), th = s.think, at = (q) => { q.frames = shown(TRIPE, 2, Math.abs(q.vx), 0); q.flip = e.face < 0; };
  at(s); e.line = s; s.think = (q, FF) => { th(q, FF); at(q); };
} }, {
  ring: 'knock', fell: 'squeal', lands: 'squelch', steady: (e) => e.state === 'belch',
  start: (e, F, d) => d < 112 && begin(e, F, 'gulp', 'melee', 200, F.irnd(380, 560)),
  gulp(e, F) { if (e.tm < 30) F.face(e); if (F.done(e)) strike(e, F, 'belch'); },
  belch(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'slack', 'spent'); } },
  spent(e, F) { if (e.tm > 94) play(e, F, 'fill'); },
  fill(e, F) { if (F.done(e)) rest(e, F, F.irnd(16, 34)); },
  // the string it is on
  draw(ctx, e, sx, sy) {
    const s = e.line; if (!s) return; if (s.dead || e.dying || e.dead) { e.line = null; return; } const hx = sx + e.face * 40, hy = sy - UP, X = sx + s.x - e.x, Y = sy + s.y - e.y, l = Math.round(Math.abs(X - hx)), d = X < hx ? -1 : 1, sag = 3 + l * 0.07, at = (i) => Math.round(hy + (Y - hy) * (i / l) + Math.sin((i / l) * Math.PI) * sag);
    // (one column a pixel, each reaching to where the next begins: it has no gap in it)
    for (let i = 0, a = l ? at(0) : 0; i < l; i++) { const b = at(i + 1), y = Math.min(a, b), h = Math.abs(a - b) + 1, x = Math.round(hx) + i * d; ctx.fillStyle = INK; ctx.fillRect(x, y - 1, 1, h + 3); ctx.fillStyle = LOW; ctx.fillRect(x, y + 1, 1, h); ctx.fillStyle = i % 9 < 2 ? LOW : MID; ctx.fillRect(x, y, 1, h); a = b; }
  },
});
