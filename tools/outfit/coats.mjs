// The coats' review sheets: every body armour on him, drawn by the game's own repainter (src/coat.js) over real rooms.
//   node tools/outfit_sheets.mjs <out dir> coats [<checkout of the old revision>]
// Every sheet is written at 1x and at 4x (nearest neighbour), none larger than 2000 px a side at 4x:
//   coats_compare_*   every coat the first forging made, OLD beside NEW (standing, running, falling), over the Grand
//                     Entrance's dark stone; coats_compare_lib_* a third of them again over the Library's mid-tone wood
//   coats_new_*       the second forging's sixty, in tier order
//   coats_motion_*    a dozen chosen coats through the movement set, and facing left beside right
//   coats_living_*    every living look, one a row, through EVERY phase of its cycle (standing), then a run and a fall
//   coats_sets_*      each set's coats, in tier order
//   coats_list.txt    which cell is which: number, id, tier, name, parts, set, relic, what its look does
// Without an old revision the comparison shows the new alone.
import fs from 'node:fs';
import path from 'node:path';
import { load, put, backdrop, num, save, Img, C } from './_lib.mjs';

const FIRST = 60;   // the first forging made armour01-60 (and the six the road began with)
const isNew = (id) => /^armour\d+$/.test(id) && +id.slice(6) > FIRST;
const TRIPLE = [['idle_0', 14, 0], ['run_3', 50, 0], ['fall_1', 94, -5]], TW = 116;   // a coat's three poses, and the width they take

// a sheet of cells over a room: draw(img, item, x, floorY, n) lays one cell; cells are numbered from `from`
function sheet(dir, name, items, cols, cw, ch, bg, draw, from = 1, fy = ch - 8) {
  const rows = Math.ceil(items.length / cols), img = new Img(cols * cw, rows * ch), strip = backdrop(bg, cols * cw, ch, fy);
  for (let r = 0; r < rows; r++) img.blit(strip, 0, r * ch);
  items.forEach((it, n) => { const x = (n % cols) * cw, y = Math.floor(n / cols) * ch; draw(img, it, x, y + fy, n); num(img, from + n, x + 2, y + 2); });
  save(img, dir, name);
}
const pages = (list, per) => { const out = []; for (let k = 0; k < list.length; k += per) out.push(list.slice(k, k + per)); return out; };
const triple = (img, R, CL, x, y, tick) => { for (const [nm, dx, dy] of TRIPLE) put(img, R.frame(nm, { CL, tick }), x + dx, y + dy); };

export async function sheets(out, oldRoot) {
  const N = await load(), O = oldRoot && fs.existsSync(path.join(oldRoot, 'src/coat.js')) ? await load(path.resolve(oldRoot)) : null;
  const A = N.gear.ALL_ARMOUR, look = (id) => N.coat.coatLookOf(id), tier = (id) => look(id).tier;
  const all = Object.keys(A).sort((a, b) => tier(a) - tier(b)), olds = all.filter((id) => !isNew(id)), news = all.filter(isNew), lines = [];
  const say = (n, id) => { const L = look(id), p = A[id].parts; return `${String(n).padStart(3)}  ${id.padEnd(10)} t${String(L.tier).padEnd(3)} ${A[id].name.padEnd(26)} ${(p ? Object.values(p).join(' ') : '(the road began with it)').padEnd(34)} ${(A[id].set ? 'set ' + A[id].set : '').padEnd(13)} ${A[id].rare ? 'RELIC ' : '      '} ${L.fx ? (L.fx.full ? 'LIVING: ' : 'a touch: ') + L.fx.theme : ''}`; };
  const head = (t) => lines.push('', t);

  // ---- old beside new
  head(`coats_compare_<n>: the first forging's coats${O ? ', OLD (left) beside NEW (right)' : ''}, over the Grand Entrance. Twelve a sheet, two a row.`);
  const cw = O ? TW * 2 + 12 : TW + 6, perRow = O ? 2 : 4;
  pages(olds, perRow * 6).forEach((page, k) => sheet(out, `coats_compare_${k}`, page, perRow, cw, 80, 'hall', (img, id, x, y) => {
    if (O) { triple(img, O, O.coat.coatLookOf(id), x + 4, y); img.rect(x + TW + 6, y - 70, 1, 70, C('#6a7095')); triple(img, N, look(id), x + TW + 10, y); } else triple(img, N, look(id), x + 4, y); }, k * perRow * 6 + 1));
  olds.forEach((id, n) => lines.push(say(n + 1, id)));
  const third = olds.filter((_, n) => n % 3 === 1);
  head('coats_compare_lib_<n>: every third of them again over the Library (the numbers are those of the list above).');
  pages(third, perRow * 6).forEach((page, k) => sheet(out, `coats_compare_lib_${k}`, page, perRow, cw, 80, 'library', (img, id, x, y) => {
    if (O) { triple(img, O, O.coat.coatLookOf(id), x + 4, y); img.rect(x + TW + 6, y - 70, 1, 70, C('#b3824a')); triple(img, N, look(id), x + TW + 10, y); } else triple(img, N, look(id), x + 4, y); }, 1));
  lines.push('   (in order: ' + third.map((id) => olds.indexOf(id) + 1).join(', ') + ')');

  // ---- the sixty new
  head('coats_new_<n>: the second forging, in tier order, over the Grand Entrance. Twenty-four a sheet, four a row.');
  pages(news, 24).forEach((page, k) => sheet(out, `coats_new_${k}`, page, 4, TW + 6, 80, 'hall', (img, id, x, y) => triple(img, N, look(id), x + 4, y), k * 24 + 1));
  news.forEach((id, n) => lines.push(say(n + 1, id)));
  head('coats_new_lib_0: every third of the new ones over the Library.');
  const third2 = news.filter((_, n) => n % 3 === 0);
  sheet(out, 'coats_new_lib_0', third2, 4, TW + 6, 80, 'library', (img, id, x, y) => triple(img, N, look(id), x + 4, y));
  lines.push('   (in order: ' + third2.map((id) => news.indexOf(id) + 1).join(', ') + ')');

  // ---- motion: a dozen coats through the movement set
  const pickOf = (f) => all.find(f), chosen = [...new Set([
    'jack', pickOf((id) => tier(id) >= 3 && A[id].parts && A[id].parts.shape === 'lamellar'), pickOf((id) => tier(id) >= 5 && A[id].parts && A[id].parts.shape === 'tabard'), 'cuirass',
    pickOf((id) => isNew(id) && A[id].parts.shape === 'greatcoat' && tier(id) >= 4), pickOf((id) => isNew(id) && A[id].parts.shape === 'pelisse'), pickOf((id) => isNew(id) && A[id].parts.shape === 'doublet' && tier(id) >= 10),
    pickOf((id) => A[id].set === 'vigil' && tier(id) >= 6), pickOf((id) => A[id].set === 'widow' && tier(id) >= 12), 'moonplate', 'armour55', pickOf((id) => isNew(id) && A[id].sign === 'aurora'),
  ].filter(Boolean))];
  const POSES = [['idle_0', 0], ['run_3', 0], ['run_9', 0], ['jump_1', -8], ['apex_1', -10], ['fall_1', -6], ['crouch_2', 0], ['dash_2', 0], ['slide_2', 0], ['dive_2', -8], ['hurt_1', -6], ['idle_0!', 0], ['run_3!', 0], ['fall_1!', -6], ['dash_2!', 0], ['slash_stand_3', 0]];
  head('coats_motion_<n>: chosen coats through the movement set. Each coat is two rows of eight: standing, running (two strides), leaving the ground, the top of the jump, falling, crouched, the backdash; then the slide, the plunge, struck, and FACING LEFT standing, running, falling and dashing, and a sword cut.');
  pages(chosen, 3).forEach((page, k) => {
    const cwm = 60, chm = 82, img = new Img(cwm * 8, page.length * chm * 2), strip = backdrop('hall', cwm * 8, chm, chm - 8);
    for (let r = 0; r < page.length * 2; r++) img.blit(strip, 0, r * chm);
    page.forEach((id, n) => { POSES.forEach(([nm, dy], q) => { const flip = nm.endsWith('!'), name = flip ? nm.slice(0, -1) : nm; if (!N.FR[name]) return; put(img, N.frame(name, { CL: look(id), flip }), (q % 8) * cwm + 30, (n * 2 + Math.floor(q / 8)) * chm + chm - 8 + dy); }); num(img, k * 3 + n + 1, 2, n * 2 * chm + 2); });
    save(img, out, `coats_motion_${k}`); });
  chosen.forEach((id, n) => lines.push(say(n + 1, id)));

  // ---- the living looks, through their phases
  const living = all.filter((id) => look(id).fx && look(id).fx.full);
  head('coats_living_<n>: every living look, one a row: EVERY phase of its cycle standing (left to right, in order; a look of eight phases shows eight), then running and falling. Six a sheet.');
  pages(living, 6).forEach((page, k) => sheet(out, `coats_living_${k}`, page, 1, 488, 80, 'hall', (img, id, x, y) => {
    const L = look(id), n = L.fx.n || 8, rate = L.fx.rate || 6, step = Math.min(22, Math.floor(380 / n));
    for (let q = 0; q < n; q++) put(img, N.frame('idle_0', { CL: L, tick: q * rate }), x + 14 + q * step, y);
    put(img, N.frame('run_3', { CL: L, tick: Math.floor(n / 3) * rate }), x + 420, y); put(img, N.frame('fall_1', { CL: L, tick: Math.floor((2 * n) / 3) * rate }), x + 462, y - 5); }, k * 6 + 1));
  living.forEach((id, n) => lines.push(say(n + 1, id)));

  // ---- the sets
  const sets = Object.keys(N.kit.SETS);
  head('coats_sets_<n>: each set\'s coats in tier order (a row a set; a set with more than four runs on to the next row).');
  const rowsOf = sets.flatMap((s) => pages(all.filter((id) => A[id].set === s), 4).map((ids) => ({ s, ids })));
  pages(rowsOf, 6).forEach((page, k) => {
    const img = new Img((TW + 6) * 4, page.length * 80), strip = backdrop('hall', (TW + 6) * 4, 80, 72);
    page.forEach((row, r) => { img.blit(strip, 0, r * 80); row.ids.forEach((id, n) => { triple(img, N, look(id), n * (TW + 6) + 4, r * 80 + 72); num(img, look(id).tier, n * (TW + 6) + 2, r * 80 + 2); }); });
    save(img, out, `coats_sets_${k}`); lines.push(...page.map((row, r) => `  sheet ${k} row ${r + 1}: ${row.s.toUpperCase().padEnd(9)} ${row.ids.map((id) => `${A[id].name} (t${tier(id)}${A[id].rare ? ', relic' : ''})`).join(' | ')}`)); });
  lines.push('   (the number in a cell\'s corner on the sets sheets is the coat\'s tier)');

  fs.writeFileSync(path.join(out, 'coats_list.txt'), lines.join('\n') + '\n'); console.log('wrote coats_list.txt:', olds.length, 'of the first forging,', news.length, 'new,', living.length, 'living looks,', chosen.length, 'in motion');
}
