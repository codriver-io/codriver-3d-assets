# Viaduc de Nogent-sur-Marne

Original procedural exterior, Nogent-sur-Marne, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The railway viaduct that carries the Paris–Mulhouse line and the RER E over the Marne: twenty-five tall round masonry arches curving down from Nogent, four wide concrete arches rebuilt in 1945 over the river and the island, and later beam spans over the motorway.

**Architect:** Masonry viaduct of 1856 by Pluyette and engineers of the Paris–Mulhouse line; river arches rebuilt in reinforced concrete in 1945 after the demolition of August 1944.

- [Viaduc de Nogent-sur-Marne (Wikipédia)](https://fr.wikipedia.org/wiki/Viaduc_de_Nogent-sur-Marne)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [NOGENT - Vue panoramique du Viaduc.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:NOGENT_-_Vue_panoramique_du_Viaduc.jpg)
- [Viaduc de Nogent (IMG 0583).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_de_Nogent_%28IMG_0583%29.jpg)
- [Viaduc ferroviaire de Nogent-sur-Marne 04.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_ferroviaire_de_Nogent-sur-Marne_04.jpg)
- [Viaduc ferroviaire de Nogent-sur-Marne 05.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_ferroviaire_de_Nogent-sur-Marne_05.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.4967, 48.8322]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 873 m | OSM track |
| Deck | 24.4 m above the bank, level | LiDAR 60.9 to 61.2 m against 36.6 m |
| Town arches | 25 at 18.2 m centres | history (15 m arches), LiDAR length |
| River arches | 4 at 55 m centres | history (50 m spans), orthophoto |
| Width | 9.4 m | LiDAR |

Replaced provider ways: 118947908, 118914140.

## Modelling choices and limits

The deck stays level at 24 m above the river bank, as measured. In Cityscape the map is flat, so both ends stop in the air at deck height; in Full 3D world the land rises to meet them. The railway drawn by the map runs on the ground below.

Trains, overhead wires and signals are left out. The low town arches are drawn evenly; their exact widths were not surveyed.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks viaduc-de-nogent-sur-marne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/viaduc-de-nogent-sur-marne/viaduc-de-nogent-sur-marne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids viaduc-de-nogent-sur-marne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10780 | 7 | 150968 |
| far | 5752 | 5 | 85020 |

**Cityscape: verified. Full 3D world: verified.**
