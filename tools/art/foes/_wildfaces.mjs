// Hand grids drawn about the existing joint pivots. This keeps throw and strike coordinates fixed.
import {FOES_BEASTS as B,FOES_ELEMENTS as E,PHOBOS as P,HERO as H,ZOMBIE as Z,INK} from '../palette.mjs';
import {beastHead} from './_elements.mjs';
const gold=H.gold;
const riverFaces={
 warden:[
 '....G......G.....G...',
 '....54....G5....45...',
 '....344..3544..344...',
 '...12345554345554....',
 '..11222GGGG0GGGGG....',
 '.1233444555G455544...',
 '1234444333222212345..',
 '.1233312344400013455.',
 '..1234443200eg0123454',
 '...122033210001233001',
 '...11302344445555554.',
 '....12023400ww00ww0..',
 '.....12233300000011..',
 '......112234455544...',
 '........11122222.....'],
 lank:[
 '...123444455544.....',
 '..12445555555554....',
 '.1234455544445554...',
 '12334444433223454...',
 '11222333344455444...',
 '.1112333200000334...',
 '..11223200eg00234...',
 '...111232000034400..',
 '.....1233444433444..',
 '......1123300ww0ww..',
 '......12220000000...',
 '......12230ww0ww....',
 '.......123444443....',
 '........111222......'],
 nix:[
 '......4..5..4....',
 '.....34.354.53...',
 '....2334455543...',
 '...122344545543..',
 '...12334GGGGGGG..',
 '...1223333223455.',
 '...1234210012345.',
 '..32234210e010g4.',
 '..31234223112345.',
 '..112342123344555',
 '.321234211234411.',
 '.21123321223445..',
 '..1123311123344..',
 '..12232..12233...',
 '..11321..........'],
 grind:[
 '...3....44...44..',
 '..34..33454.354..',
 '..23433444555443.',
 '12.2333456556543.',
 '.344543211122344.',
 '..234321oga10123.',
 '.1234431ega10455.',
 '..21233211123454.',
 '.3212223344455554',
 '..212343211111112',
 '..1122330w0w0ww0.',
 '...1222323344455.',
 '....11122334443..'],
 gnaw:[
 '......rr....r.....',
 '....r.r.rr.rr.....',
 '....rr123344rr....',
 '...r12234455543...',
 '..rr123344455554..',
 '..r1234430012344..',
 '.rr122110eg01223..',
 '..11232100023100..',
 '..123334442345541.',
 '...12333110111111.',
 '...112220w0ww0ww0.',
 '...11233000ww0ww..',
 '....112343444433..',
 '......1122222.....']
};
export function marshHead(key){
 const skin=key==='warden'?E.scale:key==='lank'?[Z.fleshB[0],Z.fleshB[1],Z.fleshB[2],Z.bone[1],Z.bone[2],Z.bone[3]]:key==='gnaw'?[...Z.fleshC,Z.bone[2],Z.bone[3]]:key==='nix'?E.eel:[...E.gill,E.belly[4]];
 const shut=riverFaces[key],open=shut.slice();
 const row=key==='warden'?11:key==='lank'?9:key==='nix'?10:key==='gnaw'?11:10;
 if(key==='warden'||key==='lank'){
  open.splice(row,3,'.....112330ww00ww01','......11230000000','.......1220aaab00','.......1220w00ww0','........12344443');
 }else open.splice(row,1,key==='nix'?'..11234212300000.':'...122110w0ww0w01','...1122100000000.','....11220aaabaa..','.....1123334444..');
 return beastHead({shut,open},{...skin,o:INK,G:gold[3],e:B.ember[3],g:B.ember[5],w:B.tusk[3],r:B.root[4],a:B.vamp[2],b:B.vamp[4]});
}
export function shoulder(k,g,kind){
 if(kind==='warden'||kind==='lank'){
  const fish=kind==='warden',r=fish?E.fin:Z.bone;
  for(let i=0;i<4;i++){
   const q=g.at(17-i*3,-4),tip=[q[0]-8+i,q[1]-(fish?9:5)+i*2];
   if(fish)k.poly([q,tip,g.at(12-i*3,-3)],E.scaleB,{i:3});
   k.tube([q,[tip[0]+2,tip[1]+1],tip],[3,2,.8],r,{i:fish?4:2});
   const rib=g.at(16-i*2.6,0);
   k.tube([g.at(17-i*2.6,-3),rib,g.at(17-i*2.6,4)],[1.8,2,1],fish?E.belly:r,{i:fish?3:2});
  }
  const a=g.armN.sh;
  k.ball(a,5,4,fish?E.scale:Z.fleshB,{i:3});
  for(let j=0;j<3;j++)k.line([a[0]-4+j,a[1]-j],[a[0]+j,a[1]+2-j],fish?gold[3]:Z.bone[2]);
  return;
 }
 const root=kind==='gnaw',nix=kind==='nix', R=root?B.root:nix?E.kelp:E.fin;
 const shoulder=g.armN.sh;
 for(let i=0;i<3;i++){
  const a=[shoulder[0]-i,shoulder[1]+i*2],b=[a[0]-5-i,a[1]-3+i*1.5];
  k.tube([a,b,[b[0]-(root?1:3),b[1]+(root?-5:1)]],[4,3,.8],R,{i:4-i%2});
 }
 const q=g.at(13,3);
 k.tube([g.at(17,-4),q,g.at(16,4)],[2.5,2,1.8],nix?gold:root?Z.bone:E.belly,{i:2});
 k.dot(q,nix?E.lure[3]:root?B.ember[3]:E.gill[4],2,3);
}
