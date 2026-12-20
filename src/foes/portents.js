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

function settle(e,F,n) {
  F.releaseToken(e);
  e.cd=n; e.state='idle'; e.harmless=false; e.box=null; e.tg=null;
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
    // Split and forked shots leave a gap at distance.
    for(const deviation of k.spread){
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
      touch:.3,reel:11,weak:[weak],voice:group===6?'swingHeavy':hp>=32?'thud':'squelch',
      ...(fly?{period:17+j*3,bob:[8,12,7,10,6][j],pace:[1.6,1.2,1.7,1.1,1.35][j],
        spread:[[0],[-.14,.14],[-.23,0,.23],[0],[-.18,0,.18]][j],speed:[3,2.45,2.8,3.35,2.2][j]}:{})};
  }
  return {id:'portent'+group,name:'The Forty Portents',kinds,...behaviour};
});
