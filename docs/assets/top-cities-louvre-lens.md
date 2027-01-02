# Louvre-Lens

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lens, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Louvre’s museum in the coalfield, opened in 2012: five long, low, barely curved halls touching at their corners, a square glass one in the middle and polished aluminium galleries on both sides.

**Architect:** SANAA (Kazuyo Sejima, living, and Ryue Nishizawa, living) with Imrey Culbert, opened in 2012.

- [Louvre-Lens (Wikipédia)](https://fr.wikipedia.org/wiki/Louvre-Lens)
- [OSM mapped outline (way 194620911)](https://www.openstreetmap.org/way/194620911)
- [OSM mapped outline (way 194620910)](https://www.openstreetmap.org/way/194620910)
- [OSM mapped outline (way 194620916)](https://www.openstreetmap.org/way/194620916)
- [OSM mapped outline (way 194620913)](https://www.openstreetmap.org/way/194620913)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Louvre-Lens.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Louvre-Lens.jpg)
- [Louvre Lens.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Louvre_Lens.jpg)
- [Louvre-Lens (03.05.2026) 08.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Louvre-Lens_%2803.05.2026%29_08.jpg)
- [Louvre-Lens (03.05.2026) 101.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Louvre-Lens_%2803.05.2026%29_101.jpg)
- [Louvre-Lens (03.05.2026) 94.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Louvre-Lens_%2803.05.2026%29_94.jpg)
- [Nord-Pas-de-Calais- 2018-05-12 (42363209194).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Nord-Pas-de-Calais-_2018-05-12_%2842363209194%29.jpg)
- [Pas-de-Calais 2021-12-24 (51849178687).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pas-de-Calais_2021-12-24_%2851849178687%29.jpg)
- [Pas-de-Calais 2021-12-24 (51850143006).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Pas-de-Calais_2021-12-24_%2851850143006%29.jpg)
- [Parc du Louvre-Lens (bassin).jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Parc_du_Louvre-Lens_%28bassin%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.8033, 50.4307]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length end to end | 313 m | OSM |
| Glass hall | 68 by 58 m, 6.7 m high | OSM, LiDAR 6.4 to 7.1 m |
| Main gallery | 120 by 27 m, 6.4 m high | OSM, LiDAR 6.3 to 6.5 m |
| Exhibition gallery | 87 by 24 m, 6.2 m high | OSM, LiDAR 6.1 to 6.3 m |
| Theatre | 47 by 22 m, 6 m high | OSM, LiDAR 5.8 to 6.3 m |

Replaced provider ways: 194620911, 194620910, 194620916, 194620913, 194620914, 194620912.

## Modelling choices and limits

The mirror-like aluminium is a plain pale grey: the map has no reflections. Roof lights are drawn as strips at a coarser spacing than the real louvres.

The round glass rooms inside the hall, the park with its concrete paths and mounds, sculptures and signs are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks louvre-lens`
- Focused test: `node --test src/peregrine/landmarks/top-cities/louvre-lens/louvre-lens.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids louvre-lens --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3107 | 8 | 49696 |
| far | 1245 | 7 | 27508 |

**Cityscape: verified. Full 3D world: verified.**
