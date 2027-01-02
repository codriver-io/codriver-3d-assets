# Belfry of the Chamber of Commerce, Lille

Original procedural exterior, Lille, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The Chamber of Commerce building on place du Théâtre: a wedge of brick and stone fronts with gabled slate roofs and turrets, a glass pyramid over its hall, and the tall neo-Flemish belfry with four clocks at its southern point.

Architect: Louis-Marie Cordonnier (1854-1940); building and belfry 1910-1921..

- [Chambre de commerce et d'industrie de Lille Métropole](https://fr.wikipedia.org/wiki/Chambre_de_commerce_et_d'industrie_de_Lille)
- [OSM mapped outline (relation 9430564)](https://www.openstreetmap.org/relation/9430564)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lille CCI 2.jpg — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_CCI_2.jpg)
- [Beffroi de la Chambre de commerce de Lille - PA59000191 - 13-09-2018.jpg — Gabrieldinizz — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Beffroi_de_la_Chambre_de_commerce_de_Lille_-_PA59000191_-_13-09-2018.jpg)
- [Chambre Commerce Lille 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chambre_Commerce_Lille_5.jpg)
- [Chambre Commerce Lille 10.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chambre_Commerce_Lille_10.jpg)
- [Lille Neue Börse 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille_Neue_B%C3%B6rse_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.06428, 50.6378]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| plan outline | OSM relation 9430564 | measured |
| glass pyramid roof plan | OSM way 1173050227 | measured |
| wing eave and ridge (about 22.5 m and 30.5 m) | IGN LiDAR HD profiles | measured |
| belfry height 76 m | OSM part height; LiDAR HD does not return the thin top | estimated from photographs |
| belfry stages, clock height and size, turrets, storeys | proportions in front photograph | estimated from photographs |

Replaced provider objects: relation/9430564, way/1090494484, way/1090494485, way/1173050227. The model replaces the whole OSM building including its tower parts and hall roof.

## Modelling choices and limits



Façade ornament is suggested with simple masses; lettering, flags and shop signs are left out; the north returns against the neighbours are plain.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-chambre-de-commerce-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-chambre-de-commerce-lille/beffroi-chambre-de-commerce-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-chambre-de-commerce-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22142 | 8 | 309932 |
| far | 6162 | 8 | 93468 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
