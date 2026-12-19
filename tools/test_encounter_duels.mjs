// Deterministic encounter tests. Run with node tools/test_encounter_duels.mjs from game/.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {ART} from '../src/assets.js';
import {duels} from '../src/bosses/duels.js';
import {roster} from '../src/bosses/covenant.js';
import {birth} from '../src/bosses/canticle.js';
ART.atlases=JSON.parse(readFileSync('assets/encounters.json'));
const noop=()=>{},seen=new Set(),actions=new Set(),plans=new Set();
let ticks=0,fixtures=0,contacts=0,guards=0,interrupts=0;
for(const d of roster){
 const id=d.area,atlas='boss_'+id,clips=ART.atlases[atlas].kinds[id],spec=duels[id];
 assert.equal(Object.keys(clips).length,15);
 const b=birth(d);
 const names={S:'sweep',D:'drive',C:'cast',R:'signature',X:spec.id,Y:spec.reply,Z:spec.travel};
 assert(!plans.has(spec.phase.join(' ')));plans.add(spec.phase.join(' '));
 for(const n of [spec.id,spec.reply,spec.travel]){
  assert(!actions.has(n));actions.add(n);
  const cells=clips[n].cells;
  if(n===spec.travel){
   assert.equal(cells[0].dx,0);
   assert(Math.max(...cells.map(c=>Math.abs(c.dx)))>32);
  }else assert(cells.some(c=>c.hits.length),n+' inactive');
  assert.equal(cells[0].hits.length,0,n+' missing windup');
  // Kiln's fifth ember lands beyond the wyrm as the neck settles.
  if(n==='kiln')assert(cells.at(-1).hits.every(b=>b[0]>240));
  else assert(!cells.at(-1).hits.length,n+' active on return');
 }
 for(const name of Object.values(names))assert(spec.phase.some(s=>s.includes(Object.keys(names).find(k=>names[k]===name))),id+' '+name);
 for(const level of [1,2,3])for(const face of [-1,1]){
  const e={atlas,x:620,y:340,face,at:0,t:0,hpMax:d.hp,hp:d.hp};
  const F={p:{x:620+face*169,y:340},G:{save:{hp:1000},rw:1240,shake:0},st:()=>d,
   sfx:noop,debris:noop,an:o=>clips[o.anim],clamp:(x,l,r)=>Math.max(l,Math.min(x,r)),
   anim:(o,n)=>{assert(clips[n],id+' '+n);o.anim=n;o.at=0},
   frame:o=>{let t=o.at;for(const [i,v] of clips[o.anim].dur.entries()){if(t<v)return i;t-=v}return clips[o.anim].dur.length-1},
   len:(o,k)=>clips[k].dur.reduce((a,v)=>a+v),done:o=>o.at>=F.len(o,o.anim),
   strike:(o,q,damage)=>{
    assert([...q,damage].every(Number.isFinite));
    const [x,y,w,h]=q,left=o.x+(o.face===1?x:-x-w);
    if(left<F.p.x+10&&left+w>F.p.x-10&&o.y+y<F.p.y&&o.y+y+h>F.p.y-47){
     contacts++;return true
    }return false
   }};
  b.init(e,F);e.arrived=true;e.level=level;e.hp=e.hpMax*[1,.6,.25][level-1];
  e.left=44;e.right=1196;
  const sequence=new Set();let last;
  for(let j=0;j<2150;j++){
   e.t++;e.at++;ticks++;
   F.p.x=F.clamp(e.x+face*(142+85*Math.sin(j*.017)),24,1216);
   F.p.y=340-Math.max(0,82*Math.sin(j*.03));
   b.think(e,F);
   assert([e.x,e.y,...e.box].every(Number.isFinite),id+' '+e.anim);
   assert(e.x>=e.left&&e.x<=e.right);
   if(e.anim!==last)sequence.add(e.anim);last=e.anim;
   if([spec.id,spec.reply,spec.travel].includes(e.anim))seen.add(e.anim);
  }
  for(const key of ['X','Y','Z'])assert(sequence.has(names[key]),[id,level,face,names[key],...sequence].join(' '));
  if(level>1)assert(sequence.has('signature'),id);
  for(const n of [spec.id,spec.reply,spec.travel]){
    const cells=clips[n].cells;
    for(const rule of ['parry','shell','fragile']){
     const idx=cells.findIndex(c=>c.rule===rule);if(idx<0)continue;
     e.blockUntil=0;e.anim=n;e.at=clips[n].dur.slice(0,idx).reduce((a,b)=>a+b,0);
     const answer=b.hit(e,4,{cls:'slash'},F);
     if(rule==='fragile'){assert.equal(e.anim,'hurt');interrupts++}
     else{assert.equal(answer,false);guards++}
    }
  }
  fixtures++
 }
}
assert.equal(seen.size,93);assert.equal(plans.size,31);
console.log({fixtures,ticks,contacts,guards,interrupts,actions:actions.size,plans:plans.size})
