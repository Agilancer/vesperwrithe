// The Keep's columns and piers (floor) and two lights: a hall torch bracket and a lamp corona. Roster in _extras_a.mjs.
// Flames are the game's: a light flags each flame with `flames` and paints only the wick or the pitch's glowing crown. No candles (the game's are pickups).
import { X, idx, hash, cylTone, E, Z, Wd, HL, I, CP, G, GD, MB, BR, DP, BN, rc, hl, vl, gridHit, relief, houndHead, bellBig, bellS, bellG, postV, rod, seg } from './_extras_kit.mjs';
import { ringF, chainS, chainV, cloth, hoop, beamH } from './_scenery_kit.mjs';

const ct = cylTone;
// a band of masonry courses across [x0, x1] from y0 for h rows: 8-row courses, joints staggered, lit top row and east arris
const courses = (img, x0, x1, y0, h, R = HL, b = 4, seed = 1) => { for (let y = y0; y < y0 + h; y++) { const c = Math.floor((y - y0) / 8), r = (y - y0) % 8, jx = c % 2 ? -1 : x0 + 6 + Math.floor(hash(c, seed, 2) * (x1 - x0 - 12));
  for (let x = x0; x <= x1; x++) { let t = b + (hash(c, x > jx ? 1 : 0, seed + 4) > 0.6 ? 1 : 0); if (r === 7) t = b - 2; else if (r === 0) t += 1; if (x === jx) t = b - 2; else if (x === jx + 1 && r < 7) t += 1; else if (x === x1) t += 1; else if (x === x0) t -= 1;
    img.px(x, y, idx(R, t)); } } };   // big stones: a through-stone, then a pair

// ---------------------------------------------------------------- ex_pier_banner: a clustered hall-stone pier, an oxblood band round it and its banner with the bell
const pier = (img) => {
  for (let y = 12; y < 110; y++) { const drum = (y - 12) % 8 === 7;
    for (const [x, w, b] of [[4, 7, 3], [21, 7, 3], [10, 12, 4]]) for (let i = 0; i < w; i++) { let t = b + ct((i + 0.5) / w); if (drum) t -= 1; img.px(x + i, y, idx(HL, t)); }
    img.px(10, y, HL[1]); img.px(21, y, HL[2]); }                                                                   // the fillets between the shafts
  rc(img, 2, 0, 28, 4, HL[4]); hl(img, 2, 0, 28, HL[6]); hl(img, 2, 1, 28, HL[5]); hl(img, 2, 3, 28, HL[2]); vl(img, 29, 1, 2, HL[5]);   // abacus
  for (let y = 4; y < 10; y++) { const w = 26 - (y - 4), x0 = 16 - w / 2; for (let i = 0; i < w; i++) img.px(Math.round(x0) + i, y, idx(HL, 4 + ct((i + 0.5) / w))); }   // the bell of the capital
  for (const cx of [7, 16, 25]) { for (const [dx, dy] of [[-1, 0], [0, 0], [1, 0], [0, 1], [-2, 1], [2, 1], [0, 2]]) img.px(cx + dx, 5 + dy, HL[dx > 0 || dy === 0 ? 6 : 5]); img.px(cx, 8, HL[3]); }   // stiff-leaf knots
  hl(img, 4, 10, 24, HL[5]); hl(img, 4, 11, 24, HL[3]);                                                            // the necking
  rc(img, 2, 110, 28, 4, HL[4]); hl(img, 2, 110, 28, HL[6]); hl(img, 2, 113, 28, HL[2]);                           // the base's roll
  rc(img, 1, 114, 30, 14, HL[3]); hl(img, 1, 114, 30, HL[5]); hl(img, 1, 115, 30, HL[4]); vl(img, 30, 116, 11, HL[4]); vl(img, 1, 116, 11, HL[2]); hl(img, 1, 121, 30, HL[2]); hl(img, 1, 127, 30, HL[1]);   // plinth
  // the band: oxblood cloth bound round the shafts between iron collars, the banner hung from it
  for (let y = 33; y < 40; y++) for (let x = 3; x < 29; x++) { const w = x < 10 ? 0 : x < 22 ? 1 : 2, u = w === 1 ? (x - 10 + 0.5) / 12 : w === 0 ? (x - 3 + 0.5) / 7 : (x - 22 + 0.5) / 7;
    img.px(x, y, y === 33 || y === 39 ? idx(I, 2 + ct(u)) : idx(CP, 2 + ct(u) - (w === 1 ? 0 : 1))); }
  cloth(img, 9, 40, 14, 26, CP, 2, { tails: 'swallow', per: 5, ph: 1, trim: GD });
  for (let y = 40; y < 66; y++) { if (img.a(9, y)) img.px(9, y, G[1]); if (img.a(22, y)) img.px(22, y, G[2]); }
  bellG(img, 16, 44, GD, 2);
  return img;
};

// ---------------------------------------------------------------- ex_oak_post_antlers: a chamfered oak post on a stone pad, hound heads on its capital, a stag's antlers on its face
const post = (img) => {
  rc(img, 6, 118, 26, 8, HL[3]); hl(img, 6, 118, 26, HL[5]); hl(img, 6, 119, 26, HL[4]); vl(img, 31, 120, 5, HL[4]); vl(img, 6, 120, 5, HL[2]); hl(img, 6, 125, 26, HL[1]);   // the stone pad
  rc(img, 13, 22, 12, 96, Wd[3]); vl(img, 13, 22, 96, Wd[2]); vl(img, 14, 26, 88, Wd[1]); vl(img, 23, 26, 88, Wd[5]); vl(img, 24, 22, 96, Wd[4]);   // the post, both front arrises chamfered
  for (const y of [25, 114]) { img.px(14, y, Wd[3]); img.px(23, y, Wd[3]); }                                       // the chamfer stops
  for (let j = 26; j < 114; j++) for (const gx of [16, 19, 21]) if (hash(gx, j >> 2, 3) > 0.72) img.px(gx + ((j >> 3) % 2), j, Wd[2]);   // grain in short runs
  rc(img, 9, 12, 20, 10, Wd[3]); hl(img, 9, 12, 20, Wd[4]); hl(img, 9, 21, 20, Wd[1]); vl(img, 28, 13, 8, Wd[4]); vl(img, 9, 13, 8, Wd[2]);   // the capital block
  houndHead(img, 1, 12, -1, Wd, 3); houndHead(img, 26, 12, 1, Wd, 3);                                              // its hounds, looking out along the hall
  rc(img, 3, 3, 32, 9, Wd[3]); beamH(img, 3, 3, 32, 9, Wd, 2); vl(img, 3, 4, 7, Wd[1]); vl(img, 34, 4, 7, Wd[4]);   // the bolster under the beam
  hl(img, 0, 0, 38, Wd[4]); hl(img, 0, 1, 38, Wd[3]); hl(img, 0, 2, 38, Wd[1]);                                    // the beam it carries (its soffit)
  // the antlers: a frontlet of bone pinned to the post, two beams sweeping out and up, the tines standing up off them
  const B = Z.bone;
  for (const s of [-1, 1]) { const cx = 19 + s * 2; rod(img, cx, 36, cx + s * 7, 33, B, 1, 2); rod(img, cx + s * 7, 33, cx + s * 13, 27, B, 1, 2); rod(img, cx + s * 13, 27, cx + s * 14, 23, B, 1, 1);
    rod(img, cx + s * 4, 35, cx + s * 4, 30, B, 1, 1); rod(img, cx + s * 8, 32, cx + s * 9, 26, B, 1, 1); rod(img, cx + s * 11, 29, cx + s * 11, 24, B, 1, 1); img.px(cx + s * 5, 36, B[1]); }   // brow, bez, trez
  rc(img, 17, 34, 5, 5, B[2]); hl(img, 17, 34, 5, B[3]); img.px(21, 35, B[3]); hl(img, 17, 38, 5, B[1]); rc(img, 18, 39, 3, 2, Wd[1]);   // the frontlet and its shadow
  img.px(19, 36, I[3]);                                                                                             // the pin
  return img;
};

// ---------------------------------------------------------------- ex_marble_bell_column: dark veined marble on an attic base, the castle's bell as a gilt collar under the capital
const column = (img) => {
  rc(img, 1, 114, 26, 10, MB[3]); hl(img, 1, 114, 26, MB[5]); hl(img, 1, 115, 26, MB[4]); vl(img, 26, 116, 7, MB[4]); vl(img, 1, 116, 7, MB[2]); hl(img, 1, 123, 26, MB[1]);   // plinth
  for (const [y, h, x0, x1, b] of [[110, 4, 2, 25, 3], [108, 2, 5, 22, 1], [105, 3, 4, 23, 3]]) for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) img.px(x, y + j, idx(MB, b + ct((x - x0 + 0.5) / (x1 - x0 + 1)) + (j === 0 && b > 1 ? 1 : 0) - (j === h - 1 && h > 2 ? 1 : 0)));   // torus, scotia, torus
  for (let y = 28; y < 105; y++) for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14; let t = 2 + ct(u);
    for (const [y0, k, ph] of [[36, 0.55, 0], [62, -0.45, 2], [86, 0.7, 5]]) { const vy = y0 + i * k + Math.round(Math.sin((i + ph) / 2.5) * 1.2); if (y === Math.round(vy)) t += 2; else if (y === Math.round(vy) + 1) t -= 1; }
    img.px(7 + i, y, idx(MB, t)); }                               // dark marble, three long veins running aslant
  // the gilt collar cast as the bell: a crown loop, a waist, flaring to a lipped mouth round the shaft
  for (let y = 15; y < 29; y++) { const v = (y - 15) / 13, hw = 7.5 + Math.pow(v, 2) * 4.5 + (y >= 27 ? 1 : 0), x0 = Math.round(14 - hw), x1 = Math.round(14 + hw);
    for (let x = x0; x < x1; x++) { let t = 2 + ct((x - x0 + 0.5) / (x1 - x0)); if (y === 15) t += 1; if (y === 26) t += 1; if (y === 28) t -= 1; img.px(x, y, idx(GD, t)); } }
  hl(img, 7, 22, 14, G[1]); for (let x = 7; x < 21; x += 3) img.px(x + 1, 21, G[3]);                               // an inscription band
  rc(img, 6, 12, 16, 3, MB[4]); hl(img, 6, 12, 16, MB[6]); hl(img, 6, 14, 16, MB[2]);                              // the astragal
  for (let y = 5; y < 12; y++) { const w = 16 + (12 - y) * 1.2, x0 = Math.round(14 - w / 2); for (let i = 0; i < Math.round(w); i++) img.px(x0 + i, y, idx(MB, 4 + ct((i + 0.5) / w) + (y === 5 ? 1 : 0))); }   // the echinus
  rc(img, 2, 0, 24, 5, MB[4]); hl(img, 2, 0, 24, MB[7]); hl(img, 2, 1, 24, MB[5]); hl(img, 2, 4, 24, MB[2]); vl(img, 25, 1, 3, MB[5]);   // the abacus
  return img;
};

// ---------------------------------------------------------------- ex_hood_springer: a fireplace's moulded stone jamb, its carved capital, the hood's corbelled courses stepping out over it
// In the Keep's hall stone at the wall's own pitch (base 3, 8-row courses); the fire opening is to the east, so the corbels step out that way.
const JP = [2, 3, 3, 3, 3, 3, 4, 1, 2, 3, 4, 5, 1, 4, 3, 3, 3, 4];                                                // west to east: fascia, fillet, hollow, the roll (lit east), hollow, fillet, reveal
const springer = (img) => {
  for (let y = 44; y < 104; y++) { const r = (y - 44) % 8, stop = y >= 100;
    JP.forEach((t, i) => { let tt = t; if (stop && (i === 7 || i === 12)) tt = y === 100 ? 2 : 3; if (stop && i >= 9 && i <= 11) tt = y === 100 ? 4 : 3; if (r === 7 && !stop) tt = i >= 9 && i <= 11 ? 2 : 1; img.px(10 + i, y, idx(HL, tt)); }); }   // the jamb in drums; the roll dies into a stop
  rc(img, 8, 104, 22, 16, HL[3]); hl(img, 9, 104, 20, HL[5]); hl(img, 8, 105, 22, HL[4]); vl(img, 29, 106, 13, HL[4]); vl(img, 8, 106, 13, HL[2]); hl(img, 8, 111, 22, HL[1]); hl(img, 8, 119, 22, HL[1]);   // the base, two courses
  // the capital: an abacus, a bell carved with the castle's bell between two knots of stiff leaf, the astragal
  rc(img, 9, 42, 20, 2, HL[3]); for (let x = 9; x < 29; x++) { img.px(x, 42, idx(HL, 4 + ct((x - 9 + 0.5) / 20))); img.px(x, 43, HL[1]); }
  for (let y = 36; y < 42; y++) { const w = 22 - Math.round((y - 36) * 0.8), x0 = Math.round(19 - w / 2); for (let i = 0; i < w; i++) img.px(x0 + i, y, idx(HL, 2 + ct((i + 0.5) / w) - (y === 36 ? 1 : 0))); }   // the bell of the capital, shaded under the abacus
  for (const kx of [11, 26]) { for (const [dx, dy, t] of [[0, 0, 5], [1, 0, 5], [-1, 1, 4], [0, 1, 5], [1, 1, 4], [2, 1, 4], [0, 2, 4], [1, 2, 3], [-1, 3, 2], [0, 3, 2], [1, 3, 2]]) img.px(kx + dx, 36 + dy, HL[t]); }   // stiff-leaf knots
  bellS(img, 19, 35, HL, 5);                                                                                        // the bell, carved
  rc(img, 7, 32, 24, 4, HL[3]); hl(img, 7, 32, 24, HL[5]); hl(img, 7, 33, 24, HL[4]); hl(img, 7, 35, 24, HL[1]); vl(img, 30, 33, 2, HL[4]);   // the abacus
  // the hood's corbelling: three courses, each stepping out east over the one below, an ovolo on its lower edge
  for (const [y, x1, jx] of [[24, 33, 21], [16, 36, 14], [8, 39, 27]]) { for (let j = 0; j < 8; j++) for (let x = 7; x <= x1; x++) { let t = j === 0 ? 4 : j === 5 ? 4 : j === 6 ? 2 : j === 7 ? 1 : 3; if (x === x1 && j < 6) t = 4; else if (x === 7 && j > 0 && j < 6) t = 2; if (x === jx && j < 6) t = 1; img.px(x, y + j, HL[t]); } }
  // above them, the foot of the hood: its moulded lower edge and the first stones of its face, leaning in to the flue
  for (let y = 0; y < 8; y++) { const xw = y >= 5 ? 7 : 7 + Math.round((5 - y) * 0.8); for (let x = xw; x < 40; x++) { let t = y === 5 ? 5 : y === 6 ? 4 : y === 7 ? 1 : 3; if (x === xw && y < 5) t = 4; if (x === 24 && y < 5) t = 1; img.px(x, y, HL[t]); } }
  return img;
};

// ---------------------------------------------------------------- ex_torch_bracket: a scrolled wall plate, a twisted arm and its stay, a ring and a cup holding a pitch-wrapped torch
const torch = (img) => {
  // the wall plate: an iron bar with C-scrolls curled at both ends, nailed
  rc(img, 3, 14, 3, 26, I[2]); vl(img, 5, 14, 26, I[3]); vl(img, 3, 14, 26, I[1]);
  for (const [cy0, up] of [[12, 1], [41, -1]]) ringF(img, 6, cy0, 3, I, 3, 1);
  for (const y of [18, 34]) { img.px(4, y, I[4]); img.px(4, y + 1, I[0]); }
  // the arm, twisted, out from the plate to the ring; a scrolled stay under it
  for (let x = 6; x < 17; x++) { const y = 31 - Math.round((x - 6) * 0.55); img.px(x, y, (x % 3 === 0) ? I[4] : I[2]); img.px(x, y + 1, (x % 3 === 1) ? I[3] : I[1]); }
  for (let j = 0; j < 9; j++) { const x = 6 + Math.round(Math.sin(j / 8 * Math.PI / 2) * 6), y = 39 - j; img.px(x, y, I[2]); img.px(x + 1, y, I[3]); }
  ringF(img, 9, 34, 2, I, 3, 1);
  // the torch: an oak shaft leaning out, in a cup at its foot and the ring at its waist
  rod(img, 17, 36, 20, 10, Wd, 3, 3);
  for (let y = 31; y < 37; y++) { const hw = 3 - Math.floor((y - 31) / 2); for (let x = 17 - hw; x <= 17 + hw; x++) img.px(x, y, idx(I, 2 + (x > 17 ? 1 : 0) + (y === 31 ? 1 : 0) - (x < 17 - hw + 1 ? 1 : 0))); }   // the cup
  img.px(17, 37, I[2]); img.px(17, 38, I[3]);                                                                      // its finial knob
  for (let x = 15; x < 23; x++) { img.px(x, 23, x > 19 ? I[4] : I[3]); img.px(x, 24, I[1]); }                     // the ring round its waist
  // the head: tow wound on, soaked in pitch, its crown glowing
  for (let y = 3; y < 14; y++) { const hw = y < 5 ? 2 : y > 11 ? 2 : 3, cx = 20; for (let x = cx - hw; x <= cx + hw; x++) { const u = (x - (cx - hw) + 0.5) / (2 * hw + 1); let c = idx(DP, 1 + ct(u)); if ((y + (x > cx ? 1 : 0)) % 3 === 0) c = u > 0.6 ? Z.dirt[3] : Z.dirt[2]; img.px(x, y, c); } }
  hl(img, 19, 2, 3, E.flame[0]); img.px(21, 3, E.flame[1]);                                                       // the crown, alight
  return { img, flames: [[20, 2]] };
};

// ---------------------------------------------------------------- ex_lamp_corona: an iron hoop on four chains from a ring on a ceiling hook, seven bronze oil lamps seated in cups on it, a gilt bell pendant
// Each lamp is a cruse: a squat bronze body, a filling knob, a handle and a spout turned outward with its wick; the flames are the game's, flagged at the spouts.
const corona = (img) => {
  hl(img, 29, 0, 7, I[3]); img.px(35, 0, I[4]); vl(img, 32, 1, 3, I[3]); img.px(33, 1, I[2]); img.px(31, 5, I[3]); img.px(30, 4, I[2]);   // the ceiling plate and its hook
  ringF(img, 32, 7, 3, I, 3, 1);
  const top = 46, rx = 28, ry = 4, cx = 32, rimNear = (x) => Math.round(top + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) * 0.5);
  for (const ax of [6, 21, 43, 58]) chainS(img, 32, 10, ax, top - (ax === 21 || ax === 43 ? ry : 0) - 1, I, 0);   // the chains to the hoop
  for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx) / rx, yb = Math.round(top - ry * Math.sqrt(Math.max(0, 1 - u * u))); img.px(x, yb, I[1]); img.px(x, yb - 1, I[2]); }   // the far half of the hoop
  const flames = [], lamp = (x, yb, dir, b) => {
    rc(img, x - 2, yb, 5, 1, I[2]); img.px(x + 2, yb, I[3]); img.px(x - 2, yb, I[1]);                            // the iron cup it sits in
    for (const [y, hw] of [[yb - 1, 2], [yb - 2, 3], [yb - 3, 2]]) for (let i = -hw; i <= hw; i++) img.px(x + i, y, idx(BR, b + ct((i + hw + 0.5) / (2 * hw + 1)) + (y === yb - 3 ? 1 : 0)));   // the body
    img.px(x, yb - 4, BR[b + 2]); img.px(x - dir * 4, yb - 2, BR[b - 1]); img.px(x - dir * 4, yb - 3, BR[b]);     // the filling knob, the handle
    img.px(x + dir * 4, yb - 2, BR[b + 1]); img.px(x + dir * 5, yb - 3, BR[b + (dir > 0 ? 2 : 1)]); img.px(x + dir * 5, yb - 4, DP[0]);   // the spout, its wick
    flames.push([x + dir * 5, yb - 5]); };
  for (const k of [0, 1, 2]) { const x = Math.round(cx - Math.cos(Math.PI * (k + 1) / 4) * (rx - 4)); lamp(x, top - ry - 1, x < cx ? -1 : 1, 2); }   // three on the far side of the hoop
  for (let x = cx - rx; x <= cx + rx; x++) { const yb = rimNear(x); for (let j = 0; j < 4; j++) img.px(x, yb + j - 1, idx(I, 2 + ct((x - (cx - rx) + 0.5) / (2 * rx + 1)) + (j === 0 ? 1 : j === 3 ? -1 : 0))); }   // the near band
  for (let x = cx - rx + 2; x < cx + rx - 1; x += 4) { const yb = rimNear(x) - 2; img.px(x, yb, I[3]); img.px(x - 1, yb + 1, I[2]); img.px(x + 1, yb + 1, I[3]); }   // the cresting
  for (const k of [0, 1, 2, 3]) { const x = Math.round(cx - Math.cos(Math.PI * (k + 0.5) / 4) * (rx - 1)); lamp(x, rimNear(x) - 3, x < cx ? -1 : 1, 3); }   // four on the near side
  chainV(img, cx, top + 5, top + 12); bellBig(img, cx, top + 13, 9, GD, 2);                                        // the pendant: a chain from the hoop's heart to a gilt bell
  return { img, flames };
};

export const ITEMS = [
  X('ex_pier_banner', 'Clustered stone pier, an oxblood band round it and its banner with the bell', 'floor', 32, 128, pier, { ol: true }),
  X('ex_oak_post_antlers', 'Carved oak post: hounds on its capital, a stag\'s antlers on its face', 'floor', 38, 126, post, { ol: true }),
  X('ex_marble_bell_column', 'Dark marble column with a gilt collar cast as the castle bell', 'floor', 28, 124, column, { ol: true }),
  X('ex_hood_springer', 'Fireplace jamb with a carved capital and the hood\'s corbelled springer over it', 'floor', 40, 120, springer, { ol: true }),
  X('ex_torch_bracket', 'Wrought-iron hall torch bracket with a pitch-wrapped torch', 'wall', 26, 44, torch, { ol: true }),
  X('ex_lamp_corona', 'Lamp corona: an iron hoop of seven bronze oil lamps in cups, on a ceiling hook, a gilt bell pendant', 'ceil', 64, 72, corona, { ol: true }),
];
