import {materials} from './art/collections/materials.mjs'
import {Img} from './art/px.mjs'
import fs from 'node:fs'
for(let id of process.argv.slice(2)){
 const p=JSON.parse(fs.readFileSync('tools/art/collections/'+id+'.json'))
 let im=new Img(660,528)
 materials(p).forEach(({a},i)=>im.blit(a,i%5*132,Math.floor(i/5)*132))
 im.save('checks/'+id+'.png')
}
