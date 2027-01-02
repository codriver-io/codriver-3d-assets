# Cathédrale Saint-Étienne

Original procedural exterior, Toulouse, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

Toulouse cathedral as two unfinished churches joined off axis: the wide, low nave with its great stone arch, rose window and flamboyant portal that do not line up, the broad brick bell tower with its clock turret and open bell gable, and the much taller northern-style choir with flying buttresses, its own north front and a long tiled roof.

Architect: Medieval builders, not known by name; choir vault by Pierre Levesville after the fire of 1609.

- [Cathédrale Saint-Étienne de Toulouse, Wikipedia (French)](https://fr.wikipedia.org/wiki/Cathédrale_Saint-Étienne_de_Toulouse)
- [OSM mapped outline (way 35316357)](https://www.openstreetmap.org/way/35316357)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Façade de la cathédrale Saint-Étienne de Toulouse.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_la_cath%C3%A9drale_Saint-%C3%89tienne_de_Toulouse.jpg)
- [Façade nord de la cathédrale Saint-Étienne de Toulouse.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_nord_de_la_cath%C3%A9drale_Saint-%C3%89tienne_de_Toulouse.jpg)
- [Façade de la cathédrale Saint-Étienne de Toulouse - Le clocher.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_la_cath%C3%A9drale_Saint-%C3%89tienne_de_Toulouse_-_Le_clocher.jpg)
- [Cathédrale Saint-Étienne,Toulouse Rosace.jpg — Didier Descouens — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-%C3%89tienne,Toulouse_Rosace.jpg)
- [Cathédrale St-Etienne vue des toits - Laurent Seignobos.jpg — Laurent Seignobos — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_St-Etienne_vue_des_toits_-_Laurent_Seignobos.jpg)
- [Saint-Etienne-abside.JPG — Pelayo2 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Etienne-abside.JPG)
- [Toulouse Cathédrale Saint-Étienne Extérieure Chevet 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_Cath%C3%A9drale_Saint-%C3%89tienne_Ext%C3%A9rieure_Chevet_1.jpg)
- [Toulouse Cathédrale Saint-Étienne Extérieure Chevet 4.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_Cath%C3%A9drale_Saint-%C3%89tienne_Ext%C3%A9rieure_Chevet_4.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.4503,43.5999]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole building | about 113 × 60 m | LiDAR and OSM way 35316357 |
| Bell tower | 19 × 8.7 m, terrace 43.1 m | LiDAR and OSM way 1578695718 |
| Bell gable | about 7 m above the terrace | photographs |
| Nave roof | one slope from 24.7 down to 17.7 m | LiDAR |
| Western bay of the choir | 19 × 42 m, ridge 34.8 m, eaves 30 m | LiDAR |
| Choir roof | ridge 33 m, eaves 29.5 m | LiDAR |
| Chapel ring | roof 17.1 m, five piers a side every 7.3 m, piers 24 to 26 m | LiDAR |
| Rose and portal | rose 6.5 m across the glass, portal about 8.4 m wide | photographs, scaled on the measured roof line |

Replaced provider ways: 35316357, 1578695718. 

## Modelling choices and limits

The whole model uses the axis of the choir; the west front is turned by about 3.5 degrees from it, as measured. The small gateway north of the tower is left to the map.

Carved figures, tracery patterns, gargoyles and the wrought-iron cross in front are simplified or left out. The south side is closed off by the cloister site and the prefecture, no photograph of it was found, and its chapel windows are approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-etienne-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-etienne-toulouse/cathedrale-saint-etienne-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-etienne-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19176 | 12 | 266080 |
| far | 6906 | 8 | 104952 |

**Cityscape: verified. Full 3D world: verified.**
