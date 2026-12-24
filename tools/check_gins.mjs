// Holds every gin (src/gins.js) to the rules of docs/GAMEPLAY_BIBLE.md, section 5: node tools/check_gins.mjs [area|room ...]
// It hangs from something, goes through no stone, leaves him head room, meets a floor, keeps off doorways, fonts and foes. Must report 0 faults.
import { allRooms, areaOf } from './_rooms.mjs';
import { ginFaults } from './_gins.mjs';
const args = process.argv.slice(2), by = {}; let n = 0, k = 0, rooms = 0;
for (const r of allRooms()) { if (args.length && !args.includes(areaOf(r)) && !args.includes(r.id)) continue; if (r.gins && r.gins.length) { rooms++; k += r.gins.length; const o = (by[areaOf(r)] ||= {}); for (const g of r.gins) o[g.k] = (o[g.k] || 0) + 1; } for (const f of ginFaults(r)) { n++; console.log(`${r.id.padEnd(16)} ${f}`); } }
for (const a in by) console.log(`  ${a.padEnd(14)} ${Object.entries(by[a]).map(([q, c]) => `${q} ${c}`).join('  ')}`);
console.log(`${k} gins in ${rooms} rooms; ${n} fault(s)`);
