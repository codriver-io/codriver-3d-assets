# Pont de Sully

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

Two bridges in one line over the tip of the Île Saint-Louis (1877): three wide green iron arches slanting across the main river, and one iron arch between two small stone ones over the narrow arm.

Engineers Paul Vaudrey and Gustave Brosselin, 1876–1877 (built more than a century ago).

- [Pont de Sully, Wikipedia (dates, engineers, dimensions)](https://fr.wikipedia.org/wiki/Pont_de_Sully)
- [OSM mapped outline (146497601, 146497603)](https://www.openstreetmap.org/way/146497601)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [P1070460 Paris IV pont de Sully partiel rwk.JPG — Mbzt — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1070460_Paris_IV_pont_de_Sully_partiel_rwk.JPG)
- [P1210219 Paris V port Saint-Bernard rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1210219_Paris_V_port_Saint-Bernard_rwk.jpg)
- [P1210229 Paris IV pont de Sully rwk.jpg — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1210229_Paris_IV_pont_de_Sully_rwk.jpg)
- [P1330918 Paris IV pont Sully bateau Seine rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:P1330918_Paris_IV_pont_Sully_bateau_Seine_rwk.jpg)
- [Crue Seine 2016 Paris Sully.jpg — Kilohn limahn — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Crue_Seine_2016_Paris_Sully.jpg)
- [P1340929 Paris IV Seine et pont Sully nord structure rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:P1340929_Paris_IV_Seine_et_pont_Sully_nord_structure_rwk.jpg)
- [F5078 Paris IV quai du square Barye bw rwk.jpg — Mbzt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:F5078_Paris_IV_quai_du_square_Barye_bw_rwk.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3588,48.8501]. Local y=0 is the level of the streets at the two ends of the bridge, where the deck stands 0.10 m clear of them; metres, +X east, +Y up, +Z south. Arches, girders, piers and abutments hang below it. In Full 3D world each end takes the ground of its own street. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main arm | about 161 m, iron arches of 48, 50 and 50 m along the road | OSM outline; published 46, 49 and 46 m square to the piers |
| Narrow arm | 93 m, iron arch of 42 m and stone arches of 14 m | aerial photograph; published 46 and 15 m |
| Width | 20 m | LiDAR |
| Road | 6.6 m above the low quay, about 5.5 m at the ends | LiDAR |

Mapped outline of the bridge (the model claims no buildings): 146497601, 146497603. 

## Modelling choices and limits

The piers of the main arm slant with the river, as on the ground: the whole structure is sheared, not turned.

The small square between the two arms stays with the map. 

## Road fitting

360 m from street to street; the road rises to 1.0 m over the line between its two ends, 2.6 % at the steepest. The structure reaches 8.5 m below the streets, and 6.7 m above them with its lamps and railings. Axis, carriageways and road height: `pont-de-sully-profile.js`; the shared fit and the cut at the flat ground: `src/peregrine/landmarks/street-bridge.js`. The heights in the table above are those the bridge was drawn with; `toStreet` brings the finished model to its streets.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-de-sully`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-de-sully/pont-de-sully.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-de-sully --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 25146 | 9 | 725816 |
| far | 2698 | 6 | 102452 |

**Cityscape: the road lies on the deck from street to street; what is under the flat ground is not drawn. Full 3D world: the deck runs from one bank to the other and the structure goes down to the river. The map’s height data has a shallow river bed, so less of the piers and arches shows than in life.**
