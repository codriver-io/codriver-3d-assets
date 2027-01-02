# Église Saint-Paul

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

A Gothic Revival church in pink sandstone on the tip of the river island, with twin 76 m spires, a rose window over three gabled doors, a broad transept with corner spirelets and slate roofs.

**Architect:** Louis Müller, 1892 to 1897 (died 1898, public domain).

- [Église Saint-Paul, Wikipedia](https://fr.wikipedia.org/wiki/%25C3%2589glise_Saint-Paul_de_Strasbourg)
- [OSM mapped outline (way 40457313)](https://www.openstreetmap.org/way/40457313)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lateral view of Eglise Saint-Paul de Strasbourg-2.jpg — Lateral_view_of_Eglise_Saint-Paul_de_Strasbourg.jpg: Javier Kohen from Kraków, P — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Lateral_view_of_Eglise_Saint-Paul_de_Strasbourg-2.jpg)
- [Restoration of Église Saint-Paul de Strasbourg.jpg — M.Strīķis — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Restoration_of_%C3%89glise_Saint-Paul_de_Strasbourg.jpg)
- [Saint-Paul church from cathedral of Strasbourg.jpg — Tangopaso — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Paul_church_from_cathedral_of_Strasbourg.jpg)
- [L'Ill et église Saint-Paul (Strasbourg).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27Ill_et_%C3%A9glise_Saint-Paul_(Strasbourg).jpg)
- [20180914 Église Saint-Paul de Strasbourg.jpg — Flocci Nivis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180914_%C3%89glise_Saint-Paul_de_Strasbourg.jpg)
- [Church Saint Paul (1).jpg — Nguyễn Mai Trang — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Church_Saint_Paul_(1).jpg)
- [Church Saint Paul (4).jpg — Nguyễn Mai Trang — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Church_Saint_Paul_(4).jpg)
- [Church Saint Paul (9).jpg — Nguyễn Mai Trang — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Church_Saint_Paul_(9).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.759836,48.586307]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 61 × 48 m | OSM way 40457313 |
| Spires | 76 m; shafts to about 41 m | OSM height tag; LiDAR HD |
| Nave ridge | about 31 m | LiDAR HD, where complete; photograph |
| Spirelets and flèche | about 39 m and 46 m | photograph |

Replaced mapped objects: way 40457313. 

## Modelling choices and limits

Tracery and carving are simplified.

The height model is incomplete over the slate roofs, so the ridge between the transept and the towers follows the photographs. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks eglise-saint-paul-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/eglise-saint-paul-strasbourg/eglise-saint-paul-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids eglise-saint-paul-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16,626 | 7 | 225,912 |
| far | 4,582 | 5 | 68,648 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
