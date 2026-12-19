// Offline set dressing. Source art is the project's area libraries.
// node tools/bake_battlefields.mjs [path/to/library/assets] [area ...]
import fs from 'node:fs';
import {inflateSync} from 'node:zlib';
import {Img,rgb} from './art/px.mjs';
import {ENV as E,INK} from './art/palette.mjs';
import {fields} from '../src/bosses/battlefields.js';
const lib=process.argv[2]||'assets',selected=process.argv.slice(3);
const {round,cos,sin,PI,abs,floor,min,max}=Math,tau=PI*2;
const colours=[...new Set([INK,...Object.values(E).flat().filter(v=>typeof v==='number')])];
const cache=new Map();
function dim(c,depth){
 const key=c+depth*1e11;if(cache.has(key))return cache.get(key);
 const [r,g,b]=rgb(c),t=depth*.01;
 let score=Infinity,out=INK;
 for(const p of colours){
  const [x,y,z]=rgb(p),d=(x-15-(r-15)*t)**2+1.4*(y-12-(g-12)*t)**2+(z-29-(b-29)*t)**2;
  if(d<score){score=d;out=p}
 }
 cache.set(key,out);return out
}
function piece(id,name,tone){
 const dir=lib+'/'+id+'/large/';
 let file=dir+name+'.png';if(!fs.existsSync(file))file=dir+'lg_'+name+'.png';
 const src=fs.readFileSync(file),w=src.readUInt32BE(16),h=src.readUInt32BE(20),a=new Img(w,h);
 if(src[25]!==6||src.toString('ascii',37,41)!=='IDAT')throw Error(file);
 const bytes=inflateSync(src.subarray(41,41+src.readUInt32BE(33)));
 for(let y=0,i=0;y<h;y++){
  if(bytes[i++])throw Error('Unexpected filter '+file);
  for(let x=0;x<w;x++,i+=4)if(bytes[i+3])a.px(x,y,dim(bytes.readUInt32LE(i),tone))
 }
 return a
}
// Stone recesses, pegged timber, bronze rings and tracery are drawn at their
// final resolution. Keep the highest values for characters and live attacks.
const N=E.deep,I=E.iron,A=E.hall,W=E.wood,G=E.gold,S=E.stone,C=E.cloud,R=E.carpet;
function bake(id){
 const wide=['approach','aqueduct','barracks','foundry','keep','menagerie','ramparts'].includes(id);
 const w=({road:416,hall:688,alpha:544})[id]||(wide?1920:1280);
 const a=new Img(w,480),m=w/2,Y=a.h;
 const rect=(x,h,b,d,c)=>a.rect(round(x),round(Y-h),round(b),round(d),c);
 const line=(x,h,u,v,c)=>a.line(round(x),round(Y-h),round(u),round(Y-v),c);
 const disc=(x,h,r,c)=>a.ellipse(x,Y-h,r,r,c);
 const post=(x,h,b,c)=>{rect(x-b/2,h,b,h,c[0]);rect(x-b/2+2,h,b-4,h,c[2]);rect(x-b/2+2,h,2,h,c[3]);rect(x+b/2-6,h,4,h,c[1])};
 const prop=(name,x,h=1,tone=55,flip=false)=>{
  const [area,key]=name.includes('/')?name.split('/'):[id,name],p=piece(area,key,tone);
  a.blit(p,x-p.w/2,Y-h-p.h,{flip})
 };
 const pair=(name,d,h=1,tone=54)=>{prop(name,m-d,h,tone);prop(name,m+d,h,tone,true)};
 const chain=(x,h,end)=>{
  for(let j=h;j>=end;j-=10){rect(x-2,j,5,9,I[0]);rect(x-1,j,3,8,I[2]);rect(x,j-2,1,4,N[0]);rect(x,j-6,1,6,I[3])}
 };
 function lamp(x,h){
  chain(x,Y,h+12);disc(x,h,9,I[0]);disc(x,h,6,W[2]);disc(x,h+1,4,G[2]);
  rect(x-1,h+4,2,5,G[3]);rect(x-10,h+9,21,3,I[2]);rect(x-6,h-7,13,3,G[1]);rect(x,h-9,2,6,I[3])
 }
 function truss(h,step,mat=W){
  for(let x=m%step-step;x<w+step;x+=step){
   post(x,h+125,19,mat);
   for(let z of [-1,1])for(let j=0;j<14;j++)line(x,h-77+j,x+z*step/2,h+3+j,mat[j===12?3:j<4?0:1]);
   for(let y of [h+12,h-63,19]){rect(x-12,y,25,11,I[0]);rect(x-11,y-1,23,7,I[2]);for(let z of [-7,6])rect(x+z,y-3,2,2,I[4])}
  }
  for(let j of [0,30]){rect(0,h+j,w,14,mat[0]);rect(0,h+j-1,w,8,mat[2]);rect(0,h+j-2,w,1,mat[3])}
 }
 function vault(x,b,h,mat=S,sky=false){
  const edge=h-b*.72;
  for(let u=-b;u<=b;u++){
   let f=abs(u)/b,v=round(h-b*.72*(1-Math.sqrt(1-f)))-round(17*f);
   if(abs(u)<b-9){
    if(sky)for(let j=0;j<v;j+=32)rect(x+u,v-j,1,min(v-j,32),E.sky[min(5,2+floor(j/70))]);
    else rect(x+u,v,1,v,mat[0])
   }
   for(let j=0;j<20;j++)rect(x+u,v+14-j,1,1,mat[j===2||j===13?3:j===3||j===7||j===17?2:j<3||j>15?0:1])
  }
  for(const z of [-1,1]){
   let u=x+z*(b-7);post(u,edge+6,21,mat);
   for(const k of [edge,24]){rect(u-17,k+6,34,15,mat[0]);rect(u-16,k+4,32,6,mat[2]);rect(u-15,k+4,30,1,mat[3]);rect(u-13,k-5,26,3,mat[2])}
  }
  disc(x,h+3,10,mat[0]);disc(x,h+4,7,mat[2]);disc(x,h+4,4,mat[1])
 }
 function dial(x,h,r,n,c,offset=0){
  for(let j=0;j<6;j++){
   let rad=r-j*2;
   for(let k=0;k<rad*8;k++){
    let a=k/(rad*8)*tau;
    rect(x+cos(a)*rad,h+sin(a)*rad,2,2,c[[0,2,1,1,2,0][j]])
   }
  }
  for(let j=0;j<n;j++){
   const a=j*tau/n+offset,X=cos(a),Z=sin(a);
   line(x+X*r*.72,h+Z*r*.72,x+X*(r-7),h+Z*(r-7),c[3]);
   disc(x+X*(r-5),h+Z*(r-5),j%3?2:4,c[2])
  }
 }
 function banner(x,h,l,col=R){
  for(let i=-23;i<=23;i++){
   let k=abs(i);rect(x+i,h,1,l-k*.71,col[k===22?2:k===17||k<3?1:0])
  }
  rect(x-30,h+4,61,5,I[1]);rect(x-28,h+4,56,1,G[1]);
  for(let z of [-1,1])disc(x+30*z,h+2,4,G[1]);
  dial(x,h-52,17,8,G)
 }
 const bays=(step,high,c,sky=false)=>{for(let x=m%step;x<w+step;x+=step)vault(x,step/2-4,high,c,sky)};
 switch(id){
 case 'cinder':
  bays(256,274,A);truss(296,256);prop('smelter_furnace',m,0,76);pair('bellows_house',256,0,59);pair('forge_bay',512,0,63);
  for(let x=128;x<w;x+=256)lamp(x,202);break;
 case 'ossuary':
  bays(210,263,N);pair('arcosolium',210);pair('skull_rack',430);prop('bone_monstrance',m,0,54);pair('bone_chandelier',310,197,51);
  for(let z of [-1,1])chain(m+310*z,480,264);break;
 case 'approach':
  bays(270,281,S,true);truss(302,270,I);prop('toll_bar',m);pair('pavise_rack',262);pair('milestone_shrine',537);pair('windlass_crossbow',808);
  for(let i=-3;i<=3;i++)banner(m+i*270,298,157,E.grass);break;
 case 'stacks':
  prop('giant_globe',m-230,1,62);prop('orrery',m+200,0,58);pair('rolling_ladder_shelf',458,0,32);
  for(let i of [-330,0,330])lamp(m+i,222);break;
 case 'undercroft':
  pair('great_tun',222);pair('cooper_bench',426);prop('wine_alcove',m,0,49);truss(250,305,W);break;
 case 'wharf':
  truss(270,280);pair('wharf_crane',340);prop('moored_barge',m,8,53);pair('capstan',139);pair('tide_post',480);
  for(let j=0;j<44;j++){let x=(j*593)%w;rect(x,3+j%9,25+j%26,1,I[2+j%2])}break;
 case 'oubliette':
  bays(232,282,I);pair('cell_front',230);pair('iron_maiden',469);prop('pit_winch',m);pair('cage_tripod',128,0,36);
  for(let i of [-350,-117,117,350])lamp(m+i,169);break;
 case 'hall':
  pair('chapel/organ_case',241,0,41);pair('chapel/choir_stalls',95,0,44);break;
 case 'rookeries':
  bays(255,315,I,true);pair('pigeon_loft',270,1,57);pair('chimney_crowd',515);prop('bridge_anchor',m,0,54);
  for(let x=54;x<w;x+=79){const y=209+round(25*sin(x));for(let z of [-1,1]){line(x,y,x+z*6,y+4,N[0]);line(x+z*6,y+4,x+z*11,y+3,N[0])}}break;
 case 'boneyards':
  bays(214,271,N);pair('mortsafe_lair',223);pair('coffin_hoist',449);prop('bier_herse',m);pair('table_tomb',103,0,43);break;
 case 'magesrise':
  pair('crystal_pylon',167);pair('ward_bell_frame',451);prop('scrying_basin',m);
  dial(m,174,129,24,C);dial(m,174,83,12,C,.2);break;
 case 'chapel':
  prop('high_altar',m,0,50);pair('bell_frame',335,1,53);pair('choir_stalls',159,0,40);break;
 case 'observatory':
  vault(m,264,379,N,true);disc(m,200,70,C[1]);dial(m,200,154,36,I);dial(m,200,123,18,G,.1);dial(m,200,81,12,C);
  for(let j=0;j<9;j++){let q=j*.7;disc(m+115*cos(q),200+115*sin(q),6+j%4,I[3]);disc(m+115*cos(q)+2,199+115*sin(q),5+j%4,I[1])}
  pair('stacks/orrery',387);break;
 case 'ramparts':
  for(let i=-3;i<=3;i++){let x=m+i*264;post(x,262,14,I);banner(x,261,138,C);prop('approach/windlass_crossbow',x,0,45,i>0)}
  break;
 case 'alpha':
  for(let j=0;j<68;j++){let x=8*j,v=18+floor(19*(1+sin(j*3.37))+31*(1+cos(j*.47)));
    a.poly([[x,145],[x+11,145],[x+4,145+v]],C[2]);line(x+2,334,x+4,337-v,C[3]);
    a.poly([[x,Y],[x+22,Y],[x+7,Y-12-j%4*4]],C[2])
  }
  prop('woods/antlered_shrine',m,1,46);break;
 case 'lab':
  pair('homunculus_tank',175,0,53);pair('retort_gantry',422,0,55);prop('crystal_plinth',m,0,58);break;
 case 'aqueduct':
  bays(305,318,I);prop('great_sluice',m,1,61);pair('waterwheel_race',306);pair('river_god_fountain',605);pair('eel_weir',874);break;
 case 'foundry':
  truss(283,300,I);prop('crucible_furnace',m,0,74);pair('test_bell_frame',301);pair('cracked_bell',610);pair('pouring_basin',838);break;
 case 'keep':
  bays(283,300,A);prop('great_hearth',m,0,63);pair('lords_harness',284);pair('gallery_screen',573);pair('war_table',835);
  for(let j=-3;j<=3;j++)banner(m+j*283+124,318,168);break;
 case 'chainmarket':
  prop('weigh_crane',m);pair('money_changer',241,0,51);pair('chain_gate',480);pair('curfew_bell',357,0,48);break;
 case 'mirrors':
  pair('pier_glass',184,1,61);pair('cheval_glass',398,0,55);prop('catoptric_cabinet',m,0,53);pair('candle_stand',285);break;
 case 'conservatory':
  prop('thorn_mother',m);pair('briar_arch_gate',245);pair('wardian_case',454);pair('fern_stand',120,0,53);break;
 case 'clock':
  for(let i=-2;i<=2;i++){
    let x=m+i*250;chain(x-87,480,61);chain(x+87,480,65);
    dial(x,178,116,60,I);dial(x,178,93,12,[I[0],W[1],W[2],W[3]]);line(x,178,x+52*sin(i+1),178+52*cos(i+1),G[1]);
    line(x,178,x-71*cos(i),178+71*sin(i),G[2]);disc(x,178,11,G[1]);disc(x,178,5,I[2])
  }
  pair('armoury/weight_rig',368);prop('stacks/orrery',m,1,45);break;
 case 'road':pair('approach/milestone_shrine',160,0,52);break;
 case 'tanners':
  rect(0,480,w,480,A[1]);for(let x=0;x<w;x+=23){rect(x,480,2,480,A[0]);rect(x+2,480,1,480,A[2]);for(let y=40;y<480;y+=72)rect(x+5,y,2,3,I[2])}
  truss(271,220,W);prop('tanning_pits',m,0,64);pair('dye_boiler',313,0,70);pair('hide_frame',474,0,62);pair('hide_frame',150,0,64);
  for(let j=-2;j<=2;j++)lamp(m+220*j,218);break;
 case 'barracks':
  prop('parade_gate',m);pair('drill_arcade',278);pair('sentry_pair',542);pair('target_range',791);
  for(let j=-3;j<=3;j++)banner(m+j*261,316,174);break;
 case 'menagerie':
  truss(280,284,W);prop('broken_door',m);pair('beast_wagon',281);pair('weighing_frame',566);pair('feeding_crane',812);break;
 case 'armoury':
  prop('blade_sunburst',m,155,41);prop('armour_line',m,0,49);pair('knight_statue',215);pair('rack_two_storey',447,1,38);
  pair('sword_rack_chained',380,164,33);break;
 case 'dukesrow':
  pair('peacock_topiary',228);pair('coach_lamps',383);pair('garden_urn',99);prop('exedra_bench',m,0,52);break;
 case 'cloister':
  pair('niche_statue',233,0,50);pair('calvary_cross',454);prop('tiered_fountain',m,0,49);break;
 case 'spire':
  bays(248,350,N,true);
  for(let j=-2;j<=2;j++){
   let x=m+248*j;
   if(j){banner(x,298,179,A);prop('cloister/niche_statue',x,1,48,j>0)}
   else{
    dial(x,223,114,32,A);dial(x,223,98,16,G);
    disc(x,223,82,A[4]);disc(x,223,78,G[2]);disc(x-5,225,78,N[0]);
    for(let i=0;i<12;i++){let a=i*tau/12;line(x+84*cos(a),223+84*sin(a),x+108*cos(a),223+108*sin(a),G[2])}
   }
  }
  prop('chapel/royal_pew',m,0,54);pair('armoury/plate_niche',118,0,45);break;
 }
 a.save('assets/battlefields/'+id+'.png');
}
for(let id of selected.length?selected:Object.keys(fields))bake(id)
