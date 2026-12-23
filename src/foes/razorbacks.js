// The knifed apes. Their forelimbs carry their weight on the march and lock
// into the underside of a loft or vault for the opening ambush.
function kind(name,area,first,bits,undead=false){
  return {name,areas:[area],first,bits,spawn:'place',w:29,h:74,hp:undead?70:58,
    atk:14,def:2,xp:39,gold:[7,14],armour:true,touch:0,
    weak:undead?['holy','crush']:['fire','thrust'],bloodless:undead};
}
function play(e,F,name){
  if(!F.engage(e,name))return false;
  F.anim(e,name,true);
  e.state=name;
  e.connected=false;
  e.eventFrame=-1;
  return true;
}
function release(e,F){
  e.hang=false;
  e.ground=false;
  e.box=null;
  e.vy=1;
  e.tg=null;
  F.releaseToken(e);
  play(e,F,'fall');
}
function impact(e,F,x,y){
  F.shake(4);
  F.sfx('thud');
  F.spawnFx('dust',x,y);
  F.debris(x,y-2,5,F.st(e).bits);
}
function attack(e,F,an){
  const i=F.frame(e), hit=an.hit?.[i];
  if(hit&&!e.connected&&F.strike(e,hit)) e.connected=true;
  if(e.eventFrame===i)return;
  e.eventFrame=i;
  const ev=an.ev?.[i];
  if(!ev)return;
  const [dx,dy]=an.pt[i],x=e.x+e.face*dx,y=e.y+dy;
  if(ev==='windup')F.telegraph(e,'heavy',e.frenzy?12:20);
  if(ev==='slam')impact(e,F,x,y);
  if(ev==='throw'){
    // Discrete gravity. Aim once at release, leaving a dodge/parry window.
    const dx=F.p.x-x,t=Math.max(18,Math.ceil(Math.abs(dx)/4.3)),g=.13;
    F.shoot(e,{x,y,g,vx:dx/t,vy:(F.p.y-31-y)/t-g*(t+1)/2,r:8,parry:true,
      frames:STONES,dur:3,onEnd:s=>F.spawnFx('dust',s.x,s.y)});
    F.sfx('swingHeavy');
  }
}
const STONES=Array.from({length:6},(_,i)=>'rb_s_stone_'+i);
const order=['slash','rise','slam','stab'];
export default {
  id:'razorbacks',name:'The Razorbacks',
  kinds:{
    ironmaw:kind('Ironmaw','lab',0,['#463a3e','#8094b2','#c08e36']),
    chainback:kind('Chainback','chainmarket',1,['#7e5634','#a68a66','#8094b2']),
    slagmane:{...kind('Slagmane','cinder',2,['#86202e','#495070','#e4bc5e']),flame:{rate:.5,embers:.08,cap:18,at:[[4,-83,3],[12,-79,5],[20,-76,4],[-6,-78,4]]}},
    rimeback:kind('Rimeback','rookeries',3,['#dcd0b4','#727ea0','#8094b2']),
    ossuarch:kind('Ossuarch','chapel',2,['#c2bab4','#466656','#857c8c'],true),
  },
  init(e,F){
    e.turn=F.st(e).first;
    e.cd=24;
    // Baked grip is 116 px above the sprite origin. Only use solid undersides
    // with two sound holds and room below for the body and the landing.
    for(let h=144;h<=176;h+=16){
      const roof=e.y-h;
      if(![-17,17].every(dx=>F.solid(e.x+dx,roof-1)&&!F.solid(e.x+dx,roof)))continue;
      if(F.wallAt(e.x,e.y,29,h))continue;
      e.hang=true;
      e.y=roof+116;
      e.box=[e.x-26,e.y-81,52,76];
      e.throws=0;
      play(e,F,'perch');
      break;
    }
  },
  think(e,F){
    const an=F.an(e);
    if(!an)return;
    const dx=Math.abs(F.dx(e)),dy=F.dy(e);
    if(e.cd>0)e.cd--;
    if(e.hang){
      if(e.state==='perch'){
        if(F.p.dead||dy< -24||dy>112||dx>252)return;
        F.face(e);
        if(e.cd>0)return;
        if(dx<14||dy>53&&dx<80){release(e,F);return;}
        if(dx<=65)play(e,F,'hangslash');
        else if(e.throws<2)play(e,F,'hurl');
        else release(e,F);
      }else{
        attack(e,F,an);
        if(!F.done(e))return;
        if(e.state==='hangslash'||++e.throws>=2)release(e,F);
        else {F.releaseToken(e);play(e,F,'perch');e.cd=24;}
      }
      return;
    }
    if(e.state==='fall'){
      if(e.ground){play(e,F,'land');impact(e,F,e.x,e.y);}
      return;
    }
    if(e.state!=='idle'&&e.state!=='walk'){
      attack(e,F,an);
      if(!F.done(e))return;
      e.cd=e.state==='land'||e.state==='roar'?6:e.frenzy?18:32;
      play(e,F,'idle');
      return;
    }
    if(F.p.dead||dx>360||Math.abs(dy)>96){
      if(e.state==='walk')play(e,F,'idle');
      return;
    }
    F.face(e);
    if(!e.ground)return;
    if(!e.frenzy&&e.hp<=e.hpMax*.5){
      e.frenzy=true;
      play(e,F,'roar');
      F.sfx('thud');
      return;
    }
    const move=order[e.turn%4],reach=move==='stab'?87:move==='rise'?57:71;
    if(dx>reach||Math.abs(dy)>38){
      if(e.state!=='walk')play(e,F,'walk');
      else if(e.at%5===0)F.walk(e,5);
      return;
    }
    if(e.state==='walk')play(e,F,'idle');
    if(e.cd===0&&play(e,F,dx<27?'rise':move))e.turn++;
  },
  hit(e,dmg,a,F){
    if(e.hang)release(e,F);
    else if(e.ground&&!e.mv&&(!e.frenzy||a.cls==='heavy')&&e.state!=='hurt'){
      e.tg=null;
      F.releaseToken(e);
      play(e,F,'hurt');
    }
  },
  die(e,F){
    F.releaseToken(e);
    e.tg=null;
    e.mv=null;
    e.hang=false;
    e.box=null;
    e.vy=0;
    e.eventFrame=-1;
    F.anim(e,e.ground?'death':'fall',true);
    return true;
  },
  dieThink(e,F){
    // The core suspends gravity on death. A severed grip must still fall.
    if(e.anim==='fall'){
      e.vy=Math.min(7,e.vy+.35);
      const y=F.floorAt(e.x,e.y-1,e.y+e.vy+1);
      if(y===null){e.y+=e.vy;if(e.y>F.G.rh)F.gone(e);return;}
      e.y=y;
      F.anim(e,'death',true);
      e.eventFrame=-1;
    }
    const an=F.an(e);
    if(an)attack(e,F,an);
    if(F.done(e))F.gone(e);
  },
};
