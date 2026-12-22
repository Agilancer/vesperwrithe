// PORT=8447 node shots/_lorddeath.mjs area,area [w h touch] : kills the lord in the practice fight, watches the picture every tick of his death and after
// (how dark, is the wide view on), then walks out of the room; stills of the death go to shots/r2/ld_<port>_<area>_*.png
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [areas = 'barbican', w = '960', h = '540', touch] = process.argv.slice(2), PORT = process.env.PORT || 8447, OUT = process.env.OUT || '.';
const b = await chromium.launch({ args: ['--no-sandbox'] });
for (const area of areas.split(',')) {
  const page = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: !!touch }), errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load/.test(m.text())) errs.push(m.text()); });
  try {
    await page.goto(`http://127.0.0.1:${PORT}/index.html?${area === 'barbican' ? 'play=new&room=barbican_c' : 'practice=' + area}${touch ? '&touch=1' : ''}`); await page.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 25000 }); await page.evaluate(() => window.__game.stop());
    const r = await page.evaluate(async () => {
      const IN = await import('/src/input.js'), EN = await import('/src/enemies.js'), { G, step } = window.__game; let want = {}; const lord = () => G.boss || G.enemies.find((e) => e.boss);
      const go = (n) => { for (let i = 0; i < n; i++) { const p = G.player, e = lord(); if (e && !p.dead) { G.save.hp = G.save.hpMax || 999; p.inv = 5; for (const k of ['left', 'right', 'attack', 'jump']) IN.held[k] = false; } step(1); } };
      let t = 0; const st = () => { const e = lord(); return e && (e.dead || e.dying || e.state === 'death'); };
      let on = 0; for (; t < 2200 && !st(); t++) { const p = G.player, e = lord(); if (!e || G.cut) { step(1); continue; } const fl = G.room.boss && G.room.boss.y || null;
        if (G.wide) on++; if (t > 60 && t % 70 === 0) { const s = e.x > G.rw / 2 ? -1 : 1; p.x = e.x + s * 34; p.vx = 0; if (p.onGround === false || Math.abs(p.y - e.y) > 40) { p.y = Math.min(G.rh - 40, e.y); p.vy = 0; } }
        const dx = e.x - p.x; G.save.hp = 9999; p.inv = 9; const a = t % 12 === 0; IN.force(dx > 30 ? { right: true, attack: a } : dx < -30 ? { left: true, attack: a } : Math.sign(dx) !== p.face && t % 12 === 6 ? { [dx > 0 ? 'right' : 'left']: true } : { attack: a }); if (on > 90 && t % 2 === 0) { e.hp = 1; EN.smite(e, 99999, p.x, e.y - 30, { heavy: true, cls: 'heavy' }); } step(1); }
      if (!st()) return { fail: 'he never died', t, hp: lord() && lord().hp, state: lord() && lord().state, force: typeof IN.force };
      window.__room = G.roomId; IN.force({}); return { t, wide: !!G.wide, vw: G.vw };
    });
    if (r.fail) { console.log(PORT, area, JSON.stringify(r)); await page.close(); continue; }
    const log = []; let n = 0; for (; n < 230; n++) { const q = await page.evaluate(() => { const { G, step } = window.__game; step(1); const e = G.boss; if (G.roomId !== window.__room) return [0, !!G.wide, 'LEFT THE ROOM', G.vw]; return [+(G.fade || 0).toFixed(2), !!G.wide, e ? (e.dead ? 'gone' : e.state) : 'none', G.vw]; }); log.push(q); if (process.env.STILLS && n % 40 === 6 && n < 200) await page.screenshot({ path: `${OUT}/ld_${PORT}_${area}_${String(n).padStart(3, '0')}.png` }); }
    const dark = log.map((q, i) => [q[0], i]).filter((q) => q[0] >= 0.5), steps = log.map((q, i) => (i && log[i - 1][1] !== q[1] ? i : 0)).filter(Boolean);
    const out = await page.evaluate(async () => { const IN = await import('/src/input.js'), { G, step } = window.__game, from = G.roomId; let t = 0, seen = null; for (const way of ['left', 'right']) for (let i = 0; i < 900 && G.roomId === from; i++, t++) { G.save.hp = 9999; G.player.inv = 9; IN.force && IN.force(G.got || G.menu ? { attack: i % 20 < 4, jump: i % 20 > 9 && i % 20 < 14 } : { [way]: true, jump: i % 90 < 12 }); const w0 = !!G.wide; step(1); if (G.roomId !== from) seen = { to: G.roomId, wideBefore: w0, wideAfter: !!G.wide, fade: +G.fade.toFixed(2) }; } return seen || { stuck: t, got: !!G.got, cut: !!G.cut, lock: !!G.lock, ending: !!G.ending, menu: !!G.menu, x: Math.round(G.player.x), rw: G.rw, y: Math.round(G.player.y), rh: G.rh }; });
    console.log(PORT, area.padEnd(12), 'dark ticks in the death:', dark.length, dark.length ? `(from ${dark[0][1]})` : '', '| view stepped at:', steps.join(',') || 'never', '| end', JSON.stringify(log[log.length - 1]), '| leaving:', JSON.stringify(out), '|', errs.length ? 'ERRORS ' + errs.slice(0, 2).join(' / ') : 'no console errors');
  } catch (e) { console.log(PORT, area, 'FAILED', String(e).slice(0, 200)); }
  await page.close();
}
await b.close();
