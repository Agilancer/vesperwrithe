// The Keep's FIVE large showpieces, side-on, lit from the upper right. All parts built from master ramps.
//   state_bed        the canopied state bed: four turned posts, cornice, valance, tied-back curtains, ceiler, bells
//   great_hearth     the hooded hearth with spit, andirons, a cauldron on a crane, and a fire
//   refectory_table  the long feast table laid, two benches, a high-backed chair
//   gallery_screen   carved oak screen with a doorway under a minstrels' gallery front
//   war_table        a war table with map, markers and a model siege, a map chest beside it
import { Img, Shape, render, idx, hash, block, flame, cord, chainV, chainS, bellG, cylTone, E, Z, HP, Wd, I, St, S, CP, G, Lt, W, FL, BR, DP, HL, BN, done, bx, cy, cH, ba, fl,
  postV, beamH, oak, ashlar, strap, rivets, rod, cloth, bellS, tassel, nail, hoop, coals, ringF, shp, paint, turned, woven } from './_scenery_kit.mjs';

const ct = cylTone;
const PEW = [E.iron[1], E.iron[2], E.iron[3], E.iron[4], HP.steel[2], HP.steel[3]]; // pewter: dull grey-blue, never a white blaze
const fold = (u, n, ph = 0) => Math.sin(u * n * Math.PI * 2 + ph);
const tone = (f) => (f > 0.55 ? 1 : f < -0.45 ? -1 : 0);

// a gilt acorn finial: ball and a cap, point up
function finial(img, cx, y) { for (let j = 0; j < 7; j++) { const w = j < 2 ? 1 : j < 5 ? 2 : 1; for (let i = -w; i <= w; i++) { const u = (i + w) / (2 * w + 1); img.px(cx + i, y + j, idx(G, 3 + (u > 0.55 ? 1 : u < 0.3 ? -1 : 0) + (j === 1 ? 1 : 0) - (j === 6 ? 1 : 0))); } } img.px(cx, y - 1, G[4]); }

// a turned bed post, full height: foot block, vase, bulb, long shaft with a gadroon swell, cup and cover
function bedPost(img, cx, y0, y1) {
  const H = y1 - y0, T = (f) => Math.round(y0 + H * f), P = [];
  P.push([T(0), 2.5], [T(0.03), 3.5], [T(0.05), 3.5], [T(0.07), 2.5], [T(0.09), 3.5], [T(0.12), 4], [T(0.15), 3.5], [T(0.18), 2.5],
    [T(0.44), 2.5], [T(0.46), 3.5], [T(0.50), 3.5], [T(0.52), 2.5], [T(0.64), 2.5], [T(0.66), 3], [T(0.70), 4], [T(0.75), 4], [T(0.78), 3], [T(0.80), 2.5], [T(0.88), 2.5], [T(0.90), 3.5], [T(1), 3.5]);
  const sh = new Shape(img.w, img.h); sh.turn(cx, P, 1); render(img, sh, { 1: cy(Wd, 3, { hi: 1 }) });
  // the square foot block with chamfer, a gilt ring at the cup
  for (let j = T(0.90); j < y1; j++) for (let i = -4; i < 4; i++) img.px(cx + i, j, idx(Wd, 3 + (i < -2 ? -1 : i > 1 ? 1 : 0) + (j === T(0.90) ? 1 : 0) - (j === y1 - 1 ? 1 : 0)));
  for (const f of [0.065, 0.46]) for (let i = -3; i < 3; i++) img.px(cx + i, T(f), idx(G, 3 + (i > 0 ? 1 : -1)));
}

function stateBed() {
  const w = 130, h = 114, img = new Img(w, h), F = 112, L = 12, Rr = 118; // floor line, post centres
  // ---- the headboard and its ceiler (back cloth), behind everything
  // ceiler: dark wine cloth from the cornice to the headboard, pleated, with a gold border and the castle's bell
  for (let j = 13; j < 54; j++) for (let i = 13; i < 118; i++) { const f = fold((i - 13) / 105, 14, 0.4 * Math.sin(j / 8)); let t = 1 + tone(f); if (j < 16) t -= 1; img.px(i, j, idx(CP, t)); }
  for (let i = 15; i < 116; i++) { img.px(i, 47, G[2]); img.px(i, 48, G[3]); } // gilt border under the cloth
  // the gilt bell of the house worked on the ceiler between two wreath-lozenges
  bellG(img, 65, 32, G, 3); for (const dx of [-26, 26]) { for (let k = 0; k < 7; k++) { const d = k < 4 ? k : 6 - k; img.px(65 + dx - d, 36 + k - 3 + 3, G[3]); img.px(65 + dx + d, 36 + k, G[2]); } }
  // headboard: carved oak, an arcade of three round-headed panels under a cresting rail
  block(img, 14, 49, 104, 6, Wd, 4); for (let i = 16; i < 116; i += 4) { img.px(i, 51, Wd[2]); img.px(i + 1, 52, Wd[5]); }
  img.hline(14, 117, 49, Wd[5]);
  for (let k = 0; k < 3; k++) { const x0 = 18 + k * 33, pw = 29; block(img, x0, 55, pw, 31, Wd, 3);
    // sunk panel with a round head
    for (let j = 58; j < 84; j++) for (let i = x0 + 3; i < x0 + pw - 3; i++) { const u = i - (x0 + pw / 2), top = 58 + 8 - Math.sqrt(Math.max(0, 11.5 * 11.5 - u * u)) * 0.7; if (j < top) continue; img.px(i, j, idx(Wd, 2 + (i > x0 + pw - 6 ? 0 : 0) + (j < top + 1.5 ? -1 : 0) + ((i + j) % 9 === 0 ? 1 : 0))); }
    for (let j = 60; j < 83; j++) { img.px(x0 + pw - 4, j, Wd[4]); } // lit east lip of the sunk panel
  }
  for (const x of [15, 48, 81, 114]) { for (let j = 55; j < 86; j++) img.px(x, j, idx(Wd, 3 + (j % 7 === 0 ? 1 : 0))); img.px(x + 1, 55, Wd[5]); } // muntins
  // the carved bell of the castle on the centre panel (gilt on oak)
  bellG(img, 65, 63, G, 3);
  // ---- the tied-back curtains (before the posts so the posts stand in front)
  const curtain = (side) => { const sgn = side < 0 ? -1 : 1, edgeOut = side < 0 ? 13 : 117, ph = side < 0 ? 0.3 : 1.7;
    for (let j = 14; j < 106; j++) { const t = (j - 14) / 91; let inner = j < 66 ? 36 - 13 * Math.sin(Math.min(1, (j - 14) / 52) * Math.PI / 2) : 23 + (j - 66) * 0.2; if (j >= 66 && j < 70) inner = 23 + (j - 66) * 0.1;
      const x0 = side < 0 ? edgeOut : Math.round(130 - inner), x1 = side < 0 ? Math.round(inner) : edgeOut + 1; // left: [13, inner); right mirrored
      const ww = x1 - x0; if (ww <= 0) continue;
      for (let i = x0; i < x1; i++) { const u = (i - x0) / ww; let f = fold(u, Math.max(2.5, ww / 5.5), ph + j / 14), tt = 3 + tone(f); if (side < 0 ? i > x1 - 3 : i < x0 + 2) tt += 0; if ((side < 0 ? i === x1 - 1 : i === x0)) tt = side < 0 ? 1 : 4; if (j === 14 || j === 15) tt -= 1;
        img.px(i, j, idx(CP, tt)); }
      // the lit edge on the east of the right curtain's bundle, deep shadow on the west of the left
    }
    // the lining showing where the curtain is turned back: a pale-gold flash at the tie
    const tx = side < 0 ? 15 : 103, tw = 13; for (let i = tx; i < tx + tw; i++) { if (img.a(i, 66)) { img.px(i, 66, G[2]); img.px(i, 67, G[3]); img.px(i, 68, G[1]); } }
    // the tassel
    const tcx = side < 0 ? tx + tw - 4 : tx + 3; tassel(img, tcx, 69, G, 6);
    // the hem
    for (let i = (side < 0 ? 13 : 98); i < (side < 0 ? 33 : 118); i++) if (img.a(i, 105)) { img.px(i, 105, G[3]); img.px(i, 106, i % 2 ? G[2] : G[1]); } };
  curtain(-1); curtain(1);
  // ---- the bed: mattress and coverlet (28 high), pillows, the footrail
  // pillows against the headboard
  const pillow = (x, y, pw, ph) => { for (let i = 0; i < pw; i++) { const u = (i + 0.5) / pw, e = Math.abs(u * 2 - 1), top = Math.round(ph * 0.45 * Math.pow(e, 2.4)) + (i === 0 || i === pw - 1 ? 2 : 0);
      for (let j = top; j < ph; j++) { const v = (j - top) / (ph - top); let t = 2 + (u > 0.62 ? 1 : u < 0.2 ? -1 : 0) + (j === top ? 1 : 0) + (v > 0.9 ? -1 : 0); if (i === 0 || i === pw - 1) t -= 1; img.px(x + i, y + j, idx(Z.bone, t)); } }
    for (let j = 6; j < ph - 4; j++) { img.px(x + 4, y + j, Z.bone[1]); } // a soft crease
    tassel(img, x + pw - 2, y + ph - 4, G, 2); tassel(img, x + 1, y + ph - 4, G, 2); };
  pillow(33, 74, 28, 11); pillow(69, 74, 28, 11);
  // a bolster across the head, behind the pillows
  for (let j = 0; j < 4; j++) for (let i = 0; i < 70; i++) img.px(30 + i, 71 + j, idx(Z.bone, 2 + (j === 0 ? 1 : j === 3 ? -1 : 0) + (i > 60 ? 0 : 0) - (i < 2 || i > 67 ? 1 : 0)));
  // coverlet: oxblood quilt, rolled shoulders, a pale turn-down sheet along the top, gilt band and fringe at the foot
  for (let j = 84; j < 103; j++) for (let i = 15; i < 116; i++) { const sh = j < 87 ? (i < 15 + (87 - j) * 1.2 || i > 115 - (87 - j) * 1.2) : false; if (sh) continue; const f = fold((i - 15) / 101, 9, j / 11 * 0.6); let t = 3 + tone(f); if (j === 84) t += 1; if (j < 86 && i < 22) t -= 1; if (j > 88 && j < 97 && (((i + j) % 10 === 0) || ((i - j + 200) % 10 === 0))) t -= 1; img.px(i, j, idx(CP, t)); }
  for (let j = 84; j < 89; j++) for (let i = 18; i < 113; i++) { const u = (i - 18) / 95, t = 2 + (j === 84 ? 1 : 0) + (j === 88 ? -1 : 0) + (fold(u, 6) > 0.6 ? 1 : 0); if (j < 87 && (i < 15 + (87 - j) * 1.2 || i > 115 - (87 - j) * 1.2)) continue; img.px(i, j, idx(W, t === 3 ? 2 : t - 1)); }
  for (let i = 15; i < 116; i++) { img.px(i, 97, G[2]); img.px(i, 98, i % 8 < 4 ? G[3] : G[2]); img.px(i, 99, G[1]); } // the foot band
  // a bell in the foot band, centre
  bellG(img, 65, 91, G, 3);
  for (let i = 16; i < 115; i++) { img.px(i, 102, G[3]); if (i % 2 === 0) { img.px(i, 103, G[2]); } } // fringe
  for (let i = 15; i < 116; i++) { img.px(i, 100, idx(W, 2)); img.px(i, 101, idx(W, 1)); } // the mattress edge under the quilt
  // bed rail below the coverlet: oak with a moulding, tenoned into the posts
  block(img, 15, 104, 101, 6, Wd, 3); for (let i = 15; i < 116; i++) { img.px(i, 105, Wd[5]); img.px(i, 107, Wd[1]); }
  // the plinth under the rail, a valance base of dark oak down to the floor
  block(img, 15, 110, 101, 3, Wd, 2); img.hline(15, 115, 110, Wd[1]);
  // ---- posts last: the four posts (back two show only above the bed, the carved posts stand in front)
  bedPost(img, L, 11, F); bedPost(img, Rr, 11, F);
  // ---- the cornice (tester frame seen edge on) and the valance
  block(img, 5, 6, 120, 8, Wd, 3); for (let i = 7; i < 123; i += 4) { img.px(i, 11, Wd[1]); img.px(i + 1, 11, Wd[1]); img.px(i, 12, Wd[5]); } img.hline(5, 124, 6, Wd[5]); img.hline(5, 124, 7, Wd[4]);
  for (let i = 5; i < 125; i++) { img.px(i, 13, G[3]); img.px(i, 14, G[1]); }
  block(img, 4, 3, 122, 4, Wd, 2); for (let i = 4; i < 126; i += 6) { img.px(i, 4, Wd[4]); }
  // valance: scalloped oxblood hung from the cornice, gold-edged, a gilt bell on its middle, little bells at the points
  const vx = 7, vw = 116, sw = 14;
  for (let i = 0; i < vw; i++) { const u = (((i + 5) % sw) + 0.5) / sw - 0.5, hh = 12 + Math.round((1 - 4 * u * u) * 7);
    for (let j = 0; j < hh; j++) { const f = fold(i / vw, 16, 0.5); let t = 3 + tone(f) + (j < 2 ? -1 : 0); let c = idx(CP, t); if (j === hh - 1) c = G[3]; else if (j === hh - 2) c = G[2]; else if (j === hh - 5 && j > 7) c = idx(CP, t - 1);
      img.px(vx + i, 15 + j, c); } }
  // gilt tooling: a running scroll
  for (let i = 0; i < vw; i++) { const u = ((i % sw) + 0.5) / sw - 0.5; if (i % 2 === 0) img.px(vx + i, 21 + Math.round(Math.sin(i / 2.2) * 1.5), G[3]); }
  for (let k = -4; k <= 4; k++) { if (k === 0) continue; bellS(img, 65 + k * sw, 29, BR, 4); }
  bellG(img, 65, 21, G, 4); // the great bell at the centre
  // finials
  finial(img, L, -1 + 2); finial(img, Rr, 1);
  return { img: done(img) };
}


// ashlar painted only inside a polygon (a chimney breast, a tapering hood)
function ashlarIn(img, pts, o = {}) {
  const t = new Img(img.w, img.h), sh = new Shape(img.w, img.h); sh.poly(pts, 1); ashlar(t, 0, 0, img.w, img.h, o);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) img.px(x, y, t.get(x, y));
  return sh;
}
// a horizontal log of oak, bark banded, charred underside, the ends glowing
function log(img, x, y, w, h, o = {}) {
  beamH(img, x, y, w, h, Wd, o.b ?? 2);
  for (let i = 2; i < w - 2; i += 5 + ((i * 7) % 3)) img.px(x + i, y + 1, Wd[1]);
  for (let i = 1; i < w - 1; i++) img.px(x + i, y + h - 1, Wd[0]);
  for (let j = 1; j < h - 1; j++) { img.px(x, y + j, FL[1]); img.px(x + w - 1, y + j, FL[0]); }
  img.px(x, y + 1, FL[2]); img.px(x + w - 1, y + 1, FL[1]);
}

// a log seen end-on: bark ring, pale wood, growth rings, lit upper right; some burn red at the heart
function logEnd(img, cx, cy, r, k) { const burnt = k % 4 === 1;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    const l = (dx - dy) / (d * 1.41 + 0.01); let c;
    if (d > r - 1.1) c = idx(Wd, l > 0.2 ? 2 : 1); else if (burnt && d < 2.6) c = d < 1.4 ? FL[3] : FL[1]; else if (d > r - 2.2) c = idx(Wd, l > 0.3 ? 5 : 4); else if (d > r - 3.2) c = idx(Wd, 3); else c = idx(Wd, l > 0.3 ? 4 : 3);
    img.px(x, y, c); } }
function greatHearth() {
  const W0 = 192, H0 = 198, F = 194, hc = new Img(W0, H0); let img = hc;
  const cx = 96, ox0 = 50, ox1 = 142, ty = 146;             // opening 50..142 (92 wide), top 146, floor 192: 46 tall
  // ---- the chimney breast: ashlar in 8 px courses, tapering to the flue, cap corbelled out
  const breast = [[40, 135], [152, 135], [152, 128], [118, 58], [118, 10], [74, 10], [74, 58], [40, 128]];
  ashlarIn(img, [[40, 135], [152, 135], [152, 130], [118, 60], [118, 10], [74, 10], [74, 60], [40, 130]], { R: HL, b: 4, ch: 8, bw: 18, seed: 31 });
  // lit east edge of the breast and flue
  for (let y = 10; y < 135; y++) { let xe = -1; for (let x = 160; x >= 30; x--) if (img.a(x, y)) { xe = x; break; } if (xe > 0) { img.px(xe, y, idx(HL, 6)); img.px(xe - 1, y, idx(HL, 5)); } }
  // the flue cap: two corbelled courses and a drip
  block(img, 70, 4, 52, 7, HL, 5); block(img, 72, 0, 48, 5, HL, 4); for (let x = 72; x < 120; x += 8) img.px(x, 2, HL[2]);
  // ---- the heraldic panel on the breast: oak frame, oxblood field, a gilt bell (the household's), a hound at the foot
  block(img, 70, 84, 52, 40, Wd, 3); block(img, 73, 87, 46, 34, CP, 2);
  for (let j = 88; j < 120; j++) for (let i = 74; i < 118; i++) img.px(i, j, idx(CP, 2 + (fold((i - 74) / 44, 5) > 0.5 ? 1 : 0) + (j < 90 ? 1 : 0)));
  for (let i = 73; i < 119; i++) { img.px(i, 87, G[3]); img.px(i, 120, G[1]); } for (let j = 87; j < 121; j++) { img.px(73, j, G[2]); img.px(118, j, G[3]); }
  bellG(img, 96, 94, G, 3); for (let i = 84; i < 109; i++) { img.px(i, 108, G[2]); img.px(i, 109, G[3]); } 
  // ---- the mantel shelf (oak, carved on its face) and the lintel beam over the opening
  block(img, 34, 126, 124, 5, Wd, 4); for (let x = 36; x < 156; x += 6) { img.px(x, 129, Wd[1]); img.px(x + 1, 129, Wd[1]); } img.hline(34, 157, 126, Wd[5]);
  block(img, 38, 131, 116, 4, Wd, 2); for (let x = 40; x < 152; x += 4) { img.px(x, 133, Wd[4]); }
  // stone jambs and the oak lintel with a gilt bell boss and stop-chamfers
  ashlar(img, 36, 135, 14, 59, { R: HL, b: 4, ch: 8, bw: 14, seed: 7 }); ashlar(img, 142, 135, 14, 59, { R: HL, b: 4, ch: 8, bw: 14, seed: 8 });
  for (let y = 135; y < 194; y++) { img.px(36, y, HL[2]); img.px(155, y, HL[6]); img.px(154, y, HL[5]); }
  block(img, 34, 138, 124, 9, Wd, 3); for (let x = 36; x < 156; x++) { img.px(x, 139, Wd[5]); if (x % 5 === 0) img.px(x, 143, Wd[1]); } for (let x = 36; x < 156; x++) img.px(x, 146, Wd[1]);
  bellG(img, 96, 138, G, 3);   // the boss (drawn over the beam)
  nail(img, 44, 141); nail(img, 146, 141);
  // corbels under the lintel ends (stone brackets)
  for (const [x, s] of [[48, 1], [138, -1]]) { for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - j; i++) img.px(x + (s > 0 ? i : -i + 3), 147 + j, idx(HL, 4 - (j > 2 ? 1 : 0) + (i === 0 ? -1 : 0))); }
  // ---- the firebox: back wall, heat glow in hard bands, sooty courses
  ashlar(img, ox0, ty, ox1 - ox0, 46, { R: HL, b: 1, ch: 7, bw: 14, seed: 12 });
  for (let y = 147; y < 192; y++) for (let x = ox0; x < ox1; x++) { const d = Math.hypot((x - 96) / 40, (y - 190) / 36); let c = null; if (d < 0.55) c = FL[0]; else if (d < 0.85) c = ((x + y) % 2 === 0 && d > 0.7) ? idx(CP, 1) : idx(CP, 1); else if (d < 1.1 && (x + y * 2) % 3 === 0) c = idx(CP, 0); if (c !== null) img.px(x, y, c); }
  for (let y = 150; y < 190; y += 7) for (let x = ox0; x < ox1; x++) if (img.get(x, y) === HL[1] || img.get(x, y) === HL[0]) { /* course joints kept */ }
  for (let y = 147; y < 192; y++) { img.px(ox0, y, HL[0]); img.px(ox1 - 1, y, HL[0]); }
  // the hearthstone: a long slab laid across the sill, lit on top
  block(img, 38, 190, 116, 5, St, 4); img.hline(38, 153, 190, St[5]); for (let x = 38; x < 154; x++) img.px(x, 194, St[1]);
  // ---- the fire burns live (src/hearths.js propFires), behind the irons: the logs on the andirons, the spit and its roast,
  // the crane and its pot, the log basket and the fire irons are a piece of their own (great_hearth_irons), set in front
  // of the flames
  const front = new Img(W0, H0); img = front;
  const dog = (x) => { block(img, x, 156, 5, 34, I, 3); for (const y of [158, 163, 168]) { img.px(x - 2, y, I[4]); img.px(x - 1, y, I[4]); img.px(x - 1, y + 1, I[2]); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const u = (i - 1.5) / 2, v = (j - 1.5) / 2; if (u * u + v * v < 1.2) img.px(x + i, 152 + j, idx(I, 4 + (i > 1 ? 1 : 0) - (j > 2 ? 1 : 0))); }
    block(img, x - 3, 188, 11, 3, I, 3); };
  dog(58); dog(100);
  for (let k = 0; k < 8; k++) logEnd(img, 66 + k * 9, 186, 4.5, k);
  for (let k = 1; k < 5; k++) logEnd(img, 75 + k * 9, 179, 4.5, k + 3);
  coals(img, 58, 138, 189);
  // the spit on the dogs' hooks, a haunch of mutton on it, the crank at the end
  rod(img, 52, 160, 108, 160, I, 4, 2);
  { // a trussed fowl on the spit, 18 px long: breast up, tail at the west, two drumsticks tied at the east, a drip of fat below
    const sh = new Shape(W0, H0); sh.ell(79, 159, 8.5, 5.5, 1); sh.ell(88, 163, 3, 2.5, 2); sh.ell(70, 157, 2.2, 2, 3);
    render(img, sh, { 1: ba(Lt, 4), 2: ba(Lt, 4), 3: ba(Lt, 4) });
    for (let i = 73; i < 85; i += 3) img.px(i, 155 + ((i / 3) | 0) % 2, Lt[5]);
    for (let i = 74; i < 86; i += 4) img.px(i, 162, Lt[2]);
    img.hline(76, 84, 160, Lt[3]);                                   // the wing folded against the side
    for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) img.px(90 + i, 164 + j, idx(Z.bone, 2 + (i > 0 ? 1 : 0) - (j > 1 ? 1 : 0)));
    img.px(87, 160, Wd[3]); img.px(87, 161, Wd[2]);                  // the string
    img.px(80, 167, FL[2]); img.px(80, 169, FL[1]); }
  rod(img, 108, 160, 111, 169, I, 4, 2); block(img, 108, 168, 6, 3, I, 4);
  // the crane on the right jamb: post with straps, arm, strut, chain; the cauldron hung from it
  block(img, 138, 148, 3, 44, I, 3); rivets(img, [[138, 152], [138, 184]]); block(img, 135, 148, 8, 3, I, 3); block(img, 135, 186, 8, 3, I, 3);
  rod(img, 138, 153, 113, 153, I, 4, 3);
  rod(img, 138, 178, 128, 155, I, 3, 2);
  chainV(img, 114, 155, 164, I);
  turned(img, 114, [[164, 6.5], [166, 8], [169, 9], [173, 8.5], [176, 6.5], [178, 4]], I, 3);
  for (let x = 107; x < 122; x++) { img.px(x, 164, I[5]); img.px(x, 165, I[1]); }
  rod(img, 106, 165, 114, 159, I, 4, 1); rod(img, 122, 165, 114, 159, I, 4, 1);
  // a pot of something dark and slow, a crust at the lip (a lit sliver)
  for (let x = 108; x < 121; x++) img.px(x, 166, DP[1]);
  // ---- the left: a basket of split logs; the right: a stand of fire irons
  { const bx0 = 4, by = 180;
    woven(img, bx0, by, 24, 14, Lt, 3, { cw: 4, rh: 2 }); hoop(img, by, bx0, bx0 + 24, Wd, 3, 2); hoop(img, by + 12, bx0, bx0 + 24, Wd, 3, 2);
    for (let k = 0; k < 3; k++) logEnd(img, bx0 + 5 + k * 7, by - 2, 3.6, k + 2);
    for (let k = 0; k < 2; k++) logEnd(img, bx0 + 9 + k * 7, by - 8, 3.6, k + 6);
    rod(img, bx0 + 2, by + 1, bx0 + 3, by - 12, Wd, 3, 2); rod(img, bx0 + 22, by + 1, bx0 + 21, by - 12, Wd, 3, 2); }   // the stakes the withy handle is bound to
  { const sx = 168; block(img, sx - 6, F - 3, 14, 3, I, 3); block(img, sx, 156, 3, 38, I, 3); block(img, sx - 7, 156, 18, 2, I, 4);
    for (const dx of [-5, 8]) { img.px(sx + dx, 158, I[4]); img.px(sx + dx, 159, I[2]); }
    img.px(sx + 1, 158, I[4]); img.px(sx + 1, 159, I[2]);
    rod(img, sx - 5, 160, sx - 5, 187, I, 3, 1); for (let i = 0; i < 3; i++) img.px(sx - 6 + (i % 2) * 2, 188 + 0, I[4]);          // poker with a loop grip
    for (const [dx, c] of [[-6, 4], [-4, 3]]) img.px(sx + dx, 186, I[c]);
    rod(img, sx + 1, 160, sx + 1, 184, I, 3, 1); rod(img, sx + 3, 160, sx + 2, 184, I, 3, 1);               // tongs
    rod(img, sx + 8, 160, sx + 8, 180, I, 3, 1); block(img, sx + 6, 180, 5, 6, I, 3); }                   // shovel
  return { img: hc, front };
}


// ---- small feast furniture, all real size (a goblet 6 px, a candle 7 + flame, a jug 9)
function goblet(img, x, yb, R = G) { img.px(x + 1, yb - 1, R[3]); img.px(x + 2, yb - 1, R[2]); img.px(x + 1, yb - 2, R[3]); for (let j = 0; j < 3; j++) { img.px(x, yb - 6 + j, idx(R, 3 - (j === 2 ? 1 : 0))); img.px(x + 1, yb - 6 + j, idx(R, 4)); img.px(x + 2, yb - 6 + j, idx(R, 3 + (j === 0 ? 0 : 0))); img.px(x + 3, yb - 6 + j, idx(R, 2)); } img.px(x + 1, yb - 4, E.carpet[2]); img.px(x + 2, yb - 4, E.carpet[1]); img.hline(x, x + 3, yb - 1, R[1]); img.px(x + 1, yb - 1, R[3]); }
function plates(img, x, yb, w, n, R = PEW) { for (let k = 0; k < n; k++) { const y = yb - 1 - k * 2; for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, 3 + (i > w * 0.6 ? 1 : 0) - (i < 2 ? 1 : 0))); for (let i = 1; i < w - 1; i++) img.px(x + i, y + 1 > yb - 1 ? yb - 1 : y + 1, idx(R, 1)); img.px(x, y - 1, R[3]); img.px(x + w - 1, y - 1, R[4]); } }
function platter(img, x, yb, w, R = PEW) { for (let i = 0; i < w; i++) { img.px(x + i, yb - 2, idx(R, 4 - (i < 2 ? 1 : 0))); img.px(x + i, yb - 1, idx(R, i > 1 && i < w - 2 ? 1 : 2)); } img.px(x, yb - 3, R[3]); img.px(x + w - 1, yb - 3, R[4]); }
function candelabrum(img, cx, yb, flames) { // gilt: foot, turned stem, three arms, three candles
  block(img, cx - 3, yb - 3, 7, 3, G, 3); block(img, cx - 1, yb - 12, 3, 9, G, 3); img.px(cx, yb - 7, G[5]); block(img, cx - 2, yb - 8, 5, 1, G, 4);
  for (const dx of [-5, 5]) { for (let i = 0; i < 5; i++) img.px(cx + (dx > 0 ? i : -i), yb - 13 + (i > 3 ? 0 : 0) , G[3]); img.vline(cx + dx, yb - 13, yb - 10, G[3]); }
  img.hline(cx - 5, cx + 5, yb - 13, G[3]); img.hline(cx - 5, cx + 5, yb - 14, G[4]);
  for (const dx of [-5, 0, 5]) { const y0 = yb - 14; img.px(cx + dx - 1, y0, G[2]); img.px(cx + dx + 1, y0, G[3]); for (let j = 1; j <= 7; j++) { img.px(cx + dx, y0 - j, W[2]); img.px(cx + dx + 1, y0 - j, W[1]); img.px(cx + dx - 1, y0 - j, W[1]); } img.px(cx + dx, y0 - 8, E.iron[2]); flames.push([cx + dx, y0 - 10]); } }
function jug(img, cx, yb) { turned(img, cx, [[yb - 10, 2], [yb - 9, 2.5], [yb - 7, 3], [yb - 4, 3.5], [yb - 2, 3.5], [yb, 3]], PEW, 3); img.px(cx - 2, yb - 10, PEW[4]); for (let j = 0; j < 5; j++) img.px(cx + 4, yb - 8 + j, PEW[2 + (j % 2)]); img.px(cx + 3, yb - 9, PEW[3]); img.px(cx + 3, yb - 4, PEW[3]); }
function loaf(img, cx, yb, w = 8, h = 5) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h; if (u * u + (1 - v) * (1 - v) * 1.0 > 1.05 && v < 0.6) continue; img.px(cx - (w >> 1) + i, yb - h + j, idx(Z.rust, 2 + (u > 0.3 ? 1 : 0) + (j < 2 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } img.px(cx - 1, yb - h + 1, Z.rust[1]); img.px(cx + 1, yb - h + 2, Z.rust[1]); }
function roastFowl(img, cx, yb) { platter(img, cx - 10, yb, 20); const sh = new Shape(img.w, img.h); sh.ell(cx, yb - 6, 8, 4.5, 1); sh.poly([[cx + 6, yb - 7], [cx + 10, yb - 10], [cx + 11, yb - 8], [cx + 9, yb - 5]], 2); render(img, sh, { 1: ba(Lt, 4), 2: ba(Lt, 4) }); img.px(cx - 7, yb - 4, Z.bone[2]); img.px(cx - 8, yb - 4, Z.bone[3]); img.px(cx - 6, yb - 3, Z.bone[2]); }
function boarHead(img, cx, yb) { platter(img, cx - 11, yb, 22); const sh = new Shape(img.w, img.h); sh.poly([[cx - 8, yb - 3], [cx - 7, yb - 10], [cx - 2, yb - 12], [cx + 4, yb - 11], [cx + 10, yb - 7], [cx + 11, yb - 4], [cx + 8, yb - 3]], 1); render(img, sh, { 1: ba(Lt, 4) });
  img.px(cx + 8, yb - 6, Z.bone[3]); img.px(cx + 9, yb - 7, Z.bone[3]); img.px(cx + 3, yb - 8, E.deep[0]); img.px(cx - 3, yb - 11, Lt[2]); img.px(cx - 4, yb - 12, Lt[3]); img.px(cx - 1, yb - 13, Lt[3]); img.px(cx - 2, yb - 12, Lt[2]);
  img.px(cx + 11, yb - 6, E.carpet[3]); /* an apple in the mouth */ img.px(cx + 12, yb - 6, E.carpet[4]); img.px(cx + 11, yb - 5, E.carpet[2]); img.px(cx + 12, yb - 5, E.carpet[3]); }
function cloche(img, cx, yb) { platter(img, cx - 7, yb, 14); for (let j = 0; j < 7; j++) { const hw = Math.round(6 * Math.sqrt(Math.max(0, 1 - Math.pow((j - 6) / 7, 2)))) ; for (let i = -hw; i <= hw; i++) img.px(cx + i, yb - 3 - (6 - j), idx(PEW, 2 + (i > hw * 0.3 ? 1 : i < -hw * 0.5 ? -1 : 0))); } img.px(cx, yb - 11, PEW[5]); img.px(cx - 1, yb - 10, PEW[3]); img.px(cx + 1, yb - 10, PEW[4]); }
function fruitBowl(img, cx, yb) { for (let i = -5; i <= 5; i++) { img.px(cx + i, yb - 4, idx(BR, i > 1 ? 5 : 4)); } for (let j = 1; j < 4; j++) for (let i = -5 + j; i <= 5 - j; i++) img.px(cx + i, yb - 4 + j, idx(BR, 3 + (i > 1 ? 1 : 0) - (j === 3 ? 1 : 0))); img.hline(cx - 2, cx + 2, yb, BR[2]);
  for (const [dx, dy, c] of [[-3, 0, 3], [0, 1, 4], [3, 0, 3], [-1, 3, 4], [2, 3, 2]]) { img.px(cx + dx, yb - 7 + dy, E.carpet[c]); img.px(cx + dx + 1, yb - 7 + dy, E.carpet[c + 1 > 5 ? 5 : c + 1]); img.px(cx + dx, yb - 6 + dy, E.carpet[c - 1]); img.px(cx + dx + 1, yb - 6 + dy, E.carpet[c]); } img.px(cx - 2, yb - 8, E.leaf[2]); }

function refectory() {
  const w = 224, h = 114, F = 112, img = new Img(w, h), flames = [], CX = 111;
  // ---- the cloth of estate behind the high chair: a tester board, pelmet, and the hanging, braid-edged, with the house bell
  block(img, 62, 4, 98, 7, Wd, 3); for (let i = 64; i < 158; i += 5) { img.px(i, 8, Wd[1]); img.px(i + 1, 8, Wd[1]); } for (let i = 62; i < 160; i++) { img.px(i, 10, G[3]); }
  for (let i = 0; i < 90; i++) { const u = ((i + 4) % 10 + 0.5) / 10 - 0.5, hh = 8 + Math.round((1 - 4 * u * u) * 4); for (let j = 0; j < hh; j++) { const f = fold(i / 90, 10, 0.4); img.px(66 + i, 11 + j, j === hh - 1 ? G[3] : j === hh - 2 ? G[2] : idx(CP, 2 + tone(f))); } }
  for (let j = 24; j < 70; j++) for (let i = 70; i < 152; i++) { const f = fold((i - 70) / 82, 11, 0.3 * Math.sin(j / 9)); let t = 1 + (f > 0.55 ? 1 : f < -0.4 ? -1 : 0); if (i < 73 || i > 148) { img.px(i, j, G[j % 4 < 2 ? 2 : 3]); continue; } img.px(i, j, idx(CP, t)); }
  for (let i = 70; i < 152; i++) { img.px(i, 69, G[3]); if (i % 2 === 0) img.px(i, 70, G[2]); }
  // ---- the high chair, seen from the front, behind the table: carved oak with a studded leather back and gilt finials
  const cx0 = 99, cx1 = 119; // stile left edges
  // seat and legs show in the gap between the benches; the back rises over the table
  for (const x of [cx0, cx1]) { block(img, x, 34, 5, 80, Wd, 3); for (let j = 34; j < 112; j++) { if (j > 78 && (j % 9 === 0)) img.px(x + 1, j, Wd[1]); } }
  // chair back: top rail with a scrolled crest, a leather panel studded with gilt, a lower rail
  block(img, 99, 40, 25, 6, Wd, 4); for (let i = 101; i < 122; i += 3) { img.px(i, 42, Wd[2]); img.px(i + 1, 43, Wd[5]); }
  for (let i = 100; i < 123; i++) img.px(i, 39, Wd[5]);
  // crest: a half-round with a carved bell boss, lifting between the stiles
  for (let j = 0; j < 6; j++) for (let i = 0; i < 17 - j * 2; i++) { const x = 103 + j + i; img.px(x, 39 - j, idx(Wd, 4 + (i > 12 - j * 2 ? 1 : 0) - (j === 5 ? 0 : 0) + (j === 0 ? 1 : 0))); }
  bellG(img, 111, 29, G, 3);
  for (const x of [cx0 + 1, cx1 + 3]) { for (let j = 0; j < 6; j++) { const hw = j < 2 ? 1 : j < 5 ? 2 : 1; for (let i = -hw; i <= hw; i++) img.px(x + i + 0, 28 + j, idx(G, 3 + (i > 0 ? 1 : -1) + (j === 1 ? 1 : 0))); } }
  for (let j = 46; j < 76; j++) for (let i = 104; i < 119; i++) { const f = fold((i - 104) / 15, 3); let t = 3 + (i > 114 ? 1 : i < 106 ? -1 : 0); if (j % 5 === 0) t -= 1; img.px(i, j, idx(Lt, t - 1)); }
  for (let j = 47; j < 76; j += 4) { img.px(105, j, G[4]); img.px(117, j, G[3]); } for (let i = 107; i < 116; i += 4) { img.px(i, 47, G[3]); }
  bellG(img, 111, 55, G, 3);
  // seat, cushion and rail below the table
  block(img, 98, 92, 28, 5, Wd, 3); for (let i = 100; i < 124; i += 4) img.px(i, 94, Wd[1]);
  for (let j = 87; j < 92; j++) for (let i = 99; i < 125; i++) { if ((j === 87 && (i < 101 || i > 122))) continue; img.px(i, j, idx(CP, 3 + (i > 120 ? 1 : 0) + (j === 87 ? 1 : 0) - (j === 91 ? 1 : 0) - (i < 101 ? 1 : 0))); }
  tassel(img, 100, 91, G, 4); tassel(img, 123, 91, G, 4);
  // front legs: turned, with a stretcher and a footrail
  const leg = (cx, y0, y1, hw = 2.5) => { const sh = new Shape(w, h); const H = y1 - y0; sh.turn(cx, [[y0, 2], [y0 + 2, 3], [y0 + 4, 2], [y0 + H * 0.35, 2.5], [y0 + H * 0.4, 3], [y0 + H * 0.5, 2.5], [y1 - 4, 2.5], [y1 - 2, 3], [y1, 3]], 1); render(img, sh, { 1: cy(Wd, 3) }); };
  leg(102, 97, F); leg(122, 97, F); block(img, 100, 104, 25, 3, Wd, 3); img.hline(100, 124, 104, Wd[5]);
  block(img, 98, 108, 29, 3, Wd, 2);
  // ---- the table: top slab, the carved frieze, four turned legs (the two ends show), a long stretcher
  const tl = 4, tr = 218, ty = 74;
  // corner legs (cup-and-cover) and the rail between
  const bulb = (cx) => { const sh = new Shape(w, h); sh.turn(cx, [[ty + 5, 4], [ty + 8, 4], [ty + 9, 3], [ty + 11, 3], [ty + 13, 5], [ty + 19, 5], [ty + 21, 3.5], [ty + 24, 3.5], [ty + 25, 3], [F - 14, 3], [F - 12, 4.5], [F - 8, 4.5], [F - 6, 3.5], [F - 3, 3.5], [F - 2, 4], [F, 4]], 1); render(img, sh, { 1: cy(Wd, 3) });
    for (const y of [ty + 12, F - 13]) for (let i = -3; i < 3; i++) img.px(cx + i, y, idx(G, 3 + (i > 0 ? 1 : -1))); };
  bulb(9); bulb(213);
  // the long stretcher low between the end legs, pegged
  block(img, 13, F - 10, 197, 4, Wd, 2); for (let x = 14; x < 208; x += 8) img.px(x, F - 9, Wd[5]);
  // the top: oak boards, thick, lit edge, carved frieze below it
  block(img, tl, ty, tr - tl, 7, Wd, 4); for (let x = tl; x < tr; x++) { img.px(x, ty, Wd[5]); img.px(x, ty + 1, Wd[4]); if (x % 17 === 0) img.px(x, ty + 3, Wd[2]); img.px(x, ty + 6, Wd[1]); }
  block(img, tl + 8, ty + 7, tr - tl - 16, 6, Wd, 3); for (let x = tl + 10; x < tr - 12; x += 8) { for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const top = Math.abs(i - 2) > 1 && j < 1; if (!top) img.px(x + i, ty + 8 + j, idx(Wd, 1 + (i === 4 ? 1 : 0))); } img.px(x + 5, ty + 8, Wd[5]); }
  // ---- the linen: cloth over the near edge, folds, a gilt-hemmed border and the house bell at the centre; a bench of bell-work
  // (the cloth hangs in front of the frieze, short of the corner legs)
  for (let j = 0; j < 14; j++) for (let i = 14; i < 208; i++) { const sc = ((i % 15) + 0.5) / 15 - 0.5, hem = 11 + Math.round((1 - 4 * sc * sc) * 2); if (j >= hem) continue; const f = fold(i / 194, 22, 0.2); let t = 2 + tone(f) + (j < 2 ? 1 : 0); if (j === hem - 1) { img.px(i, ty + 7 + j, G[3]); continue; } if (j === hem - 2) { img.px(i, ty + 7 + j, G[2]); continue; } img.px(i, ty + 7 + j, idx(Z.bone, t)); }
  for (let i = 14; i < 208; i++) { img.px(i, ty + 7, Z.bone[3]); }
  // ---- the feast on the board (everything real size) ----
  const T = ty; // items stand on y = T
  goblet(img, 18, T); goblet(img, 24, T, PEW); plates(img, 32, T, 12, 3); jug(img, 54, T); roastFowl(img, 76, T); loaf(img, 92, T); 
  // beside the chair: candelabra
  candelabrum(img, 86, T, flames); candelabrum(img, 136, T, flames);
  cloche(img, 111, T);
  boarHead(img, 160, T); fruitBowl(img, 182, T); goblet(img, 194, T); goblet(img, 199, T, PEW); jug(img, 148, T); loaf(img, 122, T, 9, 5); plates(img, 100, T, 9, 2); plates(img, 124, T, 9, 2);
  // ---- the benches: planked seat, an apron rail, end standards cut with an arch, a stretcher
  const bench = (x, bw) => { const sy = F - 25;
    block(img, x, sy, bw, 4, Wd, 4); for (let i = x; i < x + bw; i++) { img.px(i, sy, Wd[5]); img.px(i, sy + 1, Wd[4]); img.px(i, sy + 3, Wd[1]); if ((i - x) % 14 === 9) img.px(i, sy + 1, Wd[3]); }
    block(img, x + 6, sy + 4, bw - 12, 3, Wd, 3); for (let i = x + 8; i < x + bw - 8; i += 6) img.px(i, sy + 5, Wd[1]);
    for (const sx of [x + 4, x + bw - 11]) { for (let j = 0; j < 21; j++) for (let i = 0; i < 7; i++) { let cut = false; const a = i - 3, jj = j - 10; if (j >= 8 && j < 21 && Math.abs(a) < 2.2 + (j < 11 ? -0.5 * (11 - j) * 0.3 : 0) && j > 10) cut = (Math.abs(a) < 3 && j > 10) && !(j === 20); if (j >= 17 && i >= 2 && i <= 4) cut = true; if (cut) continue; img.px(sx + i, sy + 4 + j > F - 1 ? F - 1 : sy + 4 + j, idx(Wd, 3 + (i === 0 ? -1 : i >= 5 ? 1 : 0))); }
      block(img, sx - 1, F - 3, 9, 3, Wd, 2); }
    block(img, x + 10, F - 14, bw - 20, 3, Wd, 2); for (let i = x + 12; i < x + bw - 12; i += 9) img.px(i, F - 13, Wd[5]); };
  bench(22, 68); bench(132, 68);
  return { img: done(img), flames };
}


// ---- carving: a sunken shape in oak, lit from the upper right (the sill and left cheek catch light, the top and right cheek are shaded)
function recess(img, hit, x0, y0, x1, y1, base = 1) {
  const m = (x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && hit(x, y);
  const want = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (m(x, y)) want.push([x, y]);
  for (const [x, y] of want) { let t = base; if (!m(x, y - 1)) t = base - 1; else if (!m(x, y + 1)) t = base + 3; else if (!m(x - 1, y)) t = base + 2; else if (!m(x + 1, y)) t = base - 1; img.px(x, y, idx(Wd, t)); }
}
// a raised panel (or sunken, by `sunk`) with a moulded frame and a linenfold field of vertical folds
function linenPanel(img, x, y, w, h, sunk = false) {
  block(img, x, y, w, h, Wd, 4, { hi: 1 });
  for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) { const per = 4, k = (i - 2) % per; let t = 3 + (k === 0 ? -1 : k === 1 ? 0 : k === 2 ? 1 : 0); const topc = Math.min(j - 2, h - 3 - j); if (topc < 2 && (i + j) % 2 === 0) t -= 1; if (j === 2) t -= 1; if (j === h - 3) t += 0; img.px(x + i, y + j, idx(Wd, t)); }
  for (let i = 2; i < w - 2; i++) { img.px(x + i, y + 2, Wd[1]); img.px(x + i, y + h - 3, Wd[1]); } // the scroll ends where the folds turn
  for (let j = 2; j < h - 2; j++) { img.px(x + 2, y + j, Wd[2]); img.px(x + w - 3, y + j, Wd[5]); }
}
// an arcaded panel: round-headed recess between two colonnettes with a rosette
function arcadePanel(img, x, y, w, h) {
  block(img, x, y, w, h, Wd, 4, { hi: 1 });
  const cx = x + (w - 1) / 2, r = (w - 8) / 2;
  recess(img, (X, Y) => { const u = X - cx; if (Math.abs(u) > r) return false; return Y >= y + 4 + r - Math.sqrt(Math.max(0, r * r - u * u)) * 1; }, x + 3, y + 3, x + w - 4, y + h - 4, 2);
  // a rosette in the head and a turned colonnette down each side
  for (const [dx, dy, c] of [[0, 0, 4], [-1, 0, 3], [1, 0, 3], [0, -1, 3], [0, 1, 3]]) img.px(Math.round(cx) + dx, y + 9 + dy, G[c]);
  for (const sx of [x + 4, x + w - 6]) for (let j = y + 12; j < y + h - 6; j++) { img.px(sx, j, Wd[3 + (j % 6 === 0 ? 1 : 0)]); img.px(sx + 1, j, Wd[5]); }
  for (let j = y + 12; j < y + h - 6; j += 5) { const px = Math.round(cx); img.px(px, j, Wd[3]); }
}
function quatrefoil(img, cx, cy, r = 8) { const o = r * 0.5, rr = r * 0.52;
  recess(img, (x, y) => { for (const [dx, dy] of [[o, 0], [-o, 0], [0, o], [0, -o]]) if (Math.hypot(x + 0.5 - cx - dx, y + 0.5 - cy - dy) <= rr) return true; return Math.abs(x + 0.5 - cx) + Math.abs(y + 0.5 - cy) <= o * 1.1; }, Math.floor(cx - r - 1), Math.floor(cy - r - 1), Math.ceil(cx + r), Math.ceil(cy + r), 1);
  for (const [dx, dy] of [[0, 0]]) { img.px(Math.round(cx) - 1, Math.round(cy) - 1, G[4]); img.px(Math.round(cx), Math.round(cy) - 1, G[3]); img.px(Math.round(cx) - 1, Math.round(cy), G[3]); img.px(Math.round(cx), Math.round(cy), G[2]); } }
// a scrolling vine frieze along a rail: a wavy gilt-lit stem with leaf pairs
function vine(img, x0, x1, y, h = 6) { for (let x = x0; x < x1; x++) { const wave = Math.round(Math.sin((x - x0) / 4.5) * (h / 2 - 1)); const yy = y + (h >> 1) + wave; img.px(x, yy, Wd[5]); img.px(x, yy + 1, Wd[1]); if ((x - x0) % 9 === 4) { img.px(x, yy - 1, Wd[4]); img.px(x + 1, yy - 2, Wd[5]); img.px(x - 1, yy + 2, Wd[1]); img.px(x, yy + 2, Wd[2]); } } }
// an ogee console bracket under a beam: head top y0, tail down to y1; x is the centre
function bracket(img, cx, y0, y1, hw = 5) {
  const sh = new Shape(img.w, img.h), H = y1 - y0; for (let j = 0; j <= H; j++) { const f = j / H, ww = hw * (1 - f * f * 0.95) + 0.5 * f; sh.rect(Math.round(cx - ww), y0 + j, Math.round(ww * 2), 1, 1); }
  render(img, sh, { 1: cy(Wd, 3) }); for (let j = 1; j < H - 2; j += 3) img.px(cx - 1 + (j % 2), y0 + j, Wd[1]);
  img.px(cx, y0 + H - 1, G[3]); img.px(cx, y0 + H, G[2]); }

function gallerScreen() {
  const w = 224, h = 162, F = 158, img = new Img(w, h), cx = 111.5;
  const posts = [[10, 9], [81, 9], [134, 9], [205, 9]];
  // ---- the doorway: dark passage seen through the screen; a four-centred head, 44 wide, 72 high
  const dl = 90, dr = 134; // opening [dl, dr)
  const archTop = F - 72, spring = F - 60;
  const inOpen = (x, y) => { if (x < dl || x >= dr) return false; if (y >= spring) return true; const u = (x + 0.5 - (dl + dr) / 2) / ((dr - dl) / 2); const top = spring - (spring - archTop) * Math.sqrt(Math.max(0, 1 - u * u)) * 1.0; return y >= top; };
  // ---- the screen proper: bays, posts, rails
  // base plinth and lower panels, mid rail, upper arcaded panels, top rail with the vine, door head and spandrels
  block(img, 10, F - 5, 204, 5, Wd, 3); for (let x = 12; x < 214; x += 7) img.px(x, F - 3, Wd[1]);
  block(img, 10, F - 40, 204, 4, Wd, 4); for (let x = 10; x < 214; x++) { img.px(x, F - 40, Wd[5]); img.px(x, F - 37, Wd[1]); }
  block(img, 10, F - 84, 204, 8, Wd, 3); for (let x = 10; x < 214; x++) { img.px(x, F - 84, Wd[5]); img.px(x, F - 77, Wd[1]); } vine(img, 11, 213, F - 83, 6);
  for (const bx0 of [19, 143]) { // each bay: two lower linenfold panels, two upper arcaded panels
    for (const k of [0, 1]) linenPanel(img, bx0 + 1 + k * 31, F - 36, 29, 32); // lower
    for (const k of [0, 1]) arcadePanel(img, bx0 + 1 + k * 31, F - 76, 29, 35); // upper
    block(img, bx0, F - 80, 62, 4, Wd, 3);
  }
  // the door head: a solid header carved with a vine, the arch cut into it, spandrels with gilt rosettes
  block(img, 90, F - 80, 44, 8, Wd, 3);
  for (let y = F - 80; y < F - 40; y++) for (let x = 90; x < 134; x++) if (!inOpen(x, y) && y > F - 74) img.px(x, y, idx(Wd, 3));
  // jambs: wide stiles beside the opening, which are the posts; spandrel carving
  for (const sp of [[90, 1], [123, -1]]) { /* spandrel recess */ recess(img, (x, y) => !inOpen(x, y), sp[0], F - 74, sp[0] + 10, F - 60, 1); img.px(sp[0] + 5, F - 66, G[4]); img.px(sp[0] + 4, F - 66, G[3]); img.px(sp[0] + 5, F - 65, G[3]); img.px(sp[0] + 6, F - 66, G[2]); }
  // the passage: a dim far wall of two tones (courses, a lit flagged floor), a half-open door leaf on the left hinge, a lintel shadow
  for (let y = F - 74; y < F; y++) for (let x = dl; x < dr; x++) if (inOpen(x, y)) {
    let c; const ty = F - 74;
    if (y > F - 7) c = (y - (F - 7)) % 3 === 0 ? idx(HL, 2) : idx(HL, 3);                                   // flagged floor, a little lit
    else { c = idx(HL, 2); if ((y - ty) % 8 === 0) c = idx(HL, 1); else if ((x * 3 + Math.floor((y - ty) / 8) * 11) % 17 === 0) c = idx(HL, 1); if (x > dl + 28) c = idx(HL, 3 - (((y - ty) % 8 === 0) ? 1 : 0)); }
    // the leaf: hinged at the west jamb, swung in, so its free edge is farther and shorter
    const lw = 15, fx = x - dl;
    if (fx < lw) { const topL = archTop + 2 + fx * 0.55, botL = F - 4 - fx * 0.45; if (y >= topL && y < botL) { const plank = fx % 5; c = idx(Wd, 2 + (plank === 0 ? -1 : 0) + (fx === lw - 1 ? 2 : 0)); if (y > topL + 6 && y < topL + 9) c = I[3]; if (y > botL - 11 && y < botL - 8) c = I[3]; if (fx === lw - 2) c = idx(Wd, 1); } else if (y >= botL && fx < lw) c = idx(HL, 1); }
    if (y - archTop < 7) c = idx(E.deep, 0 + ((y - archTop) > 3 ? 1 : 0));                                      // lintel shadow
    if (!inOpen(x, y - 1) || !inOpen(x, y - 2)) c = Wd[2]; else if (!inOpen(x - 1, y) || !inOpen(x - 2, y)) c = Wd[1]; else if (!inOpen(x + 1, y)) c = Wd[4];
    img.px(x, y, c); }
  // the sill
  block(img, dl, F - 3, dr - dl, 3, St, 4);
  // the posts: fluted pilasters with a gilt-ringed capital and a turned base
  for (const [px, pw] of posts) { postV(img, px, F - 84, pw, 84, Wd, 3); for (let j = F - 80; j < F - 8; j++) { img.px(px + 2, j, Wd[1]); img.px(px + 5, j, Wd[2]); img.px(px + 6, j, Wd[5]); }
    block(img, px - 1, F - 90, pw + 2, 6, Wd, 4); for (let i = px - 1; i < px + pw + 1; i++) { img.px(i, F - 88, G[3]); } block(img, px - 1, F - 10, pw + 2, 6, Wd, 3); for (let i = px - 1; i < px + pw + 1; i++) img.px(i, F - 8, Wd[1]); }
  // ---- the gallery: the carrying beam (a bressummer) with a moulded face, brackets and pendants beneath
  const gy = F - 98;           // top of the beam
  block(img, 2, gy, 220, 12, Wd, 3); for (let x = 2; x < 222; x++) { img.px(x, gy, Wd[5]); img.px(x, gy + 1, Wd[4]); img.px(x, gy + 5, Wd[1]); img.px(x, gy + 6, Wd[2]); img.px(x, gy + 10, Wd[1]); if (x % 6 < 3) img.px(x, gy + 8, Wd[4]); }
  for (let x = 2; x < 222; x++) { img.px(x, gy + 3, G[2]); }
  for (const px of [14.5, 85.5, 138.5, 209.5]) bracket(img, Math.round(px), gy + 12, gy + 26, 6);
  for (const px of [50, 174]) bracket(img, px, gy + 12, gy + 21, 5);
  for (const px of [4, 220]) { block(img, px - 2, gy + 12, 5, 4, Wd, 3); for (let j = 0; j < 6; j++) { const hw = j < 2 ? 1 : j < 5 ? 2 : 1; for (let i = -hw; i <= hw; i++) img.px(px + i, gy + 16 + j, idx(G, 3 + (i > 0 ? 1 : -1) + (j === 1 ? 1 : 0))); } }
  // ---- the parapet: five panels between pilasters under a handrail
  const py0 = gy - 38, py1 = gy; // y 24..62 region
  const pil = (k) => 6 + 41 * k;
  block(img, 6, py0, 211, py1 - py0, Wd, 3);
  for (let k = 0; k < 5; k++) { const x0 = pil(k) + 6, pw = 35, y0 = py0 + 3, ph = py1 - py0 - 6;
    block(img, x0, y0, pw, ph, Wd, 4, { hi: 1 });
    recess(img, (X, Y) => X >= x0 + 3 && X < x0 + pw - 3 && Y >= y0 + 3 && Y < y0 + ph - 3, x0 + 3, y0 + 3, x0 + pw - 3, y0 + ph - 3, 2);
    if (k === 2) { // the shield of the household: oxblood, a gilt bell, a chief in gold
      const sx = x0 + 9, sy = y0 + 6; for (let j = 0; j < 24; j++) { const hw = j < 16 ? 8 : Math.round(8 * Math.sqrt(1 - (j - 16) * (j - 16) / 64)); for (let i = -hw; i < hw; i++) { const u = i + hw; img.px(sx + 8 + i, sy + j, j < 4 ? idx(G, 3 + (i > 2 ? 1 : 0)) : j === 23 ? CP[1] : idx(CP, 3 + (i > 3 ? 1 : i < -4 ? -1 : 0))); } }
      for (let j = 0; j < 24; j++) { const hw = j < 16 ? 8 : Math.round(8 * Math.sqrt(1 - (j - 16) * (j - 16) / 64)); img.px(sx + 8 - hw, sy + j, G[2]); img.px(sx + 8 + hw - 1, sy + j, G[4]); } for (let i = -8; i < 8; i++) img.px(sx + 8 + i, sy, G[4]);
      bellG(img, sx + 8, sy + 7, G, 3);
    } else quatrefoil(img, x0 + pw / 2, (py0 + py1) / 2, 9);
    // pilaster to the left of the panel
    postV(img, pil(k), py0, 6, py1 - py0, Wd, 3); }
  postV(img, pil(5), py0, 6, py1 - py0, Wd, 3);
  // handrail: a rounded rail on a plinth, newel finials on every pilaster
  block(img, 2, py0 - 3, 220, 3, Wd, 4); beamH(img, 2, py0 - 8, 220, 6, Wd, 3); for (let x = 2; x < 222; x++) img.px(x, py0 - 8, Wd[5]);
  for (let k = 0; k < 6; k++) { const nx = pil(k) + 3; for (let j = 0; j < 8; j++) { const hw = j < 2 ? 1 : j < 6 ? 2 : 1; for (let i = -hw; i <= hw; i++) img.px(nx + i, py0 - 16 + j, idx(G, 3 + (i > 0 ? 1 : -1) + (j === 2 ? 1 : 0) - (j === 7 ? 1 : 0))); } img.px(nx, py0 - 17, G[4]); }
  // candles in iron pricket-sconces on the two posts either side of the doorway (real candles in holders), flames about 70 to 90 over the floor
  const flames = [];
  for (const px of [85, 138]) { const y = F - 62; block(img, px - 2, y, 5, 3, I, 3); block(img, px - 3, y + 3, 7, 2, I, 4); img.px(px - 4, y + 2, I[4]); img.px(px + 4, y + 2, I[3]); for (let j = 1; j <= 8; j++) { img.px(px, y - j, W[2]); img.px(px + 1, y - j, W[1]); img.px(px - 1, y - j, W[1]); } img.px(px, y - 9, E.iron[2]); flames.push([px, y - 11]); }
  bellS(img, 111, F - 80, G, 4);
  return { img: done(img), flames };
}


// ---- the war table
function pawn(img, cx, yb, R, b = 3) { turned(img, cx, [[yb - 8, 1.5], [yb - 6, 2], [yb - 5, 1.2], [yb - 3, 1.5], [yb - 1, 2.5], [yb, 2.5]], R, b); img.px(cx - 1, yb - 8, idx(R, b + 2)); }
function pin(img, x, y, c) { img.px(x, y, c); img.px(x + 1, y, idx([0], 0) && c); img.px(x, y + 1, c - 0); }
function drawMap(img, x0, y0, w, h) {
  // parchment, a darker margin, creases that fold it in four, a lit top edge
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 2; if (i === 0 || j === h - 1) t = 1; else if (i === w - 1 || j === 0) t = 2; const cr = (i === (w >> 1) || j === (h >> 1)); if (cr && i > 1 && j > 1 && i < w - 2 && j < h - 2) t = 1; img.px(x0 + i, y0 + j, idx(W, t)); }
  for (let i = 2; i < w - 2; i++) { img.px(x0 + i, y0 + 2, W[0]); img.px(x0 + i, y0 + h - 3, W[0]); } for (let j = 2; j < h - 2; j++) { img.px(x0 + 2, y0 + j, W[0]); img.px(x0 + w - 3, y0 + j, W[0]); }
  const X = (u) => x0 + u, Y = (v) => y0 + v;
  // the sea at the left, a hard coast
  for (let j = 3; j < h - 3; j++) { const coast = 12 + Math.round(Math.sin(j / 4.2) * 3 + Math.sin(j / 9) * 3); for (let i = 3; i < coast; i++) img.px(X(i), Y(j), idx(E.water, (i + j) % 7 === 0 && i < coast - 2 ? 1 : 2)); img.px(X(coast), Y(j), W[0]); img.px(X(coast + 1), Y(j), E.water[3]); }
  // hills, woods
  for (const [hx, hy] of [[30, 12], [38, 10], [46, 15], [55, 11]]) { img.px(X(hx), Y(hy), W[0]); img.px(X(hx - 1), Y(hy + 1), W[0]); img.px(X(hx + 1), Y(hy + 1), W[0]); img.px(X(hx - 2), Y(hy + 2), W[0]); img.px(X(hx + 2), Y(hy + 2), W[0]); }
  for (const [tx, ty] of [[28, 30], [31, 33], [34, 30], [37, 34], [40, 31]]) { img.px(X(tx), Y(ty), E.leaf[1]); img.px(X(tx), Y(ty + 1), E.leaf[2]); img.px(X(tx - 1), Y(ty + 1), E.leaf[1]); img.px(X(tx + 1), Y(ty + 1), E.leaf[2]); img.px(X(tx), Y(ty + 2), E.bark[1]); }
  // a river winding down to the sea
  for (let j = 4; j < h - 4; j++) { const rx = 36 + Math.round(Math.sin(j / 5) * 5) - Math.floor(j / 4); img.px(X(rx), Y(j), E.water[3]); img.px(X(rx + 1), Y(j), E.water[2]); }
  // roads: dashed
  for (let i = 18; i < 60; i += 4) { const yy = 26 + Math.round(Math.sin(i / 8) * 3); img.px(X(i), Y(yy), W[0]); img.px(X(i + 1), Y(yy), W[0]); }
  // castles: three small keeps, ours (centre right) larger with a gilt pennon
  const castle = (cx, cy, k, big) => { const c = idx(CP, 3), d = idx(CP, 1); img.rect(X(cx - 2), Y(cy - 1), 5, 4, c); img.px(X(cx - 2), Y(cy - 2), c); img.px(X(cx), Y(cy - 2), c); img.px(X(cx + 2), Y(cy - 2), c); img.hline(X(cx - 2), X(cx + 2), Y(cy + 3), d); img.px(X(cx), Y(cy + 1), d); if (big) { img.rect(X(cx - 1), Y(cy - 5), 3, 4, c); img.px(X(cx - 1), Y(cy - 6), c); img.px(X(cx + 1), Y(cy - 6), c); img.px(X(cx), Y(cy - 8), G[3]); img.px(X(cx + 1), Y(cy - 8), G[4]); img.px(X(cx), Y(cy - 7), G[2]); } };
  castle(52, 24, 0, true); castle(34, 21, 1); castle(46, 40, 2);
  // advance arrows: oxblood lines from the coast to the castle, with an arrowhead
  img.line(X(20), Y(36), X(44), Y(28), CP[4]); img.line(X(44), Y(28), X(47), Y(27), CP[4]); img.px(X(45), Y(26), CP[4]); img.px(X(45), Y(30), CP[4]); img.px(X(46), Y(27), CP[3]);
  img.line(X(22), Y(14), X(38), Y(19), idx(E.leaf, 2)); img.px(X(38), Y(18), E.leaf[2]); img.px(X(38), Y(20), E.leaf[2]);
  // a compass rose bottom right
  for (let d = -3; d <= 3; d++) { img.px(X(w - 11 + d), Y(h - 10), W[0]); img.px(X(w - 11), Y(h - 10 + d), W[0]); } img.px(X(w - 11), Y(h - 14), CP[3]); img.px(X(w - 12), Y(h - 13), W[0]);
  // the three heralds' pins with thread: gules, vert, sable
  for (const [px, py, c] of [[52, 18, CP[4]], [34, 15, E.leaf[3]], [46, 34, E.iron[3]]]) { img.px(X(px), Y(py), c); img.px(X(px + 1), Y(py), idx([c], 0)); img.px(X(px), Y(py + 1), c); img.px(X(px + 1), Y(py - 1), W[2]); }
  img.line(X(52), Y(19), X(34), Y(16), idx(W, 0));
}
function modelCastle(img, x, yb) { // a model keep on its board: ashlar curtain, two drum towers with red cones, a keep with a gilt pennon, a gate
  const stone = (x0, y0, w0, h0) => { ashlar(img, x0, y0, w0, h0, { R: E.stone, b: 4, ch: 3, bw: 6, seed: x0 }); for (let i = 0; i < w0; i++) img.px(x0 + i, y0, E.stone[6]); };
  stone(x + 6, yb - 12, 36, 10);                            // the curtain wall
  for (let i = 6; i < 42; i += 4) { img.rect(x + i, yb - 14, 2, 2, E.stone[5]); img.px(x + i, yb - 14, E.stone[6]); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 5; i++) if (i === 2 || (j < 3 && i > 0 && i < 4) || j > 2) img.px(x + 22 + i, yb - 8 + j + 2 > yb - 3 ? yb - 3 : yb - 8 + j, idx(E.deep, 1 + (i > 2 ? 1 : 0))); // the gate
  const tower = (tx) => { stone(tx, yb - 20, 8, 18); for (let i = 0; i < 8; i += 2) img.px(tx + i, yb - 21, E.stone[5]); for (let j = 0; j < 7; j++) { const hw = Math.round(5 - j * 0.7); for (let i = -hw; i <= hw; i++) img.px(tx + 4 + i, yb - 22 - j, idx(CP, 3 + (i > 0 ? 1 : -1) + (j === 0 ? -1 : 0))); } img.px(tx + 4, yb - 29, G[4]); img.px(tx + 4, yb - 28, G[3]); for (const y of [yb - 15, yb - 9]) { img.px(tx + 3, y, E.deep[0]); img.px(tx + 4, y, E.deep[0]); } };
  tower(x); tower(x + 40);
  stone(x + 18, yb - 26, 12, 24); for (let i = 18; i < 30; i += 3) img.rect(x + i, yb - 28, 2, 2, E.stone[5]); img.px(x + 23, yb - 20, E.deep[0]); img.px(x + 24, yb - 20, E.deep[0]); img.px(x + 23, yb - 14, E.deep[0]); img.px(x + 24, yb - 14, E.deep[0]);
  img.vline(x + 24, yb - 36, yb - 28, E.wood[3]); for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) img.px(x + 25 + i, yb - 36 + j, idx(G, 3 + (i === 0 ? 0 : 1) - (j > 2 ? 1 : 0))); }
function modelTower(img, x, yb) { // a siege tower, 30 px: oak frame on four wheels, planked floors, a drawbridge held up by cords, a ladder
  for (let j = 0; j < 25; j++) for (let i = 0; i < 14; i++) { const fr = i < 2 || i > 11 || j % 8 === 0; img.px(x + i, yb - 4 - j, fr ? idx(Wd, 4 - (i < 2 ? 1 : 0)) : idx(Wd, 2 + ((i + j) % 5 === 0 ? 1 : 0))); }
  for (let j = 3; j < 25; j += 8) { img.px(x + 5, yb - 4 - j, E.deep[0]); img.px(x + 6, yb - 4 - j, E.deep[0]); img.px(x + 5, yb - 5 - j, E.deep[0]); img.px(x + 6, yb - 5 - j, E.deep[0]); }
  block(img, x - 1, yb - 31, 16, 2, Wd, 3); for (let i = 0; i < 14; i += 2) img.px(x + i, yb - 33, Wd[3]); for (let i = 0; i < 14; i += 4) img.px(x + i, yb - 34, Wd[4]);
  for (const wx of [x + 3, x + 10]) { ringF(img, wx, yb - 2, 3, I, 4, 2); img.px(wx, yb - 2, Wd[3]); }
  for (let j = 0; j < 20; j++) { img.px(x + 15, yb - 6 - j, Wd[3]); img.px(x + 17, yb - 6 - j, Wd[3]); }  // the ladder rails
  for (let j = 0; j < 20; j += 3) img.hline(x + 15, x + 17, yb - 6 - j, Wd[2]);
  rod(img, x + 14, yb - 27, x + 20, yb - 23, Wd, 4, 2); cord(img, x + 13, yb - 31, x + 20, yb - 24, Z.rust, 3, 0); }
function modelTreb(img, x, yb) { // a trebuchet in model, 28 px: A-frame, a long arm, the counterweight box, the sling
  rod(img, x, yb - 2, x + 6, yb - 22, Wd, 4, 2); rod(img, x + 14, yb - 2, x + 8, yb - 22, Wd, 3, 2); block(img, x - 1, yb - 3, 17, 2, Wd, 3); block(img, x + 3, yb - 12, 9, 2, Wd, 3); img.px(x + 7, yb - 22, I[5]);
  rod(img, x - 6, yb - 10, x + 19, yb - 28, Wd, 4, 2); block(img, x + 16, yb - 27, 7, 7, I, 3); chainV(img, x - 6, yb - 10, yb - 3, Z.rust); img.px(x - 7, yb - 3, Z.rust[2]); img.px(x - 5, yb - 3, Z.rust[2]); }
function warTable() {
  const w = 224, h = 118, F = 116, img = new Img(w, h), flames = [];
  const ty = F - 38; // the table top surface, 38 up
  // ---- the map easel behind the table: two uprights, a top rail with the bell, a bottom rail, and the map pinned between
  const ux0 = 100, ux1 = 176;
  for (const ux of [ux0, ux1]) { postV(img, ux, 6, 5, ty + 6 - 6, Wd, 3); }
  block(img, ux0 - 2, 6, ux1 - ux0 + 9, 5, Wd, 4); for (let x = ux0; x < ux1 + 5; x++) { img.px(x, 9, Wd[1]); } for (let x = ux0 - 2; x < ux1 + 7; x += 5) img.px(x, 8, Wd[5]);
  block(img, ux0 + 5, 62, ux1 - ux0 - 5, 4, Wd, 3);
  for (const ux of [ux0 + 2, ux1 + 2]) { for (let j = 0; j < 5; j++) { const hw = j < 1 ? 1 : 2; for (let i = -hw; i <= hw; i++) img.px(ux + i, 3 + j - 3 + 0, idx(G, 3 + (i > 0 ? 1 : -1))); } }
  block(img, (ux0 + ux1) / 2 + 1, 4, 3, 2, Wd, 3); bellG(img, (ux0 + ux1) / 2 + 2, -4 + 4 - 4 + 4 - 4 + 4 - 4, G, 3);
  drawMap(img, ux0 + 6, 12, ux1 - ux0 - 6, 50);
  // gilt pins at the map corners, tape-less: iron tacks
  for (const [x, y] of [[ux0 + 8, 14], [ux1 - 3, 14], [ux0 + 8, 58], [ux1 - 3, 58]]) { img.px(x, y, I[4]); img.px(x + 1, y + 1, I[1]); }
  // ---- the trestle table: an oak top of heavy planks, a brass rule let into its edge, two trestles and a pegged stretcher
  block(img, 62, ty, 152, 6, Wd, 4); for (let x = 62; x < 214; x++) { img.px(x, ty, Wd[5]); img.px(x, ty + 5, Wd[1]); if (x % 19 === 3) img.px(x, ty + 2, Wd[2]); if (x % 23 === 7) img.px(x, ty + 3, Wd[3]); }
  for (let x = 66; x < 210; x++) { img.px(x, ty + 2, idx(BR, 4)); if ((x - 66) % 4 === 0) img.px(x, ty + 3, BR[2]); } // the brass rule: ticks every four pixels
  for (const x of [62, 211]) { strap(img, x, ty - 1, 3, 8, 3, 8); }
  const trestle = (cx) => {
    block(img, cx - 17, ty + 6, 34, 5, Wd, 3); for (let i = cx - 15; i < cx + 15; i += 4) img.px(i, ty + 8, Wd[1]);
    for (const s of [-1, 1]) { const sh = new Shape(w, h); sh.poly([[cx + s * 11 - 3, ty + 11], [cx + s * 11 + 3, ty + 11], [cx + s * 16 + 3, F - 4], [cx + s * 16 - 3, F - 4]], 1); render(img, sh, { 1: bx(Wd, 3) }); }
    block(img, cx - 24, F - 5, 48, 5, Wd, 3); for (let i = cx - 22; i < cx + 22; i += 6) img.px(i, F - 3, Wd[1]);
    block(img, cx - 14, F - 28, 28, 3, Wd, 3);                  // the trestle's crossbar
    };
  trestle(88); trestle(188);
  block(img, 100, F - 24, 88, 4, Wd, 3); for (let x = 100; x < 188; x++) { img.px(x, F - 24, Wd[5]); } // the long stretcher, tusk-tenoned through the legs
  for (const x of [84, 94, 182, 192]) { block(img, x, F - 26, 3, 8, Wd, 2); img.px(x + 1, F - 26, Wd[5]); } // the wedge keys
  // ---- on the table: the model siege, the markers, scroll, ink and a candle
  const T = ty;
  block(img, 156, T - 3, 54, 3, Wd, 2); for (let x = 156; x < 210; x++) { img.px(x, T - 3, E.grass[3]); img.px(x, T - 2, E.grass[2]); } // the model board with turf
  for (let x = 158; x < 208; x += 3) img.px(x, T - 3, E.grass[4]);
  modelCastle(img, 160, T - 3); modelTower(img, 141, T); modelTreb(img, 114, T);
  // a siege-tower's ram-cart: shown as a pushed-up marker?  (skipped: the model is enough) -- counters and markers on the left
  for (const [x, R, b] of [[70, CP, 3], [76, CP, 3], [82, CP, 4], [92, E.leaf, 3], [98, I, 3], [105, E.leaf, 3]]) pawn(img, x, T, R, b);
  // a rolled scroll lying along the table, ribbon and seal; an ink pot and quill
  beamH(img, 72, T - 5, 22, 5, W, 1); for (let i = 74; i < 92; i++) { img.px(i, T - 5, W[2]); } img.px(72, T - 3, W[0]); img.px(93, T - 3, W[0]); for (let j = 0; j < 5; j++) img.px(86, T - 5 + j, CP[3]); img.px(86, T - 2, CP[1]);
  // the ink pot with a quill; the candle in an iron stick (flame marked)
  turned(img, 112, [[T - 5, 2], [T - 4, 3], [T - 1, 3.5], [T, 3.5]], E.iron, 3); img.px(112, T - 5, DP[1]); rod(img, 113, T - 5, 117, T - 15, Z.bone, 3, 1); for (let j = 0; j < 4; j++) img.px(116 + (j > 1 ? 1 : 0), T - 16 + j, Z.bone[3 - (j % 2)]); // quill
  { const cx = 126; block(img, cx - 3, T - 2, 7, 2, I, 3); img.vline(cx, T - 5, T - 2, I[3]); img.hline(cx - 2, cx + 2, T - 6, I[4]); for (let j = 1; j <= 8; j++) { img.px(cx, T - 6 - j, W[2]); img.px(cx + 1, T - 6 - j, W[1]); img.px(cx - 1, T - 6 - j, W[1]); } img.px(cx, T - 15, E.iron[2]); flames.push([cx, T - 17]); }
  goblet(img, 150, T);
  // ---- the map chest at the left: a plan chest of four shallow drawers on turned feet, a tube of rolled maps on top
  const cx0 = 4, cw = 54, cy0 = F - 40;
  for (const fx of [cx0 + 3, cx0 + 17, cx0 + 33, cx0 + 46]) turned(img, fx + 2, [[F - 6, 2], [F - 5, 3], [F - 3, 3.5], [F - 1, 2.5], [F, 3]], Wd, 3);
  block(img, cx0 - 1, cy0, cw + 2, 4, Wd, 4); for (let x = cx0 - 1; x < cx0 + cw + 1; x++) { img.px(x, cy0, Wd[5]); img.px(x, cy0 + 3, Wd[1]); }
  block(img, cx0, cy0 + 4, cw, 30, Wd, 3);
  for (let k = 0; k < 4; k++) { const dy = cy0 + 6 + k * 7; block(img, cx0 + 3, dy, cw - 6, 6, Wd, 4); for (let x = cx0 + 4; x < cx0 + cw - 4; x++) img.px(x, dy + 5, Wd[1]); img.hline(cx0 + 5, cx0 + cw - 6, dy + 1, Wd[5]);
    block(img, cx0 + cw / 2 - 5, dy + 2, 10, 2, BR, 4); img.px(cx0 + cw / 2 - 6, dy + 2, BR[2]); img.px(cx0 + cw / 2 + 5, dy + 2, BR[3]);   // the brass bale pull
    block(img, cx0 + 6, dy + 2, 7, 3, G, 3); img.px(cx0 + 7, dy + 3, G[1]); img.px(cx0 + 9, dy + 3, G[5]); img.px(cx0 + 11, dy + 3, G[1]); } // a label plate in gilt
  for (const sx of [cx0 + 2, cx0 + cw - 6]) strap(img, sx, cy0 + 4, 4, 30, 3, 8);
  block(img, cx0, F - 6, cw, 2, Wd, 2);
  // tube of rolled charts, standing on the chest: leather, brass bands, scroll ends sticking out
  { const tx = cx0 + 10, ty0 = cy0 - 24; for (let j = 0; j < 22; j++) for (let i = 0; i < 9; i++) img.px(tx + i, ty0 + j + 2, idx(Lt, 3 + cylTone((i + 0.5) / 9) + (j === 0 ? 1 : 0))); hoop(img, ty0 + 4, tx, tx + 9, BR, 4, 2); hoop(img, ty0 + 18, tx, tx + 9, BR, 4, 2); img.hline(tx - 1, tx + 9, ty0 + 2, BR[5]);
    for (const [dx, hh] of [[1, 7], [4, 10], [7, 5]]) { for (let j = 0; j < hh; j++) { img.px(tx + dx, ty0 + 2 - j, W[1]); img.px(tx + dx + 1, ty0 + 2 - j, W[2]); } img.px(tx + dx + 1, ty0 + 2 - hh, W[0]); }
    for (let j = 0; j < 3; j++) img.px(tx + 4, ty0 + 8 + j, CP[3]); }
  // a leather map case beside it, lying flat, strapped, with the house bell
  { const mx = cx0 + 27, my = cy0 - 8; block(img, mx, my, 24, 8, Lt, 3); strap(img, mx + 6, my, 3, 8, 3, 8); strap(img, mx + 16, my, 3, 8, 3, 8); block(img, mx + 10, my + 2, 5, 4, G, 3); img.px(mx + 12, my + 3, G[1]); }
  return { img: done(img), flames };
}

// the hearth and its irons stand where the whole hearth stood: the foot of the two together, in each picture (each is
// cropped to what it holds)
const [HEARTH_AT, IRONS_AT] = (() => { const r = greatHearth(), a = done(r.img).bounds(), b = done(r.front).bounds();
  const x0 = Math.min(a.x, b.x), x1 = Math.max(a.x + a.w, b.x + b.w), y1 = Math.max(a.y + a.h, b.y + b.h), fx = x0 + Math.floor((x1 - x0) / 2);
  return [[fx - a.x, y1 - a.y], [fx - b.x, y1 - b.y]]; })();
export const A = [
  { k: 'war_table', title: 'War table with map easel, model siege and map chest', at: 'floor', paint: warTable },
  { k: 'gallery_screen', title: 'Carved oak screen under the minstrels\' gallery', at: 'floor', paint: gallerScreen },
  { k: 'refectory_table', title: 'Refectory table laid for a feast, with benches and the high chair', at: 'floor', paint: refectory },
  { k: 'great_hearth', title: 'Great hooded hearth, its fire live', at: 'floor', anchor: HEARTH_AT, paint: () => done(greatHearth().img) },
  { k: 'great_hearth_irons', title: 'The great hearth\'s andirons and logs, spit and roast, crane and pot, set before its fire', at: 'floor', anchor: IRONS_AT, paint: () => done(greatHearth().front) },
  { k: 'state_bed', title: 'Canopied state bed with curtains and bells', at: 'floor', paint: stateBed },
];
