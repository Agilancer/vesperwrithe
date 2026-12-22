// Combat telemetry: node tools/combat_telemetry.mjs [rooms, ; between] [ticks]   (serve first: python tools/serve.py 8410)
// Plays each room headless with a stand-in for the player (keeps his life topped up, walks at the nearest foe, swings,
// jumps now and then) and measures every foe in active combat (awake, on his screen, within 260 px of him):
//   idle   the share of its active ticks it stands still in a resting state or animation (idle, wait, hover, perch, rest)
//   stuck  ticks a walking ground foe makes under 1 px of way over the last 18 ticks
//   clump  ticks a ground foe stands within 16 px (and 20 px of height) of another ground foe
// A room may name foes to set in it beside him: room@kind,kind,... (they stand on his floor, 110-260 px off, both sides).
// Prints a line per room, a line per kind seen, and the totals. PORT=<n> for a server other than 8410.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const rooms = (process.argv[2] || 'woods_0;armoury_43;barbican_1;ossuary_3m').split(';'), TICKS = +(process.argv[3] || 900);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const all = { act: 0, idle: 0, stuck: 0, walkT: 0, clump: 0, ground: 0 }, perKind = {};
for (const spec of rooms) {
  const [room, extra] = spec.split('@');
  const page = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&room=${room}&abil=all`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => window.__game.stop());
  if (extra) await page.evaluate(async (ks) => {
    const { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need } = await import('/src/assets.js'), { KINDS } = await import('/src/foes.js'), { FAMILIES } = await import('/src/foes/index.js'), G = window.__game.G, p = G.player;
    window.__game.step(30);
    ks.forEach((k, i) => { const sd = i % 2 ? -1 : 1, x = Math.max(40, Math.min(G.rw - 40, p.x + sd * (110 + 40 * Math.floor(i / 2)))), y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y;
      const K = KINDS[k]; spawnAt(k, x, K && K.fly ? y - 60 : y, 2, { awake: true }); });
    for (const k of new Set(ks)) if (KINDS[k]) need((FAMILIES[KINDS[k].family] || {}).atlas || 'foe_' + KINDS[k].family);
    await new Promise((r) => setTimeout(r, 1500));
  }, extra.split(','));
  await page.evaluate(() => {
    const W = window.__game, G = W.G, REST = /^(idle|wait|hover|perch|rest|sit|sleep|stand|guard)$/;
    const T = (window.__tel = { act: 0, idle: 0, stuck: 0, walkT: 0, clump: 0, ground: 0, kinds: {} });
    W.tick = () => {
      W.step(1); const p = G.player; G.save.hp = G.save.hpMax; G.save.mp = G.save.mpMax;
      const live = G.enemies.filter((e) => !e.dead && !e.dying && !e.asleep && e.state !== 'death');
      for (const e of live) {
        const h = e.lh || (e.lh = []); h.push(e.x); if (h.length > 19) h.shift();
        const sx = e.x - G.cam.x, sy = e.y - G.cam.y; if (sx < -10 || sx > G.ww + 10 || sy < -20 || sy > G.wh + 60) continue;
        if (Math.abs(e.x - p.x) > 260 || Math.abs(e.y - p.y) > 140) continue;
        const k = (e.fam || 'dead') + ':' + (e.kind || e.type), K = T.kinds[k] || (T.kinds[k] = { act: 0, idle: 0, stuck: 0, walkT: 0, clump: 0, ground: 0 });
        const moved = Math.hypot(e.x - (e.px ?? e.x), e.y - (e.py ?? e.y)); e.px = e.x; e.py = e.y;
        const idle = (REST.test(e.state || '') || REST.test(e.anim || '')) && moved < 0.5;
        const walking = /walk|run|move|crawl|shamble|hop|stride|go|chase/.test(e.state || '') || /walk|run|move|crawl/.test(e.anim || '');
        const grounded = e.ground !== undefined ? e.ground : true;
        T.act++; K.act++; if (idle) { T.idle++; K.idle++; }
        if (walking && grounded && h.length >= 19) { T.walkT++; K.walkT++; if (Math.abs(h[h.length - 1] - h[0]) < 1) { T.stuck++; K.stuck++; } }
        if (grounded && !(e.fam && W.KINDS && W.KINDS[e.kind] && W.KINDS[e.kind].fly)) {
          T.ground++; K.ground++;
          if (live.some((o) => o !== e && (o.ground ?? true) && Math.abs(o.x - e.x) < 16 && Math.abs(o.y - e.y) < 20)) { T.clump++; K.clump++; }
        }
      }
    };
  });
  // the stand-in: toward the nearest foe, a swing when close, a jump now and then, a step back after a while
  for (let t = 0; t < TICKS; t += 10) {
    const [dir, near] = await page.evaluate(() => { const G = window.__game.G, p = G.player; let best = null, bd = 1e9; for (const e of G.enemies) { if (e.dead || e.dying || e.asleep) continue; const d = Math.abs(e.x - p.x) + Math.abs(e.y - p.y) * 2; if (d < bd) { bd = d; best = e; } } return best ? [Math.sign(best.x - p.x), Math.abs(best.x - p.x)] : [0, 999]; });
    const phase = Math.floor(t / 10) % 12, key = dir > 0 ? 'ArrowRight' : 'ArrowLeft';
    if (dir && near > 40 && phase < 9) await page.keyboard.down(key);
    if (near < 70 && phase % 2 === 0) await page.keyboard.down('KeyJ');
    if (phase === 5) await page.keyboard.down('Space');
    await page.evaluate(() => { for (let i = 0; i < 10; i++) window.__game.tick(); });
    for (const k of ['ArrowRight', 'ArrowLeft', 'KeyJ', 'Space']) await page.keyboard.up(k);
  }
  const T = await page.evaluate(() => window.__tel);
  const pc = (a, b) => (b ? ((100 * a) / b).toFixed(1) + '%' : '-');
  console.log(`${room}: active ${T.act}  idle ${pc(T.idle, T.act)}  stuck ${T.stuck}/${T.walkT} walk ticks (${pc(T.stuck, T.walkT)})  clump ${pc(T.clump, T.ground)}${errs.length ? '  ERRORS: ' + errs.join(' | ') : ''}`);
  for (const k in T) if (k !== 'kinds') all[k] += T[k];
  for (const [k, v] of Object.entries(T.kinds)) { const q = perKind[k] || (perKind[k] = { act: 0, idle: 0, stuck: 0, walkT: 0, clump: 0, ground: 0 }); for (const f in v) q[f] += v[f]; }
  await page.close();
}
const pc = (a, b) => (b ? ((100 * a) / b).toFixed(1) + '%' : '-');
for (const [k, v] of Object.entries(perKind).sort()) console.log(`  ${k.padEnd(26)} active ${String(v.act).padStart(5)}  idle ${pc(v.idle, v.act).padStart(6)}  stuck ${String(v.stuck).padStart(4)}  clump ${pc(v.clump, v.ground)}`);
console.log(`TOTAL: active ${all.act}  idle ${pc(all.idle, all.act)}  stuck ${all.stuck}/${all.walkT} (${pc(all.stuck, all.walkT)})  clump ${pc(all.clump, all.ground)}`);
await b.close();
