// The vaulted cellar has an unbroken inside corner. Walk the two solid
// surfaces, locking the drop column before the silk pays out.
const reach=80, broodSize=8;
function play(e,F,state){
  e.state=state;
  F.anim(e,state==='threads'?'ceiling':state,true);
}
function survey(e,F){
  const wall=e.x-reach;
  let roof=e.y-32;
  while(roof>0&&!F.solid(wall+1,roof-1))roof--;
  const floor=F.floorAt(e.x,e.y,F.G.rh);
  let edge=e.x;
  while(edge<F.G.rw&&F.solid(edge,roof-1)&&!F.wallAt(edge, floor,1,floor-roof))edge++;
  // A lair in one bay of a longer vault: `leash` (opt) keeps the ceiling
  // walk that many pixels from the wall, short of what stands beyond.
  e.route={home:e.x,start:e.y,roof,top:roof+reach+32,floor,end:Math.min(edge-reach,e.leash?e.x+e.leash:edge)};
}
function step(e,F,axis,goal,dir){
  const n=F.clamp(goal-e[axis],-2,2);
  e[axis]+=n;
  // One frame represents two pixels of travel. Reverse the foot cycle
  // on the way back so the weight-bearing claws stay fixed.
  e.at=(e.at-1+Math.sign(n)*dir+16)%16;
  return e[axis]===goal;
}
function swarm(e,F){
  if(e.broods>=2||F.G.enemies.some(o=>o.kind==='thornling'&&!o.dead))return;
  e.broods++;
  for(let i=0;i<broodSize;i++){
    const side=i%2?1:-1,j=i>>1;
    F.spawn('thornling',e.x+side*(11+j*4),e.y-26-j*2,
      {lv:e.lv,vx:side*(1.1+.48*j),vy:-1.6-.55*j,face:side,cd:30+j*15,delay:j*6});
  }
  F.sfx('squelch');
}
function mother(e,F){
  const r=e.route,p=F.p;
  switch(e.state){
    case 'idle':
      if(!p.dead&&p.x>r.home-110&&p.x<r.end+240)play(e,F,'wall');
      return;
    case 'wall':
      if(step(e,F,'y',r.top,-1))play(e,F,'corner');
      return;
    case 'corner':
      if(F.done(e))play(e,F,'ceiling');
      return;
    case 'ceiling':{
      const target=F.clamp(Math.round(p.x),r.home+48,r.end);
      if(step(e,F,'x',target,1)&&!p.dead&&Math.abs(e.x-p.x)<88&&F.engage(e,'attack')){
        // Three threads are let down, about him; she goes along to one of
        // them, and that is the one she comes down. It is the one that shakes.
        const c=F.clamp(Math.round(p.x),r.home+48,r.end),n=(e.pick=((e.pick??-1)+2)%3);
        const lo=Math.max(c-68,r.home+48),hi=Math.min(c+68,r.end);
        e.cords=[lo,Math.round((lo+hi)/2),hi];
        e.goalX=e.cords[n];
        F.telegraph(e,'glint',30,{hold:false});
        F.sfx('tick');
        play(e,F,'threads');
        e.connected=false;
      }
      return;
    }
    case 'threads':
      if(e.anim!=='ceiling')F.anim(e,'ceiling',true);
      e.at=0;
      if(++e.waited<26)return;
      e.state='along';
      return;
    case 'along':
      if(step(e,F,'x',e.goalX,1)){
        e.waited=0;
        e.cords=null;
        e.web=true;
        F.rune(e.x,r.floor,50,{w:64});
        play(e,F,'windup');
      }
      return;
    case 'windup':
      if(F.done(e)){
        play(e,F,'attack');
        F.sfx('swingHeavy');
      }
      return;
    case 'attack':{
      e.y=Math.min(r.floor,e.y+Math.min(13,3+e.at));
      const box=F.an(e).hit[F.frame(e)];
      if(!e.connected)e.connected=F.strike(e,box);
      if(e.y===r.floor){
        F.shake(4);
        F.sfx('thud');
        F.spawnFx('dust',e.x,e.y);
        F.releaseToken(e);
        play(e,F,'land');
      }
      return;
    }
    case 'land':
      if(F.done(e))play(e,F,'brood');
      return;
    case 'brood':
      if(e.at>=18&&!e.released){
        swarm(e,F);
        e.released=true;
      }
      if(F.done(e)){
        e.released=false;
        play(e,F,'hoist');
      }
      return;
    case 'hoist':
      e.y=Math.max(r.top,e.y-(e.at%12<8?4:1));
      if(e.y===r.top)play(e,F,'grip');
      return;
    case 'grip':
      if(F.done(e)){
        e.web=false;
        play(e,F,'return');
      }
      return;
    case 'return':
      if(step(e,F,'x',r.home,1))play(e,F,'uncorner');
      return;
    case 'uncorner':
      if(F.done(e))play(e,F,'down');
      return;
    case 'down':
      if(step(e,F,'y',r.start,-1))play(e,F,'idle');
  }
}
function young(e,F){
  if(!e.ground){
    if(e.state==='leap'&&!e.connected)e.connected=F.strike(e,F.an(e).hit[F.frame(e)]);
    return;
  }
  if(e.state==='coil'){
    if(F.done(e)){
      play(e,F,'leap');
      e.vx=e.face*2.4;
      e.vy=-3.1;
      e.ground=false;
      e.connected=false;
    }
    return;
  }
  if(e.state==='leap'){F.releaseToken(e);e.cd=65+e.delay;}
  if(e.state!=='walk')play(e,F,'walk');
  if(e.cd>0)e.cd--;
  F.face(e);
  if(!e.cd&&Math.abs(F.dx(e))<64&&Math.abs(F.dy(e))<40&&F.engage(e,'leap')){
    play(e,F,'coil');
    return;
  }
  if(Math.abs(F.dx(e))>14)F.walk(e,1);
}
export default {
  id:'silk',name:'The Vaultweaver',
  kinds:{
    vaultweaver:{name:'Vaultweaver',areas:['undercroft'],spawn:'place',w:29,h:64,hp:78,atk:13,def:2,xp:54,gold:[8,16],
      armour:true,touch:0,weak:['fire','crush'],bits:['#374278','#7e94c2','#ac3b55','#c18b4a']},
    thornling:{name:'Thornling',areas:['undercroft'],spawn:'place',w:7,h:11,hp:4,atk:5,def:0,xp:1,gold:[0,1],
      touch:0,weak:['fire'],bits:['#78275c','#5465a1','#c96d7f']},
  },
  init(e,F){
    if(e.kind==='vaultweaver'){
      e.face=1;
      e.hang=true;
      e.broods=0;
      e.waited=0;
      survey(e,F);
    }else e.delay??=0;
  },
  think(e,F){
    if(!F.an(e))return;
    if(e.recoil>0)e.recoil--;
    if(e.route)mother(e,F);
    else young(e,F);
  },
  hit(e,dmg,a,F){
    if(e.route){
      if(e.state==='land'||e.state==='brood')e.recoil=9;
      // Cut at on her wall, she lets go of it and comes down on him there.
      else if((e.state==='wall'||e.state==='idle'||e.state==='down')&&Math.abs(F.dx(e))<76&&!(e.sprung>e.t)){
        e.sprung=e.t+420;
        e.web=true;
        e.connected=false;
        F.telegraph(e,'heavy',30,{hold:false});
        F.rune(e.x,e.route.floor,42,{w:64});
        play(e,F,'windup');
      }
    }else{
      F.releaseToken(e);
      play(e,F,'hurt');
    }
  },
  die(e,F){
    e.web=false;
    e.cords=null;
    e.recoil=0;
    e.tg=null;
    F.releaseToken(e);
    F.anim(e,e.route&&e.y<e.route.floor?'fall':'death',true);
    return true;
  },
  dieThink(e,F){
    if(e.anim==='fall'){
      e.vy+=.45;
      e.y=Math.min(e.route.floor,e.y+e.vy);
      if(e.y===e.route.floor){
        F.anim(e,'death',true);
        F.shake(3);
        F.sfx('thud');
      }
    }else if(F.done(e)){
      F.debris(e.x,e.y-10,e.route?17:4,F.st(e).bits);
      F.gone(e);
    }
  },
  draw(ctx,e,x,y,F){
    if(e.cords)for(const cx of e.cords){
      const shake=cx===e.goalX&&(e.t>>2)&1?1:0;
      for(let yy=e.route.roof;yy<e.route.floor-40;yy+=12)F.drawFrame(ctx,e,'cord',x+cx-e.x+shake,y+yy-e.y,false,null);
    }
    if(e.web){
      for(let i=e.route.roof-e.y;i< -52;i+=12)F.drawFrame(ctx,e,'cord',x,y+i,false,null);
      F.drawFrame(ctx,e,'knot',x,y+e.route.roof-e.y,false,null);
    }
    if(e.recoil>0)F.drawAnim(ctx,{...e,at:9-e.recoil},x,y,'hurt');
    else F.drawAnim(ctx,e,x,y);
  },
};
