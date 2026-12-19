globalThis.location={search:'?lords=vespers'};
// Run after building the castle. Area-specific decorators used to replace
// the encounter platforms after the boss module had already placed them.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const {AREA}=await import('../src/castle.js');
const {ROOMS,T,TILE}=await import('../src/rooms.js');
await import('../src/phobos.js');
const {BOSSES}=await import('../src/bosses/index.js');
const {fields}=await import('../src/bosses/battlefields.js');
const {duels}=await import('../src/bosses/duels.js');

assert.deepEqual(Object.keys(fields).sort(),Object.keys(duels).sort());
assert(!fields.barbican);
let ledges=0,rings=0;
for(const [id,arena] of Object.entries(fields)){
 const boss=BOSSES[id],site=boss.field;
 const room=site?ROOMS[site.room]:AREA[id].rooms.find(r=>r.kind==='boss');
 room.at(0,0);
 const image=readFileSync(new URL('../assets/battlefields/'+id+'.png',import.meta.url));
 assert.equal(image.readUInt32BE(16),(site?site.x1-site.x0:room.w)*TILE,id);
 assert.equal(arena.rest.length,3,id);
 for(const [x,len,height] of arena.ledges){
  for(let i=x;i<x+len;i++)
    assert.equal(room.at(i,room.h-2-height),T.PLAT,id+' platform at '+i);
  ledges++
 }
 for(const [x,h] of arena.rings){
  assert(room.rings.some(g=>g.x===x*TILE+8&&g.y===(room.h-2-h)*TILE),id+' ring at '+x);
  rings++
 }
 const actor={anim:'idle',at:8,preview:{lead:30}};
 const shot={projectile:true,cls:'stab'};
 assert.equal(boss.incoming(actor,10,shot),15);
 assert.equal(boss.incoming(actor,10,{cls:'stab'}),10);
 assert.equal(boss.incoming({...actor,at:32},10,shot),10);
 assert.equal(boss.incoming({anim:'fury'},10,shot),4)
}
console.log({rooms:Object.keys(fields).length,ledges,rings});
