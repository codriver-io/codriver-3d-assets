# Marseille Provence Airport

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Marseille Provence Airport, Marignane, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Terminal 1 seen from the road and the apron: the 1961 concrete hall, the new glass hall under one skylit roof, the 1992 hall and pier, the apron gallery with round gate towers, and both control towers.

Architect: Fernand Pouillon, 1961 (died 1986); extension 1992 Richard Rogers Partnership (Richard Rogers died 2021); new hall 2024 Foster + Partners (Norman Foster, living). 

- [Foster + Partners: Marseille Airport](https://www.fosterandpartners.com/projects/marseille-airport)
- [Global Construction Review: extension opens, 22 m glazed hall](https://www.globalconstructionreview.com/foster-partners-marseille-airport-extension-opens)
- [Wikipedia: Aéroport Marseille-Provence](https://fr.wikipedia.org/wiki/A%C3%A9roport_Marseille-Provence)
- [OSM mapped outline (way 1293922676)](https://www.openstreetmap.org/way/1293922676)
- [OSM mapped outline (way 424794838)](https://www.openstreetmap.org/way/424794838)
- [OSM mapped outline (way 1161530370)](https://www.openstreetmap.org/way/1161530370)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aéroport de Marseille Provence — airbus777 — by 2.0; comparison only](https://www.flickr.com/photos/69502324@N00/51981067595)
- [Aéroport Marseille-Provence - Entrée terminal 1B (avril 2019) — Sebleouf — by-sa 4.0; comparison only](https://commons.wikimedia.org/w/index.php?curid=78081052)
- [Aéroport Marseille-Provence4 — Ketounette — by-sa 3.0; comparison only](https://commons.wikimedia.org/w/index.php?curid=11329261)
- [Marseille Provence Airport 2017 05.jpg — Georges Seguin (Okki) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Marseille_Provence_Airport_2017_05.jpg)
- [Gare de Marseille-Saint-Charles surroundings 05.jpg — Abxbay — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Marseille-Saint-Charles_surroundings_05.jpg)
- [AIRPORT MARSEILLE PROVENCE - panoramio.jpg — Kayhan ERTUGRUL — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:AIRPORT_MARSEILLE_PROVENCE_-_panoramio.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.2215,43.4415]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| 1961 hall | 156 × 88 m, 11.6 and 10.5 m | IGN LiDAR HD sections; BD ORTHO |
| New central hall | 115 × 79 m, 22 m | OSM way 1293922676; height published by Foster + Partners and the trade press |
| Tall control tower | 48.5 m, cab 13 m wide | IGN LiDAR HD |
| First control tower | 32.4 m | IGN LiDAR HD |
| Apron gallery | 324 × 20 m, 14.4 m | IGN LiDAR HD |

Replaced provider ways: 1293922676, 424794838, 1161530370. 

## Modelling choices and limits

One rib and floor-line rhythm stands for each façade family; the rhythm of the louvred office block is regular and not copied.

Terminal 2, the car parks, aircraft, passenger bridges and vehicles are left out, and there are no names, logos or signs. The new central hall opened in 2024 and is newer than the LiDAR survey: its plan is the mapped outline, its height the published 22 m, its details simplified. Rooftop plant is reduced to plain boxes.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-marseille-provence`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-marseille-provence/aeroport-marseille-provence.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-marseille-provence --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12667 | 13 | 181852 |
| far | 4713 | 8 | 76132 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
