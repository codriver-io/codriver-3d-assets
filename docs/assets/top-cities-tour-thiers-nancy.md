# Tour Thiers

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Nancy, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The Tour Thiers beside Nancy station: three staggered slabs of 1975 (about 53, 76 and 87.5 m), their long faces dark glass in a fine white grid and their ends blank pale stone, over a low podium with a roof of skylights.

**Architect:** Michel Folliasson and Jacques Binoux, completed 1975 (French Wikipedia; dates of birth and death not established here).

- [Tour Thiers, Wikipedia](https://fr.wikipedia.org/wiki/Tour_Thiers)
- [OSM mapped outline (way 40800625)](https://www.openstreetmap.org/way/40800625)
- [OSM mapped outline (way 279874193)](https://www.openstreetmap.org/way/279874193)
- [OSM mapped outline (way 279874962)](https://www.openstreetmap.org/way/279874962)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tout Thiers Nancy.jpg — Musicaline — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tout_Thiers_Nancy.jpg)
- [140-2009-la-tour-thiers-vue-depuis-la-rue-gambette-photo-a-prevot.jpg — Pieckoyt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:140-2009-la-tour-thiers-vue-depuis-la-rue-gambette-photo-a-prevot.jpg)
- [Place simone veil 1100249.jpg — G.Garitan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_simone_veil_1100249.jpg)
- [Tour Thiers Immeuble Babcock et Wilcox (51172090403).jpg — Alexandre Prevot from Nancy, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_Thiers_Immeuble_Babcock_et_Wilcox_(51172090403).jpg)
- [Mercure Nancy Centre Gare.jpg — Ske — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mercure_Nancy_Centre_Gare.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.17488,48.69055]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| South slab | 87.5 m roof, 25 × 16 m | OSM way 279874192 (90 m); LiDAR HD 87.4 m on ground 215 m |
| Middle slab | 76 m | OSM way 279874193 (75 m); LiDAR 75 to 77 m |
| North slab | 53 m | LiDAR; OSM and Wikipedia give 45 m |
| Podium | 5.3 m | LiDAR |
| Floors | about 3.15 m | 28 storeys over 90 m |

Replaced mapped objects: way 40800625, way 279874193, way 279874962, way 279874192, way 279874194, way 279874965. Replaces the tower outline and its five parts, including the low podium still standing in the aerial photograph.

## Modelling choices and limits

Mullions are the wall and every pane a shallow opening. The newest state I could prove is used: no evidence of re-cladding was found (photos 2020, 2021; aerial). The planned Embleme annex next to it is not built here.

A 2026 photograph on Commons shows the tower blacked out (French freedom-of-panorama), so its present cladding is not confirmed after 2021. Masts and plant rooms are approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-thiers-nancy`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-thiers-nancy/tour-thiers-nancy.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-thiers-nancy --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21922 | 8 | 274016 |
| far | 3004 | 7 | 41748 |

**Cityscape: not tested. Full 3D world: not tested.**
