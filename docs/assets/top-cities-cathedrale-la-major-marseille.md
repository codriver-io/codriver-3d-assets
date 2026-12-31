# Cathédrale La Major

Original procedural exterior, Marseille, France, France batch 2026-12-30.

## Identity and evidence

Marseille’s cathedral of 1852–1893 above the port: courses of pale and dark green-grey stone, a giant porch arch between two domed bell towers, a long nave, and a family of ribbed stone domes round the great central one over the crossing.

- [Cathédrale Sainte-Marie-Majeure de Marseille](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Sainte-Marie-Majeure_de_Marseille)
- [OSM mapped outline (way 264887600)](https://www.openstreetmap.org/way/264887600)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [1024 Cathédrale Notre-Dame-de-la-Major in Marseille Photo by Giles Laurent.jpg — Giles Laurent — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:1024_Cath%C3%A9drale_Notre-Dame-de-la-Major_in_Marseille_Photo_by_Giles_Laurent.jpg)
- [Cathédrale Sainte Marie Majeure.jpg — Adrien Guitard — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Sainte_Marie_Majeure.jpg)
- [Cathédrale Sainte-Marie-Majeure de Marseille 01.jpg — Houss 2020 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Sainte-Marie-Majeure_de_Marseille_01.jpg)
- [Cathedralmajormarseille.jpg —  — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedralmajormarseille.jpg)
- [Cathédrale de la Major 6.jpg — ICE-Marseille — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_de_la_Major_6.jpg)
- [Cathedral Sainte-Marie-Majeure Marseille.jpg — MVorkosigan — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cathedral_Sainte-Marie-Majeure_Marseille.jpg)
- [10 Marseile 1988 IMG11 263.jpg — Robert Hösle — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:10_Marseile_1988_IMG11_263.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.36475, 43.29972]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 142 m | published; OSM outline |
| West towers | 58 m to the cross | 60 m published; LiDAR 55 m at the domes |
| Central dome | 57 m, 67 m to the lantern, 70 m to the cross | 70 m published; LiDAR |
| Nave ridge | 34 m | LiDAR on ground 11.5 m |
| Side domes | 42 m | LiDAR |
| Apse roof | 28 to 31 m | LiDAR |
| Axis | 12.5° from north | dome and tower centres in LiDAR |

Replaced provider ways: 264887600. The mapped cathedral outline is owned. The Vieille Major beside it is a separate church and stays as mapped.

## Modelling choices and limits

Stripes are thin stone faces 0.10 m proud of the walls and cut back round every opening; the far model doubles their pitch. The crossing dome, its three companions and the axial chapel share one domed-octagon routine at their measured places.

The stripes are wider than the real courses so they survive at driving distance. Statues, mosaics and carved capitals are left out. The small sacristy court is a plain tiled block. The steps are shallower than the real flight because the square itself is not level.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-la-major-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-la-major-marseille/cathedrale-la-major-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-la-major-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 32966 | 12 | 438228 |
| far | 8730 | 8 | 119368 |

**Cityscape: verified. Full 3D world: verified.**
