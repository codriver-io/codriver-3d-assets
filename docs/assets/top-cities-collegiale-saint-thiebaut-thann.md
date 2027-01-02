# Collégiale Saint-Thiébaut

Original procedural exterior, Thann, Haut-Rhin, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The collegiate church of Saint-Thiébaut in Thann, built between 1332 and 1516: yellow Vosges sandstone, a great west portal, pinnacled buttresses along the aisles, patterned glazed-tile roofs in brown, green and red, and a bell tower that turns from square to octagon and ends in an openwork stone spire 78 m high.

**Architect:** Spire by Remy Faesch (1506–1516); restored 1887–1895 by Charles Winkler, who added the buttress pinnacles and the coloured tiles.

- [Collégiale Saint-Thiébaut, Wikipedia](https://fr.wikipedia.org/wiki/Coll%C3%A9giale_Saint-Thi%C3%A9baut_de_Thann)
- [OSM mapped outline (way 116440355)](https://www.openstreetmap.org/way/116440355)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Collegiale-Thann-p1010084.jpg — Rama — CC BY-SA 2.0 fr; comparison only](https://commons.wikimedia.org/wiki/File:Collegiale-Thann-p1010084.jpg)
- [CollegialeDeThannOeilDeLaSorciere.jpg — Nicolas Sanchez — CC BY-SA 2.5; comparison only](https://commons.wikimedia.org/wiki/File:CollegialeDeThannOeilDeLaSorciere.jpg)
- [Collégiale Saint-Thiébaut (Thann).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Saint-Thi%C3%A9baut_(Thann).jpg)
- [Collégiale Saint-Thiébaut (Thann) (2).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Saint-Thi%C3%A9baut_(Thann)_(2).jpg)
- [Collégiale Saint-Thiébaut, Thann, Haut-Rhin - 52469033424.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Saint-Thi%C3%A9baut,_Thann,_Haut-Rhin_-_52469033424.jpg)
- [Collégiale Saint-Thiébaut, Thann, Haut-Rhin - 52469215890.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Saint-Thi%C3%A9baut,_Thann,_Haut-Rhin_-_52469215890.jpg)
- [Collégiale Saint-Thiébaut, Thann, Haut-Rhin - 52469300508.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Coll%C3%A9giale_Saint-Thi%C3%A9baut,_Thann,_Haut-Rhin_-_52469300508.jpg)
- [St Theobald church in Thann (1).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:St_Theobald_church_in_Thann_(1).jpg)
- [St Theobald church in Thann (12).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:St_Theobald_church_in_Thann_(12).jpg)
- [St Theobald church in Thann (18).jpg — Tournasol7 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:St_Theobald_church_in_Thann_(18).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.10167,47.81104]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 52 × 28 m, axis turned 22° clockwise | OSM way 116440355 |
| Tower | 9.4 m square to 41.7 m, octagon to 57.5 m, spire 78.1 m | Published height 78.14 m (Wikipedia); LiDAR HD 76.3 m; stages from photograph 13 |
| Nave / choir ridge | 32.9 / 36.4 m | LiDAR |
| Eaves | 24.2 m | LiDAR |
| Aisles | 10–11.2 m at the wall | LiDAR |

Replaced mapped objects: way 116440355. The church with the chapel of the Virgin and the sacristy.

## Modelling choices and limits

The tile lozenges are wider than the real ones so they survive at distance. The spire is open: ribs, rings and crossed bars.

The height of the turret on the west gable (45.6 m) is read from photographs; the laser survey missed it.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks collegiale-saint-thiebaut-thann`
- Focused test: `node --test src/peregrine/landmarks/top-cities/collegiale-saint-thiebaut-thann/collegiale-saint-thiebaut-thann.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids collegiale-saint-thiebaut-thann --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12757 | 14 | 195832 |
| far | 2760 | 8 | 50160 |

**Cityscape: not tested. Full 3D world: not tested.**
