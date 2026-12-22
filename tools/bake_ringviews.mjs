// The pictures of the rooms the Wayrings stand in, that the map of the rings shows in a frame (src/waychart.js), for a player
// who knows a place by its look and not by its name. Each is the game's own screen as he would see it standing there (the
// world alone, no hero, foes or HUD), a quarter the size.
//   node tools/bake_ringviews.mjs [port]      (serve first: python tools/serve.py 8410)
// Writes assets/ringviews.png and assets/ringviews.json. Run it again when a room with a ring is rebuilt or repainted;
// node tools/check_ringviews.mjs says which rings have no picture.
//   A dark room is filmed with its lamps up: a picture of the dark tells nobody where it is.
//   A picture is made small without mixing colours: of the sixteen pixels under each small one, the one nearest to what
//   they come to together is kept, so every colour in it is still one of the game's.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import { Img } from './art/px.mjs'; import { loadWorld } from './lore_spots.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), port = process.argv[2] || 8410, PW = 160, PH = 90, K = 4, COLS = 10;
const { ROOMS } = await loadWorld(), ids = Object.values(ROOMS).filter((r) => { if (r.gen && r.at) r.at(0, 0); return r.kind === 'warp' || (r.ents || []).some((e) => e.type === 'warp'); }).map((r) => r.id).sort();
const b = await chromium.launch({ args: ['--no-sandbox'] }), views = {}, errs = [], queue = [...ids];
const worker = async () => { const page = await b.newPage({ viewport: { width: 1280, height: 720 } }); page.on('pageerror', (e) => errs.push(String(e)));
  await page.goto(`http://127.0.0.1:${port}/index.html?play=new&abil=all&room=${ids[0]}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 40000 }); await page.evaluate(() => window.__game.stop());
  while (queue.length) { const id = queue.shift();
    await page.evaluate((to) => { const g = window.__game, G = g.G; g.go(to); const e = G.ents.find((q) => q.type === 'warp'); G.save.hp = G.save.hpMax = 9999; if (e) g.go(to, e.x, e.y); }, id);
    for (let i = 0; i < 9; i++) { await page.evaluate(() => { const g = window.__game, G = g.G; for (const k of ['foes', 'zombies', 'slots', 'foeShots']) if (Array.isArray(G[k])) G[k].length = 0; G.player.gone = true; G.player.inv = 9999; G.scen = null; G.room.dark = false; g.step(6); }); await page.waitForTimeout(170); }
    views[id] = await page.evaluate(([PW, PH, K]) => { const g = window.__game, G = g.G, e = G.ents.find((q) => q.type === 'warp'); G.player.gone = true; e.up = 0; e.c = 0; e.lv = 1; const cl = (v, a, b) => Math.max(a, Math.min(b, v)); G.fade = 0;
      G.cam.x = cl(Math.round(e.x - (PW * K) / 2), 0, Math.max(0, G.rw - G.ww)); G.cam.y = cl(Math.round(e.y - PH * K * 0.8), 0, Math.max(0, G.rh - G.wh)); g.bare();
      const c = document.getElementById('world'), W = PW * K, H = PH * K, x0 = cl(Math.round(e.x - G.cam.x - W / 2), 0, Math.max(0, c.width - W)), y0 = Math.max(0, Math.min(c.height - H, Math.round(e.y - G.cam.y - H * 0.8))), sw = Math.min(W, c.width), sh = Math.min(H, c.height), d = c.getContext('2d').getImageData(x0, y0, sw, sh).data, out = [];
      for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) { let r = 0, gg = 0, bb = 0, n = 0; const px = []; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const X = Math.min(sw - 1, x * K + i), Y = Math.min(sh - 1, y * K + j), o = (Y * sw + X) * 4; px.push(o); r += d[o] ** 2; gg += d[o + 1] ** 2; bb += d[o + 2] ** 2; n++; }
        r = Math.sqrt(r / n); gg = Math.sqrt(gg / n); bb = Math.sqrt(bb / n); let best = px[0], bd = 1e9; for (const o of px) { const q = (d[o] - r) ** 2 * 0.3 + (d[o + 1] - gg) ** 2 * 0.59 + (d[o + 2] - bb) ** 2 * 0.11; if (q < bd) { bd = q; best = o; } } out.push(d[best] | (d[best + 1] << 8) | (d[best + 2] << 16)); }
      return out; }, [PW, PH, K]); } await page.close(); };
await Promise.all([1, 2, 3].map(worker)); await b.close();
const sheet = new Img(PW * COLS, PH * Math.ceil(ids.length / COLS)), at = {}; ids.forEach((id, n) => { const x = (n % COLS) * PW, y = Math.floor(n / COLS) * PH; at[id] = [x, y]; views[id].forEach((c, i) => sheet.px(x + (i % PW), y + Math.floor(i / PW), (c | 0xff000000) >>> 0)); });
sheet.save('assets/ringviews.png'); fs.writeFileSync('assets/ringviews.json', JSON.stringify({ w: PW, h: PH, at })); console.log(ids.length, 'rooms', sheet.w, 'x', sheet.h, errs.length ? errs.join('\n') : 'no errors');
