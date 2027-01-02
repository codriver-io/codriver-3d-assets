# Hôtel de ville de Saint-Étienne

Original procedural exterior, Saint-Étienne, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The town hall of Saint-Étienne, a square block round a courtyard. The model shows its south front with seven arches above the broad stairs, the seven round-headed windows between columns, the clock in its low gable, the two bronze figures, the arcaded street sides, and the raised garden with its double stairs and carillon at the back.

Architect: Pierre-Antoine and Jean-Michel Dalgabio, 1821.

- [Wikipedia: Hôtel de ville de Saint-Étienne](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Saint-%C3%89tienne)
- [OSM mapped outline (349142659, 349142664, 349142668, 349142669, 349142671, 349142673, 349142674, 349142677)](https://www.openstreetmap.org/way/349142659)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [6Hotel de Ville de Saint Etienne.jpg — La Miss — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:6Hotel_de_Ville_de_Saint_Etienne.jpg)
- [Saint-etienne hotel de ville.JPG — Velvet — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-etienne_hotel_de_ville.JPG)
- [Saint Étienne-Hôtel de ville-20110117.jpg — Daniel Villafruela — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_%C3%89tienne-H%C3%B4tel_de_ville-20110117.jpg)
- [Saint Étienne-Hôtel de Ville-2012 02 14.jpg — Daniel Villafruela — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint_%C3%89tienne-H%C3%B4tel_de_Ville-2012_02_14.jpg)
- [St Etienne Hotel de Ville.jpg — ©ville de St Etienne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:St_Etienne_Hotel_de_Ville.jpg)
- [Hôtel Ville St Étienne Loire 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_St_%C3%89tienne_Loire_2.jpg)
- [Hôtel de ville de Saint-Étienne.jpg — Quentin42170 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_ville_de_Saint-%C3%89tienne.jpg)
- [Hôtel Ville - Saint-Étienne (FR42) - 2025-06-29 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_1.jpg)
- [Hôtel Ville - Saint-Étienne (FR42) - 2025-06-29 - 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_4.jpg)
- [Town hall of St-Etienne (1).jpg — Tournasol7 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Town_hall_of_St-Etienne_%281%29.jpg)
- [Town hall of St-Etienne (3).jpg — Tournasol7 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Town_hall_of_St-Etienne_%283%29.jpg)
- [Town hall of St-Etienne (6).jpg — Tournasol7 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Town_hall_of_St-Etienne_%286%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.387252, 45.440219]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 49.7 x 67.5 m, 76 m with the north pavilions | measured on LiDAR, checked on the air photograph |
| Front | attic 22 m, clock gable 23.9 m | LiDAR for the attic, photographs for the gable |
| Roofs | ridges 24.6 to 24.9 m | measured on LiDAR |
| Stairs | 4.4 m high, 26 m wide | measured on LiDAR |
| Courtyard | 16 x 21 m, floor 4.8 m above the square | measured on LiDAR |
| Windows and arches |  | scaled from frontal photographs set against the LiDAR heights |

Replaced provider ways: 349142659, 349142664, 349142668, 349142669, 349142671, 349142673, 349142674, 349142677. 

## Modelling choices and limits

The model shows the building as it stands today, without the dome of 1864, which was taken down after the fire of 1952.

The bays of the two long street sides are spaced evenly, because no photograph shows them whole. The small council hall roof in the courtyard is left out. The bronze figures are simplified, and all lettering is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-saint-etienne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-saint-etienne/hotel-de-ville-saint-etienne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-saint-etienne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 23,962 | 13 | 324,052 |
| far | 4,210 | 8 | 63,024 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
