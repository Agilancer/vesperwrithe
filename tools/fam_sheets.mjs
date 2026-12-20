// Review sheets for the familiars, filmed from the game itself (serve first: python tools/serve.py 8410):
//
//   node tools/fam_sheets.mjs <out dir> [<familiar id>,...|blades|beasts|all] [level]
//
//   fam_<id>.png   one row for every move the familiar knows (src/famkin.js), played on foes in the Marble Cloister at the
//                  level given (30 by default, so every move is known): the familiar at rest, then the move from its first
//                  tick to its end. Every frame is the game's own picture at 2x, cropped round him.
// The report lists console errors (there must be none).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { FAMILIARS } from '../src/gear.js';
import { MOVES, xpForLevel } from '../src/famkin.js';

const [out, which = 'all', lvArg = '30'] = process.argv.slice(2);
if (!out) throw new Error('node tools/fam_sheets.mjs <out dir> [ids|blades|beasts|all] [level]');
fs.mkdirSync(out, { recursive: true });
const ids = Object.keys(FAMILIARS).filter((id) => which === 'all' || (which === 'blades' ? FAMILIARS[id].kind === 'blade' : which === 'beasts' ? FAMILIARS[id].kind !== 'blade' : which.split(',').includes(id)));
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(fs.existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(fs.existsSync);
const PORT = process.env.PORT || 8410;
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
const step = (k) => page.evaluate((j) => window.__game.step(j), k);
const clear = () => page.evaluate(() => { const G = window.__game.G; G.enemies.length = 0; G.slots = []; G.ents = G.ents.filter((e) => e.type === 'candle'); G.foeShots = []; G.runes = []; G.player.inv = 9500; });
async function open(id, xp) {
  await page.goto(`http://127.0.0.1:${PORT}/index.html?play=new&room=cloister_a&abil=all&fam=${id}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
  await page.evaluate(([id, xp]) => { window.__game.stop(); const s = window.__game.G.save; s.mp = s.mpMax = 999; s.hp = s.hpMax = 9999; s.famXp = { [id]: xp }; }, [id, xp]);
  await step(2); await clear(); await step(28); await clear();
  await page.keyboard.down('ArrowLeft'); await step(40); await page.keyboard.up('ArrowLeft'); await step(4); await clear(); await page.evaluate(() => { window.__game.G.player.face = 1; });
  await page.evaluate(async () => { const { need } = await import('/src/assets.js'); for (let i = 0; i < 60 && !need('famarms'); i++) await new Promise((r) => setTimeout(r, 50)); });
  await step(40);
}
const spawn = () => page.evaluate(async () => {
  const { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need } = await import('/src/assets.js'), { KINDS } = await import('/src/foes.js'), G = window.__game.G, p = G.player;
  G.enemies.length = 0; for (const [k, d] of [['knitbones', 80], ['boneshield', 130]]) { const x = p.x + d, y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y, K = KINDS[k]; if (K) need('foe_' + K.family); spawnAt(k, x, y, 1, { awake: false }); }
  await new Promise((r) => setTimeout(r, 900)); for (const e of G.enemies) { e.hp = e.hpMax = 900; e.stun = 400; }
});
const clip = () => page.evaluate(() => { const G = window.__game.G, p = G.player, s = G.view.sc, w = 230, h = 130; let x = (p.x - G.cam.x + 55) * s - (w * s) / 2, y = (p.y - G.cam.y - 46) * s - (h * s) / 2;
  x = Math.max(0, Math.min(960 - w * s, x)); y = Math.max(0, Math.min(540 - h * s, y)); return { x: Math.round(x), y: Math.round(y), width: w * s, height: h * s }; });
const shot = async (c) => 'data:image/png;base64,' + (await page.screenshot({ clip: c })).toString('base64');
const xp = xpForLevel(+lvArg);
for (const id of ids) {
  const F = FAMILIARS[id], rows = [];
  for (const mv of F.moves || []) {
    await open(id, xp); await spawn(); const c = await clip(), frames = [['rest', await shot(c)]];
    const ok = await page.evaluate(async (mv) => (await import('/src/familiars.js')).famForce(mv), mv); if (!ok) { rows.push({ title: `${MOVES[mv]} (${mv}): could not start`, frames }); continue; }
    let t = 0; for (const k of [3, 4, 5, 6, 7, 8, 10, 14]) { await step(k); t += k; frames.push(['+' + t, await shot(c)]); }
    rows.push({ title: `${MOVES[mv]} (${mv})`, frames });
  }
  const html = `<html><body style="margin:0;background:#141018;color:#e8dcc0;font:14px monospace"><div style="padding:8px;font-size:16px">${F.name} (${id}, ${F.kind}${F.aff ? ', ' + F.aff : ''}) at level ${lvArg}</div>${rows.map((r) => `<div style="padding:4px 8px 2px">${r.title}</div><div style="display:flex;gap:4px;padding:0 8px 6px">${r.frames.map(([l, s]) => `<div><img src="${s}" style="display:block;image-rendering:pixelated"><div style="font-size:11px;color:#9a90a8">${l}</div></div>`).join('')}</div>`).join('')}</body></html>`;
  const p2 = await b.newPage({ viewport: { width: 400, height: 300 } }); await p2.setContent(html); await p2.screenshot({ path: `${out}/fam_${id}.png`, fullPage: true }); await p2.close();
  console.log('wrote', `${out}/fam_${id}.png`, (F.moves || []).join(' '));
}
console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].join('\n') : 'no console errors');
await b.close();
