// The Menagerie's surfaces (SURF builder): 25 keys (walls 11, floors 8, ceilings 6, no stairs: the area brief's families). Every one is painted on a wrapped tone canvas (_surfaces_kit.mjs): seamless both ways, three
// scales (MACRO zones of make, condition and stain; MESO stones, boards, bars, panels; MICRO 2..4 px chips, grains, fibres),
// no feature on an even pitch, nothing focal in a base fill. Light from the upper right. Walls hold mean <= 65, p90 <= 110.
// ROSTER (key, size, what it is, how it is built, why it belongs)
// WALLS (claw_grit and the five banded walls are 256 square on one course grid, gridField(): a claw_grit tile stacks over
// any of them, the band low, the plain gritstone field above; the bed under the first course is two rows deep, so each wraps)
//  mn_wall_bearpit       128  the bear pit's revetment: rounded boulders of three makes bedded flat in clay in rough courses,
//                             pinnings in the gaps, contact shadows under each stone, claw scores in the clay
//  mn_wall_bigtop        128  BIG-TOP canvas: dull red and ochre widths sewn together, hanging in folds, laced across with rope
//                             through grommets and sagging between the lacing points, a sewn patch, tide marks
//  (part b) mn_wall_aviary_net, mn_wall_stockade, mn_wall_ring_tiers
//  (part e, 256) mn_wall_claw_grit (pecked gritstone, faint scratches), mn_wall_cage_row (ashlar piers, three cages of 4 px
//                bars), mn_wall_kennel_bays (limewashed rubble, three bays), mn_wall_trophy_studs (boarding, one trophy of each
//                kind), mn_wall_tack (clay-plastered, three rails at their own heights), mn_wall_fresco (eight beasts, two lost)
// FLOORS (part a, c): mn_floor_ring_sand, mn_floor_straw_flags | mn_floor_midden, mn_floor_sawdust, mn_floor_pit_gravel,
//                     mn_floor_slurry_gutter (same flags as straw_flags, washed and wet), mn_floor_ring_kerb, mn_floor_pit_grate
// CEILINGS (part a, d): mn_ceil_bigtop | mn_ceil_aviary_dome, mn_ceil_hoist_beams, mn_ceil_kennel_vault, mn_ceil_trapeze_rig,
//                     mn_ceil_hayloft
// (the other parts carry the long lines of their own keys)
import { Tx, Fig, masonry, gritFaces, claws, stroke, pnoise, pfbm, field, blot, walk, wd, hash, rng, idx, lerp, GR, LS, DP, IR, RU, WD, OC, GB, FC, CP, CPP, GD, GL,
  DT, ST, EA, BN, LM, CR, VG, WA, MI, PO, barV, barH, rivet, rustRun, rope, strawMat, stalk, timber, sealFloor, sealCeil } from './_surfaces_kit.mjs';

// ---- the gritstone wall's grid and faces, shared by its two states (one course grid, so they butt and alternate)
const GRID = 4101;
const gridOf = () => masonry(128, GRID, { len: [20, 46], rough: 1, dbl: (c, x0) => ((c === 5 || c === 6) && wd(x0, 58, 128) > -40 && wd(x0, 58, 128) < 34 && hash(c, x0, 9) < 0.8) || (c === 12 && (x0 > 80 || x0 < 14)) || hash(c * 131 + x0, 3, GRID) < 0.05 });
const bedOf = (b) => { const cx = b.x + b.w / 2, cy = b.y + b.h / 2, m = pnoise(cx, cy, 4, 4, 4107, 128), g = hash(b.id, 5, 4108);
  if (g < 0.1 + (m > 0.6 ? 0.12 : 0)) return [LS, 2];                     // stones of a browner bed of the same grit, scattered
  return [GR, g > 0.88 ? 2 : 3]; };
function gritWall(seed, o = {}) {
  const T = new Tx(128), M = gridOf();
  const info = gritFaces(T, M, seed, { base: o.base || bedOf, chip: o.chip ?? 0.35, grain: 48, mortar: o.mortar, mac: o.mac });
  return { T, M, info };
}

export const ITEMS = [

  // ---- the BEAR PIT's revetment: rounded boulders of three makes (the hall's grit, a buff bed, a cool granite erratic) set in clay
  // in rough courses, every stone its own shape, small pinnings driven into the wider gaps, the clay shadowed under each stone and
  // worked smooth between; a bear's claws drawn down the clay and across two stones
  { k: 'mn_wall_bearpit', title: 'bear-pit revetment: rounded boulders of three makes set in clay, pinnings, claw scores', kind: 'wall', paint() {
    const T = new Tx(128), S = 128, r = rng(4401), own = new Int32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, DT, pfbm(x, y, 4, 4, 4402, S) > 0.6 ? 2 : 1);
    const stones = []; let id = 0;
    const wrap2 = (v) => ((Math.round(v) % S) + S) % S;
    const place = (cx, cy, rx, ry, kind) => { id++; const sd = r() * 10, flatA = kind !== 3 && r() < 0.3 ? r() * 6.28 : null, mine = [], kn = [];
      for (let q = 0; q < 5; q++) kn.push([(r() - 0.5) * 1.4, (r() - 0.5) * 1.2, r() < 0.5 ? 1 : -1]);
      for (let y = Math.floor(-ry - 2); y <= Math.ceil(ry + 2); y++) for (let x = Math.floor(-rx - 2); x <= Math.ceil(rx + 2); x++) { const a = Math.atan2(y / ry, x / rx), e = Math.hypot(x / rx, y / ry) * (1 + 0.1 * Math.sin(a * 2 + sd) + 0.07 * Math.sin(a * 3 + sd * 1.7));
        if (e >= 1) continue; if (flatA !== null && (x * Math.cos(flatA) + y * Math.sin(flatA)) / Math.max(rx, ry) > 0.62) continue;
        const X = wrap2(cx + x), Y = wrap2(cy + y), i = Y * S + X; if (own[i]) continue; own[i] = id; mine.push([X, Y, x / rx, y / ry, e, kn]); }
      stones.push({ id, kind, mine }); return mine.length; };
    // rough courses: heights wander; stones of every size bedded flat along each (none taller than 0.7 of its length), clay between
    let y0 = 0; const rows = []; while (y0 < S - 6) { const h = 12 + Math.floor(r() * 10); rows.push([y0, Math.min(h, S - y0)]); y0 += h; }
    rows[rows.length - 1][1] = S - rows[rows.length - 1][0];
    rows.forEach(([ry0, rh]) => { let x = r() * 10; const xs = x; while (x < xs + S - 8) { const big = r() < 0.25, w = big ? 28 + r() * 14 : 14 + r() * 16, h = Math.min(0.7 * w, big ? rh + 2 + r() * 4 : rh - 3 + r() * 4), q = r(), kind = q < 0.58 ? 0 : q < 0.86 ? 1 : 2;
      place(x + w / 2, ry0 + rh / 2 + (r() - 0.5) * 4, w / 2, h / 2, kind); x += w + 1 + r() * 2.5; } });
    // pinnings: thin slips of stone driven into the wider gaps
    for (let k = 0; k < 260; k++) { const x = Math.floor(r() * S), y = Math.floor(r() * S); let free = true; for (let j = -2; j <= 2 && free; j++) for (let i = -3; i <= 3; i++) if (own[wrap2(y + j) * S + wrap2(x + i)]) { free = false; break; }
      if (free) place(x, y, 2.5 + r() * 1.5, 1.3 + r() * 0.5, 3); }
    const MK = [[GR, 3], [LS, 2], [GR, 2], [LS, 1]];
    for (const st of stones) { const [R, b] = MK[st.kind], speck = st.kind === 2;
      for (const [X, Y, u, v, e, kn] of st.mine) { let dot = u * 0.62 - v * 0.78; for (const [ku, kv, ks] of kn) if ((u - ku) ** 2 + (v - kv) ** 2 < 0.12) dot += ks * 0.35;
        let t = b + (dot > 0.6 ? 2 : dot > 0.18 ? 1 : dot < -0.5 ? -1 : 0); if (e > 0.86 && dot < 0.3) t = Math.min(t, b - 1);
        if (speck && hash(X >> 1, Y, 4403) < 0.16 && e < 0.85) t -= 1; T.set(X, Y, R, t, st.id); } }
    // the clay: a contact shadow under every stone, a smoothed lip lit over each, trowel smears
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (own[y * S + x]) continue; const up = own[wrap2(y - 1) * S + x], up2 = own[wrap2(y - 2) * S + x], dn = own[wrap2(y + 1) * S + x];
      if (up || up2) T.set(x, y, DT, up ? 0 : 0.6); else if (dn) T.set(x, y, DT, 2); }
    for (let k = 0; k < 26; k++) { const x = r() * S, y = r() * S, len = 3 + Math.floor(r() * 4); for (let i = 0; i < len; i++) { const X = wrap2(x + i), Y = wrap2(y + (i > len / 2 ? 1 : 0)); if (!own[Y * S + X] && T.tone(X, Y) >= 2) T.add(X, Y, 1); } }
    claws(T, 70, 30, { n: 4, len: 26, ang: 0.18, gap: 5, depth: 1, seed: 41 });
    claws(T, 18, 88, { n: 3, len: 18, ang: -0.3, gap: 5, depth: 1, seed: 42 });
    return T.img(); } },

  // ---- BIG-TOP canvas: the tent's sidewall from inside. Widths of dull red and ochre duck sewn edge to edge, hanging in folds; across
  // it a lacing seam (grommets in both edges, a rope zig-zagged through) tied off at three points and sagging between them, the
  // canvas gathered in tension folds at each tie; a darned patch; tide marks where rain stood
  { k: 'mn_wall_bigtop', title: 'big-top canvas: dull red and ochre widths in folds, laced with rope that sags between ties', kind: 'wall', paint() {
    const T = new Tx(128), S = 128, widths = [17, 14, 16, 19, 13, 17, 15, 17];
    const col = new Int8Array(S), edge = new Uint8Array(S); let x = 3; widths.forEach((w, k) => { for (let i = 0; i < w; i++) { col[(x + i) % S] = k % 2; } edge[x % S] = 1; x += w; });
    const ties = [6, 49, 95], lace = (xx) => { for (let k = 0; k < 3; k++) { const a = ties[k], b = k < 2 ? ties[k + 1] : ties[0] + S, X = xx < a ? xx + S : xx; if (X >= a && X <= b) { const u = (X - a) / (b - a); return 54 + Math.round((b - a) * 0.11 * 4 * u * (1 - u)); } } return 54; };
    const fold = field(4501, S, S, 5, 7, 1);
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) { const red = col[xx] === 1, R = red ? CP : OC, b = red ? 1 : 1.6;
      // folds hang from the ties: near the lacing each fold leans in toward its tie (a fan), far from it they fall straight
      const ly = lace(xx), dy = wd(y, ly, S); let near = null, nd = 1e9; for (const tx of ties) { const d = wd(tx, xx, S); if (Math.abs(d) < Math.abs(nd)) { nd = d; near = tx; } }
      const pull = Math.max(0, 1 - Math.abs(dy) / 20) * (dy > 0 ? 1 : 0.5), u = xx + nd * pull * 0.4;
      let f = fold(u, 0); const sw = dy > 2 && dy < 14 && Math.abs(nd) > 5 ? Math.cos((dy - 2) * 0.75) * (1 - (dy - 2) / 12) : 0;   // swags drooping between ties
      f = f * (1 - Math.min(1, Math.abs(sw))) + sw * 0.8;
      T.set(xx, y, R, b + (f > 0.34 ? 1 : f < -0.32 ? -1 : 0)); }
    // the seams: a dark line, the felled edge lit beside it, stitches in broken pairs
    for (let xx = 0; xx < S; xx++) if (edge[xx]) for (let y = 0; y < S; y++) { T.add(xx, y, -1); T.add(xx + 1, y, 1); if (y % 5 === 1) T.add(xx + 2, y, -1); }
    // the lacing: the two hemmed edges, grommets every 6 px, the rope zig-zagged through, tied off at the three points
    for (let xx = 0; xx < S; xx++) { const ly = lace(xx); T.add(xx, ly - 3, 1); T.add(xx, ly - 2, -1); T.set(xx, ly, DP, 1); T.add(xx, ly + 1, -1); T.add(xx, ly + 2, 1); }
    for (let xx = 2; xx < S; xx += 6) { const ly = lace(xx); for (const gy of [ly - 2, ly + 1]) { T.set(xx, gy, GD, 1); T.set(xx + 1, gy, GD, 2); }
      walk(xx + 1, ly - 2, xx + 5, ly + 1, (px, py) => T.set(px, py, OC, py < ly ? 3 : 2)); }
    for (const tx of ties) { const ly = lace(tx); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 3) T.set(tx + i, ly + j, OC, 2 + (i > 0 && j < 1 ? 1 : 0) - (j > 1 ? 1 : 0));
      rope(T, tx, ly + 3, tx - 2, ly + 13, OC, 2, { th: 1 }); rope(T, tx + 1, ly + 3, tx + 2, ly + 10, OC, 2, { th: 1 }); }
    // a patch sewn over a tear in one red width (its own cloth a step off, a running stitch round it), a long-healed darn in an ochre one
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const e = i === 0 || j === 0 || i === 11 || j === 11; T.set(37 + i, 90 + j, CP, e ? (j === 0 || i === 11 ? 1 : 0) : 2 - (j > 8 ? 1 : 0)); }
    for (let i = 1; i < 11; i += 3) { T.set(37 + i, 89, OC, 1); T.set(37 + i, 102, OC, 1); T.set(36, 91 + i, OC, 1); }
    for (let j = 0; j < 7; j++) { T.set(110 + (j % 2), 20 + j, OC, 0); T.set(112 - (j % 2), 20 + j, OC, 2); }
    return T.img(); } },

  // ---- FLOOR: the ring's raked sand in section. Row 0 the lit crest of the raking, the rake's shallow furrows a pixel under it at an
  // uneven pitch; prints where hooves and paws sank, each with a lens of sand pressed dark under it; the sand body with tan bark and
  // straw worked in, an older trodden layer, the clay bed, the ring's hardcore of broken grit below
  { k: 'mn_floor_ring_sand', title: 'ring sand in section: raked crest, hoof and paw prints pressed in, tan bark, clay bed, hardcore', kind: 'floor', paint() {
    const T = new Tx(128), S = 128, r = rng(4601), old = (x) => 11 + Math.round(2 * Math.sin(x * 0.07) + Math.sin(x * 0.19 + 1));
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let R = FC, t;
      if (y === 0) t = 3; else if (y < 4) t = 2; else if (y < old(x)) t = pfbm(x, y, 8, 4, 4602, S) > 0.6 ? 2 : 1;
      else if (y < old(x) + 2) { R = FC; t = 0.6; } else if (y < 20) { R = FC; t = pfbm(x, y, 8, 4, 4603, S) > 0.62 ? 1 : 0.6; }
      else if (y < 28) { R = DT; t = 2; } else { R = EA; t = 1; }
      T.set(x, y, R, t); }
    // rake furrows: a dip a pixel deep at an uneven pitch (the crest row stays whole: shadow in the dip, lit lip after it)
    let fx = 0; while (fx < S) { T.set(fx, 1, FC, 1); T.set(fx + 1, 1, FC, 1); T.set(fx + 2, 1, FC, 3); fx += 4 + Math.floor(r() * 3); }
    // sand grains and tan bark in the body
    for (let k = 0; k < 120; k++) { const x = Math.floor(r() * S), y = 4 + Math.floor(r() * 14), q = r();
      if (q < 0.45) { T.set(x, y, GB, 1); T.set(x + 1, y, GB, 1); } else if (q < 0.7) { T.set(x, y, WD, 2); T.set(x + 1, y, WD, 3); T.set(x, y + 1, WD, 1); } else T.add(x, y, -1); }
    for (let k = 0; k < 10; k++) stalk(T, r() * S, 6 + r() * 10, 4 + Math.floor(r() * 4), (r() - 0.5) * 0.5, OC, 2);
    // prints: a hoof (a cup 7 wide), a cloven hoof, a big cat's pad and toes; each presses a dark lens under it
    const prints = [[9, 7, 2], [47, 5, 2], [83, 7, 2], [100, 3, 1], [104, 3, 1], [108, 3, 1]];
    for (const [px, w, d] of prints) { for (let i = 0; i < w; i++) { const dd = i === 0 || i === w - 1 ? 1 : d; for (let j = 0; j < dd; j++) T.set(px + i, j, FC, j === dd - 1 ? 1 : 0.6); T.set(px + i, dd, FC, 1);
        for (let j = 0; j < 4 - (i === 0 || i === w - 1 ? 2 : 0); j++) T.set(px + i, dd + 1 + j, FC, 0.6); }
      T.set(px + w, 0, FC, 3); T.set(px + w, 1, FC, 2); }
    // the hardcore: angular lumps of grit and a few cobbles packed in the dark
    for (let k = 0; k < 70; k++) { const cx = r() * S, cy = 30 + r() * 92, w = 3 + Math.floor(r() * 6), h = 2 + Math.floor(r() * 4), R = r() < 0.7 ? GR : LS, b = R === GR ? 2 : 1.6;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) continue; T.set(cx + i, cy + j, R, b + (j === 0 ? 1 : j === h - 1 ? -1 : i === w - 1 ? 0.6 : 0)); } }
    return sealFloor(T).img(); } },

  // ---- FLOOR: straw over drained flags. A mat of trodden straw on top (its crest lit, stalks lying every way), gritstone flags a
  // course thick under it with open joints at an uneven pitch, a sand bed, then the drain the flags span: a dark run carried on stone
  // sleepers, a thread of water lying level in its stone bed, wisps of straw fallen through
  { k: 'mn_floor_straw_flags', title: 'straw over drained flags: trodden straw mat, gritstone flags on sleepers over a drain', kind: 'floor', paint() {
    const T = new Tx(128), S = 128, r = rng(4701);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, y < 6 ? OC : y < 16 ? GR : y < 19 ? FC : y < 29 ? DP : y < 34 ? GR : EA, y < 6 ? 1 : y < 16 ? 3 : y < 19 ? 1 : y < 29 ? 0 : y < 34 ? 2 : 2);
    // the straw: a matted layer, the crest row lit and whole, stalks crossing
    for (let x = 0; x < S; x++) { T.set(x, 0, OC, 3); T.set(x, 1, OC, hash(x >> 1, 1, 4702) < 0.6 ? 2 : 3); T.set(x, 5, OC, 0); }
    strawMat(T, 0, 1, S, 4, 4703, { per: 9, maxLen: 9, spread: 0.35, bT: 2, paleT: 1, R2: GB, pale: 0.15, node: false });
    strawMat(T, 0, 3, S, 2, 4708, { per: 12, maxLen: 6, spread: 0.5, bT: 1, paleT: 1, R2: OC, pale: 0, node: false });
    for (let x = 0; x < S; x++) T.set(x, 0, OC, hash(x >> 2, 0, 4704) < 0.2 ? 2 : 3);
    // the flags: rows 6..15, joints at an uneven pitch, a slab or two set a pixel low
    let x = 0; const joints = []; while (x < S) { joints.push(x); x += 18 + Math.floor(r() * 22); } if (S - joints[joints.length - 1] < 12) joints.pop();
    joints.forEach((jx, k) => { const nx = k + 1 < joints.length ? joints[k + 1] : S, low = hash(k, 1, 4705) < 0.3;
      for (let xx = jx; xx < nx; xx++) for (let y = 6; y < 16; y++) { let t = 3; if (y === 6) t = low ? 1 : 2; else if (y === 7) t = 4; else if (y === 15) t = 1; else if (xx === nx - 1) t = 4; else if (xx === jx + 1) t = 2;
        if (low && y === 7) t = 2; T.set(xx, y, GR, t); }
      for (let y = 6; y < 16; y++) T.set(jx, y, GR, 0);
      for (let k2 = 0; k2 < 3; k2++) { const gx = jx + 3 + Math.floor(hash(k, k2, 4706) * (nx - jx - 6)), gy = 9 + Math.floor(hash(k2, k, 4706) * 4); T.add(gx, gy, 1); T.add(gx + 1, gy, 1); T.add(gx, gy + 1, -1); } });
    // the sand bed, then the drain: dark, carried on stone sleepers at uneven centres, water lying level in the bed, straw fallen in
    let sx = 7; while (sx < S) { const w = 5 + Math.floor(r() * 3); for (let y = 19; y < 29; y++) for (let i = 0; i < w; i++) T.set(sx + i, y, GR, i === w - 1 ? 3 : i === 0 ? 1 : 2 + (y === 19 ? -1 : 0)); sx += 26 + Math.floor(r() * 16); }
    for (let xx = 0; xx < S; xx++) { if (T.ramp(xx, 26) === DP) { T.set(xx, 27, WA, 1); T.set(xx, 28, WA, 2); } T.set(xx, 29, GR, 1); }
    for (let k = 0; k < 8; k++) stalk(T, r() * S, 23 + r() * 3, 3 + Math.floor(r() * 3), (r() - 0.5) * 0.6, OC, 1, { mask: (px, py) => T.ramp(px, py) === DP });
    // the earth under it: a few stones, darker downward
    for (let k = 0; k < 40; k++) { const cx = r() * S, cy = 36 + r() * 88, w = 3 + Math.floor(r() * 5); for (let i = 0; i < w; i++) { T.set(cx + i, cy, GR, 2); T.set(cx + i, cy + 1, GR, 1); } }
    return sealFloor(T).img(); } },

  // ---- CEILING: the big-top from below: the canvas roof in red and ochre widths running up toward the king pole, sagging in bays
  // between the roof ropes that lie over it, the roof's lacing; along the bottom the valance, its scallops sewn on in the other colour
  // and edged with a cord. The bottom 32 rows meet the air
  { k: 'mn_ceil_bigtop', title: 'big-top from below: striped canvas sagging between roof ropes, laced, a scalloped valance', kind: 'ceiling', paint() {
    const T = new Tx(128), S = 128, widths = [21, 18, 24, 19, 22, 24];
    const col = new Int8Array(S); let x = 9; widths.forEach((w, k) => { for (let i = 0; i < w; i++) col[(x + i) % S] = k % 2; x += w; });
    const ropes = [2, 37, 66, 104], bay = (xx) => { for (let k = 0; k < ropes.length; k++) { const a = ropes[k], b = k + 1 < ropes.length ? ropes[k + 1] : ropes[0] + S, X = xx < a ? xx + S : xx; if (X >= a && X < b) return [(X - a) / (b - a), b - a]; } return [0, 30]; };
    // the roof canvas in shade: broad folds running up the widths toward the king pole, one laced seam across sagging between the
    // ropes, the canvas pulled into a shallow trough along each rope
    const fold = field(4801, S, S, 4, 5, 1);
    const seam = (xx) => { const [u, span] = bay(xx); return 44 + Math.round(span * 0.1 * 4 * u * (1 - u)); };
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) { const red = col[xx] === 1, R = red ? CP : GD, [u] = bay(xx), f = fold(xx + (y < seam(xx) ? 3 : 0), 0);
      const fx = Math.sin(xx * 0.61 + 2.2 * Math.sin(xx * 0.11)), fl = y > 60 ? (fx > 0.72 ? 1 : fx < -0.55 ? -1 : 0) : 0;   // the canvas hangs in folds
      let t = (red ? 0.4 : 0.2) + Math.max(f > 0.38 ? 1 : f < -0.34 ? -1 : 0, fl) + (fl < 0 ? -1 : 0) + (u < 0.08 ? -1 : 0);
      const d = y - seam(xx); if (d >= 1 && d <= 3) t = (red ? 0 : 0.6) - 1 + (d === 3 && u > 0.5 ? 2 : 0);
      T.set(xx, y, R, t); }
    for (let xx = 0; xx < S; xx++) { const sy = seam(xx); T.set(xx, sy, OC, 2); if (xx % 5 === 2) { T.set(xx, sy - 1, GD, 1); T.set(xx, sy + 1, GD, 1); } }
    for (const rx of ropes) for (let y = 0; y < S; y++) { T.set(rx, y, OC, 2 + ((y >> 1) % 2 ? 0.6 : 0)); T.set(rx + 1, y, OC, 1); T.add(rx + 2, y, -1); }
    // the valance: rows 112..127, scallops of uneven width in the other colour, each gathered in two folds, a cord along its top
    for (let xx = 0; xx < S; xx++) for (let y = 110; y < S; y++) T.set(xx, y, col[xx] ? OC : CP, 1);
    let vx = 0; const sc = [17, 15, 19, 16, 18, 14, 16, 13]; let k = 0;
    for (const w of sc) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, depth = Math.round(10 * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2))); for (let j = 0; j < depth; j++) { const X = vx + i, c = col[(X % S + S) % S]; T.set(X, 113 + j, c ? CP : OC, (c ? 1.2 : 1) + (j === depth - 1 ? -1 : u > 0.6 && j < 3 ? 1 : (u < 0.22 || Math.abs(u - 0.55) < 0.07) ? -0.8 : 0)); } T.set(vx, 113, DP, 1); }
      vx += w; k++; }
    for (let xx = 0; xx < S; xx++) { T.set(xx, 110, OC, 2); T.set(xx, 111, OC, (xx >> 1) % 2 ? 1.4 : 0.6); T.set(xx, 112, DP, 1); T.set(xx, 126, DP, 1); T.set(xx, 127, DP, 0); }
    return sealCeil(T).img(); } },
];
