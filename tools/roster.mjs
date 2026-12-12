// Roster check for every foe kind and every boss (serve the game first: python3 tools/serve.py <port>):
//   PORT=8410 node tools/roster.mjs <outdir> [families,comma|all] [bosses,comma|all|none]
// Writes <outdir>/sheet_<family>.png (each kind: first frame of every animation, labelled), boss_<area>.png, and
// report.json (per kind: moved, shots fired, killed cleanly, errors). Bosses are fought in their own arena room.
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW);
const [out = '/tmp/roster', famArg = 'all', bossArg = 'all'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const PORT = process.env.PORT || 8410;
// boss rooms from the castle itself
const { ROOMS } = await import(new URL('../src/rooms.js', import.meta.url)); await import(new URL('../src/castle.js', import.meta.url));
const bossRoom = {}; for (const id in ROOMS) { const r = ROOMS[id]; if (r.kind === 'boss' && r.area) bossRoom[r.area] = id; }
bossRoom.road = bossRoom.road || 'road'; bossRoom.hall = bossRoom.hall || 'hall';

const b = await chromium.launch({ args: ['--no-sandbox'] });
const report = { kinds: {}, bosses: {}, pageErrors: [] };
async function open(query) {
  const page = await b.newPage({ viewport: { width: 960, height: 540 } });
  page.on('pageerror', (e) => report.pageErrors.push(query + ': ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') report.pageErrors.push(query + ': ' + m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/index.html?play=new&abil=all&${query}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
  await page.evaluate(() => window.__game.stop());
  return page;
}
const save = (name, url) => writeFileSync(`${out}/${name}.png`, Buffer.from(url.split(',')[1], 'base64'));

// ---- families: sheets and a behaviour pass, in a plain generated room with a long floor
const page = await open('room=cloister_yn');
const fams = await page.evaluate(async () => { const { FAMILIES } = await import('/src/foes/index.js'); return Object.keys(FAMILIES).map((k) => [k, Object.keys(FAMILIES[k].kinds).length]); });
console.log('families:', fams.map(([k, n]) => `${k} ${n}`).join(', '), '| total kinds', fams.reduce((s, [, n]) => s + n, 0));
for (const [fid, n] of fams) {
  if (famArg !== 'all' && !famArg.split(',').includes(fid)) continue;
  if (!n) { console.log(fid, 'no kinds'); continue; }
  const res = await page.evaluate(async (fid) => {
    const { FAMILIES, KINDS } = await import('/src/foes/index.js'); const FO = await import('/src/foes.js'); const AS = await import('/src/assets.js');
    const fam = FAMILIES[fid], atl = FO.atlasOf(fam), G = window.__game.G, p = G.player;
    for (let i = 0; i < 200 && !AS.need(atl); i++) await new Promise((r) => setTimeout(r, 25));
    const A = AS.ART.atlases[atl]; if (!A) return { error: 'atlas ' + atl + ' never loaded' };
    // the sheet
    const kinds = Object.keys(fam.kinds), cell = 2, rows = [];
    let W = 0; for (const k of kinds) { const an = (A.kinds && A.kinds[k]) || {}; let w = 150; for (const a in an) { if (!Array.isArray(an[a] && an[a].frames)) continue; const f = A.frames[an[a].frames[0]]; w += (f ? f.w : 8) * cell + 10; } rows.push([k, an]); W = Math.max(W, w); }
    const RH = kinds.map((k) => { const an = (A.kinds && A.kinds[k]) || {}; let h = 24; for (const a in an) { if (!Array.isArray(an[a] && an[a].frames)) continue; const f = A.frames[an[a].frames[0]]; if (f) h = Math.max(h, f.h * cell + 14); } return h; });
    const c = document.createElement('canvas'); c.width = Math.max(300, W); c.height = RH.reduce((s, h) => s + h, 0) + 4; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    x.fillStyle = '#5a5560'; x.fillRect(0, 0, c.width, c.height); let y = 0; const missing = [];
    rows.forEach(([k, an], i) => { x.fillStyle = i % 2 ? '#4d4853' : '#5a5560'; x.fillRect(0, y, c.width, RH[i]); x.fillStyle = '#fff'; x.font = '11px monospace'; x.fillText(k, 4, y + 12); x.fillStyle = '#ddd'; x.fillText(KINDS[k].name || '', 4, y + 24);
      let cx = 150; if (!Object.keys(an).length) missing.push(k);
      for (const a in an) { if (!Array.isArray(an[a] && an[a].frames)) continue; const f = A.frames[an[a].frames[0]]; if (!f) { missing.push(k + '.' + a); continue; } x.drawImage(A.img, f.x, f.y, f.w, f.h, cx, y + 12, f.w * cell, f.h * cell); x.fillStyle = '#ccc'; x.font = '9px monospace'; x.fillText(a + ' ' + an[a].frames.length, cx, y + 10); cx += f.w * cell + 10; }
      y += RH[i]; });
    const sheet = c.toDataURL();
    // behaviour: each kind alone, then killed
    const out = {};
    for (const k of kinds) {
      const K = KINDS[k], r = { moved: false, shots: 0, killed: false, err: null, refused: false };
      try {
        G.enemies.length = 0; G.foeShots = []; p.hp = p.hpMax = 99999; p.x = 200; p.dead = false;
        const sp = K.spawn || 'edge', ey = sp === 'air' || sp === 'ceiling' ? p.y - 70 : p.y;
        const e = FO.placeFoe({ kind: k, x: p.x + 110, y: ey }, 3); e.placed = true; const x0 = e.x, y0 = e.y; let mx = 0;
        for (let t = 0; t < 240; t++) { window.__game.step(1); mx = Math.max(mx, Math.abs(e.x - x0) + Math.abs(e.y - y0)); r.shots = Math.max(r.shots, (G.foeShots || []).length); p.hp = 99999; }
        r.moved = mx > 2; r.state = e.state; r.anim = e.anim;
        for (let i = 0; i < 6 && !e.dead && !e.dying && e.hp > 0; i++) { const hp = e.hp; FO.hitFoe(e, { dmg: 99999, cls: 'slash', kind: 'sword', hits: new Set() }, p, () => {}); if (e.hp === hp) { r.refused = true; p.x = e.x + 40 * (i % 2 ? 1 : -1); p.face = -Math.sign(p.x - e.x); e.face = p.face; } window.__game.step(20); }
        for (let t = 0; t < 240 && G.enemies.includes(e); t++) window.__game.step(1);
        r.killed = !G.enemies.includes(e);
      } catch (er) { r.err = String(er && er.stack || er).slice(0, 400); }
      out[k] = r;
    }
    G.enemies.length = 0; G.foeShots = [];
    return { sheet, out, missing };
  }, fid);
  if (res.error) { console.log(fid, res.error); report.kinds[fid] = res.error; continue; }
  save('sheet_' + fid, res.sheet); report.kinds[fid] = res.out;
  const bad = Object.entries(res.out).filter(([, r]) => r.err || !r.killed);
  console.log(`${fid}: ${Object.keys(res.out).length} kinds, ${Object.values(res.out).filter((r) => r.moved).length} moved, ${Object.values(res.out).filter((r) => r.shots).length} shoot, ${bad.length} bad${bad.length ? ' (' + bad.map(([k, r]) => k + (r.err ? ':ERR' : ':alive')).join(' ') + ')' : ''}${res.missing.length ? ' | missing art: ' + res.missing.join(' ') : ''}`);
  for (const [k, r] of bad) if (r.err) console.log('   ', k, r.err.split('\n').slice(0, 2).join(' | '));
}
await page.close();

// ---- bosses, each in its own room
const areas = bossArg === 'none' ? [] : bossArg === 'all' ? Object.keys(bossRoom) : bossArg.split(',');
for (const area of areas) {
  const pg = await open(bossRoom[area] ? 'room=' + bossRoom[area] : 'arena=' + area);   // a boss whose land is not built yet: its arena alone
  const res = await pg.evaluate(async (area) => {
    const { BOSSES } = await import('/src/bosses/index.js'); const FO = await import('/src/foes.js'); const AS = await import('/src/assets.js');
    const B = BOSSES[area], G = window.__game.G, p = G.player; if (!B || !B.think) return { skip: 'no boss module' };
    const atl = FO.atlasOf(B); for (let i = 0; i < 200 && !AS.need(atl); i++) await new Promise((r) => setTimeout(r, 25));
    const A = AS.ART.atlases[atl]; if (!A) return { error: 'atlas ' + atl + ' never loaded' };
    // sheet of every animation's frames (all of them, so the critics see the motion)
    const an = (A.kinds && A.kinds[B.id]) || {}; const cell = 1; let W = 0, H = 0, rows = [];
    for (const a in an) { if (!Array.isArray(an[a] && an[a].frames)) continue; let w = 90, h = 0; for (const fn of an[a].frames) { const f = A.frames[fn]; if (f) { w += f.w * cell + 4; h = Math.max(h, f.h * cell); } } rows.push([a, w, h + 14]); W = Math.max(W, w); H += h + 14; }
    const c = document.createElement('canvas'); c.width = Math.max(200, Math.min(4000, W)); c.height = Math.max(40, Math.min(4000, H)); const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#5a5560'; x.fillRect(0, 0, c.width, c.height);
    let y = 0; for (const [a, , h] of rows) { x.fillStyle = '#fff'; x.font = '10px monospace'; x.fillText(a, 4, y + 12); let cx = 90; for (const fn of an[a].frames) { const f = A.frames[fn]; if (!f) continue; x.drawImage(A.img, f.x, f.y, f.w, f.h, cx, y + 12, f.w, f.h); cx += f.w + 4; } y += h; }
    const sheet = c.toDataURL(), r = { anims: Object.keys(an), shots: 0, killed: false, err: null, woke: false, maxShots: 0, adds: 0 };
    try {
      let e = G.enemies.find((z) => z.boss && z.area === area);
      if (!e) { e = FO.spawnBoss(area, p.x + 160, p.y, 3); r.spawnedByTest = true; }
      e.asleep = false; r.woke = true; p.hp = p.hpMax = 99999;
      // let him be struck and keep fighting: the player stands and swings now and then
      for (let t = 0; t < 900; t++) { window.__game.step(1); p.hp = 99999; r.maxShots = Math.max(r.maxShots, (G.foeShots || []).length); r.adds = Math.max(r.adds, G.enemies.filter((z) => !z.boss).length);
        if (t % 90 === 45 && !e.dead) FO.hitFoe(e, { dmg: Math.ceil(e.hpMax / 12), cls: 'slash', kind: 'sword', hits: new Set() }, p, () => {}); }
      r.hpLeft = e.hp + '/' + e.hpMax; r.state = e.state;
      for (let i = 0; i < 12 && !e.dead && !e.dying && e.hp > 0; i++) { FO.hitFoe(e, { dmg: 999999, cls: 'slash', kind: 'sword', hits: new Set() }, p, () => {}); window.__game.step(30); }
      for (let t = 0; t < 600 && G.enemies.includes(e) && !e.dead; t++) window.__game.step(1);
      r.killed = e.dead || !G.enemies.includes(e) || e.hp <= 0;
    } catch (er) { r.err = String(er && er.stack || er).slice(0, 500); }
    return { sheet, r };
  }, area).catch((er) => ({ error: String(er).slice(0, 300) }));
  if (res.skip || res.error) { console.log('boss', area, res.skip || res.error); report.bosses[area] = res.skip || res.error; await pg.close(); continue; }
  save('boss_' + area, res.sheet); report.bosses[area] = res.r;
  // a frame of the fight
  await pg.screenshot({ path: `${out}/fight_${area}.png` });
  console.log(`boss ${area} (${bossRoom[area]}): anims ${res.r.anims.length}, shots≤${res.r.maxShots}, adds≤${res.r.adds}, hp after 900t ${res.r.hpLeft}, killed ${res.r.killed}${res.r.err ? ' ERR ' + res.r.err.split('\n')[0] : ''}`);
  await pg.close();
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
console.log(report.pageErrors.length ? `${report.pageErrors.length} page errors:\n  ` + [...new Set(report.pageErrors)].slice(0, 20).join('\n  ') : 'no console errors');
await b.close();
