// ROSTER (30): walls 10 / floors 8 / ceilings 5 / stairs 7, each 64 x 64, painted on a torus (they wrap both ways), master ramps only.
//  walls    hall_ashlar (8 px courses, the back wall) | oak_panelling (raised-and-fielded, 28 x 56 panels) | tapestry_stone (a hart hunt hung on a rod over 8 px stone)
//           heraldic_frieze (painted shields between two string courses, 8 px ashlar above and below) | linenfold (16 x 32 carved panels) | red_lacquer (32 px panels, gold fillet, bell)
//           iron_cage (8 px stone bound in iron straps and bosses) | limewash_damp (plaster, fallen patch, damp) | keep_rubble (rough 8 px courses in lime mortar) | marble_veined (book-matched 32 px slabs)
//  floors   marble_checker (rose and black, 16 px) | runner_boards (oxblood runner on oak) | lozenge_parquet (two oaks on the diagonal) | flags_straw (flags under straw clumps)
//           heraldic_tile (glazed 16 px tiles: bell, chevron, cross, lozenge) | gold_inlay (black marble, gold square-in-diamond) | worn_slabs (cold slabs, a boot-worn path) | rush_boards (rushes and a bone)
//  ceilings coffered_bosses (oak coffers 32 x 16, gilt bosses) | star_vault (ribs painted oxblood and gilt, bell boss) | painted_beams (oak beams over painted boards)
//           star_plaster (night plaster, gilt stars, crescent) | black_timber (tarred frame, smoked plaster)
//  stairs   (16 px rise, four to the tile) stair_runner_stone | stair_newel (turret newel stair) | stair_oak_carved | stair_iron_nosed | stair_marble_worn | stair_painted | stair_board_ramp
// The Keep's surfaces, part A: ten walls. The castle's back wall is drawn in 8 px courses; where a wall is a different thing
// (panelling, a hung tapestry, lacquer) its pattern is a deliberate larger one. Rule of the light: upper right.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, MB, GR, LF, BN, BK, RU, SL, WX, M, P, Gt, rect, canvas, shift, box, streaks, rv, dome, poly, line, glyph, masonry, coursePlan, wear, drip, sd } from './_surfaces_kit.mjs';

// a joint-offset free fold: tone offsets across a cloth, a wave a few px wide (cloth hangs in vertical folds, lit on the right)
const FOLD = [0, 0, -1, -1, -1, 0, 0, 0, 1, 1, 0, 0, 0, -1, -1, 0, 0, 1, 1, 0, 0];

export const WALLS = [
  // 1. The castle's own back wall: dressed hall stone in 8 px courses, stones 16 to 28 wide, arrises chipped, a few faces worn
  { k: 'hall_ashlar', title: 'Hall ashlar, eight-pixel courses', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 16, 28, 11);
    const { im, blocks } = masonry(rows, HL, { base: 3, joint: 1, top: 1, east: 1, foot: 1, chip: 0.42, pit: 0.45, seed: 21 });
    wear(im, blocks, { share: 0.6, seed: 4 });
    return im;
  } },

  // 2. Oak wainscot: two raised-and-fielded panels to the tile, pegged stiles and a moulded rail
  { k: 'oak_panelling', title: 'Raised-and-fielded oak panelling', kind: 'wall', paint() {
    const W = (t) => idx(WD, t - 1);
    const im = canvas(WD, 2);
    for (let px = 0; px < 64; px += 32) {
      const sx = px, sd0 = px / 32;
      // stile (west, 4 wide): vertical grain
      for (let y = 0; y < 64; y++) for (let i = 0; i < 4; i++) P(im, sx + i, y, W(3 + (i === 3 ? 1 : i === 0 ? -1 : 0)));
      streaks(im, sx, 0, 4, 64, WD, 2, 10 + sd0, 4, { v: true, len: [8, 20], dt: [-1, -1] });
      // panel opening 28 x 56: rebate, chamfer, field
      const ox = sx + 4, oy = 8, ow = 28, oh = 56;
      rect(im, ox, oy, ow, oh, (i, j) => {
        const l = i, r = ow - 1 - i, t = j, b = oh - 1 - j;
        // rebate: 2 px, shaded under the rail above and the stile to the east, lit on its west lip
        if (t < 2 || r < 2 || l < 2 || b < 2) { let c = 2; if (t < 2) c = 1; else if (r < 2) c = 1; else if (l < 2) c = 3; else c = 2; return W(c); }
        // chamfer: 2 px; top and east catch the light, west and foot are dark
        const dt = t - 2, dr = r - 2, dl = l - 2, db = b - 2;
        if (dt < 2 || dr < 2 || dl < 2 || db < 2) {
          const m = Math.min(dt, dr, dl, db);
          if (m === dt && dt <= dr) return W(dt === 0 ? 5 : 4);
          if (m === dr) return W(dr === 0 ? 4 : 4);
          if (m === dl) return W(dl === 0 ? 1 : 2);
          return W(db === 0 ? 1 : 2);
        }
        return W(3);
      });
      // the field: long straight grain and one cathedral figure
      streaks(im, ox + 4, oy + 4, 20, 48, WD, 2, 30 + sd0 * 7, 9, { v: true, len: [10, 24], dt: [-1, 1] });
      const fx = ox + 8 + sd0 * 6; for (let j = 0; j < 30; j++) { const w = Math.round(3 * Math.sin((j / 29) * Math.PI)); for (let i = -w; i <= w; i++) if (Math.abs(i) === w || (w === 0)) shift(im, fx + i, oy + 12 + j, -1); }
    }
    // the rail across (8 high): grain runs along it; an ogee bead on its lower edge; the stiles' tenons pegged through it
    for (let y = 0; y < 8; y++) for (let x = 0; x < 64; x++) { let t = 3; if (y === 0) t = 4; else if (y === 5) t = 4; else if (y === 6) t = 1; else if (y === 7) t = 2; P(im, x, y, W(t)); }
    streaks(im, 0, 1, 64, 4, WD, 2, 71, 6, { len: [8, 18], dt: [-1, 1] });
    for (const x of [0, 32]) { rect(im, x, 0, 4, 8, (i, j) => W(j === 0 ? 4 : i === 3 ? 4 : i === 0 ? 2 : 3)); P(im, x + 3, 5, W(4)); }
    for (const x of [1, 33]) for (const y of [2]) { P(im, x, y, W(1)); P(im, x + 1, y, W(1)); P(im, x, y + 1, W(1)); P(im, x + 1, y + 1, W(4)); }
    return im;
  } },

  // 3. Stone hung with a tapestry: a rod on iron brackets, a millefleur field and a hart, a gold fringe, the wall between
  { k: 'tapestry_stone', title: 'Stone hung with a hunt tapestry', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 16, 26, 31);
    const { im, blocks } = masonry(rows, HL, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.3, seed: 33 });
    wear(im, blocks, { share: 0.5, seed: 8 });
    const X0 = 11, X1 = 53, Y0 = 6, Y1 = 53;
    // the shadow the cloth throws on the wall: to the lower left, a step darker
    for (let y = Y0 + 1; y < Y1 + 5; y++) for (let x = X0 - 3; x < X0; x++) shift(im, x, y, -1);
    for (let x = X0 - 3; x < X1 - 2; x++) for (let y = Y1; y < Y1 + 4; y++) shift(im, x, y, -1);
    // the cloth: border in oxblood with a gold cord, field in dark green with millefleur
    for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
      const l = x - X0, r = X1 - 1 - x, t = y - Y0, b = Y1 - 1 - y, e = Math.min(l, r, t, b);
      let c;
      if (e < 4) c = e === 3 ? GD[2] : e === 2 ? CP[2] : e === 1 ? CP[1] : CP[2];
      else if (e === 4) c = CP[1];
      else c = GR[1 + ((x + y * 3) % 17 === 0 ? 0 : 0)];
      if (e >= 5) { const f = FOLD[(x - X0 + 3) % FOLD.length]; c = idx(GR, 1 + (f > 0 ? 1 : 0)); } else { const f = FOLD[(x - X0 + 3) % FOLD.length]; const rr = [CP, GD].find((R) => R.includes(c)); if (rr) c = idx(rr, rr.indexOf(c) + (f < 0 ? -1 : f > 0 ? 1 : 0)); }
      P(im, x, y, c);
    }
    // the field's own light: its lit right-hand edge picks up the east border
    for (let y = Y0 + 5; y < Y1 - 5; y++) { P(im, X1 - 5, y, idx(GR, 2)); }
    // millefleur: small flowers in clusters of two, red and gold on green, with a leaf cross under each
    const flower = (fx, fy, R, b) => { P(im, fx, fy, idx(R, b + 1)); P(im, fx + 1, fy, idx(R, b)); P(im, fx, fy + 1, idx(R, b - 1)); P(im, fx + 1, fy + 1, idx(R, b)); P(im, fx - 1, fy + 2, GR[3]); P(im, fx, fy + 2, GR[3]); P(im, fx + 1, fy + 2, GR[3]); };
    const pts = [[18, 13, 0], [30, 12, 1], [41, 14, 0], [18, 26, 1], [46, 31, 1], [18, 39, 0], [28, 45, 1], [40, 45, 0], [46, 40, 1]];
    for (const [fx, fy, k] of pts) flower(fx, fy, k ? GD : CP, k ? 2 : 3);
    // the hart: a stag at gaze, gold on the green, his antlers branching upward
    const sx = 21, sy = 27, G2 = GD[2], G3 = GD[3], G1 = GD[1];
    for (const [a, b, c, d] of [[sx + 1, sy + 9, sx + 1, sy + 14], [sx + 4, sy + 9, sx + 4, sy + 14], [sx + 13, sy + 9, sx + 13, sy + 14], [sx + 16, sy + 9, sx + 16, sy + 14]]) line(im, a, b, c, d, G1);
    poly(im, [[sx, sy + 4], [sx + 3, sy + 2], [sx + 14, sy + 2], [sx + 18, sy + 4], [sx + 18, sy + 9], [sx, sy + 9]], (x, y) => (y === sy + 2 || y === sy + 3 ? G3 : y > sy + 7 ? G1 : G2));
    poly(im, [[sx + 15, sy + 4], [sx + 18, sy - 3], [sx + 21, sy - 3], [sx + 24, sy - 2], [sx + 24, sy], [sx + 20, sy + 1], [sx + 18, sy + 6]], (x, y) => (y < sy ? G3 : G2));
    line(im, sx + 21, sy - 4, sx + 19, sy - 8, G3); line(im, sx + 20, sy - 6, sx + 17, sy - 7, G3); line(im, sx + 21, sy - 4, sx + 23, sy - 8, G3); line(im, sx + 22, sy - 6, sx + 25, sy - 7, G3);
    P(im, sx + 1, sy + 3, G1); P(im, sx, sy + 4, G1);
    // the rod, on its iron brackets; the cloth is hung from it on tabs, the rod runs on over the bare wall
    for (let x = 0; x < 64; x++) { P(im, x, 2, IR[5]); P(im, x, 3, IR[4]); P(im, x, 4, IR[2]); P(im, x, 5, x >= X0 && x < X1 ? CP[0] : HL[0]); }
    for (let x = X0 + 2; x < X1 - 1; x += 7) { P(im, x, 1, idx(CP, 2)); P(im, x + 1, 1, idx(CP, 3)); P(im, x, 2, idx(CP, 1)); P(im, x + 1, 2, idx(CP, 2)); P(im, x, 3, CP[1]); P(im, x + 1, 3, CP[2]); }
    for (const bx of [59, 61]) { rect(im, bx, 5, 2, 5, IR[bx === 59 ? 3 : 4]); }
    rect(im, 59, 9, 3, 1, IR[1]);
    // the fringe: gold threads, three long, a pair of tones
    for (let x = X0; x < X1; x += 2) { const L = 3 + ((x >> 1) % 2); for (let j = 0; j < L; j++) { P(im, x, Y1 + j, j === L - 1 ? GD[1] : GD[2]); P(im, x + 1, Y1 + j, j === L - 1 ? GD[0] : GD[1]); } }
    return im;
  } },

  // 4. A painted heraldic frieze between two string courses, ashlar above and below
  { k: 'heraldic_frieze', title: 'Painted heraldic frieze over ashlar', kind: 'wall', paint() {
    const up = masonry(coursePlan(2, 8, 18, 28, 41), HL, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.3, seed: 43 });
    const dn = masonry(coursePlan(3, 8, 18, 28, 47), HL, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.3, seed: 44 });
    const im = new Img(64, 64);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 64; x++) im.d[y * 64 + x] = up.im.d[y * 64 + x];
    for (let y = 0; y < 24; y++) for (let x = 0; x < 64; x++) im.d[(40 + y) * 64 + x] = dn.im.d[y * 64 + x];
    wear(im, [...up.blocks, ...dn.blocks.map(([x, y, w, h]) => [x, y + 40, w, h])], { share: 0.4, seed: 9 });
    // the string courses: a lit upper arris, a throat, the plaster set back between them
    rect(im, 0, 16, 64, 1, HL[5]); rect(im, 0, 17, 64, 1, HL[4]); rect(im, 0, 18, 64, 1, HL[2]);
    rect(im, 0, 37, 64, 1, HL[1]); rect(im, 0, 38, 64, 1, HL[4]); rect(im, 0, 39, 64, 1, HL[2]);
    // the painted ground: warm plaster
    rect(im, 0, 19, 64, 18, (i, j) => idx(HL, j < 2 ? 4 : 5));
    // black and gold borders, top and bottom
    rect(im, 0, 20, 64, 1, IR[1]); rect(im, 0, 21, 64, 1, GD[2]);
    rect(im, 0, 34, 64, 1, GD[2]); rect(im, 0, 35, 64, 1, IR[1]); rect(im, 0, 36, 64, 1, HL[3]);
    // four shields to the tile, each a different livery, a fleuron between
    const shield = (cx, field, charge) => {
      const inside = (x, y) => { const j = y - 22; if (j < 0 || j > 11) return false; const hw = j < 6 ? 5.4 : 5.4 * (1 - (j - 5.5) / 7.5); return Math.abs(x - cx + 0.5) < hw; };
      for (let y = 21; y < 36; y++) for (let x = cx - 8; x < cx + 8; x++) {
        if (inside(x, y)) { const ring = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1); let c = field(x - cx, y - 22, ring); if (ring) c = (!inside(x, y - 1) || !inside(x + 1, y)) ? IR[2] : IR[0]; P(im, x, y, c); }
        else if (inside(x + 1, y) || inside(x, y - 1)) P(im, x, y, HL[3]);
      }
      charge(cx);
    };
    const flat = (R, b) => (i, j) => idx(R, b + (i > 1 ? 1 : 0));
    shield(8, flat(CP, 2), (cx) => glyph(im, cx - 3, 24, '...gg...|..gGGg..|..gGGg..|.gGGGGg.|.gGGGGg.|gGGGGGGg|gggggggg|...gg...', { g: GD[2], G: GD[3] }));
    shield(24, flat(IR, 1), (cx) => { for (let k = 0; k < 4; k++) { rect(im, cx - 4 + k, 24 + k, 2, 1, BN[2]); rect(im, cx + 3 - k, 24 + k, 2, 1, BN[1]); } for (let k = 0; k < 4; k++) { rect(im, cx - 4 + k, 28 + k, 2, 1, BN[2]); rect(im, cx + 3 - k, 28 + k, 2, 1, BN[1]); } });
    shield(40, flat(GR, 3), (cx) => { for (let k = 0; k < 9; k++) { P(im, cx - 4 + k, 23 + Math.round(k * 0.95), GD[3]); P(im, cx - 3 + k, 23 + Math.round(k * 0.95), GD[2]); } });
    shield(56, (i, j) => (j > 5 ? idx(IR, 1) : i > 0 ? idx(CP, 3) : idx(CP, 2)), (cx) => { rect(im, cx - 5, 28, 11, 1, GD[2]); });
    for (const cx of [16, 32, 48, 0]) { rect(im, cx - 1, 27, 3, 1, GD[2]); rect(im, cx, 26, 1, 3, GD[3]); }
    return im;
  } },

  // 5. Linenfold: the carved panel that looks like a napkin laid in folds, four across and two down, a frame of pegged rails and stiles
  { k: 'linenfold', title: 'Carved linenfold panelling', kind: 'wall', paint() {
    const W = (t) => idx(WD, t - 1);
    const im = canvas(WD, 2);
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 4; cx++) {
      const x0 = cx * 16, y0 = cy * 32, seed = cx * 3 + cy;
      // frame: 2 px lit on its top and east, dark on its west and foot
      rect(im, x0, y0, 16, 32, (i, j) => { const t = j === 0 ? 4 : j === 31 ? 1 : i === 15 ? 4 : i === 0 ? 2 : 3; return W(t); });
      // the sunk panel: a dark rebate ring, then the folds
      rect(im, x0 + 2, y0 + 2, 12, 28, (i, j) => W((j === 0 || i === 11) ? 1 : 0));
      const VAR = [[2, 1, 1, 2], [1, 2, 2, 1], [2, 2, 1, 1], [1, 1, 2, 2]][(cx + cy * 3) % 4], VB = [[2, 1, 1, 2], [2, 2, 1, 1], [1, 2, 2, 1], [1, 1, 2, 2]][(cx * 2 + cy) % 4], top = (k) => VAR[k], bot = (k) => VB[k], rot = (cx + cy * 2) % 3;
      for (let f = 0; f < 3; f++) for (let k = 0; k < 4; k++) {
        const fx = x0 + 2 + f * 4 + k, t0 = y0 + 3 + top(k) + (f === 1 ? 1 : 0), t1 = y0 + 29 - bot(k) - (f === 1 ? 0 : 1);
        for (let y = t0; y < t1; y++) {
          const j = y - t0, ln = t1 - t0; let t = 3 + [-1, 0, 1, 1][(k + (f === rot ? 1 : 0)) % 4];
          if (j < 2) t += 1; else if (j > ln - 3) t -= 1;
          if (j > ln - 2 && k > 1) t -= 1;
          P(im, fx, y, W(t));
        }
      }
      // a roll at the head of each fold, where the cloth is gathered
      for (let f = 0; f < 3; f++) { rect(im, x0 + 3 + f * 4, y0 + 4 + ((f + cx) % 3 === 1 ? 1 : 0) + (cy ? 0 : (f === rot ? 1 : 0)), 3, 1, WD[4]); }
      // the pegs through the stile
      P(im, x0 + 1, y0 + 12 + ((cx * 3 + cy) % 5), WD[1]); P(im, x0 + 1, y0 + 13 + ((cx * 3 + cy) % 5), WD[1]); P(im, x0 + 14, y0 + 12 + ((cx + cy * 2) % 5), WD[4]);
      streaks(im, x0 + 3, y0 + 8, 10, 18, WD, 2, 90 + seed, 1 + (seed % 2), { v: true, len: [4, 8], dt: [-1, -1] });
    }
    return im;
  } },

  // 6. Panels of oxblood lacquer in black-lacquered frames, a gold fillet inside each, two bands of sheen across the gloss
  { k: 'red_lacquer', title: 'Red-lacquer panels', kind: 'wall', paint() {
    const im = canvas(BK, 1);
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 2; cx++) {
      const x0 = cx * 32, y0 = cy * 32, sh = 14 + cx * 11 + cy * 6;
      rect(im, x0, y0, 32, 32, (i, j) => idx(BK, j === 0 ? 3 : j === 31 ? 0 : i === 31 ? 3 : i === 0 ? 1 : 2));
      rect(im, x0 + 4, y0 + 4, 24, 24, (i, j) => idx(GD, (j === 0 || i === 23) ? 2 : 1));
      // the lacquer, a recess: shadowed under its head and east lip, lit on its west and foot
      rect(im, x0 + 5, y0 + 5, 22, 22, (i, j) => {
        if (j === 0 || i === 21) return CP[0];
        if (i === 0 || j === 21) return CP[2];
        const u = (i + j + sh) % 40; let t = 1;
        if (u < 6) t = 2; if (u >= 2 && u < 4) t = 3; if (u === 3 && j % 2) t = 3; if (u >= 15 && u < 17) t = 2;
        return idx(CP, t);
      });
      // a gold roundel with a bell in it, and a quarter-arc in each corner of the field
      const mx = x0 + 16, my = y0 + 16;
      const kind = (cx + cy * 2) % 4;
      if (kind === 0) glyph(im, mx - 3, my - 4, '...gg...|..gGGg..|..gGGg..|.gGGGGg.|.gGGGGg.|gGGGGGGg|gggggggg|...gg...', { g: GD[1], G: GD[2] });
      else if (kind === 1) { rect(im, mx - 1, my - 6, 3, 13, (i, j) => (i === 2 ? GD[2] : GD[1])); rect(im, mx - 5, my - 2, 11, 3, (i, j) => (j === 0 ? GD[2] : GD[1])); glyph(im, mx - 1, my + 2, 'gg|gg', { g: GD[2] }); }
      else if (kind === 2) { for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.abs(i) + Math.abs(j); if (d === 6 || d === 5 && (i + j) % 2 === 0) P(im, mx + i, my + j, d === 6 ? ((i > 0 || j < 0) ? GD[2] : GD[1]) : GD[1]); } rect(im, mx - 1, my - 1, 3, 3, GD[2]); }
      else { for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 4.4 && d < 6.2) P(im, mx + i, my + j, (i > 0 || j < 0) ? GD[2] : GD[1]); } glyph(im, mx - 2, my - 2, '.gg.|gGGg|gGGg|.gg.', { g: GD[1], G: GD[2] }); }
      for (const [ax, ay, sx, sy] of [[x0 + 7, y0 + 7, 1, 1], [x0 + 24, y0 + 7, -1, 1], [x0 + 7, y0 + 24, 1, -1], [x0 + 24, y0 + 24, -1, -1]].filter((_, q) => (cx + cy * 2) % 2 === 0 || q % 2 === cy)) { for (let k = 0; k < 4; k++) P(im, ax + sx * k, ay + sy * Math.round(3 - Math.sqrt(Math.max(0, 9 - k * k * 0.56))), GD[1]); P(im, ax, ay, GD[2]); }
      for (const [px, py] of [[x0 + 1, y0 + 1], [x0 + 29, y0 + 1], [x0 + 1, y0 + 29], [x0 + 29, y0 + 29]]) { P(im, px, py, BK[4]); P(im, px + 1, py, BK[3]); P(im, px, py + 1, BK[1]); }
    }
    return im;
  } },

  // 7. Dark hall stone bound in black iron: a strap down, two across, riveted, a domed boss where they cross, rust under the heads
  { k: 'iron_cage', title: 'Stone bound in black iron straps', kind: 'wall', paint() {
    const { im, blocks } = masonry(coursePlan(8, 8, 14, 24, 61), HL, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.3, seed: 62 });
    wear(im, blocks, { share: 0.45, seed: 12 });
    const VX = [27], HY = [8, 40], SW = 8, SH = 8;
    for (const x of VX) for (let y = 0; y < 64; y++) { shift(im, x - 1, y, -1); shift(im, x - 2, y, -1); }
    for (const y of HY) for (let x = 0; x < 64; x++) { shift(im, x - 1, y + SH, -1); shift(im, x - 2, y + SH + 1, -1); shift(im, x - 1, y + SH + 1, -1); }
    for (const x of VX) rect(im, x, 0, SW, 64, (i) => idx(IR, i === 0 ? 0 : i === SW - 1 ? 3 : i === SW - 2 ? 2 : i === 1 ? 1 : 1));
    for (const x of VX) for (let y = 4; y < 64; y += 10) { rv(im, x + 2, y, IR, { hi: 4, lo: 3, shadow: false }); rv(im, x + 5, y + 5, IR, { hi: 4, lo: 3, shadow: false }); }
    for (const y of HY) { rect(im, 0, y, 64, SH, (i, j) => idx(IR, j === 0 ? 3 : j === 1 ? 2 : j === SH - 1 ? 0 : j === SH - 2 ? 0 : 1)); for (let x = 3; x < 64; x += 10) { rv(im, x, y + 2, IR, { hi: 4, lo: 3, shadow: false }); rv(im, x + 5, y + 4, IR, { hi: 4, lo: 3, shadow: false }); } }
    for (const x of VX) for (const y of HY) { dome(im, x + 4, y + 4, 6, IR, 2, { d: 0 }); for (const [dx, dy] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { P(im, x + 4 + dx, y + 4 + dy, IR[0]); P(im, x + 5 + dx, y + 4 + dy, IR[4]); } P(im, x + 5, y + 3, IR[5]); P(im, x + 4, y + 3, IR[4]); }
    for (const y of HY) for (const x of [14, 22, 46, 56]) { for (let j = 0; j < 5; j++) P(im, x, y + SH + 1 + j, RU[0]); }
    return im;
  } },

  // 8. Limewashed plaster gone damp: broad trowel strokes, a patch fallen to show the rubble coursing, damp blooms, one crack
  { k: 'limewash_damp', title: 'Limewash and damp plaster', kind: 'wall', paint() {
    const im = canvas(HL, 5);
    for (let n = 0; n < 14; n++) { const x = Math.floor(hash(n, 1, 70) * 64), y = Math.floor(hash(n, 2, 70) * 64), L = 10 + Math.floor(hash(n, 3, 70) * 10);
      for (let i = 0; i < L; i++) { const dy = -Math.floor(i / 8); P(im, x + i, y + dy, HL[6]); P(im, x + i + 1, y + dy, HL[6]); } }
    for (let n = 0; n < 8; n++) { const x = Math.floor(hash(n, 4, 70) * 64), y = Math.floor(hash(n, 5, 70) * 64), L = 8 + Math.floor(hash(n, 6, 70) * 7); for (let i = 0; i < L; i++) { P(im, x + i, y + Math.floor(i / 6), HL[4]); P(im, x + i, y + Math.floor(i / 6) + 1, HL[4]); } }
    // two fallen patches, each of its own shape over its own coursing: the cut edge of the coat lit on the west and the foot
    const patch = (lumps, under, x0, x1, y0, y1) => { const inside = (x, y) => lumps.some(([cx, cy, r, k = 1.5]) => { const dx = sd(x - cx), dy = sd(y - cy); return dx * dx + dy * dy * k < r * r; });
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (inside(x, y)) { let c = Gt(under, x, y); if (!inside(x, y - 1) || !inside(x + 1, y)) { const e = HL.indexOf(c); c = HL[Math.max(0, e - 1)]; } P(im, x, y, c); } else if (inside(x + 1, y) || inside(x, y - 1)) P(im, x, y, HL[7]); } };
    patch([[17, 24, 7], [24, 18, 6], [12, 17, 5], [27, 28, 4], [9, 29, 4]], masonry(coursePlan(8, 8, 14, 22, 73), HL, { base: 4, joint: 2, top: 1, east: 1, foot: 1, seed: 74 }).im, 4, 40, 8, 40);
    patch([[50, 38, 5, 1], [55, 35, 3, 1], [45, 42, 3, 1], [53, 43, 3, 1]], masonry(coursePlan(8, 6, 10, 18, 79), HL, { base: 3, joint: 1, top: 1, east: 1, foot: 1, seed: 80 }).im, 38, 62, 28, 52);
    // damp: a stain with a ragged edge and a darker core
    const bloom = (cx, cy, lumpsB) => { for (let y = cy - 14; y <= cy + 14; y++) for (let x = cx - 16; x <= cx + 16; x++) { let dmin = 9; for (const [lx, ly, r] of lumpsB) { const d = Math.hypot(x - cx - lx, (y - cy - ly) * 1.2) / r; if (d < dmin) dmin = d; }
      if (dmin < 0.5) P(im, x, y, HL[3]); else if (dmin < 1) P(im, x, y, HL[4]); } };
    bloom(50, 14, [[0, 0, 7], [-6, 4, 5], [5, 6, 4], [1, 9, 3]]); bloom(28, 55, [[0, 0, 9], [-8, -2, 5], [7, 1, 5], [-2, 6, 4]]); bloom(6, 56, [[0, 0, 4], [4, -3, 3]]);
    let cx = 56, cy = 30; for (let k = 0; k < 24; k++) { P(im, cx, cy, HL[3]); P(im, cx + 1, cy, HL[4]); cy += 1; if (k % 4 === 1) cx += hash(k, 9, 70) < 0.5 ? -1 : 1; }
    return im;
  } },

  // 9. Keep rubble: rough stone in uneven courses about 8 px, rounded at the corners, set in a wide lime mortar that is lit above and dark below each stone
  { k: 'keep_rubble', title: 'Coursed keep rubble in lime mortar', kind: 'wall', paint() {
    const H = [8, 9, 8, 7, 9, 8, 8, 7], plan = coursePlan(8, 8, 8, 24, 81, 5).map(([h, ws, off], i) => [H[i], ws, off]);
    const im = canvas(HL, 4), stones = [];
    let y0 = 0; for (const [h, ws, off] of plan) { let x0 = off; for (const w of ws) { stones.push([x0, y0, w, h]); x0 += w; } y0 += h; }
    for (const [x, y, w, h] of stones) {
      const hv = hash(x, y, 83), R = hv < 0.9 ? HL : ST, b = R === HL ? 3 : 4, v = hash(x, y, 84) < 0.22 ? -1 : hash(x, y, 85) > 0.8 ? 1 : 0;
      const ti = 1 + Math.floor(hash(x, y, 86) * 2.6), bi = 1 + Math.floor(hash(x, y, 87) * 2.4), li = 1 + (hash(x, y, 91) < 0.3 ? 1 : 0), ri = 1 + (hash(x, y, 88) < 0.4 ? 1 : 0);
      const x1 = x + li, x2 = x + w - ri - 1, y1 = y + ti, y2 = y + h - bi - 1;
      const cut = [hash(x, y, 92) < 0.7 ? 1 + Math.floor(hash(x, y, 93) * 2) : 0, hash(x, y, 94) < 0.7 ? 1 + Math.floor(hash(x, y, 95) * 2) : 0, hash(x, y, 96) < 0.7 ? 1 + Math.floor(hash(x, y, 97) * 2) : 0, hash(x, y, 98) < 0.7 ? 1 + Math.floor(hash(x, y, 99) * 2) : 0];
      const inS = (i, j) => { if (i < x1 || i > x2 || j < y1 || j > y2) return false; const dl = i - x1, dr = x2 - i, dt = j - y1, db = y2 - j;
        if (dl + dt < cut[0]) return false; if (dr + dt < cut[1]) return false; if (dl + db < cut[2]) return false; if (dr + db < cut[3]) return false; return true; };
      for (let j = y1; j <= y2; j++) for (let i = x1; i <= x2; i++) { if (!inS(i, j)) continue; let t = b + v; if (!inS(i, j - 1)) t += 1; else if (!inS(i, j + 1)) t -= 1; if (!inS(i + 1, j)) t += 1; else if (!inS(i - 1, j)) t -= 1; P(im, i, j, idx(R, t)); }
      for (let j = y1 - 1; j <= y2 + 1; j++) for (let i = x1 - 1; i <= x2 + 1; i++) { if (inS(i, j)) continue; if (inS(i, j - 1) || inS(i - 1, j - 1) && false) P(im, i, j, HL[1]); else if (inS(i + 1, j) || inS(i + 1, j - 1) && false) P(im, i, j, HL[2]); else if (inS(i - 1, j) || inS(i, j + 1)) P(im, i, j, HL[5]); }
    }
    wear(im, stones.map(([x, y, w, h]) => [x + 1, y + 1, w - 2, h - 2]), { share: 0.5, seed: 17 });
    return im;
  } },

  // 10. Marble facing: four book-matched slabs of 32 px, veins sweeping across, a dark joint and a lit arris round each
  { k: 'marble_veined', title: 'Book-matched veined marble', kind: 'wall', paint() {
    const im = new Img(64, 64);
    const cloud = (x, y) => Math.sin(((x + 2 * y) / 64) * 6.2832 + 0.7) + Math.sin(((2 * x - y) / 64) * 6.2832 + 2.1) * 0.9 + Math.sin(((3 * x + y) / 64) * 6.2832 + 4) * 0.5;
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = cloud(x, y); P(im, x, y, MB[n > 1.2 ? 3 : 2]); }
    const vein = (y0, xa, slope, amp, ph, w) => { let px = null; for (let v = 0; v < 31; v++) { const x = Math.round(xa + slope * v + amp * Math.sin(v / 4.5 + ph)); const lo = px === null ? x : Math.min(px, x), hi = px === null ? x : Math.max(px, x);
      for (let q = lo; q <= hi; q++) for (const [X, fl] of [[q, 0], [63 - q, 1]]) { P(im, X, y0 + v, MB[v % 5 === 0 ? 5 : 4]); if (w > 1 && (v % 9 < 4)) P(im, X + (fl ? -1 : 1), y0 + v, MB[3]); P(im, X + (fl ? 1 : -1), y0 + v, MB[1]); }
      px = x; } };
    vein(0, 6, 0.55, 3, 0.6, 2); vein(0, 19, -0.3, 2, 2.4, 1); vein(32, 11, 0.2, 4, 4.2, 2); vein(32, 24, 0.5, 2, 1.1, 1);
    // a short branch off each main vein
    for (const [y0, bx, by, dx] of [[0, 14, 10, 1], [32, 14, 8, -1]]) for (let k = 0; k < 7; k++) for (const X of [bx + dx * k, 63 - bx - dx * k]) P(im, X, y0 + by + k, MB[3]);
    for (const [sx, sy, k] of [[3, 4, 0], [40, 6, 1], [8, 38, 2], [47, 36, 3]]) { let px = sx, py = sy; for (let v = 0; v < 18 + k * 3; v++) { px += hash(v, k, 61) < 0.5 ? 1 : 0; py += 1; if (px > 62 || py > 62) break; if (px % 32 > 29 || py % 32 > 29 || px % 32 < 2 || py % 32 < 1) continue; P(im, px, py, MB[v % 6 === 0 ? 4 : 3]); P(im, px - 1, py, MB[1]); } }
    for (let y = 0; y < 64; y++) for (const x of [31, 63]) { P(im, x, y, MB[0]); if (Gt(im, x - 1, y) !== MB[5] && Gt(im, x - 1, y) !== MB[6]) P(im, x - 1, y, MB[4]); }
    for (let x = 0; x < 64; x++) for (const y of [31, 63]) P(im, x, y, MB[0]);
    for (let x = 0; x < 64; x++) for (const y of [0, 32]) if (Gt(im, x, y) !== MB[6] && Gt(im, x, y) !== MB[5]) P(im, x, y, MB[4]);
    return im;
  } },
];
