// Town trade goods, roadside landmarks and woodcutters' work.
import * as wood from '../woods_kit.mjs'
import * as town from '../bm_props.mjs'
import {Img} from '../px.mjs'
import {ENV,ARMS,ZOMBIE} from '../palette.mjs'
import {box,chainS,ol,cloth,idx,skull} from '../deco/_craft.mjs'
export function localScenes(id,spec,set){
  const forest=id.startsWith('woods')
  const ramps={...ARMS,...ZOMBIE,...ENV},R=ramps[spec.stone],A=ramps[spec.edge],C=ramps[spec.cloth]
  const p=spec.profile.split(' ').map(Number),seed=Number(p.join('')),s=spec.motif
  const style=({woods1:'alder',woods2:'oak',woods3:'alder',woods4:'oak',woods5:'birch',woods6:'char',woods_sett:'oak',woods_crypt:'yew'})[id]
  const slots=[0,1,5,7,9,11,12,14,17,19,2,3,4,6,8,10,13,15,16,18]
  const names='post pack axle store stakes sheaves perch fence toll burden copse fall cairn steps ruin milestone fork arch thicket roots'.split(' ')
  for(let j=0;j<(forest?20:10);j++){
    const a=new Img(100,92),y=85,n=seed+j,m=10+p[j%8],h=31+2*p[(j+4)%8]
    const b=(x,v,w,l,r=R)=>box(a,x,v,w,l,r,2)
    const rock=(x,w,l)=>wood.boulder(a,x,y-l,w,l,n,{R,MR:C})
    const tree=(x,v)=>{wood.trunk(a,x,v,y,6+p[1],{seed:n,style,wb:14})
      wood.branch(a,[[x,v+20],[x+13,v+13],[x+21,v-1]],5,1)
      if(style!=='char')wood.lobe(a,x+17,v,14,9,n,{R:A,b:2})}
    const sign=(x,v)=>{
      b(x-8,v,17,14,R)
      for(let r=0;r<9;r++)for(let u=0;u<9;u++)if(parseInt(spec.shape[r],16)&(256>>u))a.px(x+u-4,v+2+r,idx(A,3))
    }
    switch(j){
      case 0:town.signpost(a,43,y,{arms:[[-65,1,23+p[0]],[-46,-1,28]]});sign(43,52);break
      case 1:town.crate(a,20,y,26,m+6,n);town.sack(a,58,y,C);town.bucket(a,71,y);sign(33,y-m-5);break
      case 2:town.wheel(a,46,y-m,m,{spokes:4+p[0]});b(21,y-5,53,5);sign(46,y-m-7);break
      case 3:town.woodpile(a,18,y,62,3+p[0]%3);town.barrel(a,69,y);break
      case 4:town.paling(a,15,80,y,h);sign(47,y-h+4);break
      case 5:town.bale(a,28,y,34,m+3);town.bucket(a,66,y);town.crow(a,36,y-m-3);break
      case 6:town.hitch(a,38,y);town.crow(a,40,y-38);sign(38,y-27);break
      case 7:town.fence(a,12,84,y,{h});cloth(a,31,y-h+7,m,24,C,2,{bottom:'tatter'});break
      case 8:town.milestone(a,42,y,{h});sign(42,y-h+6);rock(54,23,11);break
      case 9:town.bench(a,25,y,{w:48});town.bucket(a,48,y-20);break
      case 10:tree(27,26);tree(58,38);break
      case 11:wood.logSide(a,17,85,y-m,m);wood.logEnd(a,17,y-(m>>1),m>>1);break
      case 12:wood.menhir(a,50,y,m,h+14,n,{R});rock(27,25,14);rock(55,21,19);break
      case 13:for(let k=0;k<3;k++)wood.drystone(a,14+k*22,y-9*(k+1),22,9*(k+1),n+k,{R});break
      case 14:wood.drystone(a,22,y-h,56,h,n,{R});rock(13,43,18);break
      case 15:wood.menhir(a,39,y,24,h+20,n,{R});sign(39,y-h);b(32,y-h-15,14,10);town.crow(a,39,y-h-15);break
      case 16:tree(43,22);wood.branch(a,[[43,54],[22,40],[12,22]],7,2);break
      case 17:for(let x of [28,70])wood.menhir(a,x,y,17,h,n+x,{R});b(17,y-h-5,63,17);sign(48,y-h-8);break
      case 18:for(let x of [26,50,67])wood.lobe(a,x,69,17,p[x%8]+9,n+x,{R:A,b:2});rock(15,21,12);break
      case 19:tree(34,30);wood.roots(a,34,y,30,{seed:n});rock(48,34,m);break
    }
    if(forest){
      if(id==='woods1')town.bush(a,19,y,23,n)
      if(id==='woods2')wood.logEnd(a,76,76,8,{R})
      if(id==='woods3')wood.boulder(a,12,73,21,12,n,{R,MR:C})
      if(id==='woods4')wood.post(a,65,63,5,22)
      if(id==='woods5')wood.menhir(a,18,y,12,h,n,{R})
      if(id==='woods6')wood.branch(a,[[71,84],[68,66],[76,54]],6,2,{R})
      if(id==='woods_crypt')wood.drystone(a,10,72,24,13,n,{R})
      if(id==='woods_crypt'||id==='woods5')skull(a,60,76)
      if(id==='woods3')wood.withies(a,20,40,()=>75,()=>10,n,{R:A})
      if(id==='woods4')town.crow(a,68,80)
      if(id==='woods_sett')wood.branch(a,[[14,84],[33,76],[53,83],[75,80]],6,2)
      for(let x=20;x<78;x+=7)wood.lobe(a,x,83,5,2+p[(x+j)%8]%4,n+x,{R:C,b:1})
    }else{
      // Goods and supports at the street end of the fixture.
      const left=6+p[j%8],z=left+5
      switch(id){
        case 'barbican':case 'phobos_gate':
          b(left,52,10,33);b(left-1,51,12,5,A)
          for(let k=0;k<3;k++)b(left-1+k*5,45,3,7)
          if(id==='phobos_gate')chainS(a,z,55,40,81,ENV.iron,5)
          break
        case 'wharf':town.barrel(a,z,85);chainS(a,z,69,40,84,ENV.iron,4);break
        case 'boneyards':wood.menhir(a,z,85,14,h,n,{R});skull(a,z-4,74);break
        case 'chainmarket':town.crate(a,left-4,85,19,17,n);town.produce(a,left-3,68,4,C,2);break
        case 'rookeries':case 'tanners':
          b(left,32,4,53,ENV.wood);chainS(a,left,36,44,47,ENV.iron,3)
          cloth(a,left+2,39,m,22+p[j%8],C,2,{bottom:id==='tanners'?'point':'swallow'});break
        case 'magesrise':case 'dukesrow':
          b(left,50,9,35);b(left-2,49,13,4,A);b(left-2,80,13,5,A)
          if(id==='magesrise')for(let k=0;k<10;k++)b(z-(k>>1),39+k,1+2*(k>>1),1,A)
          else wood.lobe(a,z,43,9,9,n,{R:C,b:2})
          break
        case 'approach':case 'barracks':
          b(left,21,3,64);b(left-4,24,22,3,A);cloth(a,left+2,27,13,h,C,2,{bottom:id==='approach'?'point':'swallow'});break
        case 'cinder':wood.boulder(a,left-4,64,25,21,n,{R,MR:A});b(left,47,7,21);b(left-1,47,9,3,A);break
        case 'road':wood.boulder(a,left-3,68,24,17,n,{R});town.crow(a,z,70);break
        case 'bellmourn':town.sack(a,z,85);break
      }
      // A trade plinth and the local goods.
      const q=a.bounds(),l=Math.max(2,q.x-4),w=Math.min(97-l,q.w+8)
      b(l,85,w,4);b(l+2,89,w-4,2,A)
      if(j%2===0)for(let x of [l+2,l+w-6])b(x,74,4,11,A)
      if(j%2===1){const sx=Math.min(85,l+w-7);b(sx-1,82,3,4);sign(sx,69)}
    }
    ol(a,ENV.deep[0]);const q=a.bounds()
    set.props[slots[j]]={k:s+'_'+names[j],at:'floor',paint:()=>a.crop(q.x,q.y,q.w,q.h)}
  }
  if(forest)for(const [i,k] of set.ledges.entries()){
    const run=k.run
    k.run=function(n){
      const a=run.call(k,n)
      for(let x=0;x<a.w;x+=16){
        wood.logSide(a,x,x+15,0,5,{R,b:2})
        for(let j=0;j<16;j++){
          a.px(x+j,0,idx(R,4))
          if(j%3!==0)a.rect(x+j,4,1,p[(j+i)%8],idx(C,1+j%3))
        }
      }
      return a
    }
  }
}
