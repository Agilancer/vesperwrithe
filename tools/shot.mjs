// Headless playtest: node tools/shot.mjs "<query>" <out-prefix> "<script>" [w] [h]
// script steps, space separated: wait:N (ticks) down:Action up:Action tap:Action shot eval:<js>   (actions: left right up down jump attack dash menu)
import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
const [query = '', out = '/tmp/out/shot', script = 'wait:60 shot', w = '960', h = '540'] = process.argv.slice(2);
const KEY = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', attack: 'KeyJ', dash: 'ShiftLeft', menu: 'Enter' };
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--disable-background-networking', '--disable-sync', '--disable-component-update', '--no-first-run'] });
const page = await b.newPage({ viewport: { width: +w, height: +h } }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e))); page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url()); });
await page.goto(`http://127.0.0.1:8410/index.html?play=new&${query}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 }).catch(() => {});
await page.evaluate(() => window.__game.stop()); let n = 0;
for (const st of script.split(/\s+/).filter(Boolean)) {
  const [cmd, ...rest] = st.split(':'), arg = rest.join(':');
  if (cmd === 'wait') await page.evaluate((k) => window.__game.step(k), +arg);
  else if (cmd === 'down') await page.keyboard.down(KEY[arg]); else if (cmd === 'up') await page.keyboard.up(KEY[arg]);
  else if (cmd === 'tap') { await page.keyboard.down(KEY[arg]); await page.evaluate(() => window.__game.step(2)); await page.keyboard.up(KEY[arg]); await page.evaluate(() => window.__game.step(1)); }
  else if (cmd === 'eval') await page.evaluate(arg);
  else if (cmd === 'shot') await page.screenshot({ path: `${out}${n++}.png` });
}
if (errs.length) console.log('ERRORS:\n' + errs.join('\n')); else console.log('no console errors');
await b.close();
