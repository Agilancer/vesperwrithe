// Mages' Rise extras C: columns (4) and light fixtures (3), roster in _extras_a.mjs. Wall lights keep their flame 70..90 over the floor at the
// default mount (the piece's foot 48 up); the fire is the flame's own body only.
import { D, H, cl, idx, lerp, cylTone, PL, ST, DP, IR, GD, BZ, GV, GL, IC, SR, RB, OC, CV, CB, MS, hl, vl, rc, over, line, along, nail, cutGlyph, glyphColumn, GLYPHS, RUNES, crystal, cluster, rock, block, drum, lathe, blueFire, embers, wardLamp, chain } from './_extras_kit.mjs';

// ---- an ablaq column: a plinth, a moulded base, a round shaft of drums alternating pale ward-stone and violet-black, a brass annulet at the
// neck, a carved cushion capital with a faint glyph, an abacus
const ablaqColumn = (img) => { const cx = 13, F = 128;
  block(img, cx - 12, F - 6, 24, 6, PL, 3); lathe(img, cx, F - 11, F - 6, (y) => [10, 11, 9, 9.5, 10][y - (F - 11)], PL, 4);
  let y = F - 11, k = 0; while (y > 22) { const pale = k % 2 === 0, h = Math.min(pale ? 10 : 6, y - 22); drum(img, cx - 7, y - h, 14, h, pale ? PL : DP, pale ? 4 : 3, { hi: pale ? 1 : 1 }); hl(img, cx - 7, y - 1, 14, pale ? PL[2] : DP[1]); y -= h; k++; }
  for (let x = cx - 8; x < cx + 8; x++) { const u = (x - cx + 8 + 0.5) / 16; img.px(x, 20, GD[u > 0.6 ? 3 : u < 0.2 ? 1 : 2]); img.px(x, 21, GD[u > 0.6 ? 2 : 1]); }
  lathe(img, cx, 8, 20, (yy) => 7 + Math.pow((20 - yy) / 12, 1.4) * 5, PL, 4); cutGlyph(img, cx - 2, 11, GLYPHS[6], { glow: 2, R: PL, seed: 3 });
  block(img, cx - 13, 3, 26, 5, PL, 4); hl(img, cx - 12, 8, 24, PL[1]); };

// ---- a pair of slender loggia colonnettes on one plinth: two round shafts bound by a brass shaft-ring, small bell capitals under one impost
const colonnettes = (img) => { const F = 112, xs = [8, 17];
  block(img, 1, F - 5, 24, 5, PL, 3);
  for (const x of xs) { lathe(img, x + 0.5, F - 9, F - 5, (y) => [3.5, 4.5, 3.5, 4][y - (F - 9)], PL, 4); drum(img, x - 2, 16, 5, F - 9 - 16, PL, 4, { top: false }); for (let yy = 30; yy < F - 12; yy += 13) img.px(x - 2 + (yy % 2), yy, PL[3]);
    lathe(img, x + 0.5, 9, 16, (y) => 2.5 + (16 - y) * 0.55, PL, 4); }
  for (const yy of [60, 61, 62]) for (let x = 5; x < 21; x++) { const u = (x - 5 + 0.5) / 16; img.px(x, yy, GD[yy === 60 ? (u > 0.6 ? 3 : 2) : yy === 62 ? 1 : u > 0.6 ? 2 : 1]); } nail(img, 12, 60);
  block(img, 1, 4, 24, 5, PL, 4); hl(img, 2, 9, 22, PL[1]); cutGlyph(img, 11, 5, RUNES[5].slice(0, 3), { glow: 2, R: PL, seed: 2 }); };

// ---- a ward-pylon: a square violet-black pier, battered (wider at the foot), on a stepped plinth; a column of glyphs glowing faint down its
// face, two brass bands; a flared cavetto cornice of pale ward-stone on top carrying a brass cup that holds a knot of young crystal (no point:
// the Rise's one spire of crystal is the large pylon)
const wardPylon = (img) => { const cx = 13, F = 130, top = 30;
  block(img, cx - 12, F - 5, 24, 5, PL, 3); block(img, cx - 10, F - 9, 20, 4, PL, 4);
  for (let y = top; y < F - 9; y++) { const v = (y - top) / (F - 9 - top), hw = 6 + v * 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); img.px(x, y, DP[u > 0.8 ? 4 : u < 0.16 ? 2 : 3]); } }
  glyphColumn(img, cx - 3, top + 8, 8, { glow: 3, start: 1, gap: 3, seed: 6, R: DP, hotP: 0.22 });
  for (const yy of [top + 2, F - 15]) { const v = (yy - top) / (F - 9 - top), hw = 7 + v * 2; for (let j = 0; j < 3; j++) for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); img.px(x, yy + j, GD[cl((j === 0 ? 3 : j === 2 ? 1 : 2) + (u > 0.78 ? 1 : 0), 0, 4)]); } }
  // the cornice: a roll, then a cavetto flaring out to a flat abacus (pale stone, lit on top and east)
  for (let j = 0; j < 9; j++) { const y = top - 1 - j, hw = j < 2 ? 7 : 7 + Math.pow((j - 2) / 6, 2) * 5; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - Math.round(cx - hw) + 0.5) / (2 * hw); img.px(x, y, PL[j === 0 ? 2 : j === 1 ? 5 : u > 0.8 ? 5 : u < 0.15 ? 3 : 4]); } }
  block(img, cx - 13, top - 13, 26, 3, PL, 4);
  // the brass cup on a short stem, and the crystals in it
  cluster(img, cx, top - 17, [[0, 10, 3, 0.02], [-3, 7, 2, -0.45], [3, 7, 2, 0.5, CB]], { seed: 9 });
  for (let j = 0; j < 2; j++) hl(img, cx - 1, top - 14 - j, 3, GD[j ? 2 : 1]); for (let j = 0; j < 4; j++) { const hw = 3 + j * 0.9; for (let x = Math.round(cx + 0.5 - hw); x < Math.round(cx + 0.5 + hw); x++) img.px(x, top - 16 - j, GD[j === 3 ? 3 : x > cx + 1 ? 3 : 1]); }
};

// ---- a crystal pillar: the Rise's crystal grown floor to vault as a column, three long prisms together out of a rock foot (one blue), younger
// crystals at the foot; no twist (the prisms stand straight, leaning a hair apart)
const crystalPillar = (img) => { const cx = 16, F = 126;
  crystal(img, cx - 7, F - 8, -0.05, 96, 9, { b: 1, tl: 8, seed: 3, stri: true, taper: 0.85 });
  crystal(img, cx + 7, F - 8, 0.06, 84, 9, { R: CB, b: 2, tl: 8, seed: 4, stri: true, taper: 0.85 });
  crystal(img, cx, F - 6, 0.01, 118, 12, { b: 2, tl: 11, seed: 5, stri: true, taper: 0.88, apex: 0.25 });
  rock(img, cx - 15, F, 30, 10, { seed: 6, b: 2 });
  cluster(img, cx, F - 4, [[-12, 9, 4, -0.5], [-9, 6, 3, -0.2], [10, 10, 4, 0.45], [13, 6, 3, 0.8, CB]], { seed: 7 }); };

// ---- a ward-lamp on a wall bracket: a long iron back-strap nailed to the wall, an arm with a scrolled brace, the lamp hung from its end
const lampBracket = (img) => { const px = 2, ay = 8, R = 16;
  for (let y = 3; y < 36; y++) { img.px(px, y, IR[1]); img.px(px + 1, y, IR[3]); img.px(px + 2, y, IR[2]); } for (const y of [5, 32]) { img.px(px + 1, y, IR[5]); img.px(px + 1, y + 1, IR[1]); }
  hl(img, px - 1, 2, 5, IR[4]); hl(img, px - 1, 36, 5, IR[2]); hl(img, px, 37, 3, IR[1]);                        // the strap's ends turned out flat
  hl(img, px + 3, ay, 20, IR[4]); hl(img, px + 3, ay + 1, 20, IR[2]); hl(img, px + 3, ay + 2, 19, IR[1]); img.px(px + 23, ay, IR[3]); img.px(px + 23, ay + 1, IR[2]);
  for (let a = 0; a <= 90; a += 2) { const t = a * Math.PI / 180, x = Math.round(px + 3 + Math.sin(t) * R), y = Math.round(ay + 2 + Math.cos(t) * R); img.px(x, y, IR[2]); img.px(x - 1, y, IR[3]); }
  for (const [x, y] of [[px + 3, ay + 6], [px + 4, ay + 5], [px + 5, ay + 5], [px + 6, ay + 6], [px + 6, ay + 7], [px + 5, ay + 8], [px + 4, ay + 7]]) img.px(x, y, IR[y < ay + 6 ? 4 : 2]);   // a small curl where the brace leaves the strap
  img.px(px + 20, ay + 3, IR[3]); img.px(px + 20, ay + 4, IR[4]); img.px(px + 20, ay + 5, IR[2]);
  wardLamp(img, px + 20, ay + 6, { w: 9, gh: 8 }); };                          // cold light: no flame point

// ---- a hung orb lantern: a chain from the vault, a brass crown, a blue glass orb in a cage of three brass meridians, a drop finial; a dim
// cold flame inside
const orbLantern = (img) => { const cx = 8, cy = 33, r = 6.5;
  chain(img, [[cx, 0], [cx, 21]], { p: 2.6 }); for (let j = 0; j < 3; j++) for (let x = cx - 1 - j; x <= cx + 1 + j; x++) img.px(x, 23 + j, GD[x > cx ? 3 : x < cx - 1 ? 1 : 2]); hl(img, cx - 4, 26, 9, GD[1]); img.px(cx + 3, 26, GD[2]); img.px(cx + 4, 26, GD[2]);
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r, d = Math.hypot(u, v); if (d > 1) continue;
    const g = Math.hypot(u, v - 0.15); let c = g < 0.3 ? GL[3] : g < 0.62 ? GL[2] : GL[1]; if (u > 0.25 && u < 0.6 && v > -0.75 && v < -0.35) c = IC[5]; img.px(x, y, c); }
  img.px(cx, cy + 1, IC[4]); img.px(cx, cy, IC[4]);                                                      // the cold flame, inside
  for (const m of [-0.92, -0.4, 0.4, 0.92]) for (let y = Math.ceil(cy - r); y <= Math.floor(cy + r); y++) { const v = (y + 0.5 - cy) / r, x = Math.round(cx - 0.5 + m * r * Math.sqrt(Math.max(0, 1 - v * v)) + 0.5); img.px(x, y, m > 0 ? GD[3] : GD[1]); }
  hl(img, cx - 3, Math.round(cy + r) + 1, 7, GD[2]); img.px(cx + 3, Math.round(cy + r) + 1, GD[3]);
  for (let j = 0; j < 4; j++) { const hw = 2 - j * 0.6; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) img.px(x, Math.round(cy + r) + 2 + j, GD[x > cx ? 3 : 1]); }
  };                                                                                  // cold light: no flame point

// ---- a brazier of cold fire on a wall cradle: an iron plate nailed to the wall, an arm and a brace out to a basket of iron bars (two rings,
// bars between), coal and spent crystal in it, the dim blue tongues over it
const wallBrazier = (img) => { const px = 2, by = 16;
  rc(img, px, 10, 5, 34, IR[2]); vl(img, px + 4, 10, 34, IR[3]); vl(img, px, 10, 34, IR[1]); hl(img, px, 10, 5, IR[4]); for (const y of [13, 40]) { img.px(px + 2, y, IR[5]); img.px(px + 2, y + 1, IR[1]); }
  hl(img, px + 5, by + 9, 8, IR[4]); hl(img, px + 5, by + 10, 8, IR[1]); line(img, px + 5, 38, px + 16, by + 11, IR[3]); line(img, px + 6, 38, px + 17, by + 11, IR[1]);
  const bx = 21, bw = 20; for (let j = 0; j < 11; j++) { const hw = bw / 2 - Math.pow(j / 10, 1.6) * 5; for (const s of [-1, 1]) { const x = Math.round(bx + s * hw); img.px(x, by + j, IR[s > 0 ? 4 : 2]); } }
  for (const dx of [-5, 0, 5]) for (let j = 1; j < 10; j++) img.px(bx + dx, by + j, IR[dx > 0 ? 3 : 2]);
  hl(img, bx - 10, by, 21, IR[4]); hl(img, bx - 10, by + 1, 21, IR[2]); hl(img, bx - 5, by + 10, 11, IR[2]);
  embers(img, bx - 8, by - 1, 17, 4, { seed: 3 });
  blueFire(img, bx, by - 3, 12, 16, { seed: 5, tongues: 4 }); };                  // cold fire: no flame point

export const ITEMS = [
  D('ex_ablaq_column', 'An ablaq column: a plinth and moulded base, a round shaft of drums alternating pale ward-stone and violet-black, a brass annulet at the neck, a cushion capital with a faint glyph, an abacus (128)', 'floor', 27, 129, ablaqColumn),
  D('ex_loggia_colonnettes', 'A pair of slender loggia colonnettes on one plinth, bound by a nailed brass shaft-ring, small bell capitals under one impost with a faint rune (112)', 'floor', 26, 113, colonnettes),
  D('ex_ward_pylon', 'A ward-pylon: a square violet-black pier battered toward its foot on a stepped plinth, a column of glyphs glowing faint down its face, two brass bands, a flared cavetto cornice carrying a brass cup with a knot of young crystal (130)', 'floor', 27, 130, wardPylon),
  D('ex_crystal_pillar', 'A crystal pillar: the Rise\'s crystal grown floor to vault, three long straight prisms together (two violet, one blue) out of a rock foot, younger crystals at its foot (126)', 'floor', 34, 127, crystalPillar),
  D('ex_ward_lamp_bracket', 'A ward-lamp on a wall bracket: a long nailed iron back-strap, an arm with a scrolled brace, a pierced bronze lamp with blue panes hung from its end (cold flame about 76 over the floor at the default mount)', 'wall', 30, 40, lampBracket),
  D('ex_orb_lantern', 'A hung orb lantern: a chain from the vault, a brass crown, a blue glass orb caged by brass meridians with a dim cold flame inside, a drop finial', 'ceil', 17, 48, orbLantern),
  D('ex_wall_brazier', 'A brazier of cold fire on a wall cradle: a nailed iron plate, an arm and a brace out to a basket of iron bars, coal and spent crystal in it under dim blue tongues (flames about 76 over the floor)', 'wall', 33, 46, wallBrazier),
];
