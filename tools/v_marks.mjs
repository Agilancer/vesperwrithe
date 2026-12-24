// Every place in the painters where Velscour's V is painted, and which V it is: the old serif one or the horned one made on
// 23 December 2026. The working list for docs/VELSCOUR_V_HANDOFF.md: it is read off the code each time, so it cannot go stale.
//   node tools/v_marks.mjs            how many are left, area by area
//   node tools/v_marks.mjs all        every call, with its line
//   node tools/v_marks.mjs <text>     every call in the painters whose path holds that text (phobos/barbican, castle/keep ...)
// A mark is a call to one of heraldry.mjs's carriers, or to the knights' own VEE and VPAULD (foes/panoply/body.mjs). It counts as
// done when it is asked for with `horned: true`, or is hornedBanner() or horned(). A helper that many rooms call shows once, where it
// calls heraldry.mjs: change it there. What is drawn by hand on no shared grid is in OWN below.
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(import.meta.dirname, 'art'), want = process.argv[2] || '';
const MARKS = new Set(['vee', 'relief', 'shield', 'banner', 'standard', 'seal', 'tabard', 'veeAt', 'VEE', 'VPAULD', 'horned', 'hornedBanner']);
const OWN = [['foes/_heads.mjs', 'DEVICES.v, the 5 px V on small tabards and shields: a wedge, and right as it is'], ['foes/procession/redo/p16.mjs', 'the arms on his keystone, about line 388'], ['foes/_wallarcher.mjs', 'the V of the line on his tabard, about line 148'], ['encounters/, deco/, the area libraries', 'whatever docs/HERALDRY.md\'s inventory still lists: a V no shared function paints cannot be found by this tool']];
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : e.name.endsWith('.mjs') ? [join(d, e.name)] : []));
// from an opening bracket to the one that shuts it
const args = (s, i) => { const open = s[i], shut = open === '(' ? ')' : ']'; let n = 0; for (let j = i; j < s.length; j++) { if (s[j] === open) n++; else if (s[j] === shut && !--n) return s.slice(i, j + 1); } return s.slice(i, i + 200); };
const rows = [];
for (const f of files(root)) {
  const name = relative(root, f); if (/^heraldry|^title\//.test(name)) continue;
  const s = readFileSync(f, 'utf8'), names = new Map();
  for (const m of s.matchAll(/import\s*\{([^}]*)\}\s*from\s*'([^']*)'/g)) { const lord = /panoply\/body\.mjs$|^\.\/body\.mjs$|_panoply\.mjs$/.test(m[2]); if (!/heraldry(_horned)?\.mjs$/.test(m[2]) && !lord) continue;
    for (const part of m[1].split(',')) { const [a, b] = part.trim().split(/\s+as\s+/); if (lord ? a === 'VEE' || a === 'VPAULD' : MARKS.has(a)) names.set(b || a, a); } }
  for (const [here, what] of names) for (const m of s.matchAll(new RegExp(`(?<![\\w.])${here}\\s*([(\\[])`, 'g'))) {
    const call = args(s, m.index + m[0].length - 1), line = s.slice(0, m.index).split('\n').length;
    rows.push({ name, line, what, done: /^horned/.test(what) || /horned:\s*(true|1)/.test(call), call: (here + call).replace(/\s+/g, ' ').slice(0, 120) }); }
}
const area = (n) => n.replace(/\.mjs$/, '').split('/').slice(0, 2).join('/'), shown = want && want !== 'all' ? rows.filter((r) => r.name.includes(want)) : rows;
if (want) for (const r of shown.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.line - b.line))) console.log(`${r.done ? 'horned' : 'old   '}  tools/art/${r.name}:${r.line}  ${r.call}`);
else { const by = new Map(); for (const r of rows) { const k = area(r.name), v = by.get(k) || by.set(k, [0, 0]).get(k); v[r.done ? 1 : 0]++; } for (const [k, [old, done]] of [...by].sort()) console.log(`${String(old).padStart(3)} old ${String(done).padStart(3)} horned   ${k}`); console.log('\nand by hand, on no shared grid:'); for (const [f, t] of OWN) console.log(`  ${f}: ${t}`); }
const left = shown.filter((r) => !r.done).length; console.log(`\n${shown.length} marks, ${shown.length - left} horned, ${left} old`);
