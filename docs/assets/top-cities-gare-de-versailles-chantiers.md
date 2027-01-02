# Gare de Versailles-Chantiers

Original procedural exterior, Versailles, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The 1932 station of Versailles-Chantiers: a gently bowed pale-stone hall front with five tall arches between two pylons, a shallow vault behind it, low flat-roofed wings with a thin canopy, and the long glazed concourse added to the west.

**Architect:** André Ventre (1874–1951), station of 1931–1932. The glazed western concourse is a 2010s extension by the railway’s own architects.

- [Gare de Versailles-Chantiers (Wikipédia)](https://fr.wikipedia.org/wiki/Gare_de_Versailles-Chantiers)
- [OSM mapped outline (way 334780815)](https://www.openstreetmap.org/way/334780815)
- [OSM mapped outline (way 74624232)](https://www.openstreetmap.org/way/74624232)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Façade de la gare de Versailles Chantiers.jpg — patrick janicek — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_la_gare_de_Versailles_Chantiers.jpg)
- [Gare de Versailles Chantiers.JPG — Eole99 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Versailles_Chantiers.JPG)
- [Gare de Versailles Chantiers nouveau batiment.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Versailles_Chantiers_nouveau_batiment.jpg)
- [Gare Versailles Chantiers - Versailles (FR78) - 2025-05-01 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Versailles_Chantiers_-_Versailles_%28FR78%29_-_2025-05-01_-_1.jpg)
- [Extension du bâtiment voyageurs de la gare de Versailles-Chantiers.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Extension_du_b%C3%A2timent_voyageurs_de_la_gare_de_Versailles-Chantiers.jpg)
- [Nouveau-bv-versailles-chantiers1.jpg — Remontees — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouveau-bv-versailles-chantiers1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.1357, 48.7957]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Hall | 30 m wide, 21 m deep, front bowed 2.6 m | OSM outline |
| Hall cornice | 12 m above the forecourt | LiDAR 11 to 12 m |
| Vault crown | 14.5 m | LiDAR 14.3 m |
| Hall over the tracks | 54 m long, 9.2 m high; end block 15.9 m | LiDAR 9 and 16 m above the forecourt |
| Wings | 16 m each, 8.3 and 8.6 m high | OSM, LiDAR |
| Western concourse | 102 m long, roof at 5.1 m | OSM, LiDAR 5 m |

Replaced provider ways: 334780815, 74624232.

## Modelling choices and limits

The bow is five straight bays. The hall over the tracks is known only from the aerial photograph and the LiDAR heights. The forecourt is the zero level: the platforms lie about 6 m lower, so nothing is modelled below it: the hall over the tracks stands on the map’s ground.

The station and railway lettering is left out, as are the platform canopies and their stairs and the lower street floor of the western concourse, which stands below the forecourt.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-versailles-chantiers`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-versailles-chantiers/gare-de-versailles-chantiers.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-versailles-chantiers --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3635 | 7 | 57804 |
| far | 1281 | 4 | 22760 |

**Cityscape: verified. Full 3D world: verified.**
