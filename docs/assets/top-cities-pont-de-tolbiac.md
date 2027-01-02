# Pont de Tolbiac

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The stone bridge between the new library quarter and Bercy (1882): five wide elliptical arches with toothed stone rings on round-ended piers, below a plain stone parapet.

Engineers Bernard and Pérouse, 1879–1882 (built more than a century ago).

- [Pont de Tolbiac, Wikipedia (dates, engineers, dimensions)](https://fr.wikipedia.org/wiki/Pont_de_Tolbiac)
- [OSM mapped outline (183626421)](https://www.openstreetmap.org/way/183626421)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont de Tolbiac Paris FRA 001.JPG — ignis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Tolbiac_Paris_FRA_001.JPG)
- [Paris Pont de Tolbiac rive droite Port de la Gare 02.jpg — Orionx — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_Pont_de_Tolbiac_rive_droite_Port_de_la_Gare_02.jpg)
- [Pont Tolbiac Paris 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Tolbiac_Paris_3.jpg)
- [Pont Tolbiac Paris 6.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Tolbiac_Paris_6.jpg)
- [Pont de Tolbiac in 2019.01.jpg — CAPTAIN RAJU — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Tolbiac_in_2019.01.jpg)
- [Pont de Tolbiac in 2019.06.jpg — CAPTAIN RAJU — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Tolbiac_in_2019.06.jpg)
- [Pont de Tolbiac in 2019.08.jpg — CAPTAIN RAJU — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_de_Tolbiac_in_2019.08.jpg)
- [Fleuve Seine vu depuis Passerelle Simone Beauvoir - Paris XIII (FR75) - 2022-06-03 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fleuve_Seine_vu_depuis_Passerelle_Simone_Beauvoir_-_Paris_XIII_(FR75)_-_2022-06-03_-_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3815,48.8337]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 188 m with its abutments | OSM outline, published 168 m between banks |
| Arches | five, 28 to 37 m | aerial photograph, published 29, 35 and 32 m |
| Width | 20 m | LiDAR |
| Road | 7.3 m above the low quay in the middle, about 6 m at the ends | LiDAR |

Mapped outline of the bridge (the model claims no buildings): 183626421. 

## Modelling choices and limits

The arch rings alternate in tone and stand proud, which is what the toothed stones look like from the quays.

The memorial to the Free French aircrew is left out. 

## Road fitting

188 m from street to street; the road rises to 1.4 m over the line between its two ends, 1.8 % at the steepest. The structure reaches 8.9 m below the streets, and 9.4 m above them with its lamps and railings. Axis, carriageways and road height: `pont-de-tolbiac-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-tolbiac`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-tolbiac/pont-de-tolbiac.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-tolbiac --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12208 | 8 | 169020 |
| far | 1360 | 4 | 28344 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
