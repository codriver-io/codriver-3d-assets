# Pont au Change

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The three stone arches between the Conciergerie and the Place du Châtelet, rebuilt in 1858 to 1860. Each pier carries a carved wreath above a rounded cutwater, under a long stone balustrade.

Architect: Paul-Martin Gallocher de Lagalisserie and Paul Vaudrey (engineers), 1860. Public domain.

- [Wikipedia: Pont au Change](https://fr.wikipedia.org/wiki/Pont_au_Change)
- [OSM mapped outline (way 53582123)](https://www.openstreetmap.org/way/53582123)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont au Change.JPG — LPLT — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_au_Change.JPG)
- [Monument pont au change groupe.jpg — Siren-Com — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_pont_au_change_groupe.jpg)
- [France Paris Pont au Change 01.jpg — GIRAUD Patrick — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:France_Paris_Pont_au_Change_01.jpg)
- [Pont au Change, East View from Île de la Cité 140320 1.jpg — DXR — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_au_Change,_East_View_from_%C3%8Ele_de_la_Cit%C3%A9_140320_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3467, 48.8567]. Local flat-map y=0 is the level of the quay streets; the deck is 0.1 m proud at both mouths with a 0.5 m hump. River about 8.7 m below; piers run to 9.6 m below. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Arches | three of 31 m | published; piers placed on the aerial photograph |
| Width | 31.3 m | mapped outline and aerial photograph; 30 m published |
| Length | 103 m published, 105.5 m between the ends drawn | mapped outline |
| Deck | 7.0 m, 8.0 m and 7.8 m on LiDAR from south to north, river at -1.3 m | LiDAR |
| Arch crown and springing | 1.6 m and 7 m below the street | estimated from photographs |

Replaced provider ways: 53582123.

## Modelling choices and limits

Built at the level of the streets, as the other Seine bridges: most of the arches lie below the flat map and will only show in Full 3D world.

The wreaths are left without the imperial letter. Arch rise, cutwaters, cornice and lamp posts are estimated from photographs. The road is fitted: the carriageway rises 0.5 m over the middle pier, from 0.1 m above the street at each mouth; in Full 3D world it spans straight between the ground at its two ends. The stone below the street is drawn in Full 3D world only, because the flat ground would not hide it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-au-change`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-au-change/pont-au-change.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-au-change --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19810 | 10 | 591572 |
| far | 2132 | 9 | 92124 |

**Cityscape: not tested yet. Full 3D world: not tested yet.**
