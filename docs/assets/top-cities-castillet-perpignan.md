# Le Castillet

Original procedural exterior, Perpignan, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The brick gate-fortress of Perpignan, built about 1368, with its two rounded towers, a deep ring of brick corbels under wide battlements, the slim six-sided turret with its little dome above the roof terrace, and the lower Notre-Dame gate of the 1480s with its vaulted passage and corner turret.

Architect: Guillaume Gatard (master builder, about 1368).

- [Castillet, Wikipedia (French)](https://fr.wikipedia.org/wiki/Castillet)
- [OSM mapped outline (way 81671139)](https://www.openstreetmap.org/way/81671139)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Perpignan Castillet 1.jpg — Palauenc05 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpignan_Castillet_1.jpg)
- [Le Castillet - Façade Nord (1).jpg — Selmoval — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Castillet_-_Fa%C3%A7ade_Nord_(1).jpg)
- [Perpinyà - Castellet - Detall finestres.jpg — Josep Renalias — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpiny%C3%A0_-_Castellet_-_Detall_finestres.jpg)
- [Le Castillet - Façade Sud (1).jpg — Selmoval — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Castillet_-_Fa%C3%A7ade_Sud_(1).jpg)
- [Castillet - Façade Est (1).jpg — Selmoval — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castillet_-_Fa%C3%A7ade_Est_(1).jpg)
- [Perpinyà - El Castellet.jpg — Josep Renalias — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpiny%C3%A0_-_El_Castellet.jpg)
- [Perpignan, Pyrénées-Orientales, Occitanie, France - Le Castillet.jpg — Sharon Hahn Darlin — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Perpignan,_Pyr%C3%A9n%C3%A9es-Orientales,_Occitanie,_France_-_Le_Castillet.jpg)
- [Le Castillet - Façade Nord.jpg — Selmoval — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Castillet_-_Fa%C3%A7ade_Nord.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.894067,42.700615]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Battlements | 19.3 m, terrace 17.4 m | LiDAR |
| Main body | about 28 × 25 m, two rounded towers | LiDAR and OSM way 81671139 |
| Turret | 4.8 m wide, cornice 25.9 m, dome 29.1 m, knob 29.8 m | LiDAR for the top and position; intermediate levels from photographs |
| Notre-Dame gate | about 10 × 10 m, parapet 13.7 m, corner turret 19.4 m | LiDAR |
| Corbels | from 13.7 to 16.3 m | estimated from photographs scaled on the measured battlements |
| Passage | 2.9 m wide, 4.5 m high | estimated from photographs |

Replaced provider ways: 81671139, 1361194595. 

## Modelling choices and limits

Level y=0 is the paving of the Notre-Dame passage, between the higher square on the north side and the street on the south side, about half a metre lower; the walls run 0.9 m deeper so nothing hangs. The passage is open right through. Corbels are spaced a little wider than the real ones.

The weather vane, flags, window grilles and the inscription over the Notre-Dame gate are left out. The Virgin in her niche is only suggested. The small railed pit in front of the walled-up first gate is not dug; the wall simply runs down to the ground there.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks castillet-perpignan`
- Focused test: `node --test src/peregrine/landmarks/top-cities/castillet-perpignan/castillet-perpignan.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids castillet-perpignan --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12588 | 6 | 162672 |
| far | 3459 | 6 | 54432 |

**Cityscape: verified. Full 3D world: verified.**
