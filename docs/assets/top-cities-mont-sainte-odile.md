# Mont Sainte-Odile

Original procedural exterior, Ottrott, Bas-Rhin, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The convent of Mont Sainte-Odile on its sandstone plateau at 765 m: the entrance wing with its mansard, the long west hotel, the cloister wings with their dormers, the church of 1692 and the choir turret that carries the statue of Saint Odile over the plain of Alsace.

**Architect:** Abbey rebuilt after the fire of 1681, church 1687–1692; later wings of the 19th and early 20th century. No architect found in the sources read.

- [Mont Sainte-Odile, Wikipedia](https://fr.wikipedia.org/wiki/Abbaye_de_Hohenbourg)
- [OSM mapped outline (way 166388524)](https://www.openstreetmap.org/way/166388524)
- [OSM mapped outline (way 424747081)](https://www.openstreetmap.org/way/424747081)
- [OSM mapped outline (way 424747087)](https://www.openstreetmap.org/way/424747087)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Alsace Mont Sainte-Odile 01.JPG — Mattana — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Alsace_Mont_Sainte-Odile_01.JPG)
- [Couvent du mont Sainte-Odile (Ottrott) (5).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Couvent_du_mont_Sainte-Odile_(Ottrott)_(5).jpg)
- [Couvent du mont Sainte-Odile (Ottrott) (7).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Couvent_du_mont_Sainte-Odile_(Ottrott)_(7).jpg)
- [Couvent du Mont Sainte-Odile (Ottrott) 104.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Couvent_du_Mont_Sainte-Odile_(Ottrott)_104.JPG)
- [Abbaye de Hohenbourg ou couvent du Mont-Sainte-Odile, Mont-Sainte-Odile, commune de Ottrott, Bas-Rhin - 52469744569.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Abbaye_de_Hohenbourg_ou_couvent_du_Mont-Sainte-Odile,_Mont-Sainte-Odile,_commune_de_Ottrott,_Bas-Rhin_-_52469744569.jpg)
- [Abbaye de Hohenbourg ou couvent du Mont-Sainte-Odile, Mont-Sainte-Odile, commune de Ottrott, Bas-Rhin - 52469928610.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Abbaye_de_Hohenbourg_ou_couvent_du_Mont-Sainte-Odile,_Mont-Sainte-Odile,_commune_de_Ottrott,_Bas-Rhin_-_52469928610.jpg)
- [Abbaye de Hohenbourg ou couvent du Mont-Sainte-Odile, Mont-Sainte-Odile, commune de Ottrott, Bas-Rhin - 52468979432.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Abbaye_de_Hohenbourg_ou_couvent_du_Mont-Sainte-Odile,_Mont-Sainte-Odile,_commune_de_Ottrott,_Bas-Rhin_-_52468979432.jpg)
- [Abbaye de Hohenbourg ou couvent du Mont-Sainte-Odile, Mont-Sainte-Odile, commune de Ottrott, Bas-Rhin - 52468979052.jpg — olive.titus — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Abbaye_de_Hohenbourg_ou_couvent_du_Mont-Sainte-Odile,_Mont-Sainte-Odile,_commune_de_Ottrott,_Bas-Rhin_-_52468979052.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.4043,48.43761]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Entrance wing | 31.6 × 11.8 m, ridge 14.7 m | OSM way 166388524; LiDAR HD, court 765.0 m |
| West hotel | 44 × 10.6 m, ridge 15.8 m | LiDAR |
| Church | 24.8 × 14.2 m, ridge 16.1 m, tower 7 × 7 m, pyramid top 21.4 m (LiDAR 19.6 m on its slope) | LiDAR |
| Statue | top 22.6 m above the court | LiDAR 22.3 m; photographs 4 and 7 |

Replaced mapped objects: way 166388524, way 424747081, way 424747087, way 31899538, way 60989883, way 166386687. The buildings on the plateau. The Chapelle des Larmes and the Chapelle des Anges stay with the base map.

## Modelling choices and limits

y = 0 is the courtyard. The cliff is not part of the model: on the flat map the convent stands on the ground, in Full 3D world the land raises it.

Window rhythm of the wings away from the photographs is estimated. The cloister garden and the outer terraces are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks mont-sainte-odile`
- Focused test: `node --test src/peregrine/landmarks/top-cities/mont-sainte-odile/mont-sainte-odile.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids mont-sainte-odile --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9030 | 11 | 130456 |
| far | 4359 | 7 | 61400 |

**Cityscape: not tested. Full 3D world: not tested.**
