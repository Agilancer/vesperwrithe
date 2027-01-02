# Handoff: Velscour's new V, and putting it up over the rest of the game

> **1 January 2027, conversion complete.** The shared shields, banners, seals, reliefs, tabards and atlas painters
> now take the same grids as the title by default. The earlier opt-in steps and counts below are historical.
> Run `node tools/v_marks.mjs all` to trace calls. Hand-painted pins and angled shields need separate inspection.
> Bake every affected room, sprite and phase pack when changing these shapes. Keep the title original.

For whoever (any Claude session, any account) is asked to change more of the V's in this game.

**The owner's order, 23 December 2026.** Look at Velscour's V in the `bm` repository, use it "for direct inspiration to create an new V",
put it on the title screen, and write this document "with examples for the repo and the other Claude accounts to use to change the
rest of them in game in later sessions".

**Where things stand**

| | |
| --- | --- |
| The new mark | made: `tools/art/heraldry_horned.mjs`, six sizes |
| The title screen | done: the war banner on the right-hand crag (`flag()` in `tools/art/title/scene.mjs`) |
| Everything else in the game | **still the old V, on purpose.** `node tools/v_marks.mjs` counts what is left (111 places on the day this was written) |
| The game's name on the title | not this mark. The lettering is the owner's own logo (`tools/art/title/source.png`): leave it alone |

Read this, then `docs/HERALDRY.md` (where the V may go, and how many), then the art handoff of whatever area or foe you are changing.

---

## 1. What it is taken from

![the V in the bm repository](velscour_v/1_reference_from_bm.jpg)

The owner's repository `Agilancer/bm`, folder `art/interior/cut/` (looked at in commit `128d5da`), left to right: `vel_a_0`, `vel_c_0`, `vel_d_1`
(his church's banners), `cata_9_0`, `cata_10_0` (the same mark on the stones of his catacombs). Open them and look before you paint. That
repository's README, "The two sides", has the law that this one keeps too: **V is Velscour, T is Tessariel, and they are never found together.**

These are paintings, a thousand pixels tall. Ours is a new mark set by hand in this game's pixels. Never paste, trace or scale theirs in.

## 2. What makes it his

![its parts at 47](velscour_v/4_parts.png)

(False colours, so that the parts can be told apart: white the lit face, pale blue the body, dark blue the face in shade, red the dagger, gold the ring.)

1. **Two forged blades that meet**, each with a ridge down it. Not a letter with serifs.
2. **The heads sweep up into horns.** They are Velscour's own: on the title the sun hangs between his. The tip is one pixel, a thorn.
3. **A barb** turned in under each horn, and **thorns** standing off the outer edges.
4. **The foot is a dagger's point**, drawn long, with a barb on either side.
5. **The light is on the left blade, the shade on the right.** Never mirror it and never paint both alike: that is what the old V had too, and what
   keeps it from being a chevron.
6. **The dagger** driven down between the blades and **the broken ring of thorns** behind them are a second metal, darker than the V. They are
   context, and the first things to go: 31 and 47 have both, 23 has the dagger alone, 15 and under have neither. `plain: true` leaves both off.

![every size, the old one over the new](velscour_v/2_every_size.png)

Top left the old one. Under it the new one on blood red, then on black; at the right the war one, and cut in stone.

| name of the size | the V alone, w x h | with the dagger, h | good for |
| --- | --- | --- | --- |
| 7 | 7 x 7 | - | a door boss, a pauldron, a plinth's die |
| 11 | 11 x 11 | - | a small shield, a seal, a tabard |
| 15 | 15 x 15 | - | a foe's shield, a small banner |
| 23 | 21 x 28 | 34 | a shield on a wall |
| 31 | 29 x 41 | 49 | a banner 40 px wide and up |
| 47 | 43 x 58 | 69 | a great banner, a centrepiece |

**The names are places, not heights.** They are the old V's numbers, so that a size in old code still names the right slot; but from 23 up the new
one is taller than its name. Code that centres it by its number (`y - 15`, `VEE[n].length`) will set it too low: ask `hornedGrid(size, { plain }).h`.

## 3. Its colours

`HORNED_LIVERY` in the module. Master ramps only.

| livery | cloth | bands | the V | dagger and ring | where |
| --- | --- | --- | --- | --- | --- |
| `blood` | blood red | black, a steel thread inside, a lit selvedge | **steel** | black iron | his own: the first choice |
| `black` | black | blood red | **steel** | blood red | his household; a second banner beside a red one |
| `war` | black | dark red | **blood** | darker blood | war, breaches, torn cloth |

- On **cloth** the new V is steel, as it is in `bm`. The old one was gold.
- On **shields, seals, tabards and anything made of metal** the carriers of `heraldry.mjs` still paint it in the thing's own metal: gold on red, bronze on
  bronze, cut in stone. The order did not say to change that, so the examples below keep it. If the owner wants steel there too, it is one word
  a call (`metal: ENV.marble.slice(...)` or a livery); ask with a picture of both, not in the abstract.
- **Never gold on blue** (that is Tessariel's), and never this mark in Bellmourn or the Gallowswood. Steel on blue is allowed, as before.

## 4. How to paint one

![each thing that bears it, old and new](velscour_v/3_carriers_old_and_new.png)

In the order of the picture. `import { shield, seal, tabard, vee, relief, veeAt } from '../heraldry.mjs'` and `import { hornedBanner, horned } from '../heraldry_horned.mjs'`.

```js
// the three banners: his great banner whole, tabs over an iron rod, a hem in three tongues
hornedBanner(img, { cx, top, w: 44, len: 108 });                       // blood
hornedBanner(img, { cx, top, w: 44, len: 108, livery: 'black' });
hornedBanner(img, { cx, top, w: 44, len: 108, livery: 'war' });

// the five below: every carrier in heraldry.mjs takes two more words
shield(img, cx, top, { w: 44, horned: true, plain: true });
shield(img, cx, top, { w: 33, livery: 'gold', horned: true, plain: true });
shield(img, cx, top, { w: 33, mono: ENV.stone, horned: true, plain: true });   // a statue's, cut in its own stuff
seal(img, cx, cy, 17, { R: ENV.bronze, horned: true });
tabard(img, cx, top, { w: 26, horned: true });

// the mark by itself
horned(img, cx, top, 31, { livery: 'black' });                          // flat, on a door, a board, a sign
vee(img, cx, top, 23, ENV.gold, { horned: true, plain: true });         // in a ramp of your own
relief(img, cx, top, 31, ENV.stone, 4, { horned: true });               // cut into stone; raised: true stands it out
const at = veeAt(15, cx, top, { horned: true, plain: true });           // which part is at (x, y): '+', '#', '-', 'd', 'D', 'o' or null
```

- The size is chosen for you (the largest that fits). Give `size` only to go smaller.
- `plain: true` on anything under about 40 px wide, on every shield, and wherever something else already crowds the mark.
- `hornedBanner` also takes `size`, `band` (its side strips' width), `rag` (px of tatter), `folds`, `seed` (give each its own), `rod: false` (it hangs from
  what is there), `edge: false` (no lit selvedge). Below 24 px wide it is only a strip: use a shield instead.
- Asked with nothing, every carrier paints the **old** V exactly as before. That is deliberate: you can change one area and bake it without moving another.

## 5. Changing an area, step by step

The Barbican's yard was tried this way in a scratch copy (nothing of it is in the repository). Old and new, in the room:

![two banners of the Barbican's yard, old and new](velscour_v/5_one_room_tried.png)

1. `node tools/v_marks.mjs` for the count by area; `node tools/v_marks.mjs phobos/barbican` for every call in one painter, with its line.
   `horned` at the head of a line means it is done.
2. Look at the room as it is: `node tools/overview.mjs <room id> <before.png>`.
3. **Most areas hang their banners through one helper.** Change it there and all of them follow. In `tools/art/phobos/barbican.mjs`:

   ```js
   // before
   function redBanner(P, layer, cx, y, w, h, o = {}) { if (CLOTH.bare && o.out) return; const I = new Img(w + 12, h + 16);
     vBanner(I, { w, len: h, ...o }); P[layer].blit(I, round(cx - w / 2 - 6), y - 4); }
   // after
   function redBanner(P, layer, cx, y, w, h, o = {}) { if (CLOTH.bare && o.out) return; const I = new Img(w + 24, h + 16);
     hornedBanner(I, { w, len: h, seed: cx, ...o }); P[layer].blit(I, round(cx - w / 2 - 12), y - 4); }
   ```

   The picture is 12 px wider (so the blit is 6 further left) because the new rod has a star at each end; at the old width they are cut off.
   A helper that already leaves 15 px a side wants no change but the name.
4. Its shields, seals and reliefs: add `horned: true, plain: true` to each.
5. **Look at the options left over.** `tail`, `crown`, `chevrons` and `fringe` mean nothing to `hornedBanner` and are ignored; `livery: 'red'` and `'gold'` are the
   old names (now `'blood'` and `'black'`), and **a name it does not know throws**. A helper that passes `livery: 'red'` along must be changed with it.
6. Bake that area alone (section 6), look at the room again beside the first picture, at 1x and at 4x.
7. Run the checks, then commit the painter **and** the baked `assets/` together. Tell the owner which areas are done.

Do it an area at a time, in the order he meets them (the Approach, the Gate, the Barbican, on through the city, the Road, the castle). Within one room never leave
an old V beside a new one.

## 6. What to bake, and what must pass

| what you changed | bake | then |
| --- | --- | --- |
| a room painted whole (`tools/art/phobos/*`, `tools/art/castle/*`) | `node tools/bake_rooms.mjs <area or room id>` (`--dry --png <dir>` to look first and write nothing) | `node tools/check_flags.mjs`, `check_phobos.mjs` or `check_castle.mjs` |
| a district's landmark plate, a statue (`commissions.mjs`, `panels/`) | `node tools/art/commissions.mjs <district>` | `node tools/art/panels/_sheet.mjs <district> <out dir>` |
| `panels/_statue.mjs` | every room and plate with a statue in it | as above, for each |
| a boss | `node tools/bake_packs.mjs boss_<area>` | `node tools/boss_sheets.mjs <out dir> <area> <base revision>` |
| the knights (`foes/panoply/`) | `node tools/bake.mjs` | `node tools/check_panoply.mjs` (0 faults), `node tools/check_enemy_art.mjs <base revision> <kind> ...` |
| the castle gate's film (`packs/keepgate.mjs`) | `node tools/bake_packs.mjs keepgate` | `node tools/film_sheets.mjs <out.png> "<query>"` |
| a room with a Wayring in it | `node tools/bake_ringviews.mjs` (serve first) | `node tools/check_ringviews.mjs` |
| anything at all | | `node tools/check_comments.mjs`, and `node tools/shot.mjs "<query>" <out> "<script>"`: no console errors |

## 7. Things that will catch you

- **Cloth out of doors waves.** `hornedBanner` does as `banner` does: while `CLOTH.bare` is set it paints only its rod, and the bake cuts the cloth out. If a helper
  has its own test (`if (CLOTH.bare && o.out) return`), keep it. A banner that is a piece of an area library needs its box in `SPECS` (`src/flags.js`) measured again:
  the new hem is a different shape.
- **Black bands on dark stone vanish.** That is what the lit selvedge is for (found in the trial above). Do not turn it off without looking at 1x.
- **The knights' own helper.** `VEE(size, R, dark, o)` in `tools/art/foes/panoply/body.mjs` hands `o` on, so `VEE(15, GD, NB[0], { horned: true, plain: true })` works; but it
  paints any letter it does not know in the body's tone, so **always `plain`** there, or the dagger and ring come out gold.
- **`VEE[15].forEach(...)` straight off the grid** (the Capstan Bull, `bosses/barbican_new.mjs`): his look is **not to be changed** (the owner's order). Leave him.
- **Foes.** Every other clip of the kind must stay pixel for pixel (`docs/ENEMY_ART_HANDOFF.md`). A knight's shield turns: look at it in every clip, not only standing.
- **At 5 px** (`DEVICES.v` in `foes/_heads.mjs`) a V is a wedge whatever it is meant to be. Leave it.
- **The Keep's bell stays** (`docs/HERALDRY.md`, rule 8), and one V a thing, four or five on a screen (rule 5).
- **Do not touch the size grids to make one room work.** The title is judged on them. If a size is wrong, change it for everyone and look at the whole sheet:
  `node tools/art/heraldry_horned.mjs <out dir>`.
- A V painted by hand under no shared name cannot be found by the tool. `docs/HERALDRY.md`'s inventory lists the known ones.

## 8. When the last one is done

Make it the only one: `veeGrid()` in `heraldry.mjs` returns the horned grid by itself, `banner()` hands over to `hornedBanner()`, the old `VEE` grids go (but see the
Capstan Bull), `v_marks.mjs` and this document go with them, and rules 1 to 3 of `docs/HERALDRY.md` are written again from sections 2 and 3 above. Until then the old
rules hold for the old V.

The pictures here are painted by `node tools/velscour_v_sheets.mjs` from the module itself (all but 1 and 5); run it again if a grid changes.
