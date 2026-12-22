// Flags in the wind. Out of doors (under open sky: a yard, a street, a wall-walk, the wood) every flag, standard,
// pennant and banner waves; indoors they hang still. When such a room is painted (src/areakit.js composeKit,
// src/world.js composeRoom) a flag's cloth is left out of the static layer it would be baked into; its frames are built
// from its own pixels a few at a time while the game is idle (cached), and until they are in it hangs as painted. Each
// tick one frame is drawn in the same place in the draw order (src/world.js drawLayer: back-layer flags behind him,
// front-layer ones in front), with whatever the room painted over the piece after it laid back over the cloth (its
// cover). Nothing is scaled, rotated or blended: whole pixels move, and folds are shaded a step down (or up) the cloth's
// own master ramp. How each kind swings is src/wave.js (the shifts, frame by frame); here they are drawn:
//   hang   a banner from a bar: each row shifted sideways as a whole (never resampled), swinging about a lean downwind.
//          Where the shift steps from one row to the next, a fold: two rows a step down the ramp of each broad colour
//          (never below the outline ink) on the side the cloth turns away, the row past the bend a step up where the
//          painting has that tone. Rows that carry a device (an emblem, a grid) shift as one; an edge that meets a staff
//          stays where it hangs; a dovetail's or a pennant's tails follow a frame behind. Cloth painted in upright pleats
//          is not shaded: within a row the shift steps only on a pleat's shadow, one pleat further each row, so the step
//          climbs the cloth on a slant.
//   fly    a flag on a staff: its columns rise and fall in a wave that runs from the hoist (still) to the fly, with
//          narrow lit and dark bands riding it (one under 30 px long: one step at a time); a tail one px thin moves with
//          the column before it, a dovetail's corners a frame behind
//   string pennants on a line: the line ripples along its length, still at both ends
// One wind a room (the way its flags fly), each flag its own phase and tempo and its own moment in a gust, a pace by its
// size (a rag flutters, a tower's banner heaves), and gusts that cross the room from windward and blow the cloth further
// out (a second strip of frames, taken at a frame's turn). No frame of a strip is the one before it or the cloth as
// painted twice running (checked as it is built: a console warning). A flag's bands only ever move a pixel of its field (its
// broad colour, in runs of three px or more, off its outline ring) into another of its tones; devices, trim, metal and
// line art keep their colours.
// Where the cloth comes from:
//   a piece of an area library (r.props): SPECS below says which of its pixels are cloth (a new flag piece wants a line)
//   an area's props in a grown room (deco_<theme>): SPECS too ('deco_<theme>:<frame>')
//   a picture of a tileset or atlas a painter bakes a flag into (a house front, a landmark, a camp in the wood) and a
//     room baked whole (Bellmourn, the Gate of Phobos): the painter leaves its cloth out while CLOTH.bare is set and the
//     bake cuts out what differs (tools/art/cloth.mjs): frames[k].cloth / rooms[id].cloth
//   the pennants on the far towers of a district's skyline (src/landmarks.js): found in the plate as it is
import { G } from './state.js';
import { ART, canvasOf, draw, atlasMeta } from './assets.js';
import { propAt, propLayer } from './areakit.js';
import { exposed } from './landmarks.js';
import { hangSwing, hangRows, flyRows, flyFrames, foldRow } from './wave.js';

// The game turns it on (src/main.js); a page that paints rooms only to look at them (the room editor) keeps them baked.
export const WAVE = { on: false };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const calm = () => !WAVE.on || !!(motion && motion.matches);   // every flag hangs as it is painted

// ---- what is cloth: per piece, its cloth's box in the piece's own pixels (inclusive) and how it moves.
//   k: kind (fly | hang | string), r: [x0, y0, x1, y1], h: hoist side of a fly ('L' staff to the west of the cloth, 'R'),
//   a: the most the free end moves (px), l: the wave's length (px), over: boxes of the piece that stay in front of the
//   cloth (a cord down it, a staff before it), keep: boxes inside r that are not cloth and stay behind it (a staff),
//   post: boxes of a staff the cloth is painted OVER (a banner blown across its pole): in them only the cloth's own
//   colours (those it has elsewhere in r) are cloth, the rest is the staff, and what the cloth hides of the staff is
//   filled from the staff as it shows in the box's clear rows, so a cloth that swings off it uncovers the staff,
//   pleated: true for cloth painted in upright tubes too broad to be read as pleats (its steps break on their shadow,
//   and it gets no fold across it)
// Keys: 'area:group/key' for a piece of an area's library (assets/<area>/), 'deco_<theme>:<frame>' for an area's props.
const LG_STAFF = [[25, 64, 31, 80]];
const SPECS = {
  // The four watch signals. Rectangles include the loose outline, in cropped PNG coordinates.
  'ramparts:scenery/sf_lanyard': [{ k: 'fly', h: 'L', r: [18, 9, 65, 40], a: 3 }],
  'ramparts:extras/ex_mast': [{ k: 'fly', h: 'L', r: [21, 9, 89, 45], a: 3 }],
  'ramparts:scenery/sw_stump': [{ k: 'hang', r: [20, 7, 46, 57], pleated: true }],
  'ramparts:scenery/sc_halyard': [{ k: 'hang', r: [5, 18, 35, 73], pleated: true }],
  // The Spire's glass-violet pleats. Restore the centre post behind each split hem.
  'spire:scenery/sc_arms': [{ k: 'hang', r: [8, 17, 42, 86], pleated: true }],
  'spire:large/lg_banner': [{ k: 'hang', r: [8, 33, 70, 124], post: [[33, 101, 45, 124]], pleated: true }],
  'spire:bgobj/spb_pylon': [{ k: 'hang', r: [14, 44, 122, 201], post: [[54, 177, 82, 201]], pleated: true }],
  // Isolated flies on two 512 px sky strips. Each strip repeats at exactly the same phase.
  'ramparts:parallax/par_sil_poles': [[68, 55, 115, 84], [141, 82, 204, 111], [267, 25, 317, 54], [384, 57, 453, 86]]
    .map(r => ({ k: 'fly', h: 'L', r, a: 2 })),
  'spire:parallax/par_sil_vanes': [[65, 43, 149, 96], [231, 62, 315, 115], [397, 30, 481, 83]]
    .map(r => ({ k: 'fly', h: 'L', r, a: 3 })),
  // the Barbican: the muster yard's pole, the red and the slate banners hung from a rod on chains
  'barbican:bgobj/muster_flagpole': [{ k: 'fly', h: 'L', r: [45, 10, 110, 37], a: 3 }],
  'barbican:scenery/banner_red': [{ k: 'hang', r: [4, 12, 27, 83] }],
  'barbican:scenery/banner_slate': [{ k: 'hang', r: [4, 12, 27, 83] }],
  // the Barracks: the drill yard's staff (two banners from its yard, the staff between them in front), the curtain
  // walk's (two narrow ones before the staff, the halyard down the first)
  'barracks:bgobj/bk_flagstaff': [{ k: 'hang', r: [3, 47, 21, 100], over: [[22, 47, 26, 112]] }, { k: 'hang', r: [27, 47, 47, 108], over: [[22, 47, 26, 112]] }],
  'barracks:large/lg_flagstaff': [{ k: 'hang', r: [16, 25, 28, 73], keep: LG_STAFF, over: [[24, 25, 24, 73]] }, { k: 'hang', r: [29, 25, 41, 73], keep: LG_STAFF }],
  // the Chainmarket: a guild's standard, a chequered pennon on a staff
  'chainmarket:scenery/sc_guild_standard': [{ k: 'fly', h: 'L', r: [11, 8, 36, 20] }],
  // the Castle Approach: the banner on its pole and crossbar
  'approach:scenery/sf_banner_pole': [{ k: 'hang', r: [1, 14, 23, 71], keep: [[10, 69, 14, 79]] }],
  // ... and the flame-horn pylon (approach_f): the long banner on its rings under the crossbar (from the row below the
  // rings; the horns its device; painted in broad tubes, so its steps break on them), blown over the west pole, and a
  // streamer off each pole top (the picture is trimmed: these are its own pixels, 284 x 309)
  'approach:bgobj/apb_banner_pylon': [{ k: 'hang', r: [89, 39, 194, 257], post: [[89, 39, 95, 257]], pleated: true },
    { k: 'fly', h: 'R', r: [28, 3, 92, 21], post: [[86, 0, 94, 21]] }, { k: 'fly', h: 'R', r: [146, 3, 200, 20], post: [[195, 0, 203, 20]] }],
  // the Outer Ramparts (grown): a war banner hung from a beam, a pennon on a lance
  'deco_ramparts:bannerHung': [{ k: 'hang', r: [2, 2, 23, 72] }],
  'deco_ramparts:pennon': [{ k: 'fly', h: 'L', r: [7, 7, 21, 22], a: 2 }],
  // pieces no room out of doors holds yet, ready for one the room editor sets there (the Approach's furled valance on
  // its pole, ex_banner_pole, is strapped up and stays still)
  'barbican:scenery/pennant_pole': [{ k: 'fly', h: 'L', r: [10, 8, 43, 19] }],
  'barbican:extras/pennant_pole': [{ k: 'fly', h: 'L', r: [14, 6, 58, 26] }],
  'barbican:large/pennant_yard': [{ k: 'fly', h: 'L', r: [34, 12, 79, 28] }, { k: 'fly', h: 'L', r: [68, 56, 107, 72] }, { k: 'fly', h: 'L', r: [105, 100, 126, 116] }],
  'barbican:scenery/banner_hung': [{ k: 'hang', r: [2, 4, 29, 63] }],
  'barbican:scenery/pennant_string': [{ k: 'string', r: [5, 3, 64, 26] }],
  'barracks:scenery/sc_w_banner_bracket': [{ k: 'hang', r: [8, 6, 21, 57] }, { k: 'hang', r: [22, 6, 34, 57] }],
  'approach:scenery/sw_banner_rod': [{ k: 'hang', r: [6, 8, 35, 68] }],
  'approach:scenery/sc_gate_standard': [{ k: 'hang', r: [8, 26, 50, 81] }],
  'magesrise:scenery/sf_blue_standard': [{ k: 'hang', r: [1, 14, 27, 61], keep: [[12, 52, 15, 70]] }],
  'magesrise:scenery/sw_blue_gonfalon': [{ k: 'hang', r: [4, 12, 31, 69] }],
  'magesrise:scenery/sc_banner_pole': [{ k: 'hang', r: [10, 22, 49, 83] }],
  'dukesrow:scenery/sw_livery_banner': [{ k: 'hang', r: [1, 10, 30, 69] }],
  'tanners:scenery/sw_green_banner': [{ k: 'hang', r: [11, 12, 40, 55] }],
  'bellmourn:scenery/bunting': [{ k: 'string', r: [0, 0, 65, 20] }],
  'bellmourn:extras/torn_pennant': [{ k: 'string', r: [0, 0, 27, 14] }],
};

// ---- where the sky is open over a room
export const openAir = (r) => !!(r && (r.outdoor || (r.theme === 'woods' && !r.fog) || exposed(r) || (r.kit && r.par?.length && !r.fog && !r.walls?.length)));

// ---- work left for the game's idle moments: a flag's frames are built a cell at a time between frames
// (where the browser has no idle callback, as Safari has none, the game's loop runs them after each frame it has drawn
// for two ms: flagWork, src/main.js)
const JOBS = [], IDLE = typeof requestIdleCallback === 'function'; let pumping = false;
function pump(budget = 4) { const t0 = performance.now(); while (JOBS.length && performance.now() - t0 < budget) if (JOBS[0]()) JOBS.shift(); if (!IDLE) return; if (JOBS.length) requestIdleCallback(() => pump(), { timeout: 250 }); else pumping = false; }
function later(job) { JOBS.push(job); if (IDLE && !pumping) { pumping = true; requestIdleCallback(() => pump(), { timeout: 250 }); } }
export function flagWork() { if (!IDLE && JOBS.length) pump(2); }
// everything left, now (for the tools that film or lay out the flags)
export function buildAll() { while (JOBS.length) if (JOBS[0]()) JOBS.shift(); }

// ---- the cloth's own tones
const LAB = new Map();
function lab(c) {   // c: 0xAABBGGRR
  let v = LAB.get(c); if (v) return v;
  const f = (q) => { q /= 255; return q <= 0.04045 ? q / 12.92 : ((q + 0.055) / 1.055) ** 2.4; };
  const R = f(c & 255), Gg = f((c >>> 8) & 255), B = f((c >>> 16) & 255);
  const X = (0.4124 * R + 0.3576 * Gg + 0.1805 * B) / 0.9505, Y = 0.2126 * R + 0.7152 * Gg + 0.0722 * B, Z = (0.0193 * R + 0.1192 * Gg + 0.9505 * B) / 1.089;
  const q = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), fx = q(X), fy = q(Y), fz = q(Z);
  v = [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]; LAB.set(c, v); return v;
}
// A cloth read once (its pixels Q where C is 1, in the box x0..x1, y0..y1 of a picture w wide). Its rings: 0 its
// outline, 1 the ring inside that, 2 within. Its family: the one broad colour family it is painted in (by the colour that
// covers most of it in runs of three px or more both ways, off its outline). Then:
//   field, up, dn  (for a flag on a staff) its broad field and into which tone each field colour is lit or shaded: a tone
//                  of the family that covers an eighth of the field at least, never one of the outline or the rim, never
//                  the cloth's darkest
//   broad          (for a banner's folds) the family's broad colours (a twelfth of it or more, off the rim, not the
//                  darkest): the only colours a fold is drawn on, each a step down its master ramp (and a step up where
//                  that step is in the painting already), never down onto its outline ink
//   device, blocks what is painted on it (an emblem, a grid, a beast: a patch inside it of other colours, six px or more,
//                  under three fifths of its height), and the rows each spans (a banner shifts those rows as one)
//   pleated, shadow painted in narrow upright pleats, and the pleats' shadow colour (a banner's steps break on it)
function analyse(Q, C, w, x0, y0, x1, y1, force) {
  const bw = x1 - x0 + 1, bh = y1 - y0 + 1, N = bw * bh, col = new Uint32Array(N), cl = new Uint8Array(N);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * w + x, j = (y - y0) * bw + x - x0; if (C[i] === 1) { cl[j] = 1; col[j] = Q[i]; } }
  const isC = (X, Y) => X >= 0 && Y >= 0 && X < bw && Y < bh && cl[Y * bw + X] === 1;
  const ring = new Uint8Array(N);
  for (let Y = 0; Y < bh; Y++) for (let X = 0; X < bw; X++) if (cl[Y * bw + X]) ring[Y * bw + X] = isC(X - 1, Y) && isC(X + 1, Y) && isC(X, Y - 1) && isC(X, Y + 1) ? 2 : 0;
  const edge = (X, Y) => isC(X, Y) && ring[Y * bw + X] === 0;
  for (let Y = 0; Y < bh; Y++) for (let X = 0; X < bw; X++) { const j = Y * bw + X; if (cl[j] && ring[j] === 2 && (edge(X - 1, Y) || edge(X + 1, Y) || edge(X, Y - 1) || edge(X, Y + 1))) ring[j] = 1; }
  const hr = new Uint16Array(N), vr = new Uint16Array(N);
  for (let Y = 0; Y < bh; Y++) for (let X = 0; X < bw;) { const j = Y * bw + X; if (!cl[j]) { X++; continue; } let e = X; while (e + 1 < bw && cl[Y * bw + e + 1] && col[Y * bw + e + 1] === col[j]) e++; for (let k = X; k <= e; k++) hr[Y * bw + k] = e - X + 1; X = e + 1; }
  for (let X = 0; X < bw; X++) for (let Y = 0; Y < bh;) { const j = Y * bw + X; if (!cl[j]) { Y++; continue; } let e = Y; while (e + 1 < bh && cl[(e + 1) * bw + X] && col[(e + 1) * bw + X] === col[j]) e++; for (let k = Y; k <= e; k++) vr[k * bw + X] = e - Y + 1; Y = e + 1; }
  const all = new Map(), rim = new Map(), out = new Map(), cand = new Map(), inc = (m, c) => m.set(c, (m.get(c) || 0) + 1);
  for (let j = 0; j < N; j++) if (cl[j]) { const c = col[j]; inc(all, c); if (ring[j] <= 1) inc(rim, c); if (ring[j] === 0) inc(out, c); if (ring[j] >= 1 && (hr[j] >= 3 || vr[j] >= 3)) inc(cand, c); }
  let top = 0, topN = 0; for (const [c, n] of cand) if (n > topN) { topN = n; top = c; }
  if (!topN) return null;
  const Lt = lab(top), fam = (c) => { const [l, a, b] = lab(c); return Math.hypot(a - Lt[1], b - Lt[2]) <= 16 + Math.abs(l - Lt[0]) * 0.35; };
  const field = new Uint8Array(N), fc = new Map(), famc = new Map(); let fN = 0, famN = 0, hs = 0, vs = 0;
  for (let j = 0; j < N; j++) { if (!cl[j] || ring[j] < 1 || !fam(col[j])) continue; famN++; hs += hr[j]; vs += vr[j]; inc(famc, col[j]); if (hr[j] >= 3 && vr[j] >= 3) { field[j] = 1; fN++; inc(fc, col[j]); } }
  let darkest = 0, dl = 1e9; for (const c of all.keys()) { const l = lab(c)[0]; if (l < dl) { dl = l; darkest = c; } }
  // its outline ink: the darkest colour of a sixth of its outline or more
  let ink = 0, il = 1e9, outN = 0; for (const n of out.values()) outN += n; for (const [c, n] of out) if (n >= outN / 6 && lab(c)[0] < il) { il = lab(c)[0]; ink = c; }
  const rimmy = (d) => (rim.get(d) || 0) >= 0.6 * all.get(d), edgy = (d) => (out.get(d) || 0) >= 0.6 * all.get(d);
  const ok = (d) => d !== darkest && !rimmy(d) && lab(d)[0] >= 10 && fc.get(d) >= 0.12 * fN;
  const up = new Map(), dn = new Map();
  for (const c of fc.keys()) {
    const [l, a, b] = lab(c); let bu = null, su = 1e9, bd = null, sd = 1e9;
    for (const d of fc.keys()) { if (d === c || !ok(d)) continue; const [l2, a2, b2] = lab(d), dL = l2 - l, s = Math.abs(dL) + Math.hypot(a2 - a, b2 - b) * 0.6; if (dL > 2.5 && dL < 26 && s < su) { su = s; bu = d; } if (dL < -2.5 && dL > -26 && s < sd) { sd = s; bd = d; } }
    if (bu !== null) up.set(c, bu); if (bd !== null) dn.set(c, bd);
  }
  const broadL = [...famc].filter(([c, n]) => n >= 0.1 * famN), Lh = hs / Math.max(1, famN), Lv = vs / Math.max(1, famN);
  const pleated = force || (broadL.length >= 2 && Lh <= 4.5 && Lv >= 3 * Lh);
  const broad = new Set([...famc].filter(([c, n]) => n >= 0.08 * famN && c !== darkest && c !== ink && !edgy(c)).map(([c]) => c));
  let shadow = null; if (pleated) { let sl = 1e9; for (const [c] of broadL) { const l = lab(c)[0]; if (l < sl) { sl = l; shadow = c; } } }
  // what is painted on it
  // (a px inside its ring of another colour than its broad ones, and not of a line that runs on down it: a seam, a trim)
  const dev = (j) => ring[j] === 2 && !broad.has(col[j]) && col[j] !== shadow && vr[j] < 8;
  const device = new Uint8Array(N), seen = new Uint8Array(N), st = [], blocks = [];
  for (let j0 = 0; j0 < N; j0++) {
    if (seen[j0] || !dev(j0)) continue;
    const px = []; st.push(j0); seen[j0] = 1; let ya = bh, yb = -1, xa = bw, xb = -1;
    while (st.length) { const j = st.pop(), X = j % bw, Y = (j / bw) | 0; px.push(j); ya = Math.min(ya, Y); yb = Math.max(yb, Y); xa = Math.min(xa, X); xb = Math.max(xb, X);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const XX = X + dx, YY = Y + dy, k = YY * bw + XX; if (XX >= 0 && YY >= 0 && XX < bw && YY < bh && !seen[k] && dev(k)) { seen[k] = 1; st.push(k); } } }
    if (px.length >= 6 && xb - xa >= 2 && yb - ya >= 1 && yb - ya + 1 <= 0.6 * bh) { for (const j of px) device[j] = 1; blocks.push([ya, yb]); }
  }
  blocks.sort((a, b) => a[0] - b[0]); const merged = [];
  for (const b of blocks) { const m = merged[merged.length - 1]; if (m && b[0] <= m[1] + 1) m[1] = Math.max(m[1], b[1]); else merged.push(b.slice()); }
  return { own: [...all.keys()].filter(fam).sort((a, b) => lab(a)[0] - lab(b)[0]), field, up, dn, fN, bw, bh, x0, y0, ring, cl, col, colours: new Set(all.keys()), broad, ink, darkest, pleated, shadow, device, blocks: merged };
}

// ---- the master ramps (assets/art.json palette, GROUP.name, dark to light): where a colour stands on them
let RAMPS = null;
const hexc = (h) => { const v = parseInt(h.slice(1), 16); return (0xff000000 | ((v & 255) << 16) | (v & 0xff00) | (v >>> 16)) >>> 0; };
function rampsOf(c) {
  if (!RAMPS) {
    RAMPS = new Map(); const P = ART.palette || {};
    for (const g of Object.keys(P)) for (const k of Object.keys(P[g])) { const r = P[g][k]; if (!Array.isArray(r)) continue; const v = r.map(hexc); v.forEach((c2, i) => { let l = RAMPS.get(c2); if (!l) RAMPS.set(c2, (l = [])); l.push([v, i]); }); }
  }
  return RAMPS.get(c) || [];
}
// a banner's fold tones: each broad colour's step down its ramp (the ramp of the most of the cloth's colours; never below
// its outline ink, and where that step is the ink itself, kept a px inside the ring next to the outline, so the line
// still reads) and its step up (only where the painting has that colour already)
function foldTones(an) {
  const dk = new Map(), lt = new Map(), inner = new Set();
  for (const c of an.broad) {
    let best = null, bn = -1;
    for (const [r, i] of rampsOf(c)) { const n = r.filter((v) => an.colours.has(v)).length; if (n > bn) { bn = n; best = [r, i]; } }
    // (a colour on no master ramp: the ramp is the cloth's own family, dark to light)
    const [r, i] = best || [an.own, an.own.indexOf(c)], io = r.indexOf(an.ink);
    if (i >= 1 && !(io >= 0 && i - 1 < io) && !(io < 0 && lab(r[i - 1])[0] < lab(an.ink)[0])) { dk.set(c, r[i - 1]); if (i - 1 <= io) inner.add(c); }
    if (i + 1 < r.length && an.colours.has(r[i + 1])) lt.set(c, r[i + 1]);
  }
  return { dk, lt, inner };
}

// ---- a piece's pixels (Uint32 RGBA)
let reader = null;
function pixels(im, sx, sy, w, h) {
  if (!reader || reader.canvas.width < w || reader.canvas.height < h) { const c = canvasOf(Math.max(w, reader ? reader.canvas.width : 0), Math.max(h, reader ? reader.canvas.height : 0)); reader = c.getContext('2d', { willReadFrequently: true }); }
  reader.clearRect(0, 0, w, h); reader.drawImage(im, sx, sy, w, h, 0, 0, w, h);
  return new Uint32Array(reader.getImageData(0, 0, w, h).data.buffer);
}
// a picture from pixels, on a canvas of its own (drawn as any other picture)
function canvasFrom(D, w, h) { const c = canvasOf(w, h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(D.buffer, D.byteOffset, w * h * 4), w, h), 0, 0); return c; }
const TAU = Math.PI * 2, wrap = (a) => a - TAU * Math.floor((a + Math.PI) / TAU);
// which pixels of a piece (w x h, pixels P) are what of spec s: 1 cloth, 2 a part that stays in front of it, 3 a part in
// a keep box (behind it), 4 the staff in a post box (behind it, and no pin for the cloth beside it)
function maskOf(P, w, h, s) {
  const M = new Uint8Array(w * h), [x0, y0, x1, y1] = s.r, box = (q, fn) => { for (let y = Math.max(0, q[1]); y <= Math.min(h - 1, q[3]); y++) for (let x = Math.max(0, q[0]); x <= Math.min(w - 1, q[2]); x++) fn(y * w + x); };
  box(s.r, (i) => { if (P[i] >>> 24) M[i] = 1; });
  for (const q of s.keep || []) box(q, (i) => { M[i] = P[i] >>> 24 ? 3 : 0; });
  for (const q of s.over || []) box(q, (i) => { M[i] = P[i] >>> 24 ? 2 : 0; });
  if (s.post) {
    const inPost = (i) => { const x = i % w, y = (i / w) | 0; return s.post.some((q) => x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3]); }, own = new Set();
    for (let i = 0; i < M.length; i++) if (M[i] === 1 && !inPost(i)) own.add(P[i]);
    for (const q of s.post) box(q, (i) => { if (M[i] === 1 && !own.has(P[i])) M[i] = 4; });   // (4: the staff, behind, and no pin)
  }
  return M;
}
// the staff a cloth hides (spec post): each column of a post box as it shows most often in the box's rows clear of the
// cloth, put into the bare picture where the cloth was
function postFill(bare, M, w, h, s) {
  for (const q of s.post || []) {
    const x0 = Math.max(0, q[0]), x1 = Math.min(w - 1, q[2]), y0 = Math.max(0, q[1]), y1 = Math.min(h - 1, q[3]), col = [];
    for (let x = x0; x <= x1; x++) {
      const n = new Map(); let best = 0, v = 0;
      for (let y = y0; y <= y1; y++) { let clear = true; for (let k = x0; k <= x1; k++) if (M[y * w + k] === 1) { clear = false; break; } if (!clear) continue; const c = bare[y * w + x], m = (n.get(c) || 0) + 1; n.set(c, m); if (m > best) { best = m; v = c; } }
      col.push(v);
    }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (M[y * w + x] === 1) bare[y * w + x] = col[x - x0];
  }
}

// ---- one cloth, from the piece's pixels P (w x h, as drawn) and its mask M (maskOf): its rest picture (the cloth as
// painted) now, its frames later (calm and in a gust: n cells in each of two rows; a string has the calm row only)
function clothOf(P, M, w, h, s, seed) {
  const kind = s.k, [x0, y0, x1, y1] = s.r, span = Math.max(1, kind === 'hang' ? y1 - y0 : x1 - x0), sw = kind === 'hang' ? hangSwing(span) : null;
  const A = s.a ?? (kind === 'string' ? 1 : span >= 48 ? 3 : span >= 30 ? 2 : 1);
  const lam = s.l ?? (kind === 'string' ? Math.max(18, Math.round(span * 0.8)) : Math.max(24, Math.round(span * 0.8)));
  const rows = s.rows ?? (kind === 'string' ? 1 : 2), n = sw ? sw.n : flyFrames(kind, span, A), pad = sw ? sw.ghi + 1 : Math.ceil(1.15 * (A + rows - 1)) + 1;
  // the source: the cloth, and what stands before it inside the cloth (a halyard, a staff in a notch) filled from its row,
  // so the rows shift under it with nothing left open; those parts are drawn again in front of every frame
  const Q = new Uint32Array(P), C = new Uint8Array(w * h), front = [];
  for (let i = 0; i < M.length; i++) { if (M[i] === 1) C[i] = 1; else if (M[i] === 2) front.push(i); }
  for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) {
    let last = -1;
    for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) {
      if (M[y * w + x] !== 1) continue;
      if (last >= 0 && x - last > 1 && x - last <= 7) {
        let solid = true; for (let k = last + 1; k < x; k++) { const m = M[y * w + k]; if (m !== 2 && m !== 3) solid = false; }
        if (solid) for (let k = last + 1; k < x; k++) { const i = y * w + k; Q[i] = P[k - last <= x - k ? y * w + last : y * w + x]; C[i] = 1; if (M[i] === 3) front.push(i); }
      }
      last = x;
    }
  }
  let bx0 = x0, by0 = y0, bx1 = x1, by1 = y1;
  if (kind === 'hang') { bx0 -= pad; bx1 += pad; } else { by0 -= pad; by1 += pad; }
  for (const i of front) { const x = i % w, y = (i / w) | 0; bx0 = Math.min(bx0, x); by0 = Math.min(by0, y); bx1 = Math.max(bx1, x); by1 = Math.max(by1, y); }
  const fw = bx1 - bx0 + 1, fh = by1 - by0 + 1;
  // at rest: the cloth as it is painted, and which of its pixels are cloth
  const R0 = new Uint32Array(fw * fh), restMask = new Uint8Array(fw * fh); let restN = 0;
  for (let y = Math.max(0, by0); y <= Math.min(h - 1, by1); y++) for (let x = Math.max(0, bx0); x <= Math.min(w - 1, bx1); x++) { const i = y * w + x, j = (y - by0) * fw + x - bx0; if (M[i] === 1) { R0[j] = P[i]; restMask[j] = 1; restN++; } else if (M[i] === 2) R0[j] = P[i]; }
  for (const i of front) R0[(((i / w) | 0) - by0) * fw + (i % w) - bx0] = P[i];
  const q = { kind, fw, fh, ox: bx0, oy: by0, n, rows, span, rest: canvasFrom(R0, fw, fh), restMask, restN, c: null, ready: false, id: s.id || '?' };
  // a strip of frames no wider or taller than a phone will hold in one picture
  if (fw * n > 2048 || fh * rows > 2048) { console.warn(`flags: the frames of ${q.id} would be ${fw * n} x ${fh * rows} px (2048 at most); it hangs as painted`); return q; }
  // its frames, a cell at a time
  const dir = s.h === 'R' ? -1 : 1, lean = s.lean || 1, ph0 = (seed % 97) * 0.731, k1 = TAU / lam;
  const O = new Uint32Array(fw * n * fh * rows), OW = fw * n, Rr = new Int32Array(span + 2), Rp = new Int32Array(span + 2), T = new Int8Array(fw * fh), B = new Uint32Array(fw * fh);
  const stack = new Int32Array(fw * fh), seen = new Uint8Array(fw * fh);
  let an, cell = 0, thick, tails, lines, tones, locked, tip = span, tab = [];
  const devNear = new Uint8Array(span + 2), nearDevice = (e) => e < 0 || e > span || devNear[e] === 1;
  const near = (a) => Math.abs(wrap(a)) * lam / TAU;   // px from the nearest point of phase 0
  // a whole frame's shifts (hang: rows; fly, string: columns), downwind positive for a banner
  const shifts = (f, g, R) => {
    if (kind === 'hang') {
      hangRows(span, f, g, R, sw); for (let d = 0; d <= span; d++) R[d] *= lean;
      // the rows that carry a device shift as one (by their middle row), the rows round them no more than a px a row
      if (locked) {
        for (const [a, b] of an.blocks) { const v = R[(a + b) >> 1]; for (let d = a; d <= b; d++) R[d] = v; }
        for (let d = 1; d <= span; d++) if (!locked[d]) R[d] = Math.max(R[d - 1] - 1, Math.min(R[d - 1] + 1, R[d]));
        for (const [a] of an.blocks) for (let d = a - 1; d >= 0 && !locked[d] && Math.abs(R[d] - R[d + 1]) > 1; d--) R[d] = R[d + 1] + (R[d] > R[d + 1] ? 1 : -1);
      }
    } else flyRows(kind, span, f, g, A, lam, ph0, R, n, tip);
    return R;
  };
  q.job = () => {
    if (q.dead) return true;
    if (an === undefined) {
      an = kind === 'string' ? null : analyse(Q, C, w, Math.max(0, x0), Math.max(0, y0), Math.min(w - 1, x1), Math.min(h - 1, y1), !!s.pleated);
      return false;   // (the rest in the next slice of idle time)
    }
    if (!lines) {
      // each line across the cloth (a banner's rows, a flag's columns): where its cloth is, and whether it is a tail (a
      // dovetail's or a pennant's corner, near the free end: split in two or under three fifths as wide as the cloth is)
      lines = []; tails = new Uint8Array(span + 1); thick = new Uint8Array(span + 1); let most = 0;
      for (let d = 0; d <= span; d++) {
        const xs = [];
        if (kind === 'hang') { const y = y0 + d; if (y >= 0 && y < h) for (let x = Math.max(0, x0); x <= Math.min(w - 1, x1); x++) if (C[y * w + x] === 1) xs.push(x); }
        else { const x = dir > 0 ? x0 + d : x1 - d; if (x >= 0 && x < w) for (let y = Math.max(0, y0); y <= Math.min(h - 1, y1); y++) if (C[y * w + x] === 1) xs.push(y); }
        let runs = 0, run = 0, best = 0; for (let k = 0; k < xs.length; k++) { if (k === 0 || xs[k] !== xs[k - 1] + 1) { runs++; run = 0; } run++; best = Math.max(best, run); }
        lines.push({ xs, runs }); thick[d] = best; most = Math.max(most, xs.length);
      }
      if (kind === 'fly') { tip = span; while (tip > 0 && thick[tip] <= 1) tip--; }
      // (a flag with one step in it at a time has no tail to follow: that would be a second step)
      if (!(kind === 'fly' && (span < 30 || A <= 1)) && kind !== 'string') for (let d = Math.ceil(span * 0.7); d <= span; d++) if (lines[d].xs.length && (lines[d].runs >= 2 || lines[d].xs.length < 0.6 * most)) tails[d] = 1;
      if (kind === 'hang') {
        // a device's rows (none if they would hold more than half the banner still)
        if (an && an.blocks.length) { let held = 0; for (const [a, b] of an.blocks) held += b - a + 1; if (held <= 0.5 * span) { locked = new Uint8Array(span + 1); for (const [a, b] of an.blocks) for (let d = a; d <= b; d++) locked[d] = 1; } }
        if (an && !an.pleated) { tones = foldTones(an); tones.one = !!s.one || tones.dk.size <= 1; }
        if (an) for (const [a, b] of an.blocks) for (let e = Math.max(0, a - 2); e <= Math.min(span, b + 2); e++) devNear[e] = 1;
        // per row: each pixel's lag in rows (pleated cloth: the pleats between it and the downwind edge), and whether an
        // end of the row is pinned (it meets a staff or a post beside it, which keeps the cloth's edge where it hangs)
        for (let d = 0; d <= span; d++) {
          const L = lines[d], y = y0 + d, xs = L.xs; L.k = new Int16Array(xs.length);
          // (a row that carries a device or a border across it moves as one: no break on a pleat, no tail behind)
          if (an) for (const x of xs) if (an.device[(y - an.y0) * an.bw + x - an.x0]) { L.dev = true; tails[d] = 0; break; }
          if (an && an.pleated && !(locked && locked[d]) && !L.dev) {
            const sh = (x) => Q[y * w + x] === an.shadow && an.ring[(y - an.y0) * an.bw + x - an.x0] >= 1 && !an.device[(y - an.y0) * an.bw + x - an.x0];
            let k = 0;
            if (lean > 0) for (let m = xs.length - 1; m >= 0; m--) { L.k[m] = k; if (sh(xs[m]) && !(m > 0 && xs[m - 1] === xs[m] - 1 && sh(xs[m - 1])) && m > 0) k++; }
            else for (let m = 0; m < xs.length; m++) { L.k[m] = k; if (sh(xs[m]) && !(m + 1 < xs.length && xs[m + 1] === xs[m] + 1 && sh(xs[m + 1])) && m + 1 < xs.length) k++; }
          }
          if (xs.length) { const a = xs[0], b = xs[xs.length - 1], m1 = a > 0 ? M[y * w + a - 1] : 0, m2 = b < w - 1 ? M[y * w + b + 1] : 0; L.pinL = m1 === 2 || m1 === 3; L.pinR = m2 === 2 || m2 === 3; }
        }
      }
      q.look = { pleated: !!an?.pleated, field: an ? an.fN : 0, tones: an ? an.up.size + an.dn.size : 0, most: 0, dk: tones ? tones.dk.size : 0, one: !!tones?.one, lt: tones ? tones.lt.size : 0, devices: locked ? an.blocks.length : 0, blocks: an ? an.blocks : [], tails: tails.reduce((a, b) => a + b, 0), pins: lines.filter((L) => L.pinL || L.pinR).length };   // (for tools/flag_sheets.mjs)
      return false;
    }
    const f = cell % n, g = (cell / n) | 0, th = (TAU * f) / n, Ag = A + g;
    T.fill(0); B.fill(0);
    shifts(f, g, Rr);
    // a tail follows a frame behind (no more than a px from the line before it)
    if (tails.some((v) => v)) { shifts(f - 1, g, Rp); for (let d = 1; d <= span; d++) if (tails[d]) Rr[d] = Math.max(Rr[d - 1] - 1, Math.min(Rr[d - 1] + 1, Rp[d])); }
    if (kind === 'hang') {
      // the folds: where the rows' shift steps, two rows a step down the cloth's ramp on the side the cloth turns away,
      // the row on the other side of the bend a step up (only in tones the painting has)
      // a cloth of one broad tone: one fold a frame at most, a crease two rows deep, no lit row (foldRow, src/wave.js)
      const fold = new Int8Array(span + 1);
      if (tones && tones.one) {
        const d = foldRow(Rr, span, (e) => tails[e] || tails[e - 1] || nearDevice(e)), j = d > 0 ? (Rr[d] - Rr[d - 1]) * lean : 0;
        if (j) {
          const [dk1, dk2] = j > 0 ? [d, d + 1] : [d - 1, d - 2], n1 = lines[dk1]?.xs.length || 0, n2 = lines[dk2]?.xs.length || 0;
          const room = 0.08 * restN; if (n1 - 4 <= room) { fold[dk1] = -1; if (n1 + n2 - 11 <= room && !nearDevice(dk2)) fold[dk2] = -2; }
        }
      } else if (tones) for (let d = 1; d <= span; d++) {
        const j = (Rr[d] - Rr[d - 1]) * lean; if (!j) continue;
        const [dk1, dk2, lt1] = j > 0 ? [d, d + 1, d - 1] : [d - 1, d - 2, d];
        for (const e of [lt1]) if (e >= 0 && e <= span && !fold[e]) fold[e] = 1;
        for (const e of [dk1, dk2]) if (e >= 0 && e <= span) fold[e] = -1;
      }
      for (let d = 0; d <= span; d++) {
        const L = lines[d], xs = L.xs, y = y0 + d, Y = y - by0; if (!xs.length) continue;
        // upwind to downwind, each pixel by its lag; where a pleat's step opens a px its shadow fills it, where it closes
        // one its shadow gives way
        const up = lean > 0, m0 = up ? 0 : xs.length - 1, m1 = up ? xs.length : -1, st = up ? 1 : -1;
        let pX = null, px = null;
        for (let m = m0; m !== m1; m += st) {
          const x = xs[m], r = Rr[Math.max(0, d - L.k[m])], X = x + r - bx0; if (X < 0 || X >= fw) { pX = X; px = x; continue; }
          const i = y * w + x, c = Q[i];
          if (pX !== null && Math.abs(x - px) === 1) { const gap = (X - pX) * st; if (gap > 1) for (let G2 = pX + st; G2 !== X; G2 += st) { if (G2 >= 0 && G2 < fw) B[Y * fw + G2] = c; } else if (gap < 1) { continue; } }
          const j = Y * fw + X; B[j] = c;
          // (the one crease: two px in from each edge, its second row a row only over the last three px to leeward)
          if (fold[d] && (!tones.one || (m >= 2 && m <= xs.length - 3 && !(fold[d] === -2 && (lean > 0 ? m >= xs.length - 5 : m <= 4))))) { const a = (y - an.y0) * an.bw + x - an.x0, rg = an.ring[a]; if (rg >= 1 && !an.device[a] && (fold[d] < 0 ? tones.dk : tones.lt).has(c) && !(fold[d] < 0 && rg < 2 && tones.inner.has(c))) T[j] = fold[d] < 0 ? -1 : 1; }
          pX = X; px = x;
        }
        // an end that meets a staff stays where it hangs: what would open between them is filled with the cloth inside
        // its edge, and what would cross the staff is left out
        for (const [pin, m, out] of [[L.pinL, 0, -1], [L.pinR, xs.length - 1, 1]]) {
          if (!pin) continue;
          const x = xs[m], xi = xs[Math.max(0, Math.min(xs.length - 1, m - out))], r = Rr[Math.max(0, d - L.k[m])], X = x - bx0;
          for (let k = 1; k <= Math.abs(r) + 1; k++) { const Xo = X + out * k; if (Xo >= 0 && Xo < fw) { B[Y * fw + Xo] = 0; T[Y * fw + Xo] = 0; } }
          if (r * out < 0) for (let k = 1; k <= Math.abs(r); k++) { const Xi = X - out * k; if (Xi >= 0 && Xi < fw) { B[Y * fw + Xi] = Q[y * w + xi]; T[Y * fw + Xi] = 0; } }
          B[Y * fw + X] = Q[y * w + x]; T[Y * fw + X] = 0;
        }
      }
    } else {
      // each column's rise and fall: nothing at the hoist, the most at the fly (a string: still at both ends); a tail one
      // px thin (and a fleck of it) moves with the last column that is thicker
      if (kind === 'fly') for (let d = tip + 1; d <= span; d++) Rr[d] = Rr[tip];
      const step = kind === 'fly' && (span < 30 || A <= 1);
      for (let d = 0; d <= span; d++) {
        const x = dir > 0 ? x0 + d : x1 - d; if (x < 0 || x >= w) continue;
        const a = k1 * d - th + ph0, e = (d / span) ** 1.25 * Ag, lit = kind === 'fly' && !step && e >= 0.6 && near(a) <= 1, dark = kind === 'fly' && !step && e >= 0.6 && near(a - Math.PI) <= 1.5;
        for (const y of lines[d].xs) {
          const i = y * w + x, X = x - bx0, Y = y + Rr[d] - by0; if (Y < 0 || Y >= fh) continue;
          const j = Y * fw + X, c = Q[i]; B[j] = c;
          if ((lit || dark) && an && an.field[(y - an.y0) * an.bw + x - an.x0] === 1) { if (lit && an.up.has(c)) T[j] = 1; else if (dark && an.dn.has(c)) T[j] = -1; }
        }
      }
      // no hairline of shade along a flag's rows
      for (let Y = 0; Y < fh; Y++) for (let X = 0; X < fw;) { const j0 = Y * fw + X, t = T[j0]; let b = X; while (b + 1 < fw && T[Y * fw + b + 1] === t) b++; if (t && b === X) T[j0] = 0; X = b + 1; }
    }
    tab.push(Array.from(Rr.subarray(0, span + 1)));
    // no lone speck of a fold (a toned patch of fewer than three px keeps its colour); a flag's bands at most a tenth of
    // its field
    let toned = 0;
    for (let j0 = 0; j0 < T.length; j0++) {
      if (!T[j0] || seen[j0] === cell + 1) continue;
      let sp = 0, cnt = 0; stack[sp++] = j0; seen[j0] = cell + 1; const t = T[j0], list = [];
      while (sp) { const j = stack[--sp], X = j % fw, Y = (j / fw) | 0; list.push(j); cnt++;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const XX = X + dx, YY = Y + dy, k = YY * fw + XX; if ((dx || dy) && XX >= 0 && YY >= 0 && XX < fw && YY < fh && T[k] === t && seen[k] !== cell + 1) { seen[k] = cell + 1; stack[sp++] = k; } } }
      if (cnt < 3) for (const j of list) T[j] = 0; else toned += cnt;
    }
    if (kind !== 'hang' && an && toned > 0.1 * an.fN) { for (let j = 0; j < T.length; j++) if (T[j] < 0) T[j] = 0; toned = 0; for (let j = 0; j < T.length; j++) if (T[j]) toned++; if (toned > 0.1 * an.fN) { T.fill(0); toned = 0; } }
    if (an) q.look.most = Math.max(q.look.most, toned / Math.max(1, kind === 'hang' ? restN : an.fN));
    // (a cloth of one tone: never more than one band of fold in a frame)
    if (tones && tones.one) { let bands = 0, was = false; for (let Y = 0; Y < fh; Y++) { let on = false; for (let X = 0; X < fw && !on; X++) on = T[Y * fw + X] !== 0; if (on && !was) bands++; was = on; } if (bands > 1) (q.bands ||= []).push(`${g ? 'gust' : 'calm'} frame ${f} has ${bands} bands of fold`); }
    const base = g * fh * OW + f * fw;
    for (let Y = 0; Y < fh; Y++) for (let X = 0; X < fw; X++) {
      const j = Y * fw + X, c = B[j]; if (!c) continue;
      O[base + Y * OW + X] = !T[j] ? c : kind === 'hang' ? (T[j] > 0 ? tones.lt : tones.dk).get(c) : T[j] > 0 ? an.up.get(c) : an.dn.get(c);
    }
    for (const i of front) O[base + (((i / w) | 0) - by0) * OW + (i % w) - bx0] = P[i];
    if (++cell < n * rows) return false;
    q.table = tab; q.faults = framesFault(O, R0, OW, fw, fh, n, rows).concat(q.bands || []);
    // (a warning only: a strip at fault never stops play; tools/flag_sheets.mjs and tools/check_flags.mjs report it)
    if (q.faults.length) console.warn(`flags: the frames of ${q.id} (${kind}, ${span} long): ${q.faults.join('; ')}`);
    q.c = canvasFrom(O, OW, fh * rows); q.ready = true; q.job = null; return true;
  };
  later(q.job);
  return q;
}
// what is wrong with a strip of frames: a frame the same as the one before it, or the cloth as painted two frames running
function framesFault(O, R0, OW, fw, fh, n, rows) {
  const out = [], cellEq = (ga, fa, gb, fb) => { for (let Y = 0; Y < fh; Y++) { const a = ga * fh * OW + fa * fw + Y * OW, b = gb * fh * OW + fb * fw + Y * OW; for (let X = 0; X < fw; X++) if (O[a + X] !== O[b + X]) return false; } return true; };
  const still = (g, f) => { for (let Y = 0; Y < fh; Y++) { const a = g * fh * OW + f * fw + Y * OW; for (let X = 0; X < fw; X++) if (O[a + X] !== R0[Y * fw + X]) return false; } return true; };
  for (let g = 0; g < rows; g++) for (let f = 0; f < n; f++) {
    const p = (f + n - 1) % n, row = g ? 'gust' : 'calm';
    if (n > 1 && cellEq(g, f, g, p)) out.push(`${row} frame ${f} is frame ${p} again`);
    if (still(g, f) && still(g, p)) out.push(`${row} frames ${p} and ${f} both hang as painted`);
  }
  return out;
}

// A piece that waves: its picture without its cloth (drawn into the room as before, mirrored there if it is mirrored)
// and each cloth. Cached by piece, variant (a dimmed picture), mirroring and the room's wind.
// The cache is held to a budget of bytes (every picture of it, counted at four bytes a px); one let go is cleared at once
// (its canvases set to nothing, its frames left unbuilt), unless it was used in the last few seconds (the room in play).
const CACHE = new Map(), BUDGET = 24 << 20; let held = 0;
const bytesOf = (F) => 4 * (F.w * F.h + F.cloths.reduce((s, q) => s + q.fw * q.fh * (1 + q.n * q.rows), 0));
function evict() {
  const now = performance.now();
  for (const [k, F] of CACHE) {
    if (held <= BUDGET) break; if (now - F.used < 5000) continue;
    CACHE.delete(k); held -= F.bytes; F.bare.width = 0;
    for (const q of F.cloths) { q.dead = true; q.ready = false; if (q.rest) q.rest.width = 0; if (q.c) q.c.width = 0; }
  }
}
// every cloth let go (its canvases were blanked: src/world.js repaintAll); each is cut again as its room is painted
export function dropFlags() { for (const F of CACHE.values()) for (const q of F.cloths) { q.dead = true; q.ready = false; } CACHE.clear(); held = 0; }
const seedOf = (key) => [...key].reduce((v, ch) => (v * 31 + ch.charCodeAt(0)) >>> 0, 7);
function flagOf(key, variant, specs, im, sx, sy, w, h, flip, lean) {
  const ck = key + '|' + variant + '|' + flip + '|' + lean; let F = CACHE.get(ck);
  if (F) { CACHE.delete(ck); CACHE.set(ck, F); F.used = performance.now(); return F; }
  const P = pixels(im, sx, sy, w, h), seed = seedOf(key);
  const mir = (q) => [w - 1 - q[2], q[1], w - 1 - q[0], q[3]];
  let Pd = P; if (flip) { Pd = new Uint32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) Pd[y * w + x] = P[y * w + w - 1 - x]; }
  const bare = new Uint32Array(P);
  const cloths = specs.map((s0, i) => {
    const M0 = maskOf(P, w, h, s0); for (let k = 0; k < M0.length; k++) if (M0[k] === 1) bare[k] = 0; postFill(bare, M0, w, h, s0);
    const s = flip ? { ...s0, lean, id: key, r: mir(s0.r), over: (s0.over || []).map(mir), keep: (s0.keep || []).map(mir), post: s0.post && s0.post.map(mir), h: s0.h && (s0.h === 'L' ? 'R' : 'L') } : { ...s0, lean, id: key };
    return clothOf(Pd, maskOf(Pd, w, h, s), w, h, s, seed + i * 5);
  });
  F = { bare: canvasFrom(bare, w, h), cloths, w, h, span: Math.max(...cloths.map((q) => q.span)), used: performance.now() };
  for (const q of cloths) q.F = F;   // (drawn, a cloth keeps its entry fresh: drawFlags)
  F.bytes = bytesOf(F); held += F.bytes; CACHE.set(ck, F); evict();
  return F;
}

// ---- the room's wind: blowing toward +1 (east) or -1, as its flags fly (from the west where none says otherwise)
function windOf(r, list) { let s = 0; for (const [specs, flip] of list) for (const q of specs) if (q.k === 'fly') s += (q.h === 'R') !== flip ? -1 : 1; return s < 0 ? -1 : 1; }
const hashN = (n) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// a flag in a room: q its cloth at (x, y) (the piece's top left), on a layer; its pace by the largest cloth of its piece
// (a rag flutters, a tower's banner heaves), and each cloth its own phase, a tempo a tenth either side of that pace and
// its own time in a gust (a gust comes to it up to a second before or after the next one along)
function instance(out, q, x, y, layer, i, wind, span, at = Math.round(x) * 7 + Math.round(y) * 13) {
  const s = hashN(at), p = hashN(at + i * 101 + 1), v = hashN(at + i * 57 + 3), k = q.kind;
  const tpf = (k === 'fly' ? 3.6 + Math.min(3, Math.max(0.6, span / 25)) + s * 1.2 : k === 'string' ? 6 + s * 2 : 6 + Math.min(3.5, Math.max(1, span / 25)) + s) * (0.9 + 0.2 * v);
  const f = { q, fw: q.fw, fh: q.fh, n: q.n, k, x: x + q.ox, y: y + q.oy, layer, tpf, ph: p * q.n, t: -1, w: 0.003 + s * 0.004, wp: s * 9 + i * 2.3, go: (v - 0.5) * 140, wind, cover: null, cell: 0, row: 0 };
  (out.flags ||= []).push(f); return f;
}

// ---- what is painted over a waving piece after it in the same layer (a stone before the scarecrow, a later prop, the
// stair before a banner, a lintel over a banner's head): the piece's place is read just after it is drawn and filled with
// a key colour, and once the room is painted (settle, at the end of src/world.js composeRoom) every pixel that is no longer
// the key is the flag's cover, drawn over its cloth each tick; the rest is put back as it was. A cloth that is mostly
// hidden by its cover hangs as painted.
const KEY = 0xff07fb03, KEYSTYLE = 'rgb(3,251,7)';
function shot(out, list, ctx, sx) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  for (const f of list) {
    const x0 = Math.max(0, Math.round(f.x) - sx), y0 = Math.max(0, Math.round(f.y)), x1 = Math.min(W, Math.round(f.x) - sx + f.fw), y1 = Math.min(H, Math.round(f.y) + f.fh);
    if (x1 <= x0 || y1 <= y0) continue;
    (out.shots ||= []).push({ f, ctx, sx, x0, y0, w: x1 - x0, h: y1 - y0, d: ctx.getImageData(x0, y0, x1 - x0, y1 - y0) });
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = KEYSTYLE; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.restore();
  }
}
export function settle(out) {
  const S = out && out.shots; if (!S) return out; out.shots = null;
  const L = out.img || {}, hid = new Map();
  for (let k = S.length - 1; k >= 0; k--) {
    const s = S[k], f = s.f, now = s.ctx.getImageData(s.x0, s.y0, s.w, s.h), A = new Uint32Array(s.d.data.buffer), B = new Uint32Array(now.data.buffer);
    const ox = s.x0 + s.sx - Math.round(f.x), oy = s.y0 - Math.round(f.y), cov = new Uint32Array(s.w * s.h); let any = false, n = hid.get(f) || 0;
    for (let j = 0; j < B.length; j++) {
      if (B[j] === KEY) { B[j] = A[j]; continue; }
      cov[j] = B[j]; any = true; if (f.q.restMask[((j / s.w) | 0) * f.fw + oy * f.fw + (j % s.w) + ox]) n++;
    }
    hid.set(f, n); s.ctx.putImageData(now, s.x0, s.y0);
    const cv = s.ctx.canvas; f.layer = (L.tiles || []).includes(cv) ? 'mid' : (L.front || []).includes(cv) ? 'front' : 'back';
    if (any) { const c = f.cover || (f.cover = canvasOf(f.fw, f.fh)), x = c.getContext('2d'), tmp = canvasFrom(cov, s.w, s.h); x.drawImage(tmp, ox, oy); }
  }
  // most of it behind what stands before it: it goes back into the room as painted
  const gone = new Set();
  for (const [f, n] of hid) if (n > 0.75 * f.q.restN) gone.add(f);
  if (gone.size) {
    for (const s of S) if (gone.has(s.f)) { const X = Math.round(s.f.x) - s.sx, Y = Math.round(s.f.y); s.ctx.save(); s.ctx.beginPath(); s.ctx.rect(s.x0, s.y0, s.w, s.h); s.ctx.clip(); s.ctx.drawImage(s.f.q.rest, X, Y); if (s.f.cover) s.ctx.drawImage(s.f.cover, X, Y); s.ctx.restore(); }
    out.flags = out.flags.filter((f) => !gone.has(f));
  }
  return out;
}

// A picture of a grown room's tileset or of an atlas of its own (src/world.js composeRoom: a house front, a landmark, a
// tower, a camp in the wood), drawn into the strip ctx (from sx) with its anchor at (x, y), as draw() would. One that
// carries its cloth apart (tools/art/cloth.mjs: frames[k].cloth, k~c<i> the cloth, k~u<i> what lies under it or k~b
// the picture without it) is drawn without its cloth out of doors, and the cloth is set waving: once for the picture,
// however many strips it crosses (snap: false where it is only drawn again over a bough's root, src/world.js reback).
export function putFeat(ctx, r, out, at, k, x, y, flip, sx, snap = true) {
  const A = ART.atlases[at], fr = A && A.frames[k], on = !!(fr && fr.cloth && A.img && !calm() && openAir(r));
  draw(ctx, at, on && fr.bare ? k + '~b' : k, x - sx, y, flip);
  if (!on) return;
  const wind = out.wind || (out.wind = 1), key = at + '|' + k + '|' + x + '|' + y + '|' + flip, made = (out.waveFeats ||= new Map()), mine = made.get(key) || [];
  const qs = [];
  fr.cloth.forEach(([rx, ry], i) => {
    const c = A.frames[k + '~c' + i]; if (!c) return;
    if (!fr.bare) draw(ctx, at, k + '~u' + i, (flip ? x - rx : x + rx) - sx, y + ry, flip);
    if (!made.has(key)) qs.push([flagOf(at + ':' + k + '~c' + i, 0, [{ k: 'hang', r: [0, 0, c.w - 1, c.h - 1] }], A.img, c.x, c.y, c.w, c.h, flip, wind).cloths[0], flip ? x - rx + c.ox - c.w : x + rx - c.ox, y + ry - c.oy, i]);
  });
  if (!made.has(key)) { const span = Math.max(1, ...qs.map(([q]) => q.span)); for (const [q, X, Y, i] of qs) mine.push(instance(out, q, X, Y, 'back', i, wind, span, Math.round(x) * 7 + Math.round(y) * 13)); made.set(key, mine); }
  if (snap) shot(out, mine, ctx, sx);
}

// Pieces of an area library in a room (src/areakit.js kitProps): a flag's picture is swapped for its bare one and its
// cloth set to wave. out: the composed room (G.art).
export function waveProps(r, props, out) {
  if (calm() || !openAir(r)) return;
  const area = r.theme, mine = [];
  for (const p of props) { const key = p.ref.includes(':') ? p.ref : area + ':' + p.ref, specs = SPECS[key]; if (specs && p.im) mine.push([p, key, specs]); }
  if (!mine.length) return;
  const wind = out.wind || (out.wind = windOf(r, mine.map(([p, , s]) => [s, !!p.flip])));
  for (const [p, key, specs] of mine) {
    const im = p.im, F = flagOf(key, p.dim || 0, specs, im, 0, 0, im.width, im.height, !!p.flip, wind);
    p.im = F.bare; const [x0, y0] = propAt(p), L = propLayer(p), layer = L === 'front' || L === 'mid' ? L : 'back';
    const list = F.cloths.map((q, i) => instance(out, q, x0, y0, layer, i, wind, F.span));
    p.wave = (c, sx) => shot(out, list, c, sx);   // (src/areakit.js putProp, once it is drawn)
  }
}
// An area's own props in a grown room (src/world.js placeDeco): a flag gets d.bare, its picture without the cloth
export function waveDeco(r, deco, dk, out) {
  for (const d of deco) d.bare = d.put = null;   // (the room's props are placed once and kept: what an earlier painting set is let go)
  if (calm() || !openAir(r) || !deco.length) return;
  const A = ART.atlases[dk]; if (!A || !A.img) return;
  const mine = deco.filter((d) => SPECS[dk + ':' + d.k] && A.frames[d.k]); if (!mine.length) return;
  const wind = out.wind || (out.wind = windOf(r, mine.map((d) => [SPECS[dk + ':' + d.k], !!d.flip])));
  for (const d of mine) {
    const f = A.frames[d.k], fl = !!d.flip, F = flagOf(dk + ':' + d.k, 0, SPECS[dk + ':' + d.k], A.img, f.x, f.y, f.w, f.h, fl, wind);
    d.bare = F.bare; d.bx = fl ? Math.round(d.x) - (f.w - f.ox) : Math.round(d.x) - f.ox; d.by = Math.round(d.y) - f.oy;
    const list = F.cloths.map((q, i) => instance(out, q, d.bx, d.by, d.layer === 'front' ? 'front' : 'back', i, wind, F.span));
    // (its bare picture is the piece as it lies in its atlas: a mirrored prop draws it mirrored, as draw() does)
    d.put = (c, sx) => { if (fl) { c.save(); c.translate(d.bx - sx + f.w, d.by); c.scale(-1, 1); c.drawImage(d.bare, 0, 0); c.restore(); } else c.drawImage(d.bare, d.bx - sx, d.by); shot(out, list, c, sx); };   // (src/world.js composeRoom)
  }
}

// ---- the gusts: now and then the wind rises, crossing the room from windward at about four screens a second, and
// falls again; each flag feels it as it passes (it blows further out, and a little faster)
function gust(t, x, wind) {
  const tt = t - (wind > 0 ? x : 4000 - x) / 4, P = 330, k = Math.floor(tt / P); let g = 0;
  for (let j = k - 1; j <= k; j++) { const at = j * P + hashN(j) * 160, len = 90 + hashN(j + 77) * 90, u = (tt - at) / len; if (u > 0 && u < 1) g = Math.max(g, Math.sin(Math.PI * u) ** 2 * (0.5 + hashN(j + 31) * 0.7)); }
  return g;
}
function advance(f, t, x) {
  if (f.t < 0) f.t = t; let dt = t - f.t; f.t = t; if (dt < 0 || dt > 20) dt = 1;
  const g = gust(t - (f.go || 0), x, f.wind);
  f.ph += (dt / f.tpf) * (1 + 0.4 * Math.min(1, g)) * (1 + 0.1 * Math.sin(t * f.w + f.wp));
  if (f.ph > 1e6) f.ph -= Math.floor(f.ph / f.n) * f.n;
  const c = Math.floor(f.ph) % f.n; if (c !== f.cell) { f.cell = c; f.row = f.q.rows > 1 && g > 0.4 ? 1 : 0; }   // (calm or gust, taken at a frame's turn)
}
// Each tick, after the layer they belong to (src/world.js drawLayer): k is 'back', 'tiles' (the flags of the mid layer)
// or 'front'
export function drawFlags(ctx, k, cx, cy) {
  // (a room baked whole keeps its flags all session: one whose cloth the cache has let go is built again)
  const a = G.art; if (!a) return; if (a.cloth && (!a.flags || a.flags.some((f) => f.q.dead))) bakedCloth(a);
  const L = a.flags; if (!L) return;
  const layer = k === 'tiles' ? 'mid' : k, t = G.tick, W = G.ww, H = G.wh, quiet = calm(), now = performance.now();
  for (let i = 0; i < L.length; i++) {
    const f = L[i]; if (f.layer !== layer) continue;
    const X = Math.round(f.x - cx), Y = Math.round(f.y - cy), seen = !(X > W || Y > H || X + f.fw < 0 || Y + f.fh < 0), q = f.q;
    if (q.F) q.F.used = now;
    if (quiet || !q.ready) { if (seen && !f.under) { ctx.drawImage(q.rest, X, Y); if (f.cover) ctx.drawImage(f.cover, X, Y); } continue; }   // hung as painted (a room baked whole has it in its layer)
    advance(f, t, f.x);
    if (!seen) continue;
    if (f.under) ctx.drawImage(f.under.im, f.under.sx, 0, f.under.w, f.under.h, Math.round(f.under.x - cx), Math.round(f.under.y - cy), f.under.w, f.under.h);
    ctx.drawImage(q.c, f.cell * f.fw, f.row * f.fh, f.fw, f.fh, X, Y, f.fw, f.fh);
    if (f.cover) ctx.drawImage(f.cover, X, Y);
  }
}

// Flag-bearing parallax must scroll as one tile, including the cloth. Cache the
// phase with the cut art, so a second copy across the seam cannot step twice.
export function drawWindStrip(ctx, key, im, dim, x, y) {
  const specs = SPECS[key];
  if (!specs || calm() || !openAir(G.room)) return false;
  const F = flagOf(key, dim || 0, specs, im, 0, 0, im.width, im.height, false, 1);
  if (!F.cloths.every(q => q.ready)) return false;
  F.skyFlags ??= F.cloths.map((q, i) => instance({}, q, 0, 0, 'sky', i, 1, q.span, q.ox));
  for (const f of F.skyFlags) if (f.t !== G.tick) advance(f, G.tick, f.x);
  for (; x < G.ww; x += im.width) {
    ctx.drawImage(F.bare, x, y);
    for (const f of F.skyFlags) {
      if (x + f.x + f.fw < 0 || x + f.x >= G.ww) continue;
      ctx.drawImage(f.q.c, f.cell * f.fw, f.row * f.fh, f.fw, f.fh, x + f.x, y + f.y, f.fw, f.fh);
    }
  }
  return true;
}

// ---- art baked whole (Bellmourn, the Gate of Phobos): its layers keep their flags as painted, and rooms[id].cloth =
// { src, list: [[layer, x, y, w, h, u, v]] } is each flag's cloth (at u) and what lies under it (at v) side by side in one
// picture (tools/bake.mjs, tools/art/cloth.mjs), loaded with the room's layers (src/assets.js: cloth.img). Waving, what
// lies under it is laid over the still cloth and the cloth waves on it; still, nothing is drawn. Its banners fold once a
// frame at most, as a cloth of one tone does (one: their few small tones boxed it in folds).
function bakedCloth(art) {
  const im = art.cloth.img; art.flags = [];
  if (!im) return;
  const out = { flags: [] };
  art.cloth.list.forEach(([layer, x, y, w, h, u, v], i) => {
    const F = flagOf(art.cloth.src + ':' + u, 0, [{ k: 'hang', r: [u, 0, u + w - 1, h - 1], one: true }], im, 0, 0, im.width, im.height, false, 1);
    const f = instance(out, F.cloths[0], x - u, y, layer === 'tiles' ? 'mid' : layer === 'front' ? 'front' : 'back', i, 1, F.cloths[0].span);
    f.under = { im, sx: v, w, h, x, y };
  });
  art.flags = out.flags;
}
// every flag of a layer at one frame (row 0, the calm one), at room pixels (for the tools that lay a whole room out:
// tools/overview.mjs)
export function paintFlags(ctx, k, frame = 0) {
  const a = G.art; if (!a) return; if (a.cloth && (!a.flags || a.flags.some((f) => f.q.dead))) bakedCloth(a); buildAll();
  const L = a.flags; if (!L) return; const layer = k === 'tiles' ? 'mid' : k;
  for (const f of L) if (f.layer === layer && f.q.ready) { const X = Math.round(f.x), Y = Math.round(f.y); if (f.under) ctx.drawImage(f.under.im, f.under.sx, 0, f.under.w, f.under.h, f.under.x, f.under.y, f.under.w, f.under.h); ctx.drawImage(f.q.c, ((frame % f.n) + f.n) % f.n * f.fw, 0, f.fw, f.fh, X, Y, f.fw, f.fh); if (f.cover) ctx.drawImage(f.cover, X, Y); }
}
// the rooms where a flag waves (for tools/flag_sheets.mjs): out of doors, with a piece or a prop that is one
export function rooms(ROOMS) {
  const decoK = new Set(Object.keys(SPECS).filter((k) => k.startsWith('deco_')).map((k) => k.split(':')[0].slice(5)));
  return Object.keys(ROOMS).filter((id) => { if (ART.rooms[id]?.cloth) return true; const r = ROOMS[id]; if (r.gen) r.at(0, 0); if (!openAir(r)) return false;
    const cl = (f) => (((atlasMeta(f.atlas || 'tiles_' + r.theme) || {}).frames || {})[f.k] || {}).cloth;
    return (r.props || []).some((p) => SPECS[p.ref.includes(':') ? p.ref : r.theme + ':' + p.ref]) || (r.gen && !r.kit && (decoK.has(r.theme) || (r.feats || []).some(cl))); });
}

// ---- the pennants on the far towers of a district's skyline (the top of its landmark plate, src/landmarks.js skyline):
// little flat pennants on pole tips against the open sky. They are found in the plate itself (a patch of one colour,
// 8 to 40 px long, with the sky nearly all round it), clipped out of the plate as it is drawn (a little patch of the
// plate without each is laid in its box) and waved over it, so the plate is never touched and a repainted one is read
// again as it is. The plate is read once, while the game is idle, the first
// time its skyline is shown (until then it is drawn as it is).
const SKY = new WeakMap(); let skyShown = null;
// a job that reads the plate a slice at a time (it is a big picture) and hands back what it found
function skyScan(im, done) {
  const W = 1024, H = Math.min(256, im.height), N = W * H, found = [];
  let P = null, lab2, st, comp, id = 0, i0 = 0, band = 0;
  return () => {
    // the plate's top read a band of 64 rows at a time, then searched 8192 px at a time
    if (band * 64 < H) { const h = Math.min(64, H - band * 64); if (!P) { P = new Uint32Array(N); lab2 = new Int32Array(N); st = new Int32Array(N); comp = new Int32Array(N); } P.set(pixels(im, 0, band * 64, W, h).subarray(0, W * h), band * 64 * W); band++; return false; }
    for (const end = Math.min(N, i0 + 8192); i0 < end; i0++) {
      if (lab2[i0] || !(P[i0] >>> 24)) continue;
      id++; const col = P[i0]; let sp = 0, n = 0, x0 = W, y0 = H, x1 = -1, y1 = -1; st[sp++] = i0; lab2[i0] = id;
      while (sp) {
        const i = st[--sp], X = i % W, Y = (i / W) | 0; comp[n++] = i; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
        if (X > 0 && !lab2[i - 1] && P[i - 1] === col) { lab2[i - 1] = id; st[sp++] = i - 1; }
        if (X < W - 1 && !lab2[i + 1] && P[i + 1] === col) { lab2[i + 1] = id; st[sp++] = i + 1; }
        if (Y > 0 && !lab2[i - W] && P[i - W] === col) { lab2[i - W] = id; st[sp++] = i - W; }
        if (Y < H - 1 && !lab2[i + W] && P[i + W] === col) { lab2[i + W] = id; st[sp++] = i + W; }
      }
      const w = x1 - x0 + 1, h = y1 - y0 + 1; if (w < 8 || w > 40 || h < 3 || h > 14 || n < 20) continue;
      let edge = 0, clear = 0;
      for (let k = 0; k < n; k++) { const i = comp[k], X = i % W, Y = (i / W) | 0;
        for (const j of [X > 0 ? i - 1 : -1, X < W - 1 ? i + 1 : -1, Y > 0 ? i - W : -1, Y < H - 1 ? i + W : -1]) { if (j >= 0 && lab2[j] === id) continue; edge++; if (j < 0 || !(P[j] >>> 24)) clear++; } }
      if (clear < edge * 0.9) continue;
      const px = Array.from(comp.subarray(0, n)), body = new Set(px), fleck = [];
      // a fleck of the same cloth torn off its tail is the pennant's too, joined to it (the px between them filled in its
      // colour, so no lone px flies apart from it)
      for (let Y = Math.max(0, y0 - 3); Y <= Math.min(H - 1, y1 + 3); Y++) for (let X = Math.max(0, x0 - 3); X <= Math.min(W - 1, x1 + 3); X++) { const i = Y * W + X; if (lab2[i] !== id && P[i] === col) { lab2[i] = id; px.push(i); fleck.push(i); x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } }
      const all = new Set(px), touches = (i) => { const X = i % W, Y = (i / W) | 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && body.has((Y + dy) * W + X + dx)) return true; return false; };
      for (const i of fleck) {
        if (touches(i)) { body.add(i); continue; }
        let best = -1, bd = 1e9; const X = i % W, Y = (i / W) | 0; for (const j of body) { const d = Math.max(Math.abs((j % W) - X), Math.abs(((j / W) | 0) - Y)); if (d < bd) { bd = d; best = j; } }
        let x = X, y = Y; const tx = best % W, ty = (best / W) | 0;
        while (Math.max(Math.abs(tx - x), Math.abs(ty - y)) > 1) { x += Math.sign(tx - x); y += Math.sign(ty - y); const k = y * W + x; if (!all.has(k)) { all.add(k); px.push(k); } body.add(k); }
        body.add(i);
      }
      found.push({ px, col, r: [x0, y0, x1, y1] });
    }
    if (i0 < N) return false;
    if (!found.length) { done(null); return true; }
    const flags = [], patches = [];
    found.forEach((q, i) => {
      // the pennant cut out on a little picture of its own (its hoist is its deeper end: a pennant tapers to the fly), and
      // the plate in its box without it (a patch laid where it was)
      const [x0, y0, x1, y1] = q.r, w = x1 - x0 + 1, h = y1 - y0 + 1, p = new Uint32Array(w * h), m = new Uint8Array(w * h), u = new Uint32Array(w * h);
      for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) u[Y * w + X] = P[(y0 + Y) * W + x0 + X];
      for (const j of q.px) { const k = (((j / W) | 0) - y0) * w + (j % W) - x0; p[k] = q.col; m[k] = 1; u[k] = 0; }
      patches.push({ x: x0, y: y0, w, h, c: canvasFrom(u, w, h) });
      const depth = (X) => { let c = 0; for (let Y = 0; Y < h; Y++) c += m[Y * w + X]; return c; };
      const cq = clothOf(p, m, w, h, { k: 'fly', h: depth(0) >= depth(w - 1) ? 'L' : 'R', r: [0, 0, w - 1, h - 1], a: 1, lean: 1, rows: 1, id: 'skyline pennant ' + x0 + ',' + y0 }, (i * 7 + 3) % 97);
      const s = hashN(i * 31 + x0);
      flags.push({ q: cq, fw: cq.fw, fh: cq.fh, n: cq.n, x: x0 + cq.ox, y: y0 + cq.oy, tpf: 4.6 + s * 1.8, ph: s * cq.n, t: -1, w: 0.003 + s * 0.004, wp: s * 9, wind: 1, cell: 0, row: 0 });
    });
    done({ patches, flags });
    return true;
  };
}
function skyOf(im) {
  const S = SKY.get(im); if (S !== undefined) return S;
  if (!im.complete || !im.naturalWidth) return null;
  SKY.set(im, null); later(skyScan(im, (S) => SKY.set(im, S)));
  return null;
}
// one tile of a skyline at (X, Y) on the view: the plate's top as it is, or without its pennants and with them waving
export function skyTile(g, im, X, Y) {
  const S = calm() ? null : skyOf(im);
  if (!S || !(S.ok || (S.ok = S.flags.every((f) => f.q.ready)))) { g.drawImage(im, 0, 0, 1024, 256, X, Y, 1024, 256); return; }
  // the plate but where its pennants hang (clipped out), then the patches without them
  g.save(); g.beginPath(); g.rect(X, Y, 1024, 256); for (const p of S.patches) g.rect(X + p.x, Y + p.y, p.w, p.h); g.clip('evenodd');
  g.drawImage(im, 0, 0, 1024, 256, X, Y, 1024, 256); g.restore();
  for (const p of S.patches) g.drawImage(p.c, X + p.x, Y + p.y);
  const t = G.tick, L = S.flags; skyShown = S;
  for (let i = 0; i < L.length; i++) { const f = L[i];
    if (f.t !== t) advance(f, t, X + f.x);
    const x = X + f.x, y = Y + f.y; if (x > G.ww || x + f.fw < 0 || y > G.wh || y + f.fh < 0) continue;
    f.sx = x; f.sy = y;   // (where it was last shown, for the tools)
    g.drawImage(f.q.c, f.cell * f.fw, 0, f.fw, f.fh, x, y, f.fw, f.fh);
  }
}

// for the tools: every piece that can wave, and its frames built from a picture of it (tools/flag_sheets.mjs pieces)
export const flagKeys = () => Object.keys(SPECS);
export const cacheState = () => ({ entries: CACHE.size, held, budget: BUDGET });
export const skyPennants = () => skyShown;
export const framesOf = (key, im, sx = 0, sy = 0, w = im.width, h = im.height, flip = false, lean = 1) => { const F = flagOf(key, 'tool', SPECS[key], im, sx, sy, w, h, flip, lean); buildAll(); return F; };
