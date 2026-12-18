// The Foundry scenery: FRONT pieces, low things lying on the floor before him (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Each lies on its bottom row and stays under 20 px so he is never lost behind it; all of it is dull (sand-burnt metal, charcoal, brick, hay):
// nothing here may read as a pickup or a hazard.
import { mk, front, over, block, bolt, nail, rustRun, rope, twine, pole, board, solid, segD, circD, ellD, boxD, polyD, heap, clump, shade, step, H, idx, cl,
  FB, LO, SA, BZ, VG, I, WD, DP, HM, ST, CW, CK, LS, DT, EA, BK } from './_scenery_kit2.mjs';
import * as K from './_large_kit.mjs';

// a rough chip of 2..4 px (a fragment lying on the floor): cells relative to (x, y), the first lit
const chip = (img, x, y, cells, R, b) => cells.forEach(([i, j], n) => img.px(x + i, y + j, idx(R, b + (n === 0 ? 1 : j > 0 ? -1 : 0))));

// ------------------------------------------------------------ sx_runners
// The gate of a small casting knocked off and thrown down: the SPRUE CONE (the pouring cup's metal, a funnel frozen solid) standing on
// its narrow end, its flat top rough with burnt sand and dished where the metal shrank; from the down-gate at its foot three runner arms
// go off along the floor at their own angles and lengths, each snapped off rough where it met the casting. Dull, sand-burnt bronze
const runners = () => K.mk(46, 18, (img) => { const yb = 17, cx = 20, BZd = [BZ[0], BZ[1], BZ[2], BZ[3], BZ[4]];
  // the arms (bars 2..3 px, each ending in a snapped lump and a grey fracture)
  for (const [x1, y1, w] of [[43, yb - 2, 3], [3, yb - 1, 2], [33, yb - 7, 2]]) { K.bar(img, cx, yb - 2, x1, y1, w, BZd, 2); img.px(x1, y1, BZ[1]); img.px(x1 + (x1 > cx ? 1 : -1), y1, K.E.stone[3]); }
  // the down-gate stub and the cone over it: straight flaring sides (a funnel), lit on the right, sand clinging in patches
  for (let y = yb - 15; y <= yb - 2; y++) { const v = (y - (yb - 15)) / 13, hw = y > yb - 5 ? 1.6 : 7.5 - v * 6.5; const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0); let t = 2 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0); if (K.vn(x * 0.5, y * 0.5, 4) > 0.7) t -= 1; img.px(x, y, (K.H(x >> 1, y >> 1, 6) > 0.85 ? EA[3] : BZ[K.clamp(t, 0, 3)])); } }
  // the top: a rough rim lit, dished in the middle where it shrank
  for (let x = cx - 7; x <= cx + 8; x++) img.px(x, yb - 15, BZ[x > cx + 2 ? 3 : 2]); for (let x = cx - 3; x <= cx + 3; x++) img.px(x, yb - 15, BZ[1]); img.px(cx, yb - 14, BZ[1]);
  K.contact(img, 2, 44, yb + 1, { run: 2 });
});

// ------------------------------------------------------------ sx_straw_truss
// A loose coil of twisted straw rope (the hay band wound round a core bar to carry the loam): three turns lying on the floor, seen a little
// from above (squashed ellipses), the twist showing as slanted lit and dark straws along each turn, ends of straw sticking out, the free
// end trailing off east. Dull straw, never gold
const strawTruss = () => K.mk(54, 16, (img) => { const yb = 15, cx = 22, cyM = yb - 6, ST2 = [K.Z.ragB[0], K.Z.ragB[1], K.Z.ragB[2], K.Z.ragB[3]];
  const turn = (rx, ry, w, k) => { for (let y = Math.floor(cyM - ry - w); y <= cyM + ry + w; y++) for (let x = Math.floor(cx - rx - w); x <= cx + rx + w; x++) { const ex = (x + 0.5 - cx) / rx, ey = (y + 0.5 - cyM) / ry, d = Math.hypot(ex, ey) || 1e-3, g = Math.hypot(ex / rx, ey / ry) / d, band = (d - 1) / g; if (Math.abs(band) > w / 2) continue;
    const a = Math.atan2(ey * ry, ex * rx), s2 = Math.floor((a * (rx + ry) * 0.5 + band * 1.2 + k * 1.3 + 100) / 1.5) % 2, lit = ey < -0.25 ? 1 : ey > 0.5 ? -1 : 0, edge = Math.abs(band) > w / 2 - 0.6;
    img.px(x, y, edge ? ST2[0] : ST2[K.clamp(2 + lit - (s2 ? 1 : 0), 0, 3)]); } };
  turn(19, 6, 3.4, 0); turn(14, 3.6, 3.4, 1); turn(9, 1.6, 3, 2);
  for (let y = cyM - 1; y <= cyM + 1; y++) for (let x = cx - 4; x <= cx + 4; x++) if (!img.a(x, y)) img.px(x, y, DT[1]);
  // the free end trailing east along the floor, its tip frayed
  for (let x = cx + 18; x < 51; x++) { const y = yb - 2 + Math.round(Math.sin(x * 0.4) * 0.6); img.px(x, y, ST2[(x % 3) ? 2 : 1]); img.px(x, y - 1, ST2[(x % 3) ? 3 : 2]); }
  for (const [x, y] of [[51, yb - 4], [52, yb - 2], [51, yb - 1], [6, yb - 9], [5, yb - 8], [30, yb - 12], [31, yb - 13]]) img.px(x, y, ST2[2]);
  K.contact(img, 2, 50, yb + 1, { run: 2 });
});

// ------------------------------------------------------------ sx_charcoal
// The charcoal store's sweepings: split sticks of wood charcoal (long in the grain, checked along it, their cut ends showing the cracks) in a loose
// pile on a low drift of black dust. Charcoal, not coal: every piece is a stick with grain.
const charcoal = () => mk(54, 16, (img) => { const yb = 15;
  heap(img, 1, 52, yb, 3, BK, 1, { peaks: [[24, 4, 10]], seed: 6, rough: 1 });
  const stick = (x0, y0, x1, y1, r, b, seed) => { solid(img, (X, Y) => segD(X, Y, x0, y0, x1, y1) - r, I, b, { box: [Math.min(x0, x1) - r - 1, Math.min(y0, y1) - r - 1, Math.max(x0, x1) + r + 1, Math.max(y0, y1) + r + 1], hw: r * 0.9, crown: 0.7,
      tone: (x, y, t) => { const L = Math.hypot(x1 - x0, y1 - y0), s = ((x + 0.5 - x0) * (x1 - x0) + (y + 0.5 - y0) * (y1 - y0)) / L, n = ((x + 0.5 - x0) * (y0 - y1) + (y + 0.5 - y0) * (x1 - x0)) / L;
        // the checks: along the grain at one or two depths, broken in places; a cross check here and there
        if (Math.abs(n - (H(seed, 1, 3) - 0.5) * r) < 0.5 && H(Math.floor(s / 3), seed, 5) > 0.35 && s > 1 && s < L - 1) return 0; if (Math.abs(s - L * (0.3 + 0.4 * H(seed, 2, 2))) < 0.5) return 0; return t; } });
    // the cut end (the eastern one) faces us a little: a flat lit oval with a dark radial crack
    const ex = Math.max(x0, x1) === x0 ? x0 : x1, ey = ex === x0 ? y0 : y1; img.px(Math.round(ex), Math.round(ey), I[4]); img.px(Math.round(ex), Math.round(ey) - 1, I[3]); img.px(Math.round(ex) - 1, Math.round(ey), DP[0]); };
  stick(4, yb - 2, 16, yb - 1.5, 1.8, 1, 1); stick(18, yb - 1.8, 31, yb - 2.2, 2, 1, 2); stick(35, yb - 1.6, 44, yb - 1.4, 1.5, 1, 3);
  stick(9, yb - 5.5, 22, yb - 7, 1.8, 2, 4); stick(25, yb - 5, 36, yb - 4, 1.6, 1, 5); stick(40, yb - 4.4, 49, yb - 6.5, 1.4, 2, 6);
  // small bits fallen off
  chip(img, 47, yb, [[0, 0], [1, 0], [1, -1]], I, 1); chip(img, 33, yb, [[0, 0], [1, 0]], I, 1);
  return []; });

// ------------------------------------------------------------ sx_firebrick
// Firebrick rubble from a relined furnace: two whole bricks and a half-bat lying, one brick on them at a cant, its hot face glazed dark and glossy
// where it lined the fire (a drip run down its edge), broken fragments, and a lump of old fireclay mortar.
const firebrick = () => mk(48, 14, (img) => { const yb = 13;
  const brick = (pts, b, glaze) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    solid(img, (X, Y) => polyD(X, Y, pts), FB, b, { box: [Math.min(...xs) - 1, Math.min(...ys) - 1, Math.max(...xs) + 1, Math.max(...ys) + 1], hw: 1.2, crown: 0.8, tone: glaze }); };
  // two lying along, a half-bat end-on, the canted one over them
  brick([[2, yb - 3], [11, yb - 3], [11, yb + 0.6], [2, yb + 0.6]], 2);
  brick([[12, yb - 3], [21, yb - 3], [21, yb + 0.6], [12, yb + 0.6]], 1);
  brick([[30, yb - 4], [35, yb - 4], [35, yb + 0.6], [30, yb + 0.6]], 2);
  // the canted brick: its top face (the hot face) glazed a dark glassy brown, a lit glint, the glaze run over its east end in a short drip
  brick([[5, yb - 6], [14, yb - 9], [15.5, yb - 5], [6.5, yb - 2.5]], 2, (x, y, t, l, e) => (y < yb - 4 - (x - 5) * 0.32 + 1.2 ? -9 : t));
  for (let x = 6; x <= 14; x++) { const y = Math.round(yb - 6 - (x - 5) * 0.33); if (img.a(x, y)) img.px(x, y, x === 11 || x === 12 ? DT[3] : DT[x > 10 ? 2 : 1]); if (img.a(x, y + 1) && x < 14) img.px(x, y + 1, DT[1]); }
  for (let y = yb - 8; y <= yb - 5; y++) over(img, 15, y, DT[y < yb - 6 ? 2 : 1]);
  // fragments: a corner broken off, smaller bits
  chip(img, 24, yb - 1, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], FB, 2);
  chip(img, 38, yb, [[0, 0], [1, 0], [1, -1]], FB, 2); chip(img, 27, yb, [[0, 0], [1, 0]], FB, 1);
  // the mortar lump: grey-white fireclay, cracked, a brick's print in it
  solid(img, (X, Y) => ellD(X, Y, 42.5, yb - 1.4, 4.4, 2.8), CW, 1, { box: [37, yb - 5, 48, yb], hw: 1.4, crown: 0.7 });
  for (const [x, y] of [[41, yb - 2], [42, yb - 2], [43, yb - 1]]) over(img, x, y, CW[0]);
  return []; });

// ------------------------------------------------------------ sx_sand_spill
// Knock-out sand: the burnt moulding sand broken out of a casting and shovelled aside, a low drift gone dark from the heat, with the caked lumps of the
// mould's face lying in it (each keeps a smooth curved face where it lay against the metal) and a black crust burnt on its west end.
const sandSpill = () => mk(56, 14, (img) => { const yb = 13;
  heap(img, 2, 53, yb, 3.2, LO, 1, { peaks: [[17, 6, 10], [36, 4.4, 8]], seed: 5, rough: 0.8 });
  // the caked lumps: rough on their broken sides, one face smooth and lit where it lay against the bronze
  const cake = (pts, b, face) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); solid(img, (X, Y) => polyD(X, Y, pts), LO, b, { box: [Math.min(...xs) - 1, Math.min(...ys) - 1, Math.max(...xs) + 1, Math.max(...ys) + 1], hw: 1.3, crown: 0.75 });
    for (const [x, y] of face) img.px(x, y, LO[b + 2]); };
  cake([[10, yb - 6], [16, yb - 8], [19, yb - 5], [16, yb - 3], [10, yb - 3]], 2, [[14, yb - 7], [15, yb - 7], [16, yb - 7], [17, yb - 6]]);
  cake([[29, yb - 3], [33, yb - 5], [37, yb - 4], [36, yb - 1], [29, yb - 1]], 1, [[33, yb - 4], [34, yb - 4], [35, yb - 4]]);
  cake([[44, yb - 2], [48, yb - 3], [49, yb], [44, yb]], 1, [[46, yb - 2], [47, yb - 2]]);
  // the burnt crust on the west end, black, in a few flat flakes
  for (const [x, y, n] of [[4, yb - 2, 4], [6, yb - 3, 3], [20, yb - 4, 3]]) for (let i = 0; i < n; i++) over(img, x + i, y, BK[i === n - 1 ? 2 : 1]);
  return []; });

// ------------------------------------------------------------ sx_crucible_broken
// A spent crucible thrown out: the barrel-bellied clay pot lying on its side, its base broken away to show the thick wall and the dark inside, cracks
// run through it from the break, a glassy crust of flux on its lip; two of the broken base's sherds lying by it.
const crucible = () => mk(46, 18, (img) => { const yb = 17, cy = yb - 7;
  // the body: a bellied barrel lying east-west, narrow at the mouth (east), the base end (west) broken off ragged
  const bodyD = (X, Y) => { const u = (X - 10) / 22; const hw = 7.3 * (1 - 0.32 * (2 * u - 0.8) ** 2) - (u > 0.9 ? (u - 0.9) * 8 : 0); return Math.max(Math.abs(Y - cy) - hw, 10 - X, X - 33); };
  const rag = (X, Y) => 10 + Math.round(H(Math.floor(Y / 2), 3, 7) * 3) + (Y > cy + 3 ? 2 : 0);
  solid(img, (X, Y) => Math.max(bodyD(X, Y), rag(X, Y) - X), CW, 1, { box: [8, cy - 9, 34, yb], hw: 2.6, crown: 0.7 });
  // the break: the wall's thickness lit at the cut, the dark inside showing through the broken end
  for (let y = cy - 6; y <= cy + 6; y++) { const x0 = rag(0, y + 0.5); if (!img.a(x0, y)) continue; img.px(x0, y, CW[3]); if (img.a(x0 + 1, y)) img.px(x0 + 1, y, CW[2]); if (Math.abs(y - cy) < 4 && img.a(x0 + 2, y)) { img.px(x0 + 2, y, DP[0]); if (img.a(x0 + 3, y)) img.px(x0 + 3, y, DP[0]); } }
  // the mouth: a thick lip at the east end, crusted with a dark glassy flux (two glints), a run of it down the lip
  solid(img, (X, Y) => ellD(X, Y, 33.5, cy + 0.2, 2.4, 5.8), CW, 1, { box: [30, cy - 7, 37, cy + 7], hw: 1, crown: 0.6 });
  solid(img, (X, Y) => ellD(X, Y, 34.2, cy + 0.2, 1.2, 4.2), DP, 0, { box: [32, cy - 5, 36, cy + 5], hw: 1, crown: 2, low: false });
  for (const [x, y, c] of [[33, cy - 5, VG[1]], [34, cy - 5, VG[0]], [35, cy - 4, VG[1]], [35, cy + 3, VG[0]], [34, cy + 5, VG[0]], [33, cy + 5, VG[1]], [32, cy - 5, VG[0]]]) over(img, x, y, c);
  over(img, 35, cy - 4, VG[2]);
  // cracks from the break: a long one along the belly, a branch
  for (const [x, y] of [[14, cy - 3], [15, cy - 3], [16, cy - 2], [17, cy - 2], [18, cy - 2], [19, cy - 1], [20, cy - 1], [17, cy - 1], [17, cy], [16, cy + 1]]) over(img, x, y, DP[0]);
  for (const [x, y] of [[13, cy + 4], [14, cy + 4], [15, cy + 5]]) over(img, x, y, DP[0]);
  // the heat line: where the metal stood, the pot's outside is scaled darker on its lower belly
  shade(img, 16, cy + 3, 16, 4, 1, (x, y) => H(x >> 1, y >> 1, 5) > 0.4);
  // the base's sherds: curved bits lying west of the break
  solid(img, (X, Y) => polyD(X, Y, [[1, yb - 3], [6, yb - 4], [7, yb + 0.6], [1, yb + 0.6]]), CW, 1, { box: [0, yb - 5, 8, yb], hw: 1, crown: 0.7 });
  for (let x = 2; x <= 6; x++) over(img, x, yb, CW[0]);
  chip(img, 39, yb, [[0, 0], [1, 0], [2, 0], [1, -1]], CW, 1);
  return []; });

// ------------------------------------------------------------ sx_wedges
// The moulder's wedges and maul: three tapered iron wedges for keying the mould boxes (two lying end to end, one across them), and the wooden
// maul that drives them, lying with its handle across the floor: an elm head bound with two iron hoops, worn bright on its faces.
const wedges = () => mk(52, 14, (img) => { const yb = 13;
  // the maul: the handle from the west lying low, the head (an elm barrel lying across) at the east end
  pole(img, 2, yb - 1, 32, yb - 4, 2, WD, 3, { grain: true });
  solid(img, (X, Y) => Math.max(ellD(X, Y, 38, yb - 4.5, 4.4, 5.2), Math.abs(X - 38) - 3.6), WD, 2, { box: [33, yb - 11, 43, yb], hw: 1.8, crown: 0.72 });
  for (const hx of [35, 41]) for (let y = yb - 9; y <= yb; y++) if (img.a(hx, y)) img.px(hx, y, I[y < yb - 6 ? 4 : y > yb - 2 ? 2 : 3]);
  for (let y = yb - 7; y <= yb - 2; y++) { if (img.a(34, y)) img.px(34, y, WD[3]); if (img.a(42, y)) img.px(42, y, WD[4]); }
  // the wedges: long thin tapers, lit on their top face, the struck heads mushroomed a little
  const wedge = (x0, y0, x1, y1, t0, t1) => solid(img, (X, Y) => { const L = x1 - x0, u = cl((X - x0) / L, 0, 1), cyy = y0 + (y1 - y0) * u, th = t0 + (t1 - t0) * u; return Math.max(Math.abs(Y - cyy) - th / 2, x0 - X, X - x1); }, I, 2, { box: [Math.min(x0, x1) - 1, Math.min(y0, y1) - 4, Math.max(x0, x1) + 1, Math.max(y0, y1) + 4], hw: 0.8, crown: 0.6 });
  wedge(6, yb - 1.2, 17, yb - 0.4, 3.2, 1.2);
  wedge(17, yb - 1.4, 27, yb - 0.6, 3, 1);
  // the third lying across the other two at a slant, its head to the east
  wedge(10, yb - 3.6, 21, yb - 2.2, 1.2, 2.8);
  return []; });

export const ITEMS = [
  front('sx_runners', 'A sprue cone and its runner arms', runners),
  front('sx_straw_truss', 'A coil of twisted straw rope', strawTruss),
  front('sx_charcoal', 'Charcoal sweepings and a rabble', charcoal),
  front('sx_firebrick', 'Firebrick rubble', firebrick),
  front('sx_sand_spill', 'Knock-out sand', sandSpill),
  front('sx_crucible_broken', 'A spent crucible, broken', crucible),
  front('sx_wedges', 'Mould wedges and a maul', wedges),
];
