// Review sheets for the arms' afflictions and arts, filmed from the game itself (serve first: python tools/serve.py 8410):
//
//   node tools/arts_sheets.mjs <out dir> [afflictions|arts|meets|all] [<only: a name or a weapon id, comma separated>]
//
//   afflictions.png  each of the twelve afflictions (src/afflict.js) laid on a foe in the Marble Cloister: the swing of a
//                    weapon that carries it (its glow and smear), then the foe as it takes hold and wears off
//   arts.png         each of the arts (UP + STRIKE, src/techs.js) loosed by a weapon that knows it, among three foes,
//                    filmed from the swing until it is spent
// Every frame is the game's own picture at 2x, cropped round him. The report lists console errors (there must be none).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { WEAPONS, AFF_IDS, TECH_IDS, TECHS, AFFLICT } from '../src/arms.js';

const [out, which = 'all', only = ''] = process.argv.slice(2);
if (!out) throw new Error('node tools/arts_sheets.mjs <out dir> [afflictions|arts|all] [only]');
fs.mkdirSync(out, { recursive: true });
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(fs.existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(fs.existsSync);
const PORT = process.env.PORT || 8410, ONLY = only ? only.split(',') : null;
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
const KEY = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', attack: 'KeyJ' };
const step = (k) => page.evaluate((j) => window.__game.step(j), k);
const tap = async (k) => { await page.keyboard.down(KEY[k]); await step(2); await page.keyboard.up(KEY[k]); await step(1); };
// the weapon that shows a thing best: a signature arm of a blade kind first, then any second-forging one
const pick = (test) => { const ids = Object.keys(WEAPONS).filter((id) => test(WEAPONS[id])); const pref = (id) => (WEAPONS[id].sig ? 0 : 2) + (['sword', 'sabre', 'katana', 'greatsword', 'axe', 'colossal'].includes(WEAPONS[id].type) ? 0 : 1); return ids.sort((a, c) => pref(a) - pref(c))[0]; };
async function open(weapon) {
  await page.goto(`http://127.0.0.1:${PORT}/index.html?play=new&room=cloister_a&abil=all&weapon=${weapon}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
  await page.evaluate(() => { window.__game.stop(); const s = window.__game.G.save; s.mp = s.mpMax = 999; s.hp = s.hpMax = 9999; });
  const clear = () => page.evaluate(() => { const G = window.__game.G; G.enemies.length = 0; G.slots = []; G.ents = G.ents.filter((e) => e.type === 'candle'); G.foeShots = []; G.runes = []; G.player.inv = 9500; /* untouchable, and not blinked */ });
  await step(2); await clear(); await step(28); await clear(); await page.keyboard.down(KEY.left); await step(50); await page.keyboard.up(KEY.left); await step(4); await clear(); await page.evaluate(() => { window.__game.G.player.face = 1; });
  await page.evaluate(async (pk) => { const { need } = await import('/src/assets.js'), { packOf } = await import('/src/magic.js'); const n = packOf(pk); for (let i = 0; i < 60 && !need(n); i++) await new Promise((r) => setTimeout(r, 50)); }, weapon);   // the pack the game itself draws it from (a kind may be split)
}
const spawn = (list) => page.evaluate(async (l) => {
  const { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need } = await import('/src/assets.js'), { KINDS } = await import('/src/foes.js'), G = window.__game.G, p = G.player;
  for (const [k, d] of l) { const x = p.x + d, y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y, K = KINDS[k]; if (K) need('foe_' + K.family); spawnAt(k, x, y, 1, { awake: false }); }
  await new Promise((r) => setTimeout(r, 1200)); for (const e of G.enemies) { e.hp = e.hpMax = Math.max(e.hp, 400); e.stun = 90; }   // held a moment, so nothing cuts his swing short
}, list);
// the window round him (and what he faces), in the page's pixels
const clip = (w, h, ahead) => page.evaluate(([w, h, ahead]) => { const G = window.__game.G, p = G.player, s = G.view.sc; let x = (p.x - G.cam.x + p.face * ahead) * s - (w * s) / 2, y = (p.y - G.cam.y - 40) * s - (h * s) / 2;
  x = Math.max(0, Math.min(960 - w * s, x)); y = Math.max(0, Math.min(540 - h * s, y)); return { x: Math.round(x), y: Math.round(y), width: w * s, height: h * s }; }, [w, h, ahead]);
const shot = async (c) => 'data:image/png;base64,' + (await page.screenshot({ clip: c })).toString('base64');
const rows = { afflictions: [], meets: [], arts: [] };

if (which === 'all' || which === 'afflictions') for (const aff of AFF_IDS) {
  if (ONLY && !ONLY.includes(aff)) continue;
  const id = pick((w) => w.aff === aff && ['slash', 'heavy', 'thrust'].includes(w.anim)); await open(id); await spawn([['knitbones', 40], ['knitbones', 84]]);   // two, so an arc may leap and a gust push one into the other
  const frames = []; const c = await clip(170, 110, 30);
  await page.keyboard.down(KEY.attack); await step(2); await page.keyboard.up(KEY.attack);
  for (const k of [3, 3]) { await step(k); frames.push(['swing', await shot(c)]); }
  await page.evaluate(async (aff) => { const { afflict } = await import('/src/afflict.js'), G = window.__game.G, e = G.enemies[0]; for (let i = 0; i < 4; i++) afflict(e, aff, 40, { heavy: true, hand: true, from: G.player.x }); }, aff);
  for (const [k, l] of [[4, 'taken'], [20, '+20'], [60, '+80'], [120, '+200']]) { await step(k); frames.push([l, await shot(c)]); }
  rows.afflictions.push({ title: `${aff.toUpperCase()}  ${AFFLICT[aff].word}  (${id}: ${WEAPONS[id].name})`, frames });
  console.log('affliction', aff, id);
}
// two afflictions meeting (src/afflict.js react): the first is laid on three foes, then he strikes with a weapon of the second
const MEETING = [['SCALD', 'frost', 'burn'], ['IGNITE', 'poison', 'burn'], ['CONDUCT', 'frost', 'shock'], ['SUNDER', 'stone', 'quake'], ['PURGE', 'curse', 'radiance'], ['WILDFIRE', 'burn', 'gust'], ['MIASMA', 'poison', 'gust']];
if (which === 'all' || which === 'meets') for (const [name, first, second] of MEETING) {
  if (ONLY && !ONLY.includes(name)) continue;
  const id = pick((w) => w.aff === second && ['slash', 'heavy', 'thrust'].includes(w.anim)); await open(id); await spawn([['knitbones', 40], ['knitbones', 84], ['knitbones', 120]]);
  await page.evaluate(async (aff) => { const { afflict } = await import('/src/afflict.js'), G = window.__game.G; for (const e of G.enemies) for (let i = 0; i < 2; i++) afflict(e, aff, 40, { heavy: true, from: G.player.x }); }, first);
  const frames = []; const c = await clip(220, 120, 50); await step(6); frames.push([first, await shot(c)]);
  await page.keyboard.down(KEY.attack); await step(2); await page.keyboard.up(KEY.attack); await step(1);
  await page.evaluate(async (aff) => { const { afflict } = await import('/src/afflict.js'), G = window.__game.G; afflict(G.enemies[0], aff, 40, { heavy: true, hand: true, from: G.player.x }); }, second);   // (the blow itself, at a set tick, so the film is the same every time)
  for (const k of [1, 2, 3, 4, 8, 20, 40]) { await step(k); frames.push(['+' + k, await shot(c)]); }
  rows.meets.push({ title: `${name}: ${second} on ${first}  (${id}: ${WEAPONS[id].name})`, frames });
  console.log('meets', name, id);
}
// (weapon ids in the list are each filmed with their own art; otherwise one weapon an art)
if (which === 'all' || which === 'arts') for (const t of TECH_IDS) for (const id of (ONLY || []).filter((i) => WEAPONS[i] && WEAPONS[i].tech === t).concat(ONLY && ONLY.some((i) => WEAPONS[i] && WEAPONS[i].tech === t) ? [] : [pick((w) => w.tech === t && (t !== 'muster' || w.type !== 'colossal'))])) {
  if (ONLY && !ONLY.includes(t) && !ONLY.includes(id)) continue; await open(id); await spawn([['knitbones', 70], ['knitbones', 110], ['boneshield', 150]]);
  const frames = []; const c = await clip(240, 120, 70);
  await page.keyboard.down(KEY.up); await page.keyboard.down(KEY.attack); await step(2); await page.keyboard.up(KEY.attack); await step(3); await page.keyboard.up(KEY.up);
  for (const k of [3, 5, 6, 8, 10, 14, 20]) { await step(k); frames.push(['+' + k, await shot(c)]); }
  rows.arts.push({ title: `${TECHS[t].name} (${t}, ${TECHS[t].mp} MP)  ${id}: ${WEAPONS[id].name}, ${WEAPONS[id].type}${WEAPONS[id].aff ? ', ' + WEAPONS[id].aff : ''}`, frames });
  console.log('art', t, id);
}
// the sheets: a page of the frames with their names, photographed
for (const [name, list] of Object.entries(rows)) {
  if (!list.length) continue;
  const html = `<html><body style="margin:0;background:#141018;color:#e8dcc0;font:14px monospace">${list.map((r) => `<div style="padding:6px 8px 2px">${r.title}</div><div style="display:flex;gap:4px;padding:0 8px 6px">${r.frames.map(([l, s]) => `<div><img src="${s}" style="display:block;image-rendering:pixelated"><div style="font-size:11px;color:#9a90a8">${l}</div></div>`).join('')}</div>`).join('')}</body></html>`;
  const p2 = await b.newPage({ viewport: { width: 400, height: 300 } }); await p2.setContent(html); await p2.screenshot({ path: `${out}/${name}.png`, fullPage: true }); await p2.close();
  console.log('wrote', `${out}/${name}.png`);
}
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no console errors');
await b.close();
