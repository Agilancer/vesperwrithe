// Supplemental atlas bake for an area. Uses the same 1:1 texels as the core room art.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Atlas,Img} from './art/px.mjs'
import {materials} from './art/collections/materials.mjs'
import {district} from './art/collections/district.mjs'
import * as pal from './art/palette.mjs'
const colors=new Set([0,...Object.values(pal).flatMap(o=>typeof o==='object'?Object.values(o).flat():[o])])
const id=process.argv[2],spec=JSON.parse(fs.readFileSync('tools/art/collections/'+id+'.json')),dir='assets/collections/'+id+'/',packs={},signatures=new Set(),index=[]
function add(group,k,img,at,depth){
 const hash=createHash('sha256').update(img.d).digest('hex')
 assert(!signatures.has(hash),k);signatures.add(hash)
 assert(img.d.every(c=>colors.has(c)),k)
 assert(img.d.every(c=>!c||c>>>24===255),k)
 if(at==='repeat')assert(img.w===128&&img.h===128&&img.d.every(Boolean))
 const atlas=packs[group]??=new Atlas(1920)
 const id=k.replaceAll(' ','-')
 const ox=at==='repeat'?0:img.w>>1,oy=at==='repeat'||at==='ceiling'?0:img.h
 const meta={at,depth}
 atlas.items.push({name:id,img,ox,oy,meta})
 index.push({group,k,id,ox,oy,w:img.w,h:img.h,at,depth})
}
for(let {k,a,far} of materials(spec)){
 add('walls',k,a,'repeat',1);add('far',k,far,'repeat',.75)
}
for(const {group,k,img,at,depth} of await district(id,spec))add(group,k,img,at,depth)
assert.equal(index.length,160)
for(const [id,atlas] of Object.entries(packs)){
 const {img,frames}=atlas.build()
 assert(img.w<=2048&&img.h<=2048,id+img.h)
 for(let item of atlas.items){
   const {x,y,w,h}=frames[item.name];assert.deepEqual(img.crop(x,y,w,h).d,item.img.d)
 }
 img.save(dir+'Atlas/'+id+'.png')
 fs.writeFileSync(dir+'Atlas/'+id+'.json',JSON.stringify({src:id+'.png',lazy:true,frames},null,2))
 console.log(id,atlas.items.length,img.w,img.h)
}
fs.writeFileSync(dir+'index.json',JSON.stringify(index,null,2))
