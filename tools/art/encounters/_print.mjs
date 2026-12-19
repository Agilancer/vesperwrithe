import { Atlas } from '../px.mjs';
import { roster } from '../../../src/bosses/covenant.js';
import { tracks, stride } from './_choreography.mjs';
import { paint } from './_paint.mjs';
import contacts from './_contacts.json' with {type:'json'};
import { score } from './_score.mjs';
import { canvas, P, I, TAU, polar, sin, add } from './_engrave.mjs';
import { crystal } from './_geometry.mjs';

// The atlas builder uses height-sorted shelves. Predict that height with
// the same one-pixel gutters so page breaks never depend on an area guess.

function fits(atlas,w,h){
 const rows=atlas.items.map(it=>it.img);rows.push({w,h});rows.sort((a,b)=>b.h-a.h);
 let x=0,y=0;
 for(const r of rows){
   if(x+r.w+1>2048)x=0;
   if(!x)y+=r.h+1;
   x+=r.w+1
 }
 return y<=2048
}

function magic(atlas,d){
 const C=P[d.light];
 for(let i=0;i<6;i++){
   for(const seed of [true,false]){
     const g=canvas(),q=[0,-50];
     if(seed){
       const spin=i*TAU/6+(d.index%7)*.38,rays=3+d.index%5;
       for(let j=0;j<rays;j++){
         const a=spin+j*TAU/rays,m=polar(q,a,5),n=polar(q,a+.47,10);
         switch(d.area){
          case 'cinder':case 'tanners':case 'foundry':case 'keep':
           g.pen(m,n,3,C,3,'leaf');break;
          case 'road':case 'conservatory':case 'ramparts':case 'magesrise':
           g.pen(m,n,3,C,-1,'thorn');g.line(C[5],m,n);break;
          case 'mirrors':case 'alpha':case 'lab':case 'observatory':
           crystal(g,m,n,3,C);break;
          case 'hall':case 'dukesrow':case 'chainmarket':case 'clock':
           g.ring(m,5,3,P.gold,a);g.jewel(n,2,C);break;
          case 'boneyards':case 'ossuary':case 'undercroft':case 'aqueduct':
           g.pen(m,n,2,P.bone,0,'wire');g.jewel(n,2,C);break;
          default:g.line(C[3],m,n,polar(q,a+TAU/rays,5));g.dot(C[5],n,2)
         }
       }
       g.jewel(q,6,P[d.accent]);g.jewel(q,4,C);g.spark(q,5,C)
     }else{
       const material=P[d.shell],accent=P[d.accent];
       for(let j=-2;j<=2;j++){
         let a=[j*4,-1],b=[j*6+2*sin(i*TAU/6+j),-49+Math.abs(j)*(5+d.index%6)];
         if(d.light==='fire'||d.light==='red')g.pen(a,b,6,C,4*sin(i*TAU/6+j),'leaf');
         else crystal(g,a,b,5,C);
         if(j)g.line(accent[4],a,add(b,0,4))
       }
       g.ring([0,-4],14,3,accent);
       const seal=[0,-24+2*sin(i*TAU/6)];
       g.rose(seal,9,material,C,3+d.index%6,i*TAU/6);
       g.spark(seal,5,C)
     }
     atlas.add((seed?'seed':'thorn')+i,g.img.outline(I),{ox:g.ox,oy:g.oy-(seed?50:0)})
   }
 }
}

export function forge(area,draw){
 const d=roster.find(x=>x.area===area),a={},pages=[],atlas=new Atlas(2048);
 magic(atlas,d);
 let target=atlas;
 const stops=[];
 for(const [name,dur] of Object.entries(tracks(d))){
   const clip=a[name]={frames:[],dur,loop:name==='idle'||name==='walk',cells:[]};
   // Extra poses are visual only. The game still advances the original
   // cells for collisions, events and attack timing.
   function store(key,{img,ox,oy,offset=[0,0]}){
     const {w,h}=img.bounds();
     if(!fits(target,w,h)){
       target=new Atlas(2048);pages.push({name:'act_'+area+'_'+pages.length,atlas:target})
     }
     target.add(key,img,{ox:ox-offset[0],oy:oy-offset[1]});
     return pages.length
   }
   let tick=0,prior;
   for(let i=0;i<dur.length;i++){
     const current=paint(score(d,name,i),draw),key=name+i;
     const {hits,muzzle,head}=current;
     // Combat volumes are fixed, independent of the painted pose.
     const body=contacts[area].body[name]?.[i]||current.body;
     const cell={page:store(key,current),body,hits,muzzle,head};
     if(current.rule)cell.rule=current.rule;
     if(current.advance!==undefined)cell.dx=current.advance;
     clip.frames.push(key);clip.cells.push(cell);
     if(prior){
       const prev=clip.cells[i-1],hold=dur[i-1];
       const gap=Math.max(...current.links.flat().map((v,k)=>Math.hypot(v[0]-prior[k][0],v[1]-prior[k][1])));
       const custom=!contacts[area].body[name];
       const count=name==='pendulum'?hold-1:custom?Math.min(hold-1,Math.floor(Math.max(gap,Math.abs((current.advance||0)-(prev.dx||0)))/15)):name==='walk'?hold-1:(prev.hits.length&&name!=='signature')||name==='death'||gap<24?0:Math.min(hold-1,3,Math.floor(gap/22));
       for(let r=1;r<=count;r++){
         const inlay=paint(score(d,name,i-1,r/(count+1)),draw);
         const k=name+(i-1)+'_'+r;
         const sample=[tick-count+r-1,k,store(k,inlay)];
         if(custom)sample.push({body:inlay.body,hits:inlay.hits,head:inlay.head,muzzle:inlay.muzzle,dx:inlay.advance,rule:inlay.rule});
         (prev.inlays??=[]).push(sample)
       }
     }
     prior=current.links.flat();
     tick+=dur[i]
   }
   if(name==='walk'){
     // The AI may stop at any point in a stride. Match the nearest
     // pose, then let the soles settle during the opening attack hold.
     // The attack clock, movement and collisions run uninterrupted.
     if(scoreHasFeet(draw,d)){
       for(let j=0;j<dur.length;j++){
         const row=[];
         for(let s=1;s<=2;s++){
           const key='stop'+j+'_'+s;
           row.push([key,store(key,paint(score(d,name,j,0,s/3),draw))])
         }
         stops.push(row)
       }
     }
     const i=dur.length-1;
     for(let r=1;r<dur[i];r++){
       const k=name+i+'_'+r;
       (clip.cells[i].inlays??=[]).push([tick-dur[i]+r,k,store(k,paint(score(d,name,i,r/dur[i]),draw))])
     }
   }
 }
 let reachMap={};
 for(let name of ['sweep','drive','signature'])reachMap[name]=reach(a[name]);
 return {atlas,pages,meta:{kinds:{[area]:a},cycle:{stops,reach:reachMap,pages:pages.map(p=>p.name),step:stride(d)/a.walk.dur.reduce((a,b)=>a+b)}}}
}

function scoreHasFeet(draw,d){
 const g=score(d,'walk',0);draw(g);return g.support.length>0
}

export function reach(clip){
 const h=clip.cells.flatMap(c=>c.hits).filter(r=>r[1]+r[3]>-47&&r[1]<0);
 return [Math.min(...h.map(r=>r[0])),Math.max(...h.map(r=>r[0]+r[2]))]
}
