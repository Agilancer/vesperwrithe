// Each row is an encounter. Spawn only at its designated site. The same
// order also indexes five creatures per lazy pack in the offline rig.
// key, name, area, half width, core height, hp, power, start range, recovery, weakness
export const portents = [
  ['tithepurse','Tithe Purse','chainmarket',10,17,9,5,32,44,'slash'],
  ['wickeft','Wick Eft','cinder',13,13,10,6,35,41,'ice'],
  ['shiverbun','Shiver Hare','rookeries',11,23,11,6,36,51,'fire'],
  ['scaldpot','Madam Scald','dukesrow',13,23,15,7,40,58,'crush'],
  ['sawhelix','Saw Helix','clock',15,27,18,8,44,62,'storm'],

  ['pinpriest','Pin Priest','chapel',8,20,10,7,176,63,'wind'],
  ['inkray','Ink Ray','stacks',13,17,14,8,200,80,'fire'],
  ['emberkite','Char Kestrel','foundry',11,24,15,8,190,69,'ice'],
  ['molarfly','Wisdom Fly','lab',10,24,12,7,165,61,'crush'],
  ['rosaryfinch','Rosary Finch','cloister',10,19,13,7,183,74,'storm'],

  ['clotrose','Clot Rose','conservatory',14,45,18,9,73,54,'fire'],
  ['pailworm','Well Wisher','undercroft',13,48,22,9,78,66,'storm'],
  ['adderquill','Adder Quill','stacks',12,52,19,9,86,62,'fire'],
  ['tripepipe','Tripe Pipe','tanners',15,55,25,10,84,70,'holy'],
  ['kingbolete','King Bolete','conservatory',17,58,28,11,91,75,'slash'],

  ['pearlwidow','Pearl Widow','wharf',16,33,17,8,201,66,'crush'],
  ['kelpieflame','Sailor’s Lantern','aqueduct',12,35,16,7,179,57,'ice'],
  ['gibbetmoon','Gibbet Moon','observatory',18,38,22,10,215,85,'holy'],
  ['mourninglace','Mourning Lace','mirrors',11,46,18,9,198,79,'fire'],
  ['squidcrown','Calamari Regent','oubliette',15,45,24,10,218,82,'storm'],

  ['briarhart','Briar Hart','approach',23,48,25,10,62,57,'fire'],
  ['kilnbadger','Kiln Badger','cinder',24,30,22,9,57,63,'ice'],
  ['mirelynx','Fen Lynx','wharf',21,38,19,9,58,48,'storm'],
  ['saltbison','Salt Bison','aqueduct',31,52,35,12,73,82,'crush'],
  ['pallsteed','Pall Steed','keep',27,61,33,12,76,70,'holy'],

  ['fleamheron','Fleam Heron','tanners',12,51,19,8,65,52,'storm'],
  ['choirdodo','Choir Dodo','chapel',17,38,23,9,54,57,'wind'],
  ['keystrider','Key Strider','armoury',13,60,24,10,75,61,'crush'],
  ['velvetfan','Velvet Fan','dukesrow',16,52,23,9,66,55,'fire'],
  ['gallowibis','Gallows Ibis','boneyards',15,69,30,11,81,72,'holy'],

  ['mousquet','The Rat Cadet','barracks',9,53,18,9,46,44,'fire'],
  ['mothnun','Luna Sister','cloister',9,61,22,10,54,57,'wind'],
  ['eelsurgeon','The Eel Surgeon','lab',10,65,23,10,58,55,'storm'],
  ['stagreeve','The Horn Reeve','barbican',12,68,29,11,64,68,'holy'],
  ['jackofclubs','Knave of Thorns','magesrise',11,63,24,11,61,60,'slash'],

  ['oastfather','Father Oast','foundry',23,82,38,13,68,73,'ice'],
  ['yokewife','The Yoke Wife','dukesrow',20,90,34,12,72,68,'fire'],
  ['dirgeorgan','Dirge Organ','spire',26,95,44,14,81,88,'storm'],
  ['charnelape','Charnel Ape','menagerie',28,79,41,14,79,70,'holy'],
  ['glacierabbot','Abbot of Rime','ramparts',25,105,46,15,89,90,'fire']
];

// What each does besides the plain stroke of its clip. The walkers name the core's own moves (TURN in src/foes.js); a
// flier's third shot is never like the two before it; the rooted, which can go nowhere, throw something of themselves
// at a man who keeps out of their reach.
const turns={
  shiverbun:{far:['leap','rush'],near:['behind','twice']},
  scaldpot:{far:['charge'],near:['held','twice']},
  sawhelix:{far:['charge'],near:['low','twice']},
  briarhart:{far:['charge','leap'],near:['held','feint']},
  mirelynx:{far:['leap','rush'],near:['feint','behind']},
  saltbison:{far:['charge'],near:['held','low']},
  pallsteed:{far:['charge','leap'],near:['twice','held']},
  fleamheron:{far:['rush'],near:['twice','feint']},
  choirdodo:{far:['charge','rush'],near:['held','twice']},
  keystrider:{far:['leap'],near:['twice','behind']},
  velvetfan:{far:['rush'],near:['feint','held']},
  gallowibis:{far:['leap','rush'],near:['held','twice']},
  mousquet:{far:['rush','leap'],near:['guard','feint']},
  mothnun:{far:['leap'],near:['held','behind']},
  eelsurgeon:{far:['rush'],near:['twice','low']},
  jackofclubs:{far:['leap','rush'],near:['feint','behind','twice']},
  oastfather:{far:['charge'],near:['held','twice']},
  yokewife:{far:['charge'],near:['low','twice']},
  dirgeorgan:{far:['leap'],near:['held','twice']},
  charnelape:{far:['leap','charge'],near:['twice','held']},
  glacierabbot:{far:['rush'],near:['held','guard']},
  clotrose:{near:['twice','held']}, pailworm:{near:['twice']}, adderquill:{near:['held','twice']},
  tripepipe:{near:['twice']}, kingbolete:{near:['held']}
};
// gap: four with the way through straight ahead, for one who side-steps. true: one, quick, for one who stands in the gap.
// lead: sent where he is running. back: comes home to it. lob: high, on to a marked place. slow: turns after him
const trick={pinpriest:'gap',inkray:'true',emberkite:'gap',molarfly:'back',rosaryfinch:'lead',
  pearlwidow:'lob',kelpieflame:'slow',gibbetmoon:'back',mourninglace:'gap',squidcrown:'lob'};
const HUE={clotrose:['#5e0818','#d42a2a','#ff7a6a'],pailworm:['#24407a','#4c7cb4','#b4e4ee'],adderquill:['#17152a','#4c4f76','#b9c4d6'],
  tripepipe:['#4a1020','#c05a5a','#e89a88'],kingbolete:['#5a2c18','#b86c2c','#e8dcb6']};
// a gob of it, five to seven pixels, drawn out along the way it goes
const gob=(ctx,s,sx,sy)=>{
  const [ink,mid,lit]=HUE[s.from.kind], x=Math.round(sx), y=Math.round(sy), up=Math.abs(s.vy)>1.6, w=up?5:7, h=up?7:5;
  ctx.fillStyle=ink; ctx.fillRect(x-(w>>1),y-(h>>1)+1,w,h-2); ctx.fillRect(x-(w>>1)+1,y-(h>>1),w-2,h);
  ctx.fillStyle=mid; ctx.fillRect(x-(w>>1)+1,y-(h>>1)+1,w-2,h-2);
  ctx.fillStyle=lit; ctx.fillRect(x-(w>>1)+2,y-(h>>1)+1,2,1); ctx.fillRect(x-(w>>1)+1,y-(h>>1)+2,1,1);
};
const quill=(ctx,s,sx,sy)=>{
  const [ink,mid,lit]=HUE[s.from.kind], x=Math.round(sx), y=Math.round(sy), d=s.vx<0?-1:1;
  ctx.fillStyle=ink; ctx.fillRect(x-8,y-2,15,4); ctx.fillStyle=mid; ctx.fillRect(x-7,y-1,13,2);
  ctx.fillStyle=lit; ctx.fillRect(d>0?x+5:x-9,y-1,3,1); ctx.fillRect(d>0?x-7:x+1,y-1,5,1);
};
// the tripe is on a string of itself
const tripe=(ctx,s,sx,sy)=>{
  const e=s.from, [ink,mid]=HUE[e.kind], hx=sx+e.x+e.face*8-s.x, hy=sy+e.y-F0(e)-s.y;
  const n=Math.max(4,Math.min(40,Math.round(Math.hypot(sx-hx,sy-hy)/4)));
  if(!e.dead)for(let i=1;i<n;i++){ const t=i/n, x=Math.round(hx+(sx-hx)*t), y=Math.round(hy+(sy-hy)*t+Math.sin(t*Math.PI)*9);
    ctx.fillStyle=ink; ctx.fillRect(x-2,y-2,4,4); ctx.fillStyle=mid; ctx.fillRect(x-1,y-1,2,2); }
  gob(ctx,s,sx,sy);
};
const F0=e=>e.tall||40;
// a cap's dust: hangs where it fell, thins, and is gone
const puff=(ctx,s,sx,sy)=>{
  if(!s.lies)return gob(ctx,s,sx,sy);
  const [ink,mid,lit]=HUE[s.from.kind], n=s.lies>24?5:s.lies>10?3:2;
  for(let i=0;i<n;i++){ const x=Math.round(sx+Math.sin(i*2.4+s.t*.03)*11), y=Math.round(sy-5-i*4-Math.cos(i*1.7+s.t*.04)*3);
    ctx.fillStyle=ink; ctx.fillRect(x-4,y-2,8,5); ctx.fillStyle=mid; ctx.fillRect(x-3,y-3,6,5); ctx.fillStyle=lit; ctx.fillRect(x-2,y-3,3,1); }
};
function toss(e,F,b) {
  const k=F.st(e), x=e.x+e.face*(b[0]+b[2]*.7), y=e.y+F.clamp(b[1]+6,-k.h,-16), o={x,y,r:4,draw:gob,parry:true,dmg:Math.ceil(k.atk*.6)}; e.tall=k.h*.7;
  if(e.kind==='adderquill')F.shoot(e,{...o,draw:quill,y:e.y-16,vx:e.face*4.2,vy:0,r:3,life:70});   // flat at the knees: over it
  else if(e.kind==='tripepipe')F.comeback(e,{...o,draw:tripe,vx:e.face*4,vy:F.clamp((F.p.y-24-y)/34,-2,2),range:170});
  else if(e.kind==='pailworm')for(const off of (e.nth=(e.nth||0)+1)%2?[0]:[-44,44])F.mortar(e,{...o,off,lead:0,time:54});   // one at him: step off it. The next time two, one to each side: stand still
  else if(e.kind==='kingbolete')F.mortar(e,{...o,w:34,time:58,life:200,ghost:true,think(s){
    if(s.lies){ if(--s.lies<=0)s.dead=true; return; }
    if(s.vy>0){const f=F.floorAt(s.x,s.y-6,s.y+s.vy+6); if(f!==null){s.y=f-6; s.vx=s.vy=s.g=0; s.lies=76; s.r=9; s.parry=false; F.sfx('hiss');}}
  }});
  else for(const lead of (e.nth=(e.nth||0)+1)%2?[1]:[0,1])F.mortar(e,{...o,lead,off:lead?e.face*26:0,time:50+lead*14});   // the rose: where he is going, and the next time where he is as well
}

function settle(e,F,n) {
  F.releaseToken(e);
  e.cd=e.toss?F.irnd(22,42):n; e.toss=false; e.state='idle'; e.harmless=false; e.box=null; e.tg=null;
  F.anim(e,'idle');
}
function blow(e,F,k) {
  if(F.done(e)) return settle(e,F,k.cool);
  const a=F.an(e), i=F.frame(e), [shift,h]=a.body[i];
  e.box=[e.x+shift*e.face-k.w,e.y-h,2*k.w,h];
  if(i===a.tell && !e.warned){
    e.warned=true;
    F.telegraph(e,k.hp>=30?'heavy':'glint',a.hold,{tip:a.tip});
  }
  if(a.fire===i && !e.fired) {
    e.fired=true;
    const [dx,dy]=a.mouth, x=e.x+dx*e.face, y=e.y+dy;
    const aim=Math.atan2(F.p.y-27-y,F.p.x-x);
    const how=(e.nth=(e.nth||0)+1)%3===0&&trick[e.kind], shot={x,y,r:4,frames:a.bolt,dur:3,parry:true,flip:e.face<0,life:128};
    if(how==='back')F.comeback(e,{...shot,vx:3.4*Math.cos(aim),vy:3.4*Math.sin(aim),range:150,life:220});
    else if(how==='lob')for(const off of [-46,46])F.mortar(e,{...shot,off,time:56});
    else if(how==='slow')F.shoot(e,{...shot,vx:1.8*Math.cos(aim),vy:1.8*Math.sin(aim),home:.035,life:190});
    else if(how==='lead'){const [vx,vy]=F.leadAim(x,y,3.2,1); F.shoot(e,{...shot,vx,vy});}
    // Split and forked shots leave a gap at distance.
    else for(const deviation of how==='gap'?[-.42,-.16,.16,.42]:how==='true'?[0]:k.spread){
      const angle=aim+deviation;
      F.shoot(e,{x,y,vx:k.speed*Math.cos(angle),vy:k.speed*Math.sin(angle),
        r:4,frames:a.bolt,dur:3,parry:true,flip:e.face<0,life:128});
    }
    F.sfx('tell');
  }
  if(!a.strikes[i])return;
  if(!e.fired){
    e.fired=true; F.sfx(k.voice);
    if(k.hp>=34)F.shake(2);
    if(e.toss)toss(e,F,a.strikes[i][0]);
  }
  if(!e.connected)for(const b of a.strikes[i]){
    if(F.strike(e,b)){e.connected=true; break;}
  }
}
const behaviour={
  init(e,F){
    e.roost=e.y; e.cd=32; e.esc=Infinity;
    if(F.st(e).rooted)e.placedStill=e.noNav=true;
    if(F.st(e).fly)e.ground=false;
  },
  think(e,F){
    if(!F.an(e))return;
    const k=F.st(e);
    if(e.state==='cast')return blow(e,F,k);
    if(e.state==='hurt')return settle(e,F,18);
    if(e.cd>0)e.cd--;
    if(!k.fly&&!e.ground)return;
    F.face(e);
    const d=Math.abs(F.dx(e)), dy=F.dy(e), level=k.fly?Math.abs(dy)<105:Math.abs(dy)<24;
    if(!F.p.dead&&!e.cd&&level&&d<=k.reach&&F.seen(e)){
      if(F.claimToken(e,1,144,k.fly?'ranged':'melee')){
        e.state='cast'; e.harmless=true; e.warned=e.connected=e.fired=false;
        e.vx=e.vy=0; F.anim(e,'cast',true); return blow(e,F,k);
      }
      e.cd=12;
    }
    // Out of its reach, and it has no feet: it throws.
    if(k.rooted&&!F.p.dead&&!e.cd&&d>k.reach&&d<250&&Math.abs(dy)<90&&F.seen(e)&&F.claimToken(e,1,144,'ranged')){
      e.state='cast'; e.harmless=e.toss=true; e.warned=e.connected=e.fired=false; F.anim(e,'cast',true); return blow(e,F,k);
    }
    if(k.fly){
      const t=e.t/k.period;
      const dx=F.clamp(F.p.x-e.face*(95+24*Math.sin(t)) - e.x,-100,100);
      const dy=e.roost+Math.sin(t*1.7)*k.bob-e.y;
      e.vx=F.clamp(dx*.03,-k.pace,k.pace); e.vy=F.clamp(dy*.12,-1,1);
      F.move(e);
      F.anim(e,Math.abs(e.vx)>.6?'walk':'idle');
      return;
    }
    if(!k.rooted&&!F.p.dead&&d>k.w+16&&d<324&&Math.abs(dy)<84&&!F.queued(e,k.w+18)){
      if(e.anim!=='walk'||e.heading!==e.face){
        e.heading=e.face; e.state='walk'; e.stepIndex=0;
        F.anim(e,'walk',true); return;
      }
      const i=F.frame(e);
      if(i===e.stepIndex)return;
      if(!F.step(e,e.face*F.an(e).adv[i])){
        e.stepIndex=i; return;
      }
    }
    e.state='idle'; F.anim(e,'idle');
  },
  hit(e,dmg,a,F){
    if(!dmg)return;
    settle(e,F,18); e.state='hurt'; F.anim(e,'hurt',true);
  },
  die(e,F){
    settle(e,F,0); e.harmless=true; e.reel=0; e.vx=e.vy=0;
    F.anim(e,'death',true); return true;
  },
  dieThink(e,F){
    if(F.frame(e)>=4&&!e.burst){
      e.burst=true;
      F.blood(e.x,e.y-F.st(e).h*.55,8,e.face,.9);
      F.sfx('squelch');
    }
    if(F.done(e))F.gone(e);
  }
};
export const portentFamilies=Array.from({length:8},(_,group)=>{
  const kinds={},fly=group===1||group===3,rooted=group===2;
  for(const [j,[id,name,area,w,h,hp,atk,reach,cool,weak]] of portents.slice(group*5,group*5+5).entries()){
    kinds[id]={name,areas:[area],spawn:'place',w,h,hp,atk,reach,cool,fly,rooted,
      armour:rooted,def:hp>31?2:hp>20?1:0,xp:Math.ceil(hp*.52),gold:[2,Math.ceil(hp*.34)],
      touch:.3,reel:11,...(turns[id]?{turns:turns[id]}:{}),weak:[weak],voice:group===6?'swingHeavy':hp>=32?'thud':'squelch',
      ...(fly?{period:17+j*3,bob:[8,12,7,10,6][j],pace:[1.6,1.2,1.7,1.1,1.35][j],
        spread:[[0],[-.14,.14],[-.23,0,.23],[0],[-.18,0,.18]][j],speed:[3,2.45,2.8,3.35,2.2][j]}:{})};
  }
  return {id:'portent'+group,name:'The Forty Portents',kinds,...behaviour};
});
