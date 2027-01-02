# Gare de Colmar

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Colmar, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Colmar’s station of 1907 in red brick and pale sandstone: a clock tower about 36 m high with four corner turrets and a green copper roof, the hall’s scrolled gable with its great arched window, the tall slate roofs of the buffet pavilion, and the small arched pavilion of 2007 across the tracks.

**Architect:** Ludwig Drum (dates not found), station opened 1907; architect of the 2007 west pavilion not identified.

- [Gare de Colmar, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Colmar)
- [OSM mapped outline (way 47504477)](https://www.openstreetmap.org/way/47504477)
- [OSM mapped outline (way 47504482)](https://www.openstreetmap.org/way/47504482)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Bv gare colmar.JPG — Niko67000 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bv_gare_colmar.JPG)
- [Gare de Colmar (53931598450).jpg — Alexandre Prevot from Nancy, France — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Colmar_(53931598450).jpg)
- [Colmar, Bahnhof.jpg — Rolf Kranz — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar,_Bahnhof.jpg)
- [Vue de face du bâtiment voyageurs de la gare de Colmar avec la tour d'horloge en travaux.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_de_face_du_b%C3%A2timent_voyageurs_de_la_gare_de_Colmar_avec_la_tour_d%27horloge_en_travaux.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.34689,48.07247]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main building | 104 m along the square, 17 to 22 m deep | OSM way 47504477 |
| Clock tower | 6.4 m square, roof apex 36 m, vane to about 39 m | French Wikipedia (36 m); front photo |
| Hall gable | 16 m wide, top 21.7 m; hall ridge 17.6 m | front photo; LiDAR HD |
| Buffet pavilion | 26 m long, ridge 18 m | LiDAR HD |
| West pavilion | 17 × 19 m, 4.8 m flat part, arched front 9 m | OSM way 47504482; LiDAR HD; photos |

Replaced mapped objects: way 47504477, way 47504482. The platform canopies (building=roof ways) and the tracks are left to the base map.

## Modelling choices and limits

Carved reliefs and the glass picture in the great window are suggested by shapes only. The entrance canopy and café awnings are part of the model.

Window counts are approximate, especially on the platform side and the north pavilion, which trees hide in the photos. The tower was under scaffolding in 2025 and is modelled without it. No lettering.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-colmar`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-colmar/gare-de-colmar.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-colmar --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18252 | 11 | 246940 |
| far | 4016 | 7 | 61468 |

**Cityscape: not tested. Full 3D world: not tested.**
