import {ROOMS} from './_rooms.mjs'; import {T} from '../src/rooms.js';
for(const id of process.argv.slice(2)){const r=ROOMS[id];r.at(0,0);console.log(`== ${id} ${r.w}x${r.h} ${r.kind} gins:${(r.gins||[]).map(g=>g.k).join()} liq:${(r.liquids||[]).length} crack:${!!r.crack}`);
 const row=(y,t)=>{const o=[];let a=-1;const s=r.h-1-y;for(let x=0;x<=r.w;x++){const v=x<r.w&&t.includes(r.g[s*r.w+x]);if(v&&a<0)a=x;if(!v&&a>=0){o.push(a===x-1?''+a:a+'-'+(x-1));a=-1}}return o.join(' ')};
 let p=null,p0=0;const L=[];for(let y=0;y<=r.h;y++){const k=y<r.h?row(y,[T.SOLID])+(row(y,[T.PLAT])?'  ='+row(y,[T.PLAT]):''):null;if(k!==p){if(p!==null)L.push(`${p0}${y-1>p0?'..'+(y-1):''}: ${p||'-'}`);p=k;p0=y}}console.log(L.join('\n'))}
