import { VEE } from '../../../heraldry.mjs';
// The blood-red line, drawn again from nothing (the owner's order, 25 December 2026): men, not suits. Every one of them is built as
// Lord Straker and the folk of Bellmourn are: a head pixelled by hand on Straker's own skull (tools/art/folk/heads.mjs has the
// rules: the brow on row 4, the eye on row 5, the nose's tip proud on row 6, the mouth on row 8), a hand pixelled by hand, and
// forms with depth laid in planes, three tones to a stuff and one light. Their bones, the way a weapon goes and what it can reach are the
// knights' rig (../../panoply/rig.mjs), so a blow bites where it is seen to go.
// A man (guard(s)): head { id, ...what makeHead takes }, legs and arm (as folk/body.mjs), trunk({ u, s, as, v }) -> colour, cloth [specs],
// over(c) what lies on his chest and shoulders, weapon, shield, plume, extra(c). A pose is the rig's; `face` and `hd` are his head's.
import { Img, clamp, lerp, grid, C } from '../../../px.mjs';
import { Frame } from '../../../rig.mjs';
import * as PAL from '../../../palette.mjs';
import { knight } from '../../panoply/rig.mjs';
import { Ctx, V3, sheet, strand, shiftTone, smear, sweep } from '../../panoply/body.mjs';
import { Forge } from '../../panoply/vol.mjs';
import { G as FG, drawTrunk, drawNeck, drawRings, drawLeg, surf, mat, step, lum, norm2 } from '../../../folk/body.mjs';
import { HEADS, makeHead } from '../../../folk/heads.mjs';
import { handImg } from '../../../folk/hands.mjs';
export { V3, PAL, clamp, lerp, mat, step, lum, strand, HEADS, grid, C, Img, surf, FG, drawRings, shiftTone };
const { add, sub, mix, unit, len } = V3, rad = Math.PI / 180, rnd = Math.round, INK = PAL.INK, E = PAL.ENV, H = PAL.HERO, A = PAL.ARMS;
const ix = (R, i) => R[clamp(i, 0, R.length - 1)];

// ---------------------------------------------------------------- stuffs
export const GLOVE = [...H.glove, A.copper[3]], INK_ = INK;
export const GD = E.gold, RED = PAL.PHOBOS.blood, STEEL = [PAL.PHOBOS.plate[1], ...H.steel], WD = E.wood, HIDE = H.leather;
export const M = {
  steel: mat(STEEL, 3, [0.24, 0.78, 0.975]), dull: mat(PAL.PHOBOS.plate, 3, [0.24, 0.78, 0.975]), red: mat(RED, 3, [0.16, 0.74, 0.985]), wine: mat(RED, 2, [0.1, 0.62, 0.93]),
  hide: mat(HIDE, 3), brown: mat(WD, 3), black: mat([PAL.FOLK.black[0], PAL.FOLK.black[1], PAL.FOLK.black[2], PAL.FOLK.black[3], PAL.FOLK.black[4], PAL.FOLK.grey[4]], 2), cream: mat(A.linen, 3), grey: mat(PAL.FOLK.grey, 2), gold: mat(GD, 3), hose: mat(H.trouser, 1),
};
// mail: rows of rings, every other one catching the light
export const mail = (R, b) => (u, v, d = 0) => ix(R, b - 1 + step(v, [0.12, 0.62]) + (((u % 2.2) + 2.2) % 2.2 < 0.9 ? -1 : 0) + d);
export const MAIL = mail(STEEL, 3);
// a hanging cloth's folds: wedges of shadow that open towards the hem, a lit lip on the light's side of each
export const fold = (S, o = {}) => (q) => { if (o.dv) q.v = clamp(q.v + o.dv);
  if (q.back && !o.both) return (o.line || S)(q.v - 0.25, -1); if (o.trim && (o.both || !q.back) && (q.edge < (o.te ?? 0.34))) return o.trim[q.v > 0.45 ? 3 : 2];
  if (o.hem && q.end < o.hem[0]) return o.hem[1][q.v > 0.45 ? 4 : 3]; if (o.hem && q.end < o.hem[0] + 1) return S(q.v, -1);
  const f = (((q.jj + (o.off || 0)) / (o.pl || 2)) % 1 + 1) % 1, w = clamp((q.t - (o.from ?? 0.1)) * 0.62, 0, 0.4); if (f < w) return S(q.v, -1); return S(q.v + (f < w + 0.2 && q.t > 0.3 && q.v > 0.3 ? 0.24 : 0), 0);
};

// ---------------------------------------------------------------- cloth on the rig's bones
// SKIRT: from a height u on the hips, a0..a1 degrees round him (0 before him, + the near side), n threads, len long. paint: as fold's
export const SKIRT = (id, o) => { const n = o.n || 6, kn = o.kn || 6; return { zone: 'low', when: o.when, id, kn, flare: o.flare ?? 0.5, g: o.g ?? 0.66, crease: o.crease, len: o.len, behind: o.behind, ahead: o.ahead,
  pins: (g) => Array.from({ length: n }, (_, j) => { const a = lerp(o.a0, o.a1, j / (n - 1)) * rad, y = o.chest ? g.yaw : g.yawP, u = o.u ?? 3.4; return { p: g.at(u, Math.cos(a) * (o.rf ?? 5.6) + (o.f0 || 0), Math.sin(a) * (o.rs ?? 7), y), out: g.way(u, Math.cos(a), Math.sin(a), y), len: (typeof o.len === 'function' ? o.len(lerp(o.a0, o.a1, j / (n - 1))) : o.len) }; }),
  draw(c, N) { const W = sheet(N, 3, 3), rows = W.length, cols = W[0].length, L = (j) => (typeof o.len === 'function' ? o.len(lerp(o.a0, o.a1, j / (cols - 1))) : o.len); if (o.bias) for (const r of W) for (const p of r) p[2] += o.bias;
    c.V.mesh(W, (q) => { const t = q.i / (rows - 1), a = q.j / (cols - 1), jj = a * (n - 1), end = (1 - t) * L(q.j), cut = o.rag ? o.rag(a, jj) : 0; if (end < cut) return 0; return o.paint({ t, a, jj, end: end - cut, edge: Math.min(jj, n - 1 - jj), v: lum(q), back: q.back, x: q.x, y: q.y }); }, o.group ?? FG.skirt, { flip: true }); } }; };
// CAPE: from the shoulders, behind him
export const CAPE = (id, o) => SKIRT(id, { chest: true, u: 14.6, rf: 4.4, rs: 8.4, a0: 96, a1: 250, behind: 5.6, flare: 0.9, g: 0.62, kn: 8, n: 8, group: FG.cape, bias: -1, ...o });
// a plume, hung from a point of the head's own grid ([col, row]); a0: deg from up at its root (- back), curl over its length
export const PLUME = (o) => { const kn = 9, shape = (g, k) => { const h = headAt(g, spec.suit(), g.p), a1 = h.turn; let [x, y] = h.pt(...o.root), a = (o.a0 ?? -20) + a1; const l = o.len / (kn - 1); if (Math.abs(a1) === 90) { const s = Math.sign(a1), y0 = y; for (let i = 0; i < k; i++) { x += s * l * (i < 1 ? 0.5 : 0.96); y = Math.min(-1.4, lerp(y0, -1.4, Math.min(1, (i + 1) / 2.4))) - (i % 3 === 1 ? 0.6 : 0); } return [x, y, 7 + (o.z || 0)]; } for (let i = 0; i < k; i++) { x += Math.sin(a * rad) * l; y -= Math.cos(a * rad) * l; a += (o.curl ?? -110) / (kn - 1); } return [x, y, 9 + (o.z || 0)]; };
  const spec = { when: (p) => !p.bare, zone: 'head', id: o.id || 'plume', kn, free: true, body: false, g: o.g ?? 0.2, damp: 0.84, stiff: (t, g) => lerp(o.stiff ?? 0.5, (o.stiff ?? 0.5) * 0.3, t), crease: 1.9, rest: (g, j, k) => shape(g, k), pins: (g) => [{ p: shape(g, 0), len: o.len }],
    draw(c, N) { const R = o.ramp, W = o.w || [1.2, 2.5, 2.3, 1.7, 0.5], P = strand(N[0], 3), r = P.map((_, i) => { const t = (i / (P.length - 1)) * (W.length - 1), a = Math.min(W.length - 2, Math.floor(t)); return lerp(W[a], W[a + 1], t - a); }), bb = o.barb ?? 3.4;
      c.V.tube(P, r, (q) => { const v = lum(q), e = (q.u + Math.abs(q.s) * 1.5) % bb; if (q.q > 0.16 && Math.abs(q.s) > 0.52 + 0.5 * (e / bb)) return 0; let i = step(v, [0.02, 0.42, 0.8]) + 1 + (o.up || 0); if (e < 0.8 && Math.abs(q.s) > 0.25) i--; return ix(R, i); }, FG.back); } };
  return spec; };

// ---------------------------------------------------------------- the head
// where it is and which drawing of it: level, down (nodding), up (chin lifted), or lying (a quarter turn, whole pixels: his face to the vault, or to the flags)
export function headAt(g, s, p) {
  const up = g.upAt(17.2), nk = g.at(17.2, 0, 0), tot = p.lean + (p.curl || 0), HS = s._heads ??= {}, hk = p.bare ? 'bare' : 'head', HD = HS[hk] ??= makeHead(s[hk].id, s[hk]), f = p.face || (p.eye >= 3 ? 'blink' : p.eye ? 'wide' : 'n');
  if (tot < -52 && !p.hold) { const h = (HD.level[f] || HD.level.n), im = turned(h.im), px = h.py, py = h.im.w - 1 - h.px, x = rnd(nk[0] + up[0] * 3.2 - px), y = rnd(nk[1] + up[1] * 3.2 - py - 0.6 + (p.hy ? -p.hy : 0)); return { im, x, y, turn: -90, pt: (c, r) => [x + r + h.py - 11 + 0.5, y + (h.im.w - 1 - (c + h.px - 12)) + 0.5] }; }
  if (tot > 72 && !p.hold) { const h = (HD.level[f] || HD.level.n), im = turnedR(h.im), py = h.px, px = h.im.h - 1 - h.py, x = rnd(nk[0] + up[0] * 3.2 - px), y = rnd(nk[1] + up[1] * 3.2 - py + 0.6 - (p.hy || 0)); return { im, x, y, turn: 90, pt: (q, r) => [x + (h.im.h - 1 - (r + h.py - 11)) + 0.5, y + q + h.px - 12 + 0.5] }; }
  const bend = (p.hd ?? p.ha ?? 0) + clamp(tot, -50, 60) * 0.3, hold = p.hold || (bend > 9 ? 'down' : bend < -7 ? 'up' : 'level'), h = HD[hold][f] || HD[hold].n, u = norm2([up[0] * 0.55, up[1] * 0.55 - 0.45]), fr = [-u[1], u[0]], hb = [nk[0] - Math.max(0, tot) * 0.03 + u[0] * (3.1 + (s.headU || 0)) + fr[0] * (0.7 + (s.headF || 0)), nk[1] + u[1] * (3.1 + (s.headU || 0)) + fr[1] * 0.7], x = rnd(hb[0] - h.px), y = rnd(hb[1] - h.py - (p.hy || 0));
  const dc = hold === 'down' ? 1 : hold === 'up' ? -1 : 0; return { im: h.im, x, y, turn: hold === 'down' ? 12 : hold === 'up' ? -10 : 0, pt: (c, r) => [x + c + h.px - 12 + dc + 0.5, y + r + h.py - 11 + 0.5] };
}
const TURN = new Map(), turned = (im) => { let r = TURN.get(im); if (!r) { r = new Img(im.h, im.w); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.d[y * im.w + x]; if (c) r.px(y, im.w - 1 - x, c); } TURN.set(im, r); } return r; };

const TURNR = new Map(), turnedR = (im) => { let r = TURNR.get(im); if (!r) { r = new Img(im.h, im.w); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.d[y * im.w + x]; if (c) r.px(im.h - 1 - y, x, c); } TURNR.set(im, r); } return r; };

// ---------------------------------------------------------------- the arm, on the rig's own three dimensions
// o: S the sleeve (mat), kind 'full' | 'puff' | 'mail', cuff (mat) a vambrace or bracer and trim its edge, cop (mat), plate (mat) the pauldron: plateK its size,
// lames how many plates under it, plateTrim; hand its ramp
export function drawArm(c, L, far, o) {
  const V = c.V, k = o.k || 1, d2 = unit(sub(L.hand, L.el)), d1 = unit(sub(L.el, L.sh)), dk = far ? -1 : 0, gr = far ? FG.armF : FG.armN, S = o.S, cut = (q) => lum(q) + (far ? -0.04 : 0.04), fl = len(sub(L.hand, L.el)), on = (t) => mix(L.el, L.hand, t), back = (px) => on(clamp(1 - px / (fl || 1), 0, 1)), past = (px) => add(L.hand, d2, px);
  if (o.kind === 'puff') { const pf = (q, a, b) => { const t = (q.q - a) / (b - a), e = Math.min(t, 1 - t), f = Math.floor((q.x - lerp(L.sh[0], L.el[0], q.q) + 20.6) / 2.2) & 1; const P = f ? S : o.S2 || S; return P(cut(q) + (e > 0.3 ? 0.1 : -0.12), dk - (e < 0.16 ? 1 : 0)); };
    V.tube([L.sh, mix(L.sh, L.el, 0.24), mix(L.sh, L.el, 0.6), mix(L.sh, L.el, 0.9)], [3.8 * k, 5 * k, 4.9 * k, 2.9 * k], (q) => pf(q, 0, 1), gr); V.tube([mix(L.sh, L.el, 0.82), mix(L.sh, L.el, 1.02)], [3.1 * k, 3 * k], (q) => (o.band || M.gold)(cut(q), dk), gr, { flat0: true, flat1: true });
  } else if (o.kind === 'mail') V.tube([L.sh, mix(L.sh, L.el, 0.42), L.el], [3.6 * k, 3.25 * k, 2.7 * k], (q) => MAIL(q.u, cut(q), dk), gr);
  else V.tube([L.sh, mix(L.sh, L.el, 0.42), L.el], [3.6 * k, 3.2 * k, 2.55 * k], (q) => S(cut(q), dk - (q.q > 0.86 && q.s * (d1[0] >= 0 ? 1 : -1) > 0.1 ? 1 : 0)), gr);
  V.tube([L.el, on(0.3), back(1.3)], [2.6 * k, 2.7 * k, 2.1 * k], (q) => (o.kind === 'mail' ? MAIL(q.u, cut(q), dk) : (o.F || S)(cut(q), dk - (q.q < 0.1 ? 1 : 0))), gr);
  if (o.cuff) V.tube([on(o.cuff0 ?? 0.2), on(0.45), back(0.7)], [2.95 * k, 3 * k, 2.6 * k], (q) => (q.q > 0.86 || q.q < 0.08 ? (o.trim ? o.trim[far ? 1 : cut(q) > 0.45 ? 3 : 2] : o.cuff(0.3, dk - 1)) : o.cuff(cut(q) + 0.06, dk)), gr, { flat0: true, flat1: true });
  if (o.cop) V.tube([add(L.el, d1, -1.4), add(L.el, d2, 1.2)], [3.1 * k, 3.1 * k], (q) => (q.q > 0.92 ? o.cop(0, dk - 1) : o.cop(cut(q) + 0.08, dk)), far ? FG.plateF : FG.plateN);
  if (o.plate) { const pl = o.plateK ?? 1, gp = far ? FG.plateF : FG.plateN, out = c.g.way(15, 0, far ? -1 : 1), up = c.g.upAt(15), dr = unit(mix(unit(add(add([0, 0, 0], up, -0.8), out, 0.4)), d1, 0.66)), c0 = add(add(L.sh, up, 1.2), out, 0.6), P = (t) => add(c0, dr, t * pl), T = (q) => o.plateTrim[far ? 1 : cut(q) > 0.45 ? 3 : 2];
    for (let i = o.lames ?? 1; i > 0; i--) V.tube([P(2 + i * 2.8), P(5.4 + i * 2.9)], [(4.3 - i * 0.1) * pl, (4.2 - i * 0.1) * pl], (q) => (q.q > 0.74 ? o.plate(-1, dk - 1) : o.plate(cut(q) - 0.02, dk)), gp + 20 * i, { flat1: true });
    V.tube([P(-2.2), P(0.8), P(5.2)], [3.2 * pl, 5 * pl, 4.9 * pl], (q) => (q.q > 0.88 ? o.plate(-1, dk - 1) : q.q > 0.72 && o.plateTrim ? T(q) : o.plate(cut(q), dk)), gp, { flat1: true }); }
  const shp = (far ? c.p.handF : c.p.handN) || (far ? (c.p.both !== undefined || c.s.gripF ? 'fist' : 'open') : c.p.wn === null ? 'open' : 'fist'), im = handImg(shp, d2[0], d2[1], far && !c.p.lit, o.hand), ex = /open|splay|palm|cup|point/.test(shp) ? 2 : 1.4, hc = add(L.hand, d2, ex);
  if (!o.noHand) V.sprite(im, hc[0] - im.w / 2, hc[1] - im.h / 2, L.hand[2] + (c.p.behindN && !far ? -2 : 2.6), far ? FG.handF : FG.handN);
}

// ---------------------------------------------------------------- weapons: wood, steel, a fist's places
export const haft = (c, h, U, s0, s1, r, S = M.brown, o = {}) => c.V.tube([add(h, U, s0), add(h, U, s1)], [r, r], (q) => { const s = s0 + q.q * (s1 - s0); for (const [a, b, P] of o.wrap || []) if (s >= a && s <= b) return P(lum(q), Math.floor(s) % 2 ? 0 : -1); return S(lum(q) + 0.05); }, o.g ?? FG.prop, { flat0: true, flat1: true });
export const flatOf = (U, wr = 0) => { const W0 = unit([-U[1], U[0], 0]), N = V3.cross(U, W0), a = wr * rad; return [0, 1, 2].map((i) => W0[i] * Math.cos(a) + N[i] * Math.sin(a)); };
export const board = (c, h, U, W, pts, paint, o = {}) => c.V.panel(h, U, W, pts, paint, o.g ?? FG.prop, { edge: o.edge ?? 0.34, lift: o.lift ?? 0 });
// how far a point is from a line of points
export const off = (P, a, b) => { let m = 1e9; for (let i = 0; i + 1 < P.length; i++) { const [x, y] = P[i], [u, v] = P[i + 1], dx = u - x, dy = v - y, t = clamp(((a - x) * dx + (b - y) * dy) / (dx * dx + dy * dy || 1)); m = Math.min(m, Math.hypot(a - x - dx * t, b - y - dy * t)); } return m; };
export const smooth = (P) => strand(P.map((q) => [q[0], q[1], 0]), 4).map((q) => [q[0], q[1]]);
// a small thing pixelled by hand and pinned to the trunk: rows of letters, a table of colours. deg: round him, 180 his breastbone (surf)
export function pin(c, u, deg, rows, pal, o = {}) { const q = surf(c.gf, u, deg, 0.6); if (q[2] < -1 && !o.always) return; const im = grid(rows, pal); c.V.sprite(im, rnd(q[0] - im.w / 2 + (o.dx || 0)), rnd(q[1] - im.h / 2 + (o.dy || 0)), (o.z ?? q[2]) + 1.4, FG.small); }

// ---------------------------------------------------------------- the pixels, once the forms are down
const DARK = new Map(), darkOf = (c) => { let v = DARK.get(c); if (v === undefined) DARK.set(c, (v = shiftTone(c, -2))); return v; };
const HOLY = new Set([FG.head, FG.handN, FG.handF, FG.small]), RIM = new Set([FG.trunk, FG.armN, FG.cape, FG.plateN, FG.collar, FG.skirt]);
function tidy(im, grp, dep, keep) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d), D4 = [1, -1, w, -w];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i] || grp[i] === FG.head || grp[i] === FG.small) continue; let line = false;
    for (const [d, lit] of [[1, 0], [-w, 0], [-1, 1], [w, 1]]) { const k = i + d; if (!src[k] || grp[k] === FG.small || (grp[k] === grp[i] && dep[k] - dep[i] < 3.4) || dep[k] - dep[i] < 0.9) continue; if (!lit || src[i] === src[k]) { line = true; break; } } if (line) im.d[i] = darkOf(src[i]); }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, q = s[i]; if (!q || HOLY.has(grp[i]) || keep.has(q)) continue; const nb = D4.map((d) => s[i + d]); if (nb.includes(q)) continue; const di = [s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].filter((v) => v === q).length; if (di > 1) continue; const same = nb.filter((v) => v); if (same.length < 2) { if (same.length === 1 && !di) im.d[i] = 0; continue; } const own = D4.filter((d) => s[i + d] && grp[i + d] === grp[i]).map((d) => s[i + d]), from = own.length ? own : same; im.d[i] = from.slice().sort((a, b) => from.filter((v) => v === b).length - from.filter((v) => v === a).length)[0]; } }
  const seen = new Uint8Array(w * h); for (let i = w + 1; i < w * (h - 1); i++) { const q = im.d[i]; if (!q || seen[i] || HOLY.has(grp[i]) || keep.has(q)) continue; const st = [i], cl = []; seen[i] = 1; while (st.length) { const j = st.pop(); cl.push(j); for (const d of D4) { const e = j + d; if (!seen[e] && im.d[e] === q) { seen[e] = 1; st.push(e); } } } if (cl.length > 2) continue; const n = new Map(); for (const j of cl) for (const d of D4) { const e = j + d; if (im.d[e] && im.d[e] !== q && grp[e] === grp[i] && !keep.has(im.d[e])) n.set(im.d[e], (n.get(im.d[e]) || 0) + 1); } if (n.size) { const b = [...n].sort((a, z) => z[1] - a[1])[0][0]; for (const j of cl) im.d[j] = b; } }
  // the night's cold edge down his back and over his shoulder: a tone up, two pixels together or none
  const s = Uint32Array.from(im.d), rim = new Uint8Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (s[i] && RIM.has(grp[i] > 40 && grp[i] < 64 ? grp[i] % 20 + 20 : grp[i]) && !s[i - 1] && !keep.has(s[i])) rim[i] = 1; }
  for (let i = w + 1; i < w * (h - 1); i++) if (rim[i] && (rim[i - w] || rim[i + w] || rim[i - w + 1] || rim[i + w - 1] || rim[i - w - 1] || rim[i + w + 1])) im.d[i] = shiftTone(s[i], 1);
}

// ---------------------------------------------------------------- a man
const VOL = new Map(), volOf = ([w, h, ox, oy]) => { const k = `${w}x${h}`; let v = VOL.get(k); if (!v) VOL.set(k, (v = new Forge(w, h, ox, oy))); v.ox = ox; v.oy = oy; return v.clear(); };
const BUILD = { torso: 17.2, shr: 8.2, cw: 1.02, cd: 1, ww: 0.86, wd: 0.9, belly: 0, hunch: 0, arm: 1, leg: 1, foot: 1, hr: 3.3 };
export function guard(s) {
  const B = { ...BUILD, ...(s.build || {}) }, keep = new Set([...GD.slice(3), ...(s.keep || [])]);
  const rig = knight({ k: 1, loom: 0, M: STEEL, frame: [340, 230, 150, 190], pauld: null, B: { SHR: B.shr, SHU: 14.6, T: B.torso }, ...s, stand: { hip: [0, 33.4], lean: 1, curl: 2, yaw: 40, fn: [6, 0, 0], ff: [-6, 0, 0], ...s.stand } });
  s._suit = rig.suit; for (const c of s.cloth || []) c.suit = () => s;
  const legOf = (L) => ({ root: L.root.slice(0, 2), knee: L.knee.slice(0, 2), ankle: L.ankle.slice(0, 2), pitch: L.pitch, z: L.z });
  rig.figure = (p) => {
    const FR = p.wide || rig.suit.frame, F = new Frame(...FR), g = rig.sk.solve(p), V = volOf(FR), c = new Ctx(V, g, s, p), up = g.upAt(B.torso);
    c.ids = new Map([['weapon', FG.prop], ['shield', FG.propF], ['cape', FG.cape]]); c.G = (n) => { let i = c.ids.get(n); if (!i) c.ids.set(n, (i = 70 + c.ids.size)); return i; }; c.F = F;
    if (p.legs) for (const [n, Q] of [['n', g.legN], ['f', g.legF]]) { const [kn, an, pitch] = p.legs[n]; Q.knee = [kn[0], -kn[1], kn[2]]; Q.ankle = [an[0], -an[1], an[2]]; Q.pitch = pitch; Q.z = an[2]; }
    const gf = c.gf = { ...g, B, neck: g.neck.slice(0, 2), up: up.slice(0, 2), fr: [-up[1], up[0]], zN: g.legN.z, zF: g.legF.z };
    if (s.before) s.before(c);
    if (s.legsBy) { s.legsBy(c, g.legF, true); s.legsBy(c, g.legN, false); } else { drawLeg(V, { ...gf }, legOf(g.legF), true, s.legs); drawLeg(V, gf, legOf(g.legN), false, s.legs); }   // (legsBy, armsBy: men in full harness, ./_harness.mjs)
    for (const q of s.cloth || []) if (p.cloth && p.cloth[q.id] && !(q.when && !q.when(p))) q.draw(c, p.cloth[q.id]);
    drawTrunk(V, gf, p, s.trunk);
    if (s.shield && p.shield !== null) s.shield(c, g.armF);
    if (s.weapon && p.wn !== null) s.weapon(c, g.armN.hand, g.U, p);
    if (p.floorW) { const [x, h, a, z = 6] = p.floorW, w = a * rad; s.weapon(c, [x, -h, z], [Math.sin(w), Math.cos(w), 0], { ...p, lying: 1 }); }
    if (s.armsBy) { s.armsBy(c, g.armF, true); s.armsBy(c, g.armN, false); } else { drawArm(c, g.armF, true, { ...s.arm, ...(s.armF || {}) }); drawArm(c, g.armN, false, { ...s.arm, ...(s.armN || {}) }); }
    if (s.neck !== 0) drawNeck(V, gf, s.neckS || mat(s.head.skin, 2), s.neck || 2.6);
    const hd = headAt(g, s, p); if (!p.noHead) V.sprite(hd.im, hd.x, hd.y, 8.6 + (p.headZ || 0), FG.head); c.head = hd;
    if (s.over) s.over(c); if (s.after) s.after(c); if (p.extra) p.extra(c);
    const R = V.resolve(0.5); F.img = R.img; F.c = c; F.grp = R.grp; const wipe = () => { if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0; };
    wipe(); tidy(F.img, R.grp, R.dep, keep); F.img.outline(INK); if (s.glow) s.glow(F, c); if (p.smear) for (const m of [].concat(p.smear)) smear(F, m, c); if (p.fx) for (const fn of [].concat(p.fx)) fn(F, c); wipe();
    F.g = { ...g, neck: g.neck.slice(0, 2) }; return F;
  };
  return rig;
}

// ---------------------------------------------------------------- what a blow leaves in the air: a hard crescent of whole tones between the
// way his point went and a line inside it, widest behind the steel, gone at its tail. in: where on the weapon its inner line runs
const PALE = [RED[2], RED[3], RED[5], H.steel[4]];   // (their own blood red behind a white edge: never taken for the steel)
// (slim, and it runs right down to the steel, which is drawn over it)
export const cres = (o = {}) => (rig, fr, i) => { const s1 = o.s1 ?? rig.suit.wlen, m = sweep(rig.sk, fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), o.in ?? Math.max(s1 * 0.62, s1 - (o.slim ?? 9)), s1, { n: 16, from: o.from ?? 0, R: PALE, front: o.front ?? 9, ...o }), k = o.clear ?? 0; return k ? { ...m, a: m.a.slice(0, -k), b: m.b.slice(0, -k) } : m; };
// a clip's keys with his face put on: narrowed as he takes his mark, shouting as it lands
export const faces = (C) => { for (const c of Object.values(C)) for (const [, p, x = {}] of c.keys || c.raw) { if (p.face || p.eye) continue; if (x.tell) p.face = 'squint'; else if (x.hit) p.face = 'wide'; } return C; };
// a cut that comes round him level: the near side of a flat ring, its tail behind him. x0 x1: how far it goes behind and before him, y: how high, w: its breadth where it is broadest
export const round = (o) => () => { const t0 = o.t0 ?? 118, t1 = o.t1 ?? -4, cx = (o.x0 + o.x1) / 2, rx = (o.x1 - o.x0) / 2, ry = o.ry ?? 8, w = o.w ?? 9, n = 26, a = [], b = []; for (let i = 0; i <= n; i++) { const t = lerp(t0, t1, i / n) * rad, c0 = Math.cos(t), s0 = Math.sin(t); a.push([cx + rx * c0, -o.y + ry * s0]); b.push([cx + (rx - w) * c0, -o.y + (ry * (1 - w / rx) - 1.5) * s0]); } return { a, b, R: PALE, pow: 0.7 }; };
// the ends the men of the line come to, all of them on their backs with their own faces to the vault. BACK: how the legs lie
export const BACK = { n: [[2.4, 5, 8], [17, 3.8, 8], -74], f: [[-1.6, 12, -3], [10.6, 3.8, -5], -62] };
// the same smears by the names the line's drill gives them (./_clips.mjs), so a man's keys can be told either way
export const arc = (o = {}) => cres({ s1: o.s1, back: o.back, from: Math.max(0.1, (o.from ?? 0.2) - 0.1), ...(o.s1 ? { in: Math.max(o.s1 * 0.62, o.s1 - (o.th === 2 ? 6 : 9)) } : o.th === 2 ? { slim: 6 } : {}) });
export const crest = arc;
export const flat = (o) => round({ x0: o.x0, x1: o.x1, y: o.y, ry: o.ry, t0: o.th === 2 ? 90 : 118, w: o.th === 2 ? 6 : 9 });
// a man on his back: x where his hips lie, w his weapon on the flags [x, height, angle, z] (null: gone); knee: which knee is left standing
export const laid = (P, x, w, o = {}) => P({ hip: [x, 6.4], lean: -89, curl: 0, yaw: 58, wn: null, handN: 'open', handF: 'open', hn: [x - 1, 3, 16], hf: [x - 23, 3, -14], ...(w ? { floorW: w } : {}), fn: [6, 0, 0], ff: [0, 0, 0], legs: { n: [[x + 5, 5, 8], [x + 20, 3.8, 8], -74], f: o.flat ? [[x + 6, 5.4, -3], [x + 19, 3.8, -5], -60] : [[x + 4, 15, -3], [x + 14, 3.8, -5], -20] }, eye: 4, ...o.p });
// a small V of his lord's, seven across, for a breast: gold, its left stroke the lit one
export const VEE7 = VEE[7].map(row => row.replace(/[#+]/g, 'l').replace(/-/g, 'd')), VGOLD = { l: GD[4], d: GD[3] };
// a flag at the head of a haft: at(g) -> its corner on the haft and the way down it; len, wide
export const PENNON = (o) => ({ zone: 'arm', id: 'pennon', kn: 6, g: 0.5, damp: 0.88, flare: 0.1, body: false, len: o.len, wide: o.wide, when: (p) => p.wn !== null, pins: (g) => Array.from({ length: 4 }, (_, j) => ({ p: add(add(g.armN.hand, g.U, o.at - (g.p.gs || 0) - (j * o.wide) / 3), [0, 0, 1], 1.4), len: o.len - j * (o.taper ?? 1) })),
  draw(c, N) { const W = sheet(N, 3, 3), rows = W.length, cols = W[0].length; c.V.mesh(W, (q) => { const t = q.i / (rows - 1), a = q.j / (cols - 1); if (Math.abs(a - 0.5) * 1.5 < (t - 0.62) * 1.7) return 0; return o.R[clamp((lum(q) > 0.4 ? 3 : 2) + (a < 0.34 ? 1 : 0) - (t < 0.12 ? 1 : 0), 0, 5)]; }, FG.prop, { flip: true }); } });
