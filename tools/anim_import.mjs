// Apply a save from the hero animator (tools/animator/index.html) to the repo:
//   node tools/anim_import.mjs <export.json> [--dry]      then: node tools/bake.mjs
// Each animation in the file replaces that animation's frames in tools/art/hero_poses.mjs, which tools/art/hero.mjs
// lays over the frames it keys in code; an entry { reset: true } drops the saved frames and goes back to the code's.
// Animations the file does not name are left as they are. See docs/ANIMATOR.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAnims, ORIG } from './art/hero.mjs';
import POSES from './art/hero_poses.mjs';

const FORMAT = 'vesperwrithe-hero-anim', OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'art', 'hero_poses.mjs');
const [file, ...flags] = process.argv.slice(2), dry = flags.includes('--dry');
if (!file) { console.error('usage: node tools/anim_import.mjs <export.json> [--dry]'); process.exit(1); }
const src = JSON.parse(fs.readFileSync(file, 'utf8'));
if (src.format !== FORMAT || typeof src.anims !== 'object') { console.error(`${file} is not a hero animator export (format "${FORMAT}")`); process.exit(1); }
if ((src.version || 1) > 1) { console.error(`${file} is format version ${src.version}; this importer reads version 1`); process.exit(1); }

buildAnims();
// what each field may hold (tools/art/hero.mjs solve / drawHero / def)
const NUM = ['d', 'lean', 'tw', 'open', 'sy', 'br', 'hd', 'ha', 'hy', 'bun', 'w', 'cw', 'pk', 'scab', 'kn', 'kf'];
const VEC = { hip: 2, an: 2, hn: 2, af: 2, hf: 2, wo: 2, fn: 3, ff: 3 };
const FLAG = ['air', 'elN', 'elF', 'afFront', 'grip2', 'hit', 'rem', 'gone', 'crack'];
const STR = { headK: ['back', 'level', 'nod', 'tuck', 'lie'], face: ['n', 'blink', 'atk', 'hurt', 'dead'], handN: ['grip', 'fist', 'open', 'splay'], handF: ['grip', 'fist', 'open', 'splay'], bow: ['nock', 'draw', 'rest'] };
const isN = (v) => typeof v === 'number' && Number.isFinite(v);
function check(name, f, i) {
  const bad = (m) => { throw new Error(`${name} frame ${i + 1}: ${m}`); };
  if (!f || typeof f !== 'object' || Array.isArray(f)) bad('not an object');
  if (!isN(f.d) || f.d <= 0) bad('d (ticks) must be a number above 0');
  for (const [k, v] of Object.entries(f)) {
    if (NUM.includes(k)) { if (!isN(v)) bad(`${k} must be a number`); }
    else if (VEC[k]) { if (!Array.isArray(v) || v.length < 2 || v.length > VEC[k] || !v.every(isN)) bad(`${k} must be ${VEC[k]} numbers`); }
    else if (FLAG.includes(k)) { if (typeof v !== 'boolean' && !isN(v)) bad(`${k} must be true / false`); }
    else if (STR[k]) { if (!STR[k].includes(v)) bad(`${k} must be one of ${STR[k].join(', ')}`); }
    else if (k === 'smear') { if (!(v === 1 || v === true || (Array.isArray(v) && v.length === 2 && v.every(isN)))) bad('smear must be 1 or [from, to]'); }
    else if (k === 'lash') { if (!Array.isArray(v) || !v.every((p) => Array.isArray(p) && p.length === 2 && p.every(isN))) bad('lash must be [[x, y], ...]'); }
    else if (k === 'coatA' || k === 'panA') { if (!Array.isArray(v) || v.length !== 5 || !v.every(isN)) bad(`${k} must be 5 numbers`); }
    else console.warn(`  note: ${name} frame ${i + 1} has a field the rig does not read: ${k}`);
  }
  if (!f.air) for (const k of ['fn', 'ff']) if (f[k] && f[k][1] < 0) bad(`${k} is below the floor on a grounded frame`);
}

const out = { format: FORMAT, version: 1, anims: { ...(POSES.anims || {}) } }, log = [];
for (const [name, a] of Object.entries(src.anims)) {
  if (!ORIG[name]) { console.warn(`skipped ${name}: there is no such animation in tools/art/hero.mjs`); continue; }
  if (a.reset) { if (out.anims[name]) { delete out.anims[name]; log.push(`${name}: back to the frames keyed in code`); } continue; }
  if (!Array.isArray(a.frames) || !a.frames.length) throw new Error(`${name}: no frames`);
  a.frames.forEach((f, i) => check(name, f, i));
  const was = ORIG[name].f.length, loop = a.loop !== undefined ? !!a.loop : !!ORIG[name].o.loop;
  out.anims[name] = { loop, frames: a.frames };
  log.push(`${name}: ${a.frames.length} frames${a.frames.length !== was ? ` (code has ${was})` : ''}${loop !== !!ORIG[name].o.loop ? `, loop ${loop}` : ''}`);
}
const body = Object.entries(out.anims).sort(([a], [b]) => (a < b ? -1 : 1)).map(([n, a]) =>
  `    ${JSON.stringify(n)}: {\n      "loop": ${a.loop},\n      "frames": [\n${a.frames.map((f) => '        ' + JSON.stringify(f)).join(',\n')}\n      ]\n    }`).join(',\n');
const text = `// Hand-keyed hero animations from the animator (tools/animator/index.html). Each entry replaces the frames that
// tools/art/hero.mjs keys in code for that animation; everything else is still drawn from the code. Written by
// \`node tools/anim_import.mjs <export.json>\` (see docs/ANIMATOR.md); edit through the animator, not by hand.
export default {
  "format": "${FORMAT}",
  "version": 1,
  "anims": {${body ? '\n' + body + '\n  ' : ''}}
};
`;
console.log(log.length ? log.map((l) => '  ' + l).join('\n') : '  nothing changed');
if (dry) console.log('(dry run: nothing written)');
else { fs.writeFileSync(OUT, text); console.log(`wrote ${path.relative(process.cwd(), OUT)} (${Object.keys(out.anims).length} animations hand-keyed). Now run: node tools/bake.mjs`); }
