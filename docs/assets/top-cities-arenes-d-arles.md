# Arènes d’Arles

Original procedural exterior, rond-point des Arènes, Arles, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The Roman amphitheatre of Arles: an ellipse of 136 × 106 m with two tiers of sixty open round arches, the upper one left with bare rounded crests since its attic was lost, three square medieval towers standing on the arcade and an open bowl of stone tiers and steel stands round the sand.

Architect: Roman, about 90 AD; no recent author. 

- [Wikipedia: Arènes d’Arles](https://fr.wikipedia.org/wiki/Ar%C3%A8nes_d%27Arles)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Arles - 2017-05-24 - Roman Amphitheatre - 3804.jpg — PierreSelim — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arles_-_2017-05-24_-_Roman_Amphitheatre_-_3804.jpg)
- [Les Arènes d'Arles.jpg — Oakenchips — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Les_Ar%C3%A8nes_d%27Arles.jpg)
- [0 Arènes d'Arles - église N-D-de-la-Major.jpg — Jean-Pol GRANDMONT — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:0_Ar%C3%A8nes_d%27Arles_-_%C3%A9glise_N-D-de-la-Major.jpg)
- [0 Arènes d'Arles et église du Couvent des Cordeliers.jpg — Jean-Pol GRANDMONT — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:0_Ar%C3%A8nes_d%27Arles_et_%C3%A9glise_du_Couvent_des_Cordeliers.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.631222,43.67772]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outer ellipse | semi-axes 68.1 × 53.2 m, long axis 75.7° from east towards south | least-squares fit to the wall edge in IGN LiDAR HD, median error 0.23 m |
| Arcade | crests 17.4 m above the lower street, gallery 6.2 m deep | LiDAR HD radial sections every 15° |
| Towers | 31.8, 25.7 and 22.3 m | LiDAR HD |
| Arch openings | 3.7–4.5 m wide, 60 a tier | scaled on photographs; bay count from the literature |

Replaced provider ways: none. The monument has no single building way in the extract used; the footprint is the fitted ellipse of the outer wall.

## Modelling choices and limits

Bays have equal walking distance round the ellipse with an entrance arch centred on each axis. The upper arches are truly open, so the sky shows through as in the photographs.

The ground falls about 3 m round the monument and the arena floor lies about 3 m below the lowest street; the model stands on one level and the sand is drawn just above it, so the lowest tiers are flattened. Broken parts of the inner walk, railings, floodlights and the outer stairs are left out. Sideways galleries behind the arches are not modelled: each arch runs straight through.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks arenes-d-arles`
- Focused test: `node --test src/peregrine/landmarks/top-cities/arenes-d-arles/arenes-d-arles.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids arenes-d-arles --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 26288 | 9 | 336772 |
| far | 8964 | 8 | 123812 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
