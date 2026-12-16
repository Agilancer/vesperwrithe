// The Ossuary Catacombs' surfaces (25: walls 11, floors 8, ceilings 6, no stairs), SURF builder. Roster (key, size, what and why):
// WALLS (the back wall behind him; each mean at 65 or under and p90 at 110 or under, so it stays under the floors' lit tops)
//  os_tufa_pick        64  the signature: golden tufa cut by pick, short tapered gouges in darker bands between soft lift ridges, scallops
//  os_loculi_tiers    128  four tiers of loculi cut in the tufa: tile-sealed, slab-sealed with worn marks, one smashed open on its bones
//  os_arcosolium_run  128  an arched tomb niche cut in the rock: the lunette's faded border, the rock-cut chest with strigils and a tabula
//  os_bone_ends        64  the monks' wall: the ENDS of long bones (femur heads, condyles, broken shafts) packed in 8 px courses
//  os_skull_band      128  bone-end courses broken by one band of skulls laid as building units between two cordons of long bones
//  os_vertebra_garland 128 swags of threaded vertebrae on a lime render, hung from sacrum bosses, a short drop at every boss
//  os_fresco_faded    128  catacomb painting on flaking plaster: red and green linear panels, vine scrolls, doves with a sprig
//  os_lamp_niches     128  small round-headed lamp niches cut in staggered rows, each black with the soot that licked up out of it
//  os_pilgrim_plaster 128  tufa patched with old plaster, the plaster scratched with pilgrims' crosses, palms and illegible names
//  os_stone_ossuaries 128  lidded limestone bone-boxes stacked in 16 px rows: gabled and flat lids, rosettes, marks, one lid off
//  os_spoil_fall      128  a fall of the gallery: tumbled cut blocks of tufa at all angles, bedding tilted, rubble and dust packed between
// FLOORS (the ground in section: row 0 is where he walks; the game shows the top 32 rows)
//  os_floor_channel    64  worn tufa: a polished lip, the foot-channel worn smooth and dark under it, bedded rock below
//  os_floor_formae    128  formae: floor graves under thin cover slabs, two tiers deep in the rock, long bones lying in the cuts
//  os_floor_bonemeal   64  bone-meal: a pale crust of bone dust over laminated sweepings and grit, splinters lying flat in it
//  os_floor_knuckles   64  knucklebone paving: short bones set on end like setts in lime, their worn ends the walking line
//  os_floor_signinum   64  broken tile and pink mortar (opus signinum) skimmed smooth, lamp-oil drips soaked down into it
//  os_floor_seep       64  a seep: a thin skin of water lying level on wet dark tufa, the wet running down in streaks
//  os_floor_cut_lifts  64  the steps' mass: a grey hard-crust tread over golden tufa cut down in stepped lifts by the diggers
//  os_floor_fall       64  the rubble of a fall: angular tufa lumps packed in dust, their tops the uneven but solid walk
// CEILINGS (soffits: the bottom rows meet the room's air; the game shows the bottom 32 rows)
//  os_ceil_barrel      64  the tufa barrel: pick strokes struck upward in fans, sooted toward the crown, a dark rounded lip
//  os_ceil_ribbed      64  a vault on real ribs: roll-moulded tufa ribs in 8 px voussoirs carrying coursed webs
//  os_ceil_smoke       64  the lamp ceiling: tufa black with lamp soot, pilgrims' names written in smoke, hook holes rusted
//  os_ceil_lucernarium 128 a lucernarium: a square shaft up through the rock, moonlight falling down its far wall in thin bands
//  os_ceil_stars       64  a painted vault of faded stars on a dark ground, the plaster flaking to tufa, a red border at the springing
//  os_ceil_bone_coffers 64 coffers framed in long bones, a rosette of finger bones round a vertebra in each, dark between
// Part A: the first five walls.
import { mkI, P, rect, idx, hash, lift, shade, blot, tufa, pores, pickBand, pickWall, boneEnd, skull, longBone, marks, crack, tagAt,
  TF, LM, RU, FS, DP, OC, CP, CPP, HL, EA, BW, BC, BB, GF } from './_surfaces_kit.mjs';

// a rectangular niche cut in the rock (x, y, w, h): the lip over it and its east jamb in shadow, the west jamb lit, the sill lit
export function cutNiche(im, x, y, w, h, fill) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, fill(i, j));
  for (let i = -1; i <= w; i++) { lift(im, x + i, y - 1, -1); lift(im, x + i, y + h, 2); lift(im, x + i, y + h + 1, -1); }
  for (let j = 0; j < h; j++) { lift(im, x - 1, y + j, 1); lift(im, x + w, y + j, -2); }
}
// the shadow every built unit (tag set) throws on the dark gap under it and to its west
export function gapShade(im) { const S = im.w, sh = []; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!tagAt(im, x, y) && (tagAt(im, x, y - 1) || tagAt(im, x + 1, y))) sh.push([x, y]); for (const [x, y] of sh) lift(im, x, y, -1); }

export const ITEMS = [
  // 1. the signature: golden tufa cut by pick. The diggers worked in lifts (soft ridges between), each lift dressed with short tapered
  // gouges all leaning one way, the dressed band a step darker; here and there a scallop where a lump came away whole
  { k: 'os_tufa_pick', title: 'Pick-cut tufa: tapered gouges in darker bands between soft lift ridges', kind: 'wall', paint() {
    const S = 64, im = mkI(S); pickWall(im, 3.2, 5, [10, 17, 12, 16, 9], { every: 5 });
    for (const [cx, cy, rx, ry, s] of [[14, 30, 6, 4, 1], [47, 6, 5, 3, 2], [40, 52, 7, 4, 3]]) {                     // scallops: the hollow a shade down, its upper rim in shadow, lower rim lit
      blot(im, cx, cy, rx, ry, s, (x, y, e) => lift(im, x, y, e > 0.72 ? 0 : -1), 0.2);
      for (let i = -rx + 1; i < rx; i++) { lift(im, cx + i, cy - ry + Math.round(Math.abs(i) * 0.25), -1); lift(im, cx + i, cy + ry - 1 - Math.round(Math.abs(i) * 0.3), 1); } }
    return im;
  } },

  // 2. loculi: four tiers of burial niches cut in the tufa (18 tall, 38..54 long, 14 of rock between tiers), each sealed with big
  // clay tiles stood on edge in lime or with one slab of worn incised marks; one smashed open, its dark slot holding long bones, one
  // half open; a glass phial pressed into the lime as a marker
  { k: 'os_loculi_tiers', title: 'Loculi in tiers: tile- and slab-sealed burial niches, one smashed open', kind: 'wall', paint() {
    const S = 128, im = mkI(S); tufa(im, 0, 0, S, S, 3.0, 21, { pores: 4, grey: 0.12 });
    for (let k = 0; k < 4; k++) pickBand(im, k * 32 + 25, 7, k % 2 ? 1 : -1, 22 + k, { dark: false });
    const tiers = [[[2, 50, 'tile'], [62, 42, 'slab']], [[18, 46, 'open'], [74, 50, 'tile']], [[6, 40, 'slab'], [56, 54, 'tile']], [[30, 48, 'tile'], [88, 36, 'half']]];
    tiers.forEach((row, k) => { const y = k * 32 + 4, h = 18;
      for (const [x, w, kind] of row) { const sd = k * 10 + x;
        if (kind === 'tile' || kind === 'half') {
          cutNiche(im, x, y, w, h, () => idx(LM, 0.6));
          let tx = x + 1; const tiles = []; while (tx < x + w - 4) { const tw = Math.min(x + w - 1 - tx, 11 + Math.floor(hash(tx, k, 3) * 5)); tiles.push([tx, tw]); tx += tw + 2; }
          tiles.forEach(([tx2, tw], q) => { if (kind === 'half' && q > 0) { for (let j = 0; j < h; j++) for (let i = -1; i < tw + (q === tiles.length - 1 ? 1 : 0); i++) P(im, tx2 + i, y + j, idx(DP, j < 3 ? 0 : 1)); return; }
            const R = hash(q, k, 5) < 0.5 ? RU : FS, b = R === RU ? 1.6 : 3.4, chip = hash(q, k, 8);
            for (let j = 1; j < h - 1; j++) for (let i = 0; i < tw; i++) { let t = b + (j === 1 ? 1 : j === h - 2 ? -1 : 0) + (i === tw - 1 ? 0.6 : i === 0 ? -0.6 : 0); if (hash((tx2 + i) >> 1, (y + j) >> 1, sd) < 0.1) t -= 1;
              if ((chip < 0.3 && i >= tw - 3 && j <= 3 - (tw - 1 - i)) || (chip > 0.75 && i < 3 && j >= h - 4 + i)) { P(im, tx2 + i, y + j, idx(LM, 0.6)); continue; }
              P(im, tx2 + i, y + j, idx(R, t)); }
            if (hash(q, k, 9) < 0.4) { const mx = tx2 + 2; for (let i = 0; i < Math.min(8, tw - 4); i++) if (i % 3 < 2) P(im, mx + i, y + 6, idx(R, b - 2)); } });
          if (kind === 'half') { boneEnd(im, x + w - 10, y + h - 7, 6, 5, 'ball', BC, 2, 1, { crown: false }); longBone(im, x + 15, y + h - 4, 13, 2, BC, 2, { crown: false }); }
          if (k === 1) { P(im, x + w - 3, y + h - 4, idx(GF, 2)); P(im, x + w - 3, y + h - 3, idx(GF, 3)); P(im, x + w - 2, y + h - 3, idx(GF, 4)); P(im, x + w - 3, y + h - 2, idx(GF, 1)); }
        } else if (kind === 'slab') {
          cutNiche(im, x, y, w, h, () => idx(LM, 0.6));
          for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { let t = 1.2 + (j === 1 ? 0.8 : j === h - 2 ? -0.6 : 0) + (i === w - 2 ? 0.5 : i === 1 ? -0.5 : 0); if (hash((x + i) >> 2, (y + j) >> 1, sd) < 0.12) t -= 0.6; P(im, x + i, y + j, idx(LM, t)); }
          marks(im, x + 4, y + 4, w - 9, 2, idx(LM, 0), idx(LM, 2), sd, { lh: 5, worn: 0.25 });
        } else {
          cutNiche(im, x, y, w, h, (i, j) => idx(DP, j < 3 ? 0 : j > h - 4 ? 2 : 1));
          for (let j = 1; j < h - 1; j++) { const n = j % 5 === 0 ? 2 : 4; for (let i = 0; i < n; i++) P(im, x + i, y + j, idx(RU, 1.4 + (i === n - 1 ? 1 : 0))); }
          for (let j = h - 7; j < h - 1; j++) for (let i = 0; i < 3 + (j > h - 4 ? 3 : 0); i++) P(im, x + w - 1 - i, y + j, idx(FS, 3.2 + (i === 0 ? 0.6 : 0)));
          longBone(im, x + 8, y + h - 4, 17, 2, BC, 2, { crown: false }); longBone(im, x + 20, y + h - 6, 15, 2, BC, 2.4);
          boneEnd(im, x + 30, y + h - 8, 6, 6, 'ball', BC, 2.2, 1);
        } } });
    return shade(im, -1);
  } },

  // 3. an arcosolium: an arched tomb niche cut in the tufa (84 wide, its arch springing 28 over the mensa), the recess in shadow, its
  // lunette plastered with a faded red-and-ochre border and a green swag; under it the chest cut from the living rock, its front
  // carved with strigils (S-flutes) either side of a tabula ansata with worn marks; the mensa lit along its top
  { k: 'os_arcosolium_run', title: 'Arcosolium: arched tomb niche over a rock-cut chest with strigils', kind: 'wall', paint() {
    const S = 128, im = mkI(S); pickWall(im, 3.0, 31, [14, 12, 16, 13, 15, 12, 16, 14, 16], { y0: 6 });
    const x0 = 22, x1 = 106, cx = 64, r = 42, spring = 52, mensa = 80;
    for (let y = 0; y < mensa; y++) for (let x = x0; x < x1; x++) if (y >= spring || Math.hypot(x + 0.5 - cx, y + 0.5 - spring) < r) lift(im, x, y, -2);
    const holes = new Set(); for (const [hx, hy, rx, ry, sd] of [[38, 54, 8, 5, 1], [88, 66, 9, 6, 2], [74, 20, 5, 3, 3], [50, 74, 6, 3, 4], [97, 42, 3, 5, 5], [30, 36, 3, 4, 6]]) blot(im, hx, hy, rx, ry, sd, (x, y) => holes.add(x + ',' + y), 0.1);
    const plaster = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - spring); return y >= 10 && y < mensa - 2 && x >= x0 + 4 && x < x1 - 4 && (y >= spring || d < r - 4) && !holes.has(x + ',' + y); };
    for (let y = 10; y < mensa - 2; y++) for (let x = x0 + 4; x < x1 - 4; x++) { if (!plaster(x, y)) { if (holes.has(x + ',' + y)) P(im, x, y, idx(TF, plaster(x, y - 1) ? 1.6 : hash(x >> 1, y, 61) < 0.2 ? 2 : 2.6)); continue; }
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - spring); let c = idx(LM, 0.4 + (hash(x >> 3, y >> 2, 35) < 0.3 ? 0.4 : 0));
      const dd = y >= spring ? Math.min(x - (x0 + 4), x1 - 5 - x, mensa - 3 - y) : r - 4 - d; if (dd >= 0 && dd < 2) c = idx(CP, 2); else if (dd >= 3 && dd < 4) c = idx(OC, 2);
      P(im, x, y, c); if (!plaster(x, y - 1) && y > 10 && dd > 1) lift(im, x, y, 1); }
    // the lunette's picture, faded: a two-handled cup (kantharos) in ochre, a vine climbing out of it either way in a dull green
    const paint = (x, y, c) => { if (plaster(x, y)) P(im, x, y, c); }, ky = 60;
    for (let j = 0; j < 11; j++) { const hw = j < 2 ? 5 : j < 6 ? 4 - (j - 2) * 0.6 : j < 8 ? 1 : 3; for (let i = -Math.round(hw); i <= Math.round(hw); i++) paint(cx + i, ky + j, idx(OC, i > 0 && j < 6 ? 2 : 1.4)); }
    for (const sx of [-1, 1]) { paint(cx + sx * 6, ky + 1, idx(OC, 1.4)); paint(cx + sx * 6, ky + 2, idx(OC, 1.4)); paint(cx + sx * 5, ky + 3, idx(OC, 1.4));
      let px = cx + sx * 3, py = ky - 1; for (let k = 0; k < 30; k++) { px += sx; py = ky - 2 - Math.round(Math.sin(k * 0.35) * 5 + k * 0.5); paint(px, py, idx(GF, 1.6));
        if (k % 6 === 3) { paint(px, py - 1, idx(GF, 2)); paint(px + sx, py - 1, idx(GF, 2)); paint(px + sx, py - 2, idx(GF, 2.4)); } if (k % 9 === 7) { paint(px, py + 1, idx(CPP, 2)); paint(px + 1, py + 1, idx(CPP, 2)); paint(px, py + 2, idx(CPP, 1.4)); } } }
    for (let a = 0; a <= 180; a++) { const t = (a * Math.PI) / 180, x = Math.round(cx - Math.cos(t) * (r - 0.5)), y = Math.round(spring - Math.sin(t) * (r - 0.5)); lift(im, x, y, -1); lift(im, x, y + 1, -1); lift(im, x, y - 1, 1); }
    for (let y = spring; y < mensa; y++) { lift(im, x0, y, 2); lift(im, x0 + 1, y, 1); lift(im, x1 - 1, y, -1); lift(im, x1 - 2, y, -1); }
    for (let x = x0 - 2; x < x1 + 2; x++) { P(im, x, mensa, idx(TF, 5)); P(im, x, mensa + 1, idx(TF, 4)); P(im, x, mensa + 2, idx(TF, 2)); }
    const cy0 = mensa + 3, cy1 = mensa + 34;
    for (let y = cy0; y < cy1; y++) for (let x = x0; x < x1; x++) P(im, x, y, idx(TF, x === x0 ? 3.6 : x === x1 - 1 ? 2 : y === cy1 - 1 ? 2.2 : 3));
    pores(im, x0, cy0, x1 - x0, cy1 - cy0, 37, 5);
    for (const [a, b] of [[x0 + 3, cx - 14], [cx + 14, x1 - 4]]) for (let x = a; x < b; x += 3) for (let y = cy0 + 3; y < cy1 - 3; y++) {
      const u = (y - cy0 - 3) / (cy1 - cy0 - 6), off = Math.round(Math.sin(u * Math.PI * 2) * 1.2 * (a < cx ? 1 : -1)); P(im, x + off, y, idx(TF, 1.6)); P(im, x + off + 1, y, idx(TF, 4)); }
    for (let y = cy0 + 3; y < cy1 - 3; y++) for (let x = cx - 11; x <= cx + 11; x++) { const e = x === cx - 11 || x === cx + 11 || y === cy0 + 3 || y === cy1 - 4; P(im, x, y, idx(TF, e ? (x === cx + 11 || y === cy0 + 3 ? 4.2 : 1.8) : 3.2)); }
    for (const sx of [-1, 1]) for (const [i, j] of [[12, 0], [13, 0], [12, 1], [13, 1], [14, 1], [13, 2]]) P(im, cx + sx * i, cy0 + 12 + j, idx(TF, j === 0 ? 4 : 2));
    marks(im, cx - 8, cy0 + 7, 17, 3, idx(TF, 1.6), idx(TF, 4.2), 38, { lh: 5, worn: 0.3 });
    for (let x = x0 - 3; x < x1 + 3; x++) { lift(im, x, cy1, -2); lift(im, x, cy1 + 1, -1); }
    crack(im, x0 + 20, cy0 + 2, 14, 39); crack(im, x1 - 14, mensa - 30, 10, 40);
    return shade(im, -1);
  } },

  // 4. the monks' bone wall: the ENDS of long bones packed face-out in 8 px courses (each end 5..8 wide: a femur's head with its
  // trochanter, its condyles with the notch between, humeral balls, a broken shaft round its marrow), the gaps plum-dark, a few ends
  // pushed back into the dark or fallen out; ivory only on the lit crowns
  { k: 'os_bone_ends', title: 'Bone-end coursing: femur heads, condyles and shafts packed in 8 px courses', kind: 'wall', paint() {
    const S = 64, im = mkI(S, HL, 1.4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 1, 41) < 0.35) P(im, x, y, idx(EA, 2));
    for (let c = 0; c < 8; c++) { const y = c * 8; for (let x = 0; x < S; x++) P(im, x, y + 7, idx(HL, 0));
      let x = Math.floor(hash(c, 1, 42) * 5); const xe = x + S;
      while (x < xe - 4) { const q = hash(x, c, 43), kind = q < 0.4 ? 'condyle' : q < 0.6 ? 'head' : q < 0.75 ? 'ball' : 'shaft', w = kind === 'condyle' ? 8 - (q < 0.12 ? 1 : 0) : kind === 'head' ? 7 : kind === 'ball' ? 5 + (q > 0.7 ? 1 : 0) : 5;
        const ww = Math.min(w, xe - x - 1), h = kind === 'shaft' ? 5 : 6, R = [BW, BW, BW, BW, BW, BB, BB, BC][Math.floor(hash(x, c, 44) * 8)], back = hash(x, c, 45) < 0.12, gone = hash(x, c, 46) < 0.04;
        if (gone) rect(im, x, y + 1, ww, 6, idx(HL, 0));
        else if (ww >= 4) boneEnd(im, x, y + (h === 5 ? 1 : 0) + (hash(x, c, 47) < 0.3 ? 1 : 0), ww, h, kind, R, back ? 1.6 : 2.4, x + c, { crown: !back && hash(x, c, 48) < 0.6 });
        x += ww + 1 + (hash(x, c, 49) < 0.2 ? 1 : 0); } }
    gapShade(im);
    return im;
  } },

  // 5. the skull band: courses of smaller bone ends, and once in the tile's height a course of skulls laid as building units, face
  // out, no two alike (8..10 wide, jaws on or gone, cracked, chipped, some sat back a step), between two cordons of long bones laid end
  // to end; the band is two courses (16 px). The sockets are the darkest thing in it; nothing is lit but the crowns.
  { k: 'os_skull_band', title: 'Skull band: a course of skulls between long-bone cordons in bone-end coursing', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HL, 1.2), BAND = 76;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 1, 51) < 0.3) P(im, x, y, idx(EA, 2));
    for (let c = 0; c < 14; c++) { const y = (BAND + 16 + c * 8) % S; for (let x = 0; x < S; x++) P(im, x, y + 7, idx(HL, 0));
      let x = (c % 2) * 3; const xe = x + S;
      while (x < xe - 4) { const q = hash(x, c, 53), kind = q < 0.45 ? 'condyle' : q < 0.7 ? 'shaft' : 'ball', w = kind === 'condyle' ? 6 : 5, ww = Math.min(w, xe - x - 1);
        if (ww >= 4) boneEnd(im, x, y + 1, ww, kind === 'condyle' ? 6 : 5, kind, [BW, BW, BW, BB, BC][Math.floor(hash(x, c, 54) * 5)], hash(x, c, 55) < 0.15 ? 1.6 : 2.4, x + c, { crown: hash(x, c, 56) < 0.4 });
        x += ww + 1; } }
    for (const cy of [BAND + 1, BAND + 14]) { for (let x = 0; x < S; x++) for (let j = -1; j < 3; j++) P(im, x, cy + j, idx(HL, 0)); let x = cy > BAND + 5 ? 7 : 0;
      while (x < S + (cy > BAND + 5 ? 7 : 0) - 4) { const len = Math.min(14 + Math.floor(hash(x, cy, 57) * 5), S + (cy > BAND + 5 ? 7 : 0) - x - 1); longBone(im, x, cy, len, 2, hash(x, cy, 58) < 0.7 ? BW : BC, 2.4, { crown: hash(x, cy, 59) < 0.5 }); x += len + 1; } }
    let x = 1, k = 0; while (x < S - 8) { const w = [9, 10, 8, 9, 10, 9, 8, 9, 10, 9, 9, 8, 10, 9][k % 14], jaw = hash(k, 1, 60) < 0.45;
      if (x + w > S) break; skull(im, x, BAND + 3 + (jaw ? 0 : 1) + (hash(k, 2, 60) < 0.2 ? 1 : 0), { w, jaw, R: hash(k, 3, 60) < 0.3 ? BC : BW, b: hash(k, 4, 60) < 0.2 ? 2 : 2.5, crack: hash(k, 5, 60) < 0.2 ? 1 : 0, chip: hash(k, 6, 60) < 0.15 });
      x += w + (hash(k, 7, 60) < 0.5 ? 0 : 1); k++; }
    gapShade(im);
    return im;
  } },
];
