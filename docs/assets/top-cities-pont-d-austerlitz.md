# Pont d’Austerlitz

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The wide stone bridge between the Jardin des plantes and the Bastille side: five equal flat arches with tall pale voussoirs and a dark carved trophy on each pier (rebuilt 1854, widened 1885).

Stone bridge of 1854 by the engineers of the Ponts et Chaussées, widened 1884–1885 (built more than a century ago).

- [Pont d’Austerlitz, Wikipedia (dates, engineers, dimensions)](https://fr.wikipedia.org/wiki/Pont_d'Austerlitz)
- [OSM mapped outline (183600056)](https://www.openstreetmap.org/way/183600056)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [France Paris Pont Austerlitz 01.JPG —  — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:France_Paris_Pont_Austerlitz_01.JPG)
- [P1010554 Paris XIII-XII Pont d'Austerlitz reducwk.JPG — Mbzt — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1010554_Paris_XIII-XII_Pont_d%27Austerlitz_reducwk.JPG)
- [P1060267 Paris XII et XIII pont d'Austerlitz ligne 5 rwk.JPG — Mbzt — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1060267_Paris_XII_et_XIII_pont_d%27Austerlitz_ligne_5_rwk.JPG)
- [Le pont d-austerlitz - panoramio.jpg — Patrick Nouhailler's… — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_pont_d-austerlitz_-_panoramio.jpg)
- [Crue2018 - Pont d'Austerlitz (3) pht.jpg — Cangadoba — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Crue2018_-_Pont_d%27Austerlitz_(3)_pht.jpg)
- [La crue de la Seine au pont d'Austerlitz - A40462.jpg — Gadmer Frédéric — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_crue_de_la_Seine_au_pont_d%27Austerlitz_-_A40462.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3657,48.8447]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 179 m with its abutments | OSM outline 175 m, published 173.8 m |
| Arches | five, about 32 m each | aerial photograph and published span |
| Width | about 31 m | LiDAR and OSM outline |
| Road | 8.3 m above the low quay in the middle, 7.5 m at the ends | LiDAR |

Mapped outline of the bridge (the model claims no buildings): 183600056. 

## Modelling choices and limits

The voussoirs alternate in tone and stand proud, which is how they read from the quays.

The trophies are simple carved shapes without the names of the officers. 

## Road fitting

179 m from street to street; the road rises to 0.9 m over the line between its two ends, 1.2 % at the steepest. The structure reaches 10.4 m below the streets, and 9.4 m above them with its lamps and railings. Axis, carriageways and road height: `pont-d-austerlitz-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-d-austerlitz`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-d-austerlitz/pont-d-austerlitz.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-d-austerlitz --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6320 | 9 | 104424 |
| far | 944 | 5 | 24292 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
