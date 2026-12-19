// Hero-only update. Weapon angles, trails and pack names come from the unmodified weapons.
import fs from 'node:fs';
import {bakeHero} from './art/hero.mjs';
import assert from 'node:assert/strict';
const path='assets/art.json',art=JSON.parse(fs.readFileSync(path)),h=art.atlases.hero;
const data=bakeHero(),b=data.atlas.build(),cloth=data.clothMap(b);
assert(Math.max(b.img.w,b.img.h)<=4096);
for (const [key,anim] of Object.entries(h.anims))if(!key.startsWith('run_')&&!['doubleJump','silverToss','bellguard','murderStep','gallowsHeel','vesperOath'].includes(key)){
 assert(JSON.stringify(data.anims[key])===JSON.stringify(anim),key+' metadata diverged from original');
}
assert(JSON.stringify(data.tsets)===JSON.stringify(h.tsets),'Existing weapon geometry differs. Rebuild the full project first.');
for(const [name,an] of Object.entries(data.anims))if(an.offset){
 const base=data.anims[name.slice(4)+'_stand'];
 for(let j=0;j<an.frames.length;j++){
  const i=Math.floor(j/data.anims.run.frames.length);
  for(const k of ['hd','sh','hf'])if(base[k])assert(an[k][j].every((v,l)=>v===base[k][i][l]+an.offset[j][l]),name+' '+k+' '+j);
 }
}
b.img.save('assets/'+h.src);cloth.save('assets/'+h.cloth);
h.frames=b.frames;h.anims=data.anims;
fs.writeFileSync(path,JSON.stringify(art));
console.log('Hero',b.img.w,b.img.h,Object.keys(h.anims).length,'animations.',Object.values(h.anims).reduce((s,a)=>s+(a.offset?.length||0),0),'running combinations.');
