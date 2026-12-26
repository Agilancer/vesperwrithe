// each kind played to its death in a room where it stands, by real blows, at a size: node shots/playdeath.mjs <w> <h> <touch 0|1> <out prefix>
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [w, h, touch, out] = process.argv.slice(2), b = await chromium.launch(), ROOMS = process.env.ROOMS ? JSON.parse(process.env.ROOMS) : { knitbones: 'ossuary_bn', bonearcher: 'cloister_0', bonespear: 'armoury_41' };
for (const [kind, room] of Object.entries(ROOMS)) {
  const cx = await b.newContext({ viewport: { width: +w, height: +h }, hasTouch: touch === '1', deviceScaleFactor: 1 }), pg = await cx.newPage(), errs = [];
  pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto(`http://127.0.0.1:8475/index.html?play=new&room=${room}${touch === '1' ? '&touch=1' : ''}`); await pg.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 30000 }); { const at = await pg.evaluate(() => (window.__game.G.room || {}).id); if (at !== room) { console.log(`WRONG ROOM for ${kind}: asked ${room}, stands in ${at}`); process.exitCode = 1; } }
  const run = (phase) => pg.evaluate(async ([kind, phase, side]) => { const { G, step, stop } = window.__game; stop(); const { spawnAt } = await import('/src/enemies.js'), { need } = await import('/src/assets.js'), IN = await import('/src/input.js'), p = G.player, s = G.save;
    if (phase === 0) { window.__side = side; need('foe_rd_' + kind); await new Promise((r) => setTimeout(r, 1500)); step(80); G.enemies.length = 0; spawnAt(kind, p.x + 60 * (window.__side || 1), p.y, 2, { awake: true }); window.__e = G.enemies.at(-1); window.__t = 0; window.__seen = new Set(); }
    const e = window.__e, lim = phase === 0 ? 70 : 2600; let n = 0; for (; n < lim; n++) { s.hp = s.hpMax; const gone = e.dead || e.dying || e.state === 'death'; if (phase === 1 && gone) break; const d = e.x - p.x; p.face = Math.sign(d) || 1; IN.force(gone || phase === 0 ? null : Math.abs(d) > 40 ? { [d > 0 ? 'right' : 'left']: true } : (n % 26 < 3 ? { attack: true } : {})); step(1); window.__seen.add(e.anim); }
    IN.force(null); if (phase === 1) step(34); window.__t += n; return { ticks: window.__t, state: e.state, anim: e.anim, dead: !!(e.dead || e.dying || e.state === 'death'), seen: [...window.__seen].join(' ') }; }, [kind, phase, +(process.env.SIDE || 1)]);
  await run(0); await pg.screenshot({ path: `${out}_${kind}_0.png` }); const r = await run(1); await pg.screenshot({ path: `${out}_${kind}_1.png` });
  console.log(`${w}x${h} ${kind} in ${room}: ${JSON.stringify(r)} ${errs.length ? errs.slice(0, 3) : 'no console errors'}`); await cx.close();
} await b.close();
