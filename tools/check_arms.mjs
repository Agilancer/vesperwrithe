// The proof that the arms and the harness are each their own thing: node tools/check_arms.mjs
// Counts every kind, then fails loudly unless the 1100 new weapons have 1100 names, 1100 icon keys (part lists) and 1100
// different icon pictures, and every piece of harness its own name and picture too. The bake makes the same checks.
import { WEAPONS, TYPE_IDS, TYPES, iconKey } from '../src/arms.js';
import { KIT, KIT_SLOTS } from '../src/kit.js';
import { ITEM, ALL_IDS } from '../src/gear.js';
import { iconImg } from './art/packs/arms.mjs';
import { kitIcon } from './art/packs/kit.mjs';

const fail = (m) => { console.error('FAIL: ' + m); process.exitCode = 1; };
const picture = (img) => Buffer.from(img.d.buffer).toString('base64');
const N = 1122, fresh = Object.keys(WEAPONS).filter((id) => !WEAPONS[id].legacy), old = Object.keys(WEAPONS).filter((id) => WEAPONS[id].legacy);

console.log('weapons by type (new + the road\'s own):');
for (const t of TYPE_IDS) { const n = fresh.filter((id) => WEAPONS[id].type === t).length, o = old.filter((id) => WEAPONS[id].type === t).length; console.log(`  ${TYPES[t].plural.padEnd(14)} ${String(n).padStart(3)}${o ? ' + ' + o : ''}`); }
console.log(`  ${'ALL'.padEnd(14)} ${fresh.length} + ${old.length} = ${fresh.length + old.length}`);

const names = new Set(fresh.map((id) => WEAPONS[id].name)), keys = new Set(fresh.map(iconKey)), pics = new Set(fresh.map((id) => picture(iconImg(id))));
console.log(`new weapons: ${fresh.length}, distinct names ${names.size}, distinct icon keys ${keys.size}, distinct icon pictures ${pics.size}`);
if (fresh.length !== N) fail(`${fresh.length} new weapons, not ${N}`);
if (names.size !== N) fail('two new weapons share a name');
if (keys.size !== N) fail('two new weapons share an icon key');
if (pics.size !== N) fail('two new weapons share an icon picture');
const allNames = new Set(Object.values(WEAPONS).map((w) => w.name)); if (allNames.size !== Object.keys(WEAPONS).length) fail('a new weapon took the name of one of the road\'s');
const lines = new Set(fresh.map((id) => { const w = WEAPONS[id]; return w.type + ':' + w.atk + ':' + (w.lash || w.reach) + ':' + w.speed; })); if (lines.size !== N) fail('two weapons of a kind share a stat line');
const texts = new Set(fresh.map((id) => WEAPONS[id].text)); if (texts.size !== N) fail('two weapons share their line of text');
const special = fresh.filter((id) => ['el', 'crit', 'drain', 'slow', 'stun', 'knock', 'pierce', 'mana', 'leech', 'gold', 'xp', 'lck', 'str', 'def'].some((k) => WEAPONS[id][k])).length;
console.log(`with a special: ${special} of ${N}; relics (boss-only): ${fresh.filter((id) => WEAPONS[id].rare).length}`);

console.log('harness by place:');
const pieces = Object.keys(KIT);
for (const sl of KIT_SLOTS) console.log(`  ${sl.padEnd(14)} ${String(pieces.filter((id) => KIT[id].slot === sl).length).padStart(3)}`);
const kn = new Set(pieces.map((id) => KIT[id].name)), kp = new Set(pieces.map((id) => picture(kitIcon(KIT[id]))));
console.log(`new harness: ${pieces.length}, distinct names ${kn.size}, distinct icon pictures ${kp.size}`);
if (kn.size !== pieces.length) fail('two pieces of harness share a name');
if (kp.size !== pieces.length) fail('two pieces of harness share an icon picture');
const every = new Set(ALL_IDS.map((id) => ITEM(id).name)); if (every.size !== ALL_IDS.length) fail('two things in the game share a name');
console.log(process.exitCode ? 'CHECK FAILED' : `OK: everything owned in the game (${ALL_IDS.length}) has its own name`);
