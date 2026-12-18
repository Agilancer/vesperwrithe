// The Menagerie's surfaces, part E: the gritstone wall and the banded walls laid on its course grid (roster in _surfaces_a.mjs).
// All 256 x 256. claw_grit is the plain gritstone: pecked faces on 8 px courses, a few faint scratches. Every banded wall keeps a
// plain top field on claw_grit's grid (gridField: the same stones in its own make, so a claw_grit tile stacks over it) and its band
// low, standing on the floor line at row 255:
//  mn_wall_claw_grit     pecked gritstone, blocks 12..40 long, grease and grime, faint claw scratches (the heavy sets are ex_claw_*)
//  mn_wall_cage_row      a dressed lintel course over three cages of their own widths between ashlar piers: 4 px round bars at
//                        10..11 px, flat riveted straps, rust collars; a bent bar, a feed hatch, a barred gate; straw in the dark
//  mn_wall_kennel_bays   limewashed rubble under a string course, three low kennel bays of their own shapes (an arched bay with a
//                        drop-bar, a lintelled bay with a half door, a small arched bay with a tether chain), grime up from the floor
//  mn_wall_trophy_studs  oak boarding under a capping rail: trophies on plaques at their own places (two cloven hooves with hairy
//                        fetlocks on shields, a ram's curl, ox horns, boar tusks, antelope horns, a bear's paw, an ivory tusk on
//                        hooks), empty studs and the ghost of a plaque taken down
//  mn_wall_tack          lime plaster over the lower wall, three oak peg rails at their own heights and lengths: a hames collar,
//                        a bridle, a girth, a halter with its lead, hobbles (two buckled straps on a short chain), a coil of line,
//                        a basket muzzle, a chain with a snap hook, a saddle on its bracket; empty pegs between
//  mn_wall_fresco        a fresco band low on the wall: eight beasts walking west on a dull ochre ground (elephant, camel,
//                        giraffe, lion, rhinoceros, ostrich, bear, crocodile), two of them lost to flaking, over a painted marble
//                        dado; the plaster's top edge broken back into the stone
import { Tx, Fig, gridField, sealWrap, CLAW_MAKE, blot, walk, pfbm, field, hash, rng, lerp, GR, LS, DP, IR, RU, WD, OC, GB, FC, CP, GD, GL, DT, BK, LT, BN, ST, VG, LM, BZ, RG, BU,
  barH, rivet, rustRun, strawMat, stalk, rope, timber } from './_surfaces_kit.mjs';

const W = 256, md = (a, n) => ((a % n) + n) % n, K = (x, y) => md(Math.round(x), W) + ',' + md(Math.round(y), W);
// the shadow a hung thing throws down and to the west, one pixel off its edge
function castShadow(T, set, d = -1) { for (const k of set) { const [x, y] = k.split(',').map(Number); if (!set.has(K(x - 1, y + 1))) T.add(x - 1, y + 1, d); } }
function layFig(T, F, set, contour = null) { F.lay(T, { contour }); for (const k of F.m.keys()) { const [x, y] = k.split(',').map(Number); set.add(K(x, y)); } }
// a strap 2 px wide along points, its east or upper pixel a step lighter
function strap2(F, pts, R, t) { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 1.5)), steep = Math.abs(by - ay) >= Math.abs(bx - ax);
  for (let k = 0; k <= n; k++) { const x = Math.round(lerp(ax, bx, k / n)), y = Math.round(lerp(ay, by, k / n)); if (steep) { F.put(x, y, R, t); F.put(x + 1, y, R, t + 0.6); } else { F.put(x, y, R, t + 0.6); F.put(x, y + 1, R, t); } } } }
// a horn along points, w0 at the base tapering to a point, growth rings, the side to the light a step up
function horn(F, pts, w0, R, t, ring = 4) { const L = []; for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)); for (let k = 0; k < n; k++) L.push([lerp(ax, bx, k / n), lerp(ay, by, k / n)]); }
  L.push(pts[pts.length - 1]); let s = 0;
  L.forEach(([x, y], i) => { if (i) s += Math.hypot(x - L[i - 1][0], y - L[i - 1][1]); const u = i / (L.length - 1), w = 1 + (w0 - 1) * (1 - u) ** 0.6, r = (w - 1) / 2;
    const [px, py] = i + 1 < L.length ? [L[i + 1][0] - x, L[i + 1][1] - y] : [x - L[i - 1][0], y - L[i - 1][1]], n = Math.hypot(px, py) || 1, nx = -py / n, ny = px / n, lit = nx - ny > 0 ? 1 : -1;
    const band = u < 0.8 && Math.floor(s / ring) % 2 === 1 ? -0.6 : 0, tip = u > 0.82 ? 1 : 0;
    for (let d = -Math.ceil(r); d <= Math.ceil(r); d++) { if (Math.abs(d) > r + 0.25) continue; F.put(x + nx * d, y + ny * d, R, t + band + tip + (d * lit >= r - 0.5 && r >= 1 ? 1 : d * lit <= -r + 0.5 && r >= 1 ? -0.6 : 0)); } }); }
// a buckle: a 5 x 4 iron frame with its tongue across, at (x, y)
function buckle(F, x, y) { for (let i = 0; i < 5; i++) { F.put(x + i, y, IR, i > 2 ? 4 : 3); F.put(x + i, y + 3, IR, 2); } for (let j = 1; j < 3; j++) { F.put(x, y + j, IR, 2); F.put(x + 4, y + j, IR, 4); } F.put(x + 1, y + 1, IR, 3); F.put(x + 2, y + 2, IR, 3); }
// a round bar 4 px wide down from y0 to y1 (x0 its west edge at each row from xf(y)): dark west, two mid, lit east
function bar4(T, xf, y0, y1, b = 2) { for (let y = y0; y <= y1; y++) { const x = xf(y); [b - 1, b, b, b + 1.4].forEach((t, i) => T.set(x + i, y, IR, t)); } }

// ---- the GRITSTONE: pecked faces on the shared grid, a rubbed flank run, grime down from a few joints, faint scratches
let CT = null;
function clawTx() { if (CT) return CT;
    const T = new Tx(W); gridField(T, CLAW_MAKE, [GR, 1], { blend: false });
    blot(70, 172, 40, 7, 1, (x, y) => T.add(x, y, -1), 0.3);                         // greased where a flank rubbed along it
    for (let k = 0; k < 16; k++) { const x = Math.floor(hash(k, 1, 4112) * W), y = Math.floor(hash(k, 2, 4112) * 32) * 8 + 7, n = 4 + Math.floor(hash(k, 3, 4112) * 8);
      for (let j = 1; j <= n; j++) { T.add(x, y + j, -1); if (j < n / 2) T.add(x + 1, y + j, -1); } }
    // faint scratches: two or three short strokes a step into the stone, 4..6 px, raked a little off the plumb
    const r = rng(4120); for (let k = 0; k < 13; k++) { const x = r() * W, y = r() * W, n = 2 + (r() < 0.45 ? 1 : 0), a = (r() - 0.5) * 0.9, L = 4 + Math.floor(r() * 3), g = 2 + Math.floor(r() * 2);
      for (let i = 0; i < n; i++) { const x0 = x + i * g, y0 = y + Math.round((r() - 0.5) * 2), len = L - (i === n - 1 ? 1 : 0); for (let s = 0; s < len; s++) T.add(x0 + Math.sin(a) * s, y0 + Math.cos(a) * s, -1); } }
    sealWrap(T); return (CT = T); }
// a banded wall's field slid along by dx (so no two walls, nor claw_grit, lay the same stones in the same place), then its top four
// courses (rows 0..31) laid from claw_grit's own, slid the same: a claw_grit tile set over it joins on a plain bed joint with no
// change of tone (each row the very mean of claw_grit's); the field's fade into the wall's own make follows below (gridField)
function clawTop(T, dx) { const C = clawTx(), R = T.R.slice(), t = T.t.slice();
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = y * W + md(x + dx, W); T.set(x, y, R[i], t[i]); }
  for (let y = 0; y < 32; y++) for (let x = 0; x < W; x++) T.set(x, y, C.ramp(x + dx, y), C.tone(x + dx, y)); }

export const ITEMS = [
  { k: 'mn_wall_claw_grit', title: 'gritstone: pecked faces on 8 px courses, grease and grime, a few faint claw scratches', kind: 'wall', paint() {
    return clawTx().img(); } },

  // ---- the CAGE ROW. Rows: field 0..103, the lintel course 104..111, the cages 112..235, the sill 236..241, the base 242..255.
  { k: 'mn_wall_cage_row', title: 'cage row: three barred cages between ashlar piers under a dressed lintel, straw in the dark', kind: 'wall', paint() {
    const T = new Tx(W); gridField(T, [[LS, 1.6], [GR, 1], [LS, 1]], [GR, 0]); clawTop(T, 37);
    const yO = 112, sill = 236, piers = [[-9, 18], [79, 18], [141, 16]], cages = [{ x0: 9, x1: 79, straps: [142, 198], kind: 'bent' }, { x0: 97, x1: 141, straps: [134, 184], kind: 'hatch' }, { x0: 157, x1: 247, straps: [128, 190], kind: 'gate' }];
    // the lintel course: long dressed stones of the buff bed, fine joints, the top arris lit, a drafted margin along the foot
    const lj = [14, 75, 133, 196, 238];
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { let t = j === 0 ? 4 : j === 1 ? 3.6 : j === 6 ? 2 : j === 7 ? 1 : 3; if (lj.includes(x)) t = 1; else if (lj.includes(x - 1) && j < 7) t = Math.max(t, 3.6);
      T.set(x, 104 + j, LS, t - (j > 1 && j < 6 && md(x * 5 + j * 3, 13) === 0 ? 0.7 : 0)); }
    // the piers: one dressed stone a course (16 rows), fine bed joints, a drafted margin round each face, the east arris lit
    for (const [px, pw] of piers) for (let c = 0; c < 8; c++) { const y0 = yO + c * 16, split = hash(px, c, 4205) < 0.3, sx = px + 4 + Math.floor(hash(c, px, 4206) * (pw - 8));
      for (let j = 0; j < 16 && y0 + j < sill; j++) for (let i = 0; i < pw; i++) { const x = px + i, joint = j === 15 || (split && i === sx - px), ii = split && i > sx - px ? i - (sx - px) : i, w = split ? (i > sx - px ? pw - (sx - px) : sx - px) : pw;
        let t = joint ? 1 : j === 0 ? 4 : i === pw - 1 || (split && i === sx - px - 1) ? 3.8 : i === 0 || ii === 1 ? 2 : j === 14 ? 2 : j === 1 ? 3.4 : 3;
        if (!joint && j > 2 && j < 13 && ii > 1 && ii < w - 2 && md(ii * 3 + j * 7 + c, 11) === 0) t -= 0.7;                 // the claw-tooled field, dressed in short strokes
        T.set(x, y0 + j, LS, t); } }
    for (let x = 0; x < W; x++) { T.add(x, yO, -1.4); T.add(x, yO + 1, -0.8); }                                             // the lintel's shadow
    // the cages
    cages.forEach((cg, ci) => { const { x0, x1 } = cg, hp = (x) => Math.round(7 + 3 * Math.sin((x - x0) * 0.19 + ci * 2) + 2 * Math.sin((x - x0) * 0.53 + ci));
      for (let y = yO; y < sill; y++) for (let x = x0; x < x1; x++) { const fy = y - yO, farJ = md(fy, 10) === 9 || (md(fy, 20) < 10 ? md(x - x0 + ci * 7, 23) === 0 : md(x - x0 + ci * 5 + 11, 27) === 0);
        T.set(x, y, DP, fy < 10 ? 0 : farJ ? 0.4 : 1.2); }
      for (let y = yO + 4; y < sill; y++) { T.set(x0, y, LS, 2); T.set(x0 + 1, y, LS, 1.4); T.set(x1 - 1, y, DP, 0); }                // west reveal lit, east in shade
      for (let x = x0 + 2; x < x1 - 1; x++) { const top = sill - hp(x); for (let y = top; y < sill; y++) T.set(x, y, OC, y === top ? 2 : y < top + 3 ? 1 : 0.4); }
      strawMat(T, x0 + 3, sill - 9, x1 - x0 - 6, 8, 4210 + ci, { per: 12, bT: 1, paleT: 1, mask: (x, y) => y >= sill - hp(x) });
      // the bars: 4 px round, 10..11 apart; a rust collar where each goes into the lintel and the sill
      const bars = []; for (let bx = x0 + 5, k = 0; bx + 4 <= x1 - 4; bx += k++ % 3 === 1 ? 11 : 10) bars.push(bx);
      bars.forEach((bx, bi) => { const bend = cg.kind === 'bent' && bi === 3 ? (y) => (y > 150 && y < 204 ? Math.round(3 * Math.sin((Math.PI * (y - 150)) / 54)) : 0) : () => 0;
        if (cg.kind === 'hatch' && bi === 1) { bar4(T, (y) => bx, yO, 192); bar4(T, (y) => bx, 214, sill - 1); }
        else bar4(T, (y) => bx + bend(y), yO, sill - 1);
        for (let i = -1; i < 5; i++) { T.set(bx + i, yO + 2, RU, i === 4 ? 2 : 1); T.set(bx + i, yO + 3, RU, 0.4); T.set(bx + i, sill - 3, RU, i === 4 ? 2 : 1); T.set(bx + i, sill - 2, RU, 0.4); }
        rustRun(T, bx + 1, sill + 1, 2 + Math.floor(hash(bx, 1, 4204) * 4), bx); });
      // flat straps across the bars, riveted at each
      for (const sy of cg.straps) { for (let x = x0 + 2; x < x1 - 2; x++) [3.4, 2.6, 2.6, 1].forEach((t, j) => T.set(x, sy + j, IR, t)); for (const bx of bars) rivet(T, bx + 1, sy + 1, IR, 3.4); rustRun(T, x0 + 8 + (sy % 9), sy + 4, 6, sy); }
      if (cg.kind === 'hatch') { const hx = bars[1] - 4, hw = 12; for (let j = 0; j < 22; j++) for (let i = 0; i < hw; i++) { const e = i === 0 || i === hw - 1 || j === 0 || j === 21;
          T.set(hx + i, 193 + j, IR, e ? (j === 0 || i === hw - 1 ? 3.4 : 1) : 2 + (i === hw - 2 ? 0.6 : 0) - (j === 20 ? 1 : 0)); }
        rivet(T, hx + 2, 195); rivet(T, hx + 8, 195); rivet(T, hx + 2, 210); rivet(T, hx + 8, 210); T.set(hx + 5, 203, IR, 4); T.set(hx + 6, 203, IR, 4); T.set(hx + 5, 204, IR, 0.6); rustRun(T, hx + 4, 215, 5, 9); }
      if (cg.kind === 'gate') { const gx0 = bars[2] - 4, gx1 = bars[5] + 8;
        for (let y = yO + 8; y < sill - 4; y++) { [1, 2.6, 3.4].forEach((t, i) => { T.set(gx0 + i, y, IR, t); T.set(gx1 - 3 + i, y, IR, t); }); }
        for (const gy of [yO + 8, sill - 7]) for (let x = gx0; x < gx1; x++) [3.4, 2.6, 1].forEach((t, j) => T.set(x, gy + j, IR, t));
        for (const hy of [yO + 16, 170, sill - 16]) { for (let j = 0; j < 5; j++) { T.set(gx0 - 2, hy + j, IR, j === 0 ? 4 : 2); T.set(gx0 - 1, hy + j, IR, 3); } }      // the hinge knuckles on their pintle
        for (let i = 0; i < 6; i++) { T.set(gx1 + i - 1, 176, IR, i > 3 ? 4 : 3); T.set(gx1 + i - 1, 177, IR, 1.4); } T.set(gx1 + 4, 178, IR, 3); T.set(gx1 + 4, 179, IR, 2);   // the drop latch
        rustRun(T, gx1 - 2, sill - 4, 4, 5); }
    });
    // the sill: one course of long dressed stones, worn and lit along the top, a dark bed under
    const sj = [30, 91, 150, 213];
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) T.set(x, sill + j, LS, sj.includes(x) ? 1 : [4, 3.4, 3, 3, 2, 1][j]);
    for (let x = 0; x < W; x++) { T.add(x, sill + 6, -1); T.add(x, 254, -0.6); }
    sealWrap(T); return T.img(); } },
  // ---- KENNEL BAYS. Rows: field 0..111 (limewashed, the wash brushed up unevenly into the top courses), the string course
  // 112..119, limewashed rubble 120..255 with three bays on the floor and grime splashed up the wash from it.
  { k: 'mn_wall_kennel_bays', title: 'kennel bays: limewashed rubble under a string course, three low bays of their own make', kind: 'wall', paint() {
    const T = new Tx(W); gridField(T, [[GB, 0], [LM, 0], [GB, 0]], [DP, 2]); clawTop(T, 83);
    for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) { const jt = md(x * 7 + 3, 53) === 0 || md(x + 19, 71) === 0;
      T.set(x, 112 + j, GR, jt && j < 7 ? 1 : [4, 3.6, 3, 3, 3, 2.4, 2, 0][j] - (j > 1 && j < 5 && hash(x >> 3, j, 5505) < 0.2 ? 0.7 : 0)); }
    // the rubble: courses of flattish stones of their own sizes, the wash over stone and joint alike
    const r = rng(5520), own = new Int32Array(W * W), dots = new Float32Array(W * W), es = new Float32Array(W * W); let id = 0, y = 120;
    while (y < 256) { const h = 6 + Math.floor(r() * 6); let x = r() * 12; const xs = x;
      while (x < xs + W - 6) { const w = 8 + r() * 16, hh = Math.min(h - 0.5 + r() * 2, w * 0.6), cx = x + w / 2, cy = y + h / 2 + (r() - 0.5) * 2, sd = r() * 6; id++;
        for (let j = -Math.ceil(hh / 2) - 1; j <= Math.ceil(hh / 2) + 1; j++) for (let i = -Math.ceil(w / 2) - 1; i <= Math.ceil(w / 2) + 1; i++) { const u = i / (w / 2), v = j / (hh / 2), a = Math.atan2(v, u);
          const e = (Math.abs(u) ** 3 + Math.abs(v) ** 3) ** (1 / 3) * (1 + 0.1 * Math.sin(a * 2 + sd) + 0.07 * Math.sin(a * 3 + sd * 1.3)), Y = Math.round(cy + j), X = md(Math.round(cx + i), W);
          if (e >= 1 || Y < 120 || Y > 255 || own[Y * W + X]) continue; own[Y * W + X] = id; dots[Y * W + X] = u * 0.62 - v * 0.78; es[Y * W + X] = e; }
        x += w + 1 + r() * 1.5; }
      y += h; }
    const flake = new Uint8Array(W * W); for (const [cx, cy, rx, ry, sd] of [[60, 150, 14, 7, 1], [168, 136, 9, 6, 2], [226, 188, 12, 5, 3], [92, 214, 7, 5, 4], [12, 176, 6, 4, 5]]) blot(cx, cy, rx, ry, sd, (x, y) => { flake[md(y, W) * W + md(x, W)] = 1; }, 0.35);
    for (let y = 120; y < 256; y++) for (let x = 0; x < W; x++) { const i = y * W + x, o = own[i], up = own[(y - 1) * W + x];
      if (flake[i]) { if (o) T.set(x, y, GR, 2 + (dots[i] > 0.5 ? 1 : es[i] > 0.8 && dots[i] < 0 ? -1 : 0)); else T.set(x, y, DT, up ? 0 : 1); continue; }
      if (o) T.set(x, y, dots[i] > 0.55 ? LM : es[i] > 0.82 && dots[i] < 0 ? GB : LM, dots[i] > 0.55 ? 1 : 0); else T.set(x, y, up ? DP : GB, up ? 2 : 0); }
    for (let x = 0; x < W; x++) { T.add(x, 120, -1); T.add(x, 121, -0.6); }
    // grime splashed up the wash from the floor, highest by the bays
    for (let x = 0; x < W; x++) { const top = 236 - Math.round(6 * pfbm(x, 0, 9, 1, 5530, W, W, 2) + 4 * Math.sin(x * 0.11)); for (let y = top; y < 256; y++) { if (y === top && md(x, 3) === 1) continue;
      const R = T.ramp(x, y); if (R === LM || R === GB) T.re(x, y, DT, R === LM ? 2 : 1); } }
    // the bays: an arched bay with a drop-bar, a lintelled bay with a half door, a small arched bay with a tether chain
    const floor = 250, bays = [{ x0: 16, w: 32, top: 222, rise: 7, kind: 'bar' }, { x0: 100, w: 42, top: 206, rise: 0, kind: 'door' }, { x0: 186, w: 24, top: 224, rise: 9, kind: 'chain' }];
    bays.forEach((b, bi) => { const cx = b.x0 + b.w / 2, R = b.rise ? (b.w * b.w / 4 + b.rise * b.rise) / (2 * b.rise) : 0, oy = b.top - b.rise + R;
      const top = (x) => (b.rise ? Math.ceil(oy - Math.sqrt(Math.max(0, R * R - (x + 0.5 - cx) ** 2))) : b.top);
      for (let x = b.x0; x < b.x0 + b.w; x++) for (let y = top(x); y < floor; y++) T.set(x, y, DP, y < top(x) + 3 ? 0 : y > floor - 10 ? 1.4 : 1);
      for (let y = top(b.x0); y < floor; y++) { T.set(b.x0, y, LM, 0); T.set(b.x0 + b.w - 1, y, DP, 0); }
      const hp = (x) => Math.round(4 + 2.5 * Math.sin((x - b.x0) * 0.31 + bi * 2) + 1.4 * Math.sin((x - b.x0) * 0.83 + bi));
      if (b.kind !== 'door') { for (let x = b.x0 + 1; x < b.x0 + b.w - 1; x++) for (let y = floor - hp(x); y < floor; y++) T.set(x, y, OC, y === floor - hp(x) ? 2.4 : y < floor - hp(x) + 2 ? 1.6 : 0.6);
        strawMat(T, b.x0 + 2, floor - 8, b.w - 3, 7, 5510 + bi, { per: 10, bT: 1.6, paleT: 1, mask: (x, y) => y > floor - hp(x), node: false }); }
      if (b.rise) { const ring = 5; for (let y = b.top - b.rise - ring - 2; y <= b.top + 2; y++) for (let x = b.x0 - 6; x < b.x0 + b.w + 6; x++) { const dx = x + 0.5 - cx, dy = oy - (y + 0.5), d = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
          if (d < R || d >= R + ring + 1 || y > top(b.x0) + 1) continue; if (d >= R + ring) { T.set(x, y, GB, 0); continue; }
          const step = 6.5 / R, k = Math.floor(th / step); if ((th - k * step) * d < 1) { T.set(x, y, GB, 0); continue; }
          T.set(x, y, LM, d >= R + ring - 1 || ((k + 1) * step - th) * d < 2 ? 1 : 0); } }
      else { for (let x = b.x0 - 4; x < b.x0 + b.w + 4; x++) [3.4, 3, 2.4, 2, 1].forEach((t, j) => T.set(x, b.top - 5 + j, WD, t - (md(x * 3, 17) === 0 && j === 2 ? 1 : 0))); for (let x = b.x0 - 4; x < b.x0 + b.w + 4; x++) T.add(x, b.top, -1); }
      // the threshold: one worn stone, lit along its top
      for (let x = b.x0 - 3; x < b.x0 + b.w + 3; x++) for (let j = 0; j < 6; j++) T.set(x, floor + j, GR, j === 0 ? 4 : j === 1 ? 3.4 : j === 5 ? 1 : x === b.x0 + b.w + 2 ? 3.6 : 2.6);
      for (let k = 0; k < 4; k++) stalk(T, b.x0 + 2 + Math.floor(hash(k, bi, 5504) * (b.w - 6)), floor + (k % 2), 3 + (k % 3), 0.5 + (k % 2) * 0.4, OC, 2.4, { node: false });
      if (b.kind === 'bar') { const by = 232; for (let x = b.x0 - 4; x < b.x0 + b.w + 4; x++) [3.4, 3, 2, 1].forEach((t, j) => T.set(x, by + j, WD, t)); for (const sx of [b.x0 - 5, b.x0 + b.w + 3]) for (let j = -1; j < 5; j++) { T.set(sx, by + j, IR, j === -1 ? 4 : 2); T.set(sx + 1, by + j, IR, 3); } rustRun(T, b.x0 + b.w + 3, by + 5, 5, 7); }
      if (b.kind === 'door') { const dy = 226, bw = [7, 9, 8, 9, 9]; let x = b.x0 + 1; for (const w of bw) { for (let i = 0; i < w && x + i < b.x0 + b.w - 1; i++) for (let y = dy; y < floor; y++) T.set(x + i, y, WD, i === 0 ? 0.6 : i === w - 1 ? 2.6 : y === dy ? 2.6 : 1.6 - (md(i * 5 + y, 13) === 0 ? 0.7 : 0)); x += w; }
        for (const ly of [dy + 4, floor - 7]) for (let x = b.x0 + 1; x < b.x0 + b.w - 1; x++) [2.6, 1.6, 0.6].forEach((t, j) => T.set(x, ly + j, WD, t));
        for (const hy of [dy + 5, floor - 6]) { for (let x = b.x0 - 2; x < b.x0 + 14; x++) T.set(x, hy, IR, x > b.x0 + 10 ? 2.4 : 3); T.set(b.x0 - 3, hy, IR, 4); T.set(b.x0 - 3, hy + 1, IR, 2); } }
      if (b.kind === 'chain') { const tx = b.x0 + b.w - 4, ty = top(tx) + 6; for (let a = 0; a < 10; a++) T.set(tx + 1 + Math.round(Math.cos(a / 1.6) * 1.6), ty + Math.round(Math.sin(a / 1.6) * 1.6), IR, 3);
        for (let k = 0; k < 9; k++) { const yy = ty + 3 + k * 2, xx = tx - Math.round(k * 0.6); if (k % 2) { T.set(xx, yy, IR, 3); T.set(xx, yy + 1, IR, 1.6); } else { T.set(xx - 1, yy, IR, 2); T.set(xx + 1, yy, IR, 3.4); } } }
    });
    // a vent slit over the big bay, a tether ring leaded into the wall between the first two
    { const vx = 119, vy = 170; for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) T.set(vx + i, vy + j, DP, j < 3 ? 0 : 0.6); for (let i = -2; i < 6; i++) { T.set(i + vx, vy - 1, GR, 3.6); T.set(i + vx, vy - 2, GR, 4); T.set(i + vx, vy + 10, GR, 3); } }
    { const x = 74, y = 196; T.set(x, y, IR, 2); T.set(x + 1, y, IR, 3); for (let a = 0; a < 16; a++) { const px = Math.round(x + 0.5 + Math.cos(a / 2.55) * 2.5), py = Math.round(y + 4 + Math.sin(a / 2.55) * 3); T.set(px, py, IR, Math.cos(a / 2.55) > 0.3 ? 4 : 2); } rustRun(T, x, y + 8, 7, 3); }
    sealWrap(T); return T.img(); } },
  // ---- TROPHY STUDS. Rows: field 0..63, the capping rail 64..69, oak boarding 70..247, the skirting 248..255.
  { k: 'mn_wall_trophy_studs', title: 'trophy boards: oak boarding under a cap rail, horns, a hoof and a tusk on plaques at their own places', kind: 'wall', paint() {
    const T = new Tx(W); gridField(T, [[LS, 3], [GR, 2], [LS, 2]], [LS, 1]); clawTop(T, 131);
    // upright boards of their own widths: a dark joint, the east arris lit, grain and a knot or a check, a stained board here and there
    const r = rng(5610), ws = []; let sum = 0; while (sum < W) { const w = 9 + Math.floor(r() * 7); ws.push(w); sum += w; } ws[ws.length - 1] -= sum - W; if (ws[ws.length - 1] < 7) { const l = ws.pop(); ws[ws.length - 1] += l; }
    let bx = 0; ws.forEach((w, bi) => { const base = hash(bi, 1, 5611) < 0.18 ? 1.4 : 2; for (let y = 70; y < 248; y++) T.set(bx, y, BZ, 0);
      timber(T, bx + 1, 70, w - 1, 178, BZ, base, 5612 + bi, { vert: true, knots: 1 + (bi % 2), check: hash(bi, 2, 5611) < 0.35 });
      for (const [cy, k] of [[77, 3], [240, 4]]) { const nx = bx + 2 + Math.floor(hash(bi, k, 5611) * (w - 5)), ny = cy + Math.floor(hash(bi, k + 5, 5611) * 4) - 2; T.set(nx, ny, IR, 3); T.set(nx + 1, ny, IR, 2); }
      bx += w; });
    for (let x = 0; x < W; x++) { [4, 3.4, 3, 1, 2.4, 0.6].forEach((t, j) => T.set(x, 64 + j, WD, md(x - 41, 131) === 0 && j > 0 ? 1 : t)); T.add(x, 70, -1.2); T.add(x, 71, -0.6);
      [3, 2.4, 2, 2, 2, 1.4, 1, 0.4].forEach((t, j) => T.set(x, 248 + j, WD, md(x - 97, 173) === 0 && j > 0 ? 0.6 : t - (j > 1 && j < 6 && hash(x >> 2, j, 5613) < 0.15 ? 0.7 : 0))); }
    const held = new Set(), lay = (F) => layFig(T, F, held, null);
    // a plaque of stained oak: shield (0), oblong (1), round-headed (2) or round (3); its chamfer lit up and east, a dull brass pin or two
    const plaque = (F, x, y, w, h, shape) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i - (w - 1) / 2, v = j - (h - 1) / 2;
        if (shape === 0 && j > h - w * 0.6 && Math.abs(u) > (h - j) * 0.85) continue; if (shape === 1 && (j === 0 || j === h - 1) && (i === 0 || i === w - 1)) continue;
        if (shape === 2 && j < w / 2 && u * u + (w / 2 - j) ** 2 > (w / 2) ** 2) continue; if (shape === 3 && (u / (w / 2)) ** 2 + (v / (h / 2)) ** 2 > 1) continue; F.put(x + i, y + j, WD, 3); }
      for (const k of [...F.m.keys()]) { const [px, py] = k.split(',').map(Number); if (px < x || px >= x + w || py < y || py >= y + h) continue; const n = !F.has(px, py - 1), e = !F.has(px + 1, py), s = !F.has(px, py + 1), ww = !F.has(px - 1, py);
        F.put(px, py, WD, n || e ? 4 : s || ww ? 1 : (!F.has(px + 2, py) || !F.has(px, py - 2)) ? 3.6 : 3); }
      F.put(x + 2, y + h - 4, GD, 1); F.put(x + w - 3, y + 3, GD, 2); };
    const boss = (F, cx, cy, rr) => { for (let j = -rr; j <= rr; j++) for (let i = -rr - 1; i <= rr + 1; i++) { if ((i / (rr + 1)) ** 2 + (j / rr) ** 2 > 1) continue; F.put(cx + i, cy + j, DT, 2 + (i - j > rr * 0.6 ? 1.2 : i - j < -rr ? -0.8 : 0)); } };
    // a cloven hoof, mounted toe down: the haired cannon out of a brass collar, the fetlock's long hair falling over the coronet,
    // the two claws of the hoof side by side with the cleft dark between them and parted at the tips, the dewclaws behind
    { const x = 12, y = 88, F = new Fig(), cx = x + 9; plaque(F, x, y, 18, 22, 0);
      for (let i = -3; i <= 3; i++) { F.put(cx + i, y + 12, GD, i > 0 ? 2 : 1); F.put(cx + i, y + 13, GD, 0.6); }
      for (let j = 14; j < 20; j++) for (let i = -2; i <= 2; i++) F.put(cx + i, y + j, DT, i === 2 ? 3.4 : i === -2 ? 1 : md(j + i, 3) === 0 ? 1.6 : 2.4);
      for (let j = 20; j < 27; j++) for (let i = -4; i <= 4; i++) { const len = 25 + (md(i * 7 + 3, 5) < 2 ? 1 : 0) - (Math.abs(i) === 4 ? 2 : 0); if (j > len) continue; F.put(cx + i, y + j, md(i, 2) ? OC : GB, md(i, 2) ? (i > 0 ? 3 : 2) : (i > 0 ? 1.6 : 1)); }
      for (const d of [-5, 5]) { F.put(cx + d, y + 23, GB, d > 0 ? 1.6 : 0.6); F.put(cx + d, y + 24, GB, 0.6); }
      for (let i = -4; i <= 4; i++) F.put(cx + i, y + 27, DT, 0.6);
      for (let j = 28; j < 38; j++) { const k = j - 28, ins = k < 5 ? 0 : (k - 4) >> 1; for (const sg of [-1, 1]) { const o0 = 1 + (k > 7 ? 1 : 0), o1 = 4 - ins; for (let o = o0; o <= o1; o++) F.put(cx + sg * o, y + j, GB, o === o1 ? (sg > 0 ? 2.4 : 0.4) : o === o0 ? 0.6 : 1.4 + (sg > 0 ? 0.3 : 0)); }
        F.put(cx, y + j, DP, 0); if (k > 7) { F.put(cx - 1, y + j, DP, 0); F.put(cx + 1, y + j, DP, 0); } }
      lay(F); }
    // a ram's curl on a round plaque
    { const x = 52, y = 140, F = new Fig(); plaque(F, x, y, 16, 16, 3); boss(F, x + 8, y + 8, 3);
      const P = [[x + 9, y + 6]]; for (let k = 0; k <= 18; k++) { const t = k / 18, th = -0.3 * Math.PI - t * 1.75 * Math.PI, rr = 11 - 6 * t; P.push([x + 4 + Math.cos(th) * rr, y + 1 + Math.sin(th) * rr]); } horn(F, P, 6, GB, 1.2, 2); lay(F); }
    // ox horns spreading from an oblong plaque
    { const x = 98, y = 98, F = new Fig(); plaque(F, x, y, 14, 12, 1); boss(F, x + 7, y + 5, 3);
      horn(F, [[x + 4, y + 4], [x - 4, y + 3], [x - 11, y], [x - 14, y - 6], [x - 13, y - 11]], 5, FC, 2.6); horn(F, [[x + 10, y + 4], [x + 18, y + 3], [x + 25, y], [x + 28, y - 6], [x + 27, y - 11]], 5, FC, 2.4); lay(F); }
    // boar tusks on a small plaque
    { const x = 178, y = 122, F = new Fig(); plaque(F, x, y, 12, 12, 1); boss(F, x + 6, y + 6, 2);
      horn(F, [[x + 4, y + 6], [x - 1, y + 4], [x - 4, y - 2], [x - 1, y - 8]], 4, BN, 1); horn(F, [[x + 8, y + 6], [x + 13, y + 4], [x + 16, y - 2], [x + 13, y - 8]], 4, BN, 1.3); lay(F); }
    // antelope horns, long, ringed and straight, from a round-headed plaque
    { const x = 214, y = 100, F = new Fig(); plaque(F, x, y, 12, 16, 2); boss(F, x + 6, y + 6, 3);
      horn(F, [[x + 4, y + 4], [x + 2, y - 8], [x, y - 22]], 4, DT, 2.6, 2); horn(F, [[x + 8, y + 4], [x + 10, y - 8], [x + 13, y - 21]], 4, DT, 2.4, 2); lay(F); }
    // goat horns sweeping back from a shield
    { const x = 232, y = 172, F = new Fig(); plaque(F, x, y, 14, 16, 0); boss(F, x + 7, y + 5, 3);
      horn(F, [[x + 5, y + 3], [x + 4, y - 7], [x + 1, y - 15], [x - 4, y - 20]], 5, DT, 2, 3); horn(F, [[x + 9, y + 3], [x + 9, y - 7], [x + 7, y - 16], [x + 3, y - 22]], 5, DT, 2.6, 3); lay(F); }
    // two short battens at their own heights: an ivory tusk laid on the hooks of one, the other's hooks empty (one bent)
    for (const [x0, x1, by] of [[20, 92, 196], [158, 212, 214]]) { for (let x = x0; x < x1; x++) [3.4, 3, 2, 1].forEach((t, j) => T.set(x, by + j, WD, x === x1 - 1 ? t + 0.6 : x === x0 ? t - 1 : t)); for (let x = x0; x < x1; x++) T.add(x - 1, by + 4, -1);
      rivet(T, x0 + 3, by + 1, IR, 3); rivet(T, x1 - 6, by + 1, IR, 3); }
    { const F = new Fig(); for (const hx of [36, 70]) { for (let j = 0; j < 7; j++) F.put(hx, 200 + j, IR, j > 4 ? 2 : 3); F.put(hx + 1, 206, IR, 3); F.put(hx + 2, 205, IR, 4); }
      horn(F, [[90, 204], [76, 207], [60, 207], [44, 205], [32, 201], [26, 195]], 6, BN, 1, 7); lay(F); }
    { const F = new Fig(); for (const [hx, bent] of [[170, 0], [196, 1]]) { for (let j = 0; j < 6; j++) F.put(hx + (bent && j > 2 ? 1 : 0), 218 + j, IR, 3); F.put(hx + 1 + bent, 223, IR, 3); F.put(hx + 2 + bent, 222 - bent, IR, 4); } lay(F); }
    // empty studs; the ghost of a plaque taken down (the board less weathered where it hung) and its pin
    for (const [x, y] of [[124, 172], [92, 232], [146, 104]]) { rivet(T, x, y, IR, 3); T.add(x - 1, y + 2, -1); }
    for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) if (!((j === 0 || j === 15) && (i === 0 || i === 11))) T.add(150 + i, 150 + j, 0.7);
    rivet(T, 155, 152, IR, 2.4);
    castShadow(T, held);
    sealWrap(T); return T.img(); } },

  // ---- TACK. Rows: field 0..79, lime plaster 80..245 (its top broken back into the stone), the stone plinth below it.
  { k: 'mn_wall_tack', title: 'tack wall: plaster with three oak peg rails at their own heights, the keepers\' tack on them, empty pegs', kind: 'wall', paint() {
    const T = new Tx(W); gridField(T, [[LS, 2], [GR, 1], [LS, 1]], [LS, 0]); clawTop(T, 172);
    const Fp = field(5402, W, W, 5, 4, 3), top = (x) => 80 + Math.round(3 + 2.5 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.19 + 1));
    for (let x = 0; x < W; x++) for (let y = top(x); y < 246; y++) T.set(x, y, y === top(x) ? BU : Fp(x, y) < -0.75 ? RG : BU, y === top(x) ? 2 : y === top(x) + 1 ? 1 : Fp(x, y) > 0.55 ? 1 : Fp(x, y) < -0.75 ? 1 : 0);
    for (let x = 0; x < W; x++) { T.set(x, 246, RG, 0); T.add(x, 247, -1); }
    // the earth plaster cracked in a couple of runs, a few patches made good in a fresher daub
    for (const [cx, cy, rx, ry, sd] of [[132, 222, 11, 6, 1], [30, 150, 8, 5, 2], [236, 96, 7, 4, 3]]) blot(cx, cy, rx, ry, sd, (x, y, e) => T.set(x, y, BU, e > 0.85 ? 2 : 1), 0.25);
    walk(98, 84, 103, 97, (x, y) => T.add(x, y, -1)); walk(103, 97, 101, 106, (x, y) => T.add(x, y, -1)); walk(220, 150, 214, 163, (x, y) => T.add(x, y, -1));
    // the rails: oak, bolted through the plaster, pegs at their own spacing
    const rails = [[8, 120, 104], [138, 250, 122], [40, 112, 178]], hung = new Set();
    for (const [x0, x1, ry] of rails) { for (let x = x0; x < x1; x++) [4, 3, 3, 2.4, 2, 1].forEach((t, j) => T.set(x, ry + j, WD, (x === x1 - 1 ? t + 0.6 : x === x0 ? t - 1 : t) - (j > 0 && j < 5 && hash(x >> 2, j, ry) < 0.2 ? 0.8 : 0)));
      for (let x = x0; x < x1; x++) { T.add(x - 1, ry + 6, -1); T.add(x - 1, ry + 7, -0.6); } rivet(T, x0 + 4, ry + 2, IR, 3); rivet(T, x1 - 7, ry + 2, IR, 3); }
    const peg = (x, ry) => { for (const [i, j, t] of [[0, 0, 3], [1, 0, 4], [2, 0, 5], [0, 1, 2], [1, 1, 3], [2, 1, 4], [0, 2, 1], [1, 2, 2], [2, 2, 3]]) T.set(x + i, ry + 2 + j, WD, t); T.set(x, ry + 5, WD, 1); T.set(x + 1, ry + 5, WD, 1); };
    const lay = (F) => layFig(T, F, hung, null);
    for (const [x, ry] of [[112, 104], [240, 122], [102, 178], [158, 122]]) peg(x, ry);                                   // empty pegs
    // rail 1: a hames collar, a bridle with its reins, a girth folded over its peg
    { const x = 30, y = 109, F = new Fig(), cx = x + 1, cy = y + 15; peg(x, 104);
      for (let j = -14; j <= 14; j++) for (let i = -11; i <= 11; i++) { const o = (i / 10.5) ** 2 + (j / 14) ** 2, n = (i / 5) ** 2 + ((j + 1) / 8.5) ** 2; if (o > 1 || n < 1) continue;
        const u = i / 10.5, v = j / 14, inner = n < 1.6; F.put(cx + i, cy + j, LT, 2.4 + (u - v > 0.7 ? 1.4 : u - v > 0.2 ? 0.7 : u - v < -0.8 ? -1 : 0) + (inner ? -0.7 : 0)); }
      for (let j = -12; j <= 12; j++) { const e = Math.round(10.8 * Math.sqrt(Math.max(0, 1 - (j / 14.2) ** 2))); F.put(cx + e, cy + j, IR, 4); F.put(cx + e - 1, cy + j, IR, 3); F.put(cx - e, cy + j, IR, 2.4); F.put(cx - e + 1, cy + j, IR, 3); }
      for (const dx of [-7, 8]) { F.put(cx + dx, cy - 14, IR, 3); F.put(cx + dx, cy - 15, IR, 4); F.put(cx + dx + 1, cy - 15, IR, 3); }
      strap2(F, [[cx, y - 1], [cx, y + 1]], LT, 3); lay(F); }
    { const x = 64, y = 108, F = new Fig(); peg(x, 104);
      strap2(F, [[x + 1, y + 1], [x - 5, y + 6], [x - 3, y + 26]], LT, 2.6); strap2(F, [[x + 2, y + 1], [x + 8, y + 6], [x + 6, y + 26]], LT, 2.6);
      strap2(F, [[x - 6, y + 8], [x - 1, y + 6], [x + 4, y + 6], [x + 9, y + 8]], LT, 3); strap2(F, [[x - 6, y + 18], [x - 2, y + 21], [x + 5, y + 21], [x + 9, y + 18]], LT, 3);
      for (const c of [[x - 3, y + 29], [x + 7, y + 29]]) for (let a = 0; a < 12; a++) F.put(c[0] + Math.round(Math.cos(a / 1.91) * 2.4), c[1] + Math.round(Math.sin(a / 1.91) * 2.4), IR, Math.cos(a / 1.91) - Math.sin(a / 1.91) > 0.4 ? 4 : 2);
      for (let i = -1; i < 6; i++) F.put(x + i, y + 29, IR, i === 2 ? 4 : 3);
      strap2(F, [[x - 4, y + 31], [x - 4, y + 41], [x - 1, y + 49], [x + 4, y + 49], [x + 7, y + 42], [x + 7, y + 31]], LT, 2.4); lay(F); }
    { const x = 92, y = 110, F = new Fig(); peg(x, 104);
      for (let j = 0; j < 30; j++) for (let i = -1; i < 5; i++) F.put(x + i + (j > 18 ? 1 : 0), y + j, LT, i === -1 ? 1.4 : i === 4 ? 3.6 : md(j, 3) === 0 && i === 1 ? 1.6 : 2.6);
      buckle(F, x, y + 23); buckle(F, x, y + 30); lay(F); }
    // rail 2: a halter with its lead, the hobbles (two buckled straps on a short chain), a coil of lunge line
    { const x = 150, y = 128, F = new Fig(); peg(x, 122);
      strap2(F, [[x + 1, y], [x - 4, y + 5], [x - 4, y + 22]], LT, 2.4); strap2(F, [[x + 2, y], [x + 7, y + 5], [x + 7, y + 22]], LT, 2.8); strap2(F, [[x - 4, y + 14], [x + 7, y + 14]], LT, 2.6); strap2(F, [[x - 4, y + 22], [x + 7, y + 22]], LT, 2.6);
      for (let a = 0; a < 10; a++) F.put(x + 1 + Math.round(Math.cos(a / 1.6) * 1.6), y + 25 + Math.round(Math.sin(a / 1.6) * 1.6), IR, 3);
      strap2(F, [[x + 1, y + 27], [x - 2, y + 37], [x + 3, y + 44], [x + 8, y + 39], [x + 5, y + 31]], OC, 1.6); lay(F); }
    { const x = 184, y = 128, F = new Fig(); peg(x, 122);
      for (let k = 0; k < 3; k++) { F.put(x - k, y + k * 2, IR, 3); F.put(x - k - 1, y + k * 2 + 1, IR, 2); F.put(x + 2 + k, y + k * 2, IR, 4); F.put(x + 3 + k, y + k * 2 + 1, IR, 3); }
      for (const [sx, d] of [[x - 5, -1], [x + 4, 1]]) { for (let j = 0; j < 20; j++) { const xx = sx + (j > 12 ? d : 0); F.put(xx, y + 6 + j, LT, d > 0 ? 3.4 : 2); F.put(xx + 1, y + 6 + j, LT, d > 0 ? 2.6 : 2.6); F.put(xx + 2, y + 6 + j, LT, d > 0 ? 1.6 : 3.2); }
        buckle(F, sx - 1, y + 9); for (const hy of [y + 17, y + 20, y + 23]) F.put(sx + 1 + (hy > y + 18 ? d : 0), hy, LT, 0.4); for (let j = 0; j < 4; j++) F.put(sx + (d > 0 ? 3 : -1), y + 7 + j, GB, 1.2); }
      lay(F); }
    { const x = 214, y = 128, F = new Fig(), cx = x + 1, cy = y + 13; peg(x, 122);
      for (let j = -12; j <= 12; j++) for (let i = -9; i <= 9; i++) { const o = (i / 8.6) ** 2 + (j / 11.6) ** 2, n = (i / 4.4) ** 2 + ((j + 1) / 7) ** 2; if (o > 1 || n < 1) continue;
        const th = Math.atan2(j, i), lit = Math.cos(th) - Math.sin(th), turn = md(Math.round(Math.sqrt(o) * 9) + Math.round(th * 3), 3);
        F.put(cx + i, cy + j, OC, 2 + (lit > 0.8 ? 0.8 : lit < -0.8 ? -0.8 : 0) + (turn === 0 ? -0.7 : turn === 1 ? 0.4 : 0)); }
      for (let i = -3; i <= 3; i++) for (const dj of [0, 2]) F.put(cx + i, cy - 10 + dj, OC, dj ? 1.4 : 3);
      strap2(F, [[cx + 6, cy + 9], [cx + 8, cy + 16], [cx + 6, cy + 23], [cx + 7, cy + 28]], OC, 1.6); lay(F); }
    // rail 3: a basket muzzle, a chain hung double with its snap hook
    { const x = 52, y = 183, F = new Fig(), cx = x + 1, cy = y + 19; peg(x, 178);
      strap2(F, [[x + 1, y], [x - 5, y + 9]], LT, 2.4); strap2(F, [[x + 2, y], [x + 7, y + 9]], LT, 2.6);
      for (let j = -9; j <= 9; j++) { const hw = Math.round(7.5 * Math.sqrt(1 - (j / 10) ** 2)); for (let i = -hw; i <= hw; i++) { const rim = j === -9 || Math.abs(i) >= hw - 1, rib = md(i + 30, 5) === 0 || md(j + 30, 6) === 0; if (rim || rib) F.put(cx + i, cy + j, LT, rim ? (i > 0 ? 3.4 : 2) : i > 2 ? 3 : 2.4); } }
      for (let i = -6; i <= 6; i++) F.put(cx + i, cy - 9, IR, i > 2 ? 4 : 3); lay(F); }
    { const x = 82, y = 184, F = new Fig(); peg(x, 178);
      for (let k = 0; k < 13; k++) { const yy = y + k * 2, xx = x + 1 + Math.round(2.4 * Math.sin(k * 0.42)); if (k % 2) { F.put(xx, yy, IR, 5); F.put(xx, yy + 1, IR, 3.4); F.put(xx, yy + 2, IR, 2.4); } else { F.put(xx - 1, yy, IR, 3.4); F.put(xx + 1, yy, IR, 5); F.put(xx - 1, yy + 1, IR, 2.4); F.put(xx + 1, yy + 1, IR, 4); } }
      const hx = x + 1 + Math.round(2.4 * Math.sin(12 * 0.42)), hy = y + 27;
      for (const [i, j, t] of [[0, 0, 4], [0, 1, 3], [-1, 2, 2], [0, 2, 4], [1, 2, 3], [-1, 3, 2], [1, 3, 4], [-1, 4, 2], [1, 4, 3], [-1, 5, 1.6], [0, 6, 2.6], [1, 6, 3], [2, 5, 3], [2, 4, 2]]) F.put(hx + i, hy + j, IR, t + 0.8);
      lay(F); }
    // a saddle on its bracket: the oak arm on a knee bolted to a plate; the seat dipped between pommel and cantle, the flap and
    // skirt hanging, a stirrup iron on its leather
    { const F = new Fig(), ax = 196, ay = 196;
      for (let x = ax; x < ax + 34; x++) [3.4, 2.6, 1.4].forEach((t, j) => F.put(x, ay + j, WD, t));
      for (let j = 0; j < 22; j++) { F.put(ax + 1, ay + 3 + j, WD, 1.4); F.put(ax + 2, ay + 3 + j, WD, 2.6); }
      for (let k = 0; k < 14; k++) { F.put(ax + 3 + k, ay + 17 - k, WD, 2.6); F.put(ax + 4 + k, ay + 17 - k, WD, 1.6); }
      for (let j = 0; j < 26; j++) for (let i = -2; i < 4; i++) if (i < 1 || j > 21 || j < 3) F.put(ax + i, ay - 2 + j, IR, i === -2 ? 1.6 : j === 0 ? 3.4 : 2.4);
      const seat = (x) => ay - 3 - Math.round(4 * ((x - (ax + 17)) / 15) ** 2 + (x > ax + 27 ? (x - ax - 27) * 1.2 : 0) + (x < ax + 6 ? (ax + 6 - x) * 0.9 : 0));
      for (let x = ax + 1; x < ax + 34; x++) { const t0 = seat(x); for (let y = t0; y < ay; y++) F.put(x, y, LT, y === t0 ? 3.6 : y === t0 + 1 ? 3 : 2.2); }
      for (let x = ax + 6; x < ax + 28; x++) for (let y = ay + 3; y < ay + 16 - Math.round(Math.abs(x - ax - 17) * 0.3); y++) F.put(x, y, LT, x === ax + 27 ? 3 : y === ay + 3 ? 1.4 : md(x + y, 9) === 0 ? 1.6 : 2.4);
      strap2(F, [[ax + 18, ay + 4], [ax + 19, ay + 20]], LT, 1.4);
      for (let a = 0; a < 14; a++) F.put(ax + 19 + Math.round(Math.cos(a / 2.2) * 3), ay + 24 + Math.round(Math.sin(a / 2.2) * 3.2), IR, Math.cos(a / 2.2) > 0.2 ? 4 : 2.4);
      for (let i = -3; i <= 3; i++) F.put(ax + 19 + i, ay + 27, IR, 3); lay(F); }
    castShadow(T, hung);
    sealWrap(T); return T.img(); } },
  // ---- the FRESCO. Rows: field 0..103 (the bare upper wall), the plaster's broken top edge ~104..111, a red border, the frieze
  // 115..170 (eight beasts walking west, feet on the ground line at 165), a red border, the painted marble dado 176..243, the
  // skirting 244..255. The paint is a step duller than new; plaster and paint are lost in flakes, two beasts almost wholly.
  { k: 'mn_wall_fresco', title: 'beast fresco: eight beasts walking west on a dull ochre band over a painted dado, two lost to flaking', kind: 'wall', paint() {
    const T = new Tx(W); gridField(T, [[GR, 4], [LS, 3], [GR, 3]], [DT, 1]); clawTop(T, 213);
    const top = (x) => 104 + Math.round(2.5 + 2 * Math.sin(x * 0.09 + 2) + 1.5 * Math.sin(x * 0.23));
    for (let x = 0; x < W; x++) for (let y = top(x); y < 256; y++) {
      if (y < 112) T.set(x, y, LS, y === top(x) ? 3.6 : 2 + (pfbm(x, y, 6, 4, 4303, W) > 0.6 ? 0.8 : 0));
      else if (y === 112 || y === 173) T.set(x, y, CP, 1); else if (y === 113 || y === 172) T.set(x, y, CP, 0.6); else if (y === 114 || y === 171) T.set(x, y, OC, 0.6);
      else if (y < 171) T.set(x, y, OC, pfbm(x, y, 8, 4, 4304, W) > 0.62 ? 1.6 : 1);
      else if (y < 176) T.set(x, y, GR, y === 174 ? 1 : 2);
      else if (y < 244) T.set(x, y, BK, 3);
      else T.set(x, y, GR, y === 244 ? 2.6 : y === 255 ? 0.6 : y > 252 ? 1 : 1.6); }
    // the dado: painted marble panels of their own widths, dull wine stiles, a dull ochre fillet, veins wandering
    const panels = [[3, 56], [62, 131], [137, 190], [196, 253]];
    for (const [a] of panels) for (let x = a - 6; x < a; x++) for (let y = 176; y < 244; y++) T.set(x, y, CP, x === a - 6 ? 0 : 0.6);
    panels.forEach(([a, b], k) => { for (let x = a + 2; x <= b - 2; x++) { T.set(x, 179, OC, 1.6); T.set(x, 240, OC, 0.6); } for (let y = 179; y <= 240; y++) { T.set(a + 2, y, OC, 0.6); T.set(b - 2, y, OC, 1.6); }
      blot(a + (b - a) * (0.3 + (k % 2) * 0.3), 196 + k * 7, (b - a) * 0.17, 6, k + 7, (x, y, e) => T.set(x, y, GR, e < 0.6 ? 3 : 2.6), 0.35);
      blot(a + (b - a) * (0.72 - (k % 3) * 0.15), 226 - k * 4, (b - a) * 0.16, 5, k + 11, (x, y) => T.set(x, y, LS, 2), 0.4);
      const r = rng(4310 + k); for (let v = 0; v < 2; v++) { let vx = a + 6 + r() * (b - a - 12), vy = 183; while (vy < 237) { vx += (r() - 0.45) * 2.2; vy += 1 + Math.floor(r() * 2); if (vx > a + 3 && vx < b - 3) { T.set(vx, vy, GR, 1); if (r() < 0.4) T.set(vx + 1, vy, GR, 1); } } } });
    // the beasts, walking west, feet on the painted ground line
    const yb = 165, F = new Fig();
    for (let x = 0; x < W; x++) { T.set(x, yb + 1, OC, 0.6); if (hash(x >> 1, 1, 4320) < 0.3) T.set(x, yb, OC, 0.6); }
    { const x0 = 4, G = GB, g = 1; F.ell(x0 + 17, yb - 13, 10.5, 7.5, G, g).poly([[x0 + 6, yb - 21], [x0 + 12, yb - 19], [x0 + 12, yb - 8], [x0 + 6, yb - 11]], G, g).ell(x0 + 6, yb - 16, 5, 5.5, G, g);
      F.path([[x0 + 3, yb - 13], [x0 + 1.5, yb - 9], [x0 + 1, yb - 5], [x0 + 2.5, yb - 2.5], [x0 + 4, yb - 3]], 3, G, g, 1.4);
      for (const lx of [x0 + 8, x0 + 21]) F.poly([[lx, yb - 9], [lx + 4, yb - 9], [lx + 4, yb], [lx, yb]], G, g);
      for (const lx of [x0 + 12, x0 + 25]) F.poly([[lx, yb - 7], [lx + 3, yb - 7], [lx + 3, yb], [lx, yb]], G, 0.4);
      F.path([[x0 + 27, yb - 16], [x0 + 29, yb - 11], [x0 + 29, yb - 8]], 1, G, g); F.ell(x0 + 9, yb - 15, 3.2, 4.4, G, 0.4); F.path([[x0 + 4, yb - 10], [x0 + 1, yb - 9]], 1, BN, 1); F.put(x0 + 5, yb - 18, DT, 0); }
    { const x0 = 46, C = DT, c = 2.6; F.ell(x0 + 16, yb - 17, 10, 5.5, C, c).ell(x0 + 17, yb - 22, 5, 4, C, c).path([[x0 + 8, yb - 18], [x0 + 4, yb - 20], [x0 + 3, yb - 25], [x0 + 1, yb - 28]], 3, C, c, 2).ell(x0 - 1, yb - 28, 3, 1.8, C, c);
      for (const [a, b, t] of [[[x0 + 9, yb - 13], [x0 + 8, yb], c], [[x0 + 12, yb - 13], [x0 + 13, yb], c - 1], [[x0 + 21, yb - 13], [x0 + 22, yb], c], [[x0 + 24, yb - 13], [x0 + 24, yb], c - 1]]) F.path([a, [a[0] + (b[0] - a[0]) * 0.5 - 0.5, yb - 6], b], 2, C, t);
      F.path([[x0 + 26, yb - 18], [x0 + 28, yb - 13]], 1, C, c); F.put(x0 - 2, yb - 29, DT, 0.6); }
    { const x0 = 79, G = new Fig(); G.ell(x0 + 11, yb - 17, 7, 4.5, LS, 3).poly([[x0 + 4, yb - 20], [x0 + 9, yb - 20], [x0 + 5.5, yb - 32], [x0 + 2.5, yb - 32]], LS, 3).ell(x0 + 2.5, yb - 32.5, 3, 1.8, LS, 3);
      G.path([[x0 + 6, yb - 14], [x0 + 5, yb]], 2, LS, 3).path([[x0 + 15, yb - 14], [x0 + 16, yb]], 2, LS, 3).path([[x0 + 9, yb - 14], [x0 + 9, yb]], 2, LS, 2).path([[x0 + 12.5, yb - 14], [x0 + 12.5, yb]], 2, LS, 2);
      G.path([[x0 + 18, yb - 19], [x0 + 19.5, yb - 12]], 1, LS, 2).put(x0 + 3, yb - 35, DT, 1).put(x0 + 4, yb - 35, DT, 1).put(x0 + 3, yb - 34, LS, 3).put(x0 + 4, yb - 34, LS, 3);
      for (const [key] of G.m) { const [x, y] = key.split(',').map(Number); if (y > yb - 13 && y < yb - 2) continue; const cx = Math.floor((x - x0 + (y % 6 < 3 ? 0 : 2)) / 4), cy = Math.floor((y - yb + 40) / 3), q = (x - x0 + (y % 6 < 3 ? 0 : 2)) % 4, qq = (y - yb + 40) % 3;
        if (q !== 0 && qq !== 0 && hash(cx, cy, 4330) < 0.85) G.m.set(key, [DT, 2]); }
      for (const [key, v] of G.m) F.m.set(key, v); }
    { const x0 = 108; F.ell(x0 + 14, yb - 8, 8.5, 4, LS, 3).ell(x0 + 6, yb - 9, 4.6, 5.2, DT, 2).ell(x0 + 3.2, yb - 8.5, 2.6, 2.6, LS, 3).put(x0 + 3, yb - 10, DT, 0).put(x0 + 1, yb - 7, DT, 1);
      for (const [a, b, t] of [[[x0 + 7, yb - 5], [x0 + 6, yb], 3], [[x0 + 19, yb - 5], [x0 + 20, yb], 3], [[x0 + 10, yb - 5], [x0 + 10.5, yb], 2], [[x0 + 16.5, yb - 5], [x0 + 16.5, yb], 2]]) F.path([a, b], 2, LS, t);
      F.path([[x0 + 22, yb - 10], [x0 + 25, yb - 7], [x0 + 27, yb - 9], [x0 + 27, yb - 12]], 1, LS, 3).ell(x0 + 27, yb - 13, 1.4, 1.6, DT, 2); }
    { const x0 = 139, V = VG, v = 1; F.ell(x0 + 15, yb - 4, 9, 2.6, V, v).poly([[x0, yb - 3], [x0 + 7, yb - 5], [x0 + 7, yb - 2], [x0, yb - 2]], V, v).put(x0 + 7, yb - 6, V, v + 1).put(x0 + 8, yb - 6, V, v + 1);
      F.path([[x0 + 23, yb - 4], [x0 + 28, yb - 3], [x0 + 32, yb - 2]], 3, V, v, 1); for (const lx of [x0 + 9, x0 + 12, x0 + 18, x0 + 21]) F.path([[lx, yb - 2], [lx - 1, yb]], 2, V, v - 0.4);
      for (let i = 0; i < 18; i += 3) F.put(x0 + 8 + i + (i % 2), yb - 7 + (i > 8 && i < 14 ? 0 : 1), V, 0); F.put(x0 + 1, yb - 2, BN, 1); }
    { const x0 = 178, G = GB, g = 0.6; F.ell(x0 + 16, yb - 9, 11, 6, G, g).poly([[x0 + 1, yb - 9], [x0 + 7, yb - 13], [x0 + 8, yb - 6], [x0 + 2, yb - 5]], G, g).path([[x0 + 3, yb - 9], [x0 + 2, yb - 13], [x0 + 3, yb - 15]], 2, BN, 1, 1);
      for (const lx of [x0 + 9, x0 + 13, x0 + 20, x0 + 24]) F.poly([[lx, yb - 6], [lx + 3, yb - 6], [lx + 3, yb], [lx, yb]], G, g - (lx % 2 ? 0.4 : 0)); F.put(x0 + 9, yb - 15, G, g); }
    { const x0 = 213; F.ell(x0 + 7, yb - 14, 5, 3.4, DT, 1).ell(x0 + 11.5, yb - 15.5, 2, 2.2, LS, 2).path([[x0 + 3, yb - 15], [x0 + 2.5, yb - 21], [x0 + 2, yb - 25]], 1.6, LS, 3, 1.2)
      .ell(x0 + 2, yb - 25.5, 1.6, 1.2, LS, 3).put(x0, yb - 25, OC, 2).put(x0 - 1, yb - 25, OC, 2).path([[x0 + 6, yb - 11], [x0 + 7, yb - 6], [x0 + 5, yb]], 1.2, LS, 3).path([[x0 + 8, yb - 11], [x0 + 9, yb - 5], [x0 + 8, yb]], 1.2, LS, 2); }
    { const x0 = 230, B = BK, b = 3; F.ell(x0 + 13, yb - 9, 10, 6, B, b).ell(x0 + 3, yb - 10, 4, 3.5, B, b).ell(x0 - 0.5, yb - 9, 2, 1.6, B, b).put(x0 + 3, yb - 14, B, b).put(x0 + 5, yb - 14, B, b);
      for (const lx of [x0 + 6, x0 + 10, x0 + 17, x0 + 21]) F.poly([[lx, yb - 5], [lx + 3, yb - 5], [lx + 3, yb], [lx - 1, yb]], B, b - (lx % 2 ? 1 : 0)); }
    F.lay(T, { contour: [DT, 0] });
    // lacunae: flakes of plaster and paint gone, angular as plaster breaks: the coarse render shows, the stone in the deepest; the
    // upper and east rim of each in the plaster's shadow, the lower and west wall lit. Two swallow the rhinoceros and the bear.
    const losses = [[191, 156, 19, 14, 1.3], [242, 154, 15, 13, 1.3], [36, 126, 7, 5, 1], [120, 138, 5, 4, 1], [72, 204, 10, 7, 1], [160, 228, 8, 6, 1], [226, 210, 6, 9, 1], [12, 232, 6, 5, 1], [150, 120, 4, 3, 1], [98, 186, 4, 3, 1]];
    const lost = new Uint8Array(W * W);
    losses.forEach(([cx, cy, rx, ry, big], k) => { const n = 13 + (k % 4), pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + hash(k, i, 4340) * 0.3, rr = (big > 1 ? 0.7 : 0.5) + (i % 2 ? 0.3 : 0) + hash(i, k, 4341) * 0.25; pts.push([cx + Math.cos(a) * rx * rr, cy + Math.sin(a) * ry * rr]); }
      const L = new Fig(); L.poly(pts, GR, 0); for (const key of L.m.keys()) { const [x, y] = key.split(',').map(Number); lost[md(y, W) * W + md(x, W)] = 1; } });
    // the pale lime render under the paint, its upper and east rim in the shadow of the paint layer's broken edge
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!lost[i]) continue; T.set(x, y, GB, hash(x >> 2, y >> 1, 4342) < 0.3 ? 0.6 : 1);
      if (!lost[md(y - 1, W) * W + x] || !lost[y * W + md(x + 1, W)]) T.set(x, y, GB, 0); }
    walk(58, 106, 63, 120, (x, y) => T.add(x, y, -1)); walk(63, 120, 61, 128, (x, y) => T.add(x, y, -1)); walk(200, 180, 204, 196, (x, y) => T.add(x, y, -1));
    sealWrap(T); return T.img(); } },
];
