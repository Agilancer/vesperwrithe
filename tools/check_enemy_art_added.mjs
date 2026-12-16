// Compare enemy bakes against a Git revision when kinds GAIN clips (a jump, a land, a new move). Run from the repo root.
// node tools/check_enemy_art_added.mjs <base revision> <kind> [kind ...]
// Every clip the base had keeps its timing, meta and pixels; new clips are listed. (No new clips: tools/check_enemy_art.mjs.)
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {inflateSync} from 'node:zlib';

const [ref,...ids]=process.argv.slice(2);
if(!ref||ref.startsWith('-')||!ids.length) throw Error('Pass a base git revision followed by the changed enemy IDs.');
const oldFile=p=>execFileSync('git',['show',ref+':assets/'+p],{maxBuffer:32*1024*1024});
const old=JSON.parse(oldFile('art.json')).atlases;
const now=JSON.parse(fs.readFileSync('assets/art.json')).atlases;
// px.mjs emits 8-bit RGBA scanlines with filter 0. Fail closed if its encoder changes.
function unpack(b){
 const w=b.readUInt32BE(16),h=b.readUInt32BE(20),parts=[];
 assert.equal(b.readUInt16BE(24),0x0806);
 assert(w<=2048&&h<=2048);
 for(let p=8;p+12<=b.length;){
  const n=b.readUInt32BE(p);
  if(b.toString('ascii',p+4,p+8)==='IDAT')parts.push(b.subarray(p+8,p+8+n));
  p+=12+n;
 }
 const data=inflateSync(Buffer.concat(parts)),stride=4*w+1;
 assert.equal(data.length,stride*h);
 for(let y=0;y<h;y++)assert.equal(data[y*stride],0);
 return r=>{
  assert(r&&r.w>0&&r.h>0&&r.x>=0&&r.y>=0&&r.x+r.w<=w&&r.y+r.h<=h);
  const pixels=Buffer.alloc(4*r.w*r.h);
  for(let i=0;i<r.h;i++){
   const p=(r.y+i)*stride+1+r.x*4;
   data.copy(pixels,i*r.w*4,p,p+r.w*4);
  }
  return {pixels,ox:r.ox,oy:r.oy,w:r.w,h:r.h};
 };
}
const kinds=ids;let clips=0,entries=0,added=0;const found=new Set();
for(const [key,a] of Object.entries(old)){
 if(!a.kinds||!Object.keys(a.kinds).some(id=>kinds.includes(id)))continue;
 const b=now[key];const {frames:af,kinds:ak,...ao}=a,{frames:bf,kinds:bk,...bo}=b;assert.deepEqual(ao,bo,key);
 const before=unpack(oldFile(a.src)),after=unpack(fs.readFileSync('assets/'+b.src));
 for(const [id,anims] of Object.entries(ak)){
  for(const n of Object.keys(anims))assert(n in bk[id],key+' '+id+' lost '+n);
  if(kinds.includes(id))found.add(id);
  for(const [name,spec] of Object.entries(anims)){const next=bk[id][name];
   if(!Array.isArray(spec.frames)){assert.deepEqual(spec,next,id+'/'+name);continue;}
   const {frames:prev,...aM}=spec,{frames:post,...bM}=next;assert.deepEqual(aM,bM,id+'/'+name);assert.equal(prev.length,post.length);
   prev.forEach((f,i)=>assert.deepEqual(after(bf[post[i]]),before(af[f]),key+'/'+id+'/'+name+'#'+i));clips++;entries+=post.length;}
  for(const [name,spec] of Object.entries(bk[id]))if(!(name in anims)){if(Array.isArray(spec.frames))for(const f of spec.frames)after(bf[f]);added++;console.log('  new',key,id,name,spec.frames.length+'f',JSON.stringify(spec.dur),spec.hit?'hit '+spec.hit:'');}
 }
 for(const id of Object.keys(bk))assert(id in ak,key+' gained kind '+id);
}
assert.deepEqual([...found].sort(),[...new Set(ids)].sort());
console.log({enemies:found.size,clips,entries,added});
