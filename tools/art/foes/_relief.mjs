// The last engraving pass, after pose generation and BEFORE writing the PNG.
// Fragments, missiles, drops and effect strips do not acquire costume texture.
// Keys are the characters, not the shared source atlas. Air and opaque silhouettes
// never change. Reflected light is restricted to connected two-pixel runs.
import * as palette from '../palette.mjs';

const materials = {
 ivory: 'bonelobber knitbones bonespear bonearcher boneshield bonegiant bonecrawler bonecantor bonesabre bonehound bonepillar boneserpent emberskull chatterskull plaguebeak rollingbust starveling ossuarch lichpriest boneguard lich skullknight bonewitch necromancer rackwalker ossuary',
 veil: 'shade banshee wraith lanternghost headless chorister fettered waltzer shroud inkshade corpsecandle icewraith starwisp comet stormspirit windwraith cloudjelly willowisp woodwraith gallowshade pallchoir sleetsprite illusionist ghost magesrise oubliette',
 brocade: 'inquisitor hangman flagellant butler maid jester valet footman herald seamstress candlepage doll marionette ballerina dressform puppethand jackbox portrait rug folio witch cultist hexer alchemist astrologer rimescholar scribe thurifer stormcaller haemomancer apprentice augur astronomer footpad hedgeknife waylayer poacher snatcher knifeman roofrunner garrotter bravo pitchlobber emberadept rimemagus stormmagus blinker wardweaver blindaugur bloodacolyte duellistduke standardbearer waxvicar rednotary dukesrow stacks',
 plate: 'hollowplate wailmask bellhead janus gazehead crownhead headsman brander turnkey ironwidow pillory boltwarden knellwarden vesperguard vowblade axeknight shieldknight halberdier greatknight lancer flailknight crossbowman hollowchamp executioner bannerknight bellwarden squire hammerknight javelineer twinregent pestwarden claygolem brassgolem irongolem anvilhead clocksoldier gearspider furnace turret bellauto bombard pendulum sawcart clockowl coil chestmimic chair armoire candelabrum caseclock weaponrack lectern chandelier ironmaw chainback slagmane ironsting bosun bellhermit barnacleknight hellknight chainfiend snowgolem frostarcher glacialknight kiterider skylancer stormherald weirwarden chainman dockhook charnelknight redspear redhalberd redbow redshield redsword sergeant wallarcher watchman ironhalberd ironsword risewarden sluiceguard knightcaptain blackknight chainchampion tollhusk brineclaw guard road barracks armoury foundry chainmarket clock spire',
 fur: 'rat ratking hound wolf boar bear cat twinhound ape mole mastiff quillhog rimeback gorehide rimehowl duskrend hellhound rimewolf lycan moonhowler lycanwhelp gravehound rootgnawer alpha keep menagerie',
 plume: 'putto duskbat flitter broodmother vampbat screecher lanternbat batswarm gargoyle grotesque harpy cherub crow gallwing moth blowfly cockatrice frostmoth raven carrioncrow falcon belfryowl stormharpy hall rookeries boneyards ramparts chapel cloister',
 shell: 'gorgon spithead hellcoil vaultweaver spider roller wasp mantis scorpion centipede bombardier locust tick grub stag gillwretch merrow sluicecrab lashtoad lamprey bloat stormeel angler cistocto tidepriest lizardman lizjavelin drakeshaman salamander firenewt cinderdrake wyvernling basilisk monitor chameleon frillspitter embertortoise auroraserpent nix grindylow jawjack cinder wharf aqueduct approach',
 leaf: 'thornling mandrake snapper thornvine treant sporepod pitcher bramble seedspitter flytrap creeper shroom thistle hivesexton conservatory',
 glass: 'slime mold acidjelly tar bubbler drip puddle quicksilver slag gelcube inkblot eyeooze mirror crystalspider shardling dustdevil glasslung mirrors lab observatory',
 sinew: 'convict brute sumpglutton imp hornbrute temptress firefiend gremlin homunculus retortimp biledemon pitgargoyle mireghoul lankghast bruiser risen ashrisen plaguedead hanged burnt drowned gutspool tanners undercroft walker mourner'
};
export const finish=new Map();
for(const [kind,ids] of Object.entries(materials))for(const id of ids.toLowerCase().split(' '))finish.set(id,kind);
const luma=c=>(c&255)*.29+(c>>>8&255)*.59+(c>>>16&255)*.12;
const tones=new Map();
function ramps(v){
 if(!v||typeof v!=='object')return;
 if(Array.isArray(v)&&v.every(Number.isInteger)){
  for(let i=0;i<v.length;i++){
   const c=v[i],l=luma(c);
   if(!c||l<28||l>226)continue;
   const step=tones.get(c)||[c,c];
   for(const x of [v[i-1],v[i+1]]){
    if(!x)continue;
    const d=luma(x)-l,k=d>0?1:0;
    if(Math.abs(d)>=12&&Math.abs(d)<77&&(step[k]===c||Math.abs(d)<Math.abs(luma(step[k])-l)))step[k]=x
   }
   tones.set(c,step)
  }
 }else for(const o of Object.values(v))ramps(o)
}
ramps(palette);
export function engrave(img,frame,kind,orig){
 const {x,y,w,h}=frame,s=img.w,src=img.d;
 const texture=finish.get(kind)||'sinew';
 let changed=0;
 // Tiny moving wing membranes are only one pixel across on the upstroke.
 if(kind==='batswarm'){
  for(let j=1;j<h-1;j++)for(let k=1;k<w-1;k++){
   const i=(y+j)*s+x+k,c=orig[i];
   if(Math.abs(k-frame.ox)<3||!c||luma(c)<42||luma(c)>135)continue;
   if(luma(orig[i-s])<30&&luma(orig[i+s])>35){
     src[i]=palette.HERO.steel[2];if(src[i]!==c)changed++
   }
  }
  return changed
 }
 // Work along connected bands, preserving the centre of the silhouette.
 const set=(i,c)=>{if(src[i]!==c){src[i]=c;changed++}};
 for(let j=1;j<h-1;j++){
  let start=(y+j)*s+x+1,right=(y+j)*s+x+w-1;
  for(let a=start;a<right;){
   const c=orig[a],step=tones.get(c);
   let b=a+1;while(b<right&&orig[b]===c)b++;
   const len=b-a;
   if(step&&len>=2){
    const low=step[0],high=step[1],row=j-frame.oy;
    const at=(i,d)=>orig[i+d*s];
    const raised=at(a,-1)&&at(a+1,-1)&&luma(at(a,-1))<luma(c)-18&&luma(at(a+1,-1))<luma(c)-18;
    const recess=at(b-1,1)&&at(b-2,1)&&luma(at(b-1,1))<luma(c)-15&&luma(at(b-2,1))<luma(c)-15;
    const band=(i,n,v)=>{for(let k=i;k<Math.min(i+n,b);k++)set(k,v)};
    if(raised&&(len>=3||texture==='glass'))band(a,Math.max(2,Math.floor(len*.5)),high);
    if(recess&&len>=4)band(b-Math.max(2,len>>2),len,low);
    if(!raised&&!recess&&len>=5){
      const mid=a+(len>>1);
      switch(texture){
       case 'plate':case 'glass':
        // narrow bevel, with a second reflection across broader metal
        band(a+1,2,high);if(len>=9)band(b-3,2,texture==='plate'?low:high);break;
       case 'brocade':case 'veil':
        band(b-2,2,low);if(len>7)band(a+1,2,high);break;
       case 'ivory':case 'sinew':
        if(at(a,-1)===c)band(a,2,high);if(len>=7)band(mid+1,2,low);break;
       case 'fur':case 'plume':
        band(a+Math.abs(row%3),2,high);if(len>8)band(b-3,2,low);break;
       case 'shell':case 'leaf':
        if((row&3)===0)band(a+1,len-3,low);
        else if((row&3)===1)band(mid-1,2,high);break
      }
    }
   }
   a=b
  }
 }
 return changed
}
// These parts are assembled by the Original boss renderers at runtime.
const pieces={
 aqueduct:/^(head|jaw|bare|seg|tail)_/,
 ossuary:/^(torso|skull|jaw|bone|fore|kshoulder|kelbow|kwrist|fist|claw)/,
 ramparts:/^wing[NF]/,spire:/^(hand_|[th][cgrd]*\d*$)/,
 lab:/^(ch_\d+k|thigh|shin|knee|foot|hip|hom[bst]_)/,
 chapel:/^ab_\d+k$/,cloister:/^cw_\d+k$/,
 dukesrow:/^dk_(hound|grow)/,conservatory:/^vine_/
};
// A kind whose painter models its own forms and places its clusters by hand (the craft, _craft.mjs) opts out with
// meta.kinds[id]._relief = false: its frames are left as painted, and the flag is taken off the meta before it is saved.
export function finishSheet(img,frames,kinds){
 const used=new Set(),counts={},source=img.d.slice();
 for(const [id,clips] of Object.entries(kinds||{})){
   if(id.startsWith('_'))continue;
   if(clips&&clips._relief===false){delete clips._relief;for(const clip of Object.values(clips))for(const name of clip?.frames||[])used.add(name);continue}
   if(pieces[id])for(const [key,f] of Object.entries(frames)){
     if(used.has(key)||!pieces[id].test(key))continue;
     used.add(key);counts[id]=(counts[id]||0)+engrave(img,f,id,source)
   }
   for(const clip of Object.values(clips))for(const name of clip?.frames||[]){
     const f=frames[name];if(!f||used.has(name))continue;
     // Legacy deep sheets have a stray water drop at the trim origin.
     if(id==='barnacleknight'&&f.ox===140&&f.oy===180){
       const i=f.y*img.w+f.x;
       if(source[i]===0xffd2b072&&source[i+1]===0xff1f0d14&&source[i+img.w]===0xff1f0d14)
         for(const k of [i,i+1,i+img.w])img.d[k]=source[k]=0
     }
     used.add(name);counts[id]=(counts[id]||0)+engrave(img,f,id,source)
   }
 }
 return counts
}
