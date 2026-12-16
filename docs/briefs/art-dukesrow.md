# Area brief: Dukes' Row (key `dukesrow`, Phobos district, lv 4, 11 rooms; it GIVES `ph_gilded`) — Tier M, 170 pieces
Library `tools/art/dukesrow/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the PHOBOS city rules), then this.

## What it is
The rich quarter where the dukes keep their mansions and walled gardens for Velscour while the city starves: honey-ochre STUCCO
fronts with painted quoins and gilt fillets, VERMICULATED rustication, gilded wrought iron, clipped TOPIARY (hounds, peacocks,
spirals, cones, balls on stems), pleached limes, espaliered pears on warm garden walls, pebble-mosaic walks, gazebos, sundials,
coach houses, sedan chairs, grand stairs. Its duke, Duke Ormolu (plum velvet heavy with gold, a gilt half-mask, a periwig, great gilt
topiary shears; his garden has topiary hounds on plinths, a fountain, terraces and urns on plinths) is the boss: do not draw him.
His Gilded Key is what the district gives (`ph_gilded`). The livery is GREY WITH GOLD (never royal blue here). Ostentation over
grief: everything is GILDED, CLIPPED, PAINTED or POLISHED, and a little neglected now (moss in the gilt, an unclipped sprig). Not
the Cloister (white marble, ivy, roses, statues) and not the Keep (oxblood, linenfold, tapestry). Moon upper right; warmth in a few
lit mansion windows and coach lamps.

## Palette (ENV / ZOMBIE / HERO only) and outline
Honey stucco and stone `ENV.lampstone`, `ENV.creamH`, `ENV.limeH`; gilt `ENV.gold` (dulled 1..3, a 4 glint at most; never a gold
dot on a walking row); wrought iron `ENV.iron`; plum velvet and lacquer `ENV.carpetPool`, `ENV.glassV` 0..2; the grey of the livery
`ENV.stone` 3..6 with gold trim; clipped yew and box `ENV.leaf`, `ENV.grass` 1..4; pear and lime wood `ENV.bark`, `ENV.wood`; warm
garden brick `ENV.firestone` 2..4 / `ZOMBIE.fleshC`; pebbles `ENV.stone`, `ZOMBIE.bone`; lit windows `ENV.glassG` 1..2 (dim).
Outline ink `ENV.hall[0]`.

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **vermiculated rustication**: big blocks whose faces are worm-tracked in meandering grooves (128 so the tracks do not
stamp); (2) **honey stucco** with painted quoin strips and a gilt fillet at the string course; (3) **espalier wall**: a pear trained
in a candelabrum of branches on a warm narrow-brick garden wall; (4) **clipped yew hedge** with an arched niche; (5) **grey-and-gold
boiserie**: painted panels with rococo cartouches and gilt beads (the livery's grey with gold); (6) **plum damask**: a silk wall of
damask repeats in two plum values with a gilt fillet (a 64 or 128 repeat that does not read as a stamp); (7) **treillage**: green
painted trellis architecture with an arch and a climbing jasmine; (8) **gilded railing screen** in front of dark garden (a wall
texture of railings with spear finials pointing UP and gilt collars); (9) **bossaged basement**: smooth rusticated courses with deep
V-joints; (10) **trompe-l'oeil garden wall**: a painted false arcade on stucco, peeling; (11) **shell-and-tufa grotto rockwork**
(a garden grotto's rubble with set shells; dull, not the Wharf's oyster tabby). Floors (the ground in section): (12) raked gravel
with box edging; (13) pebble-mosaic scrollwork set on edge; (14) a carriage sweep of rolled gravel with a stone kerb; (15) honey stone
terrace flags with a gilt-bronze drain grate; (16) marquetry floor of strapwork in light and dark woods; (17) mown turf over a rolled
bed; (18) terracotta orangery tiles; (19) a lead-edged path of crushed brick. Ceilings: (20) coffered stucco with gilt rosettes; (21)
a pergola of pleached lime branches; (22) a painted sky with clouds (trompe-l'oeil), cracked; (23) a treillage tunnel from below;
(24) a gilt-ribbed porch soffit; (25) a velvet canopy with tassels.

## Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron` with gilt)
A terrace balustrade top; a garden-wall coping with ball finials at the ends; a clipped hedge top (flat-topped yew, its walking line
a firm clipped crest); a mansion balcony on carved brackets with a gilt railing below the line; a pergola beam; a gazebo cornice; a
grand stair landing; a coach-house eave; a stucco string-course shelf; an orangery cornice; a fountain basin rim; a pleached-lime
platform (the clipped box of a raised hedge on stilts); a sundial terrace. On chains: a gilded swing seat; a hung lantern gallery;
a chained garden-light gantry; a lifted sedan-chair platform; a chained gate-bar with a gilt padlock (the Gilded Key's lock).

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: the row of mansion fronts (flat, pediments and steps, doors as frames); a garden wall with espaliers and a gate; a parterre
terrace with urns on plinths; a topiary walk; a pleached-lime allée; a mansion interior of boiserie and damask; a coach-house yard;
an orangery front (masonry with tall windows); a grand stair hall; a grotto wall; a gazebo terrace; the Duke's garden with its hounds
on plinths. Silhouettes: rooftops with balustrades, urns and chimneys against the moon; topiary shapes on a garden skyline; tall
clipped yews and cones; a domed belvedere; the castle above the rooftops; lime trees in rows; a dovecote and a weather-vane (gilt);
fountain jets frozen in a moonlit arc (thin, level discipline: water falls, it does not float).

## Large background objects (13, monumental)
1 Duke Ormolu's mansion front with its pediment and double stair; 2 a gilded garden gate between piers with pineapple finials;
3 a cascade fountain of three basins; 4 a belvedere temple on a mound; 5 a topiary walk of clipped hounds and cones; 6 an orangery
front; 7 a coach house with a carriage in its arch; 8 the Duke's own statue, vain, on a plinth (grey stone, dull); 9 a horseshoe
grand stair; 10 a pleached-lime allée; 11 a dovecote; 12 a sundial obelisk on steps; 13 a mansion's lit bay window and balcony.

## Large showpieces (9)
1 a topiary hound on a plinth (clipped yew, a hound's shape, the clipping marks showing); 2 a gilt sedan chair with its poles; 3 a
garden urn on a plinth with trailing plants; 4 an exedra bench with a gilt back; 5 a peacock topiary in a Versailles tub; 6 a
sundial on a baluster; 7 a pair of coach lamps on a post (flames); 8 a bay tree standard in a Versailles box with ball finials;
9 a gardener's barrow with the duke's gilt shears, a roller and a besom.

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: Versailles tubs (several); clipped box balls in pots; cone topiaries; pineapple finials on posts; garden urns; a stone bench;
a gilt chair; a velvet footstool; a harp? (no music props); a garden roller; a besom and rake; a watering-pot (not the Conservatory's
can); a wheelbarrow of clippings; a sundial pillar; a birdbath; a croquet-free garden game? (no); a gilt lamp post; a mounting block;
a boot-scraper; a gilt railing length; a sedan pole rack; a fountain mask spout basin; a pyramid of oranges in a bowl (food on a
table, never on a walking row); a card table; a gilt clock on a stand; a bird cage on a stand (empty); a coal-free brazier; a parterre
edging stone; a lead garden statue's plinth; a tub of lilies? (no: the Chapel's); choose gilt, clipped and painted things. Wall: a
gilt cartouche; a coach lamp bracket (flames); a grey-and-gold livery banner; a hatchment of arms; a gilt mirror sconce; a plaque;
a trellis panel; a wall fountain mask; an espalier fan; a gilt clock; a bell-pull; a bracket with a bust (not a person: a bust is
stone); a mansion bell. Ceil: a gilt lantern on a chain; a chandelier with candles in cups (flames, holders); a hanging basket; a
bird cage; a velvet swag. Front: a box-ball clipping heap, a dropped glove? (no: people), petals, a gravel kerb, an overturned pot.

## Extras (23)
Decals (~10): moss in gilt; peeling stucco showing brick; a water stain under a balcony; a faded painted quoin; a gilt fleck wear
(dull); a soot mark over a coach lamp; a crack through a cartouche; a damp tide on stucco; leaf litter drift; a clipping scatter.
Trims (~6): a stucco doorway frame with a broken pediment round a 72 x 42 opening (frame only); a gilt string course; a balustrade
end with a vase; a pineapple-finial pier cap; a boiserie dado length; a coach-house arch keystone. Columns (~5): a rusticated
pier; a Corinthian pilaster in stucco with gilt capital; a treillage column; a lamp column; a gilt-banded garden column up to 130.
Lights (2..3): coach lamps on a bracket (flames); a gilt candle sconce (every candle in a cup, flames); a lantern on a gilt crook.

## Scale (px)
Doorway 72 x 42 (frame); mansion storeys 96..110; balustrade 34..38; urn on plinth 50..80; topiary hound on plinth 70..100; sedan chair
56..64 tall, poles 120; exedra bench seat 18..22, back 44; Versailles tub 24..30, the bay above to 80; sundial 36..44; coach lamp
post 90..100; fountain basin rim 30..40; mansion front 260..360 (bgobj).

## Do not repeat
The Cloister's white marble, ivy, roses, statues and fountains (Dukes' Row's are gilt, stucco and topiary); the Keep's linenfold,
red lacquer, tapestry and marble checker; the Conservatory's glass, cloches and watering can; the Stacks' parquet; the Chainmarket's
crow gables and brass scales; the generic `assets/collections/dukesrow*`.
