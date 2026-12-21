// Where a district's landmark plate hangs in a room (src/landmarks.js paints it): which bay each map cell takes, the
// pieces it sets against the back wall (windows, roses, the crown niche, standards, pillars), and where each finally
// stands once the room's stairs are laid. Pure data, like the rooms (node reads it too): the stair planner keeps its
// flights off a window (src/castle.js, src/stairs.js), and a piece a flight would still cross is moved along its bay to
// clear wall, or left out. A window is never sliced by a stair.
import { commissions } from './districts.js';
import { T, TILE } from './rooms.js';

export const open = (r) => r.outdoor || (r.par?.length && !r.fog && !r.walls?.length);
export const phase = (id) => [...id].reduce((v, c) => (v * 31 + c.charCodeAt(0)) >>> 0, 0);
export const exposed = (r) => ['ramparts_7v', 'ramparts_88', 'ramparts_7y', 'ramparts_7z', 'ramparts_85', 'ramparts_82', 'ramparts_8h'].includes(r.id);
export function bayOf(r, i, j) {
  const score = commissions[r.theme][5], q = phase(r.id) + i * 3 + j * 5;
  if (commissions[r.theme][3] === 'studio') {
    const fit = commissions[r.theme][8]?.[r.id.split('_')[1]]?.[i];
    if (fit != null) return +fit;
    if (r.inner && !r.kit) return j === r.ch - 1 ? 6 : 5;
    const solo = commissions[r.theme][6];
    if (j === r.ch - 1 && i === Math.floor(r.cw / 2) && r.id === r.theme + '_' + solo) return 1;
    if (r.kind === 'boss') return i % 2 ? 3 : 2;
    if (r.kind === 'save' || r.kind === 'warp' || r.kind === 'relic') return q % 2 ? 0 : 2;
    if (r.kind === 'secret') return q % 2 ? 6 : 7;
    if (j < r.ch - 1) return q % 2 ? 5 : 3;
    return +score[q % score.length];
  }
  if (r.theme === 'spire') {
    if (r.kind === 'secret' || r.kind === 'relic') return 5;
    if (r.id === 'spire_a3') return i === 1 ? 1 : 2;
    if (r.id === 'spire_9s') return i === 0 ? 2 : 5;
    if (r.id === 'spire_9n') return i === 0 ? 3 : 0;
  }
  if (r.theme === 'keep') {
    if (r.id === 'keep_9b' && i === 1) return 5;
    if (r.id === 'keep_97') return 2;
    if (r.id === 'keep_93' || r.id === 'keep_9l') return i === 0 ? 1 : 3;
    if (r.id === 'keep_9c') return [[3, 0, 3], [0, 2, 5]][j][i];
    if (r.kind === 'secret') return 5;
  }
  const choice = +score[q % score.length];
  if (r.ch > 1 && j < r.ch - 1) return (q % 3 === 0) ? 2 : 5;
  if (r.theme === 'spire' && (choice === 1 || choice === 4)) return 3;
  return (choice === 1 || choice === 4) && (r.kind === 'warp' || r.kind === 'save' || r.kind === 'relic' || i > 0) ? 0 : choice;
}
const BARBICAN = { 2: 3, 4: 2, 5: 0, 6: 0, 7: 3, 8: 1, 9: 0, a: 3, b: 0, d: 0, e: 5, f: 2, g: 3, h: 0, i: 5, j: 5 };
export const modeOf = (r, i, j) => (r.theme === 'barbican' ? (r.id.split('_')[1] === 'c' ? (i === 0 ? 1 : 3) : BARBICAN[r.id.split('_')[1]]) : bayOf(r, i, j));
// cells whose pieces furnish() draws by hand (a vent, a loft's louvre, a single-height wall bay)
export const handBay = (r, mode) => ['chainmarket_k', 'chainmarket_m', 'cinder_m', 'cinder_o', 'rookeries_d', 'rookeries_f', 'rookeries_h'].includes(r.id) || mode === 11;

// The plate's pieces by kind: their size (px) and where on the plate (a: the column; b is 256 for all) each is cut from
// (a standard has two hangings, 736 and 832; a window's bay is 320, a rose's 480)
export const PIECES = { standard: [96, 202, 736], window: [160, 256, 320], rose: [160, 256, 480], 'crown niche': [320, 288, 0], pillar: [64, 288, 640] };
// A room edited by hand (src/roomedits.js plate) holds its own list of pieces, r.plate [{ k, x, y, a?, sill?, lancet?, inner? }]
// (x, y: the top left, px); each is laid in the cell its middle stands in, as it is, never moved off a stair.
const ownCell = (r, q, i, j) => { const [w, h] = PIECES[q.k] || [0, 0]; return Math.max(0, Math.min(r.cw - 1, Math.floor((q.x + w / 2) / 640))) === i && Math.max(0, Math.min(r.ch - 1, Math.floor((q.y + h / 2) / 400))) === j; };
export const ownPieces = (r, i, j) => (r.plate || []).filter((q) => q && PIECES[q.k] && ownCell(r, q, i, j)).map((q) => { const [w, h, a] = PIECES[q.k]; return { ...q, w, h, a: q.a ?? a, b: 256 }; });
// A grand stair's pieces (src/castle.js grandStair), as src/landmarks.js furnish lays them: on its first floor the crown
// niche on its corbel (the spire: a window on a sill) and two standards; on each floor over it a window or a rose over the
// gallery and a standard opposite (the spire: on every other floor).
export function grandPieces(r) {
  const out = [], high = r.theme === 'spire', flip = r.grandStair === 'W';
  const put = (k, x, y, o) => { const [w, h, a] = PIECES[k]; out.push({ k, x, y, w, h, a, b: 256, ...o }); };
  for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) {
    const x = 640 * i, y = 400 * j, bottom = y + 368, center = x + 320, side = (u, w) => x + (flip ? 640 - u - w : u);
    if (j === 0 && high) put('window', center - 80, bottom - 256, { sill: true });
    else if (j === 0) put('crown niche', center - 160, bottom - 48 - 288, { corbel: true });
    else { const gx = side(high ? 416 : 464, 160), gy = y + 144, rose = (j + (high ? 0 : 1)) % 2; put(rose ? 'rose' : 'window', gx, gy - 256, high ? { sill: true } : {}); }
    if (!high || j === 0) put('standard', x + 60, y + 30, { a: j % 2 ? 832 : 736 });
    else if (j % 2) put('standard', side(56, 96), y + 10, { a: 832 });
    if (j === 0) put('standard', x + 475, y + 30);
  }
  return out;
}
// The pieces the plate sets in cell (i, j), where its bay puts them: { k, x, y, w, h, a, b } (px; a, b: where on the
// plate), lancet: a punched-through window, sill: a stone sill under it. The grand stair's bays are its own.
export function cellPieces(r, i, j) {
  const spec = commissions[r.theme]; if (!spec || open(r)) return [];
  if (r.plateSet) return ownPieces(r, i, j);
  if (r.grandStair) return [];   // (its bays are its own: grandPieces)
  const custom = spec[3] === 'studio', high = r.theme === 'spire', outside = exposed(r), seed = phase(r.id);
  const x = 640 * i, y = 400 * j, mode = modeOf(r, i, j);
  if (mode === 9 || (outside && mode !== 1)) return [];
  const bottom = y + 368, center = x + 320, low = r.kind === 'save' || r.kind === 'warp' || r.kind === 'relic', out = [];
  const strip = (k, X, Y, a, w, h, o) => out.push({ k, x: X, y: Y, w, h, a, b: 256, ...o });
  // a hand-built room may set a cell's pieces itself (r.plateHand['i,j'], from its area file): [kind, centre column,
  // row]: a bay ('window', 'rose') stands on that row, a 'standard' hangs from it (its hanging: 736 or 832, the other)
  const hand = r.plateHand?.[i + ',' + j];
  if (hand) { for (const [k, cx, row, a] of hand) if (k === 'standard') strip(k, cx * TILE - 48, row * TILE, a || 736, 96, 202); else strip(k, cx * TILE - 80, row * TILE - 256, k === 'rose' ? 480 : 320, 160, 256); return out; }
  if (r.inner && !custom) { if ((seed + j) % 3 !== 0) { const top = y + 72 + (seed % 3) * 17, b = (seed + j) % 2 === 0; strip(b ? 'rose' : 'window', center - 80, top, b ? 480 : 320, 160, 256, { sill: high, inner: true }); } return out; }
  if (j + 1 < r.ch) { if (mode !== 5) { strip('standard', x + 72, y + 30, 736, 96, 202); strip('standard', x + 472, y + 30, 832, 96, 202); } return out; }
  const bay = (at, b) => strip(b ? 'rose' : 'window', at - 80, bottom - 256, b ? 480 : 320, 160, 256, { lancet: !b && !!spec[9] });
  const banner = (at, b) => {   // the standard hangs in the bay beside the open stair
    if (r.longStair && at === center && j === 1 && Math.floor(r.longStair.x / 40) === i) at += r.longStair.d * (r.theme === 'spire' ? 94 : 142);
    strip('standard', at - 48, y + 42, b ? 832 : 736, 96, 202); };
  const shrine = () => strip('crown niche', center - 160, bottom - 288, 0, 320, 288);
  const pillar = (at) => { if (custom && r.feats?.some((f) => f.k === 'col' && Math.abs(f.x - at) < 64 && f.y1 > y && f.y0 < bottom)) return; strip('pillar', at - 32, bottom - 288, 640, 64, 288); };
  if (custom) {
    if (handBay(r, mode)) return out;
    if (mode === 12) { bay(x + 185, 1); bay(x + 455, 1); return out; }
    if (mode === 10) { for (const u of [188, 446]) strip('standard', x + u - 48, y + 16, 832, 96, 202); return out; }
    if (mode === 1) { shrine(); if (!r.kit) { pillar(x + 78); pillar(x + 562); } }
    if (mode === 0) { pillar(x + 113); pillar(x + 527); if (!r.kit) banner(center, 1); }
    if (mode === 2) { bay(x + 163, 0); bay(x + 477, 0); }
    if (mode === 3) { banner(x + 158, 0); banner(x + 482, 1); bay(center, 1); }
    if (mode === 5) banner(center + (seed % 2 ? 140 : -140), 1);
    if (mode === 6) bay(center, 0);
    if (mode === 7) bay(center, 1);
    if (mode === 8) { pillar(center); banner(x + 144, 0); banner(x + 496, 0); }
    return out;
  }
  if (mode === 5) return out;
  if (low && mode === 2) { bay(x + 154, 0); bay(x + 486, 0); banner(center, 0); }
  else if (mode === 1) { shrine(); pillar(x + 122); pillar(x + 518); }
  else if (mode === 2) { bay(x + 144, 0); bay(center, 1); bay(x + 496, 0); }
  else if (mode === 3) { bay(x + 208, 1); bay(x + 432, 1); banner(center, 0); }
  else if (mode === 4) { banner(x + 125, 1); shrine(); banner(x + 515, 1); }
  else { pillar(x + 140); pillar(x + 500); banner(center, 1); }
  return out;
}
// the tiles a flight's step may not stand in, for a piece to stay clear of its treads, its string and its rail (a step
// in row y draws from a row under it to two and a quarter over it)
export const keepOf = (p) => [Math.floor(p.x / TILE), Math.floor(p.y / TILE) - 1, Math.floor((p.x + p.w - 1) / TILE), Math.floor((p.y + p.h - 1) / TILE) + 2];
export const plateKeeps = (r, i, j) => cellPieces(r, i, j).filter((p) => p.k !== 'pillar').map(keepOf);

// does a flight of the room cross box p (px)? its steps, string and rail as drawn
const slopeAt = (r, x, y) => { const t = r.at(x, y); return t === T.UP || t === T.DOWN; };
export function crossed(r, p, m = 4) {
  const c0 = Math.max(0, Math.floor((p.x + m) / TILE)), c1 = Math.min(r.w - 1, Math.floor((p.x + p.w - m - 1) / TILE));
  const y0 = Math.max(0, Math.floor((p.y + m - 16) / TILE)), y1 = Math.min(r.h - 1, Math.floor((p.y + p.h - m + 36) / TILE));
  for (let x = c0; x <= c1; x++) for (let y = y0; y <= y1; y++) if (slopeAt(r, x, y)) { const ty = y * TILE + 8; if (ty + 16 > p.y + m && ty - 36 < p.y + p.h - m) return true; }
  return false;
}
// a moved piece stays off the room's columns and the newel piers at its stair turns
const standsIn = (r, p) => (r.feats || []).some((f) => f.k === 'col' && f.x + 8 > p.x && f.x - 8 < p.x + p.w && f.y1 > p.y && (f.y0 ?? f.y) < p.y + p.h)
  || (r.stairPiers || []).some(([x, y0, y1]) => x * TILE + 16 > p.x && x * TILE < p.x + p.w && (y1 + 1) * TILE > p.y && y0 * TILE < p.y + p.h);
const plats = (r, p) => { let n = 0; for (let x = Math.floor((p.x + 14) / TILE); x <= Math.floor((p.x + p.w - 15) / TILE); x++) for (let y = Math.floor((p.y + 8) / TILE); y <= Math.floor((p.y + p.h - 12) / TILE); y++) if (r.at(x, y) === T.PLAT) n++; return n; };   // (a landing across its cloth)
const solids = (r, p) => { let n = 0; for (let x = Math.floor(p.x / TILE); x <= Math.floor((p.x + p.w - 1) / TILE); x++) for (let y = Math.floor(p.y / TILE); y <= Math.floor((p.y + p.h - 1) / TILE); y++) if (r.at(x, y) === T.SOLID) n++; return n; };
// The pieces of cell (i, j) as they finally stand: each where its bay puts it, or, if a flight crosses it there, moved
// along the bay to the nearest clear stretch of wall (no deeper into the masonry, clear of the room's ends and of the
// pieces already set); a piece with no such place is left out (gone: true).
export function placed(r, i, j) {
  if (!r._placed || r._placedG !== r.g) { r._placed = {}; r._placedG = r.g; }   // (r._plates is the painter's list of laid bays)
  const key = i + ',' + j; if (r._placed[key]) return r._placed[key];
  if (r.plateSet) return (r._placed[key] = cellPieces(r, i, j));   // (set by hand: where it was put)
  const out = [], x0 = 640 * i, x1 = Math.min(r.w * TILE, x0 + 640);
  for (const p of cellPieces(r, i, j)) {
    if (!r.g || !crossed(r, p)) { out.push(p); continue; }
    const s0 = solids(r, p); let q = null;
    for (let k = 1; k <= 14 && !q; k++) for (const s of [-1, 1]) {
      const c = { ...p, x: p.x + s * k * 16, moved: true };
      if (c.x < x0 || c.x + c.w > x1 || c.x < 40 || c.x + c.w > r.w * TILE - 40) continue;
      if (out.some((o) => !o.gone && c.x < o.x + o.w + 8 && c.x + c.w + 8 > o.x && c.y < o.y + o.h && c.y + c.h > o.y)) continue;
      if (crossed(r, c) || solids(r, c) > s0 || standsIn(r, c)) continue;
      q = c; break;
    }
    out.push(q || { ...p, gone: true });
  }
  // a cell is never left bare: if every piece was crossed out of it, the district's standard (its narrowest hanging)
  // hangs on the clearest stretch of its wall nearest where they stood (at a standard's height if it can), anywhere up
  // the storey (a switchback leaves clear triangles against the sides of its shaft; in a tower, the storey over or under
  // too), off its landings, its doorways and its piers
  if (out.length && out.every((o) => o.gone)) {
    const a = out.some((o) => o.k === 'rose') ? 832 : 736, inner = !!r.inner;   // (r.inner: a stair tower's shaft)
    const cx = out.reduce((v, o) => v + o.x + o.w / 2, 0) / out.length, cy = inner ? Math.min(...out.map((o) => o.y)) : 400 * j + 42;
    // (the storey over or under, where that has no piece of its own, only in a tower: nearest first)
    const storey = (jj) => [42, ...Array.from({ length: 12 }, (_, k) => 16 + k * 16)].map((v) => 400 * jj + v);
    const ys = inner ? [j, ...[j - 1, j + 1].filter((jj) => jj >= 0 && jj < r.ch && !cellPieces(r, i, jj).length)].flatMap(storey) : storey(j);
    const doorIn = (c) => (r.doors || []).some((d) => c.x < d.x + d.w + 16 && c.x + c.w > d.x - 16 && c.y < d.y + d.h && c.y + c.h > d.y - 16);
    let best = null, bv = Infinity;
    // (judged by its cloth, 64 px of the 96, and its rod: the rod's ends may run into the masonry of a shaft's side)
    for (const y of ys) for (let x = x0 + 8; x + 96 <= x1 - 8; x += 16) {
      const c = { k: 'standard', x, y, w: 96, h: 202, a, b: 256, moved: true, stands: true }, v = Math.abs(x + 48 - cx) + Math.abs(y - cy);
      const cloth = { x: x + 14, y: y + 4, w: 68, h: 190 }, rod = { x: x + 2, y: y + 4, w: 92, h: 14 };
      if (v >= bv || c.x + 14 < 40 || c.x + 82 > r.w * TILE - 40 || crossed(r, cloth) || crossed(r, rod) || solids(r, cloth) > 0 || plats(r, c) > 0 || standsIn(r, cloth) || doorIn(c)) continue;
      best = c; bv = v;
    }
    if (best) out.push(best);
  }
  return (r._placed[key] = out);
}
