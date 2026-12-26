// Every person's face is built the way Lord Straker's is (the owner's order, given three times; docs/ART_BIBLE.md, "Faces"). This looks for that face in the
// baked pictures: a dark brow over the eye, the white of the eye and the pupil before it, a nose that stands proud of the brow just under them, and a mouth under that.
//   node tools/check_faces.mjs [-v] [kind ...]
// Every kind of foe is in one of the three lists below: a person whose face can be seen, a person whose nose is covered (brow and eye alone are looked for), or
// one with no face to build (a helm, a mask, a hood, bone, a beast, a thing), or with the eyes bound over, which this cannot read (the Blind Augur: look at him). A new kind in none of them is a fault, so nobody forgets to ask. Must report 0 faults.
import fs from 'node:fs'; import { readPng } from './art/arealib/png.mjs'; import { KINDS, FAMILIES } from '../src/foes/index.js';
const list = (s) => s.trim().split(/\s+/);
const FACE = list(`convict turnkey flagellant brute boltwarden butler maid valet herald seamstress candlepage witch rimescholar stormcaller haemomancer apprentice footpad hedgeknife
  waylayer knifeman bravo chainman bruiser wardweaver stormmagus rimemagus blinker bonewitch bloodacolyte temptress astronomer harpy mothnun jackofclubs yokewife glacierabbot windwraith stormherald skylancer
  redspear redhalberd redsword redshield redbow sergeant wallarcher bellringer longlink shortlink copyist glazier ferryman other watchman pillory procession_05 procession_26`);
const COVERED = list('garrotter dockhook snatcher');
const NONE = list(`livingstair bonelobber knitbones bonespear bonearcher boneshield bonegiant bonecrawler bonecantor bonesabre bonehound bonepillar boneserpent shade banshee wraith hollowplate lanternghost headless chorister
  fettered waltzer shroud inkshade corpsecandle gorgon emberskull wailmask bellhead spithead chatterskull plaguebeak janus gazehead putto crownhead rollingbust headsman brander ironwidow hangman
  inquisitor starveling sumpglutton axeknight shieldknight halberdier lancer crossbowman squire javelineer greatknight flailknight hollowchamp executioner bannerknight bellwarden hammerknight
  knellwarden vesperguard vowblade twinregent pestwarden rimeglaive pyrebrand cestusknight censerknight barrowknight greatbow jester footman doll marionette ballerina dressform puppethand jackbox
  claygolem brassgolem irongolem anvilhead clocksoldier gearspider furnace turret bellauto bombard pendulum sawcart clockowl coil chestmimic folio chair armoire portrait candelabrum caseclock mirror rug
  weaponrack lectern chandelier cultist hexer alchemist astrologer lichpriest scribe thurifer illusionist augur duskbat flitter broodmother vampbat screecher lanternbat batswarm gargoyle grotesque
  cherub crow rat ratking hound wolf boar bear cat twinhound ape mole mastiff quillhog ironmaw chainback slagmane rimeback ossuarch hellcoil gallwing vaultweaver thornling ironsting gorehide rimehowl
  duskrend greyfang nightmane ashback ashlycan spider roller moth wasp mantis scorpion rootmaw centipede bombardier locust tick grub blowfly stag mandrake snapper thornvine treant sporepod pitcher
  bramble seedspitter flytrap creeper shroom thistle slime mold acidjelly tar bubbler drip puddle quicksilver slag gelcube inkblot eyeooze gillwretch merrow sluicecrab lashtoad bosun lamprey bloat
  bellhermit stormeel angler cistocto tidepriest barnacleknight lizardman lizjavelin drakeshaman salamander firenewt cinderdrake wyvernling basilisk monitor chameleon cockatrice frillspitter
  embertortoise imp hellknight hornbrute firefiend gremlin homunculus retortimp hellhound biledemon pitgargoyle chainfiend icewraith starwisp comet snowgolem frostarcher crystalspider rimewolf
  glacialknight sleetsprite frostmoth auroraserpent shardling raven carrioncrow falcon belfryowl stormharpy stormspirit kiterider dustdevil cloudjelly lycan moonhowler
  lycanwhelp mireghoul lankghast rootgnawer poacher nix weirwarden grindylow willowisp woodwraith gallowshade roofrunner pitchlobber emberadept necromancer blindaugur risen ashrisen plaguedead hanged
  burnt drowned charnelknight gravehound ironhalberd ironsword boneguard risewarden sluiceguard knightcaptain duellistduke standardbearer lich blackknight chainchampion skullknight jawjack
  gutspool waxvicar tollhusk hivesexton pallchoir brineclaw glasslung rednotary rackwalker tithepurse wickeft shiverbun scaldpot sawhelix pinpriest inkray emberkite molarfly rosaryfinch clotrose
  pailworm adderquill tripepipe kingbolete pearlwidow kelpieflame gibbetmoon mourninglace squidcrown briarhart kilnbadger mirelynx saltbison pallsteed fleamheron choirdodo keystrider velvetfan
  gallowibis mousquet eelsurgeon stagreeve oastfather dirgeorgan charnelape thornreeve sablepike oxbell vesperwing gibbetkey frostprior candlemass gildedasp tidehook ashmantle chimesplitter ivoryhart
  veilrazor ironabbot brackenram clamprelic lanternwyrm ironrook gravewheel organmite bonevise roselance crookjaw starwarden procession_01 procession_02 procession_03 procession_04 procession_06
  procession_07 procession_08 procession_09 procession_10 procession_11 procession_12 procession_13 procession_14 procession_15 procession_16 procession_21 procession_22 procession_23 procession_24
  procession_25 procession_27 procession_28 procession_29 procession_30 procession_31 procession_32 procession_33 procession_34 procession_35 procession_36 procession_steed kiteknight`);
const args = process.argv.slice(2), V = args.includes('-v'), only = args.filter((a) => a !== '-v'), A = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases, pics = {};
const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255), on = (c) => c >>> 24 > 0;
function faceIn(I, f, nose) {
  const g = (x, y) => (x < 0 || y < 0 || x >= f.w || y >= f.h ? 0 : I.get(f.x + x, f.y + y) >>> 0), dark = (x, y) => on(g(x, y)) && lum(g(x, y)) < 150;
  const all = [], front = (x, y) => { while (on(g(x + 1, y)) && lum(g(x + 1, y)) > 45) x++; return x; };   // how far the skin goes before the ink
  // a mouth: a pixel or two under the nose, inside the face, darker than what is over it and under it
  const mouth = (x, y, wide, fr) => { for (let j = 2; j <= 3 + 3 * wide; j++) for (let i = -2; x + i <= fr; i++) { const m = g(x + i, y + j), u = g(x + i, y + j - 1), d = g(x + i, y + j + 1); if (on(m) && on(u) && on(d) && lum(u) > 45 && lum(u) - lum(m) > 6 && lum(d) - lum(m) > 4 && lum(m) < 110) return true; } return false; };
  for (let y = 2; y < Math.min(f.h, 90); y++) for (let x = 2; x < f.w - 3; x++) {
    const w = g(x, y); if (!on(w) || lum(w) < 150) continue; const wide = lum(g(x + 1, y)) > 165 && lum(g(x + 2, y)) < 60 ? 2 : 1, e = g(x + wide, y);   // a giant's eye is two wide
    if (!on(e) || lum(w) - lum(e) < 60 || !dark(x, y - 1) || !dark(x + 1, y - 1) || !dark(x + wide, y - 1)) continue; const skin = (a, b) => on(g(a, b)) && lum(g(a, b)) > 55;
    if (!skin(x - 1, y) || lum(g(x - 1, y)) > Math.max(lum(w), 200) || !skin(x, y + 1) || !skin(x + wide, y + (wide > 1 ? 2 : 1))) continue; if (!nose) { all.push([x, y]); continue; }   // skin behind the white, and skin under it
    const lit = x + wide + (lum(g(x + wide + 1, y)) < 45 ? 0 : 1); if (lit === x + wide) continue; const fr = front(lit, y);
    for (let j = 1; j <= 4; j++) if (on(g(lit, y + j)) && lum(g(lit, y + j)) > 45 && front(lit, y + j) > fr && front(lit, y + j) - fr <= 2 * wide && fr - x < 7 * wide) { all.push([x, y, mouth(x, y, wide, fr) ? 1 : 0]); break; }
  }
  return all;
}
const out = [], ok = [];
for (const k of only.length ? only : Object.keys(KINDS)) {
  const lists = [FACE, COVERED, NONE].filter((l) => l.includes(k)).length; if (lists !== 1) { out.push(`${k}: ${lists ? 'in more than one list' : 'in no list: is it a person? (FACE, COVERED or NONE in tools/check_faces.mjs)'}`); continue; }
  if (NONE.includes(k)) continue; const f = FAMILIES[KINDS[k].family], a = A[f.atlas || 'foe_' + f.id], q = a && a.kinds && a.kinds[k]; if (!q) { out.push(k + ': no picture'); continue; }
  const I = pics[a.src] ||= readPng('assets/' + a.src), clip = ['idle', 'walk', 'move'].find((c) => q[c] && q[c].frames), fs2 = q[clip].frames.map((n) => a.frames[n]).filter(Boolean);
  const got = fs2.map((f) => faceIn(I, f, FACE.includes(k)).map((p) => [p[0] - f.ox, p[1] - f.oy, p[2]]));
  const still = (G) => G.flat().some((p) => G.filter((g) => g.some((r) => Math.abs(r[0] - p[0]) < 5 && Math.abs(r[1] - p[1]) < 5)).length * 2 >= fs2.length);   // in one place in half its frames, or it is a chance of the dress
  if (!still(got)) out.push(`${k}: no face built like his in ${clip}`); else if (FACE.includes(k) && !still(got.map((g) => g.filter((p) => p[2])))) out.push(`${k}: no mouth in ${clip} (is the bake's clean-up taking it for dirt?)`); else ok.push(k);
}
for (const l of [FACE, COVERED, NONE]) for (const k of l) if (!KINDS[k]) out.push(k + ': no such kind any more');
if (V) console.log('his face: ' + ok.join(' ')); for (const o of out) console.log(o); console.log(`${ok.length} people with his face, ${NONE.length} kinds with none to build, ${out.length} fault(s)`); process.exit(out.length ? 1 : 0);
