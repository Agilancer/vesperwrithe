// Review sheets of the thirty spells, filmed from the game itself (serve first: python tools/serve.py 8410):
//
//   PORT=8410 node tools/spell_sheets.mjs <out dir> [<spell id>,...] [ticks,ticks,...]
//
// For each spell he stands in the Marble Cloister with three foes held before him, casts it, and the world's own canvas is
// copied at 1x on a list of ticks from the press of the key (its wind-up, its peak, its decay): one strip a spell,
// <out dir>/<id>.png, a cell 300 x 190 a frame. Chance is seeded, so two films of one spell are the same film.
// PHONE=1 films it at a phone's size, by touch. The report lists console errors (there must be none).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { SPELLS, SPELL_IDS } from '../src/spells.js';
const [out, only = '', times = ''] = process.argv.slice(2); if (!out) throw new Error('node tools/spell_sheets.mjs <out dir> [ids] [ticks]');
fs.mkdirSync(out, { recursive: true });
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(fs.existsSync) || 'playwright';
const { chromium } = req(PW), PORT = process.env.PORT || 8410, phone = !!process.env.PHONE, room = process.env.ROOM || 'cloister_a';
const b = await chromium.launch({ args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: phone ? { width: 844, height: 390 } : { width: 960, height: 540 }, deviceScaleFactor: 1, hasTouch: phone }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(`http://127.0.0.1:${PORT}/index.html?play=new&room=${room}&abil=all${phone ? '&touch=1' : ''}`);
await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
await page.evaluate(() => { window.__game.stop(); window.__game.step(30); });
await page.keyboard.down('ArrowLeft'); await page.evaluate(() => window.__game.step(50)); await page.keyboard.up('ArrowLeft'); await page.evaluate(() => window.__game.step(4));
// when each frame is taken, counted from the press (the wind-up's length is the spell's own)
const AT = [4, 9, 14, 18, 22, 27, 33, 40, 48, 60, 78, 100];
const SLOW = { cinderrain: [12, 25, 34, 44, 50, 55, 60, 66, 74, 82, 92, 110], pyre: [10, 20, 26, 30, 34, 40, 48, 58, 66, 70, 74, 90], stormcall: [10, 24, 28, 30, 33, 37, 41, 45, 50, 56, 66, 80], sanctus: [6, 16, 28, 33, 40, 46, 50, 56, 64, 74, 86, 100], nighttide: [12, 26, 32, 38, 46, 57, 62, 66, 72, 84, 100, 108], umbralorb: [10, 18, 30, 50, 80, 110, 136, 139, 142, 146, 152, 160], hailfall: [8, 18, 22, 28, 36, 50, 65, 80, 95, 114, 118, 124], crimsonrain: [8, 18, 22, 28, 36, 50, 65, 80, 95, 114, 118, 124], leech: [6, 12, 20, 28, 36, 50, 66, 90, 118, 130, 140, 150], benediction: [6, 14, 20, 24, 30, 36, 44, 52, 60, 68, 74, 84], stonefist: [6, 13, 17, 18, 19, 22, 30, 44, 50, 56, 62, 74], bulwark: [6, 12, 16, 20, 24, 28, 34, 44, 60, 80, 100, 140], vesperlight: [6, 11, 20, 30, 40, 48, 52, 56, 60, 66, 72, 80] };
const errsAt = () => errs.length;
for (const id of only ? only.split(',') : SPELL_IDS) {
  const list = times ? times.split(',').map(Number) : SLOW[id] || AT;
  const url = await page.evaluate(async ([id, list]) => {
    const { G, step } = window.__game, IN = await import('/src/input.js'), { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need } = await import('/src/assets.js'), { KINDS } = await import('/src/foes.js'), p = G.player;
    let s0 = 20261221; const R = Math.random; Math.random = () => { s0 = (s0 + 0x6d2b79f5) >>> 0; let t = s0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    let want = {}; IN.force(new Proxy({}, { get: (_, k) => !!want[k] }));
    const s = G.save; s.mp = s.mpMax = 999; s.hp = 600; s.hpMax = 9999; if (!s.spells.includes(id)) s.spells.push(id); s.eq.spell = id;
    G.buffs = {}; G.casts = []; G.castCd = 0; G.foeShots = []; G.slots = []; G.ents = G.ents.filter((e) => e.type === 'candle'); if (window.__x === undefined) window.__x = p.x; p.x = window.__x; p.vx = 0; p.face = 1; p.inv = 9500;
    const clear = () => { G.enemies.length = 0; }; clear(); step(40); clear(); const K = KINDS.knitbones; need('foe_' + K.family); need('spell_' + id);
    for (let i = 0; i < 80 && !(need('foe_' + K.family) && need('spell_' + id)); i++) await new Promise((r) => setTimeout(r, 50));
    const foes = [84, 128, 176].map((d) => { const x = p.x + d, y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y; spawnAt('knitbones', x, y, 1, { awake: false }); const e = G.enemies[G.enemies.length - 1]; e.hp = e.hpMax = 1e6; e.x0 = x; return e; });
    step(2); const W = 300, H = 190, cv = document.querySelectorAll('canvas'), world = [...cv].find((c) => c.width === G.ww && c.height === G.wh) || cv[0], o = document.createElement('canvas'); o.width = W * list.length; o.height = H; const x = o.getContext('2d');
    want = { spell: true }; let t = 0; for (let i = 0; i < list.length; i++) {
      while (t < list[i]) { for (const e of foes) { e.stun = 90; } p.inv = 9500; step(1); t++; if (t === 2) want = {}; }
      const sx = Math.round(Math.max(0, Math.min(world.width - W, p.x - G.cam.x - 70))), sy = Math.round(Math.max(0, Math.min(world.height - H, p.y - G.cam.y - H + 22))); x.drawImage(world, sx, sy, W, H, i * W, 0, W, H);
    }
    step(200); IN.force(null); Math.random = R; return o.toDataURL('image/png');
  }, [id, list]);
  fs.writeFileSync(`${out}/${id}.png`, Buffer.from(url.split(',')[1], 'base64')); console.log('spell', id, SPELLS[id].el, list.join(' '), errsAt() ? 'ERRORS' : '');
}
console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].join('\n') : 'no console errors'); await b.close();
