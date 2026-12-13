import {refineBase} from './art/collections/review.mjs'
import {materials} from './art/collections/materials.mjs'
import {furnish} from './art/collections/scenes.mjs'
import * as master from "./art/palette.mjs"
// node tools/bake_collections.mjs [area] [--export]
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Img,Atlas} from './art/px.mjs'
import {ENV,ZOMBIE,ARMS,HERO} from './art/palette.mjs'
import {cutPlat,layPlat} from './art/plats.mjs'
import {paintSet} from './art/collections/paint.mjs'
import {gaolWalls} from './art/collections/gaolWalls.mjs'
import {PIT} from './art/collections/pitProps.mjs'
import pitLedges from './art/collections/pitLedges.mjs'

const palette=new Set([0,...Object.values(master).filter(o=>typeof o==="object").flatMap(o=>Object.values(o).flat())])
const root='tools/art/collections/',out='assets/collections/',args=process.argv.slice(2)
const digests=new Map()
for(const file of fs.readdirSync(root).sort()){
  if(!file.endsWith('.json'))continue
  const id=file.slice(0,-5)
  if(args.some(x=>!x.startsWith('--'))&&!args.includes(id))continue
  const spec=JSON.parse(fs.readFileSync(root+file)),set=paintSet(spec)
  if(spec.surfaces)set.walls=materials(spec)
  await furnish(id,spec,set)
  if(spec.review)refineBase(id,spec,set)
  if(id==='oubliette'){
    set.walls.splice(0,20,...gaolWalls());set.props.splice(0,10,...PIT);set.ledges.splice(0,10,...pitLedges())
  }
  const atlas=new Atlas(1033),path='export/'+id+'/',meta={src:'collections/'+id+'.png',lazy:true,props:[],plats:[],walls:[]}
  const preview=new Img(1040,862).rect(0,0,1040,862,ENV.deep[1])
  function check(a,k){
    const hash=createHash('sha256').update(a.d).digest('hex')
    assert(!digests.has(hash),id+'/'+k+' duplicates '+digests.get(hash))
    digests.set(hash,id+'/'+k)
    assert(a.bounds()&&a.d.every(c=>palette.has(c)),k)
    if(args.includes('--export'))a.save(path+k+'.png')
  }
  function put(name,img){atlas.items.push({name,img,ox:0,oy:0,meta:{}})}
  for(const v of Object.values(set))assert.equal(v.length,20)
  set.walls.forEach(({k,a},i)=>{
    assert(a.w===128&&a.h===128&&a.d.every(c=>c>>>24===255))
    check(a,'walls/'+k);put(k,a);meta.walls.push(k)
    preview.blit(a,4+(i%8)*129,4+Math.floor(i/8)*129)
  })
  preview.rect(0,390,1040,472,ENV.deep[1])
  set.props.forEach(({k,at,paint},i)=>{
    const a=paint();check(a,'props/'+k);atlas.add(k,a,{ox:a.w>>1,oy:at==='ceil'?0:a.h})
    meta.props.push({k,at});preview.blit(a,52+104*(i%10)-(a.w>>1),440+Math.floor(i/10)*94-(a.h>>1))
  })
  set.ledges.forEach((p,i)=>{
    const f=cutPlat(p)
    for(const suffix of ['l','m','a','c','r','s'])put('q'+i+suffix,f[suffix])
    for(let n=1;n<=24;n++)assert(layPlat(f,n).d.slice(0,n*16).every(Boolean))
    const a=layPlat(f,5);check(a,'ledges/'+p.k)
    meta.plats.push({k:p.k,deep:Math.ceil(p.h/16),chain:!!p.chain})
    const x=13+(i%5)*206,y=600+Math.floor(i/5)*63
    preview.blit(a,x,y).blit(f.s,x+90,y).blit(layPlat(f,4),x+116,y)
  })
  const {img,frames}=atlas.build();assert(img.w<=2048&&img.h<=2048&&Object.keys(frames).length===160)
  img.save(out+id+'.png');fs.writeFileSync(out+file,JSON.stringify({...meta,frames})+'\n')
  if(args.includes('--export'))preview.save(path+'preview.png')
  console.log(id,img.w,img.h)
}
