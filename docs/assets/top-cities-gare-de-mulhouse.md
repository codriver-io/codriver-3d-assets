# Gare de Mulhouse-Ville

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Mulhouse, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Mulhouse-Ville station, built 1928–1932 in pink sandstone: the tall departure hall with three great glazed bays, clock and stepped attic under a glazed roof monitor, long two-storey wings with slate roofs and half-round dormers, the rounded buffet hall with its low glazed cone, and the low western wing.

**Architect:** Charles Schulé, Albert Doll and Paul Gélis, 1928–1932 (dates of death not found); front restored in simplified form in 1955.

- [Gare de Mulhouse-Ville, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Mulhouse-Ville)
- [OSM mapped outline (way 1166158760)](https://www.openstreetmap.org/way/1166158760)
- [OSM mapped outline (way 1182510485)](https://www.openstreetmap.org/way/1182510485)
- [OSM mapped outline (way 1159752538)](https://www.openstreetmap.org/way/1159752538)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Mulhouse-Ville (2026-08-01)-3.jpg — Sneeuwvlakte — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mulhouse-Ville_(2026-08-01)-3.jpg)
- [Gare de Mulhouse-Ville (2026-08-01)-2.jpg — Sneeuwvlakte — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mulhouse-Ville_(2026-08-01)-2.jpg)
- [Gare de Mulhouse, Mulhouse, Alsace, France - panoramio.jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mulhouse,_Mulhouse,_Alsace,_France_-_panoramio.jpg)
- [Gare de Mulhouse, Mulhouse, Alsace, France - panoramio (1).jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Mulhouse,_Mulhouse,_Alsace,_France_-_panoramio_(1).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.34275,47.74234]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Building along the forecourt | about 215 m | OSM way 1166158760 and its parts |
| Great hall | 22 m wide, attic about 22 m, roof monitor 25.5 m above the forecourt | LiDAR HD; photos |
| Wings | 13.5 m to the cornice, ridge 17.5 m | LiDAR HD |
| Buffet rotunda | 18 m wide, cornice 11 m, cone 16.6 m | OSM ways 1159752537 and 1159752543; LiDAR HD |
| West wing | cornice 7.6 m, ridge 10.8 m | LiDAR HD |

Replaced mapped objects: way 1166158760, way 1182510485, way 1159752538, way 1159752542, way 1159752537, way 1159752543, way 1182510486, way 1159752546, way 1159752533, way 1159761625, way 1159752531, way 1159752536, way 1159752522, way 1159752530, way 1159752524, way 1159752523, way 1159752529, way 1159761626, way 1159752520, way 1159752535, way 1159752528, way 1251196694, way 1159752540, way 1159752539, way 1159752534, way 1159752526, way 1159752547, way 1159752545. The footbridges, platform canopies and tracks are left to the base map.

## Modelling choices and limits

The forecourt is y = 0; the track side lies about 3 m lower and the rear walls reach down to it. The clock is shown as twelve tablets and two hands; carved stone is left plain.

Rear elevations and the window counts of the platform side are approximate: the photos show mainly the front. No lettering or logo.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-mulhouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-mulhouse/gare-de-mulhouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-mulhouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8320 | 10 | 121664 |
| far | 2220 | 6 | 36940 |

**Cityscape: not tested. Full 3D world: not tested.**
