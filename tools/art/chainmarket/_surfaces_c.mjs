// Chainmarket surfaces, part C: floors (8) and ceilings (6).
//  floors:   cm_flags_studded | cm_setts_stretcher | cm_counting_planks | cm_straw_trodden | cm_lane_drain | cm_loading_plate | cm_weigh_sett_rail | cm_guild_floorcloth
//  ceilings: cm_counting_beams | cm_arcade_soffit | cm_canvas_cover | cm_hoist_joists | cm_cellar_vault_ribs | cm_chain_eye_beams
import { P, G, idx, hash, mkI, rect, E, Z, LS, OAK, BRK, IRN, BRZ, VRD, DPR, ERT, GRS, CNV, WXR, fit, blk, lay, courseRows, stud, strip, dim, eyeRing } from './_surfaces_kit.mjs';

const stone = (r, n, seed, base, p = 0.16) => { const h = hash(r, n, seed); return h < p ? (base % 2 ? base + 1 : base - 1) : base; };
// planks laid in rows h high on S: butt joints every `len` staggered, tone from `tones`, lit top, dark foot
function planks(im, S, h, len, tones, R, seed, y0 = 0, rows = S / h) {
  for (let r = 0; r < rows; r++) { const off = Math.floor(hash(r, 1, seed) * len), tone = tones[Math.floor(hash(r, 2, seed) * tones.length)];
    for (let j = 0; j < h; j++) for (let i = 0; i < S; i++) { const xx = (i + off) % len; let t = tone; if (j === 0) t += 0.9; else if (j === h - 1) t = tone - 1.8; if (xx === 0 && j > 0) t = tone - 2; else if (xx === len - 1 && j > 0 && j < h - 1) t += 0.5;
      if (hash(Math.floor((i + off) / 11), r * 3 + (j >> 1), seed + 3) < 0.09 && j > 0 && j < h - 1) t -= 0.7; P(im, i, y0 + r * h + j, idx(R, t)); } }
}

export const PART_C = [
  // 17. market flags: 16-22 high, 18-26 wide, dressed square, hob-nail studs in bronze at a corner of some, and a chain-drag scar: a bright-edged
  //     groove that wanders across the whole 128 and wraps
  { k: 'cm_flags_studded', title: 'Worn market flags with brass nail-studs and a chain-drag scar', kind: 'floor', paint() {
    const S = 128, im = mkI(S, LS, 4), rows = courseRows(S, [20, 16, 18, 22, 18, 16, 18], [24, 20, 22, 26, 18], (r) => (r * 14) % 22, 6);
    lay(im, 0, rows, (r, n, x, w, y) => [stone(r, n, 17, r % 2 ? 4 : 5, 0.2), { cut: hash(r, n, 4) < 0.1 ? 3 : 0 }]);
    let y = 0; rows.forEach((row, r) => { let x = row.off; row.w.forEach((w, n) => { if (hash(r, n, 19) < 0.38 && w > 16) stud(im, x + w - 7, y + 4, BRZ, 3.4); x += w; }); y += row.h; });
    for (let x = 0; x < S; x++) { const yy = Math.round(62 + 12 * Math.sin((x / S) * 6.2832) + 3 * Math.sin((x / S) * 18.85)); dim(im, x, yy - 1, 1); for (let k = 0; k < 2; k++) dim(im, x, yy + k, -2); dim(im, x, yy + 2, -1); }
    return im;
  } },
  // 18. setts: rectangular stone 16 x 8 in running bond (a half-bond offset), corners eased, joints dark and 1 px; each sett its own cut of grey
  { k: 'cm_setts_stretcher', title: 'Rectangular setts in running bond', kind: 'floor', paint() {
    const S = 64, im = mkI(S, LS, 3), rows = courseRows(S, [8], [16], (r) => (r % 2 ? 8 : 0), 2);
    lay(im, 0, rows, (r, n, x, w, y) => [[4, 4, 5, 4, 5, 4][Math.floor(hash(r, n, 23) * 6)], { J: 0.8 }]);
    rows.forEach((row, r) => { let x = row.off, y = r * 8; row.w.forEach((w) => { for (const [dx, dy] of [[1, 0], [w - 1, 0]]) P(im, x + dx, y + dy, idx(LS, 0.8)); x += w; }); });
    return im;
  } },
  // 19. a counting-room floor: oak planks 8 high worn pale in the walking lane, boot scuffs along the grain, and a brass inlay line across (a 4 px strip
  //     between planks: dark edge, brass, dark edge)
  { k: 'cm_counting_planks', title: 'Counting-room planks with boot scuffs and a brass inlay line', kind: 'floor', paint() {
    const S = 128, im = mkI(S, OAK, 3); planks(im, S, 8, 56, [2.8, 3.2, 3.6, 3], OAK, 51);
    for (let k = 0; k < 22; k++) { const x = Math.floor(hash(k, 1, 52) * S), y = Math.floor(hash(k, 2, 52) * 16) * 8 + 2 + Math.floor(hash(k, 3, 52) * 3), len = 5 + Math.floor(hash(k, 4, 52) * 5); for (let i = 0; i < len; i++) { const c = G(im, x + i, y); const t = OAK.indexOf(c); if (t > 0 && t < 5) P(im, x + i, y, idx(OAK, t + 1)); } }
    for (let i = 0; i < S; i++) { P(im, i, 62, idx(OAK, 0.8)); P(im, i, 63, idx(BRZ, 4.6)); P(im, i, 64, idx(BRZ, 3)); P(im, i, 65, idx(OAK, 0.8)); if (i % 32 === 0 || i % 32 === 1 || i % 32 === 2) P(im, i, 63, idx(BRZ, 5.4)); }
    return im;
  } },
  // 20. a stall floor: trodden earth in two flat tones laid in worn bands, straw lying on it in strands 7 to 11 long and 2 thick (light above, dark below), each
  //     with a one-pixel step, so it reads as straw and never as speckle
  { k: 'cm_straw_trodden', title: 'Trodden earth floor scattered with straw', kind: 'floor', paint() {
    const S = 64, im = mkI(S, ERT, 2);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const b = Math.floor(j / 8); P(im, i, j, idx(ERT, 2 + (hash(b, 1, 61) < 0.3 ? -0.8 : hash(b, 2, 61) > 0.8 ? 0.8 : 0))); }
    for (let k = 0; k < 28; k++) { const x = Math.floor(hash(k, 1, 62) * S), y = Math.floor(hash(k, 2, 62) * S), len = 7 + Math.floor(hash(k, 3, 62) * 5), tilt = hash(k, 4, 62) < 0.5 ? 1 : -1, st = 2 + Math.floor(hash(k, 5, 62) * 4);
      for (let i = 0; i < len; i++) { const yy = y + (i >= st ? tilt : 0); P(im, x + i, yy, Z.ragB[3 - (hash(k, 6, 62) < 0.3 ? 1 : 0)]); P(im, x + i, yy + 1, Z.ragB[2]); } }
    return im;
  } },
  // 21. a lane: limestone flags above and below, between them a drain channel 16 tall (a lit kerb lip, the dark gutter, a wet gleam, the lower kerb)
  //     with one iron grate across it every tile
  { k: 'cm_lane_drain', title: 'Lane flags with a central drain channel and a grate', kind: 'floor', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const top = courseRows(S, [14, 14, 14, 14], [22, 18, 26, 20, 22], (r) => (r * 9) % 20, 8), bot = courseRows(S, [14, 14, 14, 14], [20, 24, 18, 22, 22], (r) => (r * 7) % 18, 9);
    lay(im, 0, top, (r, n, x, w, y) => [stone(r, n, 25, r % 2 ? 4 : 5), {}]); lay(im, 72, bot, (r, n, x, w, y) => [stone(r, n, 27, r % 2 ? 5 : 4), {}]);
    for (let i = 0; i < S; i++) for (let j = 0; j < 16; j++) { const y = 56 + j; let c;
      if (j < 2) c = idx(LS, 7); else if (j === 2) c = idx(LS, 2); else if (j < 5) c = idx(LS, 1); else if (j === 5 || j === 6) c = idx(E.water, 1 + (i % 48 < 20 ? 0 : 0)); else if (j < 12) c = idx(E.water, j === 8 ? 2 : 1); else if (j < 14) c = idx(LS, 0); else c = idx(LS, 3);
      if (j === 14) c = idx(LS, 1); if (j === 15) c = idx(LS, 4); P(im, i, y, c); }
    for (let i = 0; i < 16; i++) for (let j = 0; j < 14; j++) { const x = 44 + i, y = 57 + j; if (i % 4 < 2) P(im, x, y, idx(IRN, i % 4 === 0 ? 2.4 : 4.4)); else P(im, x, y, idx(DPR, 0.4)); }
    for (let i = 0; i < 20; i++) { P(im, 42 + i, 56, idx(IRN, 3)); P(im, 42 + i, 70, idx(IRN, 1.4)); } 
    return im;
  } },
  // 22. an iron loading-bay floor: 32 x 32 plates, each with a chequered non-slip pattern (short ribs, one flat, the next upright), a countersunk screw at each corner
  { k: 'cm_loading_plate', title: 'Chequer-plate loading bay iron', kind: 'floor', paint() {
    const S = 64, im = mkI(S, IRN, 2.4);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const pj = j % 32, pi = i % 32; let t = 2.4; if (pi === 0 || pj === 31) t = 0.8; else if (pi === 31 || pj === 0) t = 3.6; P(im, i, j, idx(IRN, t)); }
    for (let cy = 0; cy < 8; cy++) for (let cx = 0; cx < 8; cx++) { const x = cx * 8, y = cy * 8, horiz = (cx + cy) % 2 === 0; const w = horiz ? 7 : 3, h = horiz ? 3 : 7, ox = horiz ? 0 : 2, oy = horiz ? 2 : 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (((x + ox + i) % 32 === 0) || ((y + oy + j) % 32 === 0)) continue; P(im, x + ox + i, y + oy + j, idx(IRN, j === 0 || i === w - 1 ? 4.4 : j === h - 1 ? 1.4 : 2.8)); } }
    for (const [px, py] of [[0, 0], [32, 0], [0, 32], [32, 32]]) for (const [dx, dy] of [[3, 3], [26, 3], [3, 26], [26, 26]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) P(im, px + dx + i, py + dy + j, idx(IRN, (i === 1 && j === 1) ? 0.6 : (i + j > 2) ? 1.4 : 3.8));
    return im;
  } },
  // 23. the weigh-house floor: square 8 px setts in stack bond (a grid, not a bond), and a brass rail let into the floor along row 28: lit top, dark edge, studs
  { k: 'cm_weigh_sett_rail', title: 'Square setts with a brass rail set in the floor', kind: 'floor', paint() {
    const S = 64, im = mkI(S, LS, 3), rows = courseRows(S, [8], [8], 0, 4);
    lay(im, 0, rows, (r, n, x, w, y) => [[4, 4, 4, 4, 5, 4][Math.floor(hash(r, n, 33) * 6)], { J: 0.8 }]);
    for (let i = 0; i < S; i++) { P(im, i, 27, idx(LS, 0)); P(im, i, 28, idx(BRZ, 5)); P(im, i, 29, idx(BRZ, 3.6)); P(im, i, 30, idx(BRZ, 2.4)); P(im, i, 31, idx(LS, 0)); }
    for (let k = 0; k < 4; k++) { for (let i = 0; i < 4; i++) { P(im, k * 16 + 6 + i, 28, idx(BRZ, 6)); P(im, k * 16 + 6 + i, 29, idx(BRZ, 4.4)); } }
    return im;
  } },
  // 24. a guildhall floor: dark oak planks 12 high, a woven floorcloth runner (undyed linen woven in 6 px bands, an indigo border at each edge) laid across, and
  //     sawdust drifted along the plank joints outside it
  { k: 'cm_guild_floorcloth', title: 'Guildhall planks with a canvas floorcloth and sawdust', kind: 'floor', paint() {
    const S = 128, im = mkI(S, OAK, 2.4); planks(im, S, 12, 64, [2, 2.4, 2.8], OAK, 71, 0, 10);
    for (let j = 120; j < 128; j++) for (let i = 0; i < S; i++) P(im, i, j, idx(OAK, 2.2));
    for (let j = 36; j < 92; j++) for (let i = 0; i < S; i++) { const edge = j < 40 || j >= 88; let c;
      if (edge) c = idx(CNV, j === 36 || j === 91 ? 2 : j === 37 || j === 90 ? 5 : 4); else c = idx(LS, Math.floor((j - 40) / 6) % 2 ? 4 : 5);
      if (j === 40 || j === 87) c = idx(LS, 3); if (i % 64 === 0 && !edge) c = idx(LS, 3); P(im, i, j, c); }
    for (let k = 0; k < 12; k++) { const y = (k % 2 ? 5 : 11) * 12 + 11 + (k % 2 ? 0 : 0), x = Math.floor(hash(k, 1, 73) * S), jy = [0, 12, 24, 108, 96][k % 5]; if (jy >= 24 && jy < 96) continue;
      for (let i = 0; i < 7; i++) { P(im, x + i, jy + 11, idx(WXR, 0)); P(im, x + i + 1, jy + 10, idx(WXR, 0.2)); } }
    return im;
  } },
  // 25. counting-house ceiling: two oak beams 16 deep with boards between, each board 8 high; a brass hook (a 2 px shank and a turned point) every 32 on the beams
  { k: 'cm_counting_beams', title: 'Counting-house beams and boards with brass hooks', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OAK, 2.6); planks(im, S, 8, 48, [2, 2.4, 2.8], OAK, 81, 16, 6);
    for (let r = 0; r < 2; r++) { const y0 = r * 64 + (r ? 0 : 0) - 0;
      for (let j = 0; j < 16; j++) for (let i = 0; i < S; i++) { let t = 3.2; if (j === 0) t = 4.2; else if (j === 15) t = 1; else if (j > 11) t = 2.6; if (hash(Math.floor(i / 17), r * 5 + (j >> 2), 82) < 0.1 && j > 1 && j < 14) t -= 0.6; P(im, i, y0 + j + (r ? 0 : 0), idx(OAK, t)); } }
    // the second beam sits at y 64; boards fill 16..63 (six rows of 8) and 80..127
    planks(im, S, 8, 48, [2, 2.4, 2.8], OAK, 83, 80, 6);
    for (const by of [0, 64]) for (const hx of [14, 46, 78, 110]) { for (let j = 0; j < 4; j++) { P(im, hx, by + 16 + j, idx(BRZ, 2.6)); P(im, hx + 1, by + 16 + j, idx(BRZ, 5)); } for (const [i, j] of [[0, 4], [1, 4], [2, 4], [2, 3], [3, 3], [3, 2]]) P(im, hx + i - 0, by + 16 + j, idx(BRZ, j === 3 || i === 2 ? 5 : 3.4)); }
    return im;
  } },
  // 26. an arcade soffit: flat limestone in 64 px coffers framed by a carved rib 6 wide (lit north and east), a bell-shaped boss where the ribs cross
  { k: 'cm_arcade_soffit', title: 'Limestone soffit with carved ribs and bell bosses', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LS, 4);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const ci = i % 64, rj = j % 64; let t = 4;
      if (ci < 6 || rj < 6) { t = 6; if (ci === 0 || (rj === 0 && ci >= 6)) t = 3; else if (ci === 5 || (rj === 5 && ci >= 6)) t = 8; else if (rj === 1 && ci >= 6) t = 8; else if (ci === 1 && rj >= 6) t = 5; }
      else { const e = Math.min(ci - 6, rj - 6, 63 - ci, 63 - rj); if (ci - 6 < 3 || rj - 6 < 3) t = 3; else if (63 - ci < 3 || 63 - rj < 3) t = 5; }
      P(im, i, j, idx(LS, t)); }
    const bell = ['.....XXXX.....', '....XXXXXX....', '...XXXXXXXX...', '...XXXXXXXX...', '..XXXXXXXXXX..', '..XXXXXXXXXX..', '..XXXXXXXXXX..', '.XXXXXXXXXXXX.', '.XXXXXXXXXXXX.', 'XXXXXXXXXXXXXX', 'DDDDDDDDDDDDDD', '.DDDDDDDDDDDD.', '.....DDDD.....'];
    for (let by = 0; by < 128; by += 64) for (let bx = 0; bx < 128; bx += 64) bell.forEach((r, j) => { for (let i = 0; i < 14; i++) { if (r[i] === '.') continue; const lit = i > 9 || j < 2; P(im, bx - 4 + i, by - 4 + j, r[i] === 'D' ? idx(LS, j === 10 ? 2 : 1) : idx(LS, lit ? 9 : i < 4 ? 5 : 7)); } });
    return im;
  } },
  // 27. a canvas cover: two stretched sheets (indigo and green) between rafters 6 wide at 0 and 64, a sewn seam, taut ripples darker towards the rafters; every
  //     64 rows a scalloped edge of the sheet above overlaps the next and casts a shadow on it
  { k: 'cm_canvas_cover', title: 'Stretched canvas under rafters with a scalloped edge', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, CNV, 3);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const ci = i % 64, rj = j % 64, sheet = Math.floor(i / 64) % 2; const R = sheet ? GRS : CNV, base = sheet ? 3 : 4; let t = base;
      if (ci < 6) { P(im, i, j, idx(OAK, ci === 0 ? 1 : ci === 5 ? 3.4 : 2.4)); continue; }
      if (ci < 10 || ci > 59) t -= 1; else if (ci === 35 || ci === 34) t = base - 1;  // dark seam
      if (ci > 36 && ci < 40 && rj % 8 < 3) t += 0;
      // the shadow cast by the sheet above on the first rows
      const edge = 58 + Math.round(3 * Math.abs(Math.sin((ci / 16) * 3.1416))); if (rj >= edge) t = base - 2; else if (rj < 5) t = base - 1;
      if (rj >= edge - 1 && rj < edge + 0 && ci >= 6) t = base + 1;
      P(im, i, j, idx(R, t)); }
    for (let k = 0; k < 8; k++) for (let sy = 0; sy < 128; sy += 64) { if (sy + 20 + k * 5 > 127 + sy) continue; } 
    for (let j = 0; j < 128; j += 1) for (const sx of [0, 64]) if (j % 4 < 2 && (j % 64) > 4 && (j % 64) < 52) { P(im, sx + 34, j, idx(CNV, 5)); }
    return im;
  } },
  // 28. a hoist loft: two oak joists 20 deep at y 8 and 72, boards between, and a pulley block hung under each from an eye bolt (wooden shell, iron cheek
  //     plates, a sheave, a hook below), the second shifted half a tile
  { k: 'cm_hoist_joists', title: 'Hoist-loft joists with hanging pulley blocks', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, OAK, 2); planks(im, S, 8, 40, [1.6, 2, 2.4], OAK, 95);
    for (const y0 of [8, 72]) for (let j = 0; j < 20; j++) for (let i = 0; i < S; i++) { let t = 3.2; if (j === 0) t = 4.2; else if (j === 19) t = 1; else if (j > 15) t = 2.4; if (hash(Math.floor(i / 19), y0 + (j >> 2), 96) < 0.1 && j > 1 && j < 18) t -= 0.7; P(im, i, y0 + j, idx(OAK, t)); }
    for (const [bx, by] of [[30, 28], [94, 92]]) {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) P(im, bx + 2 + i, by - 1 + j, idx(IRN, i === 2 ? 4.6 : 2.4));   // eye bolt
      for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) { const cheek = i === 0 || i === 7; P(im, bx + i, by + 2 + j, idx(cheek ? IRN : OAK, cheek ? (i === 7 ? 4.2 : 2) : j === 0 ? 3.8 : 2.6)); }
      for (let a = 0; a < 20; a++) { const t = (a / 20) * 6.28; P(im, bx + 4 + Math.round(Math.cos(t) * 2.2), by + 8 + Math.round(Math.sin(t) * 2.2), IRN[1]); } P(im, bx + 3, by + 7, IRN[0]); P(im, bx + 4, by + 7, IRN[0]); P(im, bx + 3, by + 8, IRN[0]); P(im, bx + 4, by + 8, IRN[0]);
      for (let j = 0; j < 4; j++) { P(im, bx + 3, by + 14 + j, idx(IRN, 3)); P(im, bx + 4, by + 14 + j, idx(IRN, 4.6)); } for (const [i, j] of [[3, 4], [4, 4], [5, 4], [5, 3]]) P(im, bx + i, by + 14 + j, idx(IRN, 4));
    }
    return im;
  } },
  // 29. a shop-cellar vault: transverse ribs 12 wide of dressed limestone every 64 (lit east), webs between of small coursed stone 8 x 6 in a darker tone,
  //     and a ridge rib along the crown at y 60
  { k: 'cm_cellar_vault_ribs', title: 'Cellar vault with limestone ribs and coursed webs', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LS, 3);
    const rows = courseRows(S, [6], [8, 12, 10], (r) => (r * 5) % 10, 3); lay(im, 0, rows, (r, n, x, w, y) => [stone(r, n, 97, 4, 0.2), { J: 0.8 }]);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const ci = i % 64; if (ci < 12) { let t = 5; if (ci === 0) t = 1.4; else if (ci === 11) t = 8; else if (ci > 8) t = 6; if (j % 16 === 15) t = 3; P(im, i, j, idx(LS, t)); } }
    for (let j = 58; j < 68; j++) for (let i = 12; i < S; i++) { if (i % 64 < 12) continue; P(im, i, j, idx(LS, j === 58 ? 2 : j === 59 ? 8 : j === 67 ? 1 : 5 + (j > 63 ? -1 : 0))); }
    return im;
  } },
  // 30. old beams with chain eyes: two dark 24 deep beams with iron nails, each carrying a row of eye plates with a ring hanging, boards between
  { k: 'cm_chain_eye_beams', title: 'Old beams with a row of iron chain eyes', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BRK, 1.6); planks(im, S, 8, 32, [1.4, 1.8, 2.2], OAK, 99, 0, 16);
    for (const y0 of [0, 64]) { for (let j = 0; j < 28; j++) for (let i = 0; i < S; i++) { let t = 2.6; if (j === 0) t = 3.4; else if (j === 27) t = 0.8; else if (j > 22) t = 1.8; if (hash(Math.floor(i / 23), y0 + (j >> 2), 98) < 0.12 && j > 1 && j < 26) t -= 0.6; P(im, i, y0 + j, idx(OAK, t)); }
      for (let k = 0; k < 4; k++) eyeRing(im, k * 32 + 14, y0 + 8); 
      for (let k = 0; k < 8; k++) { P(im, k * 16 + 2, y0 + 3, idx(IRN, 4)); P(im, k * 16 + 3, y0 + 3, idx(IRN, 4)); } }
    return im;
  } },
];
