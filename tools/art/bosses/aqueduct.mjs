// The boss of the Drowned Aqueduct: THE SLUICE LEVIATHAN. Its painters are files of their own (_leviathan.mjs the beast, piece by piece; _leviathan_kit.mjs
// the water it throws about and its chains); this one only bakes them. w: 0 its head, every way it looks along every heading, and its two
// great fins; 1 the rings of its body, its crest, its fluke and what is loose.
//
// Headings are numbered 0 (straight down) to 16 (straight up), 11.25 degrees apart; the game mirrors them for the other half of the circle. A ring or a sail
// on the turn, its back coming round to the eye (roll 1), is painted a little past the plumb either way, so its numbers begin at -4: they are baked with 4 added.
export const NH = 16, TURN = [...Array(10).keys()].flatMap((i) => [i - 4, i + 11]), BACK = [0, 1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 16], ALL = [...Array(17).keys()];
const some = { bite: [2, 11], daze0: [5, 11], daze1: [5, 11], doze: [6, 11], hurt: [2, 14], hark0: [5, 11], hark1: [5, 11] };
export async function form(w) {
  const [{ HEADS, SHAPES, SAILS, HO }, { kit }, { Tight, figurePack, paintAll }, { Pack: Sheets }] = await Promise.all(['./_leviathan.mjs', './_leviathan_kit.mjs', './_figure.mjs', './_phobos.mjs'].map((f) => import(new URL(f, import.meta.url))));
  const J = [], add = (n, row, p) => J.push([n, row, p]), put = async () => { const R = await paintAll(url, J.map((j) => j[2])); R.forEach((r, n) => { const I = r.layers.body; pk.put(J[n][0], I, I.w >> 1, I.h >> 1, J[n][1]); }); };
  const pk = new Sheets('aqueduct'), url = new URL('./_leviathan.mjs', import.meta.url).href, deg = (k) => k * 11.25; pk.atlas = new Tight();
  if (w === 0) { const L = {}; for (const s of Object.keys(HEADS)) { const [a, b] = some[s] || [0, NH]; L[s] = { p: ALL.slice(a, b + 1).map((k) => ({ k: 'head', a: deg(k), s })), d: ALL.slice(a, b + 1).map(() => 1) }; }
    await figurePack(pk, 'aqueduct', url, L, { ox: HO, oy: HO, keys: ['mouth', 'eye', 'lugA'], most: 3 }); for (const s in L) pk.kinds.aqueduct[s].from = (some[s] || [0])[0];
    for (const k of ALL) { for (const b of [0, 1, 2, 3]) for (const far of [0, 1]) add(`pec${far}_${b}_${k}`, 'pec' + far, { k: 'pec', a: deg(k), b, far }); }
    await put(); return pk; }
  for (const k of ALL) { for (const o of [0, 1, 2, 3]) add(`fluke_${o}_${k}`, 'fluke', { k: 'fluke', a: deg(k), o }); for (const [n, i] of [[0, 7], [1, 11]]) add(`harp${n}_${k}`, 'harp', { k: 'harp', i, a: deg(k), r: 0 }); }
  for (let k = 0; k < 16; k++) add('leaf_' + k, 'leaf', { k: 'leaf', a: k * 22.5 });
  SHAPES.forEach((i, s) => { for (const k of ALL) add(`ring${s}_0_${k}`, 'ring' + s, { k: 'ring', i, a: deg(k), r: 0 }); for (const k of TURN) add(`ring${s}_1_${k + 4}`, 'ring' + s, { k: 'ring', i, a: deg(k), r: 1 }); for (const k of BACK) add(`ring${s}_2_${k}`, 'ring' + s, { k: 'ring', i, a: deg(k), r: 2 }); });
  for (const i of SAILS) if (i < 3 || i & 1) { for (const u of [0, 1, 2]) for (const k of ALL) add(`sail${i}_${u}_${k}`, 'sail' + i, { k: 'sail', i, a: deg(k), r: 0, u }); for (const k of TURN) add(`sail${i}_t_${k + 4}`, 'sail' + i, { k: 'sail', i, a: deg(k), r: 1, u: 1 }); }
  await put(); kit(pk); return pk;
}
export const bake = async () => (await form(0)).bake();
