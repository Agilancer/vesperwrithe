// Eleven interlocking plates. The feet reverse their wave when the animal backs
// up, keeping the skull at the same end and the saddle level under the rider.
const deck={left:-132,right:132,height:44};
// What it does depends on where he is: before its head it bites (one bite at once, the next held back until he has jumped); on its back
// the fire in it runs from tail to head under the plates (jump it as it passes); behind its tail it spits twice, high and then low.
const FIRE=34,STEP=5;   // ticks its last plates glow before the fire sets off, and ticks a plate
const plates=[3,0,0,2,1,0,2,1,0,0,3];
const venom=Array.from({length:8},(_,i)=>['hb_s_venom_'+i,'gob'+i]);
function play(e,F,name){
  F.anim(e,name,true);
  e.state=name;
  e.fired=false;
}
function crawl(e,F){
  const p=F.p,dx=p.x-e.x;
  if(e.state==='vent'||e.state==='spit'){
    const n=++e.ven-FIRE;
    if(n<0)return;
    if(e.state==='vent'){
      const i=-5+Math.floor(n/STEP),x=24*i;
      if(!e.fired)e.fired=F.strike(e,[x-12,-62,24,20]);
      if(n%STEP===0&&i<=5){
        F.spawnFx('spark',e.x+x,e.y-46);
        F.debris(e.x+x,e.y-50,3,['#f08a22','#e4bb68']);
      }
      if(i<=5)return;
    }else{
      if(n===0||n===22){
        F.shoot(e,{x:e.x-140,y:e.y-(n?12:42),vx:-3,vy:0,r:4,frames:venom[4],parry:true,life:120});
        F.sfx('swing');
      }
      if(n<40)return;
    }
    F.releaseToken(e);
    play(e,F,'idle');
    e.cd=F.irnd(150,185);
  }
  if(e.state==='bite'||e.state==='hurt'){
    if(e.hold>0&&e.at>=26){e.at=26;e.hold--;}
    const b=F.an(e).hit?.[F.frame(e)];
    if(b&&!e.fired)e.fired=F.strike(e,b);
    if(!F.done(e))return;
    F.releaseToken(e);
    const was=e.state;
    play(e,F,'idle');
    e.cd=was==='bite'?F.irnd(130,160):Math.min(e.cd,12);
  }
  if(p.dead||Math.abs(p.x-e.x)>380)return;
  if(e.hatch){
    if(--e.hatch===16){
      for(const side of [-1,1]){
        const x=e.x+72*side;
        F.spawn('gallwing',x,e.y-26,{side,lv:e.lv,home:e.home});
        F.debris(x,e.y-30,5,F.st(e).bits);
      }
      F.sfx('squelch');
      e.broods++;
      e.incubate=390;
    }
  }else if(e.broods<2&&--e.incubate<=0&&!F.G.enemies.some(o=>o.kind==='gallwing'&&!o.dead&&!o.dying)){
    e.hatch=48;
  }
  if(e.cd>0)e.cd--;
  if(!e.cd&&dx>121&&dx<212&&p.y>e.y-36&&F.engage(e,'bite')){
    play(e,F,'bite');
    e.hold=(e.bites=(e.bites||0)+1)%2?0:F.irnd(20,34);
    if(e.hold)F.telegraph(e,'heavy',27+e.hold,{hold:false,tip:[137,-33,54,22]});
    return;
  }
  const on=p.onGround&&p.y===e.y-deck.height&&Math.abs(dx)<132,behind=dx<-128&&dx>-290&&Math.abs(p.y-e.y)<50;
  if(!e.cd&&(on||behind)&&F.seen(e)&&F.claimToken(e,1,170)){
    play(e,F,'idle');
    e.state=on?'vent':'spit';
    e.ven=0;
    F.rune(e.x-(on?108:150),e.y-(on?deck.height:0),FIRE,{w:26});
    F.sfx('tell');
    return;
  }
  if(e.t%2)return;
  if(Math.abs(e.x-e.home)>=66)e.dir=Math.sign(e.home-e.x);
  if(p.onGround&&p.y===e.y-deck.height&&dx>=deck.left&&dx<=deck.right&&!F.wallAt(p.x+e.dir,p.y,9,64))p.x+=e.dir;
  e.x+=e.dir;
  e.phase=(e.phase+e.dir+16)%16;
}
function wing(e,F){
  const p=F.p,an=F.an(e);
  if(e.state!=='idle'){
    const i=F.frame(e);
    if(an.ev?.[i]==='sting'&&!e.fired){
      const [u,v]=an.pt[i],x=e.x+e.face*u,y=e.y+v;
      const dx=p.x-x,dy=p.y-28-y,k=3.3/(Math.hypot(dx,dy)||1);
      const angle=(Math.round(Math.atan2(dy,dx)*4/Math.PI)+8)%8;
      F.shoot(e,{x,y,vx:dx*k,vy:dy*k,r:4,frames:venom[angle],parry:true,life:150});
      e.fired=true;
      F.sfx('swing');
    }
    if(!F.done(e))return;
    F.releaseToken(e);
    play(e,F,'idle');
    e.cd=190;
  }
  F.face(e);
  const x=F.clamp(p.x+e.side*116,e.home-234,e.home+234);
  e.vx*=.91;
  e.vy*=.91;
  F.fly(e,x,p.y-90+e.side*24+12*Math.sin(e.t*.06),.18,1.9);
  if(e.cd>0)e.cd--;
  if(!e.cd&&!p.dead&&Math.abs(p.x-e.x)<265&&F.engage(e,'shoot')){
    play(e,F,'shoot');
    e.vx=e.vy=0;
  }
}
export default {
  id:'hellbrood',name:'The Hellbrood',
  kinds:{
    hellcoil:{name:'Hellcoil',areas:['chapel'],spawn:'place',w:151,h:44,hp:88,atk:16,def:3,xp:68,gold:[14,24],
      armour:true,touch:0,weak:['crush','ice'],bits:['#333967','#7282a8','#e4bb68','#8a2541','#f08a22']},
    gallwing:{name:'Gallwing',areas:['chapel'],spawn:'place',w:13,h:20,fly:true,hp:10,atk:9,def:0,xp:3,gold:[1,2],
      touch:0,weak:['fire'],bits:['#333967','#94d65a','#7aa0be','#e4bb68']},
  },
  init(e){
    if(e.kind==='hellcoil')Object.assign(e,{deck,home:e.x,dir:1,phase:0,face:1,hang:true,broods:0,incubate:65,cd:24});
    else{
      e.side??=1;
      e.home??=e.x;
      e.vy=-2;
      e.cd=e.side<0?64:110;
    }
  },
  think(e,F){
    if(!F.an(e))return;
    if(e.deck)crawl(e,F);
    else wing(e,F);
  },
  hit(e,dmg,a,F){
    if(e.deck&&(a?.cls!=='heavy'||e.state!=='idle'))return;   // plate: only a heavy blow shakes it, and never in the middle of a move
    F.releaseToken(e);
    e.tg=null;
    play(e,F,'hurt');
  },
  die(e,F){
    F.releaseToken(e);
    e.tg=null;
    // Retire the head plate immediately, then each surviving foothold
    // on the same tick that its armour breaks. Never mutate the shared deck.
    if(e.deck){
      e.deck={...deck,right:deck.right-24};
      F.debris(e.x+120,e.y-22,6,F.st(e).bits);
    }
    F.anim(e,'death',true);
    F.sfx('squelch');
    return true;
  },
  dieThink(e,F){
    if(e.deck&&e.at%4===0&&e.at<=40){
      e.deck.right-=24;
      F.debris(e.x+120-e.at*6,e.y-22,6,F.st(e).bits);
    }
    if(F.done(e)){
      F.debris(e.x,e.y-12,8,F.st(e).bits);
      F.gone(e);
    }
  },
  draw(ctx,e,x,y,F){
    if(!e.deck)return F.drawAnim(ctx,e,x,y);
    const piece=(key,dx,dy=0)=>F.drawFrame(ctx,e,key,x+dx*e.face,y+dy);
    const age=i=>e.dying?e.at-4*(5-i):-1;
    // The tell runs up the body: its fires draw up from the tail as the
    // head rears, and every port burns through the held wind-up.
    const fr=e.state==='bite'&&!e.dying?F.frame(e):-1;
    if(age(-5)<15)piece('hook'+(e.phase>>2),-130,age(-5)>0?8:0);
    for(let i=-5;i<=5;i++){
      const a=age(i),dx=24*i;
      if(a>=15)continue;
      if(a>=0){piece('ruin'+Math.floor(a/5),dx);continue;}
      const phase=(e.phase+3*i+16)%16;
      piece('legs'+phase,dx);
      const hatch=Math.abs(i)===3;
      const open=hatch&&e.hatch?Math.min(3,Math.floor(Math.min(48-e.hatch,e.hatch)/5)):0;
      const at=e.dying?99:e.state==='vent'&&e.ven>=FIRE?-5+Math.floor((e.ven-FIRE)/STEP):99;
      const lit=e.dying?false:e.state==='vent'||e.state==='spit'?i<=-4&&e.ven<FIRE||Math.abs(i-at)<2:fr===2||fr===1&&i>0||fr===0&&i>3;
      piece(hatch?'sac'+open:(lit?'heat':'plate')+plates[i+5],dx);
    }
    if(age(5)<15)F.drawAnim(ctx,e,x+130*e.face,y);
  },
};
