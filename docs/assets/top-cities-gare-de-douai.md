# Gare de Douai

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Douai, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The brick station of the post-war reconstruction: a long four-storey office range with ribbons of cream-framed windows, and before it a ticket hall with seven tall lights in one cream frame and a clock among them.

**Architect:** Post-war reconstruction, opened in 1953; the railway’s architect is not named by the sources read here.

- [Gare de Douai (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Douai)
- [OSM mapped outline (way 84921784)](https://www.openstreetmap.org/way/84921784)
- [OSM mapped outline (way 1320091170)](https://www.openstreetmap.org/way/1320091170)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Douai-2013.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Douai-2013.jpg)
- [Gare de Douai AUG 2026 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Douai%20AUG%202026%2001.jpg)
- [Gare de Douai AUG 2026 05.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Douai%20AUG%202026%2005.jpg)
- [Gare de Douai AUG 2026 09.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Douai%20AUG%202026%2009.jpg)
- [Gare de Douai AUG 2026 12.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Douai%20AUG%202026%2012.jpg)
- [Douai - Gare de Douai (01).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Douai%20-%20Gare%20de%20Douai%20%2801%29.JPG)
- [Douai - Gare de Douai (12).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Douai%20-%20Gare%20de%20Douai%20%2812%29.JPG)
- [Douai - Gare de Douai (18).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Douai%20-%20Gare%20de%20Douai%20%2818%29.JPG)
- [Douai - Gare de Douai (31).JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Douai%20-%20Gare%20de%20Douai%20%2831%29.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.0905, 50.3718]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 111 m | OSM way 84921784 |
| Office range | 85 m, 14.2 m high | LiDAR 14 to 14.4 m |
| Ticket hall | 29 m wide, 11.1 m high | LiDAR 11.1 m |
| North range | 26 m, 8.4 m high | LiDAR 8.2 to 8.6 m |
| Front ranges | 4.5 m | LiDAR 4.6 to 4.8 m |

Replaced provider ways: 84921784, 1320091170.

## Modelling choices and limits

The clock hands and thin glazing bars are simplified. The track side is not photographed; it repeats the front’s window rhythm.

The station name, operator signs, the modern footbridge, the outer platforms and the steel arch on the square are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-douai`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-douai/gare-de-douai.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-douai --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7270 | 8 | 95088 |
| far | 1950 | 6 | 28556 |

**Cityscape: verified. Full 3D world: verified.**
