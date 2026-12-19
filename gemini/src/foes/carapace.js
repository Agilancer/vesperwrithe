// Ironsting guards the level run between the two grates in the still hall.
const darts=Array.from({length:16},(_,i)=>['is_s_venom_'+i]);
function play(e,F,name){
  F.anim(e,name,true);
  e.state=name;
  e.event=-1;
}
function release(e,F){
  const p=F.p;
  if(e.holding&&p.state==='flinch'&&!p.inv){
    p.hurtT=1;
    p.clasp=null;
  }
  e.holding=false;
  e.tg=null;
  F.releaseToken(e);
}
function recover(e,F){
  release(e,F);
  play(e,F,'recover');
  e.cd=52;
}
function pin(e,F){
  const p=F.p;
  // A two-tick flinch lease is short enough to clear even if the foe
  // stops updating. Never renew it over actual damage or invulnerability.
  if(p.dead||p.inv||!p.onGround||p.state!=='flinch'||Math.abs(F.dy(e))>2||
      Math.abs(F.dx(e)*e.face-72)>34||e.at>42){
    recover(e,F);
    return false;
  }
  if(p.jumpBuf>0){
    p.jumpBuf=0;
    if(++e.struggle>=2){
      recover(e,F);
      p.jumpBuf=5;
      return false;
    }
  }
  const x=p.x+F.clamp(e.x+72*e.face-p.x,-4,4);
  if(F.wallAt(x,p.y,6,54)||F.floorAt(x,p.y-1,p.y+1)!==p.y){
    recover(e,F);
    return false;
  }
  p.x=x;
  p.vx=p.vy=0;
  p.hurtT=3;
  p.atkBuf=p.dashBuf=p.spellBuf=0;
  p.clasp=e.clasp;
  return true;
}
function capture(e,F,b){
  const p=F.p,dx=F.dx(e)*e.face;
  if(p.dead||p.inv||!p.onGround||p.state==='slide'||p.state==='dash'||p.state==='flinch'||
     p.state==='hurt'||p.gone||Math.abs(F.dy(e))>2||dx<b[0]-6||dx>b[0]+b[2]+6)return;
  p.atk=p.over=null;
  p.jumpBuf=p.turnT=p.skidT=p.landT=0;
  p.face=-e.face;
  p.state=p.anim='flinch';
  p.at=0;
  e.holding=true;
  e.struggle=0;
  e.clasp={atlas:e.atlas,frame:'clasp',x:e.x,y:e.y,flip:e.face<0};
  play(e,F,'sting');
  pin(e,F);
  F.sfx('thud');
}
function shoot(e,F,pt){
  const x=e.x+e.face*pt[0],y=e.y+pt[1];
  const dx=F.p.x-x,dy=F.p.y-29-y,k=4.1/(Math.hypot(dx,dy)||1);
  const frames=darts[(Math.round(Math.atan2(dy,dx)*8/Math.PI)+16)%16];
  F.shoot(e,{x,y,vx:dx*k,vy:dy*k,frames,r:5,parry:true,life:120,
    onEnd:s=>F.debris(s.x,s.y,4,['#52a43a','#94d65a','#d8fca0'])});
  F.sfx('swing');
}
function attack(e,F,an){
  const i=F.frame(e),b=an.hit?.[i];
  if(e.holding&&!pin(e,F))return;
  if(e.event!==i){
    e.event=i;
    const ev=an.ev?.[i];
    if(ev==='tell')F.telegraph(e,'glint',15,{hold:false});
    if(ev==='venom')shoot(e,F,an.pt[i]);
    if(ev==='snap')F.sfx('swingHeavy');
  }
  if(b&&e.state==='claw'){
    capture(e,F,b);
    if(e.holding)return;
  }
  if(b&&e.state==='sting'&&e.clasp.frame==='pierce')F.p.clasp=e.clasp;
  if(b&&e.holding){
    release(e,F);
    if(F.strike(e,b)){
      e.clasp.frame='pierce';
      F.p.clasp=e.clasp;
    }
    F.sfx('stab');
    F.shake(4);
  }
  if(F.done(e))recover(e,F);
}
export default {
  id:'carapace',name:'The Ironsting',
  kinds:{
    ironsting:{name:'Ironsting',areas:['lab'],spawn:'place',w:43,h:54,hp:66,atk:15,def:3,xp:52,gold:[9,17],
      armour:true,touch:0,weak:['crush','ice'],bits:['#16304e','#53a493','#c18b4a','#94d65a']},
  },
  init(e){
    e.home=e.x;
    e.hang=true;
    e.cd=24;
  },
  think(e,F){
    const an=F.an(e);
    if(!an)return;
    if(e.state==='claw'||e.state==='shoot'||e.state==='sting'){
      attack(e,F,an);
      return;
    }
    if(e.state==='hurt'||e.state==='recover'){
      if(!F.done(e))return;
      play(e,F,'idle');
    }
    if(e.cd>0)e.cd--;
    const d=Math.abs(F.dx(e));
    if(F.p.dead||d>355||Math.abs(F.dy(e))>115){
      if(e.state!=='idle')play(e,F,'idle');
      return;
    }
    F.face(e);
    const move=d>109?'shoot':'claw';
    if(!e.cd&&d>=43&&(move==='shoot'||Math.abs(F.dy(e))<38)&&F.engage(e,move)){
      play(e,F,move);
      return;
    }
    const dir=d<49?-1:d>87?1:0;
    const nx=e.x+e.face*dir;
    if(!dir||Math.abs(nx-e.home)>127){
      if(e.state!=='idle')play(e,F,'idle');
      return;
    }
    if(e.state!=='walk')play(e,F,'walk');
    e.x=nx;
    if(dir<0)e.at=(e.at+14)%16;
  },
  hit(e,dmg,a,F){
    if(e.holding||a.cls==='heavy'||e.state==='walk'||e.state==='idle'){
      release(e,F);
      play(e,F,'hurt');
      e.cd=20;
    }
  },
  die(e,F){
    release(e,F);
    F.anim(e,'death',true);
    F.sfx('squelch');
    return true;
  },
  dieThink(e,F){
    if(e.at===17){F.spawnFx('dust',e.x,e.y);F.shake(3);}
    if(F.done(e)){F.debris(e.x,e.y-15,15,F.st(e).bits);F.gone(e);}
  },
};
