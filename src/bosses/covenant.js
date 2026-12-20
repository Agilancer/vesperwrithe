// The room key is the save contract. All times below are 60 Hz game ticks.
// Room, title, skeleton, stature, face span, shell, accent, light, limb, spell, health, attack, defence.
const designs = [
  ["cinder","Malphas, the Kiln Wyrm","wyrm",196,100,"iron","coal","fire","crescent","forge",176,11,2],
  ["road","Saint Thorn","knight",138,50,"bark","jade","soul","scythe","thicket",116,9,0],
  ["hall","Ysra of the Brass Choir","wing",164,52,"ink","gold","sun","claw","psalm",156,11,1],
  ["alpha","Glassfang","beast",145,74,"frost","bone","blue","claw","avalanche",252,14,3],
  ["rookeries","The Roof Eater","wing",152,68,"steel","bone","sun","claw","pluck",152,11,1],
  ["chainmarket","The Debt Collector","spider",145,68,"ink","bone","red","hook","tithe",170,11,2],
  ["wharf","Admiral Brine","coil",175,97,"copper","tide","blue","hook","ebb",170,10,2],
  ["tanners","Griswold, Hide Merchant","brute",177,69,"hide","red","fire","axe","split",181,12,1],
  ["boneyards","Vulture Saint","wing",178,77,"plum","bone","soul","claw","crypt",182,12,2],
  ["barracks","Marshal Onyx","brute",193,66,"steel","red","sun","hammer","march",215,12,3],
  ["magesrise","Irielle, Dream Thief","moth",188,61,"plum","pearl","violet","claw","dream",178,12,2],
  ["dukesrow","The Widow of Opals","royal",184,55,"tide","gold","jade","rapier","plume",193,13,2],
  ["approach","The Verdigris Asp","coil",182,78,"jade","gold","soul","hook","spiral",214,13,3],
  ["cloister","Orison of the Lake","angel",177,51,"pearl","blue","sun","glaive","canon",201,12,2],
  ["undercroft","The Leech Bishop","worm",141,74,"plum","red","rose","hook","siphon",190,12,1],
  ["chapel","Chimes at Midnight","bat",162,71,"ink","red","violet","claw","toll",221,12,2],
  ["stacks","The Last Hieroglyph","coil",174,66,"ink","gold","sun","hook","script",248,13,2],
  ["lab","Prismback","beast",126,62,"pearl","plum","rose","claw","prism",218,13,2],
  ["aqueduct","King of the Weir","beast",133,83,"bone","steel","blue","claw","flood",216,14,3],
  ["ossuary","The Saint Beneath","wyrm",208,94,"bone","ink","violet","crescent","charnel",237,14,3],
  ["armoury","The Black Reliquary","knight",178,48,"iron","red","blue","greatsword","echo",242,15,3],
  ["conservatory","Vesper Orchid","mantis",167,66,"jade","rose","rose","hook","pollen",205,13,2],
  ["menagerie","Mordant, the Horned","brute",178,73,"hide","gold","fire","axe","fault",243,14,3],
  ["mirrors","The False Bride","spider",153,54,"pearl","plum","blue","hook","lace",198,14,2],
  ["foundry","Gilded Goliath","beast",173,84,"copper","iron","fire","claw","steam",263,16,4],
  ["clock","The Twelfth Hour","mantis",162,64,"blue","gold","sun","hook","minute",246,16,3],
  ["observatory","The Blind Comet","moth",178,87,"plum","ink","sun","claw","comet",211,14,2],
  ["ramparts","Tempest Matriarch","wing",174,79,"blue","frost","blue","claw","gale",235,15,2],
  ["oubliette","Sister of Salt","worm",174,64,"tide","pearl","soul","hook","undertow",232,15,3],
  ["keep","The Hounds Below","hound",164,76,"ink","red","fire","claw","pack",260,16,3],
  ["spire","Velscour, Eclipse Incarnate","lord",226,69,"ink","plum","violet","greatsword","eclipse",347,18,4]
];
export const roster=designs.map(([area,name,type,H,size,shell,accent,light,hand,spell,hp,atk,def],index)=>
 ({area,name,type,H,size,shell,accent,light,hand,spell,hp,atk,def,index}));
