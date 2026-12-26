// Foot slip: does a walker's planted foot stay put on the floor while he walks, or does it skate?
// Serve the game first (python3 tools/serve.py 8410), then:
//   PORT=8410 node tools/foot_slip.mjs hero
//   PORT=8410 node tools/foot_slip.mjs lords [area,area,...]          (each lord's practice fight, walking at the hero)
//   PORT=8410 node tools/foot_slip.mjs foes [kind,kind,...|all] [room]  (foes set beside the hero, walking at him)
// Each tick the walker is drawn alone on a blank canvas (the body's own frame, nothing else) and the pixels of its
// soles read off: the opaque columns of the two lowest painted rows at its feet. Each time the frame changes, every
// sole of the frame before is looked for again: a planted foot stands where it stood when that frame began (the art
// steps it back by as much as the body went on). `slip` is the way the nearest sole moved in the world over the frame,
// summed over the walk, divided by the way the body went: 0 is a foot that never slides, 1 is a figure gliding on the
// spot (its feet carried with it), more than 1 is a foot that goes the wrong way. A walk whose frames are held for
// several ticks slides inside each frame and is set back at the next; it is the net over each frame that is counted.
// A frame on which no sole of the one before is within 40 px is the other foot coming down (a switch): not counted.
// Prints a line per walker: frames counted, px a tick, slip, and the worst single frame's slide in px.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW);
const PORT = process.env.PORT || 8410, [what = 'hero', list = '', roomArg = 'cloister_a'] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--no-sandbox'] });
const out = { push: (l) => console.log(l), join: () => '' };

// the meter, set up in the page: meter(subject) is called each tick after a step, subject() gives [x, y, face, draw, key]
const METER = () => {
  const c = document.createElement('canvas'); c.width = 1200; c.height = 700; const x = c.getContext('2d', { willReadFrequently: true });
  const X = 600, Y = 520, M = (window.__meter = {});
  window.__measure = (id, s, moving) => {
    const m = M[id] || (M[id] = { n: 0, way: 0, slide: 0, worst: 0, last: null, key: null, ticks: 0, dist: 0 });
    if (!s || !moving) { m.last = null; m.key = null; return; }
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); s.draw(x, X, Y);
    const d = x.getImageData(0, Y - 12, c.width, 16).data, W = c.width, rows = 16;
    let low = -1; for (let r = rows - 1; r >= 0 && low < 0; r--) for (let i = 0; i < W; i++) if (d[(r * W + i) * 4 + 3] > 0) { low = r; break; }
    if (low < 0) { m.last = null; return; }
    const cols = []; for (let i = 0; i < W; i++) { let on = false; for (let r = Math.max(0, low - 1); r <= low; r++) if (d[(r * W + i) * 4 + 3] > 0) on = true; cols.push(on); }
    const soles = []; let st = -1; for (let i = 0; i <= W; i++) { const on = i < W && cols[i]; if (on && st < 0) st = i; if (!on && st >= 0) { soles.push([st - X, i - 1 - X]); st = -1; } }
    const key = soles.join(',') + '|' + low, wx = soles.map((v) => [v[0] + s.x, v[1] + s.x]);
    m.ticks++;
    if (m.key !== null && key !== m.key && m.last) {
      const way = Math.abs(s.x - m.last.x);
      if (way > 0.5 && s.face === m.last.face) {
        let best = 1e9; for (const a of m.last.wx) for (const b2 of wx) best = Math.min(best, Math.abs(a[0] - b2[0]), Math.abs(a[1] - b2[1]));   // held by its heel or by its toe: a foot rolls, and two boots may meet in one sole
        if (best > 40) m.sw = (m.sw || 0) + 1;   // the other foot came down: no sole of the frame before is still on the floor
        else { m.n++; m.way += way; m.slide += best; m.worst = Math.max(m.worst, best); }
      }
      m.last = { x: s.x, face: s.face, wx };
    } else if (!m.last) m.last = { x: s.x, face: s.face, wx };
    m.key = key;
  };
};

async function page(url) {
  const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = [];
  pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto(`http://127.0.0.1:${PORT}/index.html?${url}`);
  await pg.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 20000 });
  await pg.evaluate(() => window.__game.stop());
  await pg.evaluate(METER);
  pg.errs = errs; return pg;
}
const report = (rows) => { for (const [id, m] of rows) { if (!m || m.n < 6) continue;
  const r = m.slide / m.way; out.push(`${id.padEnd(22)} frames ${String(m.n).padStart(4)} (+${m.sw || 0} switches)  ${(m.way / m.n).toFixed(1).padStart(5)} px a frame  slip ${r.toFixed(2)}  worst ${m.worst.toFixed(1)} px${r > 0.35 ? '  << SKATES' : ''}`); } };

if (what === 'hero') {
  const pg = await page(`practice=${roomArg === 'cloister_a' ? 'keep' : roomArg}`);   // a lord's arena, its lord sent away: a long flat floor
  const r = await pg.evaluate(async () => {
    const IN = await import('/src/input.js'), { drawPlayer } = await import('/src/player.js'), { G, step } = window.__game;
    let want = {}; IN.force(new Proxy({}, { get: (_, k) => !!want[k] }));
    const s = () => { const p = G.player; return { x: p.x, face: p.face, draw: (ctx, X, Y) => drawPlayer(ctx, p.x - X, p.y - Y) }; };
    for (const [dir, x0] of [['right', 0.2], ['left', 0.8], ['right', 0.2], ['left', 0.8]]) {
      G.enemies.length = 0; G.boss = null; const p = G.player; p.x = G.rw * x0; p.vx = 0; want = {}; step(30); window.__measure('hero ' + dir, null, false);
      for (let t = 0; t < 200; t++) { want = { [dir]: true }; G.enemies.length = 0; step(1); window.__measure('hero ' + dir, s(), p.onGround && Math.abs(p.vx) > 0.5 && /run/.test(p.anim || '')); }
    }
    return Object.entries(window.__meter);
  });
  report(r); if (pg.errs.length) out.push('errors: ' + pg.errs.join(' | '));
} else if (what === 'lords') {
  const { roster } = await import('../src/bosses/covenant.js').catch(() => ({ roster: [] }));
  const areas = list ? list.split(',') : ['cloister', 'undercroft', 'chapel', 'stacks', 'lab', 'aqueduct', 'ossuary', 'armoury', 'conservatory', 'menagerie', 'mirrors', 'foundry', 'clock', 'observatory', 'ramparts', 'oubliette', 'keep', 'spire', 'cinder', 'road', 'barracks', 'boneyards', 'chainmarket', 'dukesrow', 'magesrise', 'rookeries', 'tanners', 'wharf', 'approach'];
  for (const a of areas) {
    let pg; try { pg = await page(`practice=${a}`); } catch (e) { out.push(`${a}: no practice fight`); continue; }
    const r = await pg.evaluate(async (a) => {
      const { F } = await import('/src/foes.js'), { G, step } = window.__game;
      const lord = () => G.boss || G.enemies.find((e) => e.boss);
      const WALK = /^(walk|run|stalk|stride|pace|crawl|chase|advance|march|prowl|lumber|drift|creep|move|go)$/;
      let lx = null; for (let i = 0; i < 60; i++) { step(6); await new Promise((r) => setTimeout(r, 30)); }   // (his pictures come in while the browser has a moment)
      for (let t = 0; t < 60 * 50; t++) {
        const p = G.player; G.save.hp = G.save.hpMax; p.inv = 30;
        const e = lord(); if (e && e.dist === undefined) { /* nothing */ }
        if (e && t % 300 === 0) { p.x = e.x + (p.x < e.x ? -1 : 1) * 260; }   // keep him off, so the lord walks at him
        if (e && Math.abs(e.x - p.x) < 90) p.x = Math.max(60, Math.min(G.rw - 60, e.x + (e.x < G.rw / 2 ? 1 : -1) * 300));
        step(1);
        const L = lord(); if (!L) continue;
        const moving = lx !== null && Math.abs(L.x - lx) > 0.2 && Math.abs(L.y - (L.ly ?? L.y)) < 0.5 && !L.dying; lx = L.x; L.ly = L.y;
        window.__measure(a + ' ' + (L.anim || ''), { x: L.x, face: L.face, draw: (ctx, X, Y) => { const an = F.an(L), i = F.frame(L); if (!an) return; for (const n of [an.frames[i], ...((an.more && an.more[i]) || [])]) if (n) F.drawFrame(ctx, L, n, X, Y, L.face < 0); } }, moving);
      }
      return Object.entries(window.__meter);
    }, a);
    report(r); if (pg.errs.length) out.push(`${a} errors: ` + pg.errs.slice(0, 2).join(' | '));
    await pg.close();
  }
} else {
  const pg0 = await page(`play=new&room=${roomArg}`);
  let kinds = list && list !== 'all' ? list.split(',') : await pg0.evaluate(async () => { const { KINDS } = await import('/src/foes.js'); return Object.keys(KINDS).filter((k) => !KINDS[k].fly && !KINDS[k].boss && !KINDS[k].still); });
  await pg0.close();
  for (let i = 0; i < kinds.length; i += 6) {
    const batch = kinds.slice(i, i + 6), pg = await page(`play=new&room=${roomArg}`);
    const r = await pg.evaluate(async (batch) => {
      const { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need, isLazy } = await import('/src/assets.js'), { KINDS, F } = await import('/src/foes.js'), { FAMILIES } = await import('/src/foes/index.js'), { G, step } = window.__game;
      step(20); const p = G.player;
      for (const k of batch) if (isLazy('foe_rd_' + k)) need('foe_rd_' + k); else if (KINDS[k]) need((FAMILIES[KINDS[k].family] || {}).atlas || 'foe_' + KINDS[k].family);
      await new Promise((r) => setTimeout(r, 1500));
      const res = {};
      for (const k of batch) {
        G.enemies.length = 0;
        const x = p.x > 280 ? p.x - 220 : Math.min(G.rw - 40, p.x + 220), y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y;
        let e; try { e = spawnAt(k, x, y, 2, { awake: true }); } catch (err) { continue; }
        e = G.enemies[G.enemies.length - 1]; if (!e) continue;
        let lx = null, went = -99; const hx = p.x;
        for (let t = 0; t < 360; t++) {
          G.save.hp = G.save.hpMax; p.inv = 30; p.x = hx;
          step(1); if (e.dead || e.dying) break;
          if (lx !== null && Math.abs(e.x - lx) > 0.2) went = t;   // (a knight goes on by a whole step as its frame turns, and stands between: it is walking still)
          const moving = t - went < 9 && Math.abs(e.y - (e.ly ?? e.y)) < 0.5 && (e.ground ?? true); lx = e.x; e.ly = e.y;
          window.__measure(k + ' ' + (e.anim || e.state), { x: e.x, face: e.face, draw: (ctx, X, Y) => F.drawAnim(ctx, e, X, Y) }, moving);
        }
      }
      return Object.entries(window.__meter);
    }, batch);
    report(r); if (pg.errs.length) out.push(`${batch} errors: ` + pg.errs.slice(0, 2).join(' | '));
    await pg.close();
  }
}
await b.close();
