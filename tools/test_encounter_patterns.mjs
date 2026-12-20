// A conservative dodge probe. A standing Straker at the locked marker
// has base run speed, full jumps and no dash or invulnerability.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {roster} from '../src/bosses/covenant.js';
import {invoke,magicStep,scores} from '../src/bosses/rites.js';
const atlases=JSON.parse(fs.readFileSync('assets/encounters.json'));
let events=0,cases=0,misses=[];
for(const d of roster){
 const id=d.area,cell=atlases['boss_'+id].kinds[id].cast.cells[12];
 assert.equal(new Set(scores[id][4]).size,3,id);
 for(const level of [1,2,3])for(const face of [-1,1])for(const distance of [75,190,312]){
   const e={level,face,x:400,y:320,home:320,left:64,right:736,turn:level+2,magic:[]};
   const x=e.x+distance*face;
   e.mark=[x,320];let tick=0,history=[];
   const F={G:{rw:800},clamp:(x,l,h)=>Math.min(h,Math.max(l,x)),st:()=>d,
    strike:(e,[u,v,w,h],damage)=>{
     assert([u,v,w,h,damage].every(Number.isFinite)&&w>0&&h>0&&damage>0,id);
     history.push([tick,e.x+(face>0?u:-u-w),e.y+v,w,h]);events++
    }};
   invoke(e,F,d,cell);assert(e.magic.length,id);
   while(e.magic.length&&tick<400){tick++;magicStep(e,F)}
   assert(!e.magic.length&&history.length,id+' stuck or empty');
   let escaped=false;cases++;
   // A marked cast has at least 20 ticks of warning before release.
   outer:for(const direction of [1,-1,0])for(const start of [-12,0,12,24,45])for(const jump of [500,-8,0,8,16,24,32,40,48,56,64,80]){
    if(history.every(([t,u,v,w,h])=>{
      const px=F.clamp(x+direction*Math.max(0,t-start)*2,16,784),j=Math.max(0,t-jump);
      const py=320+Math.min(0,-5.5*j+.215*j*(j+1)/2);
      return px+6<=u||px-6>=u+w||py<=v||py-54>=v+h
    })){escaped=true;break outer}
   }
   if(!escaped)escaped=canDodge(x,tick,history);
   if(!escaped)misses.push([id,level,face,distance])
 }
}
console.log({events,cases,misses});
assert.equal(misses.length,0,'Inspect the marked cast with no sampled route');
// Fallback for long salvos. Search 2 px horizontal steps and the 51
// ticks of each ballistic arc. A second jump requires landing first.
function canDodge(start,end,history){
 const full=(1n<<379n)-1n;
 let row=Array(51).fill(0n);row[0]=1n<<BigInt((start-22)>>1);
 let index=0;
 for(let t=-12;t<=end;t++){
  let next=Array(51).fill(0n),active=[];
  while(index<history.length&&history[index][0]===t){
    const [,x,y,w,h]=history[index++];
    let lo=Math.max(0,Math.floor((x-6-22)/2)+1),hi=Math.min(379,Math.ceil((x+w+6-22)/2));
    if(lo<hi)active.push([y,y+h,~(((1n<<BigInt(hi-lo))-1n)<<BigInt(lo))])
  }
  let any=false;
  for(let j=0;j<row.length;j++){
   const r=j===0?row[0]|row[50]:row[j-1];
   if(!r)continue;
   let places=(r|(r<<1n)|(r>>1n))&full;
   const foot=320-5.5*j+.215*j*(j+1)/2;
   for(const [top,bottom,mask] of active)if(foot>top&&foot-54<bottom)places&=mask;
   next[j]=places;if(places)any=true
  }
  if(!any)return false;
  row=next
 }
 return true
}
