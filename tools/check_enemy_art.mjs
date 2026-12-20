// Compare enemy bakes against a Git revision. Run from the repo root.
// node tools/check_enemy_art.mjs <base revision> <kind> [kind ...]
// A kind's one clip may be named <kind>.<clip> (as _fx.sword: one missile repainted with its kind): its frames may
// change, its timing may not, and every other clip of that kind stays pixel-identical.
// A missile kept in an atlas's `shots` table may be named shot:<name> (shot:bubble): its frames may change, but not
// how many there are, their sizes or their origins.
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
const shotIds=ids.filter(s=>s.startsWith('shot:')).map(s=>s.slice(5));
const kinds=ids.filter(s=>!s.includes('.')&&!s.startsWith('shot:')),one=new Set(ids.filter(s=>s.includes('.')));
const found=new Set();
let clips=0,entries=0,unchanged=0;
for(const [key,a] of Object.entries(old)){
 if(!a.kinds||!(Object.entries(a.kinds).some(([id,an])=>kinds.includes(id)||Object.keys(an).some(n=>one.has(id+'.'+n)))||shotIds.some(n=>a.shots&&a.shots[n])))continue;
 const b=now[key];
 const {frames:af,kinds:ak,...ao}=a,{frames:bf,kinds:bk,...bo}=b;
 assert.deepEqual(ao,bo,key);
 assert.deepEqual(Object.keys(ak).sort(),Object.keys(bk).sort());
 const before=unpack(oldFile(a.src)),after=unpack(fs.readFileSync('assets/'+b.src));
 const allowed=new Set();
 for(const [id,anims] of Object.entries(ak)){
  const changed=kinds.includes(id);
  if(changed)found.add(id);
  assert.deepEqual(Object.keys(anims).sort(),Object.keys(bk[id]).sort());
  for(const [name,spec] of Object.entries(anims)){
   const next=bk[id][name],clip=one.has(id+'.'+name);
   if(clip)found.add(id+'.'+name);
   if((!changed&&!clip)||!Array.isArray(spec.frames)){assert.deepEqual(spec,next);continue;}
   const {frames:prev,...aMeta}=spec,{frames:post,...bMeta}=next;
   assert.deepEqual(aMeta,bMeta,id+'/'+name);
   assert.equal(prev.length,post.length);
   for(const f of prev)allowed.add(f);
   for(const f of post)after(bf[f]);
   clips++;entries+=post.length;
  }
  if(changed&&key==='zombie')for(const f in af)if(f.startsWith('g_'+id+'_'))allowed.add(f);
 }
 for(const n of shotIds)if(ao.shots&&ao.shots[n]){found.add('shot:'+n);for(let i=0;i<ao.shots[n];i++){const f=n+'_'+i,x=af[f],y=bf[f];assert.deepEqual([x.w,x.h,x.ox,x.oy],[y.w,y.h,y.ox,y.oy],key+'/'+f+' size or origin');after(y);allowed.add(f);entries++;}}
 for(const [name,r] of Object.entries(af))if(!allowed.has(name)){
  assert.deepEqual(after(bf[name]),before(r),key+'/'+name);
  unchanged++;
 }
}
assert.deepEqual([...found].sort(),[...new Set(ids)].sort());
console.log({enemies:found.size,clips,entries,unchanged});
