# Palais du Rhin

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The former imperial palace on Place de la République: a rusticated sandstone block with corner pavilions, a columned and pedimented centre, and a square dome of red tiles lit by a great half-round window.

**Architect:** Hermann Eggert, 1883 to 1888 (died 1920, public domain).

- [Palais du Rhin, Wikipedia](https://fr.wikipedia.org/wiki/Palais_du_Rhin)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Absolute Palais du rhin 01.JPG — Jonathan Martz — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Absolute_Palais_du_rhin_01.JPG)
- [Absolute palais du rhin 01.JPG — Jonathan Martz — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Absolute_palais_du_rhin_01.JPG)
- [Absolute palais du Rhin 03.JPG — Jonathan M — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Absolute_palais_du_Rhin_03.JPG)
- [14-02-07-straszburg-RalfR-60.jpg — Ralf Roletschek — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:14-02-07-straszburg-RalfR-60.jpg)
- [14-02-07-straszburg-RalfR-62.jpg — Ralf Roletschek — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:14-02-07-straszburg-RalfR-62.jpg)
- [Kaiserpalast Palais du Rhin.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Kaiserpalast_Palais_du_Rhin.jpg)
- [20180915 Palais du Rhin 01.jpg — Flocci Nivis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180915_Palais_du_Rhin_01.jpg)
- [2024-08 Palais du Rhin.jpg — Alexandre Prevot — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:2024-08_Palais_du_Rhin.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.752559,48.587636]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 72 × 46 m, with a 6 m portico and a 9 m half-round hall | IGN LiDAR HD and aerial |
| Cornice and ridge | 18 m and 22 m | LiDAR HD |
| Dome | square, about 15 m; top 35 m, crown 36 m | LiDAR HD; photograph |
| Flagstaff | to about 43.5 m | photograph |

Replaced mapped objects: none. 

## Modelling choices and limits

Flags and banners are left out.

No outline of the palace itself came from the map data, so it is measured from the height model. Side and garden fronts are inferred from the main front. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-du-rhin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-du-rhin/palais-du-rhin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-du-rhin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,672 | 12 | 275,748 |
| far | 4,061 | 8 | 65,200 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
