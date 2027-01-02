# Roazhon Park

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The home ground of Rennes beside the Vilaine: three tall stands under sloping metal roofs, a lower river stand with rounded corners, red seating, a dark clad storey behind concrete fins and a lattice girder along the main stand.

- [Roazhon Park (Wikipédia)](https://fr.wikipedia.org/wiki/Roazhon_Park)
- [OSM mapped outline (way 1313073237)](https://www.openstreetmap.org/way/1313073237)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Le Roazhon Park de jour en 2021.jpg — Futurhit12 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_Roazhon_Park_de_jour_en_2021.jpg)
- [Roazhon Park 20190814.jpg — EL Loko Foto — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Roazhon_Park_20190814.jpg)
- [Roazhon Park extérieur.JPG — Lektz — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Roazhon_Park_ext%C3%A9rieur.JPG)
- [Roazhon Park.jpg — Zakarie Faibis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Roazhon_Park.jpg)
- [Rennes depuis la 4 voies, Roazhon Park.jpg — Syced — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_depuis_la_4_voies%2C_Roazhon_Park.jpg)
- [Rennes - quai Éric Tabarly 20230507-02.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_quai_%C3%89ric_Tabarly_20230507-02.jpg)
- [Le stade de la route de lorient et la vilaine - panoramio.jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_stade_de_la_route_de_lorient_et_la_vilaine_-_panoramio.jpg)
- [Rennes Stade de la route de Lorient.jpg — Валерий Дед — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_Stade_de_la_route_de_Lorient.jpg)
- [Le stade de la route de lorient - panoramio (3).jpg — chisloup — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_stade_de_la_route_de_lorient_-_panoramio_%283%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.71263, 48.10756]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Overall | 204 by 139 m | LiDAR surface and orthophoto |
| Main stand roof | 22 to 28.8 m, girder 36 m | LiDAR 22 to 28.8 m, 36 m |
| End stands | 27.4 to 30.6 m and 27.9 to 32.2 m | LiDAR the same |
| River stand | 20.4 to 23.7 m | LiDAR 20 to 23.7 m |

Replaced provider ways: 1313073237.

## Modelling choices and limits

Seat rows are drawn as broad steps and the outside stairs as a regular pattern. Two tiers are drawn all round.

Club badges, sponsor names, gate signs, floodlights and screens are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks roazhon-park`
- Focused test: `node --test src/peregrine/landmarks/top-cities/roazhon-park/roazhon-park.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids roazhon-park --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5382 | 13 | 100264 |
| far | 1932 | 7 | 41792 |

**Cityscape: verified. Full 3D world: verified.**
