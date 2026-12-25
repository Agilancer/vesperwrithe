// What goes by over the city (src/gins.js: `flier`), crossed with the game's own body (no browser, no pictures): node tools/check_fliers.mjs [area | room ...] [-v]
// Each flier names where he leaps from and what it is the way to (`from`, `to`: tiles he can stand at). A plain man leaves `from` at every sort of moment, kicks down
// (the Heel) on whatever is before him and leaps on from it, and must come down on the floor `to` is part of. He has no second jump and no relic. Faults: nobody ever gets
// there; or he gets there by a leap alone and the flier is for nothing. It prints in how many tries of a hundred the plain man does it, and with how many kicks.
import './_headless.mjs';
import { readFileSync } from 'node:fs';
const { G, newSave } = await import('../src/state.js'), { ROOMS, TILE } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
const { makePlayer, updatePlayer } = await import('../src/player.js'), { makeGins, stepGins, updateGins } = await import('../src/gins.js'), IN = await import('../src/input.js'), { standIn, areaOf } = await import('./_rooms.mjs');
const { ART } = await import('../src/assets.js'); ART.atlases = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url))).atlases; for (const a of Object.values(ART.atlases)) a.img = { width: 2048, height: 2048 };
const args = process.argv.slice(2), V = args.includes('-v'), want = args.filter((a) => a[0] !== '-'), keys = {}; IN.force(new Proxy({}, { get: (_, k) => !!keys[k] })); let faults = 0, n = 0;
const press = (...k) => { for (const q of Object.keys(keys)) delete keys[q]; for (const q of k) if (q) keys[q] = true; }, tick = () => { G.tick++; IN.poll(); stepGins(); updatePlayer(); updateGins(null); };
for (const r of Object.values(ROOMS)) {
  if (want.length && !want.includes(r.id) && !want.includes(areaOf(r))) continue; r.at(0, 0); if (!(r.gins || []).some((g) => g.k === 'flier')) continue;
  G.save = newSave(); G.save.room = r.id; G.save.scen = { [r.id]: 1 }; G.room = r; G.rw = r.w * TILE; G.rh = r.h * TILE; G.enemies = []; G.fx = []; G.cam = { x: 0, y: 0 }; G.drops = []; const P = (G.player = makePlayer(100, 100)), stand = standIn(r);
  const run = (x, y) => { let a = x; while (stand(a - 1, y)) a--; return a + ',' + y; }, there = () => run(Math.floor(P.x / TILE), Math.round(P.y / TILE));
  const set = (x, y) => { Object.assign(P, { x: x * TILE + 8, y: y * TILE, vx: 0, vy: 0, onGround: true, gin: null, state: 'idle', atk: null, dead: 0, inv: 0, jumpBuf: 0, coyote: 6, flight: null, ride: null, airJumps: 0, dropT: 0, hurtT: 0, kickT: 0, flingT: 0 }); G.save.hp = 999; };
  const P0 = (x, y) => [1, 2].includes(r.at(x, y)) && r.at(x, y - 1) === 0; for (let i = 0; i < r.gins.length; i++) {
    const g0 = r.gins[i]; if (g0.k !== 'flier') continue; n++; const f = Math.sign(g0.to[0] - g0.from[0]) || 1, dir = f > 0 ? 'right' : 'left', back = f > 0 ? 'left' : 'right'; let won = 0, tries = 0, few = 99, plain = 0, far = null, edge = g0.from[0]; makeGins(); while (P0(edge + f, g0.from[1])) edge += f;   // (he leaves from the last few tiles of that floor)
    const attempt = (wait, off, kick) => {
      makeGins(); const g = G.gins[i]; set(edge + off, g0.from[1]); g.t = wait; let kicks = 0, air = 0, was = 0, gone = false;
      for (let k = 0; k < 2400; k++) {
        const L = g.birds.filter((b) => b.on > 0.9 && (b.x - P.x) * f > -6 && b.y > P.y - 50 && g.t - b.k0 > 20), b = L.sort((a, c) => (a.x - c.x) * f)[0];
        if (P.onGround && !gone) { const near = b && Math.abs(b.x - P.x) < 112; if (kick && !near) press(); else press(dir, k & 1 ? 'jump' : null); tick(); if (!P.onGround) gone = true; continue; }
        if (P.onGround) return { at: there(), kicks, ok: Math.abs(P.x / TILE - g0.to[0]) < 9.5 && Math.abs(P.y / TILE - g0.to[1]) < 3.2 }; air++;   // (on that floor, or on the last steps of the stair to it)
        if (P.y > G.rh - 4) return { at: null, kicks }; if (P.state === 'heel') { press('jump'); const v = P.vy; tick(); if (P.vy < 0 && v >= 0) { kicks++; was = k; air = 0; } continue; }
        const hit = b && kick && P.vy > -0.6 && (() => { for (let j = 6; j < 19; j++) { const x = P.x + f * (3 + 3.6 * (j - 5)), y = P.y + 1 + 4.8 * (j - 5); if (x + (f > 0 ? 18 : -18) > b.x - 11 && x - (f > 0 ? 6 : -6) < b.x + 11 && Math.abs(x + f * 6 - b.x) < 16 && y + 4 > b.y - 6 && y - 12 < b.y + 6) return true; } return false; })();
        if (hit && !keys.jump) { press(dir, 'down', 'jump'); tick(); continue; }
        const goalX = b && kick ? b.x - f * 22 : g0.to[0] * TILE + 8, d = (goalX - P.x) * f; press(d > 3 ? dir : d < -5 ? back : null, P.vy < 0 && (keys.jump || air < 2) ? 'jump' : null); tick();
      }
      return { at: null, kicks };
    };
    for (let w = 0; w < 25; w++) for (const off of [0, -f, -2 * f, -3 * f]) { if (!P0(edge + off, g0.from[1])) continue; tries++; const q = attempt(w * 37, off, true); if (q.ok && q.kicks) { won++; few = Math.min(few, q.kicks); } else if (V) far = q.at + ' after ' + q.kicks; }
    for (const off of [0, -f, -2 * f]) if (P0(edge + off, g0.from[1]) && attempt(0, off, false).ok) plain++;
    const bad = !won ? 'he never gets there' : plain ? 'a leap alone gets there' : ''; if (bad) faults++;
    console.log(r.id.padEnd(12), `${G.gins[i].look} ${i}`.padEnd(10), `${g0.from} -> ${g0.to}`.padEnd(18), bad ? 'FAULT: ' + bad : `${Math.round((won / tries) * 100)} tries in a hundred, ${few} kick(s)`, V && far ? '(a miss: ' + far + ')' : '');
  }
}
console.log(`${n} fliers; ${faults} fault(s)`);
