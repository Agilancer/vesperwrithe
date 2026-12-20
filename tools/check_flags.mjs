// The swing of every flag's cloth (src/wave.js), without the game:  node tools/check_flags.mjs
// Every banner length from 2 to 256 rows and every cloth baked into the art (assets/art.json: the pieces of cloth of a
// room baked whole and of a picture of a tileset) is swung calm and in a gust: no frame may be the same as the one
// before it, the cloth may not hang as painted two frames running, a banner's hem may not be held a frame, its top fifth
// never moves, two fifths down it does. A flag on a staff under 30 px long has one step in it at a time. Exits 1 on any
// fault. The frames as drawn (pixels) are checked in the game as they are built: any fault is a console error, which
// tools/shot.mjs and tools/flag_sheets.mjs report.
import fs from 'node:fs';
import { hangFaults, flyRows, flyFrames } from '../src/wave.js';

const faults = [];
for (let span = 2; span <= 256; span++) for (const f of hangFaults(span)) faults.push(`a banner ${span} rows long: ${f}`);
const art = JSON.parse(fs.readFileSync(new URL('../assets/art.json', import.meta.url), 'utf8'));
let baked = 0;
for (const [id, r] of Object.entries(art.rooms || {})) for (const [, , , , h] of r.cloth?.list || []) { baked++; for (const f of hangFaults(h - 1)) faults.push(`the cloth of ${id} (${h} rows): ${f}`); }
for (const [at, A] of Object.entries(art.atlases || {})) for (const [k, fr] of Object.entries(A.frames || {})) if (/~c\d+$/.test(k)) { baked++; for (const f of hangFaults(fr.h - 1)) faults.push(`${at}:${k} (${fr.h} rows): ${f}`); }
for (let span = 4; span < 30; span++) {
  const n = flyFrames('fly', span, 1), F = []; for (let f = 0; f < n; f++) F.push(Array.from(flyRows('fly', span, f, 0, 1, 24, 0)));
  F.forEach((R, f) => {
    const p = F[(f + n - 1) % n], steps = R.filter((v, d) => d && v !== R[d - 1]).length;
    if (R.every((v, d) => v === p[d])) faults.push(`a flag ${span} px long: frame ${f} is frame ${(f + n - 1) % n} again`);
    if (steps !== 1) faults.push(`a flag ${span} px long: frame ${f} has ${steps} steps in it`);
  });
}
if (faults.length) { console.log(faults.join('\n')); console.log(`${faults.length} fault(s)`); process.exit(1); }
console.log(`every banner from 2 to 256 rows, ${baked} cloth(s) baked into the art and every flag under 30 px swing without a fault`);
