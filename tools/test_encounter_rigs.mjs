// Instrument the same joint coordinates used by the offline painters.
// Probe rendering uses no pixels and never writes into a runtime atlas.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { roster } from '../src/bosses/covenant.js';
import { tracks } from './art/encounters/_choreography.mjs';
import { score } from './art/encounters/_score.mjs';
const atlas=JSON.parse(fs.readFileSync(new URL('../assets/encounters.json',import.meta.url)));
let checked=0;
function probe(draw,...params){
 const g=score(...params);
 for(const f of ['jewel','line','dot','pen','poly','rose','ring','chain','spark','flash','band','cut','crystal'])g[f]=()=>{};
 draw(g);
 if(!g.p.death)assert(g.links.flat().every(p=>p[1]<=0),[g.id,g.p.name,g.i,'below floor']);
 return g
}
const traces={},layouts=new Map(),actions={},dist=([x,y],[a,b])=>Math.hypot(x-a,y-b);
for(let d of roster){
 const file=new URL('./art/encounters/'+d.area+'.mjs',import.meta.url);
 const {draw}=await import(file),source=fs.readFileSync(file,'utf8');
 assert.equal(typeof draw,'function');
 for(let [,f] of source.matchAll(/from ['"]([^'"]+)['"]/g))assert(['./_print.mjs','./_engrave.mjs'].includes(f),f);
 for(let n of ['sweep','drive','cast','signature'])assert(source.includes(n+':['),d.area+' missing '+n);
 const trace=traces[d.area]={};
 let layout,moves=[];
 for(let [n,frames] of Object.entries(tracks(d))){
   let prev,edges=0,change=0,lastSoles;
   function checkStep(g){
     if(!g.walk||!g.support.length)return;
     assert(g.support.some(q=>q.y<=-1&&q.y>=-1.5),[d.area,g.i,'all feet lifted']);
     const soles=g.support.map(q=>q.planted?q.px+Math.round(g.travel+1e-7):null);
     if(lastSoles)soles.forEach((px,j)=>{
       if(px!==null&&lastSoles[j]!==null){
         assert.equal(px,lastSoles[j],[d.area,g.i,j,'sliding support']);checked++
       }
     });
     lastSoles=soles
   }
   for(let i=0;i<frames.length;i++){
     let g=probe(draw,d,n,i);checkStep(g);
     assert(g.links.length>1&&g.body[2]>0&&g.body[3]>0,[d.area,n,i,g.body]);
     let shape=g.links.map(c=>c.length).join('/');
     if(!layout)layout=shape;
     assert.equal(shape,layout,[d.area,n,i].join('/'));
     let pts=g.links.flat();
     trace[n+i]=g.links;
     const extra=atlas['boss_'+d.area].kinds[d.area][n].cells[i].inlays||[];
     if(n==='walk')assert.equal(extra.length,frames[i]-1);
     for(const [idx,[at,key,page]] of extra.entries()){
       const end=frames.slice(0,i+1).reduce((a,b)=>a+b);
       assert.equal(at,end-extra.length+idx);
       const sub=probe(draw,d,n,i,(idx+1)/(extra.length+1));checkStep(sub);
       assert.equal(sub.links.map(c=>c.length).join('/'),shape);
       trace[key]=sub.links
     }
     if(prev){
       let jump=Math.max(...prev.map((p,j)=>dist(p,pts[j])));
       change+=jump;
       if(i===11||i===15)edges=Math.max(edges,jump)
     }
     prev=pts
   }
   if(['sweep','drive','signature','cast',...Object.keys(tracks(d)).slice(-3)].includes(n)){
     assert(change>25,d.area+' static '+n);
     if(n==='drive'||n==='sweep')moves.push(Math.round(edges));
     let path=frames.map((_,i)=>trace[n+i]);let id=JSON.stringify(path);
     assert(!actions[id]);actions[id]=true
   }
 }
 for(const [j,row] of atlas['boss_'+d.area].cycle.stops.entries()){
   for(const [s,[key]] of row.entries()){
     const g=probe(draw,d,'walk',j,0,(s+1)/3);
     assert.equal(g.links.map(c=>c.length).join('/'),layout);
     trace[key]=g.links
   }
 }
 layout=layout.split('/').sort().join('/');
 assert(!layouts.has(layout),d.area+' repeats the branch lengths of '+layouts.get(layout));
 layouts.set(layout,d.area);
 console.log(d.area,trace.idle0.reduce((s,row)=>s+row.length-1,0),'segments, peak contact transition in pixels',...moves)
}
console.log(checked,'planted-foot comparisons');
console.log(layouts.size,'branch layouts,',Object.keys(actions).length,'attack traces');
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(traces));
