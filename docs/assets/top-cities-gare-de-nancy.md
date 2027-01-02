# Gare de Nancy-Ville

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nancy, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Nancy-Ville station on Place Thiers: the yellow-stone gabled frontispiece with its great round-headed window and clock, two wings with two tall arches each, long arcaded galleries with barrel glass vaults, two-storey end pavilions, and the later glass hall to the south.

**Architect:** Charles-François Chatelain for the 1850s station (dates of birth and death not established here); the south glass hall is recent work by an architect not established here.

- [Gare de Nancy-Ville, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Nancy-Ville)
- [OSM mapped outline (way 40800615)](https://www.openstreetmap.org/way/40800615)
- [OSM mapped outline (way 286620382)](https://www.openstreetmap.org/way/286620382)
- [OSM mapped outline (way 286620381)](https://www.openstreetmap.org/way/286620381)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Nancy R01.jpg — Marc Ryckaert (MJJR) — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nancy_R01.jpg)
- [Gare Nancy - Nancy (FR54) - 2022-02-26 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Nancy_-_Nancy_(FR54)_-_2022-02-26_-_2.jpg)
- [Gare Nancy - Nancy (FR54) - 2022-02-26 - 7.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Nancy_-_Nancy_(FR54)_-_2022-02-26_-_7.jpg)
- [Gare de Nancy - place Thiers 01.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nancy_-_place_Thiers_01.jpg)
- [Gare de Nancy - place Thiers 02.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Nancy_-_place_Thiers_02.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.17466,48.68953]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Frontispiece | 14.7 m wide, eaves 9.5 m, ridge 12.8 m, cartouche 15 m | OSM way 286624742 (height 15); LiDAR HD 12.9 m ridge on ground 212.4 m |
| Great window | 5.5 m wide, crown 9.95 m | photos scaled on the mapped width; estimate |
| Wings | 10.8 and 10.1 m wide, cornice 7.5 m | mapped outline; LiDAR 7.4 m |
| Galleries | 41.5 m long, ridge 9 m, eight arched bays each | OSM; LiDAR; bay positions from the mapped glass vaults |
| End pavilions | 15 × 30 m, roofs 14.8 m | OSM ways 286620381 and 286620378; LiDAR 14.4 to 15 m |
| South glass hall | 20.6 × 40.4 m, 10.9 m | OSM way 212730904; LiDAR |

Replaced mapped objects: way 40800615, way 286620382, way 286620381, way 286620380, way 286620378, way 286624742, way 286620377, way 286631232, way 212730904, way 286624727, way 286624731, way 286624706, way 286624708, way 286624710, way 286624712, way 286624714, way 286624716, way 286624718, way 286624720, way 286624721, way 286624723, way 286624725, way 286624729, way 286624733, way 286624736, way 286624738, way 286624741. Replaces the station outline and its mapped parts, including the low south annexe across the road bridge (the 21 m block at its end is built plain). Platform canopies and tracks stay with the base map; the Hall Saint-Léon across the tracks is not part of the front and is left to the base map.

## Modelling choices and limits

No train hall exists, so none is built. EST and station lettering, SNCF and shop signs and flags are left out. Window tracery is simplified.

The end pavilions and the back are inferred from platform photos; their bay counts are estimates. The 21 m block at the far south was not photographed.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-nancy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-nancy/gare-de-nancy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-nancy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11711 | 12 | 165412 |
| far | 3151 | 6 | 43952 |

**Cityscape: not tested. Full 3D world: not tested.**
