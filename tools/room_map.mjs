// A room as letters, to lay foes and gins by: node tools/room_map.mjs <room id> ...   (node only, a second)
//   # stone   = a one-way ledge   / \ stairs   ~ water   % molten   | a barred way   . open air (every fifth column and row a dot, else blank)
//   D a doorway   H a hatch in the vault   U a trap in the floor   $ chest   V vessel   R relic   S font   W wayring   P person   b brazier   ! a lord   * candle
//   A B C ... foes (named under the map)   0-9 a gin: where it is, and + the reach of its way (its decks, its throw, its blow)
// Columns are numbered over the map, rows down its left. A foe's letter stands on the row over the floor he stands on (a flier's where he flies).
import { ROOMS, T, TILE, built, foesOf, waysOf, wayOf, runsOf } from './_rooms.mjs';
import { faultsOf, screensOf, restful } from './_laws.mjs';
import { ginsOf } from '../src/gindefs.js';
import { ABC, reachOf } from './_gins.mjs';
for (const id of process.argv.slice(2)) {
  const r = ROOMS[id]; if (!r) { console.log(`no room ${id}`); continue; } built(r); const W = r.w, H = r.h, m = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => { const t = r.at(x, y); return t === T.SOLID ? '#' : t === T.PLAT ? '=' : t === T.UP ? '/' : t === T.DOWN ? '\\' : x % 5 === 0 && y % 5 === 0 ? '.' : ' '; }));
  const put = (x, y, c) => { x = Math.floor(x); y = Math.floor(y); if (x >= 0 && x < W && y >= 0 && y < H) m[y][x] = c; };
  for (const l of r.liquids || []) for (let y = l.y0; y <= l.y1; y++) for (let x = l.x0; x <= l.x1; x++) if (r.at(x, y) === T.AIR) put(x, y, l.kind === 'lava' ? '%' : '~');
  for (const b of r.bars || []) for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) put(x, y, '|');
  const C = { chest: '$', vessel: 'V', relic: 'R', save: 'S', warp: 'W', npc: 'P', folk: 'P', brazier: 'b', boss: '!', candle: '*', sign: 's', seal: '|' }; for (const e of r.ents || []) if (C[e.type]) put(e.x / TILE, e.y / TILE - 1, C[e.type]);
  const G = ginsOf(r); G.forEach((g, i) => { for (const [x, y] of reachOf(g)) if (m[Math.floor(y)] && [' ', '.'].includes(m[Math.floor(y)][Math.floor(x)])) put(x, y, '+'); }); G.forEach((g, i) => { const [x, y] = ABC(g); put(x, y, String(i % 10)); });
  const F = foesOf(r), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'; F.forEach((f, i) => put(f.x, f.y - (wayOf(f.kind) === 'air' || wayOf(f.kind) === 'ceiling' ? 0 : 1), L[i % 52]));
  for (const a of waysOf(r)) put(a.k === 'door' ? (a.dir > 0 ? 0 : W - 1) : a.x, a.k === 'door' ? a.y - 1 : a.k === 'hatch' ? 0 : H - 1, a.k === 'door' ? 'D' : a.k === 'hatch' ? 'H' : 'U');
  console.log(`\n${id}  ${r.name || ''}  ${r.kind || ''}  ${W} x ${H} (${screensOf(r)} screens)  level ${r.lv ?? ''}${r.scen ? '  scenario ' + (r.scen.kind || JSON.stringify(r.scen)) : ''}${restful(r) ? '  a rest' : ''}\n  why: ${r.why || '-'}`);
  console.log('  ways: ' + waysOf(r).map((a) => `${a.k}${a.out ? " (out only)" : ""} ${a.x},${a.y} to ${a.to}`).join('; '));
  for (let x0 = 0; x0 < W; x0 += 160) { const x1 = Math.min(W, x0 + 160); let a = '', b = ''; for (let x = x0; x < x1; x++) { if (x % 10 === 0) { a += String(x).padEnd(10); } b += x % 10 === 5 ? '5' : x % 10 === 0 ? '0' : '-'; } console.log('     ' + a.slice(0, x1 - x0) + '\n     ' + b); for (let y = 0; y < H; y++) console.log(String(y).padStart(4) + ' ' + m[y].slice(x0, x1).join('')); }
  F.forEach((f, i) => { if (i % 6 === 0) process.stdout.write('  '); process.stdout.write(`${L[i % 52]} ${f.kind} ${f.x},${f.y}   ${i % 6 === 5 || i === F.length - 1 ? '\n' : ''}`); });
  G.forEach((g, i) => { const { decks, st, t, s, dip, dv, i: _i, ph, vault, T: P, fly, run, ...d } = g; console.log(`  ${i} ${JSON.stringify(d)}${P ? '  round ' + P : ''}`); });
  const bad = faultsOf(r); if (bad.length) console.log('  FAULTS: ' + bad.join('; '));
}
