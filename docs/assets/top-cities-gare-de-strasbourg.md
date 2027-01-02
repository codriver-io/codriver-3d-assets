# Gare de Strasbourg

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Strasbourg’s main station: the sandstone hall of 1883 by Johann Eduard Jacobsthal behind the curved glass shell of 2007, 153 m long and 22 m high, with round-cornered side pavilions and two gabled train halls.

**Architect:** Johann Eduard Jacobsthal, 1883 (died 1902); glass shell by Jean-Marie Duthilleul and AREP, 2007 (living architect).

- [Gare de Strasbourg, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Strasbourg-Ville)
- [OSM mapped outline (way 1152890674)](https://www.openstreetmap.org/way/1152890674)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [New and old façade of Strasbourg Railway Station.jpg — Cha già José from Vienna, Austria — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:New_and_old_fa%C3%A7ade_of_Strasbourg_Railway_Station.jpg)
- [BHNS ligne G essais et formation Strasbourg 14 novembre 2013 15.jpg — Photo Claude TRUONG-NGOC — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:BHNS_ligne_G_essais_et_formation_Strasbourg_14_novembre_2013_15.jpg)
- [BHNS ligne G essais et formation Strasbourg 14 novembre 2013 13.jpg — Photo Claude TRUONG-NGOC — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:BHNS_ligne_G_essais_et_formation_Strasbourg_14_novembre_2013_13.jpg)
- [Gare de Strasbourg (2026-07-31)-1.jpg — Sneeuwvlakte — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Strasbourg_(2026-07-31)-1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.73435,48.58509]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Glass shell | 152.8 m along the arc’s chord, 22.4 m crown | OSM way 41151940; LiDAR HD 162.0 m on ground 139.6 m |
| Side pavilions | 32.8 × 20 m, 16.9 m high | OSM; LiDAR |
| Train halls | two of 128 × 29.5 m, ridges 24.5 and 24.1 m | OSM ways 514342113 and 514342115; LiDAR |
| Entrance block of 1883 | 48.7 × 20.6 m, 23.6 m | OSM way 514341219; LiDAR |

Replaced mapped objects: way 1152890674. The platform canopies beyond the train halls and the tracks are left to the base map.

## Modelling choices and limits

The shell follows LiDAR sections: almost upright at the foot, flat at the old cornice. Its steel arches are thinned from the real spacing.

The carved facade of 1883 stands behind the glass and is not modelled inside it. Shell glass is opaque. Signs and clocks are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-strasbourg/gare-de-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7586 | 13 | 117016 |
| far | 1764 | 8 | 34720 |

**Cityscape: not tested. Full 3D world: not tested.**
