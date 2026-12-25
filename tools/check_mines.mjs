// Does everything in the Whispering Mines do what it should? node tools/check_mines.mjs [-v] : with the game's own body (src/player.js, src/minework.js; no browser), in the rooms of src/areas/mines.js:
//   every tub is let off, and ridden to the end of each of its lines, kneeling where the timbers are low (not a blow taken) and then standing (every low timber must find him); then it is hauled home, called, and met
//   every fall on the line hurts whoever runs into it and is gone for whoever strikes it; every bad roof comes down on him if he stands, and not if he walks on; every prop knocked out brings its roof down
//   the man-engine takes him from its foot to its head by stepping across, and never drops him; rotten boards bear him, and go under the Breaker Irons
//   what he can reach by leaping from a running tub: the shelves that have a chest on them (`-v` says from where)
import './_headless.mjs';
import { readFileSync } from 'node:fs';
const { G, newSave } = await import('../src/state.js'), { ROOMS, TILE, T } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js');
const { makePlayer, updatePlayer } = await import('../src/player.js'), { makeGins, stepGins, updateGins } = await import('../src/gins.js'), IN = await import('../src/input.js'), { ART } = await import('../src/assets.js');
ART.atlases = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url))).atlases; for (const a of Object.values(ART.atlases)) a.img = { width: 2048, height: 2048 };
const V = process.argv.includes('-v'), keys = {}; IN.force(new Proxy({}, { get: (_, k) => !!keys[k] })); let faults = 0, done = 0;
const press = (...k) => { for (const q of Object.keys(keys)) delete keys[q]; for (const q of k) keys[q] = true; }, say = (ok, ...s) => { done++; if (!ok) faults++; if (!ok || V) console.log(ok ? 'ok   ' : 'FAULT', ...s); };
const tick = (ab = null) => { G.tick++; G.shake = 0; G.msg = null; IN.poll(); stepGins(); updatePlayer(); updateGins(ab); };
const enter = (r) => { G.save = newSave(); G.save.room = r.id; G.room = r; G.roomId = r.id; G.rw = r.w * TILE; G.rh = r.h * TILE; G.enemies = []; G.fx = []; G.shots = []; G.drops = []; G.cam = { x: 0, y: 0 }; G.ww = 480; G.wh = 270; G.boss = null; G.player = makePlayer(100, 100); makeGins(); return G.player; };
const put = (x, y, more) => Object.assign(G.player, { x, y, vx: 0, vy: 0, onGround: true, gin: null, state: 'idle', atk: null, dead: 0, inv: 0, jumpBuf: 0, coyote: 6, dropT: 0, hurtT: 0, face: 1, safe: [x, y], ...more });
const hurtNow = () => { const h = G.save.hpMax - G.save.hp; G.save.hp = G.save.hpMax; G.player.inv = 0; return h; };
const board = (P, g) => { press(); put(g.at.x, g.at.y - 6); for (let i = 0; i < 4; i++) tick(); press('up'); tick(); press(); };
for (const r of Object.values(ROOMS)) {
  if (r.area !== 'mines') continue; r.at(0, 0); const L = r.gins || [];
  for (const d of L.filter((g) => g.k === 'cart')) {
    const i = L.indexOf(d), lows = L.filter((g) => g.k === 'lintel');
    for (let line = 0; line <= (d.forks || []).length; line++) for (const kneel of [true, false]) {
      const P = enter(r), g = G.gins[i]; board(P, g); if (g.st !== 'run') { say(0, r.id, 'the tub does not start'); continue; } if (line) g.flip = line; for (const q of G.gins) if (q.k === 'rubble') q.gone = 1; let t = 0, off = 0, hits = new Set(), top = 0;
      for (; t < 2400 && g.st === 'run'; t++) { press(...(kneel ? ['down'] : [])); G.save.hp = G.save.hpMax; tick(); if (!P.gin && !P.dead) off++; top = Math.max(top, g.v); if (G.save.hp < G.save.hpMax) { hits.add(G.gins.filter((q) => q.k === 'lintel').sort((a, b) => Math.abs(a.x * 16 - P.x) - Math.abs(b.x * 16 - P.x))[0]?.i ?? 'rock'); P.inv = 40; } }
      const on = lows.filter((q) => { const S = g.R[line]; return S.some((s) => q.x * 16 >= Math.min(s.x0, s.x1) && q.x * 16 <= Math.max(s.x0, s.x1) && Math.abs(s.y0 + (s.y1 - s.y0) * ((q.x * 16 + 8 - s.x0) / (s.x1 - s.x0)) - q.rail * 16) < 6); }).length;
      say(g.st === 'end' && off < 3 && (kneel ? hits.size === 0 : hits.size === on), r.id, `tub ${i} line ${line} ${kneel ? 'kneeling' : 'standing'}: ${g.st} in ${t} ticks (${(t / 60).toFixed(1)} s), fastest ${top.toFixed(1)}, off it ${off}, struck ${[...hits]} of ${on}`);
      if (!kneel) continue; const E = g.R[line][g.R[line].length - 1]; press(); for (let k = 0; k < 3; k++) tick(); press('up'); tick(); press(); let b = 0; for (; b < 2400 && g.st === 'back'; b++) { press('down'); tick(); } say(g.st === 'set' && P.gin && P.gin.g === g, r.id, `tub ${i} line ${line} hauled home with him in ${b} ticks`);
      put(E.x1, E.y1); P.x = E.x1 + 20; for (let k = 0; k < 3; k++) tick(); press('up'); tick(); press(); let c = 0; for (; c < 2400 && !(g.st === 'end' && g.line === line); c++) tick(); say(g.st === 'end' && g.line === line, r.id, `tub ${i} called to the end of line ${line} in ${c} ticks`);
    }
    // from a running tub, at every moment of the ride, one leap each way: which chests does he come to rest beside
    const want = (r.ents || []).filter((e) => e.type === 'chest').map((e) => [e.x / 16, e.y / 16]), got = new Map(); let n = 0; for (let line = 0; line <= (d.forks || []).length; line++) { const len = enter(r) && G.gins[i].R[line].len; for (let s = 40; s < len - 40; s += 14) for (const dir of ['left', 'right', null]) {
      const P = enter(r), g = G.gins[i]; g.line = line; g.st = 'run'; g.v = 3; g.s = s; stepGins(); put(g.at.x, g.at.y - 6); P.gin = g.decks[0]; tick(); if (!P.gin) continue; let a = 0; n++; for (; a < 90; a++) { press(...(dir ? [dir] : []), ...(a < 26 ? ['jump'] : [])); tick(); if (a > 6 && P.onGround) break; }
      if (P.onGround && !P.gin) for (const [x, y] of want) if (Math.abs(P.y / 16 - y) < 0.3) { let ok = true; for (let q = Math.min(x, P.x / 16); q < Math.max(x, P.x / 16); q++) if (![T.SOLID, T.PLAT].includes(r.at(Math.floor(q), y))) ok = false; if (ok) { const k = Math.floor(x) + ',' + y; (got.get(k) || got.set(k, []).get(k)).push(Math.round(s)); } }
    } }
    for (const [k, S] of got) say(1, r.id, `tub ${i}: the chest at ${k} is come to by a leap from ${S.length} of ${n} moments (${Math.min(...S)} .. ${Math.max(...S)} px along)`);
  }
  for (const [i, d] of L.entries()) {
    if (d.k === 'rubble') { const P = enter(r), g = G.gins[i], c = G.gins.find((q) => q.k === 'cart'); board(P, c); let h = 0; for (let t = 0; t < 2400 && c.st === 'run' && !g.gone; t++) { press('down'); G.save.hp = G.save.hpMax; tick(); h = G.save.hpMax - G.save.hp; } say(g.gone && h > 0, r.id, `rubble ${i}: run into, takes ${h} of ${G.save.hpMax}`); enter(r); tick([d.x * 16 - 10, d.y * 16 - 20, 30, 16]); say(G.gins[i].gone, r.id, `rubble ${i}: struck, gone`); }
    if (d.k === 'roof') {
      const P = enter(r), g = G.gins[i], mid = (d.x + d.w / 2) * 16, fl = d.fl * 16; put(mid, fl); let ab = null; if (d.prop !== undefined) { P.atk = { name: 'x', cls: 'slash' }; updateGins([d.prop * 16, fl - 30, 14, 20]); P.atk = null; } let t = 0; G.save.hp = G.save.hpMax; for (; t < 200 && g.st !== 'down'; t++) tick(); say(g.st === 'down' && G.save.hp < G.save.hpMax, r.id, `roof ${i}: stood under, comes down in ${t} ticks and takes ${G.save.hpMax - G.save.hp}`);
      if (d.prop === undefined) for (const dir of ['right', 'left']) { const P = enter(r), g = G.gins[i], a = dir === 'right' ? d.x - 1 : d.x + d.w + 1; put(a * 16 + 8, fl); G.save.hp = G.save.hpMax; for (let t = 0; t < 160; t++) { press(dir); tick(); } press(); say(g.st === 'down' && G.save.hp === G.save.hpMax, r.id, `roof ${i}: walked under going ${dir}, ${g.st}, takes ${G.save.hpMax - G.save.hp}`); }
      else { const P = enter(r), g = G.gins[i]; put(mid, fl); G.save.hp = G.save.hpMax; for (let t = 0; t < 200; t++) tick(); say(g.st === 'up', r.id, `roof ${i}: on its prop it stands`); }
    }
    if (d.k === 'rot') for (const irons of [0, 1]) { const P = enter(r), x = (d.x + d.w / 2) * 16; if (irons) G.save.abil.ph_break = 1; put(x, d.y * 16); for (let t = 0; t < 40; t++) tick(); const held = P.onGround && P.y === d.y * 16; Object.assign(P, { onGround: false, y: d.y * 16 - 60, vy: 1, state: 'heel', heelT: 6 }); let t = 0; for (; t < 120; t++) { tick(); if (P.onGround && t > 3) break; } say(held && (irons ? G.gins[i].open && (d.lip || P.y > d.y * 16 + 8) : !G.gins[i].open && P.y === d.y * 16), r.id, `boards ${i} ${irons ? 'under the irons' : 'without'}: bear him ${held}, open ${!!G.gins[i].open}, he comes to rest at row ${(P.y / 16).toFixed(1)}`); }
    if (d.k === 'man') {   // he waits for a stroke to end, leaps to the step that has come level with him, and so on up
      const P = enter(r), g = G.gins[i], top = (d.y - 8 * (d.n - 1)) * 16, half = g.T / 2; let t = 0, aim = null; while (g.t % g.T !== 6) { G.tick++; stepGins(); } put(d.x * 16 + 16, d.y * 16); P.gin = g.decks[0];
      for (; t < 3000; t++) { const D = P.gin, q = g.t % g.T; if (D && P.y <= top + 1) break; if (!D && P.onGround) break; if (D) { const left = D.k < d.n; aim = (left ? q >= half && q < half + 26 : q < 26) ? (left ? 1 : -1) : 0; } const mid = (d.x + (aim > 0 ? g.w + g.gap : 0)) * 16 + 16, go = aim && Math.abs(P.x - mid) > 5; press(...(go ? [P.x < mid ? 'right' : 'left'] : []), ...(go && (!D || Math.abs(P.x - (d.x * 16 + (aim > 0 ? 30 : 50))) < 6) && P.vy <= 0 ? ['jump'] : [])); tick(); }
      say(P.y <= top + 1, r.id, `man-engine: from its foot to row ${(P.y / 16).toFixed(1)} (its head is ${top / 16}) in ${t} ticks (${(t / 60).toFixed(1)} s)`); }
  }
}
console.log(`${done} things tried; ${faults} fault(s)`); process.exit(faults ? 1 : 0);
