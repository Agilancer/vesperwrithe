// The Foundry parallax kit: strips 512 wide that wrap left-right (every Cv write wraps, textures are keyed on x modulo 512). The wing is planned as ONE world,
// far to near (docs/briefs/art-foundry.md): the night over the works (par_far_roofs), Velscour's bell tower far off (par_sil_castle, the only castle), the
// smoke and the roofs with their louvre lanterns, the stacks and kilns, the gantries and gallows frames of the yards; indoors the far casting hall
// (par_far_hall), then the shops and halls (casting floor, furnace bank, pattern shop, tuning shed ...), nearest the work against the back wall.
// Depth is VALUE: a far layer is fogged toward the hall's dark (or the night) and snapped to master colours; far is darker, cooler, flatter, finer.
// The landmarks are drawn with the bgobj kit's own builders (one landmark, one design: the bell, the bell frame, the crane and crab, the furnace, the stack, the
// loam mill, the lathe, the kiln). NO moon disc anywhere (a 512 strip shows twice on a 640 screen): the moon is only its cold light on the upper-right edges.
// One wind from the right: every plume drifts LEFT. No baked glow: a furnace mouth in a strip is a dull red-brown dark.
// Silhouettes are painted with the same builders and turned into depth values (`toSil`): three values per strip (mass, inner detail, a cold rim on top and
// right edges), stepping by depth: FAR about mean 15, MID about 23, NEAR about 30; alpha above, an opaque foot.
import * as K from './_bgobj_kit.mjs';
import { HERO as HE } from '../palette.mjs';
import { mix } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, cl, hash, hx, pn, pf, bayer, L, Dp, St, Sk, Cd, Mi, FB, TB, FG, GZ, ML, LO, SA, BZ, VG, IR, OK, Hl, Ea, Bk, Gb, Ch, Rb, Dt, Lp, Fs, W } = K;
export const Tx = (h) => new Cv(W, h, true);

// ---- depth: fog a painted layer toward a tone, snapping to master colours of the wing's families ---------------------------------------------------------
const SET = []; for (const R of [Dp, St, Sk, Cd, Mi, FB, TB, FG, GZ, ML, LO, SA, BZ, VG, IR, OK, Hl, Ea, Bk, Gb, Ch, Rb, Dt, Lp.slice(0, 5)]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R0) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const HALL = Dp[1], NIGHT = Sk[2];
// each colour is fogged ALONG ITS OWN RAMP (the nearest of its ramp's colours to the fogged mix), so a fogged oak wall stays oak and a fogged loam wall loam:
// no two walls fog into one shared base fill
const near = (c, R) => { const r0 = c & 255, g0 = (c >> 8) & 255, b0 = (c >> 16) & 255; let best = 1e9, r = R[0]; for (const cc of R) { const e = ((cc & 255) - r0) ** 2 + (((cc >> 8) & 255) - g0) ** 2 + (((cc >> 16) & 255) - b0) ** 2; if (e < best) { best = e; r = cc; } } return r; };
export function fog(B, t, tone = HALL) { if (t <= 0) return; const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { const w = K.rampOf(c), m = mix(c, tone, t) | 0xff000000; r = w ? near(m, w[0]) : nearest(m); cache.set(c, r); } B.d[i] = r; } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// an opaque strip: ctx.layer(t, fn) paints fn(B, H) on a clear wrapping layer, fogs it by t and lays it over; B.L (lights) run after the fog
export const room = (H, fn, o = {}) => () => { const T = Tx(H); T.rect(0, 0, W, H, o.bg ?? Dp[0]);
  const ctx = { H, T, layer(t, f, tone) { const B = Tx(H); f(B, H); fog(B, t, tone ?? o.tone ?? HALL); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); return T; };

// ---- floors and skies ---------------------------------------------------------------------------------------------------------------------------------
// the floor at a strip's foot, seen in section: a trodden top (lit row 0), then the bed; o.R its ramp (sand, loam, firebrick)
export function floorBand(T, yTop, H, o = {}) { const R = o.R ?? SA, b = o.b ?? 2.2, sd = o.seed ?? 9; for (let x = 0; x < W; x++) { const top = yTop + (pn(x, 0, 16, 1, sd) > 0.8 ? 1 : 0); for (let y = top; y < H; y++) { const d = y - top; let t = d === 0 ? b + 1.2 : d === 1 ? b + 0.4 : b - 0.6 - (d > 4 ? 0.5 : 0); if (d > 1 && pn(x, y, 16, 4, sd + 1) > 0.7) t += 0.5; if (d > 1 && hx(x >> 1, y >> 1, sd + 2) > 0.93) t -= 0.8; T.px(x, y, at(R, t)); } } }
// a night sky in hard bands (dither only along the band edges: haze), cloud banks drifting left with a cold lit upper edge (the moon is behind them)
export function night(T, y0, y1, o = {}) { const t0 = o.top ?? 1, t1 = o.bot ?? 4; for (let y = y0; y < y1; y++) { const q = (y - y0) / Math.max(1, y1 - y0), v = t0 + (t1 - t0) * q ** (o.pow ?? 1.2), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) T.px(x, y, at(Sk, k + (fr > 0.7 && bayer(x, y) < (fr - 0.7) * 3.3 ? 1 : 0))); } }
export function cloudBank(T, y, thick, o = {}) { const sd = o.seed ?? 3, R = o.R ?? Cd, b = o.b ?? 1; for (let x = 0; x < W; x++) { const h = Math.round(thick * (0.3 + 0.7 * (pn(x, 0, 128, 1, sd) * 0.6 + pn(x, 0, 32, 1, sd + 1) * 0.3 + pn(x, 0, 8, 1, sd + 2) * 0.1))), top = y - h;
    for (let yy = top; yy < y + (o.under ?? 3); yy++) { const d = yy - top; let t = b + (d === 0 ? 1.4 : d < 3 ? 0.8 : 0) - (yy >= y ? 0.6 : 0) + (pn(x, yy, 32, 6, sd + 4) > 0.7 ? 0.4 : 0); if (yy >= y && bayer(x, yy) > 0.5) continue; T.px(x, yy, at(R, t)); } } }

// ---- silhouettes: paint with the builders on a clear layer, then turn it into depth values: what is dark becomes the mass, what is mid the inner detail,
// what is lit a member's lit edge; a cold rim on every top and right edge against the air. tiers: FAR ~15, MID ~23, NEAR ~30
// tiers in ONE cool family (the night sky's ramp): [hollow, mass, lit plane, rim]; the rim is one step up the mass's ramp
// (the mid mass is the water ramp's second blue, which sits between the night's second and third: one cool family, values 17 / 22 / 26 / 37)
export const TIER = { far: [Sk[1], Sk[2], Sk[2], Sk[3]], mid: [Sk[2], K.Wt[1], Sk[3], Sk[3]], near: [Sk[2], Sk[3], Sk[4], Sk[4]] };
// the same tiers in sister blues of the one night family (pool, glass, marble, ice, deep, cloud, the helm's blued steel: all cold blue-violet), so no two silhouettes of a tier are one flat fill:
// far ~17, mid ~22-26, near ~27-29; each rim one step up its own ramp
export const TIERS = { castle: [Dp[0], K.E.pool[0], K.Wt[1], K.Wt[1]], stack: [Sk[1], K.Wt[1], K.Wt[2], K.Wt[2]], vent: [Dp[0], K.E.glass[0], K.E.glass[1], K.E.glass[1]],  far2: [Sk[0], K.E.ice[0], K.E.ice[1], K.E.ice[1]], far3: [Sk[0], K.E.glass[0], K.E.glass[0], K.E.glass[1]], mid2: [Sk[1], K.Z.helm[0], K.Z.helm[1], K.Z.helm[1]], mid3: [Sk[1], K.E.pool[1], K.E.pool[2], K.E.pool[2]], near2: [Sk[2], Dp[2], Dp[3], Dp[3]], near3: [Sk[2], Cd[1], Cd[2], Cd[2]], near4: [Sk[2], K.Z.hose[0], K.Z.hose[1], K.Z.hose[1]] };
// the colour a silhouette's plain masses are painted in before toSil (reads as the mass); Dp[0] reads as a hollow, anything over luma 88 as a lit plane
export const MS = St[3], LIT = St[5];
// what a builder painted becomes depth values: very dark (an opening, a deep shadow) the hollow, lit faces the lit plane, the rest the mass; a CONTINUOUS
// rim on every top and right edge against the air. Thin work is thickened first so nothing in a silhouette is a 1 px wire.
export function toSil(B, pal, o = {}) { const T = Tx(B.h), lo = o.lo ?? 16, hi = o.hi ?? 88, H = B.h, A = (x, y) => (B.get(x, y) >>> 24) !== 0;
  if (o.thicken !== false) { const add = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!A(x, y)) continue; if (!A(x - 1, y) && !A(x + 1, y)) add.push([x + 1, y, B.get(x, y)]); if (!A(x, y - 1) && !A(x, y + 1)) add.push([x, y + 1, B.get(x, y)]); } for (const [x, y, c] of add) if (!A(x, y)) B.px(x, y, c); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = B.get(x, y); if (!(c >>> 24)) continue; const l = L(c); let k = l < lo ? 0 : l > hi ? 2 : 1;
    if (!A(x, y - 1) || (!A(x + 1, y) && y < H - (o.foot ?? 6))) k = 3;
    // o.rim2: the lit rim two pixels deep on every upper and right-facing edge, continuous (one value up the strip's own ramp)
    if (o.rim2 && (!A(x, y - 2) || ((!A(x + 2, y) || !A(x + 1, y)) && y < H - (o.foot ?? 6)))) k = 3;
    // and behind the rim, the face turned to the light: a band a few pixels wide on every right-facing side, a value between mass and rim
    else if (o.rim2 && k === 1 && y < H - (o.foot ?? 6)) for (let d = 3; d <= (o.face ?? 5); d++) if (!A(x + d, y)) { k = 2; break; }
    T.px(x, y, pal[k]); } return T; }
// a plume in a silhouette strip, painted after the turn (its margin dither must stay): the body in the strip's mass, its lit edge in the rim
export const plumeSil = (T, x, y, o, pal) => K.plume(T, x, y, { ...o, col: (k) => (k === 'lit' ? pal[3] : pal[1]) });
export const silStrip = (H, fn, o = {}) => () => { const B = Tx(H); fn(B, H); const T = toSil(B, o.pal ?? TIER.mid, o); if (o.post) o.post(T, H); return T; };
// a plain mask helper for far masses (rectangles and polys painted in one value, turned by toSil)
export const M = (B, c = MS) => ({ r: (x0, y0, x1, y1) => B.rect(Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(y1 - y0), c), p: (pts) => B.poly(pts, c) });
// the ground under a silhouette: a ragged opaque foot h tall
export function silFoot(B, H, h, o = {}) { const sd = o.seed ?? 4, c = o.c ?? MS; for (let x = 0; x < W; x++) { const hh = h + Math.round(pn(x, 0, 32, 1, sd) * (o.amp ?? 3)); for (let y = H - hh; y < H; y++) B.px(x, y, c); } }

// ---- interior pieces ------------------------------------------------------------------------------------------------------------------------------------
// a dark doorway frame (x 72 tall clear by default) with a firebrick segmental arch, jambs and a step-worn sill; what is beyond is a deeper dark
export function doorway(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, hw = w / 2; K.hole(T, cx, yb - h + hw * 0.4, hw, yb, (x, y) => at(Dp, y > yb - 8 ? 1 : 0), { seg: 0.4 }); K.archRing(T, cx, yb - h + hw * 0.4, hw, 7, { b: o.b ?? 2.6, seg: 0.4 });
  for (const s of [-1, 1]) { const x0 = s < 0 ? Math.round(cx - hw - 5) : Math.round(cx + hw); K.block(T, x0, yb - h + hw * 0.4, x0 + 5, yb, FB, (o.b ?? 2.6) + (s > 0 ? 0.4 : -0.3), { lt: 0.6 }); } }
// a strickle on its spindle sweeping a loam core on its hearth: the spindle upright through the core's crown, the arm and the board cut to the bell's inner
// profile, the core half coated (its brick dome bare on the far side)
export function strickleCore(T, cx, yb, h, o = {}) { K.block(T, cx - h * 0.6, yb - 8, cx + h * 0.6, yb, FB, 2.2, { lt: 1 }); const g = K.bell(T, cx, yb - 8, h, { kind: 'core', seed: o.seed ?? 3, b: o.b });
  const top = yb - 8 - h; K.post(T, cx - 1, top - 34, cx + 2, yb - 8, { R: IR, b: 2.2 }); K.block(T, cx - 3, top - 40, cx + 4, top - 34, IR, 2.4);
  // the arm from the spindle out to the board, the board standing on the core's right flank, its edge cut to the profile
  K.beam(T, cx + 1, top - 24, cx + Math.round(g.D * 0.62), top - 19, { b: 2.6, checks: false }); for (let y = top - 22; y < yb - 10; y++) { const t = (y - top) / h, xe = Math.round(cx + g.hw(t) + 1); for (let x = xe; x < xe + 6; x++) T.px(x, y, at(OK, 2.6 + (x === xe + 5 ? 1 : 0) - (x === xe ? 0.8 : 0))); }
  return g; }
// a filled ellipse (for silhouette masses)
export function ell(T, cx, cy, rx, ry, c) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) T.px(x, y, c); } }
