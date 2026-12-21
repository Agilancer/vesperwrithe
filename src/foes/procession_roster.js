// No roll-table changes. Each creature has one authored encounter.
import {ARTS} from './procession_arts.js';
const cast = [
  // number, name, room, soles, half width, height, repertoire
  [1,"Coffin Stag","woods_5",1704,304,23,62,"antler bier clutch"],
  [2,"Skinwalker","woods_8",632,720,14,79,"maul pelt bound"],
  [3,"Hanging Legionnaire","barbican_b",280,368,13,87,"pendulum saber"],
  [4,"Gutter Bishop","rookeries_1",312,368,19,68,"spout plummet"],
  [5,"Iron Auctioneer","chainmarket_1",312,368,23,79,"scales hammer bid"],
  [6,"Pickpocket Saint","chainmarket_4",168,368,13,54,"swipe alms"],
  [7,"Undertow Maiden","aqueduct_2y",248,784,14,58,"grasp breach tress"],
  [8,"Choir of Teeth","chapel_1m",440,768,21,76,"descant hymn chord"],
  [9,"Marrow Mason","ossuary_3h",312,368,19,79,"mallet build knuckle"],
  [10,"Bookworm","stacks_1r",312,368,19,68,"pages coil devour"],
  [11,"Ink Widow","stacks_25",456,768,13,67,"ink blot portrait"],
  [12,"Bellows Butcher","foundry_a6",1288,368,22,78,"inhale cleave furnace"],
  [13,"Glass Mother","lab_2s",248,368,17,79,"acid birth lance"],
  [14,"Horticulturist","conservatory_a9",1288,368,18,73,"shear seed uproot"],
  [15,"Thirteenth Hour","clock_sump",328,368,16,74,"minute chime rewind"],
  [16,"False Door","keep_95",1016,368,22,82,"tongue jaws crawl"],
  [17,"Sir Odran, the Divided","approach_4",312,368,35,137,"charge lance rear sever cavalry duel"],
  [18,"Cathedral Hound","chapel_15",968,368,52,172,"gallop toll prism brood crash bite"],
  [19,"The Last Procession","ossuary_3v",2072,304,73,98,"ram censer hand rise sceptre shield"],
  [20,"Throne Without a King","spire_9n",312,368,38,138,"hands blades kneel crown crush maw"],
  [21,"Carrion Falconer","woods_6",1104,320,14,69,"bolt release knife"],
  [22,"Nine-Nail Jack","woods_3",664,304,13,79,"nail wire kick"],
  [23,"Powder Penitent","barracks_b",360,368,18,67,"cannon grape recoil"],
  [24,"Rat King","oubliette_8t",1464,368,18,68,"vermin carpet swarm"],
  [25,"Red Seamstress","chainmarket_d",456,368,15,71,"needle stitch mend"],
  [26,"Keelborn","wharf_1",312,368,26,68,"anchor splinters breach"],
  [27,"Escape Artist","oubliette_8y",2248,368,16,62,"butt shackle scramble"],
  [28,"Leech Duelist","aqueduct_39",424,1168,14,68,"fence latch whip"],
  [29,"Moth Confessor","cloister_f",168,1168,18,82,"dust fold proboscis"],
  [30,"Quench Knight","foundry_68",632,368,23,89,"slag temper smash"],
  [31,"Apothecary's Mistake","lab_2b",312,368,19,68,"drip spray jet"],
  [32,"Librarian’s Hands","stacks_26",440,1168,21,63,"flick clap sigil"],
  [33,"Backward Man","mirrors_63",440,368,13,65,"reflection swap lunge"],
  [34,"Thornback Basilisk","conservatory_4v",248,368,28,54,"tail pods gaze"],
  [35,"Funeral Acrobat","clock_6z",328,368,16,80,"juggle bowl trapeze"],
  [36,"Starved Astronomer","observatory_7a",456,240,16,73,"lunar stars gravity"],
  [37,"The Siege Bride","ramparts_7v",456,240,28,148,"harpoon train volley hammer detonate whirl"],
  [38,"The Bell Diver","aqueduct_2w",312,368,36,169,"anchor pressure hose tentacle flood lash"],
  [39,"The Unburied Giant","approach_6",968,368,56,116,"curl flick palm rubble breath eye"],
  [40,"Maestro Malrec","mirrors_5o",1592,368,25,131,"fence drop summon strings flail curtain"],
];
const steel = new Set([3,4,5,9,12,15,16,17,18,19,20,23,26,30,36,37,38,39,40]);
const greens = new Set([1,7,13,14,21,24,31,34]);
export const procession=cast.map(([n,name,room,x,y,w,h,actions])=>{
  const id='procession_'+String(n).padStart(2,'0'),elite=(n-1)%20>=16,metal=steel.has(n);
  // a repainted kind (src/foes/procession_arts.js) adds its own moves to the drill, and what it wears and burns
  const art=ARTS[n],drill=[...actions.split(' '),...(art?.drill||[])],hp=elite?112+(n%4)*13:Math.round(10+h/7+w/3);
  return {n,id,atlas:'foe_'+id,name,room,x,y,w,h,drill,elite,hp,spawn:'place',areas:[],cloth:art?.cloth,flame:art?.flame,
    xp:elite?85:Math.round(hp*.6),gold:elite?[25,50]:[3,8],armour:true,touch:0,
    atk:elite?10:6+(n%3),def:metal?2:0,weak:metal?['crush']:['fire'],bloodless:metal,
    bits:metal?['#262c44','#8394b4','#c3d1e4','#d69d2e']:greens.has(n)?['#143543','#2a7076','#90d4be','#f7d564']:['#2a1630','#742746','#c995ff','#d3daee'],
    ...(art?.stats||{})};
});
const places=new Map(procession.filter(k=>!k.elite).map(k=>[k.room,k]));
export function placeProcession(r){
  const k=places.get(r.id);
  if(k)(r.spawns??=[]).push({kind:k.id,x:k.x,y:k.y});
}
