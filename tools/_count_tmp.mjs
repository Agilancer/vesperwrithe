// foes per room: zone slots + design foes
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] });
const rooms = 'woods_0 woods_1 woods_2 woods_3 woods_4 woods_5 woods_6 woods_7 woods_8 woods_9 woods_rest woods_warp woods_end woods_sett woods_crypt'.split(' ');
const one = async (room) => { const page = await b.newPage({ viewport: { width: 640, height: 360 } });
  await page.goto(`http://127.0.0.1:${process.env.PORT}/index.html?play=new&room=${room}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
  await page.evaluate(() => window.__game.stop()); await page.evaluate(() => window.__game.step(2));
  const r = await page.evaluate(() => { const G = window.__game.G; return [G.slots.length, G.enemies.length, G.slots.map((s) => s.kind + '@' + Math.round(s.x / 16)).join(' ')]; }); await page.close(); return `${room}: slots ${r[0]} foes ${r[1]} | ${r[2]}`; };
const out = []; for (let i = 0; i < rooms.length; i += 5) out.push(...await Promise.all(rooms.slice(i, i + 5).map(one)));
console.log(out.join('\n')); await b.close();
