# Viaduc de Caronte

Original procedural exterior, canal de Caronte, Martigues, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Railway viaduct over the canal de Caronte: a 114 m swing span of two steel trusses that rise over a round stone pier, between ten blue-grey lattice deck spans on tapered stone piers and two masonry abutments, 947 m from bank to bank.

Architect: Paul Séjourné (died 1939), Schneider et Cie, 1915; rebuilt alike in 1952–1954. 

- [Wikipedia: Pont de Caronte](https://fr.wikipedia.org/wiki/Pont_de_Caronte)
- [Ministère de la Culture: Martigues, viaduc de Caronte](https://www.culture.gouv.fr/regions/Drac-Provence-Alpes-Cote-d-Azur/politique-et-actions-culturelles/architecture-contemporaine-remarquable-en-paca/le-label-architecture-contemporaine-remarquable-en-provence-alpes-cote-d-azur/label-acr-bouches-du-rhone/martigues/martigues-viaduc-de-caronte)
- [Structurae: Pont de Caronte](https://structurae.net/fr/ouvrages/pont-de-caronte)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont caronte.jpg — Peiom — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_caronte.jpg)
- [Martigues - Viaduc de Caronte - 2.jpg — Benjamin Smith — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Martigues_-_Viaduc_de_Caronte_-_2.jpg)
- [Pont ferroviaire de Caronte (Martigues, France, 2008).JPG — Airair — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_ferroviaire_de_Caronte_(Martigues,_France,_2008).JPG)
- [SNCF B 81500 Pont de Caronte.jpg — Kabelleger / David Gubler — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:SNCF_B_81500_Pont_de_Caronte.jpg)
- [TER PACA Pont de Caronte (Martigues).JPG — Florian Pépellin (Floflo) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:TER_PACA_Pont_de_Caronte_(Martigues).JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.02514,43.40011]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole length | 947 m, axis turned 83.75° from east (nearly south) | IGN aerial picture and LiDAR HD; 972 m published with the wing walls |
| Swing span | 114 m; trusses 13.4 m high over the pier, about 7.6 m at the ends | Published by Canat de Chizy 1913 as quoted on Wikipedia; IGN LiDAR HD |
| Fixed spans | two of about 50.5 m north, eight of 83.3 m south, axis to axis | IGN aerial picture; 51.3 and 82.5 m published girder lengths |
| Track | 24.2 m above sea level | IGN LiDAR HD |
| Girder depth | about 9.9 m south, 5.7 m north | Scaled on two photographs by the track height |
| Swing pier | 14.6 m across at the foot | OpenStreetMap way 551324702 |

Replaced provider ways: none. No mapped building is replaced: the rings are the footings of the piers.

## Modelling choices and limits

The pattern of the lattice follows the photographs; panel lengths are estimated. Between the published total and the measured one, the measured one was used.

Rail only: no road surface, no signals, masts or trains. The swing span is shown closed. The model is one rigid level just above sea level; the banks of the abutments are short earth slopes.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks viaduc-de-caronte`
- Focused test: `node --test src/peregrine/landmarks/top-cities/viaduc-de-caronte/viaduc-de-caronte.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids viaduc-de-caronte --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,662 | 9 | 190,100 |
| far | 4,124 | 6 | 67,216 |

**Cityscape: tested, pass with one weak point: the map's own railway deck shows under the viaduct. Full 3D world: tested, pass with one weak point: the map's own railway deck shows under the viaduct.**
