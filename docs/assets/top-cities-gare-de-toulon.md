# Gare de Toulon

Original procedural exterior, place Albert-Ier, Toulon, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The station of the arsenal city: a pale pavilion with three tall glazed arches under a carved clock gable, long low wings of red brick between stone piers with tile roofs, and glass shop fronts under flat canopies.

Architect: company architects of the Paris–Lyon–Méditerranée railway, 1859, enlarged later (historical). 

- [Wikipedia: Gare de Toulon](https://fr.wikipedia.org/wiki/Gare_de_Toulon)
- [OSM mapped outline (way 145361516)](https://www.openstreetmap.org/way/145361516)
- [OSM mapped outline (way 145370412)](https://www.openstreetmap.org/way/145370412)
- [OSM mapped outline (way 145378183)](https://www.openstreetmap.org/way/145378183)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare Toulon 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Toulon_2.jpg)
- [Gare Toulon 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Toulon_1.jpg)
- [La gare de Toulon 03.jpg — patrick janicek — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_gare_de_Toulon_03.jpg)
- [La gare de Toulon 04.jpg — patrick janicek — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_gare_de_Toulon_04.jpg)
- [Toulon, France - panoramio - 4net.jpg — 4net — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Toulon,_France_-_panoramio_-_4net.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.929631,43.12854]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Centre pavilion | 20.2 × 17.2 m, cornice 10.4 m, clock gable 15.2 m | IGN LiDAR HD, gable by photograph |
| Wings | 22 m each, ridge 10.5 m | IGN LiDAR HD |
| Whole main building | 86.6 m long, turned 29° | IGN LiDAR HD |
| Track front | 64 m, cornice 9.3 m, end towers 11.8 m | IGN LiDAR HD, two photographs |
| East building | 14.4 × 17.6 m, ridge 14.1 m | IGN LiDAR HD |
| West hall | 51 m long, flat roof 4.4 m | IGN LiDAR HD and OpenStreetMap way 145361516 |

Replaced provider ways: 145361516, 145370412, 145378183, 888351685, 888351686, 1337965864. 

## Modelling choices and limits

The front follows three photographs on the measured widths. The track front is the long red wall of the former train hall with its two end towers, from two photographs. The barrel-shaped awnings and the platform canopies are left out: the height map no longer shows them along the wall.

Tracks, platforms, trains and the footbridge are not modelled. Shop signs, operator marks and the name over the door are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-toulon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-toulon/gare-de-toulon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-toulon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 13,434 | 10 | 184,448 |
| far | 3,673 | 8 | 56,780 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
