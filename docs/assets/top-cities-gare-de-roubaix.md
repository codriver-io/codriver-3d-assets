# Gare de Roubaix

Original procedural exterior, Roubaix, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The station of 1888: a wide iron-and-glass gable under a small clock turret, between two brick-and-stone pavilions with French slate roofs.

**Architect:** Sidney Dunnett (died in 1895), opened in 1888.

- [Gare de Roubaix (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Roubaix)
- [OSM mapped outline (way 51878836)](https://www.openstreetmap.org/way/51878836)
- [OSM mapped outline (way 1272992876)](https://www.openstreetmap.org/way/1272992876)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Roubaix facade-2007-01-21.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare%20de%20Roubaix%20facade-2007-01-21.jpg)
- [Gare de ROUBAIX.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_ROUBAIX.jpg)
- [Gare Roubaix SNCF.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Roubaix_SNCF.jpg)
- [Gare-Roubaix-Hall-1900.jpg — see file page — licence on the file page; comparison only](https://commons.wikimedia.org/wiki/File:Gare-Roubaix-Hall-1900.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.1631, 50.6957]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main front | 52.8 m | OSM way 51878836 |
| Hall | 24.4 m wide, eaves 11.8 m, ridge 16.6 m | LiDAR 16.8 m, photograph |
| Pavilions | 11.4 m wide, 18.5 m high | LiDAR 19 m |
| Clock turret | 24 m, 26.3 m with its spike | photograph; not in the LiDAR model |
| Side ranges | 12.7 and 35 m long, 8 m high | OSM, LiDAR |

Replaced provider ways: 51878836, 1272992876.

## Modelling choices and limits

The great train shed that once covered the tracks is gone and is not drawn. The low side ranges are simple hipped boxes, read from the aerial photograph.

The station name, operator signs, tracks, overhead wires and the island platform are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-roubaix`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-roubaix/gare-de-roubaix.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-roubaix --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21810 | 9 | 287660 |
| far | 2895 | 6 | 41684 |

**Cityscape: verified. Full 3D world: verified.**
