# Halle aux Grains

Original procedural exterior, Toulouse, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The former corn hall of Toulouse, now the home of its symphony orchestra: a hexagon of brick and pebble courses with a lantern on its roof, and two gabled wings either side of three tall entrance arches.

**Architect:** André Denat (city architect), from 1861, market in use from 1864 (Toulouse city archives; public domain).

- [Halle aux Grains, Wikipedia](https://fr.wikipedia.org/wiki/Halle_aux_grains_de_Toulouse)
- [Wikimedia Commons category (position)](https://commons.wikimedia.org/wiki/Category:Halle_aux_grains_(Toulouse))
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [France Occitanie 31 Toulouse 12.jpg — Calips — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:France_Occitanie_31_Toulouse_12.jpg)
- [Halle aux grains Toulouse 01.jpg — Frédéric Neupont — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_aux_grains_Toulouse_01.jpg)
- [Halle aux grains Toulouse.jpg — Didier Descouens — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Halle_aux_grains_Toulouse.jpg)
- [Toulouse - 2007-05-02 - IMG 3445.jpg — Poudou99 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_2007-05-02_-_IMG_3445.jpg)
- [Toulouse - 2007-05-02 - IMG 3448.jpg — Poudou99 — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_2007-05-02_-_IMG_3448.jpg)
- [Toulouse - Halle aux grains - 1.jpg — This illustration was made by Peter Potrowl. Please credit this with : © Peter Potrowl in the immediate vicinity of the image. A link to my website sitemai.eu would be much appreciated but isn't mandatory. An email to Peter Potrowl would be appreciated too. Do not copy this image illegally by ignoring the terms of the license below, as it is not in the public domain. If you would like special permission to use, license, or purchase the image please contact me Peter Potrowl to negotiate terms. More free pictures in my website. Donations are accepted here and here. — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse_-_Halle_aux_grains_-_1.jpg)
- [Toulouse-Halle aux grains.jpg — BastienM — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulouse-Halle_aux_grains.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.454478,43.599882]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hexagon | 26 m a side, 52 m across the corners | IGN aerial |
| Heights | ring eaves 9.9 m, inner roof 14 to 18 m, lantern 20.2 m | IGN LiDAR HD |
| Wings | 10.2 m wide, pediment 12.4 m | IGN aerial, LiDAR HD |

Replaced mapped objects: none. 

## Modelling choices and limits

Posters and the banner on the front are left out.

No photograph of the five rear sides was found; they repeat the arches of the front. The outline is measured from the aerial because the map-data server did not answer. Sources differ on whether the hall was finished in 1861 or 1864.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks halle-aux-grains-toulouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/halle-aux-grains-toulouse/halle-aux-grains-toulouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids halle-aux-grains-toulouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,208 | 10 | 174,092 |
| far | 3,044 | 7 | 48,964 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
