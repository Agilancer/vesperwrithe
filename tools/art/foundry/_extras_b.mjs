// The Foundry extras, part b: six trims (roster in _extras_a.mjs). Frames, ends and fixings, each built as the real one and outlined.
import { ex, HP, box, oak, endGrain, bricks, segArch, glaze, strap, rivet, nut, bar, hl, vl, rc, on, sh1, shade, step, contact, drip, metalTone, H, cl, idx, vn,
  DP, FB, GZ, BZ, VG, I, WD, CH, E, Z } from './_extras_kit.mjs';

// ---- the furnace-room doorway: firebrick jambs on plinth courses, a segmental arch of headers springing at 72 over an opening 42 wide,
// the spandrels coursed up level, an iron tie-rod across over the crown with a round pattress plate at each end holding the arch's thrust. Frame only:
// the opening is left empty (the room's door kind or the dark beyond shows through). Heat has glazed the soffit's edge and sooted the face
// over the crown (the furnace room is behind it)
const furnaceDoorway = (img) => {
  const W = img.w, yb = img.h - 1, ow = 42, jw = 12, ox = jw + 1, spring = yb - 72, rise = 9, th = 9, cx = ox + ow / 2;
  // jambs and spandrels: one face of firebrick, the opening cut out of it after
  bricks(img, 1, 6, W - 2, yb - 6 + 1, { seed: 31, b: 2.6, oy: 3 });
  // plinths: a projecting course of on-edge bricks at each jamb's foot, lit top
  for (const px of [0, W - jw - 2]) { box(img, px, yb - 7, jw + 2, 8, FB, 3, { hi: 2 }); for (let x = px + 3; x < px + jw; x += 4) vl(img, x, yb - 6, 6, FB[1]); }
  // the arch ring of headers over the opening, radial joints, the extrados lit on the right
  const inside = segArch(img, cx, spring, ow / 2, rise, th, { seed: 6, b: 3, heat: true });
  for (let y = 0; y <= yb; y++) for (let x = ox; x < ox + ow; x++) if (y > spring || inside(x, y)) img.px(x, y, 0);
  // glaze run down the soffit's edge and the jambs' inner arrises; soot on the face over the crown
  for (const [x, L] of [[ox - 2, 14], [ox + ow + 1, 22], [ox - 3, 6]]) drip(img, x, spring + 1, L, 2, (j, i, w, len) => (i === w - 1 && w > 1 && j % 5 < 3 ? GZ[4] : j < 2 ? GZ[3] : GZ[2]), { seed: x });
  for (let y = 7; y < spring - rise - th + 3; y++) for (let x = ox; x < ox + ow; x++) { const d = Math.hypot((x + 0.5 - cx) / (ow / 2 + 2), (y - (spring - rise - th + 3)) / 16) + (vn(x * 0.3, y * 0.3, 7) - 0.5) * 0.3; if (d < 0.85 && img.a(x, y)) sh1(img, x, y, -1); }
  // the coping course on top, its arris lit
  box(img, 0, 3, W, 4, FB, 3, { hi: 2 }); for (let x = 5; x < W; x += 9) vl(img, x + (x % 2), 4, 3, FB[1]);
  // the tie-rod over the crown and its round pattress plates (cast, lit on their upper right), the nut on each end
  const ty = 10; hl(img, 3, ty, W - 6, I[2]); hl(img, 3, ty - 1, W - 6, I[4]); hl(img, 3, ty + 1, W - 6, I[1]);
  for (const sx of [5, W - 6]) { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d > 3.3) continue; const l = i * 0.6 - j * 0.8; img.px(sx + i, ty + j, I[d > 2.3 ? (l > 0.5 ? 4 : l < -1 ? 1 : 3) : 2]); } nut(img, sx - 1, ty - 1); }
};

// ---- a furnace tie-rod length: a round iron rod with its turnbuckle (a forged coupling with a lit boss) and at the left end the cast
// pattress plate (square, its corners chamfered) that spreads its pull on the brickwork, the castle's bell cast on it in relief, the nut proud of it
const tieRod = (img) => {
  const W = img.w, y = 6;
  for (let x = 12; x < W - 1; x++) { img.px(x, y - 1, I[4]); img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  // the turnbuckle: a long boss with an open slot in it, the rod threaded into each end
  const tb = 52; box(img, tb, y - 3, 14, 7, I, 2, { hi: 2 }); rc(img, tb + 3, y - 1, 8, 3, 0); for (let x = tb + 3; x < tb + 11; x++) { img.px(x, y - 1, I[0]); } img.px(tb + 13, y - 3, I[5]);
  // the rod's far end turned down into a forelock through a split eye
  box(img, W - 6, y - 3, 4, 7, I, 2); img.px(W - 3, y - 3, I[5]);
  // the pattress plate: a round cast plate, rim lit on its upper right, the bell in relief, the nut on the rod's end
  const cx = 7, cy = y; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { if (Math.abs(i) + Math.abs(j) > 10) continue; const rim = Math.abs(i) === 6 || Math.abs(j) === 6 || Math.abs(i) + Math.abs(j) === 10, l = i * 0.6 - j * 0.8; img.px(cx + i, cy + j, idx(I, 2 + (rim ? (l > 0 ? 2 : -1) : 0))); }
  const B = ['..a..', '.aab.', '.aab.', 'aaabb', '.ddd.']; B.forEach((r, j) => { for (let i = 0; i < 5; i++) { const c = r[i]; if (c !== '.') img.px(cx - 2 + i, cy - 3 + j, c === 'a' ? I[3] : c === 'b' ? I[4] : I[1]); } });
  nut(img, cx + 4, cy - 1); for (const [i, j] of [[-4, 5], [-3, 5], [-5, 4], [3, 5]]) img.px(cx + i, cy + j, Z.rust[1]);
};

// ---- the end of a casting pit's kerb: three courses of firebrick standing on the floor, an iron nosing wrapped over the top arris and down
// the end, the top bright where feet step over it, the end bricks rounded off by knocks
const kerbEnd = (img) => {
  const W = img.w, yb = img.h - 1, top = 3;
  bricks(img, 1, top + 2, W - 4, yb - top - 1, { seed: 44, b: 2.6, mask: (x, y) => !(x > W - 7 && y > yb - 2 && x - (W - 7) > yb - y + 1) });
  box(img, 0, top, W - 2, 3, I, 2, { hi: 2 }); for (let x = 6; x < W - 6; x += 4) if (H(x, 1, 3) > 0.35) img.px(x, top, I[5]);
  box(img, W - 4, top, 3, yb - top - 1, I, 2); img.px(W - 2, top, I[5]); rivet(img, W - 4, top + 6, I, 2); rivet(img, 6, top + 1, I, 2);
  contact(img, 1, W - 3, yb + 1, { run: 3 });
};

// ---- a crane rail's end stop, as it stands on a runway beam: the last of the rail on its oak sleeper, a forged bracket bolted through
// the rail's web, an oak buffer block in it faced with an iron plate where the crab's wheels strike, bruised bright
const railStop = (img) => {
  const W = img.w, yb = img.h - 1;
  oak(img, 0, yb - 3, W, 4, { b: 2, seed: 9, check: false, knots: 0 });
  // the rail: a bull-head section side-on (head lit, web, foot) on the sleeper
  box(img, 0, yb - 8, W - 5, 2, I, 3, { hi: 2 }); hl(img, 0, yb - 6, W - 5, I[1]); box(img, 0, yb - 5, W - 4, 2, I, 2, { hi: 1 });
  // the bracket and the buffer: iron cheeks either side of an oak block, the iron face plate on its left, bruised
  const bx = W - 13; box(img, bx, yb - 17, 12, 12, I, 2, { hi: 2 }); oak(img, bx + 3, yb - 16, 8, 10, { b: 3, check: false, knots: 0, round: false }); box(img, bx - 2, yb - 16, 3, 11, I, 3, { hi: 2 });
  img.px(bx - 2, yb - 11, I[5]); img.px(bx - 1, yb - 11, I[5]); img.px(bx - 2, yb - 10, I[4]); nut(img, bx + 8, yb - 9); nut(img, bx + 4, yb - 9);
  contact(img, 0, W - 1, yb + 1, { run: 2 });
};

// ---- a bell-frame fish plate: a wrought plate across a joint in the oak, four bolts with square nuts on washers (no two at quite the same
// turn), the plate's edges lit, rust run from the lower nuts where wet stands
const framePlate = (img) => {
  const x0 = 1, y0 = 1, w = 30, h = 10;
  for (let j = 0; j < h; j++) { const ch = j < 2 ? 2 - j : j > h - 3 ? j - (h - 3) : 0; box(img, x0 + ch, y0 + j, w - 2 * ch, 1, I, 2, { hi: j === 0 ? 2 : 0, lo: 0, rt: 1, lf: 1 }); }
  hl(img, x0 + 2, y0, w - 4, I[4]); for (let j = 1; j < h - 1; j++) img.px(x0 + w - 1 - (j < 2 ? 1 : 0), y0 + j, I[3]);
  for (const [x, y, k] of [[x0 + 4, y0 + 2, 0], [x0 + 10, y0 + 5, 1], [x0 + 17, y0 + 2, 2], [x0 + 23, y0 + 5, 3]]) { nut(img, x, y, I, 3); img.px(x - 1, y + 3, I[1]); img.px(x + 3, y + 3, I[1]); if (k % 2) img.px(x, y, I[5]); }
  // rust stood under the lower nuts and wept a little way across the plate's face
  for (const [x, y] of [[x0 + 11, y0 + 8], [x0 + 12, y0 + 8], [x0 + 24, y0 + 8], [x0 + 13, y0 + 8]]) img.px(x, y, Z.rust[1]);
};

// ---- the lip of a firebrick smoke hood (hung from the vault): three courses of firebrick carried on a riveted iron angle, the angle's toe
// lit, the brick sooted black up from the lip and glazed in runs where the hot gas licked out under it
const hoodEdge = (img) => {
  const W = img.w, top = 0, ang = 16;
  bricks(img, 1, top, W - 2, ang - top, { seed: 52, b: 2.4 });
  for (let x = 1; x < W - 1; x++) { const h = 4 + Math.round(vn(x * 0.2, 2, 3) * 6); for (let j = 0; j < h; j++) sh1(img, x, ang - 1 - j, j < 2 ? -2 : -1); }
  glaze(img, 58, ang - 8, 14, 7, { seed: 9, n: 2 });
  box(img, 0, ang, W, 3, I, 2, { hi: 2 }); box(img, 0, ang + 3, W, 3, I, 1, { hi: 1, lo: 1 }); for (let x = 5; x < W - 3; x += 11 + (x % 3)) rivet(img, x, ang + 1, I, 2);
  for (let x = 0; x < W; x++) img.px(x, ang + 6, DP[0]);
};

// ---- the fire doors of the furnace bank, laid once along its foot (the bank's fill is doorless): the bank's own Flemish bond (the same
// courses, header and stretcher lengths and ramps as fo_furnace_bank, its glazed headers among them), stepped off brick by brick at its
// ends and top so it sits in that wall. Two iron fire doors at waist height, each of its own make: (a) a single cast door under a
// segmental arch of glazed headers, strap hinges on their pintles, a drop latch in its keeper, the spy-hole's cover swung shut, an
// ash-pit door at the floor under its sill; (b) a pair of small leaves under a cast-iron bearer, a bar dropped across both in staples,
// its lower corner warped open by the heat and a loose firebrick stood against it. Soot fans up the brick from each head. Nothing glows
const FBS = [E.bronze[0], E.earth[2], HP.buzz[0], HP.buzz[1], HP.buzz[2], Z.fleshC[3]];
const VHD = [E.bronze[0], E.deep[0], E.bronze[1], HP.hair[1], HP.hair[2], HP.hair[3], E.deep[5]];
const JT = E.hall[1];
const fireDoors = (img) => {
  const W = img.w, yb = img.h - 1, nc = Math.floor(img.h / 8);
  // the bond: courses of 7 + a joint, headers 9 and stretchers 17 by turns, every other course shifted, the band's ends and top stepped
  for (let k = 0; k < nc; k++) { const y0 = yb + 1 - 8 * (k + 1); let x = -((k % 2 ? 13 : 0) + Math.floor(H(k, 5, 9) * 3)), n = 0;
    while (x < W) { const w = (n + k) % 2 ? 9 : 17, top = k === nc - 1, keep = x >= 0 && x + w <= W && (!top || H(n, k, 7) > 0.4) && !(k === nc - 2 && (x < 4 || x + w > W - 4) && H(n, k, 8) > 0.5);
      if (keep) { const head = w < 12 && H(n, k, 12) < 0.45, R = head ? VHD : FBS, b = head ? 4 : 3 + (H(n, k, 13) - 0.5) * 0.6, worn = Math.floor(H(n, k, 14) * w);
        for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y0 + j; if (j === 7 || i === 0) { img.px(X, Y, JT); continue; }
          let t = b; if (j === 0) t += i >= worn && i < worn + 3 ? 0.3 : 1; else if (j === 6) t -= 0.7; else if (i === w - 1 && j < 3) t += 0.6; else if (i === 1) t -= 0.3; img.px(X, Y, idx(R, Math.round(t))); }
        if (w > 12 && H(n, k, 15) > 0.5) { const fx = x + 3 + Math.floor(H(n, k, 16) * (w - 7)), fy = y0 + 2 + Math.floor(H(n, k, 17) * 3); sh1(img, fx, fy, -1); sh1(img, fx + 1, fy, -1); } }
      x += w; n++; } }
  // soot fanned up the brick from a door head at (cx, y), w wide
  const soot = (cx, y, w) => { for (let Y = y; Y > y - 30; Y--) { const h = (y - Y) / 30, hw = w / 2 + h * 10; for (let X = Math.round(cx - hw); X < cx + hw; X++) { const d = Math.max(Math.abs(X + 0.5 - cx) / hw, h) + (vn(X * 0.15, Y * 0.15, 3) - 0.5) * 0.2; if (d < 0.55) sh1(img, X, Y, -2); else if (d < 0.85) sh1(img, X, Y, -1); } } };
  // ---- door (a)
  const ax = 9, aw = 28, sillA = yb - 26, topA = sillA - 22, cxa = ax + aw / 2;
  soot(cxa, topA - 10, aw);
  rc(img, ax - 1, topA - 9, aw + 2, sillA - topA + 9, 0);
  segArch(img, cxa, topA, aw / 2 + 1, 6, 7, { R: VHD, b: 4, seed: 11 });
  box(img, ax - 1, topA, aw + 2, sillA - topA, I, 1, { hi: 1, rt: 1, lo: 0 });
  box(img, ax + 1, topA + 2, aw - 2, sillA - topA - 3, I, 2, { hi: 1, rt: 1 }); rc(img, ax + 4, topA + 5, aw - 8, sillA - topA - 9, I[2]); hl(img, ax + 4, topA + 5, aw - 8, I[1]); for (let y = topA + 5; y < sillA - 4; y++) img.px(ax + aw - 5, y, I[3]);
  for (const hy of [topA + 4, sillA - 6]) { box(img, ax - 2, hy, 15, 3, I, 2, { hi: 1 }); rivet(img, ax + 5, hy, I, 2); rivet(img, ax + 10, hy, I, 2); img.px(ax - 2, hy + 1, I[4]); }
  // the spy-hole and its cover, swung shut on its rivet
  for (const [i, j, t] of [[0, 0, 3], [1, 0, 4], [2, 0, 4], [0, 1, 2], [1, 1, 3], [2, 1, 3], [0, 2, 1], [1, 2, 2], [2, 2, 2], [1, 3, 1]]) img.px(cxa + 1 + i, topA + 7 + j, I[t]); rivet(img, cxa + 1, topA + 5, I, 3);
  // the drop latch: a bar pivoted on the leaf, its end in a keeper on the frame, a knob to lift it
  hl(img, cxa - 1, topA + 13, aw / 2 + 2, I[4]); hl(img, cxa - 1, topA + 14, aw / 2 + 2, I[2]); rivet(img, cxa - 2, topA + 13, I, 3); box(img, ax + aw - 2, topA + 11, 3, 5, I, 2, { hi: 1 }); img.px(ax + aw - 5, topA + 12, I[5]); img.px(ax + aw - 5, topA + 11, I[4]);
  // the sill: a course of on-edge bricks proud of the face, its top lit; under it the ash-pit door at the floor
  for (let x = ax - 3; x < ax + aw + 3; x++) { const e = (x - ax + 3) % 5 === 0; img.px(x, sillA, e ? JT : FBS[5]); img.px(x, sillA + 1, e ? JT : FBS[4]); img.px(x, sillA + 2, e ? JT : FBS[3]); img.px(x, sillA + 3, FBS[2]); }
  const pa = ax + 7, pw = 14, pt = yb - 10; rc(img, pa - 1, pt - 1, pw + 2, 11, 0); box(img, pa - 1, pt - 1, pw + 2, 11, I, 1, { hi: 1, lo: 0 }); box(img, pa + 1, pt + 1, pw - 2, 8, I, 2, { hi: 1 }); hl(img, pa + 3, pt + 4, 3, DP[0]); hl(img, pa + 8, pt + 4, 3, DP[0]); nut(img, pa + pw - 4, pt + 2);
  // ---- door (b)
  const bx0 = 57, bw = 26, sillB = yb - 31, topB = sillB - 18, cxb = bx0 + bw / 2;
  soot(cxb, topB - 5, bw);
  rc(img, bx0 - 1, topB - 1, bw + 2, sillB - topB + 1, 0);
  box(img, bx0 - 4, topB - 5, bw + 8, 4, I, 2, { hi: 2 }); for (const x of [bx0 - 2, bx0 + bw + 1]) rivet(img, x, topB - 4, I, 2);
  box(img, bx0 - 1, topB - 1, bw + 2, sillB - topB + 1, I, 1, { hi: 1, lo: 0 });
  for (const [lx, lw] of [[bx0 + 1, bw / 2 - 1], [bx0 + bw / 2 + 1, bw / 2 - 2]]) { box(img, lx, topB + 1, lw, sillB - topB - 2, I, 2, { hi: 1 }); for (let y = topB + 3; y < sillB - 2; y += 5) rivet(img, lx + 1, y, I, 2); }
  vl(img, cxb, topB + 1, sillB - topB - 2, DP[0]);
  // the bar dropped across both leaves in its two staples
  for (const x of [bx0 + 3, bx0 + bw - 5]) box(img, x, topB + 6, 3, 5, I, 3, { hi: 1 }); hl(img, bx0 + 1, topB + 7, bw - 2, I[4]); hl(img, bx0 + 1, topB + 8, bw - 2, I[2]); img.px(bx0 + bw - 2, topB + 7, I[5]);
  // the warp: the right leaf's lower corner sprung out, a dark gap behind it, and the firebrick stood against it on the sill
  for (let j = 0; j < 5; j++) { img.px(bx0 + bw - 2 - j, sillB - 2 - j, DP[0]); img.px(bx0 + bw - 1, sillB - 2 - j, I[3]); }
  for (let x = bx0 - 3; x < bx0 + bw + 3; x++) { img.px(x, sillB, FBS[5]); img.px(x, sillB + 1, FBS[4]); img.px(x, sillB + 2, FBS[2]); }
  box(img, bx0 + bw - 6, sillB - 9, 5, 9, FBS, 3, { hi: 2 });
};

export const ITEMS = [
  ex('ex_furnace_doorway', 'A furnace-room doorway: firebrick jambs on on-edge plinth courses, a segmental arch of headers springing at 72 over an opening 42 wide (frame only), spandrels coursed level under a coping, an iron tie-rod over the crown with round pattress plates; glaze run down the soffit, soot over the crown', 'floor', 70, 106, furnaceDoorway),
  ex('ex_tie_rod', 'A furnace tie-rod length: a round iron rod with its forged turnbuckle, a forelock at the far end, and the cast pattress plate with the castle\'s bell in relief and its nut; rust run from the plate', 'wall', 92, 16, tieRod),
  ex('ex_kerb_end', 'The end of a casting pit\'s kerb: three courses of firebrick with an iron nosing over the top arris and down the end, its top worn bright where feet step over', 'floor', 30, 20, kerbEnd),
  ex('ex_rail_stop', 'A crane rail\'s end stop on its runway: the rail\'s last length on an oak sleeper, a forged bracket bolted through it holding an oak buffer faced with a bruised iron plate', 'floor', 26, 20, railStop),
  ex('ex_frame_plate', 'A bell-frame fish plate: a wrought plate across a joint in the oak with four bolts, square nuts on washers at different turns, rust run from the lower nuts', 'wall', 32, 12, framePlate),
  ex('ex_fire_doors', 'The fire doors of the furnace bank, laid once at its foot: the bank\'s Flemish bond stepped off brick by brick at its ends and top, a cast fire door under an arch of glazed headers (strap hinges, drop latch, spy-hole cover shut) over its ash-pit door, and a pair of warped leaves under a cast bearer with a bar dropped across them and a firebrick stood against the gap; soot up from both heads, nothing lit', 'floor', 96, 80, fireDoors),
  ex('ex_hood_edge', 'The lip of a firebrick smoke hood hung from the vault: three courses on a riveted iron angle, sooted black up from the lip and glazed in runs where the gas licked out', 'ceil', 96, 24, hoodEdge),
];
