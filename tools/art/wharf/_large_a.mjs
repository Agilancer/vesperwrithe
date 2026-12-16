// THE DROWNED WHARF, LARGE SHOWPIECES (7) and EXTRAS (21): roster. Sizes in px as baked (cropped); Straker is 64 tall, a tile 16, a doorway 72 x 42.
// Large (scenery format, at floor; every mechanism works):
//  _large_a  lg_capstan        214x76   a quay capstan: an oak bed, a cast pawl ring with its notches and two pawls dropping into them, a waisted
//                                       barrel of six whelps, an iron-hooped drumhead with bar sockets and a domed cap, four oak bars at belt
//                                       height (35..38; three in sight, one pointing at us, the fourth hidden behind the head), three turns of stud
//                                       chain led to an old cannon set as a bollard, the slack flaked at its foot, spare bars racked upright
//  _large_a  lg_sluice_gear    88x171   the sluice paddle gear (the mechanism of ph_sluice): a quay-stone housing with dog-cramps, a cast-iron A
//                                       standard, the toothed rack rising out of its gland through two guides to a lifting eye (165), the rack
//                                       pinion on a great spur wheel, the crank pinion meshing it, a crank at chest height and a pawl in the teeth
//  _large_a  lg_wharf_crane    162x184  a timber post crane: a stone pier, an oak post in an iron collar, a raking jib and an iron tie, a winch
//                                       on the post (drum, spur wheel, crank pinion, crank, pawl), the fall over the masthead and jib-head sheaves
//                                       to a hook and a corded bale hanging with its lowest edge at 92
//  _large_b  lg_tide_post      58x199   the tide post: a tarred post in the silt, a gauge board in feet (1..9) stained and greened below the flood
//                                       line, barnacles low, step irons, a little gallows with a bronze warning bell, its pull rope to a cleat
//  _large_b  lg_boat_shelter   169x87   a clinker skiff (150 long) turned over on two trestles as a shelter: lands lit on the upper laps, clench
//                                       nails, a copper tingle, an iron stovepipe through the planks, a tanned net drying over her bow with cork
//                                       floats, crab pots, a line coil, an oar on her transom and a lantern under her gunwale (flames)
//  _large_b  lg_fish_stage     185x110  a fish-drying stage: three tarred posts, two bleached rails on knee braces, a curtain of stockfish hung
//                                       over both rails, slatted eel pots stacked under it, a ladder to the top rail
//  _large_b  lg_moored_barge   224x68   a river lighter moored in still water: tarred carvel hull with bleached wales, bow bitts and a hawser to a
//                                       pile, a tarpaulined hatch, a deckhouse with a dim window and a stovepipe, a lashed cask, a barn-door rudder
//                                       on pintles and a curved oak tiller, a ship's lantern on a bracket (flames)
// Extras (scenery format, 8..96 x 8..130): _extras_a decals 10, _extras_b trims 5, _extras_c columns 4 and lights 2 (rosters in those files).
import { mk, lg, Img, H, cl, idx, lerp, cylTone, TAR, OAK, BLE, BK, WD, CL, IR, RU, BN, RG, RB, DP, OL, ST, LF, GR, FS,
  hl, vl, rc, over, line, along, sag, timber, pole, spar, bolt, strap, weep, gear, pawl, crank, rack, rope, lash, chain, barnacles, weed, tideGreen,
  quay, cramp, crampJoints, fender, beam, Z } from './_large_kit.mjs';

// ---------------------------------------------------------------- the capstan
// a waisted barrel of whelps, shaded by marching a ray into it (side-on, the light from the upper right and in front)
function barrel(img, cx, yTop, yBot, Rf, o = {}) { const nW = o.whelps ?? 8, prot = o.prot ?? 3, half = 2.3, chafe = o.chafe || [0, 0];
  for (let y = yTop; y <= yBot; y++) { const R = Rf((y - yTop) / (yBot - yTop)), Rn = Rf(Math.min(1, (y + 1 - yTop) / (yBot - yTop))), Rp = Rf(Math.max(0, (y - 1 - yTop) / (yBot - yTop))), slope = (Rn - Rp) / 2, Rc = R - prot;
    for (let x = Math.floor(cx - R - 1); x <= Math.ceil(cx + R); x++) { const u = x + 0.5 - cx; if (Math.abs(u) > R) continue; let hit = null;
      for (let z = R; z >= -R; z -= 0.25) { const r = Math.hypot(u, z); if (r > R) continue; const th = Math.atan2(z, u);
        if (r <= Rc) { hit = { k: 'core', nx: u / r, nz: z / r }; break; }
        let wk = -1; for (let k = 0; k < nW; k++) { const tk = ((k + 0.5) / nW) * Math.PI * 2, lat = r * Math.sin(th - tk), rad = r * Math.cos(th - tk); if (Math.abs(lat) < half && rad > 0) { wk = k; break; } }
        if (wk >= 0) { const tk = ((wk + 0.5) / nW) * Math.PI * 2; if (r > R - 0.9) hit = { k: 'whelp', nx: Math.cos(tk), nz: Math.sin(tk), out: true }; else { let nx = -Math.sin(tk), nz = Math.cos(tk); if (nz < 0) { nx = -nx; nz = -nz; } hit = { k: 'whelp', nx, nz }; } break; } }
      if (!hit) continue; const l = hit.nx * 0.55 + hit.nz * 0.6 + slope * 0.7, s = l > 0.72 ? 2 : l > 0.42 ? 1 : l > 0.08 ? 0 : l > -0.3 ? -1 : -2;
      let c; if (hit.k === 'core') c = TAR[s > 0 ? 2 : s > -1 ? 1 : 0]; else if (hit.out) c = s >= 2 ? TAR[5] : idx(TAR, 3 + s); else c = idx(TAR, 2 + Math.min(s, 1));
      img.px(x, y, c); } } }

const capstan = () => mk(216, 90, (img) => { const F = 89, cx = 112;
  // ---- the bed: an oak sole-block, tarred, iron straps at each end
  timber(img, cx - 32, F - 5, 64, 6, TAR, 3, { seed: 3, vert: false });
  for (const x of [cx - 30, cx + 25]) { strap(img, x, F - 5, 4, 6, { b: 2 }); bolt(img, x + 1, F - 3); }
  // ---- the pawl ring: a cast ring on the bed with notches cut round its rim (seen edge-on, the notch faces crowd toward the limbs)
  for (let j = 0; j < 5; j++) for (let x = cx - 25; x < cx + 25; x++) { const u = (x + 0.5 - (cx - 25)) / 50; img.px(x, F - 10 + j, IR[cl(2 + cylTone(u) + (j === 0 ? 1 : 0) - (j === 4 ? 1 : 0), 0, 5)]); }
  for (let a = 8; a < 180; a += 13) { const x = Math.round(cx + 24.5 * Math.cos((a * Math.PI) / 180)); if (Math.abs(x - cx) > 23) continue; vl(img, x, F - 9, 3, IR[0]); img.px(x + 1, F - 9, IR[4]); img.px(x + 1, F - 8, IR[3]); }
  // ---- the barrel: eight whelps, waisted, chafe plates where the chain bears
  barrel(img, cx, F - 31, F - 11, (v) => (v < 0.45 ? lerp(17, 14, v / 0.45) : lerp(14, 18.5, (v - 0.45) / 0.55)), { whelps: 6, prot: 4 });
  // the pawls, pivoted on the whelp feet, their noses down in the ring's notches
  pawl(img, cx - 7, F - 13, cx - 11, F - 9); pawl(img, cx + 10, F - 13, cx + 6, F - 9);
  // ---- the drumhead: an iron-hooped oak head with bar sockets; a domed iron cap and the spindle's square head
  for (let y = F - 42; y <= F - 32; y++) for (let x = cx - 20; x < cx + 20; x++) { const u = (x + 0.5 - (cx - 20)) / 40, j = y - (F - 42), hoop = j < 2 || j > 8; let t = cylTone(u);
    img.px(x, y, hoop ? IR[cl(2 + t + (j === 0 ? 2 : 0) - (j === 10 ? 1 : 0), 0, 5)] : idx(TAR, 3 + t + (j === 2 ? 1 : 0))); }
  for (let x = cx - 20; x < cx + 20; x += 7) { img.px(x + 3, F - 41, IR[5]); img.px(x + 3, F - 33, IR[4]); }
  for (const [x, w] of [[cx + 9, 3]]) { rc(img, x, F - 38, w, 4, DP[0]); hl(img, x, F - 39, w, TAR[4]); }        // an empty socket
  for (let j = 0; j < 3; j++) for (let x = cx - 9 - j * 1.5; x < cx + 9 + j * 1.5; x++) { const u = (x - (cx - 9 - j * 1.5)) / (18 + j * 3); img.px(Math.round(x), F - 45 + j, IR[cl(2 + cylTone(u) + (j === 0 ? 2 : j === 1 ? 1 : 0), 0, 5)]); }
  rc(img, cx - 2, F - 47, 4, 2, IR[2]); hl(img, cx - 2, F - 47, 4, IR[4]); img.px(cx + 1, F - 47, IR[5]);
  // ---- three turns of stud chain on the waist; the hauling part leaves the lowest turn on the west, the slack the top turn on the east
  const Rw = (y) => { const v = (y - (F - 31)) / 20; return v < 0.45 ? lerp(17, 14, v / 0.45) : lerp(14, 18.5, (v - 0.45) / 0.55); };
  for (let k = 0; k < 3; k++) { const yl = F - 15 - k * 5, yr = yl - 2; for (let x = Math.round(cx - Rw(yl)) + 1; x < cx + Rw(yr) - 1; x++) over(img, x, Math.round(lerp(yl, yr, (x - cx + Rw(yl)) / (Rw(yl) + Rw(yr)))) + 2, TAR[0]); chain(img, [[cx - Rw(yl) + 0.5, yl], [cx + Rw(yr) - 0.5, yr]], { p: 3.5, b: 2 }); }
  // ---- the bars: oak, worn pale where hands push; the east bar crosses in front, the west one behind the head, one points at us
  const bar = (x0, x1, back) => { for (let x = x0; x < x1; x++) { const far = (x - x0) / (x1 - x0), tip = back ? far < 0.18 : far > 0.82, th = (back ? far < 0.1 : far > 0.9) ? 3 : 4; for (let j = 0; j < th; j++) { let t = 2 + (j === 0 ? 1 : j === th - 1 ? -1 : 0) - (back ? 1 : 0); if (tip && j < 2) t += 1; if (!tip && H(x >> 3, j, 5) > 0.8 && j === 1) t -= 1; img.px(x, F - 38 + j + (4 - th > 0 && j >= 0 ? 0 : 0), idx(BLE, t)); } } };
  bar(cx - 72, cx - 20, true); bar(cx + 20, cx + 72, false);
  for (let j = 0; j < 3; j++) { img.px(cx + 71, F - 38 + j, BLE[j < 1 ? 5 : 3]); img.px(cx - 72, F - 38 + j, BLE[j < 1 ? 3 : 1]); }
  rc(img, cx + 18, F - 39, 3, 6, IR[2]); hl(img, cx + 18, F - 39, 3, IR[4]); img.px(cx + 20, F - 38, IR[5]);                         // the east bar's socket plate
  rc(img, cx - 4, F - 39, 3, 6, IR[2]); hl(img, cx - 4, F - 39, 3, IR[4]);                                                        // its socket plate
  for (let x = cx - 11; x < cx - 3; x++) for (let j = 0; j < 4; j++) img.px(x, F - 38 + j, BLE[2 + (j === 0 ? 1 : j === 3 ? -1 : 0)]);   // the bar pointing at us
  rc(img, cx - 15, F - 38, 4, 4, BLE[3]); hl(img, cx - 15, F - 38, 4, BLE[4]); vl(img, cx - 15, F - 37, 3, BLE[2]); hl(img, cx - 14, F - 35, 3, BLE[1]);   // its end, toward us
  // ---- an old cannon set muzzle-up as a bollard, a shot leaded into its mouth; the chain takes a turn round it
  const bx = 18;
  for (let hh = 0; hh <= 27; hh++) { const y = F - hh; let hw = lerp(8, 6, hh / 22); if (hh === 6 || hh === 7 || hh === 17) hw += 1; if (hh >= 23) hw = 7.5; if (hh === 26) hw = 8;
    for (let x = Math.round(bx - hw); x < Math.round(bx + hw); x++) { const u = (x + 0.5 - (bx - hw)) / (2 * hw); img.px(x, y, IR[cl(2 + cylTone(u) + (hh === 7 || hh === 18 || hh === 26 ? 1 : 0) - (hh === 6 || hh === 25 ? 1 : 0), 0, 5)]); } }
  for (let j = 0; j < 4; j++) { const hw = [3, 4.5, 5, 5][j]; for (let x = Math.round(bx - hw); x < Math.round(bx + hw); x++) { const u = (x + 0.5 - (bx - hw)) / (2 * hw); img.px(x, F - 31 + j, IR[cl(1 + cylTone(u) + (j === 0 ? 1 : 0), 0, 4)]); } }
  for (const [x, y, l] of [[bx - 4, F - 22, 5], [bx + 2, F - 14, 6], [bx - 3, F - 4, 3]]) weep(img, x, y, l);
  chain(img, [[bx - 7, F - 12], [bx + 7, F - 14]], { p: 3, b: 3 });
  chain(img, [[bx - 8, F - 11], [bx - 9, F - 5], [bx - 12, F - 1], [bx - 15, F]], { p: 3, b: 2 });
  // the hauling part: from the capstan's west limb down to the deck, along it, and up to the bollard's turn
  chain(img, [[cx - Rw(F - 15), F - 15], [cx - 24, F - 9], [cx - 34, F - 3], [cx - 48, F - 1], [bx + 24, F - 1], [bx + 14, F - 6], [bx + 8, F - 13]], { p: 3, b: 3 });
  // the slack: from the top turn's east limb down onto the deck, flaked in a heap
  chain(img, [[cx + Rw(F - 27) - 0.5, F - 27], [cx + 22, F - 22], [cx + 30, F - 12], [cx + 34, F - 4]], { p: 3, b: 3 });
  for (const [x0, y0, x1, y1] of [[cx + 32, F - 1, cx + 52, F - 1], [cx + 50, F - 3, cx + 34, F - 4], [cx + 36, F - 6, cx + 48, F - 6], [cx + 46, F - 8, cx + 38, F - 9]]) chain(img, [[x0, y0], [x1, y1]], { p: 3, b: 2 });
  // ---- the bar rack: a sill with sockets, two posts, a crossbar with an iron hasp; three spare bars standing in it
  timber(img, 186, F - 4, 28, 5, TAR, 3, { seed: 9, vert: false });
  for (const x of [186, 209]) timber(img, x, F - 66, 5, 62, TAR, 3, { seed: x, vert: true });
  timber(img, 184, F - 60, 32, 4, TAR, 3, { seed: 4, vert: false }); strap(img, 197, F - 61, 4, 6, { b: 2 }); bolt(img, 198, F - 59);
  [[191, 66, 0], [196, 70, 1], [202, 68, 2]].forEach(([x, h, s]) => { for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) { const v = j / h; let t = 2 + (i === 3 ? 1 : i === 0 ? -1 : 0) + (v < 0.14 && i > 1 ? 1 : 0) - (s === 1 ? 1 : 0); if (j < 2) t += 1; if (j === 0 && (i === 0 || i === 3)) continue; img.px(x + i, F - 4 - h + j, idx(BLE, t)); }
    rc(img, x, F - 8, 4, 3, IR[2]); hl(img, x, F - 8, 4, IR[4]); img.px(x + 3, F - 8, IR[5]); });
  timber(img, 184, F - 60, 32, 4, TAR, 3, { seed: 4, vert: false }); strap(img, 197, F - 61, 4, 6, { b: 2 }); bolt(img, 198, F - 59);
});

// ---------------------------------------------------------------- the sluice paddle gear (the mechanism of ph_sluice)
// The rack lifts the paddle (down in the culvert under the housing). Crank -> crank pinion -> great spur wheel -> rack pinion (on the
// spur wheel's shaft, in front of it) -> rack. The pawl drops into the spur wheel's teeth and holds the paddle up.
const sluiceGear = () => mk(112, 172, (img) => { const F = 171, y = (h) => F - h;
  // ---- the housing: three courses of quay stone tied with iron dog-bone cramps across their joints, an oak fender at each corner where
  // the lighters come alongside to the sluice
  const hj = quay(img, 16, y(35), 80, 36, { ch: 12, bw: 26, seed: 5, b: 3 }); crampJoints(img, hj, (j, k) => (j[3] === 0 && k % 2 === 0) || (j[3] === 2 && k % 2 === 1));
  fender(img, 16, y(33), 6, 34, { seed: 4, straps: [y(31), y(9)] }); fender(img, 89, y(33), 7, 34, { seed: 9, straps: [y(30), y(10)], chafe: [y(26), y(12)] });
  // ---- the bed plate, bolted to the stone; the gland box the rack rises through
  rc(img, 13, y(39), 86, 4, IR[2]); hl(img, 13, y(39), 86, IR[4]); hl(img, 13, y(36), 86, IR[1]); vl(img, 98, y(39), 4, IR[3]);
  for (const x of [17, 30, 82, 93]) bolt(img, x, y(41), { nut: true });
  // ---- the standard: an A of cast iron from the bed plate to a head that carries the spur wheel's shaft, the pawl and the upper rack guide
  const leg = (x0, h0, x1, h1) => { for (let h = h0; h <= h1; h++) { const x = Math.round(lerp(x0, x1, (h - h0) / (h1 - h0))); for (let i = 0; i < 5; i++) img.px(x + i, y(h), IR[i === 4 ? 3 : i === 0 ? 0 : i === 3 ? 2 : 1]); } };
  leg(28, 39, 40, 98); leg(80, 39, 66, 98);
  for (let h = 94; h <= 104; h++) for (let x = 36; x < 74; x++) { const top = h === 104, j = 104 - h; if (j > 8 && (x < 38 || x > 71)) continue; img.px(x, y(h), IR[top ? 3 : x === 73 ? 2 : j === 1 ? 2 : 1]); }
  hl(img, 34, y(105), 42, IR[4]); hl(img, 34, y(106), 42, IR[2]); rc(img, 53, y(109), 4, 3, IR[2]); hl(img, 53, y(109), 4, IR[4]);   // the head's cap and a lug
  leg(36, 39, 36, 52); hl(img, 30, y(52), 52, IR[1]); hl(img, 30, y(53), 52, IR[3]);                                                   // a stay across the legs
  // ---- the great spur wheel (behind) and the rack pinion keyed on its shaft (in front)
  gear(img, 54, y(74), 18, 24, { b: 2, spokes: 6, rim: 3, hub: 4.5, sw: 1.4, phase: 0.25, lit: true });
  // ---- the rack: out of the gland, up past the pinion, through the guide on the head, to a lifting eye
  rack(img, 43, y(160), y(40), 5, { side: 1, p: 4 });
  for (const h of [62, 128]) weep(img, 42, y(h), 6);
  gear(img, 54, y(74), 6, 9, { b: 3, spokes: 0, rim: 2, hub: 2.5, phase: 0.1 });
  rc(img, 38, y(44), 15, 5, IR[2]); hl(img, 38, y(44), 15, IR[4]); vl(img, 52, y(44), 5, IR[3]); bolt(img, 39, y(42)); bolt(img, 49, y(42));        // the gland
  rc(img, 39, y(103), 13, 6, IR[2]); hl(img, 39, y(103), 13, IR[4]); vl(img, 51, y(103), 6, IR[3]); bolt(img, 49, y(101));                       // the head guide
  // the high guide: a slim iron stanchion off the bed plate with a yoke round the rack, and the forged eye at the rack's top
  for (let h = 39; h <= 134; h++) { img.px(27, y(h), IR[1]); img.px(28, y(h), IR[3]); img.px(29, y(h), IR[2]); } for (const h of [60, 86, 112]) { hl(img, 26, y(h), 5, IR[3]); }
  rc(img, 27, y(134), 26, 4, IR[2]); hl(img, 27, y(134), 26, IR[4]); vl(img, 52, y(134), 4, IR[3]); rc(img, 40, y(136), 10, 8, IR[2]); hl(img, 40, y(136), 10, IR[4]); rc(img, 42, y(134), 6, 4, IR[1]);
  for (let a = 0; a < 48; a++) { const t = (a / 48) * Math.PI * 2, X = Math.round(45.5 + Math.cos(t) * 4), Y = Math.round(y(165) + Math.sin(t) * 4); img.px(X, Y, IR[Math.cos(t) > 0.3 && Math.sin(t) < 0.3 ? 5 : Math.cos(t) < -0.4 ? 2 : 3]); }
  for (let a = 0; a < 48; a++) { const t = (a / 48) * Math.PI * 2, X = Math.round(45.5 + Math.cos(t) * 3), Y = Math.round(y(165) + Math.sin(t) * 3); if (Math.sin(t) > 0.2) img.px(X, Y, IR[1]); }
  // ---- the crank pinion meshing the spur wheel low on the east, on the leg's boss; the crank at chest height
  gear(img, 72, y(58), 6, 9, { b: 3, spokes: 0, rim: 2, hub: 2.5, phase: 0.5 });
  crank(img, 72, y(58) - 0.5, 0.45, 13);
  // ---- the pawl: pivoted on the head's lug, its nose down in the spur wheel's teeth, a weighted tail to keep it there
  pawl(img, 66, y(98), 60, y(92), { tail: 6 });
  rim2(img);
  function rim2(im) { for (let h = 0; h < 35; h++) im.px(95, y(h), ST[5]); }
});

// ---------------------------------------------------------------- the wharf crane
// A post crane: the oak post turns in an iron collar on a stone pier. The jib rakes up from a shoe at the post's foot; an iron tie holds its
// head to the post's cap. The fall comes off the winch drum, up the post, over the masthead sheave, along to the jib-head sheave, down to the hook.
// Winch: crank -> crank pinion -> spur wheel on the drum shaft; a pawl in the spur teeth. A corded canvas bale hangs on a sling, lowest edge 92.
const CV = Z.gambeson;
function bale(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const corner = (i < 2 || i >= w - 2) && (j < 2 || j >= h - 2) && !((i === 1 || i === w - 2) && (j === 1 || j === h - 2)); if (corner) continue;
    const u = i / (w - 1), v = j / (h - 1); let t = 1 + (v < 0.18 ? 1 : v > 0.86 ? -1 : 0) + (u > 0.84 ? 1 : u < 0.1 ? -1 : 0); if (H(i >> 2, j >> 1, 7) > 0.84 && v > 0.2) t -= 1; img.px(x + i, y + j, idx(CV, t)); }
  for (const cx of [x + 7, x + w - 8]) for (let j = 0; j < h; j++) { img.px(cx, y + j, RG[3]); img.px(cx + 1, y + j, RG[(j >> 1) % 2 ? 2 : 1]); img.px(cx - 1, y + j, CV[1]); }
  for (let i = 0; i < w; i++) { const yy = y + (h >> 1); img.px(x + i, yy, RG[(i >> 1) % 2 ? 3 : 2]); img.px(x + i, yy + 1, CV[1]); }
  for (let i = 2; i < w - 2; i += 3) img.px(x + i, y + 2, CV[1]);
  // a merchant's mark stencilled on the canvas: a cross on a four, in a ring
  const mx = x + 14, my = y + 4; for (const [i, j] of [[1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3], [1, 1], [1, 2], [2, 2]]) img.px(mx + i - 3, my + j, i === 1 && j > 0 ? CV[0] : CV[1]); }
const crane = () => mk(170, 192, (img) => { const F = 191, y = (h) => F - h;
  // ---- the pier: two courses of quay stone, a cramp across a joint, an oak fender bolted on its seaward end; the iron collar the post turns in
  const pj = quay(img, 18, y(19), 50, 20, { ch: 10, bw: 25, seed: 11, b: 3 }); crampJoints(img, pj, (j) => j[0] > 46);
  fender(img, 60, y(18), 6, 19, { seed: 3, straps: [y(16), y(5)], chafe: [y(14), y(6)] });
  // ---- the post, iron-banded, with its cap and the masthead sheave in a strap fork
  timber(img, 36, y(166), 12, 147, TAR, 3, { seed: 21, vert: true });
  for (const h of [112, 150]) { strap(img, 35, y(h), 14, 3, { b: 2 }); bolt(img, 41, y(h) + 1); }
  rc(img, 32, y(23), 20, 4, IR[2]); hl(img, 32, y(23), 20, IR[4]); vl(img, 51, y(23), 4, IR[3]); for (const x of [34, 46]) bolt(img, x, y(22));
  rc(img, 34, y(169), 16, 3, IR[2]); hl(img, 34, y(169), 16, IR[4]); vl(img, 49, y(169), 3, IR[3]);
  gear(img, 39.5, y(172), 5.5, 1, { b: 2, td: 0, rim: 2, spokes: 0, hub: 2 }); for (let h = 167; h <= 172; h++) { img.px(39, y(h), IR[3]); img.px(40, y(h), IR[4]); }
  // ---- the jib: a bleached oak spar from an iron shoe at the post's foot to the head; iron straps along it
  beam(img, 50, y(29), 146, y(176), 7, BLE, 2, { seed: 4 });
  rc(img, 47, y(34), 6, 9, IR[2]); hl(img, 47, y(34), 6, IR[4]); bolt(img, 48, y(31));
  for (const t of [0.3, 0.62]) { const X = lerp(50, 146, t), Y = lerp(y(29), y(176), t); for (let k = -4; k <= 4; k++) { const xx = Math.round(X + k * 0.84), yy = Math.round(Y + k * 0.55); img.px(xx, yy, IR[k < -1 ? 2 : 4]); img.px(xx, yy + 1, IR[1]); } }
  // ---- the head: an iron cap on the jib's end with the jib-head sheave
  gear(img, 148, y(177), 5.5, 1, { b: 2, td: 0, rim: 2, spokes: 0, hub: 2 });
  for (let k = 0; k < 7; k++) { img.px(146 + Math.round(k * 0.3), y(170) - k, IR[3]); img.px(147 + Math.round(k * 0.3), y(170) - k, IR[4]); }
  rc(img, 139, y(176), 8, 6, IR[2]); hl(img, 139, y(176), 8, IR[4]); vl(img, 146, y(176), 6, IR[3]); bolt(img, 141, y(173));
  // ---- the tie: two iron bars from the post's cap to the head, a turnbuckle in the middle
  for (const d of [0, 2]) line(img, 48, y(165) + d, 139, y(172) + d, IR[d ? 1 : 3]); rc(img, 90, y(170), 8, 4, IR[2]); hl(img, 90, y(170), 8, IR[4]);
  // ---- the winch on the post's west face: a cheek plate bolted through the post, the spur wheel on the drum shaft, the drum's flange
  // (rope seen between its spokes), the crank pinion and crank, a weighted pawl
  // the cheek: a cast plate off the post's west face with a raised rim and two lightening holes, held by two straps round the post
  { const P = [[10, y(40)], [35, y(36)], [35, y(80)], [10, y(76)]]; img.poly(P, IR[1]);
    for (let h = 36; h <= 80; h++) { img.px(34, y(h), IR[3]); img.px(35, y(h), IR[2]); } line(img, 10, y(76), 35, y(80), IR[3]); line(img, 10, y(77), 35, y(81), IR[4]); line(img, 10, y(40), 35, y(36), IR[2]); for (let h = 40; h <= 76; h++) img.px(10, y(h), IR[0]);
    for (const [hx, hh] of [[15, 47], [15, 69]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(hx + i, y(hh) + j, i * i + j * j > 2 && i + j < 0 ? IR[0] : 0); }
  for (const h of [40, 76]) { strap(img, 34, y(h), 15, 3, { b: 2 }); bolt(img, 44, y(h) + 1); }
  gear(img, 26, y(58), 12, 20, { b: 2, spokes: 5, rim: 3, hub: 3, phase: 0.2 });
  rope(img, [[33.5, y(60)], [33.5, y(171)], [36, y(176)], [39.5, y(177.5)], [43, y(176.5)], [146, y(182)], [150, y(182)], [153, y(178)], [154, y(132)]], { w: 2, b: 1 });
  gear(img, 26, y(58), 8.5, 1, { b: 3, td: 0, rim: 2, spokes: 4, hub: 2.5, sw: 1.2, holeC: RG[2], sa: 0.8 });
  for (const a of [1.6, 3.2, 4.8]) { const X = Math.round(26 + Math.cos(a) * 4.5), Y = Math.round(y(58) + Math.sin(a) * 4.5); img.px(X, Y, RG[4]); }
  gear(img, 16, y(46), 4.5, 7, { b: 3, spokes: 0, rim: 2, hub: 2, phase: 0.6 });
  crank(img, 16, y(46), -2.3, 11);
  pawl(img, 13, y(76), 19, y(70), { tail: 5 });
  // ---- the hook: an eye splice and thimble, a forged hook, a rope sling to the bale
  rc(img, 152, y(133), 4, 3, IR[3]); img.px(155, y(133), IR[5]);
  const HK = [[1, 0, 3], [2, 0, 4], [1, 1, 3], [2, 1, 4], [1, 2, 3], [2, 2, 4], [1, 3, 3], [2, 3, 4], [1, 4, 3], [2, 4, 4], [1, 5, 2], [2, 5, 4], [2, 6, 3], [3, 6, 4], [3, 7, 3], [4, 7, 4], [4, 8, 2], [3, 9, 2], [2, 9, 2], [1, 9, 1], [0, 8, 1], [-1, 7, 2], [-1, 6, 3], [0, 6, 1]];
  for (const [i, j, t] of HK) img.px(152 + i, y(130) + j, IR[t]);
  rope(img, [[153, y(121)], [143, y(112)]], { w: 1, b: 2 }); rope(img, [[155, y(121)], [163, y(112)]], { w: 1, b: 2 });
  bale(img, 140, y(111), 26, 20);
});

export const ITEMS = [
  lg('lg_capstan', 'A quay capstan: oak bed, cast pawl ring with notches and two pawls, a waisted barrel of six whelps, an iron-hooped drumhead with sockets and four oak bars at belt height (35..38; one points at us, one is hidden), three turns of stud chain led to an old cannon bollard, the slack flaked on the deck, spare bars racked upright', 'floor', capstan),
  lg('lg_sluice_gear', 'The sluice paddle gear (ph_sluice): a quay-stone housing with dog-bone cramps and oak corner fenders, a cast-iron A standard on a bolted bed plate, a toothed rack rising from its gland past the rack pinion and through two guides to a lifting eye (165), the great spur wheel, the crank pinion and crank at chest height (handle 45..70), and a weighted pawl in the spur teeth', 'floor', sluiceGear),
  lg('lg_wharf_crane', 'A timber post crane on a cramped stone pier with an oak fender: the oak post turns in an iron collar, a bleached oak jib rakes from an iron shoe to its head (176), an iron tie with a turnbuckle; the winch (drum, spur wheel, crank pinion, crank, pawl) on the post; the fall over the masthead and jib-head sheaves to a forged hook and a corded canvas bale with a merchant\'s mark, lowest edge 92', 'floor', crane),
];
