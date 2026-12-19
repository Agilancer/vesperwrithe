// Optional field boss in the Menagerie's treasure den. The Chimera retains
// its own arena, save flag and reward. Coordinates are relative to the floor.
const pack=['gorehide','rimehowl','duskrend'];
const melee=['rend','crush','maul','uppercut'];
const inset=16+52;
function play(e,F,key){
  e.state=key;
  F.anim(e,key,true);
  e.frameEvent=-1;
  e.connected=false;
}
function rest(e,F,time){
  play(e,F,'idle');
  e.wait=time;
  e.tg=null;
}
function warning(e,F){
  const mark=F.clamp(F.p.x,44,F.G.rw-44);
  e.target=F.clamp(mark-43*e.face,inset,F.G.rw-inset);
  // Mark the actual landing footprint, including when a corner cuts the leap short.
  F.rune(e.target+41*e.face,e.floor,64,{w:110});
}
function summon(e,F){
  const x=e.den;
  const wolf=F.spawn(pack[e.calls++],x,e.floor,{lv:Math.floor(e.lv*.55),scen:true});
  wolf.cd=48;
  F.spawnFx('dust',x,e.floor);
  e.nextCall=e.t+510;
  e.sinceCall=0;
}
function events(e,F){
  const an=F.an(e),i=F.frame(e),hit=an.hit?.[i];
  if(i!==e.frameEvent){
    e.frameEvent=i;
    const ev=an.ev?.[i];
    if(ev==='tell'){
      F.telegraph(e,'heavy',an.dur[i],{hold:false,tip:[...an.pt[i],0,0]});
    }
    if(ev==='call'){
      F.shake(4);
      F.sfx('rise');
      if(e.state==='summon')summon(e,F);
    }
    if(ev==='cut'||ev==='slam'){
      e.connected=false;
      F.sfx(ev==='cut'?'swingHeavy':'thud');
      if(ev==='slam'){
        F.shake(6);
        for(const x of [10,64])F.spawnFx('dust',e.x+e.face*x,e.floor);
      }
    }
  }
  if(hit&&e.state==='rush')e.x=F.clamp(e.x+e.face*8,inset,F.G.rw-inset);
  if(hit&&!e.connected)e.connected=F.strike(e,hit);
}
function hunt(e,F){
  if(e.wait>0){e.wait--;return;}
  const d=Math.abs(F.dx(e)),rage=e.hp<e.hpMax*.5;
  if(!e.awake){e.awake=true;F.face(e);play(e,F,'howl');return;}
  if(e.calls<pack.length&&e.sinceCall>0&&(e.hp/e.hpMax<=[.8,.52,.26][e.calls]||e.t>=e.nextCall)){
    F.face(e);
    const spots=[88,F.G.rw/2,F.G.rw-88];
    const score=x=>Math.min(Math.abs(x-F.p.x),Math.abs(x-e.x)*1.3);
    e.den=spots.sort((a,b)=>score(b)-score(a))[0];
    F.rune(e.den,e.floor,37,{w:56});
    play(e,F,'summon');
    F.anim(e,'summon'+e.calls,true);
    return;
  }
  if(e.turn%(rage?3:4)===0){
    // Alternate walls. Travel is harmless until the landing has been shown.
    if(!e.wallRun){
      if(Math.abs(F.p.x-e.wallX)<155)e.wallX=F.G.rw-e.wallX;
      e.wallRun=true;
    }
    const dx=e.wallX-e.x;
    if(Math.abs(dx)>3){
      e.face=Math.sign(dx);
      if(e.state!=='run')play(e,F,'run');
      e.x+=3*e.face;
      return;
    }
    e.x=e.wallX;
    e.face=e.x<F.G.rw/2?1:-1;
    e.wallRun=false;
    play(e,F,'mount');
    return;
  }
  F.face(e);
  const key=melee[e.combo%melee.length];
  if(d>118&&d<=219&&e.last!=='rush')play(e,F,'rush');
  else if(d>(key==='maul'?75:87)){
    if(e.state!=='run')play(e,F,'run');
    e.x=F.clamp(e.x+3*e.face,inset,F.G.rw-inset);
  }else{
    play(e,F,key);
    e.combo++;
  }
}
export default {
  area:'alpha',id:'vargan',name:'Vargan the Crownless',
  field:{room:'menagerie_5k',x0:1,x1:35,x:12,y:23},
  hp:215,atk:13,def:3,xp:390,gold:[85,150],w:36,h:120,tall:162,
  touch:0,armour:true,fly:true,weak:['silver','holy'],
  bits:['#23283f','#56668a','#b6c8dc','#8e2c3e','#e4bc5e'],
  init(e,F){
    e.floor=e.y;
    e.wallX=inset;
    e.wait=0;e.turn=0;e.combo=0;e.calls=0;e.sinceCall=0;e.nextCall=275;
    e.face=1;
    Object.defineProperty(e,'box',{get(){
      const b=F.an(e)?.body?.[F.frame(e)];
      if(!b)return null;
      const [x,y,w,h]=b;
      return [e.x+(e.face>0?x:-x-w),e.y+y,w,h];
    }});
  },
  think(e,F){
    if(!F.an(e))return;
    if(e.state==='idle'||e.state==='run'){hunt(e,F);return;}
    if(e.state==='mount'){
      // Accelerate from bent knees into the first planted hold.
      if(e.at===6)F.cue('mount');
      if(e.at>5){
        const t=(e.at-5)/14;
        e.y=e.floor-Math.round(40*t*t*(2-t));
      }
      if(F.done(e))play(e,F,'climb');
      return;
    }
    if(e.state==='climb'){
      e.y-=3;
      if(e.at%12===0)F.sfx('thud');
      if(e.at>=36){play(e,F,'perch');warning(e,F);}
      return;
    }
    if(e.state==='leap'){
      const t=Math.min(1,e.at/32);
      // Leave the stone fast and slow into the plunge. Running under
      // the arc as the rune appears must clear the descending talons.
      e.x=e.wallX+(e.target-e.wallX)*t*(1+.62*(1-t));
      e.y=e.floor-Math.round((1-t)*(148+275*t));
      if(t===1){
        e.wallX=F.G.rw-e.wallX;
        play(e,F,'impact');
      }
    }
    events(e,F);
    if(!F.done(e))return;
    if(e.state==='perch'){play(e,F,'leap');return;}
    if(e.state!=='howl'&&e.state!=='hurt'&&e.state!=='summon'){
      e.turn++;e.sinceCall++;e.last=e.state;
    }
    rest(e,F,e.state==='summon'?52:e.hp<e.hpMax*.5?14:25);
  },
  hit(e,dmg,a,F){
    if(dmg&&a.cls==='heavy'&&e.t>=(e.poise||0)&&(e.state==='idle'||e.state==='run')){
      e.poise=e.t+145;
      play(e,F,'hurt');
    }
  },
  die(e,F){
    e.tg=null;
    F.G.runes=[];
    F.G.foeShots=[];
    F.anim(e,'death',true);
    F.sfx('squelch');
    return true;
  },
  dieThink(e,F){
    if(e.y<e.floor){e.y=Math.min(e.floor,e.y+8);e.at=0;return;}
    if(e.at===41){F.shake(6);F.spawnFx('dust',e.x,e.floor);F.sfx('thud');}
    if(F.done(e)){F.debris(e.x,e.floor-26,24,F.st(e).bits);F.gone(e);}
  },
};
