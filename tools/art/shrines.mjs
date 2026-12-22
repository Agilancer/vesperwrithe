// The Heartfont, where the journey is written in blood: a shard of blood-glass afloat over a stone font. Painted here, baked
// into the `gates` atlas by tools/art/tiles.mjs (bakeGates), drawn and animated by src/shrines.js. (The Wayring's platform is
// painted by tools/art/wayring.mjs.)
//   heart_0..5     the shard, one slow pulse (origin: its middle)
//   save           the font of the castle's rest rooms          save_town   Bellmourn's: the font before a carved stele
//   save_room      the apse behind a rest room's font (castle, woods, Phobos)
// Preview: node tools/art/shrines.mjs out.png
import { Img, C, clamp, lerp, hash } from './px.mjs';
import { ENV as E, INK } from './palette.mjs';
import { saveTown } from './town_shrines.mjs';   // Bellmourn's own, in the town's stone

const S = E.stone, I = E.iron, B = E.blood, GR = E.glassR, G = E.gold, CP = E.carpet;
const ix = (R, i) => R[clamp(i, 0, R.length - 1)];
// a block of dressed stone: lit top edge, lit east face, shadowed west and foot (the castle's light: upper right)
function block(img, x, y, w, h, R, b) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, ix(R, j === 0 ? b + 2 : i === w - 1 ? b + 1 : i === 0 || j === h - 1 ? b - 1 : b));
}
// Bellmourn's own frames lay their stone as the town's walls are (tools/art/bm_mat.mjs): a course of stones 9 to 16 wide
// with joints a step under, each with its top arris lit and one corner of it worn away, its east edge lit on about half,
// the foot in shade, and here and there a pair of pits low on the face (never a lone px).
// tread: a step's course, its nosing one lit line the whole length, two steps up as the castle's (the joints only on
// the riser under it).
function blockT(img, x, y, w, h, R, b, seed = 0, tread = false) {
  for (let a = 0, n = 0; a < w; n++) { const sw = Math.min(w - a, 9 + Math.floor(hash(n, seed, 31) * 8)), worn = hash(n, seed, 32) > 0.5, east = hash(n, seed, 33) > 0.45, end = a + sw >= w;
    for (let j = 0; j < h; j++) for (let i = 0; i < sw; i++) {
      let t = tread && j === 0 ? b + 2 : (i === sw - 1 && !end) || j === h - 1 || (i === 0 && a === 0) ? b - 1 : j === 0 ? b + 1 : (end && i === sw - 1) || (east && i === sw - 2 && h > 3) ? b + 1 : b;
      if (j === 0 && !tread && (worn ? i === 0 && a > 0 : i === sw - 2 && !end)) t = b - 1;
      img.px(x + a + i, y + j, ix(R, t)); }
    if (h >= 4 && hash(n, seed, 34) < 0.5) { const px = x + a + 2 + Math.floor(hash(n, seed, 35) * Math.max(1, sw - 5)); img.px(px, y + h - 2, ix(R, b - 1)); img.px(px + 1, y + h - 2, ix(R, b - 1)); }
    a += sw; }
}
const RUNES = [['x.x', '.x.', 'x.x', '.x.'], ['xxx', '..x', '.x.', 'x..'], ['.x.', 'xxx', '.x.', '.x.'], ['x.x', 'xxx', 'x.x', 'x.x'], ['xx.', '.xx', 'xx.', '.xx'], ['x..', 'xxx', '..x', 'xxx']];
const rune = (img, k, x, y, c0, c1) => RUNES[k % RUNES.length].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') img.px(x + i, y + j, i === 2 || j === 0 ? c1 : c0); });

// ---------------------------------------------------------------- the shard of blood-glass
function heart(f) {
  const img = new Img(18, 26), cx = 9, pulse = [0, 1, 2, 3, 2, 1][f];
  const outline = [[9, 0], [14, 8], [15, 12], [9, 25], [3, 12], [4, 8]];
  img.poly(outline, (x, y) => {
    const dx = x + 0.5 - cx, t = y / 25, ridge = (0.5 - Math.abs(t - 0.42)) * 1.6;      // the crest runs down the middle, widest at the shoulder
    if (Math.abs(dx - 0.4) < 0.6 && y > 2 && y < 21) return ix(GR, 3 + (pulse > 1 ? 1 : 0));   // the arris between the faces
    if (dx > 0) return ix(GR, y < 9 ? 4 : y < 13 ? 3 : 2);                              // the east faces take the light
    return ix(B, y < 9 ? 2 : y < 13 ? 1 : dx < -3 + ridge ? 0 : 1);                     // the west faces in shade
  });
  // the fire in it: a core that swells and sinks
  if (pulse) img.ellipse(cx + 0.5, 11, 0.8 + pulse * 0.8, 1.6 + pulse * 1.1, (x, y, a, b) => (a * a + b * b < 0.3 ? C('#ffe6c8') : ix(GR, 4)));
  img.px(11, 5, C('#ffe6c8')); img.px(12, 6, ix(GR, 4)); if (pulse > 1) img.px(11, 6, C('#ffe6c8'));   // the glint on the high face
  img.outline(B[0]);
  return img;
}

// ---------------------------------------------------------------- the font
// a stepped foot, an eight-sided stem with a collar, a wide bowl with blood standing in it, and two iron thorns that
// rise from the rim and bend in towards the shard that hangs between their points
function font(img, cx, y0, o = {}) {
  const bk = o.town ? blockT : block;
  bk(img, cx - 22, y0 - 4, 44, 4, S, 3, 1, true); bk(img, cx - 17, y0 - 8, 34, 4, S, 4, 2, true);
  for (let y = y0 - 24; y < y0 - 8; y++) for (let x = cx - 6; x < cx + 6; x++) { const i = x - (cx - 6); img.px(x, y, ix(S, i < 2 ? 2 : i < 5 ? 3 : i < 9 ? 4 : i < 11 ? 5 : 3)); }   // the stem's facets
  bk(img, cx - 9, y0 - 14, 18, 3, S, 4, 3); rune(img, 0, cx - 1, y0 - 22, B[2], B[3]);
  // the bowl: a deep dish, darker under its lip
  for (let j = 0; j < 9; j++) { const hw = Math.round(lerp(9, 19, Math.sqrt(1 - (j / 9)))) ; for (let x = cx - hw; x < cx + hw; x++) { const t = (x - (cx - hw)) / (2 * hw - 1); img.px(x, y0 - 25 - (8 - j) + 0, ix(S, j === 0 ? 6 : t > 0.82 ? 5 : t < 0.16 ? 2 : j > 5 ? 3 : 4)); } }
  for (let x = cx - 16; x < cx + 16; x++) { img.px(x, y0 - 33, ix(B, x > cx + 6 ? 3 : x < cx - 9 ? 1 : 2)); } for (let x = cx - 3; x < cx + 9; x++) img.px(x, y0 - 33, B[4]);   // the blood in it, the light along it
  for (let x = cx - 19; x < cx + 19; x++) if (Math.abs(x - cx) >= 16) img.px(x, y0 - 33, S[6]);
  // the thorns
  for (const s of [-1, 1]) { let px = cx + s * 17, py = y0 - 34; for (let k = 0; k < 30; k++) { const t = k / 29, x = Math.round(cx + s * (17 + Math.sin(t * Math.PI) * 5 - t * 9)), y = y0 - 34 - k; img.px(x, y, ix(I, s > 0 ? 4 : 3)); img.px(x - s, y, ix(I, s > 0 ? 3 : 2)); if (k % 9 === 5) { img.px(x + s, y, I[3]); img.px(x + s * 2, y - 1, I[4]); } px = x; py = y; } img.px(px - s, py - 1, I[5]); img.px(px - s, py - 2, I[4]); }
}
function saveCastle() { const img = new Img(64, 72); font(img, 32, 72); img.outline(INK); return img; }
// the apse behind a rest room's font: a pointed recess with a moulded frame, oxblood hangings looped back either side
function saveRoom() {
  const img = new Img(168, 160), cx = 84, y0 = 160, R0 = 58;
  for (let y = 0; y < y0; y++) for (let x = 0; x < 168; x++) {
    const dx = Math.abs(x + 0.5 - cx), top = 70, d = y < top ? Math.hypot(dx + R0 * 0.55, y - top) - R0 * 1.55 : dx - R0;      // a two-centred arch
    if (d < -7) img.px(x, y, ix(S, y % 16 === 0 || (x + ((y >> 4) & 1) * 12) % 24 === 0 ? 0 : 1));                                       // the recess, a breath lighter at its heart
    else if (d < 0) img.px(x, y, ix(S, d < -5 ? 2 : d < -2 ? (x > cx ? 5 : 3) : x > cx ? 4 : 2));                             // the moulding: a roll and a fillet
  }
  // the hangings: gathered at the springing, looped back to a gold tie, falling to the floor
  for (const s of [-1, 1]) for (let y = 34; y < y0; y++) {
    const t = (y - 34) / (y0 - 34), w = t < 0.45 ? lerp(22, 9, t / 0.45) : lerp(9, 16, (t - 0.45) / 0.55), xe = cx + s * (R0 - 9);
    for (let k = 0; k < w; k++) { const x = Math.round(xe - s * k), f = Math.floor(k / 3) % 3; img.px(x, y, ix(CP, (s > 0 ? 3 : 2) + (f === 0 ? 1 : f === 1 ? 0 : -1) - (k === Math.floor(w) - 1 ? 1 : 0))); }
    if (Math.abs(t - 0.45) < 0.018) for (let k = -1; k < 11; k++) img.px(Math.round(xe - s * k), y, G[k > 6 ? 4 : 3]);
  }
  for (let j = 0; j < 14; j++) { const hw = j < 9 ? Math.round(j * 0.45) : 4 - Math.round((j - 9) * 0.9); for (let i = -hw; i <= hw; i++) img.px(cx + i, 10 + j, ix(B, i > 0 ? 3 : j > 10 ? 1 : 2)); }   // the drop of blood cut on the keystone
  return img;
}

export function shrineFrames() {
  const out = [];
  for (let f = 0; f < 6; f++) out.push({ name: 'heart_' + f, img: heart(f), ox: 9, oy: 13 });
  { const im = saveCastle(); out.push({ name: 'save', img: im, ox: 32, oy: 72 }); }
  { const im = saveTown(rune); out.push({ name: 'save_town', img: im, ox: 36, oy: 104 }); }
  { const im = saveRoom(); out.push({ name: 'save_room', img: im, ox: 84, oy: 160 }); }
  return out;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const fr = shrineFrames(), sheet = new Img(560, 200); sheet.rect(0, 0, 560, 200, C('#24223f'));
  let x = 6; for (const n of ['save', 'save_town', 'save_room']) { const f = fr.find((q) => q.name === n); sheet.blit(f.img, x, 190 - f.img.h); x += f.img.w + 6; }
  fr.filter((q) => q.name.startsWith('heart')).forEach((f, i) => sheet.blit(f.img, 8 + i * 22, 8));
  sheet.save(process.argv[2] || 'shrines.png', 4); console.log('shrines', fr.length);
}
