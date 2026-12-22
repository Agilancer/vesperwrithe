globalThis.location={search:'?lords=vespers'};
import fs from 'node:fs';
import assert from 'node:assert/strict';
await import('../src/castle.js');   // before the lords: the gear's charts read the castle, and the castle the lords' arenas
const {BOSSES}=await import('../src/bosses/index.js');
const {roster}=await import('../src/bosses/covenant.js');
import {tracks,stride} from './art/encounters/_choreography.mjs';
import contacts from './art/encounters/_contacts.json' with {type:'json'};
import {reach} from './art/encounters/_print.mjs';
const atlases=JSON.parse(fs.readFileSync('assets/encounters.json'));
let total=0,ticks=0,pages=0;
assert.equal(roster.length,31);assert(BOSSES.barbican);
assert(!atlases.boss_tanners2);
for(let d of roster){
 const key='boss_'+d.area,a=atlases[key],cycle=a.cycle,track=a.kinds[d.area],pack=[key,...cycle.pages];
 assert.equal(BOSSES[d.area].name,d.name);
 assert(!a.motion&&d.area!=='barbican');
 assert(!Object.keys(atlases).some(k=>k.startsWith('motion_'+d.area+'_')));
 for(let k of pack){
  let v=atlases[k];assert(v.lazy);pages++;
  let png=fs.readFileSync('assets/'+v.src),w=png.readUInt32BE(16),h=png.readUInt32BE(20);
  assert(w<=2048&&h<=2048,k);
  for(let r of Object.values(v.frames)){
   assert([r.x,r.y,r.w,r.h,r.ox,r.oy].every(Number.isInteger));
   assert(r.w>0&&r.h>0&&r.x>=0&&r.y>=0&&r.x+r.w<=w&&r.y+r.h<=h,k)
  }
 }
 for(let i=0;i<6;i++)assert(a.frames['thorn'+i]&&a.frames['seed'+i]);
 for(let [key,page] of cycle.stops.flat()){
   const fr=atlases[pack[page]].frames[key];
   assert(fr&&fr.h===fr.oy+1,d.area+' '+key+' ungrounded')
 }
 for(let [name,dur] of Object.entries(tracks(d))){
  const clip=track[name];assert.deepEqual(clip.dur,dur);assert.equal(clip.cells.length,dur.length);
  for(let i=0;i<dur.length;i++){
   const c=clip.cells[i],fr=atlases[pack[c.page]].frames[clip.frames[i]];
   const expected=contacts[d.area];
   if(expected.body[name])assert.deepEqual(c.body,expected.body[name][i]);
   if(expected.body[name])assert.deepEqual(c.hits,['sweep','drive','signature'].includes(name)?expected[name][i]||[]:[],key+' '+name+' contact '+i);
   if(name==='cast'&&i===12)assert.deepEqual(c.muzzle,expected.cast);
   assert(fr,key+' '+name+' '+i);total++;ticks+=dur[i];
   if(name!=='death'&&expected.body[name])assert.equal(fr.h,fr.oy+1,key+' '+name+' planted '+i);
   assert([...c.head,...c.muzzle,...c.body,...c.hits.flat()].every(Number.isInteger));
   assert(c.body[2]>0&&c.body[3]>0,key+' '+name+' '+i);
   if(name==='signature'){if(c.hits.length)assert(i>=12&&i<=20)}
   else if(expected.body[name])assert.equal(!!c.hits.length,(name==='drive'||name==='sweep')&&i>=11&&i<=14,key+' '+name+' '+i);
   for(const [x,y,w,h] of c.hits){
    assert(w>0&&h>0&&y<1);
    assert(x+w>=-fr.ox&&x<fr.w-fr.ox&&y+h>=-fr.oy&&y<fr.h-fr.oy,key+' '+name+' '+i+' outside')
   }
  }
  if(name==='drive'||name==='sweep'||name==='signature'){
   let [l,h]=reach(clip);assert(l<h,key+' misses standing target');
   assert.deepEqual([l,h],cycle.reach[name]);
  }
  if(name==='walk')assert(Math.abs(cycle.step*dur.reduce((a,b)=>a+b)-stride(d))<.001)
 }
}
console.log({bosses:roster.length,total,ticks,pages});
