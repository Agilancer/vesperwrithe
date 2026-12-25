// The scenarios played by a small bot (src/scenario.js, src/scengames.js, src/scenbook.js). Serve the game first, then:
//   node tools/scen_play.mjs <kind|all|new|old|kind@room,...> [win|lose|both]      (PORT=<n> for a server other than 8410)
// Each kind is begun in the first room that holds it (or the room named), with the hero of that room's depth, and played
// through the game's own keys: once to win it (he cannot die: what he lost doing it is printed as a share of his life) and
// once to lose it, by doing nothing or the wrong thing; a kind with no loss of its own is lost by dying. It passes if the
// end that was wanted came inside its time, the doors stood open after it, nothing came out within 150 px of him (less the few he may walk in that tick), and the
// console kept quiet. The bot cannot climb: a thing on another floor it is set down beside, and how often is printed
// (lifts); that he can get there by himself is for tools/check_scen.mjs. SHOTS=<dir> [EVERY=<ticks>] takes pictures as it goes,
// PHONE=1 plays on a phone's screen.
// The bot fights like a man who only strikes, so a win may take it three tries (tries); a fault is a kind it never wins.
// Exits 1 if any run failed.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync), PORT = process.env.PORT || 8410, SHOTS = process.env.SHOTS, EVERY = +(process.env.EVERY || 240);
const [what = 'all', ends = 'both'] = process.argv.slice(2);
await import('./_headless.mjs'); const { ROOMS } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js');
const OLD = ['ambush', 'vigil', 'snuff', 'hunt', 'kindle', 'toll', 'ward', 'nests', 'sigils', 'flight'], NEW = ['duel', 'procession', 'keystone', 'souls', 'tide', 'lost', 'shadow', 'wager', 'thief', 'dance', 'breath', 'volley'];
const first = {}; for (const r of Object.values(ROOMS)) { try { r.at(0, 0); } catch (e) { continue; } if (r.scen && !first[r.scen.type]) first[r.scen.type] = r.id; }
const jobs = (what === 'all' ? [...OLD, ...NEW] : what === 'new' ? NEW : what === 'old' ? OLD : what.split(',')).map((k) => { const [kind, room] = k.split('@'); return { kind: room ? ROOMS[room].scen.type : kind, room: room || first[kind] }; });
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
let bad = 0;

// what runs in the page: the bot, called for `n` ticks at a time; it returns how things stand
async function drive({ n, end, kind }) {
  const { G, step } = window.__game, W = window, KEYS = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', attack: 'KeyJ' };
  if (!W.bot) {
    const [P, S, M, C, X] = await Promise.all([import('/src/practice.js'), import('/src/state.js'), import('/src/magic.js'), import('/src/castle.js'), import('/src/world.js')]), R = await import('/src/rooms.js'), s = G.save, lv = C.roomLv(G.room), tier = M.tierAt(lv);
    while (s.lvl < S.roadLevel(lv)) S.raise(s); s.hpMax += S.VESSEL.life * Math.round(0.6 * P.vesselsBy(lv)); s.hp = s.hpMax;
    const arm = Object.entries(S.WEAPONS).filter(([, w]) => w.tier != null && w.type === 'sword').sort((a, c) => Math.abs(a[1].tier - tier) - Math.abs(c[1].tier - tier))[0][0]; M.grant(arm, true); M.equip('weapon', arm);
    W.bot = { key: {}, lifts: 0, lost: 0, near: [], seen: new Set(G.enemies), stuck: 0, x: 0, floorAt: X.floorAt, solid: X.solid, T: R.T, end0: null, t: 0, log: [] };
  }
  const B = W.bot, press = (w) => { for (const k in KEYS) if (!!w[k] !== !!B.key[k]) { B.key[k] = !!w[k]; dispatchEvent(new KeyboardEvent(w[k] ? 'keydown' : 'keyup', { code: KEYS[k], bubbles: true })); } };
  const gone = (e) => !e || e.dead || e.dying || e.state === 'death' || !G.enemies.includes(e);
  const lift = (x, y) => { const p = G.player, f = B.floorAt(x, y - 20, y + 60) ?? y; p.x = x; p.y = f; p.vx = p.vy = 0; p.onGround = true; B.lifts++; B.stuck = 0; };
  const go = (w, x, y, near = 6) => {   // walks there: jumps what is in the way, and is set down there if it is on another floor or he gets nowhere
    const p = G.player, dx = x - p.x, s = Math.sign(dx); if (y !== undefined && p.onGround && Math.abs(p.y - y) > 40) B.off = (B.off || 0) + 1; else B.off = 0; if (B.off > 40) { lift(x - s * 14, y); B.off = 0; return false; }
    if (Math.abs(dx) <= near) { B.stuck = 0; return true; } w[s > 0 ? 'right' : 'left'] = true; if (Math.abs(p.x - B.x) < 0.5) B.stuck++; else B.stuck = 0; B.x = p.x; if (B.stuck > 60) { lift(x - s * 14, y ?? p.y); return false; }
    const tx = (p.x + s * 16) / 16, pit = (G.room.gins || []).some((g) => /spikes|stakes/.test(g.k) && tx > g.x0 - 0.3 && tx < g.x1 + 1.3 && Math.abs(g.y * 16 - p.y) < 40); if (p.onGround && !(B.hop > 0) && (B.stuck > 3 || pit || B.floorAt(p.x + s * 16, p.y - 20, p.y + 30) === null)) B.hop = 17; if (B.hop > 0) { B.hop--; w.jump = B.hop < 15; } return false;
  };
  const face = (w, x) => { const p = G.player, s = Math.sign(x - p.x) || 1; if (p.face !== s) w[s > 0 ? 'right' : 'left'] = true; }, hit = (w) => { if (B.t % 4 < 2) w.attack = true; };
  const fight = (w, e, reach = 38) => { if (gone(e)) return; const p = G.player, ex = e.x - Math.sign(e.x - p.x) * 4; if (e.ground === false || (e.y < p.y - 40)) { if (go(w, ex, undefined, 26)) { face(w, e.x); if (e.y < p.y - 30 && B.t % 60 < 14) w.jump = true; hit(w); if (B.t % 500 > 480) lift(e.x - 20, e.y + 20); } return; } if (go(w, ex, e.y, reach)) { face(w, e.x); hit(w); } };
  const close = (L) => L.filter((e) => !gone(e)).sort((a, c) => Math.abs(a.x - G.player.x) + Math.abs(a.y - G.player.y) * 2 - Math.abs(c.x - G.player.x) - Math.abs(c.y - G.player.y) * 2)[0];
  const work = (w, o, y = o.y) => { if (go(w, o.x - Math.sign(o.x - G.player.x) * 20, y, 12)) { face(w, o.x); hit(w); } };
  const objs = (k) => (G.sobj || []).filter((o) => o.k === k);
  const WIN = {
    ambush: (w, S) => fight(w, S.cap || close(S.foes)),
    vigil: (w, S) => { const e = close(S.foes), p = G.player; if (e && Math.abs(e.x - S.lamp.x) < S.r + 10 && Math.abs(e.y - p.y) < 60) fight(w, e); else go(w, S.lamp.x, S.lamp.y, 14); },
    snuff: (w, S) => { const L = S.all.filter((c) => !c.broken), c = close(L.map((q) => ({ ...q, o: q }))) || null, p = G.player, f = S.flame; if (f && Math.abs(f.x - p.x) < 60 && Math.abs(f.y - p.y + 30) < 60) { face(w, f.x); hit(w); return; } { const e = close(S.foes); if (e && Math.abs(e.x - p.x) < 64 && Math.abs(e.y - p.y) < 40 && B.t % 200 < 150) return fight(w, e); } const q = L.sort((a, z) => Math.abs(a.x - p.x) + Math.abs(a.y - p.y) * 2 - Math.abs(z.x - p.x) - Math.abs(z.y - p.y) * 2)[0]; if (q) work(w, q); },
    hunt: (w, S) => fight(w, S.mark),
    kindle: (w, S) => { const p = G.player, f = G.ents.filter((e) => e.type === 'brazier' && e.kindle && e.cold).sort((a, z) => Math.abs(a.x - p.x) + Math.abs(a.y - p.y) - Math.abs(z.x - p.x) - Math.abs(z.y - p.y))[0]; const e = close(S.foes); if (e && Math.abs(e.x - p.x) < 100 && Math.abs(e.y - p.y) < 40) return fight(w, e); if (f && go(w, f.x, f.y, 8)) w.up = true; },
    toll: (w, S) => { if (S.late) return fight(w, close(S.foes)); const q = objs('bell').filter((o) => !o.rung)[0]; if (q) { const y = B.floorAt(q.x, q.y - 4, q.y + 200) ?? q.y; if (go(w, q.x, y, 10)) { if (q.top && B.t % 40 < 16) w.jump = true; hit(w); } } },
    ward: (w, S) => { const k = S.keep, e = S.foes.filter((q) => !gone(q)).sort((a, z) => Math.abs(a.x - k.x) - Math.abs(z.x - k.x))[0]; if (e) fight(w, e); else if (go(w, k.x, k.y, 10) && k.hp < k.max) w.up = true; },
    nests: (w, S) => { const q = objs('nest').filter((o) => !o.broken).sort((a, z) => (z.age || 0) - (a.age || 0))[0]; if (q) work(w, q); else fight(w, S.last); },
    sigils: (w, S) => { if (objs('stone').some((o) => !o.broken)) { if (S.lit) work(w, S.lit); } else fight(w, S.mark); },
    flight: (w, S) => { if (S.late) fight(w, close(S.foes)); else if (S.goal) go(w, S.goal.x, undefined, 6) && go(w, S.goal.x, S.goal.y); },
    duel: (w, S) => { if (S.kneel) { if (go(w, S.mark.x - 24, S.mark.y, 8) && S.kneel > 40) w.up = B.t % 8 < 4; } else {   // he gives ground to a blow that is coming, leaps a charge, and strikes when it is spent
      const m = S.mark, p = G.player; if (gone(m)) return; const dx = p.x - m.x, ad = Math.abs(dx), s = Math.sign(dx) || 1; if (m.tg) B.hot = m.anim; else if (B.hot !== m.anim) B.hot = null;
      const calm = !m.tg && (B.hot === m.anim || /^(idle|walk|back|hurt|run|recover|land)$/.test(m.anim));   // (hot: the blow has gone by, and he is still at the end of it)
      if (calm || B.t % 300 > 190) { fight(w, m); if (m.mv && ad > 60) w.attack = false; } else if (/charge|dash|lunge|rush/.test(m.anim)) { if (ad < 96) B.hop = 20; if (B.hop > 0) { B.hop--; w.jump = true; } w[s > 0 ? 'left' : 'right'] = true; }
      else if (ad < 94) { if (B.solid(p.x + s * 40, p.y - 30)) { if (ad < 80) w.jump = true; w[s > 0 ? 'left' : 'right'] = true; } else w[s > 0 ? 'right' : 'left'] = true; }
    } },
    procession: (w, S) => fight(w, S.turned || close(S.bier.men)),
    keystone: (w, S) => { const q = S.took ? S.goal : S.prize; go(w, q.x, q.y, 4); },
    souls: (w, S) => { const p = G.player, e = close(S.foes); if (e && Math.abs(e.x - p.x) < 70 && Math.abs(e.y - p.y) < 50 && B.t % 160 < 50) return fight(w, e); const has = S.L.filter((q) => q.st === 1).length, now = has + S.home * 10; if (now !== B.now) { B.now = now; B.since = B.t; } const idle = B.t - B.since > 240, L = S.L.filter((q) => q.st === 0).sort((a, z) => Math.abs(a.x - p.x) + Math.abs(a.y - p.y) - Math.abs(z.x - p.x) - Math.abs(z.y - p.y))[0]; if (has >= 2 || (has && !L)) go(w, S.lamp.x, S.lamp.y, 6); else if (L && idle) { lift(L.x - 10, B.floorAt(L.x, L.y, L.y + 140) ?? L.y); B.since = B.t; } else if (L && go(w, L.x, B.floorAt(L.x, L.y, L.y + 140) ?? undefined, 8) && B.t % 50 < 18) w.jump = true; },
    tide: (w, S) => { if (S.t > 200 && go(w, S.wheel.x, S.wheel.y, 8)) w.up = true; },
    lost: (w, S) => { const s = S.soul, p = G.player, e = close(S.foes.filter((q) => Math.abs(q.x - s.x) < 230)); if (!s.with) go(w, s.x, s.y, 8); else if (e) fight(w, e); else if (Math.abs(p.x - s.x) < 170) go(w, S.goal.x, undefined, 6); },
    shadow: (w, S) => { const p = G.player, g = S.G.filter((q) => q.hp > 0).sort((a, z) => Math.abs(a.x - p.x) - Math.abs(z.x - p.x))[0]; if (!g) return; const d = S.dark; if (d && Math.abs(d.x - p.x) < 58 && Math.abs(d.y - p.y) < 50 && B.away === undefined) { B.away = 34; B.dir = Math.sign(d.x - p.x) || 1; } if (B.away > 0) { B.away--; w.jump = B.away > 14; w[B.dir > 0 ? 'right' : 'left'] = true; if (!B.away) B.away = undefined; return; } work(w, g); },
    wager: (w, S) => { const spot = (i) => S.mid + (S.at[i] - 1) * 54; if (S.st === 'meet') go(w, S.mid, S.y, 20); else if (S.st === 'pick') { if (go(w, spot(S.win), S.y, 6)) w.up = B.t % 8 < 4; } else if (S.st === 'offer' && go(w, S.mid, S.y, 10)) w.up = B.t % 8 < 4; },
    thief: (w, S) => { const p = G.player, m = S.mark; if (gone(m)) return; const ad = Math.abs(m.x - p.x); if (ad < 54) { face(w, m.x); hit(w); if (m.y < p.y - 24) w.jump = B.t % 30 < 12; } if (ad > 26) go(w, m.x, undefined, 8); },
    dance: (w, S) => fight(w, close(S.foes)),
    breath: (w, S) => { if (S.live) work(w, S.live); },
    volley: (w, S) => { const p = G.player; let q = null; for (const o of S.B) { const d = (p.x - o.x) * Math.sign(o.vx); if (d > -10 && d < 92 && (!q || d < q.d)) q = { d, high: o.high }; } if (q && q.high) w.down = true; else if (q && q.d < 62) w.jump = true; else if (Math.abs(p.x - (S.lo + S.hi) / 2) > 40) go(w, (S.lo + S.hi) / 2, S.y, 10); },
  };
  const LOSE = {   // the ones that are not lost by standing still
    keystone: (w, S) => { if (!S.took) WIN.keystone(w, S); }, lost: (w, S) => { if (!S.soul.with) WIN.lost(w, S); }, breath: (w, S) => { const f = S.F.find((q) => !q.dead && q !== S.live); if (f) work(w, f); },
    wager: (w, S) => { if (S.st !== 'pick') return WIN.wager(w, S); if (go(w, S.mid + (S.at[(S.win + 1) % 3] - 1) * 54, S.y, 6)) w.up = B.t % 8 < 4; }, vigil: (w, S) => { if (Math.abs(G.player.x - S.lamp.x) < S.r + 60) go(w, S.lamp.x + (S.lamp.x > G.rw / 2 ? -1 : 1) * 260, undefined, 8); },
    kindle: (w, S) => { const e = close(S.foes); if (e) go(w, e.x, e.y, 10); }, toll: (w, S) => { if (S.late) WIN.toll(w, S); }, flight: (w, S) => { if (S.late) WIN.flight(w, S); },
  };
  const MORTAL = { ambush: 1, snuff: 1, kindle: 1, nests: 1, sigils: 1 };
  for (let i = 0; i < n; i += 2) {
    const S = G.scen, p = G.player, w = {}; B.t++;
    if (G.save.hp < (B.hp ?? G.save.hp)) B.lost += B.hp - G.save.hp;
    if (end === 'lose' && S && S.phase === 'run' && S.t > (MORTAL[kind] ? 200 : kind === 'ward' ? 1500 : 1e9)) G.save.hp = Math.min(G.save.hp, 1); else if (!p.dead) G.save.hp = G.save.hpMax; B.hp = G.save.hp;
    for (const [e, s] of B.fresh || []) if (!e.kid) B.near.push(s); B.fresh = [];   // (what a foe calls up or bursts into is its own doing, not the scenario's: known by the next tick)
    for (const e of G.enemies) if (!B.seen.has(e)) { B.seen.add(e); const d = Math.abs(e.x - p.x); if (S && S.phase === 'run' && d < 144 && Math.abs(e.y - p.y) < 100 && !e.kid) B.fresh.push([e, e.kind + ' ' + Math.round(d) + (e.scen ? '' : ' (not the scenario\'s)')]); }
    if (!B.ran && S && S.phase === 'run') { B.ran = G.tick; B.deadline = 1; }
    if (S && S.phase === 'done' && !B.over) { B.over = { t: G.tick - B.ran, banner: G.banner && G.banner.text, sub: G.banner && G.banner.sub, rec: G.save.scen[G.roomId], hits: S.hits, locked: G.lock }; }
    if (!B.over && B.ran && (!S || p.dead)) { B.over = { t: G.tick - B.ran, banner: 'he died', rec: G.save.scen[G.roomId], hits: 0, locked: false, died: true }; }
    if (!B.over) { if (!S) { /* nothing */ } else if (S.phase === 'wait') { const z = S.def.zone; if (z) { if (B.t > 30 && !B.zoned) { B.zoned = true; const c = ((z[0] + z[2] + 1) / 2) * 16; let at = null; for (let x = z[0] * 16 + 40; x < z[2] * 16 - 24; x += 16) { const f = B.floorAt(x, z[1] * 16 + 40, (z[3] + 1) * 16 - 2); if (f !== null && (!at || f > at[1] + 40 || (f > at[1] - 40 && Math.abs(x - c) < Math.abs(at[0] - c)))) at = [x, f]; } if (at) lift(...at); } if (B.zoned || !z) { if (B.t % 80 < 40) w.right = true; else w.left = true; } } else go(w, G.rw / 2, undefined, 10); } else if (end === 'win') WIN[kind](w, S); else if (LOSE[kind]) LOSE[kind](w, S); }
    press(w); step(2);
  }
  press({}); const S = G.scen; return { over: B.over || null, ran: B.ran ? G.tick - B.ran : 0, note: G.note && [G.note.text, G.note.tally, G.note.timer, G.note.do, G.note.kill].filter((q) => q !== undefined).join(' | '), lock: !!G.lock, lifts: B.lifts, lost: Math.round((100 * B.lost) / G.save.hpMax), near: B.near, phase: S && S.phase, x: Math.round(G.player.x), y: Math.round(G.player.y) };
}

for (const { kind, room } of jobs) {
  if (!room) { console.log(`FAIL ${kind}: no room holds it`); bad++; continue; }
  for (const end of ends === 'both' ? ['win', 'lose'] : [ends]) for (let go = 1; go <= 3; go++) {
    const page = await b.newPage(process.env.PHONE ? { viewport: { width: 844, height: 390 }, hasTouch: true } : { viewport: { width: 960, height: 540 } }), errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load/.test(m.text())) errs.push(m.text()); });
    await page.goto(`http://127.0.0.1:${PORT}/index.html?play=new&abil=all&room=${room}${process.env.PHONE ? '&touch=1' : ''}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 30000 }); await page.evaluate(() => window.__game.stop()); await page.waitForTimeout(700);
    let r = null, shots = 0, t0 = Date.now(); const most = 6400;
    for (let t = 0; t < most; t += EVERY) { r = await page.evaluate(drive, { n: EVERY, end, kind }); if (SHOTS) await page.screenshot({ path: `${SHOTS}/${kind}_${end}_${String(shots++).padStart(2, '0')}.png` }); if (process.env.LOG) console.log('   ', t, JSON.stringify(r)); if (r.over) break; }
    if (r.over) for (let i = 0; i < 14; i++) { const q = await page.evaluate(drive, { n: 100, end, kind }); r.lock = q.lock; if (i > 1 && !q.lock) break; }   // the red fades, and the doors stand open
    const o = r.over, won = o && o.rec === 1 && !o.died, lost = o && (o.rec !== 1 || o.died || /HOUR|BELL|STROKE|DARK HAS|HEAT HAS/.test(o.banner || '') || kind === 'toll' || kind === 'flight'), fails = [];
    if (!o) fails.push('never ended: ' + r.note); else { if (end === 'win' && !won) fails.push('not won'); if (end === 'lose' && !lost) fails.push('not lost'); if (r.lock) fails.push('the doors are still shut'); }
    if (r.near.length) fails.push('came out too near him: ' + r.near.slice(0, 4).join(', ')); if (errs.length) fails.push('console: ' + errs[0]); const again = end === 'win' && fails.length === 1 && fails[0] === 'not won' && go < 3; if (fails.length && !again) bad++;
    console.log(`${again ? 'lost' : fails.length ? 'FAIL' : 'ok  '} ${kind.padEnd(10)} ${end.padEnd(4)} ${room.padEnd(15)} ${o ? (o.t / 60).toFixed(0).padStart(3) + ' s' : '  -  '}  hurt ${r.lost}% in ${o ? o.hits : '?'} blows, lifts ${r.lifts}  "${(o && o.banner) || ''}${o && o.sub ? ': ' + o.sub : ''}"${fails.length ? '  ' + fails.join('; ') : ''}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    await page.close(); if (!again) break;
  }
}
await b.close(); console.log(bad ? `${bad} runs failed` : 'every run ended as it should'); process.exit(bad ? 1 : 0);
