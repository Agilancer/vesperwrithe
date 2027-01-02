import {vest} from './art/bosses/_relics.mjs';
import {finishSheet} from './art/foes/_relief.mjs';
import {orders} from './art/foes/_orders.mjs';
// Bakes the packs: foe families (tools/art/foes/<family>.mjs -> atlas foe_<family>), bosses (tools/art/bosses/<area>.mjs
// -> boss_<area>), each area's props (tools/art/deco/<theme>.mjs -> deco_<theme>) and any other pack (tools/art/packs/<name>.mjs: arms, spell effects...). Pack atlases are lazy: the
// game loads one the first time it wants it (src/assets.js need()), so a phone never holds the whole castle at once.
//
//   tools/art/foes/<family>.mjs, tools/art/bosses/<area>.mjs   export function bake() -> { atlas, meta }
//       atlas: an Atlas (tools/art/px.mjs); meta: anything the game reads, e.g. { kinds: { kindId: { animName:
//       { frames: [names], dur: n | [...], loop } } } } for a family, the same under the boss's own id for a boss
//   tools/art/deco/<theme>.mjs   export function bake() -> { atlas, meta: { props, density } }: an area's props (see
//       tools/art/deco/_kit.mjs and src/world.js placeDeco), atlas deco_<theme>
//   tools/art/packs/<name>.mjs   export function bakePack() -> [{ name, atlas, meta, lazy = true }]
//
// Run alone to bake only packs, merged into the existing assets/art.json:  node tools/bake_packs.mjs [name filter]
// tools/bake.mjs runs it too, after everything else.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { polish } from './art/foes/_polish.mjs';
import { applyRedo, redoKinds } from './art/foes/_redo.mjs';
import { DESIGN } from './art/foes/_armiger.mjs';

// lords made again whole: finished by their own painters, so no costume piece of the old wardrobe (_relics.mjs) and no
// relief is laid over them
const REMADE = new Set(['boss_procession_18', 'boss_procession_18_two', 'boss_procession_19', 'boss_procession_19_two', 'boss_procession_20', 'boss_procession_20_two', 'boss_procession_37', 'boss_procession_37_two', 'boss_procession_38', 'boss_procession_38_two', 'boss_procession_39', 'boss_procession_39_two', 'boss_procession_40', 'boss_procession_40_two', 'boss_barbican', 'boss_mirrors', 'boss_mirrors_long', 'boss_menagerie', 'boss_menagerie_two', 'boss_alpha', 'boss_alpha_two', 'boss_alpha_end', 'boss_chainmarket', 'boss_spire', 'boss_spire_larger', 'boss_spire_still', 'boss_spire_four', 'boss_spire_all',
  'boss_foundry', 'boss_foundry_hot', 'boss_foundry_loose', 'boss_observatory', 'boss_observatory_red', 'boss_observatory_loose', 'boss_ramparts', 'boss_ramparts_air', 'boss_ramparts_loose', 'boss_cinder', 'boss_rookeries', 'boss_rookeries_wings', 'boss_boneyards', 'boss_boneyards_bone', 'boss_wharf', 'boss_wharf_loose', 'boss_wharf_bell', 'boss_tanners', 'boss_tanners_blue', 'boss_tanners_loose', 'boss_magesrise', 'boss_magesrise_eye', 'boss_magesrise_loose', 'boss_dukesrow', 'boss_dukesrow_bald', 'boss_dukesrow_loose', 'boss_dukesrow_fall', 'boss_road', 'boss_road_pit', 'boss_road_loose', 'boss_undercroft', 'boss_undercroft_two', 'boss_undercroft_loose', 'boss_chapel', 'boss_chapel_hollow', 'boss_chapel_loose', 'boss_stacks', 'boss_stacks_torn', 'boss_stacks_loose', 'boss_lab', 'boss_lab_cracked', 'boss_lab_loose', 'boss_aqueduct', 'boss_aqueduct_body', 'boss_oubliette', 'boss_oubliette_hot', 'boss_oubliette_loose', 'boss_ossuary', 'boss_ossuary_arms', 'boss_conservatory', 'boss_conservatory_arms']);

export async function bakePacks(data, out = 'assets', filter = '') {
  fs.mkdirSync(`${out}/packs`, { recursive: true });
  let saved = 0;
  const save = (name, atlas, meta = {}, lazy = true) => {
    saved++;
    if (name.startsWith('boss_') && !REMADE.has(name)) vest(name,atlas,meta);
    const b = atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}: keep every image at most 2048 px on a side (split it)`);
    if (!REMADE.has(name) && /^(?:arts_)?foe_|^boss_/.test(name)) finishSheet(b.img,b.frames,meta.kinds);
    b.img.save(`${out}/packs/${name}.png`); data.atlases[name] = { ...meta, src: `packs/${name}.png`, frames: b.frames, lazy };
    console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  };
  // the atlases the foes', bosses' and props' painters own, by their file names (baked in this run or not): a pack of
  // tools/art/packs never takes one of them for its own stale picture (a `boss_x2` is not a split of `boss_x`)
  const owned = new Set();
  for (const [dir, prefix] of [['foes', 'foe_'], ['bosses', 'boss_'], ['deco', 'deco_']]) {
    const d = new URL(`./art/${dir}/`, import.meta.url); if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (f.endsWith('.mjs') && !f.startsWith('_')) owned.add(prefix + f.slice(0, -4));
  }
  for (const [dir, prefix] of [['foes', 'foe_'], ['bosses', 'boss_'], ['deco', 'deco_']]) {
    const d = new URL(`./art/${dir}/`, import.meta.url); if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
      const name = prefix + f.slice(0, -4), one = dir === 'foes' && filter.startsWith('foe_rd_') ? filter.slice(7) : '';
      // one remade kind of an old family by its own name (foe_rd_blinker): its pack alone, the family's sheet left as it is
      if (one && redoKinds(f.slice(0, -4)).includes(one)) { for (const k of await applyRedo({ atlas: { items: [] }, meta: { kinds: {} } }, f.slice(0, -4), one, [one])) save(k.name, k.atlas, k.meta); return data; }
      if (filter && !name.includes(filter)) continue;
      const m = await import(new URL(f, d)); if (!m.bake) continue; const r = await m.bake();
      // a kind in the armiger's harness (tools/art/foes/_armiger.mjs) is finished by its own painter: hard bands, placed
      // speculars, no texture laid over them. The family passes leave it as painted.
      if (dir === 'foes') for (const [id, k] of Object.entries(r.meta.kinds || {})) if (DESIGN[id]) { k._polish = false; k._relief = false; }
      if (dir === 'foes' && !process.env.NOPOLISH) { const st = polish(r.atlas, r.meta); if (st.lifted.length) console.log('  lifted a step:', st.lifted.join(', ')); }   // the finishing pass (tools/art/foes/_polish.mjs)
      // kinds remade from scratch (tools/art/foes/redo/<family>/<kind>.mjs) take their places in the sheet, and have no borrowed techniques
      const redone = dir === 'foes' ? await applyRedo(r, f.slice(0, -4), process.env.REDO) : [];
      if (dir === 'foes') { const ext = orders(r.atlas, r.meta); if (ext) { for (const k of redone) delete ext.meta.kinds[k.kind]; r.meta.orders = 'arts_' + name; save(r.meta.orders, ext.atlas, ext.meta); }
        else if (data.atlases['arts_' + name]) { delete data.atlases['arts_' + name]; fs.rmSync(`${out}/packs/arts_${name}.png`, { force: true }); console.log('  dropped arts_' + name + ': no borrowed techniques are left in this family'); } }
      save(name, r.atlas, r.meta);
      for (const k of redone) save(k.name, k.atlas, k.meta);
    }
  }
  const d = new URL('./art/packs/', import.meta.url);
  // a family, or one remade kind of it, asked for by its whole name and baked above: none of the other packs need be painted to find it
  if (fs.existsSync(d) && !(saved && (owned.has(filter) || filter.startsWith('foe_rd_')))) for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
    const m = await import(new URL(f, d)); if (!m.bakePack) continue;
    const made = new Set();
    for (const p of await m.bakePack({ filter })) if (!filter || p.name.includes(filter) || f.includes(filter)) { save(p.name, p.atlas, p.meta, p.lazy !== false); made.add(p.name); }
    // a pack that is now split (arms_axe1, arms_axe2) or no longer split leaves its old picture behind: take it away, so
    // no weapon is looked up in a stale atlas
    for (const n of made) {
      const base = n.replace(/\d+$/, ''), stale = base !== n ? [base] : Object.keys(data.atlases).filter((k) => k.startsWith(n) && /^\d+$/.test(k.slice(n.length)));
      for (const k of stale) if (!made.has(k) && !owned.has(k) && data.atlases[k]) { delete data.atlases[k]; fs.rmSync(`${out}/packs/${k}.png`, { force: true }); console.log('  dropped stale', k); }
    }
  }
  if (filter && !saved) throw new Error(`no pack is called ${filter}: nothing was baked`);
  return data;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Several painters may bake their own packs at once in one checkout: the bake works on its own reading of art.json,
  // and only what THIS run made or dropped is laid into the file as it then stands, under a lock (a folder beside it),
  // written whole to a new file and moved into place.
  const f = 'assets/art.json', data = JSON.parse(fs.readFileSync(f, 'utf8')), was = new Map(Object.entries(data.atlases).map(([k, v]) => [k, JSON.stringify(v)]));
  await bakePacks(data, 'assets', process.argv[2] || '');
  const lock = 'assets/.art.lock', t0 = Date.now();
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) { console.warn('bake: a stale lock, taken over'); break; } Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 40 + Math.random() * 60); } }
  try {
    const now = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const [k, v] of Object.entries(data.atlases)) if (was.get(k) !== JSON.stringify(v)) now.atlases[k] = v;
    for (const k of was.keys()) if (!(k in data.atlases)) delete now.atlases[k];
    for (const k of Object.keys(data)) if (k !== 'atlases' && JSON.stringify(data[k]) !== JSON.stringify(now[k])) now[k] = data[k];
    fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f);
  } finally { fs.rmSync(lock, { recursive: true, force: true }); }
}
