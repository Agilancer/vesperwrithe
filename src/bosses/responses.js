import {paths} from './sigils.js';
const {sin,cos,round,abs,PI}=Math;
const ink='#140d1f';
const iron=['#343c54','#5d6c88','#c3d1e4','#f4fbff'];
const gold=['#5a3510','#d69d2e','#f7d564','#fff7c2'];
const ice=['#122a52','#5296b4','#8cc4d2','#f4fbff'];
const jade=['#0e1f2c','#2a7076','#48a096','#90d4be'];
const violet=['#24103f','#6a30a6','#c995ff','#fbfcff'];
const blood=['#2a0f24','#742746','#cc3c3c','#f4c097'];
const bone=['#6e3440','#a85c4e','#f4c097','#ffe3c6'];
const fire=['#7a1608','#f47a18','#ffc23c','#fff3a8'];
const leaf=['#193333','#397454','#78ad74','#cfeba0'];

// Original roster only. Each entry chooses its own response to pressure,
// prepared pose, palette and two attacks. Coordinates are in world pixels.
// A delayed point has a stationary warning as long as its fuse is burning.
const patterns={
 // The captain closes his visor and sends the teeth of the portcullis down.
 approach:['Visor lock','Portcullis','Overhead breach','front',null,iron,
  (a)=>{for(let s of [-1,0,1])a.drop(s*58,12*Math.abs(s),5)},
  a=>{a.line(12,4);a.drop(74,13,5)}],
 barracks:['Standard guard','Bayonet file','Crossfire','ground',null,blood,
  a=>{a.line(15,4);a.line(52,4,26)},
  a=>{a.side(-1,58,4);a.side(1,18,4,22)}],
 boneyards:['Bone screen','Buried hands','Falling lanterns','heavy',null,bone,
  a=>{for(let i=0;i<3;i++)a.rise(i*55,13*i,4.2)},
  a=>{a.lob(-56,0);a.lob(55,13)}],
 chainmarket:['Chain catch','Returning hook','Gibbet trap','ranged',null,iron,
  a=>a.aim(0,4.1,0,'return'),
  a=>{a.drop(-66,0,4.3,'swing');a.drop(66,11,4.3,'swing')}],
 // The Abbess draws her hands into her sleeves and folds the wings of her linen down before her face (her own motion,
 // `guard` in src/bosses/chapel.js). The answer weighs .85 of her blow: 35 at the chapel, 17 through the 18 a hero of
 // that depth wears, a seventh of his life a token.
 chapel:['Folded veil','Votive spiral','Antiphon','air',null,violet,
  a=>{a.aim(-.26,3.6,0,'coil');a.aim(.26,3.6,0,'coil')},
  a=>{a.rise(-46,0,3);a.drop(46,9,3);a.aim(0,3.7,16)},.85],
 cinder:['Wax crust','Molten spill','Split wick','light',null,fire,
  a=>{a.lob(0,0,'skip');a.lob(72,20,'skip')},
  a=>{a.line(9,3.3,0,'wave');a.aim(-.22,3.8,19)}],
 clock:['Stopped time','Escapement','Counterweight','ranged',null,gold,
  a=>{a.aim(0,4.4,0,'stop');a.aim(.25,3.4,10,'stop')},
  a=>{a.drop(-55,0,5,'return');a.rise(55,22,5,'return')}],
 // The Warden's vow is his vigil: he kneels behind his sword as it is sworn (src/bosses/cloister.js), in his nimbus's gilt.
 // Its answer weighs .9 of his blow: left alone, the vow must cost as much as his nimbus does (8 a token at his depth).
 cloister:['Marble vow','Broken halo','Stone litany','front','vigilDown',['#6e4312','#d9a633','#f7d868','#fff6c4'],
  a=>{a.aim(-.4,3.6,0,'return');a.aim(.4,3.6,0,'return')},
  a=>{a.rise(0,0,5);a.rise(-67,16,4);a.rise(67,16,4)},.9],
 // Mother Nettle draws her skirts up over herself like a bud, the hat on top (src/bosses/conservatory.js poses it). The answer weighs .7 of her blow: 40
 // at the glasshouse, 10 through the 30 a hero of that depth wears, a sixteenth of his life a token.
 conservatory:['Briar shell','Thorn graft','Night bloom','ground',null,leaf,
  a=>{a.rise(-27,0,3.7,'coil');a.rise(27,9,3.7,'coil')},
  a=>{a.lob(0,0);a.side(-1,18,3.2,18,'wave')},.7],
 dukesrow:['Gilt parry','Bad penny','Foreclosure','front',null,gold,
  a=>a.lob(0,0,'skip'),
  a=>{a.aim(.1,4.6,0,'return');a.drop(-54,12,5)}],
 // The warden bars the gate: the shield planted, the haft laid across its top; a blow from before it is turned, high or
 // low. The clapper (the bell's iron tongue: ring, shank and bob) can be struck down; one that is not strikes for 1.1 of
 // its attack (29 at the hall: 14 through his 15 defence, a seventh of him).
 hall:['Barred gate','Bell clapper','Second toll','front','bar',gold,
  a=>a.aim(.08,4.7,0,'swing'),
  a=>{a.line(20,4.3,0,'return');a.rise(32,22,3.5)},1.1],
 // The Choir lets a curtain down inside the glass, and it goes up as the special flies: its own motion, `curtain` in src/bosses/lab.js. The answer weighs
 // .8 of its blow: 33 at the lab, 13 through the 20 a hero of that depth wears, a tenth of his life a token.
 lab:['House curtain','Distillation','Discordant third','ranged',null,leaf,
  a=>{a.lob(-44,0,'skip');a.lob(44,12,'skip')},
  a=>{a.aim(0,3,0,'coil');a.aim(0,4,18,'wave');a.drop(65,23,4)},.8],
 magesrise:['Hex mirror','Seal inversion','Ward lattice','ranged',null,jade,
  a=>{a.side(-1,32,3.4,0,'stop');a.side(1,32,3.4,8,'stop')},
  a=>{a.rise(0,10,4);a.drop(-71,0,4);a.drop(71,20,4)}],
 // The Sexton stands his spade in the road before his shins and leans on it: a blow on the ground rings off the blade.
 // Both volleys come down where Straker stood and a stride beyond it: the answer is to close in on him and cut leaping.
 // They strike for his whole attack: 26 at the road's depth, 11 of the 95 a hero of that depth has, through armour 15.
 road:['Spade brace','Gravesoil','Passing bell','ground','brace',['#2b1814','#653c22','#b3824a','#9ae8d4'],
  a=>{a.lob(0,0);a.lob(34,9)},
  a=>{a.rise(0,0,3.6);a.rise(45,24,3.6)},1],
 rookeries:['Feather shroud','Downburst','Carrion dive','air',null,violet,
  a=>{a.drop(-48,0,4,'swing');a.drop(48,14,4,'swing')},
  a=>{a.aim(-.1,4.6,0,'coil');a.aim(.15,4.6,17,'coil')}],
 // The Archivist lifts the open Ledger before his nose and reads, and claps it shut as it goes (torn, a palm held up): his own motion, `guard` in
 // src/bosses/stacks.js. The answer weighs .9 of his blow: 34 at the stacks, 14 through the 20 a hero of that depth wears, a ninth of his life a token.
 stacks:['Open book','Redaction','Errata','ranged',null,gold,
  a=>{a.line(54,4.5,0,'stop');a.line(15,4.5,26,'stop')},
  a=>{a.aim(.28,4,0,'return');a.aim(-.28,4,11,'return')},.9],
 tanners:['Shuttered lamp','Lamp oil','Watchfire','front',null,fire,
  a=>a.lob(-14,0,'skip'),
  a=>{a.drop(0,0,4.7);a.line(47,4,18)}],
 // The Butcher stands the flat of his cleaver up before him with the steel behind it (berserk, the two cleavers crossed) and rings them together
 // as it flies: his own clips (guard, guard2 and what breaks them, src/bosses/undercroft.js). The answer weighs .85 of his blow: 32 at the larder, 14
 // through the 18 a hero of that depth wears, an eighth of his life a token.
 undercroft:['Cleaver block','Meat hook','Cleaver toss','light',null,blood,
  a=>a.aim(0,4.8,0,'return'),
  a=>{a.lob(-58,0,'return');a.lob(52,14)},.85],
 wharf:['Shell tuck','Undertow','Tidal bore','ground',null,jade,
  a=>{a.side(-1,16,3.7,0,'wave');a.side(1,16,3.7,22,'wave')},
  a=>{a.rise(0,0,4.6,'swing');a.rise(84,12,4.6,'swing')}],
 alpha:['Raised hackles','Moon bite','Pack hunt','front','hackles',ice,
  a=>a.line(22,5.2,0,'wave'),
  a=>{a.side(-1,20,4.7);a.side(1,20,4.7,33)},.8],
 // The Castellans lock their shields only while both stand at rest, never while a javelin flies or the pincer's embers
 // run, nor soon after a brother has knelt or a blade is spent (src/bosses/armoury.js). The answer weighs .8 of their
 // blow: 46 at the armoury, 16 through the 30 a hero of that depth wears, a ninth of his life a token.
 armoury:['Locked shields','Spear hedge','Scissor blades','front',null,iron,
  a=>{a.rise(0,0,5);a.rise(75,14,5)},
  a=>{a.side(1,57,4.6);a.side(-1,14,4.6,22)},.8],
 // The Reflection stands his blade up before him with his open hand behind it (a clip of his own, in both his bodies)
 // only while he mirrors Straker or stalks him, who stands off a sword's length; never while he gives a blow back, while
 // the late glass walks or a shard of his flies, nor soon after he was open (src/bosses/mirrors.js). The answer weighs .55 of its blow: 40 at the gallery, 13 through the 27 a
 // hero there wears.
 mirrors:['Silver backing','False reflection','Glass echo','ranged','guard',violet,
  a=>a.side(a.sign,33,4.5,0,'return'),
  a=>{a.aim(0,4.1);a.side(a.sign,54,4.1,14,'stop')},.55],
 observatory:['Celestial veil','Retrograde','Syzygy','air',null,violet,
  a=>{a.aim(-.15,4,0,'return');a.aim(.3,3.5,7,'return')},
  a=>{a.drop(0,0,3.7,'stop');a.side(-1,33,4,16);a.side(1,33,4,16)}],
 // The Gaoler fetches a cage down between the two of them and stands behind it, his fist in the bars (`guard`, a clip of its own that no tell or
 // opening of his uses): only facing Straker, with none of his cages on its way and nobody shut in one (src/bosses/oubliette.js).
 oubliette:['Cage lock','Manacle','Prison bars','front','guard',fire,
  a=>a.line(30,4.4,0,'return'),
  a=>{for(let s of [-1,1])a.rise(55*s,0,3.6,'stop');a.line(24,4.2,24)}],
 // The Forge Tyrant stands his sledge on its head before him and gets behind it (`guard`, a clip of its own that no tell or
 // opening of his uses). Never while a sword of his is on its way or the iron holds his hammer, and not for two seconds
 // after (src/bosses/foundry.js). The answer weighs .5 of his blow: 40 at the foundry, 16 through the 25 a hero of that
 // depth wears, under a tenth of his life a token.
 foundry:['Tempered steel','Slag hammer','Quench','heavy','guard',fire,
  a=>{a.drop(0,0,5.7,'skip');a.drop(-80,17,5.7,'skip')},
  a=>{a.line(12,4.7,0,'wave');a.lob(0,20,'skip')},.5],
 keep:['Royal escort','Three houses','Black pennant','ranged',null,blood,
  a=>{a.line(15,4);a.line(58,4,15);a.line(15,4,34)},
  a=>{a.aim(.1,5,0,'stop');a.side(a.sign,20,3.6,24)}],
 // The Chimera's lion braces back and flares its mane, the goat's horns down over it (its own motion, `flare` in
 // src/bosses/menagerie.js). Its answer weighs .8 of its blow: 51 at the menagerie, 24 through the 27 a hero of
 // that depth wears, a seventh of his life a token.
 menagerie:['Mane flare','Serpent fang','Three throats','air',null,leaf,
  a=>a.aim(0,4.3,0,'coil'),
  a=>{a.lob(-62,0);a.line(14,4.4,10);a.drop(62,24,4)},.8],
 // The Colossus folds both arms before the lamp in its ribs, a fist on either shoulder (src/bosses/ossuary.js poses it: it has
 // no clips, and no tell or opening of its own folds them so). It never raises it while a fist lies where it fell, while it lies
 // in its heap or while an arm is in pieces. The answer weighs .8 of its blow: 40 at the pit, 19 through the 21 a hero of
 // that depth wears, an eighth of his life a token.
 ossuary:['Crossed arms','Knucklebones','Bone vault','ranged',null,bone,
  a=>{a.lob(-50,0,'skip');a.lob(50,22,'skip')},
  a=>{a.side(-1,22,4.5,0,'return');a.drop(40,24,4)},.8],
 ramparts:['Wing screen','Ember shear','Raking downdraft','air','gale',fire,
  a=>{a.aim(-.26,4,0,'swing');a.aim(.26,4,9,'swing')},
  a=>{a.drop(-90,0,5);a.drop(0,13,5);a.drop(90,26,5)}],
 // The Leviathan comes up with its iron jaw shut before it, and answers nothing but a blow that has rung on the gate
 // (`gate` in src/bosses/aqueduct.js holds these back till then, and gives them pictures of its own): it spits back.
 // The answer weighs .8 of its blow, as its spitting does.
 aqueduct:['Iron jaw','Spit back','Long spit','light',null,jade,
  a=>{a.aim(0,3.8,0);a.aim(-.24,3.8,12)},
  a=>{a.lob(0,0);a.lob(-56,14)},.8],
 // Velscour's guard is the cloak shut round him in a column (src/bosses/spire.js: nothing lands on it from the front,
 // a blow from behind breaks it and he is gone). What leaves the cloak's edge comes at the breast, slow enough for a
 // blade to meet (or one leap to clear): three one after another; then one along the floor from either hand and one
 // from himself. Each weighs .55 of his blow: 31 through the harness of his depth, an eighth of the hero's life.
 spire:['Mantle of night','Blood eclipse','Last judgment','front','mantle',violet,
  a=>{a.aim(0,2.8,0);a.aim(0,2.8,18);a.aim(0,2.8,36)},
  a=>{a.side(1,26,3,0);a.side(-1,26,3,16);a.aim(0,2.8,36)},.55]
};
// An optional ninth entry weighs the answer: its blow is that share of the lord's attack (default .52; the spire's .38).
// A lord whose answer must hurt through good armour at its depth sets its own.
export const responses=Object.fromEntries(Object.entries(patterns).map(([area,[guard,first,last,block,pose,colours,opening,answer,power]])=>
 [area,{guard,first,last,block,pose,colours,opening,answer,power:power??(area==='spire'?.38:.52)}]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function volley(e,F,q){
 const {x,y,tx,ty,sign}=q;
 const add=(X,Y,vx,vy,delay=0,path='',gravity=0)=>{
  const b={x:X,y:Y,vx,vy,delay,path,gravity,floor:ty-9};
  if(path==='skip')b.bounce=gravity?54:Math.max(1,Math.ceil((b.floor-Y)/vy));
  q.shots.push(b)
 };
 // Keep aimed shots outside the body on release. Lock the telegraphed
 // target once. Even the suspended shots cannot turn to track him.
 return {
  sign,
  aim(angle,speed,delay,path){
   const a=Math.atan2(ty-30-y,tx-x)+angle;
   const back=Math.max(0,54-Math.hypot(tx-x,ty-30-y));
   add(x-back*cos(a-angle),y-back*sin(a-angle),speed*cos(a),speed*sin(a),delay,path)
  },
  side(s,h,speed,delay,path){
   add(tx+s*164,ty-h,-s*speed,0,delay,path)
  },
  line(h,speed,delay,path){
   add(sign>0?Math.min(x,tx-116):Math.max(x,tx+116),ty-h,sign*speed,0,delay,path)
  },
  drop(offset,delay,speed,path){add(tx+sign*offset,ty-172,0,speed,delay,path)},
  rise(offset,delay,speed,path){add(tx+sign*offset,ty+6,0,-speed,delay,path)},
  lob(offset,delay,path){
   const flight=53,gravity=.16;
   add(x,y,(tx+sign*offset-x)/flight,(ty-14-y)/flight-gravity*(flight+1)/2,delay,path,gravity)
  }
 }
}
function at(s,t){
 let u=t;
 if(s.path==='return'&&t>39)u=78-t;
 if(s.path==='stop')u-=clamp(t-13,0,22);
 let x=s.vx*u,y=s.vy*u+s.gravity*u*(u+1)/2;
 if(s.path==='skip'&&s.bounce!=null&&t>=s.bounce){
  // The head falls on the marked level, then hops once.
  const elapsed=t-s.bounce;
  y=s.floor-s.y-3.3*elapsed+.08*elapsed*elapsed
 }
 if(s.path==='coil'){x+=12*sin(t*.17);y+=9*(cos(t*.17)-1)}
 if(s.path==='wave')y-=22*(1-cos(t*.15));
 if(s.path==='swing'){
  const bend=34*sin(t*.106);
  if(abs(s.vx)>abs(s.vy))y+=bend;else x+=bend
 }
 return [s.x+x,s.y+y]
}
function release(e,F,s){
 const [x,y]=at(s,0);
 const life=s.path==='return'?77:s.path==='skip'?s.bounce+38:s.gravity?56:s.path==='stop'?93:70;
 const shot=F.shoot(e,{x,y,r:6,life,parry:true,ghost:true,token:e.area,
  dmg:Math.max(1,round(F.st(e).atk*responses[e.area].power)),
  think(b){
   const [x,y]=at(s,b.t);b.vx=x-b.x;b.vy=y-b.y;
   if(b.t>life||e.dead||e.dying)b.dead=true
  },
  draw(ctx,b,sx,sy){
   if(e.missile){e.missile(ctx,b,sx,sy);return}   // a lord with pictures of his own for what he throws
   const C=responses[b.token].colours;
   const trail=trails[b.token];
   for(let j=Math.min(12,b.t);j>0;j--){
    if((b.t-j)%3!==0)continue;
    const [x,y]=at(s,b.t-j);
    trail(ctx,C,sx+x-b.x,sy+y-b.y,j,(b.t-j)/3)
   }
   token(ctx,b,sx,sy)
  }
 });
 return shot
}
// Retain the encounter's state machine. Sample a rising and falling
// preparation from its own poses while the boss is standing at rest.
export function reactionPose(e,name,clips,F,advance=0){
 // Attached chains simulate before respond() advances the summon clock.
 const q=e.counterArt,age=q.age+advance;
 if(!q.pose||q.cancelled||age>=q.lead||e.dying)return;
 const layer=name.match(/^(mantle_|hood_|wax_|coat_|hull_)/)?.[0]||'';
 if(name!==layer+e.anim)return;
 if(e.area==='ramparts'&&e.anim==='stand'&&clips.gale){
  return {name:'gale',tick:Math.floor(31*Math.sin(age/q.lead*PI))}
 }
 if(!/^idle2?$/.test(e.anim))return;
 const pose=layer+q.pose+(e.anim==='idle2'?'2':'');
 const track=clips[pose];
 if(!track?.frames)return;
 const t=age/q.lead;
 const range=F.len(e,pose.slice(layer.length))*(q.second?.53:.38);
 return {name:pose,tick:Math.floor(range*Math.sin(t*PI)**2)}
}
const neutral=/^(idle2?|walk2?|hover|drift|run|glide|stand|fly|float|pace|recover|red_idle|vert_idle|sable_idle|sen_idle)$/;
function canStart(e,F){
 // The Colossus's anchor is its skull, over the top of a small view: its folded arms are read at its ribs, so it asks of them
 if(e.area==='ossuary'){const G=F.G,c=G&&G.cam,ry=e.floor+e.sink-150,on=c?e.cx+60>c.x&&e.cx-60<c.x+G.ww&&ry>c.y+8&&ry<c.y+G.wh-8:F.seen(e,-22);return on&&!F.p.dead&&!e.hide&&!e.hidden&&!e.p2Shake&&abs(F.dx(e))<=318&&e.state==='idle'&&!(e.arms||[]).some(a=>a.gone)}
 // the Leviathan answers only while it does nothing else (no move under way or due, none of its own shots in the air)
 // and only a man out of its water: a man swimming has the snap alone to fear. It cruises deep, below a phone's view of
 // the piers, so it is asked only how far off it is (the volley comes up round him, where he looks)
 if(e.area==='aqueduct')return !F.p.dead&&abs(F.dx(e))<=318&&/^(cruise|idle)$/.test(e.state)&&!(e.cd<=45)&&!(F.p.y>=e.ws+2&&F.p.x>e.cx0-8&&F.p.x<e.cx1+8)&&!F.G.foeShots?.some(s=>s.from===e&&!s.dead&&!s.token);
 if(!F.seen(e,-22)||abs(F.dx(e))>318||F.p.dead||e.hide||e.hidden||e.p2Shake)return false;
 if(!F.seen(e,-22)||abs(F.dx(e))>318||F.p.dead||e.hide||e.hidden||e.p2Shake)return false;
 if(e.area==='conservatory')return e.state==='idle'&&!e.run&&!(abs(e.tu)<1);   // (she draws her skirts up over herself: src/bosses/conservatory.js)
 if(e.area==='ossuary')return e.state==='idle'||e.state==='down';
 if(e.area==='armoury')return e.k.every(k=>['walk','idle'].includes(k.st));
 if(e.area==='armoury')return e.k.every(k=>['walk','idle'].includes(k.st))&&!e.pin&&!(F.G.foeShots||[]).some(s=>s.from===e&&!s.dead&&!s.stuck);
 if(e.area==='keep')return !e.endT&&e.st==='fight'&&e.hz.every(h=>h.fall||['walk','idle','hurt'].includes(h.st))||e.ph>0&&neutral.test(e.anim);
 if(e.area==='cloister')return (neutral.test(e.anim)||/^vigil(Down)?$/.test(e.anim))&&!e.harmless&&!e.bare;
 if(e.area==='hall')return /^idle2?$/.test(e.anim)&&!e.harmless&&!e.soul;
 if(e.area==='road')return e.state==='idle'&&!e.harmless&&!(e.braceCd>0)&&abs(F.dx(e))>72;
 if(e.area==='mirrors')return /^(echo|stalk|idle)$/.test(e.state)&&neutral.test(e.anim)&&!e.harmless&&!e.cp&&!e.leaving&&!e.late&&abs(F.dx(e))>(e.phase===2?96:72)&&!(F.G.foeShots||[]).some(s=>s.from===e&&!s.dead&&!s.token);
 // the Chimera answers only while it waits (its idle and walk play then; its run is the charge), with none of its fire in the air
 if(e.area==='menagerie')return neutral.test(e.anim)&&e.anim!=='run'&&!F.G.foeShots?.some(s=>s.from===e&&!s.dead&&!s.token);
 if(e.area==='lab')return /^(idle|walk)$/.test(e.state)&&!e.harmless&&!e.score&&F.dx(e)*e.face>0;   // (its curtain: `curtain` in src/bosses/lab.js)
 if(e.area==='stacks')return /^(idle|drift)$/.test(e.state)&&!e.harmless&&!e.line&&F.dx(e)*e.face>0;   // (he lifts the Ledger and reads: `guard` in src/bosses/stacks.js)
 if(e.area==='oubliette')return e.st==='fight'&&neutral.test(e.anim)&&!e.harmless&&!e.hb&&!(e.cages||[]).some(c=>c.st!=='down')&&abs(F.dx(e))>84&&F.dx(e)*e.face>0;   // (the cage comes down between them, so there has to be room for it)
 if(e.area==='ramparts')return /^(wait|fight)$/.test(e.st)&&/^(stand|idle)$/.test(e.anim)&&!e.harmless&&F.dx(e)*e.face>0;   // (on the stones only: one wing let down before it, `gale`)
 if(e.area==='chapel')return (neutral.test(e.anim)||/^(hover|drift)$/.test(e.state))&&!e.harmless;   // (by what she does: her clips have other names once she is hollow)
 return neutral.test(e.anim)&&!e.harmless
}
export function respond(e,F,rect){
 const d=responses[e.area];
 if(!d||e.liveCycle||e.dying||e.dead)return;
 let q=e.counterArt;
 if(!q){
  if(e.t<(e.replyAt||132)||!canStart(e,F)||e.hp>=e.hpMax&&e.t<245)return;
  if(F.G.foeShots?.filter(s=>!s.dead&&s.from===e&&s.r>0&&!s.stuck).length>2)return;
  const [left,top,w,h]=rect,sign=F.dx(e)>=0?1:-1;
  const turn=e.replyTurn||0;
  const second=!!(turn%2);
  const x=left+w*(sign===1?.82:.18),y=top+h*.39;
  if(!Number.isFinite(x+y)||w<4||h<4)return;
  const lead=(e.hp<e.hpMax*.5?41:49)+(d.block==='heavy'?6:0);
  q=e.counterArt={x,y,tx:F.p.x,ty:F.p.y,sign,shots:[],lead,age:0,guard:d.block,
   type:second?d.last:d.first,second,pose:d.pose};
  (second?d.answer:d.opening)(volley(e,F,q));
  e.replyTurn=turn+1;
  F.sfx('tick')
 }
 if(!/^idle2?$/.test(e.anim)&&!(e.area==='ramparts'&&e.anim==='stand'))q.pose=null;
 q.age++;
 // Guard plates move with the torso. The launch marks stay in world
 // space so the player can commit to a dodge once the pattern is read.
 const [left,top,width,height]=rect;
 if(width>0&&height>0){q.guardX=left+width*(q.sign>0?.82:.18);q.guardY=top+height*.39}
 if(e.hide||e.hidden||e.st==='trans'||e.st==='crack'||e.area==='keep'&&e.endT&&!e.ph||e.anim==='melt'||e.anim==='break'||e.anim==='roar'||F.p.dead){
  e.replyAt=e.t+130;e.counterArt=null;return
 }
 if(q.cancelled){
  if(q.age>q.cancelled+12)e.counterArt=null;
  return
 }
 for(const s of q.shots){
  if(q.age===q.lead+s.delay){
   release(e,F,s);q.fired=true;F.sfx('fire')
  }
 }
 if(q.age>q.lead+42){
  e.replyAt=e.t+(e.hp<e.hpMax*.5?237:316);
  e.counterArt=null
 }
}
// Counters absorb a single matching blow. A hit from the other angle
// still gets through. Heavy blows shatter most guards before the release.
export function defend(e,a,F){
 const q=e.counterArt;
 if(!q||e.dying||e.dead||q.cancelled||q.age>=q.lead-6||q.blocked||q.age<7)return false;
 const front=Math.sign(F.dx(e))===q.sign;
 const ok={front,light:front&&!a.soft&&a.cls!=='heavy',heavy:a.cls==='heavy',
  ground:F.p.onGround&&front,air:!F.p.onGround,ranged:a.projectile||a.soft};
 if(ok[q.guard]&&!(q.guard!=='heavy'&&a.cls==='heavy')){
  q.blocked=q.age;return true
 }
 if((a.cls==='heavy'||!front&&!a.soft)&&!q.second){
  q.cancelled=q.age;e.replyAt=e.t+165;
  F.sfx('hit');F.debris(q.x,q.y,6,responses[e.area].colours)
 }
 return false
}
function line(ctx,c,x,y,X,Y){
 ctx.fillStyle=c;
 const n=Math.max(1,Math.ceil(Math.max(abs(X-x),abs(Y-y))));
 for(let j=0;j<=n;j++)ctx.fillRect(round(x+(X-x)*j/n),round(y+(Y-y)*j/n),1,1)
}
function sigil(ctx,id,c,x,y,r){
 for(const pts of paths[id])for(let j=1;j<pts.length;j++){
  const [a,b]=pts[j-1],[u,v]=pts[j];
  line(ctx,c,x+a*r,y+b*r,x+u*r,y+v*r)
 }
}
// Hand-inked profiles facing right. Each row is one native pixel high.
// Spin only the thrown metal. Falling and rising heads follow the tangent.
const dies={
 approach:'1...1221/122122321/.1222233321/1133333443321/..112222321/...11221',
 barracks:'......12/....123321/114444444443321/1112333333321/....1211/.....1',
 boneyards:'...21/..1321/111232111..11/12333233233231/13444211113321/1233323323221/111232111..11/..131/...1',
 chainmarket:'...122321/..231..1341/..21.....23/..111....12/..121...132/1134433321/..121',
 chapel:'13........31/.33..2...33/.143.32.341/..14344341/..12344321/.13.1331.31/.....21',
 cinder:'.....21/...132231/.122332331/11234444331/.123443322/..1213321/.....121',
 clock:'...13..21/..23321231/11.241231.1/13332113331/..1224431/.233123231/.21..21',
 cloister:'...12221/.12344431/1231...132/141.....141/1321...132/.13333331/...12221',
 conservatory:'...12..3/..1331232/11.234331.12/133344444331/..13244331/.232.12232/.1.....21',
 dukesrow:'...2222/..2344432/.231232132/2311321132/2412333132/.23222232/..133332/...1222',
 hall:'.121.........1221/1...1.......134431/1...12222222344443/1...13333333444432/1...1.......134421/.121.........1221',
 lab:'13/131..223/..12134431/...12333331/...12324431/..12133321/131..122/13',
 magesrise:'.....32/...134431/..231..132/.23.122.132/13.13441.231/.23.122.132/..231..132/...123331/.....21',
 road:'...1221/.123332/12334421/233343321/.1233221/..1221',
 rookeries:'11...113/.13..231/1133321./.2234431/..1123344321/..1322221/.21..1',
 stacks:'11/134211...1/.1234432132/..1244444321/....1233322221/.....111',
 tanners:'..12321/..12121/.2333332/..23432/..24442/..23332/.1222221/...121',
 undercroft:'...134321/..132..231/..21...121/......132/.....1321/11123321/2334311/.121',
 wharf:'....123321/..1221..1321/.132......1/1234421/.12233321.12/..112333332/.....11221',
 alpha:'12.....1/133...13/.143.1341/.14333232/.12344333221/.1123312231/...123221',
 armoury:'....13/..12342/..23.1321/.132..12321/13444444444321/.1231.12321/..23.1321/..12342/....12',
 mirrors:'.......12/.....1321/...134321/.13444321/13433221/.132211/...11',
 observatory:'....23/....34/1..1342..12/.323443231/..1344432/..1233321/.1321.1231/.1......1',
 oubliette:'..12321/.132.231/.21...12/123333321/134414431/132111231/123313321/.1222221',
 foundry:'...11331/..133243/..132221/1234444421/2333333321/..132221/..122231/...1221',
 keep:'1...13...1/32..34..23/1321342132/.23444432/.13232331/.12333321/.11111111',
 menagerie:'....22...12/.1.1232.132/12334443321/..12344333321/..1321.1231/.121.....1',
 ossuary:'...12221/..1344432/.134333331/.231121121/.232232231/..1231321/...32323',
 ramparts:'11..113/.221.1341/..13433431/123443332221/.123321.1/....121',
 aqueduct:'...111/..133321/11234443321/1234443334431/.123233221/..13..12',
 spire:'...1..21/..1231341/.133333431/1234.1.34321/.133443331/..1223221/...121'
};
const icons=Object.fromEntries(Object.entries(dies).map(([id,pattern])=>{
 const rows=pattern.split('/'),mx=Math.floor(Math.max(...rows.map(r=>r.length))/2),my=rows.length>>1;
 const border=new Set(),body=[];
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{
  if(v==='.')return;
  body.push([x-mx,y-my,+v-1]);
  for(let [u,w] of [[1,0],[-1,0],[0,1],[0,-1]])if(!Number(rows[y+w]?.[x+u]))border.add((y+w+2)*32+x+u+2)
 }));
 return [id,[...Array.from(border,n=>[n%32-2-mx,(n>>5)-2-my,-1]),...body]]
}));
// Sparks drift from sampled points on the actual path. Their clock is
// independent of the camera, draw count and the simulation's random stream.
function cinder(g,C,x,y,t,i){
 const u=x+sin(t*.29+i)*t*.5,v=y-t*.9;
 line(g,C[0],u,v,u+2,v);
 line(g,C[t<6?3:1],u,v,u+sin(i)*2,v-4+t*.23)
}
function shard(g,C,x,y,t,i){
 const u=x+t*.48*cos(i*5),v=y+t*t*.066,d=3-t*.15;
 line(g,C[1],u-d,v+1,u+d,v+1);
 line(g,C[t<6?3:2],u-d,v,u,v-d);
 line(g,C[2],u,v-d,u+d,v)
}
function ring(g,C,x,y,t,i,r=1+t*.29){
 for(let j=0;j<8;j++){
  const a=j*PI/4,b=a+PI/4;
  line(g,C[j<4?1:t<6?3:2],x+r*cos(a),y+r*sin(a),x+r*cos(b),y+r*sin(b))
 }
}
function feather(g,C,x,y,t,i){
 const u=x+t*.65*cos(i),v=y+t*.48*sin(i+t*.1),s=i%2?1:-1;
 line(g,C[1],u-4,v-2*s,u+3,v+2*s);
 line(g,C[t<6?3:2],u-4,v-3*s,u,v);
 line(g,C[2],u-1,v-2*s,u+2,v)
}
function mote(g,C,x,y,t,i){
 const r=t<5?2:1,u=x+t*.75*cos(i*3),v=y+t*.75*sin(i*3);
 line(g,C[1],u-r,v,u+r,v);
 line(g,C[t<5?3:2],u,v-r,u,v+r)
}
function drop(g,C,x,y,t,i){
 const u=x+t*.43*sin(i*4),v=y+t*t*.075;
 line(g,C[1],u-1,v-2,u,v+1);
 line(g,C[t<5?3:2],u,v-4+t*.28,u+1,v)
}
const trails={
 approach:shard,
 barracks:(g,C,x,y,t,i)=>feather(g,C,x,y+(i%2?1:-1)*t*.5,t,i),
 boneyards:(g,C,x,y,t,i)=>shard(g,C,x,y-t*1.2,t,i),
 chainmarket:(g,C,x,y,t,i)=>ring(g,C,x,y+t*.22,t,i,i%2?1:3),
 chapel:(g,C,x,y,t,i)=>feather(g,C,x,y-t*.76,t,i),
 cinder,
 clock:(g,C,x,y,t,i)=>{
  ring(g,C,x,y,t,i,3);
  line(g,C[3],x,y,x+3*cos(i),y+3*sin(i))
 },
 cloister:(g,C,x,y,t,i)=>ring(g,C,x,y-t*.4,t,i),
 conservatory:(g,C,x,y,t,i)=>feather(g,C,x+sin(i)*t,y+t*.35,t,i),
 dukesrow:(g,C,x,y,t,i)=>ring(g,C,x+t*.3,y+t*.68,t,i,1+abs(2*cos(t*.4))),
 hall:(g,C,x,y,t,i)=>{const d=t<4?4:t<8?3:2;line(g,C[1],x-d,y+1,x+d,y+1);line(g,C[t<6?3:2],x-d,y,x+d-1,y)},   // the clapper's wake: a hard bronze streak, tapering
 lab:(g,C,x,y,t,i)=>ring(g,C,x+sin(i+t*.4)*3,y-t,t,i,i%3+1),
 magesrise:(g,C,x,y,t,i)=>mote(g,C,x,y-sin(i)*t,t,i),
 road:(g,C,x,y,t,i)=>shard(g,C,x+sin(i)*t*.3,y+t*.45,t,i),
 rookeries:feather,
 stacks:(g,C,x,y,t,i)=>{
  x+=cos(i+t*.4)*t*.5;y-=t*.42;
  line(g,C[1],x-2,y,x,y+2);line(g,C[1],x,y+2,x+3,y);
  line(g,C[t<6?3:2],x-2,y-1,x+2,y-2)
 },
 tanners:(g,C,x,y,t,i)=>cinder(g,C,x+sin(i)*t*.66,y,t,i),
 undercroft:drop,
 wharf:(g,C,x,y,t,i)=>ring(g,C,x+sin(i)*t*.6,y-t*.71,t,i,1+i%3),
 alpha:(g,C,x,y,t,i)=>shard(g,C,x,y+cos(i)*t*.55,t,i),
 armoury:(g,C,x,y,t,i)=>shard(g,C,x+t*.7,y,t,i),
 mirrors:(g,C,x,y,t,i)=>shard(g,C,x+t*sin(i),y-t*.7,t,i),
 observatory:mote,
 oubliette:(g,C,x,y,t,i)=>ring(g,C,x+sin(i)*t*.3,y+t*.5,t,i,2),
 foundry:(g,C,x,y,t,i)=>cinder(g,C,x+t*.85*cos(i),y+t*t*.041,t,i),
 keep:(g,C,x,y,t,i)=>feather(g,C,x-t*.36,y,t,i),
 menagerie:(g,C,x,y,t,i)=>drop(g,C,x+t*.68*cos(i),y,t,i),
 ossuary:(g,C,x,y,t,i)=>mote(g,C,x,y-t*.65,t,i),
 ramparts:(g,C,x,y,t,i)=>cinder(g,C,x+cos(t*.4)*t*.6,y-t*.3,t,i),
 aqueduct:(g,C,x,y,t,i)=>drop(g,C,x,y-1.35*t,t,i),
 spire:(g,C,x,y,t,i)=>{
  const a=i*2+t*.23;
  mote(g,C,x+t*cos(a),y+t*sin(a),t,i);
  if(t<7)line(g,C[2],x-2,y+2,x+2,y-2)
 }
};
function token(ctx,b,x,y){
 const C=responses[b.token].colours,vertical=abs(b.vy)>abs(b.vx),sign=vertical?Math.sign(b.vy):Math.sign(b.vx)||1;
 x=round(x);y=round(y);
 const h=b.t%15;
 for(const [u,v,k] of icons[b.token]){
  ctx.fillStyle=k<0?ink:C[k===2&&u+7===h?3:k];
  ctx.fillRect(x+(vertical?-v:sign*u),y+(vertical?sign*u:v),1,1)
 }
 if(h<6){
  line(ctx,C[2],x-3,y-5,x+3,y-5);
  line(ctx,C[3],x,y-8+h*.5,x,y-2-h*.5)
 }
}

export function drawResponse(ctx,e,cx,cy){
 const q=e.counterArt;if(!q||e.dead||e.dying)return;
 const C=responses[e.area].colours,age=q.age,X=(q.guardX??q.x)-cx,Y=(q.guardY??q.y)-cy;
 if(!q.cancelled&&age<q.lead&&e.area!=='lab'&&e.area!=='menagerie'&&e.area!=='oubliette'){   // (the Choir's guard is the curtain itself, and the Chimera's its own mane, up, with the goat's horns down over it; the Gaoler's is a cage)
  const r=Math.min(1,age/12),guard=q.blocked?Math.max(0,1-(age-q.blocked)/8):r;
  const radius=18+4*sin(age*.13);
  // Separated plates shut around the vulnerable side.
  for(let j=-3;j<=3&&guard>0;j++){
   const a=j*.39,u=q.sign*radius*cos(a),v=radius*sin(a)*1.5;
   const x=X+u,y=Y+v;
   line(ctx,C[0],x-3*q.sign,y+2,x+q.sign*guard*6,y);
   line(ctx,C[j>0?1:2],x,y,x+q.sign*guard*5,y-2);
   line(ctx,C[3],x,y,x-q.sign,y-1)
  }
  if(e.area!=='chapel'){sigil(ctx,e.area,ink,X,Y+1,r*2.2);sigil(ctx,e.area,C[3],X,Y,r*2.2)}   // (hers is the veil itself, drawn down)
 }
 if(q.cancelled){
  for(let i=0;i<9;i++){
   const t=age-q.cancelled,s=i*PI*2/9,x=X+t*2*cos(s),y=Y+t*2*sin(s)+t*t*.07;
   line(ctx,C[i%3+1],x,y,x+3*cos(s),y+3*sin(s))
  }
  return
 }
 const marked=e.area!=='lab'&&!e.missile;   // (nor is the mark of the house drawn on the glass over the three of them)
 for(const s of q.shots){
  const wait=q.lead+s.delay-age;
  if(wait<1){
   if(wait>=-7&&marked)sigil(ctx,e.area,C[wait<-3?1:2],s.x-cx,s.y-cy,1-wait*.09);
   continue
  }
  const x=s.x-cx,y=s.y-cy,r=6+Math.min(wait,22)*.36;
  // Track preview uses the identical curve as collision, including bounces.
  for(let t=4;t<=44;t+=4){
   const [px,py]=at(s,t);
   line(ctx,ink,px-cx-1,py-cy+1,px-cx+1,py-cy+1);
   line(ctx,wait<=10?C[3]:C[2],px-cx,py-cy,px-cx+1,py-cy)
  }
  for(const dir of [-1,1]){
   line(ctx,C[2],x+dir*r,y-4,x+dir*(r-3),y);
   line(ctx,C[3],x+dir*(r-3),y,x+dir*r,y+4)
  }
  if(wait<=16&&marked)sigil(ctx,e.area,C[3],x,y,1)
 }
}
