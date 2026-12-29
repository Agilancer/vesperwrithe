// The Black Procession. This file only interprets the baked animation tracks.
// Geometry, hit slices and projectile sockets all share a single key index.
import {procession} from './procession_roster.js';
import {ART} from '../assets.js';
import {ARTS} from './procession_arts.js';
import {part} from './_strikes.js';
import {lean} from '../bosses/openings.js';

const bounds={17:[3,37],18:[42,76],19:[107,156],20:[3,37],37:[5,55],38:[3,37],39:[42,76],40:[81,117]};
const titles={17:'TWO HEARTS DIVIDED',18:'THE BROKEN NAVE',19:'THE KING RISES',20:'AN EMPTY CROWN',37:'UNTIL DEATH',38:'THE DEEP OPENS',39:'EYE TO EYE',40:'CUT THE STRINGS'};
const ranged=new Set(('pelt spout bid alms descant hymn chord build pages ink blot portrait inhale furnace acid birth lance seed uproot rewind toll prism brood censer blades kneel crown bolt release nail wire cannon grape swarm needle stitch mend splinters dust slag temper drip spray sigil reflection swap pods gaze juggle bowl lunar stars gravity harpoon volley detonate pressure flood rubble breath eye summon curtain').split(' '));
const scatter={spout:4,alms:3,hymn:3,chord:5,pages:5,ink:3,furnace:5,acid:3,seed:4,toll:5,prism:5,blades:3,crown:5,grape:5,swarm:3,splinters:3,dust:5,slag:3,spray:5,sigil:4,pods:3,juggle:3,stars:5,detonate:5,pressure:3,breath:5};
const falling=new Set(['bid','uproot','volley','drip','rubble','curtain','kneel']);
const summons={build:'bonecrawler',birth:'grub',brood:'screecher',summon:'bonesabre',portrait:'inkshade'};
const stationary=new Set([3,16,39]);
// Ways of striking the core lends to those with few moves of their own (src/foes.js, TURNS), and how the Basilisk chooses:
// pods for a man who is still coming, the tail for one at its scales or with his back to it, the gaze only for one who looks
const TURNS={26:{far:['charge'],near:['held']},29:{far:['leap'],near:['feint']},30:{far:['rush'],near:['held']},34:{far:['rush'],near:['low']}};
const ways=k=>TURNS[k.n]?{...k,turns:TURNS[k.n]}:k;
const PLAIN={34:{
  init(e){e.cd=4},
  pick(e,F,k,aim,adx){
    if(adx<58)return e.turn%3===2&&F.p.face!==e.face?'gaze':'tail';
    return e.did&&aim==='gaze'&&F.p.face!==e.face?'gaze':'pods';
  }},
  // the Quench Knight's slag: three ladlefuls, short of him, on him and past him, in that order. The way out is forward, into
  // the place the first has already spent itself on
  30:{cast(e,F,k,key,aim,x,y){
    if(aim!=='slag')return false;
    for(let i=0;i<3;i++)F.mortar(e,{x,y,time:42+i*14,off:e.face*(i-1)*60,lead:.3,w:26,r:6,frames:['shot0','shot1','shot2']});
    return true;
  }}};
const artOf=n=>ARTS[n]||PLAIN[n];
function play(e,F,clip){
  F.anim(e,clip,true);e.state=clip;e.key=-1;e.landed=0;e.out=false;e.tg=null;
}
function canMove(e,F,dx){
  const k=F.st(e),x=e.x+dx,b=e.bounds;
  if(b&&(x<b[0]+k.w||x>b[1]-k.w))return false;
  return !F.wallAt(x,e.y,k.w,k.h)&&F.floorAt(x,e.y-2,e.y+3)===e.y&&F.floorAt(x+Math.sign(dx)*k.w,e.y-2,e.y+3)!=null;
}
function advance(e,F,dx){
  if(!dx||!canMove(e,F,dx))return false;
  e.x+=dx;return true;
}
function change(e,F,mode){
  e.changed=mode;
  F.debris(e.x,e.y-F.st(e).h*.62,8,F.st(e).bits);
  F.sfx('glint');
}
function add(e,F,kind,x=e.x,y=e.y){
  if(F.G.enemies.filter(o=>o.maker===e&&!o.dead).length>=3)return;
  const floor=F.floorAt(x,y-16,y+18);
  if(floor==null||F.wallAt(x,floor,9,41))return;
  return F.spawn(kind,x,kind==='screecher'?floor-56:floor,{lv:e.lv,maker:e,noSpoils:true});
}
function shoot(e,F,x,y,vx,vy,o={}){
  return F.shoot(e,{x,y,vx,vy,flip:vx<0,parry:true,life:135,r:5,frames:['shot0','shot1','shot2'],...o});
}
// What a repainted kind's own module (src/foes/procession_arts/pNN.js) is handed beside F: this file's helpers.
//   pick(e,F,k,aim,adx,dy,X) -> the move it makes instead (a drill name) | cast(e,F,k,key,aim,x,y,X) -> true: it
//   has thrown its own | hit(e,dmg,a,F,X) -> false: the blow is turned | tick(e,F,k,X) each think | landed(e,F,k,X)
//   | under / over(ctx,e,x,y,F) drawn behind and before the body | init / die(e,F,k,X)
//   and data: drill (moves it adds), ranged (those cast from afar), range { move: px }, impacts { move: key } (the
//   key of a move that lands with a shake, a thud and dust), cloth, flame, stats
const X={play,canMove,advance,change,add,shoot,act(e,F,clip){F.releaseToken(e);e.action=clip;play(e,F,clip)}};
function cast(e,F,k,key){
  const aim=e.action,p=F.p,a=F.an(e),[u,v]=a.muzzle[key],x=e.x+e.face*u,y=e.y+v;
  const d=Math.sign(p.x-e.x)||e.face;
  if(artOf(k.n)?.cast?.(e,F,k,key,aim,x,y,X))return;
  if(falling.has(aim)){
    for(let tx of e.marks)shoot(e,F,tx,e.y-154,0,2.6,{g:.08,life:58});
    return;
  }
  if(summons[aim]){
    add(e,F,summons[aim],e.x+e.face*33);if(aim==='brood')add(e,F,'screecher',e.x-e.face*31);return;
  }
  switch(aim){
    case 'release':case 'pelt':case 'bowl':{
      const bird=aim==='release',roll=aim==='bowl';
      change(e,F,true);e.returnAt=e.t+118;
      shoot(e,F,x,roll?e.y-10:y,d*3.2,bird?-1.3:0,{r:roll?10:8,frames:bird?['bird0','bird1','bird2']:['shot0','shot1','shot2'],life:112,ghost:!roll,
        think(s){
          if(e.dead||e.dying){s.dead=true;return}
          if(s.t===21&&!roll){const [vx,vy]=F.leadAim(s.x,s.y,3.7,.25,24);s.vx=vx;s.vy=vy}
          if(s.t>51){
            const dx=e.x-s.x,dy=e.y-(bird?60:roll?9:40)-s.y,len=Math.hypot(dx,dy)||1;
            s.vx=dx*4.4/len;s.vy=dy*4.4/len;s.flip=s.vx<0;if(len<6)s.dead=true;
          }
        },onEnd(){e.returnAt=e.t+24}});
      return;
    }
    case 'sever':case 'cavalry':
      if(e.steed&&!e.steed.dead&&!e.steed.dying)e.steed.charge=true;
      return;
    case 'rewind':{
      const to=e.memory?.[e.t%120];
      if(to&&Math.abs(e.x-to[0])<=160&&canMove(e,F,to[0]-e.x)){
        F.afterimage(e);e.x=to[0];e.face=to[1];F.afterimage(e);
      }
      return;
    }
    case 'mend':{
      const friend=F.G.enemies.find(o=>o!==e&&!o.boss&&o.hp<o.hpMax&&o.hp>0&&Math.abs(o.x-e.x)<180);
      const target=friend||e;
      const amount=Math.min(target.hpMax-target.hp,Math.ceil(target.hpMax*.13));
      if(amount>0){target.hp+=amount;F.number(target.x,target.y-49,'+'+amount,'#90d4be');return}
      break;
    }
    case 'gravity':case 'wire':case 'stitch':case 'gaze':case 'flood':case 'blot':
      e.trap={x:e.marks[0],y:e.y,life:96,age:0,kind:aim,r:hazardRadius[aim]};return;
    case 'inhale':return;
    case 'temper':change(e,F,!e.changed);F.shake(4);break;
    case 'swap':case 'reflection':{
      if(aim==='swap'&&canMove(e,F,e.echoX-e.x)){F.afterimage(e);e.x=e.echoX;F.face(e);return}
      const xx=e.echoX??x;shoot(e,F,xx,e.y-33,...F.leadAim(xx,e.y-33,3,.18,26));return;
    }
    case 'lance':if(k.n===17)return;break;
    case 'flick':if(k.n!==39)return;break;
  }
  if(!ranged.has(aim)&&aim!=='flick')return;
  const num=scatter[aim]||1,fast=/cannon|nail|needle|bolt|lunar|harpoon|lance|eye/.test(aim);
  const [vx,vy]=F.leadAim(x,y,fast?4.2:2.75,.2,28);
  for(let i=0;i<num;i++){
    const a=(i-(num-1)*.5)*(aim==='furnace'?.105:.24),c=Math.cos(a),s=Math.sin(a);
    const proj={};
    if(/juggle|cannon|slag|swarm/.test(aim))Object.assign(proj,{g:.07,bounce:2,r:6});
    if(aim==='stars')proj.home=.028;
    if(aim==='eye'){proj.r=6;proj.dur=2}
    if(aim==='harpoon'||aim==='nail')proj.stick=45;
    shoot(e,F,x,y,vx*c-vy*s,vx*s+vy*c,proj);
  }
}
const hazardRadius={gravity:64,flood:92,gaze:24,wire:24,stitch:24,blot:24};
function floorMark(e,F,aim){
  const x=Math.round(F.p.x+F.clamp(F.p.vx*6,-22,22));
  const wide=['volley','rubble','curtain'].includes(aim);
  e.marks=wide?[x-56,x,x+56]:[x];
  if(falling.has(aim)||hazardRadius[aim]){
    const lead=F.an(e).dur.slice(e.key,6).reduce((a,b)=>a+b,0);
    for(const u of e.marks)F.rune(u,e.y,lead+(falling.has(aim)?38:1),{w:2*(hazardRadius[aim]||6)});
  }
}
function trap(e,F){
  const z=e.trap;if(!z)return;
  const p=F.p,r=hazardRadius[z.kind];
  z.age++;z.r=r;
  if(--z.life<=0){e.trap=null;return}
  const d=z.x-p.x;
  if(Math.abs(d)>r||Math.abs(p.y-z.y)>79)return;
  if(z.kind==='gravity'){p.vx+=Math.sign(d)*.24;if(!p.onGround)p.vy=Math.max(-7,p.vy-.28);return}
  if(p.y<z.y-18||z.spent||p.dead||p.inv>0)return;
  if(z.kind==='stitch'||z.kind==='gaze'||z.kind==='wire'){
    if(z.kind==='gaze'&&p.face===e.face)return;
    e.pinned=20;
  }
  z.spent=true;F.hurt(F.st(e).atk,e.x);
}
function landed(e,F,k){
  const p=F.p,s=F.G.save;
  if(e.action==='swipe'&&!e.hoard&&s.gold>0){
    e.escape=90;e.hoard=Math.min(9,s.gold);s.gold-=e.hoard;F.sfx('coin');F.number(p.x,p.y-58,'-'+e.hoard,'#f7d564');
  }
  if(e.action==='latch'){e.hp=Math.min(e.hpMax,e.hp+Math.ceil(.14*e.hpMax));change(e,F,true)}
  ARTS[k.n]?.landed?.(e,F,k,X);
  if(['grasp','clutch','tongue','strings','hose'].includes(e.action)){p.vx=-e.face*3;e.pinned=9}
  if(e.action==='palm'||e.action==='flick'){p.vx=e.face*4;p.vy=-4;p.onGround=false}
}
const impacts={mallet:7,hammer:7,crash:7,smash:8,plummet:8,detonate:6,palm:7,chime:6};
function track(e,F,k){
  const a=F.an(e),j=F.frame(e),fresh=j!==e.key,action=e.action;
  if(fresh){
    e.key=j;
    const dx=e.face*a.adv[j];
    if(dx&&!(k.n===39||stationary.has(k.n)&&!e.changed)){
      if(advance(e,F,dx)&&action==='dodge')F.afterimage(e);
    }
    if(a.cues[j]&&j===4){
      if(e.tg)e.tg.tip=a.cues[j];
    }else if(a.cues[j]){
      F.telegraph(e,k.elite?'heavy':'glint',a.dur[j]+a.dur[j+1],{hold:false,tip:a.cues[j],socket:true});
      floorMark(e,F,action);
      if(k.n===33)e.echoX=F.clamp(2*F.p.x-e.x,e.home-121,e.home+121);
    }
    if(a.muzzle[j]&&!e.out){
      e.out=true;F.sfx(k.elite?'swingHeavy':'swing');
      cast(e,F,k,j);
    }
    if(j===(impacts[action]??ARTS[k.n]?.impacts?.[action])){
      F.shake(4);F.sfx('thud');F.spawnFx('dust',e.x+e.face*a.muzzle[j][0],e.y-1);
    }
  }
  const [x,y,w,h]=a.body[j];
  e.box=[e.x+(e.face===1?x:-x-w),e.y+y,w,h];
  if(k.n===39){
    const top=Math.min(52,Math.max(28,-y-38));
    e.deck={left:-44,right:44,height:top};
    if(e.phase===3)e.box=[e.home-58,e.y-178,116,99];
  }
  // his breath in draws the hero to him, seven tenths of a pixel a tick (his own speed is set by his feet each tick, so
  // it is his place that is moved): he can walk or dash out of it, never through a wall, and never onto the blade
  if(action==='inhale'&&j>=3&&j<10&&Math.abs(F.dx(e))<240&&!F.p.dead){
    const p=F.p,nx=p.x-.7*e.face; let open=Math.abs(p.y-e.y)<46;   // air moves on his own level, and not through a wall
    for(let q=e.x+16*e.face;open&&(p.x-q)*e.face>12;q+=8*e.face)if(F.wallAt(q,e.y,3,30))open=false;
    if(open&&(p.x-e.x)*e.face>30&&!F.wallAt(nx,p.y,9,41))p.x=nx;
  }
  if(!e.landed&&a.strikes[j])for(const box of a.strikes[j]){
    const hp=F.G.save.hp;
    if(F.strike(e,box)){
      if(F.G.save.hp<hp)landed(e,F,k);
      e.landed=1;break;
    }
  }
}

// The reach of a move is the union of its strike slices at standing
// height, including the advance already taken by each key. Cache per atlas.
const reach=new WeakMap();
function spacing(clip){
  if(reach.has(clip))return reach.get(clip);
  let min=Infinity,max=0,x=0;
  for(let j=0;j<clip.frames.length;j++){
    x+=clip.adv[j];
    for(const [u,v,w,h] of clip.strikes[j]||[]){
      if(v+h<=-54)continue;
      min=Math.min(min,u+x);max=Math.max(max,u+w+x);
    }
  }
  const result={near:Math.max(0,min-5),far:max+5};
  reach.set(clip,result);return result;
}
function phase(e,F,k){
  const hp=e.hp/e.hpMax;
  if(k.elite){
    if(e.phase===1&&hp<=.55){
      e.ph=e.phase=2;e.turn=0;e.cd=22;
      change(e,F,true);F.shake(5);F.G.banner={text:titles[k.n],t:0};
      if(k.n===17){
        const x=canMove(e,F,-e.face*68)?e.x-e.face*68:e.x;
        e.steed=F.spawn('procession_steed',x,e.y,{lv:e.lv,maker:e,bounds:e.bounds,noSpoils:true});
      }
    }else if(e.phase===2&&(k.n===39||k.n===40)&&hp<.29){
      e.ph=e.phase=3;e.turn=2;e.cd=16;F.shake(6);
      F.G.banner={text:k.n===39?'THE LAST EYE':'STANDING OVATION',t:0};
    }
  }else if(!e.changed&&((k.n===8&&hp<=.56)||(k.n===27&&hp<=.6)||(k.n===16&&e.turn>0)))change(e,F,true);
  if(e.returnAt&&e.returnAt<=e.t){change(e,F,false);e.returnAt=0}
}
function think(e,F){
  if(!F.an(e))return;
  if(!e.parted){e.parted=true;part(ART.atlases[e.atlas].kinds[e.kind])}
  const k=F.st(e),p=F.p,n=k.n,adx=Math.abs(F.dx(e)),dy=Math.abs(F.dy(e));
  const free=e.action==='idle'||e.action==='march';
  if(k.elite){
    e.camX=e.x;
    if(e.wokeAt==null)e.wokeAt=e.t;
  }
  if(n===15){
    if(e.rewinding&&free)e.rewinding=false;
    if(!e.rewinding){e.memory??=Array(120);e.memory[e.t%120]=[e.x,e.face]}
  }
  const art=artOf(n);
  if(art?.tick?.(e,F,k,X))return;
  if(e.trap)trap(e,F);
  if(e.pinned>0){e.pinned--;if(p.onGround&&p.state!=='dash')p.vx*=.15}
  if(e.evade>0)e.evade--;
  if(!free){
    if(!F.done(e)){track(e,F,k);return}
    F.releaseToken(e);
    e.cd=e.action==='dodge'?7:e.action==='hurt'?(n===17?36:13):n===17?(e.phase===1?42:32):k.elite?(e.phase===1?27:e.phase===2?18:12):k.n===8&&e.changed?15:n===30&&e.changed?57:31+n%13;
    if(n===16&&e.action==='hurt')change(e,F,true);
    e.echoX=null;
  }
  phase(e,F,k);
  const suffix=e.changed?'2':'';
  const rest=()=>{
    if(e.anim!=='idle'+suffix)play(e,F,'idle'+suffix);
    e.action='idle';track(e,F,k);
  };
  if(e.cd>0)e.cd--;
  if(p.dead||dy>110||!F.seen(e,25)||e.maker?.dying){rest();return}
  // led off its beat and left there, it goes back to its post (Straker well away, and it is not smarting from a blow)
  if(!k.elite&&n!==0&&!e.maker&&Math.abs(e.x-e.home)>124&&adx>150&&e.t>(e.loose||0)&&!stationary.has(n)){
    e.face=Math.sign(e.home-e.x);
    if(canMove(e,F,e.face*5)){
      if(e.anim!=='march'+suffix||e.heading!==e.face){e.action='march';play(e,F,'march'+suffix);e.key=0;e.heading=e.face}
      track(e,F,k);return
    }
  }
  const fixed=n===39||stationary.has(n)&&!e.changed;
  if(n!==39||adx>44)F.face(e);
  if(n===33&&p.face===-e.face&&adx>64&&e.cd>0){rest();return}
  if(n===6&&e.hoard&&e.escape>0){e.escape--;e.face*=-1}
  if(!fixed&&n!==0&&!e.evade&&!(e.openT>0)&&adx<k.w+56&&p.atk&&canMove(e,F,-34*e.face)){
    e.action='dodge';play(e,F,'dodge'+suffix);e.evade=k.elite?147:190;F.spawnFx('dust',e.x,e.y-2);return;
  }
  const drills=k.elite?k.drill.slice(e.phase===1?0:3,e.phase===1?3:n>=39&&e.phase===2?5:6):k.drill;
  let aim=drills[e.turn%drills.length];
  if(n===0&&e.charge){aim='charge';e.cd=0;e.charge=false}
  if(n===3&&e.changed)aim='saber';
  if(n===2&&e.changed&&aim==='pelt')aim='bound';
  if(n===21&&e.changed)aim='knife';
  if(n===35&&e.changed&&aim==='bowl')aim='trapeze';
  if(n===27&&e.changed&&e.turn%2===0)aim='scramble';
  // The Giant is rooted. If the hero backs off, point and fire
  // instead of closing empty fingers around the middle of the plaza.
  if(n===39&&(adx>112||adx<29)&&e.phase===1)aim='flick';
  if(n===38&&(e.evade||!canMove(e,F,-34*e.face))){
    if(aim==='hose'&&adx<82)aim=adx<43?'pressure':'anchor';
    if(aim==='anchor'&&adx<43)aim='pressure';
    if(aim==='lash'&&adx<88)aim=adx<65?'flood':'tentacle';
    if(aim==='tentacle'&&adx<65)aim='flood';
  }
  if(art?.pick)aim=art.pick(e,F,k,aim,adx,dy,X)??aim;
  const shot=(ranged.has(aim)||art?.ranged?.includes(aim))&&!(aim==='lance'&&n===17)||aim==='flick'&&n===39;
  const clips=ART.atlases[e.atlas].kinds[e.kind];
  const variant=k.elite?'':suffix;
  const move=spacing(clips[aim+variant]);
  const range=art?.range?.[aim]??(shot?(n===39?520:222):move.far);
  if(!fixed&&!shot&&!(e.openT>0)&&adx<move.near&&move.near>26&&!e.evade&&canMove(e,F,-34*e.face)&&clips['dodge'+suffix]){
    e.action='dodge';play(e,F,'dodge'+suffix);e.evade=96;return;
  }
  if(!e.cd&&dy<(k.elite?145:64)&&adx<=range&&F.seen(e)&&F.claimToken(e,1,125,shot?'ranged':'melee')){
    e.action=aim;e.turn++;e.rewinding=aim==='rewind';
    play(e,F,aim+(!k.elite?suffix:''));track(e,F,k);return;
  }
  if(fixed&&!e.cd&&adx>range){e.turn++;e.cd=8}   // (it cannot come to him: another of its blows may reach)
  if(fixed||adx<Math.min(range-6,Math.max(k.w+41,move.near+9))&&!(n===6&&e.escape>0)||dy>72||adx>310&&!k.elite||
      !canMove(e,F,e.face*5)){rest();return}
  // It keeps to a beat of 124 px about its post, unless he has struck it (e.loose: three seconds off the leash, so nobody
  // is cut down from just beyond it). At the end of the beat it tries its other blows for one that reaches him.
  if(!k.elite&&n!==0&&(e.x-e.home)*e.face>124&&e.t>(e.loose||0)){if(!e.cd){e.turn++;e.cd=14}rest();return}
  if(e.anim!=='march'+suffix||e.heading!==e.face){
    e.action='march';play(e,F,'march'+suffix);e.key=0;e.heading=e.face;
  }
  track(e,F,k);
}
function draw(ctx,e,x,y,F){
  const k=F.st(e);
  if(k.n===3&&!e.changed&&!ARTS[3]?.under){
    ctx.fillStyle='#9a6417';ctx.fillRect(Math.round(x),Math.round(y)-390,1,241);
  }
  if(e.echoX!=null&&!ARTS[k.n]?.echo)F.drawFrame(ctx,e,'idle_0',x+e.echoX-e.x,y,e.face>0,'hit2');   // (echo: true in its own module: it draws its double itself, in under())
  if(e.bounds&&!e.asleep&&!e.dying)for(let i of e.bounds){
    const u=Math.round(x+i-e.x);
    for(let j=0;j<13;j++){
      ctx.fillStyle=j%2?'#d69d2e':'#9a57d8';
      ctx.fillRect(u+j%5-2,Math.round(y)-(j*31+e.t)%116,1,3);
    }
  }
  const z=e.trap;
  if(z){
    const u=Math.round(x+z.x-e.x),v=Math.round(y+z.y-e.y);
    ctx.fillStyle=z.spent?'#641a32':z.kind==='flood'?'#82dcf0':z.kind==='gravity'?'#c995ff':'#ec6c44';
    ctx.fillRect(u-z.r,v-2,z.r*2,2);
    for(let i=-z.r;i<=z.r;i+=6)ctx.fillRect(u+i,v-3-((z.age+Math.abs(i))%13),2,4);
  }
  const art=ARTS[k.n];
  art?.under?.(ctx,e,x,y,F);
  F.drawAnim(ctx,e,x,y);
  art?.over?.(ctx,e,x,y,F);
}
const common={
 init(e,F){
   const k=F.st(e);
   Object.assign(e,{action:'idle',home:e.x,turn:0,cd:25,evade:75,anchored:true,key:-1,phase:1,ph:1});
   if(k.elite){e.bounds=bounds[k.n].map(i=>i*16);e.liveCycle=true;e.camX=e.x;e.untargetable=true}
   artOf(k.n)?.init?.(e,F,k,X);
 },
 think(e,F){
   if(e.untargetable&&!e.asleep)e.untargetable=false;
   think(e,F);
 },
 draw,
 // staggered (src/stagger.js): it drops what it was at and reels; its own clock takes it on from the end of the clip
 staggered(e,F,on){
   if(!on)return;
   e.trap=null;e.echoX=null;e.action='hurt';play(e,F,'hurt'+(e.changed&&!F.st(e).elite?'2':''));
 },
 hit(e,dmg,a,F){
   const k=F.st(e),n=k.n;
   if(ARTS[n]?.hit?.(e,dmg,a,F,X)===false)return false;
   e.loose=e.t+180;
   if(e.action==='dodge'&&F.frame(e)>=2&&F.frame(e)<=4)return false;
   if(e.action==='fold'&&F.frame(e)>=3&&F.frame(e)<=7&&!a?.pierce)return false;
   if(n===3&&!e.changed&&dmg>0){change(e,F,true);e.turn=1}
   if(n===30&&e.changed&&a?.cls!=='crush'&&dmg>1)e.hp+=Math.floor(dmg*.34);
   if(!dmg||!['idle','march'].includes(e.action)||e.t<e.stagger)return;
   if(!k.elite&&!e.did&&!e.answered){e.answered=true;e.cd=0;e.stagger=e.t+40;return}   // struck before it has done anything: it does not reel, it answers
   e.stagger=e.t+(k.elite?120:55);
   e.action='hurt';play(e,F,'hurt'+(e.changed?'2':''));
 },
 die(e,F){
   const k=F.st(e);F.releaseToken(e);e.tg=null;e.harmless=true;e.trap=null;e.deck=null;
   if(k.elite){
     F.lordFalls(e);
     for(const child of F.G.enemies)if(child.maker===e)child.dead=true;
   }
   ARTS[k.n]?.die?.(e,F,k,X);
   if(e.hoard){F.G.save.gold+=e.hoard+12;F.number(e.x,e.y-48,'+'+(e.hoard+12),'#f7d564');F.sfx('coin')}
   if(k.n===1)add(e,F,'knitbones');
   if(k.n===13||k.n===28||k.n===24)for(let i of [-1,1])add(e,F,k.n===24?'rat':'grub',e.x+17*i);
   play(e,F,'death'+(!k.elite&&e.changed?'2':''));return true;
 },
 dieThink(e,F){
   if(F.frame(e)>=4&&!e.burst){F.debris(e.x,e.y-26,12,F.st(e).bits);e.burst=true;F.shake(e.boss?5:2);F.sfx('thud')}
   if(F.done(e))F.gone(e);
 }
};
const steed={...procession[16],n:0,id:'procession_steed',name:'Odran’s Charger',elite:false,areas:[],hp:39,h:64,w:29,drill:['charge','rear']};
export const companies=[...procession.filter(k=>!k.elite),steed].map(k=>({id:k.id,name:k.name,atlas:k.atlas,kinds:{[k.id]:ways(k)},...common}));
export const principals=procession.filter(k=>k.elite).map(k=>({
  ...k,...common,area:k.id,field:{room:k.room,x:k.x/16,y:k.y/16,x0:bounds[k.n][0],x1:bounds[k.n][1]},
  incoming(e,dmg){return e.tg&&dmg>1?Math.ceil(dmg*.7):dmg}
})).map(k=>k.n===17?odran(k):k);

// Sir Odran, by the rule the city's other lords keep (src/bosses/openings.js): behind the great lance nothing bites; once a
// blow of his is spent (the last five keys of its clip) and until he is at the next one, everything of Straker's does. Struck
// then he reels, once an opening. Of his blows none is quicker or longer than it was.
const ODRAN=new Set(['charge','lance','rear','sever','cavalry','duel']);
function odran(k){
  return lean({...k,hp:820,atk:13,
    hit(e,dmg,a,F){
      if(e.action==='dodge'&&F.frame(e)>=2&&F.frame(e)<=4)return false;
      if(e.openT>0&&dmg>1&&e.action==='idle'&&e.t>=(e.stagger||0)&&!a?.quiet){e.stagger=e.t+150;e.action='hurt';play(e,F,'hurt'+(e.changed?'2':''))}
    }
  },{atk:e=>ODRAN.has(e.action)&&e.key<9,reel:e=>e.action==='hurt',floor:e=>e.y,glint:e=>[e.x,e.y-(e.phase===1?142:110)]});
}
