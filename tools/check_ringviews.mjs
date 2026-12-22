// Every room with a Wayring in it has its picture for the map of the rings (assets/ringviews.png, src/ringviews.js), no picture
// is of a room without one, none is all but black, and no two are the same picture.
//   node tools/check_ringviews.mjs        must report 0 faults; a fault is mended by node tools/bake_ringviews.mjs
import fs from 'node:fs'; import { readPng } from './art/arealib/png.mjs'; import { loadWorld } from './lore_spots.mjs';
const { ROOMS } = await loadWorld(), ids = Object.values(ROOMS).filter((r) => { if (r.gen && r.at) r.at(0, 0); return r.kind === 'warp' || (r.ents || []).some((e) => e.type === 'warp'); }).map((r) => r.id);
const { ringIn } = await import('../src/charts.js');
const V = JSON.parse(fs.readFileSync('assets/ringviews.json', 'utf8')), I = readPng('assets/ringviews.png'), faults = [], seen = new Map();
for (const id of ids) { if (!V.at[id]) faults.push(id + ': no picture'); if (!ringIn(ROOMS[id])) faults.push(id + ': a ring the map does not know (ALSO in src/charts.js)'); }
for (const id in V.at) { if (!ids.includes(id)) { faults.push(id + ': a picture, but no ring'); continue; } const [x, y] = V.at[id]; let sum = 0, h = 0;
  for (let b = 0; b < V.h; b++) for (let a = 0; a < V.w; a++) { const c = I.get(x + a, y + b); sum += (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255); h = (Math.imul(h, 31) + c) | 0; }
  const m = sum / 3 / V.w / V.h; if (m < 24) faults.push(id + ': too dark to know (' + m.toFixed(1) + ')'); if (seen.has(h)) faults.push(id + ': the same picture as ' + seen.get(h)); seen.set(h, id); }
for (const f of faults) console.log(f); console.log(ids.length + ' rings, ' + faults.length + ' faults'); process.exit(faults.length ? 1 : 0);
