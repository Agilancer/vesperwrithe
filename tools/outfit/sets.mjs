// The sets worn whole: every set's coat, scarf and boots together, early, in the middle and late, as they are found
// on the road (the pieces of a band that are not relics; the lowest of each when a band holds two), over the dark Grand
// Entrance and the mid-tone Library, standing, running and falling, at 1x and 4x:
//   node tools/outfit_sheets.mjs <out dir> sets
// sets_hall_<n>.png / sets_library_<n>.png: two sets a sheet, a row for each band; sets_list.txt says what each wears.
// A set must read as ONE house (its livery, src/kit.js LIVERY) and richer as it deepens.
import fs from 'node:fs';
import path from 'node:path';
import { load, put, backdrop, num, save, Img, C } from './_lib.mjs';
import { wrapOf, drawTails } from './scarves.mjs';

const BAND = (t) => (t < 6 ? 0 : t < 12 ? 1 : 2), BANDS = ['EARLY', 'MIDDLE', 'LATE'];
// the piece of a slot a set gives in a band: not a relic, the shallowest
export function ensemble(R, set, band) {
  const of = (table) => Object.entries(table).filter(([, p]) => p.set === set && !p.rare && BAND(p.tier ?? 0) === band).sort((a, b) => a[1].tier - b[1].tier)[0];
  const coat = of(R.gear.ALL_ARMOUR), scarf = of(R.gear.SCARVES), boots = of(R.gear.ALL_BOOTS);
  return { coat: coat && coat[0], scarf: scarf && scarf[0], boots: boots && boots[0] };
}
const POSES = [['idle', 'idle_0', 26, 0], ['run', 'run_3', 78, 0], ['fall', 'fall_1', 132, -6]];
// him in a whole outfit, feet at (x, y)
export function wear(img, R, E, pose, frame, x, y, flip = false, tick = 40) {
  drawTails(img, R, E.scarf || null, pose, x, y, flip, tick);
  put(img, R.frame(frame, { CL: E.coat ? R.coat.coatLookOf(E.coat) : null, BL: E.boots ? R.coat.bootLookOf(E.boots) : null, wrap: E.scarf ? wrapOf(R, E.scarf) : null, tick, flip }), x, y);
}
export async function sheets(out) {
  const R = await load(), sets = Object.keys(R.kit.SETS), CW = 168, CH = 96, FY = 84, lines = [];
  for (const kind of ['hall', 'library']) for (let k = 0; k < sets.length; k += 2) {
    const pair = sets.slice(k, k + 2), img = new Img(CW * 3, CH * pair.length * 1), row = backdrop(kind, CW * 3, CH, FY);
    pair.forEach((set, r) => {
      img.blit(row, 0, r * CH);
      for (let b = 0; b < 3; b++) {
        const E = ensemble(R, set, b), x0 = b * CW, y0 = r * CH + FY;
        for (const [pose, frame, dx, dy] of POSES) wear(img, R, E, pose, frame, x0 + dx, y0 + dy);
        num(img, k + r + 1, x0 + 2, r * CH + 2); num(img, b + 1, x0 + 12, r * CH + 2, C('#f7d564'));
        if (kind === 'hall') lines.push(`${String(k + r + 1).padStart(2)}.${b + 1} ${set.padEnd(9)} ${BANDS[b].padEnd(7)} coat ${String(E.coat).padEnd(10)} ${(E.coat ? R.gear.ALL_ARMOUR[E.coat].name : '-').padEnd(26)} scarf ${String(E.scarf).padEnd(10)} ${(E.scarf ? R.gear.SCARVES[E.scarf].name : '-').padEnd(26)} boots ${String(E.boots).padEnd(10)} ${E.boots ? R.gear.ALL_BOOTS[E.boots].name : '-'}`);
      }
    });
    save(img, out, `sets_${kind}_${k / 2}`);
  }
  // each set's three bands facing left, to see that the two facings agree
  { const img = new Img(CW * 3, CH * 2), row = backdrop('hall', CW * 3, CH, FY); for (let r = 0; r < 2; r++) img.blit(row, 0, r * CH);
    sets.slice(0, 6).forEach((set, n) => { const E = ensemble(R, set, 2), x0 = (n % 3) * CW, y0 = Math.floor(n / 3) * CH + FY; wear(img, R, E, 'idle', 'idle_0', x0 + 40, y0, false); wear(img, R, E, 'idle', 'idle_0', x0 + 110, y0, true); num(img, n + 1, x0 + 2, Math.floor(n / 3) * CH + 2); });
    save(img, out, 'sets_flip'); }
  fs.writeFileSync(path.join(out, 'sets_list.txt'), lines.join('\n') + '\n'); console.log(lines.join('\n'));
}
