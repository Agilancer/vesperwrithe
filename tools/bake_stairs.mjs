// The stairs' plans, baked: node tools/bake_stairs.mjs [--write]
// The stair planner (src/stairs.js stairKit().plan) is seeded and fixed, so a room asks it the same questions and gets
// the same stairs every time it is built; the search is slow (tens of ms a room, hundreds on a slow phone), so the
// answers are kept in src/stairplans.js and read when the room is built. This builds every room with the search run
// live and writes each answer down, then builds every room again from the table:
//   without --write it fails (exit 1) when the table is not what the live search gives now (a room or the planner
//   changed: run it with --write and commit src/stairplans.js), or when a room built from the table differs from the
//   same room built live (its grid, landings, piers, posts, things, doors, fallbacks);
//   with --write it writes the table from the live search, then checks the rooms built from it.
import { execFileSync } from 'node:child_process';
import { writeFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const me = fileURLToPath(import.meta.url), out = new URL('../src/stairplans.js', import.meta.url);
const child = process.argv.find((a) => a.startsWith('--child='));
if (child) {
  // one pass over every room, in a process of its own: 'live' searches and writes the answers down, 'table' reads them
  if (child === '--child=live') globalThis.__stairRec = {};
  globalThis.__stairThrough = process.env.STAIR_THROUGH ? JSON.parse(process.env.STAIR_THROUGH) : undefined;
  const { ROOMS } = await import('../src/rooms.js');
  await import('../src/castle.js'); await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
  const { stairMisses } = await import('../src/stairs.js');
  if (child === '--child=through') { process.stdout.write(JSON.stringify(throughs(ROOMS, (await import('../src/rooms.js')).T))); process.exit(0); }
  const fnv = (h, a) => { for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return h; };
  const str = (h, s) => { for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h; };
  const digest = {};
  for (const id of Object.keys(ROOMS).sort()) {
    const r = ROOMS[id]; r.at(0, 0);
    const some = { lands: r.stairLands, piers: r.stairPiers, feats: r.feats, poles: r.poles, unlog: r.unlog, ents: r.ents, props: r.props, bars: r.bars, doors: (r.doors || []).map((d) => [d.x, d.y, d.w, d.h, d.to]), deco: r.deco, pl: r.pl };
    digest[id] = (str(fnv(fnv(2166136261, r.g || []), r.bm || []), JSON.stringify(some)) >>> 0).toString(36);
  }
  process.stdout.write(JSON.stringify({ plans: globalThis.__stairRec || null, digest, misses: stairMisses() }));
  process.exit(0);
}

// Which hatches a stair runs right through (src/stairs.js throughHatches): every one a flight comes up to, where the vault
// can be opened over it and the floor of the room over it takes its head: whole beside it, nothing standing on it.
// { table: { 'room:cell': [column, direction, steps] }, not: [[room, over it, why]] }
function throughs(ROOMS, T) {
  const table = {}, not = [];
  for (const id of Object.keys(ROOMS).sort()) { const r = ROOMS[id]; r.at(0, 0);
    for (const l of r.links || []) { if (l.dir !== 'N' || l.drop) continue; const u = ROOMS[l.to], x0 = l.i * 40 + l.hx, no = (why) => not.push([id, l.to, why]); if (!u) continue; u.at(0, 0);
      if (!r.gen || r.area === undefined || !u.gen) { no('not a room of the castle or the city'); continue; }
      if (r.at(x0, 0) !== T.AIR || r.at(x0 + 5, 1) !== T.AIR) { no('no hatch cut'); continue; }
      const dx = (r.mapX - u.mapX) * 40, H = u.h; let got = null, why = 'no flight comes up to it';
      for (const d of [1, -1]) for (let q = 0; q < 8 && !got; q++) { const c = d > 0 ? x0 + 6 - q : x0 - 1 + q, k = d > 0 ? T.UP : T.DOWN;
        if (r.at(c - d, 2) !== k || r.at(c, 2) !== T.PLAT) continue;
        let n = 0; while (r.at(c - d * (n + 1), 2 + n) === k) n++;
        const lo = Math.min(c - 4 * d, c + 3 * d), hi = Math.max(c - 4 * d, c + 3 * d); if (lo < 1 || hi > r.w - 2) { why = 'a wall in its way'; continue; }
        let bad = ''; for (let x = lo; x <= hi && !bad; x++) for (let y = 0; y < 2; y++) if (r.bm && r.bm[y * r.w + x]) bad = 'a barrier in the vault';
        if ([c - 5 * d, c + 4 * d].some((x) => (x < x0 || x > x0 + 5) && r.at(x, 1) !== T.SOLID)) bad = bad || 'the vault is open beside it';
        for (let i = -5; i <= 6 && !bad; i++) { const x = c + dx + i * d, open = i >= -2 && i <= 3; if (x < 1 || x > u.w - 2) { if (open || i === 4) bad = 'no room over it'; continue; }
          const t = u.at(x, H - 2), was = x >= x0 + dx && x <= x0 + dx + 5; if (!was && i >= -3 && i <= 4 && (t !== T.SOLID || u.at(x, H - 1) !== T.SOLID)) bad = 'the floor over it is not whole at ' + x;
          if (i >= -2 && i <= 4) for (let y = H - 3; y > H - 7; y--) if (u.at(x, y) !== T.AIR && !(u.at(x, y) === T.PLAT && y < H - 5)) bad = bad || 'something built over it at ' + x + ',' + y; }
        if (!bad) for (const e of u.ents || []) { const x = Math.floor(e.x / 16), y = Math.round(e.y / 16), i = (x - c - dx) * d; if (y === H - 2 && i >= -2 && i <= 3 && !['foe', 'candle', 'sign', 'chest'].includes(e.type)) bad = 'a ' + e.type + ' stands on it'; }
        if (bad) { why = bad; continue; } got = [c, d, n]; }
      if (got) table[id + ':' + l.i] = got; else no(why); } }
  return { table, not };
}
const run = (mode, env = {}) => JSON.parse(execFileSync(process.execPath, [me, '--child=' + mode], { maxBuffer: 1 << 28, encoding: 'utf8', env: { ...process.env, ...env } }));
const thr = run('through', { STAIR_THROUGH: '{}' }), over = { STAIR_THROUGH: JSON.stringify(thr.table) };
const live = run('live', over), plans = {};
for (const id of Object.keys(live.plans).sort()) plans[id] = live.plans[id];
const calls = Object.values(plans).reduce((n, a) => n + a.length, 0);
let bad = 0;
if (process.argv.includes('--write')) {
  const lines = Object.entries(plans).map(([id, a]) => `  ${JSON.stringify(id)}: [\n${a.map((e) => '    ' + JSON.stringify(e)).join(',\n')}],`);
  const TH = Object.keys(thr.table).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(thr.table[k])},`);
  writeFileSync(out, `// Generated by tools/bake_stairs.mjs --write from the stair planner's live search (src/stairs.js): never edit by hand.\n// [print of the question, dice drawn, plan, lists its trials made, fallback logged] for each plan() call of each room, in the order it asks.\nexport const STAIR_PLANS = {\n${lines.join('\n')}\n};\n// 'the room under:the cell of its hatch' -> [column, direction, steps]: the flights that run on through the vault into the room over it (src/stairs.js throughHatches)\nexport const THROUGH = {\n${TH.join('\n')}\n};\n`);
} else {
  const { STAIR_PLANS, THROUGH } = await import('../src/stairplans.js'), ids = new Set([...Object.keys(STAIR_PLANS), ...Object.keys(plans)]);
  const drift = [...ids].filter((id) => JSON.stringify(STAIR_PLANS[id] || []) !== JSON.stringify(plans[id] || [])).sort();
  const tb = [...new Set([...Object.keys(THROUGH), ...Object.keys(thr.table)])].filter((k) => JSON.stringify(THROUGH[k]) !== JSON.stringify(thr.table[k])).sort(); if (tb.length) { bad += tb.length; console.log(`${tb.length} hatch(es) whose stair the table runs through otherwise than now (--write): ${tb.slice(0, 40).join(' ')}`); }
  if (drift.length) { bad += drift.length; console.log(`${drift.length} room(s) whose stairs the table does not hold as the search gives them now (node tools/bake_stairs.mjs --write): ${drift.slice(0, 40).join(' ')}`); }
}
// the rooms built from the table against the rooms built live
const baked = run('table'), differ = Object.keys(live.digest).filter((id) => live.digest[id] !== baked.digest[id]);
if (differ.length) { bad += differ.length; console.log(`${differ.length} room(s) built from the table unlike the live build: ${differ.slice(0, 40).join(' ')}`); }
if (baked.misses.length) { bad += baked.misses.length; console.log(`${baked.misses.length} room(s) asked a question the table does not hold: ${baked.misses.slice(0, 40).join(' ')}`); }
if (process.argv.includes('--hatches')) for (const n of thr.not) console.log('  not through: ' + n.join(' | '));
console.log(`${Object.keys(thr.table).length} hatches with a stair right through them, ${thr.not.length} without`);
console.log(`${Object.keys(live.digest).length} rooms, ${Object.keys(plans).length} with stairs planned, ${calls} plans; src/stairplans.js ${(statSync(out).size / 1024).toFixed(0)} KB; ${bad} fault(s)`);
process.exit(bad ? 1 : 0);
