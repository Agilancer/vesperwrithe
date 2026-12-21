// The harness icons: every helm, piece of armour, scarf, pair of boots, ring and amulet in src/kit.js (and the scarves
// the road began with), painted at 16 x 16 from its parts and lit from the one light. A scarf's icon is the scarf he wears,
// drawn by the game's own painter (src/scarf.js): its cut, pattern, cloth and mark. One lazy atlas, kit_icons, frames k_<id>
// (top-left origin). The bake proves no two pictures are the same.
//
// Preview: node tools/art/packs/kit.mjs [slot] [out.png] [scale]
import { Img, Atlas, sheet, C, clamp } from '../px.mjs';
import { Frame, ribbon as rb, band } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { KIT, DYES, OLD_SCARF_LOOKS } from '../../../src/kit.js';
import { METAL, GEM, DYE, knob, bar } from '../arms_parts.mjs';
import { scarfLookOf, drawTail } from '../../../src/scarf.js';

const { HERO, ARMS } = PAL;
const MAT = { ...METAL, linen: ARMS.linen, leather: HERO.leather, plum: ARMS.plum, teal: ARMS.teal, black: ARMS.ebony, ash: ARMS.ash, horn: ARMS.horn, cord: ARMS.linen, crimson: ARMS.crimson };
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
// scarves: the scarf itself, as the game's painter draws it on him (src/scarf.js scarfLookOf with its icon's cut: a
// tail four pixels wide at most), laid in an S from the knot at the top: its cut and how it ends, its pattern, its cloth,
// what its tier makes of them, a set's mark. The master ramps are handed to it as the game has them (assets/art.json).
const hexOf = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const HEXPAL = Object.fromEntries(Object.entries({ HERO: PAL.HERO, ARMS: PAL.ARMS, ENV: PAL.ENV, FOLK: PAL.FOLK, GARRISON: PAL.FOES_GARRISON, ZOMBIE: PAL.ZOMBIE }).map(([g, o]) => [g, Object.fromEntries(Object.entries(o).filter(([, v]) => Array.isArray(v) && v.every((c) => typeof c === 'number')).map(([k, v]) => [k, v.map(hexOf)]))]));
const S_PATH = [[2, 3], [11, 3], [13, 5.5], [11, 8], [4, 8], [2.5, 10.5], [4, 13], [15, 13]];   // folded: three level runs, the middle one turned over
const S_NODES = (() => { const out = []; let i = 0, a = S_PATH[0], left = 0; out.push({ x: a[0], y: a[1] }); let at = [...a];
  while (out.length < 13 && i + 1 < S_PATH.length) { const b = S_PATH[i + 1], d = Math.hypot(b[0] - at[0], b[1] - at[1]); if (d < 3 - left) { left += d; at = [...b]; i++; continue; } const k = (3 - left) / d; at = [at[0] + (b[0] - at[0]) * k, at[1] + (b[1] - at[1]) * k]; left = 0; out.push({ x: at[0], y: at[1] }); }
  return out; })();
const SCARF_IDS = new Map(Object.entries(KIT).map(([id, p]) => [p, id]));
function scarfIcon(L, piece) {
  const id = SCARF_IDS.get(piece) || (Object.entries(OLD_SCARF_LOOKS).find(([, l]) => l === piece.look) || [])[0] || 'scarf';
  let look = scarfLookOf(id, piece, HEXPAL, true); if (look.own) look = scarfLookOf(id, { ...piece, look: { ...piece.look, cut: 'scarf' } }, HEXPAL, true);   // his own purple scarf, as any other is drawn
  drawTail({ fillStyle: '#000000', fillRect(x, y, w, h) { L.rect(x, y, w, h, C(this.fillStyle)); } }, S_NODES, 0, 0, 1, look, 0, 40, true);
}
const BOOTS = (L, p) => {
  const M = MAT[p.metal], T = MAT[p.trim], top = { shoe: 9, boot: 5, tall: 1.5, greave: 1.5, sabaton: 6, sandal: 8, wrapped: 3, poulaine: 8 }[p.shape], toe = p.shape === 'poulaine' ? 15.5 : p.shape === 'sabaton' ? 14.5 : 13;
  shape(L, [[5, top], [9.5, top], [9.5, 10], [toe, 12], [toe, 14.5], [3.5, 14.5], [4, 11]], M);
  if (p.shape === 'greave' || p.shape === 'sabaton') for (let y = Math.ceil(top) + 2; y < 14; y += 2) L.hline(4, 9, y, M[1]);
  if (p.shape === 'sandal') { L.poly(rect(5, top + 1, 9.5, 12), 0); for (const y of [9, 11, 13]) L.hline(4, 12, y, M[3]); }
  if (p.shape === 'wrapped') for (let y = top + 1; y < 12; y += 2) L.hline(5, 9, y, ARMS.linen[3]);
  bar(L, [3.5, 14.5], [toe, 14.5], 1.2, HERO.leather, 1);
  switch (p.detail) {
    case 'buckle': L.px(7, 11, T[4]); L.px(8, 11, T[3]); break; case 'spur': L.px(3, 12, T[4]); L.px(2, 12, T[3]); L.px(1, 11, T[4]); break;
    case 'cuff': bar(L, [4.5, top + 0.6], [10, top + 0.6], 1.8, T, 3); break; case 'laces': for (let y = top + 1; y < 11; y += 2) L.px(9, y, ARMS.linen[4]); break;
    case 'studs': for (let x = 5; x < 12; x += 2) L.px(x, 13, T[4]); break; case 'wing': L.px(4, top + 1, T[4]); L.px(3, top, T[3]); L.px(3, top + 2, T[3]); break;
  }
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
  F.part((L) => { if (piece.look) scarfIcon(L, piece); else PAINT[piece.slot](L, piece.parts); });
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
