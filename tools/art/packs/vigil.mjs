// One lazy page per encounter. Each key owns its movement, warning point,
// strike segments and posture. Runtime never solves a skeleton.
import {Frame} from '../rig.mjs';
import {smear,arc,joint,blade,pommel} from '../bosses/_forge.mjs';
import {Atlas} from '../px.mjs';
import * as palette from '../palette.mjs';
import {vigil} from '../../../src/foes/vigil_roster.js';
import {knights} from '../foes/vigil/knights.mjs';
import {menagerie} from '../foes/vigil/menagerie.mjs';
import {vowSmear} from '../foes/vigil/armour.mjs';

const colors=new Set();
function collect(v){
 if(typeof v==='number')colors.add(v);
 else if(v&&typeof v==='object')Object.values(v).forEach(collect);
}
collect(palette);
export function page(k){
 const atlas=new Atlas(1344),anims={_relief:false};
 const {clips,draw}=k.index<15?knights(k):menagerie(k);
 for(const [name,{frames,loop}] of Object.entries(clips)){
   const a=anims[name]={loop,frames:[],dur:[],adv:[],body:[],strikes:{},cues:{}};
   frames.forEach((f,j)=>{
     const {F,boxes,body,tip}=draw(f,frames[j-1],name),key=name+j;
     // The stock rig computes a few tinted outline shades. Lock those to ink.
     for(let n=0;n<F.img.d.length;n++)if(F.img.d[n]&&!colors.has(F.img.d[n]))F.img.d[n]=palette.INK;
     const b=F.img.bounds();
     if(!b||!b.x||!b.y||b.x+b.w===F.w)throw Error(k.id+' '+key+' exceeded frame');
     atlas.add(key,F.img,{ox:F.ox,oy:F.oy});
     a.frames.push(key);a.dur.push(f.d);a.adv.push(f.adv||0);a.body.push(body);
     if(f.live&&boxes.length){
       a.strikes[j]=[f.live,boxes];
       if(['flare','pipe','eclipse'].includes(name))(a.muzzle??={})[j]=tip;
     }
     if((name==='verdict'||name==='vesper')&&f.live)a.impact=tip[0];
     if(f.tip)a.cues[j]=[tip[0]-2,tip[1]-2,4,4];
   });
 }
 if(!k.index)for(let i=0;i<3;i++){
   const f=new Frame(48,36,24,18),r=palette.ENV.flame.slice(1);
   // the vesper's wave, hard-banded like his crescent
   vowSmear(f.img,arc([15,20],15,166-i*8,26,14),7,r,1);
   vowSmear(f.img,arc([13,23],11,136+i*7,34,12),4,palette.GORE.flash,1);
   f.finish({selout:false});atlas.add('wave'+i,f.img,{ox:f.ox,oy:f.oy});
 }
 if(k.index===17||k.index===20||k.index===24)for(let i=0;i<2;i++){
   const f=new Frame(24,24,12,12),j=joint([12,12],i*45);
   const ramp=k.index===24?palette.FOES_GARRISON.oath:palette.ENV.flame;
   for(let a=0;a<360;a+=90)blade(f.img,j.sub(0,0,a),0,9,2,ramp);
   pommel(f.img,j,0,5,palette.HERO.gold,{gem:ramp});
   f.finish({selout:false});atlas.add('bolt'+i,f.img,{ox:f.ox,oy:f.oy});
 }
 return {name:k.atlas,atlas,meta:{kinds:{[k.id]:anims}}};
}
export function bakePack({filter=''}={}){
 return vigil.filter(k=>k.atlas.includes(filter)).map(page);
}
