// How hard each spell hits for its mana and its time, measured on the real player: serve the game first, then
//   PORT=8410 node tools/spell_dps.mjs [level] [int] [spell,spell,...]
// Each spell is cast as fast as the game lets it (the spell key held, the mana kept full) for 12 seconds in a lord's
// practice arena with its lord sent away, at a row of dummies that stand still and never die, of a kind no element is
// weak or strong against: one dummy 120 px in front of him (`one`), then five from 60 to 300 px (`crowd`).
// Prints per spell: casts a second, damage a cast and a second on one and on the crowd, and damage a point of mana
// (crowd). Wards, mends and haste are listed for their casts only (their worth is not damage).
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW);
const PORT = process.env.PORT || 8410, [lvl = '20', int = '20', only = ''] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--no-sandbox'] });
const pg = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = [];
pg.on('pageerror', (e) => errs.push(e.message));
await pg.goto(`http://127.0.0.1:${PORT}/index.html?practice=keep`);
await pg.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 20000 });
await pg.evaluate(() => window.__game.stop());
const rows = await pg.evaluate(async ({ lvl, int, only }) => {
  const IN = await import('/src/input.js'), { SPELLS } = await import('/src/spells.js'), { spawnAt } = await import('/src/enemies.js'), { KINDS } = await import('/src/foes.js'), { FAMILIES } = await import('/src/foes/index.js'), { need } = await import('/src/assets.js'), { G, step } = window.__game;
  let want = {}; IN.force(new Proxy({}, { get: (_, k) => !!want[k] }));
  const s = G.save; s.lvl = +lvl; s.stats = s.stats || {}; for (const k of ['int']) { s.stats[k] = +int; } if (s.base) s.base.int = +int;
  // a kind of the ground that nothing is weak or strong against, that has no armour
  const kind = Object.keys(KINDS).find((k) => { const K = KINDS[k]; return !K.fly && !K.boss && !(K.weak && K.weak.length) && !(K.resist && K.resist.length) && !(K.immune && K.immune.length) && !K.armour && !K.still && !K.shield && K.family; });
  need((FAMILIES[KINDS[kind].family] || {}).atlas || 'foe_' + KINDS[kind].family); await new Promise((r) => setTimeout(r, 1200));
  const out = [], p = G.player, X0 = G.rw * 0.25;
  for (const id of Object.keys(SPELLS)) {
    if (only && !only.split(',').includes(id)) continue;
    const sp = SPELLS[id], r = { id, mp: sp.mp, pow: sp.pow, kind: sp.kind };
    for (const [label, xs] of [['one', [120]], ['crowd', [60, 120, 180, 240, 300]]]) {
      G.enemies.length = 0; G.boss = null; G.shots = []; G.mfx = []; G.castCd = 0; if (G.buffs) for (const k in G.buffs) delete G.buffs[k];
      p.x = X0; p.vx = 0; p.face = 1; want = {}; step(20);
      const dz = xs.map((dx) => { spawnAt(kind, X0 + dx, p.y, 2, { awake: true }); const e = G.enemies[G.enemies.length - 1]; e.hp = e.hpMax = 1e7; e.ax = e.x; return e; });
      s.eq.spell = id; if (!s.spells.includes(id)) s.spells.push(id);
      let casts = 0, spent = 0;
      for (let t = 0; t < 720; t++) {
        s.mp = s.mpMax = 999; s.hp = s.hpMax; p.inv = 30; p.x = X0; p.face = 1;
        for (const e of dz) { e.x = e.ax; e.vx = 0; e.cd = 999; e.hp = Math.max(e.hp, 1e6); e.dead = false; e.dying = false; }
        want = { spell: t % 2 === 0 }; const mp0 = s.mp; step(1); if (s.mp < mp0) { casts++; spent += mp0 - s.mp; }
      }
      want = {}; step(120);   // what is still in the air lands
      const dmg = dz.reduce((a, e) => a + (1e7 - e.hp), 0);
      r[label] = { casts, dmg, spent };
    }
    out.push(r);
  }
  return { kind, out };
}, { lvl, int, only });
console.log(`dummies: ${rows.kind}, level ${lvl}, intellect ${int}`);
console.log('spell'.padEnd(14), 'kind'.padEnd(7), 'mp'.padStart(3), 'pow'.padStart(4), ' casts/s', '  one/cast', ' one/s', ' crowd/cast', ' crowd/s', ' crowd/mp');
for (const r of rows.out) {
  const o = r.one, c = r.crowd, sec = 12;
  console.log(r.id.padEnd(14), r.kind.padEnd(7), String(r.mp).padStart(3), String(r.pow).padStart(4), (o.casts / sec).toFixed(2).padStart(8),
    (o.casts ? o.dmg / o.casts : 0).toFixed(0).padStart(10), (o.dmg / sec).toFixed(0).padStart(6), (c.casts ? c.dmg / c.casts : 0).toFixed(0).padStart(11), (c.dmg / sec).toFixed(0).padStart(8), (c.spent ? c.dmg / c.spent : 0).toFixed(1).padStart(9));
}
if (errs.length) console.log('errors:', errs.slice(0, 3).join(' | ')); else console.log('no console errors');
await b.close();
