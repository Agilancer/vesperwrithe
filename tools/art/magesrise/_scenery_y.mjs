// Mages' Rise scenery: CEILING pieces (hung from the top row; the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Every piece hangs from a bolted eye, hook or guide ring on its top row; the engine keeps 96 px clear under them.
import { mk, item, over, step, shade, block, bar, bolt, wardNail, stone, pit, glyph, glyphPx, microRun, ring, ceilEye, path, cord,
  crystal, cluster, drapeZ, drapeTone, fanTone, ribbon, links, linkAt, lathe, haze, bay, H, idx, cl, lerp, OL, PL, ST, DP, I, GD, BZ, GV, GL, IC, WD, BK, MO, MS, CL, SK, MB, RB, GB, BN, SH, RU, OC, BR, LX, LY } from './_scenery_kit2.mjs';

// a crotal (pellet) ward-bell, side-on: a bronze sphere r with a slot across its lower half ending in two round holes, a loop on its crown
export function crotal(img, cx, cy, r = 3, b = 3) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.6 - v * 0.8 + nz * 0.35; img.px(x, y, idx(BZ, b + (l > 0.8 ? 2 : l > 0.4 ? 1 : l < -0.2 ? -1 : 0))); }
  const sy = Math.round(cy + r * 0.35); for (let x = Math.round(cx - r + 1); x <= Math.round(cx + r - 2); x++) img.px(x, sy, BZ[0]); img.px(Math.round(cx - r + 1), sy - 1, BZ[0]); img.px(Math.round(cx + r - 2), sy - 1, BZ[1]);
  img.px(Math.round(cx) - 1, Math.round(cy - r) - 1, BZ[3]); img.px(Math.round(cx), Math.round(cy - r) - 1, BZ[5]); img.px(Math.round(cx) - 1, Math.round(cy - r) - 2, BZ[2]); img.px(Math.round(cx), Math.round(cy - r) - 2, BZ[4]); }

// ------------------------------------------------------------ sc_orb_lamp
// a ward-orb lamp: a chain from a bolted ceiling eye to a conical slate hood (the Rise's tower caps in small) with a brass eave; under it a frosted
// violet-white orb, its cold light held in an iron band cage (an equator band riveted with three brass glyph plates, a strap down its face, three
// rods up to the eave); a small brass knop under it. It gives no flame and no heat (no `flames`)
const orbLamp = () => mk(24, 66, (img) => {
  const cx = 12; ceilEye(img, cx); links(img, [[cx + 0.5, 9], [cx + 0.5, 30]], { R: I, b: 3, sp: 3.6, ph: 1 });
  // the hood
  for (let j = 0; j < 10; j++) { const hw = 1 + j * 0.85; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 31 + j, idx(I, 2 + (u > 0.68 ? 1 : u > 0.88 ? 2 : u < 0.25 ? -1 : 0) + (j === 9 ? -1 : 0))); } }
  for (const [x, y] of [[cx - 2, 36], [cx + 1, 35], [cx - 4, 39], [cx + 3, 38]]) img.px(x, y, I[1]); img.px(cx, 31, I[4]);
  for (let x = cx - 10; x < cx + 10; x++) { img.px(x, 41, BR[x > cx + 5 ? 4 : 3]); img.px(x, 42, BR[1]); }
  // the rods from the eave to the band
  for (const [x0, x1] of [[cx - 7, cx - 6], [cx, cx], [cx + 6, cx + 5]]) for (let y = 43; y < 46; y++) img.px(Math.round(lerp(x0, x1, (y - 43) / 3)), y, I[x0 > cx ? 4 : 3]);
  // the orb: frosted, brightest in its heart a little up and east, a moon glint
  const oy = 52.5, R = 7.5; for (let y = 44; y < 62; y++) for (let x = cx - 9; x < cx + 9; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - oy, d = Math.hypot(dx, dy); if (d > R) continue; const c = Math.hypot(dx - 1.2, dy + 1.2);
    img.px(x, y, SH[c < 2.6 ? 3 : d > R - 1.1 ? (dx * LX + dy * LY > 0 ? 2 : 1) : 2]); }
  img.px(cx + 3, 48, SH[4]); img.px(cx + 4, 49, SH[4]);
  // the cage: the equator band with its plates, the strap down the face
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, 52, I[x > cx + 3 ? 4 : 3]); img.px(x, 53, I[2]); }
  for (const px of [cx - 6, cx - 1, cx + 4]) { img.px(px, 51, BR[3]); img.px(px + 1, 51, BR[4]); img.px(px, 52, BR[4]); img.px(px + 1, 52, BR[5]); img.px(px, 53, BR[1]); img.px(px + 1, 53, BR[2]); img.px(px, 54, BR[1]); img.px(px + 1, 54, BR[1]); }
  for (let y = 45; y < 61; y++) { img.px(cx, y, I[y < 52 ? 3 : 2]); }
  // the knop
  for (const [x, y, c] of [[cx - 1, 61, BR[2]], [cx, 61, BR[4]], [cx - 1, 62, BR[1]], [cx, 62, BR[3]], [cx, 63, BR[2]]]) img.px(x, y, c);
});

// ------------------------------------------------------------ sc_ward_bell
// a chained ward-bell of the old form: a ceiling eye, a chain, a shackle through the loop on its crown; the bell almond-mouthed (its lip arched
// up between two points, so the dark of it shows), its shoulders cast with three rows of bosses on each side panel between raised bands,
// a central panel of two ward-glyphs, a cast ward-ring on the striking zone. Struck from outside with a mallet: no clapper
const wardBell = () => mk(28, 76, (img) => {
  const cx = 14; ceilEye(img, cx); links(img, [[cx + 0.5, 9], [cx + 0.5, 36]], { R: I, b: 3, sp: 3.6, ph: 1 });
  ring(img, cx + 0.5, 39, 1.4, 3.1, I, 3);
  // the crown loop (cast with the bell)
  for (const [x, y, c] of [[cx - 3, 42, BZ[2]], [cx - 3, 41, BZ[2]], [cx - 2, 40, BZ[3]], [cx - 1, 40, BZ[4]], [cx, 40, BZ[4]], [cx + 1, 40, BZ[5]], [cx + 2, 41, BZ[4]], [cx + 2, 42, BZ[3]]]) img.px(x, y, c);
  // the body: widening from the crown to the points of the lip, the lip arched up in the middle
  const y0 = 43, Hb = 27, hwAt = (y) => 6 + (y - y0) / Hb * 5.5, lipY = (x) => y0 + Hb - Math.round(5.5 * Math.max(0, 1 - ((x + 0.5 - cx) / (hwAt(y0 + Hb) - 0.5)) ** 2));
  for (let y = y0; y <= y0 + Hb; y++) { const hw = hwAt(y), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1); let t = 2 + (u < 0.12 ? -2 : u < 0.28 ? -1 : u > 0.62 && u < 0.86 ? 1 : 0);
      if (y === y0) t += 1; const ly = lipY(x); if (y > ly) { if (y <= y0 + Hb && x > x0 && x < x1) img.px(x, y, BZ[0]); continue; } if (y === ly) t -= 1; if (y === ly - 1) t += 1; img.px(x, y, idx(BZ, t)); } }
  // two raised bands; the panel frames; three rows of bosses on each side panel; the central glyph panel
  for (const y of [y0 + 2, y0 + 15]) for (let x = Math.round(cx - hwAt(y)) + 1; x < Math.round(cx + hwAt(y)) - 1; x++) step(img, x, y, 1);
  for (let y = y0 + 3; y < y0 + 15; y++) { step(img, cx - 3, y, -1); step(img, cx + 2, y, 1); }
  for (const yy of [y0 + 4, y0 + 8, y0 + 12]) { const sp = hwAt(yy); for (const bx of [Math.round(cx - sp) + 1, Math.round(cx - sp) + 4, cx + 4, Math.round(cx + sp) - 3]) {
      img.px(bx, yy, BZ[bx > cx ? 4 : 3]); img.px(bx + 1, yy, BZ[bx > cx ? 5 : 4]); img.px(bx, yy + 1, BZ[1]); img.px(bx + 1, yy + 1, BZ[bx > cx ? 3 : 2]); } }
  glyph(img, 1, cx - 1, y0 + 4, 3, 4, { glow: true, hot: 0.15, seed: 2 }); glyph(img, 5, cx - 1, y0 + 9, 3, 4, { glow: true, hot: 0.15, seed: 6 });
  // the cast ward-ring on the striking zone, and the mallet-worn spot in it
  for (let y = y0 + 16; y <= y0 + 23; y++) for (let x = cx - 5; x <= cx + 5; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - (y0 + 19.5)); if (d > 2.3 && d < 3.5 && img.get(x, y) !== BZ[0]) step(img, x, y, (x + 0.5 - cx) * 0.6 - (y + 0.5 - y0 - 19.5) * 0.8 > 0 ? 1 : -1); }
  img.px(cx, y0 + 19, BZ[4]); img.px(cx - 1, y0 + 19, BZ[3]);
});

// ------------------------------------------------------------ sc_hung_crystal
// a lump of the Rise's rock with violet and blue crystal grown out of its top, slung in an iron strap cradle (three straps from a ring passing
// under the lump, a band round its waist) on a chain from a ceiling eye; the crystals stand up and out between the straps, never down
const hungCrystal = () => mk(34, 60, (img) => {
  const cx = 17; ceilEye(img, cx); links(img, [[cx + 0.5, 9], [cx + 0.5, 19]], { R: I, b: 3, sp: 3.6, ph: 1 }); ring(img, cx + 0.5, 22, 1.6, 3.2, I, 3);
  // the two slings from the ring, round the lump's flanks and under it (the third runs behind the crystal)
  for (const s of [-1, 1]) { const P = path([[cx + 0.5 + s * 2, 24], [cx + 0.5 + s * 9, 34], [cx + 0.5 + s * 13.5, 44], [cx + 0.5 + s * 11, 53], [cx + 0.5 + s * 3, 57]], 0.3);
    for (const [x, y] of P) { const X = Math.round(x), Y = Math.round(y); img.px(X, Y, I[s > 0 ? 4 : 3]); img.px(X + (s > 0 ? -1 : 1), Y, I[s > 0 ? 2 : 1]); } }
  // the rock: a rounded lump, lit on its upper east, sitting in the slings
  for (let y = 37; y < 57; y++) for (let x = 4; x < 31; x++) { const u = (x + 0.5 - 17) / 12, v = (y + 0.5 - 47) / 8.5, w = 1 + 0.1 * Math.sin(x * 1.3 + y * 0.7); if (u * u + v * v > w) continue; const l = u * 0.6 - v * 0.8; img.px(x, y, ST[l > 0.55 ? 4 : l > 0.05 ? 3 : l < -0.5 ? 1 : 2]); }
  for (const [x, y] of [[10, 47], [21, 51], [25, 45]]) { step(img, x, y, -1); step(img, x + 1, y, -1); step(img, x - 1, y + 1, 1); }
  // the slings in front of the lump's flanks, the band round its belly, its rivets
  for (const s of [-1, 1]) { const P = path([[cx + 0.5 + s * 13.5, 44], [cx + 0.5 + s * 11, 53], [cx + 0.5 + s * 3, 57]], 0.3); for (const [x, y] of P) { const X = Math.round(x), Y = Math.round(y); img.px(X, Y, I[s > 0 ? 4 : 3]); img.px(X + (s > 0 ? -1 : 1), Y, I[s > 0 ? 2 : 1]); } }
  for (let x = 3; x < 32; x++) { const y = 50; if (img.a(x, y)) { img.px(x, y, I[x > 22 ? 4 : 3]); img.px(x, y + 1, I[1]); } }
  for (const x of [5, 28]) bolt(img, x, 49, I, 3);
  // the crystals out of its top: up and out, clear of the ring
  cluster(img, 17, 41, [[-42, 10, 1.8, GV, 1, 0.5, -5, 1], [-8, 14, 2.4, GV, 2, 0.4], [16, 11, 2.0, GL, 1, 0.55, 3, 0], [48, 8, 1.6, GV, 1, undefined, 6, 2], [-72, 6, 1.3, IC, 1, undefined, -8, 3]]);
});

// ------------------------------------------------------------ sc_banner_pole
// a royal-blue banner on a hung pole: two chains from ceiling eyes to a turned pole with brass finials, the banner on loops over it, falling
// in folds to a swallow-tail, a pale border band sewn round its edge and the open eye of the ward in a ring sewn in it; the Duke's ochre cord and tassel tied round
// the pole at its east end, the ends hanging (his claim on the Rise's colours)
const bannerPole = () => mk(62, 86, (img) => {
  for (const ex of [9, 52]) { ceilEye(img, ex); links(img, [[ex + 0.5, 9], [ex + 0.5, 19]], { R: I, b: 3, sp: 3.6, ph: 1 }); }
  const by = 21, bx0 = 12, bx1 = 49, yb = 72, yt = by + 2, seeds = [[8.5, 0.2, 1, 2], [5, 0.65, 0.45, -1], [15, 0.4, 0.35, 0]];
  const bottom = (x) => { const t = (x - bx0 + 0.5) / (bx1 - bx0 + 1); return yb + Math.round(10 * (1 - Math.abs(2 * t - 1)) ** 0.8 * (t < 0.5 ? 1 : 1)) - (Math.abs(t - 0.5) < 0.08 ? 10 - Math.round(Math.abs(t - 0.5) * 60) : 0); };
  const tone = (x, y) => drapeTone(x, cl((y - yt) / (yb + 10 - yt), 0, 1), seeds);
  for (let x = bx0; x <= bx1; x++) { const k = (x - bx0) % 6, top = yt + (k > 1 && k < 5 ? 1 : 0), yB = 72 + Math.round(10 * Math.abs(((x - bx0 + 0.5) / (bx1 - bx0 + 1)) * 2 - 1) ** 0.9);
    for (let y = top; y <= yB; y++) { const border = x <= bx0 + 1 || x >= bx1 - 1 || y >= yB - 1; let t = (border ? 4 : 2) + tone(x, y); if (x === bx0) t -= 1; img.px(x, y, border ? idx(ST, cl(t, 2, 5)) : idx(GL, cl(t, 0, 3))); } }
  // the device: the open eye of the ward within a ring, sewn in pale cloth
  const cx = 30.5, cy = 43, dev = (x, y, b) => img.px(x, y, idx(ST, cl(b + tone(x, y), 3, 6)));
  for (let y = cy - 9; y <= cy + 9; y++) for (let x = bx0 + 3; x < bx1 - 2; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d >= 7 && d <= 8.8) dev(x, y, 4); }
  for (let x = Math.round(cx - 6); x <= Math.round(cx + 5); x++) { const u = (x + 0.5 - cx) / 6, e = Math.round(3.2 * Math.sqrt(Math.max(0, 1 - u * u))); if (e < 1) { dev(x, cy, 4); continue; } dev(x, cy - e, 5); dev(x, cy + e, 4); }
  for (let y = cy - 2; y <= cy + 1; y++) for (let x = Math.round(cx) - 2; x <= Math.round(cx) + 1; x++) { if ((y === cy - 2 || y === cy + 1) && (x === Math.round(cx) - 2 || x === Math.round(cx) + 1)) continue; dev(x, y, 4); }
  img.px(Math.round(cx) - 1, cy - 1, GL[0]); img.px(Math.round(cx), cy - 1, GL[0]); img.px(Math.round(cx) - 1, cy, GL[0]); img.px(Math.round(cx), cy, GL[1]);
  // the pole and its finials; the loops
  for (let x = 4; x <= 57; x++) { img.px(x, by, WD[x > 50 ? 3 : 2]); img.px(x, by + 1, WD[1]); }
  for (const fx of [2, 58]) { img.px(fx, by, BR[3]); img.px(fx + 1, by, BR[4]); img.px(fx, by + 1, BR[1]); img.px(fx + 1, by + 1, BR[2]); img.px(fx + (fx > 10 ? 1 : 0), by - 1, BR[2]); }
  for (let k = 0; k < 7; k++) { const lx = bx0 + k * 6 - (k === 6 ? 1 : 0); for (let i = 0; i < 2; i++) { img.px(lx + i, by - 1, GL[i ? 3 : 2]); img.px(lx + i, by + 2, GL[1]); img.px(lx + i, by + 3, GL[i ? 2 : 1]); } }
  // the Duke's colours: an ochre cord tied round the pole east of the banner, hanging to a tassel
  for (const [x, y, c] of [[53, by - 1, OC[3]], [54, by - 1, OC[4]], [53, by, OC[2]], [54, by, OC[3]], [53, by + 1, OC[1]], [54, by + 1, OC[2]]]) img.px(x, y, c);
  for (let y = by + 2; y < by + 15; y++) { img.px(53, y, OC[y % 3 === 0 ? 1 : 2]); img.px(54, y, OC[y % 3 === 1 ? 2 : 3]); }
  // its head: a turned knob, a binding, then the skirt of threads fanning a little, lit east
  for (const [j, hw] of [[0, 1], [1, 2], [2, 2], [3, 1.5], [4, 2]]) for (let x = Math.round(53.5 - hw); x < Math.round(53.5 + hw); x++) img.px(x, by + 15 + j, OC[cl((x > 54 ? 4 : x > 53 ? 3 : x < 53 ? 1 : 2) + (j === 3 ? -1 : 0), 0, 4)]);
  for (let j = 0; j < 9; j++) { const hw = 2 + j * 0.22; for (let x = Math.round(53.5 - hw); x < Math.round(53.5 + hw); x++) { if (j === 8 && (x + j) % 2) continue; img.px(x, by + 20 + j, OC[cl((x - Math.round(53.5 - hw)) % 2 ? 2 : 1, 0, 4) + (x > 54 ? 1 : 0) + (j < 2 ? 1 : 0)]); } }
});

// ------------------------------------------------------------ sc_tower_censer
// a bronze censer cast as a little warded tower: a single chain from a ceiling eye to a gathering ring, two chains down to lugs at the foot of its
// roof; the roof a stepped cone in three courses under a ring finial; the drum between corner pilasters pierced with tall glyph-shaped vents
// (the cold ward-incense shows a faint violet in them), a gallery band, a moulded foot
const towerCenser = () => mk(26, 70, (img) => {
  const cx = 13; ceilEye(img, cx); links(img, [[cx + 0.5, 9], [cx + 0.5, 21]], { R: I, b: 3, sp: 3.6, ph: 1 }); ring(img, cx + 0.5, 24, 1.3, 2.8, BZ, 3);
  links(img, [[cx - 1.5, 26.5], [cx - 6, 35], [cx - 8.5, 41]], { R: BZ, b: 3, sp: 3.3 }); links(img, [[cx + 2.5, 26.5], [cx + 7, 35], [cx + 9.5, 41]], { R: BZ, b: 4, sp: 3.3, ph: 1 });
  // the roof: a ring finial, then three stepped courses, each a short cone with a lit drip edge
  ring(img, cx + 0.5, 30, 0.7, 1.8, BZ, 3);
  [[32, 2, 4], [36, 3.5, 4], [40, 5.5, 4]].forEach(([y, w0, h]) => { for (let j = 0; j < h; j++) { const hw = w0 + j * 0.75; for (let x = Math.round(cx + 0.5 - hw); x < Math.round(cx + 0.5 + hw); x++) { const u = (x + 0.5 - (cx + 0.5 - hw)) / (2 * hw); img.px(x, y + j, idx(BZ, 2 + (u > 0.62 ? 1 : 0) + (u > 0.85 ? 1 : 0) - (u < 0.2 ? 1 : 0) + (j === h - 1 ? 2 : 0) - (j === h - 1 && u < 0.2 ? 1 : 0))); } } });
  for (const x of [cx - 9, cx + 9]) { img.px(x, 42, BZ[x > cx ? 4 : 3]); img.px(x + (x > cx ? 0 : 1), 43, BZ[2]); }
  // the drum: pilasters at its corners and middle, the vents between
  lathe(img, cx + 0.5, 44, [[0, 7], [12, 7]], BZ, 2);
  for (const x of [cx - 7, cx - 1, cx, cx + 6]) for (let y = 44; y < 57; y++) img.px(x, y, BZ[x > cx ? 4 : x === cx ? 3 : 2]);
  for (const [g, x] of [[3, cx - 5], [6, cx + 2]]) { const P = glyphPx(g, x, 46, 3, 8); for (const [X, Y] of P) img.px(X, Y, H(X, Y, 2) < 0.3 ? GV[2] : GV[1]); }
  for (let x = cx - 7; x <= cx + 7; x++) { img.px(x, 44, BZ[x > cx + 2 ? 5 : 4]); img.px(x, 56, BZ[x > cx + 2 ? 4 : 3]); img.px(x, 57, BZ[1]); }
  // the foot
  lathe(img, cx + 0.5, 58, [[0, 4.5], [1, 3], [3, 2.6], [4, 4.6], [5, 4.6]], BZ, 2, { tone: (x, y, u, row) => (row === 4 ? 1 : row === 5 ? -1 : 0) });
});

// ------------------------------------------------------------ sc_charm_string
// a ward-charm string (a witch's ladder of the Rise): a laid cord from a ceiling hook, knotted at intervals, each knot holding a token tied on a
// short tie: a brass glyph-disc, a pale hagstone with its hole, a little royal-blue charm-bag, a small brass crotal; it tapers to one tail
const charmString = () => mk(26, 66, (img) => {
  const cx = 12; block(img, cx - 3, 0, 7, 2, I, 2, { hi: 1 }); for (let j = 2; j < 5; j++) { img.px(cx, j, I[2]); img.px(cx + 1, j, I[4]); } img.px(cx, 5, I[2]); img.px(cx + 1, 6, I[3]); img.px(cx + 2, 6, I[3]); img.px(cx + 3, 5, I[4]); img.px(cx + 3, 4, I[4]);
  const pts = []; for (let y = 6; y <= 60; y += 3) pts.push([cx + 1 + Math.sin(y / 9) * 1.2, y]);
  const P = cord(img, pts, { w: 2, R: RB, b: 2, lay: 3 });
  const at = (y) => { let best = P[0]; for (const p of P) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return [Math.round(best[0]), Math.round(best[1])]; };
  const knot = (y) => { const [x] = at(y); for (const [dx, dy, c] of [[-1, 0, RB[2]], [0, -1, RB[3]], [1, -1, RB[3]], [2, 0, RB[3]], [-1, 1, RB[1]], [0, 1, RB[2]], [1, 1, RB[2]], [2, 1, RB[2]], [0, 0, RB[3]], [1, 0, RB[4]]]) img.px(x + dx, y + dy, c); return x; };
  const disc = (x0, y0, d, R, sink) => { for (let y = 0; y < d; y++) for (let i = 0; i < d; i++) { const u = (i + 0.5 - d / 2) / (d / 2), v = (y + 0.5 - d / 2) / (d / 2), r = u * u + v * v; if (r > 1.05) continue; const l = u * 0.6 - v * 0.8;
      img.px(x0 + i, y0 + y, R[cl((l > 0.3 ? 4 : l < -0.4 ? 1 : 3) + (sink && r > 0.45 && r < 0.75 ? (l > 0 ? -1 : 1) : 0), 0, R.length - 1)]); } };
  // a brass ward-disc with a glyph struck in it
  { const x = knot(13); cord(img, [[x - 1, 14], [x - 4, 17]], { w: 1, R: RB, b: 2 }); disc(x - 10, 17, 8, BR, true); glyph(img, 0, x - 8, 19, 4, 4, { dark: BR[0], lip: false }); }
  // a hagstone: a pale water-worn stone with the hole through it that the cord runs through
  { const x = knot(27); cord(img, [[x + 2, 28], [x + 4, 30]], { w: 1, R: RB, b: 3 });
    for (let y = 0; y < 8; y++) for (let i = 0; i < 9; i++) { const u = (i + 0.5 - 4.5) / 4.5, v = (y + 0.5 - 4) / 4, r = u * u + v * v + 0.12 * Math.sin(i * 1.7 + y); if (r > 1) continue; const hx = (i + 0.5 - 4) / 1.6, hy = (y + 0.5 - 3.5) / 1.5;
      if (hx * hx + hy * hy < 1) { img.px(x + 1 + i, 30 + y, hy < 0 ? DP[0] : DP[1]); continue; } const l = u * 0.6 - v * 0.8; img.px(x + 1 + i, 30 + y, ST[l > 0.35 ? 5 : l > -0.1 ? 4 : l < -0.55 ? 2 : 3]); }
    img.px(x + 4, 31, RB[3]); img.px(x + 4, 32, RB[2]); }
  // a little blue charm-bag tied at its neck, its mouth frilled
  { const x = knot(41); cord(img, [[x - 1, 42], [x - 3, 44]], { w: 1, R: RB, b: 2 });
    const X0 = x - 4, F = ['.2323.', '123232', '..11..'], W = [1.8, 2.3, 2.7, 3, 3, 3, 2.8, 2.2];
    F.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] !== '.') img.px(X0 - 3 + i, 44 + j, GL[+r[i]]); });
    img.px(X0 - 1, 46, OC[3]); img.px(X0, 46, OC[4]); img.px(X0 - 2, 46, OC[2]); img.px(X0 + 1, 46, OC[2]);
    W.forEach((hw, j) => { for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + 0.5) / hw, fold = Math.abs(u + 0.35 - j * 0.03) < 0.16 || Math.abs(u - 0.45 + j * 0.02) < 0.14; let t = 1 + (u > 0.15 ? 1 : 0) + (u > 0.6 && j < 6 ? 1 : 0) - (fold ? 1 : 0) - (j === 7 ? 1 : 0); img.px(X0 + i, 47 + j, GL[cl(t, 0, 3)]); } });
  }
  // a small brass crotal below
  { const x = knot(52); cord(img, [[x + 2, 53], [x + 3, 55]], { w: 1, R: RB, b: 3 }); crotal(img, x + 4, 57.5, 2.4, 3); }
  // the tail: the cord's end whipped and frayed
  { const [x, y] = at(60); img.px(x, y + 1, RB[3]); img.px(x + 1, y + 1, RB[2]); img.px(x, y + 2, RB[2]); img.px(x - 1, y + 3, RB[1]); img.px(x + 1, y + 3, RB[2]); img.px(x, y + 4, RB[1]); }
});

// ------------------------------------------------------------ sc_crotal_rope
// a bell-rope coming down through a bronze guide-ring in the vault (its bell rides above, out of sight): the laid rope with four crotal
// ward-bells seized on at intervals, a striped woollen sally of royal blue and pale to grip, and the tail whipped under it
const crotalRope = () => mk(18, 96, (img) => {
  const cx = 8; block(img, cx - 5, 0, 12, 2, BZ, 2, { hi: 1 }); ring(img, cx + 1, 4, 1.4, 3.3, BZ, 3); img.px(cx - 4, 0, BZ[1]);
  const pts = []; for (let y = 3; y <= 92; y += 4) pts.push([cx + 1 + Math.sin(y / 17 + 0.5) * 1.3, y]);
  const P = cord(img, pts, { w: 3, R: RB, b: 2, lay: 3 });
  const at = (y) => { let best = P[0]; for (const p of P) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return Math.round(best[0]); };
  // the crotals, seized on alternate sides
  [[16, -1], [30, 1], [44, -1], [56, 1]].forEach(([y, s], i) => { const x = at(y); crotal(img, x + s * 4 + (s > 0 ? 1 : 0), y + 4, 2.6 + (i === 2 ? 0.4 : 0), 3); for (let k = 0; k < 2; k++) img.px(x + (s > 0 ? 1 : -1) + k * s, y + 1, RB[3]); for (const d of [0, 1, 2]) img.px(x - 1 + d, y, RB[d === 2 ? 4 : 3]); });
  // the sally: a fat woollen grip striped royal blue and pale, bound at both ends
  for (let y = 66; y < 80; y++) { const x = at(y), band = Math.floor((y - 66) / 3) % 2; for (let i = -3; i <= 3; i++) { const u = (i + 3.5) / 7; img.px(x + i, y, band ? idx(GL, 1 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0) - (u < 0.2 ? 1 : 0)) : idx(ST, 3 + (u > 0.6 ? 1 : 0) - (u < 0.2 ? 1 : 0))); } }
  for (const y of [65, 80]) { const x = at(y); for (let i = -2; i <= 2; i++) img.px(x + i, y, RB[i > 0 ? 3 : 2]); }
  { const x = at(90); for (let j = 0; j < 2; j++) for (let i = -1; i <= 1; i++) img.px(x + i, 88 + j, RB[4 - j]); img.px(x - 1, 93, RB[1]); img.px(x + 1, 93, RB[2]); img.px(x, 94, RB[1]); }
});

export const ITEMS = [
  item('sc_orb_lamp', 'A ward-orb lamp: a chain from a ceiling eye to a conical slate hood with a brass eave, a frosted violet-white orb in an iron band cage riveted with brass glyph plates, a brass knop under it (cold light, no flame)', 'ceil', orbLamp),
  item('sc_ward_bell', 'A chained ward-bell of the old form: almond-mouthed, its lip arched up between two points, three rows of bosses on each side panel between raised bands, a central panel of two glowing ward-glyphs, a cast ward-ring on its striking zone; struck with a mallet', 'ceil', wardBell),
  item('sc_hung_crystal', 'A lump of the Rise\'s rock with violet and blue crystal grown out of its top, slung in a three-strap iron cradle with a waist band, on a chain from a ceiling eye; the crystals stand up and out between the straps', 'ceil', hungCrystal),
  item('sc_banner_pole', 'A royal-blue swallow-tailed banner with a pale border and the ward\'s open eye in a ring, on loops over a turned pole slung by two chains from ceiling eyes; the Duke\'s ochre cord tied round the pole beside it, hanging to a tassel', 'ceil', bannerPole),
  item('sc_tower_censer', 'A bronze censer cast as a little warded tower: two chains from a gathering ring to lugs under its stepped roof, the drum between pilasters pierced with glyph-shaped vents faintly violet with cold ward-incense, a moulded foot', 'ceil', towerCenser),
  item('sc_charm_string', 'A ward-charm string: a laid cord from a ceiling hook knotted at intervals, a brass glyph-disc, a pale hagstone, a royal-blue charm-bag and a small brass crotal tied on, tapering to one frayed tail', 'ceil', charmString),
  item('sc_crotal_rope', 'A bell-rope down through a bronze guide-ring in the vault: four crotal ward-bells seized on in turn, a striped royal-blue and pale woollen sally to grip, the tail whipped and frayed', 'ceil', crotalRope),
];
