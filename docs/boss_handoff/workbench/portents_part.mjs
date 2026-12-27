// node shots/portents_part.mjs <family 0..7> ... : tools/check_portents.mjs for those families only (made from it: every assertion is its own)
// Run from the checkout root. The sheets are baked before the game's own list of foes is read: that takes the remade kinds out of their old families.
import assert from 'node:assert/strict';
import {sites} from '../src/portent_sites.js';
import {portentFamilies,portents} from '../src/foes/portents.js';
import {paint} from '../tools/art/foes/portents/bake.mjs';
import {asBaked,samePack} from '../tools/_asbaked.mjs';
import * as palette from '../tools/art/palette.mjs';

const packs=[];
const ONLY=process.argv.slice(2).map(Number);for(const [i,fam] of portentFamilies.entries())packs.push(ONLY.includes(i)?(await asBaked('foe_'+fam.id)).get('foe_'+fam.id):null);
const {ROOMS,T}=await import('../src/rooms.js');
await import('../src/castle.js');
await import('../src/phobos.js');
const {KINDS}=await import('../src/foes/index.js');
const colors=new Set(),fail=[];
function collect(v){
  if(typeof v==='number')colors.add(v);
  else if(v&&typeof v==='object')Object.values(v).forEach(collect);
}
collect(palette);
const check=(v,reason)=>{if(!v)fail.push(reason)};
const locations=new Map(Object.entries(sites).map(([room,[id,x,y]])=>[id,{room,x,y}]));
assert.equal(locations.size,40);
assert.equal(portents.length,40);
let frames=0,timelines=0,contacts=0,hitTests=0,foes=0;
for(const [g,fam] of portentFamilies.entries()){if(!ONLY.includes(g))continue;
  const page=packs[g].now,b=page;
  assert.deepEqual(samePack('foe_'+fam.id,packs[g]),[]);
  assert.ok(page.lazy&&b.img.w<=2048&&b.img.h<=2048);
  for(const color of new Set(b.img.d))assert.ok(!color||colors.has(color),color.toString(16));
  for(const [id,k] of Object.entries(fam.kinds)){   // (those remade since are not in it: src/foes/redo/)
    const j=portents.findIndex(p=>p[0]===id)%5;
    foes++;
    const {room,x,y}=locations.get(id),r=ROOMS[room];
    r.at(0,0);
    // (a room may have a scenario besides: it leaves alone whoever stands there already, and which room has one is tools/check_scen.mjs's to hold)
    assert.ok(r.kind==='room'&&r.area===k.areas[0]&&(KINDS[id].was||KINDS[id].family)===fam.id,room);
    assert.equal(r.spawns.filter(v=>v.kind===id&&v.x===x&&v.y===y).length,1,id);
    const clips=page.kinds[id],cast=clips.cast;
    for(const [name,an] of Object.entries(clips)){
      if(!an.frames)continue;
      timelines++;frames+=an.frames.length;
      if(Array.isArray(an.dur))assert.equal(an.dur.length,an.frames.length);
      for(const [i,key] of an.frames.entries()){
        const frame=b.frames[key],{x:u,y:v,w,h,ox,oy}=frame;
        if(name==='death'&&i>=10)continue;
        check(w>1&&h>1&&ox<123&&oy<173&&w-ox<147,key+' bounds');
        if(!k.fly&&name!=='jump'&&name!=='death')check(oy===h,key+' floor');
        if(name==='walk'&&!k.fly){
          const {p}=paint(g,j,k,name,i), prior=paint(g,j,k,name,(i+15)%16).p;
          for(const [index,{f,target}] of p.contact.entries()){
            if(f>8){check(target[1]<0,key+' lift');continue}
            check(target[1]===0&&Number.isInteger(target[0]),key+' plant');
            if(!f)continue;
            const prev=prior.contact[index];
            check(prev.target[0]===target[0]+an.adv[i],key+' foot delta');contacts++;
          }
        }
        if(name==='cast'||name==='idle'){
          for(let a=0;a<w;a+=3)for(let z=0;z<h;z+=3){
            if(!b.img.a(u+a,v+z))continue;
            for(const sign of [-1,1]){
              const tx=Math.floor((x+sign*(a-ox))/16),ty=Math.floor((y+z-oy)/16);
              check(r.at(tx,ty)!==T.SOLID,key+' wall '+tx+','+ty);
            }
          }
        }
        if(name!=='cast')continue;
        for(const [left,top,width,height] of cast.strikes[i]||[]){
          check(width>0&&height>0&&top+height<=0,key+' box');
          let ok=false;
          for(let a=0;a<width&&!ok;a++)for(let z=0;z<height;z++){
            const dx=ox+left+a,dy=oy+top+z;
            if(dx>=0&&dy>=0&&dx<w&&dy<h&&b.img.a(u+dx,v+dy)){ok=true;break}
          }
          check(ok,key+' empty strike');
        }
      }
    }
    if(k.fly){
      assert.ok(cast.fire>cast.tell&&cast.bolt.every(v=>b.frames[v]));
    }else{
      const rectangles=Object.values(cast.strikes).flat();
      for(let d=k.w+6;d<=k.reach;d++){
        check(rectangles.some(([a,b,w,h])=>a<d+6&&a+w>d-6&&b<0&&b+h>-54),id+' misses '+d);
        hitTests++;
      }
    }
  }
}
console.log({foes,remade:portents.length-foes,frames,timelines,contacts,hitTests,errors:fail.length});
if(fail.length){console.error([...new Set(fail)].slice(0,50));process.exitCode=1}
