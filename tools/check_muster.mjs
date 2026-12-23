// Holds every room's foes to the laws of docs/GAMEPLAY_BIBLE.md: node tools/check_muster.mjs [area|room ...] [-q]
// The first view from every way in is quiet, nobody shoots at a doorway, no big room stands empty or with one, everyone has the ground his kind
// needs, no two rooms joined to each other are peopled alike. Must report 0 faults.
import { ROOMS, allRooms, areaOf, foesOf, built } from './_rooms.mjs';
import { faultsOf, shapeOf, restful, screensOf } from './_laws.mjs';
const args = process.argv.slice(2).filter((a) => a !== '-q'), quiet = process.argv.includes('-q'); let n = 0, rooms = 0, foes = 0, scr = 0; const by = {};
for (const r of allRooms()) {
  if (args.length && !args.includes(areaOf(r)) && !args.includes(r.id)) continue;
  const bad = faultsOf(r), F = foesOf(r); rooms++; foes += F.length; scr += restful(r) ? 0 : screensOf(r);
  if (F.length > 2) for (const l of r.links || []) { const q = ROOMS[l.to]; if (q && q.id > r.id && shapeOf(built(q)) === shapeOf(r)) bad.push(`peopled just as ${q.id} beside it`); }
  n += bad.length; if (bad.length) by[areaOf(r)] = (by[areaOf(r)] || 0) + bad.length; if (!quiet) for (const b of bad) console.log(`${r.id.padEnd(16)} ${b}`);
}
if (quiet) console.log(Object.entries(by).map(([a, c]) => `${a} ${c}`).join('  '));
console.log(`${rooms} rooms, ${foes} foes (${(foes / Math.max(1, scr)).toFixed(2)} a screen where there is a fight); ${n} fault(s)`);
