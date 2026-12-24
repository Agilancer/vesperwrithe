// The journey in figures: what he is, place by place, and what the foes there are to him.
//   node tools/balance.mjs [kills=1] [csv]
// He walks the places in the order of the journey, kills each foe that stands in them `kills` times over, takes each lord's
// soul, and wears middling arms and harness of the depth (never the best). For every place: his level, life, attack (one
// sword blow) and defence; the foe's life in blows (hits to kill, the middle one and the toughest tenth), and what one of
// its blows takes of his life (the middle, and the hardest tenth, by share); draughts' worth. No browser needed.
import './_headless.mjs';
const { G, WEAPONS, HARD, newSave, xpFor, raise, ZOMBIES, DRAUGHT, depthOf, wound, lesson, VESSEL, toughness } = await import('../src/state.js');
const { ROOMS } = await import('../src/rooms.js');
const { AREA, roomLv } = await import('../src/castle.js');
await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
const { KINDS } = await import('../src/foes/index.js');
const { BOSSES } = await import('../src/bosses/index.js');
const { ALL_IDS, ITEM, kindOf } = await import('../src/gear.js');
const { atkOf, strPart } = await import('../src/heft.js');
const { tierAt, tierOf } = await import('../src/magic.js');
const { levelsFor } = await import('../src/soulorb.js');
const { fst } = await import('../src/foes.js');
const kills = +(process.argv[2] || 1);
const all = Object.values(ROOMS); for (const r of all) r.at(0, 0);
const stops = Object.values(AREA).filter((A) => !/arena/.test(A.id)).map((A) => ({ id: A.id, order: A.order, lv: A.lv, rooms: all.filter((r) => (r.area || (/^woods_/.test(r.id) ? 'woods' : null)) === A.id), boss: BOSSES[A.id] ? A.id : null }));
for (const id of ['road', 'hall']) stops.push({ id, order: 90 + (id === 'hall' ? 1 : 0), lv: roomLv(ROOMS[id]), rooms: [ROOMS[id]], boss: id });
stops.sort((a, b) => a.order - b.order);
const s = (G.save = newSave()), med = (a, q = 0.5) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * q))] : 0; };
const wear = (T) => { let def = 0, str = 0; for (const slot of ['helm', 'armour', 'scarf', 'boots', 'ring', 'amulet']) { const pool = ALL_IDS.filter((id) => kindOf(id) === slot && ITEM(id) && !ITEM(id).rare && Math.abs(tierOf(id) - T) <= 1); if (pool.length) def += med(pool.map((id) => ITEM(id).def || 0)); } return { def, str }; };
const blade = (T) => { const pool = Object.values(WEAPONS).filter((w) => w.type === 'sword' && !w.rare && Math.abs(w.tier - T) <= 1); return pool.length ? med(pool.map(atkOf)) : 8; };
console.log('place          lv  him  life  atk def | foes  htk50 htk90 | share50 share90 | lord: life in blows, its blow | draught  levels here');
let found = 0;   // three in five of the vessels he passes
for (const st of stops) {
  const list = []; for (const r of st.rooms) { for (const q of r.spawns || []) list.push([q.kind, q.lv ?? roomLv(r)]); for (const e of r.ents || []) if (e.type === 'foe') list.push([e.kind, e.lv ?? roomLv(r)]); for (const z of r.zones || []) for (let i = 0; i < z.max * HARD.woods; i++) list.push([z.kinds[i % z.kinds.length], z.lv ?? roomLv(r)]); }
  const T = tierAt(st.lv), w = wear(Math.max(0, T - 1)), atk = blade(Math.max(0, T - 1)) + strPart(Object.keys(WEAPONS).find((k) => WEAPONS[k].type === 'sword'), s.str, 0), def = Math.floor(s.con / 3) + w.def;
  const htk = [], share = [], xps = [];
  for (const [k, lv] of list) { const K = KINDS[k] || ZOMBIES[k]; if (!K) continue; const hp = K.named ? K.hp * (1 + 0.5 * lv) : toughness(K.hp * (1 + 0.5 * lv), lv), d = Math.round(K.atk * (1 + 0.24 * lv) * HARD.atk * depthOf(lv)); htk.push(Math.ceil(hp / Math.max(1, atk + 1 - (K.def || 0)))); share.push(Math.min(wound(d, def), Math.ceil(s.hpMax * HARD.cap)) / s.hpMax); xps.push([Math.round((K.xp || 5) * (1 + 0.7 * lv) * HARD.xp), lv]); }
  const lord = st.boss && fst({ boss: true, area: st.boss, lv: st.lv }), pct = (v) => (v * 100).toFixed(0) + '%', l0 = s.lvl, line = `${st.id.padEnd(13)} ${String(st.lv).padStart(3)} ${String(s.lvl).padStart(4)} ${String(s.hpMax).padStart(5)} ${String(atk).padStart(4)} ${String(def).padStart(3)} | ${String(list.length).padStart(4)}  ${String(med(htk)).padStart(4)}  ${String(med(htk, 0.9)).padStart(4)}  | ${pct(med(share)).padStart(6)}  ${pct(med(share, 0.9)).padStart(6)}  | ${lord ? String(Math.ceil(lord.hp / Math.max(1, atk - (lord.def || 0)))).padStart(5) + ' ' + pct(wound(lord.atk, def) / s.hpMax).padStart(5) : ' '.repeat(11)} | ${pct(DRAUGHT.of(s) / s.hpMax).padStart(4)}`;
  for (let n = 0; n < kills; n++) for (const [x, lv] of xps) { s.xp += Math.max(1, Math.round(x * lesson(s.lvl, lv))); while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); raise(s); } }
  if (st.boss && st.id !== 'spire') for (let i = levelsFor(st.lv); i > 0; i--) raise(s);
  { const v = st.rooms.flatMap((r) => (r.ents || []).filter((e) => e.type === 'vessel' && e.what === 'life')).length; found += v * 0.6; const n = Math.floor(found); found -= n; s.hpMax += n * VESSEL.life; s.hp = s.hpMax; }
  console.log(line + `   ${l0} -> ${s.lvl}`);
}
console.log('at the end: level', s.lvl, 'life', s.hpMax);
