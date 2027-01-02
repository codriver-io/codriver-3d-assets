# Charleroi Belfry and Town Hall

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Charleroi, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The Charleroi belfry of 1936, a brown brick shaft with slit windows, white square clocks, round balconies and tapering stone octagons under a dark pyramid, together with the town hall it belongs to: seven tall windows between columns on Place Charles II, a steep slate mansard with bronze eyes and campanile, and long wings that narrow to the foot of the tower.

Architect: Jules Cézar (dates not found) and Joseph André (died 1969), 1936. The owner decides about rights before publication.

- [Hôtel de ville de Charleroi (Wikipédia)](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Charleroi)
- [OSM mapped outline (relation 15780169)](https://www.openstreetmap.org/relation/15780169)
- [OSM mapped outline (way 845814299)](https://www.openstreetmap.org/way/845814299)
- [Service public de Wallonie, LiDAR surface and terrain models 2021-2022 and orthophotos, CC BY 4.0: heights and setting-out](https://geoportail.wallonie.be/)
- [Charleroi - Beffroi vu de la place du Manège - 2023-07-03 - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_Beffroi_vu_de_la_place_du_Man%C3%A8ge_-_2023-07-03_-_01.jpg)
- [Charleroi - beffroi - sommet.jpg — Jmh2o — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_beffroi_-_sommet.jpg)
- [Charleroi - Hôtel de ville vu de la place Charles II - 2019-06-01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_H%C3%B4tel_de_ville_vu_de_la_place_Charles_II_-_2019-06-01.jpg)
- [Charleroi - hôtel de ville - façade principale droite (nord) - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_h%C3%B4tel_de_ville_-_fa%C3%A7ade_principale_droite_%28nord%29_-_01.jpg)
- [Charleroi - Place Vauban et Hôtel de ville - 2024-08-11 - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_Place_Vauban_et_H%C3%B4tel_de_ville_-_2024-08-11_-_01.jpg)
- [Main facade of hôtel de ville de Charleroi 2019-08-13.jpg — Alexey Komarov — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Main_facade_of_h%C3%B4tel_de_ville_de_Charleroi_2019-08-13.jpg)
- [Charleroi - Hôtel de ville vu du beffroi - 2016-09-03 - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_H%C3%B4tel_de_ville_vu_du_beffroi_-_2016-09-03_-_01.jpg)
- [Charleroi - hôtel de ville vu depuis l'église Saint-Christophe - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_h%C3%B4tel_de_ville_vu_depuis_l'%C3%A9glise_Saint-Christophe_-_01.jpg)
- [Charleroi - Beffroi vu de la rue Neuve - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_-_Beffroi_vu_de_la_rue_Neuve_-_01.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.44363, 50.41249]. Rigid local ground plane y=0 at Place Charles II; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | 71 m by 87 m, narrowing to 9 m at the belfry | OSM relation |
| Belfry shaft | 7.4 m square, 70 m to the finial, thin mast above | mapped tower part and its height; photographs 1 and 2 |
| Belfry stages | brick to 44.4 m, clocks at 43 m, balconies 46.6 m, frieze 54 m, lantern 57 to 63 m | measured on photograph 1 against the shaft width and 70 m |
| Main front | 34.2 m, seven bays between eight columns | outline; photograph 4 |
| Cornice, parapet | 16.5 m and 17.8 m | photograph 4 against the outline; elevation model |
| Front mansard, west hall roof | 26.3 m and 28.6 m | open LiDAR elevation model |
| Campanile | about 43 m | elevation model and photograph 4 |

Replaced provider outlines: 15780169, 845814299. 

## Modelling choices and limits

Belfry and town hall are one building and one model. The side streets repeat one bay of arch, tall window and pier; the relief in the attic and the groups on the corners are suggested. The two courtyards are open.

The ground falls by about a metre round the building. Courtyard walls and the roofs between the wings are laid out from one photograph taken from the belfry and the elevation model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks beffroi-de-charleroi`
- Focused test: `node --test src/peregrine/landmarks/top-cities/beffroi-de-charleroi/beffroi-de-charleroi.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids beffroi-de-charleroi --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 17692 | 13 | 246444 |
| far | 5661 | 8 | 82732 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
