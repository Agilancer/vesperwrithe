// Run from the game root. Validate the bank against the current registries and baked attack tables.
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {KINDS} from '../../src/foes/index.js';
import {BOSSES} from '../../src/bosses/index.js';
import {ZOMBIES} from '../../src/state.js';
import {WEAPONS} from '../../src/arms.js';
import {SPELLS} from '../../src/spells.js';
import {FAMILIARS} from '../../src/gear.js';
import {ABILITIES} from '../../src/castle.js';
import '../../src/phobos.js';
const atlas=JSON.parse(readFileSync('assets/art.json')).atlases;
const {offsets,records,samples,rate,alternates}=JSON.parse(readFileSync('assets/sfx/cues.json'));
const pcm=readFileSync('assets/sfx/voices.pcm');
assert.equal(samples*2,pcm.length);
assert.equal(rate,24000);
let offset=0;
for(const [id,[o,n]] of Object.entries(offsets)){
 assert.equal(o,offset);offset+=n;
 assert(n>0&&pcm.subarray(o*2,offset*2).some(x=>x!==0),id);
}
assert.equal(offset,samples);
for(const [event,layers] of [...Object.entries(records),...Object.entries(alternates)]){
 assert(layers.length>0,event);
 for(const [id,g,p,t] of layers)assert(offsets[id.split("_").at(-1)]&&g>0&&g<=1&&p>.25&&p<4&&t>=0,event);
}
const check=(key)=>assert(records[key],'Missing '+key);
function requireAll(table,group,actions){
 for(const id of Object.keys(table))for(const a of actions.split(' '))check(group+'/'+id+'/'+a);
}
const enemies={...KINDS,...ZOMBIES};
const combat='attack cast projectile heavy wake cry hurt death tell warning';
requireAll(enemies,'foe',combat);
requireAll(BOSSES,'boss',combat+' phase');
requireAll(WEAPONS,'weapon','release impact equip');
requireAll(SPELLS,'spell','gather cast hit boom');
requireAll(FAMILIARS,'familiar','action summon');
requireAll(ABILITIES,'relic','take');
let hits=0,tech=0;
for(const [id,k] of Object.entries(enemies)){
 const pack=atlas['foe_'+k.family];
 for(const [name,c] of Object.entries(pack?.kinds[id]||{})){
   if(c.hit!=null||c.active){check('foe/'+id+'/move_'+name);hits++}
 }
 const arts=pack?atlas[pack.orders]?.kinds[id]:atlas.zombie.techniques[id];
 for(const name of Object.keys(arts||{})){check('foe/'+id+'/tech_'+name);tech++}
}
for(const f of readdirSync('src',{recursive:true})){
 if(!f.endsWith('.js')||f.includes('vendor'))continue;
 const code=readFileSync('src/'+f,'utf8');
 for(const m of code.matchAll(/\bsfx\('(\w+)'[),]/g))check('world/'+m[1]+'/play');
}
console.log('OK',Object.keys(records).length,'events,',hits,'clips with hit metadata,',tech,'techniques.');
