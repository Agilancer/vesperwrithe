// How hard each kind of weapon hits over time, measured on the real player: node tools/weapon_dps.mjs [str] [gift]
// `node tools/weapon_dps.mjs fit` prints a fresh K table for src/heft.js (each kind set at its PLACE against a sword).
// For each kind it takes its weakest, middle and strongest weapon, presses strike as fast as the game takes it on a flat
// floor (a thrown thing is counted at the rate the hand lets it go, not waiting for it to come home), and reports ticks a
// swing, the blow, and damage a second at the given strength and arms bonus (default: the start, and a late journey).
// The sworn blades are left out (their edge follows how deep the journey has gone).
import { readFileSync } from 'node:fs';
const noop = () => {}, ctx = { drawImage: noop, clearRect: noop, fillRect: noop, createPattern: noop };
globalThis.addEventListener = noop; globalThis.location = { search: '' };
globalThis.document = { addEventListener: noop, body: { classList: { add: noop, remove: noop } }, createElement: () => ({ getContext: () => ctx }) };
let saved; globalThis.localStorage = { setItem: (_, v) => { saved = v; }, getItem: () => saved };
Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => [] } });
const { G, newSave, WEAPONS } = await import('../src/state.js');
const { ART, loadArt } = await import('../src/assets.js');
const { makePlayer, updatePlayer, atkPower } = await import('../src/player.js');
const { grant, equip, stat, gift } = await import('../src/magic.js');
const { edgeOf } = await import('../src/techs.js');
const { armAtk, strPart, PLACE, K } = await import('../src/heft.js');
const { force, poll } = await import('../src/input.js');
const { T, TILE } = await import('../src/rooms.js');
const { atlases } = JSON.parse(readFileSync('assets/art.json'));
globalThis.fetch = async () => ({ ok: true, json: async () => ({ atlases: Object.fromEntries(Object.entries(atlases).filter(([, a]) => a.lazy)), sky: {}, rooms: {} }) });
await loadArt(); ART.atlases = atlases;
G.room = { at: (x, y) => (y >= 10 ? T.SOLID : T.AIR) }; G.rw = 640; G.rh = 320;

// ticks from one swing's start to the next, pressing strike every other tick
export function cycle(id, n = 6) {
  G.save = newSave(); G.player = makePlayer(300, 10 * TILE); G.shots = []; G.fx = []; G.mfx = []; G.foeShots = [];
  grant(id, true); equip('weapon', id); force({}); poll();
  const starts = []; let last = null;
  for (let t = 0; t < 900 && starts.length < n + 1; t++) {
    force({ attack: t % 2 === 0 }); poll(); G.tick++; updatePlayer(); G.shots = []; G.mfx = [];
    const a = G.player.atk; if (a && a !== last) starts.push(t); last = a;
  }
  if (starts.length < 2) return Infinity;
  return (starts[starts.length - 1] - starts[1]) / (starts.length - 2);
}
// one blow's damage (before the foe's armour), as the game works it out for each class
export const blow = (id, str, atkGift = 0) => armAtk(id) + edgeOf(id) + strPart(id, str, atkGift);
if (process.argv[1].endsWith('weapon_dps.mjs')) {
  const [STR, GIFT] = [process.argv[2], process.argv[3]];
  if (STR === 'fit') {   // each kind's middle weapon: its own attack a tick, set at its place against the sword's
    const kinds = {}; for (const [id, w] of Object.entries(WEAPONS)) if (!w.oath) (kinds[w.type] = kinds[w.type] || []).push(id);
    const rate = (ids) => { ids.sort((a, b) => WEAPONS[a].atk - WEAPONS[b].atk); const mid = ids[ids.length >> 1]; return WEAPONS[mid].atk / cycle(mid); }, sw = rate(kinds.sword);
    const out = {}; for (const [t, ids] of Object.entries(kinds)) out[t] = +(((PLACE[t] ?? 1) * sw) / rate(ids)).toFixed(2);
    console.log('export const K = ' + JSON.stringify(out).replace(/"/g, '').replace(/,/g, ', ').replace(/:/g, ': ') + ';'); process.exit(0);
  }
  const sets = STR ? [[+STR, +(GIFT || 0), 'given']] : [[8, 0, 'start (str 8)'], [96, 0, 'late (str 96)'], [130, 10, 'late, geared (str 130, +10)']];
  const kinds = {}; for (const [id, w] of Object.entries(WEAPONS)) if (!w.oath) (kinds[w.type] = kinds[w.type] || []).push(id);
  const rows = [];
  for (const [type, ids] of Object.entries(kinds)) {
    ids.sort((a, b) => WEAPONS[a].atk - WEAPONS[b].atk);
    const lo = ids[0], mid = ids[ids.length >> 1], hi = ids[ids.length - 1], c = cycle(mid);
    rows.push({ type, cls: WEAPONS[mid].cls, c, lo, hi, cHi: cycle(hi), cLo: cycle(lo) });
  }
  for (const [str, g, label] of sets) {
    console.log(`\n${label}: damage a second (weakest of its kind at the start, strongest late)`);
    console.log('kind        class   ticks/swing  blow   dps');
    const early = label.startsWith('start');
    const out = rows.map((r) => { const id = early ? r.lo : r.hi, c = early ? r.cLo : r.cHi, b = blow(id, str, g); return { ...r, c, b, dps: (b * 60) / c }; }).sort((a, b) => b.dps - a.dps);
    for (const r of out) console.log(r.type.padEnd(12) + r.cls.padEnd(8) + r.c.toFixed(1).padStart(8) + String(r.b).padStart(9) + r.dps.toFixed(0).padStart(7));
  }
}
