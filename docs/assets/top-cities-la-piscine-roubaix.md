# La Piscine

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Roubaix, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The Art Deco municipal baths of 1932, a museum since 2001: a long metal barrel vault over the pool with half-round sunburst windows at both ends, brick wings round a cloister garden, and a glass entrance under a thin flying roof beside an old brick chimney.

**Architect:** Albert Baert (died in 1951), baths of 1927–1932. The museum conversion of 2001 and the extension of 2018 are by Jean-Paul Philippon, who is recent or living.

- [La Piscine (Roubaix) (Wikipédia)](https://fr.wikipedia.org/wiki/La_Piscine_%28Roubaix%29)
- [OSM mapped outline (relation 1201879)](https://www.openstreetmap.org/relation/1201879)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [La Piscine (Roubaix), entrée J1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20%28Roubaix%29%2C%20entr%C3%A9e%20J1.jpg)
- [Roubaix La Piscine entrée.JPG — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Roubaix%20La%20Piscine%20entr%C3%A9e.JPG)
- [La Piscine - Musée d'Art et d'Industrie de Roubaix - L'entrée 01.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20-%20Mus%C3%A9e%20d'Art%20et%20d'Industrie%20de%20Roubaix%20-%20L'entr%C3%A9e%2001.jpg)
- [La Piscine - Musée d'Art et d'Industrie de Roubaix - La terasse et le jardin.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20-%20Mus%C3%A9e%20d'Art%20et%20d'Industrie%20de%20Roubaix%20-%20La%20terasse%20et%20le%20jardin.jpg)
- [La Piscine - Musée d'Art et d'Industrie de Roubaix - Le jardin intérieur.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20-%20Mus%C3%A9e%20d'Art%20et%20d'Industrie%20de%20Roubaix%20-%20Le%20jardin%20int%C3%A9rieur.jpg)
- [La Piscine (Roubaix) J1.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20%28Roubaix%29%20J1.jpg)
- [La Piscine (Roubaix) J3.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20%28Roubaix%29%20J3.jpg)
- [La Piscine Roubaix.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:La%20Piscine%20Roubaix.jpg)
- [Roubaix piscine 1 bis.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Roubaix%20piscine%201%20bis.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.1674, 50.6922]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole museum | 109 by 122 m | OSM relation 1201879 |
| Pool hall | 60 by 21.4 m, crown 17.5 m | LiDAR 17.5 m |
| Low galleries | 6.6 m | LiDAR 6 to 7 m |
| Entrance pavilion | 11.1 m | LiDAR 11.2 m |
| Chimney | 8.2 m | photographs |

Replaced provider ways: r1201879, 38354577.

## Modelling choices and limits

The entrance garden, the cloister and the inside of the vault are well photographed; the street sides and the north galleries follow the outline and the measured heights with a plain window rhythm.

The lettering at the entrance, the garden sculptures, planting and paths are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks la-piscine-roubaix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/la-piscine-roubaix/la-piscine-roubaix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids la-piscine-roubaix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15073 | 11 | 210100 |
| far | 2693 | 8 | 44056 |

**Cityscape: verified. Full 3D world: verified.**
