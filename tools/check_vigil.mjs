// Run at the checkout root after node tools/bake_packs.mjs foe_vigil_.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ROOMS,T} from '../src/rooms.js';
import {ART,draw} from '../src/assets.js';
import '../src/castle.js';
import '../src/phobos.js';
import '../src/woods.js';
import {KINDS} from '../src/foes/index.js';
import {BOSSES} from '../src/bosses/index.js';
import {vigil} from '../src/foes/vigil_roster.js';
import {readPng} from './art/arealib/png.mjs';
import * as palette from './art/palette.mjs';

const colors=new Set();
function collect(v){
  if(typeof v==='number')colors.add(v);
  else if(v&&typeof v==='object')Object.values(v).forEach(collect);
}
collect(palette);
const atlases=JSON.parse(fs.readFileSync('assets/art.json')).atlases;
assert.equal(new Set(vigil.map(k=>k.id)).size,25);
let keys=0,attacks=0,live=0;
for(const k of vigil){
  const {room,id,atlas,x,y,drill}=k,r=ROOMS[room];
  r.at(0,0);
  if(k.index){
    assert.ok(KINDS[id]);
    assert.equal(r.spawns.filter(s=>s.kind===id&&s.x===x&&s.y===y).length,1,id);
  }else{
    const b=BOSSES[id];
    assert.equal(b.field.room,room);
    assert.equal(b.field.x1,54);
    assert.ok(b.field.x*16===x&&b.field.y*16===y);
  }
  for(let i=Math.floor((x-k.w)/16);i<=Math.floor((x+k.w)/16);i++){
    assert.equal(r.at(i,y/16),T.SOLID,room);
    for(let j=1;j<=Math.ceil((k.h+14)/16);j++)assert.equal(r.at(i,y/16-j),T.AIR,room);
  }
  const page=atlases[atlas],sheet=readPng('assets/'+page.src);
  // Use the runtime lazy draw path with prefilled frame handles in place of canvases.
  const fc={},calls=[],ctx={drawImage:(image,x,y)=>calls.push([image,x,y])};
  ART.atlases[atlas]={frames:page.frames,fc};
  assert.ok(page.lazy&&sheet.w<=2048&&sheet.h<=2048,id);
  for(const c of new Set(sheet.d))assert.ok(!c||(c>>>24===255&&colors.has(c)),id+' '+c.toString(16));
  const clips=page.kinds[id];
  for(const name of ['idle','march','dodge','hurt','death',...drill])assert.ok(clips[name],id+' '+name);
  for(const [name,clip] of Object.entries(clips)){
    const msg=id+' '+name, {frames,dur,body,adv,strikes,cues}=clip;
    for(const ar of [body,adv,dur])assert.equal(ar.length,frames.length,msg);
    for(const [j,ref] of frames.entries()){
      const f=page.frames[ref];keys++;
      assert.ok(f&&f.x>=0&&f.y>=0&&f.x+f.w<=sheet.w&&f.y+f.h<=sheet.h,msg);
      assert.ok(Number.isInteger(f.ox)&&Number.isInteger(f.oy)&&dur[j]>0,msg);
      fc[ref+'|']='right';fc[ref+'|f']='left';calls.length=0;
      draw(ctx,atlas,ref,160,144);
      draw(ctx,atlas,ref,160,144,true);
      assert.deepEqual(calls,[['right',160-f.ox,144-f.oy],['left',160+f.ox-f.w,144-f.oy]],msg);
      assert.ok(f.h<=f.oy,msg+' below floor');
      if(name==='idle'||name==='march')assert.ok(f.oy-f.h<3,msg+' floating '+j);
      assert.ok(body[j].every(Number.isFinite)&&body[j][2]>0&&body[j][3]>0,msg);
      if(!strikes[j])continue;
      live++;
      for(const [x,y,w,h] of strikes[j][1]){
        assert.ok(w>0&&h>0&&[x,y,w,h].every(Number.isFinite),msg);
        assert.ok(x+w>=-f.ox-4&&x<=f.w-f.ox+4&&y+h>=-f.oy-4&&y+h<=0,msg+' missed silhouette');
      }
    }
    if(drill.includes(name)){
      attacks++;
      const start=+Object.keys(strikes)[0];
      assert.ok(start>0&&dur.slice(0,start).reduce((a,b)=>a+b)>=18,msg);
      assert.ok(+Object.keys(cues)[0]<start,msg);
      for(const [j,pt] of Object.entries(cues))assert.ok(pt[1]<0,msg+' warning below floor '+j);
      if(['pipe','flare','eclipse'].includes(name))assert.ok(clip.muzzle[start]&&page.frames.bolt1,msg);
    }
  }
}
console.log(vigil.length,'placements,',keys,'keys,',attacks,'attacks,',live,'live frames');
