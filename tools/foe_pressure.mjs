// Does a foe come at him? Serve the game first, then:
//   PORT=8410 node tools/foe_pressure.mjs <kind,kind,...> [range px, default 80,140,240] [room, default a lord's arena]
// Each kind is set alone on his floor at each range from him, awake, and given ten seconds against a man who stands
// still and cannot die (his life is kept full; what he loses is counted). Prints per kind and range: the share of
// ticks it stood still (moved under 0.3 px and not in a move of its own), how far it went, the blows and shots it began
// (state changes into anything but its walk, idle, hurt), and the damage it did him (`dmg`, and the share of his life).
// A water kind is set in the nearest water when the room has any (`room` names one: a wharf or an aqueduct room).
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW);
const PORT = process.env.PORT || 8410, [kindsArg = '', rangeArg = '80,140,240', room = ''] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--no-sandbox'] });
const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = [];
pg.on('pageerror', (e) => errs.push(e.message));
await pg.goto(`http://127.0.0.1:${PORT}/index.html?${room ? 'play=new&abil=all&room=' + room : 'practice=keep'}`);
await pg.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 20000 });
await pg.evaluate(() => window.__game.stop());
const rows = await pg.evaluate(async ({ kinds, ranges }) => {
  const { spawnAt } = await import('/src/enemies.js'), { KINDS } = await import('/src/foes.js'), { FAMILIES } = await import('/src/foes/index.js'), { need } = await import('/src/assets.js'), { floorAt } = await import('/src/world.js'), { G, step } = window.__game;
  for (const k of kinds) if (KINDS[k]) { need((FAMILIES[KINDS[k].family] || {}).atlas || 'foe_' + KINDS[k].family); if (KINDS[k].was) need('foe_' + KINDS[k].was); }   // (a remade kind has a pack of its own, and may call up its old family)
  await new Promise((r) => setTimeout(r, 1500));
  const p = G.player, s = G.save, out = [], hx = Math.round(G.rw * 0.3);
  const REST = /^(idle|walk|run|move|chase|stalk|crawl|stride|go|pace|hurt|wait|hover|rest|guard|stand|turn|death|swim|drift)$/;
  for (const k of kinds) for (const d of ranges) {
    G.enemies.length = 0; G.boss = null; G.foeShots = []; p.x = hx; p.vx = 0; p.face = 1; step(10);
    const y = floorAt(hx + d, p.y - 60, p.y + 60, false) ?? p.y;
    try { spawnAt(k, hx + d, KINDS[k] && KINDS[k].fly ? y - 60 : y, 2, { awake: true }); } catch (e) { out.push({ k, d, err: String(e) }); continue; }
    const e = G.enemies[G.enemies.length - 1]; if (!e) { out.push({ k, d, err: 'not set' }); continue; }
    let still = 0, way = 0, moves = 0, dmg = 0, lx = e.x, ly = e.y, ls = e.state;
    for (let t = 0; t < 600; t++) {
      s.hp = s.hpMax; p.x = hx; p.vx = 0; p.inv = 0; const h0 = s.hp; step(1); dmg += Math.max(0, h0 - s.hp); s.hp = s.hpMax; if (p.dead) p.dead = 0;
      if (e.dead) break;
      const mv = Math.hypot(e.x - lx, e.y - ly); way += mv; lx = e.x; ly = e.y;
      if (mv < 0.3 && REST.test(e.state || '')) still++;
      if (e.state !== ls && !REST.test(e.state || '')) moves++; ls = e.state;
    }
    out.push({ k, d, still: still / 600, way: Math.round(way), moves, dmg, share: dmg / s.hpMax, hp: s.hpMax });
  }
  return out;
}, { kinds: kindsArg.split(','), ranges: rangeArg.split(',').map(Number) });
for (const r of rows) console.log(r.err ? `${r.k} @${r.d}: ${r.err}` : `${r.k.padEnd(14)} @${String(r.d).padStart(3)}  still ${(r.still * 100).toFixed(0).padStart(3)}%  way ${String(r.way).padStart(5)} px  moves ${String(r.moves).padStart(3)}  dmg ${String(r.dmg).padStart(4)} (${(r.share * 100).toFixed(0)}% of ${r.hp})`);
console.log(errs.length ? 'errors: ' + errs.slice(0, 3).join(' | ') : 'no console errors');
await b.close();
