// The Foundry EXTRAS ROSTER (23; the LARGE builder's). Canvas w x h px. Decals carry no outline and each has its cause drawn in; the
// room lays them at irregular places over its walls and floors (the library's anti-repetition layer: no two alike, never an even sprinkle).
// decals, 10 (_extras_a):
//   ex_glaze_runs      wall  62x96  big glaze runs: glass sweated out of six joints at their own heights, tapering to drops (no seam, no backing)
//   ex_soot_fan        wall  66x46  soot fanned up from a door head, soft-edged in broad bands, no tongues
//   ex_loam_splash     wall  42x30  loam flung off a trowel against the wall: splats with spatter thrown right and drips under them, a swipe
//   ex_sand_spill      floor 60x9   moulding sand spilt from a barrow at a wall foot: a low drift, a shovel's flat scrape, a trail of clots
//   ex_bronze_spatter  floor 50x8   bronze spat from a pour and frozen on the floor: dull beads and flat splashes fanned one way
//   ex_bar_scorch      floor 36x36  a wall foot where hot bars and tongs were leant to cool: four diagonal burns, the newest blackest
//   ex_brick_crack     wall  32x58  a stepped crack through firebrick joints from the heat's working, two spalled faces beside it
//   ex_verdigris_bolt  wall  30x64  a bronze fixing plate and the widening streaked verdigris stain the rain carried down under it
//   ex_chalk_drawing   wall  64x46  the founder's chalk in cream 2 px strokes: a bell on its centre line, a scale, a tally of pours
//   ex_trough_damp     floor 56x24  damp risen from the floor where the trough flooded: a low scalloped front crusted with salt, an
//                                   older tide line above it in places
// trims, 6 (_extras_b): ex_furnace_doorway (firebrick jambs on plinths, a segmental arch of headers and an iron tie with round pattress
//   plates over a 42 x 72 opening; frame only), ex_tie_rod (a furnace tie-rod length, turnbuckle, cast pattress plate and nut), ex_kerb_end
//   (a casting pit's firebrick kerb end with its iron nosing), ex_rail_stop (a crane rail's end stop: an oak buffer faced with iron, bolted
//   to the rail), ex_frame_plate (a bell-frame fish plate: four bolts through an iron plate), ex_hood_edge (the lip of a firebrick smoke
//   hood on its riveted iron angle, sooted from the lip; hung), ex_fire_doors (floor 96x80: the furnace bank's fire doors, laid once at its
//   foot in the bank's own Flemish bond, a door under an arch over an ash-pit door and a pair of warped leaves under a bearer)
// columns, 5 (_extras_c, floor, 124..130): ex_firebrick_pier (banded, corbelled, knocked at barrow height), ex_crane_post (oak in an iron
//   shoe, a bolster on knees under the runway's end, a hand-line ring), ex_bronze_column (cast bronze, verdigris, a luck patch rubbed bright),
//   ex_iron_column (cast iron, seam, collar, barrow scrapes), ex_furnace_buttress (three stages stepping in, a tie plate, a loam-packed crack)
// lights, 2 (_extras_d, flames ~78 over the floor at the 48 mount): ex_pitch_torch (a pitch torch in a forged wall sconce, pitch run over its
//   cup), ex_drying_brazier (a stemless half-basket of charcoal slung between two wall straps, one bar burnt through and sprung)
import { ex, blob, drip, H, cl, idx, vn, DP, FB, GZ, BZ, VG, LM, SD, I, WD, CH, E, Z, hl, vl, rc, on, sandHeap, line, rivet } from './_extras_kit.mjs';

// ---- big glaze runs on a hot furnace face (moved out of the wall fill): glass that sweated out of the bed joints and ran down the face.
// Each run starts at its own joint (no shared seam, no backing), 4..5 px of glass at its head with a short smear along the joint, thinning
// to 1 px as it goes and ending in a drop; a dark west edge, a blue-black body with a brown root, a 1 px cold sheen on its east edge; two
// runs meet and go on as one. Transparent all round
const glazeRuns = (img) => {
  const run = (x0, y0, len, w0, seed, o = {}) => { let x = x0;
    // the smear along the joint where it came out: 2 rows, tapered at both ends
    for (let i = -o.smL; i <= o.smR; i++) { const e = i < 0 ? -i / o.smL : i / Math.max(1, o.smR); img.px(x0 + i, y0, e > 0.7 ? GZ[1] : GZ[2]); if (e < 0.6) img.px(x0 + i, y0 + 1, i === o.smR ? GZ[4] : GZ[2]); }
    for (let j = 0; j < len; j++) { const v = j / len, w = Math.max(1, Math.round(w0 * (1 - v) ** 0.45)); if (j > 5 && j % 6 === 0 && H(j >> 2, seed, 3) > 0.55) x += H(j, seed, 4) > 0.6 ? 1 : -1;
      for (let i = 0; i < w; i++) { const c = w === 1 ? (j % 7 < 4 ? GZ[2] : GZ[1]) : i === 0 ? GZ[1] : i === w - 1 ? (j % 9 < 6 ? GZ[4] : GZ[2]) : i === 1 && j % 11 < 5 ? GZ[3] : GZ[2]; img.px(x + i, y0 + 2 + j, c); } }
    // the drop: a 2 x 3 bead with its sheen
    const X = x - (w0 > 3 ? 0 : 0), Y = y0 + 2 + len; img.px(X, Y, GZ[1]); img.px(X + 1, Y, GZ[2]); img.px(X, Y + 1, GZ[1]); img.px(X + 1, Y + 1, GZ[4]); img.px(X, Y + 2, GZ[0]); img.px(X + 1, Y + 2, GZ[1]); return x; };
  run(4, 4, 50, 6, 1, { smL: 3, smR: 6 }); run(18, 15, 70, 7, 2, { smL: 4, smR: 7 }); run(33, 8, 30, 5, 3, { smL: 2, smR: 5 });
  run(31, 47, 20, 4, 4, { smL: 2, smR: 3 }); run(44, 24, 58, 6, 5, { smL: 3, smR: 6 }); run(54, 41, 16, 4, 6, { smL: 2, smR: 3 });
};

// ---- soot over a furnace door: it fans up from the door's head (the bottom edge, as wide as the head, its ends rounded off), darkest along
// the head and widening as it climbs, its edges soft (three tones stepping out in broad bands that follow a slow, rounded outline: no
// tongues, no spikes), thinning to nothing at its top. Transparent round it
const sootFan = (img) => {
  const W = img.w, yb = img.h - 1, cx = W / 2, Hh = img.h - 2;
  for (let y = 0; y <= yb; y++) for (let x = 0; x < W; x++) { const h = (yb - y) / Hh, side = x < cx ? 0 : 1, hw = 14 + h * 16 + (vn(h * 2.4, side * 7, 11) - 0.5) * 7, dx = Math.abs(x + 0.5 - cx - h * 2) / hw;
    if (dx > 1) continue; const top = 0.86 + (vn(x * 0.05, 2, 12) - 0.5) * 0.12 - dx * dx * 0.08; if (h > top) continue;
    const d = Math.max(dx * dx * 0.85, (h / top) * 0.95 + dx * 0.25) + (vn(x * 0.1, y * 0.1, 13) - 0.5) * 0.3; if (y === yb && dx > 0.9) continue;
    img.px(x, y, d < 0.3 ? CH[0] : d < 0.55 ? CH[1] : d < 0.8 ? CH[2] : CH[3]); }
};

// ---- loam flung off a trowel: five round splats of different sizes, thick in the middle (lit on its upper right, a dark lower-left
// rim), clots spattered round each, most on the side the trowel swung toward (right); no drips (loam is stiff); a swipe scraped thin
const loamSplash = (img) => {
  const sp = [[10, 9, 5, 4, 1], [26, 6, 3, 2.5, 2], [22, 17, 4.5, 3.5, 3], [7, 21, 2.5, 2, 4], [34, 14, 2, 1.6, 5]];
  for (const [x, y, rx, ry, s] of sp) {
    blob(img, x, y, rx, ry, (dx, dy, d) => idx(LM, d > 0.78 ? (dx < 0 || dy > 0 ? 2 : 3) : dx - dy > 0.5 && d < 0.65 ? 4 : 3), { seed: s, wob: 0.55 });
    const n = Math.round(rx * 1.6); for (let k = 0; k < n; k++) { const a = (H(k, s, 1) - 0.35) * Math.PI * 1.6, r = rx * 1.3 + 1 + H(k, s, 2) * rx * 0.9, X = Math.round(x + Math.cos(a) * r), Y = Math.round(y + Math.sin(a) * r * (ry / rx)); img.px(X, Y, LM[3]); if (H(k, s, 3) > 0.5) img.px(X + 1, Y, LM[2]); }
  }
  for (let i = 0; i < 20; i++) { const X = 3 + i, Y = 27 - Math.round(Math.sin((i / 19) * Math.PI) * 2); img.px(X, Y, LM[i > 10 ? 4 : 3]); img.px(X, Y + 1, LM[2]); }
};

// ---- sand spilt at a wall foot from a barrow: a low drift heaped against nothing (it lies on the floor), its toe trailing out in clots to
// the left (the barrow went that way), a shovel's flat scrape cut in its right flank
const sandSpill = (img) => {
  const yb = img.h - 1; sandHeap(img, 14, 58, yb, 7, { seed: 3, peak: 0.62, b: 3 });
  for (let x = 44; x < 52; x++) { const top = yb - 4; for (let y = img.h - 8; y < top; y++) img.px(x, y, 0); img.px(x, top, SD[x < 50 ? 5 : 4]); }
  for (const [x, w] of [[2, 2], [6, 3], [10, 2]]) { rc(img, x, yb - 1, w, 2, SD[3]); img.px(x + w - 1, yb - 1, SD[4]); }
  img.px(4, yb, SD[2]); img.px(8, yb, SD[3]);
};

// ---- bronze spatter frozen on the floor: thrown from a pour on the right, the drops flattened and tailed to the left; beads near the pour
// big and round, splashes further out thin; dull bronze (never a bright dot: a gold dot on the floor reads as a pickup)
const bronzeSpatter = (img) => {
  const yb = img.h - 1, drops = [[44, 3, 2], [39, 4, 2], [35, 2, 1], [30, 5, 1], [26, 2, 1], [21, 4, 1], [16, 2, 1], [11, 3, 1], [7, 2, 1], [3, 2, 1], [33, 2, 2], [47, 2, 1]];
  for (const [x, l, h] of drops) { for (let i = 0; i < l; i++) for (let j = 0; j < h + (i === l - 1 && h > 1 ? 0 : 0); j++) img.px(x + i, yb - j, BZ[j === h - 1 ? (i === l - 1 ? 4 : 3) : 2]); img.px(x - 1, yb, BZ[1]); if (l > 3) img.px(x - 2, yb, BZ[1]); }
  // the biggest, a splash with a lifted rim where it struck and spread
  rc(img, 40, yb - 2, 6, 3, BZ[2]); hl(img, 41, yb - 3, 2, BZ[3]); img.px(45, yb - 3, BZ[4]); img.px(39, yb, BZ[1]); img.px(46, yb - 1, BZ[3]);
};

// ---- scorches at a wall foot where hot bars and tongs were leant to cool: four diagonal burns from the floor up to the right, each a dark
// core in a brown halo, the newest blackest, the oldest faded; where they cross, the later burn lies over the earlier
const barScorch = (img) => {
  const yb = img.h - 1, marks = [[4, 33, 0.55, 2], [12, 30, 0.08, 1], [17, 22, -0.35, 3], [21, 32, 0.32, 0]]; // foot x, length, lean, age (0 newest)
  for (const [x0, L, lean, age] of marks.sort((a, b) => b[3] - a[3])) { const C = age === 0 ? [DP[0], DP[1], E.firestone[1]] : age === 1 ? [DP[1], E.firestone[1], CH[2]] : age === 2 ? [E.firestone[1], CH[2], CH[3]] : [CH[2], CH[3], CH[3]];
    for (let j = 0; j < L; j++) { const X = Math.round(x0 + j * lean), w = j < 3 || j > L - 4 ? 1 : 2; img.px(X - 1, yb - j, C[2]); for (let i = 0; i < w; i++) img.px(X + i, yb - j, C[i === 0 ? 0 : 1]); img.px(X + w, yb - j, C[2]); } }
};

// ---- a stepped crack through firebrick: it runs down the joints (head joint, bed joint, head joint...), widest where the wall opened
// most, its lower lip lit; beside it two faces spalled off by the heat (a shallow scoop, its upper edge in shadow, its lower lip lit)
const brickCrack = (img) => {
  let x = 20, y = 1; const path = [];
  const legs = [[0, 5], [-7, 0], [0, 5], [-4, 0], [0, 5], [6, 0], [0, 5], [-9, 0], [0, 5], [-3, 0], [0, 5], [8, 0], [0, 5], [-5, 0], [0, 5], [0, 4]];
  for (const [dx, dy] of legs) { const n = Math.max(Math.abs(dx), Math.abs(dy)); for (let k = 0; k < n; k++) { path.push([x, y, dy ? 1 : 0]); x += Math.sign(dx); y += Math.sign(dy); } }
  path.forEach(([px, py, vert], k) => { const v = k / path.length, wide = v > 0.25 && v < 0.7; img.px(px, py, E.bronze[0]); if (wide) img.px(px + (vert ? -1 : 0), py + (vert ? 0 : -1), DP[0]); on(img, px, py, E.bronze[0]);
    if (k % 3 !== 1) { if (vert) img.px(px + 1, py, FB[3]); else img.px(px, py + 1, FB[3]); } });
  // the spalls: irregular scoops of exposed brick body beside the widest part
  // (a spall is bounded by the brick's joints: a flat-topped scoop, its top edge in shadow, its broken lower edge lit)
  for (const [x0, y0, w, h, s] of [[19, 17, 8, 3, 1], [5, 36, 7, 3, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const bite = Math.round(H(i, s, 4) * 1.6); if (j === h - 1 && (i < bite || i >= w - bite)) continue; img.px(x0 + i, y0 + j, j === 0 ? FB[1] : j === h - 1 ? FB[3] : FB[2]); }
  // a flake fallen and lodged in the crack's widest step
  img.px(13, 25, FB[4]); img.px(14, 25, FB[5]); img.px(13, 26, FB[2]);
};

// ---- a cast-bronze fixing plate let into the wall (an old bracket's seat, the bracket gone): a plate with two square bolt heads, dull and
// dark; the rain that ran over it for years has carried its verdigris down the wall in a stain that widens as it falls, streaked in long
// lines (darkest under the bolts), breaking up toward its foot where each wetting stopped at its own place
const verdigrisBolt = (img) => {
  const W = img.w, x0 = 4, y0 = 2, w = 22, cx = x0 + w / 2;
  for (let y = y0 + 7; y < img.h; y++) for (let x = 0; x < W; x++) { const v = (y - y0 - 7) / (img.h - y0 - 8), hw = w / 2 - 1 - v * 6, dx = Math.abs(x + 0.5 - cx) / hw; if (dx > 1) continue;
    const L = 0.55 + vn(x * 0.35, 1, 41) * 0.45 - dx * 0.25 + (Math.abs(x - (x0 + 5)) < 2 || Math.abs(x - (x0 + 16)) < 2 ? 0.2 : 0); if (v > L) continue;
    const st = vn(x * 0.55, y * 0.035, 42), bolt = Math.abs(x - (x0 + 5.5)) < 1.6 || Math.abs(x - (x0 + 16.5)) < 1.6;
    if (!bolt && st < 0.38 + v * 0.35) continue; img.px(x, y, VG[bolt && v < L * 0.7 ? 1 : st > 0.7 && v < 0.5 ? 1 : 0]); }
  // the plate: chamfered corners, lit top and east edge, a dull body; two bolt heads, the verdigris crusted along its foot
  for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { if ((j === 0 || j === 7) && (i === 0 || i === w - 1)) continue; const u = i / (w - 1); img.px(x0 + i, y0 + j, BZ[cl(2 + (j === 0 ? 2 : j === 1 ? 1 : 0) + (u > 0.8 ? 1 : 0) - (u < 0.08 ? 1 : 0) - (j === 7 ? 1 : 0), 0, 4)]); }
  for (const bx of [x0 + 4, x0 + 15]) { rc(img, bx, y0 + 3, 3, 3, BZ[3]); img.px(bx + 2, y0 + 3, BZ[5]); img.px(bx + 1, y0 + 3, BZ[4]); hl(img, bx, y0 + 5, 3, BZ[1]); for (const [i, j] of [[0, 6], [1, 6], [2, 6], [1, 7]]) img.px(bx + i, y0 + j, VG[1]); }
  for (let i = 2; i < w - 2; i++) if (vn(i * 0.5, 3, 43) > 0.45) img.px(x0 + i, y0 + 7, VG[1]);
};

// ---- the founder's chalk: a bell's outline drawn on the wall in 2 px chalk lines on its centre line (crown, shoulder, waist, sound bow,
// lip) over a scale marked in spans, and a tally of pours (a gate of four struck through) in the corner; the chalk cream, darker on the
// lower side of each stroke where it skipped over the wall's grain; a sleeve's smudge across the lower drawing
const chalkDrawing = (img) => {
  const c1 = E.creamH[1], c0 = E.creamH[0], cxl = 20, y0 = 3, h = 30, w = 17;
  const dot = (x, y, lo) => { img.px(x, y, lo || vn(x * 0.22, y * 0.22, 47) < 0.54 ? c0 : c1); };   // where the chalk skipped, only its duller lower side
  const stroke = (pts) => { for (let k = 0; k + 1 < pts.length; k++) { const [ax, ay] = pts[k], [bx, by] = pts[k + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)); for (let s2 = 0; s2 <= n; s2++) { const X = Math.round(ax + (bx - ax) * s2 / n), Y = Math.round(ay + (by - ay) * s2 / n); dot(X, Y, false); dot(X + 1, Y, false); dot(X, Y + 1, true); dot(X + 1, Y + 1, true); } } };
  const prof = [[0, 0.44], [0.06, 0.52], [0.35, 0.54], [0.68, 0.62], [0.87, 0.81], [1, 1]], hwAt = (v) => { for (let k = 0; k + 1 < prof.length; k++) { const [a, p] = prof[k], [c, q] = prof[k + 1]; if (v <= c) return w * (p + (q - p) * (v - a) / (c - a)); } return w; };
  for (const sd of [-1, 1]) stroke(Array.from({ length: 11 }, (_, k) => [cxl + sd * hwAt(k / 10) - (sd < 0 ? 1 : 0), y0 + (k / 10) * h]));
  stroke([[cxl - hwAt(0), y0], [cxl + hwAt(0) - 1, y0]]); stroke([[cxl - w - 1, y0 + h], [cxl + w, y0 + h]]);
  for (let y = y0 - 2; y < y0 + h + 3; y += 6) stroke([[cxl, y], [cxl, y + 2]]);
  // the scale under it: a line with its spans ticked
  stroke([[2, y0 + h + 6], [38, y0 + h + 6]]); for (const x of [2, 20, 37]) stroke([[x, y0 + h + 3], [x, y0 + h + 5]]);
  // the tally: four strokes and one struck through them
  for (const [x, l] of [[46, 9], [50, 8], [54, 9], [58, 8]]) stroke([[x, 5], [x + (l > 8 ? 1 : 0), 5 + l]]); stroke([[44, 13], [61, 6]]);
  // the smudge: a sleeve's pass across the lower part of the bell, the chalk dragged into a dull band
  for (let x = 24; x < 36; x++) for (let j = 0; j < 3; j++) if (img.a(x, y0 + 22 + j + (x >> 3)) || H(x >> 1, j, 44) > 0.55) img.px(x, y0 + 22 + j + (x >> 3), c0);
};

// ---- damp from the trough: the wet risen from the floor where the trough flooded, in a low scalloped front, darkest at the foot, its
// ends feathering out; along the front where it dries, salt in clusters (a second, older tide line a little higher in places)
const troughDamp = (img) => {
  const W = img.w, yb = img.h - 1;
  const front = (x) => { const e = Math.min(x, W - 1 - x); return Math.round(10 + vn(x * 0.16, 1, 4) * 8 + Math.sin(x * 0.3) * 1.5 - (e < 10 ? (10 - e) * 1.1 : 0)); };
  for (let x = 0; x < W; x++) { const F = front(x); if (F < 2) continue;
    for (let j = 0; j < F; j++) { const v = j / F + (vn(x * 0.5, j * 0.3, 8) - 0.5) * 0.15; img.px(x, yb - j, v < 0.4 ? DP[1] : v < 0.82 ? DP[2] : CH[2]); }
    if (H(x >> 1, 3, 5) > 0.42) { img.px(x, yb - F, E.limeH[1]); if (H(x, 4, 5) > 0.55) img.px(x, yb - F - 1, E.limeH[0]); }
    if (F > 8 && vn(x * 0.12, 3, 9) > 0.55 && H(x >> 1, 5, 6) > 0.4) img.px(x, yb - F - 4, E.limeH[0]); }
};

export const ITEMS = [
  ex('ex_glaze_runs', 'Big glaze runs on a furnace face: glass sweated out of six bed joints at their own heights, each a short smear along its joint and a run thinning from 4..5 px to a drop, dark west edge, blue-black body, cold sheen east; two meet and run on as one', 'wall', 62, 96, glazeRuns, { decal: true }),
  ex('ex_soot_fan', 'Soot fanned up from a furnace door\'s head: darkest along the head, widening as it climbs, soft-edged in broad bands, thinning to nothing; no tongues', 'wall', 66, 46, sootFan, { decal: true }),
  ex('ex_loam_splash', 'Loam flung off a trowel against the wall: four splats lit on their upper right, spatter thrown to the right, drips under the wettest, a trowel\'s swipe', 'wall', 42, 30, loamSplash, { decal: true }),
  ex('ex_sand_spill', 'Moulding sand spilt from a barrow on the floor: a low drift with a shovel\'s flat scrape in its flank and clots trailing off to the left', 'floor', 60, 9, sandSpill, { decal: true }),
  ex('ex_bronze_spatter', 'Bronze spat from a pour and frozen on the floor: dull beads and flattened splashes fanned to the left, the biggest with its lifted rim', 'floor', 50, 8, bronzeSpatter, { decal: true }),
  ex('ex_bar_scorch', 'Scorches at a wall foot where hot bars and tongs were leant to cool: four diagonal burns up from the floor, each a dark core in a brown halo, the newest blackest, crossing', 'floor', 36, 36, barScorch, { decal: true }),
  ex('ex_brick_crack', 'A stepped crack down the joints of firebrick from the heat\'s working, widest at its middle, with two faces spalled off beside it and a flake lodged in it', 'wall', 32, 58, brickCrack, { decal: true }),
  ex('ex_verdigris_bolt', 'A cast-bronze fixing plate in the wall (a bracket\'s seat), two bolt heads, and the verdigris the rain has carried down the wall under it in a widening streaked stain, darkest under the bolts, breaking up at its foot', 'wall', 30, 64, verdigrisBolt, { decal: true }),
  ex('ex_chalk_drawing', 'The founder\'s chalk on the wall in cream 2 px strokes: a bell\'s outline on its centre line over a scale in spans, a tally of four pours struck through, a sleeve\'s smudge', 'wall', 64, 46, chalkDrawing, { decal: true }),
  ex('ex_trough_damp', 'Damp risen at a wall foot where the trough flooded: dark wet in a low scalloped front crusted with salt where it dries, an older tide line above it in places', 'floor', 56, 24, troughDamp, { decal: true }),
];
