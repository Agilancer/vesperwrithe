// Geometry and event data come from the very same solved pose. Pack by
// encounter to keep the phone's lazy atlas cache independent of roster size.
import {Atlas} from '../px.mjs';
import {movement} from '../foes/procession/timing.mjs';
import {procession} from '../../../src/foes/procession_roster.js';
import {accessories} from '../foes/procession/props.mjs';
import * as palette from '../palette.mjs';
import fs from 'node:fs';

const colors=new Set();
function add(o){
 if(typeof o==='number')colors.add(o);
 else if(o&&typeof o==='object')Object.values(o).forEach(add);
}
add(palette);
function family(n){
 if(n>=39)return 'finale';
 if((n-1)%20>=16)return 'lords';
 if([1,2,4,7,8,10,16,24,32,34].includes(n))return 'beasts';
 return n<23?'court':'outcasts';
}
// A repainted kind has a painter of its own: tools/art/foes/procession/redo/pNN.mjs (draw, and a plan for its clips).
const redo=n=>new URL('../foes/procession/redo/p'+String(n).padStart(2,'0')+'.mjs',import.meta.url);
export async function page(k){
 const own=fs.existsSync(redo(k.n));
 const mod=await import(own?redo(k.n).href:'../foes/procession/'+family(k.n)+'.mjs');
 const atlas=new Atlas(k.elite?2048:1536),kinds={};
 function append(id,clips,draw){
   const anims=kinds[id]={_relief:false};
   for(const [name,{frames,loop}] of Object.entries(clips)){
     const clip=anims[name]={loop,frames:[],dur:[],adv:[],body:[],strikes:{},cues:{},muzzle:{}};
     for(let j=0;j<frames.length;j++){
       const f=frames[j],key=(id===k.id?'':'horse_')+name+'_'+j;
       const {F,boxes,body,tip,anch,fl}=draw(k,f,frames[j-1]);
       // points that ride the pose: where each strip of cloth hangs (src/foecloth.js) and where it burns (src/flames.js)
       if(anch)for(const [q,p] of Object.entries(anch))((clip.cl??={})[q]??=[])[j]=p.map(Math.round);
       if(fl)(clip.fl??=[])[j]=fl.map(p=>p.map(Math.round));
       const b=F.img.bounds();
       if(!b||!b.x||!b.y||b.x+b.w===F.w)throw Error(k.id+' '+key+' canvas edge '+JSON.stringify(b));
       for(let n=0;n<F.img.d.length;n++)if(F.img.d[n]&&!colors.has(F.img.d[n]))F.img.d[n]=palette.INK;
       atlas.add(key,F.img,{ox:F.ox,oy:F.oy});
       clip.frames.push(key);clip.dur.push(f.d);clip.adv.push(f.adv||0);clip.body.push(body.map(Math.round));
       if(f.tip)clip.cues[j]=[Math.round(tip[0])-2,Math.min(-4,Math.round(tip[1])-2),4,4];
       if(f.live){
         clip.muzzle[j]=tip.map(Math.round);
         const segments=boxes.map(([x,y,w,h])=>[x,y,w,Math.min(-y,h)].map(Math.round)).filter(b=>b[2]>0&&b[3]>0);
         if(segments.length)clip.strikes[j]=[f.live,segments];
       }
     }
   }
 }
 const clips=movement(k,mod.plan);
 append(k.id,clips,mod.draw);
 if(k.n===17)append('procession_steed',Object.fromEntries(['idle','march','charge','rear','hurt','death'].map(n=>[n,clips[n]])),mod.charger);
 accessories(atlas,k,mod);
 mod.props?.(atlas,k);   // a repainted kind's own missiles and pieces
 // ... which may bear the names of the old ones (shot0..2, bird0..2) to take their place: the last of a name stands
 const last=new Map(atlas.items.map((it,i)=>[it.name,i]));
 atlas.items=atlas.items.filter((it,i)=>last.get(it.name)===i);
 // every piece on the master palette, the missiles and props too (the lit outline's tint is not of it)
 for(const it of atlas.items)for(let n=0;n<it.img.d.length;n++)if(it.img.d[n]&&!colors.has(it.img.d[n]))it.img.d[n]=palette.INK;
 return {name:k.atlas,atlas,meta:{kinds}};
}
export async function bakePack({filter=''}={}){
 const pages=[];
 for(const k of procession)if(k.atlas.includes(filter))pages.push(await page(k));
 return pages;
}
