// Can he really ride it? Every deck in the game (lift, swing, wheel, scale, slab, pane) and every thing that throws him (bounce) is leapt at with the game's own body
// (src/player.js, src/gins.js: no browser, no pictures), from the floors about it, at twelve moments of its round, walking and leaping; then he leaves it the same way.
//   node tools/check_rides.mjs [area | room ...] [-v]
// (The Hanging Gardens' beds, which go where he makes them go, have a checker of their own: tools/check_beds.mjs. So have the Whispering Mines' tubs: tools/check_mines.mjs.)
// Says, for each: from where he gets on (the share of the moments that serve), and where it lets him off. A fault: nobody gets on, or it leads nowhere he could not stand before.
// He has no relic here: a ride past his plain jump is a fault, unless its line in the book says so with relic: 'raven' (or another).
import './_headless.mjs';
import { readFileSync } from 'node:fs';
const { G, newSave } = await import('../src/state.js'), { ROOMS, TILE, T } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
const { makePlayer, updatePlayer } = await import('../src/player.js'), { makeGins, stepGins, updateGins } = await import('../src/gins.js'), { liftTo } = await import('../src/lever.js'), IN = await import('../src/input.js'), { rides } = await import('../src/gindefs.js'), { standIn, areaOf } = await import('./_rooms.mjs');
const { ART } = await import('../src/assets.js'); ART.atlases = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url))).atlases; for (const a of Object.values(ART.atlases)) a.img = { width: 2048, height: 2048 };
const args = process.argv.slice(2), V = args.includes('-v'), want = args.filter((a) => a[0] !== '-'), keys = {}; IN.force(new Proxy({}, { get: (_, k) => !!keys[k] }));
const all = Object.values(ROOMS); let faults = 0, n = 0;
const press = (...k) => { for (const q of Object.keys(keys)) delete keys[q]; for (const q of k) keys[q] = true; };
const tick = () => { G.tick++; IN.poll(); stepGins(); updatePlayer(); updateGins(null); };
for (const r of all) {
  if (want.length && !want.includes(r.id) && !want.includes(areaOf(r))) continue; r.at(0, 0); if (!(r.gins || []).some((g) => rides(g.k))) continue;
  G.save = newSave(); G.save.room = r.id; G.room = r; G.rw = r.w * TILE; G.rh = r.h * TILE; G.enemies = []; G.fx = G.fx || []; G.cam = G.cam || { x: 0, y: 0 }; G.player = makePlayer(100, 100); makeGins(); const P = G.player, stand = standIn(r);
  const floors = []; for (let y = 3; y < r.h; y++) for (let x = 1; x < r.w - 1; x++) if (stand(x, y) || ((r.at(x, y) === T.UP || r.at(x, y) === T.DOWN) && r.at(x, y - 1) === T.AIR)) floors.push([x, y]);
  const set = (x, y) => { Object.assign(P, { x, y, vx: 0, vy: 0, onGround: true, gin: null, state: 'idle', atk: null, dead: 0, inv: 0, jumpBuf: 0, coyote: 6, flight: null, ride: null, airJumps: 0, dropT: 0, hurtT: 0, kickT: 0, flingT: 0, air: 840, came: null }); G.save.hp = G.save.hpMax = 999; };
  // one try: from where he stands, `run` ticks of walking that way and then a leap held `hold` ticks (0: none); says what he comes to rest on
  const go = (dir, run, hold, g) => { for (let i = 0; i < (G.sea ? 220 : 110); i++) { press(dir, ...(hold && i >= run && i < run + hold ? ['jump'] : [])); tick(); if (P.state === 'hurt' || P.state === 'flinch') return 'hurt'; if (i > run + 3 && P.onGround) return P.gin ? (P.gin.g === g ? 'on' : 'other') : [Math.floor(P.x / TILE), Math.round(P.y / TILE)]; } return null; };
  for (const g of G.gins) {
    if (!rides(g.k) || g.k === 'rope' || g.k === 'bed' || g.k === 'cart' || g.k === 'loose' || g.k === 'stander' || (g.k === 'dbell' && !g.ride)) continue; n++; const name = `${r.id.padEnd(16)} ${g.k} ${g.i}`, round = g.T || 0, phases = g.stops ? g.stops.length : round ? 12 : 1, on = new Map(), off = new Map();
    const reset = (k) => { makeGins(); const q = G.gins[g.i]; if (q.stops) { liftTo(q, k); stepGins(); return q; } for (let i = 0; i < (round ? Math.round((round * k) / phases) : 0); i++) { G.tick++; stepGins(); } return q; };
    // the floors about its decks at every moment
    const near = new Map(); for (let k = 0; k < phases; k++) { const q = reset(k); for (const d of q.decks) for (const [x, y] of floors) { const fx = x * TILE + 8, gap = Math.max(d.x0 - fx, fx - d.x1, 0) / TILE, up = y - d.y / TILE; if (gap <= 7.5 && up > -9 && up < 5) near.set(x + ',' + y, [x, y, Math.min(gap, (near.get(x + ',' + y) || [0, 0, 99])[2])]); } }
    // of each run of floor only its nearest three columns
    const runs = new Map(); for (const [x, y, gap] of near.values()) { let a = x; while (stand(a - 1, y)) a--; const k = a + ',' + y; (runs.get(k) || runs.set(k, []).get(k)).push([x, y, gap]); }
    const spots = [...runs.entries()].flatMap(([k, L]) => L.sort((a, b) => a[2] - b[2]).slice(0, 3).map((s) => [k, ...s]));
    if (g.k !== 'bounce') for (const [k, x, y] of spots) { let ok = 0; for (let ph = 0; ph < phases; ph++) { let hit = false; for (const [dir, run, hold] of [['right', 1, 0], ['left', 1, 0], ['right', 0, 30], ['left', 0, 30], ['right', 0, 9], ['left', 0, 9]]) { const q = reset(ph); set(x * TILE + 8, y * TILE); if (go(dir, run, hold, q) === 'on') { hit = true; break; } } if (hit) ok++; } if (ok) on.set(k, Math.max(on.get(k) || 0, ok / phases)); }
    else for (const [k, x, y] of spots) { const q = reset(0), top = q.decks[0]; if (!top) continue; for (const dir of ['left', 'right']) { set((top.x0 + top.x1) / 2, top.y - 20); P.onGround = false; P.vy = 1; let hi = 1e9; for (let i = 0; i < 200; i++) { press(...(i > 30 ? [dir] : []), 'jump'); tick(); hi = Math.min(hi, P.y); if (i > 12 && P.onGround && !P.gin) { off.set(Math.floor(P.x / TILE) + ',' + Math.round(P.y / TILE), 1); break; } } } on.set(k, 1); break; }
    // nobody from a floor: from the other rides of the room, then (a chain of them)
    if (g.k !== 'bounce' && !on.size) for (const h of G.gins) { if (h.i === g.i || !rides(h.k) || h.k === 'bounce') continue; let ok = 0; const N = 16, R = Math.max(h.T || 1, g.T || 1);
      for (let ph = 0; ph < N; ph++) { let hit = false; for (const [dir, hold] of [['right', 30], ['left', 30], ['right', 0], ['left', 0]]) { makeGins(); for (let i = 0; i < (R * ph) / N; i++) { G.tick++; stepGins(); } const q = G.gins[g.i], D = G.gins[h.i].decks[0]; if (!D || D.gone) continue; set(dir === 'right' ? D.x1 - 7 : D.x0 + 7, D.y - 2); P.onGround = false; P.vy = 1; for (let i = 0; i < 5; i++) { press(); tick(); } if (P.gin && go(dir, 0, hold, q) === 'on') { hit = true; break; } } if (hit) ok++; }
      if (ok) on.set('ride ' + h.i, ok / N); }
    // off it: from each deck, both ways, at every moment (a lift he waits for is ridden to its far end first)
    if (g.k !== 'bounce' && on.size) for (let ph = 0; ph < phases; ph++) for (const [dir, hold] of [['right', 0], ['left', 0], ['right', 30], ['left', 30]]) for (let d = 0; d < Math.min(4, g.decks.length); d++) {
      const q = reset(ph), D = q.decks[d]; if (!D || D.gone) continue; set((D.x0 + D.x1) / 2, D.y - 2); P.onGround = false; P.vy = 1; let t = 0; for (; t < (g.k === 'lift' ? (g.stops ? 20 : g.wait ? (g.trav || 200) + 60 : 20) : 6); t++) { press(); tick(); } if (!P.gin && g.k !== 'slab') continue;
      const s = go(dir, 14, hold, q); if (Array.isArray(s)) { let [a, y] = s; while (stand(a - 1, y)) a--; off.set(a + ',' + y, (off.get(a + ',' + y) || 0) + 1); } else if (s === 'other') off.set('another ride', (off.get('another ride') || 0) + 1);
    }
    const best = [...on.entries()].sort((a, b) => b[1] - a[1])[0], news = [...off.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k), other = news.filter((k) => !best || k !== best[0]), get = [...on.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} ${(v * 100).toFixed(0)}%`).join('  ');
    const relic = (r.gins[g.i] || {}).relic, bad = relic ? '' : !on.size ? 'nobody can get on it' : best[1] < 0.16 ? 'he gets on it one time in seven at best' : g.k !== 'slab' && g.k !== 'pane' && !other.length ? 'it lets him off only where he got on' : '';
    if (bad) faults++; if (bad || V) console.log(name, bad ? 'FAULT: ' + bad : 'ok', ' on from', get || '-', ' off to', news.slice(0, 5).join('  ') || '-');
  }
}
console.log(`${n} rides; ${faults} fault(s)`);
