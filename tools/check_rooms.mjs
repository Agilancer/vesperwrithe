// Every room, opened for real: node tools/check_rooms.mjs [game|editor|all|<area>]   (serve first: python tools/serve.py 8410; PORT=<n>)
// <area>: the game's sweep of that area's rooms alone (wharf, cloister ...), or of the one room of that id (road, hall)
// game:   enters each room of ROOMS in one page as the game does when he walks in (enterRoom, its foes, doors and magic),
//         runs a few frames, and reports any error, any file the room asked for that is not there, and any foe a designed
//         room's own layout stands in a doorway's safe pocket (150 px along the floor from a door in an end wall).
// editor: opens each room the room editor offers (edit/, docs/ROOM_EDITOR.md) in its three ways of working, checks that
//         every thing in it has a box and that a room opened with nothing changed reads as its committed edit (or unedited).
// It must end with "0 errors, 0 missing files" for each.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const arg = process.argv[2] || 'all', area = ['game', 'editor', 'all'].includes(arg) ? null : arg, which = area ? 'game' : arg, HOST = `http://127.0.0.1:${process.env.PORT || 8410}`;
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let bad = 0;
async function sweep(name, url, ready, ids, visit, w = 1280, h = 720) {
  const page = await b.newPage({ viewport: { width: w, height: h } }), errs = [], miss = []; let cur = 'start';
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(cur + ': ' + m.text()); });
  page.on('pageerror', (e) => errs.push(cur + ': ' + String(e)));
  page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) miss.push(r.status() + ' ' + r.url().replace(HOST, '') + ' (' + cur + ')'); });
  await page.goto(HOST + url); await page.evaluate(() => { try { localStorage.removeItem('vesperwrithe-roomedit-v1'); localStorage.removeItem('vesperwrithe-roomedit-live'); } catch (e) { /* */ } });
  await page.waitForFunction(ready, null, { timeout: 30000 });
  const list = (await page.evaluate(ids)).filter((id) => !area || id === area || id.startsWith(area + '_')), t0 = Date.now(); if (!list.length) errs.push('no rooms to open' + (area ? ': is ' + area + ' an area?' : ''));
  for (const id of list) { cur = id; const r = await page.evaluate(visit, id).catch((e) => 'evaluate: ' + e.message); if (r) errs.push(id + ': ' + r); }
  cur = 'after'; await page.waitForTimeout(3000);   // the lazy art the last rooms asked for
  const E = [...new Set(errs)], M = [...new Set(miss)];
  console.log(`${name}: ${list.length} rooms in ${Math.round((Date.now() - t0) / 1000)} s, ${E.length} errors, ${M.length} missing files`);
  for (const e of E.slice(0, 40)) console.log('  ' + e); for (const m of M.slice(0, 40)) console.log('  missing ' + m);
  bad += E.length + M.length; await page.close();
}
if (which === 'game' || which === 'all') await sweep('game', '/index.html?play=new&slot=3&abil=all', () => window.__game && window.__game.G.player,
  async () => { window.__game.stop(); const { ROOMS } = await import('/src/rooms.js'); return Object.keys(ROOMS); },
  async (id) => {
    try {
      const W = await import('/src/world.js'), E = await import('/src/enemies.js'), D = await import('/src/doors.js'), P = await import('/src/player.js'), M = await import('/src/magic.js'), G = window.__game.G;
      W.enterRoom(id); const [x, y] = G.room.start || [64, 64]; Object.assign(G.player, P.makePlayer(x, y)); G.boss = null;
      E.spawnRoom(); D.spawnDoors(); M.resetMagic(); W.camera(true); window.__game.step(3);
      // the safe pocket at every doorway (docs/LEVEL_DESIGN.md): no foe the design stood within 150 px of a doorway in an
      // end wall, on its floor or four rows either side of it (the garrison's fill keeps its own pocket, src/garrison.js)
      const r = G.room, { FILLED } = await import('/src/garrison.js'), near = [];
      if (r.kit) for (const s of r.spawns || []) { if (FILLED.has(s)) continue;
        for (const d of r.doors || []) { const west = d.x <= 16, east = d.x >= r.w * 16 - 32; if (!west && !east) continue;
          const dx = west ? s.x : r.w * 16 - s.x; if (dx < 150 && Math.abs(s.y - (d.y + d.h)) <= 64) near.push(`${s.kind} at ${s.x / 16 - 0.5},${s.y / 16} (${Math.round(dx)} px from the ${west ? 'west' : 'east'} door)`); } }
      return near.length ? 'in a doorway\'s safe pocket: ' + near.join(', ') : null;
    } catch (e) { return e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' | '); }
  }, 960, 540);
if (which === 'editor' || which === 'all') await sweep('editor', '/edit/#room=cloister_0', () => window.__roomedit && window.__roomedit.S.room,
  () => [...document.getElementById('sRoom').options].map((o) => o.value),
  (id) => {
    const R = window.__roomedit;
    try {
      R.openRoom(id); R.setMode('obj'); const it = R.items(), out = [];
      for (const s of it) { const bx = R.boxOf(s); if (!bx || bx.some((v) => !Number.isFinite(v))) { out.push('no box for a thing of ' + s.list); break; } }
      R.ghosts(); R.setMode('coll'); R.setMode('bg'); R.bgItems(); R.setMode('obj');
      // with nothing changed it reads as its committed edit (src/roomedits.js), or as unedited when it has none
      const w = R.stateOf(R.S.room), { base, ...want } = (R.EDITS && R.EDITS[id]) || {}, ks = [...new Set([...Object.keys(w), ...Object.keys(want)])].filter((k) => JSON.stringify(w[k]) !== JSON.stringify(want[k]));
      if (ks.length) out.push((Object.keys(want).length ? 'opened differing from its committed edit (' : 'opened as edited (') + ks.join(', ') + ') with nothing changed');
      return out.join('; ') || null;
    } catch (e) { return e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' | '); }
  }, 1400, 800);
await b.close();
console.log(bad ? `${bad} problems` : 'every room opens clean');
process.exit(bad ? 1 : 0);
