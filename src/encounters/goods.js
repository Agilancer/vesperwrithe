// What the rooms' own pictures have in them that he can get up on: coaches, cages, casks and chests, tables, tombs. [x0, x1, y] in tiles, a lid's own row; he passes before them and
// comes up through them as through any one-way ledge, and drops through with DOWN + jump. The painter draws each to these very tiles (its lid flat, on the row): change one, change both.
// What stands IN the way is not here: that is `K.own(...)` in its room's line in the book.
export const GOODS = {
  dukesrow_6: [[32, 38, 19], [120, 126, 19]],                    // two coaches, packed
  menagerie_55: [[100, 102, 46], [103, 111, 42]],                // a cage wagon, and two bales to climb it by
  menagerie_ca: [[16, 24, 17], [25, 27, 21]],                    // the last wagon
  menagerie_5g: [[91, 102, 46], [94, 99, 44]],                   // the beasts' fodder
  menagerie_5e: [[18, 23, 46]],
  boneyards_2: [[35, 40, 20]], boneyards_6: [[68, 73, 14]],   // chest tombs
  keep_95: [[38, 51, 21]], keep_9c: [[92, 104, 43]], keep_9e: [[26, 34, 46]],               // the long tables
  barracks_7: [[9, 19, 19]],                       // the high table in the mess
  stacks_23: [[94, 100, 45]], stacks_1y: [[27, 33, 20]],         // plan chests
  clock_77: [[137, 145, 21], [41, 44, 21], [42, 43, 19]], clock_74: [[70, 75, 20], [28, 35, 21]],
  observatory_7d: [[13, 18, 45]],
  foundry_6k: [[4, 11, 46]], foundry_a6: [[44, 49, 21]],
  ramparts_86: [[4, 7, 21], [5, 6, 19]], ramparts_d7: [[32, 35, 21]],                       // crates of bolts; the pay's
  mirrors_64: [[16, 23, 21]], conservatory_4s: [[42, 48, 21]], conservatory_4u: [[62, 69, 21], [38, 45, 19]],
  chainmarket_2: [[148, 152, 44]], chainmarket_6: [[30, 34, 19]],                           // bales of cloth
};
