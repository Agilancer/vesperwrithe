// Verify the painted treads against the actual player floor and exercise the river ambushes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { readPng } from './art/arealib/png.mjs';
import { ROOMS, TILE, T } from '../src/rooms.js';
import { rng } from '../src/castle.js';
import '../src/woods.js';

globalThis.location = {search:''};
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
const ctx=new Proxy({},{get:()=>()=>{}});
globalThis.document = {addEventListener() {},createElement:()=>({getContext:()=>ctx})};
const { G, newSave } = await import('../src/state.js');
const { ART } = await import('../src/assets.js');
const { makePlayer, updatePlayer } = await import('../src/player.js');
const { makeFoe, updateFoes, F } = await import('../src/foes.js');
await import('../src/enemies.js');
const root = new URL('../assets/',import.meta.url);
const {atlases} = JSON.parse(fs.readFileSync(new URL('art.json',root)));
for (const a of ['hero','props','gear','arms_sword1','foe_lycans','foe_rd_lycan','foe_rd_lycanwhelp','foe_merfolk','arts_foe_merfolk','foe_rd_grindylow','foe_rd_nix','foe_rd_weirwarden']) if(atlases[a]) ART.atlases[a]=atlases[a];
const tiles=atlases.tiles_woods, img=readPng(new URL(tiles.src,root));
Math.random=rng(97);
function enter(id,x,y) {
  const room=ROOMS[id]; room.at(0,0);
  Object.assign(G,{room,roomId:id,save:newSave(),ww:640,wh:360,rw:room.w*TILE,rh:room.h*TILE,
    enemies:[],foeShots:[],player:makePlayer(x,y),cam:{x:x-320,y:55}});
  return room;
}
const stones=enter('woods_5',408,304).feats.filter(o=>/^sk3x/.test(o.k));
assert.equal(stones.length,9);
for (const stone of stones) {
  const f=tiles.frames[stone.k];
  for (let dx=0;dx<48;dx++) {
    const p=G.player=makePlayer(stone.x+dx,stone.y-120);
    p.onGround=false;
    for (let i=0;i<48&&!p.onGround;i++) { G.tick++; updatePlayer(); }
    assert.ok(p.onGround && !p.dead);
    const y=f.y+f.oy+p.y-stone.y;
    assert.ok(y>=f.y && y<f.y+f.h && img.a(f.x+f.ox+dx,y), 'gap on '+stone.k+' at '+dx);
  }
}
for(const id of ['woods_2','woods_5','woods_9']){
  const r=enter(id,440,304);
  for(const ent of r.ents.filter(o=>o.type==='foe' && ['grindylow','nix','weirwarden'].includes(o.kind))){
    const e=makeFoe(ent.kind,ent.x,ent.y,1);
    for(const dx of [-10,0,10]) for(let h=1;h<=32;h+=8)
      assert.equal(r.at(Math.floor((e.x+dx)/TILE),Math.floor((e.sy-h)/TILE)),T.AIR,id+' '+e.kind);
  }
}
function tick() { G.tick++; G.player.inv=50; updateFoes(); }
for (const [kind,x] of [['grindylow',456],['nix',656],['weirwarden',984]]) {
  enter('woods_5',x-(kind==='grindylow'?64:112),304);   // (nearer than that the Warden thrusts and does not throw, and the Nix stays up)
  const e=makeFoe(kind,x,384,1), seen=new Set(), shots=new Set();
  for(let i=0;i<400;i++){
    tick(); seen.add(e.state);
    for(const s of G.foeShots) if(s.dmg>0)shots.add(s);
    if (seen.size>1 && e.state==='under') break;
  }
  assert.ok((kind==='grindylow'?['air']:['attack','wave','lantern']).some(s=>seen.has(s)),kind+' attack');
  if(kind==='grindylow') assert.equal(shots.size,0,kind); else assert.ok(shots.size>=1 && shots.size<=3,kind+' throws '+shots.size);   // (two or three now: a high slow one, a flat quick one)
  assert.ok(e.state==='under' && e.untargetable && e.x===e.pool && Math.abs(e.x-x)<=112,kind+' return');
}
{ enter('woods_5',592,304); const e=makeFoe('nix',656,384,1), shots=new Set(); let up=0, sank=0;   // with him at arm's length she does not hide for being out of breath: only from his blade, and he has none drawn
  for(let i=0;i<700;i++){ tick(); for(const s of G.foeShots) if(s.dmg>0)shots.add(s); if(e.state==='idle')up=1; if(up&&/^(sink|under)$/.test(e.state))sank++; }
  assert.ok(up&&!sank&&shots.size>3,'nix stays up beside him: '+sank+' '+shots.size); }
enter('woods_6',234,288);
const pup=makeFoe('lycanwhelp',216,208,1,null,{perch:{range:40}});
tick(); assert.equal(pup.state,'watch');
for(let i=0;i<18;i++) tick();
assert.equal(pup.state,'watch');
tick(); assert.equal(pup.state,'air');
for(let i=0;i<220 && pup.state!=='rest';i++) tick();
assert.equal(pup.state,'rest');
assert.equal(F.st(pup).touch,0);
console.log('All 432 stone columns, river openings, single volleys, retreats and whelp recovery passed.');
