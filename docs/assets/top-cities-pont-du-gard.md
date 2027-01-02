# Pont du Gard

Original procedural exterior, Vers-Pont-du-Gard and Remoulins, Gard, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The Roman aqueduct bridge in golden limestone: six broad lower arches, eleven aligned arches above them and a row of small arches carrying the covered water channel, with the narrower 1743-47 bridge against its downstream side.

Architect: Roman builders, 1st century; road bridge by Henri Pitot, 1743-47. 

- [Wikipedia: Pont du Gard](https://fr.wikipedia.org/wiki/Pont_du_Gard)
- [OSM mapped outline (way 143771287)](https://www.openstreetmap.org/way/143771287)
- [OSM mapped outline (way 708446365)](https://www.openstreetmap.org/way/708446365)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pont du Gard BLS.jpg — Benh LIEU SONG (Flickr) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg)
- [Pont du Gard v2 082005.jpg — ? — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_du_Gard_v2_082005.jpg)
- [Pont Du Gard From River.JPG — Chris0693 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Du_Gard_From_River.JPG)
- ["Ein architektonisches Meisterwerk der Römer". 01.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Ein_architektonisches_Meisterwerk_der_R%C3%B6mer%22._01.jpg)
- ["Ein architektonisches Meisterwerk der Römer". 02.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Ein_architektonisches_Meisterwerk_der_R%C3%B6mer%22._02.jpg)
- ["Ein architektonisches Meisterwerk der Römer". 03.jpg — Holger Uwe Schmitt — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:%22Ein_architektonisches_Meisterwerk_der_R%C3%B6mer%22._03.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.535556,43.947222]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tiers | 21.9 m, 19.5 m and 7.4 m, 48.8 m in all above low water | published measures on French Wikipedia |
| Lower tier | 6 arches over 143 m, the widest 23.7 m | published 142.35 m; pier positions from LiDAR cutwaters and the light through the arches on BD ORTHO |
| Middle tier | 11 arches over 237 m, 4.56 m thick | published 242.55 m; same evidence |
| Upper tier | 267 m, 3.06 m thick | published 275 m; ends measured on BD ORTHO |
| Lower deck | 12.9 m over both bridges, 21.9 m high | IGN LiDAR HD |

Replaced provider ways: 143771287, 708446365. 

## Modelling choices and limits

The LiDAR surface model leaves out the two upper tiers, so their heights come from the published measures. Scaffold stones and stained courses are placed by a fixed rule. The small arches keep step with the piers below, as in the photographs.

Only people on foot cross it, so no road is fitted to it. On the flat map its two ends stand on short rock outcrops that follow the measured banks. The slight upstream bulge of the upper tiers is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-du-gard`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-du-gard/pont-du-gard.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-du-gard --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10279 | 10 | 149924 |
| far | 2186 | 6 | 38380 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
