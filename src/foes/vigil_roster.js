// The Red Vigil. A field duel followed by individual sentries. Reach includes the
// step into the blow. Attacks are clip names, in the order the sentry favours.
const roll = [
  // name, room, x, y, half-width, height, life, power, reach, rest, drill
  ['caldris','Caldris, the Red Vow','phobos_gate',752,336,19,92,300,12,127,38,'verdict reap impale vesper'],
  ['thornreeve','Thorn Reeve','woods_9',1400,336,14,77,29,7,92,42,'gouge reap rake'],
  ['sablepike','Sable Pike','barbican_1',2120,368,14,81,32,8,109,40,'impale hook vault'],
  ['oxbell','Ox of the Bell','barracks_a',536,368,18,83,38,9,91,55,'toll crush rake'],
  ['vesperwing','Vesperwing','rookeries_6',1992,368,13,78,28,8,82,34,'cross vault riposte'],
  ['gibbetkey','Gibbet Key','oubliette_8u',696,336,16,86,32,10,102,46,'hook impale toll'],
  ['frostprior','Rime Prior','ramparts_7x',680,368,15,85,34,10,111,42,'vault gouge verdict'],
  ['candlemass','Candlemas','chapel_1e',760,768,17,82,36,9,94,50,'crush toll hook'],
  ['gildedasp','Gilded Asp','dukesrow_9',664,368,13,79,28,8,86,29,'riposte cross gouge'],
  ['tidehook','Keel Reaper','wharf_7',1096,368,16,80,33,9,101,44,'reap hook impale'],
  ['ashmantle','Ash Mantle','foundry_6k',408,768,19,85,41,11,92,54,'crush verdict toll'],
  ['chimesplitter','Chime Splitter','clock_77',840,368,14,80,33,9,88,35,'rake vault reap'],
  ['ivoryhart','Ivory Hart','cloister_7',424,368,15,85,32,9,100,41,'verdict impale rake'],
  ['veilrazor','Veil Razor','mirrors_65',904,768,13,80,29,10,85,30,'vault riposte cross'],
  ['ironabbot','The Iron Abbot','keep_9e',680,768,18,88,43,11,110,48,'toll verdict gouge'],
  ['brackenram','Bracken Ram','woods_2',1528,320,27,48,22,6,73,45,'butt toss'],
  ['clamprelic','Reliquary Crab','aqueduct_3e',696,368,25,45,27,8,87,44,'pinch scissors'],
  ['lanternwyrm','Lantern Wyrm','stacks_23',1016,768,17,74,26,9,96,42,'bite flare'],
  ['ironrook','Iron Rook','spire_9t',1256,768,16,55,23,8,80,34,'dive fan'],
  ['gravewheel','Gravewheel','boneyards_8',1208,368,23,58,26,8,81,46,'roll mill'],
  ['organmite','Organ Mite','armoury_42',1656,768,25,61,31,10,92,48,'pipe pound'],
  ['bonevise','Bone Vise','ossuary_3o',248,768,23,54,29,9,89,43,'trap snap'],
  ['roselance','Roselance','conservatory_4k',376,368,19,71,27,9,99,39,'bloom lance'],
  ['crookjaw','Crookjaw','menagerie_5g',1272,768,30,56,35,10,98,42,'gnash pounce'],
  ['starwarden','Star Warden','observatory_walk',1304,368,22,73,33,10,98,44,'orbit eclipse']
];
export const vigil=roll.map(([id,name,room,x,y,w,h,hp,atk,reach,cool,drill],index)=>({
  id,name,room,x,y,w,h,hp,atk,reach,cool,drill:drill.split(' '),index,atlas:'foe_vigil_'+id,
  areas:[room.split('_')[0]],spawn:'place',touch:0,armour:true,def:hp>35?2:1,
  xp:Math.round(hp*.6),gold:[3,Math.ceil(hp*.32)],weak:['crush'],resist:['blood'],
  bits:['#23283f','#8094b2','#b6c8dc','#d9a633',index===0?'#cc3c3c':'#82dcf0']
}));
const sites=new Map(vigil.slice(1).map(k=>[k.room,k]));
export function placeVigil(r){
  const k=sites.get(r.id);
  if(k)(r.spawns??=[]).push({kind:k.id,x:k.x,y:k.y});
}
