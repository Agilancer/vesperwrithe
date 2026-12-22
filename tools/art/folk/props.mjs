// What the folk of Bellmourn hold. Long things (a sword, a hammer's haft, a broom, a staff) are laid at the angle the hand
// gives them, hard edged, passing through the fist: the hand is drawn over them. Small things (a flask, a lantern, a
// tankard, a gem) are pixelled by hand and set down in whole pixels, never turned. Every painter is given the hand [x, y],
// the hand's depth z and what the pose says of the thing, and returns the point the game hangs its light on.
import { clamp, lerp, grid, Img } from '../px.mjs';
import { dir, add, sub } from '../rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from '../palette.mjs';
import { G } from './body.mjs';

const GOLD = E.gold, IRON = E.iron, WOOD = E.wood, SILV = A.silver, LIN = A.linen, rnd = Math.round, W1 = 0xffffffff >>> 0;
const R2 = (q) => q.map((v) => rnd(v));
// long things are only ever drawn where a line steps evenly across the grid (slopes of 1:4, 1:3, 1:2, 2:3, 1:1 ...)
const WAYS = []; for (let q = 0; q < 4; q++) for (const [x, y] of [[1, 0], [6, 1], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4], [1, 6]]) WAYS.push(q * 90 + (Math.atan2(y, x) * 180) / Math.PI);
export const snap = (a) => { a = ((a % 360) + 360) % 360; let b = 0, d = 999; for (const w of [...WAYS, 360]) if (Math.abs(w - a) < d) { d = Math.abs(w - a); b = w; } return b; };
const way = (a) => dir(snap(a));
// a straight thing from a to b, w0 to w1 wide. col(s, u, l): s across it (-1 .. 1, + on the side a quarter turn clockwise), u px along
export function bar(V, a, b, w0, w1, z, col, g = G.prop) {
  const d = sub(b, a), l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]];
  V.poly([add(a, n, w0 / 2), add(b, n, w1 / 2), add(b, n, -w1 / 2), add(a, n, -w0 / 2)], z, typeof col === 'function' ? (x, y) => { const q = [x - a[0], y - a[1]], uu = q[0] * u[0] + q[1] * u[1], s = (q[0] * n[0] + q[1] * n[1]) / (lerp(w0, w1, clamp(uu / l)) / 2 || 1); return col(s, uu, l); } : col, g);
  return { u, n };
}
const up = (n) => (n[0] * 0.5 - n[1] * 0.8 > 0 ? 1 : -1);   // which side of a bar the light is on
const at = (V, im, x, y, z, g = G.prop) => V.sprite(im, rnd(x), rnd(y), z, g);
export const stamp = (V, rows, pal, x, y, z, g = G.small) => { const im = grid(rows, pal); V.sprite(im, rnd(x - im.w / 2), rnd(y - im.h / 2), z, g); };

const FLASK = grid(['...ww...', '...wW...', '..gGGg..', '...GW...', '...gG...', '..gGGg..', '.gGG11g.', '.1122234', '12W23344', '12233344', '.133344.', '..1444..'], { w: WOOD[3], W: WOOD[5], g: E.glass[3], G: E.glass[5], 1: A.jade[4], 2: A.jade[3], 3: A.jade[2], 4: A.jade[1] });
FLASK.px(3, 8, W1); FLASK.px(3, 3 + 6, A.jade[4]);
const CRYSTAL = grid(['...5...', '..554..', '..5W3..', '.55W43.', '.554432', '.544332', '.544332', '.544321', '..43321', '..4321.', '...21..'], { W: W1, 5: E.glassV[5], 4: E.glassV[4], 3: F.indigo[5], 2: E.glassV[3], 1: E.glassV[2] });
const GEM = { 0: ['.1222.', '12W232', '223344', '.2345.', '..45..'], 1: ['.12.', '1W23', '1234', '.34.', '.45.'] };
const gemP = { 1: E.glass[5], W: W1, 2: E.glass[4], 3: E.glass[3], 4: E.glass[2], 5: E.glass[1] }, GEM0 = grid(GEM[0], gemP), GEM1 = grid(GEM[1], gemP);
const LANTERN = grid(['...ii....', '..i..I...', '...iI....', '..kiIIk..', '.kiiIIIk.', '.IkkkkkI.', '..kabbk..', '..kbcck..', '..kbdck..', '..kbdck..', '..kabak..', '.IkkkkkI.', '.kiiIIIk.'], { i: IRON[3], I: IRON[5], k: IRON[1], a: E.flame[2], b: E.flame[3], c: E.flame[4], d: E.flame[5] });
const TANKARD = grid(['..ffFFf...', '.fFFFFFf..', '.dfFFfFf..', '.wdfdwWW..', '.IIIIiII..', '.wWwWwWWII', '.wWwWwWW.I', '.wWwWwWW.I', '.IIIIiIIII', '.wWwWwWW..', '..dddddd..'], { f: LIN[3], F: LIN[4], w: WOOD[2], W: WOOD[4], d: WOOD[1], I: IRON[5], i: IRON[4] });
const LOUPE = grid(['.gggg.', 'gBbccG', 'gbbccG', 'gbccWG', 'Gbcc.G'.replace('.', 'c'), '.GGGG.'], { g: GOLD[4], G: GOLD[2], B: W1, b: E.glass[5], c: E.glass[4], W: E.glass[3] });
const COIN = grid(['.gg.', 'gGgd', 'ggdd', '.dd.'], { G: GOLD[5], g: GOLD[4], d: GOLD[2] }), COIN1 = grid(['g', 'G', 'g', 'd'], { G: GOLD[5], g: GOLD[4], d: GOLD[2] });
const RAG = grid(['.LlL.', 'LllLd', 'lLldl', '.lLd.', '.ldl.', '..d..'], { L: LIN[4], l: LIN[3], d: LIN[2] });
// the shield of the town's armourer: Tessariel's star of eight on her blue, the rim gilt. Its face is turned to the light in planes
const SHIELD = (() => { const w = 17, h = 29, im = new Img(w, h), half = (y) => (y < 16 ? 8.4 - Math.max(0, 1.2 - y) * 0.6 : 8.4 * Math.sqrt(Math.max(0, 1 - ((y - 15.5) / 13.4) ** 1.75))), c = 8.5, B = F.indigo;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const hw = half(y + 0.5), dx = x + 0.5 - c, e = hw - Math.abs(dx); if (e < 0) continue; const next = half(y + 1.5) - Math.abs(dx), rim = e < 1.5 || next < 0.4 || y < 2;
    im.px(x, y, rim ? (y < 1 ? GOLD[5] : y < 2 ? GOLD[3] : dx > 0 ? (e < 0.9 ? GOLD[3] : GOLD[4]) : GOLD[2]) : e < 2.6 || y < 3 ? B[1] : dx > 3.4 ? B[4] : dx > -1.2 ? B[3] : dx > -5 ? B[2] : B[1]); }
  const star = ['....W....', '....W....', '.g..W..g.', '..gWWGg..', 'WWWWGGGGG', '..GGGGg..', '.g..G..g.', '....G....', '....g....', '....g....'], P = { W: GOLD[5], G: GOLD[4], g: GOLD[3] };
  star.forEach((r, j) => [...r].forEach((ch, i) => { if (P[ch]) im.px(4 + i, 7 + j, P[ch]); })); return im; })();
const steel = (n) => { const k = up(n); return (s) => (Math.abs(s) < 0.2 ? SILV[2] : s * k > 0.2 ? SILV[4] : s * k > -0.72 ? SILV[3] : SILV[1]); };

export const IT = {
  // a sword; a = the blade's way from the fist (dir(): 0 down, 90 ahead, 180 up)
  sword(V, h0, z, o) { const h = R2(h0), u = way(o.a ?? 0), n = [-u[1], u[0]], k = up(n), gd = add(h, u, 2.8), tip = add(h, u, 31), sh = add(h, u, 26.5);
    bar(V, add(h, u, -4.6), gd, 1.9, 1.9, z - 0.4, (s, uu) => (Math.floor(uu / 1.6) & 1 ? H.leather[2] : H.leather[4]));
    const col = steel(n); V.poly([add(gd, n, 2.1), add(sh, n, 1.7), tip, add(sh, n, -1.7), add(gd, n, -2.1)], z - 0.2, (x, y) => { const q = sub([x, y], gd), uu = q[0] * u[0] + q[1] * u[1], s = (q[0] * n[0] + q[1] * n[1]) / 2; return uu > 24.2 ? SILV[4] : uu < 13 && Math.abs(s) < 0.26 ? SILV[1] : col(s); }, G.prop);
    bar(V, add(gd, n, -5.2), add(gd, n, 5.2), 2, 2, z, (s, uu) => (s * up([-n[1], n[0]]) > 0 ? GOLD[4] : uu < 1.6 || uu > 8.8 ? GOLD[3] : GOLD[2]));
    const pm = add(h, u, -5.4); V.poly([add(pm, n, 1.5), add(pm, u, 1.4), add(pm, n, -1.5), add(pm, u, -1.6)], z, k > 0 ? GOLD[4] : GOLD[3], G.prop); return tip; },
  // the armourer's hand hammer
  hammer(V, h, z, o) { const u = way(o.a ?? 90), n = [-u[1], u[0]], hd = add(h, u, 11), k = up(n); bar(V, add(h, u, -4), add(hd, u, 1.6), 1.9, 1.9, z - 0.4, (s) => WOOD[s * k > 0 ? 5 : 3]);
    bar(V, add(hd, n, -4.4), add(hd, n, 4.6), 4.8, 4.8, z, (s, uu) => (uu > 7.8 || uu < 1 ? SILV[3] : s * up([-n[1], n[0]]) > 0.15 ? IRON[5] : IRON[3])); return hd; },
  shield(V, h, z, o) { const x = rnd(h[0] + (o.dx ?? 1)) - 8, y = rnd(h[1] + (o.dy ?? 1)) - 13; at(V, SHIELD, x, y, z + 3); return [x + 8, y + 13]; },
  crystal(V, h, z, o) { const c = [h[0] + (o.dx ?? 1.5), h[1] - 8 - (o.lift || 0)]; at(V, CRYSTAL, c[0] - 3.5, c[1] - 5.5, z + 3); return R2(c); },
  // held by the neck between finger and thumb (up = 1), or set on the palm
  flask(V, h, z, o) { const c = [h[0] + (o.dx ?? 1.5), h[1] + (o.dy ?? -3)]; at(V, FLASK, c[0] - 4, c[1] - 6, z + (o.over ? 3 : -0.6)); return R2(c); },
  gem(V, h, z, o) { const im = o.turn ? GEM1 : GEM0, c = [h[0] + 2.4, h[1] - 3.4]; at(V, im, c[0] - im.w / 2, c[1] - im.h / 2, z + 0.4); return R2(c); },
  loupe(V, h, z, o) { const c = [h[0] + 1.6, h[1] - 4.4]; bar(V, h, [c[0], c[1] + 2], 1.4, 1.4, z - 0.3, GOLD[3]); at(V, LOUPE, c[0] - 3, c[1] - 3, z + (o.near ?? 0.6)); return R2(c); },
  // a gold chain with a pendant, hung from the fingers; sw swings it
  chain(V, h, z, o) { const sw = o.sw || 0, im = new Img(24, 20); let x = 12, y = 0; for (let i = 0; i < 10; i++) { x = 12 + sw * (i / 9) ** 1.2 * 3; y = i; im.px(rnd(x), y, GOLD[i % 3 === 2 ? 2 : 4]); } const X = rnd(x); im.rect(X - 1, 10, 3, 1, GOLD[4]); im.rect(X - 1, 11, 3, 3, A.crimson[3]); im.px(X, 11, A.crimson[4]); im.px(X + 1, 11, A.crimson[4]); im.rect(X - 1, 14, 3, 1, GOLD[2]); im.px(X, 15, GOLD[3]); at(V, im, h[0] + 1 - 12, h[1] + 1, z - 0.3); return null; },
  // a fan of cards: their faces to the light, the pips cut to one mark a card
  cards(V, h, z, o) { const n = o.n ?? 4, fan = o.fan ?? 1, mid = o.a ?? 166, c = [h[0] + 0.4, h[1] + 0.6];
    for (let i = 0; i < n; i++) { const a = mid + (n - 1 - i - (n - 1) / 2) * 21 * fan, u = dir(a), k = [-u[1], u[0]], b = add(c, u, 12.6); bar(V, add(c, u, 1), b, 5.4, 6.6, z - 1.6 + i * 0.25, (s, uu, l) => (s < -0.68 ? F.black[2] : uu > l - 1 ? LIN[4] : uu > 6 && uu < 9.4 && Math.abs(s - 0.15) < 0.36 ? (i & 1 ? F.black[1] : A.crimson[3]) : s < -0.3 ? LIN[3] : A.ivory[4])); void k; } return null; },
  coin(V, h, z, o) { if (!o.at) return null; const im = o.edge ? COIN1 : COIN; at(V, im, o.at[0] - im.w / 2, o.at[1] - 2, z + 3); return null; },
  lantern(V, h, z, o) { const x = rnd(h[0] + 0.5 + (o.sw || 0)) - 4, y = rnd(h[1] + 1); at(V, LANTERN, x, y, z - 0.6); return [x + 4, y + 8]; },
  tankard(V, h, z, o) { const x = rnd(h[0] + (o.dx ?? -8)), y = rnd(h[1] - 6); at(V, TANKARD, x, y, z - 0.5); return null; },
  rag(V, h, z, o) { at(V, RAG, h[0] - 2 + (o.sw || 0), h[1] - 1, z - 0.4); return null; },
  // a besom: a haft through both fists, the birch bound under it; drag bends the twigs back
  broom(V, h, z, o) { const u = way(o.a ?? 20), n = [-u[1], u[0]], base = add(h, u, 23), k = up(n), dr = o.drag || 0;
    bar(V, add(h, u, -(o.butt ?? 9)), add(base, u, 2), 1.9, 1.9, z - 0.6, (s) => A.ash[s * k > 0 ? 4 : 2]);
    const tw = [-6, -4, -2, 0, 2, 4, 6]; V.poly([add(base, n, -2), add(base, n, 2), add(add(base, u, 5), n, 4), ...tw.map((q, i) => { const e = add(add(base, u, 11 - (i & 1) * 2), n, -q * 0.92); return [e[0] + dr, Math.min(-0.2, e[1])]; }), add(add(base, u, 5), n, -4)], z - 0.2, (x, y) => { const q = sub([x, y], base), s = q[0] * n[0] + q[1] * n[1], uu = q[0] * u[0] + q[1] * u[1], f = s / (2 + uu * 0.36); return ((f * 2.4 + 6) % 1) < 0.32 ? E.grass[1] : f * k > 0.25 ? E.grass[4] : f * k > -0.5 ? E.grass[3] : E.grass[2]; }, G.prop);
    bar(V, add(add(base, u, 0.4), n, -2.4), add(add(base, u, 0.4), n, 2.4), 2, 2, z + 0.2, (s) => H.leather[s > 0 ? 3 : 4]); return base; },
  // the wanderer's staff: blackthorn with a knop of plum glass in its fork
  staff(V, h, z, o) { const a = snap(180 - (o.a ?? 0)), u = dir(a), L = o.len ?? 26, tp = add(h, u, L), k = -(h[1] + 1.4) / u[1], bt = [h[0] + u[0] * k, -1.4]; const g = o.g ?? G.prop;
    bar(V, bt, tp, 1.8, 1.8, z - 0.6, (s) => A.horn[s > 0.05 ? 4 : 2], g);
    for (const [q, r] of [[13, -1], [27, 1], [41, -1]]) { const c = add(bt, u, q), n = [-u[1] * r, u[0] * r]; V.poly([add(c, u, -1.6), add(add(c, n, 1.9), u, 0.4), add(c, u, 1.8), add(c, n, -1)], z - 0.5, r > 0 ? A.horn[4] : A.horn[1], g); }   // the stubs of its thorns
    stamp(V, ['.h...h.', 'hhPPphh', 'hPWPpqh', 'hPPpqqh', '.hpqqh.', '..hhh..', '...h...'], { h: A.horn[3], W: 0xffffffff, P: A.plum[4], p: A.plum[3], q: A.plum[1] }, tp[0], tp[1] - 2, z - 0.4, g); return tp; },
};
