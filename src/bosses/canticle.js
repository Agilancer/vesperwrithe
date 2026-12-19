import {traceLord,drawWake} from '../attack-art.js';
import {ART,need,twoTone} from '../assets.js';
import {scores,invoke,magicStep} from './rites.js';
import {aftermath} from './aftermath.js';
import {fields} from './battlefields.js';
import {duels} from './duels.js';
const lights={"fire":["#7a1608","#c83a0c","#f47a18","#ffc23c","#fff3a8","#ffffff"],"soul":["#0a1e2e","#12485a","#228480","#56c8ac","#b6f8e0","#f2fff8"],"sun":["#5a3510","#9a6417","#d69d2e","#f7d564","#fff7c2","#f4fbff"],"blue":["#0a1430","#122a52","#1c4874","#5296b4","#8cc4d2","#cceeee"],"red":["#22040f","#480a1c","#76122a","#a41f30","#cc3c3c","#ec7058"],"violet":["#24103f","#3f1b6e","#6a30a6","#9a57d8","#c995ff","#fbfcff"],"jade":["#0a1e2e","#12485a","#228480","#56c8ac","#b6f8e0","#f2fff8"],"rose":["#361332","#61264e","#924362","#be6c75","#e2a18d","#f8cba9"]};
const round=Math.round;
const nameOf={S:'sweep',D:'drive',C:'cast',R:'signature'};
function enter(e,name,F){
 e.settle=null;e.origin=e.x;e.live=false;e.fed=false;e.targetX=F.p.x;e.connected=false;e.broken=false;
 e.state=name;F.anim(e,name,true);e.event=-1;
 if(e.level)loaded(e);
 const spec=duels[e.area];
 e.tell=0;e.preview=null;e.dislodge=false;
 if(spec&&[spec.id,spec.reply,spec.travel,'drive','sweep','signature'].includes(name)){
  const clip=F.an(e);
  const first=clip.cells.findIndex(c=>c.hits.length);
  if(first>0){
   const lead=clip.dur.slice(0,first).reduce((a,b)=>a+b,0);
   const extra={judgment:15,syzygy:11,procession:9,portcullis:10,surf:9,retort:8,plummet:7,pendulum:6,bramble:6};
   e.tell=Math.max(0,31-e.level*2-lead)+(extra[name]||0);
   // Air strikes can precede the first grounded contact by several poses.
   const low=clip.cells.findIndex(c=>c.hits.some(b=>b[1]+b[3]>=-58));
   e.preview={lead,first,low,cell:clip.cells[low],elapsed:0};
  }
 }
 if(name==='cast')e.mark=[F.p.x,F.p.y]
}
function apply(e,F,cell){
 const [x,y,w,h]=cell.body;
 e.box=[e.x+(e.face>0?x:-x-w),e.y+y,w,h]
}
// Keep the active clip hot instead of pinning every atlas in a fight.
// The resident base carries idle, the projectile frames and the clip table.
function loaded(e){
 if(!need(e.atlas))return false;
 const base=ART.atlases[e.atlas],track=base.kinds[e.area],clip=track[e.anim];
 if(!clip)return false;
 const pages=new Set();
 for(const cell of clip.cells){
  pages.add(cell.page);
  for(const extra of cell.inlays||[])pages.add(extra[2])
 }
 let ok=true;
 for(const n of pages)if(n&&!need(base.cycle.pages[n-1]))ok=false;
 if(ok){
  const spec=duels[e.area],next=e.queue?.[0]||spec.phase[e.level-1]?.[0];
  const name=nameOf[next]||({X:spec.id,Y:spec.reply,Z:spec.travel})[next];
  const first=track[name]?.cells[0].page;
  if(first)need(base.cycle.pages[first-1])
 }
 return ok
}
function sampleAt(c,t){return c.inlays?.find(a=>a[0]===t)?.[3]||c}
// Commit to one phrase at a time. Re-aim between actions, never while
// a weapon is swinging. Reactions can interleave but cannot starve a phase.
function approach(e,F){
 e.face=F.p.x>=e.x?1:-1;
 const distance=Math.abs(F.p.x-e.x);
 if(F.G.ww&&distance>F.G.ww-148&&e.x+e.face*8>e.left&&e.x+e.face*8<e.right){
  e.pace=1;e.goal=F.G.ww-148;enter(e,'walk',F)
 }else{
  e.arrived=true;enter(e,'arrival',F)
 }
}
function decide(e,F,d){
 const distance=Math.abs(e.x-F.p.x),phase=e.hp/e.hpMax,duel=duels[d.area];
 e.face=F.p.x>=e.x?1:-1;
 if(phase<=(e.level===1?.68:.32)&&e.level<3){
  e.level++;e.turn=e.travel=0;e.stagger=0;e.blockUntil=e.t+100;e.magic=[];e.queue='';e.reacted=false;
  enter(e,e.level===3?'fury':'ascend',F);return
 }
 if(!e.queue){
  const groups=duel.phase[e.level-1].split('/');
  const react={near:distance<86,far:distance>236,air:F.p.y<e.home-39,
   escape:distance>e.lastRange+64,wound:e.wounded};
  e.reacted=!!(e.turn&&!e.reacted&&react[duel.cond]);
  e.queue=e.reacted?duel.branch:groups[e.turn++%groups.length];
  // Break out of point-blank pressure before loading the deck guns.
  if(e.area==='wharf'&&e.queue==='YX'&&distance<104)e.queue='ZYX';
  e.wounded=false;e.lastRange=distance;e.approach=true
 }
 // A lunge has to start on screen. Walk in before committing to a
 // ground pattern, and use a marked spell to dislodge a high perch.
 if(distance>335&&e.travel<4&&e.x+e.face*12>e.left&&e.x+e.face*12<e.right){
  e.travel++;e.goal=255;e.pace=1;enter(e,'walk',F);return
 }
 if(e.perch>116&&e.lastChoice!=='cast'){
  e.perch=0;e.lastChoice='cast';e.travel=0;enter(e,'cast',F);e.dislodge=true;return
 }
 const code=e.queue[0],move=nameOf[code]||({X:duel.id,Y:duel.reply,Z:duel.travel})[code];
 const cycle=ART.atlases[e.atlas].cycle;
 let reach=cycle.reach[move];
 if(!reach&&code!=='Z'&&code!=='C'){
  const boxes=ART.atlases[e.atlas].kinds[d.area][move].cells.flatMap(c=>c.hits).filter(b=>b[1]+b[3]>-55);
  if(boxes.length)reach=[Math.min(...boxes.map(b=>b[0])),Math.max(...boxes.map(b=>b[0]+b[2]))]
 }
 if(reach){
  const [lo,hi]=reach;
  const dir=distance<lo+2?-1:distance>hi-5?1:0;
  const behind=e.x+e.face*dir*10;
  if(dir&&e.travel<(e.approach?2:1)&&behind>e.left&&behind<e.right){
    e.travel++;e.pace=dir;e.goal=Math.max(30,lo+(hi-lo)*.64);
    enter(e,'walk',F);
    if(dir<0)e.at=F.len(e,'walk')-1;
    return
  }
 }
 e.approach=false;e.travel=0;e.queue=e.queue.slice(1);
 // When kited across a long room, close or cast before trying the next phrase.
 if(distance>355&&code!=='C'){
  const end=ART.atlases[e.atlas].kinds[d.area][duel.travel].cells.at(-1);
  enter(e,distance<420&&end.dx>90&&e.lastChoice!==duel.travel?duel.travel:'cast',F)
 }else if(move==='syzygy'&&(e.face>0?e.right-e.x:e.x-e.left)<272){
  // A shortened arc would drag the marked seal with the body.
  enter(e,e.lastChoice==='eclipse'?'judgment':'eclipse',F)
 }else enter(e,move,F);
 e.lastChoice=e.anim;
 if(e.anim===duel.travel){
  const path=F.an(e).cells.map(c=>c.dx*e.face);
  // Keep the entire arc within the room. Allow backsteps to pivot out of corners.
  if(path.at(-1)*e.face<0&&Math.abs(path.at(-1))>(e.face>0?e.x-e.left:e.right-e.x))e.face*=-1;
  const forward=e.face>0?e.right-e.x:e.x-e.left;
  const back=e.face>0?e.x-e.left:e.right-e.x;
  const signed=F.an(e).cells.map(c=>c.dx);
  e.forward=Math.min(1,forward/Math.max(1,...signed));
  e.back=Math.min(1,back/Math.max(1,...signed.map(x=>-x)))
 }
}
export function birth(d){
 const {area,H,name,atk,def,hp}=d,[xp,gold,field,outdoor,sequence,rest]=scores[area],bits=lights[d.light];
 const width=/wyrm|beast|hound|spider/.test(d.type)?.46:/brute|worm|coil|mantis/.test(d.type)?.3:.21;
 const tuning=fields[area];
 const b={area,id:area,boss:true,name,hp:round(hp*tuning.hp),atk:atk*tuning.power,def,xp,gold,field,outdoor,w:round(H*width),h:H,bits,armour:true,fly:true,touch:0,bare:true,
  incoming(e,damage,weapon){
   // Reward a projectile timed to the warning glint or a broken guard.
   if(weapon?.projectile&&weapon.cls==='stab'&&(e.anim==='spent'||e.preview&&e.at<e.preview.lead))
     return Math.round(damage*1.5);
   // Harden during a phase change without wasting a well-timed hit.
   return e.anim==='ascend'||e.anim==='fury'?Math.ceil(damage*.4):damage
  },
  arena(r,{W,floor,plat,ring}){
   for(const [x,n,h] of tuning.ledges)plat(x,Math.min(W-4,x+n-1),floor-h);
   for(const [x,h] of tuning.rings)ring(x,floor-h)
  },
  init(e,F){
   e.perch=0;e.camX=e.x;e.liveCycle=true;
   if(field)e.bounds=[field.x0*16,field.x1*16];
   e.area=area;e.home=e.y;e.anim='idle';e.arrived=false;e.level=1;e.turn=e.travel=0;e.magic=[];
   e.wait=15;e.queue='';e.lastRange=0;e.wounded=false;e.reacted=false;e.event=-1;e.stagger=0;e.blockUntil=0;
   e.left=field?Math.max(b.w+4,field.x0*16+24):b.w+44;
   e.right=field?Math.min(F.G.rw-b.w-4,field.x1*16-24):F.G.rw-b.w-44;
   loaded(e)
  },
  think(e,F){
   if(!loaded(e)||!F.an(e)){e.at=Math.max(0,e.at-1);return}
   if(e.anim!=='rewind')magicStep(e,F);
   e.perch=F.p.y<e.home-58?e.perch+1:0;
   if(e.tell&&e.preview&&e.at<=e.preview.lead){
    const cue=e.preview;
    // Spread the additional time across the wind-up, preserving the active frames.
    e.at=Math.floor(++cue.elapsed*cue.lead/(cue.lead+e.tell));
    if(e.at>=cue.lead)e.tell=0
   }
   const anim=e.anim;
   if(anim==='idle'){
    if(!e.arrived)approach(e,F);
    else if(e.hp/e.hpMax<=(e.level===1?.68:e.level===2?.32:0)||--e.wait<=0)decide(e,F,d)
   }else if(anim==='walk'){
    const dx=F.p.x-e.x,step=ART.atlases[e.atlas].cycle.step;
    if(e.pace<0)e.at-=2; // updateFoes already advanced one tick
    const next=e.x+step*e.face*e.pace;
    if((dx*e.face-e.goal)*e.pace<=0||dx*e.face<0||e.at<0||F.done(e)||next<e.left||next>e.right){
      const from=e.at-e.pace,facing=e.face,walk=F.an(e);
      if(!e.arrived)approach(e,F);else decide(e,F,d);
      if(e.face===facing&&e.anim!=='walk'){
        const stops=ART.atlases[e.atlas].cycle.stops;
        if(stops?.length)e.settle=stops[round(from/walk.dur[0])%stops.length]
      }
    }
    else e.x=next
   }else if(anim==='signature'&&F.done(e)){
    enter(e,'spent',F)
   }else if(F.done(e)){
    if(aftermath(e,F,anim))enter(e,'spent',F);
    else if(e.hp/e.hpMax<=(e.level===1?.68:e.level===2?.32:0)||e.queue||anim==='ascend'||anim==='fury'||anim==='arrival')decide(e,F,d);
    else{
     e.wait=anim==='hurt'?19:tuning.rest[e.level-1];
     enter(e,'idle',F)
    }
   }
   let i=F.frame(e),cell=sampleAt(F.an(e).cells[i],e.at);
   if(cell.dx!==undefined)e.x=Math.max(e.left,Math.min(e.right,e.origin+e.face*cell.dx*(cell.dx<0?e.back:e.forward)));
   e.camX=e.x+e.face*Math.min(44,Math.abs(F.p.x-e.x)*.21);
   e.tall=Math.max(H+22,-cell.head[1]+42);
   apply(e,F,cell);
   if(e.event!==i){
    e.event=i;
    if(!e.live&&cell.hits.length&&!['sweep','drive','signature'].includes(e.anim)){
     F.sfx(cell.dx===undefined?'fire':'swing');
     const [x,y,w,h]=cell.hits[0];
     if(y+h>=-10){F.G.shake=Math.max(F.G.shake,3);F.debris(e.x+e.face*(x+w*.5),e.home-3,5,bits)}
    }
    e.live=!!cell.hits.length;
    if(i===6&&e.anim==='cast')e.mark=[F.p.x,F.p.y];
    if(i===12&&e.anim==='cast'){invoke(e,F,d,cell);F.sfx('fire')}
    if(i===11&&(e.anim==='drive'||e.anim==='sweep'))F.sfx('swing');
    if(i===13&&e.anim==='sweep'){F.G.shake=Math.max(F.G.shake,4);F.debris(e.x+e.face*(cell.hits[0]?.[0]||0),e.home-4,7,bits)}
    if(i===13&&e.anim==='signature'){F.sfx('fire');F.G.shake=5;F.debris(e.x+e.face*cell.muzzle[0],e.home+cell.muzzle[1],9,bits)}
    if(i===7&&(e.anim==='ascend'||e.anim==='fury')){F.sfx('door');F.G.shake=6;F.debris(e.x,e.y-H*.6,18,bits)}
   }
   traceLord(e,cell,duels[area],i);
   for(let hit of cell.hits){
    const before=F.G.save?.hp;
    const power=cell.dx!==undefined?.90:e.anim==='signature'?1.06:1;
    if(!F.strike(e,hit,Math.max(1,round(F.st(e).atk*power))))continue;
    if(F.G.save?.hp<before)e.connected=true;
    if(cell.rule==='drain'&&!e.fed&&F.G.save?.hp<before){
     e.fed=true;e.hp=Math.min(e.hpMax,e.hp+Math.ceil(e.hpMax*.025));F.sfx('squelch')
    }
    break
   }
  },
  hit(e,damage,weapon,F){
   if(!damage)return;
   if(e.anim==='ascend'||e.anim==='fury')return;
   const rule=F.an(e)?.cells[F.frame(e)]?.rule;
   if((rule==='shell'||rule==='parry')&&weapon.cls!=='heavy'&&!weapon.pierce){
    if(rule==='parry')e.queue=({mirrors:'ZD',barracks:'X',dukesrow:'DZ'})[area];
    return false
   }
   e.wounded=true;
   if(rule==='shell'&&area==='approach')e.broken=true;
   if(area==='barracks'&&weapon.cls==='heavy'&&(rule==='parry'||rule==='shell')){
    e.queue='';enter(e,'spent',F);apply(e,F,F.an(e).cells[0]);return
   }
   if(rule==='fragile'&&e.t>=e.blockUntil){
    if(area==='magesrise'||area==='lab')e.magic=[];
    e.queue='';e.blockUntil=e.t+85;e.stagger=0;enter(e,'hurt',F);apply(e,F,F.an(e).cells[0]);return
   }
   e.stagger+=weapon.cls==='heavy'?2:1;
   if(e.stagger>=3&&e.t>=e.blockUntil&&['idle','walk','spent'].includes(e.anim)&&loaded(e)){
    e.stagger=0;e.blockUntil=e.t+140;enter(e,'hurt',F);
    apply(e,F,F.an(e).cells[0])
   }
  },
  draw(ctx,e,x,y,F){
   const anim=F.an(e);if(!anim)return;
   const i=F.frame(e),cell=anim.cells[i],pose=sampleAt(cell,e.at),base=ART.atlases[e.atlas];
   // A held combat cell may have intermediate art, including one step
   // per movement tick. Look up the same sample when walking backwards.
   if(e.anim==='walk'){
     // Quantize the stride once, including while backing away. The
     // offline support points use the same world-space pixel grid.
     const distance=base.cycle.step*e.at;
     x=round(x-e.face*distance+1e-7)+e.face*round(distance+1e-7)
   }
   let key=anim.frames[i],source=cell.page;
   if(cell.inlays)for(const extra of cell.inlays){
     if(extra[0]===e.at){key=extra[1];source=extra[2];break}
   }
   if(e.settle?.[e.at]&&i===0&&!e.dying)[key,source]=e.settle[e.at];
   const page=source?base.cycle.pages[source-1]:e.atlas;
   if(!need(page)){F.drawFrame(ctx,e,'idle0',x,y);return}
   const rect=(u,v,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(round(x-e.x+u),round(y-e.y+v),w,h)};
   if(e.bounds&&!e.asleep&&!e.dead){
    for(const wall of e.bounds)for(let j=0;j<16;j++){
     const y=e.home-j*13;
     rect(wall-1,y-10,3,9,bits[1]);rect(wall,y-10,1,8,bits[3]);
     if(j%3===0){rect(wall-3,y-8,7,3,bits[2]);rect(wall-1,y-10,3,7,bits[4])}
    }
   }
   const flash=e.flash>5&&!cell.hits.length&&e.anim!=='cast'&&!e.preview?e.flash:0;
   if(flash){twoTone(page,'hit1','#ffffff','#ff7a6a',50);twoTone(page,'hit2','#ff7a6a','#981020',50)}
   F.drawFrame(ctx,{atlas:page,flash},key,x,y,e.face<0);
   if(e.dying)return;
   // Mark the first danger in world space. Keep the middle transparent
   // so floor edges, feet, and the weapon itself remain legible.
   const notch=(at,base,c)=>{
    for(let z of [-1,1]){
     rect(at+z*8-4,base-3,9,3,'#140d1f');
     rect(at+z*8-3,base-2,7,1,c);
     rect(at+z*11-1,base-5,2,3,c)
    }
   };
   if(e.preview&&i<e.preview.low){
    const a=e.preview.cell,dx=(a.dx||0)*((a.dx||0)<0?e.back:e.forward)||0;
    let last=-Infinity;
    for(let [u,v,w,h] of a.hits){
     if(v+h<-58)continue;
     const at=e.origin+e.face*(dx+u+w/2);
     if(Math.abs(at-last)>27){notch(at,e.home,bits[4]);last=at}
    }
   }
   if(e.preview&&i<e.preview.first){
    const [u,v]=pose.head;
    const length=2+Math.round(5*(1+Math.cos(e.t*.32))*.5);
    rect(e.x+e.face*u-length,e.y+v,2*length+1,1,bits[5]);
    rect(e.x+e.face*u,e.y+v-length,1,2*length+1,bits[4])
   }
   if(e.anim==='ascend'||e.anim==='fury')notch(e.x,e.home-2,bits[5]);
   if(pose.rule){
    const [u,v]=pose.head,colour=pose.rule==='fragile'?'#ffcf83':pose.rule==='drain'?'#ed526c':'#82eeff';
    for(let side of [-1,1])for(let j=0;j<4;j++)rect(e.x+e.face*u+side*(9-j*2),e.y+v-32-j*2,3,2,colour)
   }
   if(e.level>=2)for(let j=0;j<(e.level===3?10:5);j++){
    let t=(e.t+j*11)%57,xx=e.x+e.face*(pose.head[0]+(j%3-1)*17-t*.34),yy=e.y+pose.head[1]-t*1.1;
    rect(xx,yy,2,t<20?4:2,bits[t<23?4:2])
   }
   if(e.anim==='cast'&&i>=6&&i<12&&e.mark){
    const tx=e.mark[0],r=7+(12-i)*4;
    for(let s of [-1,1]){rect(tx+s*r-2,e.home-8,4,7,bits[4]);rect(tx+s*r-4,e.home-4,8,2,bits[3])}
   }
   for(const m of e.magic){
    if(m.t<0){
     const r=round(Math.min(24,-m.t/2+4));
     if(m.kind)notch(m.x,m.y,bits[4]);
     for(let s of [-1,1]){rect(m.x+s*r-1,m.y-7,2,6,bits[4]);rect(m.x+s*r-3,m.y-5,6,2,bits[3])}
    }else{
     F.drawFrame(ctx,e,(m.kind?'thorn':'seed')+(Math.floor(m.t/3)%6),x+m.x-e.x,y+m.y-e.y,false,null);
     if(!m.kind)drawWake(ctx,m,e.x-x,e.y-y,e)
    }
   }
  },
  die(e,F){e.camX=null;e.magic=[];e.flash=0;enter(e,'death',F);F.debris(e.x,e.y-H*.6,14,bits);return true},
  dieThink(e,F){if(!loaded(e)){e.at=Math.max(0,e.at-1);return}if(e.at===38){F.debris(e.x,e.y-H*.4,24,bits);F.G.shake=8}if(F.done(e))e.dead=true}
 };
 return b
}
