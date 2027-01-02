# Musée Unterlinden

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Colmar, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

A 13th century Dominican convent with its cloister and chapel, joined under the canal square to the former municipal baths and to a brick wing and a small copper-roofed house added in 2015.

**Architect:** Medieval builders; extension by Herzog & de Meuron, 2015 (living architects: owner to decide on rights before publishing).

- [Musée Unterlinden, Wikipedia](https://fr.wikipedia.org/wiki/Mus%25C3%25A9e_Unterlinden)
- [Musée Unterlinden: architecture (exterior views)](https://www.musee-unterlinden.com/musee/architecture/)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Monastery 2 (259582665).jpeg — Greg — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Monastery_2_(259582665).jpeg)
- [Colmar 900 02.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_900_02.jpg)
- [Colmar 900 04.jpg — FrDr — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_900_04.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.355539,48.080005]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Convent | 64 × 57 m round a court of 24 × 24 m | IGN aerial |
| Convent roofs | eaves about 9 m, ridges 15 m; chapel ridge about 22 m | LiDAR HD |
| Brick wing | 46 × 12 m, ridge 20 m | OSM way 489090570; LiDAR HD |
| Small house | about 9 m high | OSM way 1303413795; LiDAR HD |

Replaced mapped objects: none. 

## Modelling choices and limits

Banners, lettering and the overhead wires are left out.

The map data has no outline for the old convent under the name used, so it is measured from the aerial. The cloister upper floor and the brick wing’s far side have no photograph; their openings are inferred, and so are the heights of the low bay at the wing’s east end (the map data gives one storey under a lean-to roof). Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks musee-unterlinden-colmar`
- Focused test: `node --test src/peregrine/landmarks/top-cities/musee-unterlinden-colmar/musee-unterlinden-colmar.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids musee-unterlinden-colmar --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 14,243 | 14 | 202,052 |
| far | 2,745 | 8 | 42,956 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
