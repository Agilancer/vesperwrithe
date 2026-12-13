# Area brief: The Castle Keep (id `keep`, castle area 19)

Library: `tools/art/keep/`. Read `docs/briefs/area-art-builders.md` first (contract, kits, scale table, makes-sense rules, work loop).

## What the Keep is
The castle's inner fortress: the halls where its lesser lords held court, planned their wars and hung their kills, and above
them the Seneschal's offices. It is the last area before the Throne Spire. Boss: **the Three Heralds, then the Black Seneschal**
(heralds in gules/red, vert/green and sable/black liveries; a clarion, a banner-lance, a halberd; the Seneschal's rod of office has
a bell that kindles). Its ward is shut with a dark door; once inside the halls are warm and lit, gold and candle against deep
plum shadow, and sinister underneath: the household is infernal (hell knights, horned brutes, temptresses, hellhounds, pit
gargoyles, chain fiends, imps, chained mastiffs, bone soldiers in pavise and bow, the barrow giant). Think a great fortified palace
of a damned court: heraldry, carved oak, black iron, wine-coloured cloth, gilt gone dark, gargoyle corbels, chains used as
ornament, horn and antler, hunting trophies of things that were never deer.

## Look (palette and light)
From `tools/art/tiles.mjs` `TH.keep` and `tools/art/deco/keep.mjs`: **E.hall** (candle-warm hall stone, plum-brown to tan, the main
masonry), **E.carpet** (oxblood to rose-red: runners, hangings), **E.gold** (gilt, trim, bell devices, used with restraint),
**E.iron** (black iron: gates, fittings, chandeliers), **E.wood** (oak: carved screens, furniture, beams), E.stone / E.deep for
cooler far stone, Z.bone for antlers and skulls, HERO.steel for armour, E.glass / glassR / glassG for heraldic windows,
E.flame for flames. Light from the upper right; candles and braziers are the warm accents; back layers cooler and darker than
anything you can touch. The castle's back wall is in 8 px courses.

## Already in the game (do NOT duplicate; 23 props in `deco/keep.mjs`)
throne, armour (stand), warTable, furled (standards in a cask), bench, candleStand, lectern, cask, pavise, chess, feast,
tapestry, stag (mounted head), wolf (mounted head), trophy, lord (a lord's portrait/effigy), sconce, pennant, wheel, banner, lantern,
rushes, goblet. Keep tileset frames: fill, back, edges, ledges (plain), stairs, doors, columns, 6 features (brazier, a heraldic
banner on its standard, and others). New pieces must be clearly different.

## Content plan (so the six groups do not collide; each builder picks within its groups)
* **Parallax (30)**: opaque back-walls and silhouettes of the inner fortress: arcaded great-hall walls with high windows and
  hung banners, hammer-beam roofs over the hall, minstrels' gallery fronts, panelled oak wainscot with portraits, tall heraldic
  glass in tracery, a screens passage, buttress and gargoyle-corbel friezes, chimney-breast and hooded-fireplace walls, a long
  hall of pillars, timber galleries, stair-turret walls, far murder-hole battlements, hanging chandelier rows, a clerestory
  against a night sky, tapestried walls (hunt, siege, coronation), the kitchens' arched ovens, the buttery's rack walls, a roof
  of beams with hanging iron lamps, silhouette bands (far towers and the spire's black needle with a red glow, keep rooflines,
  gargoyle rows against the sky, a far curtain wall with torches, a flight of rooks?). Mix roles: at least 8 silhouettes (alpha
  above), the rest opaque walls resting on the floor line; vary heights 160..256.
* **Surfaces (30)**: 10 walls (hall ashlar in 8 px courses, panelled oak, tapestry-hung stone, stone with painted heraldic
  frieze, carved linenfold, red-lacquer panels, black-iron-banded stone, limewashed plaster with damp, rough keep rubble,
  marble-veined), 8 floors (checked marble, red-carpet runner on boards, parquet, flagstones with straw, tile in a heraldic
  pattern, black-and-gold inlay, worn slabs, rush-strewn boards), 5 ceilings (coffered oak with bosses, ribbed vault with
  painted ribs, beamed, plaster with gilt stars, black timber and plaster), 7 stairs (stone with a runner, spiral-stair treads,
  carved oak, iron-nosed, worn marble, painted risers, a ramp of boards).
* **Plats (30)** ledges the hero walks on: a carved oak balcony rail-walk, a minstrels' gallery front, a stone corbelled shelf,
  a hung chandelier ring-deck on chains, a table-top (long feast table), a dais edge, a sideboard top, a stack of ledger chests,
  a lectern row, a canopy-bed frame top, an iron-banded beam, a carved bracket shelf, a heraldic shield ledge, a stair-turret
  landing slab, a pew-back row, a trestle-and-board, a stag-antler rack (antlers up!), a kettle-hook beam, a gilt cornice
  ledge, a tilting oak plank on chains, a stone gargoyle ledge, a mantel shelf, etc. Walking lines are quiet (oak, stone, black
  iron); keep gold and red off the walking row itself.
* **bgobj (30)** monumental: a great hall's high table and dais with the throne-chair arch, a colossal hooded fireplace with a
  carved overmantel, the great chandelier (iron ring wheel with candles on chains), an organ? (no: a gallery of pipes is the
  chapel's), a heraldic glass window of three lancets, a double-height tapestry of a hunt/siege, a spiral stair tower in section,
  a portcullis and gatehouse arch, a clock? (the Clockwork Tower owns clocks: no), a huge shield-and-lions wall, a gargoyle-
  corbelled arcade, a staircase of state, a screens passage with a minstrels' gallery over it, a vast banner wall of the
  household, a great bell (the castle's device) in a timber frame, a stag-head trophy wall, a war-council map table of a whole
  campaign (large), a siege model, a long hall table with a feast laid, a great black iron door, the Seneschal's lectern and
  ledger-wall, a wheel of keys, a monumental hell-hound statue pair, etc.
* **Large (FIVE showpieces, not 50)**: choose the five best of these (or better ones of your own), each a centrepiece at 1.5 to 3.5 Strakers with the most detail in the library; suggested five: the canopied state bed with its curtains, the great hooded hearth with spit and cauldron, the long refectory table laid for a feast with its benches, the carved oak screen under a minstrels' gallery, and the war table with a model siege and map chest. Ideas for the field (only five are built): furniture to small structures (1 to 3.5 Strakers): a canopied bed, a great bed-curtain, a wardrobe, a carved
  sideboard with plate, a high-backed settle, a long refectory table, a hooded hearth with spit and cauldron, a kitchen
  range, a bread oven, a larder with hanging game, a wine rack wall, a ledger desk with pigeonholes, a map chest, a model
  siege on a table, a falconer's perch and mews, a hound kennel with chains, a minstrels' dais with instruments, a heraldic
  display (shield wall), a pillory and stocks for the court? (the Oubliette owns torture), a judgement seat, a screen of
  carved oak, a clock? (no), a stair landing with newel and balusters, a spiral-stair newel, a gatehouse winch, a murder-hole
  gallery, a great candelabrum, a scriptorium lectern, a gargoyle fountain? (no water: dry basin), etc.
* **Scenery (50)** hand-scale pieces on the floor, wall or hung from the vault: goblets and flagons on a tray, a candelabra,
  a snuffer on a stand, a falcon hood on a perch, a hawk's glove on a peg, antlers, a boar's head plaque, a horn and baldric,
  a clarion (trumpet) on pegs, a hunting-horn rack, a dog bowl and a bone, a chessboard stand, dice and a cup, a hearth set (tongs,
  poker, bellows), a firewood stack, a log basket, a footstool, a cushion on a settle, a quill-and-ink stand, a rolled charter in
  a rack, a sealing-wax stove, a keyring on a hook, a wine jug on a cask, a spit-turner's wheel, a salt cellar plate, a platter
  of a roast (not appetising to dwell on), napery on a rail, a coat of arms plaque, a chain of office on a stand, a rod of office
  (the Seneschal's, bell-topped) in a stand, a pair of boots by a fire, a gauntlet on a table, a helm on a peg, a hand mirror?, a
  hanging iron lamp, a wall torch in a bracket (wrapped pitch head, NOT a candle), a drum, a lute on a hook, a viol,
  small gargoyle corbels, a bell pull, a pennon, etc. At least 8 wall pieces and 6 hung pieces; a few low `front` pieces
  (at most 40 px).

## The bell
The castle's device is a bell: let it appear on a few banners, a rod head, a brazier or corbel, as in `deco/keep.mjs`.

## Dark tone
The Keep is lit (candle/brazier warm light against plum shadow). Keep contrast high enough that silhouettes read on a 360 px tall
screen on a phone.
