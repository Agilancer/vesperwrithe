# Castle Velscour: the full plan

The owner's brief: a castle about three times the size of Symphony of the Night, 20 areas, 100 enemies,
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
`src/castle.js` from a fixed seed: about 172 map cells each, 1,322 rooms and 3,215 cells in all. Each area's
first room (its vestibule) holds the gate that only the relic from the area before it opens, and each area
ends in a boss arena (portcullis shuts when the boss wakes) and a relic room.

| # | Area | Gate in | Relic or key found | Boss |
|---|------|---------|--------------------|------|
| 1 | The Vesper Road | | | The Sexton of the Vesper Road |
| 2 | The Grand Entrance | | Raven Step (double jump) | The Gatewarden |
| 3 | Marble Cloister | (the cloister walk off the hall gallery) | Slide | The Marble Warden |
| 4 | The Undercroft | slide tunnel | life vessel | The Larder Butcher |
| 5 | Royal Chapel | raven ledge | Black Iron Sigil (opens iron seals) | The Hollow Abbess |
| 6 | The Long Library | iron seal | Reading Glass (reveals false walls) | The Last Archivist |
| 7 | Alchemist's Laboratory | false wall | Mist Form (passes grates) | The Homunculus Choir |
| 8 | Drowned Aqueduct | grate | Tidebreath (swim) | The Sluice Leviathan |
| 9 | Ossuary Catacombs | flooded hall | Grave Dive (plunging strike, breaks floors) | The Bone Colossus |
| 10 | The Armoury | cracked floor | Wall Kick | The Twin Castellans |
| 11 | Thorn Conservatory | smooth shaft | Briar Grapple (pulled to iron rings) | Mother Nettle |
| 12 | The Menagerie | ring chasm | Wolf Stride (runs faster the longer he runs) | The Chimera |
| 13 | Gallery of Mirrors | crumbling bridge | Shade Step (dodge through spirit gates, unharmed) | The Reflection |
| 14 | The Foundry | spirit gate | Ember Ward (wade through molten floors) | The Forge Tyrant |
| 15 | Clockwork Tower | molten floor | Spire Leap (super jump) | The Pendulum Knight |
| 16 | Frozen Observatory | high hatch | Bat Wing (flap, then glide) | The Starless Seer |
| 17 | Outer Ramparts | open sky | Gaol key | The Rampart Wyvern |
| 18 | The Oubliette (every room dark) | gaol door | Soul Lantern (lights dark rooms) | The Gaoler |
| 19 | The Castle Keep | dark ward | (the keep opens on the Seneschal's fall) | The Black Seneschal |
| 20 | The Throne Spire | keep door | | **The Dark Lord Velscour** |

Still to do: the bosses are champion risen dead with a life bar, arena lock and adds, not yet their own
rigs and mechanics; the hundred enemy kinds (areas use the three risen dead, recoloured per area and scaled
with depth); per-area music; more warp stones (six areas have none yet); the gear tiers.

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
