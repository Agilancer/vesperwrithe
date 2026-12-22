// Can the foes get to him? node tools/check_foe_nav.mjs [kind,kind,... | family names | all] [ticks]   (serve first: python tools/serve.py 8410)
// Carves five little courses into a room's collision (not its picture) and sets each walking kind on the far side of one
// from him, then plays until it reaches him (on his level and his side of the course, within 200 px: a bowman may stand off) or runs out of time:
//   kerb   a one-tile step up to him           step   a two-tile step up to him
//   drop   he stands three tiles below it       gap    a two-tile gap in the floor between them (a pit below)
//   plat   he stands on a one-way floor three tiles up
// A ranged kind that shoots at him from where it stands (within 60 px of his height) passes too.
// The risen dead do not leap: they are tried on kerb, step and drop only.
// FILM=<out prefix> EVERY=<n> with TRACE=<course> also saves the canvas every n ticks as <prefix>_<kind>_<i>.png.
// Prints a line per kind (the courses it failed) and the totals. Flying, rooted and boss kinds are left out.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const want = (process.argv[2] || 'all').split(','), TICKS = +(process.argv[3] || 600);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] });
const page = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
page.on('pageerror', (e) => errs.push(String(e))); if (process.env.TRACE) page.on('console', (m) => { if (/^pf/.test(m.text())) console.log(m.text()); });
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&room=cloister_a&abil=all`);
await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
await page.evaluate(() => window.__game.stop());
const TRACE = process.env.TRACE || '';
const EVERY = +(process.env.EVERY || 15), FILM = process.env.FILM || '';
const res = await page.evaluate(async ({ want, TICKS, TRACE, EVERY, FILM }) => {
  const W = window.__game, G = W.G, { KINDS } = await import('/src/foes.js'), { spawnAt } = await import('/src/enemies.js'), { T } = await import('/src/rooms.js'), { F } = await import('/src/foes.js'), { need } = await import('/src/assets.js'), { ZOMBIES } = await import('/src/state.js');
  globalThis.__nd = !!TRACE; const r = G.room, TL = 16, X0 = 8, X1 = Math.min(r.w - 8, 60), FY = Math.min(r.h - 4, 20);   // the course: tiles X0..X1, its floor's top row FY
  const box = (x0, x1, y0, y1, t) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) r.set(x, y, t); };
  const reset = () => { box(X0, X1, FY - 14, FY - 1, T.AIR); box(X0, X1, FY, FY + 3, T.SOLID); };
  const mid = X0 + 20;
  const C = {   // course -> [his tile x, his floor row, its tile x, its floor row]
    kerb: () => { box(mid, X1, FY - 1, FY - 1, T.SOLID); return [mid + 4, FY - 1, mid - 4, FY]; },
    step: () => { box(mid, X1, FY - 2, FY - 1, T.SOLID); return [mid + 4, FY - 2, mid - 4, FY]; },
    drop: () => { box(X0, mid, FY - 3, FY - 1, T.SOLID); return [mid + 5, FY, mid - 3, FY - 3]; },
    gap: () => { box(mid, mid + 1, FY, FY + 3, T.AIR); return [mid + 6, FY, mid - 4, FY]; },
    plat: () => { box(mid + 2, mid + 6, FY - 3, FY - 3, T.PLAT); return [mid + 4, FY - 3, mid - 4, FY]; },
  };
  const AIRY = (K) => K.fly || K.spawn === 'ceiling' || ['plants', 'mimics', 'wisps'].includes(K.family);
  let kinds = Object.keys(KINDS).filter((k) => !AIRY(KINDS[k]));
  kinds = kinds.concat(Object.keys(ZOMBIES));
  if (want[0] !== 'all') kinds = kinds.filter((k) => want.includes(k) || (KINDS[k] && want.includes(KINDS[k].family)));
  const out = {};
  for (const k of kinds) {
    const K = KINDS[k]; if (K) { need('foe_' + K.family); for (let i = 0; i < 60 && !(window.__game.ART.atlases['foe_' + K.family]); i++) await new Promise((q) => setTimeout(q, 50)); }
    const fails = [];
    for (const [name, make] of Object.entries(C)) {
      if (!K && (name === 'gap' || name === 'plat')) continue;
      if (TRACE && TRACE !== name) continue;
      reset(); const [px, py, ex, ey] = make(); G.enemies.length = 0; G.slots = []; G.foeShots = [];
      const p = G.player; p.x = px * TL + 8; p.y = py * TL; p.vx = p.vy = 0; p.onGround = true;
      const e = spawnAt(k, ex * TL + 8, ey * TL, 0, { awake: true, aw: true }); if (!e) { fails.push(name + '(spawn)'); continue; }
      if (e.atlas) { need(e.atlas); for (let i = 0; i < 100 && !(window.__game.ART.atlases[e.atlas]); i++) await new Promise((q) => setTimeout(q, 50)); }   // a remade kind has a sheet of its own
      let ok = false;
      let after = FILM ? 36 : 0;   // a film runs on past the arrival: the landing
      for (let t = 0; t < TICKS && (!ok || after-- > 0); t++) {
        p.x = px * TL + 8; p.y = py * TL; p.vx = 0; p.inv = 5; G.save.hp = G.save.hpMax; W.step(1);
        if (TRACE === name && t % EVERY === 0) (out.trace || (out.trace = [])).push(`${k} ${t} ${e.state}/${e.anim} x${(e.x - p.x) | 0} y${(e.y - p.y) | 0} g${e.ground} mv${e.mv ? e.mv.k : ''} cd${e.cd | 0} want${e.want | 0}`);
        if (FILM && TRACE === name && t % EVERY === 0) (out.film || (out.film = [])).push([k, document.querySelector('canvas').toDataURL(), Math.round(e.x - G.cam.x), Math.round(e.y - G.cam.y), G.ww]);
        if (e.dead) break; if (Math.abs(e.y - p.y) < 6 && Math.abs(e.x - p.x) < 200 && (name !== 'gap' || e.x > (mid + 2) * TL)) ok = true;
        if (e.fam && (F.style(e) === 'ranged' || (G.foeShots || []).length) && Math.abs(e.y - p.y) < 60 && Math.abs(e.x - p.x) < 220 && ((G.foeShots || []).length || /cast|throw|shoot|fire|bolt|spit|lob|volley/.test(e.state + ' ' + e.anim))) ok = true;   // a bowman shooting up at him from where it stands is fighting, not stuck
      }
      if (!ok) fails.push(name);
    }
    out[k] = fails;
  }
  return out;
}, { want, TICKS, TRACE, EVERY, FILM });
let n = 0, bad = 0; const byCourse = {};
if (res.film) { const fs = await import('node:fs'), n = {}; const pos = {}; for (const [k, u, sx, sy, ww] of res.film) { n[k] = (n[k] || 0) + 1; fs.writeFileSync(`${FILM}_${k}_${n[k] - 1}.png`, Buffer.from(u.split(',')[1], 'base64')); (pos[k] || (pos[k] = [])).push([sx, sy, ww]); } fs.writeFileSync(`${FILM}_pos.json`, JSON.stringify(pos)); delete res.film; }
if (res.trace) { console.log(res.trace.join('\n')); delete res.trace; }
for (const [k, f] of Object.entries(res)) { n++; if (f.length) { bad++; console.log(k.padEnd(16), f.join(' ')); for (const c of f) byCourse[c] = (byCourse[c] || 0) + 1; } }
console.log(`${n} kinds, ${bad} fail at least one course`, JSON.stringify(byCourse), errs.length ? 'ERRORS ' + errs.join(' | ') : 'no page errors');
await b.close();
