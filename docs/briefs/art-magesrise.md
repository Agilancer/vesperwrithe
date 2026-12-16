# Area brief: Mages' Rise (key `magesrise`, Phobos district, lv 4, 10 rooms; it GIVES `ph_wards`) — Tier M, 170 pieces
Library `tools/art/magesrise/` (skeleton laid: GROUPS parallax 22, surfaces 25, plats 18, bgobj 13, scenery 60, large 9, extras 23).
Read first: `docs/briefs/area-art-run.md` (the run's rules, including the PHOBOS city rules), then this.

## What it is
The mages' district on a rise of the city: slender WARDED TOWERS with conical caps, a loggia, colleges, ward-gates and standing
WARD-STONES cut with glyphs that glow a faint cold violet. The rise itself is a crystal outcrop: violet and blue crystal breaks out
of the rock under the towers. The Rise's guard wear ROYAL BLUE. Its magister, the Wardwright, sold the wards to the Chain Duke: the
Duke's ochre padlocked chains are hung across ward-gates (do not draw the Wardwright). Breaking his hold gives `ph_wards`. Nothing
here is a laboratory (the castle's Lab has the glassware) or a library (the Stacks) or an observatory (the castle's frozen one):
this is WARDS: glyph stone, brass ward-nails, interlace screens, ward-bells, crystal. Moon upper right; the wards' violet glow and
a few blue lamps are the only other light, kept faint (a ward glow is a 1..2 step lift on the glyph, never a bright halo).

## Palette (ENV / ZOMBIE / HERO only) and outline
Ward-stone `ENV.pool` (blue-lit stone) and `ENV.stone`; the dark course of the banding `ENV.deep`, `ENV.iron`; brass ward-nails and
fittings `ENV.gold` 1..3 and `ENV.bronze` (small, never on a walking row); ward glow `ENV.glassV` 2..4 (thin, in the cut); crystal
`ENV.glassV`, `ENV.glass`, `ENV.ice`; royal blue cloth `ENV.glass` 1..3; the Duke's ochre sash and chains `ZOMBIE.ragB`, `ENV.gold`
0..1 dulled; slate caps `ENV.iron`. Outline ink `ENV.deep[0]`. Keep the hero's scarf violet (`HERO.scarf`) off the scenery.

## Surface families it owns (25: walls 11, floors 8, ceilings 6, no stairs)
Walls: (1) **ablaq banding**: alternating courses of pale blue-grey and violet-black stone; (2) **nail-ward ashlar**: brass studs
driven in constellations, joined by etched lines, over large dressed blocks (128 so the constellations do not stamp); (3) **interlace
ward-lattice**: a pierced stone screen of interlacing knotwork with dark behind; (4) **runic drum masonry**: a tower's curved courses
(banded for roundness, side-on) under a string course carved with runes; (5) **spell-scorched stone**: fused glassy blast rings
over dressed stone; (6) **crystal outcrop**: rock with violet and blue crystal clusters breaking out; (7) **stencilled ward-plaster**:
blue-washed plaster stencilled with repeating ward-glyph borders and a dado; (8) **chain-sealed wall**: the Duke's padlocked chains
in swags across a warded wall; (9) **ward-bell wall**: a wall of small bronze ward-bells hung in rows on iron rails (128); (10)
**glyph-key voussoir wall**: a run of blind arches whose keystones carry glyphs; (11) **slate-hung tower skin**: lozenge-cut slates
hung on a tower wall (diamond lozenges, not fish scales). Floors (the ground in section): (12) tumbling-block tessellation (three-tone
rhombs); (13) a brass-inlaid ward circle (128, a medallion to lay beside plain flags); (14) glyph-cut threshold slabs; (15) the
Rise's stepped plinth flags; (16) crystal-shot bedrock; (17) a loggia pavement of banded stone; (18) iron-grated ward channel
(a cut channel with a faint glow under an iron grate); (19) gravel of crushed crystal and slate. Ceilings: (20) a coffered ceiling
with ward-sigil rosettes; (21) the loggia's ribbed vault with glyph bosses; (22) a tower's cone of rafters from inside; (23) a
lantern vault with hung ward-orbs; (24) a pierced-star stone soffit; (25) interlace-carved beam ends.

## Ledges (18: about 13 held up, 5 on chains; chains `ENV.iron`)
A loggia balustrade top; a tower's corbelled gallery; a ward-stone lintel bridging two stones; an ablaq string-course shelf; a
crystal ledge (a flat-topped crystal mass on rock); a glyph-carved console shelf; an interlace screen's capping; a stair-tower
landing; a college window bay's roof; a slate-capped buttress offset; a brass-railed reading balcony on brackets; two HOVERING
WARD-STONES (flat-topped slabs held by a violet glow ring and runes under them: magic, not floating rubble; the boss arena uses them).
On chains: a ward-bell gallery; a hung orb-lamp gantry; the Duke's chained gate-bar; a chained lectern platform; a scaffold cradle.

## Parallax (22: about 14 opaque, 8 silhouettes)
Opaque: a row of warded towers' feet with doorways (frames only); the loggia arcade; a college front; ward-gates with the Duke's
chains; the crystal outcrop under the Rise; a terrace of ward-stones; an interior of glyph-carved walls; the ward-bell gallery;
a stair of the Rise between towers; a tower interior with a spiral rendered flat; ablaq halls; the Wardwright's courtyard. Silhouettes:
slender towers with conical caps and ward-rings against the moon; the Rise climbing above the city; hovering ward-stones over the
crown; the castle beyond; crystal spires; a skyline of observatory-less domes and finials; banners of royal blue; a faint aurora
of ward-light (thin dithered bands only).

## Large background objects (13, monumental)
1 the Wardwright's tower (tall, slim, conical cap, a ward-ring of stones round its crown); 2 the loggia arcade; 3 a college front
with a lantern tower; 4 the ward-gate arch hung with the Duke's padlocked chains; 5 a crystal outcrop with a shrine; 6 a ward-pylon
obelisk; 7 a great ward-bell frame (bells on a timber frame); 8 a stair tower; 9 a twin-tower gate of ablaq stone; 10 a ring of
standing ward-stones; 11 a domed reading hall with interlace windows; 12 a tower ruined by a spell, its top blasted; 13 a cistern of
ward water under a canopy.

## Large showpieces (9)
1 the glyph circle: brass rings inlaid in the floor with four standing ward-stones round it; 2 a ward-bell frame with three tuned
bells and their pulls; 3 a scrying basin on a pedestal; 4 a chained grimoire on a lectern with a ward-lamp; 5 a crystal pylon on a
carved plinth; 6 the padlocked ward-gate with the Duke's chain (frame and chain, no leaf); 7 a mage's bench with glyph stamps, wands
and a crystal in a vice; 8 a summoning brazier of cold blue flame (flames; blue fire kept dim); 9 a staff rack and robe stand
(no figure).

## Scenery motif pool (60: ~33 floor, ~13 wall, ~7 ceil, ~7 front)
Floor: small ward-stones (several shapes, glyphs faint); crystal clusters; an orb on a stand; a warded chest; a glyph-stamped crate;
a rune-slab; a brazier of blue fire on a tripod; a chalkless brass ward-marker; staves in a stand; a scroll urn; a candle-less lamp
pillar; a ward-bell on a low frame; a stool and a reading desk; a lectern; a bench; a pot of crystal sand; a ward-anvil (a small
block for cutting glyphs); a planter of violet herbs; a padlocked strongbox; a blue-guard halberd stand (blades UP); a sigil
signpost; a water jar; a telescope-free sighting stone; a mosaic offcut stack; a broken ward-stone; a censer stand; an iron ward
cage with a crystal; a grimoire pile under a weight; a bell jar? (no: the Conservatory's); a small orrery? (no: the Observatory's);
choose things of WARDS. Wall: a glyph plaque; a royal-blue banner; a ward-lamp bracket (blue flame); a chain swag with a padlock; an
interlace window grille; a wand case; a ward-bell on a bracket; a sigil shield; a rune calendar disc; a niche with a crystal; a
mage's mantle on a peg. Ceil: a hung ward-orb lamp; a chained ward-bell; a hung crystal; a banner on a hung pole; a censer on a
chain. Front: crystal shards, a fallen glyph tile, a padlock and chain end, a low ward-stone, sigil-chalk free brass ring.

## Extras (23)
Decals (~10): glyph burns; a blast scorch ring; crystal frost bloom; a ward-sigil inlaid in a flag; a violet seep in a crack;
verdigris-free brass stain; chain scuff marks; a cracked ward line; soot from blue fire; scratched sigil graffiti of the Quiet
folk. Trims (~6): an ablaq doorway frame with a glyph keystone round a 72 x 42 opening (frame only); a runic string course; an
interlace frieze length; a tower cap finial; a glyph corbel; a brass-capped newel. Columns (~5): an ablaq column; a twisted crystal
pillar; a slender loggia colonnette pair; a ward-pylon up to 130; a glyph-cut pier. Lights (2..3): a ward-lamp with a cold blue
flame on a bracket (flames); a hung orb lantern; a brazier of blue fire on a wall cradle.

## Scale (px)
Standing ward-stones 40..90; crystal clusters 10..40; lectern slope 36..40; scrying basin rim 34..38; bell frame 60..90; orbs 8..14;
staves 60..70; tower door 72 x 42; storeys 88..96; towers 200..360 (bgobj); a hovering stone's top at ledge heights.

## Do not repeat
The Lab's glassware, chalk circles, obsidian and copper plate; the Stacks' books and globes; the Chapel's stained glass; the
Cloister's trefoil tracery and spiral columns; the Observatory's (castle) instruments and painted vaults; the generic
`assets/collections/magesrise*`.
