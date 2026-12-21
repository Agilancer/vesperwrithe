// All times in simulation ticks. The planted foot moves back one stride
// increment each march key. Anticipation holds precede every release.
const heavy=new Set('bier plummet hammer knuckle cleave chime palm crush pressure smash bowl drop crash rear mallet hands'.split(' '));
const snap=new Set('knife swipe needle nail kick bolt saber fence lash latch tongue flick eye jab maul lunge spear sever shear proboscis'.split(' '));
const sweep=new Set('antler tress coil pendulum devour gallop rear train flail whirl tentacle charge bound ram carpet scramble trapeze breach'.split(' '));
const chant=new Set('alms descant hymn chord build ink blot portrait inhale birth seed rewind prism brood rise kneel crown swarm mend temper gaze sigil reflection gravity summon curtain flood pressure'.split(' '));
// The same active indices have different spacing. A short blade checks
// sharply, a mass driven through its target must settle before it lifts.
// The last two keys of the tell share its duration to keep the action
// alive through the hold, without moving the release tick.
function cadence(name,hold,cls){
 const rest=[0,0,0,0,0],pause=Math.ceil(hold*.65);
 const rhythm=(load,fire,lead,tail)=>({
   load:[...load,0,0,0,0,0,0,0,0],fire:[...rest,...fire],
   dur:[...lead,pause,hold-pause+3,2,...tail]
 });
 if(cls)name=({heavy:'bier',snap:'knife',sweep:'antler',chant:'alms'})[cls]??name;
 if(heavy.has(name))return rhythm([.06,.29,.67,.94,1,.59],[.12,.77,1,.98,.91,.63,.29,.06,0],[4,4,4],[2,3,3,6,5,4,3,3]);
 if(snap.has(name))return rhythm([.21,.54,.81,1,.93,.48],[.17,.82,1,.87,.61,.28,.13,.04,0],[3,3,3],[2,2,3,3,3,4,4,3]);
 if(sweep.has(name))return rhythm([.09,.34,.71,.91,1,.47],[.2,.69,.94,1,.86,.54,.22,.07,0],[3,4,4],[2,3,3,4,4,4,4,4]);
 if(chant.has(name))return rhythm([.13,.4,.7,.93,1,.65],[.1,.74,1,.96,.87,.62,.37,.16,0],[4,4,4],[3,3,3,4,5,4,4,4]);
 return rhythm([.12,.39,.72,.96,1,.52],[.15,.72,1,.94,.8,.47,.2,.1,0],[3,4,4],[2,3,3,4,5,4,4,4]);
}
const distances={antler:32,bier:11,bound:38,plummet:22,swipe:23,breach:28,devour:24,cleave:13,minute:22,crawl:27,charge:65,rear:15,gallop:53,crash:26,ram:42,maw:30,knife:19,kick:32,cannon:-16,recoil:33,carpet:30,scramble:35,fence:22,proboscis:27,jet:26,lunge:30,trapeze:23,train:27,whirl:32,tentacle:12,flail:20};
const strides=[4,3,2,2,2,4,3,2,2,3,2,3,2,2,3,2,6,5,2,4,3,4,2,3,3,2,3,4,3,3,2,3,3,4,3,2,4,3,0,4];
// A lunging biped transfers its weight between two world-space plants.
// The rear ankle stays put until the lead boot reaches its landing. Subtract
// the accumulated advance to convert each plant back to the actor's pose.
export function lungeFoot(f,side){
 const d=f.reach??distances[f.name],i=f.j-4;
 if(!d||i<1||i>5)return [0,0];
 const dx=Math.round(d*Math.min(i/4,1)),lead=side>0;
 const progress=lead?[0,.32,.81,1,1,1]:[0,0,0,.24,.65,.9];
 const lift=lead?[0,6,8,0,0,0]:[0,0,0,5,8,4];
 return [Math.round(d*progress[i])-dx,Math.round(lift[i]*Math.min(d/18,1))];
}
// plan (a repainted kind's own, tools/art/foes/procession/redo/pNN.mjs): classes { move: 'heavy'|'snap'|'sweep'|'chant' }
// for the moves it adds, distances { move: px it carries the body }, stride (px a march key), and clips(make, k): any
// clip of its own (a guard, a taunt), made with the same make(name, count, dur, fn, loop).
export function movement(k,plan={}){
 const clips={},stride=plan.stride??strides[k.n-1],big=k.elite;
 function make(name,count,dur,fn,loop=false){
   clips[name]={loop,frames:Array.from({length:count},(_,j)=>{
     const a=j*2*Math.PI/count,t=j/(count-1);
     return {name,j,t,a,d:Array.isArray(dur)?dur[j]:dur,stride,bob:Math.sin(a),walk:false,hurt:0,death:0,dodge:0,load:0,fire:0,live:0,adv:0,second:false,atk:-1,...fn(j,a,t)};
   })};
 }
 for(const second of big?[false,true]:[false]){
   const suffix=second?'2':'';
   make('idle'+suffix,8,big?[8,7,10,8,6,6,8,7]:[6,7,9,8,7,6,7,6],j=>({second}),true);
   make('march'+suffix,8,stride>3?3:4,(j,a)=>({walk:true,adv:stride,bob:-Math.cos(a*2),second}),true);
 }
 make('hurt',5,[3,3,4,3,3],j=>({hurt:[.6,1,.84,.4,.12][j]}));
 make('death',10,[4,4,4,4,5,5,5,6,7,17],(j,a,t)=>({death:t,second:big,hurt:Math.sin(t*Math.PI)}));
 make('dodge',8,big?[3,3,3,3,3,3,4,4]:[2,2,2,3,3,2,3,4],(j,a,t)=>({dodge:[0,.22,.67,.96,1,.76,.35,0][j],adv:stride?[0,0,-5,-10,-10,-6,-2,0][j]:0}));
 for(const [atk,name] of k.drill.entries()){
   const cls=plan.classes?.[name],heft=big||(cls?cls==='heavy':heavy.has(name)),length=plan.distances?.[name]??distances[name]??0,hold=(heft?20:13)+(k.n+atk*3)%6;
   const c=cadence(name,hold,cls);
   make(name,14,c.dur,(j,a,t)=>({
     atk,reach:length,second:big&&atk>=3,tip:j===3||j===4,live:j>=6&&j<=8?1:0,
     load:c.load[j],fire:c.fire[j],
     adv:Math.round(length*Math.min(1,Math.max(0,(j-4)/4)))-Math.round(length*Math.min(1,Math.max(0,(j-5)/4)))
   }));
 }
 plan.clips?.(make,k,clips);
 if(big)for(const n of ["hurt","dodge"])clips[n+"2"]={loop:false,frames:clips[n].frames.map(f=>({...f,second:true}))};
 if([2,3,8,16,21,27,28,30,35].includes(k.n)){
   for(const [name,clip] of Object.entries(clips)){
     clips[name+'2']={loop:clip.loop,frames:clip.frames.map(f=>({...f,second:true}))};
   }
 }
 return clips;
}
