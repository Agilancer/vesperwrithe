// Balance bots for the lords (docs/BOSS_OVERHAUL.md: "a careless masher dies, a reader wins in 1.5 to 4 minutes").
// Serve the game first (python3 tools/serve.py <port>), then:
//   PORT=8410 node tools/lord_bots.mjs <area,area|...> [bots] [seeds] [seconds]
// bots: masher, hopper, parkL, parkR, idle, reader (default all), seeds: how many fights each (default 3), seconds: the
// longest fight (default 150); SEED0=<n> starts at that seed, WEAPON=<id> puts that arm in his hand. Each fight is the practice fight (`?practice=<area>`: the lord's room, the hero of its
// depth with a sword of that tier, no draughts drunk) played by a bot through the game's own input (`force` in
// src/input.js, read every tick):
//   masher  walks up to him and strikes as fast as the game takes it, never dodges
//   hopper  the same, jumping all the while
//   parkL / parkR  wakes him, then stands at the foot of the left / right wall and strikes whenever he is in reach (or always)
//   archer  with WEAPON=<a bow, a crossbow, a pistol or a thrown arm>: stands off from 130 to 230 px, looses all the while and hops what comes low
//   idle    walks in to 200 px of him and stands there
//   reader  keeps out of his reach while he is shut, comes in and strikes while he is OPEN (`e.openT` > 0, the glint), jumps
//           what comes along the floor at him, and strikes what a lord marks for it (`e.cue`: a world point a lord's
//           module may set to the thing he should strike now, its own mechanic: a weight, a moon, a ladle (`[x, y, side?]`: side, the
//           side of it to strike from); it goes for it
//           while the lord is well clear of it, or open, or the lord says it is safe: `e.cueSafe`)
//   ghost   the reader, who cannot die: how long the fight takes when every opening is used, and how many times over
//           his life he took doing it (a crude reader; it reads no tells but the glint, so read that figure as a ceiling)
//   ram     the masher, who cannot die: the lord's life in seconds of plain mashing (`took` over 1 of his life: a careless masher dies)
// Prints, per fight: won, died or left (went out by a door), the seconds, the lord's life left, the hero's largest single loss and his life.
import { createRequire } from 'node:module';
import { existsSync } from 'fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW);
const [areaArg = 'clock', botArg = 'masher,hopper,parkL,parkR,idle,reader', seedArg = '3', secArg = '150'] = process.argv.slice(2);
const TRACE = !!process.env.TRACE, LOG = !!process.env.LOG || TRACE, PORT = process.env.PORT || 8410, SEEDS = +seedArg, TICKS = +secArg * 60;
// how each lord is read, where the plain stand-off does not do: `behind` stands that far behind his back between moves; `stand` [least, most] is
// how far off he is waited out (the Gaoler's lantern lands at just the plain distance: he is waited out in under it; the Hound's steeple reaches past it: from beyond)
const READ = { oubliette: { stand: [94, 114] }, procession_18: { stand: [196, 232] }, procession_19: { stand: [186, 224] }, procession_20: { stand: [150, 190] }, procession_37: { stand: [150, 190] }, procession_38: { stand: [150, 190] }, procession_39: { stand: [150, 190] }, procession_40: { stand: [100, 150] } };
const b = await chromium.launch({ args: ['--no-sandbox'] });

async function fight(area, bot, seed) {
  const page = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await page.addInitScript((seed) => {   // a seeded Math.random, so a fight can be played again
    let s = (seed * 2654435761) >>> 0 || 1; Math.random = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }, seed + 1);
  await page.goto(`http://127.0.0.1:${PORT}/index.html?practice=${area}&film=0${process.env.WEAPON ? '&weapon=' + process.env.WEAPON : ''}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 60000 });
  await page.evaluate(() => window.__game.stop());
  const res = await page.evaluate(async ({ bot, TICKS, LOG, R, TRACE }) => {
    const IN = await import('/src/input.js'), { G, step } = window.__game;
    const lord = () => G.boss || G.enemies.find((e) => e.boss);
    const st = { t: 0, big: 0, hp0: 0, log: [], into: {}, dmg: {} }; let want = {}, last = -1;
    const think = () => {
      if (last === G.tick) return; last = G.tick; want = {};
      const p = G.player, e = lord(); if (!p || !e || p.dead) return;
      const dx = e.x - p.x, ad = Math.abs(dx), t = G.tick, toward = dx > 0 ? 'right' : 'left', away = dx > 0 ? 'left' : 'right';
      const reach = (e.box ? e.box[2] / 2 : 30) + 34;
      const strike = () => { if ((p.face || 1) !== Math.sign(dx) && ad > 24 && /^(ram|masher|hopper)$/.test(bot)) return; if (t & 1) want.attack = true; };   // (he who never lets the button go never turns round: a lord who has gone past him was struck at behind his back for the rest of the fight)
      const face = () => { if ((p.face || p.dir || 1) !== Math.sign(dx) && ad > 4) want[toward] = true; };
      const near = (x, y) => Math.abs(x - p.x) < 60 && Math.abs(y - (p.y - 20)) < 50;
      const shots = (G.foeShots || []).concat(G.shots || []).filter((s) => s && !s.mine && !s.friendly && near(s.x, s.y));
      switch (bot) {
        case 'ram': case 'masher': if (ad > reach - 10) want[toward] = true; else face(); if (ad < reach + 30) strike(); break;
        case 'hopper': if (ad > reach - 10) want[toward] = true; else face(); if (ad < reach + 30) strike(); if (p.onGround && t % 20 < 2) want.jump = true; break;
        case 'parkL': case 'parkR': {
          const wx = bot === 'parkL' ? 40 : G.rw - 40;
          if (!st.woke && ad > 200) want[toward] = true;   // first near enough to wake him
          else if ((st.woke = 1) && Math.abs(p.x - wx) > 10) want[p.x < wx ? 'right' : 'left'] = true; else { face(); if (ad < reach + 40) strike(); }
          break;
        }
        case 'archer': {   // for a bow, a pistol or a thrown arm (WEAPON=<id>): stands off at the length of a room's third and looses all the while, hopping what comes low
          if (ad > 230) want[toward] = true; else if (ad < 130 && p.x > 60 && p.x < G.rw - 60) want[away] = true; else { face(); if (t % 6 < 2) want.attack = true; }
          if ((shots.length || (e.tell > 0 && ad < 150)) && p.onGround) want.jump = true; break;
        }
        case 'idle': if (!st.idleAt && ad > 200) want[toward] = true; else st.idleAt = 1; break;
        case 'ghost': case 'reader': {
          const open = e.openT > 10 || e.exposed || e.open || e.stun > 0, cue = e.cue;
          if (cue && (Math.abs(cue[0] - e.x) > 110 || open || e.cueSafe)) { const cx = cue[0] + (cue[2] || 0) * 16 - p.x; if (Math.abs(cx) > 10) want[cx > 0 ? 'right' : 'left'] = true; else { if (cue[2] && (p.face || 1) !== -cue[2]) want[cue[2] > 0 ? 'left' : 'right'] = true; if (cue[1] < p.y - 50 && p.onGround) want.jump = true; strike(); } }
          else if (open) { if (ad > reach - 14) want[toward] = true; else { face(); strike(); } }
          else if (R.behind) { const bx = e.x - (e.face || 1) * R.behind, d = bx - p.x; if (Math.abs(d) > 12) want[d > 0 ? 'right' : 'left'] = true; }
          else if (ad > (R.stand ? R.stand[1] : 175)) want[toward] = true;
          else if (ad < (R.stand ? R.stand[0] : 125)) { want[away] = true; if (p.x < 40 || p.x > G.rw - 40) { want.dash = true; want[toward] = true; } }
          if (shots.length && p.onGround) want.jump = true;
          if (e.tell > 0 && ad < 120 && p.onGround && !open) want.jump = true;
          break;
        }
      }
      // whoever walks at a pit of fire jumps it, and whoever is in one jumps out (they used to stand in it till they died)
      if ((want.left || want.right) && (p.onGround || p.vy < 0) && ((G.room && G.room.liquids) || []).some((l) => l.kind === 'lava' && Math.abs(l.y0 * 16 - p.y) < 40 && p.x > l.x0 * 16 - 24 && p.x < (l.x1 + 1) * 16 + 24 && (p.y > l.y0 * 16 + 4 || (want.right ? p.x < l.x0 * 16 : p.x > (l.x1 + 1) * 16) || !p.onGround))) want.jump = true;
    };
    const proxy = new Proxy({}, { get: (_, a) => { think(); return !!want[a]; } });
    IN.force(proxy);
    st.hp0 = G.save.hp; let hp = G.save.hp, end = '', here = G.room.id;
    for (let i = 0; i < TICKS; i++) {
      if (i % 30 === 0) await new Promise((r) => setTimeout(r, i ? 2 : 900));   // (his pictures come in while the browser has a moment: a lord may be made of several packs)
      step(1);
      const e = lord(); if (e && e.shk) st.shk = Math.max(st.shk || 0, e.shk.n);
      if (G.save.hp < hp) { st.big = Math.max(st.big, hp - G.save.hp); if (LOG) st.log.push(`${(i / 60).toFixed(1)}s -${hp - G.save.hp} ${e ? e.anim + '/' + e.state : ''} dx ${e ? Math.round(G.player.x - e.x) : ''} dy ${e ? Math.round(G.player.y - e.y) : ''}${G.player.onGround ? '' : ' air'}`); } hp = G.save.hp;
      if (bot === 'ghost' || bot === 'ram') { if (G.save.hp < G.save.hpMax / 2) { st.taken = (st.taken || 0) + G.save.hpMax - G.save.hp; G.save.hp = hp = G.save.hpMax; } }
      else if (G.player.dead || G.save.hp <= 0) { end = 'died'; st.t = i; break; }
      if (!e && G.room.id !== here) { end = 'left'; st.t = i; break; }   // (out by a door: nobody has won)
      if (!e || e.dead || e.dying || e.state === 'death') { end = 'won'; st.t = i; break; }
      st.t = i;
      if (TRACE && e && i % 15 === 0) st.log.push(`${i} ${e.st || e.state} o${e.openT | 0} dx${Math.round(e.x - G.player.x)} dy${Math.round(e.y - G.player.y)} ${Object.keys(want).join('')}${e.cue ? ' cue' : ''}`);
      if (LOG && e) { const k = e.st || e.state; if (st.lh !== undefined && e.hp < st.lh) st.dmg[k] = (st.dmg[k] || 0) + st.lh - e.hp; st.lh = e.hp; if (k !== st.ls) { st.ls = k; st.into[k] = (st.into[k] || 0) + 1; } }
    }
    const e = lord();
    return { shk: st.shk || 0, end: end || 'time', s: Math.round(st.t / 6) / 10, lord: e && !e.dead ? Math.round(100 * Math.max(0, e.hp) / e.hpMax) : 0, big: st.big, hpMax: G.save.hpMax, lvl: G.save.lvl, log: st.log.concat(['states ' + JSON.stringify(st.into) + ' dmg ' + JSON.stringify(st.dmg) + ' of ' + (lord() || {}).hpMax]), taken: Math.round(((st.taken || 0) + G.save.hpMax - G.save.hp) / G.save.hpMax * 10) / 10 };
  }, { bot, TICKS, LOG, R: READ[area] || {}, TRACE });
  await page.close();
  return { ...res, errs };
}

for (const area of areaArg.split(',')) {
  for (const bot of botArg.split(',')) {
    const rows = [];
    for (let s = +(process.env.SEED0 || 0); s < SEEDS; s++) rows.push(await fight(area, bot, s));
    if (LOG) rows.forEach((r, i) => console.log(`  ${bot} #${i}: ` + r.log.join(' | ')));
    const won = rows.filter((r) => r.end === 'won').length;
    console.log(`${area.padEnd(12)} ${bot.padEnd(7)} won ${won}/${rows.length}  ` + rows.map((r) => `${r.end} ${r.s}s lord ${r.lord}% big ${r.big}/${r.hpMax}${r.shk ? ` staggered ${r.shk}` : ''}` + (bot === 'ghost' || bot === 'ram' ? ` took ${r.taken}x life` : '')).join(' | ') + (rows.some((r) => r.errs.length) ? '  ERR ' + rows.flatMap((r) => r.errs).slice(0, 2).join(' ; ') : ''));
  }
}
await b.close();
