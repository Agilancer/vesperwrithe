# Velscour Vesper: print settings

Case for a Raspberry Pi 3 Model B V1.2. Printer: Bambu Lab P2S, 0.4 mm nozzle. Units: mm.

Every piece is one solid color. Nothing needs supports or glue. The STL files already lie the way they print, so don't turn them.

| File in `stl/` | Print | Color | Material | Walls | Infill | Layer | Side on the bed |
|---|---|---|---|---|---|---|---|
| `body_light-grey_x1.stl` | 1 | Light gray | PETG | 3 | 15% | 0.20 | Underside |
| `lid_light-grey_x1.stl` | 1 | Light gray | PETG | 3 | 15% | 0.20 | Underside, crescents up |
| `cable-clamp_light-grey_x1.stl` | 1 | Light gray | PETG | 4 | 40% | 0.20 | Its long side edge |
| `deck_violet_x1.stl` | 1 | Dusk violet | PLA | 3 | 20% | 0.20 | Top face |
| `visor_violet_x1.stl` | 1 | Dusk violet | PLA | 3 | 20% | 0.20 | Front face |
| `port-plate_violet_x1.stl` | 1 | Dusk violet | PLA | 4 | 30% | 0.20 | Flat side that faces the board |
| `ring_gold_x1.stl` | 1 | Bright gold | PLA | 3 | 30% | 0.20 | Underside |
| `top-v_gold_x1.stl` | 1 | Bright gold | PLA | 4 | 40% | 0.12 | Flat back |
| `front-v_gold_x1.stl` | 1 | Bright gold | PLA | 4 | 40% | 0.12 | Flat back |
| `top-name_gold_x1.stl` | 1 | Bright gold | PLA | 3 | 40% | 0.12 | Flat back |
| `front-name_gold_x1.stl` | 1 | Bright gold | PLA | 3 | 40% | 0.12 | Flat back |
| `eclipse-grille_dark-red_x1.stl` | 1 | Dark red | PLA | 3 | 20% | 0.16 | Underside |
| `foot_dark-red_x4.stl` | **4** | Dark red | PLA | 3 | 40% | 0.20 | Top (the side that meets the body) |

Turn supports off for every plate. TPU also works for the feet, and grips better. The body and lid can be ASA instead of PETG. PLA can soften there if the console sits in the sun or in a closed cabinet.

## Plates

The four 3MF files hold one color each, with these settings already in them. The 0.12 and 0.16 layers are set per piece. If the slicer asks, keep the file's settings.

| File | Color | Filament, about |
|---|---|---|
| `vesper-plate-1_light-grey_petg.3mf` | Light gray | 123 g |
| `vesper-plate-2_violet_pla.3mf` | Dusk violet | 22 g |
| `vesper-plate-3_gold_pla.3mf` | Bright gold | 14 g |
| `vesper-plate-4_dark-red_pla.3mf` | Dark red | 13 g |

## Screws to buy

| Screw | How many | Where |
|---|---|---|
| M2.5 x 6 socket head (ISO 4762) | 13 | Board 4, deck 4, top V 2, visor 2, cable clamp 1 |
| M3 x 30 socket head (ISO 4762) | 4 | Up through the feet and body into the lid |
| M2.5 x 8 countersunk, cross head (ISO 7046-1) | 1 | Front V, from inside |

They cut their own threads in the plastic, so stop as soon as each head touches. Optional: four 8 x 1.5 mm rubber O-rings for the feet.

Tools: 2 mm and 2.5 mm hex keys, and a PH1 screwdriver with a blade about 100 mm long.

## Before you print it all

- Measure your plugs. HDMI: up to 45 mm long, 21 wide, 12 thick. Power: 27 long, 14 wide, 12 thick. Audio: 38 long, 12 across. Cables: up to 8 mm thick.
- Print the port plate first. It takes little filament. Slip it over the USB and network ports to check the fit.
- Take the microSD card out before the board goes in or comes out.
- Have someone qualified check the design before you use it, and watch the board's temperature the first time it runs. The airflow has not been tested.
