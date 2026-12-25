// The boss of the Conservatory: MOTHER NETTLE. Her painter is a file of its own (_nettle.mjs); this one only says which pictures of her the fight wants
// and bakes them. w: 0 herself (her bed, her skirts and what sleeps in them, her body, her head, her hat, the rose under it), 1 her arms, her shears, the
// vine, and all that grows.
//
// A limb's ways are numbered 0 (straight down) to 47, 7.5 degrees apart, turning toward the right of the picture; a hand's 0 to 23, a joint of the vine's 0 to 31.
// A frame's points (her shoulders and neck, the seat of her hat, her eyes and mouth, the shears' tips) go into the atlas as `pts`, by name.
export async function form(w) {
  const [K, { Tight, paintAll }, { Pack: Sheets }] = await Promise.all(['./_nettle.mjs', './_figure.mjs', './_phobos.mjs'].map((f) => import(new URL(f, import.meta.url))));
  const pk = new Sheets('conservatory'), url = new URL('./_nettle.mjs', import.meta.url).href, J = [], pts = {}, add = (n, row, ox, oy, p) => J.push({ n, row, ox, oy, p }), R0 = (n) => [...Array(n).keys()]; pk.atlas = new Tight(); pk.extra = { pts, leans: K.LEANS };
  if (w === 0) {
    for (const i of [0, 1]) add('bed_' + i, 'bed', 110, 40, { k: 'bed', i });
    for (const s of [-2, -1, 0, 1, 2]) { for (const l of [0, 1]) add(`skirt${l}_${s + 2}`, 'skirt', K.SKX, K.SKY, { k: 'skirt', l, s }); add('apron_' + (s + 2), 'apron', K.SKX, K.SKY, { k: 'apron', s }); }
    for (const p of [1, 2]) for (const s of [0, 1, 2]) add(`part${p}_${s}`, 'skirt', K.SKX, K.SKY, { k: 'skirt', l: 1, s, p });
    for (const i of [0, 1]) add('apront_' + i, 'apron', K.SKX, K.SKY, { k: 'apron', s: 0, t: [0, 0.5][i] });
    for (const i of [1, 2, 3, 4]) { for (const l of [0, 1]) add(`slump${l}_${i}`, 'slump', K.SKX, K.SKY, { k: 'skirt', l, sl: i / 4 }); add('slumpa_' + i, 'slump', K.SKX, K.SKY, { k: 'apron', sl: i / 4 }); }
    for (const n of [0, 1, 2, 3]) for (const l of [0, 1]) add(`shell${l}_${n}`, 'shell', 115, 170, { k: 'shell', n, l });
    add('stem', 'stem', 30, 116, { k: 'stem' }); for (const i of [0, 1, 2]) add('bud_' + i, 'bud', 30, 76, { k: 'bud', i }); for (const i of [0, 1, 2, 3]) for (const v of [0, 1]) add(`${v ? 'white' : 'bloom'}_${i}`, 'bud', 40, 76, { k: 'bloom', i, w: v });
    for (const f of [0, 1]) { for (const l of K.LEANS.keys()) add(`torso${f}_${l}`, 'torso', 55, 86, { k: 'torso', l, f }); for (const y of [1, 2]) add(`turn${f}_${y}`, 'torso', 55, 86, { k: 'torso', y, f }); }
    for (const l of K.LOOKS.keys()) for (const n of K.NODS.keys()) { for (const h of [0, 1]) for (const j of [0, 1, 2, 3]) add(`${h ? 'face' : 'head'}_${l}_${n}_${j}`, 'head', 60, 80, { k: 'head', l, n, j, h }); for (const b of [0, 1]) add(`hat_${l}_${n}_${b}`, 'hat', 85, 85, { k: 'hat', l, n, b }); for (const o of n < 3 ? [0, 1, 2] : [1]) add(`rose_${l}_${n}_${o}`, 'rose', 90, 100, { k: 'crown', l, n, o: [0.45, 0.76, 1][o] }); }
    for (const i of R0(16)) add('hatf_' + i, 'hatf', 65, 65, { k: 'hatf', i }); add('hatr', 'hatf', 65, 65, { k: 'hatf', rest: 1 });
    for (const s of [-2, -1, 0, 1, 2]) for (const b of [0, 1]) add(`tress${b}_${s + 2}`, 'tress', 55, 14, { k: 'tress', s, b }); for (const i of [0, 1, 2]) add('cap_' + i, 'cap', 35, 35, { k: 'cap', i });
  } else {
    for (const b of [0, 1]) for (const z of [0, 1, 2]) for (const a of R0(48)) add(`bone${b}${z}_${a}`, 'bone' + b, K.LO, K.LO, { k: 'bone', w: b, z, a }); for (const i of [0, 1]) add('knot_' + i, 'knot', 12, 12, { k: 'knot', w: i });
    for (const [i, o] of [2, 12, 22, 34].entries()) for (const a of R0(48)) add(`shears${i}_${a}`, 'shears', K.SHO + 10, K.SHO + 10, { k: 'shears', o, a }); for (const a of R0(48)) add('let_' + a, 'shears', K.SHO + 10, K.SHO + 10, { k: 'shears', o: 2, a, n: 1 });   // (let_: let go of)
    for (const o of [0, 1]) for (const a of R0(24)) add(`hand${o}_${a}`, 'hand', 26, 26, { k: 'hand', o, a });
    for (const i of [0, 1, 2]) for (const t of [0, 1, 2]) for (const a of R0(32)) for (const ink of [0, 1]) add(`${ink ? 'ink' : 'vine'}${i}${t}_${a}`, 'vine' + t, 13, 13, { k: 'vine', w: i, t, a, ink });
    for (const v of [0, 1]) for (const n of R0(6)) add(`spike${v}_${n}`, 'spike', 28, 54, { k: 'spike', v, n }); for (const i of R0(4)) add('hump_' + i, 'hump', 38, 26, { k: 'hump', i }); for (const n of R0(4)) add('burst_' + n, 'burst', 40, 78, { k: 'burst', n });
    for (const v of [0, 1, 2]) for (const g of [0, 1, 2]) add(`bramble${v}_${g}`, 'bramble', 32, 40, { k: 'bramble', v, g });
    for (const i of R0(8)) { add('seed_' + i, 'seed', 11, 11, { k: 'seed', i }); add('leaf_' + i, 'leaf', 14, 14, { k: 'leaf', i }); for (const b of [0, 1]) for (const v of [0, 1]) add(`petal${b}${v}_${i}`, 'petal', 10, 10, { k: 'petal', b, w: v, i }); } for (const i of R0(4)) add('sprout_' + i, 'sprout', 20, 34, { k: 'sprout', i });
  }
  const R = await paintAll(url, J.map((j) => j.p)); R.forEach((r, i) => { const j = J[i], q = {}; pk.put(j.n, r.layers.body, j.ox, j.oy, j.row); for (const [n, v] of Object.entries(r.at)) if (v && v.length) q[n] = v; if (Object.keys(q).length) pts[j.n] = q; }); return pk;
}
export const bake = async () => (await form(0)).bake();
