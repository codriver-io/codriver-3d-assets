# Ancien hôtel de ville de Saint-Denis

Original procedural exterior, Saint-Denis, La Réunion, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The former town hall on Rue de Paris in Saint-Denis de La Réunion, begun in 1846 and delivered on 21 April 1860, a listed monument since 1975: two storeys round a court, a projecting middle of five arches between columns and a clock tower with an octagonal lantern.

**Architect:** Not named in the sources read; delivered 1860, so no living architect.

- [Ancien hôtel de ville de Saint-Denis, Wikipedia](https://fr.wikipedia.org/wiki/Ancien_h%C3%B4tel_de_ville_de_Saint-Denis)
- [OSM mapped outline (way 146953781)](https://www.openstreetmap.org/way/146953781)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Mairie-saint-denis.JPG — Thierry Caro — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Mairie-saint-denis.JPG)
- [Hôtel de ville de Saint Denis.jpg — Pierreangy — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_ville_de_Saint_Denis.jpg)
- [Hotel-ville horloge StDenis.jpg — Sébastien HOSY — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel-ville_horloge_StDenis.jpg)
- [Hotel-ville StDenis.jpg — Sébastien HOSY — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Hotel-ville_StDenis.jpg)
- [ReU StDenis HoteldeVille.jpg — Bbb — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:ReU_StDenis_HoteldeVille.jpg)
- [La Réunion ancien Hôtel de ville Saint-Denis.jpg — BBCLCD — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_R%C3%A9union_ancien_H%C3%B4tel_de_ville_Saint-Denis.jpg)
- [Rathaus Saint-Denis 01.jpg — Olaf2 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rathaus_Saint-Denis_01.jpg)
- [Rathaus Saint-Denis 02.jpg — Olaf2 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rathaus_Saint-Denis_02.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [55.4487,-20.879]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 36.4 × 36.5 m, front turned to the east-north-east | OSM way 146953781 |
| Eaves / ridge | 12.2 / 15.6 m | IGN LiDAR HD |
| Clock tower | dome top about 21.5 m; flagpole 24 m estimated | LiDAR; photograph 15 |
| Court | 9 × 16 m | LiDAR and air photo |

Replaced mapped objects: way 146953781. The building only. The fence, the garden and the Victory column stay with the base map.

## Modelling choices and limits

Older photographs show the building yellow; the model follows the 2024 photographs, where it is white.

The rear front towards the yard and the present colour of the court have no recent photograph and are estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks ancien-hotel-de-ville-saint-denis`
- Focused test: `node --test src/peregrine/landmarks/top-cities/ancien-hotel-de-ville-saint-denis/ancien-hotel-de-ville-saint-denis.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids ancien-hotel-de-ville-saint-denis --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8630 | 10 | 127488 |
| far | 1863 | 8 | 36608 |

**Cityscape: not tested. Full 3D world: not tested.**
