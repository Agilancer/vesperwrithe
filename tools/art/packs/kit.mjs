// The harness icons: every helm, piece of armour, scarf, pair of boots, ring and amulet in src/kit.js (and the scarves
// the road began with), painted at 16 x 16 from its parts and lit from the one light. A scarf's icon is worked in the same
// dyes, pattern and cloth as the scarf he wears (src/player.js scarfPx). One lazy atlas, kit_icons, frames k_<id>
// (top-left origin). The bake proves no two pictures are the same.
//
// Preview: node tools/art/packs/kit.mjs [slot] [out.png] [scale]
import { Img, Atlas, sheet, C, clamp } from '../px.mjs';
import { Frame, ribbon as rb, band } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { KIT, DYES, OLD_SCARF_LOOKS } from '../../../src/kit.js';
import { METAL, GEM, DYE, knob, bar } from '../arms_parts.mjs';

const { HERO, ARMS } = PAL;
const MAT = { ...METAL, linen: ARMS.linen, leather: HERO.leather, plum: ARMS.plum, teal: ARMS.teal, black: ARMS.ebony, ash: ARMS.ash, horn: ARMS.horn, cord: ARMS.linen, crimson: ARMS.crimson };
const ramp5 = (R) => (R.length === 5 ? R : [0, 1, 2, 3, 4].map((n) => R[Math.round((n * (R.length - 1)) / 4)]));
const dyeR = (k) => ramp5(PAL[DYES[k][0]][DYES[k][1]]);
// a flat shape lit from the upper left of its own bounds: mid tone, a lit rim on the side towards the light, a dark one away
function shape(L, pts, R, i = 2) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 || 1, ry = (y1 - y0) / 2 || 1;
  L.poly(pts, (x, y) => { const v = (-(x + 0.5 - cx) / rx) * 0.5 - ((y + 0.5 - cy) / ry) * 0.7; return R[clamp(i + (v > 0.45 ? 1 : v < -0.5 ? -1 : 0), 0, 4)]; });
}
const dome = (cx, cy, rx, ry, n = 10) => { const p = []; for (let i = 0; i <= n; i++) { const a = Math.PI + (i / n) * Math.PI; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; };
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

const HELM = (L, p) => {
  const M = MAT[p.metal], T = MAT[p.trim];
  switch (p.shape) {
    case 'kettle': shape(L, dome(8, 9, 4.5, 5), M); shape(L, rect(1.5, 9, 14.5, 11), M, 3); break;
    case 'barbute': shape(L, [...dome(8, 7, 5, 5), [13, 14], [3, 14]], M); break;
    case 'sallet': shape(L, [...dome(7.5, 8, 5, 5), [14.5, 12], [12, 12], [3, 11]], M); break;
    case 'bascinet': shape(L, [[8, 1.5], [12.5, 7], [12.5, 13], [3.5, 13], [3.5, 7]], M); break;
    case 'great': shape(L, rect(3, 2.5, 13, 14), M); bar(L, [3, 3], [13, 3], 1.4, M, 3); break;
    case 'coif': shape(L, [...dome(8, 8, 5, 5.5), [13, 14], [3, 14]], M, 1); for (let y = 4; y < 14; y += 2) for (let x = 4 + (y & 2 ? 1 : 0); x < 12; x += 2) L.px(x, y, M[3]); break;
    case 'hood': shape(L, [[8, 1.5], [13, 6], [13.5, 14], [2.5, 14], [3, 6]], MAT.plum); L.poly(dome(8, 11, 3, 3.6).concat([[11, 12], [5, 12]]), ARMS.ebony[1]); break;
    case 'crown': shape(L, [[2.5, 13], [2.5, 5], [5, 8], [8, 3.5], [11, 8], [13.5, 5], [13.5, 13]], M, 3); break;
    case 'circlet': bar(L, [2.5, 9.5], [13.5, 9.5], 2.2, M, 3); break;
    case 'morion': shape(L, dome(8, 10, 4, 5), M); shape(L, [[1, 9], [15, 9], [14, 11], [2, 11]], M, 3); shape(L, [[5, 5.5], [8, 1.5], [11, 5.5]], M, 3); break;
    case 'skull': shape(L, dome(8, 11, 5.5, 5), M); break;
    case 'spangen': shape(L, [[8, 2], [13, 8], [13, 12], [3, 12], [3, 8]], M); for (const x of [5, 8, 11]) L.line(x, 4, x, 11, T[3]); break;
  }
  const c = (x, y, col) => L.px(x, y, col);
  switch (p.detail) {
    case 'slit': L.hline(4, 12, 8, ARMS.ebony[0]); break;
    case 'cross': L.hline(4, 12, 8, ARMS.ebony[0]); L.vline(8, 6, 12, ARMS.ebony[0]); break;
    case 'nasal': bar(L, [8.5, 7], [8.5, 12.5], 1.6, T, 3); break;
    case 'horns': for (const s of [-1, 1]) rb(L, [[8 + s * 4, 6], [8 + s * 6.5, 3.5], [8 + s * 6.5, 0.8]], [2.2, 1.6, 0.6], band(ARMS.ivory, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); break;
    case 'wings': for (const s of [-1, 1]) { c(8 + s * 5, 4, T[3]); c(8 + s * 6, 3, T[3]); c(8 + s * 6, 4, T[2]); c(8 + s * 7, 2, T[4]); } break;
    case 'crest': bar(L, [5, 2.5], [11, 2.5], 1.6, T, 3); break;
    case 'rivets': for (const x of [4, 7, 10, 13]) c(x - 1, 11, T[4]); break;
  }
  if (p.plume !== 'none') { const D = DYE[p.plume]; rb(L, [[8, 3], [10, 1.2], [13.5, 1.6], [15, 4]], [2, 2.4, 2, 0.6], band(D, 2, { hi: 0.2, lo: 0.2 }), {}); }
};
const ARMOUR = (L, p) => {
  const M = MAT[p.metal], T = MAT[p.trim], body = [[3, 3], [6, 2], [10, 2], [13, 3], [13.5, 13], [2.5, 13]];
  switch (p.shape) {
    case 'jack': shape(L, body, M); for (const x of [5, 8, 11]) L.vline(x, 4, 12, M[1]); break;
    case 'mail': shape(L, body, M, 1); for (let y = 4; y < 13; y += 2) for (let x = 4 + (y & 2 ? 1 : 0); x < 13; x += 2) L.px(x, y, M[3]); break;
    case 'brig': shape(L, body, M); for (let y = 4; y < 13; y += 3) for (let x = 4; x < 13; x += 3) L.px(x, y, T[4]); break;
    case 'cuirass': shape(L, [[3, 3], [6, 2], [10, 2], [13, 3], [12.5, 11], [8, 13], [3.5, 11]], M); L.vline(8, 3, 11, M[4]); break;
    case 'scale': shape(L, body, M); for (let y = 4; y < 13; y += 2) for (let x = 3 + (y & 2 ? 1 : 0); x < 13; x += 2) L.px(x, y, M[1]); break;
    case 'lamellar': shape(L, body, M); for (let y = 4; y < 13; y += 2) L.hline(3, 13, y, M[1]); break;
    case 'robe': shape(L, [[4, 2], [12, 2], [14, 15], [2, 15]], M); L.vline(8, 3, 14, M[1]); break;
    case 'coat': shape(L, body, M); for (let y = 4; y < 13; y += 3) L.hline(3, 13, y, T[3]); break;
    case 'harness': shape(L, [[3, 3], [6, 2], [10, 2], [13, 3], [12.5, 11], [8, 13], [3.5, 11]], M); for (const s of [0, 1]) shape(L, s ? [[11, 2], [15, 3], [15, 7], [12, 6]] : [[5, 2], [1, 3], [1, 7], [4, 6]], M, 3); break;
    case 'tabard': shape(L, [[4, 2], [12, 2], [12.5, 14], [3.5, 14]], M); bar(L, [8, 4], [8, 12], 2, T, 3); bar(L, [5, 7], [11, 7], 2, T, 3); break;
  }
  switch (p.detail) {
    case 'belt': bar(L, [3, 10], [13, 10], 1.6, HERO.leather, 2); L.px(8, 10, T[4]); break;
    case 'cross': if (p.shape !== 'tabard') { L.vline(8, 4, 9, T[4]); L.hline(6, 10, 6, T[4]); } break;
    case 'studs': for (const x of [4, 12]) for (let y = 4; y < 12; y += 3) L.px(x, y, T[4]); break;
    case 'sash': rb(L, [[4, 3], [12, 12]], [1.6, 1.6], band(ARMS.crimson, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); break;
    case 'pauldrons': for (const x of [3, 13]) knob(L, [x, 3.5], 2, T, 2); break;
    case 'fauld': for (const x of [4, 7, 10]) shape(L, rect(x, 12, x + 2.6, 15), T, 2); break;
  }
};
// scarves: an S of cloth with the pattern and texture worked along it as the game draws the tails
function scarfIcon(L, look) {
  const S = dyeR(look.dye), A = dyeR(look.alt), pts = [[3, 2], [11, 3.5], [12, 7], [5, 8.5], [4, 12], [12, 13.5]], seg = [];
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k < n; k++) seg.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }
  const D = seg.length, w = 3;
  seg.forEach(([x, y], d) => { for (let j = 0; j < w; j++) {
    const lit = d < D * 0.2 || (d > D * 0.4 && d < D * 0.6) || d > D * 0.8, front = j === 0, back = j === w - 1; let R = S, col = null;
    switch (look.pattern) {
      case 'stripes': if (((d >> 1) & 3) === 0) R = A; break; case 'chevrons': if ((((d + Math.abs(2 * j - (w - 1))) >> 1) & 3) === 0) R = A; break; case 'checks': if (((d >> 1) + j) & 1) R = A; break;
      case 'ombre': if (d / D > 0.55 || (d / D > 0.35 && (d + j) & 1)) R = A; break; case 'embroidery': if ((d >= 5 && d < 8) || (D - d >= 4 && D - d < 7)) col = (d + j) & 1 ? A[4] : A[2]; break;
      case 'dotted': if ((front || back) && d % 3 === 0) col = A[3]; break; case 'knotted': if ((front || back) && d % 4 === 0) col = A[1]; break; case 'fringe': if (D - d < 3) { if (j & 1) continue; R = A; } break;
    }
    switch (look.texture) {
      case 'silk': if (!col && lit && j === 1 && d % 7 === 2) col = S[4]; break; case 'frayed': if (D - d < 4 && (j + d) % 3 === 0) continue; break;
      case 'beaded': if ((front || back) && d % 4 === 2) col = A[4]; break; case 'runes': if (j === 1 && d % 6 === 3) col = A[4]; break;
    }
    L.px(Math.round(x), Math.round(y) + j - 1, col || (front ? R[lit ? 3 : 1] : back ? R[lit ? 1 : 0] : R[lit ? 2 : 1]));
  } });
}
// Boots: a pair's picture is built like the pair (src/coat.js bootLookOf): how high it stands and how it is made (its shape),
// its stuff (dull early in the road, as on him), its hardware and second colour, the one more thing it carries, and what
// its tier adds (a cap, piping, a stone on a relic, a lit sole at the end); a set's pair in its livery. Side on, toe to the right.
import { LIVERY as BOOT_LIVERY } from '../../../src/kit.js';
import { BOOT_ICON, bootLookOf } from '../../../src/coat.js';
const BOOT_OF = new Map(Object.entries(KIT).filter(([, q]) => q.slot === 'boots').map(([id, q]) => [q.parts, [id, q]]));
const rampK = (key) => { const R = key.split('+').flatMap((q) => { const [g, m] = q.split('.'); return PAL[g === 'GARRISON' ? 'FOES_GARRISON' : g][m]; }), n = R.length; return [0, 1, 2, 3, 4].map((i) => (n > 5 ? R[Math.round((i * (n - 1)) / 4)] : R[Math.min(i, n - 1)])); };
const BOOT_TOP = { tall: 1, cavalier: 1, greave: 1, sabaton: 1, cop: 1, fur: 1, chausse: 1, wrapped: 2, spats: 2, sandal: 2, hunter: 3, buskin: 4, boot: 5, poulaine: 7, shoe: 9, clog: 10 };
const BOOTS = (L, p) => {
  const [id, it] = BOOT_OF.get(p) || ['', { tier: 0 }], tier = it.tier, V = it.set ? BOOT_LIVERY[it.set] : null, B = BOOT_ICON, plated = B.PLATED.has(p.shape), look = id ? bootLookOf(id) : null, SG = B.SIGNED[id];
  const M = rampK(V ? V.hide : (tier < 8 && !(SG && SG.pale) && B.MUTED[p.metal]) || B.METAL[p.metal]), T = rampK(V ? V.metal : B.TRIM[p.trim]), TC = rampK(V ? V.second : B.TCLOTH[p.trim]), U = rampK(V ? V.hide : 'HERO.leather'), H = rampK('HERO.trouser'), F = rampK(V ? V.second : B.FUR[p.trim]), W = rampK('ENV.wood'), IV = rampK('ARMS.ivory');
  const G = SG && SG.grade ? SG.grade.map(rampK) : null, top = BOOT_TOP[p.shape], toe = p.shape === 'poulaine' ? 15 : 13, rich = tier >= 11, s = p.shape, flare = s === 'cavalier' || s === 'fur' || s === 'cop';
  // the leg and the foot: a shaft six wide that narrows at the ankle, a foot to the toe, the sole under it
  const span = (y) => (y <= top + 2 && flare && y >= top ? [3, 10] : y <= 7 ? [4, 9] : y <= 10 ? [5, 9] : y === 11 ? [5, 11] : y === 12 ? [4, toe - 1] : [4, toe]), leg = Math.max(1, top - 2), on = (x, y) => y >= leg && y <= 13 && x >= span(y)[0] && x <= span(y)[1];   // (of the hose above a low pair, only a stub is shown: the picture is of the pair)
  const lit = (x, y) => (y >= 11 ? (x >= toe - 2 && y < 13 ? 3 : 2) : x >= 8 ? 3 : x <= 5 ? 1 : 2), P = (x, y, R, d = 0) => { if (on(x, y)) L.px(x, y, R[clamp(lit(x, y) + d, 0, 4)]); };
  const rows = (y0, y1, R, d = 0, x0 = 0, x1 = 15) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) P(x, y, typeof R === 'function' ? R(y) : R, d); };
  const main = G ? (y) => G[y >= 9 ? 2 : y >= 5 ? 1 : 0] : M;
  rows(1, 13, H, -1); rows(top, 13, main); for (let x = 4; x <= toe; x++) L.px(x, 14, (s === 'clog' ? W : M)[s === 'clog' ? (x >= 7 && x <= 9 ? 0 : 2) : 0]);
  switch (s) {
    case 'tall': rows(top, top + 1, main, 1); rows(top + 2, top + 2, main, -1); break;
    case 'boot': case 'shoe': rows(top, top, main, 1); break;
    case 'greave': rows(top, top + 1, main, 1); rows(top + 2, 10, U, 0, 4, 5); rows(11, 13, U); if (tier >= 6) rows(11, 13, main, 1, toe - 2, toe); break;
    case 'sabaton': rows(top, top + 1, main, 1); for (let y = top + 2; y <= 10; y += 4) { rows(y, y, main, -2); rows(y + 1, y + 1, main, 1); } for (const x of [7, 10]) rows(11, 13, main, -2, x, x); break;
    case 'sandal': rows(top, 10, H, -1); for (const y of [4, 7, 10]) rows(y, y, M); rows(top + 1, 10, M, 0, 9, 9); rows(11, 13, H, -1); for (const [a, b2] of [[4, 5], [8, 8], [11, 11]]) rows(11, 13, M, 0, a, b2); break;
    case 'wrapped': for (let y = top; y <= 10; y++) for (let x = 4; x <= 9; x++) if ((y + ((x - 4) >> 1)) % 3 === 0) P(x, y, M, -1); rows(top, top, TC); break;
    case 'poulaine': rows(11, 13, T, 0, toe - 3, toe); for (const x of [6, 7]) P(x, top, H, -1); for (const x of [4, 5, 8, 9]) P(x, top, M, 1); break;
    case 'cavalier': rows(top, top + 3, rich || tier >= 8 || V ? TC : main, rich || tier >= 8 || V ? 0 : 1); rows(top, top, rich || tier >= 8 || V ? TC : main, 1); rows(top + 4, top + 4, main, -1); break;
    case 'hunter': rows(top, top, main, 1); for (let y = top + 1; y <= 10; y++) P(9, y, y & 1 ? TC : M, y & 1 ? 1 : -2); rows(13, 13, main, 1, 6, toe); break;
    case 'spats': rows(top, 11, TC); rows(12, 13, TC, 0, 4, 9); rows(top, top, TC, 1); for (let y = top + 1; y <= 10; y += 2) P(7, y, M, -1); break;
    case 'cop': rows(top, top + 2, T); rows(top, top, T, 1); rows(top + 3, top + 3, T, -2); rows(top + 4, 8, T, 0, 8, 9); rows(10, 10, T); if (tier >= 4) rows(11, 13, T, 0, toe - 2, toe); break;
    case 'clog': rows(13, 13, W, 1); rows(top, top, TC); break;
    case 'fur': rows(top, top + 2, F, 1); for (const x of [3, 4, 7, 8]) P(x, top + 3, F); for (const y of [7, 9]) rows(y, y, main, -1); break;
    case 'buskin': for (const x of [6, 7]) P(x, top, H, -1); rows(top + 1, 10, TC, -1, 8, 9); for (let y = top + 2; y <= 10; y += 2) rows(y, y, T, 1, 8, 9); break;
    case 'chausse': for (let y = top; y <= 13; y++) for (let x = 4; x <= toe; x++) if (((x + 2 * (y & 1)) & 3) >= 2) P(x, y, typeof main === 'function' ? main(y) : main, -1); rows(top + 1, top + 1, U); break;
  }
  const hard = plated || s === 'cop', laced = s === 'hunter' || s === 'buskin' || s === 'sandal';
  switch (p.detail) {
    case 'buckle': rows(10, 10, U, -1, 5, 7); L.px(8, 10, T[4]); L.px(9, 10, T[3]); L.px(8, 9, T[3]); L.px(9, 9, T[2]); break;
    case 'spur': L.px(3, 12, T[3]); L.px(2, 12, T[4]); L.px(1, 11, T[4]); L.px(1, 13, T[2]); break;
    case 'cuff': if (top >= 9) rows(leg, leg, TC, 1); else { rows(top, top + 1, TC); rows(top, top, TC, 1); rows(top + 2, top + 2, TC, -2); } break;
    case 'laces': if (top >= 9) { rows(top - 1, top + 1, TC, 0, 8, 9); } else if (hard) { for (let y = top + 2; y <= 9; y += 3) { P(7, y, T, 1); P(7, y + 1, T, -1); } } else if (!laced) for (let y = top + 1; y <= 10; y++) { P(y & 1 ? 7 : 8, y, TC, 2); P(y & 1 ? 8 : 9, y, TC, 2); } break;
    case 'studs': for (const x of [4, 5, toe - 1, toe]) L.px(x, 14, T[3]); break;
    case 'wing': for (const [x, y, k] of [[4, 10, 4], [3, 9, 4], [2, 8, 4], [1, 7, 4], [4, 11, 2], [3, 10, 2], [2, 9, 2], [3, 11, 4], [2, 10, 4]]) L.px(x, y, IV[k]); break;
    case 'bands': for (const y of [5, 8]) if (y > top) rows(y, y, T); break;
    case 'tassel': if (top < 9) { L.px(10, top + 1, T[4]); L.px(10, top + 2, TC[4]); L.px(10, top + 3, TC[2]); L.px(11, top + 2, TC[3]); } break;
    case 'buttons': if (top >= 9) { P(7, top, T, 2); P(7, top + 1, T, 0); } else for (let y = Math.max(top + 1, 3); y <= 9; y += 3) { P(7, y, T, 2); P(7, y + 1, T, 0); } break;
    case 'chain': for (let x = 5; x <= 9; x++) { L.px(x, 9, T[((x - 5) >> 1) & 1 ? 1 : 4]); L.px(x, 10, T[((x - 5) >> 1) & 1 ? 4 : 1]); } break;
    case 'lace': if (top < 9) { rows(Math.max(1, top - 1), top, IV); for (const x of [4, 5, 8, 9]) P(x, top + 1, IV, -1); } break;
    case 'redheel': for (const [x, y] of [[4, 13], [5, 13], [4, 14], [5, 14]]) L.px(x, y, ARMS.crimson[y === 14 ? 2 : 3]); break;
    case 'stitch': if (top >= 9) rows(13, 13, TC, 1, 6, toe); else rows(top + 1, 10, main, -1, 7, 7); break;
  }
  if (V) { const CW = it.set === 'widow' ? rampK(V.cloth) : TC, one = it.set === 'rookery'; if (top >= 9) rows(leg, leg, CW, 1); else { if (!one) rows(top, top, tier >= 8 ? T : CW, 1); rows(top + 1, top + 1, CW); if (it.set === 'vigil' || it.set === 'widow' || it.set === 'founder') rows(top + 2, top + 2, T); } if (tier >= 6 && top <= 5) { L.px(6, top + 4, T[4]); L.px(7, top + 4, T[4]); L.px(6, top + 5, T[3]); } if (tier >= 6) rows(11, 13, T, 0, toe - 1, toe); if (it.set === 'sexton') for (const x of [4, 5, toe - 1, toe]) L.px(x, 14, T[3]); if (one) for (let x = 5; x <= 9; x++) L.px(x, 10, T[((x - 5) >> 1) & 1 ? 4 : 1]); }
  else {
    if (tier >= 5 && !['poulaine', 'sandal', 'clog', 'spats', 'sabaton', 'chausse', 'cop', 'greave'].includes(s)) rows(11, 13, rich ? T : main, rich ? 0 : 1, toe - 2, toe);
    if (tier >= 8) rows(top, top, rich ? T : TC, 1);
    if (tier >= 15) { rows(top, top, T, 1); rows(top + 1, top + 1, TC); for (const x of [4, 5, 8, 9]) P(x, top + 1, T, 0); }
    if (tier === 12 && top <= 4) { L.px(7, 6, T[4]); L.px(6, 7, T[3]); L.px(7, 7, T[4]); L.px(8, 7, T[3]); L.px(7, 8, T[3]); } else if (tier === 13) { for (const y of [6, 9]) if (y > top) rows(y, y, T, 0, 6, 9); } else if (tier === 14) rows(top + 2, 10, TC, 0, 4, 5);
  }
  if (it.rare) { rows(top + 1, top + 1, TC); L.px(7, top + 1, GEM.ruby[2]); L.px(8, top + 1, GEM.ruby[4]); }
  if (look && look.sole) { const S = rampK(look.sole); for (let x = 4; x <= toe; x++) L.px(x, 14, S[x % 3 === 0 ? 4 : 3]); }
};
const RING = (L, p) => {
  const M = MAT[p.metal], G = GEM[p.gem];
  L.ellipse(8, 9.5, 5, 4.4, (x, y) => { const d = Math.hypot((x + 0.5 - 8) / 5, (y + 0.5 - 9.5) / 4.4); return d > 0.62 ? M[y < 9 ? (x < 8 ? 4 : 3) : 2] : 0; });
  if (p.setting === 'twist') for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; L.px(Math.round(8 + Math.cos(t) * 4.2), Math.round(9.5 + Math.sin(t) * 3.7), M[a & 1 ? 1 : 4]); }
  if (p.setting === 'double') L.ellipse(8, 11, 4, 3, (x, y) => { const d = Math.hypot((x + 0.5 - 8) / 4, (y + 0.5 - 11) / 3); return d > 0.7 ? M[3] : 0; });
  const gem = (x, y, r) => { if (G) knob(L, [x, y], r, G, 3); };
  switch (p.setting) {
    case 'solitaire': bar(L, [6.5, 5], [9.5, 5], 1.2, M, 3); gem(8, 3.5, 2); break;
    case 'cluster': gem(6, 4.5, 1.3); gem(10, 4.5, 1.3); gem(8, 3, 1.4); break;
    case 'signet': shape(L, rect(5, 3, 11, 6.5), M, 3); if (G) L.px(8, 4, G[4]); else L.px(8, 4, M[0]); break;
    case 'claw': for (const x of [5.5, 10.5]) L.px(x, 4, M[4]); gem(8, 4, 2); break;
    case 'bezel': knob(L, [8, 4.5], 2.4, M, 3); gem(8, 4.5, 1.4); break;
    case 'band': if (G) { L.px(7, 6, G[3]); L.px(9, 6, G[3]); L.px(8, 6, G[4]); } else L.hline(6, 10, 6, M[4]); break;
    case 'twist': gem(8, 5.5, 1.4); break; case 'double': gem(8, 5.5, 1.6); break;
  }
};
const AMULET = (L, p) => {
  const M = MAT[p.metal], Ch = MAT[p.chain], G = GEM[p.gem];
  for (let a = 0; a <= 14; a++) { const t = (a / 14) * Math.PI; L.px(Math.round(8 - Math.cos(t) * 6.5), Math.round(1 + Math.sin(t) * 6), Ch[a & 1 ? 2 : 4]); }
  const c = [8, 10.5];
  switch (p.pendant) {
    case 'disc': knob(L, c, 3.6, M, 2); break; case 'tear': shape(L, [[8, 6], [11.5, 11], [8, 14.5], [4.5, 11]], M); break;
    case 'star': for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; rb(L, [c, [c[0] + Math.cos(a) * 4, c[1] + Math.sin(a) * 4]], [2.4, 0.6], band(M, 3, { hi: 0.2, lo: 0.2 }), { flat: true }); } break;
    case 'moon': L.ellipse(c[0], c[1], 3.8, 3.8, (x, y) => (Math.hypot(x + 0.5 - c[0] - 1.8, y + 0.5 - c[1] + 0.8) > 3 ? M[x < 8 ? 3 : 2] : 0)); break;
    case 'cross': bar(L, [8, 6.5], [8, 15], 2, M, 3); bar(L, [5, 9], [11, 9], 2, M, 2); break;
    case 'eye': rb(L, [[4, 10.5], [8, 10.5], [12, 10.5]], [0.8, 4.4, 0.8], band(M, 3, { hi: 0.2, lo: 0.2 }), { flat: true }); break;
    case 'key': bar(L, [8, 7], [8, 15], 1.4, M, 3); knob(L, [8, 7.5], 1.8, M, 3); L.px(9, 13, M[3]); L.px(9, 14, M[3]); break;
    case 'skull': knob(L, [8, 10], 3.2, ARMS.ivory, 3); L.px(7, 10, ARMS.ebony[0]); L.px(9, 10, ARMS.ebony[0]); L.hline(7, 9, 13, ARMS.ivory[2]); break;
    case 'heart': for (const s of [-1, 1]) knob(L, [8 + s * 1.6, 9.5], 2, M, 3); shape(L, [[5, 10], [11, 10], [8, 14]], M, 2); break;
    case 'sun': for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; L.px(Math.round(c[0] + Math.cos(a) * 4.4), Math.round(c[1] + Math.sin(a) * 4.4), M[4]); } knob(L, c, 2.8, M, 2); break;
  }
  if (G) knob(L, p.pendant === 'eye' ? [8, 10.5] : p.pendant === 'cross' ? [8, 9] : p.pendant === 'key' ? [8, 7.5] : c, p.pendant === 'disc' || p.pendant === 'sun' ? 1.6 : 1.1, G, 3);
};
const PAINT = { helm: HELM, armour: ARMOUR, boots: BOOTS, ring: RING, amulet: AMULET };
export function kitIcon(piece) {
  const F = new Frame(16, 16, 0, 0);
  F.part((L) => { if (piece.look) scarfIcon(L, piece.look); else PAINT[piece.slot](L, piece.parts); });
  F.finish({ selout: false }); return F.img;
}
const ALL = () => ({ ...Object.fromEntries(Object.entries(OLD_SCARF_LOOKS).map(([id, look]) => [id, { slot: 'scarf', look }])), ...KIT });
export function bakePack() {
  const atlas = new Atlas(1024), seen = new Map();
  for (const [id, piece] of Object.entries(ALL())) {
    const img = kitIcon(piece), h = Buffer.from(img.d.buffer).toString('base64');
    if (seen.has(h)) throw new Error(`the icons of ${id} and ${seen.get(h)} are the same picture`); seen.set(h, id);
    atlas.add(`k_${id}`, img, { ox: 0, oy: 0 });
  }
  const names = new Set(Object.values(KIT).map((p) => p.name)); if (names.size !== Object.keys(KIT).length) throw new Error('two pieces share a name');
  console.log(`kit: ${seen.size} pieces, every icon its own picture`);
  return [{ name: 'kit_icons', atlas, meta: {} }];
}
if (process.argv[1] && process.argv[1].endsWith('packs/kit.mjs')) {
  const slot = process.argv[2] || '', out = process.argv[3] || '/tmp/out/kit.png', sc = +(process.argv[4] || 4);
  const list = Object.entries(ALL()).filter(([, p]) => !slot || p.slot === slot).map(([, p]) => { const img = new Img(18, 18); img.blit(kitIcon(p), 1, 1); return { img, ox: 0, oy: 0 }; });
  sheet(list, { cols: 20, cell: [18, 18], origin: [0, 0] }).save(out, sc); console.log(list.length, '->', out);
}
