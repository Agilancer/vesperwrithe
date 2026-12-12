# Castle Velscour: the full plan

The owner's brief: a castle about three times the size of Symphony of the Night (since cut: each area is a quarter
of that, about 500 rooms over 1,000 screens, still bigger than SotN), 20 areas, 100 enemies,
16 unique boss fights, 800 pieces of gear (mostly weapons), a dozen or more abilities that gate a
non-linear map, and the Dark Lord Velscour in his throne room at the top of the tower above the keep.
The castle's full layout, its gates and its relics are built (see below); the bosses, enemies and gear land next.

## Order of work

1. **Engine for a whole castle** (next): ability flags and gates, save rooms, warp rooms, a merchant,
   sub-weapons and spells on mana, room transitions between many rooms, the castle map at full size
   (one cell per screen, discovered as you go, with save / warp marks and a completion percentage),
   bestiary and item ledger, boss framework (phases, tells, arena locks, life bar).
2. **Gear system**: weapons in classes (sword, great sword, katana, rapier, dagger, mace, axe, spear, whip,
   fist, thrown, rod, bow, gun-bow), armour, helms, capes, rings. About 250 hand-named pieces with their
   own icon and special property, expanded to 800 by material and enchantment tiers, every one with a drawn
   icon and, for weapons, its own blade sprite and smear.
3. **Areas in batches of three or four**, each batch with its enemies, bosses, music and abilities, each
   reviewed by the three critics before it merges.

## The twenty areas (built: layout, gates, relics, bosses' arenas)

Areas 1 and 2 and the Library are hand-made rooms in `src/rooms.js`; the Library is set deep in the Long
Library stacks (the deepest quarter of area 6), joined to them by its two side doors. Areas 3 to 20 are grown by
`src/castle.js` from a fixed seed: about 172 map cells each, some 1,300 rooms in all. Each area's first room (its
vestibule) holds the gate that keeps the area shut, and each area ends in a boss arena (the portcullis shuts when the
boss wakes) with a relic room beyond it.

**The castle is not a corridor.** Every relic opens two or three ways at once, and most of them are back in areas
already walked: the Grave Dive breaks floors in the Long Library (down to the Ossuary) and in the Laboratory (down to
the Armoury); the Spire Leap clears the vaults of the Long Library (up to the Observatory) and of the Menagerie (up to
the Ramparts); the Gaoler's Key opens the Oubliette from the Ossuary, the Undercroft and the Chapel. Eight passages
join neighbouring areas a second way (`PASSAGES`): some are another road in (the Gallery of Mirrors through a black
iron door in the Foundry, the Ramparts through a spirit gate in the Conservatory, the Observatory through a false wall
in the Clockwork Tower), the rest are ways home a later relic opens. Five relics lie partway into their area rather
than past its boss (`spot: 'mid'`), and that boss keeps a vessel instead. Every area has three secret rooms, each
behind a gate a relic from *later* in the order opens (or a ledge too high for anything but the Spire Leap or the
Bat Wing), so the castle pays for going back.

The order he can find things in, worked out by `castle.js` (`SPHERES`) and proved room by room by
`node tools/check_castle.mjs` (every room, relic and vessel reachable). Each sphere's relics open the next:

| Sphere | Areas that open (any order) | Relics found there |
|---|---|---|
| 0 | Marble Cloister, Royal Chapel | Slide (cloister, partway in), Black Iron Sigil (chapel) |
| 1 | The Undercroft, The Long Library | Grave Dive (undercroft), Reading Glass (library stacks, partway in) |
| 2 | Alchemist's Laboratory, The Armoury, Ossuary Catacombs | Mist Form (lab), Wall Kick (armoury, partway in), life vessel (ossuary) |
| 3 | Drowned Aqueduct, Thorn Conservatory | Tidebreath (aqueduct), Briar Grapple (conservatory, partway in) |
| 4 | The Foundry, Gallery of Mirrors, The Menagerie | Ember Ward, Shade Step, Wolf's Stride |
| 5 | Clockwork Tower, Frozen Observatory, Outer Ramparts | Spire Leap (clock, partway in), Bat Wing, the Gaoler's Key |
| 6 | The Oubliette (every room dark) | Soul Lantern |
| 7 | The Castle Keep | (the keep's door opens on the Seneschal's fall) |
| 8 | The Throne Spire | **The Dark Lord Velscour** |

| # | Area | Way in (gate, from) | Other ways in | Boss |
|---|------|---------|---|------|
| 1 | The Vesper Road | | | The Sexton of the Vesper Road |
| 2 | The Grand Entrance | | | The Gatewarden |
| 3 | Marble Cloister | the cloister walk off the hall gallery | a sealed door at the foot of the hall | The Marble Warden |
| 4 | The Undercroft | slide tunnel, cloister | | The Larder Butcher |
| 5 | Royal Chapel | raven ledge, cloister | | The Hollow Abbess |
| 6 | The Long Library | iron seal, chapel | | The Last Archivist |
| 7 | Alchemist's Laboratory | false wall, library stacks | | The Homunculus Choir |
| 8 | Drowned Aqueduct | grate, laboratory | grate, ossuary | The Sluice Leviathan |
| 9 | Ossuary Catacombs | cracked floor, library stacks | grate, aqueduct | The Bone Colossus |
| 10 | The Armoury | cracked floor, laboratory | spirit gate, foundry | The Twin Castellans |
| 11 | Thorn Conservatory | smooth shaft, armoury | spirit gate, ramparts | Mother Nettle |
| 12 | The Menagerie | ring chasm, armoury | | The Chimera |
| 13 | Gallery of Mirrors | crumbling bridge, menagerie | iron seal, foundry | The Reflection |
| 14 | The Foundry | flooded trough, aqueduct | iron seal, mirrors; spirit gate, armoury | The Forge Tyrant |
| 15 | Clockwork Tower | molten floor, conservatory | spirit gate, laboratory; false wall, observatory | The Pendulum Knight |
| 16 | Frozen Observatory | high hatch, library stacks | false wall, clockwork tower | The Starless Seer |
| 17 | Outer Ramparts | high hatch, menagerie | spirit gate, conservatory | The Rampart Wyvern |
| 18 | The Oubliette | gaol door, ossuary | gaol doors, undercroft and chapel | The Gaoler |
| 19 | The Castle Keep | dark ward, cloister | | The Black Seneschal |
| 20 | The Throne Spire | keep door | | **The Dark Lord Velscour** |

Backtracking is the spine: optional rooms behind later gates hold life and mana vessels, and chests hold arms.

## Enemies

One hundred kinds from about sixteen rig families (risen dead, skeletons, armoured knights, bats and
winged things, hounds, spectres, witches and casters, servants and puppets, slimes and molds, plants,
fish-men, constructs, insects and spiders, lizard and wyvern kin, demons, mimics and furniture), each
family animated once in full and varied by anatomy, kit, palette and behaviour, as the series itself does.

## Standing rules

* The art bible governs everything. Three veteran critics (pixel art, animation, character and enemy
  design) review every batch and it does not merge until all three pass it.
* Phones and Bluetooth controllers are first-class on every merge.
