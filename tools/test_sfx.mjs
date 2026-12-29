// node tools/test_sfx.mjs — check the game registries and the shipped audio.
import assert from 'node:assert/strict';
import { loadWorld } from './lore_spots.mjs';

const storage = new Map(), nop = () => {};
globalThis.localStorage = {
  getItem: (k) => storage.get(k) ?? null,
  setItem: (k, v) => storage.set(k, v),
  removeItem: (k) => storage.delete(k),
};
const el = () => ({ getContext: () => ({}), style: {}, addEventListener: nop, classList: { add: nop, remove: nop } });
Object.assign(globalThis, {
  window: globalThis, location: { search: '' }, addEventListener: nop, removeEventListener: nop,
  document: { createElement: el, getElementById: el, addEventListener: nop, body: el() },
  matchMedia: () => ({ matches: false, addEventListener: nop }), Image: class {}, requestAnimationFrame: nop,
});
const { ROOMS } = await loadWorld();
const { profile } = await import('../src/gameSounds.js');
const { KINDS, BOSSES } = await import('../src/foes.js');
const { TECHS, AFFLICT } = await import('../src/arms.js');
const { FAMILIARS, SPELLS } = await import('../src/gear.js');
const bank = await import('../src/sfxData.js');
for (const [name, ids, map] of [
  ['creatures',Object.keys(KINDS).concat(['walker','mourner','guard']),bank.creatures],
  ['lords',Object.keys(BOSSES),bank.bosses],
  ['regions',[...new Set(Object.values(ROOMS).map(r=>r.area || r.id))],bank.areas],
  ['techniques',Object.keys(TECHS),bank.techniques],
  ['statuses',Object.keys(AFFLICT),bank.statuses],
  ['familiars',Object.keys(FAMILIARS),bank.familiars],
  ['spells',Object.keys(SPELLS),bank.spells]
]) {
  assert.deepEqual(ids.sort(), Object.keys(map).sort(), name);
}
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const sample = key => assert.ok(bank.slices[key], 'Unknown sound '+key);
for (const [id,p] of Object.entries(bank.creatures)) {
  assert.equal(profile({kind:id}),p);
  assert.ok(p[7]>0);
  p.slice(0,6).forEach(sample);
  if (p[6]) sample(p[6]);
  assert.notEqual(p[2],'heavyTell');
}
for (const table of [bank.bosses,bank.vespers]) for (const p of Object.values(table)) {
  p.slice(0,6).forEach(sample);
  if (p[6]) sample(p[6]);
  sample(p[8]);
}
for (const [id,p] of Object.entries(bank.bosses)) assert.equal(profile({boss:true,area:id}),p);
assert.equal(Object.keys(bank.vespers).length,31);
for (const table of [bank.events,bank.areas,bank.spells,bank.techniques,bank.statuses,bank.familiars])
  Object.values(table).flat().forEach(sample);
assert.ok(!Object.values(bank.techniques).includes('warning'));
for (const [key,n] of Object.entries(bank.takes)) for (let i=1;i<=n;i++) sample(key+i);
const registry = readFileSync(new URL('../src/audio.js',import.meta.url),'utf8').split('const SFX = {')[1].split('\n};')[0];
const keep = new Set(['sing0','sing1','sing2','sing3','sing4','choir','honk','raspberry']);
for (const [,name] of registry.matchAll(/(\w+): \(\) =>/g)) {
  if (keep.has(name)) assert.equal(bank.events[name],undefined);
  else sample(bank.events[name]);
}
for (const name of ['bell','boom','crack','fire','roar','splash']) sample(bank.events[name]);
const files = bank.packs.map(name => {
  const pack = readFileSync(new URL('../assets/sfx/'+name,import.meta.url));
  assert.equal(name,createHash('sha256').update(pack).digest('hex').slice(0,16)+'.bin');
  return pack;
});
for (const [name,[i,start,n]] of Object.entries(bank.slices)) {
  const clip = files[i].subarray(start,start+n);
  assert.equal(clip.length,n,name);
  assert.equal(clip.toString('ascii',0,3),'ID3',name);
}
console.log(Object.keys(bank.slices).length,'sample slices verified against packs and gameplay registries.');
