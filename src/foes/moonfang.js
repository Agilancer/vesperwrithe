// The Moonfang pack. The first exchange belongs to the breed. Thereafter
// alternate the signature with a bite, a rising cut and the running hunt.
// o: what differs for a breed built smaller (z its size against the grown body: its reach, gaps and leaps scale with
// it; walk and run its pace, px a tick, matched to its stride so its feet keep their hold)
function breed(name,area,special,hp,atk,bits,o={}){
  return {name,areas:area?[area]:[],special,spawn:'place',w:18,h:74,hp,atk,def:1,xp:32,gold:[4,10],
    weak:['holy','silver'],bits,touch:0,agile:true,armour:true,z:1,walk:1,run:2,...o};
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
  // two at a time, by turns: the low pair is jumped, the high pair ducked
  const low=(e.volleys=(e.volleys||0)+1)%2, up=low?24:48;
  const a=Math.atan2(F.p.y-up-y,F.p.x-x)*1, s=F.p.x<x?-1:1;
  for(const angle of [a,a+(low?.2:-.2)*s]){
    const frames=ice[(Math.round(angle*8/Math.PI)+16)%16];
    F.shoot(e,{x,y,vx:3.3*Math.cos(angle),vy:3.3*Math.sin(angle),frames,parry:true,r:4,life:115,
      onEnd:s=>F.debris(s.x,s.y,4,['#6cb0d0','#b4e4ee','#f4ffff'])});
  }
  F.sfx('cast');
}
function perform(e,F,an){
  const i=F.frame(e),hit=an.hit?.[i];
  if(i!==e.event){
    e.event=i;
    const ev=an.ev?.[i];
    if(ev==='tell')F.telegraph(e,'glint',F.irnd(8,20),{tip:an.pt[i].concat(0,0)});   // drawn back and held there, never twice as long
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
  if(hit&&(e.state==='nightfall'||e.state==='dash'))F.walk(e,4*F.st(e).z);
  if(hit&&!e.connected)e.connected=F.strike(e,hit);
  if(F.done(e))finish(e,F,e.rage?26:42);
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
    // the Gallowswood lycans' coats on the Moonfang body: not posted anywhere yet (a trial, to stand in for them)
    greyfang:breed('Greyfang',null,'frenzy',40,11,['#524955','#958a90','#c0b6b2']),
    nightmane:breed('Nightmane',null,'frenzy',50,13,['#2a2030','#564456','#b6aec4'],{w:20,h:83,z:1.12}),
    ashback:breed('Ashback',null,'nightfall',34,10,['#38323f','#706570','#c0b6b2']),
    // a young one at the Lycan Whelp's size (the painter builds it at z .4, its stride 1.6 times as long for its size)
    ashlycan:breed('Ashback Lycan',null,'nightfall',14,7,['#38323f','#706570','#c0b6b2'],{w:7,h:30,xp:9,gold:[1,3],z:.4,walk:.5,run:1}),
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
    const st=F.st(e),z=st.z,dist=Math.abs(F.dx(e)),d=dist/z,dy=F.dy(e),special=st.special;
    if(e.cd>0)e.cd--;
    if(e.state==='crouch'){
      if(F.done(e)){
        F.jump(e,4.5*Math.sqrt(z),e.face*F.clamp((d-25)/35,1.8,4.2)*Math.sqrt(z));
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
    if(dist>348||Math.abs(dy)>104||F.p.dead){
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
        engage(e,F,dy< -21*z||e.turn%4===2?'upclaw':d<34?'bite':'attack');
        return;
      }
      if(d>102&&d<176&&e.turn%3===1&&Math.abs(dy)<20&&!F.wallAt(e.x,e.y,18*z,127*z)){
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
    F.walk(e,move==='run'?st.run:st.walk);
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
