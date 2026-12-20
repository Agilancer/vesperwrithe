import { I, snap } from './_engrave.mjs';
import { effects } from './_rites.mjs';
export function paint(g,draw){
 const id=g.id;
 draw(g);
 // Apply the floor after the painter has moved airborne art and its volumes.
 if(!['sweep','drive','signature'].includes(g.p.name)){
   g.hits=g.hits.filter(b=>b[1]<0);
   for(const b of g.hits)b[3]=Math.min(-b[1],b[3])
 }
 effects(g);
 g.head=snap(g.head);g.muzzle=snap(g.muzzle);
 const {img,ox,oy}=g;
 img.d.fill(0,(oy-(g.offset?.[1]||0))*img.w);
 img.outline(I);
 let b=img.bounds();
 if(!b||!b.x||!b.y||b.x+b.w>=img.w)throw Error([id,g.p.name,g.p.i,JSON.stringify(b)].join(' '));
 g.done=true;
 return g
}
