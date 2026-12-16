// The Drowned Wharf scenery: CEILING pieces (hung from the top row; the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// Every piece hangs from a bolted eye plate or a hook on its top row; the engine keeps 96 px clear under them.
import { mk, item, over, Shape, render, board, tar, bleached, pole, bar, block, bolt, rustRun, rustSpot, ring, link, chain, ceilEye, hookR, path, rope, twine, fray, whip, cork,
  sinker, mesh, barnacles, wrack, salt, shade, H, idx, cl, OL, BK, WD, CL, I, LF, GR, WT, MS, MO, EA, FL, ST, BZ, LS, DP, RG, RB, BN, FS, RU, DT } from './_scenery_kit2.mjs';

// a small ceiling hook: a plate on the top row and an open hook under it (x centre); returns the y where a rope can lie in its crook
function ceilHook(img, x) { block(img, x - 3, 0, 7, 2, I, 2, { hi: 1 }); for (let j = 2; j < 5; j++) { img.px(x, j, I[2]); img.px(x + 1, j, I[4]); }
  img.px(x, 5, I[2]); img.px(x + 1, 6, I[3]); img.px(x + 2, 6, I[3]); img.px(x + 3, 5, I[4]); img.px(x + 3, 4, I[4]); return 6; }

// ------------------------------------------------------------ sc_net_swag
// a net slung between two ceiling hooks: cork floats along the sagging head-rope, the mesh hanging in a deep belly, a dead herring and weed caught in it
const netSwag = () => { const W = 70, Hh = 54, xa = 6, xb = 63;
  const yH = (x) => 9 + 11 * Math.sin(Math.PI * cl((x - xa) / (xb - xa), 0, 1));
  const yF = (x) => yH(x) + 4 + 26 * Math.pow(Math.sin(Math.PI * cl((x - xa) / (xb - xa), 0, 1)), 1.3);
  return mk(W, Hh, (img) => {
    for (const x of [xa, xb - 3]) { const y = ceilHook(img, x); rope(img, [[x + 1, y], [x + 1, y + 2], [x + (x < 30 ? 0 : 2), 9]], { w: 2, R: RG, b: 2 }); }
    const pts = []; for (let k = 0; k <= 12; k++) { const x = xa + (xb - xa) * k / 12; pts.push([x, yH(x)]); } rope(img, pts, { w: 2, R: RG, b: 2 });
    for (const x of [13, 21, 29, 37, 45, 53]) { const y = Math.round(yH(x)) - 1; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { if ((j === 0 || j === 3) && (i === 0 || i === 5)) continue; img.px(x - 3 + i, y + j, RB[cl((j === 0 ? 3 : j === 3 ? 1 : 2) + (i >= 4 && j > 0 && j < 3 ? 1 : i === 0 ? -1 : 0), 0, 3)]); } img.px(x + 1, y, RG[4]); img.px(x + 2, y, RG[4]); }
    // the herring caught by its gills in the belly, hanging at a slant
    const fx0 = 40, fy0 = 33; for (let k = 0; k < 14; k++) { const X = fx0 + Math.round(k * 0.45), Y = fy0 + k, w = k < 2 ? 1 : k < 8 ? 2 : k < 11 ? 1 : 0; for (let a = -w; a <= w; a++) img.px(X + a, Y, a > 0 ? ST[6] : a === 0 ? ST[5] : ST[3]); }
    img.px(fx0 + 6, fy0 + 14, ST[2]); img.px(fx0 + 8, fy0 + 14, ST[2]); img.px(fx0 + 7, fy0 + 13, ST[3]); img.px(fx0, fy0 + 1, OL);
    return [];
  }, (img) => {
    for (let x = xa + 1; x < xb; x++) { const yh = yH(x), yf = yF(x), fold = Math.sin(x * 2 * Math.PI / 9 + 1.2);
      for (let y = Math.ceil(yh + 2); y <= yf; y++) { const v = y - yh, m = mesh(x, v, 5, 1.5); let c = 0; if (img.a(x, y)) continue;
        if (m === 3) c = RG[fold > 0.2 ? 4 : 3]; else if (m === 1) c = RG[fold > 0.3 ? 3 : 2]; else if (m === 2) c = RG[fold < -0.3 ? 1 : 2]; else if (fold < -0.8 && v > 4) c = RG[0];
        if (y >= yf - 1) c = RG[2]; if (c) img.px(x, y, c); }
      if (x % 7 === 3) sinker(img, x - 1, Math.round(yf)); }
    wrack(img, 22, 31, 12, 6, { amp: 0.9 }); wrack(img, 25, 33, 8, 2, { amp: 0.6 });
  }); };

// ------------------------------------------------------------ sc_block_tackle
// a chain from a ceiling eye to a strapped double block; four falls reeve down to a single block with a swivel cargo hook; the hauling part hangs slack
function shell(img, cx, y0, w, h, o = {}) { // a block's elm shell, rounded ends, an iron strap round it, the pin; returns its foot
  for (let j = 0; j < h; j++) { const e = Math.min(j, h - 1 - j), hw = e === 0 ? w / 2 - 2 : e === 1 ? w / 2 - 1 : w / 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw);
      img.px(x, y0 + j, idx(RB, 2 + (u > 0.72 ? 1 : u < 0.24 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > h - 3 ? 1 : 0))); } }
  for (let j = -2; j < h + 1; j++) { img.px(Math.round(cx) - 1, y0 + j, I[j < 1 ? 4 : 2]); img.px(Math.round(cx), y0 + j, I[j < 1 ? 5 : 4]); }
  bolt(img, Math.round(cx) - 1, y0 + Math.round(h / 2) - 1, I, 3); if (o.slots) for (const sx of o.slots) for (let j = 2; j < h - 2; j++) img.px(Math.round(cx + sx), y0 + j, RB[0]); return y0 + h; }
const blockTackle = () => mk(32, 94, (img) => {
  const cx = 16, ey = ceilEye(img, cx); const cy = chain(img, cx, ey, 25, { s: 6, sp: 4 });
  // the falls first (behind the shells): four parts reeved between the blocks
  const top = 41, bot = 66; [[11, 12.5], [13.5, 14.5], [18.5, 17.5], [21, 19.5]].forEach(([a, b], i) => rope(img, [[a, top], [b, bot]], { w: i % 2 ? 1 : 2, R: RG, b: i % 2 ? 3 : 2 }));
  // the hauling part off the upper block, hanging slack in a bight to one side
  rope(img, [[9, 34], [6, 44], [4, 58], [4, 70], [6, 78], [8, 74], [7.5, 66]], { w: 2, R: RG, b: 2 }); whip(img, 6, 65, 3);
  shell(img, cx, 26, 14, 16, { slots: [-3, 3] });
  shell(img, cx, 66, 11, 12, { slots: [] });
  // the swivel eye and the cargo hook under the lower block
  block(img, cx - 2, 78, 4, 3, I, 3, { hi: 1 }); ring(img, cx, 83, 1, 2.6, I, 3);
  for (let j = 0; j < 4; j++) { img.px(cx - 1, 86 + j, I[2]); img.px(cx, 86 + j, I[4]); img.px(cx + 1, 86 + j, I[3]); }
  const hk = [[cx - 1, 90], [cx - 1, 91], [cx, 92], [cx + 2, 92.5], [cx + 4, 92], [cx + 5, 90.5], [cx + 5.5, 89], [cx + 5, 87.5]]; rope(img, hk, { w: 2, R: I, b: 3, lay: 99 }); img.px(cx + 5, 87, I[5]);
  rustSpot(img, cx - 1, 31); rustRun(img, cx, 79, 2, 1);
  return []; });

// ------------------------------------------------------------ sc_hang_lantern
// a pierced-tin lanthorn with horn panes, a tarred rope over a ceiling hook to its ring: a cone cap pierced in rows, straps, a door hinge, a drip pan
const hangLantern = () => mk(20, 60, (img) => {
  const cx = 10, hy = ceilHook(img, 9); rope(img, [[10, hy], [10, hy + 8], [10, 30]], { w: 2, R: BK, b: 2 });
  ring(img, cx, 32, 1, 2.6, I, 3);
  // the cap: a pierced cone of tinned iron with a rolled rim
  for (let j = 0; j < 7; j++) { const hw = 1.5 + j * 0.85; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), pierce = j >= 2 && j <= 5 && (x + j) % 3 === 0 && u > 0.15 && u < 0.85;
      img.px(x, 35 + j, pierce ? LS[j < 4 ? 4 : 3] : I[cl(3 + (u > 0.7 ? 1 : u < 0.25 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); } }
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 42, I[x >= cx + 2 ? 5 : 3]); img.px(x, 43, I[x >= cx + 2 ? 3 : 1]); }
  // the horn panes, warm and mottled, between four straps; the flame within
  for (let j = 0; j < 11; j++) for (let x = cx - 5; x < cx + 5; x++) { const dx = Math.abs(x + 0.5 - cx), dy = j - 6; let c = dx < 2 && dy > -3 && dy < 3 ? LS[6] : dx < 3.5 && dy > -5 && dy < 5 ? LS[5] : LS[3];
    if (H(x >> 1, (44 + j) >> 1, 5) > 0.78 && c !== LS[6]) c = LS[4]; if (j < 2) c = LS[2]; img.px(x, 44 + j, c); }
  for (const sx of [cx - 5, cx - 1, cx + 4]) for (let j = 0; j < 11; j++) img.px(sx, 44 + j, I[sx > cx ? 4 : sx === cx - 1 ? 3 : 2]);
  img.px(cx - 6, 46, I[3]); img.px(cx - 6, 51, I[3]);                                                                              // the door's hinges
  img.px(cx + 1, 50, FL[2]); img.px(cx + 1, 49, FL[3]); img.px(cx + 2, 49, FL[2]); img.px(cx + 1, 48, FL[4]);
  // the base and its drip pan
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 55, I[x >= cx + 2 ? 5 : 3]); img.px(x, 56, I[x >= cx + 2 ? 3 : 2]); } for (let x = cx - 4; x < cx + 4; x++) img.px(x, 57, I[x > cx ? 2 : 1]);
  rustSpot(img, cx - 4, 38); return [[cx + 1, 50]]; });

// ------------------------------------------------------------ sc_eel_pole
// a bleached spar slung on two ropes from ceiling hooks; eels hung over it by twine at the head, slick, tapering, a cold sheen along each
function eel(img, pts, w0, bellyRight, seed) { const P = path(pts, 0.25), L = P[P.length - 1][2];
  // a wind-dried eel hung by the head: a blunt head and a neck pinched by the twine, a brown back, a pale belly line down one side, the moon's sheen
  // in long runs on the lit side, the body tapering to a tail fin that flares and curls at the foot
  for (const [x, y, s] of P) { const v = s / L, w = s < 1 ? w0 - 0.6 : s < 4 ? w0 + 0.6 : s < 5.5 ? w0 - 1 : v < 0.62 ? w0 : Math.max(1.4, w0 * (1 - (v - 0.62) / 0.38 * 0.62)), n = Math.max(1, Math.round(w));
    for (let k = 0; k < n; k++) { const X = Math.round(x - (n - 1) / 2 + k), u = n === 1 ? 0.6 : k / (n - 1), bel = bellyRight ? u > 0.7 : u < 0.3; let c = u < 0.34 ? WD[1] : u < 0.67 ? WD[2] : WD[3];
      if (bel && v > 0.1 && v < 0.7) c = bellyRight ? RB[3] : RB[2]; else if (!bellyRight && k === n - 1 && n >= 3 && Math.floor(s / 6 + seed * 0.37) % 3 !== 2 && v > 0.12 && v < 0.7) c = CL[4]; img.px(X, Math.round(y), c); } }
  const at = (d) => P.find((p) => p[2] >= d) || P[P.length - 1], [hx, hy] = at(2); img.px(Math.round(hx + (bellyRight ? -0.6 : 0.6)), Math.round(hy), OL);
  const [nx, ny] = at(4.8); for (let k = -1; k <= 1; k++) img.px(Math.round(nx) + k, Math.round(ny), k > 0 ? RG[4] : RG[3]);
  const [ex, ey] = P[P.length - 1], dir = pts[pts.length - 1][0] >= pts[pts.length - 2][0] ? 1 : -1; img.px(Math.round(ex) + dir, Math.round(ey) + 1, WD[1]); img.px(Math.round(ex) + dir * 2, Math.round(ey), WD[2]); img.px(Math.round(ex), Math.round(ey) + 1, WD[1]); }
const eelPole = () => mk(64, 56, (img) => {
  for (const [x, lx] of [[6, 5], [56, 58]]) { const y = ceilHook(img, x); rope(img, [[x + 1, y], [x + 1, y + 3], [lx, 11]], { w: 2, R: RG, b: 2 }); }
  // the eels, tied by twine through the gills in pairs and singly, one big one folded over the spar; lengths and sways all their own
  const E1 = (x, len, sw, w, br, i) => { eel(img, [[x, 15], [x + sw * 0.5, 15 + len * 0.3], [x - sw, 15 + len * 0.62], [x + sw * 1.4, 15 + len]], w, br, i); };
  E1(7, 30, 0.6, 3, false, 1); E1(12, 24, -0.8, 2.6, true, 2); twine(img, [[7, 15], [9.5, 12], [12, 15]], RG, 3);
  E1(20, 38, 1.1, 3.4, false, 3); twine(img, [[20, 12], [20, 15]], RG, 3);
  E1(26, 26, -0.5, 2.6, true, 4); E1(31, 32, 0.8, 3, false, 5); twine(img, [[26, 15], [28.5, 12], [31, 15]], RG, 3);
  // the conger folded over the spar: both halves hanging, the head end shorter
  eel(img, [[39, 13], [38.5, 22], [39.5, 31], [38.5, 37]], 3.4, true, 6); eel(img, [[43, 13], [43.5, 26], [42.5, 40], [44, 48]], 3.2, false, 7);
  E1(50, 28, -0.9, 3, false, 8); E1(55, 22, 0.6, 2.6, true, 9); twine(img, [[50, 15], [52.5, 12], [55, 15]], RG, 3);
  pole(img, 2, 12, 61, 12, 3, RB, 2, { grain: true }); for (const x of [4, 57]) for (let j = 0; j < 3; j++) { img.px(x + j, 11, RG[3]); img.px(x + j, 14, RG[1]); }
  for (let x = 38; x <= 44; x++) { img.px(x, 10, x > 41 ? RB[2] : RB[1]); img.px(x, 11, RB[1]); } img.px(37, 11, RB[1]); img.px(45, 11, RB[2]);      // the fold over the spar
  return []; });

// ------------------------------------------------------------ sc_rope_hanks
// a chain from a ceiling eye to an iron S-hook; a heavy hawser hank seized at its neck hangs on it, and a light heaving line coiled in front, its monkey's fist dangling
const ropeHanks = () => mk(36, 84, (img) => {
  const cx = 17, ey = ceilEye(img, cx); chain(img, cx, ey, 24, { s: 6, sp: 4 });
  // the S-hook
  rope(img, [[cx + 1, 23], [cx + 4, 24], [cx + 4.5, 27], [cx + 1, 29.5], [cx - 2.5, 32], [cx - 2, 35.5], [cx + 1.5, 36], [cx + 2.5, 34]], { w: 2, R: I, b: 3, lay: 99 });
  // the hawser hank: six thick turns in a long loop, bunched in a seizing at the hook
  const loopPts = (w, h, dx) => { const pts = []; for (let k = 0; k <= 26; k++) { const a = -Math.PI / 2 + (k / 26) * Math.PI * 2, pinch = Math.abs(Math.sin(a)) > 0.92 && Math.sin(a) < 0; pts.push([cx + dx + Math.cos(a) * (w / 2) * (pinch ? 0.3 : 1), 36 + h / 2 + Math.sin(a) * h / 2 * -1 * -1]); } return pts; };
  [[16, 38, -0.6, 1], [14, 37, 0.4, 2], [12, 36, -0.2, 3], [10, 35, 0.3, 2], [8, 34, 0, 1]].forEach(([w, h, dx, b]) => rope(img, loopPts(w, h, dx).map(([x, y]) => [x, Math.max(36, y)]), { w: 3, R: RG, b }));
  for (let y = 35; y < 42; y++) for (let x = cx - 4; x <= cx + 4; x++) { const t = (y % 2) ? 2 : 3; img.px(x, y, RG[cl(t + (x > cx + 1 ? 1 : x < cx - 2 ? -1 : 0), 0, 4)]); }      // the seizing
  for (let x = cx - 4; x <= cx + 4; x++) img.px(x, 42, RG[1]);
  // the heaving line: a light coil of three turns hung on the hook's lip in front, its tail down to a monkey's fist below the hank
  const lx = cx + 9; for (const [d, b] of [[0, 3], [1.5, 2], [3, 3]]) { const pts = []; for (let k = 0; k <= 24; k++) { const a = -Math.PI / 2 + (k / 24) * Math.PI * 2; pts.push([lx + d * 0.4 + Math.cos(a) * (4 + d * 0.3), 49 + d * 0.6 + Math.sin(a) * (9 + d * 0.4)]); } rope(img, pts.map(([x, y]) => [x, Math.max(41, y)]), { w: 1, R: RB, b }); }
  for (let y = 38; y < 43; y++) for (let x = lx - 2; x <= lx + 2; x++) img.px(x, y, RB[(x + y) % 2 ? 2 : 3]); twine(img, [[cx + 3, 36], [lx - 1, 37], [lx, 38]], RB, 2);
  twine(img, [[lx + 1, 59], [lx + 2, 66], [lx + 1, 73], [lx + 1.5, 76]], RB, 2);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 4)) continue; const k = (i + j * 2) % 3; img.px(lx - 1 + i, 76 + j, RB[cl(2 + (i > 2 && j < 3 ? 1 : 0) - (j === 4 ? 1 : 0) - (k === 0 ? 1 : 0), 0, 3)]); }
  return []; });

// ------------------------------------------------------------ sc_cargo_sling
// a ceiling eye, a chain, a swivel and a cargo hook; a rope net sling gathered by its four legs on the hook, two salt sacks bulging in it
const cargoSling = () => mk(42, 86, (img) => {
  const cx = 21, ey = ceilEye(img, cx); chain(img, cx, ey, 22, { s: 6, sp: 4 });
  block(img, cx - 2, 22, 5, 4, I, 2, { hi: 1 }); for (let j = 26; j < 30; j++) { img.px(cx, j, I[2]); img.px(cx + 1, j, I[4]); }
  // the sacks: two salt sacks, tied necks up, bellies pressing out between the meshes
  const sack = (sx, sy, w, h, d) => { for (let j = 0; j < h; j++) { const v = j / (h - 1), hw = w / 2 * (v < 0.15 ? 0.55 + v * 3 : v > 0.85 ? 1 - (v - 0.85) * 1.6 : 1); for (let x = Math.round(sx - hw); x < Math.round(sx + hw); x++) { const u = (x + 0.5 - (sx - hw)) / (2 * hw);
      img.px(x, sy + j, RB[cl(2 + (u > 0.68 ? 1 : u < 0.2 ? -1 : 0) - d - (v > 0.82 ? 1 : 0) + (j < 2 ? 1 : 0), 0, 3)]); } } for (let i = -2; i <= 2; i++) img.px(Math.round(sx) + i, sy + 2, RG[2]); };
  sack(14, 48, 17, 31, 1); sack(27, 46, 19, 33, 0);
  // the net: four legs from the hook, then a diamond lattice of tarred rope over the sacks, a rope rim at its mouth
  const legs = [[5, 52], [13, 45], [29, 45], [37, 52]]; for (const [x, y] of legs) rope(img, [[cx + 0.5, 37], [x, y]], { w: 2, R: RG, b: 1 });
  const inBag = (x, y) => img.a(x, y) && y > 47;
  for (let y = 46; y < 82; y++) for (let x = 2; x < 40; x++) { if (!inBag(x, y)) continue; const m = mesh(x, y - 46, 7, 1.0); if (!m) continue; img.px(x, y, m === 3 ? RG[3] : m === 1 ? RG[2] : RG[1]); }
  rope(img, [[5, 52], [13, 46], [21, 45], [29, 46], [37, 52]], { w: 2, R: RG, b: 2 });
  // the hook, over the gathered leg eyes
  const hk = [[cx, 30], [cx, 34], [cx - 1, 37], [cx - 4, 38], [cx - 6, 36.5], [cx - 6.5, 34.5]]; rope(img, hk, { w: 3, R: I, b: 3, lay: 99 }); img.px(cx - 7, 34, I[5]);
  for (let i = -2; i <= 2; i++) img.px(cx + i, 38, RG[3]); rustSpot(img, cx - 1, 32);
  return []; });

export const ITEMS = [
  item('sc_net_swag', 'A tanned net slung between two ceiling hooks: cork floats along the sagging head-rope, the mesh hanging in a deep belly with lead sinkers, a dead herring and weed caught in it', 'ceil', netSwag),
  item('sc_block_tackle', 'Block and tackle: a chain from a ceiling eye to a strapped double block, four falls reeved to a single block with a swivel cargo hook, the hauling part slack in a bight', 'ceil', blockTackle),
  item('sc_hang_lantern', 'A pierced-tin lanthorn with warm horn panes hung on a tarred rope from a ceiling hook: pierced cone cap, straps, door hinges, a drip pan (flames)', 'ceil', hangLantern),
  item('sc_eel_pole', 'Eels drying on a bleached spar slung on two ropes from ceiling hooks, hung by twine through the gills, slick and tapering with a cold sheen', 'ceil', eelPole),
  item('sc_rope_hanks', 'Rope hanks on an iron S-hook under a chain: a heavy hawser hank seized at its neck, a light heaving line coiled in front with its monkey\'s fist dangling', 'ceil', ropeHanks),
  item('sc_cargo_sling', 'A cargo sling on a cargo hook under a swivel and chain: a tarred rope net gathered by four legs, two salt sacks bulging between its meshes', 'ceil', cargoSling),
];
