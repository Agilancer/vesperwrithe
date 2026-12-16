# Area brief: Ossuary Catacombs (key `ossuary`, castle area 9, sphere 2; life vessel; boss the Bone Colossus) — Tier M, 170 pieces
Library `tools/art/ossuary/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the CASTLE rules: 8 px courses, the bell device), then this.

## What it is
The castle's catacombs, reached through a cracked floor of the Long Library and a grate from the Drowned Aqueduct, with gaol doors
on to the Oubliette. Galleries are cut by pick into soft golden-brown TUFA; their walls are pierced by tiers of LOCULI (burial
niches, sealed with tiles and lettered slabs, many broken open), with ARCOSOLIA (arched tomb niches) at the turnings and small lamp
niches black with soot. Deeper in, the castle's monks rebuilt the dead into architecture: walls of stacked long-bone ENDS banded with
rows of skulls, garlands of vertebrae, bone chandeliers, coats of arms laid in bone, a bone chapel. Pilgrims scratched their names in
the plaster; faded frescoes of vines and doves flake off the vaults; light shafts (lucernaria) drop moonlight down from far above.
The Bone Colossus is its boss (do not draw it). Warm oil-lamp light in niches and the cold shaft-light from above, nothing else.
Not the Bone Yards (open-air flint, earth and yew), not the Oubliette (cell brick, bone mortar, black iron).

## Palette (ENV / ZOMBIE / HERO only) and outline
Tufa `ZOMBIE.fleshC`, `ZOMBIE.dirt`, `ENV.lampstone` (golden-brown, pick marks in darker bands); bone `ZOMBIE.bone` (ivory crowns,
plum hollows: the darkest bone steps are the sockets and gaps); soot `ENV.deep`; fresco ochre and faded red `ZOMBIE.ragB`,
`ENV.carpet` 0..2; plaster `ENV.limeH`; tiles of the loculi `ZOMBIE.rust`, `ENV.firestone` 1..3; oil lamps `ZOMBIE.boot` / clay with
`ENV.flame` only at the wick; shaft light `ENV.moon` in thin bands. Outline ink `ZOMBIE.dirt[0]`.

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **pick-tooled tufa**: diagonal pick strokes in bands, soft rounded arrises; (2) **loculi tiers**: rows of niches sealed
with tiles and lettered slabs, a few open showing a dark slot (128); (3) **arcosolium run**: arched tomb niches with a sarcophagus
front under each; (4) **bone-end coursing**: the knuckle ends of long bones stacked in courses (round ends, shadowed gaps);
(5) **skull band**: one row of skulls between bone-end courses (128 so no skull repeats as a stamp); (6) **vertebra garlands**: swags
of small bones and vertebrae on a rendered wall; (7) **faded fresco**: vine scrolls and doves on flaking plaster over tufa;
(8) **lamp-niche wall**: rows of small soot-black niches; (9) **pilgrim plaster**: tufa patched with plaster covered in scratched
names and crosses; (10) **stacked stone ossuaries**: lidded stone bone-boxes stacked as a wall; (11) **collapsed spoil**: a fall of
tufa blocks and rubble. Floors (the ground in section): (12) worn tufa with a foot-channel; (13) formae: floor graves under slabs;
(14) bone-meal dust and grit; (15) knucklebone paving (bones set on end like setts); (16) broken tile and mortar with lamp drips;
(17) a seep floor under a thin level skin of water; (18) tufa steps' mass in section; (19) rubble of a fall. Ceilings: (20) tufa
barrel with pick marks; (21) a vault ribbed with real ribs; (22) a soot-blackened lamp ceiling; (23) a lucernarium shaft with moonlight;
(24) a fresco vault of faded stars; (25) a bone-rosette coffered vault.

## Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron`)
A loculus tier's lip; an arcosolium's sarcophagus lid; a tufa shelf left in the cut; a bone-end cornice; a stone ossuary stack top;
a skull-band cornice; a pilgrim's stair landing cut in the rock; a fallen-block step; a lamp-niche shelf run; a bone chapel balcony
on bone corbels; a timber shoring deck; a sarcophagus row top; a broken arch's springing. On chains: a bone chandelier's ring (its
top a platform); a coffin-lowering board; a hung bier; a lamp gantry; a cage of bones (an ossuary basket).

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: a long gallery of loculi receding in tiers; a crossing of four galleries with arcosolia; the bone chapel's nave; a skull-and-
bone wall with a coat of arms in bone; a fresco gallery; a lamp-lit niche corridor; a collapsed gallery; a flooded gallery with the
Aqueduct's grate; the ossuary store of stone boxes; a stair gallery cut down through the tufa; a pilgrims' chapel; a gallery shored
with timber. Silhouettes (alpha over a lighter far dark or a shaft of moonlight): a lucernarium shaft with dust; arches receding into
black; bone chandeliers hanging in a far vault; a far bell-cote of bone over a chapel arch; skull pyramids in a far niche; columns of a
far crypt; tufa pillars left standing; a high grate with the moon.

## Large background objects (13, monumental)
1 the bone chapel's altar wall with a great bone chandelier; 2 a coat of arms of the castle laid in bone, with the BELL at its heart
(the bell device); 3 a skull pyramid in an apse; 4 a three-tier arcosolium chapel front; 5 a lucernarium shaft with a stair spiralling
up the wall (flat); 6 a monumental sarcophagus on lions' feet under an arch; 7 a bone-and-tufa portal (frame only); 8 a collapsed
crossing with a fallen column; 9 a pilgrims' shrine with ex-voto plaques; 10 the ossuary store's shelf wall; 11 a well of bones
(a round shaft kerb with a windlass); 12 a fresco apse of vines and doves; 13 a bone bell-cote (a frame of long bones with a bronze
bell).

## Large showpieces (9)
1 a bone chandelier (a ring of long bones and skulls with lamp cups, flames) hung on its chain; 2 a sarcophagus with a carved front;
3 a monstrance-shaped reliquary of bone (dull, not gold) on a stand; 4 a sexton's bell frame with the bell rope; 5 a stack of stone
ossuaries with a lid off; 6 an arcosolium with its fresco lunette; 7 a skull rack with lettered skulls; 8 a timber shoring frame
holding up a cracked vault with a lamp; 9 a catacomb digger's spoil cart with pick and basket.

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: clay oil lamps on a stand (flames at the wick, never a pale cylinder); amphorae of oil; a lidded stone ossuary; skull heaps
(few, dull); a sexton's lantern; a broken sarcophagus lid; a votive table; ex-voto plaques leaned on a wall; a fallen column drum; a
pick and a basket; a sieve; a lamp-oil jar; a funerary urn of clay; a tile stack for sealing loculi; a mortar tub and trowel; a
pilgrim's staff; a kneeling stone; a bone basket; a reliquary chest; a holy-water stoup on a post; a stone bench; a fresco painter's
pot of ochre; a coffin board; a broken amphora; a bell on a low frame; a wax-free lamp tree; a heap of skull-less long bones tied in
a bundle (not the deco's femurBundle: a cart-load tied with cord); an iron grave-rail? (no: the Bone Yards'); a sarcophagus foot; a
rubble heap; an ossuary ladder. Wall: a lamp niche with a lamp (flames); an ex-voto plaque; a lettered slab; a bone rosette? (no:
deco); a fresco fragment; a pilgrim's cross; a skull in a niche; a carved dove; a chain staple; a bell on a bracket; an iron lamp
hook; a bone garland end. Ceil: a hung oil lamp; a small bone chandelier; a lamp on a chain; roots through a crack; a censer.
Front: bone dust, a tile shard heap, a fallen skull (one), a lamp sherd, a rubble lump.

## Extras (23)
Decals (~10): lamp soot licks; pilgrims' scratched names; a seep with lime; a fresco flake edge; tufa crumble; ochre handprints
(faded); a crack with roots; cobweb corner (dense, clustered; not the deco's); a damp bloom; lettering ghosts. Trims (~6): a tufa
doorway with a bone-end arch round a 72 x 42 opening (frame only); a skull cornice length; a loculus slab edge; a carved tufa
string course; a sarcophagus plinth end; a bone-end newel. Columns (~5): a tufa pillar left in the cut; a bone-clad column; a
fresco-painted pier; a fallen-and-reset column; a timber shore up to 130. Lights (2..3): an oil lamp in an iron bracket (flames); a
bone lamp-holder with three cups (flames).

## Scale (px)
Loculus niche 16..20 tall x 40..60 long; arcosolium 60..80; sarcophagus 30..40 tall x 70..90 long; skull 8..10; long bone 16..18;
oil lamp 6..8 on a stand of 30..40; amphora 26..34; stone ossuary 16..22; doorway 72 x 42; gallery height 120..200; bone chandelier
ring 40..60 across.

## Do not repeat
The Bone Yards' flint, yew and earth; the Oubliette's cell brick and bone mortar; the existing deco of `tools/art/deco/ossuary.mjs`
(coffinTrestles, coffinStack, femurBundle, urns, floorLantern, bellPost, ossuaryBoxes, spadeMound, bier, charnelCart, skullCandles,
boneAltar, headstones, skullBasket, loculus, boneRosette, epitaph, cobweb, boneTorch, skullShelf, gibbet, boneGarland, vaultWeb,
bones, skullDust); the generic `assets/collections/ossuary*`.
