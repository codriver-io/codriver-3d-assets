# Pont Marie

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

One of the oldest bridges of Paris (1635), from the Marais to the Île Saint-Louis: five round stone arches, each a little different, pointed cutwaters with mossy caps and an empty niche over every pier.

Christophe Marie (about 1580–1653), builder, opened 1635; partly rebuilt after the flood of 1658.

- [Pont Marie, Wikipedia (dates, engineers, dimensions)](https://fr.wikipedia.org/wiki/Pont_Marie)
- [OSM mapped outline (145299650)](https://www.openstreetmap.org/way/145299650)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [P9220135ParisIV Pont Marie.JPG — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P9220135ParisIV_Pont_Marie.JPG)
- [Pont Marie, Paris.JPG — Xu Zhang — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Marie,_Paris.JPG)
- [P1340938 Paris IV pont Marie circuit rollers rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:P1340938_Paris_IV_pont_Marie_circuit_rollers_rwk.jpg)
- [F1107 Paris IV pont Marie rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:F1107_Paris_IV_pont_Marie_rwk.jpg)
- [Paris 4e Pont Marie 852.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_4e_Pont_Marie_852.jpg)
- [Paris 4e Pont Marie Lanterne 909.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_4e_Pont_Marie_Lanterne_909.jpg)
- [Paris - pont Marie - 2026-09-16 13-41-41 001.jpg — Matthias_Süßen — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_pont_Marie_-_2026-09-16_13-41-41_001.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3574,48.8527]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | about 93 m | OSM outline and published 92 m |
| Arches | five, 11 to 18 m | aerial photograph, published 14 to 18 m |
| Width | 23 m | LiDAR |
| Road | 8.35 m above the low quay in the middle, about 6.8 m at the ends | LiDAR |

Mapped outline of the bridge (the model claims no buildings): 145299650. 

## Modelling choices and limits

The cutwaters and niches carry the character of the bridge, so the far model keeps the cutwaters.

Single stones are not drawn. 

## Road fitting

94 m from street to street; the road rises to 1.6 m over the line between its two ends, 5.2 % at the steepest. The structure reaches 9.7 m below the streets, and 7.9 m above them with its lamps and railings. Axis, carriageways and road height: `pont-marie-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-marie`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-marie/pont-marie.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-marie --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3954 | 9 | 72548 |
| far | 768 | 4 | 20076 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
