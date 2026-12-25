// The Hanging Gardens' beds (src/gins.js: `bed`), leapt from one to the next with the game's own body (no browser, no pictures): node tools/check_beds.mjs [area | room ...] [-v]
// From every floor by a bed, and from every bed twice over: once calm (he stands at its end and leaps) and once walked out (to and fro with its swing till it goes as far as it
// goes, then off the end of it). What he comes down on is a way: `-` a way for any leap, `~` one that wants the bed walked out. A fault: a bed nobody gets on, one that leads
// nowhere but back to where he got on, or (over nothing) a lawn he can be stranded on. (What each room asks of him, door to door, is tools/check_phobos.mjs, which counts a bed as floor as far as it swings.)
import './_headless.mjs';
import { readFileSync } from 'node:fs';
const { G, newSave } = await import('../src/state.js'), { ROOMS, TILE, T } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
const { makePlayer, updatePlayer } = await import('../src/player.js'), { makeGins, stepGins, updateGins } = await import('../src/gins.js'), IN = await import('../src/input.js'), { standIn, areaOf } = await import('./_rooms.mjs');
const { ART } = await import('../src/assets.js'); ART.atlases = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url))).atlases; for (const a of Object.values(ART.atlases)) a.img = { width: 2048, height: 2048 };
const args = process.argv.slice(2), V = args.includes('-v'), want = args.filter((a) => a[0] !== '-'), keys = {}; IN.force(new Proxy({}, { get: (_, k) => !!keys[k] })); let faults = 0, n = 0;
const press = (...k) => { for (const q of Object.keys(keys)) delete keys[q]; for (const q of k) keys[q] = true; }, tick = () => { G.tick++; IN.poll(); stepGins(); updatePlayer(); updateGins(null); };
for (const r of Object.values(ROOMS)) {
  if (want.length && !want.includes(r.id) && !want.includes(areaOf(r))) continue; r.at(0, 0); if (!(r.gins || []).some((g) => g.k === 'bed')) continue;
  G.save = newSave(); G.save.room = r.id; G.room = r; G.rw = r.w * TILE; G.rh = r.h * TILE; G.enemies = []; G.fx = []; G.cam = { x: 0, y: 0 }; const P = (G.player = makePlayer(100, 100)), stand = standIn(r);
  const set = (x, y, air) => { Object.assign(P, { x, y, vx: 0, vy: air ? 1 : 0, onGround: !air, gin: null, state: 'idle', atk: null, dead: 0, inv: 0, jumpBuf: 0, coyote: 6, flight: null, ride: null, airJumps: 0, dropT: 0, hurtT: 0, kickT: 0, flingT: 0 }); G.save.hp = G.save.hpMax; };
  const run = (x, y) => { let a = x; while (stand(a - 1, y)) a--; return a + ',' + y; }, here = () => (P.gin ? 'bed ' + P.gin.g.i : run(Math.floor(P.x / TILE), Math.round(P.y / TILE)));
  // off he goes that way, the leap held `hold` ticks and the way `go`; what he comes down on (null: into the air under it)
  const LEAPS = [[30, 120], [12, 120], [30, 30], [20, 42], [5, 34], [12, 22]], leap = (dir, [hold, go]) => { for (let i = 0; i < 120; i++) { press(...(i < go ? [dir] : []), ...(i < hold ? ['jump'] : [])); tick(); if (P.y > G.rh) return null; if (i > 6 && P.onGround) return here(); } return null; };
  const beds = () => { makeGins(); return G.gins; }, B = beds().filter((g) => g.k === 'bed').map((g) => g.i), ways = new Map(), add = (a, b, m) => { if (!b || a === b) return; const k = a + ' ' + b; if (!ways.has(k) || m === '-') ways.set(k, m); };
  for (const i of B) {
    for (const dir of ['left', 'right']) for (const how of LEAPS) {
      const s = dir === 'right' ? 1 : -1; let g = beds()[i]; const D = () => g.decks[0];
      set((D().x0 + D().x1) / 2, D().y - 2, true); for (let k = 0; k < 90; k++) { press(...(Math.abs(P.x - (s > 0 ? D().x1 - 5 : D().x0 + 5)) > 3 && P.gin ? [dir] : [])); tick(); } if (P.gin) add('bed ' + i, leap(dir, how), '-');
      g = beds()[i]; set((D().x0 + D().x1) / 2, D().y - 2, true); for (let k = 0; k < 1400; k++) { const c = P.x - (D().x0 + D().x1) / 2, w = g.w * 8 - 7, d = g.v >= 0 ? 1 : -1; if (k > 200 && P.gin && g.s * s > 0.88 * (s > 0 ? g.hi : g.lo) && g.v * s >= -0.1 && c * s > w - 6) { add('bed ' + i, leap(dir, how), '~'); break; } press(...(d > 0 ? (c < w ? ['right'] : []) : c > -w ? ['left'] : [])); tick(); if (!P.gin && k > 10) break; }
    }
    // on to it: from the last three columns of each floor by it
    const g0 = beds()[i], d0 = g0.decks[0], seen = new Map(); for (let y = 3; y < r.h; y++) for (let x = 1; x < r.w - 1; x++) { if (!stand(x, y)) continue; const fx = x * TILE + 8, gap = Math.max(d0.x0 - fx, fx - d0.x1, 0) / TILE, up = y - d0.y / TILE; if (gap > 9 || up > 5 || up < -14) continue; const k = run(x, y); (seen.get(k) || seen.set(k, []).get(k)).push([gap, x, y]); }
    for (const [k, L] of seen) for (const [, x, y] of L.sort((a, b) => a[0] - b[0]).slice(0, 3)) for (const dir of ['left', 'right']) for (const how of LEAPS) { beds(); set(x * TILE + 8, y * TILE); add(k, leap(dir, how), '-'); }
  }
  // where there is nothing under the beds, a leap that takes him to another lawn must have leaps back from it (a fall only sets him down on the lawn he left)
  if (!G.gins.some((g) => g.k === 'bed' && Array.from({ length: r.h - g.y - 1 }, (_, i) => g.y + 1 + i).some((y) => r.at(g.x + 1, y) === T.SOLID))) {
    const to = new Map(), wide = (q) => { const [x, y] = q.split(',').map(Number); let b = x; while (stand(b + 1, y)) b++; return b - x > 8; }; for (const k of ways.keys()) { const [, a, b] = k.match(/^(bed \d+|\S+) (bed \d+|\S+)$/); if (!to.has(a)) to.set(a, new Set()); to.get(a).add(b); }
    const reach = (a) => { const S = new Set([a]); for (const q of S) for (const b of to.get(q) || []) S.add(b); return S; };
    for (const a of to.keys()) for (const b of reach(a)) if (/,/.test(a + b) && a !== b && !(/,/.test(b) && !wide(b)) && !(/,/.test(a) && !wide(a)) && !reach(b).has(a)) { faults++; console.log(r.id.padEnd(12), `FAULT: from ${a} he gets to ${b}, and never back`); } }
  for (const i of B) { n++; const me = 'bed ' + i, on = [...ways].filter(([k]) => k.endsWith(' ' + me) && !k.startsWith(me + ' ')).map(([k, m]) => m + k.slice(0, -me.length - 1)), off = [...ways].filter(([k]) => k.startsWith(me + ' ')).map(([k, m]) => m + k.slice(me.length + 1)), all = new Set([...on, ...off].map((q) => q.slice(1)));
    const bad = !on.length ? 'nobody can get on it' : all.size < 2 || !off.length ? 'it leads nowhere but back' : ''; if (bad) faults++; if (bad || V) console.log(r.id.padEnd(12), me.padEnd(7), `${Math.round(G.gins[i].x)},${G.gins[i].y}`.padEnd(6), bad ? 'FAULT: ' + bad : 'ok', ' on from', on.join('  ') || 'nowhere', '  off to', off.join('  ') || 'nowhere'); }
}
console.log(`${n} beds; ${faults} fault(s)`);
