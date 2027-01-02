# Printemps Haussmann

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The two historic stores of Printemps on boulevard Haussmann (Paul Sédille, 1881–1885; René Binet, 1907–1910, rebuilt after the 1921 fire): giant pilasters over iron-framed glazing, eight round corner towers with slate domes and gilt lanterns, and modern floors stepped back behind.

Paul Sédille (1836–1900), 1881–1885; René Binet (1866–1911), 1907–1910; rebuilt by Georges Wybo (1880–1943), 1921–1924. Rooftop floors are later.

- [Printemps Haussmann, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/Printemps_Haussmann)
- [OSM mapped outline (69224137, 69226605)](https://www.openstreetmap.org/way/69224137)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grands Boulevards Printemps p1150800.jpg — David Monniaux — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grands_Boulevards_Printemps_p1150800.jpg)
- [Grand Magazin Printemps.jpg — Alf van Beem — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Magazin_Printemps.jpg)
- [Au Printemps 1, Paris May 2014.jpg — David McSpadden from Daly City, United States — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Au_Printemps_1,_Paris_May_2014.jpg)
- [Le Printemps @ Paris (28038273205).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Printemps_@_Paris_(28038273205).jpg)
- [L'heure bleue Au Printemps - panoramio.jpg — Schölla Schwarz — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27heure_bleue_Au_Printemps_-_panoramio.jpg)
- [Immeuble 48 Rue Caumartin - Paris IX (FR75) - 2024-09-22 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Immeuble_48_Rue_Caumartin_-_Paris_IX_(FR75)_-_2024-09-22_-_2.jpg)
- [Horloge monumentale des magasins Printemps Haussmann à Paris.jpg — Henri280598 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Horloge_monumentale_des_magasins_Printemps_Haussmann_%C3%A0_Paris.jpg)
- [Immeuble 64-70 Boulevard Haussmann - Paris IX (FR75) - 2026-04-12 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Immeuble_64-70_Boulevard_Haussmann_-_Paris_IX_(FR75)_-_2026-04-12_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3285,48.874]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 84 × 44 m and 93 × 66 m | OSM ways |
| Cornice | about 23 m | LiDAR |
| Corner towers | about 9 to 10 m across, lantern tip about 36 m | LiDAR and photographs |
| Glass cupolas | about 42 m | LiDAR |

Replaced provider ways: 69224137, 69226605. 

## Modelling choices and limits

Both stores are one landmark because the footbridge joins them and the row of domes is read together from the boulevard.

Signs, posters and the lettering of the mosaic bands are left out. The third store across the street stays with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks printemps-haussmann`
- Focused test: `node --test src/peregrine/landmarks/top-cities/printemps-haussmann/printemps-haussmann.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids printemps-haussmann --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 34481 | 12 | 425244 |
| far | 8943 | 7 | 108208 |

**Cityscape: verified. Full 3D world: verified.**
