// What a lord's opening lets in (src/bosses/openings.js, and the four lords with a hide of their own): node tools/check_openings.mjs [area,...]
// Serve the game first (PORT=<n>, 8410 if not said). In each lord's practice fight, through the game's own hit code: while he is OPEN a blow of
// Straker's own (swung, shot, cast) bites as a blow does and may take his last point; a familiar's, or a burn, does neither. While he is SHUT a
// shot and a spell are turned like anything else. Must report 0 faults. About a minute; two halves can run side by side.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), PORT = process.env.PORT || 8410;
const LEAN = 'procession_17 approach barracks boneyards chainmarket cinder clock dukesrow keep magesrise observatory oubliette ramparts rookeries tanners wharf procession_18 procession_19 procession_20 procession_37 procession_38 procession_39 procession_40'.split(' ');
// the four that weigh a blow for themselves: the state that is their opening, put on them by hand, and one that is not
const OWN = { foundry: ['stuck', 'wait'], mirrors: ['caught', 'wait'], conservatory: ['strain', 'wait'], armoury: ['kneel', 'idle'] };
const areas = process.argv[2] ? process.argv[2].split(',') : [...LEAN, ...Object.keys(OWN)];
const b = await chromium.launch({ args: ['--no-sandbox'] }); let faults = 0;
async function look(area, go = 1) {
  const page = await b.newPage({ viewport: { width: 844, height: 390 } }), errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(`http://127.0.0.1:${PORT}/index.html?practice=${area}&film=0`); await page.waitForFunction(() => window.__game?.G.player && window.__game.G.save, null, { timeout: 60000 }); await page.evaluate(() => window.__game.stop());
  const out = await page.evaluate(async (own) => {
    const { G, step } = window.__game, EN = await import('/src/enemies.js'), FO = await import('/src/foes.js'), IN = await import('/src/input.js'), lord = () => G.boss || G.enemies.find((e) => e.boss);
    const e0 = lord(); for (let i = 0; i < 1500 && !(lord()?.box && !lord().asleep && (own || lord().openT !== undefined) && i > 200); i++) { const e = lord(); IN.force({ right: e && G.player.x < e.x - 170, left: e && G.player.x > e.x + 170 }); G.save.hp = G.save.hpMax; step(1); }
    IN.force({}); const e = lord(), p = G.player, D = 200; if (!e || !e.box) return { bad: 'he never woke' }; void e0;
    const smite = (o) => EN.smite(e, D, p.x, e.box[1] + 20, { cls: 'stab', ...o }), swing = () => FO.hitFoe(e, { id: G.save.equip, cls: 'slash', dmg: D, hits: new Set() }, p, () => {});
    const KIND = { swing, shot: () => smite({ kind: 'ball', hand: true }), spell: () => smite({ soft: true, spell: true }), familiar: () => smite({ soft: true, fam: true }), 'familiar\'s bolt': () => smite({ kind: 'ball', fam: true }), burn: () => smite({ soft: true, quiet: true }) };
    const FLAG = { swing: { id: G.save.equip, cls: 'slash' }, shot: { cls: 'stab', projectile: true }, spell: { cls: 'stab', soft: true, spell: true }, familiar: { cls: 'stab', soft: true, fam: true }, 'familiar\'s bolt': { cls: 'stab', projectile: true, fam: true }, burn: { cls: 'stab', soft: true, quiet: true } };
    // his state is put back after every blow, so each is struck at the same lord at the same moment
    const put = () => { for (const k of Object.keys(e)) if (!(k in was)) delete e[k]; Object.assign(e, was); }; let was;
    const shape = (open) => { if (!own) e.openT = open ? 60 : 0; else if (e.near) e.near.st = own[open ? 0 : 1]; else { e.state = own[open ? 0 : 1]; if ('empty' in e) e.empty = 0; } };
    for (let n = 0; n < 40; n++) {
      was = { ...e }; const bite = (k, open) => { put(); e.hpMax = e.hp = 1e6; shape(open); G.freeze = 0; const h = e.hp; KIND[k](); return h - e.hp; };
      // (in his first shape a lord changes where he would fall: his later ones are tried too)
      const ends = (k) => [0, 2, 3].some((ph) => { put(); if (ph) { if ('ph' in e) e.ph = ph; if ('p2' in e) e.p2 = true; } e.hp = 1; shape(1); let d = false; try { FO.hitFoe(e, { dmg: D, hits: new Set(), ...FLAG[k] }, p, () => { d = true; }); } catch (err) { return false; } return d || !!e.dying || !!e.dead || e.hp <= 0; });
      const max = (k, open) => Math.max(...[0, 0, 0].map(() => bite(k, open))), min = (k, open) => Math.min(...[0, 0, 0].map(() => bite(k, open)));
      const rows = Object.fromEntries(Object.keys(KIND).map((k) => [k, { open: min(k, 1), shut: max(k, 0), ends: ends(k) }])); put();
      if (rows.swing.open > 60 && rows.swing.ends && rows.shot.open && rows.spell.open) return { rows, n }; for (let i = 0; i < 25; i++) { IN.force({ right: p.x < e.x - 150, left: p.x > e.x + 150 }); G.save.hp = G.save.hpMax; step(1); } if (n === 39) return { rows, bad: 'no moment was found when his own blade ends him' };
    }
  }, OWN[area]);
  const say = [], r = out.rows, f = (m) => say.push(m);
  if (r && !out.bad) { for (const k of ['shot', 'spell']) { if (r[k].open < r.swing.open * 0.4) f(`a ${k} bites ${r[k].open} where a swing bites ${r.swing.open}`); if (r[k].shut > r[k].open / 3) f(`a ${k} is not turned while he is shut (${r[k].shut})`); if (!r[k].ends) f(`a ${k} cannot end him`); }
    for (const k of ['familiar', 'familiar\'s bolt', 'burn']) { if (r[k].open > r.shot.open * (OWN[area] ? 0.6 : 1 / 3) && area !== 'armoury') f(`a ${k} bites ${r[k].open} in his opening`); if (r[k].ends && !(OWN[area] && k === 'burn')) f(`a ${k} ended him`); } }   // (on a Castellan's knee a familiar bites whole: src/bosses/armoury.js)
  if (out.bad && go < 3) { await page.close(); return look(area, go + 1); }   // (the fight is left to chance: another one)
  if (out.bad) f(out.bad); if (errs.length) f(errs[0]); faults += say.length;
  console.log(area.padEnd(14), r ? Object.entries(r).map(([k, v]) => `${k} ${v.open}/${v.shut}${v.ends ? ' ends' : ''}`).join('  ') : '', say.length ? '\n   FAULT: ' + say.join('\n   FAULT: ') : ''); await page.close();
}
console.log('open/shut bite of a blow of 200, and whether it may take his last point'); const left = areas.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (left.length) { const a = left.shift(); try { await look(a); } catch (e) { faults++; console.log(a, 'FAULT:', String(e).slice(0, 200)); } } }));
await b.close(); console.log(`${areas.length} lords, ${faults} faults`); process.exit(faults ? 1 : 0);
