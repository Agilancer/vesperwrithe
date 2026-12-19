// Validates the actual PNGs emitted by px.mjs (one IDAT, filter 0).
// Run from the project root with node tools/test_encounter_pixels.mjs.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
import {roster} from '../src/bosses/covenant.js';
import {P,I} from './art/encounters/_engrave.mjs';

const palette=new Set([I,...Object.values(P).flat()]);
const atlases=JSON.parse(fs.readFileSync('assets/encounters.json','utf8'));
let extras=0, frames=0, strikes=0, pages=0;

function decode(src){
  const png=fs.readFileSync('assets/'+src);
  const w=png.readUInt32BE(16),h=png.readUInt32BE(20),pitch=w*4+1;
  assert(w<=2048 && h<=2048,src);
  assert.equal(png.toString('ascii',37,41),'IDAT');
  const data=inflateSync(png.subarray(41,41+png.readUInt32BE(33)));
  assert.equal(data.length,h*pitch);
  const pixels=new Uint32Array(w*h), out=Buffer.from(pixels.buffer);
  for(let y=0;y<h;y++){
    assert.equal(data[y*pitch],0,'Unexpected PNG filter for '+src);
    data.copy(out,y*w*4,y*pitch+1,(y+1)*pitch);
  }
  for(const c of pixels){
    if(c && (c>>>24!==255 || !palette.has(c)))throw Error('Invalid colour in '+src);
  }
  pages++;
  return {w,pixels};
}

for(const {area} of roster){
  const key='boss_'+area,base=atlases[key],ids=[key,...base.cycle.pages];
  const images=ids.map(id=>decode(atlases[id].src));
  for(const clip of Object.values(base.kinds[area])){
    for(const [i,c] of clip.cells.entries()){
      const samples=[[0,clip.frames[i],c.page],...(c.inlays||[])];
      for(const [at,name,page,sample] of samples){
        const f=atlases[ids[page]].frames[name];
        const {w,pixels}=images[page];
        const occupied=(x,y,width,height)=>{
          for(let v=Math.max(0,y);v<Math.min(f.h,y+height);v++){
            for(let u=Math.max(0,x);u<Math.min(f.w,x+width);u++){
              if(pixels[(f.y+v)*w+f.x+u])return true;
            }
          }
          return false;
        };
        const label=key+' '+name;
        assert(occupied(0,0,f.w,1)&&occupied(0,f.h-1,f.w,1)&&
          occupied(0,0,1,f.h)&&occupied(f.w-1,0,1,f.h),'Loose crop '+label);
        for(const [x,y,width,height] of (sample||c).hits){
          assert(occupied(f.ox+x,f.oy+y,width,height),'Empty strike '+label);
          strikes++;
        }
        if(at)extras++;else frames++;
      }
    }
  }
}
console.log({pages,frames,extras,strikes});
