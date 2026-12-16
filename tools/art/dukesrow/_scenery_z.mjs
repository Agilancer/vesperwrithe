// Dukes' Row scenery: the FRONT-layer pieces (at 'floor', layer 'front', drawn over Straker, all well under 40 px; roster in _scenery_w.mjs).
// Low litter of a neglected grand street: camellia heads dropped whole on the gravel, a length of honey-stone kerb with the gravel spilled
// over it, a carved pineapple fallen off a gate pier, a coach lamp torn off its bracket and smashed, the gardener's nested pots, a link-boy's
// burnt-out torch, and the gilt crest snapped off a gate. Kit: _scenery_kit2.mjs.
import { mk, front, over, shift, tube, blade, gScroll, acanthusL, ball, ring, line1, idx, H, cl, lerp,
  G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, FP, CL, MO, MS, HL, DP, EA, VG, RG, RB, RU, DT, BN, WX } from './_scenery_kit2.mjs';

const LX = 0.6, LY = -0.8;

// gravel heaped on the floor from x0 to x1 (the floor row yb), its top at top(x): pebbles in 2 x 1 and 2 x 2 clusters of honey, grey and dun
// stone over a dark bed, each lit on its upper right; staggered so no grid shows
const PEB = [[LS, 3], [RB, 2], [DT, 3], [LS, 4], [ST, 4], [RB, 3], [LS, 3], [DT, 4]];
function gravel(img, x0, x1, yb, top, seed = 1) {
  for (let x = x0; x <= x1; x++) for (let y = Math.round(top(x)); y <= yb; y++) img.px(x, y, y === Math.round(top(x)) ? DT[2] : DT[1]);
  for (let r = 0; r < 12; r++) { const y = yb - r * 2 + (r ? 0 : -1), off = Math.floor(H(r, 3, seed) * 3);
    for (let x = x0 + off; x <= x1; x += 3 + (H(x, r, seed) > 0.7 ? 1 : 0)) { const w = H(x, r + 9, seed) > 0.35 ? 2 : 1, hh = H(x, r + 17, seed) > 0.5 ? 2 : 1; if (w === 1 && hh === 1) continue;
      const [R, b] = PEB[Math.floor(H(x, r + 5, seed) * PEB.length)];
      for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y - j; if (Y < Math.round(top(X)) || X > x1) continue; img.px(X, Y, idx(R, b + (j === hh - 1 && i === w - 1 ? 1 : j === 0 && i === 0 && hh > 1 ? -1 : 0))); } } } }

// ------------------------------------------------------------ sx_camellia_fall
// camellias drop their flowers whole: three heads lying on the gravel under the bush. A rose one landed face up, its cup of petals open on the
// gold boss of stamens; a plum one face down, the green calyx on top; a small one gone brown at its petal edges; loose petals, and a snapped
// sprig of the glossy dark leaves with the moon's gleam on them
// a head face up, seen from the side, open like a water-lily: its petals fan out from the base, the inner ones upright and darker behind, then
// the gold boss of stamens, then the middle ones at a slant and the outer ones lying out flat over the gravel; each petal a broad-tipped shell lit
// along its upper edge; R/b its ramp and base; o.brown: how many petals have browned; o.boss: show the stamens
function openHead(img, cx, yb, sc, R, b, o = {}) { const oy = yb - 1;
  const petal = (ang, len, w, bb, k) => { const ex = cx + Math.cos(ang) * len * sc, ey = oy - Math.sin(ang) * len * sc;
    const brown = o.brown && H(k, 3, o.seed || 1) < o.brown; blade(img, [[ex, ey], [lerp(ex, cx, 0.5), lerp(ey, oy, 0.5)], [cx + Math.cos(ang) * 0.6, oy - Math.sin(ang) * 0.6]], w * sc, brown ? WD : R, brown ? 3 : bb, { base: true, rib: false });
    // the rounded tip catches the light
    img.px(Math.round(ex), Math.round(ey), brown ? WD[4] : idx(R, bb + (Math.cos(ang) > -0.2 ? 2 : 1))); };
  [[1.75, 4.2, 1.5, b - 1], [1.4, 4.4, 1.5, b - 1], [2.05, 4, 1.4, b - 1]].forEach(([a, l, w, bb], k) => petal(a, l, w, bb, k));
  if (o.boss !== false) { const bx = Math.round(cx - 1.5), by = Math.round(oy - 3 * sc); img.px(bx, by + 1, CR[0]); img.px(bx + 1, by + 1, CR[1]); img.px(bx + 2, by + 1, CR[1]);
    img.px(bx, by, G[2]); img.px(bx + 1, by, G[2]); img.px(bx + 2, by, G[3]); img.px(bx + 1, by - 1, G[2]); img.px(bx + 2, by - 1, G[3]); }
  [[2.45, 5, 1.8, b], [0.7, 5, 1.8, b + 1], [2.85, 5.6, 1.7, b], [0.3, 5.6, 1.7, b + 1], [3.1, 5.4, 1.5, b - 1], [0.05, 5.4, 1.5, b]].forEach(([a, l, w, bb], k) => petal(a, l, w, bb, k + 3)); }
// a head face down: a low dome of the petals' backs in broad overlapping scallops, the calyx of green-brown sepals on its crown
function downHead(img, cx, yb, w, h, R, b) { const hw0 = w / 2;
  for (let y = yb - h; y <= yb; y++) { const v = (yb - y + 0.3) / (h + 0.6), hw = hw0 * Math.sqrt(Math.max(0, 1 - v * v)) + (y === yb ? 1 : 0); const row = Math.floor((yb - y) / 2), off = row * 2.1;
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const pos = x + 0.5 - cx, q = (pos + hw0 + off) / 4.2, f = q - Math.floor(q), rim = (yb - y) % 2 === 1;
      let t = b + (pos > hw * 0.3 ? 1 : pos < -hw * 0.5 ? -1 : 0); if (rim && f > 0.2) t += 1; if (!rim && f < 0.2) t -= 1; if (y === yb) t -= 1; img.px(x, y, idx(R, cl(t, b - 2, b + 2))); } }
  const ty = yb - h; for (const [dx, dy, c] of [[-2, 0, GR[2]], [-1, -1, GR[3]], [0, -1, RB[2]], [1, -1, GR[3]], [0, 0, GR[2]], [1, 0, GR[2]], [2, 0, LF[3]], [-1, 0, LF[3]]]) img.px(Math.round(cx + dx), ty + dy, c); }
// a glossy leaf: a pointed oval along pts, dark green, the moon's gleam in a hard streak along its lit half
function cleaf(img, pts, w) { const P = blade(img, pts, w, LF, 2, {}); const L = P[P.length - 1][2];
  for (const [x, y, s, tx, ty] of P) { const t = s / L; if (t < 0.25 || t > 0.62) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; } over(img, Math.round(x + nx * 0.9), Math.round(y + ny * 0.9), t > 0.35 && t < 0.52 ? GR[4] : GR[3]); } }
const camelliaFall = () => mk(46, 14, (img) => { const yb = 13;
  // the sprig, behind: a snapped twig with three leaves
  line1(img, [[25, 12], [31, 9.5], [38, 8], [42, 6]], (i) => (i % 3 === 0 ? BK[2] : BK[3]));
  cleaf(img, [[31, 9.5], [33, 5], [36, 2.5]], 2.1); cleaf(img, [[38, 8], [41, 9.5], [44, 12]], 1.8); cleaf(img, [[42, 6], [42.5, 3], [41, 1.5]], 1.6);
  // the heads
  openHead(img, 9, yb, 1.3, CP, 3);
  downHead(img, 22, yb, 10, 5, CP, 2);
  openHead(img, 34, yb, 1.05, CP, 2, { brown: 0.3, seed: 5 });
  // loose petals: shells of colour lying cupped on the gravel
  for (const [x, y, b] of [[16, 12, 3], [27, 12, 2], [39, 12, 3], [2, 12, 2]]) { img.px(x, y, CP[b + 1]); img.px(x + 1, y, CP[b + 1]); img.px(x - 1, y + 1, CP[b - 1]); img.px(x, y + 1, CP[b]); img.px(x + 1, y + 1, CP[b]); }
  return []; });

// ------------------------------------------------------------ sx_gravel_kerb
// a length of the walk's edging: two honey-stone kerbs with a rounded nose, the west one broken off short; the east corner of the west stone
// chipped out fresh, iron-tyre scores on the nose, lichen and moss in the joint, the walk's gravel spilled over the foot and heaped at the end
const gravelKerb = () => mk(62, 12, (img) => { const yb = 11, y0 = 3;
  const stones = [[2, 30], [32, 59]];
  for (const [a, b] of stones) for (let x = a; x <= b; x++) { const brk = a === 2 && x < 5, top = brk ? [6, 5, 4][x - 2] : y0 + (x === a || x === b ? 1 : 0);
    for (let y = top; y <= yb; y++) { const k = y - y0; let t = k <= 0 ? 6 : k === 1 ? 5 : k === 2 ? 4 : y === yb ? 2 : 3;
      if (x === b && k > 0) t += 1; else if (x === a && k > 1) t -= 1;
      if (brk) t = y === top ? 4 : x === 2 ? 2 : 3;
      img.px(x, y, LS[cl(t, 1, 6)]); } }
  // rain splash: the soil thrown up on the face's foot, a ragged darker band
  for (const [a, b] of stones) for (let x = a; x <= b; x++) { const h = 1 + (H(x >> 1, 2, 6) > 0.5 ? 1 : 0); for (let y = yb - 2 - h; y < yb - 1; y++) if (img.get(x, y) === LS[3]) img.px(x, y, LS[2]); }
  // the joint between them: dark, a cushion of moss at its head
  for (let y = y0 + 1; y <= yb; y++) img.px(31, y, LS[1]);
  for (const [x, y, c] of [[30, 3, GR[3]], [31, 3, GR[4]], [32, 3, GR[3]], [31, 4, GR[2]], [30, 4, LF[3]], [32, 2, GR[4]], [31, 2, GR[3]]]) img.px(x, y, c);
  // the chip out of the west stone's east corner: its floor lit fresh and pale
  for (const [x, y] of [[27, 3], [28, 3], [29, 3], [28, 4], [29, 4], [29, 5]]) img.px(x, y, 0);
  for (const [x, y, c] of [[26, 3, LS[6]], [27, 4, CR[1]], [28, 5, CR[1]], [27, 5, LS[5]], [29, 6, LS[5]], [30, 5, LS[4]], [30, 4, LS[4]]]) img.px(x, y, c);
  // iron-tyre scores along the east stone's nose, a spall on its face
  for (let x = 38; x <= 44; x++) img.px(x, 4, x < 41 ? I[3] : LS[4]); for (let x = 41; x <= 47; x++) img.px(x, 5, x > 44 ? I[3] : LS[3]);
  for (const [x, y, t] of [[51, 7, 2], [52, 7, 2], [53, 7, 3], [51, 8, 4], [52, 8, 4]]) img.px(x, y, LS[t]);
  // lichen rosettes on the noses: grey-green crusts
  for (const [x, y] of [[9, 3], [16, 4], [55, 3]]) { img.px(x, y, LM[0]); img.px(x + 1, y, LM[1]); img.px(x, y + 1, VG[1]); }
  // weeds in the joint's foot and the gravel over the foot
  gravel(img, 0, 61, yb, (x) => 9.6 - 3.2 * Math.exp(-(((x - 57) / 4.5) ** 2)) - 1.1 * Math.exp(-(((x - 13) / 5) ** 2)) - 0.8 * Math.sin(x * 0.7) * 0.6 + (x < 3 ? 1 : 0), 5);
  for (const [x, y, c] of [[30, 8, GR[3]], [31, 7, GR[4]], [32, 8, GR[3]], [29, 9, GR[2]], [33, 9, LF[3]]]) img.px(x, y, c);
  // two pebbles thrown up on the nose
  for (const [x, y] of [[49, 2], [22, 2]]) { img.px(x, y, ST[3]); img.px(x + 1, y, ST[4]); }
  return []; });

// ------------------------------------------------------------ sx_pineapple_down
// the carved honey-stone pineapple off a gate pier, fallen and lying on its side: the fruit cut in diamond scales (each scale's point lit) that
// wrap round its body, the crown of stiff stone leaves fanned west with worn gilt at their tips (one snapped), its collar and the broken stub of
// its socle at the east end with the rusted iron dowel that held it; moss on the shaded underside, a crack across the top
const pineappleDown = () => mk(38, 18, (img) => { const yb = 17, cx = 19, cy = 10.5, rx = 8.5, ry = 6.5;
  // the crown: stiff blades from the fruit's west end, tapering, the last third gilt
  const leaf = (x0, y0, x1, y1, w, b, snap) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let s = 0; s <= L; s += 0.3) { const t = s / L, ww = w * Math.pow(1 - t, 0.75) + 0.4; for (let k = -Math.ceil(ww); k <= Math.ceil(ww); k++) { if (Math.abs(k) > ww) continue;
      const gilt = !snap && s > L - 2.2, R = gilt ? G : LS, bb = gilt ? 2 : b, tt = bb + (k > 0 ? 1 : Math.abs(k) >= ww - 0.7 ? -1 : 0) - (Math.abs(k) < 0.5 && ww > 1.3 ? 1 : 0);
      img.px(Math.round(x0 + ux * s + nx * k), Math.round(y0 + uy * s + ny * k), idx(R, gilt ? cl(tt, 1, 3) : tt)); } }
    if (snap) { const ex = Math.round(x1), ey = Math.round(y1); img.px(ex, ey, CR[1]); img.px(ex - 1, ey, LS[5]); } };
  for (const [ang, len, w, b, snap] of [[-1.0, 8, 1.2, 3], [-0.6, 10, 1.3, 3], [0.6, 7.5, 1.2, 3, true], [-0.25, 10.2, 1.4, 4], [0.22, 9.6, 1.4, 4], [-0.8, 9, 1.3, 4], [-0.02, 10.4, 1.3, 4]])
    leaf(12, 10.3, 12 - Math.cos(ang) * len, 10.3 + Math.sin(ang) * len, w, b, snap);
  // the fruit: an ellipse, its scales cut in a diamond lattice that wraps the body, shaded as a whole under the moon
  for (let y = 0; y <= yb; y++) for (let x = 0; x < 38; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - d)), l = u * LX + v * LY + nz * 0.5, lat = Math.asin(cl(v, -1, 1)) * ry * 1.1, lon = Math.asin(cl(u, -1, 1)) * rx * 1.05;
    const a = (lon / 4 + lat / 3.2) + 0.3, c = (lon / 4 - lat / 3.2) + 0.1, fa = a - Math.floor(a), fc = c - Math.floor(c);
    let t = 4 + (l > 0.75 ? 1 : l < 0.05 ? -1 : 0) + (l < -0.45 ? -1 : 0);
    if (fa < 0.2 || fc < 0.2) t -= 1; else if (fa > 0.62 && fc > 0.62) t += 1;
    img.px(x, y, LS[cl(t, 1, 6)]); }
  // the collar at its foot (east) and the stub of the socle, broken off rough, the iron dowel rusted and bent
  for (let y = 5; y <= 16; y++) { const k = (y - 4.5) / 12; img.px(26, y, LS[k < 0.2 ? 6 : k > 0.75 ? 3 : 5]); img.px(27, y, LS[k < 0.2 ? 5 : k > 0.75 ? 2 : 4]); }
  for (let y = 6; y <= 16; y++) for (let x = 28; x <= 31; x++) { if ((x === 31 && (y < 8 || y > 14)) || (x === 30 && y === 6)) continue; img.px(x, y, LS[y === 6 || (x === 31 && y === 8) ? 5 : x === 31 ? 4 : y === 16 ? 2 : 3]); }
  for (const [x, y] of [[31, 10], [31, 12]]) img.px(x, y, LS[2]);
  for (const [x, y, c] of [[32, 10, RU[3]], [33, 10, RU[2]], [32, 11, RU[1]], [33, 11, RU[1]], [34, 11, RU[2]], [35, 12, RU[2]], [35, 13, RU[1]]]) img.px(x, y, c);
  // the crack, moss and lichen
  line1(img, [[18, 4.4], [19, 6], [18.5, 8], [20, 10]], (i) => (i < 2 ? LS[2] : LS[3]));
  for (const [x, y, c] of [[12, 14, GR[2]], [13, 15, GR[3]], [14, 15, GR[2]], [13, 16, LF[3]], [15, 16, GR[2]], [16, 16, GR[3]], [11, 13, VG[1]]]) over(img, x, y, c);
  for (const [x, y] of [[22, 5], [15, 6]]) { over(img, x, y, LM[0]); over(img, x + 1, y, LM[1]); }
  gravel(img, 6, 36, yb, (x) => 16 + (x > 9 && x < 30 ? 1 : 0) - (x > 31 && x < 35 ? 1 : 0), 7);
  return []; });

// ------------------------------------------------------------ sx_smashed_lamp
// a coach lamp torn off its bracket and smashed on the stones, lying on its side, cold (no flame): the black japanned box with its gilt beading,
// the glass of its face broken in and the candle tube seen inside, the domed cap stove in, its finial ball knocked off and rolled clear, the cone
// and gilt acorn of its foot, the bracket's stub snapped off with a bright break, and the glass in shards round it
const smashedLamp = () => mk(38, 16, (img) => { const yb = 15, y0 = 5, y1 = 14, x0 = 10, x1 = 23;
  // the box: frame bars and end posts, black iron, gilt beading down the end posts
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fr = y <= y0 + 1 || y >= y1 - 1 || x <= x0 + 1 || x >= x1 - 1; if (!fr) continue;
    let c = I[1]; if (y === y0) c = I[3]; else if (y === y1) c = I[1]; else if (y === y1 - 1) c = I[2]; else if (x === x1) c = I[3]; else if (x === x0 + 1 || x === x1 - 1) c = (y - y0) % 3 === 0 ? G[2] : (y - y0) % 3 === 1 ? G[1] : G[0];
    img.px(x, y, c); }
  // the face: the west half still glazed (dark glass, a cold reflection across it), the east half broken in to the dark inside
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) { const edge = x - (x0 + 2) + (y % 3 === 0 ? 1 : y % 3 === 1 ? -1 : 0); let c;
    if (edge < 5) { const band = (x - x0) + (y - y0) * 0.9; c = band > 7 && band < 9.5 ? CL[3] : band > 9.5 && band < 10.5 ? CL[2] : I[1]; } else c = HL[1]; img.px(x, y, c); }
  // inside: the candle tube lying along the box, a gilt ring on it, the candle stub fallen out against the frame
  for (let x = x0 + 6; x <= x1 - 2; x++) { img.px(x, y0 + 5, x === x0 + 9 ? G[2] : I[3]); img.px(x, y0 + 6, x === x0 + 9 ? G[1] : I[2]); }
  for (let x = x1 - 5; x <= x1 - 3; x++) { img.px(x, y1 - 2, WX[0]); } img.px(x1 - 2, y1 - 2, I[1]);
  // shards left standing in the frame, points in toward the hole
  for (const [x, y, c] of [[x0 + 7, y0 + 2, CL[4]], [x0 + 8, y0 + 2, CL[3]], [x0 + 7, y0 + 3, CL[3]], [x1 - 3, y1 - 3, CL[3]], [x1 - 2, y1 - 3, CL[4]], [x1 - 2, y1 - 4, CL[3]]]) img.px(x, y, c);
  // the gilt bead along the top bar
  for (let x = x0 + 2; x <= x1 - 2; x++) img.px(x, y0 - 1, (x - x0) % 3 === 0 ? G[2] : G[1]);
  // the cap, east: a dome bulging east, stove in on its upper side; vents; the finial's pin standing bare
  for (let x = x1 + 1; x <= x1 + 6; x++) { const k = (x - x1 - 0.5) / 6.2, hh = 4.6 * Math.sqrt(Math.max(0, 1 - k * k)), dent = x >= x1 + 2 && x <= x1 + 4 ? 1.6 : 0;
    for (let y = Math.round(9.5 - hh + dent); y <= Math.round(9.5 + hh); y++) { const v = (y - 9.5) / Math.max(1, hh); let c = I[v < -0.45 ? 3 : v > 0.5 ? 1 : 2]; if (x === x1 + 1) c = G[v < -0.3 ? 2 : 1]; if (dent && y === Math.round(9.5 - hh + dent)) c = I[1]; if (x === x1 + 5 && v < 0) c = I[3]; img.px(x, y, c); } }
  for (const y of [8, 11]) img.px(x1 + 3, y, HL[0]);
  img.px(x1 + 7, 9, I[3]); img.px(x1 + 7, 10, I[2]);
  // the foot, west: a cone to a gilt acorn
  for (let x = x0 - 5; x < x0; x++) { const hh = lerp(1.2, 3.6, (x - x0 + 5) / 5); for (let y = Math.round(9.5 - hh); y <= Math.round(9.5 + hh); y++) { const v = (y - 9.5) / hh; img.px(x, y, x === x0 - 1 ? G[v < 0 ? 2 : 1] : I[v < -0.4 ? 3 : v > 0.5 ? 1 : 2]); } }
  ball(img, x0 - 7, 9.8, 1.9, G, 1);
  // the bracket's stub torn off the box's back, standing up, its gilt collar and a bright break
  for (let y = 2; y <= 4; y++) { img.px(16, y, I[2]); img.px(17, y, I[3]); } img.px(16, 3, G[1]); img.px(17, 3, G[2]); for (let x = 18; x <= 20; x++) { img.px(x, 1, I[3]); img.px(x, 2, I[1]); } img.px(17, 1, I[3]); img.px(21, 1, I[4]); img.px(21, 2, I[3]);
  // the finial ball rolled clear, and the glass in shards
  ball(img, 33.5, 13.5, 1.8, G, 1);
  for (const [x, y] of [[26, 15], [29, 14], [36, 15], [3, 15], [7, 15]]) { img.px(x, y, CL[3]); img.px(x + 1, y, CL[4]); if (H(x, y, 3) > 0.4) img.px(x + 1, y - 1, MO[0]); }
  return []; });

// ------------------------------------------------------------ sx_pot_stack
// the gardener's terracotta pots, nested in a stack that leans, each rim stepping up out of the one below with a shadow under its roll; old
// lime bloom on the lower ones and moss at the foot; one pot rolled off and lying on its side, mouth to us, and a shard of another
const potStack = () => mk(34, 26, (img) => { const yb = 25, cx0 = 20;
  const T = (t) => FS[cl(t, 1, 5)];
  // a pot: its rim top at y, centre cx; its body tapering to the foot at yf (clipped above the rim below, yClip)
  const pot = (cx, y, yf, yClip) => { for (let yy = y; yy <= Math.min(yf, yClip - 1); yy++) { const rim = yy - y < 3, hw = rim ? 7.5 : lerp(6.6, 5, (yy - y - 3) / Math.max(1, yf - y - 3));
      for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let t = 3 + (u > 0.25 ? 1 : u < -0.55 ? -1 : 0) + (u > 0.55 && u < 0.8 ? 1 : 0);
        if (rim) { if (yy === y) t += 1; else if (yy === y + 2) t -= 1; } else if (yy === y + 3) t -= 2;
        img.px(x, yy, T(t)); } } };
  // the stack, bottom up: each pot rides 4 px higher than the one below and a little east
  const rims = [[cx0, 14], [cx0 + 0.7, 9], [cx0 + 1.6, 4]];
  pot(rims[0][0], rims[0][1], yb, 99); for (let k = 1; k < rims.length; k++) pot(rims[k][0], rims[k][1], yb, rims[k - 1][1]);
  // the top pot's mouth: a dark slot along its rim
  { const [tx, ty] = rims[2]; for (let x = Math.round(tx - 6.5); x < Math.round(tx + 6.5); x++) { img.px(x, ty - 1, x > tx + 3 ? FS[5] : FS[4]); img.px(x, ty, x < tx - 5 || x > tx + 5 ? FS[4] : FS[1]); } }
  // lime bloom on the lower pots, moss at the foot
  for (const [x, y] of [[14, 20], [23, 22], [16, 16], [22, 11]]) { over(img, x, y, LM[0]); over(img, x + 1, y, LM[1]); over(img, x + 2, y, LM[1]); over(img, x + 1, y + 1, LM[0]); over(img, x + 2, y + 1, LM[0]); }
  for (const [x, y, c] of [[15, 24, GR[2]], [16, 24, GR[3]], [17, 23, GR[2]], [24, 24, GR[2]], [25, 24, GR[3]]]) over(img, x, y, c);
  // the rolled pot, on its side in front, mouth to the west: a rolled rim lit round its top, the dark of its mouth just showing inside the rim,
  // the body tapering east to its foot
  const pc = 20.5;
  for (let x = 4; x <= 13; x++) { const rim = x <= 6, hh = rim ? 4.6 : lerp(3.8, 2.9, (x - 7) / 6); for (let y = Math.round(pc - hh); y <= Math.round(pc + hh); y++) { if (y > yb) continue; const v = (y - pc) / hh;
      let t = 3 + (v < -0.45 ? 1 : v > 0.5 ? -1 : 0) + (v < -0.8 ? 1 : 0); if (rim) t += x === 6 ? -1 : 0; if (x === 7) t -= 1; if (x === 13) t -= 1; img.px(x, y, T(t)); } }
  for (let y = 17; y <= 24; y++) img.px(3, y, y === 17 ? FS[4] : y === 24 ? FS[1] : FS[0]); for (let y = 18; y <= 23; y++) img.px(2, y, y < 20 ? FS[3] : FS[2]);
  for (const [x, y] of [[9, 18], [10, 18]]) over(img, x, y, LM[0]);
  // the shard: a curved piece of rim lying east of the stack
  for (const [x, y, t] of [[29, 24, 4], [30, 24, 4], [31, 24, 3], [28, 25, 2], [29, 25, 3], [30, 25, 3], [31, 25, 2], [32, 25, 1]]) img.px(x, y, T(t));
  return []; });

// ------------------------------------------------------------ sx_spent_link
// a link-boy's torch dropped burnt out in the gutter: a length of twisted tow (three strands, bound with cord), soaked black with pitch toward its
// head; the head a charred, cracked lump furred with cold grey ash; its pitch run out into a small level pool with a cold gleam on it
const spentLink = () => mk(42, 10, (img) => { const yb = 9;
  // the pitch pool under the head
  for (let x = 27; x <= 40; x++) { const top = x < 29 || x > 38 ? yb : yb - 1; for (let y = top; y <= yb; y++) img.px(x, y, y === top && x > 31 && x < 37 ? CL[2] : DP[y === top ? 1 : 0]); }
  // the tow: three strands twisted, lit on top; the pitch darkening it from s = 0.45 of its length on
  const P = tube(img, [[2, 6.8], [10, 6.6], [18, 7], [26, 6.6]], { R: RB, b: 2, w: 3 }), L = P[P.length - 1][2];
  for (const [x, y, s, tx, ty] of P) for (let k = -1; k <= 1; k++) { const X = Math.round(x), Y = Math.round(y + k), g = (((X - (k + 1)) % 3) + 3) % 3 === 0, t = s / L;
    let c = k === -1 ? RB[3] : k === 1 ? RB[1] : RB[2]; if (g) c = k === -1 ? RB[2] : RB[0]; const f = g ? 0 : 1;
    if (t > 0.45 + H(Math.floor(s / 2), 1, 4) * 0.15) c = k === -1 ? (f < 0.3 ? BK[3] : BK[4]) : k === 1 ? BK[1] : f < 0.3 ? BK[1] : BK[2];
    img.px(X, Y, c); }
  // two cord bindings
  for (const bx of [7, 15]) for (let k = -1; k <= 1; k++) { img.px(bx, Math.round(6.8 + k), k === -1 ? RG[4] : RG[2]); img.px(bx + 1, Math.round(6.8 + k), k === -1 ? RG[3] : RG[1]); }
  // the frayed tail at the hand end
  for (const [dy, len] of [[-1, 2], [0, 3], [1, 2]]) for (let i = 1; i <= len; i++) img.px(2 - i, Math.round(6.8 + dy + (i > 1 ? dy * 0.6 : 0)), dy < 0 ? RB[3] : RB[2]);
  // the head: a charred lump, cracked, lit on its upper right; cold ash furred on its top
  for (let y = 2; y <= yb - 1; y++) for (let x = 25; x <= 35; x++) { const u = (x + 0.5 - 30.5) / 5, v = (y + 0.5 - 5.6) / 3.6, d = u * u + v * v + 0.15 * Math.sin(x * 1.7 + y); if (d > 1) continue;
    const l = u * LX + v * LY; let c = l > 0.45 ? BK[3] : l < -0.3 ? HL[1] : BK[2]; if (H(x >> 1, y, 11) > 0.78 && l < 0.45) c = HL[0]; img.px(x, y, c); }
  for (const [x, y, c] of [[28, 2, BN[0]], [29, 2, LM[0]], [30, 2, BN[1]], [31, 2, LM[0]], [29, 3, BN[0]], [32, 3, LM[0]], [33, 3, BN[0]], [27, 3, BN[0]]]) over(img, x, y, c);
  for (const [x, y] of [[33, 5], [28, 6]]) { over(img, x, y, CL[3]); over(img, x + 1, y, CL[2]); }
  return []; });

// ------------------------------------------------------------ sx_gate_crest
// the overthrow crest of a garden gate snapped off and fallen, leaning in the gravel with its east end propped on a broken coping stone: two black
// iron C-scrolls back to back, gilt-tipped, a gilt acanthus at the join, a strawberry-leaf coronet on its upright; the rail it stood on torn short
// at both ends, the east scroll snapped mid-curl with a bright break
const gateCrest = () => mk(42, 28, (img) => { const yb = 27, th = -0.21, cs = Math.cos(th), sn = Math.sin(th), ox = 19, oy = 21.5;
  const R = ([x, y]) => [ox + x * cs - y * sn, oy + x * sn + y * cs], Rs = (pts) => pts.map(R);
  // the coping stone under the east end, broken, and gravel about the foot
  for (let y = 18; y <= yb; y++) for (let x = 31; x <= 40; x++) { if ((x === 31 && y < 20) || (x === 40 && y < 19) || (x === 39 && y === 18)) continue; const top = y === 18 || (x === 31 && y === 20) || (x === 40 && y === 19); img.px(x, y, LS[top ? 5 : x >= 39 ? 4 : x === 31 ? 2 : y === yb ? 2 : 3]); }
  for (const [x, y] of [[34, 22], [35, 22], [37, 24]]) img.px(x, y, LS[2]);
  // the rail: a flat bar under the scrolls, torn off at both ends
  tube(img, Rs([[-15, 0], [0, 0], [14, 0]]), { R: I, b: 2, w: 2 });
  for (const p of [[-15.5, 0], [14.5, 0]]) { const [x, y] = R(p); img.px(Math.round(x), Math.round(y), RU[3]); img.px(Math.round(x), Math.round(y) + 1, RU[2]); }
  // the C-scrolls: the west whole, the east snapped mid-curl
  gScroll(img, Rs([[-1.5, -1], [-5, -5.5], [-10, -7.5], [-14, -5.5], [-14.5, -2]]), { R: I, b: 2, w: 2, v1: [1.9, -1] });
  gScroll(img, Rs([[1.5, -1], [5, -5.5], [10, -7.5], [12.5, -6.5]]), { R: I, b: 2, w: 2 });
  { const [x, y] = R([13, -6.3]); img.px(Math.round(x), Math.round(y), RU[4]); img.px(Math.round(x), Math.round(y) + 1, RU[2]); }
  // gilt tips on the west volute and at the scrolls' feet; collars where they meet the rail
  for (const p of [[-12.6, -1.4], [-12, -2.4]]) { const [x, y] = R(p); img.px(Math.round(x), Math.round(y), G[2]); }
  for (const p of [[-2.5, -0.5], [2.5, -0.5]]) { const [x, y] = R(p); img.px(Math.round(x), Math.round(y), G[2]); img.px(Math.round(x), Math.round(y) + 1, G[1]); }
  // the upright and its acanthus, the coronet on top
  tube(img, Rs([[0, 0], [0, -11]]), { R: I, b: 2, w: 2 });
  acanthusL(img, Rs([[-0.5, -1], [-2.2, -3], [-1.8, -5.5]]), 1.2, { lobes: 1.8 }); acanthusL(img, Rs([[0.5, -1], [2.2, -3], [2, -5.5]]), 1.2, { lobes: 1.8 });
  tube(img, Rs([[-3.5, -12], [3.5, -12]]), { R: G, b: 2, w: 2 });
  for (const lx of [-3, 0, 3]) blade(img, Rs([[lx, -12.6], [lx + 0.2, -14], [lx, -15.4]]), 1.1, G, 2, { rib: false });
  for (const lx of [-1.5, 1.5]) { const [x, y] = R([lx, -13.6]); img.px(Math.round(x), Math.round(y), CR[1]); }
  { const [x, y] = R([0.5, -12]); img.px(Math.round(x), Math.round(y), GV[2]); }
  // the gravel it lies in, a grass tuft at its foot
  gravel(img, 0, 41, yb, (x) => 25.4 - 1.4 * Math.exp(-(((x - 8) / 5) ** 2)) + (x > 30 ? 9 : 0), 9);
  for (const [x, y, c] of [[3, 25, GR[3]], [4, 24, GR[4]], [5, 25, GR[3]], [4, 25, GR[2]], [2, 24, GR[2]], [6, 24, LF[3]]]) img.px(x, y, c);
  return []; });

export const ITEMS = [
  front('sx_camellia_fall', 'Fallen camellias: three formal-double heads dropped whole on the gravel, rose, plum and one browned at its edges, loose petals, and a snapped sprig of glossy dark leaves with the moon on them', camelliaFall),
  front('sx_gravel_kerb', 'A length of the walk\'s kerb: two honey-stone kerbs with rounded noses, the west one broken short, a fresh chip at the joint, tyre scores, lichen and moss, the gravel spilled over their foot', gravelKerb),
  front('sx_pineapple_down', 'A carved pineapple fallen off a gate pier: honey stone cut in diamond scales, its crown of stiff leaves tipped with worn gilt (one snapped), the stub of its socle and a rusted iron dowel, moss under it', pineappleDown),
  front('sx_smashed_lamp', 'A coach lamp torn off its bracket and smashed on its side, cold: black japanned box with gilt beading, its glass broken in, the cap stove in and its finial ball rolled clear, glass shards round it', smashedLamp),
  front('sx_pot_stack', 'The gardener\'s terracotta pots nested in a leaning stack, rims stepping up, lime bloom and moss on the lower ones; one pot rolled off on its side and a shard of another', potStack),
  front('sx_spent_link', 'A link-boy\'s torch dropped burnt out: twisted tow bound with cord, soaked black with pitch toward its charred head, cold ash on the head and its pitch run out into a small level pool', spentLink),
  front('sx_gate_crest', 'The gilt crest of a garden gate snapped off and fallen aslant on a broken coping stone: black iron C-scrolls back to back with gilt tips, an acanthus at the join and a strawberry-leaf coronet, one scroll snapped', gateCrest),
];
