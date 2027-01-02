# Basilique Notre-Dame-du-Port

Original procedural exterior, Clermont-Ferrand, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The Romanesque basilica of the Auvergne, on the World Heritage list with the routes to Santiago. The model shows the five blind arches and the triple arches of the south side, the transept gable with its dark stone patterns, the raised block and octagonal tower over the crossing, the east end stepping up from its round chapels, the two rubble towers in the west with the dark bell tower between them, and the pointed porch.

Architect: Western bell tower Ratoin, 1823 to 1827; crossing tower Aymon Mallay, from 1843.

- [Wikipedia: Basilique Notre-Dame-du-Port](https://fr.wikipedia.org/wiki/Basilique_Notre-Dame-du-Port)
- [OSM mapped outline (67358511)](https://www.openstreetmap.org/way/67358511)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basique du Port, Clermont-Ferrand, Puy de Dôme 01.jpg — Celeda — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basique_du_Port,_Clermont-Ferrand,_Puy_de_D%C3%B4me_01.jpg)
- [Basique du Port, Clermont-Ferrand, Puy de Dôme 04.jpg — Celeda — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basique_du_Port,_Clermont-Ferrand,_Puy_de_D%C3%B4me_04.jpg)
- [Notre dame port gene.JPG — Romary — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Notre_dame_port_gene.JPG)
- [Notre-Dame du Port. (1).jpg — Espirat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre-Dame_du_Port._%281%29.jpg)
- [Notre-Dame du Port. (2).jpg — Espirat — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre-Dame_du_Port._%282%29.jpg)
- [Notre Dame du Port vue sud.jpg — Quentineo — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Notre_Dame_du_Port_vue_sud.jpg)
- [Basilique du Port, Clermont-Ferrand, Puy de Dôme 02.jpg — Celeda — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_du_Port,_Clermont-Ferrand,_Puy_de_D%C3%B4me_02.jpg)
- [Basilique Notre-Dame-du-Port.jpg — Thalia Gylonno — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame-du-Port.jpg)
- [Exterior of Notre-Dame du Port 02.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_Notre-Dame_du_Port_02.jpg)
- [Exterior of Notre-Dame du Port 04.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exterior_of_Notre-Dame_du_Port_04.jpg)
- [West Facade of Basilica of Notre-Dame du Port 02.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:West_Facade_of_Basilica_of_Notre-Dame_du_Port_02.jpg)
- [Clermont-Ferrand Notre-Dame du Port seen from Passage du Port.jpg — Ymblanter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Clermont-Ferrand_Notre-Dame_du_Port_seen_from_Passage_du_Port.jpg)
- [Clermont-Ferrand. Basilique Notre-Dame-du-Port Exterieur Chevet en toren, GD000591.jpg — Unknown — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Clermont-Ferrand._Basilique_Notre-Dame-du-Port_Exterieur_Chevet_en_toren,_GD000591.jpg)
- [Monument historique Clermont-Ferrand (149).JPG — Basvb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_historique_Clermont-Ferrand_%28149%29.JPG)
- [Monument historique Clermont-Ferrand (152).JPG — Basvb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Monument_historique_Clermont-Ferrand_%28152%29.JPG)
- [Clermont-Ferrand. Basilique Notre-Dame-du-Port Exterieur Zuidkant. Transept en zijgevel, GD000590.jpg — Unknown — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Clermont-Ferrand._Basilique_Notre-Dame-du-Port_Exterieur_Zuidkant._Transept_en_zijgevel,_GD000590.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.08944444, 45.78069444]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 49 m outside without the porch | published |
| Nave | eaves 13.0 m, ridge 17.7 m | measured on LiDAR |
| Bell tower | cornice 30.9 m, lantern 36.4 m | measured on LiDAR |
| Crossing tower | cornice 31.1 m; spire to 39.4 m | cornice measured on LiDAR; spire scaled from photographs |
| Raised block | 19.4 to 21.0 m | measured on LiDAR |
| Choir, gallery and chapels | 14.8, 8.7 and 7.8 m | measured on LiDAR |
| Arches, windows and patterns |  | scaled from photographs |

Replaced provider ways: 67358511. 

## Modelling choices and limits

y=0 is 383.6 m above sea level. The square falls from about +2 m at the porch to −1.8 m behind the choir, so all walls go down to −1.9 m. The spire is missing from the height survey, which seems to date from repair work, and is drawn from photographs.

The north side is hidden by houses and repeats the south side without its doors. The east end follows the outline, the height survey and one old photograph. Carved capitals, the relief over the south door, railings and the crypt are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-notre-dame-du-port`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-notre-dame-du-port/basilique-notre-dame-du-port.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-notre-dame-du-port --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 26,408 | 11 | 322,376 |
| far | 3,367 | 8 | 50,776 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
