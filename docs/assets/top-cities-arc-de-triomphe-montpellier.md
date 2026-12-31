# Arc de Triomphe (Porte du Peyrou)

Original procedural exterior, Montpellier, France, France batch 2026-12-30.

## Identity and evidence

Royal triumphal gate of 1691 to 1715 at the top of Rue Foch: rusticated piers, one open carriage arch with a radiating surround and the royal arms on its keystone, arched ochre niches with a round medallion and a white marble tablet, trophy reliefs, a deep bracketed cornice and a tall inscription attic under the French flag.

- [Dimensions: 15 m to the cornice, 18 m wide, 4.70 m opening](https://fr.wikipedia.org/wiki/Arc_de_triomphe_de_Montpellier)
- [OSM mapped outline (way 8656870)](https://www.openstreetmap.org/way/8656870)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gate Montpellier.jpg — Empoor — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Gate_Montpellier.jpg)
- [Arch tower-gate at Montpellier West side - panoramio.jpg — Henk Monster — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arch_tower-gate_at_Montpellier_West_side_-_panoramio.jpg)
- [Arc Triomphe - Montpellier (FR34) - 2021-07-12 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Arc_Triomphe_-_Montpellier_(FR34)_-_2021-07-12_-_5.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.8724062, 43.61112955]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 18.1 × 4.6 m, long axis 5.7° east of north | OSM way 8656870; 18 m wide (Wikipedia) |
| Cornice | edge 13.3 m, attic from 13.75 m | LiDAR; proportions in two level photographs |
| Attic top | 17.6 m | LiDAR 69.0 m on ground 51.3 m; OSM height 17.5 |
| Carriage arch | 4.7 m wide, crown 9 m | Wikipedia width; crown scaled from two photographs (OSM part says 9.7) |

Replaced provider ways: 8656870, 1596047772, 1596047773, 1596047774. The Palais de Justice, its pavilion and the Pont Vialleton beside the gate are not owned.

## Modelling choices and limits

Both fronts are the same authored facade turned half a circle. The carriage arch is a true opening through the full depth, so Rue Foch keeps running under it. Niches are recessed 0.30 m, courses and mouldings stand proud, and nothing is laid flat on another face.

Reliefs are simplified original masses, not copies of the sculpture; the Latin inscription is left blank. The street lamps and bollards in front are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks arc-de-triomphe-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/arc-de-triomphe-montpellier/arc-de-triomphe-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids arc-de-triomphe-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4030 | 9 | 68436 |
| far | 801 | 8 | 25056 |

**Cityscape: verified. Full 3D world: verified.**
