# Cathédrale Notre-Dame de Grenoble

Original procedural exterior, Grenoble, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The cathedral of Grenoble on Place Notre-Dame. The model shows the bell tower of the thirteenth century with its great porch, clock and three storeys of brick openings, the pink house with a flamboyant Gothic doorway beside it, the long tiled nave and its aisles, and the church of Saint-Hugues with its brick gable and low porch.

- [Wikipedia: Cathédrale Notre-Dame de Grenoble](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Notre-Dame_de_Grenoble)
- [OSM mapped outline (33695011, 1227262391, 1227262389, 1460551638)](https://www.openstreetmap.org/way/33695011)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Notre-Dame Grenoble.JPG — Rémih — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_Grenoble.JPG)
- [Grenoble - Cathédrale Notre-Dame.jpg — Christophe.Finot — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_-_Cath%C3%A9drale_Notre-Dame.jpg)
- [GRENOBLE24.JPG — Simdaperce — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:GRENOBLE24.JPG)
- [Grenoble-Notre-Dame.jpg — Morburre — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble-Notre-Dame.jpg)
- [Cathédrale Notre-Dame de Grenoble 2012.jpg — Marcin Białek — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_de_Grenoble_2012.jpg)
- [Cathédrale Notre-Dame à Grenoble 2014-09-27.jpg — Jvillafruela — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_%C3%A0_Grenoble_2014-09-27.jpg)
- [Cathédrale Notre-Dame de Grenoble - Grenoble Cathedral photo1.jpg — Sami Mlouhi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_de_Grenoble_-_Grenoble_Cathedral_photo1.jpg)
- [Cathédrale Notre-Dame de Grenoble 03.jpg — Mongolo1984 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_de_Grenoble_03.jpg)
- [Cathédrale Notre-Dame de Grenoble 05.jpg — Mongolo1984 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_de_Grenoble_05.jpg)
- [Grenoble Cathédrale Notre-Dame Extérieure Facade 2.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Cath%C3%A9drale_Notre-Dame_Ext%C3%A9rieure_Facade_2.jpg)
- [Grenoble Cathédrale Notre-Dame Extérieure Facade 1.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grenoble_Cath%C3%A9drale_Notre-Dame_Ext%C3%A9rieure_Facade_1.jpg)
- [Cathedral @ Grenoble (7976102586).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_@_Grenoble_%287976102586%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.7322, 45.1925]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | eaves 31 m, top of the pyramid 32.75 m | measured on LiDAR |
| Nave | ridge 19.75 m | measured on LiDAR |
| Saint-Hugues | ridge 17.35 m | measured on LiDAR |
| Front house | eaves 15.3 m, ridge 18.5 m | measured on LiDAR |
| Change from stone to brick | 16 m | photographs set against the LiDAR eaves |
| Openings, clock and doorway |  | scaled from photographs of the front |

Replaced provider ways: 33695011, 1227262391, 1227262389, 1460551638. 

## Modelling choices and limits

The cement front of 1883 was taken down around 1990, and the model shows the front as it has stood since then. Saint-Hugues is a church of its own, but it shares walls with the cathedral, so both are one model.

No photograph shows the courtyard side, the choir or the north side, so their windows are evenly spaced guesses under roofs measured on LiDAR. The iron cross on the tower is estimated from photographs.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-notre-dame-grenoble`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-notre-dame-grenoble/cathedrale-notre-dame-grenoble.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-notre-dame-grenoble --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8,886 | 12 | 130,388 |
| far | 1,876 | 8 | 35,300 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
