// The gins (src/gins.js) on a bench: node tools/gin_bench.mjs <out prefix> [skin]   (serve first)
// Every kind is set up in turn in a bare hall, played for a while with him riding or standing by it, and filmed: a strip of
// eight pictures a kind. It says whether he was carried, thrown, hurt or set back as the kind should, and any console error.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [out = '/tmp/gins', skin = '', only = ''] = process.argv.slice(2), b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] });
const page = await b.newPage({ viewport: { width: 960, height: 540 } }), errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e.stack || e)));
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&room=foundry_68`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
// fl: the bench's floor row, 14 columns of open air over it. x is a column from the middle
const B = [
  ['lift', { k: 'lift', x: -1.5, y: 0, w: 3, dx: 0, dy: -7 }, 'on', 'rises'], ['liftx', { k: 'lift', x: -9, y: -3, w: 3, dx: 14, dy: 0, rail: -9 }, 'on', 'goes along'], ['wait', { k: 'lift', x: -1.5, y: 0, w: 4, dx: 0, dy: -7, wait: 1 }, 'on', 'rises'],
  ['swing', { k: 'swing', x: 0, y: -11, len: 7, w: 3 }, 'on', 'goes along'], ['wheel', { k: 'wheel', x: 0, y: -7, r: 5, n: 4, w: 3 }, 'on', 'rises'], ['scale', { k: 'scale', x: -8, y: -6, x2: 5, y2: -2, w: 3, drop: 4 }, 'on', 'sinks'],
  ['slab', { k: 'slab', x: -3, y: -3, w: 6 }, 'on', 'falls'], ['pane', { k: 'pane', x: -2, y: -3, w: 4 }, 'on', 'falls'], ['bounce', { k: 'bounce', x: 0, y: -1, w: 3 }, 'over', 'rises'],
  ['bob', { k: 'bob', x: 0, y: -10, len: 8 }, 'by', 'hurt'], ['jet', { k: 'jet', x: -0.5, y: 0, len: 5 }, 'by', 'hurt'], ['fire', { k: 'jet', x: -8, y: -2, dir: 'right', len: 10, stuff: 'fire' }, 'by', 'hurt'], ['spikes', { k: 'spikes', x0: -3, x1: 3, y: 0 }, 'over', 'hurt'],
  ['stakes', { k: 'stakes', x0: -2, x1: 2, y: 0 }, 'by', 'hurt'], ['press', { k: 'press', x: -2, w: 4, y0: -7, y1: 0 }, 'by', 'hurt'], ['darts', { k: 'darts', x: -10, y: -2 }, 'by', 'hurt'], ['roll', { k: 'roll', x: -10, y: 0 }, 'by', 'hurt'],
  ['belt', { k: 'belt', x0: -6, x1: 6, y: 0 }, 'by', 'goes along'], ['draught', { k: 'draught', x: -1.5, w: 3, y0: -11, y1: 0 }, 'by', 'rises'], ['gust', { k: 'gust', x0: -10, y0: -8, x1: 10, y1: 1, off: 20 }, 'by', 'goes along'], ['drop', { k: 'drop', x: 0, y: -8, w: 5, fl: 0, cleat: [6, -2] }, 'far', 'drops'],
].filter((q) => !only || only.split(',').includes(q[0]));
const strips = [];
for (const [name, def, how, want] of B) {
  const got = await page.evaluate(async ({ def, how, skin }) => {
    const g = window.__game, G = g.G, { makeGins } = await import('/src/gins.js'), { T } = await import('/src/rooms.js'); g.stop();
    const r = G.room, W = 34, cx = Math.floor(r.w / 2), fl = Math.min(r.h - 3, 21); for (let y = fl - 15; y < fl; y++) for (let x = cx - W / 2; x < cx + W / 2; x++) if (x > 0 && x < r.w - 1) r.set(x, y, T.AIR); for (let x = cx - W / 2; x < cx + W / 2; x++) r.set(x, fl, T.SOLID);
    G.enemies = []; G.slots = []; r.liquids = []; r.gins = []; G.foeShots = []; G.scen = null; const X = (v) => v + cx, Y = (v) => v + fl, d = { ...def }; for (const k of ['x', 'x2', 'x0', 'x1']) if (k in d) d[k] = X(d[k]); for (const k of ['y', 'y2', 'y0', 'y1', 'fl', 'rail', 'top']) if (k in d) d[k] = Y(d[k]); if (d.cleat) d.cleat = [X(d.cleat[0]), Y(d.cleat[1])]; if (skin) d.skin = skin;
    r.gins = [d]; makeGins(); const p = G.player, q = G.gins[0], s = G.save; s.hp = s.hpMax; p.inv = 0; p.vx = p.vy = 0; p.state = 'idle'; p.atk = null; p.dead = 0; p.safe = [X(-12) * 16, fl * 16];
    const D = q.decks[0]; if (how === 'on') { p.x = (D.x0 + D.x1) / 2; p.y = D.y - 6; p.onGround = false; } else if (how === 'over') { p.x = X(0) * 16; p.y = fl * 16 - 70; p.onGround = false; } else { p.x = X(how === 'far' ? 7 : 0) * 16; p.y = fl * 16; p.onGround = true; }
    const o = { x0: p.x, y0: p.y, top: 1e9, low: -1e9, hp: s.hp, rode: 0, side: 0, ev: '' }, urls = []; const c = document.querySelector('canvas');
    for (let i = 0; i < 400; i++) { if (how === 'far' && i === 60) { q.st = 'shake'; q.k0 = q.t; } g.step(1); if (i === 2) { o.x0 = p.x; o.y0 = p.y; } o.top = Math.min(o.top, p.y); o.low = Math.max(o.low, p.y); o.side = Math.max(o.side, Math.abs(p.x - o.x0)); if (p.gin) o.rode++; if (i % 50 === 25) { g.draw && g.draw(); const k = document.createElement('canvas'); k.width = 480; k.height = 270; k.getContext('2d').drawImage(c, 0, 0, 480, 270); urls.push(k.toDataURL()); } }
    return { up: Math.round(o.y0 - o.top), down: Math.round(o.low - o.y0), side: Math.round(o.side), lost: Math.round((100 * (o.hp - s.hp)) / s.hpMax), rode: o.rode, st: q.st && typeof q.st === 'string' ? q.st : '', urls };
  }, { def, how, skin });
  const ok = { rises: got.up > 40, 'goes along': got.side > 30, sinks: got.down > 40, falls: got.down > 20, hurt: got.lost > 0, drops: got.st === 'wreck' }[want]; strips.push([name, got.urls]); console.log(`${ok ? 'ok   ' : 'FAULT'} ${name.padEnd(8)} up ${got.up} down ${got.down} along ${got.side} life lost ${got.lost}% rode ${got.rode} ${got.st}`);
}
const h = `<body style="margin:0;background:#111;color:#ccc;font:12px sans-serif">${strips.map(([n, u]) => `<div>${n}<br>${u.map((q) => `<img src="${q}" style="width:320px;margin:1px">`).join('')}</div>`).join('')}</body>`;
const p2 = await b.newPage({ viewport: { width: 2600, height: 900 } }); await p2.setContent(h); await p2.screenshot({ path: out + '.png', fullPage: true });
console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].slice(0, 6).join('\n') : 'no console errors'); await b.close();
