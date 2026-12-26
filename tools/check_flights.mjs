// Is every stair in the game whole? node tools/check_flights.mjs [area|room ...] [-v] : with the game's own body (src/player.js; no browser) every flight is walked from its foot to its head
// with UP held, and on along the floor it comes to. A step wiped out by what was laid after it (a well cut once the flight was down, a hatch) drops him, and is a fault.
import './_headless.mjs';
import { readFileSync } from 'node:fs';
const { G, newSave } = await import('../src/state.js'), { ROOMS, TILE, T } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js');
const { makePlayer, updatePlayer } = await import('../src/player.js'), { makeGins, stepGins, updateGins } = await import('../src/gins.js'), IN = await import('../src/input.js'), { ART } = await import('../src/assets.js');
ART.atlases = JSON.parse(readFileSync(new URL('../assets/art.json', import.meta.url))).atlases; for (const a of Object.values(ART.atlases)) a.img = { width: 2048, height: 2048 };
const V = process.argv.includes('-v'), only = process.argv.slice(2).filter((a) => !a.startsWith('-')), keys = {}, listen = () => IN.force(new Proxy({}, { get: (_, k) => !!keys[k] })), press = (...k) => { for (const q of Object.keys(keys)) delete keys[q]; for (const q of k) keys[q] = true; };
// (built so on purpose: a stair paved over till its slab breaks, a loft crept into on his knees, a bank of earth, a well left open at a head; and one a bell swings over)
const SO = new Set(['ossuary_3h:29,35', 'ossuary_3o:22,60', 'armoury_40:6,39', 'woods_8:114,25', 'ramparts_81:2,35', 'chapel_1l:23,35']);
let n = 0, bad = 0, rooms = 0;
for (const r of Object.values(ROOMS)) {
  if (only.length && !only.includes(r.id) && !only.includes(r.area)) continue; r.at(0, 0); rooms++; const firm = (x, y) => [T.SOLID, T.PLAT, T.UP, T.DOWN].includes(r.at(x, y));
  for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) {
    const t = r.at(x, y); if (t !== T.UP && t !== T.DOWN) continue; const d = t === T.UP ? 1 : -1; if (r.at(x - d, y + 1) === t) continue; let s = 1; while (r.at(x + s * d, y - s) === t) s++; if (s < 3 || !firm(x - d, y + 1)) continue;   // (a foot, and what it stands on)
    if (SO.has(r.id + ':' + x + ',' + y)) continue; const head = y - s + 1, hx = x + (s - 1) * d, back = d > 0 ? T.DOWN : T.UP, turns = () => (firm(hx - d, head) && r.at(hx - d, head) !== t) || r.at(hx, head - 1) === back || r.at(hx + d, head - 1) === back, walk = (up) => { G.save = newSave(); G.save.room = r.id; G.room = r; G.roomId = r.id; G.rw = r.w * TILE; G.rh = r.h * TILE; Object.assign(G, { enemies: [], fx: [], shots: [], drops: [], ents: [], cam: { x: 0, y: 0 }, ww: 480, wh: 270, boss: null, scen: null }); const P = (G.player = makePlayer(100, 100)); makeGins(); listen(); Object.assign(P, { x: x * 16 + 8 - d * 12, y: (y + 1) * 16, vx: 0, vy: 0, onGround: true, face: d, safe: [x * 16, y * 16] });
      let on = 0, best = 1e9; for (let k = 0; k < s * 10 + 160; k++) { press(d > 0 ? 'right' : 'left', ...(up ? ['up'] : [])); G.tick++; G.shake = G.freeze = 0; G.msg = null; IN.poll(); stepGins(); updatePlayer(); updateGins(null); best = Math.min(best, P.y); if (k > 1 && P.x === x * 16 && P.y === y * 16 && !P.vx) return null;   // (out of deep water, set back on the bank)
        if (P.y <= Math.max(head, 0) * 16 + 3) { if (head <= 2 || ++on > 10) return null; } else if (on) return turns() ? null : [P.x, P.y, best]; } return Math.abs(P.x / 16 - hx - 0.5) < 1.2 && P.y < (head + 1) * 16 && turns() ? null : [P.x, P.y, best]; };   // (a landing behind the head, or the next flight back over it: he turns there)
    n++; const f = walk(true); if (f) { bad++; console.log('FAULT', r.id, `the stair at ${x},${y} (${s} steps ${d > 0 ? 'east' : 'west'}, its head at row ${head}): the highest he came was row ${(f[2] / 16).toFixed(1)}, and he ends at ${(f[0] / 16).toFixed(1)},${(f[1] / 16).toFixed(1)}`); } else if (V) console.log('ok   ', r.id, x, y, s);
  }
}
console.log(`${rooms} rooms, ${n} stairs walked; ${bad} fault(s)`); process.exit(bad ? 1 : 0);
