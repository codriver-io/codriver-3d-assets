# Porte Royale de la citadelle de Lille

Original procedural exterior, Lille, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The main gate of Vauban’s “queen of citadels”: a pale stone front of 1670 set into the brick rampart, with a low arched door, a great inscription panel, a carved royal coat of arms between two scrolls and a curved pediment.

**Architect:** Vauban and Simon Vollant, 1667–1670.

- [Citadelle de Lille (Wikipédia)](https://fr.wikipedia.org/wiki/Citadelle_de_Lille)
- [OSM mapped outline (way 833052626)](https://www.openstreetmap.org/way/833052626)
- [OSM mapped outline (way 440864925)](https://www.openstreetmap.org/way/440864925)
- [OSM mapped outline (way 1096436742)](https://www.openstreetmap.org/way/1096436742)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lille citadelle porte royale.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20citadelle%20porte%20royale.jpg)
- [La porte royale de la Citadelle de Lille.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20porte%20royale%20de%20la%20Citadelle%20de%20Lille.jpg)
- [Lille. La porte Royale. – à Citadelle (2).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille.%20La%20porte%20Royale.%20%E2%80%93%20%C3%A0%20Citadelle%20%282%29.JPG)
- [Lille. La porte Royale. – à Citadelle (5).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille.%20La%20porte%20Royale.%20%E2%80%93%20%C3%A0%20Citadelle%20%285%29.JPG)
- [Lille citadelle la Porte Royale.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20citadelle%20la%20Porte%20Royale.JPG)
- [Lille Eté2016 Porte royale de la Citadelle.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20Et%C3%A92016%20Porte%20royale%20de%20la%20Citadelle.jpg)
- [2017-04 Citadelle de Lille 02.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:2017-04%20Citadelle%20de%20Lille%2002.jpg)
- [Lille Citadelle Porte Royale from the park 1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20Citadelle%20Porte%20Royale%20from%20the%20park%201.jpg)
- [Lille parc citadelle entree pont.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Lille%20parc%20citadelle%20entree%20pont.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0465, 50.6406]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Gate | 13.2 m wide | OSM way 440864925 |
| Main cornice | 7.9 m | scaled from photographs |
| Top of the pediment | 14.2 m | LiDAR 14.8 m, photographs |
| Rampart | 5.2 m wall, bank to 6.7 m | photographs; LiDAR 5 to 8 m from the moat |
| Barracks behind | 46.4 by 13.6 m, 12.7 m high | OSM way 1096436742, LiDAR 12.8 m |

Replaced provider ways: 833052626, 440864925, 1096436742.

## Modelling choices and limits

The rampart is cut thirty metres either side of the gate with its grass bank; the real wall runs on round the star. Its foot is at the road, not at the moat below. The flagpole stands without a flag.

The Latin inscription, the unit’s name, flags, the bridge, the moat, railings and planting are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-royale-citadelle-de-lille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-royale-citadelle-de-lille/porte-royale-citadelle-de-lille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-royale-citadelle-de-lille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2948 | 10 | 55032 |
| far | 1018 | 8 | 26268 |

**Cityscape: verified. Full 3D world: verified.**
