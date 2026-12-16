// Dukes' Row scenery: CEILING pieces (hung from the top row; the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Every piece hangs from a gilt ceiling rose, a bolted plate or a hook on its top row; the engine keeps 96 px clear under them.
import { mk, item, over, block, bar, bolt, bead, shade, shift, path, spiral, line1, tube, blade, turned, ball, ring, link, chain, ceilRose, leaf2, flameS, candleCup,
  gScroll, beadRow, acanthusL, rubbed, mossy, soot, mesh, H, idx, cl, lerp, OL, G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, FP, GG, FL, CL, MO, PL, VG, HL, WX,
  BN, RG, RB, RU } from './_scenery_kit2.mjs';
const ceil = (k, title, paint) => item(k, title, 'ceil', paint);
// a gilt chain of small links (face and edge by turns) from (x, y0) down to y1
const gChain = (img, x, y0, y1, s = 5) => chain(img, x, y0, y1, { s, sp: s - 2, R: G, b: 1 });
// a plum silk cord, 1 px, twisted (two tones by turns)
const silk = (img, pts) => line1(img, pts, (i) => CP[i % 2 ? 2 : 3]);

// ------------------------------------------------------------ sc_hall_lantern
// a hexagonal hall lantern on a ceiling pulley: a gilt rose and strap carry a brass sheave; the plum silk line runs over it, down one side to the
// lantern's ring and down the other to a gilt acorn counterweight that holds it where it is set. The lantern: a crown of C-scrolls round a ball,
// three glazed faces (the side ones seen aslant, darker), a smoked glass smoke-bell hung in its top over the burner, a gilt pineapple pendant
const hallLantern = () => mk(40, 88, (img) => { const px0 = 19, lx = 13, rx = 25;
  // the rose, the strap and the sheave (a brass disc with its groove and hub), the line over it
  for (let j = 0; j < 3; j++) for (let x = px0 - 6 + j; x <= px0 + 6 - j; x++) img.px(x, j, G[cl((j === 0 ? 2 : 1) + (x > px0 + 2 ? 1 : x < px0 - 3 ? -1 : 0), 0, 3)]);
  for (let y = 0; y < 13; y++) for (let x = px0 - 6; x <= px0 + 6; x++) { const d = Math.hypot(x + 0.5 - px0 - 0.5, y + 0.5 - 11); if (d > 6.2 || y < 5) continue; const l = (x - px0) * 0.6 - (y - 11) * 0.8;
    img.px(x, y, d > 5.2 ? BZ[l > 1 ? 4 : 2] : d > 4.3 ? BZ[1] : d < 1.4 ? I[3] : BZ[l > 1.5 ? 5 : l < -2 ? 3 : 4]); }
  for (let y = 3; y < 12; y++) { img.px(px0, y, I[2]); img.px(px0 + 1, y, I[3]); } bolt(img, px0, 10, I, 3);
  silk(img, [[lx, 11], [lx, 44]]); silk(img, [[rx, 11], [rx, 27]]);
  // the counterweight: a gilt acorn, cup above, the smooth nut below
  for (let x = rx - 1; x <= rx + 1; x++) img.px(x, 27, RB[3]);
  turned(img, rx, [[28, 2], [29, 3.4], [31, 3.6], [32, 3]], BZ, 3, { tone: (x, y) => ((x + y) % 2 ? -1 : 0) }); turned(img, rx, [[32, 2.8], [34, 3.2], [37, 3], [39, 2], [40, 0.8]], G, 1);
  // the lantern: ring, crown, canopy rim
  ring(img, lx, 45.5, 0.9, 2.3, G, 1); ball(img, lx, 49, 1.7, G, 1);
  for (const d of [-1, 1]) { tube(img, [[lx + d * 1.5, 51], [lx + d * 4, 50], [lx + d * 6, 51.5]], { R: G, b: 1, w: 1 }); tube(img, spiral(lx + d * 6.5, 50.2, 1.4, d < 0 ? Math.PI / 2 : Math.PI / 2, 0.8, d < 0 ? 1 : -1, 0.4), { R: G, b: 2, w: 1 }); }
  for (let x = lx - 9; x <= lx + 9; x++) { img.px(x, 53, G[x > lx + 4 ? 3 : 2]); img.px(x, 54, G[x > lx + 5 ? 2 : 0]); }
  // the glass: the front face warm round the flame, the side faces aslant and dimmer, gilt posts between
  for (let y = 55; y < 73; y++) for (let x = lx - 8; x <= lx + 8; x++) { const a = Math.abs(x - lx); let c;
    if (a <= 4) { const d = Math.hypot((x - lx) * 0.9, y - 66); c = d < 2.4 ? GG[2] : d < 5.2 ? GG[1] : BZ[3]; } else c = x < lx ? BZ[2] : BZ[3];
    if (a === 5) c = G[x > lx ? 3 : 1]; if (a === 8) c = G[x > lx ? 2 : 0]; img.px(x, y, c); }
  for (let y = 57; y < 62; y++) img.px(lx + 7, y, CL[3]);
  // the smoke-bell: a glass bell on a short rod under the canopy, smoked at its crown
  img.px(lx, 55, I[2]); for (let j = 0; j < 4; j++) { const hw = 1 + j; for (let x = lx - hw; x <= lx + hw; x++) img.px(x, 56 + j, j === 0 ? BK[2] : x === lx + hw ? GG[2] : x === lx - hw ? BZ[1] : j === 3 ? GG[1] : BZ[2]); }
  // the burner and flame
  for (let x = lx - 2; x <= lx + 2; x++) img.px(x, 69, G[x > lx ? 3 : 2]); for (let x = lx - 1; x <= lx + 1; x++) img.px(x, 70, G[1]); img.px(lx, 68, BZ[3]);
  const f = flameS(img, lx, 68, 5);
  // the base rim and the pineapple pendant (scale-cut, a crown of leaves at its tip)
  for (let x = lx - 9; x <= lx + 9; x++) { img.px(x, 73, G[x > lx + 4 ? 3 : 2]); img.px(x, 74, G[0]); } for (let x = lx - 6; x <= lx + 6; x++) img.px(x, 75, G[x > lx + 2 ? 2 : 1]);
  turned(img, lx, [[76, 2.4], [77, 3.4], [80, 3.6], [82, 2.8], [83, 1.8]], G, 1, { tone: (x, y) => (((x + y) % 3 === 0) || ((x - y) % 3 === 0) ? -1 : 0) });
  for (const [x, y] of [[lx - 1, 84], [lx, 84], [lx, 85], [lx + 1, 85], [lx, 86]]) img.px(x, y, GR[x > lx ? 3 : 2]);
  return [f]; });

// ------------------------------------------------------------ sc_chandelier
// a gilt chandelier: a chain from a ceiling rose to a canopy, a turned baluster stem (neck, urn, knop, ball, acorn drop), four scrolled arms in the
// lower tier (the two on the sides at full spread, the two toward us shorter) and two in the upper; a candle in a drip-pan on each, acorn drops
// hanging under the lower arms
const chandelier = () => mk(64, 70, (img) => { const cx = 32;
  const ey = ceilRose(img, cx, 13); gChain(img, cx, ey - 1, 19);
  turned(img, cx, [[19, 1.6], [20, 3.4], [21, 4.8], [22, 5.2]], G, 1);
  turned(img, cx, [[23, 1.6], [25, 1.6], [26, 3], [27, 2], [30, 2], [32, 4], [35, 5.4], [38, 5.8], [41, 5], [43, 3], [45, 2], [47, 3.6], [49, 3], [51, 1.6]], G, 1, { tone: (x, y) => (y === 38 || y === 32 ? -1 : 0) });
  ball(img, cx - 0.5, 53, 2.4, G, 1); turned(img, cx, [[56, 1.4], [57, 2], [59, 1.8], [61, 0.8]], BZ, 3);
  // the lower tier: arms out of the urn
  const pan = 44, arms = [[[28, 38], [21, 41], [13, 47], [7, 46], [5, pan + 1]], [[36, 38], [43, 41], [51, 47], [57, 46], [59, pan + 1]], [[29, 41], [25, 46], [21, 47], [19, pan + 1]], [[35, 41], [39, 46], [43, 47], [45, pan + 1]]];
  arms.forEach((p, i) => gScroll(img, p, { b: i < 2 ? 2 : 1, w: 2 }));
  // the upper tier
  gScroll(img, [[29, 27], [24, 28], [18, 31], [14, 30], [13, 29]], { b: 2, w: 2 }); gScroll(img, [[35, 27], [40, 28], [46, 31], [50, 30], [51, 29]], { b: 2, w: 2 });
  // acorn drops under the outer arms' elbows
  for (const x of [13, 51]) { img.px(x, 49, G[2]); turned(img, x + 0.5, [[50, 1.2], [51, 1.6], [53, 1.4], [54, 0.6]], G, 1); }
  // candles in cups with drip-pans
  const fl = [[5, pan], [59, pan], [19, pan], [45, pan], [13, 28], [51, 28]].map(([x, y]) => candleCup(img, x, y, 5));
  rubbed(img, cx - 5, 30, 10, 12, 3, 2);
  return fl; });

// ------------------------------------------------------------ sc_pagoda_cage
// an empty bird cage in the chinoiserie taste, hung on a ceiling hook: a two-tier pagoda roof in plum lacquer edged with gilt, its eaves turned up
// with a little bell at each tip, a gilt spire; the cage of gilt wires between three bands, its door hanging open, a perch, a seed cup and one
// feather left on the tray; a lacquered plinth with a gilt bead
const pagodaCage = () => { const W = 34, cx = 17, top = 34, bot = 57, door = [22, 27, 46];
  return mk(W, 68, (img) => {
    // the hook and the ring
    block(img, cx - 3, 0, 7, 2, I, 2, { hi: 1 }); for (let y = 2; y < 6; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[3]); }
    img.px(cx, 6, I[2]); img.px(cx + 1, 7, I[3]); img.px(cx + 2, 7, I[3]); img.px(cx + 3, 6, I[4]); img.px(cx + 3, 5, I[3]);
    ring(img, cx + 1, 9, 0.9, 2.4, G, 1);
    turned(img, cx + 0.5, [[11, 0.6], [13, 1.2], [14, 1.8], [15, 1.2], [16, 1.6], [17, 1.6]], G, 1);
    // the roofs: concave pagoda slopes in plum lacquer, gilt along their edges, the eave tips turned up with bells
    const roof = (y0, rows, hw0, hw1, bells) => { for (let j = 0; j < rows; j++) { const v = j / (rows - 1), hw = hw0 + (hw1 - hw0) * Math.pow(v, 1.8); for (let x = Math.round(cx + 0.5 - hw); x <= Math.round(cx + 0.5 + hw) - 1; x++) {
          const edge = x === Math.round(cx + 0.5 - hw) || x === Math.round(cx + 0.5 + hw) - 1; img.px(x, y0 + j, edge || j === rows - 1 ? G[x > cx ? 3 : 1] : CP[x > cx + 2 ? 3 : x < cx - 2 ? 1 : 2]); } }
      const L = Math.round(cx + 0.5 - hw1), R = Math.round(cx + 0.5 + hw1) - 1; img.px(L - 1, y0 + rows - 2, G[2]); img.px(R + 1, y0 + rows - 2, G[3]); img.px(L - 1, y0 + rows - 3, G[2]); img.px(R + 1, y0 + rows - 3, G[3]);
      if (bells) for (const x of [L - 1, R]) { img.px(x, y0 + rows, G[2]); for (let i = 0; i < 3; i++) img.px(x - 1 + i, y0 + rows + 1, G[i === 2 ? 3 : 2]); img.px(x, y0 + rows + 2, G[1]); }
      return y0 + rows; };
    const y1 = roof(17, 6, 1.5, 9, false);
    for (let x = cx - 5; x <= cx + 5; x++) { img.px(x, y1, G[x > cx ? 3 : 2]); img.px(x, y1 + 1, CP[1]); }
    roof(y1 + 2, 7, 5, 15, true);
    // the bands of the cage
    for (const [y, h] of [[top - 1, 2], [45, 1], [bot, 2]]) for (let j = 0; j < h; j++) for (let x = 5; x <= 29; x++) img.px(x, y + j, G[j === 0 ? (x > 24 ? 3 : 2) : 1]);
    // inside: a perch, a seed cup on the west wall, a feather on the tray
    for (let x = 8; x <= 26; x++) img.px(x, 51, WD[x > 22 ? 3 : 2]); img.px(7, 51, WD[1]);
    for (let x = 7; x <= 10; x++) { img.px(x, 53, G[x > 8 ? 2 : 1]); img.px(x, 54, G[0]); } img.px(8, 52, RB[3]); img.px(9, 52, RB[2]);
    for (const [x, y, c] of [[14, 56, ST[4]], [15, 56, ST[5]], [16, 55, ST[5]], [17, 55, ST[6]], [18, 55, ST[5]], [19, 54, ST[4]], [15, 55, ST[4]]]) img.px(x, y, c);
    // the plinth: lacquer with a gilt bead, a moulded foot
    for (let x = 3; x <= 31; x++) { img.px(x, bot + 2, G[x > 26 ? 3 : 2]); for (let y = bot + 3; y < bot + 7; y++) img.px(x, y, x === 3 ? CP[0] : x >= 30 ? CP[3] : CP[y === bot + 3 ? 2 : 1]); img.px(x, bot + 7, G[1]); }
    beadRow(img, 5, 29, bot + 8, 3);
    return [];
  }, (img) => {
    // the wires, after the outline so the cage stays open: gilt, lit to the east; the door opening on the east and the door hanging open
    for (let x = 6; x <= 28; x += 3) { const inDoor = x > door[0] && x < door[1]; for (let y = top + 1; y < bot; y++) { if (y === 45) continue; if (inDoor && y >= door[2]) continue; img.px(x, y, G[x > 22 ? 3 : 2]); } }
    for (let x = door[0]; x <= door[1]; x++) img.px(x, door[2], G[2]);
    for (let y = door[2]; y < bot; y++) { img.px(30, y + 1, G[1]); img.px(32, y + 1, G[2]); } for (let x = 30; x <= 32; x++) { img.px(x, door[2] + 1, G[2]); img.px(x, bot, G[1]); }
  }); };

// ------------------------------------------------------------ sc_velvet_swag
// a swag of plum velvet hung between two gilt rosette hooks, gathered into folds that sag deeper toward the middle (three tones each: a lit crest,
// the body, the shadow under the next fold), a gold bullion fringe along its foot; at each end a tail falls in pleats, lined, its foot cut on the
// slant and fringed, a gilt tassel at its point; the velvet faded along the top and eaten by moth in one place
const velvetSwag = () => mk(72, 44, (img) => { const xa = 6, xb = 65, cx = (xa + xb) / 2;
  const yT = (x) => 4 + 7 * Math.sin(Math.PI * cl((x - xa) / (xb - xa), 0, 1)), yB = (x) => 6 + 20 * Math.pow(Math.sin(Math.PI * cl((x - xa) / (xb - xa), 0, 1)), 0.85);
  // the tails behind the swag's ends: pleated cascades lined in deep plum, cut on the slant
  for (const d of [-1, 1]) { const x0 = d < 0 ? 2 : 69; for (let j = 0; j < 9; j++) { const xx = x0 - d * j, yb = 18 + Math.round(j * 1.9) + (j % 3 === 0 ? 1 : 0); for (let y = 4; y <= yb; y++) { const pleat = Math.floor((y + j * 2) / 5) % 2;
        let c = CP[j % 3 === 0 ? 1 : j % 3 === 1 ? 2 : 3]; if (j === 8) c = GV[1]; if (pleat && j % 3 === 1) c = CP[1]; img.px(xx, y, c); }
      for (let k = 1; k <= 3; k++) img.px(xx, yb + k, (xx + k) % 2 ? G[1] : G[2]); }
    const tx = d < 0 ? 2 : 69, ty = 21; ball(img, tx + 0.5, ty + 2, 1.6, G, 1); for (let y = ty + 4; y < ty + 9; y++) { img.px(tx, y, G[1]); img.px(tx + 1, y, G[2]); } img.px(tx, ty + 9, G[0]); }
  // the swag
  for (let x = xa; x <= xb; x++) { const t = yT(x), b = yB(x); for (let y = Math.round(t); y <= Math.round(b); y++) { const v = (y - t) / Math.max(1, b - t), f = v * 4, k = f - Math.floor(f), side = x > cx + 8 ? 1 : x < cx - 14 ? -1 : 0;
      let tn = k < 0.2 ? 4 : k < 0.6 ? 3 : k < 0.84 ? 2 : 1; tn += side > 0 && tn < 4 ? 0 : side < 0 && tn > 1 ? -1 : 0; if (Math.floor(f) === 0 && k < 0.2) tn = 3; img.px(x, y, CP[cl(tn, 0, 4)]); } }
  // the fringe: a gilt heading and the bullion threads
  for (let x = xa + 1; x < xb; x++) { const b = Math.round(yB(x)); img.px(x, b + 1, G[x > cx ? 3 : 2]); for (let k = 2; k <= 5; k++) img.px(x, b + k, (x + (k > 3 ? 1 : 0)) % 2 ? G[1] : G[2]); }
  // the rosettes
  for (const x of [xa - 1, xb - 2]) { bead(img, x, 0, true); img.px(x - 1, 1, G[1]); img.px(x + 3, 1, G[2]); img.px(x + 1, 3, G[1]); }
  // moth damage
  for (const [x, y] of [[22, 15], [23, 15], [22, 16]]) img.px(x, y, CP[0]); img.px(23, 16, GV[0]);
  return []; });

// ------------------------------------------------------------ sc_hang_basket
// a hanging basket: three gilt chains from a ring on a ceiling eye to the rim of a bowl of gilt wirework (ribs curving to its foot, rings round
// it) with the dark moss that lines it showing between; ivy-leaf pelargoniums mounded over the rim and trailing in tresses of five-lobed leaves and
// plum-pink flower heads, one tress dead and brown
const ivy = (img, x, y, t, R = GR) => { const c = (v) => idx(R, cl(v, 1, R.length - 1)); img.px(x + 1, y, c(t + 1)); img.px(x, y + 1, c(t)); img.px(x + 1, y + 1, c(t)); img.px(x + 2, y + 1, c(t + 1)); img.px(x + 1, y + 2, c(t - 1)); img.px(x, y + 2, LF[2]); };
const umbel = (img, x, y) => { img.px(x, y, CP[4]); img.px(x + 1, y, CP[5]); img.px(x - 1, y + 1, CP[3]); img.px(x, y + 1, CP[4]); img.px(x + 1, y + 1, CP[4]); img.px(x + 2, y + 1, CP[3]); img.px(x, y + 2, CP[3]); img.px(x + 1, y + 2, CP[2]); };
const hangBasket = () => mk(46, 68, (img) => { const cx = 23, rimY = 29, rx = 16, ry = 10;
  const ey = ceilRose(img, cx, 11); ring(img, cx, ey + 2, 0.9, 2.3, G, 1);
  for (const x1 of [cx - 15, cx, cx + 15]) line1(img, [[cx, ey + 4], [x1, rimY - 1]], (i) => G[i % 3 === 0 ? 3 : i % 3 === 1 ? 1 : 2]);
  // the bowl: moss behind, gilt ribs and rings over it, a gilt rim band, a small drop under it
  for (let y = rimY + 1; y <= rimY + ry; y++) { const v = (y - rimY) / ry, hw = rx * Math.sqrt(Math.max(0, 1 - v * v)); for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) {
      const u = (x + 0.5 - cx) / Math.max(1, hw), rib = Math.abs(((u * 3.5 + 7) % 1) - 0.5) < 0.12, rng = (y - rimY) % 4 === 0; const lit = u > 0.35 ? 1 : u < -0.45 ? -1 : 0;
      img.px(x, y, rib || rng ? G[2 + lit] : (H(x >> 1, y >> 1, 5) > 0.45 ? GR[1] : LF[2])); } }
  for (let x = cx - rx; x <= cx + rx; x++) { img.px(x, rimY, G[x > cx + 6 ? 3 : 2]); img.px(x, rimY + 1, G[0]); }
  turned(img, cx, [[rimY + ry + 1, 1.6], [rimY + ry + 3, 1.4], [rimY + ry + 4, 0.6]], G, 1);
  // the mound of leaves over the rim, flowers in it
  for (let k = 0; k < 26; k++) { const u = H(k, 1, 3) * 2 - 1, x = Math.round(cx + u * 14) - 1, y = rimY - 3 - Math.round((1 - u * u) * 5 * H(k, 2, 3)) - (k % 3); const l = u * 0.6 + 0.3; ivy(img, x, y, l > 0.45 ? 3 : l < 0 ? 2 : 3); }
  for (const [x, y] of [[cx - 9, rimY - 6], [cx + 2, rimY - 9], [cx + 10, rimY - 5]]) umbel(img, x, y);
  // the trailing tresses: a wandering stem, a leaf every few px on alternate sides, flower heads along it; one dead
  const tress = (x0, len, seed, dead) => { for (let j = 0; j < len; j++) { const y = rimY + 1 + j, x = x0 + Math.round(Math.sin(j / 6 + seed) * 1.5);
      img.px(x, y, dead ? BK[3] : LF[3]); if (j % 4 === 2 && j < len - 2) { const s = (j / 4) % 2 ? 1 : -3; if (dead) { img.px(x + (s > 0 ? 1 : -2), y, WD[2]); img.px(x + (s > 0 ? 2 : -1), y, WD[1]); img.px(x + (s > 0 ? 1 : -1), y + 1, BK[3]); } else ivy(img, x + s, y - 1, s > 0 ? 3 : 2); }
      if (!dead && (j === len - 1 || j % 11 === 7)) umbel(img, x - 1, y); } };
  tress(cx - 14, 18, 1, false); tress(cx - 7, 30, 3, false); tress(cx + 2, 24, 5, false); tress(cx + 8, 16, 2, true); tress(cx + 14, 22, 4, false);
  return []; });

// ------------------------------------------------------------ sc_crystal_lustre
// a lustre of cut glass with no candle in it, the Row's pride: a gilt canopy on a chain from a ceiling rose, a gilt hoop seen nearly edge-on,
// festoons of glass beads swagged round it, a prism drop at each point they hang from and a long faceted pear drop at its heart; the moon is
// cold in the glass and one facet holds a warm glint from a window
const lustre = () => mk(40, 66, (img) => { const cx = 20, hy = 32;
  const ey = ceilRose(img, cx, 9); gChain(img, cx, ey - 1, 19);
  turned(img, cx, [[19, 1.5], [20, 3.5], [21, 4.5], [22, 3]], G, 1);
  const glass = (i) => (i % 3 === 0 ? MO[0] : i % 3 === 1 ? CL[4] : CL[2]);
  // the strands from the canopy to the hoop
  for (const dx of [-13, 13]) line1(img, [[cx + Math.sign(dx) * 3, 22], [cx + dx, hy - 1]], glass);
  line1(img, [[cx, 23], [cx, hy - 2]], glass);
  // the hoop: its back arc thin and dim, its front arc a gilt band
  tube(img, [[cx - 14, hy], [cx - 7, hy - 1.6], [cx, hy - 2], [cx + 7, hy - 1.6], [cx + 14, hy]], { R: G, b: 1, w: 1 });
  // festoons hung from the front arc, two tiers
  for (const [x0, x1, y0, sag] of [[-14, -5, 0, 6], [-5, 5, 2, 6], [5, 14, 0, 6], [-12, 0, 4, 9], [0, 12, 4, 9]]) { const pts = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push([cx + lerp(x0, x1, t), hy + y0 + lerp(0, (x0 === -5 ? 0 : 0), t) + Math.sin(t * Math.PI) * sag]); } line1(img, pts, glass); }
  tube(img, [[cx - 14, hy], [cx - 7, hy + 1.6], [cx, hy + 2], [cx + 7, hy + 1.6], [cx + 14, hy]], { R: G, b: 2, w: 2 });
  // prism drops at the hanging points: a gilt cap, a pointed glass pendant lit on its east facet
  const prism = (x, y, h = 5) => { img.px(x, y, G[1]); img.px(x + 1, y, G[2]); for (let j = 1; j < h; j++) { img.px(x, y + j, j === 2 ? MO[0] : CL[j < h - 1 ? 3 : 2]); if (j < h - 1) img.px(x + 1, y + j, j === 1 ? MO[1] : CL[5]); } };
  for (const dx of [-14, -5, 5, 14]) prism(cx + dx - (dx < 0 ? 1 : 0), hy + (Math.abs(dx) > 10 ? 1 : 3), Math.abs(dx) > 10 ? 6 : 5);
  // the pear drop at the heart, faceted, on a short strand
  line1(img, [[cx, hy + 3], [cx, hy + 13]], glass);
  const pw = [1, 2, 3, 4, 5, 5, 5, 4, 3, 2]; pw.forEach((w, j) => { const y = hy + 14 + j; for (let i = 0; i < w; i++) { const x = Math.round(cx - w / 2 + i), u = (i + 0.5) / w; img.px(x, y, u > 0.7 ? CL[5] : u > 0.4 ? CL[4] : CL[2]); } });
  img.px(cx + 1, hy + 17, MO[1]); img.px(cx + 1, hy + 18, MO[0]); img.px(cx - 2, hy + 21, GG[1]); img.px(cx - 1, hy + 21, GG[0]);
  img.px(cx, hy + 24, CL[2]); img.px(cx, hy + 25, G[1]); ball(img, cx + 0.5, hy + 26.5, 1, G, 1);
  return []; });

// ------------------------------------------------------------ sc_corona
// a corona of estate, the crown a duke hangs his canopy from: a gilt ducal coronet (a jewelled circlet, strawberry leaves standing on it) on a chain
// from a ceiling rose; plum velvet curtains fall from inside it, parted, gathered back by gold cords and falling again to tasselled points
const corona = () => mk(50, 86, (img) => { const cx = 25;
  const ey = ceilRose(img, cx, 11); gChain(img, cx, ey - 1, 16);
  // the curtains: two drops of plum velvet falling straight and closed from under the circlet, meeting at the middle in a dark seam, flaring a
  // little to the floor-ward hem; deep folds in three tones, the east drop a step lighter; a gilt fringe along the hem, a tassel at each outer corner
  const yF = 78, fd = (d, a) => ((a + (d > 0 ? 1 : 3)) % 4 + 4) % 4, hem = (d, a) => yF - (fd(d, a) === 3 ? 0 : fd(d, a) === 0 ? 2 : 1);
  for (const d of [-1, 1]) for (let y = 24; y <= yF; y++) { const v = (y - 24) / (yF - 24), o = 11.5 + 2.2 * v + 0.6 * Math.sin(y * 0.23 + d);
    for (let a = 0; a <= Math.round(o); a++) { if (y > hem(d, a)) continue; const x = cx + d * a - (d < 0 ? 1 : 0), fold = fd(d, a);
      let t = fold === 0 ? 1 : fold === 3 ? 3 : 2; if (d > 0) t += a > o - 2 ? 0 : 1; else if (a > o - 1.5) t -= 1; if (a === 0) t = 0; if (y === hem(d, a)) t -= 1;
      img.px(x, y, CP[cl(t, 0, 4)]); } }
  for (const d of [-1, 1]) for (let a = 0; a <= 14; a++) { const x = cx + d * a - (d < 0 ? 1 : 0), y = hem(d, a); if (!img.a(x, y)) continue; for (let j = 1; j <= 3; j++) img.px(x, y + j, x % 2 ? G[1] : G[2]); }
  for (const d of [-1, 1]) { const px = cx + d * 14 - (d < 0 ? 1 : 0); ball(img, px + 0.5, yF + 2.5, 1.5, G, 1); for (let y = yF + 4; y < yF + 7; y++) { img.px(px, y, G[1]); img.px(px + 1, y, G[2]); } }
  // the coronet: a circlet with jewels, five strawberry leaves (the outer two seen aslant), pearls between
  for (let x = cx - 13; x <= cx + 12; x++) { const u = (x + 0.5 - cx) / 13; for (let y = 20; y < 25; y++) img.px(x, y, G[cl((y === 20 ? 3 : y === 24 ? 0 : 2) + (u > 0.55 ? 1 : u < -0.6 ? -1 : 0), 0, 4)]); }
  for (const x of [cx - 8, cx, cx + 7]) { img.px(x, 22, GV[2]); img.px(x + 1, 22, GV[4]); img.px(x, 23, GV[1]); img.px(x + 1, 23, GV[2]); }
  for (const [x, w] of [[cx - 12, 2], [cx - 7, 4], [cx - 1, 4], [cx + 5, 4], [cx + 10, 2]]) { for (let i = 0; i < w; i++) { img.px(x + i, 19, G[i === w - 1 ? 3 : 2]); if (w > 2) img.px(x + i, 18, G[i === w - 1 ? 3 : 2]); } img.px(x + (w >> 1), w > 2 ? 17 : 18, G[3]); if (w > 2) img.px(x + (w >> 1) - 1, 16, G[2]); }
  for (const x of [cx - 9, cx - 3, cx + 3, cx + 9]) { img.px(x, 19, CR[2]); img.px(x, 18, CR[3]); }
  rubbed(img, cx - 10, 20, 20, 4, 5, 2);
  return []; });

export const ITEMS = [
  ceil('sc_hall_lantern', 'A hexagonal gilt hall lantern on a ceiling pulley: its plum silk line runs over a brass sheave to a gilt acorn counterweight; a crown of C-scrolls, three glazed faces, a smoked glass smoke-bell over the burner, a pineapple pendant (flames)', hallLantern),
  ceil('sc_chandelier', 'A gilt chandelier on a chain from a ceiling rose: a turned baluster stem with an urn and acorn drop, four scrolled arms below and two above, a candle in a drip-pan on each, acorn drops under the arms (flames)', chandelier),
  ceil('sc_pagoda_cage', 'An empty chinoiserie bird cage on a ceiling hook: a two-tier pagoda roof in plum lacquer edged with gilt, bells at the upturned eaves, gilt wires, its door hanging open, a perch, a seed cup, one feather on the tray', pagodaCage),
  ceil('sc_velvet_swag', 'A plum velvet swag between two gilt rosettes: folds in three tones sagging deeper to the middle, a gold bullion fringe, a pleated lined tail at each end with a gilt tassel; faded along the top, moth-eaten in one place', velvetSwag),
  ceil('sc_hang_basket', 'A hanging basket on three gilt chains: a bowl of gilt wirework over a moss lining, ivy-leaf pelargoniums mounded over the rim and trailing in tresses with plum-pink flower heads, one tress dead', hangBasket),
  ceil('sc_crystal_lustre', 'A lustre of cut glass with no candle in it on a chain from a ceiling rose: a gilt canopy and hoop, festoons of glass beads in two tiers, prism drops and a long faceted pear drop, the moon cold in the glass and one warm glint', lustre),
  ceil('sc_corona', 'A corona of estate on a chain from a ceiling rose: a gilt ducal coronet with jewels, strawberry leaves and pearls, plum velvet curtains falling straight and closed from it, fringed in gold, by gold cords and falling to tasselled points', corona),
];
