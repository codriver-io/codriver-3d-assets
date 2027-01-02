# Hôtel de Ville de Montpellier

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, place Georges-Frêche, Montpellier, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

A blue-black steel and glass block 93 m long, pierced by a tall passage from the park, a wide opening over its pool and a violet loggia on the square, with slatted sun shades across the park end and a solar canopy on the roof.

Architect: Jean Nouvel (living) and François Fontès (living), 2007-2011. Recent work by living architects: the owner decides about rights before publishing.

- [Wikipedia: Hôtel de ville de Montpellier](https://fr.wikipedia.org/wiki/H%C3%B4tel_de_ville_de_Montpellier)
- [OSM mapped outline (way 124964301)](https://www.openstreetmap.org/way/124964301)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Hôtel de Ville - panoramio (16).jpg — Björn S. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Ville_-_panoramio_(16).jpg)
- [Hôtel de Ville - panoramio (14).jpg — Björn S. — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Ville_-_panoramio_(14).jpg)
- [Hôtel de Ville de Montpellier.jpg — Elmontpelierano — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Ville_de_Montpellier.jpg)
- [Montpellier - Hôtel de Ville (29840291576).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_-_H%C3%B4tel_de_Ville_(29840291576).jpg)
- [Montpellier - Hôtel de Ville (29248617203).jpg — Fred Romero from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_-_H%C3%B4tel_de_Ville_(29248617203).jpg)
- [Nouvelle Mairie de Montpellier.jpg — Arnaudinvictus — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nouvelle_Mairie_de_Montpellier.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.896774,43.598564]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Block | 93 × 49 m, 31.4 m to the roof | IGN LiDAR HD, 4 m sections; French Wikipedia gives 90 × 50 m and 41 m from the pool |
| Solar canopy | 35 m | IGN LiDAR HD |
| Courts | 7 × 22 m and 14 × 22 m | IGN LiDAR HD |
| Passage and pool opening | 22 × 20 m and 28 × 14.4 m | scaled from photographs |

Replaced provider ways: 124964301. The whole outline is owned by a measured ring because the mapped outline covers only the entrance.

## Modelling choices and limits

OpenStreetMap maps only a small part of the building, so the outline is measured on BD ORTHO and LiDAR and added to the footprint.

The building stands in a pool some 13 m below the square on its river side; the model starts at the level of the square, so the pool storeys are left out. The panel mosaic and window strips are placed by a fixed rule; the motto on the loggia and the flags are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks hotel-de-ville-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/hotel-de-ville-montpellier/hotel-de-ville-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids hotel-de-ville-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8114 | 14 | 128320 |
| far | 1950 | 8 | 37884 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
