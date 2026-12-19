// The Moonfang pack. The first exchange belongs to the breed. Thereafter
// alternate the signature with a bite, a rising cut and the running hunt.
function breed(name,area,special,hp,atk,bits){
  return {name,areas:[area],special,spawn:'place',w:18,h:74,hp,atk,def:1,xp:32,gold:[4,10],
    weak:['holy','silver'],bits,touch:0,agile:true,armour:true};
}
function play(e,F,name){
  e.state=name;
  F.anim(e,name,true);
  e.event=-1;
  e.connected=false;
}
function finish(e,F,wait){
  F.releaseToken(e);
  e.tg=null;
  e.cd=wait;
  play(e,F,'idle');
}
const ice=Array.from({length:16},(_,i)=>['mf_s_ice_'+i]);
function volley(e,F,[x,y]){
  x=e.x+e.face*x;
  y+=e.y;
  const a=Math.atan2(F.p.y-30-y,F.p.x-x);
  for(const angle of [a-.26,a,a+.26]){
    const frames=ice[(Math.round(angle*8/Math.PI)+16)%16];
    F.shoot(e,{x,y,vx:3.6*Math.cos(angle),vy:3.6*Math.sin(angle),frames,parry:true,r:4,life:115,
      onEnd:s=>F.debris(s.x,s.y,4,['#6cb0d0','#b4e4ee','#f4ffff'])});
  }
  F.sfx('cast');
}
function perform(e,F,an){
  const i=F.frame(e),hit=an.hit?.[i];
  if(i!==e.event){
    e.event=i;
    const ev=an.ev?.[i];
    if(ev==='tell')F.telegraph(e,'glint',14,{hold:false,tip:an.pt[i].concat(0,0)});
    if(ev==='ice')volley(e,F,an.pt[i]);
    if(ev==='cut'||ev==='slam'){
      e.connected=false;
      F.sfx(ev==='slam'?'swingHeavy':'swing');
      if(ev==='slam'){
        F.shake(3);
        F.spawnFx('dust',e.x+e.face*40,e.y);
      }
    }
  }
  if(hit&&(e.state==='nightfall'||e.state==='dash'))F.walk(e,4);
  if(hit&&!e.connected)e.connected=F.strike(e,hit);
  if(F.done(e))finish(e,F,e.rage?18:32);
}
const free=new Set(['idle','move','run']);
function engage(e,F,name){
  if(!F.engage(e,name))return;
  play(e,F,name);
  e.turn++;
}
export default {
  id:'moonfang',name:'Moonfang',
  kinds:{
    gorehide:breed('Gorehide','undercroft','frenzy',48,13,['#62183e','#b13f41','#e4bb68']),
    rimehowl:breed('Rimehowl','chapel','volley',38,10,['#3474a0','#b4e4ee','#e1cfb1']),
    duskrend:breed('Duskrend','rookeries','nightfall',44,12,['#423069','#756793','#aeb3c1']),
  },
  init(e,F){
    e.turn=0;
    e.cd=12;
    // Resolve at collision time, after gravity and any crowd movement.
    Object.defineProperty(e,'box',{get(){
      const body=F.an(e)?.body?.[F.frame(e)];
      if(!body)return null;
      const [cx,top,bottom]=body,w=F.st(e).w;
      return [e.x+cx*e.face-w,e.y+top,w*2,bottom-top];
    }});
  },
  think(e,F){
    const an=F.an(e);
    if(!an)return;
    const d=Math.abs(F.dx(e)),dy=F.dy(e),special=F.st(e).special;
    if(e.cd>0)e.cd--;
    if(e.state==='crouch'){
      if(F.done(e)){
        F.jump(e,4.5,e.face*F.clamp((d-25)/35,1.8,4.2));
        play(e,F,'jump');
      }
      return;
    }
    if(e.state==='air'||e.state==='jump'){
      if(e.ground){
        play(e,F,e.state==='air'?'pland':'land');
        F.sfx('thud');
        F.spawnFx('dust',e.x,e.y);
      }else if(e.state==='jump'&&e.vy>=0)play(e,F,'air');
      else if(e.state==='air'&&!e.connected)e.connected=F.strike(e,an.hit[F.frame(e)]);
      return;
    }
    if(!free.has(e.state)){
      perform(e,F,an);
      return;
    }
    if(!e.ground){if(e.vy>0)play(e,F,'jump');return;}
    if(d>348||Math.abs(dy)>104||F.p.dead){
      if(e.state!=='idle')play(e,F,'idle');
      return;
    }
    F.face(e);
    if(!e.rage&&e.hp<e.hpMax*.5){
      e.rage=true;
      play(e,F,'howl');
      F.sfx('swingHeavy');
      return;
    }
    if(!e.cd){
      if(e.turn%3===0&&d<({frenzy:62,volley:262,nightfall:104})[special]){
        engage(e,F,special);
        return;
      }
      if(d<55){
        engage(e,F,dy< -21||e.turn%4===2?'upclaw':d<34?'bite':'attack');
        return;
      }
      if(d>102&&d<176&&e.turn%3===1&&Math.abs(dy)<20&&!F.wallAt(e.x,e.y,18,127)){
        if(F.claimToken(e)){
          e.turn++;
          play(e,F,'crouch');
          F.telegraph(e,'glint',18,{hold:false});
        }
        return;
      }
      if(d>=55&&d<85&&e.turn%3===2){
        engage(e,F,'dash');
        return;
      }
    }
    if(d<41){
      if(e.state!=='idle')play(e,F,'idle');
      return;
    }
    const move=d>78?'run':'move';
    if(e.state!==move)play(e,F,move);
    F.walk(e,move==='run'?2:1);
  },
  hit(e,dmg,a,F){
    if(!e.ground||e.state==='howl')return;
    if(a.cls==='heavy'||free.has(e.state)||e.state==='crouch'){
      F.releaseToken(e);
      e.tg=null;
      play(e,F,a.cls==='heavy'?'reel':'hurt');
    }
  },
  die(e,F){
    F.releaseToken(e);
    e.tg=null;e.mv=null;
    F.anim(e,'death',true);
    F.sfx('squelch');
    return true;
  },
  dieThink(e,F){
    if(!e.ground){
      e.vy=Math.min(e.vy+.32,6);
      const floor=F.floorAt(e.x,e.y-1,e.y+Math.max(0,e.vy)+1);
      if(floor===null){e.y+=e.vy;e.at=0;if(e.y>F.G.rh+32)F.gone(e);return;}
      e.y=floor;e.ground=true;
    }
    if(e.at===18){F.spawnFx('dust',e.x,e.y);F.sfx('thud');}
    if(F.done(e)){F.debris(e.x,e.y-12,9,F.st(e).bits);F.gone(e);}
  },
};
