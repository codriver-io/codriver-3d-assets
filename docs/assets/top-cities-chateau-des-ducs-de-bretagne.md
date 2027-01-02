# Château des ducs de Bretagne

Original procedural exterior, Nantes, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The castle of the dukes of Brittany, rebuilt from 1466 by Francis II and finished under Anne of Brittany: a ring of dark stone curtain walls and round towers, two machicolated drum towers at the entrance, and behind them the white tufa residence with tall carved dormers and the gilt-tipped Tour de la Couronne d'Or.

- [Wikipedia: Château des ducs de Bretagne](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_des_ducs_de_Bretagne)
- [OSM mapped outline (relation 6808838)](https://www.openstreetmap.org/relation/6808838)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château ducs de Bretagne-Nantes 08.JPG — Duch.seb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_ducs_de_Bretagne-Nantes_08.JPG)
- [Château des ducs de Bretagne - Palais du Grand Gouvernement.jpg — Florestan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_ducs_de_Bretagne_-_Palais_du_Grand_Gouvernement.jpg)
- [Château de Nantes 1.jpg — Guiguilacagouille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Nantes_1.jpg)
- [Nantes aérien château3.jpg — Jibi44, avec l'aimable autorisation de LP de Nantes — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_a%C3%A9rien_ch%C3%A2teau3.jpg)
- [CourChateauDucsBretagne20090912.jpeg — Plindenbaum — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:CourChateauDucsBretagne20090912.jpeg)
- [ChateauDesDucsDeBretagne20090906.jpeg — Plindenbaum — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:ChateauDesDucsDeBretagne20090906.jpeg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.54914, 47.21614]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Curtain walls | 7 to 11.5 m above the street | LiDAR |
| Terrace tower | 14.4 m, radius 9.3 m | LiDAR, OSM |
| Entrance drum gables | 29 m | LiDAR |
| Grand Logis ridge | 27 m | LiDAR |
| Grand Logis eaves | 18.6 m | estimated from LiDAR and photographs |
| Couronne d'Or gilt tip | 41 m | estimated from photographs |

Replaced provider ways: none. The castle enceinte relation 6808838 and every building inside it (Grand Logis 17369788, Grand Gouvernement 17370071, Harnachement 17369522, Petit Gouvernement 17369384, Old Keep 17369402, Fer à Cheval 17370004 and their neighbours) are replaced; the moat, gardens and city streets are left alone.

## Modelling choices and limits

Footprint is the mapped enceinte. Buildings are set out along their mapped courtyard fronts; heights follow IGN LiDAR HD, spire tips are estimated from photographs.

The moat, water and lawns are not drawn: outer walls start at street level, so they look about 6 m shorter than seen from the moat. The courtyard is laid at street level (it is about 0.6 m lower). The entrance footbridge is humped to about 2 m so its arches show above flat ground. Carved ornament, arms and dormer tracery are simplified; wall plan is straightened.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-des-ducs-de-bretagne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-des-ducs-de-bretagne/chateau-des-ducs-de-bretagne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-des-ducs-de-bretagne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 20674 | 11 | 277668 |
| far | 9272 | 8 | 129404 |

**Cityscape: verified. Full 3D world: verified.**
