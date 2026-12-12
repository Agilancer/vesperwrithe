// The thirty spells: every effect frame and the spell book's icons, painted on the pixel grid.
//   spell_<id>   one lazy atlas per spell (src/spellfx.js asks for it with need() when the spell is readied)
//   spellbook    the 30 icons of the book, the shop and the HUD (loaded at boot: lazy false)
// Effects are heat fields pushed through master ramps in hard bands (the light of fire, frost, lightning and holy light),
// faceted solids lit from the upper left with a selective outline (ice, stone, a bell), and nothing else: no alpha, no
// rotated or scaled bitmaps (every angle, size and growth stage is painted on its own), dither only for glow and mist.
//
// preview: node tools/art/packs/spells.mjs [id filter] [out.png]   (a contact sheet of every frame, 3x)
import { Img, Atlas, grid, sheet, C } from '../px.mjs';
import { ENV as E, HERO as H, ZOMBIE as Z, GORE, INK } from '../palette.mjs';
import { SPELLS } from '../../../src/spells.js';

import { P as P1 } from './_spells_1.mjs';
import { P as P2 } from './_spells_2.mjs';
import { R, glyphs, outline } from './_spellkit.mjs';
const P = { ...P1, ...P2 };

// ---------------------------------------------------------------- the spell book's icons (16 x 16)
// A plate in the element's colours (knocked corners, lit top-left edge), and on it the spell's own picture, drawn by hand.
const PLATE = {
  fire: [E.carpet[0], E.carpet[1], E.carpet[2], E.flame[1], E.flame[2]], ice: [E.ice[0], E.ice[1], E.ice[2], E.ice[3], E.ice[4]],
  storm: [E.sky[3], E.glass[1], E.glass[2], E.glass[3], H.smear[1]], holy: [E.gold[0], E.gold[1], E.gold[2], E.gold[3], E.gold[4]],
  dark: [E.sky[0], E.glassV[0], E.glassV[1], E.glassV[2], E.glassV[3]], blood: [GORE.blood[0], GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4]],
  wind: [E.verdigris[0], E.verdigris[1], E.verdigris[2], H.verdigris[1], H.verdigris[2]], earth: [E.hall[1], E.hall[2], E.hall[3], E.hall[4], E.hall[5]],
};
const ICON_PAL = {
  fire: { 1: E.flame[0], 2: E.flame[1], 3: E.flame[2], 4: E.flame[3], 5: E.flame[4], w: E.flame[5], s: E.stone[3], c: R.char[1] },
  ice: { 1: E.ice[2], 2: E.ice[3], 3: E.ice[4], 4: E.ice[5], 5: E.ice[6], w: H.steel[4], s: E.cloud[3], c: E.ice[1] },
  storm: { 1: E.glass[2], 2: H.smear[0], 3: H.smear[1], 4: H.smear[2], 5: H.smear[3], w: '#fff', s: E.cloud[2], c: E.cloud[4] },
  holy: { 1: E.gold[2], 2: E.gold[3], 3: E.gold[4], 4: E.gold[5], 5: E.moon[3], w: E.moon[3], s: E.gold[1], c: E.moon[1] },
  dark: { 1: E.glassV[1], 2: E.glassV[2], 3: E.glassV[3], 4: E.glassV[4], 5: E.glassV[5], w: E.glassV[5], s: E.sky[0], c: Z.shroud[2] },
  blood: { 1: GORE.blood[1], 2: GORE.blood[2], 3: GORE.blood[3], 4: GORE.blood[4], 5: E.flame[4], w: E.moon[3], s: E.carpet[0], c: E.carpet[1] },
  wind: { 1: H.verdigris[0], 2: H.verdigris[1], 3: H.verdigris[2], 4: E.ice[6], 5: E.moon[3], w: E.moon[3], s: E.verdigris[0], c: E.leaf[3] },
  earth: { 1: E.hall[3], 2: E.hall[4], 3: E.hall[5], 4: E.hall[6], 5: E.hall[7], w: E.moon[2], s: E.earth[2], c: Z.dirt[3] },
};
for (const k of Object.keys(ICON_PAL)) for (const c of Object.keys(ICON_PAL[k])) if (typeof ICON_PAL[k][c] === 'string') ICON_PAL[k][c] = C(ICON_PAL[k][c] === '#fff' ? '#ffffff' : ICON_PAL[k][c]);
// 12 x 12 pictures; 1..5 the element's ramp dark to light, w its white, s and c two more, k ink
const ICONS = {
  ember: ['............', '............', '.......22...', '.....2344...', '...1234552..', '.11234w5w52.', '..12345ww53.', '...1234553..', '.....2344...', '.......22...'],
  cinderrain: ['1...........', '.1..........', '..12........', '...123......', '....2344....', '.....34ss...', '......sccs..', '......scwcs.', '.......sccs.', '.2..3...ss..', '1232323232..', '.1111111111.'],
  pyre: ['.....2......', '....232.....', '....343..2..', '...2343.23..', '...34w4323..', '..234w5432..', '..345w5443..', '..345ww543..', '.2345ww5432.', '.2345ww5432.', '.1234554321.', 'cccccccccccc'],
  coalring: ['............', '....2..2....', '..2.3223.2..', '.232....232.', '.3........3.', '2..........2', '3..........3', '.3........3.', '.2332..2332.', '...3323323..', '....cccc....'],
  frostshard: ['............', '............', '.......2....', '...1..2345..', '.1..12345w5.', '..1122345w5.', '.1..12344...', '...1..23....', '............'],
  rimelance: ['..........5.', '.........4w.', '........345.', '.......345..', '......345...', '.....345....', '....345.....', '...345......', '..234.......', '.123........', '.12.........', '1...........'],
  hailfall: ['...ssss.....', '.ssccccss...', 'scccwccccs..', 'sccccccccss.', '.ssssssssss.', '............', '..4...4..4..', '..5..45..5..', '.....5......', '.4.......4..', '.5...4...5..', '.....5......'],
  wintersbreath: ['............', '.........4..', '......3....5', '..1.23..4...', '.1234445....', '12345w55555.', '.1234445....', '..1.23..4...', '......3....5', '.........4..'],
  spark: ['............', '.....3......', '....3.......', '...34..3....', '..2.345w....', '....3ww53...', '...35ww3....', '....w543.2..', '...3..43....', '.......3....', '......3.....'],
  bellchain: ['.....33.....', '....3443....', '...345w43...', '...34w543...', '...345543...', '..34555543..', '..34444443..', '.2333333332.', '.....44.....', '.3.......3..', '3.3.....3.3.', '...3...3....'],
  stormcall: ['.ssssssss...', 'sccccccccss.', 'scccccccccs.', '.ssss5sssss.', '.....5......', '....55......', '....5w5.....', '.....w5.....', '.....5......', '....55......', '...5w.......', '..3333......'],
  thunderring: ['....3333....', '..33.....3..', '.3...44...3.', '.3..4ww4..3.', '3..4w55w4..3', '3..4w55w4..3', '.3..4ww4..3.', '.3...44...3.', '..3.....33..', '....3333....'],
  vesperlight: ['.....5......', '.....4......', '..3..4..3...', '...3.4.3....', '....444.....', '54444w44445.', '....444.....', '...3.4.3....', '..3..4..3...', '.....4......', '.....5......'],
  sanctus: ['.3...55...3.', '3...5ww5...3', '3...4554...3', '...345543...', '3..345543..3', '3.34455443.3', '..34455443..', '.3344554433.', '.2222222222.', '.....44.....'],
  benediction: ['...444444...', '..4......4..', '...444444...', '.....55.....', '....5ww5....', '....5ww5....', '...45ww54...', '...45ww54...', '..345ww543..', '..345ww543..', '.2345ww5432.', '.1111111111.'],
  haloward: ['...444444...', '..4......4..', '...444444...', '..11111111..', '..1233332c..', '..1234432c..', '..1234432c..', '..1233332c..', '...123321...', '....1221....', '.....11.....'],
  shadebolt: ['............', '............', '..1.1...33..', '.1.1.1.3s43.', '1.1.1.13ss43', '.1.1.1.3s43.', '..1.1...33..', '............'],
  nighttide: ['..3..3..3...', '..33.33.33..', '..3333333...', '..2222222...', '..2s55s55...', '..2222222...', '...22222....', '.3322222233.', '3.........3.', '.3.......3..', '..3333333...'],
  gravehands: ['....3.3.....', '..3.3.3.3...', '..3.3.3.3...', '..3333333...', '..2222222.3.', '..2222222.3.', '...22222.33.', '...22222.3..', '....2222....', '....2222....', '.133333331..', '111111111111'],
  umbralorb: ['............', '....4554....', '...5ssss5...', '.335ssss533.', '3445ssss5443', '.335ssss533.', '...5ssss5...', '....4554....'],
  bloodneedle: ['..........4.', '.........34.', '....4...34..', '...34..34...', '..34..34..4.', '.34..34..34.', '.4..34..34..', '...34..34...', '..34..34....', '..4..34.....', '....34......', '....4.......'],
  crimsonrain: ['..222222....', '.23333332...', '2334w443332.', '23333333332.', '.1222222221.', '..1..1...1..', '..4..1...4..', '.....4......', '.4.......4..', '.3...4...3..', '.....3......'],
  leech: ['............', '....3333....', '...334433...', '..33w44333..', '..3444433c..', '..344433ccs.', '..34443ccc..', '..3344333c..', '...333333...', '....2222....'],
  sanguineward: ['.....4......', '..4..3..4...', '...3.3.3....', '....333.....', '4333csc3334.', '....333.....', '...3.3.3....', '..4..3..4...', '.....4......'],
  gust: ['.4444444444.', '..3333333...', '...44444....', '...3333.....', '....444.....', '....33......', '.....44.....', '.....3......', '......4.....', '....sss.....'],
  razorwind: ['....44......', '......4.....', '.......4....', '.44.....4...', '...4....4...', '....4..4....', '.44..4.4....', '...4.4.4....', '....44......', '.....4......'],
  tailwind: ['.........44.', '.......445..', '.....4455...', '....4455....', '...4454.....', '..4454......', '.4454.......', '.454...3333.', '.44.........', '4....33333..', '............', '.......333..'],
  stonefist: ['............', '....5544....', '...55443s...', '..554433ss..', '..54433sss..', '..443333ss..', '...3333ss...', '....sss.....', '............', '.1..1.......', '1...1.......'],
  tremor: ['............', '.....4......', '....454.....', '....453.....', '..3.443..4..', '.454443.453.', '.4534433443.', '44433333333s', 'ssssssssssss'],
  bulwark: ['..55555s....', '..5444ss....', '..54w43s....', '..5www3s....', '..54w43s....', '..54w43s....', '..5w4w3s....', '..54443s....', '..54443s....', '.sssssss....'],
};
function spellIcon(id) {
  const sp = SPELLS[id], pl = PLATE[sp.el], img = new Img(16, 16);
  img.rect(1, 1, 14, 14, pl[0]); img.hline(1, 14, 1, pl[2]); img.vline(1, 1, 14, pl[2]); img.hline(2, 14, 14, pl[1]); img.vline(14, 2, 14, pl[1]); img.px(2, 2, pl[3]);
  for (let y = 3; y < 13; y++) for (let x = 3; x < 13; x++) if (((x + y) & 1) && y > 9) img.px(x, y, pl[1]);   // a little light on the plate's floor
  const pic = ICONS[id]; if (pic) img.blit(grid(pic, { ...ICON_PAL[sp.el], k: INK }), 2, 2);
  for (const [x, y] of [[1, 1], [14, 1], [1, 14], [14, 14]]) img.px(x, y, 0);
  outline(img, INK); return img;
}

// ---------------------------------------------------------------- the bake
export function bakeSpell(id) {
  const atlas = new Atlas(1024), parts = {}, paint = P[id];
  const add = (part, img, ox, oy) => { const n = parts[part] || 0; atlas.add(`${part}_${n}`, img, { ox, oy }); parts[part] = n + 1; };
  glyphs(add, id); if (paint) paint(add);
  return { atlas, meta: { parts } };
}
export function bakeBook() { const atlas = new Atlas(256); for (const id of Object.keys(SPELLS)) atlas.add('icon_' + id, spellIcon(id), { ox: 0, oy: 0 }); return { atlas, meta: {} }; }
export function bakePack({ filter = '' } = {}) {
  const out = [{ name: 'spellbook', ...bakeBook(), lazy: false }];
  for (const id of Object.keys(SPELLS)) { if (filter && !('spell_' + id).includes(filter) && filter !== 'spells') continue; if (!P[id]) continue; out.push({ name: 'spell_' + id, ...bakeSpell(id) }); }
  return out;
}

// ---------------------------------------------------------------- preview
if (process.argv[1] && process.argv[1].endsWith('spells.mjs')) {
  const only = process.argv[2] || '', outF = process.argv[3] || '/tmp/claude-0/s/590596291414/scratchpad/spells/sheet.png', sc = +(process.env.SC || 3), bg = ['#17152a', '#221f3a'];
  const rows = [];
  for (const id of Object.keys(SPELLS)) {
    if (only && !only.split(',').includes(id)) continue; if (!P[id]) continue;
    const { atlas } = bakeSpell(id), b = atlas.build(), fr = Object.keys(b.frames).map((k) => { const f = b.frames[k]; return { img: b.img.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy, k }; });
    const byPart = new Map(); for (const f of fr) { const p = f.k.replace(/_\d+$/, ''); if (!byPart.has(p)) byPart.set(p, []); byPart.get(p).push(f); }
    for (const [, fs] of byPart) { const cw = Math.max(...fs.map((f) => f.img.w)) + 6, ch = Math.max(...fs.map((f) => f.img.h)) + 6, oy = Math.max(...fs.map((f) => f.oy)) + 3, ox = Math.max(...fs.map((f) => f.ox)) + 3; rows.push(sheet(fs, { cols: Math.min(fs.length, Math.max(1, Math.floor(900 / cw))), cell: [cw, ch], origin: [ox, oy], bg })); }
  }
  const icons = bakeBook().atlas.build(); if (!only || only === 'icons') rows.push(sheet(Object.keys(icons.frames).map((k) => { const f = icons.frames[k]; return { img: icons.img.crop(f.x, f.y, f.w, f.h), ox: 0, oy: 0 }; }), { cols: 15, cell: [20, 20], origin: [2, 2], bg }));
  const out = new Img(Math.max(...rows.map((r) => r.w)), rows.reduce((a, r) => a + r.h + 2, 0)); let y = 0; for (const r of rows) { out.blit(r, 0, y); y += r.h + 2; }
  out.save(outF, sc); console.log('sheet', out.w * sc, 'x', out.h * sc, '->', outF);
}
