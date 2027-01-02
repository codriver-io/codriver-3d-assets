# Cathédrale Saint-André de Bordeaux

Original procedural exterior, Bordeaux, France, south-west and Riviera batch 2026-12-31.

## Identity and evidence

The Gothic cathedral of Bordeaux: twin openwork spires 81 m high over the north transept, two square flat-topped towers over the south transept, a long nave without aisles held by a few massive buttresses, and a tall slate-roofed choir ringed by flying buttresses, pinnacles and chapels under tiled roofs.

Architect: Medieval master builders, 12th to 16th centuries; no single architect is recorded in the sources used.

- [Cathédrale Saint-André de Bordeaux, Wikipedia (French)](https://fr.wikipedia.org/wiki/Cathédrale_Saint-André_de_Bordeaux)
- [OSM mapped outline (way 80181137)](https://www.openstreetmap.org/way/80181137)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale St André Bordeaux 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_St_Andr%C3%A9_Bordeaux_3.jpg)
- [Bordeaux Cathédrale Saint-André Tour Pey-Berland Vue sur la Cathédrale 02.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Cath%C3%A9drale_Saint-Andr%C3%A9_Tour_Pey-Berland_Vue_sur_la_Cath%C3%A9drale_02.jpg)
- [Bordeaux Cathédrale Saint-André Tour Pey-Berland Vue sur la Cathédrale 05.jpg — Zairon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_Cath%C3%A9drale_Saint-Andr%C3%A9_Tour_Pey-Berland_Vue_sur_la_Cath%C3%A9drale_05.jpg)
- [Bordeaux (33) Cathédrale Saint-André Transept nord Façade 01.jpg — Vinko Rajic — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_(33)_Cath%C3%A9drale_Saint-Andr%C3%A9_Transept_nord_Fa%C3%A7ade_01.jpg)
- [Bordeaux (33) Cathédrale Saint-André Transept sud Façade 01.jpg — Vinko Rajic — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_(33)_Cath%C3%A9drale_Saint-Andr%C3%A9_Transept_sud_Fa%C3%A7ade_01.jpg)
- [Bordeaux (33) Cathédrale Saint-André Flanc nord.jpg — Franco Iacomella — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bordeaux_(33)_Cath%C3%A9drale_Saint-Andr%C3%A9_Flanc_nord.jpg)
- [Façade Ouest de la cathédrale de Bordeaux.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Ouest_de_la_cath%C3%A9drale_de_Bordeaux.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.5776,44.8378]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Spires | 81 m | OpenStreetMap; the height data reaches 78 m |
| North tower tops | 42 m | LiDAR |
| South towers | 37.7 m | LiDAR |
| Transept ridge | 35.1 m | LiDAR |
| Choir | eaves 30 m, ridge 35.2 m | LiDAR |
| Nave | eaves 24.4 m, ridge 28.7 m | LiDAR, western bays |
| Chapels | 15 to 17.3 m | LiDAR |
| Length | 127 m outside | OSM |

Replaced provider ways: 80181137, 79980301, 79981306, 79979537, 938774334, 938774335, 938774336, 938774337, 938774338. 

## Modelling choices and limits

The nave roof follows its western bays and the gaps between, because the height data shows a temporary works roof over the eastern bays. A small mapped sliver at the south-west corner has no volume in the height data and is left empty.

The carved portals, the tracery of the windows and roses, the crockets and the openwork of the spires are simplified. The low sacristies on the south side are plain gabled volumes. The bell tower, the Tour Pey-Berland, stands apart and is a separate model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-saint-andre-bordeaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-saint-andre-bordeaux/cathedrale-saint-andre-bordeaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-saint-andre-bordeaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 24411 | 9 | 332732 |
| far | 6063 | 6 | 90276 |

**Cityscape: verified. Full 3D world: verified.**
