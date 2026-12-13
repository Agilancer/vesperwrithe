import {localScenes} from './local.mjs'
// Build furnished alcoves from the area's own pixel painters, preserving all native detail.
import {Img} from '../px.mjs'
import {box,ol,chainS,cloth,rivet,idx} from '../deco/_craft.mjs'
import {ENV as E,ARMS,ZOMBIE} from '../palette.mjs'
import {LOOK} from '../phobos/looks.mjs'
import {bakeDistrict} from '../phobos/tiles.mjs'
import {THEMES} from '../tiles.mjs'
export async function furnish(id,spec,set){
  if(id==='oubliette')return
  if(!THEMES.includes(id)&&!["hall","library"].includes(id))localScenes(id,spec,set)
  const local=spec.source||id
  let parts=[]
  if(THEMES.includes(local)){
    const {atlas,meta}=await (await import('../deco/'+local+'.mjs')).bake()
    parts=atlas.items.filter((p,i)=>!meta.props[i].flame&&meta.props[i].at!=='ceil'&&p.img.w<=58&&p.img.h<=52)
  }else if(LOOK[local]){
    parts=bakeDistrict(local).items.filter(t=>t.name.startsWith('feat')&&!t.meta.light&&t.img.w<=58&&t.img.h<=52)
  }
  const ramps={...ARMS,...ZOMBIE,...E},R=ramps[spec.stone],A=ramps[spec.edge],C=ramps[spec.cloth]
  const P=spec.profile.split(' ').map(Number)
  const slots=[3,6,8,13,16,18,4,10,2,15]
  for(let j=0;j<Math.min(parts.length,slots.length);j++){
    const {name,img}=parts[j],h=img.h,w=img.w,x=48-(w>>1),m=Math.max(13,(w>>1)+5),y=71-h
    const a=new Img(96,88),b=(x,y,w,h,r=R,v=2)=>box(a,x,y,w,h,r,v)
    const wall=j===2||j===6||j===8
    if(j%3===0||wall){
      for(let u=-m;u<=m;u++){
        const z=y-4-P[Math.floor(Math.abs(u)*7/m)]
        a.rect(48+u,z,1,71-z,idx(R,1))
        a.rect(48+u,z,1,3,idx(A,2))
      }
    }
    for(let d of [-1,1]){
      const l=48+d*m
      if(j%2===0){
        b(l-2,y-3,5,h+4);b(l-3,y-6,7,4,A);b(l-3,66,7,5,A)
        rivet(a,l-1,y-5,A,2)
      }else{
        b(l-2,55,5,16);b(l-3,53,7,3,A)
        chainS(a,l,55,l+d*8,67,E.iron,4);b(l+d*8-1,66,3,5,A)
      }
      if(j===4||j===5||j===7)cloth(a,l-4,y-3,8,14+P[j],C,2,{bottom:'point'})
      if(wall)b(l-1,74,3,8,A)
    }
    if(j===5||j===7)b(45-m,y-6,2*m+7,3,A)
    if(j===5||j===7)for(let d of [-1,1])b(47+d*m,y-3,3,h-12)
    b(38-m,71,2*m+21,4);b(41-m,75,2*m+15,3,A)
    if(!wall)for(let d of [-1,1])b(44+d*m,78,8,4)
    a.blit(img,x,y);if(!THEMES.includes(id)){for(let d of [-1,1]){const u=48+d*(m+5),z=49-P[j%8];if(j%2===1&&!wall)b(48+d*m-1,y-3,3,h+3);b(u-2,z,5,71-z);b(u-4,z-2,9,4,A);cloth(a,u-4,z+2,9,15,C,2,{bottom:"point"});chainS(a,u,z,48+d*m,65,E.iron,2)}b(40-m,73,2*m+17,2,C)}ol(a,E.deep[0])
    const q=a.bounds()
    set.props[slots[j]]={k:spec.motif+'_'+name+'Bay',at:wall?'wall':'floor',paint:()=>a.crop(q.x,q.y,q.w,q.h)}
  }
}
