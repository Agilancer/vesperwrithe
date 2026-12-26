# The Forty Portents

Each new monster has one fixed home, listed below. The standalone viewer uses the final sprite sheets and captured room backgrounds without loading a game save.

| Monster | Area | Room | Spawn in pixels | Weakness |
|---|---|---|---:|---|
| Tithe Purse | The Chainmarket | `chainmarket_c` | 312, 368 | slash |
| Wick Eft | The Cinder Quarter | `cinder_2` | 232, 368 | ice |
| Shiver Hare | The Rookeries | `rookeries_2` | 632, 368 | fire |
| Madam Scald | Dukes' Row | `dukesrow_b` | 424, 368 | crush |
| Saw Helix | Clockwork Tower | `clock_70` | 824, 368 | storm |
| Pin Priest | Royal Chapel | `chapel_1o` | 280, 314 | wind |
| Ink Ray | The Long Library | `stacks_1t` | 424, 714 | fire |
| Char Kestrel | The Foundry | `foundry_6f` | 216, 314 | ice |
| Wisdom Fly | Alchemist's Laboratory | `lab_2d` | 488, 314 | crush |
| Rosary Finch | Marble Cloister | `cloister_3` | 568, 314 | storm |
| Clot Rose | Thorn Conservatory | `conservatory_4o` | 920, 368 | fire |
| Well Wisher | The Undercroft | `undercroft_y` | 248, 1168 | storm |
| Adder Quill | The Long Library | `stacks_20` | 936, 368 | fire |
| Tripe Pipe | Tanners' Steps | `tanners_2` | 872, 320 | holy |
| King Bolete | Thorn Conservatory | `conservatory_4s` | 504, 368 | slash |
| Pearl Widow | The Drowned Wharf | `wharf_a` | 1480, 314 | crush |
| Sailor’s Lantern | Drowned Aqueduct | `aqueduct_3a` | 760, 314 | ice |
| Gibbet Moon | Frozen Observatory | `observatory_7g` | 696, 314 | holy |
| Mourning Lace | Gallery of Mirrors | `mirrors_5z` | 2664, 314 | fire |
| Calamari Regent | The Oubliette | `oubliette_8x` | 488, 314 | storm |
| Briar Hart | The Castle Approach | `approach_5` | 552, 368 | fire |
| Kiln Badger | The Cinder Quarter | `cinder_5` | 328, 272 | ice |
| Fen Lynx | The Drowned Wharf | `wharf_2` | 600, 368 | storm |
| Salt Bison | Drowned Aqueduct | `aqueduct_31` | 488, 368 | crush |
| Pall Steed | The Castle Keep | `keep_9d` | 744, 368 | holy |
| Fleam Heron | Tanners' Steps | `tanners_9` | 392, 288 | storm |
| Choir Dodo | Royal Chapel | `chapel_1c` | 216, 1168 | wind |
| Key Strider | The Armoury | `armoury_49` | 568, 368 | crush |
| Velvet Fan | Dukes' Row | `dukesrow_c` | 216, 368 | fire |
| Gallows Ibis | The Bone Yards | `boneyards_7` | 1112, 368 | holy |
| The Rat Cadet | Barracks Ward | `barracks_6` | 712, 368 | fire |
| Luna Sister | Marble Cloister | `cloister_a` | 2808, 368 | wind |
| The Eel Surgeon | Alchemist's Laboratory | `lab_2q` | 264, 1168 | storm |
| The Horn Reeve | The Barbican | `barbican_5` | 392, 368 | holy |
| Knave of Thorns | Mages' Rise | `magesrise_4` | 664, 368 | slash |
| Father Oast | The Foundry | `foundry_6g` | 792, 368 | ice |
| The Yoke Wife | Dukes' Row | `dukesrow_e` | 216, 368 | fire |
| Dirge Organ | The Throne Spire | `spire_9u` | 584, 368 | storm |
| Charnel Ape | The Menagerie | `menagerie_55` | 1240, 368 | holy |
| Abbot of Rime | Outer Ramparts | `ramparts_7y` | 760, 768 | fire |

## Art and animation

The reference is Straker’s 24 × 64 idle frame. His head spans about 10 × 12 pixels without the bun. The hip stands at 32.19 px, the neck at 48.18, and the shoulders are 9.79 apart. The torso measures 16, arms 8.5 + 7.5 and legs 15.5 + 15. A fist is 4 × 4 and a boot about 9 × 4. The human hunters vary the underlying build. Extra height from ears, antlers, wings and chimneys stays outside the damage core.

The painters in `tools/art/foes/portents/` render local contours, indexed masks and joint chains onto the game grid. Each group of five has its own lazy atlas. The eight entry points run through the regular pack baker, including the final relief pass. Body, contact and shot coordinates are relative to the mirrored foot or flight origin. Walking advances with the planted contact. The five fixed predators stay rooted. Charged attacks can be interrupted and release their attack token on interruption, recovery or death.

The roster and controller are in `src/foes/portents.js`. Room positions in `src/portent_sites.js` are added after garrison generation and before room edits. The new kinds are excluded from random selection. Existing bosses, old clip timings and existing spawn lists are preserved.

## Rebuild and check

Run from the game root. The check goes through the bake itself (`tools/_asbaked.mjs`) and compares pixels, so any Node will do for it.

```sh
node tools/bake_packs.mjs foe_portent
node tools/check_portents.mjs
```

The check compares the shipped pages and metadata to a fresh bake. It also checks palette membership, room placement, frame bounds, ground contacts, projectile references and the standing target at each integer melee distance. A different PNG encoder can change the binary comparison.
