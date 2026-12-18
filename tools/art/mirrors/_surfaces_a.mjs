// The Gallery of Mirrors' surfaces (25: walls 11, floors 8, ceilings 6, no stairs), SURF builder. Roster (key, size, what and why):
// WALLS (the back wall behind him; each mean at 65 or under and p90 at 110 or under: the glass dark and cool, never bright)
//  mi_bay_wall      128x256  the signature: two mirror bays between fluted silver-leaf pilasters, each bay three large bevelled
//                            plates on 2 px silver fillets, once in its 256 a ghost band of the windows opposite (a flipped arch, one
//                            value down) at its own height, foxing clustered at the plate edges, two glints to the tile
//  mi_bay_broken    128x256  the same bays (it butts against mi_bay_wall), the glass dulled with dust, one plate to the 256 gone to
//                            dark backing boards torn to the lath and the coursed stone, a fillet sprung loose
//  mi_star_cracked      256  plate mirrors laid edge to edge like ashlar on clip rosettes, three of them struck, each its own size:
//                            star and ring cracks, every shard tilted a step, black backing in the holes; two glints on whole glass
//  mi_maze_partitions   256  the maze: tall mirror panels 44..56 wide in black lacquer frames on a floor rail, silver joint clamps;
//                            each panel shows one dark band, the gap opposite, with a flipped partition in it, each band its own
//  mi_foxed_antique     256  old mercury plates: grey blooms with black hearts, foxing eating in from the edges and up from the damp
//                            foot, and where the silver is lost the backing boards seen through the clear glass
// (parts b..e: the other walls, the floors, the ceilings; their rosters at the top of each part)
import { Cv, field, blot, line, poly, clus, scatter, glint, fox, crack, star, courses, bevel, recess, rng, hash,
  DP, MIR, BLU, SV, TN, LQ, FOX, SHEEN, STN, WD, LIME, BRZ, IRN, BARK, MB, ANT, CLD, HIR, SKY } from './_surfaces_kit.mjs';

// ---- the gallery's bay (shared by mi_bay_wall and mi_bay_broken, so the two keys butt together and can alternate)
// two bays to the tile, 128 wide and 256 tall, between pilasters at x 0 and 64 (12 wide). Each bay's glass (x 15..60 in the bay) is
// three large bevelled plates on 2 px silver fillets, each bay its own heights (rows: the fillets' tops, on the 256 px vertical
// period), and once in each bay's 256 a darker ghost band (one value down) whose foot is a flipped arch, at its own height in each bay
export const BAY = { pil: [0, 64], rows: [[20, 104, 178], [52, 140, 212]], ghost: [[110, 50], [188, 46]], P: 256 };
const m = (a, n) => ((a % n) + n) % n;
const bayOf = (x) => m(x, 128) >> 6;
export const inGlass = (x, y) => { const lx = m(x, 64); return lx >= 15 && lx <= 60 && !BAY.rows[bayOf(x)].some((r) => m(y - r, BAY.P) < 2); };
// the plate a glass pixel belongs to: [bay 0..3, plate k in that bay], and a plate's box [x, y, w, h]
export const plateOf = (x, y) => { const rs = BAY.rows[bayOf(x)]; let k = 0; for (let i = 1; i < rs.length; i++) if (m(y - rs[i], BAY.P) < m(y - rs[k], BAY.P)) k = i; return [bayOf(x), k]; };
export const plateBox = (b, k) => { const rs = BAY.rows[b], y0 = rs[k] + 2, y1 = k + 1 < rs.length ? rs[k + 1] : rs[0] + BAY.P; return [b * 64 + 15, y0, 46, y1 - y0]; };

// a fluted pilaster of silver leaf on lacquer, x0..x0+11, the full height: a shadow return west, three flutes (each lit on its west
// wall, which faces the moon, dark on its east), flat fillets, the east arris lit. Tarnish lies in the flutes and spreads in zones (tz
// field), the leaf is rubbed off to the lacquer in small patches. seed varies the zones so two pilasters are never one
export function pilaster(cv, x0, seed, o = {}) {
  const S = cv.h, tz = field(seed, S, S, 4, 1, 3), COL = [[o.edgeR ?? LQ, o.edgeT ?? 1], [SV, 3], [SV, 4], [SV, 1.2], [SV, 3.6], [SV, 4], [SV, 1.2], [SV, 3.6], [SV, 4], [SV, 1.4], [SV, 4.2], [SV, 5]];
  for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const [R, t] = COL[i]; let tt = t;
    if (R === SV) { const z = tz(x0 + i, y) + (o.tarnish ?? 0); if (z > 0.25) tt -= z > 0.55 ? 1.2 : 0.7; if (t < 2 && z > 0.1) { cv.set(x0 + i, y, TN, o.fluteT ?? 1.4); continue; }
      if (o.strip && o.strip(x0 + i, y) > -0.15) { cv.set(x0 + i, y, LQ, t < 2 ? 1 : t > 4.5 ? 3.6 : 2.4 + (t > 3.8 ? 0.5 : 0)); continue; } }   // the leaf stripped to the bole
    cv.set(x0 + i, y, R, tt); }
  if (o.strip) for (let y = 0; y < S; y++) for (let i = 1; i < 12; i++) { const x = x0 + i; if (cv.ramp(x, y) === SV && cv.ramp(x, y + 1) === LQ) cv.set(x, y + 1, LIME, 0); }   // the gesso showing at the leaf's torn lower edge
  // the leaf rubbed through to the lacquer: small ragged patches on the fillets and arrises, where hands and dusters went
  const r = rng(seed * 7 + 3);
  for (let k = 0; k < (o.loss ?? 7); k++) { const y = Math.floor(r() * S), x = x0 + [2, 4, 5, 7, 8, 10][Math.floor(r() * 6)], h = 2 + Math.floor(r() * (o.lossH ?? 4));
    for (let j = 0; j < h; j++) { cv.set(x, y + j, LQ, 2); if (j > 0 && j < h - 1 && r() < 0.6) cv.set(x + 1, y + j, LQ, 2.4); } cv.add(x, y + h, 1); }
  // grime in the flutes in clusters (dust settles where the flute is darkest)
  scatter(x0 + 2, 0, 9, S, Math.round(S / 6), seed + 5, (x, y) => { if (cv.ramp(x, y) === SV && cv.tone(x, y) < 2) cv.set(x, y, TN, 0.6); });
}
// the bay's frame beads either side of the glass (x0 = the pilaster's x): a lacquer reveal, a silver bead lit on its east side
export function bayBeads(cv, x0, o = {}) {
  const S = cv.h, skip = o.skip ?? (() => false);
  for (let y = 0; y < S; y++) { const notch = (y % 4) === 3;
    const B = o.R ?? SV, d = o.d ?? 0; cv.set(x0 + 12, y, LQ, o.rev ?? 1);
    if (!skip(x0 + 13, y)) { cv.set(x0 + 13, y, B, (notch ? 1 : 2.4) + d); cv.set(x0 + 14, y, B, (notch ? 1.6 : 3.6) + d); } else { cv.set(x0 + 13, y, LQ, 2); cv.set(x0 + 14, y, LQ, 1.4); }
    if (!skip(x0 + 61, y)) { cv.set(x0 + 61, y, B, (notch ? 1.4 : 3) + d); cv.set(x0 + 62, y, B, (notch ? 1 : 2) + d); } else { cv.set(x0 + 61, y, LQ, 1.6); cv.set(x0 + 62, y, LQ, 1); } cv.set(x0 + 63, y, o.edgeR ?? LQ, o.edgeT ?? 0); }
}
// the silver fillets between the plates (2 px: lit top, dark under), a clip at each end (one or two lost to their screw holes).
// o.skip(x, y) leaves a length out; o.R / o.d another ramp
export function fillets(cv, x0, seed, o = {}) {
  const skip = o.skip ?? (() => false), F = o.R ?? SV, d = o.d ?? 0, b = bayOf(x0);
  BAY.rows[b].forEach((ry, k) => { for (let x = x0 + 15; x <= x0 + 60; x++) { if (skip(x, ry)) { cv.set(x, ry, DP, 0); cv.set(x, ry + 1, DP, 0.6); continue; } cv.set(x, ry, F, 3.4 + d); cv.set(x, ry + 1, F, 1.2 + d); }   // a gone fillet leaves its rebate dark
    for (const [cx, e] of [[x0 + 15, 0], [x0 + 58, 1]]) { if (skip(cx + 1, ry)) continue; if (hash(k * 2 + e, x0, seed) < 0.2) { cv.set(cx + 1, ry, DP, 0); cv.set(cx + 1, ry + 1, DP, 0.4); continue; }
      for (const [i, j, t] of [[0, -1, 2.6], [1, -1, 3.6], [2, -1, 3], [0, 0, 3.2], [1, 0, 4.4], [2, 0, 3.8], [0, 1, 1.6], [1, 1, 2.4], [2, 1, 2], [1, 2, 1.2]]) cv.set(cx + i, ry + j, F, t + d); } });
}
// the glass of the plates: dark cool mirror (o.R, MIR by default), each plate a step apart in tone; a 2 px bevel (lit along its top
// and east, dark at its foot and west); the ghost band; foxing in clusters at the plate's edges, most at its foot; the glints only
// where o.glints puts them ([bay, plate, fx, fy, len, len2]: at most two groups to a tile, each inside its own plate)
export function plates(cv, seed, o = {}) {
  const S = cv.h, W = cv.w, R = o.R ?? MIR, only = o.only ?? (() => true), r = rng(seed * 11 + 5), G = o.ghost ?? BAY.ghost;
  for (let y = 0; y < S; y++) for (let x = 0; x < W; x++) { if (!inGlass(x, y)) continue; const [b, k] = plateOf(x, y); if (!only(b, k)) continue;
    const [, py0, w, h] = plateBox(b, k), i = m(x, 64) - 15, j = m(y - py0, BAY.P);
    let t = o.base ?? 2;                                                                               // whole ramp steps: no half-tone mush
    const [gy, gh] = G[b], gx = (i - 22.5) / 23, foot = gh - 12 + Math.round(12 * Math.sqrt(Math.max(0, 1 - gx * gx))), dy = m(y - gy, BAY.P);
    if (dy < foot) t -= (i === 22 || i === 23) && dy < foot - 3 ? 0 : 1; else if (dy === foot) t += 1;     // the ghost (its mullion), its arch's moulding
    if (j < 2) t = (o.base ?? 2) + 1; else if (j >= h - 2) t = (o.base ?? 2) - 1;                      // the bevel: 2 px lit on top and east, 2 px dark at the foot and west
    else if (i >= w - 2) t = (o.base ?? 2) + 1; else if (i < 2) t = (o.base ?? 2) - 1;
    if (j === 0 && i >= w - 2) t += 1;
    cv.set(x, y, R, t); }
  for (let b = 0; b < BAY.rows.length; b++) BAY.rows[b].forEach((_, k) => { if (!only(b, k)) return; const [x0, y0, w, h] = plateBox(b, k), ok = (x, y) => inGlass(x, y) && plateOf(x, y)[0] === b && plateOf(x, y)[1] === k;
    const n = 4 + Math.floor(hash(b, k, seed + 1) * 6);
    for (let q = 0; q < n; q++) { const side = r(); let x, y;
      if (side < 0.6) { x = x0 + 2 + r() * (w - 4); y = y0 + h - 3 - Math.floor(r() * 3); } else { x = side < 0.8 ? x0 + 2 + Math.floor(r() * 3) : x0 + w - 4 - Math.floor(r() * 3); y = y0 + h * (0.5 + 0.45 * r()); }
      clus(Math.round(x), Math.round(y), Math.floor(r() * 8), (px, py) => { if (ok(px, py)) cv.set(px, py, FOX, r() < 0.3 ? 1.4 : 0.8); }); }
    if (hash(b, k, seed + 2) < 0.5) fox(cv, x0 + 4 + r() * (w - 8), y0 + h - 4, 2.5 + r() * 1.5, seed + b * 7 + k, { ok, t: 0.7, dens: 0.7 }); });
  for (const [b, k, fx, fy, len, len2] of o.glints ?? []) { const [x0, y0, w, h] = plateBox(b, k), ok = (x, y) => inGlass(x, y) && plateOf(x, y)[0] === b && plateOf(x, y)[1] === k;
    const gx = x0 + Math.round(fx * w), gy = y0 + Math.round(fy * h); glint(cv, gx, gy, len, { ok, t: len > 6 ? 2 : 1 }); if (len2) glint(cv, gx + 3, gy + 2, len2, { ok, t: 1 }); }
}

export const ITEMS = [
  // 1. the signature: the gallery's mirror bays. Two bays to the tile between fluted silver pilasters (each pilaster its own wear);
  // each bay three large bevelled plates on silver fillets, once in its 256 the ghost band of the windows opposite, inverted
  { k: 'mi_bay_wall', title: 'Silvered bays: large bevelled mirror plates on silver fillets between fluted silver-leaf pilasters', kind: 'wall', paint() {
    const cv = new Cv(128, 256);
    plates(cv, 11, { glints: [[0, 1, 0.5, 0.6, 8, 4], [1, 2, 0.3, 0.4, 5, 0]] });
    for (const x0 of BAY.pil) { bayBeads(cv, x0); fillets(cv, x0, 5); }
    pilaster(cv, 0, 21, { loss: 11 }); pilaster(cv, 64, 34, { loss: 14, lossH: 6, tarnish: 0.1 });
    return cv.toImg();
  } },
  // 2. the same gallery bays (same pilasters, beads, fillets and plates, so it butts against mi_bay_wall), the glass dulled grey with
  // dust, and one plate to the 256 gone: the dark deal backing boards behind it, torn in the middle to the lath
  // and its plaster keys and, deepest, the castle's stone in 8 px courses; a shard held in a rebate; a fillet sprung and hanging
  { k: 'mi_bay_broken', title: 'Broken bays: a plate gone to dark backing boards, lath and the coursed stone behind', kind: 'wall', paint() {
    const S = 256, W = 128, cv = new Cv(W, S), lost = (b, k) => b === 1 && k === 1;                  // one plate gone to the 256
    plates(cv, 41, { R: SKY, base: 3, only: (b, k) => !lost(b, k), ghost: [[40, 46], [222, 40]], glints: [[0, 0, 0.4, 0.6, 6, 0]] });
    for (const [b, k, sd] of [[1, 1, 3]]) { const [x0, y0, w, h] = plateBox(b, k), cx = x0 + w * (0.4 + 0.2 * hash(b, 1, sd)), cy = y0 + h * 0.5;
      let bx = x0; const boards = []; while (bx < x0 + w) { const bw = Math.min(6 + Math.floor(hash(bx, b, 13) * 4), x0 + w - bx); boards.push([bx, bw]); bx += bw; }
      const ph = [hash(b, 3, sd) * 6.3, hash(b, 5, sd) * 6.3, hash(b, 7, sd) * 6.3];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j, ex = (x - cx) / (w * 0.42), ey = (y - cy) / (h * 0.3), a = Math.atan2(ey, ex);
        const e = Math.hypot(ex, ey) * (1 + 0.16 * Math.sin(2 * a + ph[0]) + 0.1 * Math.sin(5 * a + ph[1]) + 0.07 * Math.sin(11 * a + ph[2]));
        if (e < 0.5) { const c = Math.floor(y / 8), yy = m(y, 8), st = m(x + Math.floor(hash(c, b, 23) * 20), 17); cv.set(x, y, STN, yy === 7 || st === 0 ? 0.5 : yy === 0 || st === 1 ? 1.9 : 1.4); continue; }   // the stone, deepest
        if (e < 0.9) { const q = m(y + b, 5); if (q < 3) { cv.set(x, y, BARK, q === 0 ? 2.6 : q === 1 ? 2 : 1.2); continue; }                      // the lath, 3 px strips
          cv.set(x, y, DP, 0.3); if (q === 3 && hash(x >> 2, y, 25) < 0.4) cv.set(x, y, STN, 2.3); if (q === 3 && hash(x >> 2, y + 1, 25) < 0.4) cv.set(x, y + 1, STN, 1.6); continue; }   // plaster keys in the gaps
        if (e < 0.98) { cv.set(x, y, BARK, 0.4); continue; }                                                                                           // the boards' torn edge
        const [b0, bw] = boards.find(([p, q]) => x >= p && x < p + q), bi = x - b0; cv.set(x, y, BARK, bi === 0 ? 0.3 : bi === bw - 1 ? 1.6 : 1 + (hash(b0, j >> 3, 27) < 0.25 ? -0.4 : 0)); }   // the dark deal boards
      for (let i = 0; i < w; i++) { cv.add(x0 + i, y0, -0.6); cv.add(x0 + i, y0 + 1, -0.3); }                                         // the fillet's shadow on what is behind
      poly([[x0, y0], [x0 + 7, y0], [x0, y0 + 10]], (x, y, e) => cv.set(x, y, SKY, e.dn || e.rt ? 5 : 3)); }                       // a shard left in the rebate
    const sprung = (x, y) => x >= 22 && x <= 44 && y === 178;
    for (const x0 of BAY.pil) { bayBeads(cv, x0, { R: TN, d: 0, rev: 0, edgeR: TN, edgeT: 1 }); fillets(cv, x0, 8, { skip: sprung, R: TN, d: 0 }); }
    line(21, 178, 41, 192, (x, y) => { cv.set(x, y, TN, 3.4); cv.set(x, y + 1, TN, 1.2); });                                         // the fillet sprung from its clip, hanging
    const po = { edgeR: TN, edgeT: 1, fluteT: 0.4 };
    pilaster(cv, 0, 55, { ...po, loss: 10, tarnish: 0.2, strip: field(57, W, S, 3, 5, 4) }); pilaster(cv, 64, 68, { ...po, loss: 9, tarnish: 0.3, strip: field(69, W, S, 3, 5, 4) });
    return cv.toImg();
  } },
  // 3. plate mirrors laid edge to edge like ashlar (rows 44, 36 and 48 tall, plates 28..56 long breaking joint), bevelled, held at the
  // joints by silver clip rosettes; the wall has been struck again and again: star cracks of several sizes, each clipped to its own
  // plate, rings between the rays, every shard a step lighter or darker than the next, black backing where the heart fell out
  { k: 'mi_star_cracked', title: 'Star-cracked plate mirrors: bevelled plates on clip rosettes, struck and splintered', kind: 'wall', paint() {
    const S = 128, W = 256, cv = new Cv(W, S), id = new Int16Array(W * S).fill(-1), boxes = [], rows = [[20, 44], [64, 36], [100, 48]], cloud = field(301, W, S, 4, 3, 2);
    const first = []; rows.forEach(([y0, h], ri) => { let x = 5 + Math.floor(hash(ri, 1, 303) * 30); const x0 = x; first.push(boxes.length);
      while (x < x0 + W) { let w = 28 + Math.floor(hash(ri, x, 305) * 29); if (x + w > x0 + W - 20) w = x0 + W - x; boxes.push([x, y0, w, h]); x += w; } });
    boxes.forEach(([x0, y0, w, h], k) => { const tb = 0.95 + hash(k, 2, 307) * 1.05;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j; id[m(y, S) * W + m(x, W)] = k;
        let t = tb + (cloud(x, y) > 0.5 ? 0.3 : 0);
        if (i === 0 || j === h - 1) t = 0.2; else if (j === 1 || i === w - 2) t += 0.7; else if (i === 1 || j === h - 2) t -= 0.6;   // the joint; the bevel lit along the top and east, dark at the foot and west
        cv.set(x, y, CLD, t); } });
    const okIn = (k) => (x, y) => { const [x0, y0, w, h] = boxes[k], i = m(x - x0, W), j = m(y - y0, S); return i > 1 && j > 1 && i < w - 2 && j < h - 2; };
    // the blows: three plates struck, each its own size (a heavy blow with a long crack running on from it, a middling one, a chip)
    const blows = [[first[0] + 1, 0.4, 0.45, 17], [first[2] + 2, 0.55, 0.5, 11], [first[1] + 4, 0.35, 0.4, 6]];
    blows.forEach(([k, fx, fy, r], n) => { if (!boxes[k]) return; const [x0, y0, w, h] = boxes[k]; star(cv, x0 + w * fx, y0 + h * fy, r, 400 + n * 13, { ok: okIn(k), R: CLD, holes: r > 12 ? 0.35 : 0.1, pale: [CLD, 3.6] }); });
    { const [x0, y0, w, h] = boxes[first[0] + 1]; crack(cv, x0 + w * 0.4 + 6, y0 + h * 0.45 + 4, 0.7, 26, 431, { ok: okIn(first[0] + 1), w: 0.5, R: CLD, pale: [CLD, 3.4] }); }
    // two glints where the glass is whole, of unequal length, each inside its plate
    for (const [k, fx, fy, len] of [[first[1] + 1, 0.3, 0.7, 9], [first[2] + 4, 0.6, 0.6, 4]]) { if (!boxes[k]) continue; const [x0, y0, w, h] = boxes[k]; glint(cv, x0 + Math.round(w * fx), y0 + Math.round(h * fy), len, { ok: okIn(k), t: len > 6 ? 2 : 1 }); }
    // a clip rosette at most joint corners: a domed silver cap on a screw, lit upper right, one lost to its hole
    boxes.forEach(([x0, y0], k) => { const st = hash(k, 13, 317); if (st < 0.2) return; const g = st < 0.3 ? ['.dd.', 'dDDd', '.dd.'] : ['.ab.', 'abbc', '.cd.'], pal = { a: 3, b: 4.4, c: 2.4, d: 1.2 };
      g.forEach((row, j) => { for (let i = 0; i < 4; i++) { const ch = row[i]; if (ch === '.') continue; if (ch === 'd' || ch === 'D') cv.set(x0 - 2 + i, y0 - 1 + j, ch === 'D' ? DP : TN, ch === 'D' ? 0 : 1); else cv.set(x0 - 2 + i, y0 - 1 + j, SV, pal[ch]); } }); });
    return cv.toImg();
  } },
  // 4. the maze: tall mirror panels 44..56 wide in black lacquer frames (4 px stiles lit on their east arris, a top rail, a floor rail
  // with a silver bead over a lacquer plinth), a silver clamp across each joint at its own height. Each panel's glass shows one dark
  // band, the gap between the partitions opposite, and in it a flipped partition: a stile lit on the wrong side, its floor rail
  // higher up the glass the further it stands; each panel's band its own place, width and depth
  { k: 'mi_maze_partitions', title: 'Mirror-maze partitions: framed panels on a floor rail, each reflecting the gap between the partitions opposite', kind: 'wall', paint() {
    const W = 256, H = 256, cv = new Cv(W, H), RY = 224, X0 = 6;
    //            width, band x in the glass, band width, stile side (-1 west / 1 east / 0 both), reflected rail rise (0: none)
    const P = [[48, 21, 18, -1, 34], [56, 6, 24, 1, 20], [44, 11, 14, 0, 52], [52, 22, 20, -1, 0], [56, 10, 16, 1, 26]];
    let x0 = X0;
    P.forEach(([w, bx, bw, side, rise], pi) => { const gx0 = x0 + 4, gw = w - 8;
      for (let y = 4; y < RY; y++) for (let i = 0; i < gw; i++) { const x = gx0 + i, j = y - 4, bi = i - bx; let R = IRN, t = 2;
        if (bi >= 0 && bi < bw) { t = 1;                                                                     // the gap between the partitions opposite
          const st = side < 0 ? bi < 3 : side > 0 ? bi >= bw - 3 : bi < 2 || bi >= bw - 2, ar = side < 0 ? bi === 0 : side > 0 ? bi === bw - 3 : bi === 0 || bi === bw - 2;
          if (st) { R = LQ; t = ar ? 3 : 0.6; }                                                              // the flipped partition's stile, lit on the west
          else if (side && (side < 0 ? bi > bw * 0.6 : bi < bw * 0.4)) t = 0.4;                               // the corridor beyond it, deeper
          if (rise && y >= RY - rise && y < RY - rise + 3 && !st) { R = LQ; t = y === RY - rise ? 3.4 : 1.6; }   // its floor rail, up the glass
          else if (rise && y >= RY - rise + 3 && !st) { R = LQ; t = 1; } }                                // and its plinth under it
        if (j === 0 || i === gw - 1) t -= 1;                                                                 // the rail's and the east stile's shadow on the glass
        else if (j === 1 && R === IRN) t += 1;                                                               // the glass's lit top edge
        cv.set(x, y, R, t); }
      // the frame: stiles 4 px (the west face in shadow, the east arris lit), the top rail lit on its top, the floor rail with its bead
      for (let y = 0; y < H; y++) { const st = [1, 2.4, 2.4, 3.6]; for (let i = 0; i < 4; i++) { cv.set(x0 + i, y, LQ, st[i]); cv.set(x0 + w - 4 + i, y, LQ, st[i]); } }
      for (let i = 4; i < w - 4; i++) { [0.6, 3.6, 2.4, 1].forEach((t, j) => cv.set(x0 + i, j, LQ, t));   // the top rail (row 0 the joint)
        [3.8, 2.4, 2, 1].forEach((t, j) => cv.set(x0 + i, RY + j, LQ, t)); cv.set(x0 + i, RY + 4, SV, 4); cv.set(x0 + i, RY + 5, SV, 2.4); cv.set(x0 + i, RY + 6, LQ, 1.4); cv.set(x0 + i, RY + 7, LQ, 0.4);
        for (let y = RY + 8; y < H; y++) cv.set(x0 + i, y, LQ, y === RY + 8 ? 0.4 : y === H - 2 ? 2.6 : y === H - 1 ? 0.6 : 1.4); }
      // dust along the glass's foot, in clusters; the lacquer rubbed pale at a few places on the stiles
      scatter(gx0, RY - 6, gw, 6, 7, 519 + pi, (x, y) => { if (cv.ramp(x, y) === IRN) cv.set(x, y, FOX, 0.7); }, { kinds: 4 });
      scatter(x0, 8, w, RY - 16, 6, 517 + pi, (x, y) => { if (cv.ramp(x, y) === LQ && cv.tone(x, y) > 2) cv.set(x, y, LQ, 4); }, { kinds: 3 });
      x0 += w; });
    glint(cv, X0 + 48 + 56 + 44 + 10, 70, 7, { ok: (x, y) => cv.ramp(x, y) === IRN && cv.tone(x, y) >= 1.5, t: 2 });   // one glint, on the fourth panel's near glass
    // the silver clamps across each joint, each at its own height
    let jx = X0; P.forEach(([w], pi) => { const cy = 30 + Math.floor(hash(pi, 3, 521) * 160);
      const g = ['.aaab.', 'abbbbc', 'dbbbcd', '.cccd.'], pal = { a: 4.2, b: 3.4, c: 2.2, d: 1 };
      g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') cv.set(jx - 3 + i, cy + j, SV, pal[row[i]]); }); cv.add(jx - 3, cy + 4, -1); cv.add(jx - 2, cy + 4, -1); cv.set(jx - 1, cy + 1, DP, 0.6); jx += w; });
    return cv.toImg();
  } },
  // 5. old mercury mirrors: two great plates to the tile (one of two sheets) on a lacquer slip with a silver bead. The amalgam has
  // crystallised: the glass gone grey, blooms with black hearts, wisps of foxing eaten in from every edge, thickest at the damp foot;
  // where the silver is lost the backing boards show through the clear glass, the lost patch rimmed with the grey edge of the silver
  { k: 'mi_foxed_antique', title: 'Foxed antique mercury glass: blooms, edge wisps and silver lost to the backing boards', kind: 'wall', paint() {
    const S = 128, W = 256, cv = new Cv(W, S), cloud = field(601, W, S, 5, 3, 3), fz = field(603, W, S, 4, 2, 2), r = rng(605), AG = ANT;
    const slip = (x) => m(x - 58, 64) < 5;                                                         // slips at x 58..62, 122..126, 186..190, 250..254
    const plate = (x) => m(x + 1, W) >> 6, jy = [40, 100, 18, 76];                                  // four sheets, each jointed at its own height
    for (let y = 0; y < S; y++) for (let x = 0; x < W; x++) { if (slip(x)) continue; const c = cloud(x, y), yy = m(y - jy[plate(x)], 128);
      const t0 = 2.45 + (c > 0.45 ? 0.4 : c < -0.5 ? -0.4 : 0); let t = t0;
      if (yy === 0) t = 0.2; else if (yy === 1) t -= 0.6;                                         // the joint between two sheets, its shadow
      cv.set(x, y, AG, t); }
    // foxing eaten in from the edges: wisps that wander inward and fork, many at the foot of a sheet (the damp), fewer elsewhere
    const wisp = (x, y, dx, dy, len, sd) => { const q = rng(sd); let px = x, py = y; for (let k = 0; k < len; k++) { if (slip(px)) break; cv.set(px, py, FOX, k < len * 0.4 ? 2 : 1.4); if (q() < 0.55) px += dx; else py += dy; if (q() < 0.3) { if (dx) py += q() < 0.5 ? -1 : 1; else px += q() < 0.5 ? -1 : 1; } if (q() < 0.12 && len - k > 3) wisp(px, py, dx || (q() < 0.5 ? -1 : 1), dy || (q() < 0.5 ? -1 : 1), Math.floor((len - k) / 2), sd + k); } };
    for (let k = 0; k < 220; k++) { const pl = k % 4, x = pl * 64 + Math.floor(r() * 57), f = fz(x, 0) + 0.6, side = r();
      if (side < 0.55) { const y = m(jy[pl] - 1, 128); if (r() < f) wisp(x, y, 0, -1, 3 + Math.floor(r() * 7 * f), 640 + k); }   // up from the foot of a sheet
      else if (side < 0.75) { const y = m(jy[pl] + 2, 128); if (r() < f * 0.6) wisp(x, y, 0, 1, 2 + Math.floor(r() * 4), 700 + k); }
      else { const yy = Math.floor(r() * 128), ex = pl * 64 - 1, dx = r() < 0.5 ? 1 : -1; wisp(dx > 0 ? m(ex + 1, W) : m(ex + 58, W), yy, dx, 0, 2 + Math.floor(r() * 5), 760 + k); } }
    // blooms: grey crystallised clouds with black hearts, thick where the field fz is high
    for (let k = 0; k < 44; k++) { const x = Math.floor(r() * W), y = Math.floor(r() * S); if (slip(x) || fz(x, y) < -0.25) continue; const rad = 2 + r() * 5 * (0.6 + fz(x, y));
      fox(cv, x, y, rad, 610 + k, { ok: (px, py) => !slip(px), R: [AG[1], AG[2], MB[2], MB[3]], t: 1.2 + (fz(x, y) > 0.4 ? 0.8 : 0), dens: 0.8, spot: r() < 0.6 }); }
    // the silver lost: the backing boards through clear glass, the patch rimmed with the silver's grey edge, islands still silvered
    for (const [cx, cy, rx, ry, sd] of [[24, 34, 9, 7, 1], [94, 94, 6, 8, 2], [84, 60, 4, 3, 3], [38, 76, 3, 3, 4], [160, 22, 7, 6, 5], [216, 86, 8, 6, 6], [150, 106, 4, 3, 7]]) {
      blot(cx, cy, rx, ry, sd, (x, y, e) => { if (slip(x)) return; const bd = m(x + 3, 7), island = hash(x >> 1, y >> 1, 620 + sd) < 0.08 && e < 0.8;
        if (island) { cv.set(x, y, AG, 1.6); return; }
        if (e > 0.84) cv.set(x, y, MB, 2.4); else cv.set(x, y, BARK, bd === 0 ? 0.5 : bd === 6 ? 2.4 : 1.8 - (hash(x, y >> 2, 621) < 0.15 ? 0.7 : 0)); }, 0.12); }
    // the slips: a black lacquer strip, a silver bead down it, lit on its east
    for (let y = 0; y < S; y++) for (const x0 of [58, 122, 186, 250]) { const n = y % 3 === 2; cv.set(x0, y, LQ, 0); cv.set(x0 + 1, y, LQ, 2); cv.set(x0 + 2, y, SV, n ? 1.6 : 3); cv.set(x0 + 3, y, SV, n ? 2.4 : 4.2); cv.set(x0 + 4, y, LQ, 1.4); }
    for (const [x, y, len] of [[30, 92, 9], [204, 52, 4]]) glint(cv, x, y, len, { ok: (px, py) => !slip(px) && cv.ramp(px, py) === AG, t: len > 6 ? 2 : 1 });   // two glints, unequal, each on its sheet
    return cv.toImg();
  } },
];
