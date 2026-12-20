# the Throne Spire: the wing to paint (paste after 00_style_and_rules.md)

The Throne Spire (key `spire`, castle area 20, sphere 8) — Tier L, 190 pieces.

Paint the groups in this order: surfaces, ledges, parallax, large background objects (bgobj), large showpieces, scenery, extras. The counts are in each heading. Where a list gives fewer ideas than the count, invent more in the same spirit; where it says "(no: ...)", skip that idea. Ignore names in backticks that point at files: they are notes for the programmer.

## What it is
The last wing: the Dark Lord's own spire above the Keep, climbing through state rooms to the throne hall at the top, open to a storm
sky. Velscour waits on his throne on a dais, his sword between his knees (do not draw him). It is built of the costliest and darkest
things: polished PORPHYRY (a deep purple-red stone flecked pale), the Dark Lord's BLACK-VIOLET GLASS set in black iron, black stone
with blood-red veins, black-iron FILIGREE grown with thorns, bat-wing ribbed vaults with dripping pendants, his mark of two FLAME
HORNS on bosses, standards and the throne. Tall tracery windows stand open to the storm and lightning. At the very top hangs the
BLACK BELL, cracked (the castle's device at its darkest). The finale: the most magnificent, ominous, crafted wing in the game. Light:
storm and moon from the upper right through the tracery, crimson glass glow kept dim, candle flames only where flagged. Not the Keep
(oxblood cloth, linenfold, gilt), not the Chapel (blue and gold glass), not the Lab (obsidian with green fissures).

## Palette (ENV / ZOMBIE / HERO only) and outline
Porphyry `ENV.carpetPool`, `ZOMBIE.rot`, `ENV.blood` darks with pale `ZOMBIE.bone` 1..2 flecks in clusters; the Dark Lord's glass
`ENV.glassV`; crimson glass `ENV.glassR` (dim); black stone `ENV.deep`, `HERO.iron` with `ENV.blood` 1..2 veins; black iron `ENV.iron`;
silver `HERO.steel` (small); storm `ENV.cloud`, `ENV.sky`, lightning-lit edges `ENV.moon`; velvet `ENV.carpet` 0..2 / `ENV.glassV` 0..1.
Outline ink `ENV.deep[0]`. Keep the hero's scarf violet off the scenery (`ENV.glassV` is a magenta violet: use it).

### The colour ramps, dark to light (use only these; a number after a ramp's name in the text means its step, counted from 0)
- **ENV.carpetPool**: #220A26 #3E1240 #5E1F5A #823576 #A65A92 #C88FB6
- **ZOMBIE.rot**: #2A0D14 #541722 #8A2A2A
- **ENV.blood**: #2A0410 #5E0818 #981020 #D42A2A
- **ZOMBIE.bone**: #4A4258 #857C8C #C2BAB4 #EFE8D6
- **ENV.glassV**: #1A0624 #350A42 #581466 #82248A #AE46A8 #DA86C8
- **ENV.glassR**: #2A0618 #5E0C26 #9C1830 #D8413A #F6905A
- **ENV.deep**: #0A0814 #110E20 #1A1730 #252342 #333358 #45486E
- **HERO.iron**: #0C0E18 #1C2030 #343C54 #5D6C88 #93A3B8
- **ENV.iron**: #090A14 #141828 #232A40 #3A4560 #5D6C88 #93A3B8
- **HERO.steel**: #262C44 #4A587A #8394B4 #C3D1E4 #F4FBFF
- **ENV.cloud**: #0D0E28 #171A3E #232A55 #36416F #56628C #8A93AE
- **ENV.sky**: #04030C #080818 #0D0E28 #14173A #1C224E #283264 #38467C #4F6094
- **ENV.moon**: #8F93A8 #C9CBC4 #ECEBD2 #FFFBE6
- **ENV.carpet**: #2A0613 #4D0A1C #7A1124 #A81D2B #D2433A #EE7A55

## Surface families it owns (26: walls 12, floors 8, ceilings 6, no stairs)
Walls: (1) **polished porphyry ashlar** in 8 px courses with pale flecks in clusters and a polished sheen band; (2) **black blind
arcading** with crimson-glass lancets (128); (3) **thorned iron filigree** over black glass; (4) **the Dark Lord's glass panels** in
black iron cames, violet-black with a cold sheen; (5) **bat-wing frieze**: a carved relief band of bat wings between flame-horn
bosses (128); (6) **rosso nero**: black stone with branching blood-red veins (128); (7) **storm tracery**: an open tracery window
wall with the storm sky behind (128, alpha-free: the sky painted in); (8) **velvet pleats** in violet-black with jet beads at the
heads; (9) **gargoyle corbel table**: a band of grotesque corbels under a cornice; (10) **thorn-carved dado**; (11) **cracked
porphyry**: the stone split by the castle's death throes, with black glass in the cracks; (12) **flame-horn rustication**: black
blocks with the flame horns cut in a few. Floors (the ground in section): (13) porphyry and black-glass opus sectile (geometric
inlay); (14) the Dark Lord's sigil medallion (a 256 hero floor: the flame horns in a ring of thorns, to lay beside plain floors);
(15) porphyry dais steps in section; (16) black flags with a blood runnel; (17) cracked glass over a void; (18) an iron grating at the
spire's top with wind; (19) thorned-iron inlay in black stone; (20) a worn throne-hall pavement of black and porphyry bands.
Ceilings: (21) the bat-wing rib vault; (22) a black fan vault with dripping pendants; (23) storm-open roof ribs; (24) a baldachin of
velvet; (25) chain-hung cage lanterns among beams; (26) a flame-horn boss vault.

## Ledges (paint each as described in the rules: a 96 px run and a 16 px piece) (20: about 14 held up, 6 on chains; chains `ENV.iron`)
A porphyry cornice on gargoyle corbels; a black-iron balcony on thorned brackets; a dais step; a tracery window's sill; a bat-wing
frieze shelf; a glass-floored gallery (dark glass, firm walking line); a pier capital; a thorned-iron bridge; a throne-hall gallery;
a buttress offset with a pinnacle (the pinnacle above the line is OK only if it does not crowd the walking line: put it at the ends);
a velvet-draped balustrade; a broken vault rib stub; a stair landing of porphyry; a spire's string course. On chains: a black
chandelier's ring; a cage lantern platform; a chained bridge segment; the black bell's headstock (the beam it hangs from); a chained
standard's crossbar; a hanging iron gallery.

## Parallax (26: about 17 opaque, 9 silhouettes)
Opaque: the throne hall with its dais (empty throne far off, small); a gallery of black arcading and crimson lancets; a porphyry
stair hall; the bat-wing vaulted nave; the black glass corridor; the thorned-iron cloister of the spire; the bell chamber with the
black bell; a state bedchamber? (no: keep it to halls); the gargoyle gallery; the trophy hall of Velscour's standards; the blood font
chamber; the library of the Dark Lord (spines as black bands, few); the storm terrace; the crypt of the spire; the armoury of the
lord; the sigil hall; the dark organ loft. Silhouettes: the spire's pinnacles and flying buttresses against the storm and the moon;
lightning forks (built as stepped pixel runs, no rotated sprites); the whole castle below in silhouette; Phobos's lights far below;
storm clouds rolling with lit edges; the black bell's belfry against the sky; gargoyles on a parapet; banners of the flame horns in
the gale; rain sheets (thin dithered diagonal bands only).

## Large background objects (15, monumental)
1 the throne on its porphyry dais under a canopy of thorned iron (empty); 2 the black bell in its open belfry, cracked; 3 a great
tracery window open to the storm; 4 the dark organ with black pipes; 5 a flying buttress with a gargoyle; 6 the flame-horn standard
pylon; 7 a porphyry stair of state; 8 the blood font under a black baldachin; 9 a bat-wing vaulted bay with a pendant; 10 a black
iron gate of thorns (frame and a raised grille, never a leaf he walks past); 11 a pinnacle cluster; 12 a statue of a winged nightmare
on a plinth (black stone, dull); 13 the spire's crown with the storm; 14 a black-glass reliquary wall; 15 a collapsed bay with the
storm behind.

## Large showpieces (12)
1 a black candle-tree of iron with every candle in a cup (flames); 2 a gargoyle on a pedestal; 3 the Dark Lord's armour on a stand
(empty, black and crimson: not a figure, clearly an empty stand); 4 a reliquary cabinet of black glass; 5 an altar of thorns with a
black chalice; 6 a black chandelier lowered on its chain (flames); 7 a lectern of black iron with a bat-wing book rest; 8 a brazier
of crimson fire on a tripod of thorns (flames); 9 a porphyry sarcophagus; 10 a standard of the flame horns on a weighted base; 11 the
cracked black bell lowered on a sling, its clapper beside it; 12 a throne-side table with a decanter and a goblet (dull, no gold
dots).

## Scenery motif pool (65: ~36 floor, ~14 wall, ~8 ceil, ~7 front)
Floor: black iron candlesticks (candles in cups, flames); porphyry urns; a thorned-iron chair; a velvet footstool; a black-glass
vase; a gargoyle fragment; a small porphyry column on a base; a black lacquer chest; a weapon stand of the lord (blades UP); a pair
of black boots? (no: no clothes on the floor); a carpet roll; a shattered stained pane? (no: the Chapel's; a shattered black-glass
pane); a fallen vault boss; a storm puddle under a window; a candelabrum fallen; a crimson-glass lamp on a stand (flames); a bat-wing
screen; a reliquary box; a skull in a black cup? (no: the deco's skullCandles; a thorned crown on a cushion instead); a goblet
stand; a tall black vase with dried thorn; an hourglass of black glass (not the deco's hourglass); a throne footstool; a writing
desk of black wood; a globe of the dark realm? (no: the Observatory); a censer stand; a font? (no: the deco's font); a black bell
small on a stand; a standard base; a fallen flame-horn boss; a velvet bench; a broken pinnacle; a guardian statue's foot; a stone
coffer. Wall: a flame-horn shield; a black sconce with a candle in a cup (flames); a crimson-glass lamp bracket (flames); a bat-wing
plaque; a black iron mask? (no masks); a torn velvet hanging; a portrait frame with the canvas slashed? (no: the deco's portrait);
a thorned iron grille; a gargoyle head spout; a reliquary niche; a lightning-cracked mirror? (no: the Mirrors); a chain staple with
a lock; a carved sigil roundel. Ceil: a black chandelier small; a cage lantern; a velvet swag; a pendant boss; a chain with a hook; a
censer on a chain; a hung standard; a bat-wing lamp. Front: glass shards (dull), thorn sprigs, a fallen candle in a cup, rubble,
a velvet fold.

## Extras (26)
Decals (~12): lightning scorch; rain runs from tracery; cracks with black glass; blood-dark veining stains; wax drips; soot; a
crimson glow? (no glow decals: light is the engine's); thorn shadows? (no); frost from the high air; a claw-scratch; a sigil burn;
a dust drift. Trims (~6): a porphyry doorway frame with a flame-horn ogee head round a 72 x 42 opening (frame only); a bat-wing
cornice; a thorned-iron cresting; a dais step end; a pinnacle finial; a gargoyle corbel. Columns (~5): a porphyry column with a
black capital; a clustered black pier; a thorn-twisted iron column; a column of black glass in iron bands; a broken column up to 130.
Lights (3): a black-iron torch bracket (wrapped pitch head, flames); a crimson-glass lantern (flames); a candle bracket with cups
(flames).

## Scale (px)
Throne seat 22..28 on a dais of two or three 16 px steps, back 120..160 (bgobj); candle-tree 70..100; gargoyle on pedestal 60..90;
armour stand 64..70; organ 200..320 (bgobj); black bell 60..120 (large), 160+ in the belfry (bgobj); tracery windows 120..200;
doorway 72 x 42; halls 288..336.

## Do not repeat
The existing deco of `tools/art/deco/spire.mjs` (wing, candelabra, font, seated, gargoyle, kneeler, boneThrone, urn, skullCandles,
coffin, hourglass, roses, batBanner, portrait, batSconce, demonSkull, sigilShield, swag, batChandelier, censer, longBanner,
skullLantern, stubs, petals: new designs only); the Keep's oxblood, linenfold, gilt and tapestry; the Chapel's blue and gold glass and
painted ribs; the Lab's obsidian; the Castle Approach's basalt; the generic `assets/collections/spire*`.
