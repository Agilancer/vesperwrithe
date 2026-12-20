// Bellmourn's building kit: everything the town's painters (tools/art/bellmourn.mjs) put up, drawn to the hero's scale.
// A man is 62 px tall and 22 wide. So: a house door is 72 px to the lintel and 36 wide; a storey is 96 px on the ground
// and 80 above; a window sill is at his waist; nothing hangs lower than 84 px over the street. One light (the moon,
// upper right-front): tops and right edges take the lit tone, left edges and undersides the shade. Hard bands only.
import { Img, clamp, hash, vnoise, grid, ramp } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { LightMap, shifter, coursed as envCoursed, dressed as envDressed, archD, idx } from './env.mjs';
import { MODE, coursedT, dressedT, limewash, markLime, panels, grain, setts, stoneAt, jointAt, slates, riseDamp, weather } from './bm_mat.mjs';
import { TILE } from '../../src/rooms.js';

export const S = E.stone, W = E.wood, PL = A.linen, SL = F.slate, CL = F.apron, GL = E.flame, IR = E.iron, LF = E.leaf, GR = E.grass, ER = E.earth, BK = E.bark, SKY = E.sky;
// stone in lamplight (ENV.lampstone): a warm grey at the stone's own values, topping out warm white, never gold; by a fire
// (ENV.firestone) orange falling off to ember. Three keys, never mixed: the moon cold, a lamp a warm white, a fire orange.
export const LAMPSTONE = E.lampstone;
export const SH = shifter([LAMPSTONE, S, W, PL, SL, CL, ER, GR, LF, IR, BK, A.crimson, F.teal, F.ochre, F.indigo, A.plum, A.jade, E.gold, F.olive, H.leather, E.water, F.cream, E.bronze, A.silver, F.black, F.grey, E.hall, E.limeH, E.creamH, E.firestone, E.fireplaster]);
export const h2 = (x, y, s = 0) => hash(x, y, s);
// walls: the town's own masonry while the town's rooms are painted (bm_mat.mjs), env.mjs's for anyone borrowing a prop
export const coursed = (...a) => (MODE.town ? coursedT : envCoursed)(...a);
export const dressed = (...a) => (MODE.town ? dressedT : envDressed)(...a);

// ---------------------------------------------------------------- primitives
export function rect(img, x, y, w, h, c) { img.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c); }
// a block: lit top, shaded foot and left edge, an optional lit right edge
export function box(img, x, y, w, h, R, i, o = {}) {
  x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, idx(R, j === 0 ? i + 1 : j === h - 1 ? i - 1 : k === 0 && !o.flat ? i - 1 : k === w - 1 && o.r ? i + 1 : i));
}
export function line(img, x0, y0, x1, y1, c, w = 1, vert = true) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let a = 0; a < w; a++) vert ? img.px(x, y + a, c) : img.px(x + a, y, c); } }
// boards: pw wide, running down (vert) or along; a seam between boards, a lit edge on some, a knot here and there (a 2x2 eye)
export function planks(img, x, y, w, h, R, i, pw = 6, vert = true, seed = 0) {
  x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const a = vert ? k : j, b = vert ? j : k, n = Math.floor(a / pw), la = a % pw, seam = la === pw - 1, kb = Math.floor(b / 14), knot = h2(n, kb, seed) > 0.9 && (b % 14) >= 5 && (b % 14) <= 6 && la >= 2 && la <= 3;
    img.px(x + k, y + j, idx(R, seam || knot ? i - 1 : la === 0 && h2(n, 0, seed) > 0.45 ? i + 1 : h2(n, 1, seed) > 0.8 ? i - 0.6 : i)); }
}
// oak timbers of a frame: dark heartwood, the lit arris on top (or on the right of a post), the shade under
export function beam(img, x, y, w, h, i = 1) {
  x = Math.round(x); y = Math.round(y);
  if (MODE.town) { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, idx(W, j === 0 ? i + 1 : j === h - 1 && h > 2 ? i - 1 : i)); grain(img, x, y, w, h, W, i, true, x * 3 + y); return; }
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, idx(W, j === 0 ? i + 1 : j === h - 1 && h > 2 ? i - 1 : (h > 3 && j === 2 && ((x + k) % 23) < 9) ? i - 0.6 : i));
}
export function post(img, x, y, w, h, i = 1) {
  x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, idx(W, k === w - 1 ? i + 1 : k === 0 && w > 2 ? i - 1 : i));
  if (MODE.town && w >= 4) grain(img, x + 1, y, w - 2, h, W, i, false, x + y * 7);
}
// a brace or strut laid at its own angle: t px thick, its upper edge lit
export function brace(img, x0, y0, x1, y1, t = 4, i = 1, R = W) { const steep = Math.abs(y1 - y0) > Math.abs(x1 - x0), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n); for (let a = 0; a < t; a++) steep ? img.px(x + a, y, idx(R, a === t - 1 ? i + 1 : i)) : img.px(x, y + a, idx(R, a === 0 ? i + 1 : i)); } }
// limewashed daub between the timbers: one tone, with broad stains (never speckle), and the shade of the beam over it
export function plaster(img, x, y, w, h, R, seed = 0, b = 1) {
  if (MODE.town) return limewash(img, x, y, w, h, R, seed, b);
  x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const X = x + k, Y = y + j, a = vnoise(X / 17, Y / 12, seed), c = vnoise(X / 9, Y / 15, seed + 9); img.px(X, Y, idx(R, j < 2 ? b - 1 : a > 0.84 ? b + 1 : c > 0.87 && j > h * 0.55 ? b - 1 : b)); }
}
export const sag = (x0, y0, x1, y1, s) => (x) => { const t = (x - x0) / (x1 - x0); return Math.round(y0 + (y1 - y0) * t + s * 4 * t * (1 - t)); };

// ---------------------------------------------------------------- the painter's frame
export function frame(room) {
  const W0 = room.w * TILE, H0 = room.h * TILE;
  return { room, W: W0, H: H0, FLY: (room.h - 2) * TILE, back: new Img(W0, H0), tiles: new Img(W0, H0), front: new Img(W0, H0), lm: new LightMap(W0, H0), lights: [], smoke: [], planes: [] };
}
// Lamplight is warm: stone inside a pool takes the candle-warmed stone ramp step for step, plaster the cream one; wood,
// cloth and thatch are warm ramps already. A pool is two hard bands, and it stays on the surface its flame stands
// against: P.planes are the rects of surfaces that are nearer or farther than the wall round them (an alley's end wall,
// a chimney breast); a pool lights only the plane its centre is on, and never the open sky (the sky ramp is not shifted).
export const WARM = [{ from: S, to: LAMPSTONE }, { from: PL, to: F.cream }, { from: E.limeH, to: E.creamH }];
export const FIRE = [{ from: S, to: E.firestone }, { from: E.hall, to: E.firestone }, { from: PL, to: E.fireplaster }, { from: E.limeH, to: E.fireplaster }, { from: F.cream, to: E.fireplaster }, { from: E.creamH, to: E.fireplaster }];
export const planeAt = (P, x, y) => { for (let i = P.planes.length - 1; i >= 0; i--) { const r = P.planes[i]; if (x >= r[0] && x < r[2] && y >= r[1] && y < r[3]) return i; } return -1; };
// o.fire: a hearth or a forge (the fire key: orange, out to the ring's edge); o.cold: a light that is not a flame (the
// warp stone's), lifted and never warmed.
export function glow(P, cx, cy, bands, sy = 1, L = P.lm, o = {}) {
  if (MODE.town) { if (L === P.lm) { (P.glowQ ||= []).push([cx, cy, bands, sy, o]); MODE.glows++; } else poolOn(P, L, cx, cy, bands, sy, o); return; }
  const rm = bands[bands.length - 1][0], pc = planeAt(P, cx, cy);
  // two hard bands: a small brighter core, a fainter ring whose edge steps along the courses (8 px high, 6 px runs) so
  // it ends on the masonry's own joints, never on a compass line
  const core = bands.length > 1 ? bands[0][0] * 0.62 : 0, ring = rm * 0.8;
  for (let y = Math.floor(cy - rm * sy); y <= cy + rm * sy; y++) for (let x = Math.floor(cx - rm); x <= cx + rm; x++) {
    if (x < 0 || y < 0 || x >= L.w || y >= L.h || planeAt(P, x, y) !== pc) continue;
    const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) / sy), dq = Math.hypot(Math.floor(x / 6) * 6 + 3 - cx, (Math.floor(y / 8) * 8 + 4 - cy) / sy);
    if (d <= core) { L.add(x, y, 2); L.cool(x, y); } else if (dq <= ring) { L.add(x, y, 1); L.cool(x, y); }
  }
}
// In town a pool lights masonry by the stone (each judged at its middle, so the pool ends on the joints) and everything
// else by the pixel. A lamp: on stone a warm core a step up, a band round it warm and no brighter, never past the warm
// grey's fifth step (it is never as bright as the glass it shines from); on limewash a step and then warmth alone; on
// wood and cloth (warm ramps already) two steps and one. No cold ring; the joints stay dark. A fire is the fire key:
// on brick, plaster and wood its core two steps up, a band one, then the ember's tint; on stone only the heart takes
// the fire's ramp, then the warm grey, so stone stays stone; and it lights the room round it, not only its own plane.
// A cold light lifts its own ramp. Pools are laid once the room is painted (flushGlows), on the colours as painted
// (P.raw when a lit copy is being made: the lodge's candles), and a lamp's only on the plane it stands on.
const SI = new Map(S.map((c, i) => [c, i])), PLASTER = new Set([...PL, ...F.cream, ...E.limeH, ...E.creamH]);
const topAt = (P, x, y) => { const L = P.raw || P; for (const k of ['front', 'tiles', 'back']) { const c = L[k].get(x, y); if (c >>> 24) return [k, c]; } return [null, 0]; };
function poolOn(P, L, cx, cy, bands, sy, o = {}) {
  const pc = planeAt(P, cx, cy), rm = bands[bands.length - 1][0];
  const rc = o.fire ? rm * 0.42 : Math.max(9, Math.min(14, (bands.length > 1 ? bands[0][0] : rm * 0.5) * 0.95)), rw = o.fire ? rm * 0.85 : Math.min(rm * 0.8, rc + 10);
  L.keep ||= new Uint8Array(L.w * L.h);
  const m = 8;   // a stone whose middle is in the pool is lit to its own edges, past the ring
  for (let y = Math.floor(cy - rw * sy - m); y <= cy + rw * sy + m; y++) for (let x = Math.floor(cx - rw - m); x <= cx + rw + m; x++) {
    // (an open fire lights the room round it, the floor and the walls beside its breast, not only the plane it is on)
    // (and nothing under the walking surface takes a pool: the boards' or setts' top edge is lit apart, by lightRegion)
    if (x < 0 || y < 0 || x >= L.w || y >= L.h || y >= P.FLY || (!o.fire && planeAt(P, x, y) !== pc)) continue;
    const [k, c] = topAt(P, x, y); if (!k) continue;
    const i = y * L.w + x, img = P[k], si = SI.has(c) ? SI.get(c) : -1;
    if (si >= 0 && jointAt(img, x, y, c)) continue;
    // on masonry the light is judged at each stone's middle, so a whole face takes one step and the pool's edge runs
    // along the joints, never round a compass
    const sc = si >= 0 ? stoneAt(img, x, y, c) : null;
    const d = sc ? Math.hypot(sc[0] + 0.5 - cx, (sc[1] + 0.5 - cy) / sy) : Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) / sy); if (d > rw) continue;
    // stone by a fire stays stone: only the stones at its heart take the fire's ramp, a step up and never past the
    // fifth (under the flames' own; the one exception is a hearth arch's own ring, laid by hand with lightRegion in
    // paintLodge, which faces the fire all round); round them the warm grey a step up, then warmth alone out to the edge. Brick,
    // plaster and wood take the fire's ramps: a core two up, a band one, then the ember's tint alone.
    // (stone that is no stone's face, a moulding or a shadow line, takes nothing past the middle band: a pool's edge
    // judged by the pixel would draw a compass arc across it)
    if (o.fire && si >= 0) { if (!sc && d > rc * 1.6) continue; const heart = d <= rc, up = d <= rc * 1.6 ? Math.min(1, 5 - si) : 0; if (up > 0 || (heart && up < 0)) L.add(x, y, up); L.tint[i] = heart || L.tint[i] === 2 ? 2 : 1; L.keep[i] = 0; continue; }
    let up = d <= rc ? 2 : o.fire ? (d <= rc * 1.6 ? 1 : 0) : 1;
    if (o.cold) { if (si < 6) { L.add(x, y, up); if (!L.tint[i]) L.keep[i] = 1; } continue; }
    // stone under a lamp: its core a step up, the band round it warm and no brighter (the warm grey sits half a step
    // over the cold at the same step, so warmth alone reads as light), and never past the fifth step
    if (si >= 0) up = Math.min(up - 1, 5 - si);
    // on a flat coat of limewash a pool would sit as a pale disc: there the core goes a step up and warm, the band
    // round it only warm
    // (P.flat: the colours of any other flat coat in the room, a wall hung with damask)
    else if ((PLASTER.has(c) || (P.flat && P.flat.has(c))) && !o.fire) up = d <= rc ? 1 : 0;
    if (up > 0) L.add(x, y, up);
    if (o.fire) { L.tint[i] = 2; L.keep[i] = 0; } else if (L.tint[i] !== 2) { L.tint[i] = 1; L.keep[i] = 0; }
  }
}
export function flushGlows(P) { for (const s of P.shadeQ || []) { layShade(P, ...s); MODE.glows--; } P.shadeQ = []; for (const [cx, cy, bands, sy, o] of P.glowQ || []) { poolOn(P, P.lm, cx, cy, bands, sy, o); MODE.glows--; } P.glowQ = []; }
export function warmth(L) { for (let i = 0; i < L.up.length; i++) if (L.up[i] > 0 && !L.tint[i] && !(L.keep && L.keep[i])) L.tint[i] = 1; }
// the light map onto a layer, each pixel by its own key: 2 the fire's ramps, 1 the lamps', 0 its own (the moon's)
export function applyLM(L, img) { for (let i = 0; i < img.d.length; i++) { const c = img.d[i]; if (!(c >>> 24)) continue; const d = L.up[i] + L.dn[i], t = L.tint[i]; if (d || t) img.d[i] = SH(c, d, t === 2 ? FIRE : t ? WARM : null); } }
// the fire's pixels laid into the layers now and taken out of the map (for a room whose other lights are applied by
// candlePools, which knows one key)
export function bakeFire(P) { const L = P.lm; for (let i = 0; i < L.tint.length; i++) { if (L.tint[i] !== 2) continue; const d = L.up[i] + L.dn[i]; for (const img of [P.back, P.tiles, P.front]) { const c = img.d[i]; if (c >>> 24) img.d[i] = SH(c, d, FIRE); } L.up[i] = 0; L.dn[i] = 0; L.tint[i] = 0; } }
// The moon's key, out of doors: a px of cold light along every edge of the back layer that faces it against the open
// sky (a ridge, a gable's rake, a chimney's east side, a finial); the sky ramp itself is never shifted.
export function moonRim(P) {
  const b = P.back, L = P.lm, open = (x, y) => x >= 0 && y >= 0 && x < b.w && y < b.h && !(b.get(x, y) >>> 24) && !(P.tiles.get(x, y) >>> 24);
  L.keep ||= new Uint8Array(L.w * L.h);
  for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { if (!(b.get(x, y) >>> 24) || y >= P.FLY - 2 || P.tiles.get(x, y) >>> 24 || P.front.get(x, y) >>> 24) continue; if (open(x, y - 1) || open(x + 1, y)) { L.add(x, y, 1); L.keep[y * L.w + x] = 1; } }
}
// a cast shadow down a wall from a ledge that stands out from it (a jetty, a balcony, an awning): a hard top, two px two
// steps down, then a step down to its depth
// a region of light in one key (2 the fire's, 1 a lamp's): fn(x, y) -> the lift
export function lightRegion(P, x0, y0, x1, y1, fn, key = 1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = fn(x, y); if (!d) continue; P.lm.add(x, y, d); if (x >= 0 && y >= 0 && x < P.lm.w && y < P.lm.h) P.lm.tint[y * P.lm.w + x] = key; } }
// In town it is queued like a pool and laid once the room is painted, only where nothing stands on the tiles or front
// layers (a balcony's deck in front of the wall keeps its own light).
export function castShade(P, x0, x1, y, depth = 7) {
  if (MODE.town) { (P.shadeQ ||= []).push([x0, x1, y, depth]); MODE.glows++; return; }
  layShade(P, x0, x1, y, depth);
}
function layShade(P, x0, x1, y, depth) { for (let x = Math.round(x0); x < Math.round(x1); x++) for (let j = 0; j < depth; j++) { if (MODE.town && (P.tiles.get(x, y + j) >>> 24 || P.front.get(x, y + j) >>> 24)) continue; P.lm.add(x, y + j, j < 2 ? -2 : -1); } }
export function finish(P, o = {}) {
  if (MODE.town) { panels(P); if (!P.room.inside) { riseDamp(P, roomSeed(P.room.id)); moonRim(P);
    // the stone under each sill, where the water comes off it, pitted and thinning downward
    for (const [wx, wy, ww, wh] of P.wins || []) weather(P, wx + 2, wx + ww - 2, wy + wh, 12, wx & 63, (t) => 0.1 * (1 - t)); } }
  flushGlows(P); warmth(P.lm); for (const img of [P.back, P.tiles, P.front]) applyLM(P.lm, img);
  return { back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, smoke: P.smoke, pools: o.pools || [] };
}
export const roomSeed = (id) => { let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h; };

// ---------------------------------------------------------------- the street in section
// Setts on top (their crowns lit), a bedding course, then the made ground: rubble and old earth. Drains are placed by hand.
const SETT = [9, 7, 10, 8, 6, 9, 11, 7, 8, 10, 6, 8];
export function street(P, x0 = 0, x1 = P.W, o = {}) {
  if (MODE.town) return setts(P, x0, x1, o);
  const t = P.tiles, y0 = P.FLY, H = P.H;
  let a = x0, k = 0; const edge = new Int16Array(x1 - x0), wid = new Int16Array(x1 - x0), num = new Int16Array(x1 - x0);
  while (a < x1) { const w = SETT[(k + (o.seed || 0)) % SETT.length]; for (let i = 0; i < w && a + i < x1; i++) { edge[a + i - x0] = i; wid[a + i - x0] = w; num[a + i - x0] = k; } a += w; k++; }
  for (let x = x0; x < x1; x++) { const l = edge[x - x0], w = wid[x - x0], n = num[x - x0], worn = o.worn && o.worn(x), tone = 4 + (n % 4 === 1 ? 1 : 0) - (n % 7 === 3 ? 1 : 0) - (worn ? 0 : 0);
    for (let j = 0; j < 7; j++) { const joint = l === w - 1, corner = (l === 0 || l === w - 2) && j === 0; t.px(x, y0 + j, idx(S, joint ? (j < 1 ? tone - 1 : 1) : corner ? tone : j === 0 ? tone + (worn ? 2 : 1) : j === 1 ? tone : j < 5 ? tone - 1 : tone - 2)); }
    // the second course, bigger and darker; then earth
    for (let j = 7; j < 14; j++) { const xx = x + 5, l2 = xx % 14; t.px(x, y0 + j, idx(S, l2 === 13 || j === 13 ? 1 : j === 7 ? 3 : 2 - (h2(Math.floor(xx / 14), 3, 77) > 0.7 ? 0.6 : 0))); }
    for (let y = y0 + 14; y < H; y++) { const d = y - y0 - 14, v = vnoise(x / 9, y / 5, 31); t.px(x, y, idx(ER, d < 1 ? 1 : v > 0.7 ? 3 : v > 0.38 ? 2 : 1)); }
  }
  for (let x = x0 + 30; x < x1 - 20; x += 46 + Math.floor(h2(x, 0, 5) * 40)) { const ry = y0 + 17 + Math.floor(h2(x, 1, 5) * 8); for (let j = 0; j < 5; j++) for (let i = 0; i < 9 - (j > 2 ? (j - 2) * 2 : 0) - (j === 0 ? 2 : 0); i++) t.px(x + i + (j === 0 ? 1 : j > 2 ? j - 2 : 0), ry + j, idx(S, j === 0 ? 3 : i > 5 ? 2 : j > 3 ? 1 : 2)); }
}
// an iron drain grate let into the setts, a damp stain under it
export function drain(P, x) { const t = P.tiles, y0 = P.FLY; rect(t, x, y0, 18, 4, IR[0]); for (let k = 1; k < 18; k += 3) rect(t, x + k, y0, 1, 3, IR[3]); rect(t, x - 1, y0, 1, 5, S[5]); rect(t, x + 18, y0, 1, 5, S[5]); rect(t, x, y0 + 4, 18, 1, S[1]); for (let j = 5; j < 12; j++) rect(t, x + 3 + (j >> 2), y0 + j, 11 - (j >> 1), 1, S[1]); }

// ---------------------------------------------------------------- windows
// (x, y) is the top-left of the glass. o: lit 0 dark | 1 lit | 2 lit behind a drawn curtain; sil: a figure inside;
// shut: closed shutters; shutters: open ones (a ramp); box: flowers; stone: a stone surround; arch: a pointed head.
export function win(P, x, y, w, h, o = {}) {
  const img = o.img || P.back, lit = o.lit || 0, cx = x + w / 2;
  const inside = (k, j) => !o.arch || archD(x + k, y + j, cx, y + h, w, h, 0.8) <= 0;
  // the surround
  if (o.stone) { for (let j = -3; j < h + 3; j++) for (let k = -3; k < w + 3; k++) { if (o.arch && archD(x + k, y + j, cx, y + h + 3, w + 6, h + 6, 0.8) > 0) continue; img.px(x + k, y + j, S[j === -3 ? 5 : k >= w + 1 ? 4 : k < -1 ? 2 : 3]); } }
  else { rect(img, x - 2, y - 2, w + 4, h + 4, W[1]); rect(img, x - 2, y - 2, w + 4, 1, W[3]); rect(img, x + w + 1, y - 1, 1, h + 2, W[2]); rect(img, x - 2, y - 1, 1, h + 3, W[0]); }
  // the glass
  const CU = o.curtain || A.crimson;
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { if (!inside(k, j)) continue; let c;
    if (o.shut) { const sw = w / 2, lk = k % Math.ceil(sw); c = idx(o.shut, k === Math.floor(sw) || lk % 5 === 4 ? 0 : j === 5 || j === h - 6 ? 0.2 : j < 2 ? 1 : 2 - (k < 2 ? 1 : 0)); if (j === 5 || j === h - 6) c = IR[2]; }
    else if (lit) { const u = Math.abs(k + 0.5 - w / 2) / (w / 2), v = j / h, drape = lit === 2 ? 1 : u > 0.62 + v * 0.16 ? 1 : 0;
      // the room's light inside: brightest low in the middle, where its candle stands, falling to the frame
      const dd = Math.hypot((k + 0.5 - w / 2) / (w * 0.62), (j + 0.5 - h * 0.78) / (h * 0.8)), g = dd < 0.5 ? 4 : dd < 0.95 ? 3 : 2;
      c = drape ? (lit === 2 ? GL[Math.max(1, (dd < 0.7 ? 3 : 2) - (((k + (j >> 3)) % 6) < 2 ? 1 : 0))] : idx(CU, (k % 4 === 0 ? 2 : 3))) : GL[g];
      if (!drape && j < 3 && lit === 1) c = idx(CU, 3); }
    else { const d = k - j * 0.7; c = SKY[d > w * 0.25 && d < w * 0.25 + 5 ? 5 : d > w * 0.25 + 8 && d < w * 0.25 + 10 ? 4 : j < 3 ? 1 : 2]; }
    img.px(x + k, y + j, c); }
  if (o.sil && lit && !o.shut) { const sx = Math.round(x + w * (o.sil === 2 ? 0.62 : 0.4)), sy = y + h, D = lit === 2 ? GL[1] : W[0]; img.ellipse(sx, sy - 16, 4, 5, D); rect(img, sx - 7, sy - 11, 14, 11, D); rect(img, sx - 5, sy - 13, 10, 2, D); }
  // glazing bars: a mullion, a transom, leads
  // the leads one step under the glass they cross, so the grid sits in the light instead of on it
  const GLD = new Map([[GL[4], GL[3]], [GL[3], GL[2]], [GL[2], GL[1]], [GL[1], GL[0]]]);
  if (!o.shut) { const bar = lit ? W[0] : SKY[0];
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { if (!inside(k, j)) continue; const mull = (w >= 16 && k === (w >> 1)) || (w >= 34 && (k === Math.round(w / 4) || k === Math.round((3 * w) / 4))), tr = j === Math.round(h * 0.36);
      if (mull || tr) img.px(x + k, y + j, bar); else if (o.leads !== false && (j % 6 === 5 || (k + (w >= 16 ? 0 : 2)) % 6 === 5) && !(lit && o.sil && j > h - 16)) { const g = img.get(x + k, y + j); img.px(x + k, y + j, lit ? GLD.get(g) || g : SKY[1]); } } }
  // the reveal: the window is set back in the wall, so the head throws its shade down the top of the glass and the
  // east jamb its shade along the east side (the moon is upper right); the sill's top takes the light
  if (!o.shut && MODE.town) { const GLR = (g) => GLD.get(g) || g;
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const inG = (a, c) => a >= 0 && a < w && c >= 0 && c < h && inside(a, c); if (!inG(k, j) || (inG(k, j - 2) && inG(k + 2, j))) continue; const g = img.get(x + k, y + j); img.px(x + k, y + j, lit ? GLR(g) : SKY[0]); } }
  // the sill
  if (!o.nosill) { box(img, x - 4, y + h + (o.stone ? 3 : 2), w + 8, 3, o.stone ? S : W, o.stone ? 4 : 3, { flat: 1 }); }
  if (o.shutters) { const sw = Math.ceil(w / 2) + 1, R = o.shutters; for (const sx of [x - 3 - sw, x + w + 3]) { planks(img, sx, y - 2, sw, h + 4, R, 2, 4, true, sx); rect(img, sx, y - 2, sw, 1, idx(R, 3)); for (const yy of [y + 3, y + h - 5]) { rect(img, sx, yy, sw, 2, IR[1]); rect(img, sx, yy, sw, 1, IR[3]); } } }
  if (o.box) flowerBox(img, x - 3, y + h + 5, w + 6, o.box);
  if (o.cat) cat(img, x + w - 9, y + h + 2, o.cat);
  if (lit && !o.shut) { if (MODE.town) { if (o.nosill) spill(P, x, y + h, w, 0); else spill(P, x - 4, y + h + (o.stone ? 3 : 2), w + 8, 3); } else glow(P, cx, y + h / 2, [[Math.max(w, h) * 0.5 + 6, 1]], 1);
    if (o.spill) { P.lm.region(Math.round(cx - 26), P.FLY, Math.round(cx + 26), P.FLY + 3, (xx, yy) => (Math.abs(xx - cx) < 26 - (yy - P.FLY) * 5 ? 1 : 0)); for (let xx = Math.round(cx - 26); xx <= cx + 26; xx++) for (let yy = P.FLY; yy < P.FLY + 4; yy++) P.lm.cool(xx, yy); } }
  if (MODE.town) (P.wins ||= []).push([x - 2, y - 2, w + 4, h + 4 + (o.nosill ? 0 : 5)]);
}
// A lit window's light out of doors: the sill a step up and warm (its own width, no further: the caller passes it),
// then three rows under it warm, the first a step up on timber and limewash only, narrowing (no stamp down the wall).
// ys: the sill's top row, sh its height.
export function spill(P, x, ys, w, sh = 2) { for (let r = 0; r < sh + 3; r++) { const u = r - sh, hw = u < 0 ? w / 2 : w / 2 + 2 - u * 1.5, cx = x + w / 2; for (let xx = Math.floor(cx - hw); xx < cx + hw; xx++) { const c = P.back.get(xx, ys + r); if (u < 0 || (u === 0 && !SI.has(c))) P.lm.add(xx, ys + r, 1); P.lm.cool(xx, ys + r); } } }
export function flowerBox(img, x, y, w, kind = 1) {
  box(img, x, y, w, 6, W, 2, { flat: 1 }); rect(img, x + 2, y + 6, 2, 3, IR[1]); rect(img, x + w - 4, y + 6, 2, 3, IR[1]);
  const FLW = kind === 2 ? [E.gold[4], A.plum[3], E.gold[4]] : kind === 3 ? [A.linen[4], A.plum[4], A.linen[4]] : [A.crimson[3], A.crimson[4], E.gold[4]];
  for (let k = 0; k < w; k++) { const n = Math.floor(k / 4), hh = 3 + (n % 3 === 1 ? 2 : n % 3 === 2 ? 1 : 0); for (let j = 0; j < hh; j++) img.px(x + k, y - 1 - j, j >= hh - 2 && k % 4 < 2 ? FLW[n % 3] : GR[k % 4 === 3 ? 2 : 3]); }
  for (const k of [1, w - 3, (w >> 1) + 2]) for (let j = 0; j < 5; j++) img.px(x + k + (j > 2 ? 1 : 0), y + 1 + j, GR[j === 4 ? 4 : 3]);
}
export function cat(img, x, y0, kind = 1) {
  const g = ['.k.....k..', '.kk...kk..', '.kkkkkkk..', '.kokkkok..', '.kkkpkkk..', '..kkkkk...', '.kkkkkkk..', '.kkkkkkkk.', 'kkkkkkkkk.', 'kkkkkkkkkk', 'kkkkkkkk.k', '.kk..kk..k'];
  const R = kind === 2 ? F.ochre : F.black; img.blit(grid(g, { k: R[2], o: E.gold[5], p: R[1] }), x, y0 - g.length);
}

// ---------------------------------------------------------------- doors (house doors: shut; nobody walks through these)
// x is the left of the opening on the ground line. kind: 'plank' | 'arch' | 'double'. A stone or oak frame, a worn step,
// strap hinges, studs, a ring. o.grille: a barred peep at eye height. o.lantern: a lit lantern on a bracket over it.
export function door(P, x, o = {}) {
  const img = o.img || P.back, y0 = o.y0 ?? P.FLY, w = o.w ?? (o.kind === 'double' ? 54 : 36), h = o.h ?? 72, cx = x + w / 2, arch = o.kind === 'arch', R = o.ramp || W, b = o.tone ?? 2;
  const open = (xx, yy) => (arch ? archD(xx, yy, cx, y0, w, h, 0.62) <= 0 : xx >= x && xx < x + w && yy >= y0 - h && yy < y0);
  // the frame
  if (o.frame === 'wood') { post(img, x - 5, y0 - h - 6, 5, h + 6, 2); post(img, x + w, y0 - h - 6, 5, h + 6, 2); beam(img, x - 8, y0 - h - 7, w + 16, 7, 2); }
  else for (let yy = y0 - h - 9; yy < y0; yy++) for (let xx = x - 8; xx < x + w + 8; xx++) { const d = arch ? archD(xx, yy, cx, y0, w, h, 0.62) : Math.max(x - xx, xx - (x + w - 1), y0 - h - yy); if (d <= 0 || d > 7) continue; const q = Math.floor((y0 - yy) / 9); if (!arch && yy >= y0 - h && d > (q % 2 ? 5 : 7)) continue; img.px(xx, yy, S[d > 6 ? 5 : d < 1.5 ? 2 : (y0 - yy) % 9 === 0 && yy >= y0 - h ? 3 : 4]); }
  // the leaf
  for (let yy = y0 - h; yy < y0; yy++) for (let xx = x; xx < x + w; xx++) { if (!open(xx, yy)) continue; const k = xx - x, pk = k % 6, mid = o.kind === 'double' && (k === (w >> 1) || k === (w >> 1) - 1), top = !open(xx, yy - 2);
    img.px(xx, yy, idx(R, top ? b - 2 : mid ? b - 2 : pk === 5 ? b - 1 : pk === 0 && h2(Math.floor(k / 6), 0, x) > 0.4 ? b + 1 : yy > y0 - 4 ? b - 1 : b)); }
  // the reveal: the door is set back in its frame, so the head and the east jamb throw their shade across the leaf
  if (MODE.town) for (let yy = y0 - h; yy < y0; yy++) for (let xx = x; xx < x + w; xx++) { if (!open(xx, yy)) continue; if (!open(xx, yy - 3) || !open(xx + 3, yy)) P.lm.add(xx, yy, -1); }
  // hinges: straps with a spade end, on the left leaf edge (both edges of a double door)
  const strap = (sx, yy, dir, len) => { for (let i = 0; i < len; i++) { const xx = sx + dir * i; if (!open(xx, yy)) continue; img.px(xx, yy, IR[3]); img.px(xx, yy + 1, IR[1]); if (i === len - 1 || i === len - 2) { img.px(xx, yy - 1, IR[2]); img.px(xx, yy + 2, IR[1]); } if (i % 6 === 3) img.px(xx, yy, IR[4]); } };
  const sl = o.kind === 'double' ? (w >> 1) - 6 : w - 12;
  for (const yy of [y0 - h + (arch ? 22 : 12), y0 - 16]) { strap(x + 1, yy, 1, sl); if (o.kind === 'double') strap(x + w - 2, yy, -1, sl); }
  // studs along the rails: square nail heads
  for (const yy of [y0 - h + (arch ? 30 : 22), y0 - 28]) for (let k = 4; k < w - 3; k += 6) if (open(x + k, yy)) { rect(img, x + k, yy, 2, 2, IR[2]); img.px(x + k + 1, yy, IR[4]); }
  // the ring and its plate, at the hip (a double door has one on each leaf)
  for (const rx of o.kind === 'double' ? [x + (w >> 1) - 8, x + (w >> 1) + 4] : [x + w - 9]) { rect(img, rx, y0 - 38, 4, 7, IR[1]); rect(img, rx + 1, y0 - 37, 2, 2, IR[4]); rect(img, rx, y0 - 34, 4, 1, IR[3]); rect(img, rx, y0 - 31, 1, 3, IR[3]); rect(img, rx + 3, y0 - 31, 1, 3, IR[3]); rect(img, rx, y0 - 28, 4, 1, IR[4]); }
  if (o.grille) { const gx = Math.round(cx - 5), gy = y0 - 58; rect(img, gx - 1, gy - 1, 12, 10, IR[1]); rect(img, gx, gy, 10, 8, o.grille === 2 ? GL[3] : SKY[0]); for (let k = 2; k < 10; k += 3) rect(img, gx + k, gy, 1, 8, IR[3]); }
  // the step
  box(img, x - 9, y0 - 4, w + 18, 4, S, 4, { flat: 1 }); rect(img, x + 4, y0 - 4, w - 8, 1, S[6]);
  if (o.lantern) wallLantern(P, x + w + 12, y0 - h - 6, img);
  return { cx, top: y0 - h };
}
// a small lantern on a wall bracket; its flame is the game's
export function wallLantern(P, x, y, img = P.back, o = {}) {
  rect(img, x - 7, y - 16, 8, 2, IR[2]); line(img, x - 7, y - 9, x - 2, y - 14, IR[1]); rect(img, x - 8, y - 18, 2, 12, IR[2]);
  rect(img, x - 1, y - 14, 2, 3, IR[3]); rect(img, x - 5, y - 12, 10, 2, IR[3]); rect(img, x - 4, y - 10, 8, 11, IR[1]); rect(img, x - 3, y - 9, 6, 9, GL[3]); rect(img, x - 2, y - 9, 4, 4, GL[4]); rect(img, x, y - 10, 1, 11, IR[1]); rect(img, x - 5, y + 1, 10, 2, IR[2]); rect(img, x - 1, y + 3, 2, 2, IR[3]);
  if (!o.dead) { P.lights.push({ x, y: y - 14 }); glow(P, x + 0.5, y - 4, [[13, 2], [30, 1]], 1); }
}

// ---------------------------------------------------------------- roofs
// a roof seen from the street, its ridge along it: slates in courses, the upper courses catching the moon, a ridge of
// lapped tiles, a board and an iron gutter at the eaves. (x, y) is the left end of the eaves line; the roof rises h.
export function roofEave(img, x, y, w, h, R = SL, o = {}) {
  const ch = 6, sw = 10, seed = o.seed ?? x;
  if (MODE.town) slates(img, x, y, w, h, R, { seed, hip: o.hip, moss: o.moss, clay: R === CL });
  else for (let j = 0; j < h; j++) { const yy = y - h + j, c = Math.floor(j / ch), lj = j % ch, off = (c & 1) * (sw >> 1), inset = o.hip ? Math.round((1 - j / h) * o.hip) : 0;
    for (let k = inset; k < w - inset; k++) { const n = Math.floor((k + off) / sw), lk = (k + off) % sw, hv = h2(n, c, seed); let t = j < h * 0.34 ? 3 : 2;
      if (hv > 0.93) t -= 1; else if (hv < 0.05) t += 1;                    // a slate replaced, a slate gone dark
      if (lj === ch - 1) t = 1; else if (lk === sw - 1 && lj > 0) t -= 1; else if (lj === 0 && t < 4) t += 0;
      if (o.moss && hv > 0.86 && hv <= 0.93 && j > h * 0.5) { img.px(x + k, yy, GR[lj === ch - 1 ? 1 : 2]); continue; }
      img.px(x + k, yy, idx(R, t)); } }
  // the ridge
  const ri = o.hip || 0; for (let k = ri - 2; k < w - ri + 2; k++) { img.px(x + k, y - h - 3, idx(R, 4)); img.px(x + k, y - h - 2, idx(R, (k % 12) === 11 ? 1 : 3)); img.px(x + k, y - h - 1, idx(R, (k % 12) === 11 ? 1 : 2)); img.px(x + k, y - h, idx(R, 1)); }
  // eaves: the board, the gutter
  if (!o.nogutter) { rect(img, x, y, w, 2, W[0]); rect(img, x - 2, y + 2, w + 4, 1, IR[4]); rect(img, x - 2, y + 3, w + 4, 2, IR[2]); rect(img, x - 1, y + 5, w + 2, 1, IR[0]); for (let k = 12; k < w; k += 34) rect(img, x + k, y + 2, 2, 4, IR[1]); }
}
// the gable end of a house turned end-on to the street: framed like the storeys under it, barge boards down the rakes,
// the slates' edge outside them, a finial. (cx, yb) is the middle of its foot; w its width there; h its height.
export function gable(P, cx, yb, w, h, o = {}) {
  const img = o.img || P.back, PR = o.hue || PL, RR = o.roofR || SL, hw = w / 2;
  // in town the gable's daub is the limewash, laid over its whole box and cut to the triangle
  let lw = null; if (MODE.town) { lw = new Img(Math.ceil(w) + 2, h); limewash(lw, 0, 0, lw.w, h, PR, cx + yb, 1); }
  for (let j = 0; j < h; j++) { const yy = yb - h + j, half = Math.round(hw * ((j + 1) / h)); for (let k = -half; k < half; k++) { const e = half - Math.abs(k + 0.5); let c;
    if (e < 3) c = idx(RR, k > 0 ? 3 : 2);                                          // the slates' edge
    else if (e < 7) c = W[k > 0 ? (e < 4 ? 3 : 2) : (e < 4 ? 2 : 1)];                 // the barge board
    else if (e < 8) c = W[0];
    else if (lw) { c = e < 10 ? idx(PR, 0) : lw.get(Math.round(hw) + k + 1, j); if (e >= 10) { img.px(cx + k, yy, c); markLime(img, cx + k, yy, PR, 1); continue; } }
    else { const X = cx + k, a = vnoise(X / 17, yy / 12, cx); c = idx(PR, e < 10 ? 0 : a > 0.84 ? 2 : 1); }
    img.px(cx + k, yy, c); } }
  // the frame inside: a collar, a king post, queen struts, raking struts
  const cy = yb - Math.round(h * 0.52), chw = Math.round(hw * 0.48) - 7; beam(img, cx - chw, cy, chw * 2, 4); post(img, cx - 2, yb - h + 12, 4, cy - (yb - h + 12));
  const qx = Math.round(hw * 0.5); for (const s of [-1, 1]) { const px = cx + s * qx - 2, ph = Math.round(h * 0.5) - 9; post(img, px, yb - ph, 4, ph); brace(img, cx + s * (qx - 4), yb - 6, cx + s * 8, cy + 6, 3); }
  for (const s of [-1, 1]) { const ex = cx + s * (hw - 12); brace(img, ex, yb - 4, cx + s * (qx + 4), yb - Math.round(h * 0.34), 3); }
  // the finial and the attic light
  rect(img, cx - 1, yb - h - 9, 2, 10, W[2]); rect(img, cx - 2, yb - h - 6, 4, 2, W[3]); rect(img, cx - 1, yb - h - 11, 2, 2, IR[4]);
  if (o.attic !== undefined) win(P, cx - 8, yb - Math.round(h * 0.5) + 10, 16, 22, { lit: o.attic, img, leads: false });
  else { rect(img, cx - 4, cy + 8, 8, 10, W[0]); rect(img, cx - 3, cy + 9, 6, 2, W[2]); rect(img, cx - 3, cy + 13, 6, 2, W[2]); }   // a louvred vent
}
// a dormer in a roof slope: a little gabled window
export function dormer(P, x, yb, o = {}) {
  const img = o.img || P.back, w = 28, h = 26; rect(img, x, yb - h, w, h, W[1]); plaster(img, x + 3, yb - h + 2, w - 6, h - 2, o.hue || PL, x, 1);
  for (let j = 0; j < 14; j++) { const half = Math.round(((j + 1) / 14) * (w / 2 + 4)); for (let k = -half; k < half; k++) { const e = half - Math.abs(k + 0.5); img.px(x + w / 2 + k, yb - h - 14 + j, e < 3 ? idx(SL, k > 0 ? 4 : 2) : e < 4 ? W[0] : idx(o.hue || PL, 1)); } }
  win(P, x + 7, yb - h + 3, 14, 18, { lit: o.lit || 0, img, leads: false, nosill: 1 }); rect(img, x - 1, yb - 2, w + 2, 2, SL[1]);
}
// a chimney stack with its pots; smoke rises from it in the game when smoke is set
export function chimney(P, x, yb, h, o = {}) {
  const img = o.img || P.back, w = o.w ?? 16, R = o.ramp || S, b = o.base ?? 2;
  coursed(img, x, yb - h, w, h, R, { bh: 6, bw: 9, base: b, seed: x, gy: yb, shade: (xx) => (xx - x < 3 ? -1 : xx - x >= w - 3 ? 1 : 0) });
  box(img, x - 2, yb - h - 4, w + 4, 4, R, b + 2, { flat: 1 }); rect(img, x - 1, yb - h, w + 2, 1, idx(R, b - 1));
  const pots = o.pots ?? (w >= 16 ? 2 : 1); for (let i = 0; i < pots; i++) { const px = Math.round(x + ((i + 0.5) * w) / pots) - 3; for (let j = 0; j < 9; j++) for (let k = 0; k < 6; k++) img.px(px + k, yb - h - 13 + j, idx(CL, j === 0 ? 4 : j === 2 ? 1 : k === 0 ? 1 : k >= 4 ? 3 : 2)); rect(img, px + 1, yb - h - 13, 4, 1, F.black[1]); }
  if (o.smoke) P.smoke.push([Math.round(x + w / (pots > 1 ? 4 : 2)), yb - h - 15]);
}

// ---------------------------------------------------------------- a house front
// Ground storey 96 px (stone, or framed on a stone plinth), jettied storeys of 80 px framed in oak, then a roof: eaves
// to the street ('eave', with dormers) or a gable end ('gable'). The front is set out in bays, a character a bay:
//   g (ground):  d door  a arched door  D double door  w dark window  l lit window  s shuttered  S shop window (lit)
//                p a dark passage through to a yard  . bare wall  c a cellar light at the foot of the wall
//   up (each storey, a string): L lit  D dark  C lit, curtain drawn  P lit, somebody at it  S shuttered  B dark, flower box
//                l lit, flower box  . a braced panel  x a cross-braced panel
// o: { g, up: [..], roof, rh, hue, roofR, chim: [[xoff, h, smoke]], dorm: [[xoff, lit]], attic, shut (ramp), pipe (xoff), cat, ground: 'frame' }
export function house(P, x, w, o = {}) {
  const img = P.back, y0 = P.FLY, gh = o.gh ?? 96, sh = o.sh ?? 80, ups = o.up || ['LD'], PR = o.hue || PL, jet = o.jet ?? 4, g = o.g || 'wdw', SHUT = o.shut || W, seed = o.seed ?? x;
  // ---- ground storey
  if (o.ground === 'frame') {
    coursed(img, x, y0 - 22, w, 22, S, { bh: 8, bw: 16, base: 3, seed, gy: y0, arris: 1 }); rect(img, x, y0 - 23, w, 1, S[5]);
    plaster(img, x, y0 - gh, w, gh - 23, PR, seed, MODE.town ? 0.5 : 1); const nb = g.length;   // in town a half step under the storeys over it: it lies under their jetty
    for (let i = 0; i <= nb; i++) post(img, Math.round(x + (i * (w - 5)) / nb), y0 - gh, 5, gh - 23); beam(img, x, y0 - 28, w, 5); beam(img, x, y0 - gh + 40, w, 4);
  } else {
    coursed(img, x, y0 - gh, w, gh, S, { bh: 8, bw: 17, base: 2, seed, gy: y0, arris: 1, shade: (xx, yy) => (yy < y0 - gh + 5 ? -1 : 0) });
    // quoins up both corners, a plinth course along the foot
    for (let j = 0; j < Math.floor((gh - 12) / 8); j++) { const qw = j % 2 ? 7 : 12, yy = y0 - 12 - (j + 1) * 8; for (const qx of [x, x + w - qw]) for (let a = 0; a < 8; a++) for (let k = 0; k < qw; k++) img.px(qx + k, yy + a, S[a === 7 ? 1 : a === 0 ? 4 : (qx === x ? k === qw - 1 : k === 0) ? 1 : 3]); }
    for (let k = -2; k < w + 2; k++) for (let j = 0; j < 12; j++) img.px(x + k, y0 - 12 + j, S[j === 0 ? 5 : j === 11 ? 1 : (k + 2) % 24 === 23 ? 2 : j < 2 ? 4 : 3]);
  }
  const nb = g.length, bw = w / nb, doors = []; let catDone = 0;
  for (let i = 0; i < nb; i++) { const ch = g[i], cx = Math.round(x + (i + 0.5) * bw);
    if (ch === 'd') doors.push(door(P, cx - 18, { grille: (i + seed) % 2 ? 1 : 0, lantern: o.lantern && !doors.length, frame: o.ground === 'frame' ? 'wood' : 'stone' }));
    else if (ch === 'a') doors.push(door(P, cx - 19, { kind: 'arch', w: 38, h: 78, lantern: o.lantern && !doors.length }));
    else if (ch === 'D') doors.push(door(P, cx - 27, { kind: 'double', h: 76 }));
    else if (ch === 'w' || ch === 'l' || ch === 's') win(P, cx - 13, y0 - 76, 26, 38, { lit: ch === 'l' ? 1 : 0, shut: ch === 's' ? SHUT : null, stone: o.ground !== 'frame', spill: ch === 'l', shutters: ch !== 's' && (i + seed) % 3 === 0 ? SHUT : null, cat: o.cat && ch === 'l' && !(catDone++) ? o.cat : 0, sil: ch === 'l' && (i + seed) % 4 === 1 ? 1 : 0 });
    else if (ch === 'S') shopWindow(P, cx - Math.min(26, Math.floor(bw / 2) - 6), y0, Math.min(52, Math.floor(bw) - 12), o.shop || 0);
    else if (ch === 'p') { const pw = 40, ph = 82; for (let yy = y0 - ph - 8; yy < y0; yy++) for (let xx = cx - pw / 2 - 8; xx < cx + pw / 2 + 8; xx++) { const d = archD(xx, yy, cx, y0, pw, ph, 0.56); if (d > 7) continue; img.px(xx, yy, d > 0 ? S[d > 6 ? 5 : d < 1.5 ? 1 : Math.floor(Math.atan2(y0 - 34 - yy, xx - cx) * 5 + 40) % 2 ? 4 : 3] : SKY[(xx - cx + pw / 2) < 5 ? 2 : yy > y0 - 16 && Math.abs(xx - cx) < 10 ? 3 : yy > y0 - 44 && Math.abs(xx - cx - 4) < 5 && yy < y0 - 16 ? 2 : 1]); } rect(img, cx - 4, y0 - 40, 3, 5, GL[2]); }
    else if (ch === 'c') { for (let j = 0; j < 12; j++) for (let k = -11; k < 11; k++) { const d = Math.hypot(k + 0.5, (13 - j) * 1.1); if (d > 13) continue; img.px(cx + k, y0 - 26 + j, d > 11 ? S[4] : (k + 11) % 4 === 0 ? IR[3] : SKY[0]); } }
  }
  // ---- the storeys over it, each jettied out a little further
  let top = y0 - gh;
  ups.forEach((spec, f) => {
    const jx = x - jet * (f + 1), jw = w + 2 * jet * (f + 1), yy = top - sh, n = spec.length, pw = jw / n;
    for (let k = 4; k < jw - 4; k += 11) { rect(img, jx + k, top, 4, 4, W[0]); rect(img, jx + k + 3, top, 1, 3, W[2]); }   // the joist ends under the jetty
    if (MODE.town) castShade(P, jx + jet, jx + jw - jet, top + 4, 7); else rect(img, jx + jet, top + 4, jw - 2 * jet, 2, idx(o.ground === 'frame' ? PR : S, 0));   // and its shade on the wall below
    plaster(img, jx, yy, jw, sh, PR, seed + f * 7, 1);
    beam(img, jx, top - 6, jw, 6); beam(img, jx, yy, jw, 5); beam(img, jx, yy + 45, jw, 4);
    for (let i = 0; i <= n; i++) post(img, Math.round(jx + (i * (jw - 5)) / n), yy + 5, 5, sh - 11);
    for (let i = 0; i < n; i++) { const ch = spec[i], a = Math.round(jx + (i * (jw - 5)) / n) + 5, b = Math.round(jx + ((i + 1) * (jw - 5)) / n), cx = (a + b) >> 1, pwid = b - a;
      // under the sill rail: a stud or two
      if (pwid > 30) for (const sx of pwid > 56 ? [a + Math.round(pwid / 3) - 1, a + Math.round((2 * pwid) / 3) - 1] : [cx - 1]) post(img, sx, yy + 49, 3, sh - 55);
      if (ch === '.' || ch === 'x') { if (ch === 'x' && pwid > 24) { brace(img, a, yy + 6, b - 4, yy + 42, 4); brace(img, b - 4, yy + 6, a, yy + 42, 4); } else if (pwid > 20) { const dir = (i + f) % 2; brace(img, dir ? a : b - 4, yy + 44, dir ? a + Math.min(pwid - 6, 26) : b - 4 - Math.min(pwid - 6, 26), yy + 6, 4); } continue; }
      const ww = Math.min(24, pwid - 8), lit = ch === 'L' || ch === 'P' || ch === 'l' ? 1 : ch === 'C' ? 2 : 0;
      win(P, cx - (ww >> 1), yy + 11, ww, 32, { lit, shut: ch === 'S' ? SHUT : null, sil: ch === 'P' ? 1 + ((i + f) % 2) : ch === 'C' && (i + seed) % 3 === 0 ? 1 : 0, box: ch === 'B' || ch === 'l' ? 1 + ((i + seed + f) % 3) : 0, shutters: (ch === 'D' || ch === 'L') && pwid > 54 ? SHUT : null, curtain: (i + f) % 2 ? A.crimson : F.indigo });
      // short braces in the corners over the window's shoulders when the panel is wide
      if (pwid > 60) { brace(img, a, yy + 20, a + 12, yy + 6, 3); brace(img, b - 3, yy + 20, b - 15, yy + 6, 3); }
    }
    top = yy;
  });
  // ---- the roof
  const nf = ups.length, jx = x - jet * nf, jw = w + 2 * jet * nf, rx = jx - 7, rw = jw + 14; let rtop;
  if (o.roof === 'gable') { const gh2 = o.rh ?? Math.round(rw * 0.52); gable(P, rx + rw / 2, top, rw, gh2, { hue: PR, roofR: o.roofR, attic: o.attic }); rtop = top - gh2;
    for (const [cxo, chh, smoke] of o.chim || []) { const cxx = x + cxo, sl = top - Math.round(gh2 * (1 - Math.abs(cxx + 8 - (rx + rw / 2)) / (rw / 2))); chimney(P, cxx, sl + 10, chh + 10, { smoke, img: P.back0 || img }); } }
  else { const rh = o.rh ?? 56; for (const [cxo, chh, smoke] of o.chim || []) chimney(P, x + cxo, top - rh + 6, chh + 6, { smoke, ramp: o.chimR, base: o.chimR ? 1 : 2 });
    roofEave(img, rx, top, rw, rh, o.roofR || SL, { seed, moss: o.moss }); rtop = top - rh;
    for (const [dxo, lit] of o.dorm || []) dormer(P, x + dxo, top - 8, { lit, hue: PR }); }
  if (o.pipe !== undefined) { const px = x + o.pipe; rect(img, px, top + 5, 3, y0 - top - 7, IR[1]); rect(img, px + 2, top + 5, 1, y0 - top - 7, IR[3]); for (let yy = top + 30; yy < y0 - 10; yy += 44) rect(img, px - 1, yy, 5, 2, IR[2]); rect(img, px, y0 - 4, 7, 3, IR[2]); }
  return { top, rtop, jx, jw, doors };
}
// a shop's window: small leaded panes over a stall board let down on chains, the wares on it in the light
export function shopWindow(P, x, y0, w, kind = 0) {
  const img = P.back, y = y0 - 80, h = 42; rect(img, x - 3, y - 3, w + 6, h + 6, W[1]); rect(img, x - 3, y - 3, w + 6, 1, W[3]);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const dd = Math.hypot((k + 0.5 - w / 2) / (w * 0.6), (j + 0.5 - h * 0.6) / (h * 0.75)); img.px(x + k, y + j, k % 9 === 8 || j % 10 === 9 ? W[0] : MODE.town ? GL[dd < 0.55 ? 4 : dd < 1 ? 3 : 2] : j < h * 0.5 ? GL[4] : GL[3]); }
  // what is in it: a row of things in silhouette against the light
  for (let i = 0; i < Math.floor(w / 12); i++) { const cx = x + 6 + i * 12, t = (i + kind) % 4, D = W[0]; if (t === 0) { rect(img, cx - 3, y + h - 12, 6, 12, D); rect(img, cx - 1, y + h - 16, 2, 4, D); } else if (t === 1) img.ellipse(cx, y + h - 6, 4, 6, D); else if (t === 2) { rect(img, cx - 4, y + h - 5, 8, 5, D); rect(img, cx - 2, y + h - 9, 4, 4, D); } else { rect(img, cx - 1, y + h - 18, 2, 18, D); rect(img, cx - 3, y + h - 14, 6, 2, D); } }
  box(img, x - 6, y + h + 3, w + 12, 4, W, 3, { flat: 1 }); for (const k of [0, w - 3]) { rect(img, x + k, y + h + 7, 3, 9, W[1]); line(img, x + k + 1, y + h + 7, x + k + (k ? 5 : -5), y + h - 4, IR[2]); }
  if (MODE.town) { spill(P, x - 6, y + h + 3, w + 12, 4); for (let xx = x - 10; xx <= x + w + 10; xx++) for (let yy = y0; yy < y0 + 4; yy++) if (Math.abs(xx - x - w / 2) < w / 2 + 10 - (yy - y0) * 6) { P.lm.add(xx, yy, 1); P.lm.cool(xx, yy); } (P.wins ||= []).push([x - 3, y - 3, w + 6, h + 10]); }
  else { glow(P, x + w / 2, y + h / 2, [[w * 0.5 + 8, 1]], 0.9); P.lm.region(x - 10, y0, x + w + 10, y0 + 3, (xx, yy) => (Math.abs(xx - x - w / 2) < w / 2 + 10 - (yy - y0) * 6 ? 1 : 0)); }
}

// ---------------------------------------------------------------- the second row: houses a street behind, seen over the
// roofs and down the alleys. Night-blue planes (the sky's own ramp), a moon rim on their east edges, a few far windows.
export function backRow(P, x0, x1, o = {}) {
  const img = P.back, y0 = P.FLY, seed = o.seed || 1, lo = o.lo ?? 150, hi = o.hi ?? 250; let x = x0, i = 0;
  while (x < x1) { const w = 60 + Math.floor(h2(i, 0, seed) * 70), hh = lo + Math.floor(h2(i, 1, seed) * (hi - lo)), gab = h2(i, 2, seed) > 0.45, rh = gab ? Math.round(w * 0.5) : 30, top = y0 - hh;
    // one step off the sky: a wall, a roof a step lighter, a clean moonlit roofline two px deep, the eaves' shade under it
    for (let k = 0; k < w && x + k < x1; k++) { const roofY = gab ? top - Math.round(rh * (1 - Math.abs(k + 0.5 - w / 2) / (w / 2))) : top - rh;
      for (let y = roofY; y < y0; y++) { const inRoof = y < top, rim = k >= w - 2; img.px(x + k, y, SKY[inRoof ? (y < roofY + 2 ? 7 : gab ? (k > w / 2 ? 5 : 4) : (y - roofY) % 6 === 5 ? 4 : 5) : y < top + 2 ? 2 : rim ? 6 : k < 3 ? 3 : 4]); } }
    // in town the street behind is built like this one: a jetty line at each storey, the studs of a framed upper floor
    if (MODE.town) for (let f = 1; f * 70 < hh - 20; f++) { const jy = y0 - f * 70, framed = h2(i, 10, seed) > 0.45; for (let k = 1; k < w - 2 && x + k < x1; k++) { img.px(x + k, jy, SKY[5]); img.px(x + k, jy + 1, SKY[2]); if (framed && k % 13 === 6) for (let j = 2; j < 68 && jy - j > top + 2; j++) img.px(x + k, jy - j, SKY[3]); } }
    if (h2(i, 3, seed) > 0.35) { const cx = x + 8 + Math.floor(h2(i, 4, seed) * (w - 24)), ct = top - rh - 14 + (gab ? 12 : 0); if (cx + 9 < x1) { rect(img, cx, ct, 9, 40, SKY[4]); rect(img, cx + 7, ct, 2, 40, SKY[6]); rect(img, cx - 1, ct - 2, 11, 2, SKY[7]); rect(img, cx + 2, ct - 6, 4, 4, SKY[5]); } }
    // its windows: dark panes in the wall, and at most one lit in a house, a deep amber a long way off (never the
    // foreground's yellow), of three kinds: a tall casement, a square one with a cross, a narrow slip
    const nf = Math.floor(hh / 70), nb = Math.floor(w / 26), litAt = o.dark || h2(i, 8, seed) < 0.4 ? -1 : Math.floor(h2(i, 9, seed) * nf * nb);
    for (let f = 0; f < nf; f++) for (let b = 0; b < nb; b++) { const wx = x + 10 + b * 26, wy = top + 16 + f * 70, hv = h2(i * 7 + b, f, seed + 3), lit = f * nb + b === litAt; if (wx + 10 >= x1 || (hv < 0.3 && !lit)) continue;
      const kind = Math.floor(h2(i * 5 + b, f + 3, seed + 4) * 3), ww = [9, 10, 5][kind], wh = [14, 10, 16][kind];
      rect(img, wx, wy, ww, wh, lit ? E.gold[2] : SKY[2]); rect(img, wx - 1, wy + wh, ww + 2, 1, SKY[6]);
      if (lit) { rect(img, wx, wy + (wh >> 1), ww, wh - (wh >> 1), E.gold[1]); if (kind < 2) rect(img, wx + (ww >> 1), wy, 1, wh, SKY[1]); if (kind === 1) rect(img, wx, wy + 4, ww, 1, SKY[1]); }
      else if (kind < 2) rect(img, wx + (ww >> 1), wy, 1, wh, SKY[3]); }
    x += w - 4; i++; }
}
// a yard wall across an alley's end, a gate in it; what stands between two houses
export function alley(P, x0, x1, o = {}) {
  const img = P.back, y0 = P.FLY, h = o.h ?? 84, cx = (x0 + x1) >> 1; P.planes.push([x0, y0 - h - 3, x1, y0]);
  coursed(img, x0, y0 - h, x1 - x0, h, S, { bh: 8, bw: 15, base: 1, seed: x0, gy: y0 });
  for (let k = x0; k < x1; k++) { img.px(k, y0 - h - 3, S[3]); img.px(k, y0 - h - 2, S[2]); img.px(k, y0 - h - 1, S[2]); img.px(k, y0 - h, S[0]); }
  if (x1 - x0 >= 36 && o.gate !== false) { const gw = 26, gh = 62; for (let yy = y0 - gh - 5; yy < y0; yy++) for (let xx = cx - gw / 2 - 5; xx < cx + gw / 2 + 5; xx++) { const d = archD(xx, yy, cx, y0, gw, gh, 0.6); if (d > 4) continue; img.px(xx, yy, d > 0 ? S[d > 3 ? 3 : 2] : (xx - cx + gw / 2) % 6 === 5 ? W[0] : W[yy % 20 === 3 ? 0 : 1]); } rect(img, cx + 6, y0 - 30, 3, 3, IR[3]); }
}

// ---------------------------------------------------------------- signs
// icons a foot across, drawn by hand
export const ICON = {
  bell: { rows: ['....kk....', '...gGGg...', '..gGGGYg..', '..gGGGYg..', '..gGGGYg..', '.gGGGGYYg.', '.gGGGGGYg.', 'gGGGGGGGYg', 'gggggggggg', '....gg....', '...gGGg...'], pal: { g: E.gold[2], G: E.gold[4], Y: E.gold[5], k: IR[4] } },
  sword: { rows: ['..........sS', '.........sSs', '........sSs.', '.......sSs..', '......sSs...', '.g...sSs....', '..g.sSs.....', '...gSs......', '...gg.......', '..WWgg......', '.WW...g.....', 'WW..........'], pal: { s: A.silver[2], S: A.silver[4], g: E.gold[4], W: W[4] } },
  shield: { rows: ['bbbbbbbbbbb', 'bBBBBgBBBBb', 'bBBBBgBBBBb', 'bBBBBgBBBBb', 'bgggggggggb', 'bBBBBgBBBBb', 'bBBBBgBBBBb', '.bBBBgBBBb.', '.bBBBgBBBb.', '..bBBgBBb..', '...bBgBb...', '....bbb....'], pal: { b: E.gold[3], B: F.indigo[4], g: E.gold[5] } },
  potion: { rows: ['...ww....', '..cccc...', '...cc....', '...cc....', '..cccc...', '.cggggc..', 'cgGGggggc', 'cgGgggggc', 'cgggggggc', 'cgggggggc', '.cgggggc.', '..ccccc..'], pal: { w: W[5], c: E.glass[5], g: A.jade[3], G: A.jade[4] } },
  gem: { rows: ['..ccccccc..', '.cCCcCcCCc.', 'cCCCcCcCCCc', 'ccccccccccc', '.cCCcCcCCc.', '..cCcCcCc..', '...cCCCc...', '....cCc....', '.....c.....'], pal: { c: E.glass[3], C: E.glass[5] } },
  star: { rows: ['.....v.....', '.....v.....', '....vVv....', '....vVv....', 'vvvvVVVvvvv', '.vVVVVVVVv.', '..vVVVVVv..', '..vVVvVVv..', '.vVVv.vVVv.', '.vVv...vVv.', 'vv.......vv'], pal: { v: E.glassV[3], V: E.glassV[5] } },
  ring: { rows: ['...cCc...', '...ccc...', '..ggggg..', '.gg...gg.', 'gg.....gg', 'g.......g', 'g.......g', 'gg.....gg', '.gg...gg.', '..ggggg..'], pal: { g: E.gold[4], c: E.glass[4], C: E.glass[5] } },
  dice: { rows: ['wwwwww......', 'wkwwkw......', 'wwwwww.WWWWW', 'wwkkww.WWWkW', 'wwwwww.WWWWW', 'wkwwkw.WWkWW', 'wwwwww.WWWWW', '.......WkWWW', '.......WWWWW'], pal: { w: A.linen[4], W: A.linen[3], k: F.black[1] } },
  anvil: { rows: ['KKKKKKKKKK...', '.kkkkkkkkKKK.', '..kkkkkkkkkkK', '...kkkkkk....', '....kkkk.....', '....kkkk.....', '...kKkkkk....', '..kKkkkkkk...', '..kkkkkkkk...'], pal: { k: IR[3], K: IR[5] } },
  shoe: { rows: ['..kKKKKk..', '.kKk..kKk.', 'kKk....kKk', 'kK......Kk', 'kK......Kk', 'kK......Kk', 'kKk....kKk', '.kK....Kk.', '.kK....Kk.'], pal: { k: IR[3], K: IR[5] } },
};
// sign-painter's capitals, three pixels by five, for a name board
const CAPS = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', G: '011100101101011', H: '101101111101101', I: '111010010010111', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', R: '110101110101101', S: '011100010001110', U: '101101101101111', Y: '101101010010010' };
export const capsW = (s) => s.length * 4 - 1;
export function caps(img, x, y, s, col, shade) {
  [...s].forEach((ch, i) => { const g = CAPS[ch]; if (!g) return; for (let j = 0; j < 5; j++) for (let k = 0; k < 3; k++) if (g[j * 3 + k] === '1') { if (shade) img.px(x + i * 4 + k, y + j + 1, shade); } });
  [...s].forEach((ch, i) => { const g = CAPS[ch]; if (!g) return; for (let j = 0; j < 5; j++) for (let k = 0; k < 3; k++) if (g[j * 3 + k] === '1') img.px(x + i * 4 + k, y + j, col); });
}
// a sign hung from a wrought bracket: x is the wall end of the bracket, y its bar. The board's foot is y + 40: keep that
// 84 px or more over the street. dir 1 = the bracket reaches right.
export function hangSign(P, x, y, kind, o = {}) {
  const img = o.img || P.back, dir = o.dir ?? 1, L = 38, bx = dir > 0 ? x : x - L;
  rect(img, bx, y, L, 2, IR[2]); rect(img, bx, y, L, 1, IR[4]);
  // the scroll under the bar, the stay over it
  const sx = dir > 0 ? x : x - 1; for (let i = 0; i < 14; i++) { img.px(sx + dir * i, y + 2 + Math.round(13 - Math.sqrt(Math.max(0, 196 - (14 - i) * (14 - i)))), IR[3]); } for (let i = 0; i < 16; i++) img.px(sx + dir * i, y - 16 + i, IR[2]); rect(img, sx - (dir > 0 ? 0 : 1), y - 18, 2, 34, IR[1]);
  for (let i = 0; i < 3; i++) img.px(sx + dir * (6 + i), y + 8 + (i === 1 ? 1 : 0), IR[4]);
  rect(img, dir > 0 ? x + L - 1 : x - L, y - 2, 2, 2, IR[5]);
  const px = dir > 0 ? x + 6 : x - L + 4, bw = 28, bh = 30; for (const cx of [px + 4, px + bw - 5]) { rect(img, cx, y + 2, 1, 6, IR[3]); img.px(cx, y + 4, IR[1]); }
  box(img, px, y + 8, bw, bh, W, 2, { r: 1 }); rect(img, px + 2, y + 10, bw - 4, bh - 4, o.field || W[1]); rect(img, px + 2, y + 10, bw - 4, 1, W[0]);
  const ic = ICON[kind]; if (ic) img.blit(grid(ic.rows, ic.pal), px + (bw >> 1) - (ic.rows[0].length >> 1), y + 8 + (bh >> 1) - (ic.rows.length >> 1));
}
