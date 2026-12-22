# Heraldry: Velscour's V

The owner's order (21 December 2026): the flat landmark statues are to be overhauled into this game's knights, "still
facing like a giant statue", and "the VELSCOUR 'V' is on stuff throughout the game ... banners, shields on guys like
this, etc. cause this is VELSCOUR's castle".

## Where the mark comes from

The V is the one in the owner's other games (public repositories `Agilancer/velscour` and `Agilancer/bm`):

| reference file | what it gives |
| --- | --- |
| `velscour: tools/phobosdress.py`, `banner_cloth()` (`V_out`, `LIVERIES`) | the construction: a slab-serif V, two flat serifs, the left stroke lit and the right in shade, the foot drawn down, thorns over its head; the liveries |
| `velscour: assets/tiles/phobos/dress.webp` (`wallbanner_*`, `standard_*`, `obelisk` in `dress.json`) | the same V as it hangs in his castle and city: on wall banners, standards and gilt on an obelisk |
| `velscour: assets/ui/logo.webp`, `assets/ui/icon.png` | the wordmark's V: a heavy left stroke, a lighter right one, the foot a dagger's point, spikes off the serifs |
| `velscour: src/world/castlevelscour.js` (l. 446), `src/world/phobos.js` (l. 243) | where it goes: "Velscour's V from every wall", "on standards along the King's Mile and round every square" |
| `bm: assets/phobos/textures/ph2_03_01_banner_blood.png`, `..._05_banner_greygold.png`, `..._06_war_banner.png` | the cloths it is woven on: a pointed pennon with a border and a fringe; the war banner black, red-edged and torn |

## The module: `tools/art/heraldry.mjs`

Everything that bears the V is painted from this one module (look at it: `node tools/art/heraldry.mjs <out dir>`).

- `VEE` : the mark, set by hand on the grid at 7, 11, 15, 23, 31 and 47 px tall (`'#'` body, `'+'` lit arris, `'-'` the
  stroke in shade). Never scale one: take the largest that fits (`veeFit(w, h)`). The 7 px one is a plain wedge.
- `vee(img, cx, top, size, R, o)` paints it in a metal; `relief(img, cx, top, size, R, b, o)` cuts it into stone or
  raises it from it; `veeAt(size, cx, top)` gives a painter the stroke of any pixel (to weave it into cloth).
- `shield(img, cx, top, o)` (heater or kite; painted, or `mono` for a statue's), `banner(img, o)` and `standard(img, o)`
  (hung from a rod, the V woven in so it folds with the cloth), `seal(img, cx, cy, r, o)` (a round boss, 6 px for a
  door to 40), `tabard(img, cx, top, o)`.
- The statue knights are `statueKnight(o)` and `stand(img, statue, x, floor)` in `tools/art/panels/_statue.mjs`
  (look: `node tools/art/panels/_statue.mjs <out dir>`).

## The rules

1. **One mark.** The left stroke is the lit one, the right a step down; flat serifs; the foot drawn to a point. That
   asymmetry is what makes it his V and not a chevron: never mirror it, never draw both strokes in one tone above 7 px.
2. **Sizes.** 7 px only where nothing larger stands (a plinth's die, a door boss); 11 px is the least that reads on a
   phone; a banner wants 23 or 31, a centrepiece 47. The crown of thorns (`crown: true`: spikes standing on the serifs)
   from 15 px up, and only on the great pieces: a banner, a shield hung on a wall, a centrepiece.
3. **Colours** (master ramps only). His own: gold (`ENV.gold`) on blood red (`ENV.carpet`), as the foes' shields already
   are (`LIVERY.red`). His household: gold on black iron (`LIVERY.gold`). The war banner: blood on black, torn
   (`LIVERY.war`). A district may hang him on its own cloth (`livery(field, metal)`). **Never gold on blue**: that is
   Tessariel's. On a blue cloth (the Rise's royal blue, the chapel's glass) his V is pale steel (`ENV.marble`'s upper
   steps), as the reference's blue livery is silver.
4. **Colour is for cloth and for shields hung on walls.** A statue's shield is cut in the statue's own stone or metal,
   the V standing out of it (`mono`). A painted shield on a grey figure reads as a live foe.
5. **Count.** One V a thing, and no more than four or five on a screen: a centrepiece, a statue's shield, a hung shield,
   the two hangings. A statue with a shield carries no V on its breast.
6. **Cloth.** Indoors it hangs still. Out of doors it waves (`src/flags.js`): a banner baked into a room or a tileset
   leaves its cloth out while `CLOTH.bare` is set (`banner()` does this by itself), and a banner that is a piece of an
   area library wants a line in `SPECS`. `node tools/check_flags.mjs` must pass.
7. **Where it may go: Velscour's ground only.** The Gate of Phobos, every district of the city, the Vesper Road, every
   area of the castle. **Never in Bellmourn or the Gallowswood** (the V and T rule, `CLAUDE.md`), and never beside
   anything of Tessariel's.
8. **The castle's bell stays** (`docs/ART_BIBLE.md` rule 9): the Keep's crown-and-bell and the bells in the glass are
   the castle's old device and are not painted out. The V is the lord's own mark, hung over and beside it.
9. **Foes** have their own law (`docs/ENEMY_ART_HANDOFF.md`): a foe's shield or tabard takes the V from `VEE` (the grid
   of its size) inside its own painter, and every old clip is compared before review.
10. **Statues** are this game's knights: the horned helm with its upright sight first (vary the crest, the stance, the
    stuff and the weathering before the helm), big lamed pauldrons, a real plinth, square to the hall, one light from
    the upper right, a head and more over Straker. Never a figure of flat fills.

## What is done

- `tools/art/commissions.mjs`: `sentry()` is a statue knight (stuff, crest, stance and cloak by district), `emblem()` is
  the V's seal, the two hangings of every plate not yet repainted are his banner in the district's colour and a war or
  household banner cut by district, and `star()` is modelled from its outline. Plates changed: every one but `keep`,
  `dukesrow` and `magesrise` (their own atelier painting: no flat figure in them; the Keep bears the castle's bell, the
  other two their districts' devices: see the table).
- The Gate of Phobos: painted whole as a room (`tools/art/phobos/gate.mjs`); it has no plate any more. The V is on its banner, the drum's stone shield, the great leaf's knight and his plinth.

## The inventory: what is left for each area's session

Do not repaint from this table without looking at the piece. "V banner" and the like mean the function of that name in
`tools/art/heraldry.mjs`.

Surveyed at commit c15cba4 by name, comment, catalogue text and calls to device helpers; a device painted inline under no telling name may be missing. `[F]` marks a cloth registered in `SPECS` of `src/flags.js`.

### Read first
- **Already done (commits 936bd9e..c15cba4):**
  - `tools/art/heraldry.mjs` has the V at 6 sizes plus `shield`, `banner`, `standard`, `seal`, `relief`, `tabard`.
  - `tools/art/panels/_statue.mjs` has `statueKnight` / `stand`.
  - In `commissions.mjs`, `sentry()`, `emblem()` and `standard()` already draw the V. The Gate of Phobos has no panel now (`tools/art/phobos/gate.mjs` paints the room).
  - No area library, room painter, tileset, deco prop or door imports heraldry.mjs yet.
- **There are three old marks to replace:**
  - The **bell**: castle, Phobos gate, doors.
  - The **flame horns** (often on an iron ring): Approach, city fronts, the shared boss knight.
  - The **horned sigil / trident ring**: the Spire.
- **Shared helpers:** many rows change if these change, but the bell helpers are also imported by `bellmourn.mjs`. Add a V sibling and switch callers; do not edit these in place.
  - Bell: `env.mjs:499 bellDevice`, `env.mjs:502 banner`, `deco/_brush.mjs:138 bellG`. Several area kits also have their own local `bell()`.
  - Horns, eight copies in approach: `_bgobj_kit:143 horns`, `_bgobj_c:50 bigHorns`, `_large_kit:135 flameHorns` (reused by `_extras_*`), `_plats_kit:45 hornsAt`, `_scenery_kit:141`, `_scenery_kit2:130`, `_surfaces_kit:158`. The parallax banners and pavises go through their own kit.
- **Waving cloth:** pieces marked `[F]` are in `src/flags.js` SPECS (lines 55-107), which holds each cloth's box in cropped-PNG pixels. If the cloth's box moves or changes size, update its line.

Paths are under `tools/art/`. Line numbers are where the piece is registered or painted. "V relief" means cut or cast in the piece's own material.

### Landmark plates (`commissions.mjs` + `panels/`)
Every non-atelier plate gets an arch, bays, pier and standards from `commissions.mjs`. Some panels then paint over bays A and B.

| file | painter / cell | shows now | should become |
|---|---|---|---|
| commissions.mjs:142 | `emblem()` | V seal | done |
| commissions.mjs:144 | `standard()` stdA, stdB | V livery banner + black war banner | done (pale steel on blue) |
| commissions.mjs:154 | `sentry()` | statue knight with V | done |
| commissions.mjs:259 | bay A roundel (x=400) | flat 8-point star + ring + dot, every shared-kit plate | V seal |
| commissions.mjs:259 | bay B roundel (x=560) | V seal | done |
| commissions.mjs:272 | hanging charms in bays | flat 4-point stars with jewels on chains | small V seals or iron weights |
| commissions.mjs:276 | pier roundels (x=672) | flat red/blue jewel in ring, twice | V seal |
| commissions.mjs:177 | `jewel()` | flat concentric circles | overhaul or retire |
| commissions.mjs:217 | `device==='eclipse'` (spire) | flat sun, ring and blade throne; V seal on seat | repaint with atelier; V kept |
| commissions.mjs:262 | eclipse bay A | flat star-sun and crescent | V in glass, or V seal |
| commissions.mjs:241 | `device==='capstan'` (barbican) | spoked wheel, V seal on hub | done / leave wheel |
| tools/art/phobos/gate.mjs (the whole room) | banner, stone shield, statue knight, cart hanging | done |
| panels/barracks.mjs:13-15 | shrine | round shield: flat circles, bars, 4-point star, jewel; two plain flags | V shield + V banners |
| panels/boneyards.mjs:5-18 | shrine | flat 29-point star halo, bone cross, jewel | overhaul; district's own, add V seal |
| panels/chainmarket.mjs:4-14 | shrine | balance; flat star + jewel at foot | leave balance; star → V seal |
| panels/cinder.mjs:5-13 | shrine | kiln, wheels | leave: not heraldry |
| panels/rookeries.mjs:4-15 | shrine | flat black raven on a flat blue disc | overhaul raven; own device, add V |
| panels/wharf.mjs:4-13 | shrine | anchor in ship's wheel; star + jewel | leave anchor; star → V seal |
| panels/tanners.mjs | shrine | woad frame, wheel | leave: not heraldry |
| panels/magesrise.mjs:393 | shrine | chained ward-bell | leave: district's own |
| panels/magesrise.mjs:~682 | stdB | blue gonfalon, "the warded tower on a brass ward-ring" | V banner |
| panels/magesrise.mjs:~700 | stdA | Rise's old colours, ward-bell, chained, torn | leave: own device (V on stdB) |
| panels/dukesrow.mjs:345 | shrine | "the Duke in effigy" (well modelled) | leave: own |
| panels/dukesrow.mjs:345 | shrine pediment | key under coronet in laurel | leave: own, add V beside |
| panels/dukesrow.mjs:537 | stdA | Duke's arms on lozenge board | leave: own |
| panels/dukesrow.mjs:519 | stdB | grey silk, coronet over key | V banner |
| panels/approach.mjs:8-11 | shrine | seven flat star + jewel seals, keyhole disc, cog wheels | seven V seals (iron/bronze) |
| panels/road.mjs:16 | shrine watchers | winged posts; lamp ring with flat star; wings are flat polygons | overhaul; star → V seal |
| panels/hall.mjs:5-6 | shrine | knight done; behind him flat 22-point star, circle, rings | V hanging or bell-bronze boss |
| panels/hall.mjs:7 | bay A | flat red jewel in ring on a post | V seal on plinth, or statue knight |
| panels/library.mjs | shrine | globe, jewels | leave globe; jewels → V bosses |
| panels/keep.mjs:36-105 | shrine warden | bronze knight, "the crown and bell" on shield | V shield |
| panels/keep.mjs:~130 | shrine plinth die | crown and bell relief | V relief |
| panels/keep.mjs:164-191 | bay A window | bell quatrefoil, two bell shields | V in glass |
| panels/keep.mjs:194-222 | bay B achievement | shield "a pale of gilt, the crown and bell on it" | V shield |
| panels/keep.mjs:~271 | stdA | crown and bell on oxblood | V banner |
| panels/keep.mjs:~279 | stdB | gilt key on slate | V war banner |
| panels/cloister.mjs:10,22 | shrine, bays | fountain; flat star, rings, jewels | star → V relief |
| panels/undercroft.mjs:18 | great tun | V seal on tun | done |
| panels/undercroft.mjs:~21 | std cells | hanging red sacks/hams, no banner | leave: not heraldry |
| panels/chapel.mjs:19 | shrine | great bell; flat star + jewel under it | leave bell; star → V seal |
| panels/stacks.mjs:17 | shrine | chained codex, jewels | V seal on the clasp |
| panels/lab.mjs | shrine | retort, wheels | leave: not heraldry |
| panels/aqueduct.mjs:12,17 | shrine, bay B | wheels with jewel hubs | leave wheel; hub → V seal |
| panels/ossuary.mjs:17 | shrine | giant's ribs, jewel | leave; jewel → V seal |
| panels/armoury.mjs:7 | shrine | twin knights on flat red cloths | knights done; cloths → V banners |
| panels/armoury.mjs:9 | centre column | five flat 4-point stars | V shield |
| panels/armoury.mjs:13 | bay B | spear fence with a wheel over it | wheel → V shield |
| panels/conservatory.mjs | shrine | briar ring | leave: not heraldry |
| panels/menagerie.mjs:2-17 | shrine, bay B | flat horned beast head, jewels | overhaul head; jewel → V seal |
| panels/mirrors.mjs:16 | shrine | glass on flat 20-point star | star → modelled frame, V at crest |
| panels/foundry.mjs | shrine | crucible, wheels | leave: not heraldry |
| panels/clock.mjs | shrine | escapement, jewels | leave: not heraldry |
| panels/observatory.mjs:6,11 | shrine, bay B | flat stars (sky and orrery) | leave as astronomy; bay B → V seal |
| panels/ramparts.mjs | shrine | siege engine, wheels | leave: not heraldry |
| panels/oubliette.mjs | shrine | winch, keyhole | leave; V on lock plate optional |
| panels/spire.mjs | absent | spire uses the flat 'eclipse' kit | write an atelier panel |

### Gate of Phobos, Barbican
| file | piece | shows now | should become |
|---|---|---|---|
| phobos/gate.mjs:151 | far tower banner | "the city's banner": ring and horns (`mark`) | V banner (keep `CLOTH.bare` handling) |
| phobos/gate.mjs:200 | gate chamber | bronze bell device | V relief |
| phobos/gate.mjs:243 | torn levy pennant | plain | V banner, small |
| barbican/_bgobj_b.mjs:111 | `muster_flagpole` [F] | plain red pennant | V banner |
| barbican/_bgobj_b.mjs:112 | `pennant_pole_group` | plain pennants | V on the tallest |
| barbican/large.mjs:16 (_large_c:34) | `pennant_yard` [F] | red and slate streamers | V on the reds |
| barbican/_scenery_a.mjs:70 | `pennant_pole` (scenery) [F] | plain red swallow-tail | V banner |
| barbican/_extras_d.mjs:132 | `pennant_pole` (extras) [F] | plain red streamer | V banner |
| barbican/_scenery_e.mjs:97 | `banner_hung` [F] | "straight dark portcullis grid" on red | V banner |
| barbican/_scenery_f.mjs:65 | `banner_red` [F] | red, dark grid | V banner |
| barbican/_scenery_f.mjs:66 | `banner_slate` [F] | slate, darker grid | V banner (steel V) |
| barbican/_scenery_f.mjs:67 | `pennant_string` [F] | plain pennants | leave, or a small V on alternates |
| barbican/_extras_a.mjs:88 | `order_notice` | red wax seal | V seal |
| barbican/_plats_c.mjs:63 | `bbp_chain_banner_plank` | plank and pole sockets | leave: not heraldry |
| barbican/_bgobj_a.mjs:112-114 | `gatehouse_inner`, `guard_tower_square`, `drum_tower_inner` | plain streamers; blank gate front | V relief over arch, V banners |
| barbican/_bgobj_c.mjs:180 | `sentry_box` | plain | V relief (optional) |
| barbican/_parallax_a.mjs:110 | `par_pennant_row` | plain pennants | V on the nearest |
| barbican/_parallax_a.mjs:104,108; _parallax_c.mjs:76 | `par_square_towers`, `par_slot_grids`, `par_bastion_hoarding` | tiny far pennants | leave: too small |
| barbican/_parallax_d.mjs:79 | `sil_banner_row` | silhouette banners | cut a V out of the cloth |

### Chainmarket
| file | piece | shows now | should become |
|---|---|---|---|
| chainmarket/_scenery_d.mjs:126 | `sc_guild_standard` [F] | dull green, undyed stripe, bell finial | own; add V beside |
| chainmarket/_scenery_e.mjs:170 | `sc_w_guild_sign` | heater board, "relief chain-link device" | own; add V beside |
| chainmarket/_bgobj_c.mjs:99 | `cm_duke_hall` | Chain Duke's green banners, emblem | own; hang one V banner |
| chainmarket/_bgobj_e.mjs:90 | `cm_watch_house` | green banner of "the Duke's men" | V banner |
| chainmarket/_large_b.mjs:86 | `lg_guild_porch` | green banner, bell-boss pilasters | own; V on banner |
| chainmarket/_large_c.mjs:91 | `lg_duke_gate` | chain-link frieze, banner | own; V banner |
| chainmarket/_large_a.mjs:110 | `lg_chain_gate` | posts bearing brass device | V seal on lock |
| chainmarket/_large_a.mjs:108 | `lg_money_changer` | brass device board | leave: trade sign |
| chainmarket/_parallax_b.mjs:120 | `par_duke_gable` | green banner | V banner |
| chainmarket/_surfaces_c.mjs:107 | `cm_arcade_soffit` | bell bosses | V seal bosses |
| chainmarket/_bgobj_e.mjs:88 | `cm_guild_chapel` | brass bell relief | leave: chapel's own |
| chainmarket/_scenery_b.mjs:89 | `sc_strongboxes_stacked` | wax seal | V seal, tiny |
| chainmarket/_parallax_d.mjs:78 | `par_s_vanes` | weathervanes | leave: not heraldry |

### Cinder, Rookeries, Barracks, Boneyards
| file | piece | shows now | should become |
|---|---|---|---|
| cinder/ | whole library | no heraldry found | add: cast-iron V plate; V banner on engine house (`_bgobj_*` `ci_engine_house`) |
| rookeries/ | whole library | none (`sc_w_vane`, _scenery_d:200, a plain vane) | add: torn V war banner, V notice |
| barracks/_bgobj_b.mjs:20 | `bk_flagstaff` [F] | two banners, red and slate halves, no device | V standard ×2 |
| barracks/_large_a.mjs:91 | `lg_flagstaff` [F] | "dull red-and-slate colours" | V standard |
| barracks/_scenery_e.mjs:215 | `sc_w_banner_bracket` [F] | red/slate regimental colours | V banner |
| barracks/_parallax_a.mjs:67 | `par_parade_flag` | red/slate flags on mast | V standard |
| barracks/_parallax_d.mjs:110 | `par_sil_flagstaffs` | silhouette flags | leave, or cut V |
| barracks/_large_b.mjs:116 | `lg_sentry_pair` | plain boxes | V relief on gables |
| barracks/_scenery_e.mjs:230 | `sc_w_qm_sign` | letters QM | leave: sign |
| barracks/_plats_b.mjs:61 | a ledge face | bell | V relief |
| boneyards/_scenery_w.mjs:265 | `sw_hatchment` | black lozenge: gold shield, black chevron and roundels | leave: a dead man's arms |
| boneyards/_bgobj_* | `mausoleum`, `deadHouse`, `bellTower` kit | bells as bells | leave: not heraldry; V over lych-gate optional |

### Wharf, Tanners, Mages' Rise, Dukes' Row
| file | piece | shows now | should become |
|---|---|---|---|
| wharf/_scenery_w.mjs:312 | `sw_green_pennant` | forest green, "pale anchor half worn off" | V banner (forest livery) |
| wharf/_large_b.mjs:209 | `lg_tide_post` | iron fish vane | leave: not heraldry |
| tanners/_scenery_x.mjs:149 | `sw_green_banner` [F] | forest guard banner, three tongues | V banner |
| tanners/_scenery_x.mjs:147 | `sw_watch_board` | "the Watch's great-lantern device" | own; V at the head |
| tanners/_bgobj_b.mjs:48 | `tnb_watch_house` | lantern tower, no arms | own; add V shield |
| tanners/_parallax_a.mjs:121 | `par_watch_house` | same, far | leave |
| tanners/_scenery_y.mjs:164 | `sc_watch_lantern` | lantern | leave: not heraldry |
| magesrise/_scenery_d.mjs:217 | `sf_blue_standard` [F] | the Rise's royal-blue standard | V standard (never gold on blue) |
| magesrise/_scenery_w.mjs:216 | `sw_blue_gonfalon` [F] | blue gonfalon, pale device | V banner |
| magesrise/_scenery_y.mjs:180 | `sc_banner_pole` [F] | "the ward's open eye in a ring" | own; V on one variant |
| magesrise/_scenery_x.mjs:146 | `sw_sigil_shield` | "a guardsman's heater … the Rise's pale arms (a capped tower)" | V shield |
| magesrise/_scenery_z.mjs:209 | `sx_torn_colours` | guard's blue banner trodden down | V banner, torn |
| magesrise/_bgobj_a.mjs:76 | `mrb_ward_gate` | royal-blue banners either side | V banners |
| magesrise/_large_b.mjs:155 | `lg_ward_gate` | chained ward gate | V seal on lock |
| magesrise/_scenery_d.mjs:221 | `sf_seal_press` | ward-seal press | leave: own |
| magesrise/_scenery_d.mjs:216 | `sf_sigil_post` | ward sigil | leave: own |
| magesrise/_extras_a.mjs:101 | `ex_sigil_inlay` | eight-point star of two squares in a ring | leave: ward-mark, not a crest |
| magesrise/_scenery_x.mjs:151 | `sw_dukes_writ` | ochre chain-mark | leave: own |
| magesrise/_parallax_c.mjs:112 | `par_ablaq_hall` | ward-eye banners | alternate V / eye |
| magesrise/_parallax_e.mjs:65 | `par_sil_banners` | silhouette ward-eye banners | cut V |
| magesrise/_parallax_a.mjs:94 | `par_loggia` (`bayFill`) | small banner | V banner |
| dukesrow/_bgobj_a.mjs:167 | `drb_ormolu_mansion` | pediment with Duke's arms | own; add V banner |
| dukesrow/_bgobj_b.mjs:147 | `drb_duke_statue` | Duke in grey stone, well modelled | leave: own |
| dukesrow/_bgobj_a.mjs:169 | `drb_garden_gate` | coronet over the gate | own; V beside |
| dukesrow/_large_a.mjs:200 | `lg_sedan_chair` | key on door | leave: own |
| dukesrow/_scenery_w.mjs:250 | `sw_livery_banner` [F] | grey silk, "Gilded Key under a coronet" | own; make a V sister piece |
| dukesrow/_scenery_w.mjs:249 | `sw_hatchment` | chevron and key | leave: own |
| dukesrow/_scenery_w.mjs:251 | `sw_cartouche` | "the duke's crowned cipher" | V relief |
| dukesrow/_scenery_x.mjs:181 | `sw_bust_console` | periwigged ancestor bust | leave: own |
| dukesrow/_scenery_x.mjs:183 | `sw_fire_mark` | sun in splendour | leave: insurer's mark |
| dukesrow/_scenery_z.mjs:237 | `sx_gate_crest` | fallen gilt gate crest | leave, or V in it |
| dukesrow/_parallax_a.mjs:105 | `par_garden_wall` | coronet | leave: own |

### Castle Approach (horns → V throughout)
| file | piece | shows now | should become |
|---|---|---|---|
| approach/_scenery_w.mjs:237 | `sw_horn_shield` | black flame horns on red | V shield |
| approach/_scenery_w.mjs:238 | `sw_banner_rod` [F] | "Velscour's gonfanon … the horns large on it" | V banner |
| approach/_scenery_w.mjs:239 | `sw_guard_lantern` | plate forged into two horns | leave: ironwork |
| approach/_scenery_w.mjs:241 | `sw_gate_notice` | red horns; edict sealed "with the castle's bell" | V + V seal |
| approach/_scenery_x.mjs:149 | `sw_saddle_rack` | blood-red saddlecloth | V on the cloth |
| approach/_scenery_x.mjs:150 | `sw_road_marker` | horns, VII, chevron cut deep | V relief (it sits by "VII": keep them distinct) |
| approach/_scenery_x.mjs:153 | `sw_toll_box` | horns in lintel | V relief |
| approach/_scenery_y.mjs:145 | `sc_gate_standard` [F] | black, red horns | V war banner |
| approach/_scenery_y.mjs:144 | `sc_ramhorn_hook` | ram's-horn hook | leave: not heraldry |
| approach/_scenery_b.mjs:158 | `sf_bolt_chest` | horns stencilled | V stencil |
| approach/_scenery_b.mjs:160 | `sf_shield_stake` | black heater, red horns | V shield |
| approach/_scenery_b.mjs:161 | `sf_broken_pavise` | split red pavise | V shield, broken |
| approach/_scenery_b.mjs:163 | `sf_warning_post` | red board, black horns | V painted |
| approach/_scenery_c.mjs:182 | `sf_banner_pole` [F] | red gonfalon, black horns | V standard |
| approach/_bgobj_c.mjs:107 | `apb_banner_pylon` [F] | great black horns, long banner | V standard, largest size |
| approach/_bgobj_a.mjs:101 | `apb_bell_shrine` | horns over niche | V relief |
| approach/_bgobj_a.mjs:100 | `apb_pinnacle_watch` | red streamer with horns | V banner |
| approach/_bgobj_b.mjs:64 | `apb_crossbow_tower` | banner, pavises with horns | V banner, V shields |
| approach/_bgobj_b.mjs:65 | `apb_retaining_arches` | banner pole | V banner |
| approach/_bgobj_kit.mjs:207 | `trilithon` (gate kit) | "flame-horn relief" | V relief |
| approach/_large_a.mjs:161 | `lg_pavise_rack` | four pavises, horn finials | V shields |
| approach/_large_a.mjs:158 | `lg_windlass_crossbow` | brand on bolt box | V brand |
| approach/_large_a.mjs:159 | `lg_milestone_shrine` | horns cut | V relief |
| approach/_large_b.mjs:128 | `lg_toll_bar` | horns on pier | V relief |
| approach/_large_b.mjs:129 | `lg_gibbet_cage` | "a red board with the horns" | V notice |
| approach/_extras_a.mjs:85 | `ex_paint_flaking` | mark in black, flaking | V, flaking |
| approach/_extras_a.mjs:89 | `ex_flamehorn_mark` | horns incised in ring | V relief |
| approach/_extras_b.mjs:80 | `ex_gate_passage_frame` | horns in keystone | V relief |
| approach/_extras_b.mjs:82 | `ex_spiked_coping` | spikes forked into horns | leave: spikes |
| approach/_extras_b.mjs:84 | `ex_banner_rod_bracket` | horns at tip | leave: ironwork |
| approach/_extras_c.mjs:122 | `ex_banner_pole` | horn finial, red gonfalon furled | finial → V; cloth is furled |
| approach/_extras_c.mjs:124 | `ex_wall_brazier` | horn-shaped bars | leave: ironwork |
| approach/_surfaces_b.mjs:9 | `ap_banner_wall` | two livery banners, horns | V banners |
| approach/_surfaces_b.mjs:27 | `ap_rusticated_gatestone` | horns in relief | V relief |
| approach/_surfaces_b.mjs:104 | `ap_pavise_wall` | two pavises, horns | V shields |
| approach/_plats_b.mjs:60 | `app_pavise_deck` | red/black pavises | V shields |
| approach/_plats_c.mjs:48 | `app_chain_banner_gallery` | red valance, horns | V on valance |
| approach/_parallax_a.mjs:105-107 | `par_basalt_crag`, `par_switchback_tiers`, `par_relieving_arches` | small horn banners | V banners |
| approach/_parallax_b.mjs:130-133 | `par_gate_curtain`, `par_outer_barbican`, `par_toll_terrace`, `par_guard_road` | banners, pavises, horn gate relief | V banners, shields, relief |
| approach/_parallax_c.mjs:113,114 (+`gorgeWall`) | `par_shrine_terrace`, `par_gully_bridge` | horns on shrine, banners | V |
| approach/_parallax_d.mjs:116 | `par_sil_banner_poles` | long red streamers | V if legible |
| phobos/tiles.mjs:188-190 | approach landmark bastion | two `mark` banners | V banners |

### Vesper Road, Grand Entrance, Library
| file | piece | shows now | should become |
|---|---|---|---|
| road.mjs:173 | two gate-passage banners | "the castle's banners": bell | V banners |
| road.mjs (gatehouse front) | outer wall | no arms seen | add V relief over the arch |
| hall.mjs:163 | banners on piers ×2 | red, gold bell | V banners |
| hall.mjs:167 | gallery banners ×2 | red, gold bell | V banners |
| hall.mjs:15-22 `lancet()` | four great windows | "the house device: an amber bell on a ruby roundel" | V in glass |
| hall.mjs:84 `greatBell()` | the Passing Bell | bronze, runes spell VELSCOUR | leave: a real bell; V on waist optional |
| library.mjs:142 | two end banners | bell | V banners |
| library.mjs:172 | carved over door | bell in hall stone | V relief |
| library.mjs:269 | librarian's desk | gilt bell | V seal |

### Keep
| file | piece | shows now | should become |
|---|---|---|---|
| keep/_bgobj_a.mjs:193 | `heraldic_window` | three heraldic lancets | V in the centre light |
| keep/_bgobj_a.mjs:194 | `rose_window` | bell at centre | V in glass |
| keep/_bgobj_a.mjs:197 | `gatehouse_arch` | bell | V relief |
| keep/_bgobj_a.mjs:198 | `shield_supporters` | bell shield, two horned hounds | V shield (keep hounds) |
| keep/_bgobj_a.mjs:189,190 | `high_table`, `hooded_hearth` | bell | V cloth, V relief |
| keep/_bgobj_a.mjs:195 | `hunt_tapestry` | hunt | leave: not heraldry |
| keep/_bgobj_b.mjs:179 | `herald_stand` | banner-lance and clarion, bell | V banner |
| keep/_bgobj_b.mjs:178,183 | `screens_gallery`, `feast_table` | bell | V relief / V cloth |
| keep/_bgobj_b.mjs:184 | `black_door` | bell boss | V seal |
| keep/_bgobj_b.mjs:185 | `ledger_wall` | bell | V seal |
| keep/_bgobj_b.mjs:176 | `corbel_arcade` | gargoyles | leave |
| keep/_bgobj_c.mjs:151 | `cloth_of_estate` | bell in gilt ring on backdrop | V banner (great V) |
| keep/_bgobj_c.mjs:152 | `hall_arch` | "a gilt boss with the bell" | V seal |
| keep/_bgobj_c.mjs:154 | `oriel_bay` | bell | V in glass |
| keep/_bgobj_c.mjs:155 | `banner_wall` | lesser lords: chevron, cross, saltire, bend, pale, chief, bell | bell → V banner; leave lords |
| keep/_bgobj_c.mjs:157 | `clarion_rack` | trumpet banners | V banners |
| keep/_bgobj_c.mjs:158 | `bell_board` | servants' bells | leave: real bells |
| keep/_large_a.mjs:514 | `state_bed` | bells on tester and head | V |
| keep/_large_a.mjs:512 | `great_hearth` | bell boss | V relief |
| keep/_large_a.mjs:509,510,511 | `war_table`, `gallery_screen`, `refectory_table` | bell | V |
| keep/_large_b.mjs:335 | `lg_armorial_overmantel` | "the achievement of arms" | V shield |
| keep/_large_b.mjs:334 | `lg_buffet_of_state` | bell crest | V relief |
| keep/_large_b.mjs:337 | `lg_tapestry_loom` | half-woven hunt, bell | V in weave |
| keep/_scenery_b.mjs:182 | `clarion_pennon` | bell | V |
| keep/_scenery_b.mjs:186 | `arms_plaque` | "painted arms of the household": bell | V shield |
| keep/_scenery_b.mjs:183 | `boar_plaque` | boar's head | leave |
| keep/_scenery_c.mjs:116 (_scenery_r2:90) | `pennon_staff` | bell | V banner |
| keep/_scenery_d.mjs:102 | `pennon_cord` | small bells | V on alternates |
| keep/_scenery_a.mjs:188 | `kettle_drums` | bell on drapes | V |
| keep/_scenery_e.mjs:96 | `fire_screen` | tapestry | V, optional |
| keep/_extras_a.mjs:142 | `ex_cracked_tile` | bell tiles | V tile |
| keep/_extras_b.mjs:23,75; :99 | oak door frame, `ex_heraldic_corbel` | bell boss; house shield | V seal; V shield |
| keep/_extras_c.mjs:79; :132 | springer, `ex_pier_banner` | bell | V relief; V banner |
| keep/_surfaces_a.mjs:107 | `heraldic_frieze` | several shields with charges | alternate V shields |
| keep/_surfaces_b.mjs:74 | `heraldic_tile` | heraldic floor tiles | V tile in the set |
| keep/_plats_a.mjs:76 | `shield_course` | shields, one a bell | V shields |
| keep/_plats_d.mjs:49 | `banner_batten` | bell on one cloth | V |
| keep/parallax.mjs:8 | `heraldic_glass` | bell glass | V in glass |
| keep/parallax.mjs:17 | `tapestry_court` | siege, coronation, standards | V on standards |
| keep/parallax.mjs:24 | `damask_hangings` | bell | V |
| keep/parallax.mjs:35 | `standards_walk` | bell standards | V standards |
| keep/_parallax_a.mjs:52,146,244,260; _parallax_b.mjs:157,180,219 | `hallArcade`, `minstrelFront`, `chimneyBreasts`, `pillarHall`, `officeCorridor`, `chainSwags`, `ribBays` | small bell devices | V, small |

### Cloister, Undercroft, Chapel
| file | piece | shows now | should become |
|---|---|---|---|
| cloister/_scenery_c.mjs:224 | `shield_relief` | "carved shield with a bell and acanthus" | V relief |
| cloister/_surfaces_f.mjs:121 | `bell_medallion_floor` | bronze bell in laurel | V seal inlay |
| cloister/_surfaces_d.mjs:10 | `ribbed_vault_bay` | bell boss | V seal |
| cloister/_plats_a.mjs:68,83 | capped ledge, `plinth_bell` | bell roundels | V relief |
| cloister/_plats_c.mjs:36 | hung ledge | bronze bell | V |
| cloister/bgobj.mjs:20 | `caryatid_porch` | gilt bell in pediment; two maidens | V relief; leave maidens |
| cloister/bgobj.mjs:11,21,27 | `mausoleum_front`, `memorial_obelisk`, `bronze_doors` | bell | V relief / V seal |
| cloister/_surfaces_b.mjs:36,88 | `quatrefoil_dado`, `fresco_plaster` | bell | V in dado; leave fresco |
| cloister/_large_a.mjs:100 | `knight_sarcophagus` | knight effigy, monks | V on his shield |
| cloister/_large_a.mjs:102 | `niche_statue` | woman with urn | leave: not heraldry |
| cloister/parallax.mjs:12 | `niche_statues` | eight blocky robed figures | overhaul; two niches → statue knights |
| cloister/parallax.mjs:28 | `parapet_statues` | flat dark figures | overhaul (silhouette) |
| cloister/_scenery_e.mjs:212 | `monk_statue` | stone monk | leave |
| cloister/_scenery_f.mjs:89 | `shell_niche` | small saint | leave |
| deco/_cloister_more.mjs:77 | `banner` | "wine cloth …, the bell in gold" | V banner |
| undercroft/_scenery_a.mjs:118 | `stave_barrel` | "the vintner's bell brand" | V brand |
| undercroft/_scenery_d.mjs:273 | `vintner_sign` | bell sign | own; leave |
| undercroft/_scenery_d.mjs:263 | `key_board` | bell | V |
| undercroft/_scenery_c.mjs:132 | meat safe | bell | V, optional |
| undercroft/_extras_c.mjs:47,54 | `vault_doorway`, timber lintel | bell carved over door | V relief |
| undercroft/_extras_d.mjs:33 | stone column | bell | V relief |
| undercroft/_large_a.mjs:152,153,155 | `vintner_desk`, `great_tun`, `wine_alcove` | bell carved | V relief / V brand |
| undercroft/_large_b.mjs:139; _large_c.mjs:123 | `larder_wall`, `vat_stair` | bell | V, optional |
| undercroft/_surfaces_a.mjs:49 | `cask_heads` | brand on casks | V brand |
| undercroft_bg_b.mjs:158 | wall banner | "oxblood with the bell in gold" | V banner |
| chapel/_scenery_e.mjs:103 | `hatchment` | black lozenge, arms and bell | V shield |
| chapel/_scenery_f.mjs:112 | `achievements` | knight's cloth and gear, bell | V |
| chapel/_scenery_g.mjs:130 | `pennant_swag` | plain swallow-tails | V on alternates |
| chapel/_scenery_g.mjs:132 | `pendant_boss` | hanging bell | leave bell; V on boss |
| chapel/_scenery_b.mjs:129 | `chest_tomb` | shields in quatrefoils | V shields |
| chapel/_scenery_e.mjs:102 | `brass_memorial` | engraved knight | V on his shield |
| chapel/_large_d.mjs:78 | `royal_pew` | "the arms": bell | V shield |
| chapel/_large_a.mjs:88,89 | `high_altar`, `pulpit_stair` | bell, statuettes | V on frontal; leave saints |
| chapel/_large_b.mjs:89 | `organ_case` | bell bosses | V seals |
| chapel/_large_c.mjs:80,82 | `rood_screen`, `chantry_altar` | bell, saints | V small; leave saints |
| chapel/_large_d.mjs:77 | `saint_shrine` | bell | leave: saint's |
| chapel/_surfaces_c.mjs:68 | `oxblood_hanging` | gold orphreys, no device | V banner |
| chapel/_surfaces_c.mjs:116 | `oak_bell_wainscot` | bell, lily, shield, raven panels | V on the shield panel |
| chapel/_surfaces_b.mjs:59 | `brass_effigies` | memorial brasses | V on a shield |
| chapel/_surfaces_d.mjs:41 | `effigy_slabs` | knight and prelate | V on knight's shield |
| chapel/_plats_b.mjs:49; _plats_d.mjs:50 | ledge faces | small bells | V relief |
| chapel/bgobj.mjs:13 | `canopied_tomb` | knight and lady, weepers | V shield on chest |
| chapel/bgobj.mjs:21,31 | `west_door`, `priory_gate` | statues in niches | leave saints; add V relief |
| chapel/parallax.mjs:14 | `reredos_tiers` | flat saints; predella of small emblems (star, crown, key, cup) | overhaul figures; one panel → V |
| chapel/parallax.mjs:16 | `tomb_recesses` | effigies | V shields |
| chapel (others) | `monk_saint`, `mourner_statue`, `saint_niche`, `broken_saint`, `pier_saint`, `weeping_angel`, `rood_beam` | holy figures | leave |

### Stacks, Lab, Aqueduct, Ossuary
| file | piece | shows now | should become |
|---|---|---|---|
| stacks/bgobj.mjs:32 | `archivist_throne` | "bell-and-book crest" | V over book |
| stacks/_surfaces_c.mjs:103 | `tooled_leather_floor` | "bell roundel" | V seal |
| stacks/_surfaces_b.mjs:117 | `tapestry_learning` | books, stars, quills | leave; V in border |
| stacks/_surfaces_b.mjs:37 | `parchment_notices` | wax seals | V seals, tiny |
| stacks/parallax.mjs:16 | `leather_panels` | bell | V |
| stacks/_scenery_e.mjs:152 | `double_sconce` | plain oak shield | V shield |
| stacks/bgobj.mjs:24 | `bust_row` | marble scholars | leave |
| lab/bgobj.mjs:36 | `curio_cabinet`; `gear_cabinet` | bell | V, optional |
| lab/bgobj.mjs:24; parallax.mjs:18 | `sigil_brazier`, `diagram_wall` | alchemical sigils | leave: not heraldry |
| lab/bgobj.mjs:34 | `gargoyle_fountain` | gargoyle | leave |
| lab/ | library as a whole | no castle arms | add V banner or V seal on a door |
| aqueduct/_bgobj_b.mjs:160 | `drowned_statue` | crude robed torso (cone and block) | overhaul → drowned statue knight with V shield |
| aqueduct/_surfaces_e.mjs:88 | `sluice_wheel_medallion` | hand-wheel in wave ring | leave; V on hub |
| aqueduct/ | library as a whole | no castle arms | add V relief on `sluice_head` |
| ossuary/_bgobj_a.mjs:59 | `osb_bone_arms` | "the castle's arms laid in bone, the bell at its heart" | V laid in bone |
| ossuary/_parallax_a.mjs:95 | `par_arms_wall` | arms in bone (`boneArms`, _bgobj_kit:444) | V laid in bone |
| ossuary/_bgobj_b.mjs:9 | `osb_lion_sarcophagus` | figures, lions | leave |
| deco/ossuary.mjs:59 | a wooden prop | bell | V |

### Armoury (the bell is the "company's" device)
| file | piece | shows now | should become |
|---|---|---|---|
| armoury/_bgobj_a.mjs:146 | `knightstatue` | boxy knight, tube arms, bell on breast | **statue knight** |
| armoury/_bgobj_d.mjs:159 | `knightpillar` | small robot-like knight in niche | **statue knight** |
| armoury/_large_a.mjs:133 | `plate_niche` | boxy suit (`suit()` kit); red banner with bell | rebuild suit; V banner |
| armoury/_large_c.mjs:151 | `scaffold_suit` | boxy suit, same kit | rebuild suit |
| armoury/_large_b.mjs:183 | `knight_statue` | mounted knight, planar; bell on plinth | overhaul; V relief, V on flag |
| armoury/parallax.mjs:13 | `armour_niches` | repeated blocky suits; quartered roundel, blue shield, plain banners | overhaul suits; V shields and banners |
| armoury/parallax.mjs:19 | `knight_frieze` | marching knights, bell flag | V on flag and shields |
| armoury/_bgobj_a.mjs:147 | `shieldmural` | great round shield, bell | V shield |
| armoury/_bgobj_b.mjs:134 | `bannerwall` | hung banners | V banners |
| armoury/_bgobj_b.mjs:135 | `greatwindow` | "the bell crest" | V in glass |
| armoury/_bgobj_d.mjs:155 | `horsebarding` | bell on caparison | V |
| armoury/_bgobj_d.mjs:157 | `shieldbay` | shields, every second a bell | V shields |
| armoury/_bgobj_d.mjs:158 | `crossedswords` | bell boss | V seal |
| armoury/_bgobj_d.mjs:160 | `trophyhall` | heads, pennants | V pennants |
| armoury/_bgobj_e.mjs:165 | `lancerack` | plain pennons | V pennons |
| armoury/_bgobj_e.mjs:166 | `battletapestry` | horsemen, flag | V on flag |
| armoury/_bgobj_a.mjs:144,145; _bgobj_c.mjs:115; _bgobj_e.mjs:167 | `siegetower`, `trebuchet`, `grandstair`, `jibhoist` | bell on cloth or metal | V |
| armoury/_large_d.mjs:133 | `stone_lion` | "lion on a bell shield" | V shield |
| armoury/_large_d.mjs:134 | `dais_standard` | company standard, bell | V standard |
| armoury/_large_e.mjs:116 | `trophy_shield_wall` | round shields | V shields |
| armoury/_large_e.mjs:117 | `halberd_doorframe` | bell, pennons | V |
| armoury/_large_e.mjs:119 | `company_banner_wall` | company banner | V banner |
| armoury/_large_e.mjs:120 | `shield_pegboard` | painted shields | V on some |
| armoury/_large_e.mjs:121 | `siege_tapestry` | siege | V on flags |
| armoury/_large_e.mjs:123 | `blade_sunburst` | blades round a bell shield | V shield |
| armoury/_large_e.mjs:124 | `bell_relief` | carved bell roundel | V relief |
| armoury/_large_f.mjs:206 | `banner_blue_long` | **blue with golden chevron** (Tessariel's colours) | V banner, not gold on blue |
| armoury/_large_f.mjs:207 | `pennon_row` | bell on ends | V |
| armoury/_large_f.mjs:212 | `armour_line` | hung armour, bell shield | V |
| armoury/_large_a.mjs:136 | `quintain_yard` | bell on target | V shield |
| armoury/_large_b.mjs:182,185 | `barding_stand`, `door_sconces` | bell | V / V relief |
| armoury/_large_c.mjs:147,153 | `stair_landing`, `battle_map_table` | bell cloth; standard | V |
| armoury/_scenery_b.mjs:74 | `standard_pole` | bell | V standard |
| armoury/_scenery_d.mjs:90 | `hung_shield` | painted shield | V shield |
| armoury/_scenery_d.mjs:93 | `banner_pole` | bell | V banner |
| armoury/_scenery_e.mjs:119 | `tabard_rail` | bell on tabards | V (`tabard()` helper) |
| armoury/_scenery_e.mjs:120 | `shield_rows` | rows of shields | V on some |
| armoury/_scenery_f.mjs:191 | `pennant_stand` | iron bell | V |
| armoury/_extras_c.mjs:160 | `ex_bell_column` | "the castle's bell in bronze" | V seal |
| armoury/_extras_c.mjs:161 | `ex_shield_pier` | three heaters, red and gold traces | V shields |
| armoury/_extras_b.mjs:112 | `ex_boss_newel` | domed boss | leave, or tiny V |
| armoury/_surfaces_a.mjs:80 | `shield_frieze` | carved shields | V relief on alternates |
| armoury/_surfaces_d.mjs:91 | `stair_brick_stencil` | stencilled bell | V stencil |
| armoury/_plats_a.mjs:83,94 | `bannerpole`, ledge face | bell | V |
| armoury/_plats_b.mjs:61; _plats_c.mjs:26; _plats_d.mjs:67 | `shieldrow`, ledge, `shieldblock` | shields on edge; bell | V where a face shows |
| armoury/parallax.mjs:7,8,10,12,18 | `arms_bays`, `hammer_trusses`, `banner_gallery`, `shield_boards`, `parade_wall` | bells, plain charges | V |
| armoury/parallax.mjs:22,25,29,31,32 | `trophy_wall`, `tapestries`, `spear_forest`, `garrison_roofs`, `hanging_curtain` | bells, plain charges | V (cut out in silhouettes) |
| deco/armoury.mjs:67,87,126,139 | `shieldStack`, quintain, crossed swords, `banner` | company paint; "the bell in gold on red" | V shield / V banner |

### Conservatory to Ramparts
| file | piece | shows now | should become |
|---|---|---|---|
| conservatory/_surfaces_b.mjs:140 | `fretSpandrel` | bell in fretwork | V relief |
| conservatory/ | rest | bells as bells; no arms | add cast V over `ex_iron_door_frame` |
| menagerie/_scenery_w.mjs:247 | `sw_chimera_shield` | the Chimera | own; add V beside |
| menagerie/_bgobj_c.mjs:92 | `mnb_chimera_gate` | Chimera over gate | own; V below or beside |
| menagerie/_parallax_e.mjs:76 | `par_sil_emblem_banner` | Chimera banner on mast | own; V on the lodge pennant |
| menagerie/_large_a.mjs:254 | `lg_beast_wagon` | Chimera panel, bell crest | leave: own |
| mirrors/_bgobj_c.mjs:51 | `mib_glass_bell` | "The device: a bell of glass" | V of glass in the frame |
| mirrors/_bgobj_a.mjs:76 | `mib_great_mirror` | crested with bell | V crest |
| mirrors/_plats_a.mjs:88 | `mip_frame_top` | bell on frame | V |
| mirrors/_large_a.mjs:194,196 | `lg_catoptric_cabinet`, `lg_pier_glass` | "the castle's bell" crest | V crest |
| mirrors/_large_c.mjs:111 | `lg_bridge_balustrade` | bell turned in stone on pier | V relief on panel; leave finial |
| mirrors/_large_c.mjs:112 | `lg_girandole_console` | bell boss | V seal |
| mirrors/_extras_b.mjs:31 | `ex_door_frame` | bell | V |
| mirrors/_scenery_x.mjs:163 | `sw_medallion` | mourning medallion | leave |
| mirrors/_scenery_z.mjs:153 | `sx_fallen_crest` | crest fragment | V fragment |
| foundry/_bgobj_c.mjs:89 | `fob_founders_arch` | "the device (a bell between two s…)" | own; add V relief |
| foundry/_extras_b.mjs:142 | `ex_tie_rod` | cast plate, castle's bell | V relief |
| foundry/_extras_c.mjs:64 | `bronzeColumn` | bell | V relief |
| foundry/_scenery_x.mjs:49 | fire buckets | bell painted | V |
| deco/foundry.mjs:62,171 | new bell; plate | "the castle's own device cast on its waist" | V cast on it |
| clock/_scenery_w.mjs:95 | `sw_plate` | "stamped bell emblem" | V stamped |
| clock/_surfaces_c.mjs:42 | `ck_frame` | bell | V |
| clock/_scenery_b.mjs:39 | `sf_chest` | bell | V |
| observatory/_extras_b.mjs:75 | `ex_capital` | bell | V relief |
| observatory/_parallax_* | `par_sil_weather` | vanes | leave |
| observatory/ | library as a whole | no arms | add V on `ex_door` lintel |
| ramparts/_scenery_a.mjs:87 | `sf_reserve` | ready shield | V shield |
| ramparts/_scenery_a.mjs:114 | `sf_lanyard` [F] | "torn bell pennant" | V war banner |
| ramparts/_scenery_w.mjs:24 | `sw_stump` [F] | torn watch banner | V, torn |
| ramparts/_scenery_w.mjs:87 | `sw_relief` | "bell cut into a dark stone slab" | V relief, or leave (alarm) |
| ramparts/_scenery_x.mjs:14 | `sw_lost` | shield, three talon cuts | V shield |
| ramparts/_scenery_x.mjs:60 | `sc_halyard` [F] | forked watch signal | leave: signal; V optional |
| ramparts/_extras_b.mjs:69 | `ex_mast` [F] | "long split war flag" | V war banner |
| ramparts/_large_a.mjs:15 | `lg_roost` | mail and shield in nest | V shield, small |
| ramparts/_parallax_b.mjs:133 | `par_sil_poles` [F] | flies on poles | leave, or cut V |
| ramparts/_parallax_b.mjs:123 | `par_sil_vane` | vanes | leave |
| deco/ramparts.mjs:99,107,124 | `shields`, `pennon` [F], `bannerHung` [F] | bell shields; war banner with bell | V shield / V banner |
| deco/ramparts.mjs:83 | bronze-fitted prop | gold bell | V |

### Oubliette, Spire
| file | piece | shows now | should become |
|---|---|---|---|
| oubliette/_large_a.mjs:82 | `cell_front` | bell on lock plate | V seal |
| oubliette/_large_b.mjs:106 | `iron_maiden` | bell on iron head band | V relief |
| oubliette/_bgobj_a.mjs:117 | `gut_furnace` | brand forge | V brand iron |
| oubliette/_extras_* | `ex_scratched_names` | bell scratched by a prisoner | leave, or a defaced V |
| collections/gaolPieces.mjs:91,95 | `shield()`, `pennant()` (about 10 gaol pieces) | bell | V shield / V banner |
| collections/gaolRelief.mjs:88; pitWalls.mjs:20; pitLedges.mjs:22; pitProps.mjs:17 | gaol and pit surfaces | bell | V |
| spire/_scenery_w.mjs:15 | `sw_arms` | "horns on a fluted kite" | V shield |
| spire/_scenery_w.mjs:32,89 | `sw_flight`, `sw_roundel` | wing tablet; seal in six lobes | V seal |
| spire/_scenery_y.mjs:14 | `sc_arms` [F] | hall standard, forked hem | V standard |
| spire/_scenery_x.mjs:76 | `sc_boss` | pendant below horns | V seal |
| spire/_scenery_x.mjs:34 | `sw_seal` | lintel, boss, spikes | V seal |
| spire/_scenery_c.mjs:88 | `sf_emblem` | "one horn boss on its edge" | V seal |
| spire/_scenery_c.mjs:82; _scenery_b.mjs:89 | `sf_socket`, `sf_crown` | snapped pole; thorn crown | leave |
| spire/_scenery_a.mjs:20 | `sf_urn` | horns | V |
| spire/_large_a.mjs:202 | `lg_banner` [F] | procession standard | V standard |
| spire/_bgobj_a.mjs:112 | `spb_pylon` [F] | state standard | V standard |
| spire/_bgobj_a.mjs:14 | `spb_throne` | empty throne, no arms noted | V over the seat |
| spire/_surfaces_b.mjs:33,67,24 | `sp_brand`, `sp_seal`, `sp_rent` | paired horns; throne seal | V relief / V seal |
| spire/_surfaces_c.mjs:131 | `sp_keystone` | horn boss | V seal |
| spire/_extras_a.mjs:79 | `ex_brand` | "charred twin horns" | V brand |
| spire/_extras_b.mjs:52,58 | `ex_flight`, `ex_crest` | wing and thorn cornices | V at centre boss |
| spire/_plats_b.mjs:89 | `spp_rod` | cloth loops | leave |
| spire/_parallax_b.mjs:117 | `par_seal` | huge red flame-horn relief, flat facets | V seal, largest |
| spire/_parallax_b.mjs:93 | `par_armoury` | round shields | V shields |
| spire/_parallax_c.mjs:103 | `par_sil_vanes` [F] | "flame horns stitched into forked tails" | V |
| spire/_parallax_a.mjs:156 | `par_trophies` | captured poles "under the horn mark" | V over; leave captives |
| spire/_parallax_a.mjs:~16 | `par_audience` | throne, standard | V standard |
| spire/_parallax_c.mjs:75 | `par_sil_belfry` | horns | V |
| spire/_parallax_kit.mjs:330 | `standard()` kit | shared by the standards above | put V here once |

### Shared (tiles, doors, props)
| file | piece | shows now | should become |
|---|---|---|---|
| tiles.mjs:326 | `hangBanner()` | bell by default; used by keep, chapel, ramparts, spire | V banner default |
| tiles.mjs:345,700 | keep and stacks door tympana | bell | V relief |
| tiles.mjs:351 | heraldic banner on standard | bell | V standard |
| tiles.mjs:361 | tapestry | "the bell in a roundel" | V in roundel |
| tiles.mjs:571,648 | `glassLancet()` | device roundel | V in glass |
| tiles.mjs:659 | chapel frontal | bell | V |
| tiles.mjs:668 | chapel bell in frame | "the house device" | leave: a bell |
| tiles.mjs:842 | `shield()` kit | charge callback | pass the V as charge |
| tiles.mjs:898 | armoury door | small shields | V shields |
| tiles.mjs:907 | suit of plate on stand | ellipse and rect suit | rebuild (statue knight kit) |
| tiles.mjs:914 | board of company shields | cross, stripes | V shields |
| tiles.mjs:1121 | bronze machine | bell | V, optional |
| tiles.mjs:1207-1210 | ramparts flag | bell | V banner |
| tiles.mjs:1251 | iron maiden | simple shut figure | rebuild; V on lock |
| tiles.mjs:1275,1280,1285,1287,1302 | spire floor, door, glass, obelisk, hanging | `SIGIL` horned ring with an eye (:583) | V |
| tiles.mjs:1288 | "the Dark Lord in black stone" | flat horned, cloaked figure, sigil on plinth | overhaul; V on plinth |
| tiles.mjs:1355 | `gSealGaol()` | black iron double gate, box lock | V seal on lock |
| tiles.mjs:1370,1383 | `gSealKeep()` | "the bell cast in a roundel" | V seal |
| tiles.mjs:1440 | shared fitting in gate atlas | bell | V relief |
| door.mjs:64,148,177 | three door kinds | bell in bronze or gold | V seal |
| plats.mjs:33 | cloister ledge | marble bell | V relief |
| phobos/house.mjs:136 | `banner()` | `mark`: iron ring, red horns | **V banner (fixes every city front at once)** |
| phobos/house.mjs:205; looks.mjs:10,24,30 | house fronts with 'banner' | same mark | follows |
| phobos/tiles.mjs:78 | barracks street prop | rack or board | V, optional |
| phobos/tiles.mjs:136,144,200 | district landmarks | `mark` banners | follows |
| phobos/tiles.mjs:147 | magesrise tower | pennant, wards | V banner |
| collections/district.mjs:25,227 | `device()`, `banner()` | per-district 9 px crest | V for military and castle ids |
| collections/extension.mjs:54,389 | `seal()`, `crest()` | plain seal, crest | V seal |
| collections/paint.mjs:107,169 | shrine and ledge seals | bell | V |
| deco/keep.mjs:23,78,90,116,127,135 | props, tapestry, crossed swords, `pennant`, `banner` | bell; chevrons on banner | V |
| deco/keep.mjs:27 | `armour()` | suit of plate on stand | rebuild if used large |
| deco/chapel.mjs:136,186 | `banner`, `pennon` | "the bell on a blue field, a fringe of gold" | V banner, **not blue and gold** |
| deco/chapel.mjs:161 | `brass()` | engraved knight | V on shield |
| deco/spire.mjs:106,123,141 | `batBanner`, `sigilShield`, `longBanner` | horned sigil on violet | V |

### Foes
| file | foe | bears now | should become |
|---|---|---|---|
| foes/_redspear, _redsword, _redhalberd, _redbow, _redshield, _wallarcher | blood-red line | Velscour's gilt V | done (redraw to the new V grid if wanted) |
| foes/_ironsword.mjs | Iron Ward swordsman | gilt V on kite shield | done |
| foes/_heads.mjs:608 | `DEVICES.v` | 5 px V | match heraldry's small size |
| foes/soldiery.mjs:20-24 | blood, gilt, royal, forest liveries | V | done |
| foes/soldiery.mjs:22 | bone livery | skull | own (Bone Guard); leave |
| foes/soldiery.mjs:25 | watch livery | open eye | own (Lantern Watch); leave |
| foes/panoply/dead.mjs `knightcaptain` | knight-captain | gilt V (7 px) on his near pauldron | done |
| foes/_standardbearer.mjs:5 | Iron Ward standard-bearer | gold standard, **iron tower** | V standard |
| foes/panoply/ironguard.mjs `bannerknight` | Banner Knight | gold V (15 px) on his red banner, right way round from both sides | done |
| foes/panoply/axeknight.mjs | Axe Knight | gilt V (7 px) on his near pauldron | done |
| foes/panoply/garrison.mjs `shieldknight` | Bulwark Knight | gold V on a blood-red heater (was a bell, gold on blue) | done |
| foes/_lancer.mjs:49 | Lancer | plain wine pennon | V pennon |
| foes/_knellwarden.mjs:129 | Knell Warden | violet tabard, copper bell | leave: bell is his theme |
| foes/_bellwarden.mjs | Bell Warden | bell-bronze armour | leave: theme |
| foes/_skullknight.mjs:50 | Skull Knight | Guard's skull in bone | leave: own |
| foes/_gatehouse_lords.mjs:117 | lord | blood sigil on breast | V, small |
| foes/_gatehouse_ward.mjs:144 | Watch | "the Watch's open eye" | leave: own |
| foes/_squire.mjs, _hammerknight.mjs | Squire, Hammer Knight | plain moss | leave, or small V |
| foes/_vowblade.mjs:115 | Vowblade | wine cross on white | leave: his vow |
| foes/_vesperguard.mjs:107 | Vesper Guard | ribbed pavise, teal pale, ivory pennon | leave; V on pavise possible |
| foes/_glacialknight.mjs | Glacial Knight | crystal in ice shield | leave |
| foes/_charnelknight.mjs | Charnel Knight | rotted green rags | leave |
| foes/_skylancer.mjs:166; _kiterider.mjs:17,166 | Sky Lancer; Kite Rider | red/cream pennon; Velscour's red cloth with roundel | pennon leave; kite → torn V |
| foes/bones.mjs:558 | Pavise Bones | "painted with the castle's bell" | V shield |
| foes/bones.mjs:460 | Pike Ossuant | torn wine tabard | torn V |
| foes/servants.mjs:157; _recast_court.mjs:214 | Herald | quartered tabard, four gilt dots; "the castle's banner" on trumpet | V tabard, V banner |
| foes/_recast_court.mjs | Footman | plain livery | V button or badge, optional |
| foes/regents.mjs:216 | Regents | sun and moon, per pale | leave: own |
| foes/deep.mjs:245 | bell crab | cracked bronze bell | leave |
| bosses/_knight.mjs:163,173,179 | shared knight: `standardPaint`, `markPaint`, `shieldPaint` | red banner; "an iron ring with two red flame horns" | **V (fixes the barracks general and the approach lord)** (both are painted elsewhere now: done in `bosses/barracks.mjs` and `bosses/approach.mjs`) |
| bosses/_knight.mjs:335 | great helm | flame horns on crown | leave: helm form |
| bosses/approach.mjs:114,155,157 | pavises, arms over gate, tower banners | ring and horns | done: his shield (31 px, crowned), his tabard, the pavises, the arms over the gate, the tower banners |
| bosses/hall.mjs:154,156,252 | hall knight tabard, shield | castle's gold bell | done: V tabard, V shield |
| bosses/keep.mjs:54,174,207,234,259,273 | heralds, Seneschal | "the castle's bell, the device every herald wears" | done: the V on Gules' banner and the heralds' tabards, a V seal on the Seneschal's chain |
| bosses/cloister.mjs:240 | Marble Warden | gilt bell on tabard | done |
| bosses/armoury.mjs:75 | Elder and suits | "the device: a silver pale" | done: the Elder's tabard bears the V; the Younger's blue shield keeps its silver pale (no gold on blue) |
| bosses/_spire_lord.mjs:209 | Velscour | "a trident in a ring" on tabard and over throne | **V, first priority** |
| bosses/_spire_unbound.mjs:336 | throne back | his sigil in gilt frame | V |
| bosses/tanners.mjs, boneyards.mjs, dukesrow.mjs | Watch bosses, Duke Ormolu | Watch / Duke's own dress | leave: own |
| packs/relics.mjs:49 | Black Iron Sigil | "the bell of Velscour raised on its face" | V seal (check item text) |

### Flat or crude humanoid figures in environment art
I opened the images marked *; the rest I judged from the code.
1. `armoury/_bgobj_a.mjs:74 knight()` (`knightstatue`)*: box torso, tube arms. The worst one, and it is colossal.
2. `armoury/_large_kit.mjs:69 suit()` → `plate_niche`*, `scaffold_suit`*: toy-robot suits.
3. `armoury/_bgobj_d.mjs:99 knightPillar()`*: same look, small.
4. `armoury/_parallax_a.mjs:~95 armourNiches`*: seven repeated robot suits.
5. `armoury/_large_b.mjs:112 knightStatue()`*: mounted knight in flat planes.
6. `armoury/_parallax_b.mjs:98 knightFrieze()`*: acceptable as relief, but blocky.
7. `aqueduct/_bgobj_b.mjs:62 drownedStatue()`*: ball head on a cone.
8. `cloister/_parallax_kit.mjs:88 figure()` → `niche_statues`*, `parapet_statues`*, `chapter_front`: chess-piece figures.
9. `cloister/_large_a.mjs:68 nicheStatue()`*: simple geometric torso.
10. `chapel/_parallax_b.mjs:26 reredosTiers`*: near-flat grey saints.
11. `chapel/_bgobj_kit.mjs:28 statue()` and `_large_kit.mjs:29 statuette()`: share the simple build.
12. `tiles.mjs:1288` Dark Lord statue, `:907` suit of plate, `:500` veiled saint, `:662` saint in niche, `:1251` iron maiden: ellipses, polygons and rects through `render()`.
13. `deco/keep.mjs:27 armour()` and `deco/cloister.mjs:40 brokenStatue()`.
14. Plates, not human but the same flat kit: `panels/rookeries.mjs` raven*, `panels/menagerie.mjs` beast head, `panels/road.mjs` winged watchers*, `commissions.mjs:217` eclipse throne*.

**Good as they stand, and useful as references:** `caryatid_porch`*, `drb_duke_statue`*, the Duke in `panels/dukesrow.mjs`*, the Keep's warden*.

### Highest-leverage order
1. `phobos/house.mjs:136`
2. `bosses/_knight.mjs:173`
3. A V sibling for `env.banner` / `hangBanner`
4. The approach `horns` helpers
5. `spire/_parallax_kit.mjs:330` plus the spire `horns`
6. `commissions.mjs:259,272,276`
7. The armoury suits

### Limits
- Pieces were found by name, comment, catalog text and calls to device helpers. A device painted inline with no telling name or comment could be missed.
- Some "shows now" entries for bell pieces come from the helper call only, so I know a bell is painted there but not how prominent it is.
- Line numbers marked `~` are approximate.
- `docs/` has no catalog for hall, library or road. Those were read from their painters.
