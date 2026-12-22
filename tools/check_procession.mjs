// Run at the checkout root after node tools/bake_packs.mjs foe_procession_.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ROOMS,T} from '../src/rooms.js';
import {ART,draw} from '../src/assets.js';
import '../src/castle.js';
import '../src/phobos.js';
import '../src/woods.js';
import {KINDS} from '../src/foes/index.js';
import {BOSSES} from '../src/bosses/index.js';
import {procession} from '../src/foes/procession_roster.js';
import {readPng} from './art/arealib/png.mjs';
import * as palette from './art/palette.mjs';

const colors=new Set();
function collect(v){
  if(typeof v==='number')colors.add(v);
  else if(v&&typeof v==='object')Object.values(v).forEach(collect);
}
collect(palette);
const atlases=JSON.parse(fs.readFileSync('assets/art.json')).atlases;
assert.equal(new Set(procession.map(k=>k.id)).size,40);
let keys=0,attacks=0,live=0;
// node tools/check_procession.mjs [n ...]: only those companies (a painter checking its own while others bake theirs)
const only=new Set(process.argv.slice(2).map(Number));
for(const k of procession){
  if(only.size&&!only.has(k.n))continue;
  const {room,id,atlas,x,y,drill}=k,r=ROOMS[room];
  r.at(0,0);
  if(!k.elite){
    assert.ok(KINDS[id]&&!KINDS[id].areas.length);
    assert.equal(r.spawns.filter(s=>s.kind===id&&s.x===x&&s.y===y).length,1,id);
  }else{
    const b=BOSSES[id];
    assert.equal(b.field.room,room);
    assert.ok(b.field.x0*16<x-k.w&&b.field.x1*16>x+k.w);
    for(let tx=b.field.x0;tx<b.field.x1;tx++){
      assert.equal(r.at(tx,y/16),T.SOLID,room+' floor '+tx);
      assert.ok(!r.bridge||tx*16<r.bridge.x0||tx*16>=r.bridge.x1,room+' bridge '+tx);
    }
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
  for(const key of ['shot0','shot1','shot2'])assert.ok(page.frames[key]);
  if(k.n===17)assert.ok(KINDS.procession_steed&&page.kinds.procession_steed.charge);
  if(k.n>=39)assert.ok(page.frames.set0&&page.frames.set1);
  const clips=page.kinds[id];
  if(clips.idle2)for(const name of ['march','hurt','dodge',...k.elite?[]:['death',...drill]])assert.ok(clips[name+'2'],id+' '+name+'2');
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
      if(name==='idle'&&![3,4,8,29,31,32].includes(k.n))assert.ok(f.oy-f.h<3,msg+' floating '+j);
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
      const start=+Object.keys(clip.muzzle)[0];
      assert.deepEqual(Object.keys(clip.muzzle),['6','7','8'],msg);
      for(const pt of Object.values(clip.muzzle))assert.ok(pt.every(Number.isFinite),msg);
      for(const j in strikes)assert.ok(clip.muzzle[j],msg+' inactive strike');
      assert.ok(start>0&&dur.slice(0,start).reduce((a,b)=>a+b)>=18,msg);
      assert.deepEqual(Object.keys(cues),['3','4'],msg);
      for(const [j,pt] of Object.entries(cues))assert.ok(pt[1]<0,msg+' warning below floor '+j);
    }
  }
}
console.log(procession.length,'placements,',keys,'keys,',attacks,'attacks,',live,'live frames');
