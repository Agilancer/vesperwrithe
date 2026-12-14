// Hand grids drawn about the existing joint pivots. This keeps throw and strike coordinates fixed.
import {FOES_BEASTS as B,FOES_ELEMENTS as E,PHOBOS as P,HERO as H,ZOMBIE as Z,INK} from '../palette.mjs';
import {beastHead} from './_elements.mjs';
const gold=H.gold;
const riverFaces={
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
 const skin=key==='gnaw'?[...Z.fleshC,Z.bone[2],Z.bone[3]]:key==='nix'?E.eel:[...E.gill,E.belly[4]];
 const shut=riverFaces[key],open=shut.slice();
 const row=key==='nix'?10:key==='gnaw'?11:10;
 open.splice(row,1,key==='nix'?'..11234212300000.':'...122110w0ww0w01','...1122100000000.','....11220aaabaa..','.....1123334444..');
 return beastHead({shut,open},{...skin,o:INK,G:gold[3],e:B.ember[3],g:B.ember[5],w:B.tusk[3],r:B.root[4],a:B.vamp[2],b:B.vamp[4]});
}
export function shoulder(k,g,kind){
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
