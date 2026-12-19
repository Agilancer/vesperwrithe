// The opt-in fights have their own pack directory. Never write a campaign page.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {roster} from '../src/bosses/covenant.js';
const ids=process.argv.slice(2),path='assets/encounters.json';
for(const id of ids)if(!roster.some(d=>d.area===id))throw Error(id);
const data=ids.length&&existsSync(path)?JSON.parse(readFileSync(path)):{};
mkdirSync('assets/encounters',{recursive:true});
for(const {area} of roster){
 if(ids.length&&!ids.includes(area))continue;
 const {bake}=await import('./art/encounters/'+area+'.mjs');
 const {atlas,pages,meta}=await bake();
 const base='boss_'+area;
 for(const key of data[base]?.cycle.pages||[])delete data[key];
 for(const {name,atlas:page} of [{name:base,atlas},...pages]){
  const {img,frames}=page.build();
  if(img.w>2048||img.h>2048)throw Error(name);
  const src='encounters/'+name+'.png';
  img.save('assets/'+src);
  data[name]={...name===base?meta:{},src,frames,lazy:true}
 }
 console.log(area,pages.length+1)
}
writeFileSync(path,JSON.stringify(data));
