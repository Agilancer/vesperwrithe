# Every ordinary enemy, and how far it has come

Written by `docs/enemy_handoff/scripts/census.mjs`: do not edit it by hand, change `status.json` and run the script again.
"Stands" is how many are placed in all the rooms of the game together: the more, the more often the owner meets it.
Areas, easiest foes first: barbican, woods, gate, chainmarket, cinder, rookeries, wharf, boneyards, barracks, dukesrow, tanners, magesrise, approach, cloister, undercroft, chapel, stacks, lab, aqueduct, ossuary, armoury, conservatory, menagerie, mirrors, foundry, clock, observatory, ramparts, oubliette, keep, spire.

| State | Kinds |
|---|---|
| Done | 78 |
| Half finished, on a branch | 5 |
| To repaint again, back toward the original | 38 |
| Never remade | 264 |
| Never remade and in full armour: ask the owner first | 18 |
| Not yours: knights | 36 |
| Not yours: bosses of the Black Procession | 7 |

## 1. Half finished
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `chainback` | Chainback | razorbacks | 2 | chainmarket 1, wharf 1 |
| `procession_03` | Hanging Legionnaire | procession_03 | 1 | barbican 1 |
| `procession_05` | Iron Auctioneer | procession_05 | 1 | chainmarket 1 |
| `procession_06` | Pickpocket Saint | procession_06 | 1 | chainmarket 1 |
| `slagmane` | Slagmane | razorbacks | 1 | cinder 1 |

## 2. To repaint again
Remade once, before Opus 5.6, and drifted from the originals. Bring the original character back; the fight stays.

| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `emberadept` | Fire Adept | magi | 55 | magesrise 46, cinder 9 |
| `bloodacolyte` | Blood Acolyte | magi | 32 | tanners 16, dukesrow 16 |
| `blinker` | Blinker | magi | 30 | magesrise 24, dukesrow 3, chainmarket 3 |
| `bonewitch` | Bone-witch | magi | 29 | boneyards 24, tanners 5 |
| `scribe` | Glyph Scribe | casters | 29 | stacks 29 |
| `cultist` | Ember Cultist | casters | 26 | foundry 18, chapel 8, keep |
| `rimescholar` | Rime Scholar | casters | 19 | observatory 19 |
| `inquisitor` | Inquisitor | gaol | 15 | spire 14, oubliette 1 |
| `necromancer` | Necromancer | magi | 13 | boneyards 13 |
| `witch` | Broom Witch | casters | 12 | observatory 12 |
| `rimemagus` | Rime Magus | magi | 10 | magesrise 6, wharf 4 |
| `stormmagus` | Storm Magus | magi | 10 | magesrise 7, approach 3 |
| `astrologer` | Astrologer | casters | 9 | observatory 9, stacks |
| `illusionist` | Illusionist | casters | 9 | observatory 8, mirrors 1 |
| `alchemist` | Alchemist | casters | 8 | lab 6, foundry 2 |
| `augur` | Crow Augur | casters | 8 | observatory 8 |
| `stormcaller` | Stormcaller | casters | 8 | spire 7, observatory 1 |
| `wardweaver` | Ward-weaver | magi | 6 | magesrise 6 |
| `blindaugur` | Blind Augur | magi | 3 | magesrise 3 |
| `boltwarden` | Bolt Warden | gaol | 3 | keep 2, oubliette 1 |
| `thurifer` | Thurifer | casters | 3 | keep 3 |
| `doll` | Porcelain Doll | servants | 2 | mirrors 2 |
| `headsman` | Headsman | gaol | 2 | spire 1, oubliette 1 |
| `ballerina` | Music-Box Dancer | servants | 1 | mirrors 1 |
| `brander` | Brander | gaol | 1 | oubliette 1 |
| `brute` | Manacled Brute | gaol | 1 | oubliette 1 |
| `convict` | Chained Convict | gaol | 1 | oubliette 1 |
| `procession_04` | Gutter Bishop | procession_04 | 1 | rookeries 1 |
| `procession_07` | Undertow Maiden | procession_07 | 1 | aqueduct 1 |
| `procession_08` | Choir of Teeth | procession_08 | 1 | chapel 1 |
| `procession_09` | Marrow Mason | procession_09 | 1 | ossuary 1 |
| `procession_10` | Bookworm | procession_10 | 1 | stacks 1 |
| `starveling` | Starveling | gaol | 1 | oubliette 1 |
| `apprentice` | Apprentice | casters | 0 | not seen in any room |
| `dressform` | Dress Form | servants | 0 | not seen in any room |
| `haemomancer` | Haemomancer | casters | 0 | not seen in any room |
| `hexer` | Hexer | casters | 0 | not seen in any room |
| `lichpriest` | Lich Priest | casters | 0 | not seen in any room |

## 3. Never remade, family by family, the most met family first
### bones
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `knitbones` | Knitbones | bones | 60 | oubliette 34, ossuary 22, cloister 3, keep 1 |
| `bonearcher` | Bone Bowman | bones | 27 | cloister 27 |
| `bonespear` | Pike Ossuant | bones | 18 | armoury 18 |
| `bonecrawler` | Barrow Crawler | bones | 12 | ossuary 12 |
| `bonesabre` | Duellist Bones | bones | 8 | armoury 3, mirrors 3, keep 2 |
| `bonelobber` | Ossuary Pitcher | bones | 6 | ossuary 6 |
| `boneshield` | Pavise Bones | bones | 6 | ossuary 5, mirrors 1 |
| `bonecantor` | Bone Cantor | bones | 3 | ossuary 3 |
| `boneserpent` | Vertebral Wyrm | bones | 3 | ossuary 2, oubliette 1 |
| `bonegiant` | Barrow Giant | bones | 1 | ossuary 1 |
| `bonehound` | Ribcage Cur | bones | 1 | ossuary 1 |
| `bonepillar` | Skull Pillar | bones | 0 | not seen in any room |

### heads
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `chatterskull` | Chattering Skull | heads | 57 | ossuary 31, chapel 21, oubliette 5, cloister |
| `bellhead` | Bell-Head | heads | 27 | clock 14, spire 11, chapel 1, cloister 1 |
| `gazehead` | Cyclops Head | heads | 21 | observatory 21 |
| `rollingbust` | Marble Bust | heads | 15 | mirrors 9, cloister 6 |
| `gorgon` | Gorgon's Head | heads | 7 | chapel 4, spire 3 |
| `crownhead` | Dead King's Head | heads | 6 | spire 6 |
| `emberskull` | Burning Skull | heads | 6 | armoury 4, ossuary 2 |
| `spithead` | Bloated Head | heads | 1 | oubliette 1 |
| `janus` | Janus Head | heads | 0 | not seen in any room |
| `plaguebeak` | Plague Beak | heads | 0 | not seen in any room |
| `putto` | Gilded Putto | heads | 0 | not seen in any room |
| `wailmask` | Weeping Mask | heads | 0 | not seen in any room |

### slimes
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `inkblot` | Ink Blot | slimes | 35 | stacks 35 |
| `slime` | Cellar Slime | slimes | 33 | undercroft 24, oubliette 5, lab 4 |
| `quicksilver` | Quicksilver | slimes | 23 | lab 23 |
| `acidjelly` | Acid Jelly | slimes | 14 | lab 8, oubliette 6 |
| `bubbler` | Bubbling Ooze | slimes | 5 | lab 5 |
| `puddle` | Sump Puddle | slimes | 1 | aqueduct 1 |
| `tar` | Living Tar | slimes | 1 | oubliette 1, lab |
| `drip` | Vault Drip | slimes | 0 | not seen in any room |
| `eyeooze` | Gazing Ooze | slimes | 0 | not seen in any room |
| `gelcube` | Gel Cube | slimes | 0 | not seen in any room |
| `mold` | Rot Carpet | slimes | 0 | not seen in any room |
| `slag` | Slag Heap | slimes | 0 | not seen in any room |

### bats
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `duskbat` | Dusk Bat | bats | 37 | aqueduct 20, undercroft 9, ossuary 6, clock 2 |
| `crow` | Carrion Crow | bats | 32 | cloister 17, menagerie 15, woods |
| `cherub` | Stone Cherub | bats | 18 | cloister 9, mirrors 9, chapel |
| `flitter` | Belfry Flitter | bats | 12 | cloister 11, chapel 1 |
| `harpy` | Harpy | bats | 4 | observatory 3, menagerie 1, woods |
| `lanternbat` | Ember Bat | bats | 1 | foundry 1 |
| `gargoyle` | Gargoyle | bats | 0 | chapel |
| `grotesque` | Rainspout Grotesque | bats | 0 | not seen in any room |

### constructs
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `clocksoldier` | Clockwork Soldier | constructs | 29 | clock 29 |
| `clockowl` | Clockwork Owl | constructs | 22 | clock 22 |
| `gearspider` | Gear Spider | constructs | 21 | clock 18, foundry 3 |
| `coil` | Spark Coil | constructs | 14 | clock 10, foundry 3, lab 1 |
| `furnace` | Furnace Walker | constructs | 4 | foundry 3, armoury 1 |
| `bellauto` | Bell Automaton | constructs | 3 | clock 3 |
| `brassgolem` | Brass Golem | constructs | 3 | clock 3 |
| `claygolem` | Clay Golem | constructs | 3 | foundry 2, lab 1 |
| `pendulum` | Pendulum Walker | constructs | 1 | clock 1 |
| `sawcart` | Saw Cart | constructs | 1 | foundry 1 |
| `anvilhead` | Anvilhead | constructs | 0 | not seen in any room |
| `bombard` | Bombard | constructs | 0 | not seen in any room |
| `irongolem` | Iron Golem | constructs | 0 | not seen in any room |
| `turret` | Bolt Turret | constructs | 0 | not seen in any room |

### demons
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `gremlin` | Gremlin | demons | 39 | lab 22, foundry 13, clock 4 |
| `imp` | Imp | demons | 38 | lab 26, spire 8, foundry 4 |
| `retortimp` | Retort Imp | demons | 12 | foundry 8, lab 4 |
| `homunculus` | Homunculus | demons | 3 | lab 3 |
| `chainfiend` | Chain Fiend | demons | 1 | keep 1 |
| `temptress` | Temptress | demons | 1 | keep 1, spire |
| `biledemon` | Bile Demon | demons | 0 | not seen in any room |
| `firefiend` | Fire Fiend | demons | 0 | not seen in any room |
| `hellhound` | Hellhound | demons | 0 | not seen in any room |
| `hornbrute` | Horned Brute | demons | 0 | not seen in any room |
| `pitgargoyle` | Pit Gargoyle | demons | 0 | not seen in any room |

### mimics
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `chair` | Haunted Chair | mimics | 25 | mirrors 23, stacks 1, keep 1 |
| `folio` | Flying Folio | mimics | 22 | stacks 22, observatory, mirrors |
| `candelabrum` | Walking Candelabrum | mimics | 8 | chapel 6, keep 2 |
| `caseclock` | Longcase Clock | mimics | 8 | clock 5, mirrors 2, stacks 1 |
| `armoire` | Armoire | mimics | 6 | mirrors 4, keep 1, stacks 1 |
| `lectern` | Eagle Lectern | mimics | 6 | chapel 4, spire 2 |
| `weaponrack` | Weapon Rack | mimics | 6 | armoury 6 |
| `mirror` | Cheval Glass | mimics | 4 | mirrors 4 |
| `rug` | Creeping Rug | mimics | 1 | keep 1 |
| `chandelier` | Chandelier | mimics | 0 | not seen in any room |
| `chestmimic` | Chest Mimic | mimics | 0 | not seen in any room |
| `portrait` | Portrait of a Lord | mimics | 0 | not seen in any room |

### beasts
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `rat` | Larder Rat | beasts | 39 | undercroft 26, menagerie 10, road 2, oubliette 1, +1 more |
| `hound` | Gaunt Hound | beasts | 22 | undercroft 11, menagerie 11 |
| `boar` | Tusk Boar | beasts | 5 | menagerie 5, woods |
| `ape` | Cage Ape | beasts | 2 | conservatory 1, menagerie 1 |
| `cat` | Menagerie Leopard | beasts | 2 | conservatory 1, menagerie 1 |
| `bear` | Cave Bear | beasts | 1 | menagerie 1 |
| `mole` | Barrow Mole | beasts | 1 | conservatory 1 |
| `quillhog` | Quill Hog | beasts | 1 | menagerie 1 |
| `mastiff` | Chained Mastiff | beasts | 0 | not seen in any room |
| `ratking` | Rat King | beasts | 0 | undercroft |
| `twinhound` | Twin-Headed Dog | beasts | 0 | not seen in any room |

### spectres
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `chorister` | Ghost Chorister | spectres | 27 | chapel 23, spire 4 |
| `fettered` | Fettered Soul | spectres | 12 | oubliette 8, keep 3, ossuary 1 |
| `shade` | Drifting Shade | spectres | 10 | mirrors 5, chapel 5 |
| `lanternghost` | Lamplighter | spectres | 7 | oubliette 4, stacks 3 |
| `inkshade` | Phantom Scribe | spectres | 5 | stacks 5 |
| `shroud` | Winding Sheet | spectres | 4 | chapel 2, oubliette 2 |
| `banshee` | Keening Widow | spectres | 3 | spire 3 |
| `corpsecandle` | Corpse Candle | spectres | 2 | ossuary 2 |
| `waltzer` | Ballroom Shade | spectres | 1 | keep 1 |
| `wraith` | Scythe Wraith | spectres | 1 | oubliette 1 |
| `headless` | Headless Courtier | spectres | 0 | not seen in any room |

### insects
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `grub` | Carrion Grub | insects | 26 | undercroft 25, oubliette 1 |
| `spider` | Vault Spider | insects | 16 | conservatory 6, undercroft 5, ossuary 5 |
| `centipede` | Barrow Centipede | insects | 11 | conservatory 11 |
| `mantis` | Glasshouse Mantis | insects | 8 | conservatory 8 |
| `roller` | Roller Beetle | insects | 3 | conservatory 3 |
| `scorpion` | Ossuary Scorpion | insects | 3 | menagerie 2, ossuary 1 |
| `bombardier` | Bombardier Beetle | insects | 1 | conservatory 1 |
| `stag` | Stag Beetle | insects | 1 | conservatory 1 |
| `blowfly` | Blowfly | insects | 0 | not seen in any room |
| `locust` | Plague Locust | insects | 0 | not seen in any room |
| `rootmaw` | The Rootmaw | insects | 0 | not seen in any room |

### deep
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `gillwretch` | Gill-Wretch | deep | 27 | aqueduct 27 |
| `merrow` | Merrow Spearman | deep | 8 | aqueduct 8 |
| `lashtoad` | Lashtongue Toad | deep | 7 | conservatory 4, aqueduct 3 |
| `cistocto` | Cistern Octopus | deep | 3 | aqueduct 3 |
| `lamprey` | Lamprey Thing | deep | 3 | aqueduct 3 |
| `stormeel` | Storm Eel | deep | 3 | aqueduct 3 |
| `bosun` | Drowned Bosun | deep | 2 | aqueduct 2 |
| `sluicecrab` | Sluice Crab | deep | 2 | aqueduct 2 |
| `tidepriest` | Tide Priest | deep | 2 | aqueduct 2 |
| `angler` | Lure Angler | deep | 1 | aqueduct 1 |
| `bellhermit` | Bell Hermit | deep | 0 | not seen in any room |
| `bloat` | Bloat | deep | 0 | not seen in any room |

### citydead
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `plaguedead` | Plague-dead | citydead | 16 | tanners 16 |
| `drowned` | Drowned | citydead | 12 | wharf 12 |
| `risen` | Risen | citydead | 10 | boneyards 10 |
| `gravehound` | Grave-hound | citydead | 5 | boneyards 5 |
| `hanged` | Hanged Man | citydead | 0 | not seen in any room |

### portent
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `adderquill` | Adder Quill | portent2 | 1 | stacks 1 |
| `briarhart` | Briar Hart | portent4 | 1 | approach 1 |
| `charnelape` | Charnel Ape | portent7 | 1 | menagerie 1 |
| `choirdodo` | Choir Dodo | portent5 | 1 | chapel 1 |
| `clotrose` | Clot Rose | portent2 | 1 | conservatory 1 |
| `dirgeorgan` | Dirge Organ | portent7 | 1 | spire 1 |
| `eelsurgeon` | The Eel Surgeon | portent6 | 1 | lab 1 |
| `emberkite` | Char Kestrel | portent1 | 1 | foundry 1 |
| `fleamheron` | Fleam Heron | portent5 | 1 | tanners 1 |
| `gallowibis` | Gallows Ibis | portent5 | 1 | boneyards 1 |
| `gibbetmoon` | Gibbet Moon | portent3 | 1 | observatory 1 |
| `glacierabbot` | Abbot of Rime | portent7 | 1 | ramparts 1 |
| `inkray` | Ink Ray | portent1 | 1 | stacks 1 |
| `jackofclubs` | Knave of Thorns | portent6 | 1 | magesrise 1 |
| `kelpieflame` | Sailor’s Lantern | portent3 | 1 | aqueduct 1 |
| `keystrider` | Key Strider | portent5 | 1 | armoury 1 |
| `kingbolete` | King Bolete | portent2 | 1 | conservatory 1 |
| `mirelynx` | Fen Lynx | portent4 | 1 | wharf 1 |
| `molarfly` | Wisdom Fly | portent1 | 1 | lab 1 |
| `mothnun` | Luna Sister | portent6 | 1 | cloister 1 |
| `mourninglace` | Mourning Lace | portent3 | 1 | mirrors 1 |
| `mousquet` | The Rat Cadet | portent6 | 1 | barracks 1 |
| `oastfather` | Father Oast | portent7 | 1 | foundry 1 |
| `pailworm` | Well Wisher | portent2 | 1 | undercroft 1 |
| `pallsteed` | Pall Steed | portent4 | 1 | keep 1 |
| `pearlwidow` | Pearl Widow | portent3 | 1 | wharf 1 |
| `pinpriest` | Pin Priest | portent1 | 1 | chapel 1 |
| `rosaryfinch` | Rosary Finch | portent1 | 1 | cloister 1 |
| `saltbison` | Salt Bison | portent4 | 1 | aqueduct 1 |
| `sawhelix` | Saw Helix | portent0 | 1 | clock 1 |
| `scaldpot` | Madam Scald | portent0 | 1 | dukesrow 1 |
| `shiverbun` | Shiver Hare | portent0 | 1 | rookeries 1 |
| `squidcrown` | Calamari Regent | portent3 | 1 | oubliette 1 |
| `tripepipe` | Tripe Pipe | portent2 | 1 | tanners 1 |
| `velvetfan` | Velvet Fan | portent5 | 1 | dukesrow 1 |
| `yokewife` | The Yoke Wife | portent7 | 1 | dukesrow 1 |

### drakes
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `firenewt` | Fire Newt | drakes | 15 | foundry 14, conservatory 1 |
| `salamander` | Forge Salamander | drakes | 6 | foundry 6 |
| `wyvernling` | Wyvern Hatchling | drakes | 3 | ramparts 2, menagerie 1 |
| `lizardman` | Lizard Sentinel | drakes | 2 | foundry 1, menagerie 1 |
| `monitor` | Pit Monitor | drakes | 2 | menagerie 1, conservatory 1 |
| `chameleon` | Veil Chameleon | drakes | 1 | conservatory 1 |
| `cockatrice` | Cockatrice | drakes | 1 | menagerie 1 |
| `drakeshaman` | Ember Shaman | drakes | 1 | foundry 1 |
| `embertortoise` | Ember Tortoise | drakes | 1 | foundry 1 |
| `frillspitter` | Frill Spitter | drakes | 1 | conservatory 1 |
| `lizjavelin` | Lizard Javelineer | drakes | 1 | menagerie 1 |
| `basilisk` | Basilisk | drakes | 0 | not seen in any room |
| `cinderdrake` | Cinder Drake | drakes | 0 | not seen in any room |

### cutpurses
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `dockhook` | Dock-hook | cutpurses | 19 | wharf 19 |
| `bruiser` | Fence's Bruiser | cutpurses | 6 | wharf 3, rookeries 3 |
| `chainman` | Chain Duke's Slaver | cutpurses | 6 | chainmarket 6 |
| `garrotter` | Garrotter | cutpurses | 1 | tanners 1 |

### frost
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `icewraith` | Ice Wraith | frost | 4 | observatory 4 |
| `crystalspider` | Crystal Spider | frost | 3 | observatory 3 |
| `frostarcher` | Rime Archer | frost | 3 | observatory 3 |
| `frostmoth` | Frost Moth | frost | 3 | observatory 3 |
| `rimewolf` | Rime Wolf | frost | 3 | observatory 3 |
| `shardling` | Shardling | frost | 3 | observatory 3 |
| `sleetsprite` | Sleet Sprite | frost | 3 | observatory 3 |
| `starwisp` | Star Wisp | frost | 3 | observatory 3 |
| `astronomer` | Mad Astronomer | frost | 1 | observatory 1 |
| `auroraserpent` | Aurora Serpent | frost | 0 | not seen in any room |
| `comet` | Comet Head | frost | 0 | not seen in any room |
| `snowgolem` | Snow Golem | frost | 0 | not seen in any room |

### sky
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `stormharpy` | Storm Harpy | sky | 8 | ramparts 8 |
| `kiterider` | Kite Rider | sky | 7 | ramparts 7 |
| `dustdevil` | Dust Devil | sky | 3 | ramparts 3 |
| `falcon` | Tower Falcon | sky | 3 | observatory 3 |
| `belfryowl` | Belfry Owl | sky | 0 | not seen in any room |
| `carrioncrow` | Crow Flock | sky | 0 | not seen in any room |
| `cloudjelly` | Cloud Jelly | sky | 0 | not seen in any room |
| `raven` | Rampart Raven | sky | 0 | not seen in any room |
| `skylancer` | Sky Lancer | sky | 0 | not seen in any room |
| `stormherald` | Storm Herald | sky | 0 | not seen in any room |
| `stormspirit` | Storm Spirit | sky | 0 | not seen in any room |
| `windwraith` | Wind Wraith | sky | 0 | not seen in any room |

### plants
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `shroom` | Shambling Cap | plants | 6 | conservatory 3, undercroft 3, woods |
| `creeper` | Strangler Creeper | plants | 4 | conservatory 4 |
| `flytrap` | Iron Flytrap | plants | 0 | not seen in any room |
| `pitcher` | Pitcher Plant | plants | 0 | not seen in any room |
| `seedspitter` | Seed Gourd | plants | 0 | not seen in any room |
| `snapper` | Snapjaw Lily | plants | 0 | not seen in any room |
| `thornvine` | Thorn Lash | plants | 0 | not seen in any room |
| `treant` | Walking Yew | plants | 0 | woods, cloister, conservatory |

### vigil
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `bonevise` | Bone Vise | vigil_bonevise | 1 | ossuary 1 |
| `clamprelic` | Reliquary Crab | vigil_clamprelic | 1 | aqueduct 1 |
| `crookjaw` | Crookjaw | vigil_crookjaw | 1 | menagerie 1 |
| `gravewheel` | Gravewheel | vigil_gravewheel | 1 | boneyards 1 |
| `ironrook` | Iron Rook | vigil_ironrook | 1 | spire 1 |
| `lanternwyrm` | Lantern Wyrm | vigil_lanternwyrm | 1 | stacks 1 |
| `organmite` | Organ Mite | vigil_organmite | 1 | armoury 1 |
| `roselance` | Roselance | vigil_roselance | 1 | conservatory 1 |
| `starwarden` | Star Warden | vigil_starwarden | 1 | observatory 1 |
| `vesperwing` | Vesperwing | vigil_vesperwing | 1 | rookeries 1 |

### wake
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `brineclaw` | Brineclaw | wake3 | 1 | wharf 1 |
| `glasslung` | Glass Lung | wake3 | 1 | lab 1 |
| `gutspool` | Gutspool | wake0 | 1 | tanners 1 |
| `hivesexton` | Hive Sexton | wake2 | 1 | boneyards 1 |
| `jawjack` | Jawjack | wake0 | 1 | undercroft 1 |
| `pallchoir` | The Pall Choir | wake2 | 1 | boneyards 1 |
| `rackwalker` | Rackwalker | wake4 | 1 | tanners 1 |
| `rednotary` | The Red Notary | wake4 | 1 | cloister 1 |
| `tollhusk` | Toll Husk | wake1 | 1 | chapel 1 |
| `waxvicar` | The Wax Vicar | wake1 | 1 | chapel 1 |

### silk
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `thornling` | Thornling | silk | 4 | undercroft 4 |
| `vaultweaver` | Vaultweaver | silk | 3 | undercroft 3 |

### moonfang
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `duskrend` | Duskrend | moonfang | 3 | boneyards 1, stacks 1, rookeries 1 |
| `gorehide` | Gorehide | moonfang | 2 | undercroft 1, stacks 1 |
| `rimehowl` | Rimehowl | moonfang | 2 | stacks 1, chapel 1 |
| `ashback` | Ashback | moonfang | 0 | not seen in any room |
| `ashlycan` | Ashback Lycan | moonfang | 0 | not seen in any room |
| `greyfang` | Greyfang | moonfang | 0 | not seen in any room |
| `nightmane` | Nightmane | moonfang | 0 | not seen in any room |

### razorbacks
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `ironmaw` | Ironmaw | razorbacks | 2 | lab 2 |
| `ossuarch` | Ossuarch | razorbacks | 2 | chapel 2 |
| `rimeback` | Rimeback | razorbacks | 2 | rookeries 2 |

### hellbrood
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `hellcoil` | Hellcoil | hellbrood | 3 | chapel 1, stacks 1, lab 1 |
| `gallwing` | Gallwing | hellbrood | 0 | not seen in any room |

### carapace
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `ironsting` | Ironsting | carapace | 3 | lab 1, tanners 1, wharf 1 |

### procession
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `procession_26` | Keelborn (start afresh from the original: section 3 of the hand-off) | procession_26 | 1 | wharf 1 |
| `procession_29` | Moth Confessor | procession_29 | 1 | cloister 1 |
| `procession_34` | Thornback Basilisk | procession_34 | 1 | conservatory 1 |

### glutton
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `sumpglutton` | Sump Glutton | glutton | 1 | undercroft 1 |

### merfolk
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `grindylow` | Grindylow | merfolk | 0 | not seen in any room |
| `nix` | River Nix | merfolk | 0 | not seen in any room |
| `weirwarden` | Weir Warden | merfolk | 0 | not seen in any room |

### ghouls
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `lankghast` | Lank Ghast | ghouls | 0 | woods |
| `mireghoul` | Mire Ghoul | ghouls | 0 | woods |
| `rootgnawer` | Root-Gnawer | ghouls | 0 | woods |

### lords
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `lich` | Lich | lords | 0 | not seen in any room |

### lycans
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `moonhowler` | Moonhowler | lycans | 0 | not seen in any room |

### wisps
| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `woodwraith` | Wood Wraith | wisps | 0 | woods |

## 4. In full armour: ask the owner before touching one
The owner has forbidden all work on knights, and these look like knights (`docs/enemy_handoff/pictures/in_armour_ask_the_owner_first.png`).
If they say yes to some, take those out of `ask` in `status.json`.

| id | Name | Family file | Stands | Where |
|---|---|---|---|---|
| `risewarden` | Rise Warden | soldiery | 34 | magesrise 34 |
| `boneguard` | Ossuary Guard | soldiery | 18 | boneyards 18 |
| `sluiceguard` | Sluice Guard | soldiery | 14 | wharf 14 |
| `ironhalberd` | Iron Ward Halberdier | soldiery | 2 | barracks 2 |
| `ironsword` | Iron Ward Swordsman | soldiery | 2 | barracks 2 |
| `ashmantle` | Ash Mantle | vigil_ashmantle | 1 | foundry 1 |
| `candlemass` | Candlemas | vigil_candlemass | 1 | chapel 1 |
| `chimesplitter` | Chime Splitter | vigil_chimesplitter | 1 | clock 1 |
| `duellistduke` | Duellist Duke | lords | 1 | dukesrow 1 |
| `frostprior` | Rime Prior | vigil_frostprior | 1 | ramparts 1 |
| `gibbetkey` | Gibbet Key | vigil_gibbetkey | 1 | oubliette 1 |
| `gildedasp` | Gilded Asp | vigil_gildedasp | 1 | dukesrow 1 |
| `ironabbot` | The Iron Abbot | vigil_ironabbot | 1 | keep 1 |
| `ivoryhart` | Ivory Hart | vigil_ivoryhart | 1 | cloister 1 |
| `oxbell` | Ox of the Bell | vigil_oxbell | 1 | barracks 1 |
| `standardbearer` | Iron Ward Standard-bearer | lords | 1 | barracks 1 |
| `tidehook` | Keel Reaper | vigil_tidehook | 1 | wharf 1 |
| `veilrazor` | Veil Razor | vigil_veilrazor | 1 | mirrors 1 |

## 5. Done: leave alone
`watchman` Lantern Watchman · `bravo` Bravo · `redspear` Blood-red Spearman · `flagellant` Flagellant · `redbow` Blood-red Crossbowman · `redsword` Blood-red Swordsman · `snatcher` Cutpurse · `burnt` Burnt Walker · `knifeman` Knife-thrower · `moth` Pall Moth · `vampbat` Vampire Bat · `wasp` Spire Wasp · `pitchlobber` Pitch-thrower · `roofrunner` Roof-runner · `redhalberd` Blood-red Halberdier · `bramble` Tumble Bramble · `redshield` Blood-red Shield-bearer · `thistle` Thistledown · `wolf` Grey Wolf · `butler` Butler · `hangman` Hangman · `tick` Blood Tick · `turnkey` Turnkey · `footman` Clockwork Footman · `footpad` Gallows Footpad · `valet` Valet · `maid` Chambermaid · `candlepage` Candle Page · `batswarm` Bat Cloud · `gallowshade` Hanged Shade · `lycan` Gallowswood Lycan · `sergeant` Blood-red Sergeant · `sporepod` Puffball · `willowisp` Will-o'-Wisp · `ashrisen` Ash-risen · `poacher` Poacher · `wallarcher` Wall Archer · `brackenram` Bracken Ram · `broodmother` Brood Mother · `ironwidow` Iron Widow · `jester` Jester · `kilnbadger` Kiln Badger · `mandrake` Mandrake · `procession_01` Coffin Stag · `procession_02` Skinwalker · `procession_11` Ink Widow · `procession_12` Bellows Butcher · `procession_13` Glass Mother · `procession_14` Horticulturist · `procession_15` Thirteenth Hour · `procession_16` False Door · `procession_21` Carrion Falconer · `procession_22` Nine-Nail Jack · `procession_23` Powder Penitent · `procession_24` Rat King · `procession_25` Red Seamstress · `procession_27` Escape Artist · `procession_28` Leech Duelist · `procession_31` Apothecary's Mistake · `procession_32` Librarian’s Hands · `procession_33` Backward Man · `procession_35` Funeral Acrobat · `procession_36` Starved Astronomer · `puppethand` Puppeteer's Hand · `sablepike` Sable Pike · `screecher` Screech Bat · `stagreeve` The Horn Reeve · `thornreeve` Thorn Reeve · `tithepurse` Tithe Purse · `waylayer` Waylayer · `wickeft` Wick Eft · `hedgeknife` Hedge-Knife · `herald` Herald · `jackbox` Jack-in-the-Box · `lycanwhelp` Lycan Whelp · `marionette` Marionette · `pillory` Pilloried Wretch · `seamstress` Seamstress

Also done: the two common risen dead, Walker and Mourner. They are not in the kinds' table: atlas `zombie`, painter `tools/art/zombie.mjs`.

## 6. Not yours
**Knights** (finished, by another session): `halberdier` Halberdier · `squire` Squire · `crossbowman` Arbalest Knight · `shieldknight` Bulwark Knight · `javelineer` Javelineer · `bannerknight` Banner Knight · `axeknight` Axe Knight · `charnelknight` Charnel Knight · `hollowplate` Hollow Harness · `skullknight` Skull Knight · `bellwarden` Bell Warden · `flailknight` Flail Knight · `vesperguard` Vesperguard · `hellknight` Hell Knight · `knellwarden` Knellwarden · `pestwarden` Pestwarden · `twinregent` Twin Regent · `vowblade` Vowblade Knight · `censerknight` Censer Knight · `greatknight` Great Knight · `lancer` Lancer · `barnacleknight` Barnacle Knight · `barrowknight` Barrow Knight · `blackknight` The Black Knight · `cestusknight` Cestus Knight · `glacialknight` Glacier Knight · `greatbow` Greatbow Knight · `knightcaptain` Knight-Captain · `procession_30` Quench Knight · `pyrebrand` Pyrebrand · `rimeglaive` Rimeglaive · `chainchampion` Chain Duke's Champion · `executioner` Executioner Knight · `hammerknight` Hammer Knight · `hollowchamp` Hollow Champion · `procession_steed` Odran’s Charger

**Bosses** (another account): every lord in `docs/BOSS_HANDOFF.md`, among them `procession_18`, `procession_19`, `procession_20`, `procession_37`, `procession_38`, `procession_39`, `procession_40`.
