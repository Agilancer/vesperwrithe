// Hero-only update (both his sheets: hero and hero_moves, tools/art/hero.mjs writeHero). Weapon angles, trails and pack
// names come from the unmodified weapons. A clip re-keyed on purpose is named: REKEY=heel node tools/bake_stride.mjs
import fs from 'node:fs';
import {writeHero,MOVES} from './art/hero.mjs';
import assert from 'node:assert/strict';
const path='assets/art.json',art=JSON.parse(fs.readFileSync(path)),h=art.atlases.hero;
const old=JSON.parse(JSON.stringify(h)),data=writeHero(art),b=data.built.hero;
for (const [key,anim] of Object.entries(old.anims))if(!key.startsWith('run_')&&!MOVES.includes(key)&&!(process.env.REKEY||'').split(',').includes(key)){
 assert(JSON.stringify(data.anims[key])===JSON.stringify(anim),key+' metadata diverged from original');
}
assert(JSON.stringify(data.tsets)===JSON.stringify(old.tsets),'Existing weapon geometry differs. Rebuild the full project first.');
for(const [name,an] of Object.entries(data.anims))if(an.offset){
 const base=data.anims[name.slice(4)+'_stand'];
 for(let j=0;j<an.frames.length;j++){
  const i=Math.floor(j/data.anims.run.frames.length);
  for(const k of ['hd','sh','hf'])if(base[k])assert(an[k][j].every((v,l)=>v===base[k][i][l]+an.offset[j][l]),name+' '+k+' '+j);
 }
}
fs.writeFileSync(path,JSON.stringify(art));
console.log('Hero',b.img.w,b.img.h,'+',data.built.hero_moves.img.w,data.built.hero_moves.img.h,Object.keys(art.atlases.hero.anims).length,'animations.',Object.values(art.atlases.hero.anims).reduce((s,a)=>s+(a.offset?.length||0),0),'running combinations.');
