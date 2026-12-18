// The Gallery of Mirrors' surfaces, part C: the eight floors, each the ground in SECTION (never a pattern seen from above stood up):
// row 0 the walking line (lit, quiet, continuous), a 3..6 px top layer with its joints at a varied pitch, then its bed, then what
// carries it. The game shows the top 32 rows; the deeper rows sink a step, and the last row takes the walking row's colours so a deep
// run meets itself (that row is never seen).
//  mi_floor_mirror_tiles  128  mirror-glass slabs in section: 4 px of glass (a lit row 0, the dark inverted line, paler glass) with
//                              joints at 20..40, the silvering, black pitch, a grey screed, then a hardcore of broken cullet
//  mi_floor_wire_inlay    128  black stone slabs, their polished nosing inlaid with a silver-wire key (some of the wire lost), on a
//                              mortar bed over a rubble core
//  mi_floor_bridge_joists 128  the broken bridge: deck boards end-on, the great joist side-on with splits and an iron strap, the
//                              braces under it in the dark
//  mi_floor_glass_boards  128  dark oak floorboards strewn with broken glass: planks side-on butt-jointed at 24..48, dull shard
//                              clusters on the top rows and in the joints, joists end-on with grey lime pugging, the vault below
//  mi_floor_polished_jet  256  polished jet slabs, the moon in two soft '/' streaks, unequally spaced, lead and mortar beds, rubble
//  mi_floor_glass_block    64  pavement lights: an iron grid with glass blocks and their prisms, a girder under it, the cellar dark
//  mi_floor_strapwork     128  black-and-pewter strapwork in section: two courses of straps crossing over and under, rivets, a
//                              mortar bed, a rubble fill
//  mi_floor_bridge_masonry 128 the bridge's crumbling masonry: paving, then the spandrel wall's courses with blocks fallen to the core
import { Cv, field, blot, line, poly, clus, scatter, glint, crack, rng, hash,
  DP, MIR, BLU, SV, TN, LQ, FOX, SHEEN, STN, WD, MB, IRN, HIR, CLD, SKY, BARK, E, Z } from './_surfaces_kit.mjs';
const m = (a, n) => ((a % n) + n) % n;
const PEW = Z.helm;

// a run of pieces across the width (wrapping): [x0, w] for each, their widths a..b, the first starting at o
const spans = (seed, W, a, b, o = 0) => { const out = []; let x = o; while (x < W + o) { let w = a + Math.floor(hash(out.length, 1, seed) * (b - a + 1)); const left = W + o - x - w; if (left > 0 && left < a) w += left; if (x + w > W + o) w = W + o - x; out.push([x, w]); x += w; } return out; };
// the deeper rows set back a step; the last row copies the walking row
const deepen = (cv, y1 = 32, y2 = 48) => { for (let y = y1; y < cv.h - 1; y++) for (let x = 0; x < cv.w; x++) cv.add(x, y, y >= y2 ? -0.8 : -0.4);
  for (let x = 0; x < cv.w; x++) { const a = (cv.h - 1) * cv.w + x; cv.r[a] = cv.r[x]; cv.t[a] = cv.t[x]; } return cv; };
// rubble: irregular stones packed in a dark mortar between y0 and y1 (R the stone ramp, b its base tone)
const rubble = (cv, y0, y1, R, b, seed, mortar = [DP, 0.6]) => { const r = rng(seed);
  cv.rect(0, y0, cv.w, y1 - y0, mortar[0], mortar[1]);
  for (let k = 0; k < cv.w * (y1 - y0) / 30; k++) { const cx = Math.floor(r() * cv.w), cy = y0 + 2 + Math.floor(r() * (y1 - y0 - 3)), rx = 3 + r() * 5, ry = 2 + r() * 2.2, t = b + (r() - 0.5) * 1.2;
    blot(cx, cy, rx, ry, k + seed, (x, y, e, dx, dy) => { if (y < y0 || y >= y1) return; cv.set(x, y, R, t + (dy < -ry * 0.5 && e > 0.55 ? 0.7 : dy > ry * 0.5 && e > 0.6 ? -0.6 : dx > rx * 0.55 ? 0.3 : 0)); }, 0.25); } };

export const ITEMS = [
  // 12. mirror-glass slabs laid flat, seen in section: 4 px of glass (a lit row 0, under it the dark inverted line of the room
  // reflected, then the paler glass where the windows lie reflected), joints at a varied 20..40 px, a chipped slab here and there;
  // under them the silvering, black pitch, a grey screed, then a hardcore of broken cullet
  { k: 'mi_floor_mirror_tiles', title: 'Mirror-glass floor slabs in section: a lit row, the dark inverted line, silvering, pitch and screed', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), tiles = spans(1201, W, 20, 40, 5), lay = field(1203, W, H, 3, 2, 1);
    // the hardcore: broken mirror cullet packed in a dark lime matrix, the shards lying every way (2..4 px, dull), larger lumps lower
    const cul = field(1205, W, H, 4, 3, 2); for (let y = 12; y < H; y++) for (let x = 0; x < W; x++) cv.set(x, y, SKY, 1.4 + (cul(x, y) > 0.35 ? 0.6 : 0));
    scatter(0, 13, W, H - 14, 120, 1208, (x, y, q) => { if (y >= 12) cv.set(x, y, q < 0.6 ? MIR : SV, q < 0.6 ? 2.6 + (q < 0.12 ? 0.6 : 0) : 1.4); }, { kinds: 6 });
    scatter(0, 13, W, H - 14, 60, 1210, (x, y) => { if (y >= 12 && cv.ramp(x, y) === SKY) cv.set(x, y, DP, 0.3); }, { kinds: 6 });
    for (let x = 0; x < W; x++) { const pit = 6 + (lay(x, 0) > 0.3 ? 1 : 0);
      for (let y = 5; y < pit; y++) cv.set(x, y, LQ, 0.5); for (let y = pit; y < 12; y++) cv.set(x, y, MB, y === pit ? 1.4 : 1); }
    scatter(0, 8, W, 4, 14, 1207, (x, y) => { if (cv.ramp(x, y) === MB && y > 7) cv.set(x, y, MB, 2); }, { kinds: 3 });   // grit in the screed, in clusters
    tiles.forEach(([x0, w], n) => { const chip = hash(n, 3, 1211) < 0.3, deep = hash(n, 2, 1209) < 0.4 ? 1 : 0, lw = 4 + Math.floor(hash(n, 5, 1217) * (w - 12));   // deep: this slab shows a darker room
      for (let i = 0; i < w; i++) { const x = x0 + i, end = i === w - 1;
        cv.set(x, 0, MIR, end ? 2 : i === 0 ? 3 : 4);                                                // row 0: the lit arris
        cv.set(x, 1, MIR, end ? 0 : 1);                                                              // the dark inverted line: the room's foot reflected
        cv.set(x, 2, MIR, end ? 0 : 2 - deep + (i >= lw && i < lw + 6 ? 1 : 0));                     // the glass, a pale reflected window in it
        cv.set(x, 3, MIR, end ? 0 : 3 - deep);
        cv.set(x, 4, SV, end ? 0 : 1 + (hash(x, 4, 1215) < 0.15 ? -1 : 0)); }                        // the silvering, lost in flecks
      if (chip) { const cx = x0 + w - 4; cv.set(cx, 0, DP, 1); cv.set(cx + 1, 0, DP, 0.6); cv.set(cx + 1, 1, DP, 0); cv.set(cx + 2, 0, MIR, 2); } });
    return deepen(cv, 28, 46).toImg();
  } },

  // 13. black stone slabs 10 deep, their joints 24..44 apart; the polished nosing inlaid with silver wire: a fillet along it and a key
  // at irregular places (each its own length), the wire lost from a few grooves; a mortar bed, then a rubble core of grey stone
  { k: 'mi_floor_wire_inlay', title: 'Black stone floor in section: silver-wire key inlaid in the slabs\' nosing, mortar bed, rubble core', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), slabs = spans(1301, W, 24, 44, 11), grain = field(1303, W, H, 4, 4, 1);
    rubble(cv, 12, H, MB, 1.8, 1305, [DP, 0.4]);
    for (let x = 0; x < W; x++) { cv.set(x, 10, MB, 0.6); cv.set(x, 11, MB, hash(x, 11, 1307) < 0.3 ? 1.6 : 1); }
    slabs.forEach(([x0, w], n) => { const tb = 2 + (hash(n, 1, 1309) - 0.5) * 0.5;
      for (let i = 0; i < w; i++) for (let y = 0; y < 10; y++) { const x = x0 + i; let t = tb + (grain(x, y) > 0.45 ? 0.4 : 0);
        if (y === 0) t = 4.6; else if (y === 1) t = 3.4; else if (y === 9) t = 1;
        if (i === w - 1) t = y === 0 ? 3 : 0.3; else if (i === w - 2 && y > 0) t += 0.6;                   // the joint, the slab's east arris lit
        cv.set(x, y, LQ, t); }
      // the inlay: the fillet at row 3, a key here and there; a groove the wire has gone from
      const lost = hash(n, 2, 1311) < 0.35 ? [Math.floor(hash(n, 3, 1311) * (w - 10)) + 2, 4 + Math.floor(hash(n, 4, 1311) * 6)] : null;
      const wire = (x, y) => { const i = m(x - x0, W); if (i < 1 || i > w - 3) return; if (lost && i >= lost[0] && i < lost[0] + lost[1]) cv.set(x, y, DP, 0); else cv.set(x, y, SV, y === 3 ? 4.2 : 3.4); };
      for (let i = 1; i < w - 2; i++) wire(x0 + i, 3);
      const keys = 1 + (w > 34 ? 1 : 0); for (let q = 0; q < keys; q++) { const kx = x0 + 4 + Math.floor(hash(n, 5 + q, 1313) * (w - 16)), kw = 5 + Math.floor(hash(n, 7 + q, 1313) * 4);
        for (let i = 0; i <= kw; i++) wire(kx + i, 7); for (let j = 4; j < 7; j++) { wire(kx, j); wire(kx + kw, j); } for (let j = 5; j < 7; j++) wire(kx + 2, j); for (let i = 2; i < kw - 1; i++) wire(kx + i, 5); } });
    return deepen(cv, 30, 48).toImg();
  } },

  // 14. the broken bridge: the deck boards seen end-on (each 7..12 wide, 3 deep, split, some sunk or lifted a hair), the great joist
  // side-on under them (grain, long splits, an iron strap with its bolts, a rotten bite), then the dark under the deck with the
  // braces running down into it, each at its own slant
  { k: 'mi_floor_bridge_joists', title: 'The broken bridge in section: deck boards end-on on the great joist, braces in the dark under it', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), boards = spans(1401, W, 7, 12, 3), grain = field(1403, W, 16, 5, 6, 1);
    cv.fill(BARK, (x, y) => 0.3 + (y > 40 ? -0.3 : 0));
    // braces: dark timbers slanting down from the joist into the dark
    for (const [x, dx, wd] of [[14, 18, 4], [52, -14, 3], [96, 22, 4]]) for (let y = 15; y < H; y++) { const f = (y - 15) / (H - 15), cx = Math.round(x + dx * f);
      for (let i = 0; i < wd; i++) cv.set(cx + i, y, WD, (i === 0 ? 1.4 : i === wd - 1 ? 0.6 : 1) - f * 0.6); }
    boards.forEach(([x0, w], n) => { const sunk = hash(n, 1, 1405) < 0.2, tb = 2.6 + (hash(n, 2, 1407) - 0.5) * 0.6, split = hash(n, 3, 1409) < 0.4 ? 2 + Math.floor(hash(n, 4, 1409) * (w - 4)) : -1;
      for (let i = 0; i < w; i++) for (let y = 0; y < 4; y++) { const x = x0 + i, gap = i === w - 1;
        let R = WD, t = y === 0 ? (sunk ? 3.2 : 4) : y === 3 ? 1.2 : tb - (y - 1) * 0.3 + ((i * 3 + y * 5 + n) % 7 === 0 ? -0.6 : 0);   // end grain: rings in short marks
        if (gap) t = y === 0 ? 2.2 : 0.4; if (i === split && y > 0) t = 0.8; cv.set(x, y, R, t); } });
    // the joist: 11 deep, lit along its top arris, grain in long streaks, two long splits, an iron strap with two bolts, a rotten bite
    for (let x = 0; x < W; x++) for (let y = 4; y < 15; y++) { let t = 2.2 + (grain(x, y) > 0.4 ? 0.5 : grain(x, y) < -0.45 ? -0.5 : 0); if (y === 4) t = 1; else if (y === 5) t = 3; else if (y === 14) t = 0.8; else if (y === 13) t -= 0.4; cv.set(x, y, WD, t); }
    for (const [x0, y, len] of [[20, 9, 34], [70, 11, 26], [108, 8, 30]]) for (let i = 0; i < len; i++) { const yy = y + Math.round(Math.sin(i / 9) * 0.6); cv.set(x0 + i, yy, WD, 0.6); if (i > 2 && i < len - 3) cv.set(x0 + i, yy - 1, WD, 3); }
    for (let y = 5; y < 14; y++) for (let i = 0; i < 5; i++) cv.set(78 + i, y, IRN, i === 0 ? 1 : i === 4 ? 1.6 : y === 5 ? 3 : 2.2);
    for (const y of [7, 11]) { cv.set(80, y, IRN, 3.4); cv.set(81, y, IRN, 2.6); cv.set(80, y + 1, IRN, 1.4); cv.set(81, y + 1, IRN, 1); }
    blot(36, 14, 7, 3, 1411, (x, y, e) => { if (y >= 9 && y < 15) cv.set(x, y, e > 0.75 ? WD : BARK, e > 0.75 ? 1.2 : 0.4 + (y === 13 ? 0.4 : 0)); }, 0.3);
    return deepen(cv, 26, 44).toImg();
  } },

  // 15. dark oak floorboards strewn with broken glass: planks side-on, 5 deep, butt-jointed at a varied 24..48 px, the lit top worn;
  // dull glass shards lodged in clusters on the top rows and in the joints; the joists end-on below (each at its own place) with a
  // grey lime pugging sagging between, then the stone vault's back
  { k: 'mi_floor_glass_boards', title: 'Dark oak floorboards strewn with broken glass: planks in section, shards in the joints, joists and pugging', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), planks = spans(1501, W, 24, 48, 9), r = rng(1509);
    rubble(cv, 22, H, IRN, 1.7, 1503, [STN, 0.3]);                                                      // the vault's back
    for (let x = 0; x < W; x++) { const sag = Math.round(2 + Math.sin(x * 0.21) * 1.2);               // the void under the boards, the pugging below it
      for (let y = 5; y < 22; y++) cv.set(x, y, y < 11 + sag ? DP : STN, y < 11 + sag ? 0.3 : y === 11 + sag ? 2 : 1.2 - (y > 19 ? 0.4 : 0)); }
    scatter(0, 12, W, 9, 26, 1505, (x, y) => { if (cv.ramp(x, y) === STN && cv.tone(x, y) < 1.5) cv.set(x, y, STN, 0.4); }, { kinds: 4 });   // straw holes in the lime, in clusters
    for (const jx of [4, 41, 70, 103]) for (let i = 0; i < 7; i++) for (let y = 5; y < 22; y++)                                      // the joists end-on: the growth rings' arcs
      cv.set(jx + i, y, BARK, i === 0 ? 0.6 : i === 6 ? 1.2 : y === 5 ? 3 : 2 + (m(Math.round(Math.hypot(i - 3, y - 26) ), 4) === 0 ? -0.6 : 0));
    planks.forEach(([x0, w], n) => { const knot = 6 + Math.floor(hash(n, 2, 1507) * (w - 12));
      for (let i = 0; i < w; i++) for (let y = 0; y < 5; y++) { const x = x0 + i, end = i === w - 1;
        let t = y === 0 ? 4 : y === 1 ? 3 : y === 4 ? 0.6 : 2;
        if (y === 2 && Math.abs(i - knot) < 2) t = 1;                                                 // a knot, end-grain dark
        if (y === 3 && i > knot + 2 && i < knot + 10) t = 1.4;                                        // the split running from it
        if (end) t = y === 0 ? 2 : 0; else if (i === 0 && y === 0) t = 3;
        cv.set(x, y, BARK, t); } });
    // the shards: dull mirror glass in clusters of 2..4 px on the top rows (their lit edge one step up), a few wedged in the joints
    const ends = planks.map(([x0, w]) => x0 + w - 1);
    for (let k = 0; k < 7; k++) { const atJoint = k < 3, x = atJoint ? ends[Math.floor(r() * ends.length)] - 1 : Math.floor(r() * W), y = Math.floor(r() * 2);
      clus(x, y, Math.floor(r() * 8), (X, Y) => { if (Y >= 0 && Y < 3) cv.set(X, Y, MIR, Y === 0 ? 3 : 2); }); }
    return deepen(cv, 26, 44).toImg();
  } },

  // 16. polished jet: slabs 10 deep with hairline joints at a varied pitch, 256 wide so the moon lies in just two soft '/' streaks,
  // unequally spaced, each on its own slab (two tones, soft at its edges); a lead bed and a mortar bed; then a rubble fill
  { k: 'mi_floor_polished_jet', title: 'Polished jet floor in section: two moon streaks on the slabs, lead and mortar beds, rubble fill', kind: 'floor', paint() {
    const W = 256, H = 64, cv = new Cv(W, H), slabs = spans(1601, W, 19, 30, 13);
    rubble(cv, 15, H, STN, 1.7, 1603, [DP, 0.4]);
    for (let x = 0; x < W; x++) { cv.set(x, 10, TN, 2); cv.set(x, 11, DP, 0.4); for (let y = 12; y < 15; y++) cv.set(x, y, MB, y === 12 ? 1.4 : 1); }
    scatter(0, 12, W, 3, 32, 1605, (x, y) => { if (cv.ramp(x, y) === MB) cv.set(x, y, MB, 2); }, { kinds: 3 });                      // grit in the mortar, in clusters
    slabs.forEach(([x0, w], n) => { const moon = n === 1 || n === 4, b0 = n === 1 ? 4 : 9, bw = n === 1 ? 6 : 4;
      for (let i = 0; i < w; i++) for (let y = 0; y < 10; y++) { const x = x0 + i; let t = 1;
        if (moon) { const d = i + y - b0 - 6; if (d >= 0 && d < bw) t += d === 0 || d === bw - 1 ? 1 : 2; }   // the moon's streak, on two slabs only
        if (y === 0) t = 3.4; else if (y === 1) t = Math.max(t, 2); else if (y === 9) t = 0;
        if (i === w - 1) t = y === 0 ? 2.6 : 0; cv.set(x, y, HIR, t); } });
    return deepen(cv, 30, 48).toImg();
  } },

  // 17. pavement lights: an iron grid (its top lit, ribs 2 wide at their own spacing), glass blocks set in it with their prisms hanging
  // under, the prisms' points catching the cool light from below (no glow), one block cracked, one replaced by an iron plate; a girder
  // under the grid; the cellar dark below with the girder's web going down
  { k: 'mi_floor_glass_block', title: 'Glass-block floor in section: an iron grid, glass blocks and their prisms, a girder, the cellar dark', kind: 'floor', paint() {
    const W = 64, H = 64, cv = new Cv(W, H), cells = spans(1701, W, 9, 14, 6);
    cv.fill(DP, (x, y) => y < 30 ? 0.6 : 0.3);
    for (let y = 22; y < H; y++) for (let i = 0; i < 4; i++) cv.set(29 + i, y, IRN, i === 0 ? 1.2 : i === 3 ? 0.6 : 0.9 - (y > 44 ? 0.4 : 0));          // the girder's web, down into the dark
    for (let x = 0; x < W; x++) { cv.set(x, 14, IRN, 2.6); cv.set(x, 15, IRN, 1.8); cv.set(x, 16, IRN, 1); cv.set(x, 20, IRN, 1.4); cv.set(x, 21, IRN, 0.8); }   // flanges
    for (let x = 0; x < W; x++) for (let y = 17; y < 20; y++) cv.set(x, y, IRN, (m(x, 32) > 27 && m(x, 32) < 31) ? 1.2 : 0.6);   // the girder seen past its flange, stiffeners
    cells.forEach(([x0, w], n) => { const plate = n === 2, cracked = n === 4;
      for (let i = 0; i < w; i++) { const x = x0 + i, rib = i < 2;
        cv.set(x, 0, IRN, rib ? 3.6 : plate ? 3.2 : 3.4); cv.set(x, 1, IRN, rib ? 2.6 : plate ? 2.2 : 1.6);
        for (let y = 2; y < 8; y++) { if (rib) { cv.set(x, y, IRN, i === 0 ? 2.2 : 1.2); continue; } if (plate) { cv.set(x, y, IRN, y === 7 ? 0.8 : 1.8); continue; }
          cv.set(x, y, BLU, y === 2 ? 2.4 : 1.6 + (i === w - 1 ? -0.6 : 0) + (cracked && Math.abs(i - (w >> 1) - (y - 4)) < 1 ? -1 : 0)); }
        if (rib) for (let y = 8; y < 14; y++) cv.set(x, y, IRN, i === 0 ? 1.4 : 0.8); }
      if (!plate) { const pw = w - 2, cx = x0 + 2 + (pw >> 1); for (let j = 0; j < 5; j++) for (let i = 0; i < pw; i++) { const dx = Math.abs(i + 0.5 - pw / 2); if (dx > (pw / 2) * (1 - j / 5)) continue;
        cv.set(x0 + 2 + i, 8 + j, BLU, j === 4 ? 2.4 : i + 0.5 > pw / 2 ? 1 : 1.8 + (j > 1 && i + 0.5 < pw / 2 - 1 ? 0.5 : 0)); } } });
    return deepen(cv, 26, 44).toImg();
  } },

  // 18. black-and-pewter strapwork in section: two courses of straps, black and pewter, that cross over and under each other at a
  // varied 18..34 px (the crossing a 4 px slant), pewter rivets on the black, dark rivets on the pewter; a mortar bed; a rubble fill
  { k: 'mi_floor_strapwork', title: 'Black-and-pewter strapwork in section: interlaced straps with rivets, a mortar bed, a rubble fill', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), segs = spans(1801, W, 18, 34, 3);
    rubble(cv, 12, H, CLD, 1.7, 1803, [IRN, 0]);
    for (let x = 0; x < W; x++) { cv.set(x, 8, DP, 0.4); for (let y = 9; y < 12; y++) cv.set(x, y, MB, y === 9 ? 1.4 : 1); }
    // which strap is up at x: the segments alternate pewter-up and black-up; within 4 px of a segment's start the two cross on a slant
    const upper = (x, y) => { const k = segs.findIndex(([a, w]) => m(x - a, W) < w), [a] = segs[k], i = m(x - a, W), pewUp = k % 2 === 0;
      const cut = i < 4 ? i : 4; return (y < cut) === pewUp ? 'black' : 'pew'; };                   // a slanting boundary at each crossing
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) { const s = upper(x, y), top = y === 0 || upper(x, y - 1) !== s, foot = y === 7 || upper(x, y + 1) !== s;
      if (s === 'pew') cv.set(x, y, PEW, top ? 2.6 : foot ? 0.6 : 1.6);                              // pewter: lit on its top, dark at its foot
      else cv.set(x, y, LQ, top ? 2.4 : foot ? 0 : 1); }                                              // black: a lit edge, then dark
    segs.forEach(([a, w], k) => { const rx = a + 8 + Math.floor(hash(k, 1, 1805) * (w - 14)), pewUp = k % 2 === 0, ry = pewUp ? 5 : 2;   // a rivet through the lower or upper strap
      const onBlack = (pewUp ? ry >= 4 : ry < 4); cv.set(rx, ry, onBlack ? PEW : LQ, onBlack ? 3 : 0); cv.set(rx + 1, ry, onBlack ? PEW : LQ, onBlack ? 2 : 0.4); cv.set(rx, ry + 1, onBlack ? PEW : LQ, onBlack ? 1 : 0.4); });
    return deepen(cv, 30, 48).toImg();
  } },

  // 19. the bridge's crumbling masonry: paving 5 deep (lit, its joints open and its arrises rounded), a bed, then the spandrel wall in
  // 8 px courses: blocks weathered at their arrises, two or three fallen out to show the rubble core behind
  { k: 'mi_floor_bridge_masonry', title: 'The bridge\'s crumbling masonry in section: paving, then courses with blocks fallen to the core', kind: 'floor', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), pv = spans(1901, W, 16, 30, 7), wx = field(1903, W, H, 4, 3, 2);
    for (let c = 0; c < 7; c++) { const y0 = 7 + c * 8; let x = Math.floor(hash(c, 1, 1905) * 22); const st = []; while (x < W + (st[0] ?? x) - 6) { st.push(x); x += 14 + Math.floor(hash(c, x, 1907) * 18); } st.push(W + st[0]);   // the last block closes on the first (no gap at the wrap)
      for (let k = 0; k + 1 < st.length; k++) { const xa = st[k], xb = st[k + 1], tb = 2.8 + (hash(c, xa, 1909) - 0.5) * 0.9, gone = hash(c, xa, 1911) < 0.1 && c > 0 && c < 5;
        for (let yy = 0; yy < 8; yy++) for (let xx = xa; xx < xb; xx++) { const Y = y0 + yy; if (Y >= H) continue; const jt = yy === 7 || xx === xb - 1, ar = (yy === 0 || xx === xa) && wx(xx, Y) > 0.2;
          if (gone) { cv.set(xx, Y, DP, yy === 0 ? 0 : 0.5 + (hash(xx, Y, 1913) < 0.3 ? 1 : 0)); continue; }   // the hole: the core dark behind
          cv.set(xx, Y, STN, jt ? 0.8 : ar ? tb - 0.8 : tb + (yy === 0 ? 0.6 : 0) + (xx === xb - 2 ? 0.3 : 0)); }
        if (gone) { rubble(cvSub(cv, xa + 1, y0 + 1, xb - xa - 2, 6), 0, 6, STN, 1.3, 1915 + k); } } }
    for (let x = 0; x < W; x++) { cv.set(x, 5, DP, 0.5); cv.set(x, 6, STN, hash(x, 6, 1917) < 0.3 ? 1.4 : 1); }
    pv.forEach(([x0, w], n) => { const tb = 2.6 + (hash(n, 1, 1919) - 0.5) * 0.6;
      for (let i = 0; i < w; i++) for (let y = 0; y < 5; y++) { const x = x0 + i, end = i === w - 1, rnd = (i === 0 || i === w - 2) && y === 0;
        cv.set(x, y, STN, end ? (y === 0 ? 2 : 0.6) : y === 0 ? (rnd ? 3.4 : 4.2) : y === 4 ? 1.4 : tb + (y === 1 ? 0.4 : 0)); } });
    return deepen(cv, 30, 48).toImg();
  } },
];

// a window onto part of a canvas, so a helper can paint into it with its own origin
function cvSub(cv, ox, oy, w, h) {
  return { w, h, rect: (x, y, ww, hh, R, t) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) if (x + i >= 0 && x + i < w && y + j >= 0 && y + j < h) cv.set(ox + x + i, oy + y + j, R, t); },
    set: (x, y, R, t) => { if (x >= 0 && x < w && y >= 0 && y < h) cv.set(ox + x, oy + y, R, t); } };
}
