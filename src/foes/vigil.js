import {vigil} from './vigil_roster.js';
import {ART} from '../assets.js';
import {part} from './_strikes.js';

// How each of them fights beside its own blows, so that no two sentries are the same duel. Data for the core's TURNS
// (src/foes.js): what it does to a man out of its reach, and to one inside it.
const TURNS={
  oxbell:{far:['charge'],near:['held']},                 // an ox: straight at him, and a wall stops it
  vesperwing:{far:['leap'],near:['behind']},             // over him, and at his back
  gibbetkey:{far:['rush'],near:['low','held']},          // the key goes for his ankles
  frostprior:{far:['leap'],near:['low']},
  candlemass:{far:['rush'],near:['held','twice']},       // slow as wax, and then it runs
  gildedasp:{far:['rush'],near:['feint','guard']},       // a fencer: the first thrust is a lie
  tidehook:{far:['rush'],near:['low','twice']},
  ashmantle:{far:['leap'],near:['held']},
  chimesplitter:{near:['twice','held']},                 // it strikes the hour, and then the half
  ivoryhart:{near:['feint','twice']},
  veilrazor:{far:['rush'],near:['behind','feint']},      // never where it was
  ironabbot:{far:['charge'],near:['guard','held']},
  clamprelic:{near:['guard','low']},                     // it shuts, and then it bites
  lanternwyrm:{far:['rush'],near:['twice']},
  ironrook:{far:['leap'],near:['twice']},
  gravewheel:{near:['twice']},
  bonevise:{far:['leap'],near:['held']},
  roselance:{far:['rush'],near:['low']},
  crookjaw:{far:['leap','rush'],near:['twice']},
  starwarden:{far:['rush'],near:['held']}
};
// a run at him with one of its own blows out before it, ending in a daze if it meets a wall
const AT={ivoryhart:'impale',gravewheel:'roll'};
// the organ's three notes, up the scale: over the low ones, under the high one
const SCALE=[-12,-28,-46],BEAT=16;

// The timeline is also the collision track. A new frame can advance the
// feet once. Each numbered contact may land only once across all its keys.
function play(e,F,anim){
  e.state=anim==='orbit'?'starfall':anim;e.key=-1;e.landedBlow=0;e.box=null;e.exposed=false;
  F.anim(e,anim,true);
}
function release(e,F,t){
  F.releaseToken(e);e.tg=null;e.cd=t;
  play(e,F,'idle');
}
function move(e,F,dx){
  const k=F.st(e),x=e.x+dx;
  if(!dx)return true;
  if(e.bounds&&(x<e.bounds[0]+k.w||x>e.bounds[1]-k.w))return false;
  if(F.wallAt(x,e.y,k.w,k.h)||F.floorAt(x+Math.sign(dx)*k.w,e.y-3,e.y+4)==null)return false;
  return F.nudge(e,dx);
}
function cast(e,F,k){
  const a=F.an(e),j=F.frame(e),fresh=j!==e.key;
  if(fresh){
    e.key=j;
    const dx=e.face*a.adv[j];
    if(dx&&!move(e,F,dx)&&e.anim==='march'){e.stuck=e.t+24;release(e,F,Math.min(e.cd,13));return}   // no way on: it stands a moment before it tries again, and its rest runs on
    if(e.anim==='dodge'&&dx)F.afterimage(e);
    if(e.anim==='march'&&(j===0||j===4)){
      F.spawnFx('dust',e.x+e.face*6,e.y-1);
      if(e.boss)F.sfx('thud');
    }
    if(a.cues[j]){
      F.telegraph(e,a.dur[j]>=18?'heavy':'glint',a.dur[j],{tip:a.cues[j],hold:false});
      if((e.anim==='vesper'&&j>5)||(e.anim==='verdict'&&e.phase===2)){
        const adv=a.adv.slice(j+1).reduce((t,n)=>t+n,0);
        const end=Number(Object.keys(a.strikes).at(-1));
        F.rune(e.x+e.face*(a.impact+adv),e.y,a.dur.slice(j,end).reduce((t,n)=>t+n,0),{w:30});
      }
    }
  }
  if(e.note<3&&e.anim==='pipe'&&--e.noteT<=0){
    e.noteT=BEAT;
    F.shoot(e,{x:e.x+30*e.face,y:e.y+SCALE[e.note++],vx:3*e.face,vy:0,r:5,parry:true,life:90,frames:['bolt0','bolt1']});
    F.sfx('shot');
  }
  const b=a.body[j],box=e.box??=[0,0,0,0];
  box[0]=e.x+(e.face>0?b[0]:-b[0]-b[2]);box[1]=e.y+b[1];box[2]=b[2];box[3]=b[3];
  const contact=a.strikes[j];
  if(!contact)return;
  const beat=a.beat[j];
  if(fresh&&a.beat[j-1]!==beat){
    F.sfx(k.index>=15?'swing':'swingHeavy');
    if(e.boss||k.hp>=35)F.shake(2);
    if(e.anim==='pipe'){e.note=0;e.noteT=0}
    else if(e.anim==='eclipse'){
      // three stars thrown up: the first comes down where he is going, the other two a little later on either side of it
      const [x,y]=a.muzzle[j];
      for(let i=0;i<3;i++)F.mortar(e,{x:e.x+x*e.face,y:e.y+y,time:i?72:52,off:i?(i===1?-48:48):0,lead:.35,w:24,r:6,frames:['bolt0','bolt1']});
    }else if(e.anim==='flare'){
      const [x,y]=a.muzzle[j],[vx,vy]=F.leadAim(e.x+x*e.face,e.y+y,2.6,.24,27);
      F.shoot(e,{x:e.x+x*e.face,y:e.y+y,vx,vy,r:5,parry:true,life:100,frames:['bolt0','bolt1']});
    }
  }
  if(fresh&&a.beat[j+1]!==beat){
    if(e.boss&&beat===(e.anim==='vesper'?2:1)){
      e.exposed=true;
      F.sfx('glint');
    }
    const wave=e.boss&&((e.anim==='vesper'&&beat===2)||(e.anim==='verdict'&&e.phase===2));
    const x=e.x+e.face*(a.impact??64);
    if(wave||e.anim==='crush'||e.anim==='pound'||e.anim==='verdict'){
      F.spawnFx('dust',x,e.y);F.debris(x,e.y-3,6,k.bits);F.sfx('thud');F.shake(4);
    }
    if(wave)F.shoot(e,{x,y:e.y-11,vx:e.face*3.1,r:9,life:66,flip:e.face<0,frames:['wave0','wave1','wave2'],parry:true});
  }
  if(e.landedBlow!==beat)for(const b of contact)if(F.strike(e,b)){e.landedBlow=beat;break}
}
const soldier={
  init(e){
    e.home=e.x;e.esc=Infinity;e.cd=24;e.evade=65;e.turn=0;e.key=-1;e.note=3;e.ranAt=0;e.loose=0;e.anchored=true;
  },
  think(e,F){
    if(e.boss)e.camX=e.x;
    if(!F.an(e))return;
    if(!e.parted){e.parted=true;part(ART.atlases[e.atlas].kinds[e.kind])}
    const k=F.st(e),d=Math.abs(F.dx(e)),dy=Math.abs(F.dy(e));
    if(e.evade>0)e.evade--;
    if(e.boss&&!e.arrived){
      e.arrived=true;e.untargetable=false;play(e,F,'salute');F.sfx('tell');
    }
    if(e.anim!=='idle'&&e.anim!=='march'){
      if(!F.done(e)){
        if(e.anim==='kindle'&&e.at===19){F.shake(6);F.sfx('thud');F.debris(e.x,e.y-52,16,k.bits)}
        cast(e,F,k);return;
      }
      const old=e.anim;
      release(e,F,old==='dodge'?5:old==='hurt'?10:e.boss?(e.phase===2?16:27):k.cool);
      if(e.boss&&old==='kindle'){e.turn=0;e.cd=6}
    }
    if(e.boss&&e.phase===1&&e.hp<=e.hpMax*.5){
      e.ph=e.phase=2;F.face(e);play(e,F,'kindle');
      F.G.banner={text:'THE SECOND VOW',t:0};F.sfx('tell');return;
    }
    if(e.cd>0)e.cd--;
    if(F.p.dead||dy>112||!F.seen(e,38)){play(e,F,'idle');return}
    // led off its beat and left there, it walks back to its post (it follows him off it for four seconds after a blow, his or its own)
    if(!e.boss&&Math.abs(e.x-e.home)>122&&d>150&&e.t>e.loose&&!(e.stuck>e.t)){
      e.face=Math.sign(e.home-e.x);
      if(e.anim!=='march'||e.heading!==e.face){e.heading=e.face;play(e,F,'march');e.key=0}
      cast(e,F,k);return;
    }
    F.face(e);
    if(e.evade<=0&&d<72&&(F.p.atk||d<k.w+17)&&movePossible(e,F,k)){
      e.evade=e.boss?100:145;play(e,F,'dodge');
      F.spawnFx('dust',e.x,e.y);F.sfx('swing');return;
    }
    const run=AT[e.kind];
    if(run&&!e.cd&&d>96&&d<220&&dy<24&&e.t>e.ranAt&&F.seen(e)&&F.act(e,'charge',{anim:run,dash:3.5,charge:46,wind:36,tell:'heavy',stick:18,wall:58,cd:k.cool})){e.ranAt=e.t+260;return}
    const seq=e.boss?(e.phase===1?['verdict','reap','impale']:['vesper','impale','reap','verdict']):k.drill;
    const name=seq[e.turn%seq.length];
    const ranged=['flare','pipe','eclipse'].includes(name);
    const reach=ranged?216:k.reach-(k.index>=15||['impale','vault','vesper','dive','roll','pounce'].includes(name)?0:17);
    if(!e.cd&&dy<58&&d<=reach&&F.seen(e)&&F.claimToken(e,1,148,ranged?'ranged':'melee')){
      play(e,F,name);e.turn++;e.loose=e.t+240;cast(e,F,k);return;
    }
    if(d>Math.min(reach-8,60)&&!(e.stuck>e.t)&&dy<66&&(e.boss||d<295&&((e.x-e.home)*e.face<122||e.t<e.loose))){
      if(e.anim!=='march'||e.heading!==e.face){e.heading=e.face;play(e,F,'march');e.key=0}
      cast(e,F,k);return;
    }
    if(e.anim!=='idle')play(e,F,'idle');
    cast(e,F,k);
  },
  hit(e,dmg,a,F){
    if(e.anim==='dodge'&&F.frame(e)>=2&&F.frame(e)<=4)return false;
    e.loose=e.t+240;
    // Caldris behind his guard: the steel takes it, and shows it (a grey figure, a ring, no flinch), so what is worth waiting for is plain
    if(e.boss&&!a?.quiet&&!e.exposed&&e.anim!=='hurt'&&e.hp>dmg){
      e.flash=0;e.hp-=dmg;F.number(e.x,e.y-F.st(e).h-14,dmg,'#8f98b5');return false;
    }
    if(!dmg||!['idle','march'].includes(e.anim))return;
    if(e.boss&&e.staggerUntil>F.G.tick)return;
    e.staggerUntil=F.G.tick+(e.boss?200:88);play(e,F,'hurt');
  },
  die(e,F){
    if(e.boss)F.lordFalls(e);
    release(e,F,0);play(e,F,'death');e.harmless=true;e.vx=0;return true;
  },
  dieThink(e,F){
    const j=F.frame(e),k=F.st(e);
    if(j>=2&&!e.broken){e.broken=true;F.debris(e.x,e.y-k.h*.6,13,k.bits);F.sfx('thud')}
    if(j>=6&&!e.down){e.down=true;F.spawnFx('dust',e.x,e.y);F.shake(e.boss?6:2);F.sfx('thud')}
    if(F.done(e))F.gone(e);
  }
};
function movePossible(e,F,k){
  const x=e.x-44*e.face;
  return (!e.bounds||x>e.bounds[0]+k.w&&x<e.bounds[1]-k.w)&&!F.wallAt(x,e.y,k.w,k.h)&&F.floorAt(x,e.y-4,e.y+4)!=null;
}
export const sentries=vigil.slice(1).map(k=>({id:'vigil_'+k.id,name:'Red Vigil',kinds:{[k.id]:TURNS[k.id]?{...k,turns:TURNS[k.id]}:k},...soldier}));

const lord=vigil[0],field={room:lord.room,x0:29,x1:54,x:lord.x/16,y:lord.y/16};
export const caldris={
  ...lord,...soldier,area:lord.id,field,
  init(e,F){
    soldier.init(e,F);e.liveCycle=true;e.camX=e.x;e.ph=e.phase=1;e.untargetable=true;
    e.bounds=[field.x0*16,field.x1*16];play(e,F,'kneel');
  },
  incoming(e,damage,attack){
    // A committed swing opens the breastplate until he recovers his guard.
    if(e.exposed)return Math.round(damage*1.35);
    if(e.anim==='kindle')return Math.ceil(damage*.3);
    if(e.anim==='hurt'||attack?.quiet)return damage;
    return Math.ceil(damage*(attack?.pierce?.7:.4));
  },
  draw(ctx,e,sx,sy,F){
    if(!e.asleep&&!e.dying){
      const base=Math.round(sy),c=e.phase===2?'#ffc23c':'#cc3c3c';
      for(const x of e.bounds){
        const u=Math.round(sx+x-e.x);
        for(let j=0;j<18;j++){
          const t=(j*29+e.t)%124;
          ctx.fillStyle=j%3?c:'#ff7a6a';
          ctx.fillRect(u+(j*7%9)-4,base-t,1,2+j%4);
        }
      }
      if(e.phase===2)for(let j=0;j<11;j++){
        const h=(j*17+e.t)%74;
        ctx.fillStyle=j%2?'#ec7058':'#ffc23c';
        ctx.fillRect(Math.round(sx-e.face*(9+j*5%26)),base-h-12,2,2);
      }
    }
    F.drawAnim(ctx,e,sx,sy);
    if(e.exposed&&!e.dying){
      const x=Math.round(sx+e.face*8),y=Math.round(sy-51);
      const n=2+((e.at>>2)%3);
      ctx.fillStyle='#ffc23c';ctx.fillRect(x-n,y,n*2+1,1);ctx.fillRect(x,y-n,1,n*2+1);
      ctx.fillStyle='#fff7c2';ctx.fillRect(x-1,y-1,3,3);
    }
  }
};
