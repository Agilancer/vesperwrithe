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
- `tools/art/panels/phobos_gate.mjs`: repainted whole with the atelier (the worked example of a plate bearing the V).

## The inventory: what is left for each area's session

Do not repaint from this table without looking at the piece. "V banner" and the like mean the function of that name in
`tools/art/heraldry.mjs`.

