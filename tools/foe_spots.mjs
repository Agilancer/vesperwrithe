// Every foe a room stands (the design's, the garrison's fill, sentries, its portent), in tiles, with the way in nearest each:
//   node tools/foe_spots.mjs <room id> ...
const R = '../';
const { ROOMS } = await import(R + 'src/rooms.js'); await import(R + 'src/castle.js');
const { sites } = await import(R + 'src/portent_sites.js');
for (const id of process.argv.slice(2)) { const r = ROOMS[id]; r.at(0, 0);
  const ways = (r.doors || []).map((d) => ['door>' + d.to.split('_')[1], d.x / 16, (d.y + d.h) / 16]).concat((r.links || []).filter((l) => l.dir === 'N' || l.dir === 'S').map((l) => [l.dir + '>' + l.to.split('_')[1], l.i * 40 + l.hx + 2.5, l.dir === 'N' ? 2 : r.h - 2]));
  const all = [...(r.spawns || []).map((s) => [s.kind, s.x, s.y, 'foe']), ...(r.sentries || []).map((s) => [s.kind, s.x, s.y, 'sentry'])];
  if (sites[id]) all.push([sites[id][0], sites[id][1], sites[id][2], 'portent']);
  console.log(id, 'ways:', ways.map((w) => `${w[0]}@${w[1]},${w[2]}`).join(' '));
  for (const [k, x, y, t] of all) { const tx = x / 16, ty = y / 16, near = ways.map((w) => [w[0], Math.abs(w[1] - tx), Math.abs(w[2] - ty)]).sort((a, b) => a[1] - b[1])[0];
    console.log(`  ${t.padEnd(7)} ${k.padEnd(14)} ${tx.toFixed(1).padStart(6)},${ty.toFixed(0).padStart(3)}   nearest ${near[0]} dx ${near[1].toFixed(1)} dy ${near[2].toFixed(0)}`); }
}
