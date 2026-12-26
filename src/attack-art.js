import {paths} from './bosses/sigils.js';
import {KINDS} from './foes/index.js';
// World-space, fixed tick particles. No gameplay RNG, timers or canvas transforms.
// Columns are a material pair and particle cuts for sweep, drive, cast,
// signature, first special, reply and travel respectively.
export const heraldry={
 cinder:'flame iron slag teeth flare crater cinders spall wing',
 road:'leaf jade burr thorn seed vine leaf hook pollen',
 hall:'brass pearl harp pluck note crown string clef trill',
 alpha:'ice pearl tooth shard snow frost claw howl glass',
 rookeries:'pearl ice barb claw snow wing dive feather gust',
 chainmarket:'brass red chain hook coin mesh scale link dust',
 wharf:'sea brass spray tooth foam link anchor shot wake',
 tanners:'red bronze hide cleaver blood cleave splint rivet dust',
 boneyards:'bone lilac claw beak ash talon carrion marrow quill',
 barracks:'iron brass mace spear nail chain winch crest tread',
 magesrise:'lilac pearl wing prism mote moon spell pollen silk',
 dukesrow:'jade pearl lace needle pearl fan pin star silk',
 approach:'jade brass coil tooth venom spiral skin drop scale',
 cloister:'brass ice feather lance halo choir plunge cross plume',
 undercroft:'rose red leech fang blood vein thread heart clot',
 chapel:'lilac red crescent claw bell toll echo smoke bat',
 stacks:'brass jade scroll nib glyph page letter line ink',
 lab:'rose ice facet horn acid prism split flask bubble',
 aqueduct:'sea bone jaw fang drop foam whirl flood wake',
 ossuary:'bone lilac vertebra spike ghost marrow rib grave bone',
 armoury:'ice iron blade edge steel sword cross grate phantom',
 conservatory:'rose leaf petal thorn spore bloom bud briar leaf',
 menagerie:'bronze red horn hoof dirt tusk tooth rip rubble',
 mirrors:'ice lilac shard splinter light glass twin mirror veil',
 foundry:'flame brass hammer bolt steam press rivet slag piston',
 clock:'brass sea tooth hand tick gear key weight rewind',
 observatory:'brass lilac ring beam comet orbit eclipse star transit',
 ramparts:'ice sea quill claw wind bolt gust barb feather',
 oubliette:'jade pearl chain hook mist tide net lock salt',
 keep:'red flame rake bite ember fang jaw leash coal',
 spire:'lilac brass moon blade star crown eclipse cross nova'
};
// Original lords keep their own weapons and spell palette. The four
// columns after the colours refer to swings, thrusts, missiles and impacts.
const original={
 alpha:'ice brass claw fang howl tooth',road:'iron brass blade hook bell grave',
 hall:'iron flame grate edge coal hammer',cloister:'pearl brass blade lance halo spall',
 undercroft:'red bronze cleaver hook blood splint',chapel:'lilac pearl veil plunge moth toll',
 stacks:'brass jade page nib letter ink',lab:'rose lilac vein leech note choir',
 aqueduct:'sea jade jaw teeth spray flood',ossuary:'bone lilac rib tooth ghost marrow',
 armoury:'iron red sword spear nail crest',conservatory:'leaf rose vine thorn spore bud',
 menagerie:'bronze flame claw horn ember hoof',mirrors:'ice lilac shard blade prism twin',
 foundry:'flame iron hammer piston slag steam',clock:'brass iron hand tooth weight gear',
 observatory:'lilac ice moon beam star eclipse',ramparts:'flame bone claw talon ember rubble',
 oubliette:'iron flame chain hook lock grate',keep:'red brass blade fang rivet crown',
 spire:'lilac flame crescent edge nova cross',cinder:'flame bone coal ember cinders flare',
 rookeries:'leaf pearl feather talon plume spore',chainmarket:'brass iron chain link hook lock',
 wharf:'sea bronze anchor spear foam tide',tanners:'brass flame cleaver horn ember splint',
 boneyards:'bone iron blade spike marrow grave',barracks:'iron red mace spear nail crest',
 magesrise:'ice lilac glyph beam seal prism',dukesrow:'brass pearl lace needle coin cross',
 approach:'brass iron blade grate tooth spall'
};
const colours={
 flame:['#7a1608','#f47a18','#ffc23c','#fff3a8'],iron:['#242138','#544a68','#9388a8','#cceeee'],
 jade:['#0a1e2e','#228480','#56c8ac','#b6f8e0'],brass:['#5a3510','#bc6c21','#e6aa47','#fff7c2'],
 leaf:['#193333','#397454','#78ad74','#cfeba0'],ice:['#122a52','#5296b4','#8cc4d2','#f4fbff'],
 red:['#430923','#a41f30','#ed526c','#ffd4a4'],pearl:['#393145','#847c99','#d8c9ca','#fff5da'],
 sea:['#172343','#326394','#58a6d8','#9ceeff'],bronze:['#512e32','#905034','#d18a4a','#ffd48c'],
 bone:['#452d39','#92665a','#d3ab86','#fff3c8'],lilac:['#311e58','#7253b1','#ba8ee7','#f1d6ff'],
 rose:['#571630','#982d56','#ec7198','#ffd8c6']
};
const families={
 bones:'bone marrow',spectres:'lilac veil',heads:'jade coil',gaol:'iron link',glutton:'red blood',
 knights:'iron blade',ironguard:'iron blade',sworn:'iron blade',regents:'brass crest',pestilence:'leaf spore',oathbound:'ice moon',servants:'bronze splint',
 constructs:'brass gear',mimics:'red tooth',casters:'lilac glyph',bats:'rose bat',beasts:'bone claw',
 razorbacks:'bronze horn',hellbrood:'flame coal',silk:'pearl mesh',carapace:'leaf barb',moonfang:'ice moon',
 insects:'brass wing',plants:'leaf vine',slimes:'jade bubble',deep:'sea foam',drakes:'flame flare',
 demons:'red cleave',frost:'ice snow',sky:'ice plume',lycans:'lilac rake',ghouls:'jade fang',
 rogues:'iron knife',merfolk:'sea wake',wisps:'lilac mote',cutpurses:'brass coin',magi:'rose spell',
 citydead:'bone dust',soldiery:'iron spear',lords:'brass crown',wake0:'red bite',wake1:'sea mist',
 wake2:'leaf seed',wake3:'lilac ghost',wake4:'brass spark',zombie:'red clot',
 // the Forty Portents, by their eight rows: critters, fliers, rooted, lanterns, beasts, waders, figures, giants
 portent0:'brass tooth',portent1:'pearl feather',portent2:'leaf spore',portent3:'lilac mote',
 portent4:'bronze horn',portent5:'bone quill',portent6:'rose needle',portent7:'iron rubble'
};
const cuts={
 ring:'coin scale weight moon orbit pearl lock halo gear bubble key seal echo howl bell flask crown sun whirl eclipse ring toll winch twin',
 slash:'blade cleaver lance spear needle knife fang chord shot bolt line sword steel beam edge quill pin hand pluck string nib',
 wing:'wing leaf plume feather petal skin letter veil page hide scroll bat carrion moth',
 arc:'mesh coil crescent vine silk wave wake gust harp rewind mist tide spiral thread smoke vein wind leash lace spray',
 chip:'shard glass tooth splinter slag talon prism nail barb jaw hook mirror horn marrow bone spike claw spall grit thorn rubble anchor rib grate splint facet hoof tusk hammer piston press salt dirt',
 star:'flare glyph star split cross choir rivet snow spell phantom note frost nova tick light clef trill heart ghost mote crest',
 fang:'teeth dive beak plunge vertebra leech bite rake rip cleave mace',
 flame:'cinders ash coal ember steam dust grave ink spark',
 bud:'burr seed pollen spore bloom bud briar',
 drip:'venom blood foam drop clot acid flood',
 chain:'chain link net tread',
 fan:'crater fan comet transit'
};
// Read the named clip when a family switches to its technique sheet.
export const techniques={
 hook:[0,'hook'],ram:[1,'horn'],fang:[1,'teeth'],rise:[3,'wing'],gale:[5,'gust'],
 nick:[0,'knife'],bolt:[1,'bolt'],volley:[0,'fan'],shard:[4,'shard'],dart:[1,'needle'],
 clout:[0,'mace'],spike:[3,'spike'],pin:[1,'pin'],sweep:[0,'crescent'],stock:[1,'spall'],
 split:[4,'split'],quake:[3,'crater'],lift:[3,'cleave'],spell:[2,'spell'],curse:[5,'ghost'],
 cinder:[2,'cinders'],sting:[1,'venom'],flare:[4,'flare'],nova:[4,'nova'],chime:[5,'bell'],
 wheel:[2,'gear'],toll:[3,'toll'],thorn:[3,'briar'],reap:[0,'rake'],backhand:[0,'rivet'],
 javelin:[1,'spear'],breath:[0,'steam'],hatchet:[0,'splint'],rally:[5,'crest']
};
const shapes={};
for(const [shape,names] of Object.entries(cuts))for(const name of names.split(' '))shapes[name]=shape;
const mix=(a,b,t)=>a+(b-a)*t;
const hash=s=>{let n=37;for(let i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))>>>0;return n};
const {cos,sin,round,PI}=Math;
const heralds=Object.fromEntries(Object.entries(heraldry).map(([k,v])=>[k,v.split(' ')]));
const classic=Object.fromEntries(Object.entries(original).map(([k,v])=>[k,v.split(' ')]));
const profiles=Object.fromEntries(Object.entries(families).map(([k,v])=>[k,v.split(' ')]));
// a kind remade from scratch (src/foes/redo/) is a family of its own: its blows are marked as its old family's were
const profileOf=e=>profiles[e.fam]||profiles[KINDS[e.kind]?.was]||profiles.zombie;
const forbidden=e=>e.area==='barbican'||e.kind==='barbican';
const attack=e=>e.tech?.name||(!e.liveCycle&&e.boss&&(
 e.near?.anim||e.tgt?.anim||(e.area==='ossuary'||e.area==='aqueduct'?e.state:e.st)
 ))||e.anim||e.state||'';
function record(e,x,y,motif,paint,accent,index){
 const hits=e.inkHits??=[];
 const id=(e.kind||e.area)+'/'+attack(e)+'/'+motif;
 const last=hits.at(-1);
 if(last&&last.id===id&&e.t-last.start<4)return;
 const seed=hash(id);
 if(hits.length>=6)hits.shift();
 hits.push({x:round(x),y:round(y),id,seed,start:e.t,face:e.face||1,shape:shapes[motif]||'spark',motif,
   primary:colours[paint],accent:colours[accent],index});
 // Connect hits only on a continuous arc of the same weapon. Different
 // arms, volleys and teleports can share a state but must not leave a chord.
 if(e.boss&&!e.liveCycle&&last?.id===id&&e.t-last.start<=5&&last.face===e.face&&index!==2){
  const dx=last.x-x,dy=last.y-y,d=dx*dx+dy*dy;
  if(d>25&&d<52*52)hits.at(-1).tail=[last.x,last.y]
 }
}
export function traceStrike(e,x,y,w,h,launch=false){
 if(forbidden(e)||e.liveCycle||!Number.isFinite(e.t+x+y+w+h))return;
 const k=attack(e),family=profileOf(e);
 const herald=e.boss&&classic[e.area];
 const technique=!herald&&techniques[k];
 const i=technique?technique[0]:launch||/cast|shoot|spell|summon|howl|chant|toll|fling|signal|nova|spit|lattice|spat|seal|throw|breath|belch|sing|fan|flock|flar|repulse/i.test(k)?2:
  /lunge|jab|dash|rush|charge|stab|dart|dive|plunge|thrust|bite|reach|maul|leap|rend/i.test(k)?1:/slam|fall|stomp|pound|land|impact|smash|crush|bash|shatter|roar|stoke|rally|quake|tear|wring/i.test(k)?3:0;
 const side=e.face<0?.21:.79;
 let motif=herald?herald[2+i]:family[1];
 if(technique)motif=technique[1];
 else if(!herald){
  if(/bite|maul|gnash/.test(k))motif='fang';
  else if(/kick|bash|slam|pound/.test(k))motif='spall';
  else if(/stab|thrust|dart/.test(k))motif='needle';
  else if(/slash|cleave|cut/.test(k))motif='blade';
  else if(/tail|whip|lash/.test(k))motif='coil'
 }
 record(e,x+w*side,y+h*.45,motif,herald?herald[0]:family[0],herald?herald[1]:'pearl',i)
}
export function traceLord(e,cell,duel,frame){
 const {anim,area,x,y,face}=e,H=heralds[area];
 const i=anim==='sweep'?0:anim==='drive'?1:anim==='cast'?2:anim==='signature'?3:
  anim===duel.id?4:anim===duel.reply?5:anim===duel.travel?6:-1;
 if(i<0||!H)return;
 const fire=i===2&&frame===12;
 const boxes=cell.hits;
 if(!fire&&!boxes.length&&!(i===6&&frame>=6&&frame<=21))return;
 const last=e.inkHits?.at(-1);
 if(last&&last.index===i&&e.t-last.start<4)return;
 let [a,b]=cell.muzzle;
 if(boxes.length){
  // Stay with the same contact when both wings or several teeth strike.
  const follow=last&&last.index===i&&e.t-last.start<12;
  let best=Infinity;
  for(const [left,top,w,h] of boxes){
   const u=left+w*.5,v=top+h*.5;
   const score=follow?(x+face*u-last.x)**2+(y+v-last.y)**2:-u;
   if(score<best){a=u;b=v;best=score}
  }
 }else if(i===6){a=cell.body[0];b=cell.body[1]+cell.body[3]*.7}
 record(e,x+face*a,y+b,H[i+2],i===1||i===5?H[1]:H[0],i===1||i===5?H[0]:H[1],i)
}
// Integer line rasterization keeps strokes consistent with the baked art.
function stroke(ctx,c,x,y,X,Y){
 ctx.fillStyle=c;
 x=round(x);y=round(y);X=round(X);Y=round(Y);
 const n=Math.max(1,Math.abs(X-x),Math.abs(Y-y));
 if(n>96)return;
 for(let j=0;j<=n;j++)ctx.fillRect(round(mix(x,X,j/n)),round(mix(y,Y,j/n)),1,1)
}
function bead(ctx,c,x,y,w,h=w){
 ctx.fillStyle=c;ctx.fillRect(round(x-(w>>1)),round(y-(h>>1)),w,h)
}
function cut(ctx,shape,x,y,a,r,C,t){
 const dx=cos(a)*r,dy=sin(a)*r,d=t<.43?3:2;
 switch(shape){
 case 'ring':{
   const w=Math.max(1,Math.abs(cos(a))*r);
   for(let i=0;i<8;i++){
    const u=i*PI/4;
    stroke(ctx,i<4?C[1]:C[d],x+w*cos(u),y+r*sin(u),x+w*cos(u+PI/4),y+r*sin(u+PI/4))
   }
   bead(ctx,C[2],x,y,2,1);break
 }
 case 'fang':
   stroke(ctx,C[1],x-dx,y-dy,x+dy,y-dx);
   stroke(ctx,C[d],x+dy,y-dx,x+dx*1.6,y+dy*1.6);
   stroke(ctx,C[2],x,y,x+dx,y+dy);break;
 case 'flame':
   bead(ctx,C[1],x,y,r+1,r+1);
   stroke(ctx,C[2],x,y,x+dx*.6,y-r*1.7);
   bead(ctx,C[d],x,y,2);break;
 case 'bud':
   for(let j=0;j<3;j++){
    const u=a+j*PI*2/3;
    stroke(ctx,C[j===1?1:2],x,y,x+cos(u)*r,y+sin(u)*r)
   }
   bead(ctx,C[d],x,y,2);break;
 case 'drip':
   stroke(ctx,C[1],x,y,x-dx,y-dy*1.5);
   bead(ctx,C[2],x,y,r,r);bead(ctx,C[d],x-1,y-1,1);break;
 case 'chain':
   for(const s of [-1,1]){
    stroke(ctx,C[1],x-dx,y-dy,x+s*dy*.6,y-s*dx*.6);
    stroke(ctx,C[d],x+s*dy*.6,y-s*dx*.6,x+dx,y+dy)
   }
   stroke(ctx,C[2],x+dx,y+dy,x+dx*1.6,y+dy*1.6);break;
 case 'fan':
   for(const s of [-1,0,1])stroke(ctx,C[s?1:d],x,y,x-2*dx+s*dy*.6,y-2*dy-s*dx*.6);
   bead(ctx,C[3],x,y,2);break;
 case 'slash':
   stroke(ctx,C[1],x,y+1,x-dx*2,y-dy*2+1);stroke(ctx,C[d],x,y,x-dx*2,y-dy*2);break;
 case 'wing':
   stroke(ctx,C[1],x-dx,y-dy,x+dy*.6,y-dx*.6);stroke(ctx,C[2],x+dy*.6,y-dx*.6,x+dx,y+dy);
   stroke(ctx,C[d],x-dx,y-dy,x+dx,y+dy);break;
 case 'arc':
   stroke(ctx,C[1],x-dx*2,y-dy*2,x+dy*.44,y-dx*.44);
   stroke(ctx,C[d],x+dy*.44,y-dx*.44,x+dx,y+dy);break;
 case 'chip':
   stroke(ctx,C[1],x+dy*.46,y-dx*.46,x-dx,y-dy);
   stroke(ctx,C[2],x-dx,y-dy,x+dx,y+dy);stroke(ctx,C[d],x+dx,y+dy,x+dy*.46,y-dx*.46);break;
 case 'star':
   bead(ctx,C[2],x,y,r*2+1,1);bead(ctx,C[d],x,y,1,r*2+1);bead(ctx,C[3],x,y,2);break;
 default:
   stroke(ctx,C[1],x,y,x-dx,y-dy);bead(ctx,C[d],x,y,2,2)
 }
}
export function drawTraces(ctx,e,cx,cy){
 const records=e.inkHits;if(!records||e.dead||e.dying||e.asleep)return;
 const big=!!e.boss;
 for(const p of records){
  const age=e.t-p.start,duration=big?19:12;
  if(age<0||age>=duration)continue;
  const t=age/duration,X=p.x-cx,Y=p.y-cy,C=p.primary;
  if(X< -72||Y< -72||X>ctx.canvas.width+72||Y>ctx.canvas.height+72)continue;
  if(e.liveCycle&&(p.index===2||p.index===3)&&records.at(-1)===p){
   // Project the family seal just outside the casting hand. Shrink it
   // to a single glint when the weapon is already making contact.
   const r=1+Math.sin(t*PI)*(p.index===2?2.6:1.25);
   const dx=X+p.face*4,dy=Y-10-11*t;
   for(const arc of paths[e.area])for(let i=1;i<arc.length;i++){
    const [x0,y0]=arc[i-1],[x1,y1]=arc[i];
    stroke(ctx,C[0],dx+x0*r,dy+y0*r+1,dx+x1*r,dy+y1*r+1);
    stroke(ctx,t<.58?p.accent[3]:C[2],dx+x0*r,dy+y0*r,dx+x1*r,dy+y1*r)
   }
  }
  if(p.tail&&age<8){
   const [u,v]=p.tail,fade=age/8,tx=mix(u,p.x,fade)-cx,ty=mix(v,p.y,fade)-cy;
   stroke(ctx,C[0],tx,ty+1,X,Y+1);
   stroke(ctx,C[age<3?3:1],tx,ty,X,Y);
   cut(ctx,p.shape,tx,ty,Math.atan2(Y-ty,X-tx),3-age*.25,p.accent,fade)
  }
  const n=(big?6:3)+(p.seed%3),k=1-(1-t)**2,sign=p.face;
  for(let i=0;i<n;i++){
   const u=(i+.5)/n,theta=p.seed%17+u*PI*2,noise=((p.seed>>>i)%13)/13;
   const L=(big?38:18)*(.54+noise*.65)*(k+.1);
   let x,y,a;
   switch(p.index){
    case 0:a=-2.1+u*3.2+t*.61;x=L*cos(a);y=L*sin(a)+9*t*t;break;
    case 1:a=(u-.5)*.91;x=L*1.45;y=sin(a)*L;break;
    case 2:a=theta+t*2;x=L*cos(a)*.73;y=L*sin(a)*.73-11*t;break;
    case 3:a=-PI*u;x=L*cos(a);y=L*sin(a)*1.2+18*t*t;break;
    case 4:a=theta+.85*k;x=L*cos(a);y=L*sin(a)*.78;break;
    case 5:a=theta-t*1.7;x=L*cos(a)*.8;y=L*sin(a)-12*t;break;
    default:a=PI+(u-.5)*1.5;x=-L;y=sin(a)*L-8*t
   }
   // Movement families of the moving marks, independent of the ballistic attack.
   switch(p.shape){
    case 'wing':x+=6*sin(4*t+theta);y+=10*t*t;a+=t*3;break;
    case 'chip':case 'ring':y+=13*t*t;a+=t*5;break;
    case 'arc':y+=6*sin(theta+5*t);break;
    case 'bud':a+=t*4;x+=4*sin(theta+5*t);y-=7*t;break;
    case 'drip':y+=24*t*t;a+=t*1.4;break;
    case 'chain':a+=t*3;y+=8*t*t;break;
    case 'flame':y-=18*t;x+=4*sin(theta+6*t);break
   }
   const size=Math.max(1,round((big?4:2.6)*(1-t)*(.74+noise*.65)));
   cut(ctx,p.shape,X+sign*x,Y+y,sign>0?a:PI-a,size,i%3?C:p.accent,t)
  }
 }
}
// Sample before the update, including the last position before a turn
// or bounce. A six-point trail is shared by neither frames nor missiles.
export function sampleWake(s){
 const e=s.from;
 if(!e?.boss||e.liveCycle||forbidden(e)||s.stuck||s.token||!(s.r>0))return;
 const trail=s.wakePoints??=new Float64Array(12);
 const index=(s.t%6)*2;
 trail[index]=s.x;trail[index+1]=s.y
}
export function drawWake(ctx,s,cx,cy,e=s.from){
 if(!e||forbidden(e)||s.stuck||!(s.vx||s.vy))return;
 const profile=e.boss?(e.liveCycle?heralds:classic)[e.area]:profileOf(e);
 if(!profile)return;
 const C=colours[profile[0]],x=s.x-cx,y=s.y-cy;
 const shape=shapes[e.boss?profile[4]:profile[1]]||'spark';
 if(s.wakePoints){
  let u=x,v=y;
  for(let i=1;i<=Math.min(6,s.t);i++){
   const j=((s.t-i)%6)*2,px=s.wakePoints[j]-cx,py=s.wakePoints[j+1]-cy;
   const dx=px-u,dy=py-v;
   if(dx*dx+dy*dy>36*36)break;
   if(i<=4)stroke(ctx,C[i<3?1:0],u,v,px,py);
   if(!(i%2)){
    const a=Math.atan2(dy,dx),drift=sin((s.t-i)*.42)*i*.8;
    cut(ctx,shape,px-drift*sin(a),py+drift*cos(a),a+i*.22,4-i/2,i===4?colours[profile[1]]:C,i/7)
   }
   u=px;v=py
  }
  return
 }
 for(let i=1;i<=3;i++){
  const a=(s.t-i*2)*.4;
  cut(ctx,shape,x-i*s.vx*1.55+2*cos(a),y-i*s.vy*1.55+3*sin(a),a,4-i,C,i/4)
 }
}
