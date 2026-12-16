# Area brief: The Drowned Wharf (key `wharf`, Phobos district, lv 3, 6 rooms; it GIVES `ph_sluice`) — Tier S, 140 pieces
Library `tools/art/wharf/` (skeleton laid: GROUPS parallax 18, surfaces 22, plats 14, bgobj 10, scenery 48, large 7, extras 21).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the PHOBOS city rules), then this.

## What it is
The city's river quarter, low under the twelve-sided wall where the river comes in through a water-gate. When the great sluice was
shut the river backed up and half the wharf went under: warehouses lean in black silt to their first-floor sills, barges lie sunk
at their moorings with their decks awash, piles stand in rows out of still water, net-lofts and boat-sheds built from broken-up hulls
crowd the quay. Over it all turns (or should turn) THE GREAT SLUICE WHEEL that winds the sluice gate up on chains: opening it is what
this district gives (`ph_sluice`). Its boss, the Slough Hermit, is a hermit crab grown in the silt who wears a sunk barge's stern
(do not draw the boss or that stern). Who walks here: the drowned dead, river thieves, the Wharf's guard in FOREST GREEN.
Everything is WATER-WORKED TIMBER and TIDE: tarred, caulked, clenched, lashed, salted, barnacled, weeded, silted. Not stone
waterworks (that is the castle's Aqueduct), not a slum of silvered boards (the Rookeries), not a forest river (the Woods).
Dim and cold: the moon upper right on wet tar; warmth only in a few ship's lanterns and a tar-kettle fire.

## Palette (ENV / ZOMBIE / HERO only) and outline
Tar and wet timber: `ENV.bark`, `ENV.wood` 0..3 (tar black-brown; a wet tar sheen is a thin `ENV.cloud` 3..4 moon line on top edges);
bleached pile tops and old spars `ZOMBIE.ragB` / `ENV.wood` 4..5; weed `ENV.leaf`, `ENV.grass` 1..3, slime `ZOMBIE.flesh` 1..3;
barnacles, salt and shell `ZOMBIE.bone` (in 2..4 px clusters); silt `ENV.earth`, `ZOMBIE.dirt`; water `ENV.water`, `ENV.mist`, glints
`ENV.moon` in thin level lines; iron `ENV.iron` with `ZOMBIE.rust`; hemp rope and net `ZOMBIE.rag`, `ZOMBIE.ragB`; copper hull
sheathing `HERO.verdigris` (only on hull bottoms); the guard's forest green `ENV.grass` 2..4 on cloth only. Outline ink: `ENV.water[0]`
(night-water blue-black), or a piece's own darkest tone on its lit side (selective outline).

## Surface families it owns (22: walls 10, floors 7, ceilings 5, no stairs)
Walls: (1) **tarred clinker strakes**: hull planks overlapping downward, each strake's lower lap a dark line, rows of clench-nail
heads, oakum seams; (2) **hull-inside wall**: flush carvel planking crossed by curved ribs (frames) every 24..32 px, a beached
hull's inside used as a shed wall; (3) **pile row**: round driven piles shoulder to shoulder, a level tide line, weed beard and a
barnacle band below it, bleached tops above, rope lashings; (4) **timber crib**: squared logs in a log-crib, notched ends, rubble
fill showing between; (5) **fendered quay wall**: big tide-greened blocks with iron dog-bone cramps across the joints and vertical
oak fender timbers bolted on every 32 px (it is the fenders and cramps that make it the wharf's, not the blocks); (6) **net-hung
wall**: nets drying over pegs on a black wall, the meshes as sagging knot lattices in three tones, cork floats on the head-rope;
(7) **tabby render**: lime concrete packed with whole oyster shells, flaking to the shell; (8) **sluice-house framing**: heavy oak
posts, diagonal braces and iron knees and straps, plank infill; (9) **wrack curtain**: wet stone almost hidden under hanging
bladderwrack ribbons with their bladders; (10) **mussel-bed tide zone**: blue-black mussel clusters and barnacles in a band.
Floors (the walked ground in section, its top rows lit): (11) wharf decking in section (deal ends, spike heads, stringers, tar
seams, dark gaps); (12) black silt with shells and eel holes in level bands; (13) oyster-shell midden packed in silt; (14) a greased
slipway of longitudinal skids on rubble; (15) shingle, loose rounded stones of several sizes, wet tops; (16) drowned floorboards
under a level skin of standing water; (17) an eelgrass bank. Ceilings: (18) under the wharf: joists and deck from below with weed
beards; (19) an upturned hull's keel and ribs from inside; (20) net-loft rafters with nets and floats draped over them; (21)
sluice-house trusses with iron tie-rods; (22) patched old sailcloth roofing on spars.

## Ledges (14: about 10 held up, 4 on chains; chains `ENV.iron`)
Pier-head of tarred deal on a pile stub and knee braces; landing stage on two raking knees; net-loft gallery on joist ends; quay
coping with iron cleats (cleats below the walking line); a moored barge's gunwale and hatch coaming (the hull curving under);
crane catwalk of grating on an iron bracket; crib-top of squared logs; fish-crate stack top; mooring dolphin (piles bound with chain);
salvaged hull plank on iron hanging knees. On chains: a cargo pallet slung from a hoist; a gangplank slung on chains; the top of a
lifted sluice-gate leaf (iron-bound oak); a fish-basket rack.

## Parallax (18: about 12 opaque, 6 silhouettes)
Opaque: a drowned warehouse row leaning in silt to the first-floor sills; net-lofts along the quay; the sluice house's wall with
the wheel housing; the water-gate under the city wall (portcullis raised over still water); a boat-shed interior with a hull on
the stocks; the river wall with moorings and a sunk barge; a warehouse interior with hoists and bales; a closed fish-market arcade
of timber posts; a lock wall with a stair cut into it and chains; a salt store's barrel ranks; a ropewalk shed (long, low); the
inside of the sluice-gate tower. Silhouettes: masts and rigging of sunk ships against the moon; the city wall's river towers with
the castle far beyond; crane jibs and gantries; the far bank's roofs over still water; a forest of drowned piles in mist; the
great wheel's rim against the sky.

## Large background objects (10, monumental)
1 the GREAT SLUICE WHEEL in its stone gate-tower (a lifting wheel 240..300 across: iron tyre, oak spokes, a pawl and the gate chains
winding on its axle; not a mill wheel, no paddles); 2 a treadwheel dock crane (jib, the walking wheel, rope to a hook);
3 a drowned warehouse front leaning in the silt, hoist beam at the gable; 4 a tall tarred net-loft tower; 5 a river beacon tower
with a cold cresset; 6 the water-gate arch in the city wall, its portcullis raised; 7 a lock's mitre gate leaf with its balance
beam, seen side-on; 8 a ship in frame on the stocks in an open boat-shed; 9 the open-sided fish-market hall on posts; 10 a sunk
cog's bow rearing out of the silt (bow only; no barge stern).

## Large showpieces (7)
1 a capstan (drum with whelps, a pawl ring, four bars at belt height, a chain hawser round it); 2 the sluice paddle gear: an
iron rack bar rising out of a stone housing, a crank, a pinion and a pawl (the mechanism of `ph_sluice`); 3 a beached rowing boat
turned over on trestles as a shelter, with a hung net; 4 a fish-drying stage: stockfish on rails, eel pots stacked under it;
5 a moored barge, low, with a deckhouse, a hatch and a tiller (up to 220 wide); 6 the tide post: a tall gauge painted with marks
and a warning bell under a little gallows; 7 a wharf crane on a pivot post with a winch drum, a hook and a bale.

## Scenery motif pool (48: ~26 floor, ~11 wall, ~6 ceil, ~5 front)
Floor: cast-iron bollard; timber bollard with a rope wrap; hawser coil; stocked anchor leaning; crab pots (net on hoops); an eel
buck of slats; creels of fish; open salt-herring barrel; sea chest; block and tackle lying; boat-hook and gaff; harpoons in a rack
(points UP); tar kettle over a fire (flames); caulking bench with mallets and irons; rope-maker's hook wheel; gutting table at belt
height; salt sacks; water butt; a mud-sunk cart; oars and sculls in a rack (oar 110); a rudder leaning; net floats heaped (cork,
dull); a forest-green guard's lantern post. Wall: net with floats on pegs; tide-table board (illegible); small davit bracket with
a block; ship's lantern on a bracket (flames); mooring ring set in the wall; iron rungs; a wreck's carved name board; a string of
fish; oilskins on pegs; a forest-green pennant on a staff bracket; a cleat. Ceil: net with floats; block and tackle on a chain with
a hook; a hanging lantern; eels drying on a hung pole; rope coils on a hook. Front (<= 40 tall): wrack mound, rope end, shells and
stones, a crate corner, a mooring-chain loop.

## Extras (21)
Decals (~10): tide-line stain band; weed beard; barnacle crust; salt bloom; tar drip runs; rust run from a ring; mud splash;
guano streaks; a seep crack; wet footprints. Trims (~5): a fender board at the wall foot; quay coping end cap; a doorway frame of
ship's knees and a salvaged spar for its lintel (frame only); a net-loft gable bargeboard; a hull-plank skirting. Columns (~4): a
ship's mast reused as a column with iron bands; a pile column with its weed and barnacle bands; a cast-iron quay column; a stone
pier faced with fender timbers. Lights (2): a ship's lantern on a davit bracket; a tar-barrel beacon on a pole (flames).

## Scale (px)
Bollard 20..28; capstan drum 30..36, bars at 34..38; crab pot 14..18; hawser coil 10..14 high; anchor 40..60; oar 110; barrel 32..38;
creel 14..18; sea chest 18..22; gutting table top 34..38; boat (a 4 m skiff) 150 long, hull 22..26 high; barge deck 20..30 over the
water; warehouse ground storey 88..96, its door 72 x 42 (frame only); crane jib head 150..200; sluice wheel 240..300 across; mast
column up to 130.

## Do not repeat
The Aqueduct's tide-marked ashlar, voussoir rings, lime-crust travertine, weed-slick stone, sluice timber, channel flags and rusted
plate; the Rookeries' silvered board-and-batten, weatherboard, plank-deck walkways, rope bridges and washing lines; the Woods'
withy, river-silt bank with reeds, mill wheel, plank bridge deck and mill timber; the Barbican's winch drums; the generic
`assets/collections/wharf*` (recoloured ashlar, fish-scale roofs, green-banded planks, iron grilles, signposts with barrels).
