// Holds every room's foes to the laws of docs/GAMEPLAY_BIBLE.md: node tools/check_muster.mjs [area|room ...] [-q]
// The first view from every way in is quiet, nobody shoots at a doorway, no big room stands empty or with one, everyone has the ground his kind
// needs, no two rooms joined to each other are peopled alike. Must report 0 faults.
import { ROOMS, allRooms, areaOf, foesOf, built } from './_rooms.mjs';
import { BOSSES } from '../src/bosses/index.js';
import { T } from '../src/rooms.js';
import { faultsOf, shapeOf, restful, screensOf } from './_laws.mjs';
const args = process.argv.slice(2).filter((a) => a !== '-q'), quiet = process.argv.includes('-q'); let n = 0, rooms = 0, foes = 0, scr = 0; const by = {};
const KEEP = { woods_4: ['rootmaw'] };   // the one and only: a foe the owner loves, or who stands in one room of the whole game, is never written out of it
for (const r of allRooms()) {
  if (args.length && !args.includes(areaOf(r)) && !args.includes(r.id)) continue;
  const bad = faultsOf(r), F = foesOf(r); rooms++; foes += F.length; scr += restful(r) ? 0 : screensOf(r);
  if (F.length > 2) for (const l of r.links || []) { const q = ROOMS[l.to]; if (q && q.id > r.id && shapeOf(built(q)) === shapeOf(r)) bad.push(`peopled just as ${q.id} beside it`); }
  // a lord who waits on open ground (Caldris, the Procession's great ones, the road's, the hall's, the alpha) has it whole, and to himself while he lives: `after: '<his id>'`
  for (const B of Object.values(BOSSES)) if (B.field && B.field.room === r.id && B.think) { const q = B.field, holes = []; for (let x = q.x0; x < q.x1; x++) if (r.at(x, q.y) === T.AIR) holes.push(x); if (holes.length) bad.push(`the floor is open at ${holes} on the ground of ${B.name}`); for (const f of F) if (f.x >= q.x0 - 1 && f.x <= q.x1 + 1 && Math.abs(f.y - q.y) < 12 && !(f.s && f.s.after)) bad.push(`${f.kind} at ${f.x},${f.y} stands on the ground of ${B.name}: give it { after: '${B.area}' }`); }
  for (const k of KEEP[r.id] || []) if (!F.some((f) => f.kind === k)) bad.push(`${k} is gone: he belongs here and nowhere else`);
  n += bad.length; if (bad.length) by[areaOf(r)] = (by[areaOf(r)] || 0) + bad.length; if (!quiet) for (const b of bad) console.log(`${r.id.padEnd(16)} ${b}`);
}
if (quiet) console.log(Object.entries(by).map(([a, c]) => `${a} ${c}`).join('  '));
console.log(`${rooms} rooms, ${foes} foes (${(foes / Math.max(1, scr)).toFixed(2)} a screen where there is a fight); ${n} fault(s)`);
