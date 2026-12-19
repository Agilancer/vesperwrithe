// The Castle Keep • The bronze warden under his cloth of estate
// The worked example of a plate painted with the atelier (panels/_atelier.mjs): every cell is built in passes
// (silhouette, structure, secondary forms, light, material, age, detail, clean-up), never from flat circles and stars.
// Voice of the Keep (docs/KEEP_ART.md): candle-warm hall stone, oxblood cloth, restrained gilt, black iron, bell bronze.
import { cell, niche, ashlar, steps, moulding, block, shaft, cloth, glass, bar, hang, stain, shade, finish, archIn, archTop,
  sculpt, trim, rivets, engrave, crack, blade, guard, pommel, joint, rim, despeckle, inlay, tone, ix, ON, Img, ENV as E, hash, fbm, lerp, clamp } from './_atelier.mjs';

const S = E.hall, CP = E.carpet, G = E.gold, I = E.iron, BZ = E.bronze, V = E.verdigris, W = E.wood;
const INKS = S[0];

// ---- the castle's device as the Keep bears it: a crown over a bell. Rows of a character grid; '#' body, '+' lit, '-' shade
const CROWN_BELL = [
  '..+...+...+..',
  '.+#..+#+..#+.',
  '.##+.###.+##.',
  '.###########.',
  '.-#########+.',
  '.............',
  '.....+#+.....',
  '....+###.....',
  '...+####+....',
  '...#####+....',
  '..-#####++...',
  '..-######+...',
  '.--#######+..',
  '.-#########+.',
  '.....-#+.....'];
function charge(img, x, y, R, b = 3) { CROWN_BELL.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch !== '.') img.px(x + i, y + j, ix(R, ch === '+' ? b + 1 : ch === '-' ? b - 1 : b)); } }); }

// ================================================================ the warden: a bronze knight leaning on his sword
// cast in bell bronze, a head and a half over life (150 px: Straker is 64), gone green in the hollows. His weight is on
// his right leg; a kite shield stands against the left; his cloak falls full on one side and is caught back on the other.
function warden(cx, feet) {
  const L = new Img(320, 288), P = (dx, y) => [cx + dx, y], poly = (...a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(P(a[i], a[i + 1])); return o; };
  const plate = { bevel: 3, base: 0.42, contrast: 0.5, spec: true, specAt: 0.8, core: true }, limb = { ...plate, bevel: 4 };
  // a part laid over what is already there: the older work keeps a dark line along the new part's west side and foot
  const part = (shape, o, R = BZ) => { let m = new Img(320, 288); if (shape instanceof Img) m = shape; else if (typeof shape === 'function') shape(m); else m.poly(shape, ON);
    for (let y = 0; y < 288; y++) for (let x = 0; x < 320; x++) if (!m.a(x, y) && L.a(x, y) && (m.a(x + 1, y) || m.a(x, y - 1))) L.px(x, y, BZ[0]);
    return sculpt(L, m, R, o); };
  const oval = (dx, y, rx, ry) => (M) => M.ellipse(cx + dx + 0.5, y, rx, ry, ON);
  // -- the cloak behind him: heavy folds down to the plinth on his right, caught back behind the shield on his left
  const fold = (x, y) => Math.sin((x - cx) * 0.7 + (y - 100) * 0.03);
  part(poly(-20, 98, 20, 98, 30, 126, 31, 170, 27, 204, 18, 210, -26, 220, -41, 220, -38, 168, -31, 126), { bevel: 5, base: 0.16, contrast: 0.26, fn: (x, y, v) => v + (fold(x, y) > 0.5 ? 0.13 : fold(x, y) < -0.5 ? -0.08 : 0) });
  // -- legs: cuisse, poleyn with its wing, greave, sabaton. His right leg (our left) carries him; the left is eased, its foot turned out
  for (const [s, kx, toe] of [[-1, 0, 13], [1, 1, 17]]) {
    const x = s * (9 + kx);
    part(poly(x - 7, 156, x + 7, 156, x + 6, 181, x - 6, 181), limb);                                           // cuisse
    part(poly(x - 5, 188, x + 5, 188, x + 4, 211, x - 4, 211), { ...limb, base: 0.4 });                         // greave
    engrave(L, [P(x + 1, 190), P(x + 1, 209)], BZ, null, { dark: 5, lip: false });                                // its keel catches the light
    part(poly(x - 7, 179, x + 7, 179, x + 8, 185, x + 5, 191, x - 5, 191, x - 8, 185), { ...plate, base: 0.52, dome: 0.2 });   // poleyn
    part(poly(x + s * 6, 181, x + s * 12, 184, x + s * 7, 190), { bevel: 2, base: 0.36, spec: true });           // its wing, to the outside
    part(poly(x - 5, 209, x + 5, 209, x + s * toe, 216, x + s * toe, 220, x - s * 6, 220, x - s * 6, 214), { ...plate, base: 0.44 });   // sabaton
    for (let k = 1; k < 4; k++) engrave(L, [P(x + s * (k * 3 - 1), 212 + k), P(x + s * (k * 3 - 1), 219)], BZ, null, { dark: 1, lip: false });   // its lames
  }
  // -- the skirt: the surcoat's tongue between the tassets, a fauld of four lames over them
  part(poly(-6, 148, 6, 148, 5, 172, 0, 179, -5, 172), { bevel: 2, base: 0.26, contrast: 0.36, fn: (x, y, v) => v + ((x - cx + 9) % 4 === 0 ? -0.14 : 0) });
  for (const s of [-1, 1]) part(poly(s * 4, 146, s * 20, 145, s * 22, 160, s * 14, 168, s * 5, 164), { ...plate, base: 0.4 });
  const fauld = part(poly(-16, 131, 16, 131, 20, 149, -20, 149), { ...plate, base: 0.44, bevel: 4 });
  for (let k = 1; k < 4; k++) engrave(L, [P(-19, 131 + k * 4.5), P(19, 131 + k * 4.5)], BZ, fauld, { dark: 1 });
  rivets(L, [P(-17, 151), P(15, 151)], BZ);
  // -- breast: a keeled plate drawn in to the waist, a belt with its plaque
  const breast = part(poly(-18, 98, 18, 98, 21, 110, 15, 128, 0, 133, -15, 128, -21, 110), { ...plate, bevel: 6, base: 0.46, dome: 0.22 });
  engrave(L, [P(1, 101), P(1, 130)], BZ, breast, { dark: 5, lip: false }); engrave(L, [P(0, 101), P(0, 130)], BZ, breast, { dark: 2, lip: false });   // the keel: lit on its east flank
  engrave(L, [P(-16, 112), P(-8, 117), P(-2, 118)], BZ, breast, { dark: 1 }); engrave(L, [P(4, 118), P(10, 117), P(17, 112)], BZ, breast, { dark: 1 });       // the cut of the pectoral
  part(poly(-16, 129, 16, 129, 17, 135, -17, 135), { bevel: 2, base: 0.32, spec: true });
  part(poly(-4, 128, 4, 128, 4, 136, 0, 139, -4, 136), { bevel: 2, base: 0.62, spec: true });
  // -- the kite shield stood against his left leg, the crown and bell raised on it
  const sh = part(poly(10, 167, 23, 163, 37, 166, 39, 187, 33, 206, 25, 221, 16, 205, 10, 186), { bevel: 4, base: 0.42, contrast: 0.46, dome: 0.26, spec: true });
  trim(L, sh, BZ, { w: 2, inset: 1, base: 0.66 });
  inlay(L, sh, (t) => charge(t, cx + 18, 172, BZ, 5));
  rivets(L, [P(23, 166), P(14, 187), P(34, 187)], BZ, sh);
  // -- the sword: iron, point on the plinth between his feet
  const J = joint([cx + 0.5, 148], 0, 0);
  { const m = new Img(320, 288); blade(m, J, 2, 71, 3.2, I, { fuller: true, fullerW: 0.7, tip: 9, taper: 0.62 }); const pic = Img.from(m); part(m, { bevel: 9, fn: (x, y) => ({ c: pic.get(x, y) }) }); }
  guard(L, J, 0, 13, BZ, { w: 3, curl: 2 });
  // -- arms: rerebrace, couter, vambrace coming in to the hilt; the pauldron's cop over two lames
  for (const s of [-1, 1]) {
    part(poly(s * 21, 106, s * 30, 106, s * 31, 127, s * 23, 128), limb);                                       // upper arm
    part(poly(s * 24, 123, s * 32, 126, s * 30, 134, s * 8, 144, s * 6, 137), { ...limb, base: 0.44 });          // forearm
    part(oval(s * 28, 128.5, 5.5, 5.5), { ...plate, base: 0.52, dome: 0.3 });                                    // couter
    const lm = part(poly(s * 17, 105, s * 33, 105, s * 34, 117, s * 19, 117), { ...plate, base: 0.38 });          // the lower lames
    engrave(L, [P(s * 18, 111), P(s * 33, 111)], BZ, lm, { dark: 1 });
    part(oval(s * 24, 102, 11, 8), { ...plate, bevel: 4, base: 0.5, dome: 0.34 });                                // the cop
    rivets(L, [P(s * 24 - 1, 106)], BZ);
  }
  // both gauntlets folded on the grip, the left over the right, the pommel standing above them
  for (const [dx, y] of [[-3, 142], [3, 139]]) { part(oval(dx, y, 6, 4.2), { ...plate, bevel: 2, base: 0.54, dome: 0.25 }); for (let k = -1; k <= 1; k++) engrave(L, [P(dx + k * 3, y - 1), P(dx + k * 3, y + 3)], BZ, null, { dark: 1, lip: false }); }
  { const m = new Img(320, 288); m.ellipse(cx + 0.5, 132.5, 3.4, 3.4, ON); part(m, { bevel: 2, base: 0.6, dome: 0.3, spec: true }); L.rect(cx - 1, 132, 2, 2, CP[3]); L.px(cx, 132, CP[5]); }
  // -- gorget, the great helm with its sights and breaths, turned a touch to the light, and the crown riveted round it
  part(poly(-10, 93, 10, 93, 14, 101, -14, 101), { ...plate, base: 0.4 });
  const helm = part(poly(-9, 95, -12, 84, -11, 73, -7, 67, 1, 65, 8, 67, 11, 73, 12, 84, 10, 95, 1, 98), { ...plate, bevel: 5, base: 0.5, dome: 0.3 });
  engrave(L, [P(3, 68), P(3, 96)], BZ, helm, { dark: 5, lip: false }); engrave(L, [P(2, 68), P(2, 96)], BZ, helm, { dark: 1, lip: false });   // the ridge
  for (const [a, b] of [[-9, 0], [5, 10]]) for (let i = a; i <= b; i++) { L.px(cx + i, 81, BZ[0]); L.px(cx + i, 82, BZ[0]); if (helm.a(cx + i, 83)) L.px(cx + i, 83, BZ[5]); }   // the sights
  for (let k = 0; k < 3; k++) for (const y of [87, 88, 91, 92]) L.px(cx + 5 + k * 2, y, BZ[0]);                                          // the breaths, in pairs
  rivets(L, [P(-9, 77), P(8, 77)], BZ, helm);
  for (let j = 0; j < 4; j++) for (let i = -12; i <= 12; i++) L.px(cx + i, 70 + j, ix(G, j === 0 ? 3 : i > 7 ? 3 : i < -9 ? 1 : 2));            // the circlet
  for (const [dx, h] of [[-11, 5], [-5, 3], [0, 7], [6, 3], [11, 5]]) for (let j = 0; j < h; j++) { const w = j < 2 ? 0 : 1; for (let i = -w; i <= w; i++) L.px(cx + dx + i, 70 - h + j, ix(G, i > 0 || (j < 2 && dx >= 0) ? 4 : dx < -6 ? 1 : 2)); }
  L.rect(cx, 71, 2, 2, CP[3]); L.px(cx + 1, 71, CP[5]);
  // -- age: verdigris where the wet lies (under the cops, in the folds, round the feet), in thin runs, never specks
  for (let y = 66; y < 221; y++) for (let x = 100; x < 220; x++) { const c = L.get(x, y); if (c !== BZ[1] && c !== BZ[2]) continue;
    const wet = fbm(x / 4.5, y / 14, 31, 2) + (y > 200 ? 0.08 : 0); if (wet > 0.74) L.px(x, y, c === BZ[1] ? V[0] : V[1]); }
  rim(L, { up: 1, peak: true, cap: 1, only: (x, y, R) => R === BZ }); despeckle(L, { keep: (c) => c === CP[5] });
  L.outline(BZ[0]);
  return L;
}

// ================================================================ the shrine
function shrine(img) {
  const cx = 160, ys = 158, w = 112, base = 264;
  // the niche: its recess wall in close courses, darker than the room's
  const n = niche(img, { cx, ys, base, w, k: 0.4, R: S, b: 4, mould: 12, course: 10, seed: 11 });
  // capitals at the springing and bases at the foot of each jamb
  for (const s of [-1, 1]) { const x = cx + s * (w - 6);
    moulding(img, x, ys - 9, [[9, 2, 'f'], [8, 2, 'h'], [10, 3, 'r'], [7, 2, 'c']], S, 4);
    moulding(img, x, base - 12, [[7, 2, 'r'], [8, 3, 'c'], [10, 3, 'r'], [11, 4, 'f']], S, 4); }
  // the keystone's boss: a bell, cut small
  { const ty = n.top + 1; block(img, cx - 6, ty, 12, 13, S, 4, { chips: 0 }); for (const [j, a, b] of [[3, -1, 1], [4, -2, 2], [5, -2, 2], [6, -3, 3], [7, -3, 3], [8, -4, 4], [10, -1, 1]]) for (let i = a; i < b; i++) img.px(cx + i, ty + j, ix(S, i >= b - 2 ? 6 : 2)); }

  // the cloth of estate: hung by rings on an iron rod, woven with a lozenge diaper, bordered in dull gilt
  const ry = 96, hw = 76, top = [], hem = [];
  for (let k = 0; k <= 8; k++) { const u = k / 8, x = cx - hw + u * 2 * hw; top.push([x, ry + 4 + (k % 2 ? 3 : 0)]); hem.push([cx - hw - 5 + u * (2 * hw + 10), 246 + Math.round(Math.sin(u * 9) * 2)]); }
  const dark = [CP[0], CP[0], CP[1], CP[1], CP[2]], field = [CP[0], CP[1], CP[1], CP[2], CP[3]], gilt = [BZ[2], BZ[3], BZ[4], BZ[5]];
  cloth(img, top, hem, (u, v) => {
    if (u < 0.05 || u > 0.95 || v > 0.955) return gilt;
    if ((u > 0.07 && u < 0.085) || (u > 0.915 && u < 0.93) || (v > 0.925 && v < 0.94)) return gilt;
    const U = u * 152, Y = v * 150, a = ((U + Y) % 18 + 18) % 18, b = ((U - Y) % 18 + 18) % 18; return a < 2 || b < 2 || (Math.abs(a - 10) < 1.5 && Math.abs(b - 10) < 1.5) ? dark : field;
  }, { folds: 6, depth: 0.42, base: 0.46, lean: 0.12, sway: 0.07, turn: 0.14, fall: 0.1 });
  for (let x = cx - hw - 4; x <= cx + hw + 4; x += 3) { const y = 247 + Math.round(Math.sin(((x - (cx - hw - 5)) / (2 * hw + 10)) * 9) * 2); if (img.get(x, y - 1) >>> 24) { img.px(x, y, BZ[4]); img.px(x, y + 1, BZ[3]); img.px(x, y + 2, BZ[2]); } }   // the fringe
  bar(img, [cx - hw - 8, ry], [cx + hw + 8, ry], I, 3, 2);
  for (const s of [-1, 1]) { img.rect(cx + s * (hw + 9) - 2, ry - 2, 4, 7, I[2]); img.px(cx + s * (hw + 9) - 1, ry - 2, I[5]); img.px(cx + s * (hw + 9), ry - 2, I[4]); bar(img, [cx + s * (hw + 3), ry - 12], [cx + s * (hw + 3), ry], I, 2, 1); }
  for (let k = 0; k <= 8; k += 1) { const x = Math.round(cx - hw + (k / 8) * 2 * hw); if (k % 2 === 0) { img.rect(x - 1, ry + 2, 3, 3, BZ[3]); img.px(x, ry + 2, BZ[5]); img.px(x, ry + 3, CP[0]); } }
  // the cloth throws the warden's shadow on itself, down his west side (the light is upper right)
  // (laid after he is painted: see below)

  // the plinth: a moulded die with a sunk panel, its legend worn to ticks
  const py = 220;
  moulding(img, cx, py, [[45, 3, 'f'], [43, 3, 'r'], [39, 2, 'h'], [37, 25, 'f'], [42, 4, 'c'], [47, 7, 'f']], S, 5);
  for (let j = 0; j < 19; j++) for (let i = -30; i < 30; i++) { const e = j === 0 || i === -30, l = j === 18 || i === 29; img.px(cx + i, py + 11 + j, ix(S, e ? 2 : l ? 6 : 3)); }
  charge(img, cx - 6, py + 13, S, 5);
  for (const sx of [-25, 12]) for (let k = 0; k < 5; k++) { const x = cx + sx + k * 3; img.px(x, py + 17, S[1]); img.px(x, py + 18, S[1]); if (hash(k, sx, 3) > 0.4) img.px(x + 1, py + 18, S[1]); if (hash(k, sx, 5) > 0.5) { img.px(x, py + 22, S[1]); img.px(x + 1, py + 22, S[1]); } }
  crack(img, [cx + 31, py + 9], 20, 26, S, null, { seed: 5, dark: 1, light: 6 });

  // the warden, and the shadow he throws on the cloth behind him
  const kn = warden(cx, py);
  shade(img, (x, y) => kn.a(x + 7, y - 5) && !kn.a(x, y), 1, [cx - 70, 70, cx + 60, py]);
  img.blit(kn, 0, 0);

  // the dais: three steps, trodden in the middle
  steps(img, cx, 288, [[156, 8], [142, 8], [128, 8]], S, 4, { seed: 21 });
  shade(img, (x, y) => y >= 264 && y < 267 && Math.abs(x - cx) < 49, 1);                                                                // the plinth's contact shadow
  // what the household still leaves him: a dry wreath against the plinth, two spent candle stubs on the top step
  { const wx = cx - 33, wy = 254; for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2, x = Math.round(wx + Math.cos(t) * 7), y = Math.round(wy + Math.sin(t) * 8); img.rect(x - 1, y - 1, 3, 2, a % 3 ? W[2] : W[3]); img.px(x + 1, y - 1, W[4]); img.px(x - 1, y, W[1]); } }
  for (const [x, h] of [[cx + 60, 7], [cx + 67, 4]]) { img.rect(x, 264 - h, 3, h, E.wax[1]); img.px(x + 2, 264 - h, E.wax[2]); img.px(x, 263, E.wax[0]); img.px(x + 1, 264 - h - 1, S[1]); img.rect(x - 1, 263, 5, 1, E.wax[0]); }
  stain(img, [[cx - 96, ys + 2, 30, 3], [cx + 92, ys + 6, 22, 2], [cx - 40, n.top + 26, 18, 2]], { seed: 9 });
  finish(img, { name: 'keep shrine', ink: INKS, keep: (c) => c === CP[5] });
}

// ================================================================ bay A: a two-light window of heraldic glass
function window2(img) {
  const cx = 80, ys = 96, w = 62, floor = 256, sill = 232;
  ashlar(img, cx - w - 6, 240, (w + 6) * 2, 48, S, { b: 3, course: 12, seed: 4, in: (x, y) => y >= 240 });
  niche(img, { cx, ys, base: sill, w, k: 0.6, R: S, b: 4, mould: 10, seed: 23, back: () => S[0] });
  // tracery in bars: a mullion, the heads of two lancets, a quatrefoil's ring in the head; everything else is glass
  const head = (x, y) => archIn(x, y, cx, ys, w - 10, 0.6), qy = ys - 22;
  const lanD = (x, y) => Math.max(archIn(x, y, cx - 26, ys + 22, 26, 0.75), archIn(x, y, cx + 26, ys + 22, 26, 0.75));
  const quatD = (x, y) => { let d = -99; for (const [ax, ay] of [[0, -8], [0, 8], [-8, 0], [8, 0]]) d = Math.max(d, 8.5 - Math.hypot(x + 0.5 - cx - ax, y + 0.5 - qy - ay)); return d; };
  const stone = (x, y) => { const l = lanD(x, y), q = quatD(x, y); if (q > 0) return false; if (q > -2.6) return true; if (l > 0) return Math.abs(x + 0.5 - cx) < 1.6 && false; if (l > -2.6) return true; return Math.abs(x + 0.5 - cx) < 2 && y > qy + 14; };
  const light = (x, y) => { if (y >= sill - 2) return 0; const h = head(x, y); if (h <= 0 || stone(x, y)) return 0; let d = h; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (stone(x + i, y + j)) d = Math.min(d, 1); return d; };
  for (let y = 0; y < sill; y++) for (let x = 0; x < 160; x++) { if (head(x, y) <= 0 || !stone(x, y)) continue;
    const e = !stone(x + 1, y), t = !stone(x, y - 1), wst = !stone(x - 1, y);
    img.px(x, y, ix(S, e ? 6 : t ? 5 : wst ? 2 : 4)); }                                                                            // the bars: lit on their east and upper arrises
  // glass: smoky red quarries banded with amber, a shield of arms in each light, a bell in the quatrefoil
  const shield = (x, y, sx, sy, flip) => { const dx = x + 0.5 - sx, dy = y - sy, hw2 = 14 - Math.max(0, dy - 16) * 0.8; if (dy < 0 || dy > 34 || Math.abs(dx) > hw2) return null;
    if (Math.abs(dx) > hw2 - 1.5 || dy < 2) return [G, 0.42];
    if (dy > 4 && dy < 9 && Math.abs(dx) < 7 && (dy > 6 || Math.floor(Math.abs(dx)) % 3 !== 1)) return [G, 0.85];                 // the crown in chief
    if (dy > 11 && dy < 24 && Math.abs(dx) < 1.5 + (dy - 11) * 0.42) return [G, dx > 0 ? 0.9 : 0.7];                               // the bell
    return (dx < 0) !== flip ? [E.carpet, 0.66 - dy * 0.006] : [I, 0.5]; };
  glass(img, light, { quarry: 9, bar: 38, box: [0, 0, 160, sill], seed: 9, pane: (x, y) => {
    if (quatD(x, y) > 0) { const dx = x + 0.5 - cx, dy = y - qy; return dy > -6 && dy < 6 && Math.abs(dx) < 1.5 + (dy + 6) * 0.45 ? [G, 0.82] : [E.carpet, 0.5]; }
    return shield(x, y, cx - 26, ys + 44, false) || shield(x, y, cx + 26, ys + 44, true) || ((x + y * 2) % 60 < 5 ? [E.glassG, 0.34] : [E.glassR, 0.3 + (y < ys + 34 ? 0.1 : 0)]); } });
  // one quarry mended in plain horn-coloured glass, one lost and stopped with a board
  for (let y = 168; y < 177; y++) for (let x = 44; x < 53; x++) if (light(x, y) > 1.5 && (x + y) % 9 && (x - y + 4096) % 9) img.px(x, y, ix(E.wax, y < 171 ? 1 : 0));
  for (let y = 196; y < 206; y++) for (let x = 100; x < 110; x++) if (light(x, y) > 1.5) img.px(x, y, ix(W, y % 4 === 0 ? 0 : x > 106 ? 2 : 1));
  // the sill: a weathered slope, a stool under it, and the wall's footing below the floor line
  moulding(img, cx, sill, [[w + 4, 3, 'f'], [w + 2, 3, 'c'], [w, 2, 'h'], [w - 2, 16, 'f']], S, 4);
  ashlar(img, cx - w + 2, sill + 9, (w - 2) * 2, 15, S, { b: 3, course: 8, seed: 8, min: 12, max: 26 });
  stain(img, [[cx - 30, sill + 4, 16, 3], [cx + 18, sill + 4, 12, 2], [cx - 52, 150, 30, 2]], { seed: 2 });
  finish(img, { name: 'keep bayA', ink: INKS });
}

// ================================================================ bay B: an achievement of arms in a blind arch
function achievement(img) {
  const cx = 80, ys = 104, w = 62, floor = 256;
  ashlar(img, cx - w - 2, 240, (w + 2) * 2, 48, S, { b: 3, course: 12, seed: 14, in: (x, y) => y >= 250 });
  niche(img, { cx, ys, base: floor, w, k: 0.5, R: S, b: 4, mould: 10, course: 10, seed: 37 });
  for (const s of [-1, 1]) moulding(img, cx + s * (w - 5), ys - 7, [[8, 2, 'f'], [7, 2, 'h'], [9, 3, 'r']], S, 4);
  // two spears crossed behind, their pennons hanging dead
  for (const s of [-1, 1]) { const a = [cx + s * 30, 222], b = [cx - s * 26, 64];
    for (let k = 0; k <= 160; k++) { const t = k / 160, x = Math.round(lerp(a[0], b[0], t)), y = Math.round(lerp(a[1], b[1], t)); img.px(x, y, W[s > 0 ? 3 : 2]); img.px(x + 1, y, W[s > 0 ? 4 : 3]); img.px(x - 1, y, W[1]); }
    const tx = b[0], ty = b[1]; for (let j = 0; j < 14; j++) { const hw2 = j < 9 ? 1 + Math.floor(j / 3) : 4 - (j - 9); for (let i = -hw2; i <= hw2; i++) img.px(tx + i - Math.round(s * j * 0.35) + Math.round(s * 4.6), ty - 13 + j, ix(I, i > 0 ? 5 : i === 0 ? 4 : 2)); }
    const px0 = tx + s * 2, top = [[px0, ty + 6], [px0 + 3, ty + 7], [px0 + 7, ty + 7]], hem = [[px0 - 1, ty + 40], [px0 + 4, ty + 34], [px0 + 9, ty + 44]];
    cloth(img, top, hem, () => (s > 0 ? CP : [I[1], I[2], I[3], I[4]]), { folds: 1.5, depth: 0.5, base: 0.42, rag: 5, seed: s + 3 }); }
  // the shield hung by its guige from an iron hook: oxblood, a pale of gilt, the crown and bell on it
  bar(img, [cx, ys - 26], [cx, ys - 16], I, 2, 2); img.rect(cx - 2, ys - 28, 5, 3, I[3]); img.px(cx + 2, ys - 28, I[5]);
  for (const s of [-1, 1]) for (let k = 0; k < 16; k++) { img.px(cx + s * Math.round(k * 0.9), ys - 16 + k, W[3]); img.px(cx + s * Math.round(k * 0.9) + 1, ys - 16 + k, W[1]); }
  const shp = [[cx - 24, ys], [cx, ys - 4], [cx + 24, ys], [cx + 26, ys + 26], [cx + 17, ys + 48], [cx, ys + 62], [cx - 17, ys + 48], [cx - 26, ys + 26]];
  const sm = sculpt(img, shp, CP, { bevel: 5, base: 0.42, contrast: 0.36, dome: 0.3, fn: (x, y, v) => (Math.abs(x - cx) < 7 ? { c: tone(BZ, v + 0.22) } : v) });
  trim(img, sm, BZ, { w: 2, inset: 1, base: 0.66 });
  inlay(img, sm, (t) => charge(t, cx - 6, ys + 12, G, 3));
  rivets(img, [[cx - 19, ys + 6], [cx + 17, ys + 6], [cx - 1, ys + 52]], BZ, sm);
  for (const [x, y, n] of [[cx - 14, ys + 30, 9], [cx + 9, ys + 20, 6]]) for (let k = 0; k < n; k++) { img.px(x + k, y + Math.round(k * 0.6), CP[0]); if (k % 3 === 0) img.px(x + k, y + Math.round(k * 0.6) + 1, CP[4]); }   // two old cuts across the paint
  shade(img, (x, y) => !sm.a(x, y) && sm.a(x + 5, y - 4), 1, [cx - 40, ys - 6, cx + 34, ys + 72]);
  // under it, on a carved bracket, a great helm with its torse
  const by = 204; moulding(img, cx, by, [[22, 3, 'f'], [20, 2, 'h'], [17, 4, 'c'], [11, 5, 'c'], [5, 4, 'c']], S, 5);
  const hm = sculpt(img, [[cx - 12, by], [cx - 13, by - 14], [cx - 10, by - 24], [cx, by - 28], [cx + 10, by - 24], [cx + 13, by - 14], [cx + 12, by]], I, { bevel: 5, base: 0.45, dome: 0.3, spec: true, core: true });
  engrave(img, [[cx - 9, by - 15], [cx - 1, by - 15]], I, hm, { dark: 0 }); engrave(img, [[cx + 4, by - 15], [cx + 11, by - 15]], I, hm, { dark: 0 });
  engrave(img, [[cx + 2, by - 26], [cx + 2, by - 1]], I, hm, { dark: 5, light: 2, lip: false });
  for (let k = 0; k < 3; k++) { img.px(cx + 5 + k * 2, by - 8, I[0]); img.px(cx + 5 + k * 2, by - 7, I[0]); }
  for (let i = -11; i <= 11; i++) for (let j = 0; j < 3; j++) img.px(cx + i, by - 27 + j + Math.round(Math.abs(i) * 0.28), ix((Math.floor((i + 12) / 4) & 1) ? CP : G, j === 0 ? 3 : j === 1 ? 2 : 1));   // the torse, twisted of two colours
  shade(img, (x, y) => !hm.a(x, y) && hm.a(x + 4, y - 3) && y < by, 1, [cx - 24, by - 30, cx + 20, by]);
  stain(img, [[cx + 40, ys + 10, 34, 3], [cx - 46, ys + 30, 22, 2]], { seed: 6 });
  finish(img, { name: 'keep bayB', ink: INKS, keep: (c) => c === I[5] });
}

// ================================================================ the pier: a wall shaft whose ribs die into the wall
function pier(img) {
  const cx = 32, base = 288;
  // on the abacus a hound of the Keep sits watch, his head to the light
  { const hd = sculpt(img, [[13, 40], [11, 31], [14, 23], [22, 18], [31, 15], [36, 9], [37, 3], [40, 0], [42, 4], [47, 5], [54, 9], [55, 12], [49, 14], [45, 17], [47, 26], [46, 40], [40, 40], [40, 29], [35, 31], [31, 40]], S, { bevel: 4, base: 0.5, contrast: 0.46, dome: 0.18 });
    engrave(img, [[36, 14], [45, 17]], S, hd, { dark: 1, light: 6 });                                  // his collar
    engrave(img, [[22, 22], [26, 30], [25, 39]], S, hd, { dark: 2, lip: false });                      // the haunch
    engrave(img, [[40, 29], [40, 20]], S, hd, { dark: 2, lip: false });                                // the foreleg from the chest
    img.px(46, 8, S[0]); img.px(47, 8, S[0]); img.px(53, 12, S[1]); img.px(52, 12, S[1]);                // eye, the line of the jaw
    for (let k = 0; k < 9; k++) { const x = 12 - Math.round(Math.sin(k / 3) * 3), y = 39 - k; img.px(x, y, S[4]); img.px(x - 1, y, S[2]); } }   // the tail curled up behind
  // the capital: an abacus, a bell wrapped in crockets (blocked out in threes), a necking
  moulding(img, cx, 40, [[19, 3, 'f'], [17, 2, 'h'], [18, 3, 'r']], S, 5);
  for (let j = 0; j < 13; j++) { const hw = Math.round(lerp(17, 11, j / 12)); for (let i = -hw; i < hw; i++) { const q = (i + 0.5) / hw, leaf = ((i + 40) % 7 < 3) !== (j % 6 < 3); img.px(cx + i, 48 + j, ix(S, (q > 0.3 ? 5 : q > -0.4 ? 4 : 3) + (leaf ? 1 : -1))); } }
  moulding(img, cx, 61, [[13, 2, 'r'], [11, 2, 'h']], S, 5);
  // the shaft: a main drum with a slim shaft either side, a ring at mid height
  shaft(img, cx, 65, base - 24, 10, S, 4, { drum: 26 });
  for (const s of [-1, 1]) shaft(img, cx + s * 14, 65, base - 24, 3, S, s > 0 ? 4 : 3, { drum: 26 });
  for (const s of [-1, 1]) for (let y = 65; y < base - 24; y++) img.px(cx + s * 11 - (s > 0 ? 1 : 0), y, S[1]);
  moulding(img, cx, 160, [[18, 2, 'f'], [19, 3, 'r'], [18, 2, 'h']], S, 5);
  // the base: rolls on a spurred plinth
  moulding(img, cx, base - 24, [[13, 2, 'h'], [18, 4, 'r'], [16, 2, 'h'], [20, 4, 'r'], [22, 12, 'f']], S, 4);
  stain(img, [[cx - 6, 70, 40, 3], [cx + 5, 170, 34, 2]], { seed: 12 });
  crack(img, [cx + 3, 204], 8, 30, S, null, { seed: 7, dark: 1, light: 6 });
  finish(img, { name: 'keep pier', ink: INKS });
}

// ================================================================ the standards
function standard(img, o) {
  const cx = 48, ry = 6, hw = 31;
  bar(img, [cx - 42, ry], [cx + 42, ry], I, 3, 2);
  for (const s of [-1, 1]) { const x = cx + s * 43; img.rect(x - 2, ry - 3, 5, 9, BZ[3]); img.rect(x - 1, ry - 4, 3, 1, BZ[5]); img.px(x + 1, ry - 2, BZ[6]); img.px(x - 2, ry + 5, BZ[1]); img.rect(x - 1, ry + 5, 3, 1, BZ[1]); }
  const top = [], hem = [], n = 6;
  for (let k = 0; k <= n; k++) { const u = k / n; top.push([cx - hw + u * 2 * hw, ry + 3 + (k % 2 ? 2 : 0)]); hem.push([cx - hw - 2 + u * (2 * hw + 4) + (o.blow || 0) * u, o.len - (o.tails ? (1 - Math.abs(u - 0.5) * 2) * 30 : Math.abs(u - 0.5) * 2 * 24)]); }
  const m = cloth(img, top, hem, o.dye, { folds: o.folds ?? 4, depth: 0.4, base: 0.5, lean: o.lean ?? 0.15, rag: o.rag || 0, seed: o.seed, sway: 0.09, turn: 0.2 });
  for (let k = 0; k <= n; k++) { const x = Math.round(cx - hw + (k / n) * 2 * hw); if (k % 2 === 0) { img.rect(x - 1, ry + 2, 3, 3, BZ[4]); img.px(x, ry + 3, I[0]); } }
  return m;
}
function standA(img) {
  const field = [CP[0], CP[1], CP[2], CP[3], CP[4]], gilt = [BZ[2], BZ[3], BZ[4], BZ[5], BZ[6]];
  // the charge is woven in: looked up from the grid in cloth space so it folds with the cloth
  const dye = (u, v) => { if (u < 0.07 || u > 0.93) return gilt; if (v < 0.05) return gilt;
    const gx = Math.floor((u - 0.5) * 31 + 6.5), gy = Math.floor((v - 0.2) * 85); const row = CROWN_BELL[gy]; if (row && row[gx] && row[gx] !== '.') return gilt;
    if (v > 0.56 && v < 0.585) return gilt; if (v > 0.61 && v < 0.622) return gilt; return field; };
  standard(img, { len: 176, dye, folds: 4, seed: 3 });
  finish(img, { name: 'keep stdA', ink: CP[0], foot: true });
}
function standB(img) {
  // the Seneschal's: black, a gilt key palewise, older and torn at the foot
  const field = [I[0], I[1], I[2], I[3], I[4]], gilt = [BZ[2], BZ[3], BZ[4], BZ[5]], red = [CP[0], CP[1], CP[2], CP[3]];
  const KEY = ['.###.', '#...#', '#...#', '.###.', '..#..', '..#..', '..#..', '..#..', '..#..', '..##.', '..#..', '..###', '..#..'];
  const dye = (u, v) => { if (u < 0.06 || u > 0.94) return red; const gx = Math.floor((u - 0.5) * 21 + 2.5), gy = Math.floor((v - 0.16) * 56); const row = KEY[gy]; if (row && row[gx] === '#') return gilt; return v > 0.72 && v < 0.75 ? red : field; };
  standard(img, { len: 170, dye, folds: 3, lean: -0.2, rag: 12, seed: 8, tails: true });
  finish(img, { name: 'keep stdB', ink: I[0], foot: true });
}

export default function panel({ N }) {
  cell(N, 'shrine', shrine); cell(N, 'bayA', window2); cell(N, 'bayB', achievement); cell(N, 'pier', pier); cell(N, 'stdA', standA); cell(N, 'stdB', standB);
}
panel.atelier = true;
