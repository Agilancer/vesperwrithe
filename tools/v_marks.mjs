// Run without arguments for counts, with "all" for the call sites or a path substring to filter.
// A shared helper appears once regardless of how many rooms or animation frames use it.
// Check both exports used by the painters, including the raw grid consumed by the Bull.
import assert from 'node:assert/strict';
import { veeGrid, VEE } from './art/heraldry.mjs';
import { HORNED_SIZES, hornedGrid } from './art/heraldry_horned.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

for (const n of HORNED_SIZES) {
  const plain = hornedGrid(n, { plain: true });
  assert.deepEqual(VEE[n], plain.rows);
  assert.deepEqual(veeGrid(n), plain);
  assert.deepEqual(veeGrid(n, { plain: false }), hornedGrid(n));
}
const root = join(import.meta.dirname, 'art'), want = process.argv[2] || '';
const MARKS = new Set(['vee', 'relief', 'shield', 'banner', 'standard', 'seal', 'tabard', 'veeAt', 'VEE', 'VPAULD', 'horned', 'hornedBanner']);
const OWN = [
  ['foes/_heads.mjs', 'five-pixel pin on small shields and tabards'],
  ['foes/procession/redo/p16.mjs', 'the turning keystone shield'],
  ['foes/_red*.mjs, foes/_ironsword.mjs, foes/_wallarcher.mjs', 'embroidered crests'],
  ['foes/redo/soldiery/_guard.mjs', 'the line guard pins'],
];
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(d, e.name)) : e.name.endsWith('.mjs') ? [join(d, e.name)] : []));
// from an opening bracket to the one that shuts it
const args = (s, i) => { const open = s[i], shut = open === '(' ? ')' : ']'; let n = 0; for (let j = i; j < s.length; j++) { if (s[j] === open) n++; else if (s[j] === shut && !--n) return s.slice(i, j + 1); } return s.slice(i, i + 200); };
const rows = [];
for (const f of files(root)) {
  const name = relative(root, f); if (/^heraldry|^title\//.test(name)) continue;
  const s = readFileSync(f, 'utf8'), names = new Map();
  for (const m of s.matchAll(/import\s*\{([^}]*)\}\s*from\s*'([^']*)'/g)) { const lord = /panoply\/body\.mjs$|^\.\/body\.mjs$|_panoply\.mjs$/.test(m[2]); if (!/heraldry(_horned)?\.mjs$/.test(m[2]) && !(name.startsWith('doors/') && m[2] === './kit.mjs') && !lord) continue;
    for (const part of m[1].split(',')) { const [a, b] = part.trim().split(/\s+as\s+/); if (lord ? a === 'VEE' || a === 'VPAULD' : MARKS.has(a)) names.set(b || a, a); } }
  for (const [here, what] of names) for (const m of s.matchAll(new RegExp(`(?<![\\w.])${here}\\s*([(\\[])`, 'g'))) {
    if (s.slice(s.lastIndexOf('\n', m.index) + 1, m.index).includes('//')) continue;
    const call = args(s, m.index + m[0].length - 1), line = s.slice(0, m.index).split('\n').length;
    rows.push({ name, line, what, done: !/horned:\s*(false|0)/.test(call), call: (here + call).replace(/\s+/g, ' ').slice(0, 120) }); }
}
const area = (n) => n.replace(/\.mjs$/, '').split('/').slice(0, 2).join('/'), shown = want && want !== 'all' ? rows.filter((r) => r.name.includes(want)) : rows;
if (want) for (const r of shown.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : a.line - b.line))) console.log(`${r.done ? 'horned' : 'old   '}  tools/art/${r.name}:${r.line}  ${r.call}`);
else { const by = new Map(); for (const r of rows) { const k = area(r.name), v = by.get(k) || by.set(k, [0, 0]).get(k); v[r.done ? 1 : 0]++; } for (const [k, [old, done]] of [...by].sort()) console.log(`${String(old).padStart(3)} old ${String(done).padStart(3)} horned   ${k}`); console.log('\nand by hand, on no shared grid:'); for (const [f, t] of OWN) console.log(`  ${f}: ${t}`); }
const left = shown.filter((r) => !r.done).length; console.log(`\n${shown.length} marks, ${shown.length - left} horned, ${left} old`);
if (left) process.exitCode = 1;
