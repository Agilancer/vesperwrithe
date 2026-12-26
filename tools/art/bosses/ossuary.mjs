// The boss of the Ossuary: THE BONE COLOSSUS. Its painter is a file of its own (_colossus.mjs); this one only says which pictures of it the fight wants
// and bakes them. w: 0 its body (the rib cage, the skull, the lamp in its ribs, its back, its heap), 1 its arms and hands, the pall, and what is loose.
//
// A limb's ways are numbered 0 (straight down) to 47, 7.5 degrees apart, turning toward the right of the picture. Only the ways an arm can lie are painted,
// each arm for itself: the lamp does not change sides. A frame's points (the sockets of the small skulls on it, the wicks of its candles, its eyes, its
// mouth) go into the atlas as `pts`, by name.
export const WAYS = 48, STEPS = { up: [...Array(48).keys()], fore: [...Array(48).keys()].filter((k) => k < 20 || k > 28) };
// the hands: how far each is shut and the ways it is held (of 24, 15 degrees apart); a fist's knuckles are rolled toward the eye (tip). `far`: the mirrored list for the other hand
export const HANDS = { claw: { c: 0.28, wide: 0.5, at: [0, 1, 2, 3, 4, 5, 6, 23, 22, 21, 20] }, half: { c: 0.55, wide: 0.4, at: [0, 1, 2, 3, 21, 22, 23, 10, 11, 12, 13, 14] }, fist: { c: 1, wide: 0, tip: 38, at: [0, 1, 2, 3, 4, 20, 21, 22, 23, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17] }, open: { c: 0.04, wide: 1, at: [0, 1, 2, 3, 21, 22, 23] } };
export async function form(w) {
  const [K, { Tight, paintAll }, { Pack: Sheets }] = await Promise.all(['./_colossus.mjs', './_figure.mjs', './_phobos.mjs'].map((f) => import(new URL(f, import.meta.url))));
  const pk = new Sheets('ossuary'), url = new URL('./_colossus.mjs', import.meta.url).href, J = [], pts = {}, add = (n, row, ox, oy, p) => J.push({ n, row, ox, oy, p }); pk.atlas = new Tight(); pk.extra = { pts };
  if (w === 0) {
    for (const tw of [-2, -1, 0, 1, 2]) for (const br of [0, 1]) for (const l of [0, 1]) add(`${l ? 'front' : 'back'}_${tw + 2}_${br}`, l ? 'front' : 'back', K.COX, K.COY, { k: 'cage', l, tw, br });
    for (const n of [0, 1, 2, 3]) for (const l of [0, 1]) add(`${l ? 'cfront' : 'cback'}_${n}`, 'crumble', K.COX, K.COY, { k: 'cage', l, tw: 0, lost: n, ring: 0, pitch: 9 + n * 5 });
    for (const n of [1, 2, 3]) for (const l of [0, 1]) add(`${l ? 'bfront' : 'bback'}_${n}`, 'bow', K.COX, K.COY, { k: 'cage', l, tw: 0, pitch: 9 + n * 17 });   // bowed over, on its way down into its heap
    for (const l of [0, 1]) add('ring_' + l, 'ring', 125, 65, { k: 'hoopd', l });
    for (let i = 0; i < 7; i++) { const look = i - 3; for (const j of [0, 1, 2, 3]) add(`skull_${i}_${j}`, 'skull', K.SOX, K.SOY, { k: 'skull', look, jaw: j / 3 }); for (const j of [0, 1]) add(`roar_${i}_${j}`, 'roar', K.SOX, K.SOY, { k: 'skull', look, jaw: 0.72 + j * 0.34, pitch: j ? -4 : 2, fire: 1 + j }); }
    for (const i of [0, 1, 2]) { add('flinch_' + i, 'flinch', K.SOX, K.SOY, { k: 'skull', look: (i - 1) * 2, jaw: 0.5, pitch: -12, roll: (i - 1) * 8 || 6 }); add('lie_' + i, 'lie', K.SOX, K.SOY, { k: 'skull', look: (i - 1) * 2, jaw: 0.55, pitch: 2, roll: (i - 1) * -14 || 13 }); }
    for (let i = 0; i < 16; i++) add('roll_' + i, 'roll', K.SOX, K.SOY, { k: 'skull', look: 0, jaw: 0.12, pitch: 0, spin: i * 22.5 || 360 });
    for (const tw of [-2, 0, 2]) for (const i of [0, 1, 2, 3]) add(`loin_${i}_${tw / 2 + 1}`, 'loin', 50, 25, { k: 'loin', i, tw: (tw * i) / 4 });
    add('hips', 'loin', 95, 60, { k: 'hips' }); for (const b of [0, 1, 2]) for (const i of [0, 1, 2, 3]) add(`heart_${b}_${i}`, 'heart', 55, 90, { k: 'heart', i, b });
    for (let n = 0; n < 5; n++) add('shroud_' + n, 'shroud', 160, 224, { k: 'shroud', i: n }); for (const w of [0, 1, 2, 3]) for (let i = 0; i < (w > 1 ? 16 : 8); i++) add(`slab${w}_${i}`, 'loin', 62, 62, { k: 'slab', w, i });
    for (const n of [0, 1]) add('heap_' + n, 'heap', K.EW[n] >> 1, K.EOY, { k: 'heap', w: n });
  } else {
    for (const p of [0, 1, 2]) { for (const k of STEPS.up) add(`up${p}_${k}`, 'up' + p, K.LO, K.LO, { k: 'limb', w: 0, p, a: k * 7.5 }); for (const k of STEPS.fore) add(`fore${p}_${k}`, 'fore' + p, K.LO, K.LO, { k: 'limb', w: 1, p, a: k * 7.5 }); }
    for (const s of [-1, 1]) { const S = s < 0 ? 'L' : 'R'; for (const [n, h] of Object.entries(HANDS)) for (const k of h.at) add(`${n}${S}_${k}`, n + S, K.HO, K.HO, { k: 'hand', s, c: h.c, wide: h.wide, tip: h.tip || 0, a: k * 15 });
      for (const d of [1, -1]) for (const g of [0, 1]) add(`rake${S}_${d > 0 ? 1 : 0}_${g}`, 'rake', K.HO, K.HO, { k: 'hand', s, c: 0.26 + g * 0.09, wide: 0.5 + g * 0.3, a: 90 * d, turn: -s * d * 62 });
      add('shoulder' + S, 'joint', 65, 65, { k: 'joint', w: 0, s }); add('elbow' + S, 'joint', 65, 65, { k: 'joint', w: 1, s }); }
    for (let i = -4; i <= 4; i++) add('pall_' + (i + 4), 'pall', K.POX, K.POY, { k: 'pall', s: i });
    for (const n of [0, 1, 2]) for (const s of n === 2 ? [-1, 1] : [1]) for (const i of [0, 1, 2, 3]) add(`eye${n}${s < 0 ? 'L' : 'R'}_${i}`, 'eye', 24, 40, { k: 'eye', n, i, s }); for (const i of [0, 1, 2, 3]) add('wick_' + i, 'eye', 6, 16, { k: 'candle', i });
    for (let i = 0; i < 16; i++) add('shard_' + i, 'shard', 22, 22, { k: 'shard', i }); for (let i = 0; i < 8; i++) { add('bit_' + i, 'bit', 20, 20, { k: 'bit', i }); add('link_' + i, 'bead', 12, 12, { k: 'link', i }); } for (let i = 0; i < 5; i++) add('bead_' + i, 'bead', 14, 14, { k: 'bead', i: i - 2 });
    for (const v of [0, 1]) for (let i = 0; i < 6; i++) add(`dead_${v}_${i}`, 'dead', 32, 68, { k: 'dead', v, i }); for (const i of [0, 1, 2]) add('fall_' + i, 'fall', 42, 176, { k: 'fall', i }); for (const d of [1, -1]) for (const i of [0, 1]) add(`drag_${d > 0 ? 1 : 0}_${i}`, 'fall', 100, 36, { k: 'drag', i, d }); for (let i = 0; i < 7; i++) add('dust_' + i, 'dust', 130, 52, { k: 'dust', i });
  }
  const R = await paintAll(url, J.map((j) => j.p)); R.forEach((r, i) => { const j = J[i], q = {}; pk.put(j.n, r.layers.body, j.ox, j.oy, j.row); for (const [n, v] of Object.entries(r.at)) if (v && v.length) q[n] = v; if (Object.keys(q).length) pts[j.n] = q; }); return pk;
}
export const bake = async () => (await form(0)).bake();
