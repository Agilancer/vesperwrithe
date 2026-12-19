// From the project root, node tools/check_wake.mjs
import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as palette from './art/palette.mjs';
import { C } from './art/px.mjs';
import { bakePair, paint } from './art/foes/_wake.mjs';
import { wakeFamilies, wakeIds } from '../src/foes/wake.js';

const packs=JSON.parse(fs.readFileSync('assets/art.json','utf8')).atlases;
const colors=new Set();
function collect(o){
  if(typeof o==='number')colors.add(o);
  else if(o&&typeof o==='object')Object.values(o).forEach(collect);
}
collect(palette);
let total=0, active=0;
for(const [index,family] of wakeFamilies.entries()){
  const name='foe_'+family.id, pack=packs[name];
  const {atlas,meta}=bakePair(index),{img,frames}=atlas.build();
  assert.equal(pack.lazy,true);
  assert.equal(pack.src,'packs/'+name+'.png');
  assert.deepEqual(pack.frames,frames);
  assert.deepEqual(pack.kinds,JSON.parse(JSON.stringify(meta.kinds)));
  assert.ok(img.w<=2048&&img.h<=2048);
  assert.ok(fs.readFileSync('assets/'+pack.src).equals(img.png()),'Rebake '+name+' with the same PNG encoder');
  for(const [id,st] of Object.entries(family.kinds)){
    const k=wakeIds.indexOf(id),clips=pack.kinds[id],cast=clips.cast;
    for(const hex of st.bits)assert.ok(colors.has(C(hex)),hex);
    const live=Object.keys(cast.strikes).map(Number);
    assert.ok(live[0]>cast.tell&&cast.hold>=12&&live.at(-1)<cast.frames.length-1);
    // Standing Straker is 12 x 54. Sweep every launch distance on level ground.
    const contacts=Object.values(cast.strikes).flat();
    for(let d=st.w+6;d<=st.reach;d++)
      assert.ok(contacts.some(([x,y,w,h])=>x<d+6&&x+w>d-6&&y+h>-54&&y<0),id+' misses at '+d);
    for(const [state,n] of Object.entries({idle:12,walk:16,jump:3,land:3,cast:22,hurt:4,death:16})){
      const clip=clips[state];
      assert.equal(clip.frames.length,n);
      if(Array.isArray(clip.dur))assert.equal(clip.dur.length,n);
      for(const [i,key] of clip.frames.entries()){
        total++;
        const f=frames[key];
        assert.ok(f.ox>0&&f.ox<f.w);
        if(state!=='jump')assert.equal(f.oy,f.h,key);
        else assert.ok(f.oy>=f.h);
        if(state==='walk'){
          const {p}=paint(k,state,i);
          // Grounded hand for the crawler, heel otherwise. One foot plants
          // on 0 and the other on 8, including the cyclic transition.
          for(const side of [0,1]){
            const j=(i+8*side)%16;
            const [x,y]=k?(side?p.left:p.right).end:(side?p.near:p.far).wrist;
            const ground=k?-3:-5;
            if(j<8)assert.deepEqual([x+j*clip.adv[i],y],[clip.contact[8*side],ground],key);
            else assert.ok(y<ground,key);
          }
        }
        const strikes=clip.strikes?.[i];
        if(!strikes)continue;
        active++;
        for(const [x,y,w,h] of strikes){
          assert.ok(w>0&&h>0&&y+h<=0,key);
          let painted=false;
          for(let a=0;a<w&&!painted;a++)for(let b=0;b<h;b++){
            const u=f.ox+x+a,v=f.oy+y+b;
            if(u>=0&&u<f.w&&v>=0&&v<f.h&&img.get(f.x+u,f.y+v)){painted=true;break;}
          }
          assert.ok(painted,key+' empty strike '+[x,y,w,h]);
        }
      }
    }
  }
  for(let i=0;i<img.d.length;i++){
    const c=img.d[i];
    if(!c)continue;
    assert.equal(c>>>24,255);
    assert.ok(colors.has(c),name+' foreign colour at '+i);
    const x=i%img.w,y=Math.floor(i/img.w);
    assert.ok(img.get(x-1,y)||img.get(x+1,y)||img.get(x,y-1)||img.get(x,y+1),name+' orphan at '+[x,y]);
  }
}
console.log(wakeIds.length+' foes, '+total+' frames, '+active+' active drawings verified');
