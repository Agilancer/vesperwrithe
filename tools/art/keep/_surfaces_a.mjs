// The Keep's surfaces, part A: ten walls. The castle's back wall is drawn in 8 px courses; where a wall is a different thing
// (panelling, a hung tapestry, lacquer) its pattern is a deliberate larger one. Rule of the light: upper right.
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, MB, GR, LF, BN, RU, SL, M, P, Gt, rect, canvas, shift, box, streaks, rv, dome, poly, line, glyph, masonry, coursePlan, wear, drip, sd } from './_surfaces_kit.mjs';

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
    const im = canvas(WD, 2);
    for (let px = 0; px < 64; px += 32) {
      const sx = px, sd0 = px / 32;
      // stile (west, 4 wide): vertical grain
      for (let y = 0; y < 64; y++) for (let i = 0; i < 4; i++) P(im, sx + i, y, idx(WD, 3 + (i === 3 ? 1 : i === 0 ? -1 : 0)));
      streaks(im, sx, 0, 4, 64, WD, 3, 10 + sd0, 4, { v: true, len: [8, 20], dt: [-1, -1] });
      // panel opening 28 x 56: rebate, chamfer, field
      const ox = sx + 4, oy = 8, ow = 28, oh = 56;
      rect(im, ox, oy, ow, oh, (i, j) => {
        const l = i, r = ow - 1 - i, t = j, b = oh - 1 - j;
        // rebate: 2 px, shaded under the rail above and the stile to the east, lit on its west lip
        if (t < 2 || r < 2 || l < 2 || b < 2) { let c = 2; if (t < 2) c = 1; else if (r < 2) c = 1; else if (l < 2) c = 3; else c = 2; return idx(WD, c); }
        // chamfer: 2 px; top and east catch the light, west and foot are dark
        const dt = t - 2, dr = r - 2, dl = l - 2, db = b - 2;
        if (dt < 2 || dr < 2 || dl < 2 || db < 2) {
          const m = Math.min(dt, dr, dl, db);
          if (m === dt && dt <= dr) return idx(WD, dt === 0 ? 5 : 4);
          if (m === dr) return idx(WD, dr === 0 ? 4 : 4);
          if (m === dl) return idx(WD, dl === 0 ? 1 : 2);
          return idx(WD, db === 0 ? 1 : 2);
        }
        return idx(WD, 3);
      });
      // the field: long straight grain and one cathedral figure
      streaks(im, ox + 4, oy + 4, 20, 48, WD, 3, 30 + sd0 * 7, 9, { v: true, len: [10, 24], dt: [-1, 1] });
      const fx = ox + 8 + sd0 * 6; for (let j = 0; j < 30; j++) { const w = Math.round(3 * Math.sin((j / 29) * Math.PI)); for (let i = -w; i <= w; i++) if (Math.abs(i) === w || (w === 0)) shift(im, fx + i, oy + 12 + j, -1); }
    }
    // the rail across (8 high): grain runs along it; an ogee bead on its lower edge; the stiles' tenons pegged through it
    for (let y = 0; y < 8; y++) for (let x = 0; x < 64; x++) { let t = 3; if (y === 0) t = 4; else if (y === 5) t = 4; else if (y === 6) t = 1; else if (y === 7) t = 2; P(im, x, y, idx(WD, t)); }
    streaks(im, 0, 1, 64, 4, WD, 3, 71, 6, { len: [8, 18], dt: [-1, 1] });
    for (const x of [0, 32]) { rect(im, x, 0, 4, 8, (i, j) => idx(WD, j === 0 ? 4 : i === 3 ? 4 : i === 0 ? 2 : 3)); P(im, x + 3, 5, idx(WD, 4)); }
    for (const x of [1, 33]) for (const y of [2]) { P(im, x, y, idx(WD, 1)); P(im, x + 1, y, idx(WD, 1)); P(im, x, y + 1, idx(WD, 1)); P(im, x + 1, y + 1, idx(WD, 4)); }
    return im;
  } },

  // 3. Stone hung with a tapestry: a rod on iron brackets, a millefleur field and a hart, a gold fringe, the wall between
  { k: 'tapestry_stone', title: 'Stone hung with a hunt tapestry', kind: 'wall', paint() {
    const rows = coursePlan(8, 8, 16, 26, 31);
    const { im, blocks } = masonry(rows, HL, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.3, seed: 33 });
    wear(im, blocks, { share: 0.5, seed: 8 });
    const X0 = 9, X1 = 54, Y0 = 5, Y1 = 56;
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
    const pts = [[15, 12, 0], [43, 11, 1], [24, 17, 1], [34, 20, 0], [16, 29, 1], [47, 31, 0], [20, 44, 0], [41, 42, 1], [30, 49, 1], [13, 39, 1], [49, 47, 0], [29, 10, 0]];
    for (const [fx, fy, k] of pts) flower(fx, fy, k ? GD : CP, k ? 2 : 3);
    // the hart: a stag at gaze, gold on the green, his antlers branching upward
    const sx = 29, sy = 24, G2 = GD[2], G3 = GD[3], G1 = GD[1];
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
    const im = canvas(WD, 2);
    for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 4; cx++) {
      const x0 = cx * 16, y0 = cy * 32, seed = cx * 3 + cy;
      // frame: 2 px lit on its top and east, dark on its west and foot
      rect(im, x0, y0, 16, 32, (i, j) => { const t = j === 0 ? 4 : j === 31 ? 1 : i === 15 ? 4 : i === 0 ? 2 : 3; return idx(WD, t); });
      // the sunk panel: a dark rebate ring, then the folds
      rect(im, x0 + 2, y0 + 2, 12, 28, (i, j) => idx(WD, (j === 0 || i === 11) ? 1 : 0));
      const top = (k) => [2, 1, 1, 2][k], bot = (k) => [2, 1, 1, 2][k];
      for (let f = 0; f < 3; f++) for (let k = 0; k < 4; k++) {
        const fx = x0 + 2 + f * 4 + k, t0 = y0 + 3 + top(k) + (f === 1 ? 1 : 0), t1 = y0 + 29 - bot(k) - (f === 1 ? 0 : 1);
        for (let y = t0; y < t1; y++) {
          const j = y - t0, ln = t1 - t0; let t = 3 + (k === 0 ? -1 : k === 1 ? 0 : k === 2 ? 1 : 1);
          if (j < 2) t += 1; else if (j > ln - 3) t -= 1;
          if (j > ln - 2 && k > 1) t -= 1;
          P(im, fx, y, idx(WD, t));
        }
      }
      // a roll at the head of each fold, where the cloth is gathered
      for (let f = 0; f < 3; f++) { rect(im, x0 + 3 + f * 4, y0 + 4 + (f === 1 ? 1 : 0), 3, 1, WD[5]); }
      // the pegs through the stile
      P(im, x0 + 1, y0 + 14, WD[1]); P(im, x0 + 1, y0 + 15, WD[1]); P(im, x0 + 14, y0 + 14, WD[5]);
      if (hash(cx, cy, 3) < 0.5) streaks(im, x0 + 3, y0 + 8, 10, 18, WD, 3, 90 + seed, 1, { v: true, len: [4, 8], dt: [-1, -1] });
    }
    return im;
  } },
];
