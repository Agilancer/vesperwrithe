// What the three river folk of the Gallowswood share, remade (grindylow.js, nix.js, weirwarden.js; painted on one skeleton,
// tools/art/foes/redo/merfolk/). Each lives in the deep run it was set over: under the black water there is nothing of it to see
// or to strike; it never comes up twice in the same place, nor while another of them is up near by. A pure module: nothing here
// imports the engine.
import { go, boxes } from './_lycans.js';
const T = 16;
export const wetAt = (F, x, y) => { for (const l of F.G.room.liquids || []) if (l.kind === 'water' && !l.wade && x >= l.x0 * T && x < (l.x1 + 1) * T && y > l.y0 * T && y <= (l.y1 + 1) * T) return l; return null; };
// the water it lives in: the deep run it was set over (or the nearest one); none, and it is not there at all
export function home(e, F) {
  let best = null, bd = 1e9; for (const l of F.G.room.liquids || []) { if (l.kind !== 'water' || l.wade) continue; const d = e.x < l.x0 * T ? l.x0 * T - e.x : e.x > (l.x1 + 1) * T ? e.x - (l.x1 + 1) * T : 0; if (d < bd) { bd = d; best = l; } }
  if (!best || bd > 64) { F.gone(e); return false; }
  e.pool = F.clamp(e.x, best.x0 * T + 8, (best.x1 + 1) * T - 8); e.sy = best.y0 * T; e.anchored = true; e.bank = [Math.max(best.x0 * T + 10, e.pool - 112), Math.min((best.x1 + 1) * T - 10, e.pool + 112)]; return true;
}
// some other part of its own reach of the river, 70 to 150 px from him, on either side
export function shift(e, F, most = 158) { const [a, b] = e.bank, was = e.pool; for (let i = 0; i < 8; i++) { const x = F.rnd(a, b), d = Math.abs(x - F.p.x); if (Math.abs(x - was) < 34 || d < 62 || d > most) continue; e.pool = x; e.x = x; return true; } return false; }
// he keeps off: it goes along under the water to the end of its reach that is nearest him (slow: a hand's breadth of ripple shows)
export function stalk(e, F, keep = 84) { const d = F.dx(e), to = F.clamp(F.p.x - Math.sign(d || 1) * keep, e.bank[0], e.bank[1]); if (Math.abs(to - e.x) < 2) return; e.x += Math.sign(to - e.x) * Math.min(0.9, Math.abs(to - e.x)); e.pool = e.x; }
// it hears him swing, once for each swing, whether he stands on the bank or on a stone over it
export function harks(e, F, dist, chance) { const a = F.p.atk; if (!a || a === e.heard) return false; e.heard = a; return !(e.guardCd > 0) && Math.abs(F.dx(e)) < dist && Math.abs(F.dy(e)) < 60 && F.rnd(0, 1) < chance; }
// water thrown up where it goes in or comes out
export function splash(e, F, x = e.x) {
  F.shoot(e, { x, y: -150, ghost: true, pierce: true, dmg: 0, life: 20, r: 1, think: (q) => { q.x = x; q.y = -150; q.dmg = 0; }, draw: (ctx, q, sx, sy, F2) => F2.drawFrame(ctx, { atlas: q.atlas, face: 1, x: 0, y: 0 }, `rd_${e.kind}_s_splash_${Math.min(4, q.t >> 2)}`, x - (q.x - sx), e.sy - (q.y - sy)) }).dmg = 0;
  F.sfx('squelch');
}
export function hide(e, F, cd) { e.x = e.pool; e.y = e.sy; e.vx = e.vy = 0; e.onLand = 0; e.harmless = e.untargetable = e.hang = true; F.releaseToken(e); go(e, F, 'under', e.kind === 'grindylow' ? 'lurkin' : 'idle'); if (cd !== undefined) e.cd = cd; }
// up out of it, if he is near and in sight, and none of the others is up between here and there
export function surface(e, F, range) {
  if (e.cd > 0 || F.p.dead || Math.abs(F.dx(e)) > range || !F.seen(e, -16)) return false;
  if (F.G.enemies.some((q) => q !== e && q.river && !q.dead && !q.dying && q.state !== 'under' && Math.abs(q.x - e.x) < 256 && F.seen(q))) return false;
  e.untargetable = false; F.face(e); return true;
}
// (under the water nothing finds it; the Nix's lamp, when she has ducked, stands up where a low blow from a stone does)
export function settle(e, F) {
  boxes(e, F); e.river = true; const seen = Object.getOwnPropertyDescriptor(e, 'box').get; Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { return e.state === 'under' ? [e.x, e.y + 9999, 0, 0] : e.state === 'duck' ? [e.x - 12, e.sy - 40, 24, 40] : seen.call(e); } });
  if (!home(e, F)) return false; hide(e, F, F.irnd(20, 60)); return true;
}
export const unseen = (draw) => (ctx, e, sx, sy, F) => { if (e.state !== 'under') draw(ctx, e, sx, sy, F); };
