# Église Saint-Nizier

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The Flamboyant Gothic church of the Presqu’île, built from the fifteenth century on. The model shows its west front with the coffered Renaissance porch between two towers, the clock, the pink brick spire on the north and the open stone spire on the south, the tall nave with its flying buttresses, the transept with its great windows, and the five-sided choir above an arcaded terrace of shops.

Architect: Claude-Anthelme Benoît, south tower, mid-19th century; earlier builders unknown.

- [Wikipedia: Église Saint-Nizier de Lyon](https://fr.wikipedia.org/wiki/%C3%89glise_Saint-Nizier_de_Lyon)
- [OSM mapped outline (60801683)](https://www.openstreetmap.org/way/60801683)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lyon St. Nizier Chor.JPG — Zairon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_St._Nizier_Chor.JPG)
- [Église Saint-Nizier de Lyon - Côté sud-est - Haut du transept et du chevet.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Nizier_de_Lyon_-_C%C3%B4t%C3%A9_sud-est_-_Haut_du_transept_et_du_chevet.jpg)
- [Saint-Nizier Church from East.jpeg — Abderrahman Ait Ali from Stockholm — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Nizier_Church_from_East.jpeg)
- [Lyon Église Saint-Nizier Extérieure Choeur 3.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_%C3%89glise_Saint-Nizier_Ext%C3%A9rieure_Choeur_3.jpg)
- [Lyon Église Saint-Nizier Extérieure Choeur 5.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_%C3%89glise_Saint-Nizier_Ext%C3%A9rieure_Choeur_5.jpg)
- [Chevet de Saint Nizier.jpg — CHABERT Louis — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Chevet_de_Saint_Nizier.jpg)
- [LYON - Eglise St Nizier.jpg — Jacmin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:LYON_-_Eglise_St_Nizier.jpg)
- [Lyon St. Nizier Front 1.JPG — Zairon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_St._Nizier_Front_1.JPG)
- [Lyon St. Nizier Front 2.JPG — Zairon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_St._Nizier_Front_2.JPG)
- [Lyon - panoramio (3).jpg — Andrzej Harassek — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_-_panoramio_%283%29.jpg)
- [West facade of Église Saint-Nizier de Lyon 20150805.jpg — Suicasmo — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:West_facade_of_%C3%89glise_Saint-Nizier_de_Lyon_20150805.jpg)
- [028. Photo prise depuis les toits de la Basilique Notre-Dame de Fourvière.JPG — Otourly — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:028._Photo_prise_depuis_les_toits_de_la_Basilique_Notre-Dame_de_Fourvi%C3%A8re.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.833598, 45.764711]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 72 x 41 m | mapped outline, checked on the air photograph |
| Nave, transept and choir | eaves 27.3 m, ridge 28.9 m | measured on LiDAR |
| Towers | parapet 36.9 m | measured on LiDAR |
| Spires | 54.8 m north, 57.6 m south | highest LiDAR returns 54.6 m and 57 m |
| Gable | 35.2 m, statue 38.3 m | measured on LiDAR |
| Aisles, chapels, terrace | 13.4, 9.6 and 6.9 m | measured on LiDAR |
| Porch, portals, windows |  | scaled from frontal photographs |

Replaced provider ways: 60801683. The houses against the south side keep their own outlines.

## Modelling choices and limits

The nave is set out in five equal bays, read from the flying buttresses on LiDAR.

Tracery, crockets and pinnacles are simplified, and statues are reduced to turned masses. The south spire is a closed pyramid with dark slots in place of its real openwork. The nave windows are partly assumed, because the streets are too narrow for a full view.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-nizier-lyon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-nizier-lyon/eglise-saint-nizier-lyon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-nizier-lyon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22,581 | 13 | 309,440 |
| far | 5,767 | 8 | 91,072 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
