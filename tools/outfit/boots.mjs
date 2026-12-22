// The boots' review sheets: every pair as the game dresses him in it (src/coat.js bootLookOf laid on by dress), drawn
// from the baked hero and his cloth map, no browser:
//   node tools/outfit_sheets.mjs <out dir> boots [<checkout of the old revision>]
// With an old checkout (git worktree add <dir> <revision>) the pairs that were there before are shown old beside new.
// Boots are a dozen pixels, so the close-ups are written at 1x, 4x AND 8x (he is cropped from the hip down), and no
// picture is larger than 2000 px on a side at its largest scale (a sheet that would be is split into numbered pages).
//   boots_compare_*      every pair the old revision had: OLD | NEW, standing and at a run, on the Grand Entrance's floor
//   boots_compare_lib_*  a third of them again on the Library's (mid-tone wood)
//   boots_close_*        the same pairs standing, old | new, at 8x
//   boots_new_*          the pairs the old revision did not have, in tier order (and boots_newclose_* at 8x)
//   boots_whole_*        a dozen pairs on the whole of him, under his own coat: the boots as part of the figure
//   boots_motion_*       eight pairs (a shoe, a sandal, a winged pair, a dark pair, lit soles...) through idle, the run,
//                        jump, fall, crouch, dash, slide and dive, and facing left
//   boots_living_*       every pair with lit soles through its six phases, the deepest tiers first
//   boots_sets_*         each set's boots in tier order; boots_setswhole_*: the same on the whole of him under a
//                        STAND-IN for the set's coat and scarf (flat livery colours, only to judge the colours together)
//   boots_list.txt       which number is which: id, tier, name, parts, set, relic, effect
import fs from 'node:fs';
import path from 'node:path';
import { load, put, backdrop, num, Img, C } from './_lib.mjs';

const FLOOR = 6;                                             // px of floor under his feet in a cell
// him from the hip down: the bottom `up` px of a frame and FLOOR - 2 below his feet
const legs = (s, up = 30) => ({ img: s.img.crop(0, s.oy - up, s.img.w, up + 4), ox: s.ox, oy: up });
// a sheet at 1x and at every scale asked for that keeps it under 2000 px
function save(img, dir, name, scales = [4]) {
  fs.mkdirSync(dir, { recursive: true }); img.save(path.join(dir, name + '.png'));
  for (const k of scales) { if (img.w * k > 2000 || img.h * k > 2000) throw new Error(`${name} would be ${img.w * k} x ${img.h * k} at ${k}x: split it`); img.save(path.join(dir, `${name}_${k}x.png`), k); }
  console.log('wrote', name + '.png', img.w, 'x', img.h, scales.length ? 'and at ' + scales.map((k) => k + 'x').join(', ') : '');
}
// pages of a grid of cells over a room: draw(img, item, x, floorY, n) puts one item with its feet line at floorY
function pages(dir, name, items, { cw, ch, cols, rows, bg = 'hall', scales = [4], first = 1, label = true }, draw) {
  const per = cols * rows; let page = 0;
  for (let k = 0; k < items.length; k += per, page++) {
    const part = items.slice(k, k + per), nr = Math.ceil(part.length / cols), img = new Img(cols * cw, nr * ch), strip = backdrop(bg, cols * cw, ch, ch - FLOOR);
    for (let r = 0; r < nr; r++) img.blit(strip, 0, r * ch);
    part.forEach((it, n) => { const x = (n % cols) * cw, y = Math.floor(n / cols) * ch; draw(img, it, x, y + ch - FLOOR, k + n); if (label) num(img, first + k + n, x + 2, y + 2); });
    save(img, dir, items.length > per ? `${name}_${page}` : `${name}_0`, scales);
  }
}
const tierOf = (R, id) => (R.coat.bootLookOf(id) || {}).tier ?? 99;
const sorted = (R) => Object.keys(R.gear.ALL_BOOTS).filter((id) => R.coat.bootLookOf(id)).sort((a, b) => tierOf(R, a) - tierOf(R, b) || (a < b ? -1 : 1));
const words = (R, id) => { const it = R.gear.ALL_BOOTS[id], L = R.coat.bootLookOf(id), p = it.parts; return [id.padEnd(11), ('t' + L.tier).padEnd(4), it.name.padEnd(26), (p ? Object.values(p).join(' ') : '(old)').padEnd(34), (it.set || '').padEnd(9), it.rare ? 'RELIC' : '     ', L.fx ? (L.fx.full ? '** ' : '*  ') + L.fx.theme : ''].join(' '); };

// a stand-in for a set's coat and scarf, to see its boots under the livery's colours (the coats and scarves themselves
// are painted elsewhere): the cloth flat in `cloth`, hem, cuffs and girdle in `second`, the scarf wound in `second`
function standIn(R, set) {
  const V = R.kit.LIVERY[set], hex = (r) => R.coat.rampOf(r, 5).map((c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''));
  return { wrap: hex(V.second), CL: { key: 'standin:' + set, base: V.cloth, trim: V.metal, lining: V.second, fx: null, phase: null,
    shade: (c) => ((c.skirt && (c.t > 0.86 || c.t < 0.09)) || (c.sleeve && c.t > 0.8) ? [V.second, c.i + 1] : [V.cloth, c.i]) } };
}

export async function sheets(out, old) {
  const N = await load(), O = old ? await load(path.resolve(old)) : null, ids = sorted(N), look = (R, id) => R.coat.bootLookOf(id);
  const was = O ? ids.filter((id) => O.gear.ALL_BOOTS[id] && look(O, id)) : [], fresh = ids.filter((id) => !was.includes(id)), numOf = new Map(ids.map((id, n) => [id, n + 1]));
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'boots_list.txt'), ['  #  id          tier name                       parts                              set       relic effect (** lit soles, * a touch)', ...ids.map((id) => String(numOf.get(id)).padStart(3) + '  ' + words(N, id))].join('\n') + '\n');
  console.log('wrote boots_list.txt', ids.length, 'pairs:', was.length, 'that were there before,', fresh.length, 'new');
  const pair = (img, R, id, x, y, tick = 40) => { const L = look(R, id); put(img, legs(R.frame('idle_0', { BL: L, tick })), x + 14, y); put(img, legs(R.frame('run_3', { BL: L, tick })), x + 54, y); };
  const stand = (img, R, id, x, y, tick = 40) => put(img, legs(R.frame('idle_0', { BL: look(R, id), tick })), x + 13, y);
  const bar = (img, x, y, h) => img.rect(x, y, 1, h, C('#e8e0f0'));
  // ---- old against new
  if (O) {
    const cmp = (name, list, bg) => pages(out, name, list, { cw: 164, ch: 40, cols: 3, rows: 12, bg, first: 0, label: false }, (img, id, x, y) => { pair(img, O, id, x, y); bar(img, x + 81, y - 30, 30); pair(img, N, id, x + 82, y); num(img, numOf.get(id), x + 2, y - 32); });
    cmp('boots_compare', was, 'hall'); cmp('boots_compare_lib', was.filter((_, n) => n % 3 === 1), 'library');
    pages(out, 'boots_close', was, { cw: 60, ch: 38, cols: 4, rows: 6, scales: [4, 8], first: 0, label: false }, (img, id, x, y) => { stand(img, O, id, x, y); bar(img, x + 29, y - 30, 30); stand(img, N, id, x + 30, y); num(img, numOf.get(id), x + 2, y - 30); });
  }
  // ---- the new pairs
  if (fresh.length) {
    pages(out, 'boots_new', fresh, { cw: 120, ch: 44, cols: 4, rows: 10, first: 0, label: false }, (img, id, x, y) => { pair(img, N, id, x + 22, y); num(img, numOf.get(id), x + 2, y - 36); });   // (spaced, so each pair can be picked out at 1x)
    pages(out, 'boots_newclose', fresh, { cw: 30, ch: 38, cols: 8, rows: 6, scales: [4, 8], first: 0, label: false }, (img, id, x, y) => { stand(img, N, id, x + 1, y); num(img, numOf.get(id), x + 2, y - 30); });
  }
  // ---- the whole of him
  const every = (list, n) => { const o = []; for (let k = 0; k < n; k++) o.push(list[Math.min(list.length - 1, Math.round((k * (list.length - 1)) / (n - 1)))]); return [...new Set(o)]; };
  const chosen = every(ids, 12);
  for (const bg of ['hall', 'library']) pages(out, 'boots_whole_' + bg, chosen, { cw: 116, ch: 84, cols: 4, rows: 3, bg, first: 0, label: false }, (img, id, x, y) => { const L = look(N, id); put(img, N.frame('idle_0', { BL: L }), x + 26, y); put(img, N.frame('run_3', { BL: L }), x + 78, y); num(img, numOf.get(id), x + 2, y - 76); });
  // ---- in motion: two rows a pair
  const fr = (a, i) => { const A = N.anims[a]; return A ? A.frames[Math.min(i, A.frames.length - 1)] : null; };
  const POSES = [['idle', 0], ['run', 1], ['run', 5], ['run', 9], ['run', 13], ['jump', 1], ['apex', 0], ['fall', 1], ['crouch', 0], ['dash', 2], ['slide', 1], ['dive', 1], ['hurt', 0]].map(([a, i]) => fr(a, i)).filter(Boolean);
  // a shoe, a sandal, a winged pair, a dark pair, lit soles, a set's last pair, the winged lit sandals and the burning greaves
  const movers = ['boots78', 'boots12', 'boots08', 'gravetreads', 'boots108', 'boots46', 'boots114', 'boots112'].filter((id) => ids.includes(id)), MW = 62, MH = 80, per = 7;
  for (let k = 0, page = 0; k < movers.length; k += 3, page++) {
    const part = movers.slice(k, k + 3), img = new Img(per * MW, part.length * 2 * MH), strip = backdrop('hall', per * MW, MH, MH - FLOOR);
    part.forEach((id, n) => { const L = look(N, id); for (let r = 0; r < 2; r++) img.blit(strip, 0, (n * 2 + r) * MH);
      const cells = [...POSES.map((f) => [f, false]), ['idle_0', true]];
      cells.forEach(([f, flip], c) => { const x = (c % per) * MW + (flip ? 26 : 30), y = (n * 2 + Math.floor(c / per)) * MH + MH - FLOOR - (/^(jump|apex|fall|dive)/.test(f) ? 8 : 0); put(img, N.frame(f, { BL: L, flip }), x, y); });
      num(img, numOf.get(id), 2, n * 2 * MH + 2); });
    save(img, out, `boots_motion_${page}`, [4]);
  }
  // ---- the living ones through their phases (standing: four ticks apart by a phase; at a run: two)
  const living = ids.filter((id) => { const L = look(N, id); return L.phase; }).sort((a, b) => tierOf(N, b) - tierOf(N, a) || (a < b ? -1 : 1)), TICKS = [0, 8, 16, 24, 32, 40];   // the deepest first: every pair of tiers 16 and 17 is on the first pages
  pages(out, 'boots_living', living, { cw: 240, ch: 38, cols: 1, rows: 6, scales: [4, 8], first: 0, label: false }, (img, id, x, y) => { TICKS.forEach((t, k) => stand(img, N, id, x + 14 + k * 27, y, t)); put(img, legs(N.frame('run_3', { BL: look(N, id), tick: 16 })), x + 204, y); num(img, numOf.get(id), x + 2, y - 30); });
  // ---- the sets
  const SETS = Object.keys(N.kit.SETS), ofSet = (set) => ids.filter((id) => N.gear.ALL_BOOTS[id].set === set), most = Math.max(...SETS.map((s) => ofSet(s).length));
  { const cw = 78, ch = 40, img = new Img(most * cw, SETS.length * ch), strip = backdrop('hall', most * cw, ch, ch - FLOOR);
    SETS.forEach((set, r) => { img.blit(strip, 0, r * ch); ofSet(set).forEach((id, k) => { pair(img, N, id, k * cw, r * ch + ch - FLOOR); num(img, numOf.get(id), k * cw + 2, r * ch + 2); }); });
    save(img, out, 'boots_sets_0', [4]); }
  pages(out, 'boots_setsclose', SETS.flatMap((s) => ofSet(s)), { cw: 30, ch: 38, cols: 8, rows: 6, scales: [4, 8], first: 0, label: false }, (img, id, x, y) => { stand(img, N, id, x + 1, y); num(img, numOf.get(id), x + 2, y - 30); });
  { const cw = 112, ch = 84, cols = Math.min(4, most), img = new Img(cols * cw, SETS.length * ch), strip = backdrop('hall', cols * cw, ch, ch - FLOOR);
    SETS.forEach((set, r) => { img.blit(strip, 0, r * ch); const S = standIn(N, set), list = ofSet(set); every(list, Math.min(cols, list.length)).forEach((id, k) => { const o = { BL: look(N, id), CL: S.CL, wrap: S.wrap }; put(img, N.frame('idle_0', o), k * cw + 26, r * ch + ch - FLOOR); put(img, N.frame('run_3', o), k * cw + 76, r * ch + ch - FLOOR); num(img, numOf.get(id), k * cw + 2, r * ch + 2); }); });
    if (img.h * 4 > 2000) { const half = Math.ceil(SETS.length / 2) * ch; save(img.crop(0, 0, img.w, half), out, 'boots_setswhole_0', [4]); save(img.crop(0, half, img.w, img.h - half), out, 'boots_setswhole_1', [4]); } else save(img, out, 'boots_setswhole_0', [4]); }
  console.log(ids.length, 'pairs:', living.length, 'with lit soles;', SETS.map((s) => s + ' ' + ofSet(s).length).join(', '));
}

// for the painter at work: chosen pairs large, standing and at a run:  node tools/outfit/boots.mjs <out.png> <id,id,...|all|new|tN> [scale] [room]
if (process.argv[1] && process.argv[1].endsWith('boots.mjs')) {
  const [file = 'boots_dev.png', which = 'all', sc = '8', bg = 'hall'] = process.argv.slice(2), N = await load(), all = sorted(N);
  const ids = which === 'all' ? all : which === 'new' ? all.filter((id) => +id.replace(/\D/g, '') > 55) : /^t\d+$/.test(which) ? all.filter((id) => tierOf(N, id) === +which.slice(1)) : which.split(',');
  const cw = 82, ch = 40, cols = Math.max(1, Math.min(ids.length, Math.floor(2000 / +sc / cw))), nr = Math.ceil(ids.length / cols), img = new Img(cols * cw, nr * ch), strip = backdrop(bg, cols * cw, ch, ch - FLOOR);
  for (let r = 0; r < nr; r++) img.blit(strip, 0, r * ch);
  ids.forEach((id, n) => { const L = N.coat.bootLookOf(id), x = (n % cols) * cw, y = Math.floor(n / cols) * ch + ch - FLOOR; put(img, legs(N.frame('idle_0', { BL: L })), x + 14, y); put(img, legs(N.frame('run_3', { BL: L })), x + 54, y); num(img, n + 1, x + 2, y - 32); console.log(String(n + 1).padStart(3), words(N, id)); });
  img.save(file, +sc); console.log(file, img.w * +sc, 'x', img.h * +sc);
}
