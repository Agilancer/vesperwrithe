// The thirty spells: every effect frame and the spell book's icons, painted on the pixel grid.
//   spell_<id>   one lazy atlas per spell (src/spellfx.js asks for it with need() when the spell is readied)
//   spellbook    the 30 icons of the book, the shop and the HUD (loaded at boot: lazy false)
// Their painters: _spells_1 (fire, ice), _spells_2 (storm, holy), _spells_3 (dark, blood), _spells_4 (wind, earth), the
// casting circles in _spellglyphs, the icons in _spellicons, and the tools they all share in _spellkit: flame as a field of
// heat cut into hard bands, stone and ice as faceted solids lit from the upper left, blood as one skin over many drops, wind
// as tapering sheets with a bright lip, smoke and dust as lit balls that are eaten from below. No alpha, no turned or scaled
// bitmaps (every angle, size and age is painted on its own).
//
// preview: node tools/art/packs/spells.mjs [id filter] [out.png]   (a contact sheet of every frame, 3x)
import { Img, Atlas, sheet } from '../px.mjs';
import { SPELLS } from '../../../src/spells.js';
import { P as P1 } from './_spells_1.mjs';
import { P as P2 } from './_spells_2.mjs';
import { P as P3 } from './_spells_3.mjs';
import { P as P4 } from './_spells_4.mjs';
import { glyphs } from './_spellglyphs.mjs';
import { spellIcon } from './_spellicons.mjs';
const P = { ...P1, ...P2, ...P3, ...P4 };

// ---------------------------------------------------------------- the bake
export function bakeSpell(id, low = false) {
  const atlas = new Atlas(1024), parts = {}, paint = P[id];
  const add = (part, img, ox, oy) => { const n = parts[part] || 0; atlas.add(`${part}_${n}`, img, { ox, oy }); parts[part] = n + 1; };
  if (!low) glyphs(add, id); if (paint) paint(add, low);
  return { atlas, meta: { parts } };
}
export function bakeBook() { const atlas = new Atlas(256); for (const id of Object.keys(SPELLS)) atlas.add('icon_' + id, spellIcon(id), { ox: 0, oy: 0 }); return { atlas, meta: {} }; }
export function bakePack({ filter = '' } = {}) {
  const out = [{ name: 'spellbook', ...bakeBook(), lazy: false }];
  for (const id of Object.keys(SPELLS)) { if (filter && !('spell_' + id).includes(filter) && filter !== 'spells') continue; if (!P[id]) continue; out.push({ name: 'spell_' + id, ...bakeSpell(id) }); if (id === 'nighttide') out.push({ name: 'spell_nighttide_low', ...bakeSpell(id, true) }); }   // (the giant from the blow on, for a low screen: only a phone loads it)
  return out;
}

// ---------------------------------------------------------------- preview
if (process.argv[1] && process.argv[1].endsWith('spells.mjs')) {
  const only = process.argv[2] || '', outF = process.argv[3] || 'spells.png', sc = +(process.env.SC || 3), bg = ['#17152a', '#221f3a'];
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
