// Every door of the game against the room it hangs in:  node tools/check_doors.mjs [-v] [<fault> ...]
// A leaf is hinged on the room-side face of its post and opens INTO the room, coming to rest flat on the back wall
// from its hinge to hinge + dir * D (src/doorkinds.js). So, for every doorway that holds one:
//   size      a door stands a head over a 64 px man: at least 72 high, and 28 to 40 wide
//   solid     nothing built (wall, ledge, stair) stands in the box the leaf sweeps
//   floor     there is floor under the whole of the open leaf: no door hangs out over a drop
//   thing     nothing set down (a candle, a chest, a stone, a shrine...) stands where the leaf comes to rest
//   prop      no piece of a designed room's furniture (its scenery and extras) stands on the floor there either
//   pair      one door is one thing: the same kind seen from both of its rooms, a leaf on both sides or on neither
// It must report 0 faults. -v lists every fault; naming faults lists only those. See them with tools/door_sheets.mjs.
import fs from 'node:fs';
const R = new URL('../', import.meta.url).pathname;
await import(R + 'src/castle.js'); await import(R + 'src/woods.js'); await import(R + 'src/phobos.js'); await import(R + 'src/town.js');
const { ROOMS, TILE, T } = await import(R + 'src/rooms.js'), { leafOf, GEN } = await import(R + 'src/doorkinds.js');
const args = process.argv.slice(2), verbose = args.includes('-v'), only = args.filter((a) => a !== '-v');
const faults = {}, add = (k, s) => { (faults[k] = faults[k] || []).push(s); };
const mans = {}, man = (a) => { if (!(a in mans)) { try { mans[a] = JSON.parse(fs.readFileSync(`${R}assets/${a}/manifest.json`)).groups; } catch { mans[a] = null; } } return mans[a]; };
const metaOf = (ref, area) => { const i = ref.indexOf(':'), a = i < 0 ? area : ref.slice(0, i), [g, k] = (i < 0 ? ref : ref.slice(i + 1)).split('/'), m = man(a); return m && m[g] ? m[g][k] : null; };
const STANDS = new Set(['candle', 'chest', 'relic', 'save', 'warp', 'shrine', 'npc', 'sign', 'font', 'stone', 'vessel', 'lever', 'winch', 'hearth']);
let leaves = 0, doors = 0;
for (const r of Object.values(ROOMS)) { if (r.gen && r.at) r.at(0, 0); }
for (const r of Object.values(ROOMS)) for (const d of r.doors) {
  doors++; const l = leafOf(r, d), tag = `${r.id} -> ${d.to}`, to = ROOMS[d.to];
  if (to) { const back = to.doors.filter((b) => b.to === r.id), lb = back.map((b) => leafOf(to, b)).filter(Boolean);
    if (back.length && !!l !== !!lb.length && !(back.length > 1)) add('pair', `${tag}: a leaf on one side only`);
    else if (l && lb.length && !lb.some((k) => k.kind === l.kind)) add('pair', `${tag}: ${l.kind} here, ${lb[0].kind} there`); }
  if (!l) continue; leaves++;
  const bot = l.top + l.H, x0 = Math.min(l.hinge, l.hinge + l.dir * l.D), x1 = Math.max(l.hinge, l.hinge + l.dir * l.D), c0 = Math.floor(x0 / TILE), c1 = Math.floor((x1 - 1) / TILE);
  if (l.H < 72 || l.D < 28 || l.D > 40) add('size', `${tag}: ${l.D} x ${l.H}`);
  if (bot !== d.y + d.h) add('size', `${tag}: the leaf's foot (${bot}) is not on the doorway's floor (${d.y + d.h})`);
  const fy = Math.floor(bot / TILE), hit = [], gap = [];
  for (let tx = c0; tx <= c1; tx++) { if (r.at(tx, fy) === T.AIR) gap.push(tx);
    for (let ty = Math.floor(l.top / TILE); ty < fy; ty++) if (r.at(tx, ty) !== T.AIR) hit.push(`${tx},${ty}`); }
  if (hit.length) add('solid', `${tag}: tiles ${hit.join(' ')}`);
  if (gap.length) add('floor', `${tag}: no floor under columns ${gap.join(' ')}`);
  for (const e of r.ents) if (STANDS.has(e.type) && e.x > x0 - 8 && e.x < x1 + 8 && e.y > l.top && e.y <= bot + 4) add('thing', `${tag}: ${e.type}${e.kind ? ' ' + e.kind : ''} at ${e.x},${e.y} (the leaf rests on ${x0}..${x1})`);
  for (const p of r.props || []) { if (p.at === 'top' || p.layer === 'front' || !/(^|:)(scenery|extras)\//.test(p.ref)) continue; const m = metaOf(p.ref, r.theme); if (!m) continue;
    const a = m.anchor || [m.w >> 1, m.h], px0 = Math.round(p.x - (p.flip ? m.w - a[0] : a[0])), py0 = Math.round(p.y - a[1]);
    if (Math.abs(py0 + m.h - bot) > 3 || py0 + m.h - 12 < l.top) continue;                 // only what stands on the door's own floor
    const lap = Math.min(px0 + m.w, x1) - Math.max(px0, x0); if (lap > 6) add('prop', `${tag}: ${p.ref} at ${p.x},${p.y} (${px0}..${px0 + m.w}) laps the leaf's rest ${x0}..${x1} by ${lap}`); }
}
const n = Object.values(faults).reduce((s, v) => s + v.length, 0);
console.log(`${doors} doorways, ${leaves} leaves (a generated one is ${GEN.D} x ${GEN.H}); ${n} faults` + (n ? ': ' + Object.entries(faults).map(([k, v]) => `${k} ${v.length}`).join(', ') : ''));
for (const [k, v] of Object.entries(faults)) if (verbose || only.includes(k)) console.log(`\n== ${k}\n` + v.join('\n'));
process.exit(n ? 1 : 0);
